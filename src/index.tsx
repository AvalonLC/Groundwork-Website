import { Hono } from 'hono'
import { secureHeaders } from 'hono/secure-headers'
import type { Context } from 'hono'
import { checkAndIncrementRateLimit } from './lib/chat/db'
import { HomePage } from './pages/home'
import { ProductHubPage } from './pages/product/hub'
import { MyDayPage } from './pages/product/my-day'
import { SalesPage } from './pages/product/sales'
import { FinancialPage } from './pages/product/financial'
import { OperationsPage } from './pages/product/operations'
import { AdminPage } from './pages/product/admin'
import { MobilePage } from './pages/product/mobile'
import { PlatformPage } from './pages/product/platform'
import { FeaturesPage } from './pages/features'
import { TradesHubPage } from './pages/trades/hub'
import { CompareSpreadsheetsPage } from './pages/compare/spreadsheets'
import { TradePage } from './components/TradePage'
import { getTradeBySlug, TRADES } from './data/trades'
import { MultiCrewOpsPage } from './pages/multi-crew-ops'
import { RolesHubPage } from './pages/roles/hub'
import { OwnersPage } from './pages/roles/owners'
import { OfficeManagersPage } from './pages/roles/office-managers'
import { SalesRepsPage } from './pages/roles/sales-reps'
import { ForemenPage } from './pages/roles/foremen'
import { LaborersPage } from './pages/roles/laborers'
import { PricingPage } from './pages/pricing'
import { PRICING_BUNDLE_JS } from './generated/pricing-bundle'
import { PRICING_PUBLISHED } from './lib/pricing'
import { CustomersPage } from './pages/customers'
import { ResourcesPage } from './pages/resources'
import { InteractiveDemoPage } from './pages/interactive-demo'
import { AcademyHubPage } from './pages/academy/hub'
import { AcademySalesPage } from './pages/academy/sales'
import { AcademyEstimating101Page } from './pages/academy/estimating-101'
import { AcademyFinancialLiteracyPage } from './pages/academy/financial-literacy'
import { AcademyCrmGuidePage } from './pages/academy/crm-guide'
import { FAQPage } from './pages/faq'
import { SecurityPage } from './pages/security'
import { PrivacyPage, TermsPage } from './pages/legal'
import { AboutPage } from './pages/about'
import { ContactPage } from './pages/contact'
import { DemoPage } from './pages/demo'
import { StartPage } from './pages/start'
import { SignupPage } from './pages/signup'
import { LoginPage } from './pages/login'
import { DownloadPage } from './pages/download'
import { NotFoundPage } from './pages/not-found'
import { ProductsPage } from './pages/products/index'
import { WinterPage } from './pages/products/winter'
import { ConnectPage } from './pages/products/connect'
import { AIPage } from './pages/products/ai'
import { BlogIndexPage } from './pages/blog/index'
import { DiscoveryCallFrameworkPost } from './pages/blog/discovery-call-framework'
import { DispatchBoardLeadershipToolPost } from './pages/blog/dispatch-board-leadership-tool'
import { ThreeMorningDashboardsPost } from './pages/blog/three-morning-dashboards'
import { BurdenedCostMathPost } from './pages/blog/burdened-cost-math'
import { WhatA3WeekRolloutLooksLikePost } from './pages/blog/what-a-3-week-rollout-looks-like'
import { TheFollowUpGapPost } from './pages/blog/the-follow-up-gap'
import { AiAssistedNotAutomatedPost } from './pages/blog/ai-assisted-not-automated'
import { sendMail, esc, type Bindings } from './lib/sendgrid'
import { chatRoutes } from './routes/chat'
import { adminRoutes } from './routes/admin'
import { foundingRoutes } from './routes/founding'
import { FOUNDING_CAMPAIGNS } from './data/founding'
import { FoundingPage } from './pages/founding'
import { analyticsConfig, withAnalytics, type AnalyticsEnv } from './lib/founding/analytics-config'
import type { ChatEnvBindings } from './lib/chat/config'

type AppBindings = Bindings & ChatEnvBindings & AnalyticsEnv

const app = new Hono<{ Bindings: AppBindings }>()

// Canonical host + preview protection (MKT-09/MKT-10).
// - www.groundwork-crm.info 301s to the apex, keeping path + query.
// - Any host other than the production apex (pages.dev aliases, preview
//   branch deploys like <branch>.groundwork-crm-marketing.pages.dev, local
//   dev) gets X-Robots-Tag: noindex so previews never compete in search.
// Exported for tests.
export const PRODUCTION_HOST = 'groundwork-crm.info'
app.use('*', async (c, next) => {
  const url = new URL(c.req.url)
  if (url.hostname === `www.${PRODUCTION_HOST}`) {
    url.hostname = PRODUCTION_HOST
    url.protocol = 'https:'
    return c.redirect(url.toString(), 301)
  }
  await next()
  if (url.hostname !== PRODUCTION_HOST) {
    c.header('X-Robots-Tag', 'noindex, nofollow')
  }
})

// Consent-aware analytics (owner direction 2026-12-15). Registered before
// secureHeaders so it runs after it on the way out: when GA4_MEASUREMENT_ID
// or META_PIXEL_ID is configured, HTML gets the gw-analytics meta and the CSP
// gains exactly those tags' hosts. Unconfigured, responses are untouched.
app.use('*', async (c, next) => {
  await next()
  const cfg = analyticsConfig(c.env)
  if (!cfg) return
  const out = await withAnalytics(c.res, cfg)
  if (out === c.res) return
  const csp = out.headers.get('content-security-policy')
  c.res = out
  // Hono copies the previous response's headers onto a replacement, which
  // would restore the narrow CSP; set the widened one again afterwards.
  if (csp) c.res.headers.set('content-security-policy', csp)
})

// Security headers — applied to every response. CSP allowlist is deliberately
// narrow and hand-matched to this site's actual external resources (checked
// via a full grep of every http(s):// reference in src/ and public/ before
// writing this): Google Fonts for the two webfonts in Layout.tsx, and a
// Google Calendar <iframe> embed on /demo (the only cross-origin frame
// anywhere on the site). No analytics/ads/trackers are loaded from OUR source
// today — but Cloudflare itself auto-injects a Web Analytics "beacon" script
// (static.cloudflareinsights.com/beacon.min.js) into every response on zones
// where it's enabled, which this CSP's initial 'self'-only script-src/
// connect-src blocked in production (confirmed via a live Playwright console
// check right after first deploying this header — a real regression, not a
// hypothetical one: Cloudflare Web Analytics turns out to already be enabled
// on this zone, contradicting an earlier API-based check that suggested this
// domain wasn't a zone on this account at all). Allowlisted both the script
// host and its beacon-post host (cloudflareinsights.com) so that pre-existing
// instrumentation keeps working. style-src needs 'unsafe-inline' because
// every page uses inline style="..." attributes extensively (the ported
// design's convention); there are no inline <script> tags anywhere
// (confirmed via grep), so script-src otherwise stays strict with no
// unsafe-inline/unsafe-eval. frame-ancestors 'none' (via xFrameOptions below)
// blocks this site from being iframed elsewhere — not relevant in reverse
// (embedding the Google Calendar iframe is governed by frameSrc, not
// frameAncestors).
app.use(
  '*',
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", 'https://static.cloudflareinsights.com'],
      styleSrc: ["'self'", 'https://fonts.googleapis.com', "'unsafe-inline'"],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:'],
      connectSrc: ["'self'", 'https://cloudflareinsights.com', 'https://static.cloudflareinsights.com'],
      frameSrc: ['https://calendar.google.com'],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"],
    },
  })
)

const NOTIFY_TO = 'tyler@groundwork-crm.com'
const NOTIFY_FROM = 'notifications@groundwork-crm.com'

// --- Form submission endpoints -------------------------------------------------
// Both forms post JSON here. We validate required fields, then relay to SendGrid
// (server-side only — the API key is a Cloudflare secret, never exposed to the browser).

// Shared protections for the three lead forms (MKT-07):
//  1. Honeypot: a visually hidden "website" field humans never fill. Bots
//     that do get a normal-looking success and nothing is sent.
//  2. Per-IP rate limit (5 submissions / 10 min) when the D1 binding exists.
//  3. Preview/non-production hosts never send real email: they return a
//     synthetic success flagged preview:true, so previews and synthetic test
//     submissions can't reach the real inbox.
// Returns a Response to short-circuit with, or null to continue.
const FORM_RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 }
// Server-side validation shared by the three lead forms (MKT-07): field
// types, email format and lengths. Error messages never echo the input.
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/
function invalidLead(data: Record<string, unknown>, longField?: string): string | null {
  for (const [k, v] of Object.entries(data)) {
    if (v !== undefined && v !== null && typeof v !== 'string') return 'Invalid field type'
    if (typeof v === 'string' && v.length > (k === longField ? 5000 : 200)) return 'A field is too long'
  }
  if (!EMAIL_RE.test(String(data.email ?? '').trim())) return 'Please enter a valid email address'
  return null
}
const oneLine = (v: string) => v.replace(/[\r\n]+/g, ' ').slice(0, 120)

async function guardForm(c: Context, data: Record<string, unknown>, form: string): Promise<Response | null> {
  if (typeof data.website === 'string' && data.website.trim() !== '') {
    return c.json({ ok: true })
  }
  const env = c.env as { DB?: D1Database }
  if (env.DB) {
    const ip = c.req.header('CF-Connecting-IP') || 'unknown'
    try {
      const limit = await checkAndIncrementRateLimit(env.DB, `form:${form}:${ip}`, FORM_RATE_LIMIT.max, FORM_RATE_LIMIT.windowMs)
      if (!limit.allowed) {
        return c.json({ ok: false, error: 'Too many submissions. Please wait a few minutes or email us directly.' }, 429)
      }
    } catch {
      // Fail open: a rate-limit storage problem must never drop a real lead.
    }
  }
  if (new URL(c.req.url).hostname !== PRODUCTION_HOST) {
    return c.json({ ok: true, preview: true })
  }
  return null
}

app.post('/api/demo-request', async (c) => {
  const { env } = c
  let data: Record<string, unknown>
  try {
    data = await c.req.json()
  } catch {
    return c.json({ ok: false, error: 'Invalid request body' }, 400)
  }

  const firstName = esc(data.firstName)
  const lastName = esc(data.lastName)
  const email = esc(data.email)
  const company = esc(data.company)
  const trade = esc(data.trade)
  const teamSize = esc(data.teamSize)

  if (!firstName || !lastName || !email || !company || !trade || !teamSize) {
    return c.json({ ok: false, error: 'Missing required fields' }, 400)
  }
  const invalid = invalidLead(data)
  if (invalid) return c.json({ ok: false, error: invalid }, 400)

  const text = [
    `New demo request from the marketing site.`,
    ``,
    `Name: ${firstName} ${lastName}`,
    `Work email: ${email}`,
    `Company: ${company}`,
    `Trade: ${trade}`,
    `Team size: ${teamSize}`,
  ].join('\n')

  const guarded = await guardForm(c, data, 'demo')
  if (guarded) return guarded

  const result = await sendMail({
    apiKey: env.SENDGRID_API_KEY,
    to: NOTIFY_TO,
    from: NOTIFY_FROM,
    fromName: 'Groundwork Website',
    replyTo: email,
    subject: `New demo request — ${oneLine(company)}`,
    text,
  })

  if (!result.ok) {
    console.error('SendGrid demo-request error', result.status) // status only: the provider error can echo addresses
    return c.json({ ok: false, error: 'Failed to send. Please try again or email contact@groundwork-crm.com directly.' }, 502)
  }

  return c.json({ ok: true })
})

app.post('/api/contact', async (c) => {
  const { env } = c
  let data: Record<string, unknown>
  try {
    data = await c.req.json()
  } catch {
    return c.json({ ok: false, error: 'Invalid request body' }, 400)
  }

  const name = esc(data.name)
  const email = esc(data.email)
  const topic = esc(data.topic)
  const message = esc(data.message)

  if (!name || !email || !topic || !message) {
    return c.json({ ok: false, error: 'Missing required fields' }, 400)
  }
  const invalid = invalidLead(data, 'message')
  if (invalid) return c.json({ ok: false, error: invalid }, 400)

  const text = [
    `New contact form message from the marketing site.`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    ``,
    `Message:`,
    message,
  ].join('\n')

  const guarded = await guardForm(c, data, 'contact')
  if (guarded) return guarded

  const result = await sendMail({
    apiKey: env.SENDGRID_API_KEY,
    to: NOTIFY_TO,
    from: NOTIFY_FROM,
    fromName: 'Groundwork Website',
    replyTo: email,
    subject: `New contact form message — ${oneLine(name)} (${oneLine(topic)})`,
    text,
  })

  if (!result.ok) {
    console.error('SendGrid contact error', result.status)
    return c.json({ ok: false, error: 'Failed to send. Please try again or email contact@groundwork-crm.com directly.' }, 502)
  }

  return c.json({ ok: true })
})

app.post('/api/signup-request', async (c) => {
  const { env } = c
  let data: Record<string, unknown>
  try {
    data = await c.req.json()
  } catch {
    return c.json({ ok: false, error: 'Invalid request body' }, 400)
  }

  const firstName = esc(data.firstName)
  const lastName = esc(data.lastName)
  const email = esc(data.email)
  const company = esc(data.company)
  const role = esc(data.role)
  const notes = esc(data.notes) // optional

  if (!firstName || !lastName || !email || !company || !role) {
    return c.json({ ok: false, error: 'Missing required fields' }, 400)
  }
  const invalid = invalidLead(data, 'notes')
  if (invalid) return c.json({ ok: false, error: invalid }, 400)

  const text = [
    `New pilot access request from the marketing site.`,
    ``,
    `Name: ${firstName} ${lastName}`,
    `Work email: ${email}`,
    `Company: ${company}`,
    `Role: ${role}`,
    ...(notes ? ['', 'Notes:', notes] : []),
  ].join('\n')

  const guarded = await guardForm(c, data, 'signup')
  if (guarded) return guarded

  const result = await sendMail({
    apiKey: env.SENDGRID_API_KEY,
    to: NOTIFY_TO,
    from: NOTIFY_FROM,
    fromName: 'Groundwork Website',
    replyTo: email,
    subject: `New pilot access request — ${oneLine(company)}`,
    text,
  })

  if (!result.ok) {
    console.error('SendGrid signup-request error', result.status)
    return c.json({ ok: false, error: 'Failed to send. Please try again or email contact@groundwork-crm.com directly.' }, 502)
  }

  return c.json({ ok: true })
})

// --- robots.txt & sitemap.xml -----------------------------------------------
// Both are Hono routes rather than static files in public/. This project
// builds to a single dist/_worker.js (Cloudflare Pages "Advanced Mode"), and
// dist/_routes.json excludes only "/static/*" from the Worker — every other
// path, including a would-be /robots.txt at the dist root, is routed to this
// Worker rather than served from disk, so a static public/robots.txt file is
// silently never reached (confirmed: returns 404 despite existing in dist/).
// Sitemap is generated dynamically (not static either, for the same reason)
// so the /trades/:slug list stays in sync with src/data/trades.ts automatically.
// Excludes from the sitemap: auth/account flows (/login, /signup, /start),
// the real-product redirect endpoints (/app, /workspace), and old /solutions
// redirect paths — none of those are pages search engines should index.
const SITE_ORIGIN = 'https://groundwork-crm.info'

// Release marker (MKT-10). Used by deploy.yml's post-deploy smoke check and by
// anyone verifying which commit is live. No secrets, no request data.
app.get('/version.json', (c) => {
  c.header('Cache-Control', 'no-store')
  return c.json({ sha: typeof __BUILD_SHA__ === 'string' ? __BUILD_SHA__ : 'unknown', built: typeof __BUILD_TIME__ === 'string' ? __BUILD_TIME__ : 'unknown' })
})

app.get('/robots.txt', (c) =>
  c.text(
    ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_ORIGIN}/sitemap.xml`, ''].join('\n'),
    200,
    { 'Content-Type': 'text/plain' }
  )
)

app.get('/sitemap.xml', (c) => {
  const staticPaths = [
    '/',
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
    '/features',
    '/trades',
    '/multi-crew-ops',
    '/roles',
    '/roles/owners',
    '/roles/office-managers',
    '/roles/sales-reps',
    '/roles/foremen',
    '/roles/laborers',
    '/pricing',
    '/customers',
    '/resources',
    '/blog',
    '/blog/discovery-call-framework',
    '/blog/dispatch-board-leadership-tool',
    '/blog/three-morning-dashboards',
    '/blog/burdened-cost-math',
    '/blog/what-a-3-week-rollout-looks-like',
    '/blog/the-follow-up-gap',
    '/blog/ai-assisted-not-automated',
    '/explore',
    '/academy',
    '/academy/sales',
    '/academy/estimating-101',
    '/academy/financial-literacy',
    '/academy/crm-guide',
    '/compare/spreadsheets',
    '/faq',
    '/security',
    '/privacy',
    '/terms',
    '/about',
    '/contact',
    '/demo',
    '/founding-customers',
  ]
  const tradePaths = TRADES.map((t) => `/trades/${t.slug}`)
  const urls = [...staticPaths, ...tradePaths]

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${SITE_ORIGIN}${p}</loc></url>`).join('\n')}
</urlset>`

  return c.text(body, 200, { 'Content-Type': 'application/xml' })
})

// Product family (MKT-02/04).
app.get('/products', (c) => c.html(<ProductsPage />))
// Snow & ice operations: private preview only. The name "Groundwork Winter" has
// not completed trademark review (owner, 2026-12-15), so production answers
// 404, previews are noindex, and nothing public links here.
app.get('/products/winter', (c) =>
  new URL(c.req.url).hostname === PRODUCTION_HOST ? c.notFound() : c.html(<WinterPage />)
)
app.get('/products/connect', (c) => c.html(<ConnectPage />))
app.get('/products/ai', (c) => c.html(<AIPage />))
// The old admin link pointed at /platform; the family overview is its home now.
app.get('/platform', (c) => c.redirect('/products', 301))
// The CRM's product page lives at /product (the feature hub); keep the family URL pattern working.
app.get('/products/crm', (c) => c.redirect('/product', 301))

app.get('/', (c) => c.html(<HomePage />))
// Founding Customer programme (owner direction 2026-12-15). The form posts to
// /api/founding-application (src/routes/founding.ts).
app.get('/founding-customers', (c) => c.html(<FoundingPage />))
// Campaign landing pages (noindex, canonical to /founding-customers, not in
// the sitemap, not linked): one per trade with a CRM starter setup.
app.get('/founding-customers/:campaign', (c) => {
  const campaign = c.req.param('campaign')
  return FOUNDING_CAMPAIGNS[campaign] ? c.html(<FoundingPage campaign={campaign} />) : c.notFound()
})
app.get('/product', (c) => c.html(<ProductHubPage />))
app.get('/product/my-day', (c) => c.html(<MyDayPage />))
app.get('/product/sales', (c) => c.html(<SalesPage />))
app.get('/product/financial', (c) => c.html(<FinancialPage />))
app.get('/product/operations', (c) => c.html(<OperationsPage />))
app.get('/product/admin', (c) => c.html(<AdminPage />))
app.get('/product/mobile', (c) => c.html(<MobilePage />))
app.get('/product/platform', (c) => c.html(<PlatformPage />))
app.get('/features', (c) => c.html(<FeaturesPage />))
app.get('/trades', (c) => c.html(<TradesHubPage />))
app.get('/trades/:slug', (c) => {
  const trade = getTradeBySlug(c.req.param('slug'))
  if (!trade) return c.notFound()
  return c.html(<TradePage trade={trade} />)
})
app.get('/multi-crew-ops', (c) => c.html(<MultiCrewOpsPage />))
app.get('/roles', (c) => c.html(<RolesHubPage />))
app.get('/roles/owners', (c) => c.html(<OwnersPage />))
app.get('/roles/office-managers', (c) => c.html(<OfficeManagersPage />))
app.get('/roles/sales-reps', (c) => c.html(<SalesRepsPage />))
app.get('/roles/foremen', (c) => c.html(<ForemenPage />))
app.get('/roles/laborers', (c) => c.html(<LaborersPage />))
// Draft pricing math for the test-mode calculator. Never served on production
// while pricing is unpublished (owner direction 2026-12-15).
app.get('/draft/pricing.js', (c) => {
  if (new URL(c.req.url).hostname === PRODUCTION_HOST || PRICING_PUBLISHED) return c.notFound()
  return c.body(PRICING_BUNDLE_JS, 200, {
    'content-type': 'application/javascript; charset=utf-8',
    'cache-control': 'no-store',
    'x-robots-tag': 'noindex, nofollow',
  })
})
app.get('/pricing', (c) => c.html(<PricingPage testMode={new URL(c.req.url).hostname !== PRODUCTION_HOST} />))
app.get('/customers', (c) => c.html(<CustomersPage />))
app.get('/resources', (c) => c.html(<ResourcesPage />))
app.get('/blog', (c) => c.html(<BlogIndexPage />))
app.get('/blog/discovery-call-framework', (c) => c.html(<DiscoveryCallFrameworkPost />))
app.get('/blog/dispatch-board-leadership-tool', (c) => c.html(<DispatchBoardLeadershipToolPost />))
app.get('/blog/three-morning-dashboards', (c) => c.html(<ThreeMorningDashboardsPost />))
app.get('/blog/burdened-cost-math', (c) => c.html(<BurdenedCostMathPost />))
app.get('/blog/what-a-3-week-rollout-looks-like', (c) => c.html(<WhatA3WeekRolloutLooksLikePost />))
app.get('/blog/the-follow-up-gap', (c) => c.html(<TheFollowUpGapPost />))
app.get('/blog/ai-assisted-not-automated', (c) => c.html(<AiAssistedNotAutomatedPost />))
app.get('/explore', (c) => c.html(<InteractiveDemoPage />))
app.get('/academy', (c) => c.html(<AcademyHubPage />))
app.get('/academy/sales', (c) => c.html(<AcademySalesPage />))
app.get('/academy/estimating-101', (c) => c.html(<AcademyEstimating101Page />))
app.get('/academy/financial-literacy', (c) => c.html(<AcademyFinancialLiteracyPage />))
app.get('/academy/crm-guide', (c) => c.html(<AcademyCrmGuidePage />))
app.get('/compare/spreadsheets', (c) => c.html(<CompareSpreadsheetsPage />))
app.get('/compare', (c) => c.redirect('/compare/spreadsheets', 302))
app.get('/faq', (c) => c.html(<FAQPage />))
app.get('/security', (c) => c.html(<SecurityPage />))
app.get('/privacy', (c) => c.html(<PrivacyPage />))
app.get('/terms', (c) => c.html(<TermsPage />))
app.get('/about', (c) => c.html(<AboutPage />))
app.get('/contact', (c) => c.html(<ContactPage />))
app.get('/demo', (c) => c.html(<DemoPage />))
app.get('/start', (c) => c.html(<StartPage />))
app.get('/signup', (c) => c.html(<SignupPage />))
app.get('/login', (c) => c.html(<LoginPage />))
app.get('/download', (c) => c.html(<DownloadPage />))

// Redirect rules from the design handoff
app.get('/book-demo', (c) => c.redirect('/demo', 301))
// MKT-01: the fictional case studies were removed; keep the URL working.
app.get('/case-studies', (c) => c.redirect('/customers#stories', 301))
app.get('/info', (c) => c.redirect('/', 301))

// Redirects from the old /solutions structure (renamed to /trades — see
// the Trades mega-menu redesign). Multi-crew teams moved out to its own
// top-level route since it's an org-scale concern, not a trade.
app.get('/solutions', (c) => c.redirect('/trades', 301))
app.get('/solutions/landscaping', (c) => c.redirect('/trades/landscaping', 301))
app.get('/solutions/home-service', (c) => c.redirect('/trades/hvac', 301))
app.get('/solutions/field-service', (c) => c.redirect('/trades/roofing', 301))
app.get('/solutions/multi-crew-teams', (c) => c.redirect('/multi-crew-ops', 301))

// NOTE — interim domain state (see README "Domain status" section):
// This marketing site is temporarily hosted at groundwork-crm.info because the
// real product (a separate, live Cloudflare Pages app — repo
// github.com/AvalonLC/Groundwork-crm) currently occupies the bare
// groundwork-crm.com domain directly (it has no /login route yet; it's a
// single-page app gated by a session cookie, entered at the site root).
// The long-term plan is for the product to move to login.groundwork-crm.com
// and this marketing site to take over groundwork-crm.com — not done yet.
// Until that migration happens, send visitors to the real, live product.
app.get('/app', (c) => c.redirect('https://groundwork-crm.com', 301))
app.get('/workspace', (c) => c.redirect('https://groundwork-crm.com', 301))

// Groundwork AI chat endpoint + internal metrics dashboard. See
// docs/ai-chatbot-architecture.md and README "Groundwork AI" section.
app.route('/', chatRoutes)
app.route('/', adminRoutes)
app.route('/', foundingRoutes)

// Styled 404 — replaces Hono's bare default "404 Not Found" text response
// for any route that doesn't match one of the app.get()s above (typos, old
// bookmarks, broken external links). Still returns a real 404 status so
// crawlers/monitoring treat it correctly — only the body is upgraded.
app.notFound((c) => c.html(<NotFoundPage />, 404))

// Unexpected errors: a plain, noindex 500 with no stack trace or request data.
// Only the error name and path are logged (never the body, which may hold PII).
app.onError((err, c) => {
  console.error('unhandled', err?.name ?? 'Error', new URL(c.req.url).pathname)
  if (c.req.path.startsWith('/api/')) return c.json({ ok: false, error: 'Something went wrong. Please try again.' }, 500)
  return c.html(
    '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex"><title>Something went wrong — Groundwork CRM</title><link rel="stylesheet" href="/static/styles.css"></head><body><main id="main" style="max-width:640px;margin:80px auto;padding:0 24px"><h1>Something went wrong.</h1><p>Please try again in a moment, or go back to the <a href="/">home page</a>. If it keeps happening, email <a href="mailto:support@groundwork-crm.com">support@groundwork-crm.com</a>.</p></main></body></html>',
    500
  )
})

export default app
