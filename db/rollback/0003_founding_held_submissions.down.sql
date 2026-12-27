-- Rollback for migrations/0003_founding_held_submissions.sql.
--
-- Use ONLY if the founding funnel is being withdrawn. Before running it:
--   1. Pause the funnel: revert PR #5 on main (or unset GW_CRM_INTAKE_TOKEN so
--      nothing new is delivered), so no new rows are written.
--   2. Check for held applications: they are real applicants not yet in the CRM.
--        SELECT count(*) FROM founding_held_submissions WHERE status = 'held';
--      If the count is not 0, deliver them first (POST /api/founding-application/retry
--      with the admin token) or have the owner copy them out. Do not drop held rows.
--   3. Prefer D1 Time Travel to this file when the goal is "undo the last change":
--        wrangler d1 time-travel restore groundwork-crm-marketing-production --bookmark=<bookmark recorded before 0003>
--
-- This touches only the founding outbox. Chat tables (0001, 0002) are not affected.
-- It also removes 0003's row from d1_migrations so the migration can be re-applied later.
DROP INDEX IF EXISTS idx_founding_held_status;
DROP TABLE IF EXISTS founding_held_submissions;
DELETE FROM d1_migrations WHERE name = '0003_founding_held_submissions.sql';
