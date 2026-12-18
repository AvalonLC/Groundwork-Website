// Consent-aware analytics configuration (owner direction 2026-12-15, item 16).
//
// GA4 and the Meta Pixel are OFF unless their IDs are set as Cloudflare
// variables (GA4_MEASUREMENT_ID, META_PIXEL_ID). Even then, nothing loads
// until the visitor chooses "Allow" in the banner (public/static/funnel.js).
// When an ID is set, this module:
//   - injects <meta name="gw-analytics"> into HTML so funnel.js knows the IDs;
//   - widens the CSP for exactly the hosts those two tags need.
// With no IDs the HTML and CSP are byte-for-byte unchanged.

export interface AnalyticsEnv {
  GA4_MEASUREMENT_ID?: string
  META_PIXEL_ID?: string
}

export interface AnalyticsConfig {
  ga4?: string
  metaPixel?: string
}

const GA4_RE = /^G-[A-Z0-9]{4,16}$/
const META_RE = /^\d{8,20}$/

export function analyticsConfig(env: AnalyticsEnv | undefined): AnalyticsConfig | null {
  if (!env) return null
  const cfg: AnalyticsConfig = {}
  const ga4 = (env.GA4_MEASUREMENT_ID || '').trim()
  const meta = (env.META_PIXEL_ID || '').trim()
  if (GA4_RE.test(ga4)) cfg.ga4 = ga4
  if (META_RE.test(meta)) cfg.metaPixel = meta
  return cfg.ga4 || cfg.metaPixel ? cfg : null
}

const HOSTS = {
  ga4: {
    script: ['https://www.googletagmanager.com'],
    connect: [
      'https://www.google-analytics.com',
      'https://region1.google-analytics.com',
      'https://analytics.google.com',
      'https://www.googletagmanager.com',
    ],
    img: ['https://www.google-analytics.com', 'https://www.googletagmanager.com'],
  },
  meta: {
    script: ['https://connect.facebook.net'],
    connect: ['https://www.facebook.com', 'https://connect.facebook.net'],
    img: ['https://www.facebook.com'],
  },
}

function addTo(csp: string, directive: string, hosts: string[]): string {
  const parts = csp.split(';').map((p) => p.trim()).filter(Boolean)
  const i = parts.findIndex((p) => p.split(/\s+/)[0] === directive)
  if (i === -1) return csp
  const have = new Set(parts[i].split(/\s+/))
  for (const h of hosts) if (!have.has(h)) parts[i] += ` ${h}`
  return parts.join('; ')
}

export function widenCsp(csp: string, cfg: AnalyticsConfig): string {
  let out = csp
  for (const key of ['ga4', 'meta'] as const) {
    if (key === 'ga4' && !cfg.ga4) continue
    if (key === 'meta' && !cfg.metaPixel) continue
    out = addTo(out, 'script-src', HOSTS[key].script)
    out = addTo(out, 'connect-src', HOSTS[key].connect)
    out = addTo(out, 'img-src', HOSTS[key].img)
  }
  return out
}

export function analyticsMeta(cfg: AnalyticsConfig): string {
  // IDs are validated against strict patterns above, so the JSON contains
  // only [A-Z0-9-] characters; quotes are still escaped defensively.
  const json = JSON.stringify(cfg).replace(/'/g, '&#39;').replace(/</g, '\\u003c')
  return `<meta name="gw-analytics" content='${json}'>`
}

// Rewrites an HTML response to carry the analytics config. Non-HTML
// responses and responses without a config pass through untouched.
export async function withAnalytics(res: Response, cfg: AnalyticsConfig | null): Promise<Response> {
  if (!cfg) return res
  const type = res.headers.get('content-type') || ''
  if (!type.includes('text/html')) return res
  const headers = new Headers(res.headers)
  const csp = headers.get('content-security-policy')
  if (csp) headers.set('content-security-policy', widenCsp(csp, cfg))
  const html = await res.text()
  const body = html.includes('</head>') ? html.replace('</head>', `${analyticsMeta(cfg)}</head>`) : html
  headers.delete('content-length')
  return new Response(body, { status: res.status, statusText: res.statusText, headers })
}
