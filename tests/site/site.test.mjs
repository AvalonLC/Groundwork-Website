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

test('pricing is unpublished on production: no prices, no calculator, no draft bundle', async () => {
  const h = pages.get('/pricing').html
  assert.ok(!h.includes('data-pricing-calc'), 'calculator rendered on production')
  assert.ok(!h.includes('/draft/pricing.js'), 'draft pricing bundle referenced on production')
  assert.match(strip(h), /pricing isn.t published yet/i)
  assert.ok(h.includes('mailto:contact@groundwork-crm.com'))
  const draft = await get('/draft/pricing.js')
  assert.equal(draft.status, 404)
  // No plan price, per-user rate or AI package price on any public page.
  // (Sample-data amounts such as "$340/visit" in product mocks are fine.)
  const price = /\$\s?\d[\d,]*(\.\d+)?\s*(\/|per\s)\s*(mo|month|user|seat)\b/i
  const problems = []
  for (const [p, r] of pages) if (price.test(strip(r.html))) problems.push(`${p}: ${strip(r.html).match(price)[0]}`)
  for (const [p, r] of pages) if (/data-pricing-calc|\/static\/pricing\.js|\/draft\/pricing\.js/.test(r.html)) problems.push(`${p}: pricing script`)
  assert.deepEqual(problems, [])
})

test('preview pricing shows the draft calculator in test mode, with real totals', async () => {
  const PREVIEW = 'https://pr-4.groundwork-crm-marketing.pages.dev'
  const r = await get('/pricing', PREVIEW)
  const h = await r.text()
  assert.match(strip(h), /Test mode/)
  assert.match(strip(h), /not an offer/i)
  assert.match(h, /<script src="\/draft\/pricing\.js\?v=[^"]+"><\/script>/)
  const totals = [...h.matchAll(/data-calc-total[^>]*>([^<]*)</g)].map((m) => m[1])
  assert.equal(totals.length, 3)
  for (const t of totals) assert.notEqual(t, '$0')
  assert.ok(!/AI (package|allowance)|actions\/mo|data-calc-ai/i.test(h), 'AI allowance in the draft calculator')
  const js = await get('/draft/pricing.js', PREVIEW)
  assert.equal(js.status, 200)
  assert.match(js.headers.get('content-type'), /javascript/)
  assert.match(await js.text(), /GroundworkPricing/)
})

test('only the approved contact addresses are published', async () => {
  const allowed = new Set(['contact', 'support', 'security', 'billing'])
  const problems = []
  const check = (where, text) => {
    for (const m of text.matchAll(/([a-z0-9._-]+)@groundwork-crm\.(com|info)/gi)) if (!allowed.has(m[1].toLowerCase())) problems.push(`${where}: ${m[0]}`)
  }
  for (const [p, r] of pages) check(p, r.html)
  for (const f of ['site.js', 'chat-widget.js']) check(f, readFileSync(new URL(`../../public/static/${f}`, import.meta.url), 'utf8'))
  assert.deepEqual(problems, [])
  const contact = strip(pages.get('/contact').html)
  for (const a of allowed) assert.ok(contact.includes(`${a}@groundwork-crm.com`), `/contact is missing ${a}@`)
})

test('privacy and terms are linked from every page and make no unverified promises', () => {
  for (const [p, r] of pages) {
    assert.ok(r.html.includes('href="/privacy"'), `${p}: no privacy link`)
    assert.ok(r.html.includes('href="/terms"'), `${p}: no terms link`)
  }
  for (const p of ['/privacy', '/terms']) {
    const t = strip(pages.get(p).html)
    assert.match(t, /under legal review/i)
    assert.ok(!/SOC ?2|ISO ?27001|HIPAA|GDPR[- ]compliant|99\.\d+ ?%|uptime|AES-?256|deleted (within|after) \d+/i.test(t), `${p}: unverified claim`)
  }
  const privacy = strip(pages.get('/privacy').html)
  assert.match(privacy, /does not set cookies/)
  assert.match(privacy, /Cloudflare Web Analytics/)
  assert.match(privacy, /OpenAI/)
  assert.match(privacy, /SendGrid/)
})

test('site assistant widget offers no price estimates or savings figures', () => {
  const js = readFileSync(new URL('../../public/static/chat-widget.js', import.meta.url), 'utf8')
  const ctx = js.slice(js.indexOf('var PAGE_CONTEXT'), js.indexOf('// Smarter chip suggestions'))
  assert.ok(ctx.length > 200)
  assert.ok(!/estimate (pricing|my|a real)|pricing estimate|time savings|save your team|compare (growth|plans|two plans)/i.test(ctx), 'pricing/savings chip or welcome')
})

test('forms: server validation rejects bad email, wrong types and oversize fields without echoing input', async () => {
  const headers = { 'content-type': 'application/json' }
  const base = { name: 'Synthetic Test', email: 'qa@example.invalid', topic: 'Other', message: 'synthetic' }
  const cases = [
    { ...base, email: 'not-an-email' },
    { ...base, email: { $gt: '' } },
    { ...base, name: 'x'.repeat(201) },
    { ...base, message: 'x'.repeat(5001) },
  ]
  for (const body of cases) {
    const r = await get('/api/contact', PROD, { method: 'POST', headers, body: JSON.stringify(body) })
    assert.equal(r.status, 400, JSON.stringify(body).slice(0, 60))
    const j = await r.json()
    assert.equal(j.ok, false)
    assert.ok(!JSON.stringify(j).includes('not-an-email') && !JSON.stringify(j).includes('xxxx'), 'error echoes input')
  }
  const demo = await get('/api/demo-request', PROD, { method: 'POST', headers, body: JSON.stringify({ firstName: 'A', lastName: 'B', email: 'bad', company: 'C', trade: 'T', teamSize: '1-5' }) })
  assert.equal(demo.status, 400)
  const signup = await get('/api/signup-request', PROD, { method: 'POST', headers, body: JSON.stringify({ firstName: 'A', lastName: 'B', email: 'bad', company: 'C', role: 'Owner' }) })
  assert.equal(signup.status, 400)
})

test('404 page is noindex and returns 404', async () => {
  const r = await get('/definitely-not-a-page')
  assert.equal(r.status, 404)
  assert.match(await r.text(), /<meta name="robots" content="noindex/)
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
  for (const name of ['Groundwork CRM', 'Groundwork Finance', 'Groundwork Connect', 'Groundwork AI']) {
    assert.ok(home.includes(name), `homepage lists ${name}`)
  }
})

test('product pages state their status; held products stay private', async () => {
  for (const p of ['/products', '/products/connect', '/products/ai']) assert.ok(PATHS.includes(p), `${p} in sitemap`)
  const ai = strip(pages.get('/products/ai').html)
  assert.match(ai, /In development/)
  assert.match(ai, /no AI model needed/i)
  // Sites and Exchange stay off the public site until approved and verified (issue #3).
  for (const [p, r] of pages) assert.ok(!/Groundwork (Sites|Exchange)\b/.test(strip(r.html)), `${p} must not advertise Sites or Exchange`)
  // "Groundwork Winter" has not cleared trademark review: no public page names or links it.
  for (const [p, r] of pages) {
    assert.ok(!/Winter/.test(strip(r.html)) || p.startsWith('/trades/'), `${p} must not mention Winter`)
    assert.ok(!r.html.includes('/products/winter'), `${p} must not link the held Winter preview`)
  }
  assert.ok(!PATHS.includes('/products/winter'), 'held page must not be in the sitemap')
  assert.equal((await get('/products/winter')).status, 404, 'held page is 404 on production')
  const preview = await get('/products/winter', 'https://pr-1.groundwork-crm-marketing.pages.dev')
  assert.equal(preview.status, 200)
  const html = await preview.text()
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/)
  assert.ok(!/Groundwork Winter/.test(strip(html)), 'preview uses the working name only')
  assert.match(strip(html), /Currently being tested in a private landscape and snow-operations pilot/)
})

test('old platform URLs redirect into the product family', async () => {
  for (const [from, to] of [['/platform', '/products'], ['/products/crm', '/product']]) {
    const r = await get(from)
    assert.equal(r.status, 301, from)
    assert.ok((r.headers.get('location') || '').endsWith(to), `${from} → ${r.headers.get('location')}`)
  }
})

test('CSS and JS URLs carry the build version (no old/new asset mixing during rollout)', () => {
  const h = pages.get('/').html
  for (const a of ['/static/styles.css', '/static/site.js', '/static/chat-widget.js']) assert.match(h, new RegExp(a.replace(/\./g, '\\.') + '\\?v=[A-Za-z0-9]+'), a)
})

test('malformed JSON bodies are rejected with 400', async () => {
  const r = await get('/api/contact', PROD, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"broken' })
  assert.equal(r.status, 400)
})

// ---- Founding Customer funnel (owner direction 2026-12-15, Phase 2) ----

test('founding page: every application field is labelled, required ones are marked, and no price is shown', () => {
  const h = pages.get('/founding-customers').html
  const fields = ['firstName', 'lastName', 'email', 'phone', 'company', 'website', 'trade', 'serviceArea', 'officeEmployees', 'fieldEmployees', 'currentSoftware', 'problem', 'timeframe', 'demoInterest']
  for (const f of fields) {
    assert.ok(new RegExp(`<label[^>]+for="fc-${f}"`).test(h), `label for ${f}`)
    assert.ok(new RegExp(`id="fc-${f}"[^>]*aria-describedby="[^"]*fc-${f}-error|aria-describedby="[^"]*fc-${f}-error"[^>]*id="fc-${f}"`).test(h), `${f} described by its error`)
  }
  assert.ok(h.includes('name="consentPrivacy"') && h.includes('name="consentContact"'))
  assert.ok(h.includes('name="website_url"'), 'honeypot present')
  assert.ok(/first 20 service-business customers/.test(strip(h)))
  assert.ok(!/\$\s?\d/.test(strip(h)), 'no dollar figures')
  assert.ok(!/countdown|spots left|places left|hurry|ends (soon|in)|limited time/i.test(strip(h)), 'no false urgency')
  assert.ok(h.includes('href="/privacy#founding"'), 'links the privacy notice section')
})

test('founding entry points: homepage, footer and pricing, with product nav, demo, login and contact intact', () => {
  const home = pages.get('/').html
  assert.ok(home.includes('href="/founding-customers"'))
  for (const href of ['/products', '/demo', '/login', '/contact']) assert.ok(home.includes(`href="${href}"`), href)
  assert.ok(!/waitlist|wait list|join the list/i.test(strip(home)))
  assert.ok(pages.get('/pricing').html.includes('Founding access — apply for pricing'))
  assert.ok(pages.get('/about').html.includes('href="/founding-customers"'), 'footer link on every page')
})

test('analytics: nothing loads and no banner config is emitted without IDs; funnel.js is versioned', () => {
  for (const [p, r] of pages) {
    assert.ok(!r.html.includes('gw-analytics'), `${p}: analytics meta without IDs`)
    assert.ok(!/googletagmanager|connect\.facebook\.net|fbevents/.test(r.html), `${p}: third-party tag`)
    assert.ok(!/googletagmanager|facebook/.test(r.headers.get('content-security-policy') || ''), `${p}: CSP widened without IDs`)
  }
  assert.ok(/\/static\/funnel\.js\?v=[0-9a-z]+/.test(pages.get('/').html))
})

test('analytics: configured IDs add the meta and widen the CSP for exactly those hosts', async () => {
  const r = await worker.fetch(new Request(PROD + '/founding-customers'), { GA4_MEASUREMENT_ID: 'G-TEST1234' }, ctx)
  const h = await r.text()
  assert.ok(h.includes(`<meta name="gw-analytics" content='{"ga4":"G-TEST1234"}'>`))
  const csp = r.headers.get('content-security-policy')
  assert.ok(csp.includes('https://www.googletagmanager.com') && !csp.includes('facebook'))
  assert.ok(!h.includes('googletagmanager.com/gtag'), 'the tag itself is loaded by funnel.js only after consent')
})

test('founding application API: preview never delivers; production without CRM or DB fails safely without echo', async () => {
  const body = JSON.stringify({
    applicationId: '0b6f4f1e-1c1e-4b7a-9a43-6a0d3c2b1a10', firstName: 'Sam', lastName: 'Lee', email: 'sam@acme.example', phone: '555 201 3344',
    company: 'Acme Lawn', trade: 'Landscaping', serviceArea: 'Westside', officeEmployees: '1-2', fieldEmployees: '3-5', currentSoftware: 'Paper',
    problem: 'Scheduling', migrationData: ['Nothing yet'], timeframe: 'Just exploring', demoInterest: 'Maybe later', consentPrivacy: true, consentContact: true,
    startedAt: Date.now() - 10000,
  })
  const init = { method: 'POST', headers: { 'content-type': 'application/json' }, body }
  const pv = await get('/api/founding-application', 'https://pr-9.groundwork-crm-marketing.pages.dev', init)
  assert.equal((await pv.json()).preview, true)
  const prod = await get('/api/founding-application', PROD, init)
  assert.equal(prod.status, 503)
  const t = await prod.text()
  assert.ok(!/sam|acme|3344/i.test(t))
  const retry = await get('/api/founding-application/retry-held', PROD, { method: 'POST' })
  assert.equal(retry.status, 401)
})

test('founding campaign pages: noindex, canonical to the main page, trade preselected, unlisted', async () => {
  const { FOUNDING_CAMPAIGNS } = await import('../../src/data/founding.ts')
  for (const [slug, c] of Object.entries(FOUNDING_CAMPAIGNS)) {
    const r = await get(`/founding-customers/${slug}`)
    assert.equal(r.status, 200, slug)
    const h = await r.text()
    assert.match(h, /<meta name="robots" content="noindex, nofollow"/, `${slug} noindex`)
    assert.ok(h.includes(`<link rel="canonical" href="${PROD}/founding-customers"`), `${slug} canonical`)
    assert.ok(h.includes(`<option selected="">${c.trade}</option>`) || h.includes(`<option selected>${c.trade}</option>`), `${slug} preselects ${c.trade}`)
    assert.equal((h.match(/<h1[\s>]/g) || []).length, 1)
    assert.ok(!PATHS.includes(`/founding-customers/${slug}`), `${slug} not in sitemap`)
  }
  assert.equal((await get('/founding-customers/not-a-trade')).status, 404)
  for (const [p, r] of pages) assert.ok(!/href="\/founding-customers\/[a-z]/.test(r.html), `${p} must not link a campaign page`)
})

test('compare page: every Groundwork cell is a public claim with its status; no competitor names or savings', async () => {
  const { COMPARE_ROWS, STAYS } = await import('../../src/data/compare.ts')
  assert.ok(COMPARE_ROWS.length >= 8)
  const h = pages.get('/compare/spreadsheets').html
  const text = strip(h)
  const { claim, STATE_LABEL } = await import('../../src/data/claims.ts')
  for (const k of [...COMPARE_ROWS.flatMap((r) => r.keys), ...STAYS]) {
    const c = claim(k)
    assert.ok(!c.hold, `${k} is held`)
    assert.ok(c.state !== 'planned' || STAYS.includes(k), `${k} planned shown as a feature`)
    assert.ok(text.includes(c.copy.slice(0, 50)), `${k} copy shown`)
  }
  assert.match(text, /When a spreadsheet is enough/)
  assert.ok(!/\b\d+%|save \$|hours a week|ServiceTitan|Jobber|Housecall|Aspire|LMN|SingleOps/i.test(text), 'no savings figures or competitor names')
  assert.equal((await get('/compare')).status, 302)
})

test('trade pages: verified starter setup, honest FAQs, FAQ and breadcrumb structured data', async () => {
  const { TRADE_STARTERS } = await import('../../src/data/trade-starters.ts')
  const tradePaths = PATHS.filter((p) => p.startsWith('/trades/'))
  assert.ok(tradePaths.includes('/trades/cleaning'), 'cleaning page listed')
  const problems = []
  for (const p of tradePaths) {
    const slug = p.split('/')[2]
    const h = pages.get(p).html
    const text = strip(h)
    const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || ''
    const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ''
    if (title.length > 60) problems.push(`${p}: title ${title.length} chars`)
    if (desc.length < 70 || desc.length > 160) problems.push(`${p}: description ${desc.length} chars`)
    const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]))
    const graph = ld.flatMap((x) => x['@graph'] || [x])
    const faq = graph.find((n) => n['@type'] === 'FAQPage')
    if (!faq || faq.mainEntity.length < 4) problems.push(`${p}: FAQPage structured data`)
    if (!graph.some((n) => n['@type'] === 'BreadcrumbList')) problems.push(`${p}: breadcrumb`)
    // Every FAQ answer in the structured data is visible on the page.
    for (const q of faq?.mainEntity || []) if (!text.includes(q.acceptedAnswer.text.slice(0, 60))) problems.push(`${p}: FAQ answer not visible`)
    const starter = TRADE_STARTERS[slug]
    if (starter) {
      for (const s of [...starter.divisions, ...starter.services]) if (!text.includes(s)) problems.push(`${p}: starter item ${s} missing`)
    } else if (!/There is no .* template in Groundwork yet/.test(text)) problems.push(`${p}: must say there is no template`)
    if (/online payments? (are|is) available|pay online today/i.test(text)) problems.push(`${p}: online payment claim`)
  }
  assert.deepEqual(problems, [])
})

test('interactive demo: no overclaims the CRM does not back (audit 2026-12-27)', async () => {
  const text = strip(pages.get('/explore').html)
  for (const re of [/auto-?invoic/i, /dispatched to Field Mode automatically/i, /automatic .on our way. text/i, /coaching nudge/i, /on Autopilot/i, /route optimi[sz]ed/i, /auto-closes/i, /bill of materials/i, /supplier integration/i, /Weather flagged/i, /generated from the plan/i, /gets a draft invoice/i, /rate card/i, /punch list/i])
    assert.ok(!re.test(text), `demo must not claim ${re}`)
  assert.match(pages.get('/explore').html, /data-demo-ai-status[^>]*>In development and switched off for customer workspaces/)
})

test('trade pages: recurring work is tracked, not run automatically; photos sit on the client record', async () => {
  for (const p of PATHS.filter((x) => x.startsWith('/trades/'))) {
    const text = strip(pages.get(p).html)
    assert.ok(!/runs [a-z -]+ as recurring service plans/i.test(text), `${p}: recurring plans are tracked, not run`)
    assert.ok(!/photos (attached to|on) the property/i.test(text), `${p}: photos are on the client record`)
  }
})
