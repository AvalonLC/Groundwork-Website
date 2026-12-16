# MKT-00: website audit and capability evidence (2026-12-15)

Owner direction: [AvalonLC/Groundwork-Website#3](https://github.com/AvalonLC/Groundwork-Website/issues/3).

## 1. Source and deployment inventory

| Item | Value |
|---|---|
| Source | `AvalonLC/Groundwork-Website`, Hono + TSX on Vite, built to `dist/_worker.js` |
| Host | Cloudflare Pages project `groundwork-crm-marketing` |
| Domains | `groundwork-crm.info` (canonical), `www.groundwork-crm.info`, `groundwork-crm-marketing.pages.dev` |
| Production branch | `main`. Every push publishes through `.github/workflows/deploy.yml` |
| Live at audit | main @ `5d96dbd` (2026-10-29), which matches the repo head |
| Bindings (production) | D1 `DB` (chat sessions, rate limits) and `SENDGRID_API_KEY` (form email) |
| Bindings (preview) | none (`wrangler.jsonc` sets `env.preview.d1_databases: []`) |
| Product (separate) | `groundwork-crm.com` is the CRM, a different Pages project. This site never deploys to it |
| Avalon website | a separate lane. Nothing here touches it |

## 2. Route inventory (live crawl, before)

The live crawl found 57 internal routes. All returned 200 except `/platform`, which returned 404 and was linked from `/product/admin`.

Other findings:

- `www` and `*.pages.dev` served duplicate, indexable copies.
- The Privacy, Terms and Cookies footer links, all social links, Careers, Help center and API docs pointed at `#`.
- `/login` was a fake email/password form. Its inline handler was blocked by the site's own CSP, so it did nothing.
- The pricing calculator server-rendered **"$0 estimated total"** until JavaScript ran.
- `/case-studies` and the homepage carried named customer quotes and results with no evidence behind them.
- The mock screens used realistic names, street addresses, phone numbers and fixed 2026 dates.

The baseline smoke run against live production (`node scripts/smoke.mjs https://groundwork-crm.info --production`) **failed with 45 problems**. Most were banned-claim hits: SOC 2, SSO, uptime, two-way QuickBooks, Zapier/Slack/DocuSign, public API, app stores, "live in 2–3 weeks", fabricated people and case studies, stale dates, and "Try it live".

## 3. Claim audit outcome

Every product statement the site makes now comes from the registry in
[`src/data/claims.ts`](../src/data/claims.ts), which is rendered to [`docs/claims/REGISTRY.md`](claims/REGISTRY.md) by `npm run claims:report`.

- Each claim records its area, product owner, state, prerequisites, evidence and verification date.
- There are four states: `available`, `limited` (available with setup or a pilot), `in_development` and `planned`.
- `planned` claims are never rendered as features. Anything unknown is not advertised.

The evidence base is `AvalonLC/Groundwork-crm` main @ `7865d94`, plus the public `https://groundwork-crm.com/api/status` read at 2026-12-15T11:47Z.

| Topic | Verdict | Site change |
|---|---|---|
| Email | Available | kept |
| Gmail / Google Calendar, text messages | Need the company's own Google or Twilio setup | labelled "Available with setup" |
| QuickBooks | File import is available. A read-only connection is in development. Nothing writes to QuickBooks | "two-way sync" removed |
| Zapier, Slack, DocuSign, public API, webhooks | Not built | removed; shown as "Not available yet" |
| Online payments | Built but not live | "In development"; no "get paid online" |
| Accounting ledger, payroll | Not offered; job costing works next to your books | copy corrected |
| App Store / Google Play apps | No store apps; Field Mode runs in the phone browser | `/download` rewritten |
| Offline mode, GPS | None in the CRM. Winter Field is a pilot with foreground-only, opt-in GPS | labelled as a pilot |
| Atlas, Connect catalog | In development | labelled |
| Sites, Exchange | Not verified or deployed | not advertised |
| AI | Rule-based suggestions are available. Generated text is not verified in production (issue #982) | AI copy limited to what works |
| SOC 2, SSO, MFA, uptime SLA, status page | None | removed; listed under "Not offered yet" on `/security` |
| Backups | Recovery points exist; the restore window is unconfirmed | no window stated |
| "Live in 2–3 weeks", "3,000-item price book" | No evidence | removed |
| Customer quotes, case studies, team bios | No consented source | replaced with labelled workflow examples |
| Pricing ($259 / $359 / $459 + $25/user) | Not backed by product billing. **Owner decision** | prices kept; unsupported plan features removed |

The full evidence notes stay in the session's working files. They are kept out of this public repository because they describe a private repository and pilot details. Every registry row links its evidence.

## 4. Safeguards added

- `tests/site/site.test.mjs` exercises the built Worker in-process with 14 tests:
  - every route and the sitemap;
  - the banned-claim scan;
  - title, description, canonical and a single h1;
  - image alt text, internal links and no `href="#"`;
  - JSON-LD with no ratings or offers;
  - legacy redirects, the www→apex redirect and preview noindex;
  - `/version.json`, the login page and the calculator total;
  - form honeypot/preview behaviour and the chat preview guard.
- `tests/unit/claims.test.ts` checks the registry's integrity and fails when a claim is older than 45 days (`STALE_AFTER_DAYS`).
- `tests/claims/banned.json` lists claims that must never appear.
- `scripts/smoke.mjs` runs against any deployment and checks its release marker, routes, indexability, claims and redirects.
- The CI and release flow is described in [`RUNBOOK-release.md`](RUNBOOK-release.md).
