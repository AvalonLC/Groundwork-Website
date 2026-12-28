# Founding Customer funnel: architecture

Owner direction, 2026-12-15, Phase 2. Kept separate from the Website 2.0 PR.

## Journey

```
Visitor (campaign link, search, referral, direct)
  │  funnel.js records first and latest touch (lowercase UTM, campaign id, platform, landing path)
  ▼
/founding-customers  ── "Try the interactive demo" → /explore
  │  application form (client validation, honeypot, single-flight submit, stable applicationId)
  ▼
POST /api/founding-application  (src/routes/founding.ts)
  │  JSON only · honeypot + 3 s minimum fill · server validation · attribution allow-list
  │  per-IP rate limit (3 per 10 min) · preview/local hosts: synthetic success, nothing sent
  ▼
Groundwork CRM  POST /api/commerce/contact  (Groundwork's own workspace, Bearer gwi_ token)
  │  tenant from the token only · idempotent on submission_id · matches client by email/phone
  │  opens an opportunity in the workspace's first pipeline stage ("New Application") · audit event
  │
  ├─ delivered → reference gwf_… · owner notification (Tyler) · confirmation (test mode: to contact@, marked [TEST])
  └─ not delivered → held in the website's D1 outbox (gwh_… reference), inbox alert with no applicant details,
                     retried on the next application and via the admin retry endpoint
  ▼
Tyler: demo booking (Google Calendar appointment link on the success panel and in the emails),
follow-up task, stage changes Qualified → Demo Booked → … → Customer Won / Nurture / Not Fit in the CRM
  ▼
Reporting: the CRM's own pipeline and dashboard (see crm-handoff.md §6)
```

There is no second lead database. The website's D1 table `founding_held_submissions` is an
outbox: a row holds a payload only until the CRM accepts it, then the payload is set to NULL.
Rows for delivered applications keep only the opaque reference, the submission id and timestamps,
so a repeated submission (double-click, network retry) is answered with the same reference
without sending anything twice.

## Files

| Path | Purpose |
| --- | --- |
| `src/pages/founding.tsx` | The page: hero, who it's for, what it replaces, migration, onboarding, benefits, qualification, steps, application, FAQ, privacy box |
| `src/data/founding.ts` | "What it replaces" rows, each tied to an available claim (tested) |
| `src/lib/founding/schema.ts` | Field options, consent text + version, limits, `validateApplication`, normalisers, dedupe keys |
| `src/lib/founding/attribution.ts` | Touch model, server-side sanitiser (allow-list, lowercase, PII rejection), first/latest merge |
| `src/lib/founding/crm.ts` | CRM payload and delivery adapter (timeout, classification: rejected / unavailable / not_configured) |
| `src/lib/founding/held.ts` | Outbox: hold, find, list, mark delivered (erases payload), record delivered |
| `src/lib/founding/templates.ts` | Confirmation, qualified demo booking, reminder, post-demo, pilot invitation, nurture, internal notification, held alert |
| `src/lib/founding/analytics-config.ts` | Env-gated GA4 / Meta config, CSP widening, meta injection |
| `src/routes/founding.ts` | `POST /api/founding-application`, `POST /api/founding-application/retry-held` |
| `public/static/funnel.js` | Attribution capture, consent banner, GA4/Meta loaders, `gwTrack` event layer, form handler |
| `migrations/0003_founding_held_submissions.sql` | Outbox table |
| `tests/unit/founding.test.ts` | 30 unit/route tests |
| `tests/site/site.test.mjs` | Page, entry points, analytics gating, API safety on the built worker |
| `scripts/qa/founding.cjs` | Browser checks: keyboard, phones, double-click, retry, rate limit, UTM, consent, PII, axe |

## Configuration (all optional; the safe default is "off")

| Name | Kind | Effect when unset |
| --- | --- | --- |
| `GW_CRM_INTAKE_URL` | secret/var | Applications are held, not delivered |
| `GW_CRM_INTAKE_TOKEN` | secret | Applications are held, not delivered |
| `FOUNDING_COMMS_MODE` | var | Test mode: the applicant confirmation goes to contact@ marked [TEST] |
| `FOUNDING_ADMIN_TOKEN` | secret (≥ 24 chars) | Retry endpoint refuses every call |
| `GA4_MEASUREMENT_ID` | var (`G-…`) | No GA4, no banner |
| `META_PIXEL_ID` | var (digits) | No Meta Pixel, no banner |
| `SENDGRID_API_KEY` | secret (exists) | No email is sent |

## Privacy rules (each is tested)

- The response carries only `{ok, reference}` or field errors that never echo input.
- Logs carry event names and HTTP statuses only.
- The form posts JSON with `method="post"`, so answers never appear in a URL even without JavaScript.
- Browser analytics events use an allow-list of parameters (page path, platform, UTM tags).
- The held alert names a reference and a reason, never the applicant.
- References are random (`gwh_`) or derived from a random UUID (`gwf_`), never sequential.
