// Whole-site route / link / claim / metadata tests (MKT-09, MKT-11).
// Runs against the BUILT Worker (dist/_worker.js) in-process — no server,
// no network. Run `npm run build` first (npm run test:site does both).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const worker = (await import('../../dist/_worker.js')).default
const banned = JSON.parse(readFileSync(new URL('../claims/banned.json', import.meta.url), 'utf8'))
const PROD = 'https://groundwork-crm.info'
const env = {} // no DB, no SendGrid: forms must not send, chat must 503
const ctx = { waitUntil() {}, passThroughOnException() {} }

async function get(path, origin = PROD, init = {}) {
  return worker.fetch(new Request(origin + path, { redirect: 'manual', ...init }), env, ctx)
}
const strip = (html) =>
  html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ')

const sitemap = await (await get('/sitemap.xml')).text()
const PATHS = [...sitemap.matchAll(/<loc>https:\/\/groundwork-crm\.info([^<]*)<\/loc>/g)].map((m) => m[1] || '/')
const EXTRA = ['/login', '/start', '/signup', '/download']
const pages = new Map()
for (const p of [...PATHS, ...EXTRA]) {
  const r = await get(p)
  pages.set(p, { status: r.status, headers: r.headers, html: await r.text() })
}

test('sitemap lists a reasonable set of pages', () => {
  assert.ok(PATHS.length >= 40, `only ${PATHS.length} paths in sitemap`)
  assert.ok(!PATHS.includes('/case-studies'), 'redirected URL must not be in the sitemap')
})

test('every sitemap and utility route returns 200', () => {
  for (const [p, r] of pages) assert.equal(r.status, 200, `${p} → ${r.status}`)
})

test('no page contains a banned (unverified) claim', () => {
  const problems = []
  for (const [p, r] of pages) {
    const text = strip(r.html)
    for (const b of banned) if (new RegExp(b.pattern, 'i').test(text)) problems.push(`${p}: ${b.id} — ${b.why}`)
  }
  assert.deepEqual(problems, [])
})

test('every page has a title, description, canonical and exactly one h1', () => {
  const problems = []
  for (const [p, r] of pages) {
    const h = r.html
    if (!/<title>[^<]{5,}<\/title>/.test(h)) problems.push(`${p}: missing title`)
    if (!/<meta name="description" content="[^"]{20,}"/.test(h)) problems.push(`${p}: missing description`)
    if (!h.includes(`<link rel="canonical" href="${PROD}${p === '/' ? '/' : p}"`)) problems.push(`${p}: canonical`)
    const h1s = (h.match(/<h1[\s>]/g) || []).length
    if (h1s !== 1) problems.push(`${p}: ${h1s} h1 elements`)
    for (const img of h.match(/<img\b[^>]*>/g) || []) if (!/\salt=/.test(img)) problems.push(`${p}: img without alt`)
  }
  assert.deepEqual(problems, [])
})

test('every internal link resolves (200 or 301 to a 200)', async () => {
  const targets = new Set()
  for (const [, r] of pages)
    for (const m of r.html.matchAll(/href="(\/[^"#?]*)/g)) if (!m[1].startsWith('/static/')) targets.add(m[1])
  const broken = []
  for (const t of targets) {
    let r = await get(t)
    if (r.status === 301) {
      const loc = new URL(r.headers.get('location'), PROD)
      if (loc.origin !== PROD) continue // product handoff (groundwork-crm.com)
      r = await get(loc.pathname)
    }
    if (r.status !== 200) broken.push(`${t} → ${r.status}`)
  }
  assert.deepEqual(broken, [])
})

test('no dead "#" links in navigation, footer or CTAs', () => {
  const problems = []
  for (const [p, r] of pages) if (/<a[^>]+href="#"/.test(r.html)) problems.push(p)
  assert.deepEqual(problems, [])
})

test('structured data has no ratings, reviews or offers', () => {
  for (const [p, r] of pages) {
    for (const m of r.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const json = m[1]
      assert.doesNotThrow(() => JSON.parse(json), `${p}: invalid JSON-LD`)
      assert.ok(!/aggregateRating|"review"|"offers"/i.test(json), `${p}: rating/review/offer in JSON-LD`)
    }
  }
})

test('legacy URLs keep working via 301', async () => {
  for (const [from, to] of [['/case-studies', '/customers'], ['/book-demo', '/demo'], ['/solutions', '/trades'], ['/solutions/landscaping', '/trades/landscaping']]) {
    const r = await get(from)
    assert.equal(r.status, 301, from)
    assert.ok(r.headers.get('location').includes(to), `${from} → ${r.headers.get('location')}`)
  }
})

test('www redirects to the apex over https; previews are noindex; production is indexable', async () => {
  const w = await get('/pricing?x=1', 'https://www.groundwork-crm.info')
  assert.equal(w.status, 301)
  assert.equal(w.headers.get('location'), 'https://groundwork-crm.info/pricing?x=1')
  const prev = await get('/', 'https://pr-12.groundwork-crm-marketing.pages.dev')
  assert.match(prev.headers.get('x-robots-tag') || '', /noindex/)
  assert.equal(pages.get('/').headers.get('x-robots-tag'), null)
})

test('release marker is served without caching', async () => {
  const r = await get('/version.json')
  assert.equal(r.status, 200)
  const j = await r.json()
  assert.ok(typeof j.sha === 'string' && j.sha.length > 0)
  assert.match(r.headers.get('cache-control') || '', /no-store/)
})

test('login page never asks for a password on the marketing domain', () => {
  const h = pages.get('/login').html
  assert.ok(!/type="password"/.test(h), 'password field on marketing site')
  assert.ok(h.includes('href="https://groundwork-crm.com"'))
})

test('pricing calculator is server-rendered with real totals, never "$0" totals', () => {
  const h = pages.get('/pricing').html
  const totals = [...h.matchAll(/data-calc-total[^>]*>([^<]*)</g)].map((m) => m[1])
  assert.equal(totals.length, 3)
  for (const t of totals) assert.notEqual(t, '$0')
})

test('forms: honeypot drops silently; preview host never sends; production without key fails safely', async () => {
  const body = JSON.stringify({ name: 'Synthetic Test', email: 'qa@example.invalid', topic: 'Other', message: 'synthetic' })
  const headers = { 'content-type': 'application/json' }
  const hp = await get('/api/contact', PROD, { method: 'POST', headers, body: JSON.stringify({ ...JSON.parse(body), website: 'http://spam' }) })
  assert.deepEqual(await hp.json(), { ok: true })
  const prev = await get('/api/contact', 'https://pr-1.groundwork-crm-marketing.pages.dev', { method: 'POST', headers, body })
  assert.deepEqual(await prev.json(), { ok: true, preview: true })
  const missing = await get('/api/contact', PROD, { method: 'POST', headers, body: JSON.stringify({ email: 'x@example.invalid' }) })
  assert.equal(missing.status, 400)
})

test('chat answers 503 (not a crash) when no database is bound, as on previews', async () => {
  const r = await get('/api/chat', PROD, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sessionId: 'abcdefgh123', message: 'hi' }) })
  assert.equal(r.status, 503)
})

test('homepage carries the approved MKT-03 headline and the product family', () => {
  const home = strip(pages.get('/').html)
  assert.ok(home.includes('Run your service business in one place.'))
  assert.ok(home.includes('Manage customers, estimates, schedules, crews and job costs in one connected workspace. Keep the tools your business already relies on.'))
  for (const name of ['Groundwork CRM', 'Groundwork Finance', 'Groundwork Winter', 'Groundwork Connect', 'Groundwork AI']) {
    assert.ok(home.includes(name), `homepage lists ${name}`)
  }
})

test('product pages state their status; Winter says pilot and names its location limits', () => {
  for (const p of ['/products', '/products/winter', '/products/connect', '/products/ai']) assert.ok(PATHS.includes(p), `${p} in sitemap`)
  const winter = strip(pages.get('/products/winter').html)
  assert.match(winter, /Limited pilot/)
  assert.match(winter, /No background or locked-phone tracking/)
  assert.match(winter, /no weather or forecast feed/i)
  const ai = strip(pages.get('/products/ai').html)
  assert.match(ai, /In development/)
  assert.match(ai, /no AI model needed/i)
  // Sites and Exchange stay off the public site until approved and verified (issue #3).
  for (const [p, r] of pages) assert.ok(!/Groundwork (Sites|Exchange)\b/.test(strip(r.html)), `${p} must not advertise Sites or Exchange`)
})

test('old platform URLs redirect into the product family', async () => {
  for (const [from, to] of [['/platform', '/products'], ['/winter', '/products/winter']]) {
    const r = await get(from)
    assert.equal(r.status, 301, from)
    assert.ok((r.headers.get('location') || '').endsWith(to), `${from} → ${r.headers.get('location')}`)
  }
})
