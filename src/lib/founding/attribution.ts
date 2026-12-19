// Marketing attribution for the Founding Customer funnel.
//
// The browser (public/static/funnel.js) records a "touch" when a visitor lands
// with UTM parameters or from another site: lowercase utm_* values, the
// campaign id (utm_id), a derived source platform, the landing path (no query
// string) and a timestamp. It keeps the first touch and the latest touch.
// Without analytics consent they live in sessionStorage (this visit only);
// with consent, in localStorage. The application form sends both.
//
// The server never trusts that blob: sanitizeAttribution() rebuilds it from
// an allow-list of keys, lowercases, length-caps and rejects anything that
// looks like an email address, a formatted phone number or a URL query, so no personal
// data can ride into the CRM or analytics through attribution.

export interface Touch {
  source: string | null
  medium: string | null
  campaign: string | null
  content: string | null
  term: string | null
  campaign_id: string | null
  source_platform: string
  landing_path: string | null
  at: string | null
}

export interface Attribution {
  first: Touch | null
  latest: Touch | null
}

const KEYS = ['source', 'medium', 'campaign', 'content', 'term', 'campaign_id'] as const
// Email addresses, query fragments and formatted phone numbers are dropped.
// Bare digit strings are kept: ad platforms use long numeric campaign ids.
const PII_RE = /@|[?&=]|\(?\d{3}\)?[\s.\-]\d{3}[\s.\-]\d{4}/

function clean(v: unknown, max = 100): string | null {
  if (typeof v !== 'string') return null
  const t = v.trim().toLowerCase().slice(0, max)
  if (!t || PII_RE.test(t)) return null
  return t.replace(/[^a-z0-9 _.\-+/:|]/g, '').trim() || null
}

/** Maps a utm_source (or referrer host) to the platform that drove the visit. */
export function sourcePlatform(source: string | null, referrerHost: string | null = null): string {
  const s = (source || referrerHost || '').toLowerCase()
  if (!s) return 'direct'
  if (/facebook|instagram|^fb$|^ig$|meta/.test(s)) return 'meta'
  if (/google|gclid|adwords/.test(s)) return 'google'
  if (/bing|microsoft/.test(s)) return 'microsoft'
  if (/linkedin/.test(s)) return 'linkedin'
  if (/youtube/.test(s)) return 'youtube'
  if (/^email$|newsletter|sendgrid|mailchimp/.test(s)) return 'email'
  if (referrerHost && !source) return 'referral'
  return 'other'
}

function cleanTouch(t: unknown): Touch | null {
  if (!t || typeof t !== 'object' || Array.isArray(t)) return null
  const r = t as Record<string, unknown>
  const out: Touch = {
    source: clean(r.source),
    medium: clean(r.medium),
    campaign: clean(r.campaign),
    content: clean(r.content),
    term: clean(r.term),
    campaign_id: clean(r.campaign_id, 60),
    source_platform: clean(r.source_platform, 20) ?? 'direct',
    landing_path: null,
    at: null,
  }
  if (typeof r.landing_path === 'string' && /^\/[a-z0-9/_\-]{0,120}$/i.test(r.landing_path)) out.landing_path = r.landing_path
  if (typeof r.at === 'string' && !Number.isNaN(Date.parse(r.at)) && r.at.length <= 30) out.at = new Date(r.at).toISOString()
  if (!['direct', 'meta', 'google', 'microsoft', 'linkedin', 'youtube', 'email', 'referral', 'other'].includes(out.source_platform)) {
    out.source_platform = 'other'
  }
  return out
}

/** Rebuild client-supplied attribution from an allow-list. Never throws. */
export function sanitizeAttribution(raw: unknown): Attribution {
  let v = raw
  if (typeof v === 'string') {
    if (v.length > 4000) return { first: null, latest: null }
    try {
      v = JSON.parse(v)
    } catch {
      return { first: null, latest: null }
    }
  }
  if (!v || typeof v !== 'object') return { first: null, latest: null }
  const r = v as Record<string, unknown>
  return { first: cleanTouch(r.first), latest: cleanTouch(r.latest) }
}

/** Build a touch from a landing URL and referrer (used by tests and docs; funnel.js mirrors it). */
export function touchFromUrl(url: string, referrer: string | null, siteHost: string, now = new Date()): Touch | null {
  const u = new URL(url)
  const p = u.searchParams
  const has = KEYS.some((k) => p.get(k === 'campaign_id' ? 'utm_id' : `utm_${k}`))
  let refHost: string | null = null
  try {
    refHost = referrer ? new URL(referrer).hostname.replace(/^www\./, '') : null
  } catch {
    refHost = null
  }
  if (refHost && (refHost === siteHost || refHost.endsWith('.' + siteHost))) refHost = null
  if (!has && !refHost) return null
  const source = clean(p.get('utm_source')) ?? (refHost ? clean(refHost) : null)
  return {
    source,
    medium: clean(p.get('utm_medium')) ?? (refHost ? 'referral' : null),
    campaign: clean(p.get('utm_campaign')),
    content: clean(p.get('utm_content')),
    term: clean(p.get('utm_term')),
    campaign_id: clean(p.get('utm_id'), 60),
    source_platform: sourcePlatform(clean(p.get('utm_source')), refHost),
    landing_path: u.pathname.slice(0, 120),
    at: now.toISOString(),
  }
}

/** First touch is kept forever; latest touch is replaced by any new touch. */
export function mergeTouch(existing: Attribution, touch: Touch | null): Attribution {
  if (!touch) return existing
  return { first: existing.first ?? touch, latest: touch }
}
