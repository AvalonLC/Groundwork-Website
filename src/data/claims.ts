// Product claim registry: MKT-00 / MKT-11 (AvalonLC/Groundwork-Website#3).
//
// The single source of truth for what this marketing site may say about
// the Groundwork product. Pages, the chat assistant's knowledge base and the
// automated claim tests (tests/unit/claims.test.ts) read it.
//
// Rules:
//  - The default for anything unknown is "not advertised". An entry with
//    state 'planned' is never shown as a feature; it exists so the chat
//    assistant can honestly answer "not yet".
//  - 'in_development' may be shown only with an explicit "In development" label.
//  - 'limited' must always carry its prerequisite in the wording.
//  - Every entry needs an evidence link and a verified date. A merged PR alone
//    is not evidence that something is live (MKT-10).
//  - Re-verify every entry at least monthly and on each significant product
//    release. tests/unit/claims.test.ts fails once an entry is more than
//    STALE_AFTER_DAYS old.
//
// Evidence base for the 2026-12-15 audit: AvalonLC/Groundwork-crm main @ 7865d94,
// plus the public production health endpoint https://groundwork-crm.com/api/status
// read at 2026-12-15T11:47Z (stripe_configured:false, live_payments_enabled:false,
// bank_feed_configured:false, google_oauth_configured:false, openai_configured:false,
// sendgrid_configured:true).

export type ClaimState = 'available' | 'limited' | 'in_development' | 'planned'

export interface Claim {
  key: string
  area: 'integrations' | 'finance' | 'operations' | 'field' | 'sales' | 'ai' | 'platform' | 'security' | 'onboarding' | 'winter'
  name: string
  state: ClaimState
  /** Approved public wording. Must stay true for the state above. */
  copy: string
  /** What a company must do or have before it works (shown with 'limited'). */
  prerequisites?: string
  /** Product lane that owns the truth of this claim (MKT handoff). */
  owner: 'Core' | 'Connect' | 'Finance' | 'Commerce' | 'Winter' | 'Maps' | 'AI' | 'Adoption'
  evidence: string
  verified: string // YYYY-MM-DD
  /** Held from every public surface (pages, menus, chat) until the reason is resolved. */
  hold?: string
}

export const STALE_AFTER_DAYS = 45

const REPO = 'https://github.com/AvalonLC/Groundwork-crm'
const AT = `${REPO}/blob/7865d94`

export const CLAIMS: Claim[] = [
  // ---- Integrations (Connect) ------------------------------------------------
  {
    key: 'email',
    area: 'integrations',
    name: 'Email',
    state: 'available',
    copy: 'Send estimates, invoices, proposals and invites by email straight from Groundwork.',
    owner: 'Connect',
    evidence: `${AT}/src/index.tsx (SendGrid transactional sends) + /api/status sendgrid_configured:true, 2026-12-15`,
    verified: '2026-12-15',
  },
  {
    key: 'google',
    area: 'integrations',
    name: 'Gmail & Google Calendar',
    state: 'limited',
    copy: 'Connect each user’s Gmail and Google Calendar to send email and sync appointments.',
    prerequisites: 'Needs your company’s own Google Workspace connection set up during onboarding.',
    owner: 'Connect',
    evidence: `${AT}/public/js/integrations.js; /api/status google_oauth_configured:false (no platform-wide Google sign-in); ${REPO}/issues/619`,
    verified: '2026-12-15',
  },
  {
    key: 'sms',
    area: 'integrations',
    name: 'Text messaging',
    state: 'limited',
    copy: 'Two-way text messages with clients from the client record.',
    prerequisites: 'Needs your own Twilio account connected.',
    owner: 'Connect',
    evidence: `${AT}/src/index.tsx (Twilio send + signed inbound webhook, lines 12859-13175)`,
    verified: '2026-12-15',
  },
  {
    key: 'quickbooks_import',
    area: 'integrations',
    name: 'QuickBooks import',
    state: 'available',
    copy: 'Bring customers and open invoices over from QuickBooks export files. Nothing is written until a person reviews it, and QuickBooks stays your books.',
    owner: 'Finance',
    evidence: `${AT}/src/imports/routes.ts; ${AT}/src/cutover/templates.ts`,
    verified: '2026-12-15',
  },
  {
    key: 'quickbooks_connection',
    area: 'integrations',
    name: 'QuickBooks Online connection (read-only)',
    state: 'in_development',
    copy: 'A read-only QuickBooks Online connection is in development. Groundwork will never write to your books.',
    owner: 'Connect',
    evidence: `${REPO}/pull/1071 (merged 2026-12-15 as 692a69d, not activated: src/connect/routes.ts says no provider offers sign-in in production); CLAUDE.md hard rule 1 "No write path to QuickBooks"`,
    verified: '2026-12-15',
  },
  {
    key: 'online_payments',
    area: 'integrations',
    name: 'Online invoice payments',
    state: 'in_development',
    copy: 'Online card and bank payments on invoices are in development and not yet available.',
    owner: 'Commerce',
    evidence: `${REPO}/issues/433; docs/RUNBOOK-payments-pilot.md ("not live"); /api/status stripe_configured:false, live_payments_enabled:false`,
    verified: '2026-12-15',
  },
  {
    key: 'public_api',
    area: 'integrations',
    name: 'Public API & webhooks',
    state: 'planned',
    copy: 'A public API and outbound webhooks are planned. There is no public API today.',
    owner: 'Connect',
    evidence: `${REPO}/issues/1036 (CON-11/12/13 planned); all /api/* routes are session-only`,
    verified: '2026-12-15',
  },
  {
    key: 'zapier_slack_docusign',
    area: 'integrations',
    name: 'Zapier, Slack, DocuSign, Microsoft 365',
    state: 'planned',
    copy: 'Not available. These are on the Connect roadmap only.',
    owner: 'Connect',
    evidence: `${REPO}/issues/1036 P1 list; no code in src/`,
    verified: '2026-12-15',
  },
  {
    key: 'esignature',
    area: 'sales',
    name: 'E-signature',
    state: 'planned',
    copy: 'Clients approve estimates online with one click. There is no e-signature (typed or drawn) yet.',
    owner: 'Core',
    evidence: `${AT}/src/portal.tsx:682-700 (click-to-approve, audit-logged); typed-name acceptance in draft PRs #575/#578`,
    verified: '2026-12-15',
  },
  {
    key: 'estimate_approval',
    area: 'sales',
    name: 'Online estimate approval',
    state: 'available',
    copy: 'Clients review and approve estimates online through their client portal.',
    owner: 'Core',
    evidence: `${AT}/src/portal.tsx:682-700`,
    verified: '2026-12-15',
  },
  {
    key: 'store_apps',
    area: 'field',
    name: 'App Store / Google Play apps',
    state: 'planned',
    copy: 'There is no app-store app. Groundwork runs in the phone’s web browser.',
    owner: 'Winter',
    evidence: `${AT}/mobile/README.md:3 (Android test build never run on a device; no iPhone app); ${REPO}/issues/435`,
    verified: '2026-12-15',
  },
  {
    key: 'status_page',
    area: 'security',
    name: 'Public status page',
    state: 'planned',
    copy: 'No public status page yet. Independent monitoring is planned.',
    owner: 'Core',
    evidence: `${REPO}/issues/1045 item 5; only the JSON health endpoint /api/status exists`,
    verified: '2026-12-15',
  },

  // ---- Finance (Finance / Commerce) ------------------------------------------
  {
    key: 'job_costing',
    area: 'finance',
    name: 'Job costing',
    state: 'available',
    copy: 'See what each job cost in labor, equipment and overhead, with a confidence label on every number.',
    prerequisites: 'Accurate once your labor, equipment and overhead rates are entered.',
    owner: 'Finance',
    evidence: `${AT}/src/ui/job-costing.tsx; CLAUDE.md hard rule 4`,
    verified: '2026-12-15',
  },
  {
    key: 'rates_overhead',
    area: 'finance',
    name: 'Rates & overhead',
    state: 'available',
    copy: 'Burdened labor and equipment rates and overhead pools, kept as dated versions that are never overwritten.',
    owner: 'Finance',
    evidence: `${AT}/src/ui/budget.tsx:407; CLAUDE.md hard rule 2`,
    verified: '2026-12-15',
  },
  {
    key: 'invoicing',
    area: 'finance',
    name: 'Invoicing',
    state: 'available',
    copy: 'Create and email invoices from jobs and record check or cash payments against them.',
    owner: 'Finance',
    evidence: `${AT}/src/index.tsx invoice routes; finance audit 2026-12-15`,
    verified: '2026-12-15',
  },
  {
    key: 'accounting_ledger',
    area: 'finance',
    name: 'Full accounting / general ledger',
    state: 'planned',
    copy: 'Groundwork is not your accounting system. Keep QuickBooks (or your accountant’s tools) as the books.',
    owner: 'Finance',
    evidence: `CLAUDE.md hard rule 1; ${AT}/src/api/financial-reports.ts:20-38 (no AP, no net income)`,
    verified: '2026-12-15',
  },
  {
    key: 'payroll',
    area: 'finance',
    name: 'Payroll',
    state: 'planned',
    copy: 'Groundwork does not run payroll. Keep your payroll provider.',
    owner: 'Finance',
    evidence: `payroll appears only as a burden-rate input (${AT}/src/engines/burden.ts)`,
    verified: '2026-12-15',
  },
  {
    key: 'bank_feed',
    area: 'finance',
    name: 'Bank & card feeds',
    state: 'in_development',
    copy: 'Bank and card feeds are built but not switched on.',
    owner: 'Finance',
    evidence: `docs/BANK_FEED_PRODUCTION_READINESS.md; /api/status bank_feed_configured:false`,
    verified: '2026-12-15',
  },
  {
    key: 'client_portal',
    area: 'sales',
    name: 'Client portal',
    state: 'available',
    copy: 'Give clients a portal limited to their own records, where they can view their work and approve estimates.',
    owner: 'Core',
    evidence: `${AT}/src/portal.tsx (scoped to the client; approve/decline; payments built but off)`,
    verified: '2026-12-15',
  },

  // ---- Operations & field (Core / Winter / Maps) -----------------------------
  { key: 'schedule', area: 'operations', name: 'Schedule board', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Plan the week on a schedule board with a lane per crew, drag-and-drop jobs and crew capacity.',
    evidence: `docs/HANDOFF-scheduling.md; ${AT}/src/scheduling/api.ts` },
  { key: 'dispatch', area: 'operations', name: 'Dispatch', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'See the day’s jobs grouped by crew and assign work to the right people.',
    evidence: `${AT}/public/static/app_premium.js:22922 (list grouped by crew; no map view)` },
  { key: 'work_orders', area: 'operations', name: 'Work orders', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Single- and multi-day work orders with scope, crew and notes. Crews never see prices or margins.',
    evidence: `${AT}/src/job-scope.ts:166` },
  { key: 'recurring', area: 'operations', name: 'Recurring service plans', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Recurring service plans and visits, with photos and a draft invoice for each visit.',
    evidence: `${AT}/src/recurring/ (visit generator is an API; no automatic scheduler calls it yet, so do not claim auto-generation)` },
  { key: 'route_optimization', area: 'operations', name: 'Route optimization', state: 'planned', owner: 'Maps', verified: '2026-12-15',
    copy: 'Not available. No routing provider is connected.',
    evidence: `${AT}/src/recurring/routing.ts:154-176` },
  { key: 'time_clock', area: 'field', name: 'Time clock', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Crews clock in and out against the job, with breaks, and the office approves timesheets in batches.',
    evidence: `${AT}/public/static/field_workday.js; batch timesheet approval` },
  { key: 'aar', area: 'field', name: 'End-of-day reports', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'A short end-of-day report with your own questions (yes/no, text, rating, checklist, pick-list) that you can require before clock-out.',
    evidence: `${AT}/src/aar-answers.ts; ${AT}/src/index.tsx:13559-13723 (checked on the server)` },
  { key: 'mobile_web', area: 'field', name: 'Field Mode on the phone', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Field Mode runs in the phone’s web browser and can be added to the home screen. It needs a data connection.',
    evidence: `${AT}/src/index.tsx:489-493 (CRM service worker unregisters itself); field_workday.js:404-420 (no offline queue)` },
  { key: 'crm_offline_gps', area: 'field', name: 'Offline mode & GPS tracking', state: 'planned', owner: 'Core', verified: '2026-12-15',
    copy: 'The CRM has no offline mode and no GPS or crew-location tracking.',
    evidence: `ops audit 2026-12-15: no location code in the CRM; offline exists only in the Winter Field pilot (#649)` },
  { key: 'assets', area: 'operations', name: 'Assets & equipment', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Track equipment and its maintenance alongside the jobs it works on.',
    evidence: `ops audit 2026-12-15 (assets + maintenance on main)` },
  { key: 'roles', area: 'platform', name: 'Role-based workspaces', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Owners, office managers, sales reps, estimators, foremen and crew members each land on the screens for their job, with permissions by role.',
    evidence: `${AT}/src/job-scope.ts:118-145 (owner, admin, office manager, sales rep, estimator, division manager, foreman, laborer, mechanic, view-only; no "dispatcher" role)` },
  { key: 'winter', area: 'platform', name: 'Snow & ice operations', state: 'limited', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'Snow and ice operations: seasonal contracts, season readiness, storm dispatch, service logs with approval, contract billing to draft invoices and season cost totals.',
    prerequisites: 'Currently being tested in a private landscape and snow-operations pilot. Not generally available.',
    evidence: `${AT}/migrations/0112_stormforge_foundation.sql:11 (enabled for one company); docs/stormforge/ROADMAP.md (2026-12-11)` },
  { key: 'winter_gps', area: 'field', name: 'Crew location', state: 'in_development', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'Opt-in crew location during a shift, only while the browser is open in the foreground, kept as service evidence. No background or locked-phone tracking.',
    evidence: `docs/stormforge/TRACKING.md:19 (1 of 5 rollout gates met); docs/stormforge/DEVICE-EVIDENCE.md:214` },
  { key: 'atlas', area: 'platform', name: 'Atlas property maps', state: 'in_development', owner: 'Maps', verified: '2026-12-27',
    copy: 'Property maps and boundaries are in development. There are no measurement or takeoff tools yet.',
    evidence: `Re-verified at ${REPO}/blob/d337e26: boundary API src/api/property-boundaries.ts and map kit public/js/gw-map-kit.js exist; no CRM screen (MAP-2 in ${REPO}/pull/989, GW-044/046 in ${REPO}/pull/991); workspace launcher shows Atlas as a non-clickable "Coming soon" tile (public/js/gw-workspace-switch.js:61); takeoffs GW-049 "gap" in coordination/roadmap-v4.json` },
  { key: 'sites', area: 'platform', name: 'Sites (website builder)', state: 'planned', owner: 'Core', verified: '2026-12-15',
    copy: 'Not available.',
    evidence: `coordination/roadmap-v4.json GW-035/036 marked "gap"` },
  { key: 'exchange', area: 'platform', name: 'Exchange', state: 'planned', owner: 'Core', verified: '2026-12-27',
    copy: 'Not available. Held from public rollout until approved and verified.',
    evidence: `Re-verified at ${REPO}/blob/d337e26: workers/exchange/README.md ("Pre-launch: synthetic data and sandbox only, and nothing here deploys"), every feature flag off; owner hold H-EXCHANGE-DEPLOY; docs/spec/EXCHANGE-PILOT-KIT.md "DRAFT - NOT APPROVED FOR USE"` },
  { key: 'connect_catalog', area: 'platform', name: 'Groundwork Connect', state: 'in_development', owner: 'Connect', verified: '2026-12-15',
    copy: 'Connect, the integration framework, is in development. No provider connects through it yet.',
    evidence: `${AT}/src/connect/routes.ts:17 ("In production no provider offers sign-in yet"); PRs #1047 #1049 #1052` },
  { key: 'academy_inproduct', area: 'onboarding', name: 'In-product Academy', state: 'available', owner: 'Adoption', verified: '2026-12-15',
    copy: 'Short training modules inside the product. Progress is saved in the browser for now.',
    evidence: `ops audit 2026-12-15; account-saved progress is draft ${REPO}/pull/736` },

  // ---- Sales & CRM (Core) ----------------------------------------------------
  { key: 'pipeline', area: 'sales', name: 'Leads & pipeline', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Capture leads, move opportunities through your own pipeline stages and keep every client, property and conversation on one record.',
    evidence: `CRM audit 2026-12-15 (leads, kanban pipeline, clients, properties, per-lead communication history)` },
  { key: 'estimates', area: 'sales', name: 'Estimates & proposals', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Build estimates and proposals from your own services and price list.',
    evidence: `CRM audit 2026-12-15; price book is per company, nothing seeded (migrations/0040_onboarding_buildout.sql:47)` },
  { key: 'followups', area: 'sales', name: 'Tasks & follow-ups', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Tasks and follow-up reminders so each rep sees what is due and overdue today.',
    evidence: `CRM audit 2026-12-15` },

  // ---- Groundwork AI (AI lane) -----------------------------------------------
  { key: 'ai_rules', area: 'ai', name: 'Groundwork AI suggestions & coach', state: 'available', owner: 'AI', verified: '2026-12-15',
    copy: 'Rule-based suggestions, a setup checklist and a coach view that flags deals going quiet. These work without an AI model.',
    evidence: `${AT}/public/js/groundwork_ai.js:119-125` },
  { key: 'ai_generation', area: 'ai', name: 'AI drafting & chat', state: 'in_development', owner: 'AI', verified: '2026-12-15',
    copy: 'AI drafting (quote descriptions, follow-ups) and chat are in development and switched off for customer workspaces. When they arrive, AI will only draft: nothing is sent without a person confirming it.',
    prerequisites: 'Not sold, priced or included in any plan while it is in development.',
    evidence: `${REPO}/issues/982 (404 model_not_found, 2026-12-14); ${REPO}/pull/997 model picker; owner re-test open on #308` },

  // ---- Onboarding (Adoption / Core) ------------------------------------------
  { key: 'trade_starter', area: 'onboarding', name: 'Trade starter setup', state: 'available', owner: 'Adoption', verified: '2026-12-27',
    copy: 'During setup, Groundwork suggests divisions and service types for your trade. You rename, remove or add your own, and you set your own prices.',
    evidence: `${REPO}/blob/d337e26/src/groundwork-ai/setup-advisor.ts (TEMPLATES) + public/js/onboarding.js (_onbSeeds): landscaping, excavation, HVAC, plumbing, electrical, painting, cleaning; others start from a general list. Lists in src/data/trade-starters.ts` },
  { key: 'csv_import', area: 'onboarding', name: 'Data import', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Import clients, properties and contacts from spreadsheets: preview, approve, then apply.',
    prerequisites: 'Up to 1,000 rows (2 MB) per file. There is no undo, so we review imports with you.',
    evidence: `CRM audit 2026-12-15 (import engine #428/#436 merged)` },
  { key: 'assisted_migration', area: 'onboarding', name: 'Assisted migration', state: 'limited', owner: 'Adoption', verified: '2026-12-15',
    copy: 'For larger moves we help you map and import your existing records.',
    prerequisites: 'Handled case by case on a walkthrough call; no fixed timeline.',
    evidence: `${REPO}/issues/857 (assisted migration held); ${REPO}/issues/841` },
  { key: 'rollout_time', area: 'onboarding', name: 'Fixed rollout timeline', state: 'planned', owner: 'Adoption', verified: '2026-12-15',
    copy: 'No fixed rollout timeline is published yet; it depends on how much you move at once.',
    evidence: `CRM audit 2026-12-15: no completed customer implementation on record` },

  // ---- Security & reliability (Core) -----------------------------------------
  { key: 'sec_tls_hosting', area: 'security', name: 'Encrypted connections & hosting', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Every connection uses HTTPS. Groundwork runs on Cloudflare’s platform.',
    evidence: `Cloudflare Pages project groundwork-crm (HTTPS only)` },
  { key: 'sec_passwords', area: 'security', name: 'Password storage', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Passwords are stored as salted, slow hashes (PBKDF2), never in plain text.',
    evidence: `CRM audit 2026-12-15 (PBKDF2, 100k iterations)` },
  { key: 'sec_permissions', area: 'security', name: 'Role permissions & company separation', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Role permissions are enforced on the server, and every record is scoped to its company.',
    evidence: `docs/RELEASE-crm-authz.md (11 roles, server-side); company scoping fixes ${REPO}/issues/209` },
  { key: 'sec_audit_log', area: 'security', name: 'Activity history', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'An activity history records key changes such as estimate edits, permission changes and client-portal access.',
    evidence: `CRM audit 2026-12-15 (audit log exists; not immutable — never call it immutable)` },
  { key: 'sec_backups', area: 'security', name: 'Backups', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'The database can be restored to an earlier point in time, and a recovery point is recorded before every release.',
    evidence: `docs/RUNBOOK-release.md (recovery point per release); restore window not stated until confirmed — no restore rehearsal on record` },
  { key: 'sec_mfa_sso', area: 'security', name: 'MFA / SSO', state: 'planned', owner: 'Core', verified: '2026-12-15',
    copy: 'Not available yet.', evidence: `CRM audit 2026-12-15: not found` },
  { key: 'sec_certifications', area: 'security', name: 'SOC 2, pen test, SLA', state: 'planned', owner: 'Core', verified: '2026-12-15',
    copy: 'No SOC 2 report, third-party penetration test or uptime SLA yet.', evidence: `CRM audit 2026-12-15: not found` },
  { key: 'sec_residency', area: 'security', name: 'Guaranteed US data residency', state: 'in_development', owner: 'Core', verified: '2026-12-15',
    copy: 'A move to US-only data storage is planned and not yet done.', evidence: `${REPO}/issues/896` },
  { key: 'automations', area: 'sales', name: 'Internal automations', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Automations create tasks, reminders, notes and team notifications from events. Nothing goes to a customer automatically.',
    evidence: `docs/RUNBOOK-automations.md; scheduler Worker healthy per ${REPO}/issues/309 (2026-12-14); catalog is internal actions only` },
  { key: 'command_center', area: 'platform', name: 'Command Center & reports', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Owner and office dashboards for pipeline, operations and business performance, filtered by what each role is allowed to see.',
    evidence: `${AT}/public/js/command-center.js:1-30; docs/UI-ROADMAP.md` },
  { key: 'data_export', area: 'platform', name: 'Data export', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'Owners and admins can download a full backup of company data, plus CSV exports for pipeline, clients, time, payments, price list and assets.',
    evidence: `docs/quality/IMPORT-EXPORT.md "Taking everything out"; ${REPO}/issues/628` },
  // ---- Groundwork Winter (snow & ice) — limited pilot -------------------------
  // Source for every row: Groundwork-crm docs/stormforge/ROADMAP.md (status lines
  // 2026-12-11), HANDOFF.md (2026-12-13), PRODUCTION-VERIFICATION.md. "Live" there
  // means released and verified on the replica, not used by many crews: hence 'limited'.
  { key: 'winter_contracts', area: 'winter', name: 'Snow agreements', state: 'limited', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'Seasonal and per-event snow agreements with per-service rules and minimums, versioned so past storms keep the terms that applied at the time.',
    prerequisites: 'Part of the private pilot.',
    evidence: `docs/stormforge/ROADMAP.md:21 ("Contract: Live"); docs/stormforge/README.md "Mandatory order"` },
  { key: 'winter_readiness', area: 'winter', name: 'Season readiness', state: 'limited', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'Before the season, see which sites can’t be serviced yet and why, and track crews, equipment, inspections and renewals.',
    prerequisites: 'Part of the private pilot.',
    evidence: `docs/stormforge/ROADMAP.md items 1, 3, 4; Groundwork-crm #325, #811, #927, #930, #931, #946, #947` },
  { key: 'winter_dispatch', area: 'winter', name: 'Storm dispatch', state: 'limited', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'Dispatch routes or single sites to crews and reassign them during a storm. New work reaches an open phone within about 20 seconds; there are no push notifications yet.',
    prerequisites: 'Part of the private pilot.',
    evidence: `docs/stormforge/ROADMAP.md:24 ("Dispatch: Live"); PILOT-RESULTS.md (97/97 API checks on replica); Groundwork-crm #735, #980` },
  { key: 'winter_service_logs', area: 'winter', name: 'Service logs & approval', state: 'limited', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'Crews record each visit with Start and Done, salt used, notes and photos. The office reviews and approves every record before anything is billed.',
    prerequisites: 'Part of the private pilot.',
    evidence: `docs/stormforge/ROADMAP.md:25; PRODUCTION-VERIFICATION.md; Groundwork-crm #523, #624, #758` },
  { key: 'winter_billing', area: 'winter', name: 'Contract billing', state: 'limited', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'Billing is calculated from the agreement and turned into draft invoices for review, with storm and season cost totals. Invoices are never sent automatically and payments are not collected.',
    prerequisites: 'Part of the private pilot; cost totals need your labor rates.',
    evidence: `docs/stormforge/ROADMAP.md:26-27; PRODUCTION-VERIFICATION.md:71-75 ("Stays off"); Groundwork-crm #915, #916, #925` },
  { key: 'winter_offline', area: 'winter', name: 'Crew app offline', state: 'limited', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'The crew app keeps Start, Done, notes and photos on the phone when signal drops, and sends them when it comes back.',
    prerequisites: 'Part of the private pilot. Runs in the phone’s browser; there is no app-store app.',
    evidence: `src/stormforge/field-app.ts:150-165; docs/stormforge/PILOT-RESULTS.md (airplane-mode test on replica); Groundwork-crm #649` },
  { key: 'winter_spanish', area: 'winter', name: 'English & Spanish', state: 'limited', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'The crew app and office console are available in English and Spanish.',
    prerequisites: 'Pilot only; the rest of Groundwork is in English.',
    evidence: `docs/stormforge/GROUNDWORK-WINTER.md "Winter Field"; src/platform/apps.ts taglines (en, es)` },
  { key: 'winter_weather', area: 'winter', name: 'Weather-triggered storms', state: 'planned', owner: 'Winter', verified: '2026-12-15', hold: 'Name not cleared: "Groundwork Winter" awaits trademark and name-availability review (owner, 2026-12-15). Private preview only.',
    copy: 'Storms are started by hand. There is no weather or forecast feed.',
    evidence: `docs/stormforge/ROADMAP.md:23, 73-77 (no forecast source chosen)` },
  { key: 'launcher', area: 'platform', name: 'One login, several workspaces', state: 'available', owner: 'Core', verified: '2026-12-15',
    copy: 'One login opens the CRM, Finance and any pilot workspace turned on for your company. Each role only sees the workspaces it is allowed to use.',
    evidence: `${AT}/src/platform/apps.ts:1-130; docs/ux/launcher/EVIDENCE.md` },
]

export function claim(key: string): Claim {
  const c = CLAIMS.find((x) => x.key === key)
  if (!c) throw new Error(`Unknown claim "${key}" — add it to src/data/claims.ts with evidence first.`)
  return c
}

/** Claims allowed on public surfaces: held claims (see `hold`) are excluded. */
export const PUBLIC_CLAIMS: Claim[] = CLAIMS.filter((c) => !c.hold)

export const STATE_LABEL: Record<ClaimState, string> = {
  available: 'Available',
  limited: 'Available with setup',
  in_development: 'In development',
  planned: 'Not available yet',
}

/** Claims a page may display as a feature (planned is never displayed). */
export function displayable(area?: Claim['area']): Claim[] {
  return PUBLIC_CLAIMS.filter((c) => c.state !== 'planned' && (!area || c.area === area))
}
