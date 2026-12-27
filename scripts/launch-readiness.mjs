#!/usr/bin/env node
// Founding Customer launch-day readiness report. Read-only and safe to run
// at any time against production. It sends no application, no email and no
// credential:
//   - GETs public pages and the CRM's public /api/status;
//   - POSTs an empty JSON object to the website intake, which fails
//     validation before rate limiting, CRM delivery or email;
//   - POSTs, with no Authorization, to the CRM intake and the website's retry
//     endpoint. Both must answer 401, which proves the routes are live.
// usage: node scripts/launch-readiness.mjs [site-origin] [--expect-sha <sha>] [--json]
// Prints a Markdown checklist. Manual (owner) gates are listed with exactly
// how to confirm each one. Exit code is 0 unless --strict is given and an
// automated check is red.
const args = process.argv.slice(2)
const site = (args.find((a) => /^https?:\/\//.test(a)) || 'https://groundwork-crm.info').replace(/\/$/, '')
const expectSha = args.includes('--expect-sha') ? args[args.indexOf('--expect-sha') + 1] : null
const strict = args.includes('--strict')
const CRM = 'https://groundwork-crm.com'

const rows = []
const add = (area, check, state, detail = '') => rows.push({ area, check, state, detail })
const get = (url, init) => fetch(url, { redirect: 'manual', headers: { 'cache-control': 'no-cache' }, ...init })

async function main() {
  // ---- Website ----
  const v = await get(`${site}/version.json`).then((r) => r.json()).catch(() => null)
  add('Website', 'Release marker', v?.sha ? (expectSha && !v.sha.startsWith(expectSha) ? 'red' : 'green') : 'red',
    v?.sha ? `serving ${v.sha.slice(0, 7)} built ${v.built}${expectSha ? `, expected ${expectSha.slice(0, 7)}` : ''}` : 'unreachable')

  const page = await get(`${site}/founding-customers`)
  const robots = page.headers.get('x-robots-tag') || ''
  add('Website', '/founding-customers live and indexable',
    page.status === 200 && !/noindex/.test(robots) ? 'green' : page.status === 404 ? 'waiting' : 'red',
    page.status === 404 ? 'not deployed yet (PR #5 unmerged)' : `${page.status}${robots ? ` · ${robots}` : ''}`)
  const csp = page.headers.get('content-security-policy') || ''
  const analytics = [/googletagmanager/.test(csp) && 'GA4', /facebook/.test(csp) && 'Meta Pixel'].filter(Boolean)
  add('Website', 'Analytics tags', 'info', analytics.length ? `configured: ${analytics.join(', ')} (consent-gated)` : 'none configured (cookie-free; no banner)')

  const intake = await get(`${site}/api/founding-application`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })
  add('Website', 'Application intake route', intake.status === 400 ? 'green' : intake.status === 404 ? 'waiting' : 'red',
    intake.status === 400 ? 'live (empty body rejected by validation, nothing processed)' : `HTTP ${intake.status}`)
  const retry = await get(`${site}/api/founding-application/retry-held`, { method: 'POST' })
  add('Website', 'Held-application retry endpoint protected', retry.status === 401 ? 'green' : retry.status === 404 ? 'waiting' : 'red',
    retry.status === 401 ? '401 without a token' : `HTTP ${retry.status}`)

  const pricing = await get(`${site}/pricing`).then((r) => r.text()).catch(() => '')
  add('Website', 'Pricing still unpublished', /\$\s?\d/.test(pricing.replace(/<script[\s\S]*?<\/script>/g, '')) ? 'red' : 'green', 'no $ amounts on /pricing')
  const held = await get(`${site}/products/winter`)
  add('Website', 'Held pages stay private', held.status === 404 ? 'green' : 'red', `/products/winter → ${held.status}`)

  // ---- CRM ----
  const status = await get(`${CRM}/api/status`).then((r) => r.json()).catch(() => null)
  add('CRM', 'CRM up', status?.status === 'ok' ? 'green' : 'red', status ? `server_time ${status.server_time}` : 'unreachable')
  add('CRM', 'Live payments stay off', status?.config?.live_payments_enabled === false ? 'green' : 'red', `payments_mode ${status?.config?.payments_mode}`)
  const contact = await get(`${CRM}/api/commerce/contact`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })
  add('CRM', 'CRM intake route live and protected', contact.status === 401 ? 'green' : 'red', `HTTP ${contact.status} without a credential`)

  // ---- Owner gates (cannot be read from outside; how to confirm) ----
  const manual = [
    ['Website D1 migration 0003 applied', 'Actions → "D1 migrations (owner-run)" → mode=status shows 0003 applied (docs/founding/MIGRATION-0003.md)'],
    ['PR #5 merged by the owner', 'groundwork-crm.info/version.json shows the merge commit; the two "waiting" rows above turn green'],
    ['CRM credential made; three Pages secrets set; deployment retried', 'CRM Platform Settings → "Website credential" row reads Active (docs/founding/crm-handoff.md §2.1)'],
    ['One real test application', 'Prospect in "New Application", Tyler task, owner email, [TEST] confirmation to contact@; panel shows "Last used"'],
    ['Legal review of /privacy#founding and consent wording', 'docs/legal-review.md items 12–13 signed off'],
    ['Owner reviewed the representative journey', 'docs/founding/journey.md + screenshots'],
    ['Live applicant email (FOUNDING_COMMS_MODE=live)', 'Separate owner decision after the items above'],
    ['Promotion / ads / public pricing', 'Separate owner decisions; no spend authorised'],
  ]
  for (const [check, how] of manual) add('Owner', check, 'owner', how)

  const icon = { green: '🟢', red: '🔴', waiting: '⏳', owner: '👤', info: 'ℹ️' }
  if (args.includes('--json')) console.log(JSON.stringify({ at: new Date().toISOString(), site, rows }, null, 2))
  else {
    console.log(`# Founding launch readiness, ${new Date().toISOString()}\n\nSite: ${site}\n`)
    console.log('| | Area | Check | Detail |\n| --- | --- | --- | --- |')
    for (const r of rows) console.log(`| ${icon[r.state]} | ${r.area} | ${r.check} | ${r.detail.replace(/\|/g, '/')} |`)
  }
  if (strict && rows.some((r) => r.state === 'red')) process.exit(1)
}
main()
