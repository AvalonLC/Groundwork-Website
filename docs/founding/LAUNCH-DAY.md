# Founding Customer funnel: launch-day guide

## Readiness, any time

```bash
node scripts/launch-readiness.mjs --expect-sha <main head>
```

This is read-only and safe on production. It never sends an application, an email or a credential.
It checks:
- the release marker;
- that the founding page is live and indexable;
- that the intake and retry routes are live and protected;
- that pricing is still unpublished and held pages are private;
- that the CRM is up, live payments are off, and the CRM intake refuses requests without a credential.

It then lists every owner gate, with how to confirm each one. Snapshot on 2026-12-27: all automated
rows green, except the three founding rows, which wait on PR #5.

## Launch order

1. Migration 0003 (`MIGRATION-0003.md`).
2. Merge PR #5. The deploy runs the smoke check itself and rolls back automatically if it fails.
3. CRM credential and the three Pages secrets, then retry the deployment (`crm-handoff.md` §2.1).
4. Run the readiness report. Every website and CRM row should be green.
5. Tyler submits one real application and checks the prospect, the task, the owner email and the
   `[TEST]` confirmation.
6. Only then, and as separate owner decisions: legal sign-off, live applicant email, any sharing or
   promotion. No ads or spend.

## What to watch on the day, and where

| Signal | Where to read it | Healthy |
| --- | --- | --- |
| Applications received | CRM pipeline, stage **New Application**, source "Founding application" | Each one has a Tyler review task |
| Held applications (CRM unreachable or rejected) | Alert email to contact@ (no applicant details); count from `POST /api/founding-application/retry-held` with `FOUNDING_ADMIN_TOKEN` | 0 |
| Delivery errors | Cloudflare Pages → Functions logs: `founding_application_held`, `founding_application_hold_failed` | None |
| Page visits | Cloudflare Web Analytics, which is cookie-free and already allowed by the CSP | n/a |
| Funnel steps (view → start → submit → demo click) | GA4, only if an ID is configured and the visitor consents (`analytics.md`). Otherwise not collected | n/a |
| Where applicants came from | Each CRM submission's stored first/latest touch, `campaign_id` and `source_platform` (Groundwork-crm #1226) | n/a |

## Stop or roll back

- **Pause delivery:** unset `GW_CRM_INTAKE_TOKEN`. Applications are then held and alerted, not lost.
- **Withdraw the page:** revert PR #5 on `main`. The deploy and smoke check run as usual.
- **Database:** see the rollback section of `MIGRATION-0003.md`.
