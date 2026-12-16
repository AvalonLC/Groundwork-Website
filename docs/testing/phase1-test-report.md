# Website 2.0 Phase 1: test report (MKT-06 / MKT-07 / MKT-09)

Date: 2026-12-15. Branch `claude/sweet-rubin-na3rjn`. Run against a local production build (`npm run build`, then
`wrangler pages dev dist --local`). The exact commit and the CI preview evidence are recorded on PR #4.

## Automated suites (also run in CI)

| Suite | Command | Result |
|---|---|---|
| Unit (pricing math, unpublished-pricing guard, chat budget, duplicate lead, notification failure, prompt injection, claim registry) | `npm test` | 37/37 pass |
| Whole-site (routes, links, claims, metadata, held pages, pricing, contacts, legal pages, forms, 404, asset versioning) | `npm run test:site` | 25/25 pass |
| Preview smoke (marker on 3 consecutive reads, every route, held-page checks) | `scripts/smoke.mjs` in CI | Runs on every PR push |

The site suite covers:
- every sitemap route returns 200;
- every internal link resolves;
- there are no dead `#` links;
- no page contains a banned claim;
- every page has a title, description, canonical and exactly one h1, and every image has alt text;
- structured data has no ratings, reviews or offers;
- legacy 301s still work;
- www redirects to the apex;
- previews are noindex;
- the release marker is not cached;
- the login page has no password field;
- production shows no prices, calculator or draft bundle, and no public page shows a plan or per-user price;
- the preview calculator shows real totals and no AI allowance;
- the Winter page is held (production 404, preview noindex, unlinked, not in the sitemap);
- only contact@, support@, billing@ and security@ addresses are published;
- privacy and terms are linked from every page and make no unverified promises;
- the widget offers no price or savings chips;
- forms:
  - honeypot, preview no-send, missing fields;
  - bad email, wrong type, oversize fields;
  - error messages never echo the input;
  - malformed JSON is rejected;
- 404 is noindex;
- CSS and JS URLs are versioned.

## Browser checks (Chromium; scripts in `scripts/qa/`, not run in CI)

| Check | Profiles | Result |
|---|---|---|
| axe-core 4, WCAG 2.0/2.1/2.2 A and AA, all 62 routes (sitemap, utility pages, held Winter preview, 404) | Desktop 1440, iPhone 13, Pixel 7 (reduced motion on) | 0 violations on 186 page views (after fixes below) |
| Horizontal overflow | same | 0 pages overflow |
| Console errors | same | None, except the expected 404 status on the 404 page |
| Keyboard: skip link first, moves focus to main; visible focus on 30 consecutive stops; Products menu opens on focus | Desktop | Pass |
| Mobile menu: `aria-expanded`, focus moves in on open, Escape closes and returns focus | iPhone 13 | Pass |
| Forms (/contact, /demo, /signup): empty and invalid email blocked client-side; double-click sends exactly one request; success state; no form data in the URL | Pixel 7 | Pass |
| Test-mode pricing calculator: recalculates on input, stepper works | Desktop | Pass |
| Direct load and refresh of deep routes | Desktop | Pass |
| Slow initial load (150 ms latency, 1.6 Mbps, 4x CPU): LCP and CLS | Pixel 7 on /, /pricing, /products | LCP 824–936 ms, CLS ≤ 0.019 (budget 2500 ms / 0.1) |
| External links and embeds (Google Fonts CSS, Google Calendar booking, groundwork-crm.com, share images) | n/a | All 200 |

Fixes made during this pass:
- **Colour contrast** on about 40 routes:
  - `--gw-ink-400` changed from #7A8582 to #5F6966, and `--gw-green-500` from #178A5A to #137A50. Both are small
    darkenings within the brand palette.
  - Darker text in mock sidebars and tags, and amber status text.
  - Removed the opacity on labels.
- **One main landmark per page:** product mocks rendered their own `<main>`. Pages now have a single `<main>` and a
  skip link.
- **Mock scroll areas** can be reached by keyboard on small screens. The hero mock is hidden from screen readers
  inside its link.
- **Mobile menu** has `aria-expanded` and moves focus in and out.
- **In-page links** (including the skip link) move keyboard focus.
- **Reduced motion:** CSS and scripted smooth scrolling now respect `prefers-reduced-motion`. There is a global
  `:focus-visible` outline.
- **Forms:** server-side email, type and length validation, with CR/LF stripped from email subjects. Error regions
  are announced (`role="alert"`).
- **404 page** is noindex. A plain 500 handler shows no internals.
- **Logs:** server logs no longer include provider error bodies or exceptions that could carry personal data.
- **Deployment overlap:** CSS and JS URLs carry the build SHA, so a page never pairs with assets from another
  deployment. Old cached pages that still reference the removed `/static/pricing.js` fail safely, because the
  calculator code returns early without it.

## Not covered, stated plainly

- **Safari/WebKit engine:** not run. WebKit isn't installed in this environment, and installing browsers was out of
  bounds. iPhone and Pixel checks used Chromium device emulation (viewport, touch, user agent). A manual pass in
  real Safari on the preview URL is recommended before release.
- **Screen readers:** no NVDA or VoiceOver session was run. Labels, roles, landmarks, live regions and accessible
  names were checked through axe and the DOM.
- **Production chat assistant:** not exercised, to avoid writing to the production database or spending on the
  model. It is covered by unit tests with the mock provider.
- **Cloudflare preview stability:** proven by CI on each push, where the smoke run needs 3 consecutive marker reads
  and retries routes during edge rollout. The local run does not test it.

## Screenshots

`docs/design/website-2/phase1/`:
- `prod-*`: rendered as groundwork-crm.info (production mode) at 1440 and 390 px. Home, pricing, Groundwork AI,
  contact, privacy.
- `preview-*`: preview mode. Pricing with the test-mode calculator, and the held Snow & Ice Operations page.
