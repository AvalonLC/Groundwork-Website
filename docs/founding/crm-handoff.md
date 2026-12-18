# Founding Customer funnel: Groundwork CRM handoff

Audience: the Core lane (AvalonLC/Groundwork-crm) and the owner. The website side is built and
tested. This document lists what the CRM already does for the funnel, what the owner can configure
without code, and the small additive changes that would complete it. Evidence was read from
Groundwork-crm `origin/main` at `6df8772f` (2026-12-15). This session did not change the CRM repository.

## 1. What already works with no CRM code change

| Requirement (owner direction §14) | CRM today | Evidence |
| --- | --- | --- |
| Reuse the existing CRM, no second lead DB | The website posts to the existing trusted intake `POST /api/commerce/contact` | `src/commerce/contact-routes.ts` |
| Tenant-scoped | Tenant comes only from the integration token (`gwi_…`, scope `commerce:lead`); the body cannot choose a company | same file, auth + `integration.company_id` |
| Create or match a prospect | Matches an existing client by lowercased email or digits-only phone; otherwise creates one | `matchResult` in the same file |
| Idempotency | `UNIQUE(company_id, submission_id)`; a replay returns the same 200 body. The website sends `gwfa_<application uuid>` | `commerce_contact_submissions` |
| New Application stage | A fresh opportunity enters the company's default (first) pipeline stage, unassigned | `resolveDefaultPipelineStage` |
| Audit trail | An `audit_log` event per intake | same file |
| Submission time and source | `created_at`; `source = 'Groundwork Commerce'`; `service_line = 'Founding application: <trade>'` | same file |
| Rate limit | 60/min per integration | same file |

## 2. Owner configuration (no code)

1. **Token (blocked on Core, 2026-12-16).** The token must belong to Groundwork's own CRM workspace
   (`groundwork_platform`), with scope `commerce:lead`, a Commerce entitlement and a store. It cannot be
   minted safely yet: `groundwork_platform` is a protected anchor that is not in the tenant list, and the
   Website Integration screen works in whichever tenant is current. Core is landing a
   platform-owner-only setup and credential flow first
   ([Groundwork-crm#1144](https://github.com/AvalonLC/Groundwork-crm/issues/1144)).
   **Never use, copy or rotate another tenant's website credential (for example Avalon's) for this
   funnel**: the intake takes the tenant from the token, so a wrong token files applications in that
   tenant's CRM. Once the flow exists, put the token in the website's Cloudflare Pages secrets as
   `GW_CRM_INTAKE_TOKEN` and the URL (`https://groundwork-crm.com/api/commerce/contact`) as
   `GW_CRM_INTAKE_URL`, production environment only.
2. **Pipeline stages.** In the CRM's settings (`PUT /api/pipeline-stages`, admin or office manager), set
   the workspace's stages to the nine below, in this order. New applications land in the first.

   ```json
   ["New Application", "Qualified", "Demo Booked", "Demo Completed", "Pilot Proposed",
    "Pilot Active", "Customer Won", "Nurture", "Not Fit"]
   ```

3. **Follow-up task for Tyler.** Create an automation rule (Automations → new rule):
   trigger **A new lead comes in** (`lead_created`, delay 0 h), condition **Service line contains
   "Founding application"**, action **Create a task** (`create_task`) titled `Review founding application: {{record}}`,
   assigned to the user `gw_tyler`. The engine scans new leads by `created_at` every 10 minutes, so this
   fires for intake opportunities with no code change (`src/automation/triggers.ts`, `detectEvents`).
   Once #1144's intake fields ship (Groundwork-crm #1226), these opportunities carry
   `source = 'Founding application'`, so they no longer match the CRM's ready-made "new website lead"
   follow-up, which looks only for the sources `Groundwork Commerce`, `Website form` and `Website`. That is
   intended: the founding review task comes from this rule, keyed on the service line. A workspace that
   also wants the generic follow-up must add `Founding application` to that rule's sources itself.
   (Verified 2026-12-18: this rule still created Tyler's task against #1226 on local D1.)
4. **Assignment.** Jen has no Groundwork assignment. Leave intake opportunities unassigned (the
   pool) or assign them to Tyler; do not route them to anyone else.

## 3. Additive CRM change requested (Core lane, routine per release rules)

Status 2026-12-18: the Setup lane is building this under Groundwork-crm#1144 to the field names below,
with no renames. It stores the cleaned body (up to 16 KB), source, company, website, client type, both
touches, consent and `submitted_at` once per submission; a replay returns the first answer and writes
nothing. Unknown or malformed optional fields are ignored, never a 400. Until it is released the live
intake ignores the new fields. The website payload already matches (`src/lib/founding/crm.ts`).

The intake ignores unknown keys today, so the website already sends these fields; nothing breaks
before or after the change. Proposed as one additive migration (next free number, 0150 at the time of
reading) and an intake extension. No change to auth, payments or `wrangler` configuration.

| Field sent by the website | Store as | Why |
| --- | --- | --- |
| `source: "Founding application"` | opportunity `source` (when present, instead of `Groundwork Commerce`) | Reporting by source |
| `company`, `website` | client company name / website on a new client (a matched client is not changed) | The applicant is a business |
| `client_type: "commercial"` | client `type = 'Commercial'` on a new client (accepted: `commercial`, `residential`, any case; anything else ignored) | The applicant is not a residential customer |
| `dedupe{email, phone, company}` | kept inside the stored body only; matching stays email, then phone, within the token's company (agreed with the Setup lane, 2026-12-18) | Avoids cross-business merges on a company name |
| `application{…}` | raw JSON on `commerce_contact_submissions.payload_json` (new nullable column) | Preserve the original submission |
| `attribution.first`, `attribution.latest` | both touches stored; `campaign_id` and `source_platform` taken from `latest`, falling back to `first` (they stay inside each touch, not top level) | First- and latest-touch attribution |
| `consent{privacy, contact, version}` | `consent_json` on the submission row | Record what the applicant agreed to |
| `submitted_at` | `submitted_at` on the submission row | Time the visitor pressed submit (may precede delivery if held) |

Suggested migration sketch (additive only):

```sql
ALTER TABLE commerce_contact_submissions ADD COLUMN payload_json TEXT;
ALTER TABLE commerce_contact_submissions ADD COLUMN first_touch_json TEXT;
ALTER TABLE commerce_contact_submissions ADD COLUMN latest_touch_json TEXT;
ALTER TABLE commerce_contact_submissions ADD COLUMN campaign_id TEXT;
ALTER TABLE commerce_contact_submissions ADD COLUMN source_platform TEXT;
ALTER TABLE commerce_contact_submissions ADD COLUMN consent_json TEXT;
ALTER TABLE commerce_contact_submissions ADD COLUMN submitted_at TEXT;
CREATE INDEX IF NOT EXISTS idx_ccs_company_platform ON commerce_contact_submissions(company_id, source_platform, created_at);
```

Tests to add with it: the existing isolation sweep covers the new columns (company-scoped reads only);
an intake replay must not overwrite the stored payload; a `company` without email/phone match must not
merge into another tenant's client.

## 4. Field mapping (website → CRM)

| Form field | Payload key | CRM today | After §3 |
| --- | --- | --- | --- |
| First + last name | `name` | client + opportunity name | same |
| Work email (lowercased) | `email` | client + opportunity email, match key | same |
| Phone (digits) | `phone` | client + opportunity phone, match key | same |
| Company | `company` | not stored (in the owner notification) | client company, match key |
| Website | `website` | not stored | client website |
| Trade | `service_line` (`Founding application: <trade>`) and `application.trade` | opportunity service line | same |
| Primary service area | `application.service_area` | not stored (deliberately not sent as a street address) | payload |
| Office / field employees | `application.office_employees` / `field_employees` | not stored | payload |
| Current CRM/software, problem, data to migrate, timeframe, demo interest | `application.*` | not stored | payload |
| Consent (both boxes, versioned text) | `consent` | not stored | `consent_json` |
| Attribution | `attribution.first`, `attribution.latest` | not stored | touch columns |
| Application id | `submission_id = gwfa_<uuid>` | idempotency key | same |

Until §3 lands, the full application reaches Tyler in the internal notification email, so nothing
is lost; it is simply not yet structured in the CRM.

## 5. Stage events for measurement

| Stage reached in the CRM | Funnel event |
| --- | --- |
| New Application (intake) | `application_submit` (browser) |
| Qualified | `qualified_lead` |
| Demo Booked | `demo_booked` |
| Demo Completed | `demo_completed` |
| Pilot Active | `pilot_started` |
| Customer Won | `customer_won` |

These happen in the CRM, not in the browser, so they cannot be sent by the website's pixel. See
`analytics.md` for the server-side design (offline conversions through the Meta Conversions API and
GA4 Measurement Protocol), which stays off until the owner approves it.

## 6. Reporting (extend the existing surface; real data only)

Extend the CRM's existing pipeline and Today dashboard for the Groundwork workspace rather than adding
a reporting product. Measures, all company-scoped:

| Measure | Source |
| --- | --- |
| Applications by source platform / campaign / creative (`utm_content`) | submission rows (§3) |
| Qualified, demos booked, demos completed, pilots proposed, pilots active, customers won | opportunity stage counts |
| Stage-to-stage conversion | stage history (`lead_stage_changed` events already recorded by the engine) |
| Time since last follow-up | existing `gwAssistSignals` stale-lead and `new_lead_uncontacted` signals |
| Held / failed submissions | website `POST /api/founding-application/retry-held` reports `held`; the held alert emails contact@ |

Rule: when a measure has fewer than 5 records in the period, show **"Not enough data"** instead of a
percentage. Never show sample or projected numbers.

## 7. Not in scope

- The platform `gw_leads` / `gw_demos` tables: AGENTS.md says sales-process code must not touch them.
  This funnel uses the ordinary tenant pipeline of Groundwork's own workspace instead.
- Sending customer email from the CRM: the CRM's `sendEmail` uses `noreply@`, which the owner has
  excluded from customer-facing use. Templates in `templates.md` are sent by Tyler by hand until the
  owner approves an automated path.
