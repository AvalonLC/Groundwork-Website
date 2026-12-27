# Migration 0003 (founding outbox): release procedure

`migrations/0003_founding_held_submissions.sql` adds one table and one index to the website's
production D1 database (`groundwork-crm-marketing-production`). It is additive: no existing table or
row changes. It must be applied **before** PR #5 is merged, so this tooling and the migration file ship first in
their own small PR (GitHub only runs a manual workflow from `main`). The table is unused until PR #5. Without the table, a CRM outage or an
unconfigured token makes the form answer 503 ("please try again") instead of holding the application.

## 1. Staging verification (automatic, every CI run)

`npm run test:migrations` (`scripts/db/verify-migrations.mjs`) runs in CI and in the owner workflow
before anything remote. It builds a throwaway local D1 database and:

1. applies 0001–0002 (what production has today) and writes a sample chat row;
2. applies the pending migrations the way production will (`wrangler d1 migrations apply`);
3. re-applies (must be a no-op);
4. checks the outbox columns, index, `UNIQUE(submission_id)`, the `status` CHECK and defaults;
5. checks the chat row is untouched;
6. runs the rollback file and checks that only the outbox and its `d1_migrations` row are gone;
7. re-applies 0003 cleanly.

Last local run, 2026-12-27: all seven steps passed in 53 s.

A remote staging database was not used: the session's Cloudflare credential has no D1 permission,
and creating databases is the owner's call. The local check runs the same SQL with the same wrangler
migration runner.

## 2. Production apply (owner)

GitHub → Actions → **D1 migrations (owner-run)** → Run workflow:

1. `mode = status` first. Read-only. It lists applied and pending migrations (expect 0001 and 0002
   applied, 0003 pending) and prints a Time Travel bookmark.
2. `mode = apply`, `confirm = apply to production`. The workflow:
   - reruns the local verification;
   - records the **backup point**, a Time Travel bookmark, in the run summary;
   - applies the pending migrations;
   - checks that the table and index exist. It reads names only, never row data.

Equivalent by hand: `npm run db:migrate:prod`. Since 2026-12-27 that script passes `--remote`.
Before that it only migrated a local database.

## 3. Rollback

- **Undo everything since the bookmark:**
  `wrangler d1 time-travel restore groundwork-crm-marketing-production --bookmark=<bookmark from the run summary>`.
  This also reverts chat rows written since then, so use it only right after the apply.
- **Remove only the outbox:** `db/rollback/0003_founding_held_submissions.down.sql`. Read its header
  first. Pause the funnel and make sure no `held` rows remain, because those are real applicants not
  yet in the CRM.

## 4. Order of release steps

1. Apply 0003 (above).
2. Merge PR #5 (owner). Production deploy and smoke run automatically.
3. Set the CRM secrets (`LAUNCH-CHECKLIST.md` row 6). Until then applications are held and alerted.
