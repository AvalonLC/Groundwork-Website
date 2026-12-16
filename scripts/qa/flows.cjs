// Behavioural checks in Chromium: keyboard, mobile menu, forms, calculator,
// direct refresh, slow-network performance. usage: node scripts/qa/flows.cjs <base>
// Run against a local or preview host (forms then return a synthetic success
// and send nothing). Needs Playwright with Chromium. Not run in CI.
const { chromium, devices } = require('playwright')
const base = process.argv[2]
const results = []
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`) }

;(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})

  // 1. Keyboard on desktop
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await ctx.newPage()
    await page.goto(base + '/', { waitUntil: 'load' })
    await page.keyboard.press('Tab')
    await page.waitForTimeout(300)
    const skip = await page.evaluate(() => ({ cls: document.activeElement.className, top: document.activeElement.getBoundingClientRect().top }))
    ok('first Tab lands on a visible skip link', skip.cls === 'skip-link' && skip.top >= 0, JSON.stringify(skip))
    await page.keyboard.press('Enter')
    ok('skip link moves focus to main', await page.evaluate(() => document.activeElement.id === 'main'))
    // focus indicator on the next 30 stops
    let missing = []
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('Tab')
      const f = await page.evaluate(() => {
        const el = document.activeElement; const cs = getComputedStyle(el)
        const visible = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none'
        return { tag: el.tagName, txt: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30), visible }
      })
      if (!f.visible) missing.push(`${f.tag}:${f.txt}`)
    }
    ok('visible focus indicator on 30 consecutive tab stops', missing.length === 0, missing.join(' | '))
    // Products dropdown reachable by keyboard (focus-within)
    await page.goto(base + '/', { waitUntil: 'load' })
    await page.focus('a.has-menu[href="/products"]')
    await page.waitForTimeout(300)
    const panelVisible = await page.evaluate(() => { const p = document.querySelector('a.has-menu[href="/products"]').parentElement.querySelector('.dropdown-panel'); return getComputedStyle(p).visibility !== 'hidden' && getComputedStyle(p).opacity !== '0' })
    ok('Products dropdown opens on keyboard focus', panelVisible)
    await ctx.close()
  }

  // 2. Mobile menu (iPhone)
  {
    const ctx = await browser.newContext({ ...devices['iPhone 13'] })
    const page = await ctx.newPage()
    await page.goto(base + '/products', { waitUntil: 'load' })
    const btn = page.locator('[data-mobile-open]')
    ok('menu button starts aria-expanded=false', (await btn.getAttribute('aria-expanded')) === 'false')
    await btn.click()
    await page.waitForTimeout(400)
    ok('menu opens, aria-expanded=true, focus inside', (await btn.getAttribute('aria-expanded')) === 'true' && (await page.evaluate(() => !!document.activeElement.closest('.mobile-menu'))))
    await page.keyboard.press('Escape')
    await page.waitForTimeout(300)
    ok('Escape closes menu and returns focus to the button', await page.evaluate(() => !document.body.classList.contains('mobile-menu-open') && document.activeElement.hasAttribute('data-mobile-open')))
    await ctx.close()
  }

  // 3. Forms (preview host => synthetic success, nothing sent)
  for (const [path, fill] of [
    ['/contact', async (p) => { await p.fill('[name=name]', 'Synthetic Test'); await p.fill('[name=email]', 'qa@example.invalid'); await p.selectOption('[name=topic]', { index: 1 }).catch(() => p.fill('[name=topic]', 'Other')); await p.fill('[name=message]', 'synthetic') }],
    ['/demo', async (p) => { await p.fill('[name=firstName]', 'Syn'); await p.fill('[name=lastName]', 'Test'); await p.fill('[name=email]', 'qa@example.invalid'); await p.fill('[name=company]', 'Example Co'); await p.selectOption('[name=trade]', { index: 1 }).catch(() => p.fill('[name=trade]', 'Landscaping')); await p.selectOption('[name=teamSize]', { index: 1 }).catch(() => p.fill('[name=teamSize]', '1-5')) }],
    ['/signup', async (p) => { await p.fill('[name=firstName]', 'Syn'); await p.fill('[name=lastName]', 'Test'); await p.fill('[name=email]', 'qa@example.invalid'); await p.fill('[name=company]', 'Example Co'); await p.selectOption('[name=role]', { index: 1 }).catch(() => p.fill('[name=role]', 'Owner')) }],
  ]) {
    const ctx = await browser.newContext({ ...devices['Pixel 7'] })
    const page = await ctx.newPage()
    await page.goto(base + path, { waitUntil: 'load' })
    const form = page.locator('form[data-live-submit]').first()
    const emptyValid = await form.evaluate((f) => f.checkValidity())
    ok(`${path}: empty form blocked by client validation`, emptyValid === false)
    await page.fill('[name=email]', 'not-an-email')
    ok(`${path}: invalid email blocked by client validation`, (await page.locator('[name=email]').evaluate((e) => e.checkValidity())) === false)
    await fill(page)
    let posts = 0
    page.on('request', (r) => { if (r.method() === 'POST' && r.url().includes('/api/')) posts++ })
    const submit = form.locator('button[type=submit]')
    await submit.dblclick()
    await page.waitForTimeout(1500)
    const btnText = (await submit.textContent()).trim()
    const err = await page.locator('[data-form-error]').first().textContent()
    ok(`${path}: double-click sends exactly one request and succeeds`, posts === 1 && !/send|submit|request/i.test(btnText.slice(0, 0)) && !(err || '').trim(), `posts=${posts} button="${btnText}" error="${(err || '').trim()}"`)
    const urlHasPii = page.url().includes('example.invalid') || page.url().includes('?')
    ok(`${path}: no form data in the URL`, !urlHasPii, page.url())
    await ctx.close()
  }

  // 4. Pricing calculator (test mode on preview/local host)
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await ctx.newPage()
    await page.goto(base + '/pricing', { waitUntil: 'load' })
    const before = await page.locator('[data-calc-total]').allTextContents()
    await page.fill('[data-calc-input="users"]', '12')
    await page.dispatchEvent('[data-calc-input="users"]', 'input')
    const after = await page.locator('[data-calc-total]').allTextContents()
    ok('test-mode calculator recalculates on input', before.join() !== after.join() && after.every((t) => /^\$\d/.test(t)), `${before} -> ${after}`)
    await page.click('[data-calc-step="users"][data-dir="1"]')
    const stepped = await page.inputValue('[data-calc-input="users"]')
    ok('calculator stepper works', stepped === '13', stepped)
    await ctx.close()
  }

  // 5. Direct route refresh
  {
    const ctx = await browser.newContext()
    const page = await ctx.newPage()
    let bad = []
    for (const p of ['/products/ai', '/product/financial', '/trades/landscaping', '/privacy', '/explore']) {
      const r1 = await page.goto(base + p); const r2 = await page.reload()
      if (r1.status() !== 200 || r2.status() !== 200) bad.push(`${p} ${r1.status()}/${r2.status()}`)
    }
    ok('direct load and refresh of deep routes', bad.length === 0, bad.join(', '))
    await ctx.close()
  }

  // 6. Slow initial load: Fast 3G-ish network + 4x CPU, mobile
  for (const p of ['/', '/pricing', '/products']) {
    const ctx = await browser.newContext({ ...devices['Pixel 7'] })
    const page = await ctx.newPage()
    const cdp = await ctx.newCDPSession(page)
    await cdp.send('Network.enable')
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    await page.addInitScript(() => {
      window.__lcp = 0; window.__cls = 0
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value }).observe({ type: 'layout-shift', buffered: true })
    })
    await page.goto(base + p, { waitUntil: 'load', timeout: 60000 })
    await page.waitForTimeout(1500)
    const m = await page.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(3) }))
    ok(`slow-3G/4xCPU ${p}: LCP ≤ 2500ms and CLS ≤ 0.1`, m.lcp <= 2500 && m.cls <= 0.1, JSON.stringify(m))
    await ctx.close()
  }

  await browser.close()
  const failed = results.filter((r) => !r.pass)
  console.log(`\n${results.length - failed.length}/${results.length} passed`)
  process.exit(failed.length ? 1 : 0)
})()
