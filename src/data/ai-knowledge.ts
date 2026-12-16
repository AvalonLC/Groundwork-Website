// Curated knowledge base for Groundwork AI (the chat assistant). Hand
// maintained, built from this site's existing structured data — NOT a
// vector-search/RAG corpus (see docs/ai-chatbot-architecture.md §5 for why).
// Everything here gets assembled into the system prompt on every chat turn.
//
// `status` is the mechanism for requirement #3 ("distinguish live, demo-only,
// and roadmap features"): every feature/pillar/demo-panel entry below is
// tagged, and the system prompt (src/lib/chat/systemPrompt.ts) requires the
// assistant to state the tag plainly whenever it describes something. Tool
// results (jump_to_demo_panel) also carry the tag through to the UI, so the
// truthfulness doesn't rest only on careful prompt wording.

import { TRADES } from './trades'
import { CALC_PLANS, AI_PACKAGES, PRICING_PUBLISHED, PRICING_UNPUBLISHED_MESSAGE } from '../lib/pricing'
import { PUBLIC_CLAIMS as CLAIMS, STATE_LABEL } from './claims'
import { FAQS as SITE_FAQS } from './faq'

export type FeatureStatus = 'live' | 'demo_only' | 'roadmap'

export interface KnowledgePillar {
  key: string
  name: string
  status: FeatureStatus
  summary: string
  bullets: string[]
}

export interface KnowledgeFaq {
  question: string
  answer: string
}

export interface KnowledgeDemoPanel {
  key: string
  label: string
  status: FeatureStatus
  description: string
}

export const COMPANY_FACTS = {
  name: 'Groundwork CRM',
  oneLiner: 'The operating system for landscape, home service, and field service businesses.',
  longDescription:
    'A CRM and operations platform built for landscape, home service, and field service companies — sales pipeline, scheduling, dispatch, invoicing, and AI-assisted follow-up in one connected system, rather than a general-purpose CRM re-marketed to contractors.',
  implementationTimeline: 'No fixed timeline is published. Groundwork recommends starting with one workflow (pipeline or schedule), keeping existing accounting and payroll tools, and adding the rest step by step. Never promise a number of weeks or a dedicated support period.',
  // Derived from the claim registry so the assistant can never advertise an
  // integration the site itself doesn't (MKT-01).
  integrations: CLAIMS.filter((c) => c.area === 'integrations' && c.state !== 'planned').map(
    (c) => `${c.name} [${STATE_LABEL[c.state]}${c.prerequisites ? ` — ${c.prerequisites}` : ''}]`
  ),
  trialPolicy: 'No free trial is advertised. Visitors can click through the sample workspace at /explore (fictional data) or book a 30-minute walkthrough at /demo.',
}

// Four platform pillars, mirroring the homepage's consolidated Platform
// section (src/pages/home.tsx). All live/shipped — this is the real product.
export const PILLARS: KnowledgePillar[] = [
  {
    key: 'sales',
    name: 'Sales',
    status: 'live',
    summary: 'Pipeline, leads, and follow-ups that don\u2019t slip.',
    bullets: [
      'Pipeline with your own stages',
      'Follow-up tasks and reminders',
      'Estimates and proposals clients approve online (no e-signature)',
    ],
  },
  {
    key: 'financial',
    name: 'Financial',
    status: 'live',
    summary: 'See the money — and what it costs you — at a glance.',
    bullets: [
      'Invoices tied to jobs and estimates; check/cash payments recorded (online payments in development)',
      'Money dashboard — overhead covered',
      'Rates & Overhead — burdened labor, equipment and overhead costing; job costing with confidence labels',
    ],
  },
  {
    key: 'operations',
    name: 'Operations',
    status: 'live',
    summary: 'Schedule, dispatch, and work — connected.',
    bullets: [
      'Schedule board, dispatch list by crew, recurring service plans (no route optimization)',
      'Crew view, work orders & time tracking',
      'Assets and equipment maintenance',
    ],
  },
  {
    key: 'admin_roles',
    name: 'Admin & Roles',
    status: 'live',
    summary: 'Give every person the view built for their job.',
    bullets: [
      'Role permissions enforced on the server',
      'Roles: owner, admin, office manager, sales rep, estimator, division manager, foreman, laborer, mechanic, view-only',
      'Client Portal — clients see their own records and approve estimates; invite, activity log, preview as client',
    ],
  },
]

// Groundwork AI, the real in-product feature (coach + chat), as marketed on
// the homepage Features section — distinct from the marketing-site chatbot
// this file powers, though they share a name intentionally (same selling
// point: "this company's own AI is this good").
export const PRODUCT_AI_FEATURE: KnowledgePillar = {
  key: 'product_ai',
  name: 'Groundwork AI (in-product)',
  status: 'live',
  summary: 'Rule-based suggestions, setup checklist and a coach view that flags deals going quiet are available. AI text drafting and in-product chat are in development, switched off for customer workspaces, and not sold, priced or included in any plan — say so; never claim they are available.',
  bullets: [
    'AI drafting and chat are in development and are not sold, priced or included in any plan today',
    'AI only drafts: nothing is sent without a person confirming it'
  ],
}

// Same answers as the public /faq page (src/data/faq.ts) — one source.
export const FAQS: KnowledgeFaq[] = SITE_FAQS.map((f) => ({ question: f.q, answer: f.a }))

// Real /explore (interactive demo) panels. ALL of these are tagged
// 'demo_only' deliberately: /explore is an illustrative sample workspace, not
// a live customer tenant, even though it showcases real product concepts.
// This is exactly the distinction requirement #3 calls for — a visitor must
// never be told "this is live for you today" about something only shown here.
export const DEMO_PANELS: KnowledgeDemoPanel[] = [
  { key: 'command', label: 'Command Center', status: 'demo_only', description: 'Owner-level overview dashboard — pipeline, revenue, and crew status at a glance.' },
  { key: 'pipeline', label: 'Sales Pipeline', status: 'demo_only', description: 'Multi-stage deal pipeline with budget-qualification stages.' },
  { key: 'leads', label: 'Leads', status: 'demo_only', description: 'Incoming lead intake and qualification.' },
  { key: 'clients', label: 'Clients', status: 'demo_only', description: 'Client records and relationship history.' },
  { key: 'properties', label: 'Properties', status: 'demo_only', description: 'Property-level service and equipment history.' },
  { key: 'estimates', label: 'Estimates', status: 'demo_only', description: 'Estimate and proposal builder.' },
  { key: 'money', label: 'Money', status: 'demo_only', description: 'Overhead-coverage and cash-health dashboard.' },
  { key: 'budget', label: 'Rates & Overhead', status: 'demo_only', description: 'Burdened labor, equipment, and overhead costing.' },
  { key: 'invoicing', label: 'Invoicing', status: 'demo_only', description: 'Invoices tied to jobs and estimates.' },
  { key: 'reports', label: 'Reports', status: 'demo_only', description: 'Built-in reporting across sales, ops, and financial surfaces.' },
  { key: 'schedule', label: 'Schedule Board', status: 'demo_only', description: 'Crew and job scheduling board.' },
  { key: 'recurring', label: 'Recurring Services', status: 'demo_only', description: 'Recurring service plans and visits.' },
  { key: 'dispatch', label: 'Dispatch', status: 'demo_only', description: 'Daily dispatch view for crews and techs.' },
  { key: 'workorders', label: 'Work Orders', status: 'demo_only', description: 'Work order tracking from creation to completion.' },
  { key: 'assets', label: 'Assets', status: 'demo_only', description: 'Equipment and asset tracking.' },
  { key: 'inventory', label: 'Inventory', status: 'demo_only', description: 'Parts and materials list (illustration only).' },
  { key: 'timetracker', label: 'Time Tracker', status: 'demo_only', description: 'Crew time tracking tied to jobs.' },
  { key: 'clientportal', label: 'Client Portal', status: 'demo_only', description: 'Client-facing portal — invite, activity log, preview-as-client.' },
  { key: 'employees', label: 'Employees', status: 'demo_only', description: 'Team roster and role assignment.' },
  { key: 'aar', label: 'After Action Reports', status: 'demo_only', description: 'End-of-day field report a company can require before clock-out.' },
  { key: 'audit', label: 'Audit Log', status: 'demo_only', description: 'Activity history of key changes.' },
]

// Roadmap items — explicitly NOT built, NOT in the demo. Kept short and
// conservative; only list things safe to say are planned, not promised dates.
export const ROADMAP_ITEMS: KnowledgePillar[] = [
  {
    key: 'calendar_booking_confirmation',
    name: 'Automated booking confirmation',
    status: 'roadmap',
    summary: 'A way for the system (including Groundwork AI chat) to know when a visitor has actually confirmed a demo time, rather than just requested one.',
    bullets: ['Not built yet — today, booking happens via a Google Calendar widget on /demo that the chat cannot see into.'],
  },
]

// Fixed route allowlist — the ONLY URLs the chatbot's tools are permitted to
// return as clickable links (see src/lib/chat/tools.ts enforceAllowlist()).
// The model never emits a raw link in free text; every link a visitor sees
// comes from server code that checked it against this list first.
export const ROUTE_ALLOWLIST: string[] = [
  '/',
  '/demo',
  '/pricing',
  '/features',
  '/product',
  '/product/my-day',
  '/product/sales',
  '/product/financial',
  '/product/operations',
  '/product/admin',
  '/product/mobile',
  '/product/platform',
  '/products',
  '/products/connect',
  '/products/ai',
  '/trades',
  ...TRADES.map((t) => `/trades/${t.slug}`),
  '/multi-crew-ops',
  '/roles',
  '/roles/owners',
  '/roles/office-managers',
  '/roles/sales-reps',
  '/roles/foremen',
  '/roles/laborers',
  '/customers',
  '/resources',
  '/explore',
  '/faq',
  '/security',
  '/about',
  '/contact',
]

// --- Feature lookup for the check_feature_availability tool ----------------
// Deliberately simple keyword/substring matching over the SAME hand-curated
// knowledge already above — NOT vector search/RAG (that remains an
// explicitly deferred item; see docs/ai-chatbot-architecture.md §5). This
// just lets a single tool call answer "does it do X" grounded in real data
// instead of the model guessing, while staying consistent with the project's
// "hand-maintained knowledge, no embeddings" posture.

export interface KnowledgeFeatureEntry {
  key: string
  label: string
  status: FeatureStatus
  summary: string
  searchText: string
}

export function getAllFeatureEntries(): KnowledgeFeatureEntry[] {
  const pillarEntries: KnowledgeFeatureEntry[] = PILLARS.map((p) => ({
    key: p.key,
    label: p.name,
    status: p.status,
    summary: p.summary,
    searchText: `${p.name} ${p.summary} ${p.bullets.join(' ')}`.toLowerCase(),
  }))
  const productAiEntry: KnowledgeFeatureEntry = {
    key: PRODUCT_AI_FEATURE.key,
    label: PRODUCT_AI_FEATURE.name,
    status: PRODUCT_AI_FEATURE.status,
    summary: PRODUCT_AI_FEATURE.summary,
    searchText: `${PRODUCT_AI_FEATURE.name} ${PRODUCT_AI_FEATURE.summary} ${PRODUCT_AI_FEATURE.bullets.join(' ')}`.toLowerCase(),
  }
  const demoEntries: KnowledgeFeatureEntry[] = DEMO_PANELS.map((d) => ({
    key: d.key,
    label: d.label,
    status: d.status,
    summary: d.description,
    searchText: `${d.label} ${d.description}`.toLowerCase(),
  }))
  const roadmapEntries: KnowledgeFeatureEntry[] = ROADMAP_ITEMS.map((r) => ({
    key: r.key,
    label: r.name,
    status: r.status,
    summary: r.summary,
    searchText: `${r.name} ${r.summary} ${r.bullets.join(' ')}`.toLowerCase(),
  }))
  // Claim registry entries come first so a direct question ("do you have
  // Zapier?") resolves to the verified state, not a demo illustration.
  const claimEntries: KnowledgeFeatureEntry[] = CLAIMS.map((c) => ({
    key: `claim:${c.key}`,
    label: c.name,
    status: c.state === 'available' || c.state === 'limited' ? 'live' : 'roadmap',
    summary: `${STATE_LABEL[c.state]}: ${c.copy}${c.prerequisites ? ` (${c.prerequisites})` : ''}`,
    searchText: `${c.key.replace(/_/g, ' ')} ${c.name} ${c.copy}`.toLowerCase(),
  }))
  return [...claimEntries, ...pillarEntries, productAiEntry, ...demoEntries, ...roadmapEntries]
}

/** Best-effort keyword match — returns null if nothing scores above zero
 * (the tool caller must then say "don't know" rather than guess, per HARD
 * RULE #5 in systemPrompt.ts). */
export function findFeatureByQuery(query: string): KnowledgeFeatureEntry | null {
  const q = query.toLowerCase().trim()
  if (!q) return null
  const words = q.split(/[^a-z0-9]+/).filter((w) => w.length > 2)
  let best: KnowledgeFeatureEntry | null = null
  let bestScore = 0
  for (const entry of getAllFeatureEntries()) {
    let score = 0
    if (entry.searchText.includes(q)) score += 5
    for (const w of words) {
      if (entry.searchText.includes(w)) score += 1
    }
    if (score > bestScore) {
      bestScore = score
      best = entry
    }
  }
  return bestScore > 0 ? best : null
}

export function isAllowedUrl(path: string): boolean {
  // Only ever compares relative paths — the model/tools must never be asked
  // to validate or emit absolute/external URLs.
  const clean = path.split('?')[0].split('#')[0]
  return ROUTE_ALLOWLIST.includes(clean)
}

// One short, non-hallucinated summary per trade, derived from trades.ts
// (the same data that drives /trades/:slug). Kept intentionally brief — the
// assistant links to the real page rather than trying to recite it all.
export const TRADE_SUMMARIES = TRADES.map((t) => ({
  slug: t.slug,
  name: t.name,
  category: t.category,
  summary: t.navDesc,
}))

export function buildPricingKnowledgeText(): string {
  if (!PRICING_PUBLISHED) {
    return [
      'PRICING IS NOT PUBLISHED. Never state, estimate, compare or hint at any dollar amount, plan price, per-user rate, AI package price or savings figure.',
      `If asked about price, say: ${PRICING_UNPUBLISHED_MESSAGE}`,
    ].join('\n')
  }
  const planLines = CALC_PLANS.map(
    (p) => `- ${p.name}${p.badge ? ` (${p.badge})` : ''}: $${p.basePrice}/mo base, includes ${p.includedUsers} user${p.includedUsers === 1 ? '' : 's'}, then $${p.perUserPrice}/mo per additional user`
  )
  const aiLines = AI_PACKAGES.map((a) => `- ${a.label}: ${a.price === null ? 'Custom — contact sales' : `$${a.price}/mo, billed once per company`}`)
  return [
    'Plans (internal users — anyone who logs in to run the business; client-portal logins do not count as users). Prices are published by Groundwork; there is no online checkout — quotes are confirmed on a walkthrough call:',
    ...planLines,
    '',
    'Groundwork AI add-on packages (flat per-company cost, never multiplied by user count):',
    ...aiLines,
    '',
    'Enterprise / 25+ users / multi-location: contact sales for custom pricing — never state a number for this tier.',
  ].join('\n')
}

// Assembled once per request into the system prompt. Kept as plain text —
// deliberately NOT JSON — because it reads more naturally inside an LLM
// system prompt and costs fewer tokens than a verbose JSON dump.
export function buildKnowledgeBaseText(): string {
  const pillarLines = PILLARS.map((p) => `- ${p.name} [LIVE]: ${p.summary} (${p.bullets.join('; ')})`)
  const roadmapLines = ROADMAP_ITEMS.map((r) => `- ${r.name} [ROADMAP — NOT BUILT]: ${r.summary}`)
  const faqLines = FAQS.map((f) => `Q: ${f.question}\nA: ${f.answer}`)
  const tradeLines = TRADE_SUMMARIES.map((t) => `- ${t.name} (/trades/${t.slug}): ${t.summary} [${t.category}]`)
  const demoPanelLines = DEMO_PANELS.map((d) => `- ${d.label} (key: ${d.key}) [DEMO ILLUSTRATION ONLY, not live for any real customer]: ${d.description}`)

  return [
    `Company: ${COMPANY_FACTS.name} — ${COMPANY_FACTS.oneLiner}`,
    COMPANY_FACTS.longDescription,
    `Implementation: ${COMPANY_FACTS.implementationTimeline}`,
    `Integrations: ${COMPANY_FACTS.integrations.join(', ')}.`,
    `Trial policy: ${COMPANY_FACTS.trialPolicy}`,
    '',
    '=== PLATFORM PILLARS (all LIVE — real, shipped product features) ===',
    ...pillarLines,
    `- ${PRODUCT_AI_FEATURE.name} [LIVE]: ${PRODUCT_AI_FEATURE.summary} (${PRODUCT_AI_FEATURE.bullets.join('; ')})`,
    '',
    '=== VERIFIED PRODUCT CLAIM REGISTRY (authoritative — overrides anything else here) ===',
    'Only "Available" items may be described as working today. "Available with setup" must always include its setup requirement. "In development" and "Not available yet" must be described exactly that way. Anything not listed: say you are not sure and offer a walkthrough.',
    ...CLAIMS.map((c) => `- ${c.name} [${STATE_LABEL[c.state]}]: ${c.copy}${c.prerequisites ? ` (${c.prerequisites})` : ''}`),
    '',
    '=== PRICING (always show the full calculation via get_pricing_estimate — never state a number from memory) ===',
    buildPricingKnowledgeText(),
    '',
    '=== TRADES SERVED ===',
    ...tradeLines,
    '',
    '=== /explore INTERACTIVE DEMO PANELS — ALL DEMO-ONLY, NOT LIVE FOR CUSTOMERS ===',
    'These panels exist only inside the marketing site\u2019s sample workspace at /explore, to illustrate what the real product looks like. They are NOT something a signed-up customer can use today in the sense of "live" product state for their own data — be explicit about this distinction whenever you mention one.',
    ...demoPanelLines,
    '',
    '=== ROADMAP (NOT BUILT — be explicit this does not exist yet) ===',
    ...(roadmapLines.length ? roadmapLines : ['(none currently listed)']),
    '',
    '=== FAQ ===',
    ...faqLines,
  ].join('\n')
}
