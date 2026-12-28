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
  '/customers', '/faq', '/security', '/privacy', '/terms', '/about', '/contact', '/demo', '/explore', '/login', '/download',
  '/products', '/products/connect', '/products/ai', '/founding-customers',
  '/robots.txt', '/sitemap.xml',
]
const REDIRECTS = { '/case-studies': '/customers', '/book-demo': '/demo', '/solutions': '/trades', '/platform': '/products' }

const failures = []
const fail = (m) => { failures.push(m); console.log(`  ✗ ${m}`) }
const ok = (m) => console.log(`  ✓ ${m}`)

// Cloudflare rolls a new deployment out across its edge over a short window,
// so one request can reach the new deployment while the next still reaches the
// old one. Require the marker on several consecutive reads before checking
// routes, and re-read a route that fails before reporting it (each retry
// re-checks the marker, so a stale edge is never mistaken for a broken page).
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function markerSha() {
  try {
    const r = await fetch(`${base}/version.json`, { cache: 'no-store' })
    return (await r.json()).sha
  } catch {
    return ''
  }
}

async function waitForSha() {
  if (!expectedSha) return
  const deadline = Date.now() + 240_000
  let last = ''
  let streak = 0
  while (Date.now() < deadline) {
    last = await markerSha()
    streak = last === expectedSha ? streak + 1 : 0
    if (streak >= 3) return ok(`release marker reports ${expectedSha.slice(0, 7)} on 3 consecutive reads`)
    await sleep(streak ? 5_000 : 10_000)
  }
  fail(`release marker never reported ${expectedSha} consistently (last saw ${last || 'nothing'})`)
}

const requestOptions = {
  redirect: 'manual',
  cache: 'no-store',
  // Cloudflare can briefly serve a cached page from the previous deployment
  // after version.json has moved. Force revalidation during the release gate.
  headers: { 'cache-control': 'no-cache' },
}

async function fetchSettled(path) {
  let r
  for (let attempt = 0; attempt < 4; attempt++) {
    r = await fetch(base + path, requestOptions)
    if (r.status < 400) return r
    if (!expectedSha) return r
    console.log(`  … ${path} returned ${r.status}; marker ${(await markerSha()).slice(0, 7)}; retrying`)
    await sleep(10_000)
  }
  return r
}

function stripTags(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ')
}

async function inspectRoute(path) {
  const r = await fetch(base + path, requestOptions)
  if (r.status !== 200) return `${path} returned ${r.status}`

  const robots = r.headers.get('x-robots-tag') || ''
  if (production && /noindex/i.test(robots)) return `${path} is noindex on production`
  if (!production && !/noindex/i.test(robots)) return `${path} is indexable on a non-production host`
  if (path.endsWith('.txt') || path.endsWith('.xml')) return ''

  const text = stripTags(await r.text())
  const hits = banned.filter((b) => new RegExp(b.pattern, 'i').test(text))
  return hits.length ? `${path} contains banned claim(s): ${hits.map((h) => h.id).join(', ')}` : ''
}

async function checkRouteSettled(path) {
  let problem = ''
  for (let attempt = 0; attempt < 6; attempt++) {
    problem = await inspectRoute(path)
    if (!problem) return ok(path)
    if (!expectedSha || attempt === 5) break

    const current = await markerSha()
    console.log(`  … ${problem}; marker ${current.slice(0, 7) || 'missing'}; revalidating route`)
    await sleep(10_000)
  }
  fail(problem)
}

await waitForSha()
for (const path of ROUTES) await checkRouteSettled(path)

for (const [from, to] of Object.entries(REDIRECTS)) {
  const r = await fetchSettled(from)
  const loc = r.headers.get('location') || ''
  if (r.status !== 301 || !loc.includes(to)) fail(`${from} should 301 to ${to} (got ${r.status} ${loc})`)
  else ok(`${from} → ${to}`)
}


// Held pages (owner hold, issue #3): never served on production.
for (const path of ['/products/winter']) {
  const r = await fetch(base + path, { redirect: 'manual', cache: 'no-store' })
  if (production && r.status !== 404) fail(`${path} is held and must be 404 on production (got ${r.status})`)
  else if (!production && !/noindex/i.test(r.headers.get('x-robots-tag') || '')) fail(`${path} preview must be noindex`)
  else ok(`${path} ${production ? 'held (404)' : 'private preview (noindex)'}`)
}

if (failures.length) {
  console.log(`\nSMOKE FAILED: ${failures.length} problem(s)`)
  process.exit(1)
}
console.log('\nSMOKE PASSED')
