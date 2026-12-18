# Founding Customer funnel: test report

Date: 2026-12-15. Branch `claude/founding-customers-1797368669`. Local runs against `wrangler pages dev`
(non-production host: the API answers with a synthetic success and sends nothing), plus in-process tests
of the built Worker and the route with a fake D1 and stubbed network.

## Automated suites

| Suite | Command | Result |
| --- | --- | --- |
| Unit + route (all) | `npm test` | 67/67 pass (30 new in `tests/unit/founding.test.ts`) |
| Built-site checks | `npm run test:site` | 30/30 pass (5 new) |
| Funnel browser checks | `node scripts/qa/founding.cjs http://localhost:8788 --reset-rate-limit` | 39/39 pass |
| Site browser flows (regression) | `node scripts/qa/flows.cjs http://localhost:8788` | 25/25 pass |
| Accessibility (axe WCAG 2.0/2.1/2.2 A/AA) | `node scripts/qa/a11y.cjs http://localhost:8788 out.json` | 189 page views (63 routes × 1440, iPhone 13, Pixel 7): 0 issues |
| CRM journey (scratch, real CRM code) | see `docs/founding/journey.md` | 1/1 pass |

## Owner checklist (§18)

| Area | Covered by | Result |
| --- | --- | --- |
| Chrome desktop | founding.cjs §1–6 (Chromium 1440×900) | Pass |
| Safari-equivalent | Not run: WebKit is not installed in this environment. iPhone 13 viewport/UA emulated in Chromium | **Gap**: check on a real iPhone/Safari before launch |
| iPhone | founding.cjs §7 (iPhone 13 emulation): no overflow, axe clean, submits | Pass (emulated) |
| Android | founding.cjs §7 (Pixel 7 emulation) | Pass (emulated) |
| Keyboard only | founding.cjs §1: every field reachable by Tab, honeypot unreachable, Enter submits, focus moves to the confirmation; errors focus the first invalid field | Pass |
| Screen reader | Labels, `aria-describedby` to hint and error, `role="alert"` form error, fieldsets with legends, focused confirmation with a heading; axe clean in initial, error and success states | **Gap**: no live VoiceOver/TalkBack session was run |
| Required / invalid fields | founding.cjs §2; unit "validation …" | Pass; messages never echo input |
| Duplicates | unit "duplicate submission …", journey 3a/3b | Pass: same reference, no second email, no second CRM call |
| Double-click | founding.cjs §3; unit "concurrent double-click" | Pass: one request; one notification |
| Retry | founding.cjs §3 (network failure then retry, same application id) | Pass |
| Rate limit | founding.cjs §4; unit "rate limit per IP" | Pass: 4th in 10 min refused with a clear message |
| Spam | unit "honeypot and too-fast" | Pass: decoy success, nothing stored or sent |
| CRM success | unit "route: success …"; journey | Pass |
| CRM recoverable failure | unit "CRM failure holds …", "held applications are delivered on retry …", "no CRM configured …" | Pass: held, alert without applicant details, payload erased on delivery |
| UTM persistence, first/latest touch | founding.cjs §5; unit attribution tests | Pass |
| Consent gating | founding.cjs §6; site test "configured IDs …"; manual check with a real `GA4_MEASUREMENT_ID` binding | Pass: nothing third-party before "Allow"; decline remembered |
| Cross-tenant isolation | journey (second workspace); CRM takes tenant only from the token | Pass |
| No PII in analytics / URLs / logs | founding.cjs §1 (events, URL, console, request URLs); unit "route logs carry no applicant details"; form uses `method="post"` | Pass |
| Comms test mode | unit "success … keeps comms in test mode", "live mode …" | Pass |
| Regression | npm test, test:site, flows, a11y | Pass |
| Production build | `npm run build` | Pass |

## Bugs found and fixed during testing

- The success panel and the form ignored the `hidden` attribute (`display:flex`), so the confirmation
  was visible before submitting. Found in the full-page screenshot; fixed in CSS. The browser check now
  asserts real visibility.
- Replacing the response in middleware restored the old CSP header (Hono copies headers onto a new
  response), so a configured GA4 ID was blocked by CSP. Fixed; covered by a site test.
- The consent banner named the Meta Pixel when only GA4 was configured. It now names only configured tools.
- A double submission after a successful CRM delivery would have re-sent notifications. Delivered
  applications are now recorded (no personal data) so repeats answer with the same reference.
- The CRM `address` field was being filled with the service area, which would read as a street
  address. Removed; the service area travels in the application extension.
