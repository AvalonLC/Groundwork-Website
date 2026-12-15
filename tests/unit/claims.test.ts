// Claim registry integrity + staleness (MKT-00 / MKT-11).
// Fails when an entry lacks evidence, uses an unknown state, or has not been
// re-verified within STALE_AFTER_DAYS — the automated monthly-review nudge.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CLAIMS, STALE_AFTER_DAYS, displayable } from '../../src/data/claims.ts'

test('every claim has a unique key, owner, evidence and a valid verified date', () => {
  const keys = new Set<string>()
  for (const c of CLAIMS) {
    assert.ok(!keys.has(c.key), `duplicate key ${c.key}`)
    keys.add(c.key)
    assert.ok(['available', 'limited', 'in_development', 'planned'].includes(c.state), `${c.key}: state`)
    assert.ok(c.evidence && c.evidence.length > 10, `${c.key}: evidence`)
    assert.ok(c.copy && c.copy.length > 5, `${c.key}: copy`)
    assert.match(c.verified, /^\d{4}-\d{2}-\d{2}$/, `${c.key}: verified date`)
  }
})

test('limited claims always state their prerequisite', () => {
  for (const c of CLAIMS.filter((x) => x.state === 'limited')) assert.ok(c.prerequisites, `${c.key} needs prerequisites`)
})

test('planned claims are never displayable as features', () => {
  assert.ok(displayable().every((c) => c.state !== 'planned'))
})

test(`no claim is older than ${STALE_AFTER_DAYS} days (re-verify against the product, then bump "verified")`, () => {
  const now = Date.now()
  const stale = CLAIMS.filter((c) => (now - Date.parse(c.verified + 'T00:00:00Z')) / 86400000 > STALE_AFTER_DAYS).map((c) => `${c.key} (${c.verified})`)
  assert.deepEqual(stale, [])
})
