// Delivers a Founding Customer application to the Groundwork CRM.
//
// Target: the CRM's trusted server-to-server intake, POST /api/commerce/contact
// (AvalonLC/Groundwork-crm src/commerce/contact-routes.ts). It authenticates a
// per-workspace integration token (Bearer gwi_..., scope commerce:lead), takes
// the tenant ONLY from that token, is idempotent on submission_id, matches an
// existing client by normalised email or phone, always opens a fresh
// opportunity in the workspace's first pipeline stage and writes an audit
// event. We reuse it rather than building a second lead database.
//
// Fields the route reads today: submission_id, name, email, phone, (address),
// service_line. Everything else below is sent as forward-compatible
// extensions that the route currently ignores; docs/founding/crm-handoff.md
// specifies the additive CRM change that stores them (raw submission,
// company, attribution, source label, follow-up task). Until that lands, the
// full application also reaches the owner through the internal notification.
//
// Configuration (Cloudflare Pages secrets, never in source):
//   GW_CRM_INTAKE_URL    e.g. https://groundwork-crm.com/api/commerce/contact
//   GW_CRM_INTAKE_TOKEN  gwi_... issued in Groundwork's own CRM workspace
// Without both, every application is held for retry (see held.ts).

import type { Attribution } from './attribution'
import { dedupeKeys, type FoundingApplication } from './schema'

export interface CrmEnv {
  GW_CRM_INTAKE_URL?: string
  GW_CRM_INTAKE_TOKEN?: string
}

export type CrmResult =
  | { ok: true; clientId: string; opportunityId: string; matched: boolean; matchReason: string | null }
  | { ok: false; reason: 'not_configured' | 'rejected' | 'unavailable'; status: number }

export const LEAD_SOURCE = 'Founding application'

export function submissionId(applicationId: string): string {
  return `gwfa_${applicationId}`
}

export function buildCrmPayload(app: FoundingApplication, attribution: Attribution, submittedAt: string) {
  return {
    submission_id: submissionId(app.applicationId),
    name: `${app.firstName} ${app.lastName}`.slice(0, 200),
    email: app.email,
    phone: app.phone,
    service_line: `${LEAD_SOURCE}: ${app.trade}`.slice(0, 100),
    // ---- extensions (stored once the CRM handoff change lands) ----
    source: LEAD_SOURCE,
    // Every founding applicant is a business. Accepted by the CRM as
    // "commercial" | "residential" (Groundwork-crm#1144); ignored before that.
    client_type: 'commercial' as const,
    company: app.company,
    website: app.website,
    dedupe: dedupeKeys(app),
    application: {
      trade: app.trade,
      service_area: app.serviceArea,
      office_employees: app.officeEmployees,
      field_employees: app.fieldEmployees,
      current_software: app.currentSoftware,
      problem: app.problem,
      migration_data: app.migrationData,
      timeframe: app.timeframe,
      demo_interest: app.demoInterest,
    },
    attribution,
    consent: app.consent,
    submitted_at: submittedAt,
  }
}

export function crmConfigured(env: CrmEnv): boolean {
  return !!(env.GW_CRM_INTAKE_URL && env.GW_CRM_INTAKE_TOKEN && /^https:\/\//.test(env.GW_CRM_INTAKE_URL))
}

export async function deliverToCrm(
  env: CrmEnv,
  payload: ReturnType<typeof buildCrmPayload>,
  fetchImpl: typeof fetch = fetch,
  timeoutMs = 8000
): Promise<CrmResult> {
  if (!crmConfigured(env)) return { ok: false, reason: 'not_configured', status: 0 }
  let res: Response
  try {
    res = await fetchImpl(env.GW_CRM_INTAKE_URL!, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${env.GW_CRM_INTAKE_TOKEN}` },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    })
  } catch {
    return { ok: false, reason: 'unavailable', status: 0 }
  }
  let body: Record<string, unknown> = {}
  try {
    body = (await res.json()) as Record<string, unknown>
  } catch {
    body = {}
  }
  if (res.ok && body.ok === true && typeof body.client_id === 'string' && typeof body.opportunity_id === 'string') {
    return {
      ok: true,
      clientId: body.client_id,
      opportunityId: body.opportunity_id,
      matched: body.matched === true,
      matchReason: typeof body.match_reason === 'string' ? body.match_reason : null,
    }
  }
  // 400/401/403 will not fix themselves on retry without a person; 429/5xx may.
  const rejected = res.status >= 400 && res.status < 500 && res.status !== 429
  return { ok: false, reason: rejected ? 'rejected' : 'unavailable', status: res.status }
}
