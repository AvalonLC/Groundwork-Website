# Presentation preview: real product screens (issue #3)

Visual-only preview of the homepage, the CRM product page (`/product`) and the
existing demo form (`/demo`). It changes layout and imagery only: no routes,
forms, endpoints, claims, pricing, tracking or intake change.

## Where the screenshots come from

Every image in `public/static/product/` is a crop of a real Groundwork screen.
None of them is a drawn mock.

1. Groundwork-crm `origin/main` (fc1b049f, 2026-12-28), exported with `git archive`
   into a scratch folder and run with its own usability harness
   (`tests/usability/serve.mjs`, from #370). The harness builds the real app and
   serves it with `wrangler pages dev --local` on a **local** D1 database.
   Nothing remote is touched, and no token is used.
2. The local database was made fictional: the company is "Sample Landscape Co."
   (demo.example.com); the people are Sam Rivera, Jordan Lee, Casey Morgan and the
   foreman Alex Reyes; and the clients are Harlow Residence, Sample Commons HOA,
   Elena Mendez, Sample Dental Studio, Peter Oakes, Larkin Family, Example Office
   Park and Minh Tran. All of them use example.com email, 555-01xx numbers, and
   street addresses in the made-up town of "Sampleville" (e.g. "12 Sample Lane").
   No real town, street or business name is used (Core review on #20).
   Held products were switched off locally, so no Winter or snow features appear.
3. The records were created through the app's own API: leads, four estimates,
   one accepted estimate converted to a job, and one draft invoice. Nothing was
   sent: no email and no `/send` endpoint.
4. Screens were captured with Playwright at 2x, with the floating assistant
   button hidden. Crops were made with PIL and saved as WebP (quality 82).

| File | Screen | Claim keys it illustrates |
| --- | --- | --- |
| workspace-estimates-{960,1440} | Sales › Estimates | estimate_approval |
| field-today-{390,780} | Field Mode, foreman home | mobile_web, time_clock |
| step-lead-{640,1200} | Pipeline board, stage columns only | pipeline |
| step-estimate-{640,1200} | Estimates table | estimate_approval |
| step-schedule-{640,1200} | Schedule board, week view | work_orders, schedule |
| step-invoice-{640,1200} | Invoices | invoicing |

Every image on the page carries a "Sample account" label that also says when
the screens were captured (`CAPTURED` in `src/components/ProductShots.tsx`).

## Dates in the screens

The screens show real dates from the capture: follow-ups on Dec 30, 2026, an
invoice due Jan 27, 2027, and the schedule week of Dec 27, 2026. The harness has
no relative clock, so we **regenerate the screens on a schedule**: whenever the
product UI they show changes, and at least once a quarter. Each time, repeat the
steps above with the same fictional data, recapture, rebuild the WebP crops with
the same crop boxes (sizes are fixed in `SHOTS`), and update `CAPTURED`.

## QA measured locally (wrangler pages dev, Chromium)

- `npm test`, `npm run test:site`, `scripts/qa/flows.cjs` (25/25) and `scripts/qa/a11y.cjs` (192 page views, 0 issues).
- Homepage on a Pixel 7 profile, slow 3G and 4x CPU: LCP 1,220 ms, CLS 0.
- The hero keeps the same line breaks with the fallback and the web fonts at 360–1440,
  so the screens don't move when the fonts load.
- 360/390/430/768/1024/1440: no horizontal overflow; one h1; visible keyboard focus;
  new tap targets at least 44 px; no CTA under the AI launcher in the first viewport.
- Untested: INP in the field, real Safari/iOS, a live screen reader.
