// Accessibility + layout pass over every sitemap route.
// usage: AXE_PATH=/path/to/axe-core/axe.min.js node scripts/qa/a11y.cjs <base> <out.json>
// Needs Playwright with Chromium and axe-core (npm i axe-core in any folder). Not run in CI.
const { chromium, devices } = require('playwright')
const fs = require('fs')
const path = require('path')
const AXE = fs.readFileSync(process.env.AXE_PATH || path.join(__dirname, 'node_modules/axe-core/axe.min.js'), 'utf8')
const base = process.argv[2]
const out = process.argv[3]

;(async () => {
  const sm = await (await fetch(base + '/sitemap.xml')).text()
  const paths = [...sm.matchAll(/<loc>https:\/\/groundwork-crm\.info([^<]*)<\/loc>/g)].map((m) => m[1] || '/')
  paths.push('/login', '/start', '/signup', '/download', '/products/winter', '/this-page-does-not-exist')
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  const profiles = [
    { name: 'desktop-1440', ctx: { viewport: { width: 1440, height: 900 } } },
    { name: 'iphone-13', ctx: { ...devices['iPhone 13'] } },
    { name: 'pixel-7', ctx: { ...devices['Pixel 7'] } },
  ]
  const results = []
  for (const prof of profiles) {
    const ctx = await browser.newContext({ ...prof.ctx, reducedMotion: 'reduce', bypassCSP: true })
    const page = await ctx.newPage()
    const consoleErrors = []
    page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()))
    page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message))
    for (const p of paths) {
      consoleErrors.length = 0
      const resp = await page.goto(base + p, { waitUntil: 'load' })
      await page.addScriptTag({ content: AXE })
      const axe = await page.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })
        return r.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes.slice(0, 3).map((x) => x.target.join(' ')) }))
      })
      // styles.css clips the page sideways (html, body { overflow-x: hidden }), so scrollWidth stays
      // at the screen's width even when content runs off it. Measure the content itself, leaving out
      // anything a person can scroll to in its own box, or that is hidden from everyone.
      const overflowX = await page.evaluate(() => {
        let most = document.documentElement.scrollWidth - window.innerWidth
        for (const e of document.querySelectorAll('main h1, main h2, main h3, main p, main a, main button, main input, main img')) {
          const r = e.getBoundingClientRect()
          if (!r.width || !r.height || r.right <= window.innerWidth + 1 || e.closest('[aria-hidden="true"], [hidden], [inert]')) continue
          let own = false
          for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowX)) { own = true; break }
          if (!own) most = Math.max(most, Math.round(r.right - window.innerWidth))
        }
        return most
      })
      results.push({ profile: prof.name, path: p, status: resp.status(), axe, overflowX, consoleErrors: consoleErrors.filter((e) => !/fonts\.g|ERR_NAME|net::/.test(e) && !(resp.status() === 404 && /status of 404/.test(e))) })
    }
    await ctx.close()
  }
  await browser.close()
  fs.writeFileSync(out, JSON.stringify(results, null, 1))
  const bad = results.filter((r) => r.axe.length || r.overflowX > 1 || r.consoleErrors.length)
  console.log(`checked ${results.length} page-views; ${bad.length} with issues`)
  const byRule = {}
  for (const r of results) for (const v of r.axe) (byRule[v.id] ||= new Set()).add(r.path)
  for (const [k, s] of Object.entries(byRule)) console.log(`axe ${k}: ${[...s].slice(0, 8).join(', ')}${s.size > 8 ? ` (+${s.size - 8})` : ''}`)
  for (const r of results) if (r.overflowX > 1) console.log(`overflow ${r.profile} ${r.path} +${r.overflowX}px`)
  for (const r of results) if (r.consoleErrors.length) console.log(`console ${r.profile} ${r.path}: ${r.consoleErrors[0].slice(0, 140)}`)
})()
