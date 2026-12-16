# Groundwork product claim registry

Generated from `src/data/claims.ts`. Do not edit by hand: edit the source, then run
`node --experimental-strip-types scripts/claims-report.mjs`.

- **Available**: deployed and enabled in production; the site may say it works.
- **Available with setup**: works only with the stated prerequisite, which must appear with the claim.
- **In development**: may appear only with an explicit "In development" label.
- **Not available yet**: never advertised as a feature.

Anything not in this registry is **not advertised**. Entries older than 45 days fail `npm test` until they are re-verified.

## Integrations

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| Email | Available | Send estimates, invoices, proposals and invites by email straight from Groundwork. |  | Connect | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/index.tsx (SendGrid transactional sends) + /api/status sendgrid_configured:true, 2026-12-15 | 2026-12-15 |
| Gmail & Google Calendar | Available with setup | Connect each user’s Gmail and Google Calendar to send email and sync appointments. | Needs your company’s own Google Workspace connection set up during onboarding. | Connect | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/public/js/integrations.js; /api/status google_oauth_configured:false (no platform-wide Google sign-in); https://github.com/AvalonLC/Groundwork-crm/issues/619 | 2026-12-15 |
| Text messaging | Available with setup | Two-way text messages with clients from the client record. | Needs your own Twilio account connected. | Connect | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/index.tsx (Twilio send + signed inbound webhook, lines 12859-13175) | 2026-12-15 |
| QuickBooks import | Available | Bring customers and open invoices over from QuickBooks export files. Nothing is written until a person reviews it, and QuickBooks stays your books. |  | Finance | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/imports/routes.ts; https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/cutover/templates.ts | 2026-12-15 |
| QuickBooks Online connection (read-only) | In development | A read-only QuickBooks Online connection is in development. Groundwork will never write to your books. |  | Connect | https://github.com/AvalonLC/Groundwork-crm/pull/1071 (merged 2026-12-15 as 692a69d, not activated: src/connect/routes.ts says no provider offers sign-in in production); CLAUDE.md hard rule 1 "No write path to QuickBooks" | 2026-12-15 |
| Online invoice payments | In development | Online card and bank payments on invoices are in development and not yet available. |  | Commerce | https://github.com/AvalonLC/Groundwork-crm/issues/433; docs/RUNBOOK-payments-pilot.md ("not live"); /api/status stripe_configured:false, live_payments_enabled:false | 2026-12-15 |
| Public API & webhooks | Not available yet | A public API and outbound webhooks are planned. There is no public API today. |  | Connect | https://github.com/AvalonLC/Groundwork-crm/issues/1036 (CON-11/12/13 planned); all /api/* routes are session-only | 2026-12-15 |
| Zapier, Slack, DocuSign, Microsoft 365 | Not available yet | Not available. These are on the Connect roadmap only. |  | Connect | https://github.com/AvalonLC/Groundwork-crm/issues/1036 P1 list; no code in src/ | 2026-12-15 |

## Sales

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| E-signature | Not available yet | Clients approve estimates online with one click. There is no e-signature (typed or drawn) yet. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/portal.tsx:682-700 (click-to-approve, audit-logged); typed-name acceptance in draft PRs #575/#578 | 2026-12-15 |
| Online estimate approval | Available | Clients review and approve estimates online through their client portal. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/portal.tsx:682-700 | 2026-12-15 |
| Client portal | Available | Give clients a portal limited to their own records, where they can view their work and approve estimates. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/portal.tsx (scoped to the client; approve/decline; payments built but off) | 2026-12-15 |
| Leads & pipeline | Available | Capture leads, move opportunities through your own pipeline stages and keep every client, property and conversation on one record. |  | Core | CRM audit 2026-12-15 (leads, kanban pipeline, clients, properties, per-lead communication history) | 2026-12-15 |
| Estimates & proposals | Available | Build estimates and proposals from your own services and price list. |  | Core | CRM audit 2026-12-15; price book is per company, nothing seeded (migrations/0040_onboarding_buildout.sql:47) | 2026-12-15 |
| Tasks & follow-ups | Available | Tasks and follow-up reminders so each rep sees what is due and overdue today. |  | Core | CRM audit 2026-12-15 | 2026-12-15 |
| Internal automations | Available | Automations create tasks, reminders, notes and team notifications from events. Nothing goes to a customer automatically. |  | Core | docs/RUNBOOK-automations.md; scheduler Worker healthy per https://github.com/AvalonLC/Groundwork-crm/issues/309 (2026-12-14); catalog is internal actions only | 2026-12-15 |

## Field

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| App Store / Google Play apps | Not available yet | There is no app-store app. Groundwork runs in the phone’s web browser. |  | Winter | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/mobile/README.md:3 (Android test build never run on a device; no iPhone app); https://github.com/AvalonLC/Groundwork-crm/issues/435 | 2026-12-15 |
| Time clock | Available | Crews clock in and out against the job, with breaks, and the office approves timesheets in batches. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/public/static/field_workday.js; batch timesheet approval | 2026-12-15 |
| End-of-day reports | Available | A short end-of-day report with your own questions (yes/no, text, rating, checklist, pick-list) that you can require before clock-out. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/aar-answers.ts; https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/index.tsx:13559-13723 (checked on the server) | 2026-12-15 |
| Field Mode on the phone | Available | Field Mode runs in the phone’s web browser and can be added to the home screen. It needs a data connection. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/index.tsx:489-493 (CRM service worker unregisters itself); field_workday.js:404-420 (no offline queue) | 2026-12-15 |
| Offline mode & GPS tracking | Not available yet | The CRM has no offline mode and no GPS or crew-location tracking. |  | Core | ops audit 2026-12-15: no location code in the CRM; offline exists only in the Winter Field pilot (#649) | 2026-12-15 |
| Crew location | In development | Opt-in crew location during a shift, only while the browser is open in the foreground, kept as service evidence. No background or locked-phone tracking. |  | Winter | docs/stormforge/TRACKING.md:19 (1 of 5 rollout gates met); docs/stormforge/DEVICE-EVIDENCE.md:214 | 2026-12-15 |

## Security

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| Public status page | Not available yet | No public status page yet. Independent monitoring is planned. |  | Core | https://github.com/AvalonLC/Groundwork-crm/issues/1045 item 5; only the JSON health endpoint /api/status exists | 2026-12-15 |
| Encrypted connections & hosting | Available | Every connection uses HTTPS. Groundwork runs on Cloudflare’s platform. |  | Core | Cloudflare Pages project groundwork-crm (HTTPS only) | 2026-12-15 |
| Password storage | Available | Passwords are stored as salted, slow hashes (PBKDF2), never in plain text. |  | Core | CRM audit 2026-12-15 (PBKDF2, 100k iterations) | 2026-12-15 |
| Role permissions & company separation | Available | Role permissions are enforced on the server, and every record is scoped to its company. |  | Core | docs/RELEASE-crm-authz.md (11 roles, server-side); company scoping fixes https://github.com/AvalonLC/Groundwork-crm/issues/209 | 2026-12-15 |
| Activity history | Available | An activity history records key changes such as estimate edits, permission changes and client-portal access. |  | Core | CRM audit 2026-12-15 (audit log exists; not immutable — never call it immutable) | 2026-12-15 |
| Backups | Available | The database can be restored to an earlier point in time, and a recovery point is recorded before every release. |  | Core | docs/RUNBOOK-release.md (recovery point per release); restore window not stated until confirmed — no restore rehearsal on record | 2026-12-15 |
| MFA / SSO | Not available yet | Not available yet. |  | Core | CRM audit 2026-12-15: not found | 2026-12-15 |
| SOC 2, pen test, SLA | Not available yet | No SOC 2 report, third-party penetration test or uptime SLA yet. |  | Core | CRM audit 2026-12-15: not found | 2026-12-15 |
| Guaranteed US data residency | In development | A move to US-only data storage is planned and not yet done. |  | Core | https://github.com/AvalonLC/Groundwork-crm/issues/896 | 2026-12-15 |

## Finance

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| Job costing | Available | See what each job cost in labor, equipment and overhead, with a confidence label on every number. | Accurate once your labor, equipment and overhead rates are entered. | Finance | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/ui/job-costing.tsx; CLAUDE.md hard rule 4 | 2026-12-15 |
| Rates & overhead | Available | Burdened labor and equipment rates and overhead pools, kept as dated versions that are never overwritten. |  | Finance | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/ui/budget.tsx:407; CLAUDE.md hard rule 2 | 2026-12-15 |
| Invoicing | Available | Create and email invoices from jobs and record check or cash payments against them. |  | Finance | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/index.tsx invoice routes; finance audit 2026-12-15 | 2026-12-15 |
| Full accounting / general ledger | Not available yet | Groundwork is not your accounting system. Keep QuickBooks (or your accountant’s tools) as the books. |  | Finance | CLAUDE.md hard rule 1; https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/api/financial-reports.ts:20-38 (no AP, no net income) | 2026-12-15 |
| Payroll | Not available yet | Groundwork does not run payroll. Keep your payroll provider. |  | Finance | payroll appears only as a burden-rate input (https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/engines/burden.ts) | 2026-12-15 |
| Bank & card feeds | In development | Bank and card feeds are built but not switched on. |  | Finance | docs/BANK_FEED_PRODUCTION_READINESS.md; /api/status bank_feed_configured:false | 2026-12-15 |

## Operations

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| Schedule board | Available | Plan the week on a schedule board with a lane per crew, drag-and-drop jobs and crew capacity. |  | Core | docs/HANDOFF-scheduling.md; https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/scheduling/api.ts | 2026-12-15 |
| Dispatch | Available | See the day’s jobs grouped by crew and assign work to the right people. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/public/static/app_premium.js:22922 (list grouped by crew; no map view) | 2026-12-15 |
| Work orders | Available | Single- and multi-day work orders with scope, crew and notes. Crews never see prices or margins. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/job-scope.ts:166 | 2026-12-15 |
| Recurring service plans | Available | Recurring service plans and visits, with photos and a draft invoice for each visit. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/recurring/ (visit generator is an API; no automatic scheduler calls it yet, so do not claim auto-generation) | 2026-12-15 |
| Route optimization | Not available yet | Not available. No routing provider is connected. |  | Maps | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/recurring/routing.ts:154-176 | 2026-12-15 |
| Assets & equipment | Available | Track equipment and its maintenance alongside the jobs it works on. |  | Core | ops audit 2026-12-15 (assets + maintenance on main) | 2026-12-15 |

## Platform

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| Role-based workspaces | Available | Owners, office managers, sales reps, estimators, foremen and crew members each land on the screens for their job, with permissions by role. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/job-scope.ts:118-145 (owner, admin, office manager, sales rep, estimator, division manager, foreman, laborer, mechanic, view-only; no "dispatcher" role) | 2026-12-15 |
| Snow & ice operations | Available with setup | Snow and ice operations: seasonal contracts, season readiness, storm dispatch, service logs with approval, contract billing to draft invoices and season cost totals. | Currently being tested in a private landscape and snow-operations pilot. Not generally available. | Winter | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/migrations/0112_stormforge_foundation.sql:11 (enabled for one company); docs/stormforge/ROADMAP.md (2026-12-11) | 2026-12-15 |
| Atlas property maps | In development | Property maps and boundaries are in development. There are no measurement or takeoff tools yet. |  | Maps | https://github.com/AvalonLC/Groundwork-crm/pull/555, https://github.com/AvalonLC/Groundwork-crm/pull/556 (API + map kit, no CRM screen yet); https://github.com/AvalonLC/Groundwork-crm/pull/991 (draft) | 2026-12-15 |
| Sites (website builder) | Not available yet | Not available. |  | Core | coordination/roadmap-v4.json GW-035/036 marked "gap" | 2026-12-15 |
| Exchange | Not available yet | Not available. Held from public rollout until approved and verified. |  | Core | workers/exchange/README.md (synthetic data, flags off, Worker undeployed); https://github.com/AvalonLC/Groundwork-crm/pull/1007, https://github.com/AvalonLC/Groundwork-crm/pull/1050 | 2026-12-15 |
| Groundwork Connect | In development | Connect, the integration framework, is in development. No provider connects through it yet. |  | Connect | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/connect/routes.ts:17 ("In production no provider offers sign-in yet"); PRs #1047 #1049 #1052 | 2026-12-15 |
| Command Center & reports | Available | Owner and office dashboards for pipeline, operations and business performance, filtered by what each role is allowed to see. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/public/js/command-center.js:1-30; docs/UI-ROADMAP.md | 2026-12-15 |
| Data export | Available | Owners and admins can download a full backup of company data, plus CSV exports for pipeline, clients, time, payments, price list and assets. |  | Core | docs/quality/IMPORT-EXPORT.md "Taking everything out"; https://github.com/AvalonLC/Groundwork-crm/issues/628 | 2026-12-15 |
| One login, several workspaces | Available | One login opens the CRM, Finance and any pilot workspace turned on for your company. Each role only sees the workspaces it is allowed to use. |  | Core | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/src/platform/apps.ts:1-130; docs/ux/launcher/EVIDENCE.md | 2026-12-15 |

## Onboarding

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| In-product Academy | Available | Short training modules inside the product. Progress is saved in the browser for now. |  | Adoption | ops audit 2026-12-15; account-saved progress is draft https://github.com/AvalonLC/Groundwork-crm/pull/736 | 2026-12-15 |
| Data import | Available | Import clients, properties and contacts from spreadsheets: preview, approve, then apply. | Up to 1,000 rows (2 MB) per file. There is no undo, so we review imports with you. | Core | CRM audit 2026-12-15 (import engine #428/#436 merged) | 2026-12-15 |
| Assisted migration | Available with setup | For larger moves we help you map and import your existing records. | Handled case by case on a walkthrough call; no fixed timeline. | Adoption | https://github.com/AvalonLC/Groundwork-crm/issues/857 (assisted migration held); https://github.com/AvalonLC/Groundwork-crm/issues/841 | 2026-12-15 |
| Fixed rollout timeline | Not available yet | No fixed rollout timeline is published yet; it depends on how much you move at once. |  | Adoption | CRM audit 2026-12-15: no completed customer implementation on record | 2026-12-15 |

## Ai

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| Groundwork AI suggestions & coach | Available | Rule-based suggestions, a setup checklist and a coach view that flags deals going quiet. These work without an AI model. |  | AI | https://github.com/AvalonLC/Groundwork-crm/blob/7865d94/public/js/groundwork_ai.js:119-125 | 2026-12-15 |
| AI drafting & chat | In development | AI drafting (quote descriptions, follow-ups) and chat are in development and switched off for customer workspaces. When they arrive, AI will only draft: nothing is sent without a person confirming it. | Not sold, priced or included in any plan while it is in development. | AI | https://github.com/AvalonLC/Groundwork-crm/issues/982 (404 model_not_found, 2026-12-14); https://github.com/AvalonLC/Groundwork-crm/pull/997 model picker; owner re-test open on #308 | 2026-12-15 |

## Winter

| Claim | State | Public wording | Prerequisites | Owner | Evidence | Verified |
|---|---|---|---|---|---|---|
| Snow agreements | Available with setup | Seasonal and per-event snow agreements with per-service rules and minimums, versioned so past storms keep the terms that applied at the time. | Part of the private pilot. | Winter | docs/stormforge/ROADMAP.md:21 ("Contract: Live"); docs/stormforge/README.md "Mandatory order" | 2026-12-15 |
| Season readiness | Available with setup | Before the season, see which sites can’t be serviced yet and why, and track crews, equipment, inspections and renewals. | Part of the private pilot. | Winter | docs/stormforge/ROADMAP.md items 1, 3, 4; Groundwork-crm #325, #811, #927, #930, #931, #946, #947 | 2026-12-15 |
| Storm dispatch | Available with setup | Dispatch routes or single sites to crews and reassign them during a storm. New work reaches an open phone within about 20 seconds; there are no push notifications yet. | Part of the private pilot. | Winter | docs/stormforge/ROADMAP.md:24 ("Dispatch: Live"); PILOT-RESULTS.md (97/97 API checks on replica); Groundwork-crm #735, #980 | 2026-12-15 |
| Service logs & approval | Available with setup | Crews record each visit with Start and Done, salt used, notes and photos. The office reviews and approves every record before anything is billed. | Part of the private pilot. | Winter | docs/stormforge/ROADMAP.md:25; PRODUCTION-VERIFICATION.md; Groundwork-crm #523, #624, #758 | 2026-12-15 |
| Contract billing | Available with setup | Billing is calculated from the agreement and turned into draft invoices for review, with storm and season cost totals. Invoices are never sent automatically and payments are not collected. | Part of the private pilot; cost totals need your labor rates. | Winter | docs/stormforge/ROADMAP.md:26-27; PRODUCTION-VERIFICATION.md:71-75 ("Stays off"); Groundwork-crm #915, #916, #925 | 2026-12-15 |
| Crew app offline | Available with setup | The crew app keeps Start, Done, notes and photos on the phone when signal drops, and sends them when it comes back. | Part of the private pilot. Runs in the phone’s browser; there is no app-store app. | Winter | src/stormforge/field-app.ts:150-165; docs/stormforge/PILOT-RESULTS.md (airplane-mode test on replica); Groundwork-crm #649 | 2026-12-15 |
| English & Spanish | Available with setup | The crew app and office console are available in English and Spanish. | Pilot only; the rest of Groundwork is in English. | Winter | docs/stormforge/GROUNDWORK-WINTER.md "Winter Field"; src/platform/apps.ts taglines (en, es) | 2026-12-15 |
| Weather-triggered storms | Not available yet | Storms are started by hand. There is no weather or forecast feed. |  | Winter | docs/stormforge/ROADMAP.md:23, 73-77 (no forecast source chosen) | 2026-12-15 |

