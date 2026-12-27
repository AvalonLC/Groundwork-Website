// Staging verification for D1 migrations, on a throwaway local D1 (Miniflare
// via wrangler --local). Never touches a remote database.
//
// It reproduces production's order: apply 0001-0002 first (what production
// already has), write a sample chat row, then apply the remaining migrations
// the way `wrangler d1 migrations apply` will in production, and checks:
//   - only the new migrations run, and re-running is a no-op;
//   - founding_held_submissions has the expected columns, CHECK, UNIQUE, index;
//   - existing chat data is untouched;
//   - the rollback file removes only the outbox, and 0003 re-applies cleanly.
//
// Usage: node scripts/db/verify-migrations.mjs
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, copyFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import assert from 'node:assert/strict'

const root = resolve(new URL('../..', import.meta.url).pathname)
const work = mkdtempSync(join(tmpdir(), 'gw-d1-verify-'))
const migDir = join(work, 'migrations')
const state = join(work, 'state')
mkdirSync(migDir)
const all = readdirSync(join(root, 'migrations')).filter((f) => /^\d{4}_.*\.sql$/.test(f)).sort()
const baseline = all.filter((f) => f < '0003')
const added = all.filter((f) => f >= '0003')

writeFileSync(
  join(work, 'wrangler.jsonc'),
  JSON.stringify({
    name: 'gw-d1-verify',
    compatibility_date: '2026-07-08',
    d1_databases: [{ binding: 'DB', database_name: 'verify', database_id: '00000000-0000-0000-0000-000000000000', migrations_dir: 'migrations' }],
  })
)

// The repo's pinned wrangler (the same one the production apply step uses),
// never a network-resolved one, and never with Cloudflare credentials: this
// check is local-only by construction.
const WRANGLER_BIN = join(root, 'node_modules', 'wrangler', 'bin', 'wrangler.js')
const childEnv = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('CLOUDFLARE_') && !k.startsWith('CF_')))
const wrangler = (...args) =>
  execFileSync(process.execPath, [WRANGLER_BIN, ...args, '--local', '--persist-to', state], {
    cwd: work,
    env: { ...childEnv, CI: '1', WRANGLER_SEND_METRICS: 'false' },
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
const sql = (command) => {
  const out = wrangler('d1', 'execute', 'DB', '--json', '--command', command)
  return JSON.parse(out.slice(out.indexOf('[')))[0].results
}
const applied = () => sql('SELECT name FROM d1_migrations ORDER BY id').map((r) => r.name)
const step = (m) => console.log(`ok - ${m}`)

try {
  for (const f of baseline) copyFileSync(join(root, 'migrations', f), join(migDir, f))
  wrangler('d1', 'migrations', 'apply', 'DB')
  assert.deepEqual(applied(), baseline)
  step(`baseline applied (production today): ${baseline.join(', ')}`)

  sql("INSERT INTO chat_sessions (id) VALUES ('verify-session')")
  const chatBefore = sql('SELECT count(*) n FROM chat_sessions')[0].n

  for (const f of added) copyFileSync(join(root, 'migrations', f), join(migDir, f))
  const out = wrangler('d1', 'migrations', 'apply', 'DB')
  for (const f of added) assert.ok(out.includes(f), `${f} applied`)
  assert.deepEqual(applied(), all)
  step(`new migrations applied: ${added.join(', ')}`)

  const again = wrangler('d1', 'migrations', 'apply', 'DB')
  assert.match(again, /No migrations to apply/i)
  step('re-apply is a no-op')

  const cols = sql('PRAGMA table_info(founding_held_submissions)').map((c) => c.name)
  assert.deepEqual(cols, ['id', 'submission_id', 'status', 'reason', 'http_status', 'attempts', 'payload_json', 'created_at', 'updated_at', 'delivered_at'])
  const idx = sql("SELECT name FROM sqlite_master WHERE type='index' AND tbl_name='founding_held_submissions'").map((r) => r.name)
  assert.ok(idx.includes('idx_founding_held_status'))
  step('outbox schema and index as expected')

  sql("INSERT INTO founding_held_submissions (id, submission_id, status, reason) VALUES ('r1', 'gwfa_x', 'held', 'unavailable')")
  assert.throws(() => sql("INSERT INTO founding_held_submissions (id, submission_id, status, reason) VALUES ('r2', 'gwfa_x', 'held', 'unavailable')"))
  assert.throws(() => sql("INSERT INTO founding_held_submissions (id, submission_id, status, reason) VALUES ('r3', 'gwfa_y', 'bogus', 'unavailable')"))
  const row = sql("SELECT created_at, attempts FROM founding_held_submissions WHERE id='r1'")[0]
  assert.match(row.created_at, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/)
  assert.equal(row.attempts, 0)
  step('UNIQUE(submission_id), status CHECK and defaults enforced')

  assert.equal(sql('SELECT count(*) n FROM chat_sessions')[0].n, chatBefore)
  step('existing chat data untouched')

  sql("DELETE FROM founding_held_submissions")
  wrangler('d1', 'execute', 'DB', '--file', join(root, 'db/rollback/0003_founding_held_submissions.down.sql'))
  assert.equal(sql("SELECT count(*) n FROM sqlite_master WHERE name='founding_held_submissions'")[0].n, 0)
  assert.deepEqual(applied(), baseline)
  assert.equal(sql('SELECT count(*) n FROM chat_sessions')[0].n, chatBefore)
  step('rollback removes only the outbox and its migration record')

  wrangler('d1', 'migrations', 'apply', 'DB')
  assert.deepEqual(applied(), all)
  step('0003 re-applies cleanly after rollback')
  console.log('\nmigration verification passed')
} finally {
  rmSync(work, { recursive: true, force: true })
}
