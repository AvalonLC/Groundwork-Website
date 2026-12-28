// POST /api/founding-application: the Founding Customer application intake.
// POST /api/founding-application/retry-held: re-deliver held applications.
//
// Flow (docs/founding/ARCHITECTURE.md):
//   validate -> spam/rate checks -> deliver to the Groundwork CRM (idempotent
//   on submission_id) -> on success: internal notification + confirmation
//   (test mode by default) -> on failure: hold in D1 + alert the inbox with
//   no applicant details.
//
// Privacy rules for this file: no PII in URLs, logs, error messages or the
// response. The response carries only an opaque random reference. Logs carry
// event names and HTTP statuses only.

import { Hono, type Context } from 'hono'
import { sendMail } from '../lib/sendgrid'
import { checkAndIncrementRateLimit } from '../lib/chat/db'
import { validateApplication, type FoundingApplication } from '../lib/founding/schema'
import { sanitizeAttribution, type Attribution } from '../lib/founding/attribution'
import { buildCrmPayload, crmConfigured, deliverToCrm, submissionId, type CrmEnv } from '../lib/founding/crm'
import { countHeld, findHeld, holdSubmission, listHeld, markAttempt, markDelivered, randomReference, recordDelivered } from '../lib/founding/held'
import { TEMPLATES, heldAlert, internalNotification } from '../lib/founding/templates'

export interface FoundingEnv extends CrmEnv {
  DB?: D1Database
  SENDGRID_API_KEY?: string
  /** "live" sends the confirmation to the applicant. Anything else is test mode. */
  FOUNDING_COMMS_MODE?: string
  /** Bearer token for the retry endpoint. Unset = endpoint refuses everything. */
  FOUNDING_ADMIN_TOKEN?: string
}

export const PRODUCTION_HOST = 'groundwork-crm.info'
const INBOX = 'contact@groundwork-crm.com'
const OWNER_INBOX = 'tyler@groundwork-crm.com' // internal only, never shown to visitors
const FROM = 'notifications@groundwork-crm.com'
export const FOUNDING_RATE_LIMIT = { max: 3, windowMs: 10 * 60 * 1000 }
const MIN_FILL_MS = 3000

export const foundingRoutes = new Hono<{ Bindings: FoundingEnv }>()

const isProduction = (c: Context) => new URL(c.req.url).hostname === PRODUCTION_HOST

function summaryLines(app: FoundingApplication, attribution: Attribution): [string, string][] {
  const t = attribution.first
  const l = attribution.latest
  const touch = (x: typeof t) =>
    x ? [x.source_platform, x.source, x.medium, x.campaign, x.campaign_id].filter(Boolean).join(' / ') : 'none recorded'
  return [
    ['Name', `${app.firstName} ${app.lastName}`],
    ['Work email', app.email],
    ['Phone', app.phone],
    ['Company', app.company],
    ['Website', app.website ?? '-'],
    ['Trade', app.trade],
    ['Primary service area', app.serviceArea],
    ['Office employees', app.officeEmployees],
    ['Field employees', app.fieldEmployees],
    ['Current CRM/software', app.currentSoftware],
    ['Most serious problem', app.problem.replace(/\s+/g, ' ')],
    ['Data to migrate', app.migrationData.join(', ')],
    ['Launch timeframe', app.timeframe],
    ['Demo interest', app.demoInterest],
    ['First touch', touch(t)],
    ['Latest touch', touch(l)],
    ['Consent', `privacy + contact (${app.consent.version})`],
  ]
}

async function mail(env: FoundingEnv, to: string, subject: string, text: string, replyTo?: string) {
  if (!env.SENDGRID_API_KEY) return { ok: false, status: 0 }
  try {
    return await sendMail({ apiKey: env.SENDGRID_API_KEY, to, from: FROM, fromName: 'Groundwork', replyTo, subject, text })
  } catch {
    return { ok: false, status: 0 }
  }
}

/** Retry a few held applications in the background. Never throws. */
export async function retryHeld(env: FoundingEnv, limit = 5, fetchImpl: typeof fetch = fetch) {
  const out = { attempted: 0, delivered: 0, stillHeld: 0 }
  if (!env.DB || !crmConfigured(env)) return out
  let rows
  try {
    rows = await listHeld(env.DB, limit)
  } catch {
    return out
  }
  for (const row of rows) {
    if (!row.payload_json) continue
    out.attempted++
    const r = await deliverToCrm(env, JSON.parse(row.payload_json), fetchImpl)
    if (r.ok) {
      await markDelivered(env.DB, row.id)
      out.delivered++
    } else {
      await markAttempt(env.DB, row.id, r.reason, r.status)
      out.stillHeld++
    }
  }
  return out
}

const MAX_BODY_BYTES = 32 * 1024

foundingRoutes.post('/api/founding-application', async (c) => {
  const env = c.env
  // A full application is under 8 KB; anything far larger is not a person.
  const declared = Number(c.req.header('content-length') || 0)
  if (declared > MAX_BODY_BYTES) return c.json({ ok: false, error: 'Request too large' }, 413)
  if (!/^application\/json\b/i.test(c.req.header('content-type') || '')) return c.json({ ok: false, error: 'Invalid request' }, 415)
  let raw: Record<string, unknown>
  try {
    const text = await c.req.text()
    if (text.length > MAX_BODY_BYTES) return c.json({ ok: false, error: 'Request too large' }, 413)
    raw = JSON.parse(text)
  } catch {
    return c.json({ ok: false, error: 'Invalid request' }, 400)
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return c.json({ ok: false, error: 'Invalid request' }, 400)

  // Spam: honeypot and minimum fill time. Bots get a normal-looking success.
  const decoyRef = randomReference('gwf')
  if (typeof raw.website_url === 'string' && raw.website_url.trim() !== '') return c.json({ ok: true, reference: decoyRef })
  const started = typeof raw.startedAt === 'number' ? raw.startedAt : 0
  if (!started || Date.now() - started < MIN_FILL_MS) return c.json({ ok: true, reference: decoyRef })

  const v = validateApplication(raw)
  if (!v.ok) return c.json({ ok: false, error: 'Please check the highlighted fields.', fields: v.errors }, 400)
  const app = v.value
  const attribution = sanitizeAttribution(raw.attribution)

  // Rate limit per IP (fails open so a storage problem never drops a lead).
  if (env.DB) {
    const ip = c.req.header('CF-Connecting-IP') || 'unknown'
    try {
      const lim = await checkAndIncrementRateLimit(env.DB, `form:founding:${ip}`, FOUNDING_RATE_LIMIT.max, FOUNDING_RATE_LIMIT.windowMs)
      if (!lim.allowed) return c.json({ ok: false, error: 'Too many applications from this connection. Please wait a few minutes or email contact@groundwork-crm.com.' }, 429)
    } catch {
      /* fail open */
    }
  }

  // Preview and local hosts never deliver or send anything.
  if (!isProduction(c)) return c.json({ ok: true, preview: true, reference: randomReference('gwf') })

  const submittedAt = new Date().toISOString()
  const payload = buildCrmPayload(app, attribution, submittedAt)
  const sid = submissionId(app.applicationId)
  const testMode = env.FOUNDING_COMMS_MODE !== 'live'

  // Idempotency: an application already held or delivered answers with the
  // same reference and sends nothing again.
  if (env.DB) {
    try {
      const held = await findHeld(env.DB, sid)
      if (held) return c.json({ ok: true, reference: held.id })
    } catch {
      /* table missing: handled below */
    }
  }

  const result = await deliverToCrm(env, payload)
  let reference: string
  if (result.ok) {
    // The CRM is idempotent on submission_id, so a replay lands on the same
    // opportunity. The reference is derived, not the CRM's internal id.
    reference = `gwf_${app.applicationId.replace(/-/g, '').slice(0, 24)}`
    console.log('founding_application_delivered', result.matched ? 'matched' : 'new')
    if (env.DB) {
      // A concurrent duplicate that recorded first has already notified.
      const first = await recordDelivered(env.DB, sid, reference).catch(() => true)
      if (!first) return c.json({ ok: true, reference })
    }
  } else {
    console.log('founding_application_held', result.reason, result.status)
    if (!env.DB) return c.json({ ok: false, error: 'We couldn’t save your application. Please try again, or email contact@groundwork-crm.com.' }, 503)
    try {
      const h = await holdSubmission(env.DB, sid, payload, result.reason, result.status)
      reference = h.id
      if (h.existing) return c.json({ ok: true, reference })
      {
        const n = await countHeld(env.DB).catch(() => 0)
        const alert = heldAlert({ reference, reason: result.reason, status: result.status, heldCount: n })
        c.executionCtx.waitUntil(mail(env, INBOX, alert.subject, alert.text).then(() => undefined))
      }
    } catch {
      console.log('founding_application_hold_failed')
      return c.json({ ok: false, error: 'We couldn’t save your application. Please try again, or email contact@groundwork-crm.com.' }, 503)
    }
  }

  // Internal notification (always) and applicant confirmation (live mode only;
  // in test mode it goes to the Groundwork inbox, marked [TEST]).
  const note = internalNotification({
    reference,
    delivered: result.ok,
    crmOpportunityId: result.ok ? result.opportunityId : null,
    matched: result.ok ? result.matched : false,
    lines: summaryLines(app, attribution),
    testMode,
  })
  const conf = TEMPLATES.confirmation({ firstName: app.firstName, reference })
  c.executionCtx.waitUntil(
    Promise.all([
      mail(env, OWNER_INBOX, note.subject, note.text, app.email),
      testMode
        ? mail(env, INBOX, `[TEST: would go to the applicant] ${conf.subject}`, conf.text)
        : mail(env, app.email, conf.subject, conf.text, INBOX),
      retryHeld(env, 5),
    ]).then(() => undefined)
  )

  return c.json({ ok: true, reference })
})

function bearerOk(c: Context<{ Bindings: FoundingEnv }>): boolean {
  const want = c.env.FOUNDING_ADMIN_TOKEN
  const got = (c.req.header('Authorization') || '').replace(/^Bearer\s+/, '')
  if (!want || want.length < 24 || got.length !== want.length) return false
  let diff = 0
  for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ got.charCodeAt(i)
  return diff === 0
}

foundingRoutes.post('/api/founding-application/retry-held', async (c) => {
  if (!bearerOk(c)) return c.json({ ok: false, error: 'Unauthorized' }, 401)
  if (!c.env.DB) return c.json({ ok: false, error: 'No database' }, 503)
  if (!crmConfigured(c.env)) return c.json({ ok: false, error: 'CRM intake is not configured' }, 409)
  const r = await retryHeld(c.env, 25)
  const held = await countHeld(c.env.DB).catch(() => -1)
  return c.json({ ok: true, ...r, held })
})
