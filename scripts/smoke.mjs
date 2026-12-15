#!/usr/bin/env node
// Post-deploy smoke check (MKT-10). Usage:
//   node scripts/smoke.mjs <base-url> [expected-sha] [--production]
// - Waits (up to ~3 min) for /version.json to report expected-sha, when given.
// - Checks every key route returns 200, legacy URLs still redirect, and no
//   page contains a banned claim (tests/claims/banned.json).
// - --production additionally requires that the response is indexable (no
//   X-Robots-Tag noindex); otherwise it requires noindex (preview safety).
// Exits non-zero on any failure. Read-only: GET requests only.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const [base, expectedSha] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const production = process.argv.includes('--production')
if (!base) {
  console.error('usage: node scripts/smoke.mjs <base-url> [expected-sha] [--production]')
  process.exit(2)
}
const banned = JSON.parse(readFileSync(join(here, '..', 'tests', 'claims', 'banned.json'), 'utf8'))

const ROUTES = [
  '/', '/product', '/product/platform', '/product/sales', '/product/financial', '/product/operations',
  '/product/mobile', '/features', '/trades', '/trades/landscaping', '/roles/owners', '/pricing',
  '/customers', '/faq', '/security', '/about', '/contact', '/demo', '/explore', '/login', '/download',
  '/robots.txt', '/sitemap.xml',
]
const REDIRECTS = { '/case-studies': '/customers', '/book-demo': '/demo', '/solutions': '/trades' }

const failures = []
const fail = (m) => { failures.push(m); console.log(`  ✗ ${m}`) }
const ok = (m) => console.log(`  ✓ ${m}`)

async function waitForSha() {
  if (!expectedSha) return
  const deadline = Date.now() + 180_000
  let last = ''
  while (Date.now() < deadline) {
    try {
      const r = await fetch(`${base}/version.json`, { cache: 'no-store' })
      const j = await r.json()
      last = j.sha
      if (j.sha === expectedSha) return ok(`release marker reports ${expectedSha.slice(0, 7)}`)
    } catch {}
    await new Promise((r) => setTimeout(r, 10_000))
  }
  fail(`release marker never reported ${expectedSha} (last saw ${last || 'nothing'})`)
}

function stripTags(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ')
}

await waitForSha()
for (const path of ROUTES) {
  const r = await fetch(base + path, { redirect: 'manual' })
  if (r.status !== 200) { fail(`${path} returned ${r.status}`); continue }
  const robots = r.headers.get('x-robots-tag') || ''
  if (production && /noindex/i.test(robots)) fail(`${path} is noindex on production`)
  if (!production && !/noindex/i.test(robots)) fail(`${path} is indexable on a non-production host`)
  if (path.endsWith('.txt') || path.endsWith('.xml')) { ok(path); continue }
  const text = stripTags(await r.text())
  const hits = banned.filter((b) => new RegExp(b.pattern, 'i').test(text))
  if (hits.length) fail(`${path} contains banned claim(s): ${hits.map((h) => h.id).join(', ')}`)
  else ok(path)
}
for (const [from, to] of Object.entries(REDIRECTS)) {
  const r = await fetch(base + from, { redirect: 'manual' })
  const loc = r.headers.get('location') || ''
  if (r.status !== 301 || !loc.includes(to)) fail(`${from} should 301 to ${to} (got ${r.status} ${loc})`)
  else ok(`${from} → ${to}`)
}

// MKT-03/04 prototypes: reviewable on previews, never served on production.
for (const path of ['/preview/home', '/preview/product/financial']) {
  const r = await fetch(base + path, { redirect: 'manual' })
  if (production && r.status !== 404) fail(`${path} must be 404 on production (got ${r.status})`)
  else if (!production && r.status !== 200) fail(`${path} should be reviewable on a preview (got ${r.status})`)
  else ok(`${path} ${production ? 'hidden' : 'reviewable'}`)
}

if (failures.length) {
  console.log(`\nSMOKE FAILED: ${failures.length} problem(s)`)
  process.exit(1)
}
console.log('\nSMOKE PASSED')
