-- Founding Customer applications the CRM could not accept yet (not configured,
-- unavailable or rejected). This is a recoverable outbox, not a lead
-- database: a row exists only until the application reaches the Groundwork
-- CRM, and its payload is erased on delivery. See src/lib/founding/held.ts.
--
-- id            random, unguessable reference (never an autoincrement)
-- submission_id gwfa_<application uuid>; also the CRM idempotency key
-- payload_json  the CRM payload; NULL once delivered
CREATE TABLE IF NOT EXISTS founding_held_submissions (
  id TEXT PRIMARY KEY,
  submission_id TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('held', 'delivered')),
  reason TEXT NOT NULL,
  http_status INTEGER NOT NULL DEFAULT 0,
  attempts INTEGER NOT NULL DEFAULT 0,
  payload_json TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  delivered_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_founding_held_status ON founding_held_submissions(status, created_at);
