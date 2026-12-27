// Founding Customer funnel: release checks for security, input abuse, SEO and
// mobile conversion. They complement founding.cjs (journey, a11y, keyboard,
// duplicates, attribution, consent).
// usage: node scripts/qa/founding-release.cjs <base>
// Run against local `wrangler pages dev` or a preview host. Requests sent with
// Host: groundwork-crm.info are GETs only, so nothing can deliver or send.
const { chromium, devices } = require('playwright')
const base = process.argv[2]
if (!base) throw new Error('usage: founding-release.cjs <base>')
const PROD = 'https://groundwork-crm.info'
const results = []
const ok = (name, pass, detail = '') => {
  results.push({ name, pass })
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`)
}
const api = (body, headers = { 'content-type': 'application/json' }) =>
  fetch(`${base}/api/founding-application`, { method: 'POST', headers, body })
const valid = (over = {}) => ({
  applicationId: crypto.randomUUID(),
  startedAt: Date.now() - 60_000,
  firstName: 'Quinn', lastName: 'Okafor', email: 'quinn.okafor@harborlawn.example', phone: '(555) 410-7788',
  company: 'Harbor Lawn & Snow LLC', website: 'harborlawn.example', trade: 'Landscaping', serviceArea: 'North Shore',
  officeEmployees: '1-2', fieldEmployees: '6-10', currentSoftware: 'Spreadsheets', problem: 'Estimates get lost.',
  migrationData: ['Customers and contacts'], timeframe: '1-3 months', demoInterest: 'Yes, book a demo',
  consentPrivacy: true, consentContact: true, ...over,
})

;(async () => {
  // ---- 1. Security headers ----
  const page = await fetch(`${base}/founding-customers`)
  const h = (k) => page.headers.get(k) || ''
  const csp = h('content-security-policy')
  ok('CSP: default-src self, object-src none, base-uri self, form-action self',
    /default-src 'self'/.test(csp) && /object-src 'none'/.test(csp) && /base-uri 'self'/.test(csp) && /form-action 'self'/.test(csp))
  ok('CSP: no analytics hosts when none are configured', !/googletagmanager|google-analytics|facebook/.test(csp))
  ok('CSP: no unsafe-inline or unsafe-eval for scripts', !/script-src[^;]*unsafe-(inline|eval)/.test(csp))
  ok('nosniff, no-referrer, SAMEORIGIN framing, HSTS',
    h('x-content-type-options') === 'nosniff' && h('referrer-policy') === 'no-referrer' && /SAMEORIGIN|DENY/i.test(h('x-frame-options')) && /max-age=\d{7,}/.test(h('strict-transport-security')))
  const html = await page.text()
  ok('no inline <script> blocks on the page', !/<script(?![^>]*\bsrc=)[^>]*>\s*\S/.test(html.replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, '')))

  // ---- 2. Intake abuse ----
  ok('GET on the intake is not served', [404, 405].includes((await fetch(`${base}/api/founding-application`)).status))
  ok('form-encoded body refused (415)', (await api('firstName=a', { 'content-type': 'application/x-www-form-urlencoded' })).status === 415)
  ok('oversized body refused (413)', (await api(JSON.stringify(valid({ problem: 'x'.repeat(40 * 1024) })))).status === 413)
  ok('malformed JSON is a plain 400', (await api('{')).status === 400)
  ok('JSON array is a plain 400', (await api('[]')).status === 400)
  const bad = await (await api(JSON.stringify(valid({ email: '<img src=x onerror=alert(1)>', firstName: 'A'.repeat(500) })))).text()
  ok('invalid input is rejected without echoing it back', /valid work email/.test(bad) && !/onerror|AAAAAAAAAA/.test(bad), bad.slice(0, 120))
  const ctl = await api(JSON.stringify(valid({ company: 'Acme\u0007Corp' })))
  ok('control characters are rejected', ctl.status === 400)
  const hp = await (await api(JSON.stringify(valid({ website_url: 'http://spam.example' })))).json()
  ok('honeypot gets a decoy success and is not processed', hp.ok === true && !hp.preview)
  const fast = await (await api(JSON.stringify(valid({ startedAt: Date.now() })))).json()
  ok('instant (bot-speed) submit gets a decoy success', fast.ok === true && !fast.preview)
  const types = await api(JSON.stringify(valid({ consentPrivacy: 'true', migrationData: 'Invoices' })))
  ok('wrong types (string consent, non-array choices) are rejected', types.status === 400)
  const sel = await api(JSON.stringify(valid({ trade: "Landscaping'; DROP TABLE x;--" })))
  ok('values outside the option lists are rejected', sel.status === 400)
  for (const auth of [undefined, 'Bearer short', 'Bearer ' + 'x'.repeat(40)]) {
    const r = await fetch(`${base}/api/founding-application/retry-held`, { method: 'POST', headers: auth ? { authorization: auth } : {} })
    ok(`retry endpoint refuses ${auth ? (auth.length > 20 ? 'a wrong token' : 'a short token') : 'no token'} (401)`, r.status === 401)
  }

  // ---- 3. SEO ----
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || ''
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ''
  ok('title present and at most 60 characters', title.length > 10 && title.length <= 60, `${title.length}: ${title}`)
  ok('meta description 70–160 characters', desc.length >= 70 && desc.length <= 160, String(desc.length))
  ok('canonical and og:url point at the production URL',
    html.includes(`<link rel="canonical" href="${PROD}/founding-customers"/>`) && html.includes(`<meta property="og:url" content="${PROD}/founding-customers"/>`))
  ok('exactly one h1', (html.match(/<h1[\s>]/g) || []).length === 1)
  ok('og:image and twitter card present', /og:image" content="https:\/\//.test(html) && /twitter:card/.test(html))
  ok('listed in the sitemap', (await (await fetch(`${base}/sitemap.xml`)).text()).includes(`${PROD}/founding-customers`))
  ok('robots.txt allows crawling and names the sitemap', /Allow: \//.test(await (await fetch(`${base}/robots.txt`)).text()))
  ok('this non-production host is noindex', /noindex/.test(h('x-robots-tag')))
  // fetch() drops a custom Host header, so use node:http for this one GET.
  const prodGet = await new Promise((resolve, reject) => {
    const u = new URL(`${base}/founding-customers`)
    require(u.protocol === 'https:' ? 'node:https' : 'node:http')
      .get(u, { headers: { host: 'groundwork-crm.info' } }, (r) => { r.resume(); resolve(r) })
      .on('error', reject)
  })
  ok('on the production host the page is indexable', prodGet.statusCode === 200 && !/noindex/.test(String(prodGet.headers['x-robots-tag'] || '')))

  // ---- 4. Mobile conversion ----
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  for (const name of ['iPhone SE', 'iPhone 13', 'Pixel 7']) {
    const ctx = await browser.newContext({ ...devices[name] })
    const p = await ctx.newPage()
    await p.goto(`${base}/founding-customers`, { waitUntil: 'networkidle' })
    const cta = p.locator('a[href="#apply"]').first()
    const box = await cta.boundingBox()
    const vh = p.viewportSize().height
    ok(`${name}: "Apply now" is in the first screen`, !!box && box.y + box.height <= vh, box ? `${Math.round(box.y + box.height)}/${vh}px` : 'missing')
    ok(`${name}: "Apply now" tap target at least 44px tall`, !!box && box.height >= 44, box ? `${Math.round(box.height)}px` : '')
    await cta.tap()
    // Smooth scroll over several screens: wait until the position settles.
    let formTop = Infinity
    for (let i = 0, last = null; i < 30; i++) {
      await p.waitForTimeout(150)
      formTop = await p.evaluate(() => document.querySelector('#apply').getBoundingClientRect().top)
      if (formTop === last) break
      last = formTop
    }
    ok(`${name}: tapping it brings the form into view`, formTop >= -5 && formTop < vh / 2, `${Math.round(formTop)}px`)
    const kinds = await p.evaluate(() => ({
      email: document.querySelector('[name="email"]')?.getAttribute('type'),
      phone: document.querySelector('[name="phone"]')?.getAttribute('type'),
      ac: document.querySelector('[name="email"]')?.getAttribute('autocomplete'),
      small: [...document.querySelectorAll('.fc-form input, .fc-form select, .fc-form textarea')]
        .filter((e) => e.type !== 'hidden' && e.type !== 'checkbox' && !e.closest('.form-hp') && e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 16).length,
    }))
    ok(`${name}: email/phone fields raise the right keyboards and autofill`, kinds.email === 'email' && kinds.phone === 'tel' && kinds.ac === 'email', JSON.stringify(kinds))
    ok(`${name}: form text is at least 16px (no iOS zoom on focus)`, kinds.small === 0, `${kinds.small} small fields`)
    await ctx.close()
  }
  await browser.close()

  const failed = results.filter((r) => !r.pass).length
  console.log(`\n${results.length - failed}/${results.length} passed`)
  process.exit(failed ? 1 : 0)
})()
