# Founding Customer funnel: safe launch checklist

Owner direction: "Do not enable broad public promotion, customer email automation or paid advertising
until that representative journey is reviewed." Every step below is off by default.

| # | Step | Who | Default today |
| --- | --- | --- | --- |
| 1 | Review the representative journey (`journey.md`) and the screenshots in `docs/design/website-2/founding/` | Owner | — |
| 2 | Merge Website 2.0 (PR #4), then this PR, through the normal review and release process | Owner | PR #4 merged and live; this PR not merged |
| 3 | Apply `migrations/0003_founding_held_submissions.sql` to production D1 **before** merging: Actions → "D1 migrations (owner-run)" (`MIGRATION-0003.md`; backup bookmark + verification built in) | Owner / release | Not applied; verified on local D1 in CI |
| 4 | In Groundwork's own CRM workspace (`groundwork_platform`): Commerce entitlement + store, `gwi_` token with `commerce:lead`, through the platform-owner flow from Groundwork-crm#1144. Never reuse another tenant's credential | Tyler (one visit; steps in `crm-handoff.md` §2.1) | Ready: credential panel live since 2026-12-25 (Groundwork-crm #1413). Not minted yet |
| 5 | Set the nine pipeline stages and the Tyler follow-up rule (`crm-handoff.md` §2) | Owner / Company Setup | Built by #1222/#1224 (released); confirm in the workspace |
| 6 | Set `GW_CRM_INTAKE_URL`, `GW_CRM_INTAKE_TOKEN`, `FOUNDING_ADMIN_TOKEN` for production only, then retry the latest deployment; confirm the panel row reads Active (`crm-handoff.md` §2.1) | Tyler | Unset → applications held + alerted |
| 7 | Submit one real test application on production; confirm the prospect, the task, the owner email and the `[TEST]` confirmation | Tyler | — |
| 8 | Legal: approve `/privacy#founding` and the consent wording (`docs/legal-review.md` items 12–13) | Owner / counsel | Draft |
| 9 | Switch the applicant confirmation to live (`FOUNDING_COMMS_MODE=live`) | Owner | Test mode |
| 10 | Optional: GA4 / Meta Pixel IDs (`analytics.md`) after legal sign-off on consent | Owner | Off |
| 11 | Optional: CRM additive change for company, attribution and raw payload (`crm-handoff.md` §3) | Core lane | Done: Groundwork-crm #1226 merged (6b7af542) and released 2026-12-19; journey rerun passed |
| 12 | Promotion: share the page; paid advertising only by a separate owner decision with a budget | Owner | Not promoted; no ads, no spend |

Readiness at any time: `node scripts/launch-readiness.mjs` (read-only; see `LAUNCH-DAY.md`).

Rollback: revert the PR, or unset `GW_CRM_INTAKE_TOKEN` to pause delivery (applications are then held
and alerted, not lost). See `RUNBOOK.md`.
