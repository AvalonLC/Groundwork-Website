// Founding Customer funnel: validation, attribution, CRM delivery, the held
// outbox, the intake route end to end, templates and the analytics config.
// Runs with: npm test

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FakeD1Database } from '../helpers/fakeD1.ts'
import { stubFetch } from '../helpers/testEnv.ts'
import {
  validateApplication,
  normalizeCompany,
  normalizePhone,
  normalizeWebsite,
  dedupeKeys,
  CONSENT_VERSION,
} from '../../src/lib/founding/schema.ts'
import { sanitizeAttribution, touchFromUrl, mergeTouch, sourcePlatform } from '../../src/lib/founding/attribution.ts'
import { buildCrmPayload, deliverToCrm, submissionId, LEAD_SOURCE } from '../../src/lib/founding/crm.ts'
import { holdSubmission, findHeld, listHeld, markDelivered, countHeld, recordDelivered } from '../../src/lib/founding/held.ts'
import { TEMPLATES, internalNotification, heldAlert } from '../../src/lib/founding/templates.ts'
import { foundingRoutes, retryHeld, FOUNDING_RATE_LIMIT } from '../../src/routes/founding.ts'
import { analyticsConfig, widenCsp, withAnalytics } from '../../src/lib/founding/analytics-config.ts'
import { claim } from '../../src/data/claims.ts'

const PROD = 'https://groundwork-crm.info'
const CRM_URL = 'https://crm.example.test/api/commerce/contact'

function body(over: Record<string, unknown> = {}) {
  return {
    applicationId: crypto.randomUUID(),
    firstName: 'Jordan',
    lastName: 'Rivera',
    email: 'Jordan@CedarGrove.example',
    phone: '(555) 201-3344',
    company: 'Cedar Grove Landscape Co.',
    website: 'cedargrove.example',
    trade: 'Landscaping',
    serviceArea: 'North Shore',
    officeEmployees: '1-2',
    fieldEmployees: '6-10',
    currentSoftware: 'Spreadsheets',
    problem: 'Estimates and follow-ups live in three places.',
    migrationData: ['Customers and contacts', 'Open estimates'],
    timeframe: '1-3 months',
    demoInterest: 'Yes, book a demo',
    consentPrivacy: true,
    consentContact: true,
    startedAt: Date.now() - 60_000,
    attribution: {
      first: { source: 'Facebook', medium: 'paid_social', campaign: 'Founding-Q1', campaign_id: '120200000000001', source_platform: 'meta', landing_path: '/founding-customers', at: '2026-12-10T10:00:00.000Z' },
      latest: { source: 'google', medium: 'cpc', campaign: 'brand', source_platform: 'google', landing_path: '/', at: '2026-12-14T10:00:00.000Z' },
    },
    ...over,
  }
}

const crmOk = (matched = false) =>
  new Response(JSON.stringify({ ok: true, client_id: 'cli_1', opportunity_id: 'opp_1', matched, match_reason: matched ? 'email' : null }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  })

function ctx() {
  const pending: Promise<unknown>[] = []
  return {
    waitUntil: (p: Promise<unknown>) => pending.push(p),
    passThroughOnException: () => {},
    props: {},
    settle: () => Promise.all(pending),
  }
}

type Call = { url: string; body: any }
function recorder(crm: () => Response | Promise<Response>) {
  const calls: Call[] = []
  const stub = stubFetch(async (input: any, init: any) => {
    const url = String(input)
    const b = init?.body ? JSON.parse(init.body) : null
    calls.push({ url, body: b })
    if (url === CRM_URL) return crm()
    return new Response('', { status: 202 }) // SendGrid
  })
  return { calls, stub, mails: () => calls.filter((c) => c.url.includes('sendgrid')), crm: () => calls.filter((c) => c.url === CRM_URL) }
}

function env(db: FakeD1Database | null, over: Record<string, unknown> = {}) {
  return {
    DB: db ?? undefined,
    SENDGRID_API_KEY: 'sg-test',
    GW_CRM_INTAKE_URL: CRM_URL,
    GW_CRM_INTAKE_TOKEN: 'gwi_' + 'a'.repeat(64),
    ...over,
  } as any
}

async function post(e: any, b: unknown, opts: { host?: string; ip?: string } = {}) {
  const c = ctx()
  const res = await foundingRoutes.request(
    `${opts.host ?? PROD}/api/founding-application`,
    { method: 'POST', headers: { 'content-type': 'application/json', 'CF-Connecting-IP': opts.ip ?? '203.0.113.9' }, body: JSON.stringify(b) },
    e,
    c as any
  )
  await c.settle()
  return { res, json: (await res.json()) as any }
}

const PII = ['jordan', 'cedargrove', '201-3344', '2013344', 'rivera', 'north shore']
function assertNoPii(text: string, where: string) {
  const t = text.toLowerCase()
  for (const p of PII) assert.ok(!t.includes(p), `${where} must not contain "${p}"`)
}

// ---- schema ---------------------------------------------------------------

test('validation accepts a complete application and normalises it', () => {
  const r = validateApplication(body())
  assert.equal(r.ok, true)
  if (!r.ok) return
  assert.equal(r.value.email, 'jordan@cedargrove.example')
  assert.equal(r.value.phone, '5552013344')
  assert.equal(r.value.website, 'https://cedargrove.example')
  assert.equal(r.value.consent.version, CONSENT_VERSION)
})

test('validation reports each missing required field and consent', () => {
  const r = validateApplication({ applicationId: crypto.randomUUID() })
  assert.equal(r.ok, false)
  if (r.ok) return
  for (const k of ['firstName', 'lastName', 'email', 'phone', 'company', 'trade', 'serviceArea', 'officeEmployees', 'fieldEmployees', 'currentSoftware', 'problem', 'migrationData', 'timeframe', 'demoInterest', 'consent']) {
    assert.ok((r.errors as any)[k], `missing ${k} must be reported`)
  }
  assert.equal((r.errors as any).website, undefined, 'website is optional')
})

test('validation rejects invalid values without echoing them', () => {
  const r = validateApplication(
    body({ email: 'not-an-email<script>', phone: '12', trade: 'Rocket science', website: 'javascript:alert(1)', firstName: 'A\nB', migrationData: ['Everything'], consentContact: 'yes' })
  )
  assert.equal(r.ok, false)
  if (r.ok) return
  const all = JSON.stringify(r.errors)
  for (const k of ['email', 'phone', 'trade', 'website', 'firstName', 'migrationData', 'consent']) assert.ok((r.errors as any)[k], k)
  assert.ok(!all.includes('script') && !all.includes('Rocket') && !all.includes('javascript'))
})

test('validation rejects a missing or malformed application id and over-long text', () => {
  assert.equal(validateApplication(body({ applicationId: '1' })).ok, false)
  assert.equal(validateApplication(body({ problem: 'x'.repeat(1501) })).ok, false)
  assert.equal(validateApplication('nope').ok, false)
  assert.equal(validateApplication([]).ok, false)
})

test('dedupe keys normalise email, phone and company', () => {
  assert.equal(normalizeCompany('Cedar Grove Landscape Co., LLC'), 'cedar grove landscape')
  assert.equal(normalizeCompany('Smith & Sons, Inc.'), 'smith and sons')
  assert.equal(normalizePhone('+1 (555) 201-3344'), '+15552013344')
  assert.equal(normalizeWebsite('HTTPS://WWW.Example.com/'), 'https://www.example.com')
  const r = validateApplication(body())
  assert.ok(r.ok)
  if (r.ok) assert.deepEqual(dedupeKeys(r.value), { email: 'jordan@cedargrove.example', phone: '5552013344', company: 'cedar grove landscape' })
})

// ---- attribution ----------------------------------------------------------

test('attribution is lowercased, allow-listed and keeps numeric campaign ids', () => {
  const a = sanitizeAttribution(body().attribution)
  assert.equal(a.first?.source, 'facebook')
  assert.equal(a.first?.campaign, 'founding-q1')
  assert.equal(a.first?.campaign_id, '120200000000001')
  assert.equal(a.first?.source_platform, 'meta')
  assert.equal(a.latest?.source_platform, 'google')
  assert.equal((a.first as any).email, undefined)
})

test('attribution drops emails, phone numbers and query strings, and bad shapes', () => {
  const a = sanitizeAttribution({
    first: { source: 'someone@example.com', campaign: 'call 555-201-3344', content: 'x?email=a', landing_path: '/a?b=c', source_platform: 'evil', email: 'x@y.z' },
    latest: 'nope',
  })
  assert.equal(a.first?.source, null)
  assert.equal(a.first?.campaign, null)
  assert.equal(a.first?.content, null)
  assert.equal(a.first?.landing_path, null)
  assert.equal(a.first?.source_platform, 'other')
  assert.equal(a.latest, null)
  assert.deepEqual(sanitizeAttribution('{bad json'), { first: null, latest: null })
  assert.deepEqual(sanitizeAttribution('x'.repeat(5000)), { first: null, latest: null })
})

test('first touch is kept and latest touch replaced; referrers and platforms map', () => {
  const t1 = touchFromUrl('https://groundwork-crm.info/founding-customers?utm_source=Facebook&utm_medium=Paid_Social&utm_campaign=FC&utm_id=123', null, 'groundwork-crm.info')
  const t2 = touchFromUrl('https://groundwork-crm.info/?utm_source=google&utm_medium=cpc', null, 'groundwork-crm.info')
  assert.equal(t1?.source, 'facebook')
  assert.equal(t1?.medium, 'paid_social')
  assert.equal(t1?.landing_path, '/founding-customers')
  let a = mergeTouch({ first: null, latest: null }, t1)
  a = mergeTouch(a, t2)
  assert.equal(a.first?.source, 'facebook')
  assert.equal(a.latest?.source, 'google')
  assert.equal(touchFromUrl('https://groundwork-crm.info/', 'https://groundwork-crm.info/pricing', 'groundwork-crm.info'), null, 'internal navigation is not a touch')
  assert.equal(touchFromUrl('https://groundwork-crm.info/', 'https://www.linkedin.com/feed', 'groundwork-crm.info')?.source_platform, 'linkedin')
  assert.equal(sourcePlatform(null, null), 'direct')
  assert.equal(sourcePlatform('ig'), 'meta')
})

// ---- CRM adapter ----------------------------------------------------------

function app() {
  const r = validateApplication(body())
  if (!r.ok) throw new Error('fixture invalid')
  return r.value
}

test('CRM payload uses the existing intake fields plus extensions', () => {
  const a = app()
  const p = buildCrmPayload(a, sanitizeAttribution(body().attribution), '2026-12-15T00:00:00.000Z')
  assert.equal(p.submission_id, submissionId(a.applicationId))
  assert.equal(p.name, 'Jordan Rivera')
  assert.equal(p.service_line, `${LEAD_SOURCE}: Landscaping`)
  assert.equal(p.source, LEAD_SOURCE)
  assert.equal(p.company, 'Cedar Grove Landscape Co.')
  assert.equal(p.client_type, 'commercial')
  assert.equal(p.attribution.first?.source, 'facebook')
  assert.equal((p as any).address, undefined, 'service area is not a street address')
})

test('CRM delivery: success, matched, rejected, unavailable, timeout, not configured', async () => {
  const p = buildCrmPayload(app(), { first: null, latest: null }, 'now')
  const e = env(null)
  const ok = await deliverToCrm(e, p, (async () => crmOk(true)) as any)
  assert.deepEqual(ok, { ok: true, clientId: 'cli_1', opportunityId: 'opp_1', matched: true, matchReason: 'email' })
  assert.deepEqual(await deliverToCrm(e, p, (async () => new Response('{}', { status: 401 })) as any), { ok: false, reason: 'rejected', status: 401 })
  assert.deepEqual(await deliverToCrm(e, p, (async () => new Response('{}', { status: 429 })) as any), { ok: false, reason: 'unavailable', status: 429 })
  assert.deepEqual(await deliverToCrm(e, p, (async () => new Response('oops', { status: 503 })) as any), { ok: false, reason: 'unavailable', status: 503 })
  const hang = ((_u: unknown, init: any) =>
    new Promise((_r, reject) => init.signal.addEventListener('abort', () => reject(new Error('aborted'))))) as any
  // AbortSignal.timeout's timer is unref'd in Node; hold the loop open meanwhile.
  const keep = setTimeout(() => {}, 5000)
  assert.deepEqual(await deliverToCrm(e, p, hang, 20), { ok: false, reason: 'unavailable', status: 0 })
  clearTimeout(keep)
  assert.deepEqual(await deliverToCrm(env(null, { GW_CRM_INTAKE_TOKEN: '' }), p), { ok: false, reason: 'not_configured', status: 0 })
  assert.deepEqual(await deliverToCrm(env(null, { GW_CRM_INTAKE_URL: 'http://insecure.test' }), p), { ok: false, reason: 'not_configured', status: 0 })
})

test('CRM request carries the bearer token and the tenant comes only from it', async () => {
  let seen: any
  await deliverToCrm(env(null), buildCrmPayload(app(), { first: null, latest: null }, 'now'), (async (_u: unknown, init: any) => {
    seen = init
    return crmOk()
  }) as any)
  assert.equal(seen.headers.authorization, 'Bearer gwi_' + 'a'.repeat(64))
  const sent = JSON.parse(seen.body)
  assert.equal(sent.company_id, undefined)
  assert.equal(sent.tenant, undefined)
})

// ---- held outbox ----------------------------------------------------------

test('held outbox is idempotent, unguessable and erases the payload on delivery', async () => {
  const db = new FakeD1Database()
  try {
    const a = await holdSubmission(db as any, 'gwfa_1', { secret: 'x' }, 'unavailable', 503)
    const b = await holdSubmission(db as any, 'gwfa_1', { secret: 'y' }, 'unavailable', 503)
    assert.equal(a.existing, false)
    assert.equal(b.existing, true)
    assert.equal(a.id, b.id)
    assert.match(a.id, /^gwh_[0-9a-f]{24}$/)
    assert.equal(await countHeld(db as any), 1)
    assert.equal((await listHeld(db as any)).length, 1)
    await markDelivered(db as any, a.id)
    const row = await findHeld(db as any, 'gwfa_1')
    assert.equal(row?.status, 'delivered')
    assert.equal(row?.payload_json, null)
    assert.equal(await countHeld(db as any), 0)
    assert.equal(await recordDelivered(db as any, 'gwfa_2', 'gwf_x'), true)
    assert.equal(await recordDelivered(db as any, 'gwfa_2', 'gwf_y'), false)
  } finally {
    db.close()
  }
})

// ---- route ----------------------------------------------------------------

test('route: success delivers to the CRM, notifies the owner and keeps comms in test mode', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => crmOk())
  try {
    const { res, json } = await post(env(db), body())
    assert.equal(res.status, 200)
    assert.equal(json.ok, true)
    assert.match(json.reference, /^gwf_[0-9a-f]{24}$/)
    assert.equal(r.crm().length, 1)
    const mails = r.mails().map((m) => m.body)
    const to = mails.map((m) => m.personalizations[0].to[0].email)
    assert.ok(to.includes('tyler@groundwork-crm.com'), 'owner notification')
    assert.ok(!to.includes('jordan@cedargrove.example'), 'no email to the applicant in test mode')
    const conf = mails.find((m) => m.subject.startsWith('[TEST: would go to the applicant]'))
    assert.ok(conf, 'confirmation goes to the Groundwork inbox, marked as a test')
    assertNoPii(JSON.stringify(json), 'response')
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: live mode sends the confirmation to the applicant', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => crmOk())
  try {
    await post(env(db, { FOUNDING_COMMS_MODE: 'live' }), body())
    const to = r.mails().map((m) => m.body.personalizations[0].to[0].email)
    assert.ok(to.includes('jordan@cedargrove.example'))
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: duplicate submission returns the same reference and sends nothing twice', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => crmOk())
  try {
    const b = body()
    const one = await post(env(db), b)
    const mailsAfterFirst = r.mails().length
    const two = await post(env(db), b)
    assert.equal(two.json.reference, one.json.reference)
    assert.equal(r.mails().length, mailsAfterFirst, 'no second notification')
    assert.equal(r.crm().length, 1, 'no second CRM call')
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: concurrent double-click creates one record and one set of notifications', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => crmOk())
  try {
    const b = body()
    const [x, y] = await Promise.all([post(env(db), b), post(env(db), b)])
    assert.equal(x.json.reference, y.json.reference)
    const owner = r.mails().filter((m) => m.body.personalizations[0].to[0].email === 'tyler@groundwork-crm.com')
    assert.equal(owner.length, 1)
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: CRM failure holds the application and alerts the inbox without applicant details', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => new Response('down', { status: 503 }))
  try {
    const b = body()
    const { res, json } = await post(env(db), b)
    assert.equal(res.status, 200, 'the applicant is not asked to resubmit')
    assert.match(json.reference, /^gwh_[0-9a-f]{24}$/)
    const row = await findHeld(db as any, `gwfa_${b.applicationId}`)
    assert.equal(row?.status, 'held')
    assert.ok(row?.payload_json?.includes('Cedar Grove'), 'payload is recoverable')
    const alert = r.mails().find((m) => m.body.subject.startsWith('Action needed'))
    assert.ok(alert)
    assert.equal(alert.body.personalizations[0].to[0].email, 'contact@groundwork-crm.com')
    assertNoPii(JSON.stringify(alert.body), 'held alert')
    // retry: same application again answers with the same reference
    const again = await post(env(db), b)
    assert.equal(again.json.reference, json.reference)
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: held applications are delivered on retry and their payload erased', async () => {
  const db = new FakeD1Database()
  let up = false
  const r = recorder(() => (up ? crmOk() : new Response('down', { status: 503 })))
  try {
    const b = body()
    await post(env(db), b)
    up = true
    const out = await retryHeld(env(db), 5)
    assert.deepEqual(out, { attempted: 1, delivered: 1, stillHeld: 0 })
    const row = await findHeld(db as any, `gwfa_${b.applicationId}`)
    assert.equal(row?.status, 'delivered')
    assert.equal(row?.payload_json, null)
    assert.equal(r.crm().at(-1)?.body.submission_id, `gwfa_${b.applicationId}`, 'same idempotency key on retry')
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: no CRM configured holds the application; no database returns a safe 503', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => crmOk())
  try {
    const held = await post(env(db, { GW_CRM_INTAKE_URL: '' }), body())
    assert.match(held.json.reference, /^gwh_/)
    assert.equal(r.crm().length, 0)
    const none = await post(env(null, { GW_CRM_INTAKE_URL: '' }), body())
    assert.equal(none.res.status, 503)
    assertNoPii(JSON.stringify(none.json), '503 body')
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: invalid input returns 400 with field errors and no echo', async () => {
  const r = recorder(() => crmOk())
  try {
    const { res, json } = await post(env(null), body({ email: 'jordan-at-cedargrove', phone: '1' }))
    assert.equal(res.status, 400)
    assert.ok(json.fields.email && json.fields.phone)
    assertNoPii(JSON.stringify(json), '400 body')
    assert.equal(r.calls.length, 0)
  } finally {
    r.stub.restore()
  }
})

test('route: honeypot and too-fast submissions get a decoy success and do nothing', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => crmOk())
  try {
    const hp = await post(env(db), body({ website_url: 'http://spam.example' }))
    const fast = await post(env(db), body({ startedAt: Date.now() }))
    const missing = await post(env(db), body({ startedAt: undefined }))
    for (const x of [hp, fast, missing]) {
      assert.equal(x.json.ok, true)
      assert.match(x.json.reference, /^gwf_/)
    }
    assert.equal(r.calls.length, 0)
    assert.equal(db.raw('SELECT COUNT(*) AS n FROM founding_held_submissions')[0].n, 0)
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: rate limit per IP', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => crmOk())
  try {
    for (let i = 0; i < FOUNDING_RATE_LIMIT.max; i++) assert.equal((await post(env(db), body(), { ip: '198.51.100.7' })).res.status, 200)
    const blocked = await post(env(db), body(), { ip: '198.51.100.7' })
    assert.equal(blocked.res.status, 429)
    assert.equal((await post(env(db), body(), { ip: '198.51.100.8' })).res.status, 200, 'other IPs are unaffected')
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: preview and local hosts never reach the CRM or send email', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => crmOk())
  try {
    for (const host of ['https://pr-5.groundwork-crm-marketing.pages.dev', 'http://localhost:8788']) {
      const { json } = await post(env(db), body(), { host })
      assert.equal(json.preview, true)
    }
    assert.equal(r.calls.length, 0)
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route: malformed JSON is a plain 400', async () => {
  const res = await foundingRoutes.request(`${PROD}/api/founding-application`, { method: 'POST', body: '{', headers: { 'content-type': 'application/json' } }, env(null), ctx() as any)
  assert.equal(res.status, 400)
})

test('route: oversized or non-JSON bodies are refused before parsing', async () => {
  const big = JSON.stringify({ problem: 'x'.repeat(40 * 1024) })
  const r1 = await foundingRoutes.request(`${PROD}/api/founding-application`, { method: 'POST', body: big, headers: { 'content-type': 'application/json' } }, env(null), ctx() as any)
  assert.equal(r1.status, 413)
  const r2 = await foundingRoutes.request(`${PROD}/api/founding-application`, { method: 'POST', body: 'firstName=a', headers: { 'content-type': 'application/x-www-form-urlencoded' } }, env(null), ctx() as any)
  assert.equal(r2.status, 415)
})

test('retry endpoint requires a strong admin token and reports counts only', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => crmOk())
  try {
    const token = 't'.repeat(32)
    const call = (auth: string | null, e: any) =>
      foundingRoutes.request(`${PROD}/api/founding-application/retry-held`, { method: 'POST', headers: auth ? { Authorization: auth } : {} }, e, ctx() as any)
    assert.equal((await call(null, env(db, { FOUNDING_ADMIN_TOKEN: token }))).status, 401)
    assert.equal((await call('Bearer wrong', env(db, { FOUNDING_ADMIN_TOKEN: token }))).status, 401)
    assert.equal((await call('Bearer short', env(db, { FOUNDING_ADMIN_TOKEN: 'short' }))).status, 401, 'short tokens are refused')
    assert.equal((await call(`Bearer ${token}`, env(db, { FOUNDING_ADMIN_TOKEN: token, GW_CRM_INTAKE_URL: '' }))).status, 409)
    await holdSubmission(db as any, 'gwfa_x', buildCrmPayload(app(), { first: null, latest: null }, 'now'), 'unavailable', 503)
    const ok = await call(`Bearer ${token}`, env(db, { FOUNDING_ADMIN_TOKEN: token }))
    assert.equal(ok.status, 200)
    const j = (await ok.json()) as any
    assert.deepEqual(j, { ok: true, attempted: 1, delivered: 1, stillHeld: 0, held: 0 })
  } finally {
    r.stub.restore()
    db.close()
  }
})

test('route logs carry no applicant details', async () => {
  const db = new FakeD1Database()
  const r = recorder(() => new Response('down', { status: 503 }))
  const logs: string[] = []
  const orig = { log: console.log, error: console.error, warn: console.warn }
  console.log = console.error = console.warn = (...a: unknown[]) => void logs.push(a.map(String).join(' '))
  try {
    await post(env(db), body())
    await post(env(db), body({ email: 'bad' }))
  } finally {
    Object.assign(console, orig)
    r.stub.restore()
    db.close()
  }
  assertNoPii(logs.join('\n'), 'logs')
})

// ---- templates ------------------------------------------------------------

const PROMISES = /\$\s?\d|(?<!n’t |n't |not )guarantee(d)? (a place|acceptance|pricing)|you('|’)re (accepted|in)|approved|limited time|only \d+ (spots|places) left|hurry|act now|today only|discount of|\d+% off|free (forever|for life)|custom development|we will build/i

test('templates make no promises of acceptance, prices, dates, urgency or custom work', () => {
  for (const [key, fn] of Object.entries(TEMPLATES)) {
    const e = fn({ firstName: 'Sam', company: 'Acme Lawn', reference: 'gwf_abc' })
    assert.ok(e.subject && e.text, key)
    assert.ok(!PROMISES.test(e.subject + '\n' + e.text), `${key} contains a promise or urgency`)
    assert.ok(e.text.includes('Tyler'), `${key} is signed by a person`)
    assert.ok(!/devgroup@|build@|releases@|noreply@/.test(e.text), `${key} uses only approved addresses`)
  }
  assert.ok(TEMPLATES.confirmation({ firstName: 'Sam' }).text.includes('doesn’t guarantee a place'))
})

test('internal notification is marked [TEST] in test mode; held alert has no details', () => {
  const n = internalNotification({ reference: 'gwf_1', delivered: true, crmOpportunityId: 'opp_1', matched: false, lines: [['Name', 'Sam']], testMode: true })
  assert.ok(n.subject.startsWith('[TEST] '))
  const h = heldAlert({ reference: 'gwh_1', reason: 'unavailable', status: 503, heldCount: 2 })
  assert.ok(h.text.includes('gwh_1') && h.text.includes('503'))
})

// ---- page claims ----------------------------------------------------------

test('every capability the founding page says Groundwork replaces is available today', async () => {
  const { REPLACES } = await import('../../src/data/founding.ts')
  for (const r of REPLACES) assert.equal(claim(r.key).state, 'available', r.key)
})

// ---- analytics config -----------------------------------------------------

test('analytics stays off without valid IDs and widens the CSP only for configured tags', async () => {
  assert.equal(analyticsConfig({}), null)
  assert.equal(analyticsConfig({ GA4_MEASUREMENT_ID: 'UA-123', META_PIXEL_ID: 'abc' }), null)
  assert.deepEqual(analyticsConfig({ GA4_MEASUREMENT_ID: 'G-ABC1234' }), { ga4: 'G-ABC1234' })
  const csp = "default-src 'self'; script-src 'self'; connect-src 'self'; img-src 'self' data:"
  const ga = widenCsp(csp, { ga4: 'G-ABC1234' })
  assert.ok(ga.includes('https://www.googletagmanager.com') && !ga.includes('facebook'))
  const meta = widenCsp(csp, { metaPixel: '1234567890' })
  assert.ok(meta.includes('https://connect.facebook.net') && !meta.includes('google'))
  const res = await withAnalytics(
    new Response('<html><head></head><body></body></html>', { headers: { 'content-type': 'text/html', 'content-security-policy': csp } }),
    { ga4: 'G-ABC1234' }
  )
  const html = await res.text()
  assert.ok(html.includes(`<meta name="gw-analytics" content='{"ga4":"G-ABC1234"}'>`))
  const json = new Response('{}', { headers: { 'content-type': 'application/json' } })
  assert.equal(await withAnalytics(json, { ga4: 'G-ABC1234' }), json)
})
