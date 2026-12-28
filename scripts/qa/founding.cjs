// Founding Customer funnel checks in Chromium (owner direction 2026-12-15).
// usage: node scripts/qa/founding.cjs <base> [--reset-rate-limit]
// Run against a local (wrangler pages dev) or preview host: the API then
// returns a synthetic success and nothing reaches the CRM or email.
// Env: CHROMIUM_PATH (browser binary), AXE_PATH (axe.min.js, optional).
// With --reset-rate-limit the local D1 rate-limit rows for the funnel are
// cleared between steps (local wrangler state only).
const { chromium, devices } = require('playwright')
const { execSync } = require('node:child_process')
const fs = require('node:fs')
const base = process.argv[2]
const RESET = process.argv.includes('--reset-rate-limit')
const results = []
const ok = (name, pass, detail = '') => {
  results.push({ name, pass, detail })
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`)
}
const resetRate = () => {
  if (!RESET) return
  execSync(
    `npx wrangler d1 execute DB --local --persist-to=.wrangler/state --command "DELETE FROM chat_rate_limits WHERE rate_key LIKE 'form:founding:%'"`,
    { stdio: 'ignore' }
  )
}

const VALUES = {
  firstName: 'Quinn',
  lastName: 'Okafor',
  email: 'quinn.okafor@harborlawn.example',
  phone: '(555) 410-7788',
  company: 'Harbor Lawn & Snow',
  website: 'harborlawn.example',
  serviceArea: 'Eastside metro',
  currentSoftware: 'Spreadsheets and a whiteboard',
  problem: 'Estimates get lost between the office and the crews.',
}
const PII = ['quinn', 'okafor', 'harborlawn', '410-7788', '4107788', 'eastside']
const hasPii = (s) => PII.some((p) => String(s).toLowerCase().includes(p))

async function fillAll(page) {
  for (const [k, v] of Object.entries(VALUES)) await page.fill(`[name="${k}"]`, v)
  for (const k of ['trade', 'officeEmployees', 'fieldEmployees', 'timeframe', 'demoInterest']) {
    await page.selectOption(`[name="${k}"]`, { index: 2 })
  }
  await page.check('[name="migrationData"] >> nth=0')
  await page.check('[name="consentPrivacy"]')
  await page.check('[name="consentContact"]')
}

async function waitFill(page) {
  // The server drops anything submitted in under 3 seconds as a bot.
  await page.waitForTimeout(3200)
}

async function axe(page, label) {
  if (!process.env.AXE_PATH) return
  await page.addScriptTag({ content: fs.readFileSync(process.env.AXE_PATH, 'utf8') })
  const r = await page.evaluate(async () => {
    const res = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })
    return res.violations.map((v) => `${v.id}(${v.nodes.length})`)
  })
  ok(`axe: ${label}`, r.length === 0, r.join(', '))
}

;(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  resetRate()

  // 1. Keyboard-only application on desktop, with privacy checks.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, bypassCSP: true })
    const page = await ctx.newPage()
    const consoleLines = []
    page.on('console', (m) => consoleLines.push(m.text()))
    const requests = []
    page.on('request', (r) => requests.push(r.url()))
    await page.goto(base + '/founding-customers', { waitUntil: 'load' })
    ok('before submitting, the success panel is not rendered', !(await page.isVisible('[data-founding-done]')) && (await page.isVisible('.fc-form')))
    await axe(page, '/founding-customers initial')
    await page.focus('#fc-firstName')
    const t0 = Date.now()
    let focusedHoneypot = false
    let submitted = false
    const checkboxesDone = new Set()
    for (let i = 0; i < 80 && !submitted; i++) {
      const el = await page.evaluate(() => {
        const a = document.activeElement
        return { tag: a.tagName, type: a.type || '', name: a.name || '', value: a.value || '', text: (a.textContent || '').trim() }
      })
      if (el.name === 'website_url') focusedHoneypot = true
      if (el.tag === 'INPUT' && ['text', 'email', 'tel', 'url'].includes(el.type) && VALUES[el.name]) await page.keyboard.type(VALUES[el.name])
      else if (el.tag === 'TEXTAREA' && VALUES[el.name]) await page.keyboard.type(VALUES[el.name])
      else if (el.tag === 'SELECT') {
        await page.keyboard.press('ArrowDown')
        await page.keyboard.press('ArrowDown')
      } else if (el.type === 'checkbox' && (el.name !== 'migrationData' || !checkboxesDone.has('migrationData'))) {
        await page.keyboard.press('Space')
        checkboxesDone.add(el.name)
      } else if (el.tag === 'BUTTON' && el.type === 'submit') {
        const wait = 3200 - (Date.now() - t0)
        if (wait > 0) await page.waitForTimeout(wait)
        await page.keyboard.press('Enter')
        submitted = true
        break
      }
      await page.keyboard.press('Tab')
    }
    ok('keyboard: every field reachable and the form submits with Enter', submitted)
    ok('keyboard: the spam honeypot is never focusable', !focusedHoneypot)
    await page.waitForSelector('[data-founding-done]:not([hidden])', { timeout: 8000 }).catch(() => {})
    ok('after submitting, the form is no longer rendered', !(await page.isVisible('.fc-form')))
    const done = await page.evaluate(() => ({
      visible: !!document.querySelector('[data-founding-done]').offsetParent,
      focused: document.activeElement === document.querySelector('[data-founding-done]'),
      ref: document.querySelector('[data-founding-ref]').textContent,
      events: window.gwEvents || [],
    }))
    ok('success panel shown, focused and carries an opaque reference', done.visible && done.focused && /^gw[fh]_[0-9a-f]{24}$/.test(done.ref), JSON.stringify({ ...done, events: undefined }))
    const names = done.events.map((e) => e.event)
    ok('events: founding_page_view, application_start, application_submit', ['founding_page_view', 'application_start', 'application_submit'].every((n) => names.includes(n)), names.join(','))
    ok('events carry no personal data', !hasPii(JSON.stringify(done.events)))
    ok('URL carries no personal data', !hasPii(page.url()))
    ok('console carries no personal data', !consoleLines.some(hasPii))
    ok('no request URL carries personal data', !requests.some(hasPii))
    await page.click('[data-demo-booking-link]', { modifiers: ['Control'] }).catch(() => {})
    const evs = await page.evaluate(() => (window.gwEvents || []).map((e) => e.event))
    ok('demo booking click is tracked', evs.includes('demo_booking_click'))
    await axe(page, '/founding-customers success state')
    await ctx.close()
  }

  // 2. Required and invalid fields.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, bypassCSP: true })
    const page = await ctx.newPage()
    let posts = 0
    page.on('request', (r) => r.url().includes('/api/founding-application') && posts++)
    await page.goto(base + '/founding-customers', { waitUntil: 'load' })
    await page.click('.fc-submit')
    const s = await page.evaluate(() => ({
      invalid: document.querySelectorAll('[aria-invalid="true"]').length,
      focus: document.activeElement.id,
      msg: document.querySelector('[data-form-error]').textContent,
    }))
    ok('empty submit marks every required field and focuses the first', s.invalid >= 15 && s.focus === 'fc-firstName' && /highlighted fields/.test(s.msg), JSON.stringify(s))
    await axe(page, '/founding-customers error state')
    await fillAll(page)
    await page.fill('[name="email"]', 'not-an-email')
    await page.fill('[name="phone"]', '12')
    await page.click('.fc-submit')
    const t = await page.evaluate(() => ({
      email: document.querySelector('[data-error-for="email"]').textContent,
      phone: document.querySelector('[data-error-for="phone"]').textContent,
      focus: document.activeElement.name,
    }))
    ok('invalid email and phone are reported, without echoing input', /valid work email/.test(t.email) && /valid phone/.test(t.phone) && !/not-an-email/.test(t.email + t.phone), JSON.stringify(t))
    ok('client validation sends nothing', posts === 0)
    await ctx.close()
  }

  // 3. Double-click sends once; a failed send can be retried with the same id.
  {
    resetRate()
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await ctx.newPage()
    const bodies = []
    let fail = true
    await page.route('**/api/founding-application', async (route) => {
      bodies.push(JSON.parse(route.request().postData()))
      if (fail) return route.abort('failed')
      return route.continue()
    })
    await page.goto(base + '/founding-customers', { waitUntil: 'load' })
    await fillAll(page)
    await waitFill(page)
    await page.dblclick('.fc-submit')
    await page.waitForTimeout(800)
    const s = await page.evaluate(() => ({ msg: document.querySelector('[data-form-error]').textContent, disabled: document.querySelector('.fc-submit').disabled }))
    ok('double-click sends one request', bodies.length === 1, `${bodies.length} requests`)
    ok('network failure shows a retry message and re-enables the button', /couldn’t reach the server/.test(s.msg) && !s.disabled, JSON.stringify(s))
    fail = false
    await page.click('.fc-submit')
    await page.waitForSelector('[data-founding-done]:not([hidden])', { timeout: 8000 }).catch(() => {})
    ok('retry succeeds', await page.evaluate(() => !document.querySelector('[data-founding-done]').hidden))
    ok('retry reuses the same application id (idempotent)', bodies.length === 2 && bodies[0].applicationId === bodies[1].applicationId)
    await ctx.close()
  }

  // 4. Rate limit is explained to the visitor.
  {
    resetRate()
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await ctx.newPage()
    await page.goto(base + '/founding-customers', { waitUntil: 'load' })
    const statuses = await page.evaluate(async () => {
      const out = []
      for (let i = 0; i < 3; i++) {
        const r = await fetch('/api/founding-application', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            applicationId: crypto.randomUUID(), startedAt: Date.now() - 10000, firstName: 'A', lastName: 'B', email: 'a@b.example', phone: '5550001111',
            company: 'C', trade: 'Landscaping', serviceArea: 'D', officeEmployees: '0', fieldEmployees: '0', currentSoftware: 'E', problem: 'F',
            migrationData: ['Nothing yet'], timeframe: 'Just exploring', demoInterest: 'Maybe later', consentPrivacy: true, consentContact: true,
          }),
        })
        out.push(r.status)
      }
      return out
    })
    await fillAll(page)
    await waitFill(page)
    await page.click('.fc-submit')
    await page.waitForFunction(() => document.querySelector('[data-form-error]').textContent.length > 0, null, { timeout: 8000 }).catch(() => {})
    const msg = await page.evaluate(() => document.querySelector('[data-form-error]').textContent)
    ok('fourth application from one connection is rate limited with a clear message', statuses.join(',') === '200,200,200' && /Too many applications/.test(msg), `${statuses} / ${msg}`)
    await ctx.close()
    resetRate()
  }

  // 5. UTM capture: lowercase, first/latest touch, session-only without consent, PII dropped.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await ctx.newPage()
    let sent = null
    await page.route('**/api/founding-application', async (route) => {
      sent = JSON.parse(route.request().postData())
      return route.continue()
    })
    await page.goto(base + '/?utm_source=Facebook&utm_medium=Paid_Social&utm_campaign=Founding-Q1&utm_id=120200001&utm_content=someone@example.com', { waitUntil: 'load' })
    await page.goto(base + '/pricing', { waitUntil: 'load' })
    await page.goto(base + '/products?utm_source=Google&utm_medium=CPC&utm_campaign=Brand', { waitUntil: 'load' })
    await page.goto(base + '/founding-customers', { waitUntil: 'load' })
    const st = await page.evaluate(() => ({ s: sessionStorage.getItem('gw_attr_v1'), l: localStorage.getItem('gw_attr_v1') }))
    const a = JSON.parse(st.s || '{}')
    ok('first touch kept, latest touch updated, values lowercased', a.first?.source === 'facebook' && a.first?.campaign === 'founding-q1' && a.first?.campaign_id === '120200001' && a.latest?.source === 'google' && a.latest?.medium === 'cpc' && a.first?.source_platform === 'meta' && a.latest?.source_platform === 'google', st.s)
    ok('an email address in a UTM tag is dropped', a.first?.content === null)
    ok('without consent attribution stays in session storage only', st.l === null)
    await fillAll(page)
    await waitFill(page)
    await page.click('.fc-submit')
    await page.waitForSelector('[data-founding-done]:not([hidden])', { timeout: 8000 }).catch(() => {})
    ok('application carries first and latest touch', sent?.attribution?.first?.source === 'facebook' && sent?.attribution?.latest?.source === 'google')
    const evs = await page.evaluate(() => window.gwEvents)
    ok('events carry campaign tags but no personal data', evs.some((e) => e.params.utm_source === 'google') && !hasPiiIn(evs), JSON.stringify(evs[0]))
    function hasPiiIn(x) { return /@|quinn|harbor|410/.test(JSON.stringify(x)) }
    await ctx.close()
  }

  // 6. Consent gating with analytics configured (IDs injected into the page).
  {
    const inject = async (route) => {
      const r = await route.fetch()
      let html = await r.text()
      html = html.replace('</head>', `<meta name="gw-analytics" content='{"ga4":"G-TEST1234","metaPixel":"1234567890"}'></head>`)
      return route.fulfill({ response: r, body: html, headers: { ...r.headers(), 'content-security-policy': '' } })
    }
    const run = async (choice) => {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
      const page = await ctx.newPage()
      const third = []
      await page.route(/googletagmanager|google-analytics|facebook/, (r) => {
        third.push(r.request().url())
        return r.abort()
      })
      await page.route(base + '/founding-customers', inject)
      await page.goto(base + '/founding-customers', { waitUntil: 'load' })
      await page.waitForTimeout(500)
      const before = { banner: await page.isVisible('.gw-consent'), third: third.length, choices: await page.isVisible('[data-consent-open]') }
      await page.click(`.gw-consent [data-consent="${choice}"]`)
      await page.waitForTimeout(800)
      await page.reload({ waitUntil: 'load' })
      await page.waitForTimeout(800)
      const after = { banner: await page.isVisible('.gw-consent'), third: [...third], consent: await page.evaluate(() => localStorage.getItem('gw_consent_v1')) }
      await ctx.close()
      return { before, after }
    }
    const d = await run('denied')
    ok('configured analytics: banner shown, nothing loads before a choice, "Analytics choices" link shown', d.before.banner && d.before.third === 0 && d.before.choices, JSON.stringify(d.before))
    ok('decline: nothing loads, the choice is remembered', d.after.third.length === 0 && !d.after.banner && d.after.consent === 'denied', JSON.stringify(d.after))
    const g = await run('granted')
    const gtm = g.after.third.some((u) => u.includes('googletagmanager.com/gtag/js?id=G-TEST1234'))
    const fb = g.after.third.some((u) => u.includes('connect.facebook.net'))
    ok('allow: GA4 and the Meta Pixel load only after consent', gtm && fb && g.after.consent === 'granted', g.after.third.join(' | '))
    // Without configuration: no banner, no choices link.
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await ctx.newPage()
    await page.goto(base + '/founding-customers', { waitUntil: 'load' })
    ok('unconfigured analytics: no banner and no choices link', !(await page.isVisible('.gw-consent')) && !(await page.isVisible('[data-consent-open]')))
    await ctx.close()
  }

  // 7. Phones: iPhone (WebKit-sized viewport in Chromium) and Android.
  for (const name of ['iPhone 13', 'Pixel 7']) {
    resetRate()
    const ctx = await browser.newContext({ ...devices[name], bypassCSP: true })
    const page = await ctx.newPage()
    await page.goto(base + '/founding-customers', { waitUntil: 'load' })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    ok(`${name}: no horizontal overflow`, overflow <= 0, `${overflow}px`)
    await axe(page, `/founding-customers ${name}`)
    await fillAll(page)
    await waitFill(page)
    await page.tap('.fc-submit')
    await page.waitForSelector('[data-founding-done]:not([hidden])', { timeout: 8000 }).catch(() => {})
    ok(`${name}: application submits and the form is replaced by the confirmation`, (await page.isVisible('[data-founding-done]')) && !(await page.isVisible('.fc-form')))
    await page.goto(base + '/', { waitUntil: 'load' })
    const entry = await page.locator('a[href="/founding-customers"]').first().isVisible()
    ok(`${name}: homepage entry point visible`, entry)
    await ctx.close()
  }

  await browser.close()
  const failed = results.filter((r) => !r.pass)
  console.log(`\n${results.length - failed.length}/${results.length} passed`)
  process.exit(failed.length ? 1 : 0)
})()
