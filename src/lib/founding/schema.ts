// Founding Customer application: field definitions, validation and
// normalisation. Pure functions, shared by the page (options, limits) and the
// server route (authoritative validation). Error messages name the field and
// the rule, and never echo what the visitor typed.

export const TRADES = [
  'Landscaping',
  'Lawn care',
  'Snow and ice',
  'Hardscaping',
  'Irrigation',
  'Tree care',
  'Pest control',
  'HVAC',
  'Plumbing',
  'Electrical',
  'Roofing',
  'Painting',
  'Pool and spa',
  'Cleaning',
  'Other field service',
] as const

export const HEADCOUNTS = ['0', '1-2', '3-5', '6-10', '11-25', '26-50', '51+'] as const

export const TIMEFRAMES = ['As soon as possible', 'Within 1 month', '1-3 months', '3-6 months', 'Just exploring'] as const

export const DEMO_INTEREST = ['Yes, book a demo', 'Maybe later', 'No, just apply'] as const

export const MIGRATION_DATA = [
  'Customers and contacts',
  'Properties and addresses',
  'Open estimates',
  'Jobs and schedules',
  'Invoices',
  'Price lists and services',
  'Nothing yet',
] as const

// The consent text is versioned so the CRM record shows exactly what the
// applicant agreed to. Change the version whenever the wording changes.
export const CONSENT_VERSION = 'founding-2026-12-15'
export const PRIVACY_CONSENT_TEXT =
  'I agree that Groundwork may store and use these details to review my application, as described in the privacy notice.'
export const CONTACT_CONSENT_TEXT =
  'I agree that Groundwork may contact me by email or phone about my application and a demo.'

export const LIMITS = {
  name: 80,
  email: 254,
  phone: 30,
  company: 120,
  website: 200,
  serviceArea: 120,
  currentSoftware: 200,
  problem: 1500,
} as const

export interface FoundingApplication {
  applicationId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  company: string
  website: string | null
  trade: string
  serviceArea: string
  officeEmployees: string
  fieldEmployees: string
  currentSoftware: string
  problem: string
  migrationData: string[]
  timeframe: string
  demoInterest: string
  consent: { privacy: true; contact: true; version: string }
}

export type FieldErrors = Partial<Record<keyof FoundingApplication | 'form', string>>

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/
// Control characters (except tab/newline in long text) are rejected outright.
const CONTROL_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/

function str(raw: Record<string, unknown>, key: string): string | undefined | null {
  const v = raw[key]
  if (v === undefined || v === null) return undefined
  if (typeof v !== 'string') return null // wrong type
  return v.trim()
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

/** Digits only, keeping a leading + for international numbers. */
export function normalizePhone(phone: string): string {
  const t = phone.trim()
  return (t.startsWith('+') ? '+' : '') + t.replace(/\D/g, '')
}

/** Lowercase, drop punctuation and common company suffixes, collapse spaces. */
export function normalizeCompany(company: string): string {
  return company
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\b(llc|inc|incorporated|ltd|limited|co|corp|corporation|company|pllc|lp|llp)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function normalizeWebsite(website: string): string | null {
  const t = website.trim()
  if (!t) return null
  const withScheme = /^https?:\/\//i.test(t) ? t : `https://${t}`
  try {
    const u = new URL(withScheme)
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) return null
    return `${u.protocol}//${u.hostname.toLowerCase()}${u.pathname === '/' ? '' : u.pathname}`
  } catch {
    return null
  }
}

/**
 * Validate a raw JSON body. Returns either a normalised application or
 * per-field errors. Never throws.
 */
export function validateApplication(
  raw: unknown
): { ok: true; value: FoundingApplication } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {}
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, errors: { form: 'Invalid request' } }
  const r = raw as Record<string, unknown>

  const text = (key: keyof FoundingApplication, max: number, required: boolean, label: string, allowNewlines = false): string => {
    const v = str(r, key)
    if (v === null) {
      errors[key] = `${label} is not valid`
      return ''
    }
    if (!v) {
      if (required) errors[key] = `${label} is required`
      return ''
    }
    if (v.length > max) errors[key] = `${label} must be ${max} characters or fewer`
    else if (CONTROL_RE.test(v) || (!allowNewlines && /[\r\n]/.test(v))) errors[key] = `${label} contains characters we can’t accept`
    return v
  }
  const choice = (key: keyof FoundingApplication, options: readonly string[], label: string): string => {
    const v = str(r, key)
    if (!v) {
      errors[key] = `${label} is required`
      return ''
    }
    if (!options.includes(v)) {
      errors[key] = `Choose a ${label.toLowerCase()} from the list`
      return ''
    }
    return v
  }

  const applicationId = str(r, 'applicationId')
  if (!applicationId || !UUID_RE.test(applicationId)) errors.form = 'Please reload the page and try again'

  const firstName = text('firstName', LIMITS.name, true, 'First name')
  const lastName = text('lastName', LIMITS.name, true, 'Last name')
  const emailRaw = text('email', LIMITS.email, true, 'Work email')
  if (emailRaw && !errors.email && !EMAIL_RE.test(emailRaw)) errors.email = 'Enter a valid work email address'
  const phoneRaw = text('phone', LIMITS.phone, true, 'Phone')
  const phone = phoneRaw ? normalizePhone(phoneRaw) : ''
  if (phoneRaw && !errors.phone && !/^\+?\d{7,15}$/.test(phone)) errors.phone = 'Enter a valid phone number'
  const company = text('company', LIMITS.company, true, 'Company')
  const websiteRaw = text('website', LIMITS.website, false, 'Website')
  const website = websiteRaw ? normalizeWebsite(websiteRaw) : null
  if (websiteRaw && !errors.website && !website) errors.website = 'Enter a valid website address, or leave it blank'
  const trade = choice('trade', TRADES, 'Trade or service category')
  const serviceArea = text('serviceArea', LIMITS.serviceArea, true, 'Primary service area')
  const officeEmployees = choice('officeEmployees', HEADCOUNTS, 'Office employee count')
  const fieldEmployees = choice('fieldEmployees', HEADCOUNTS, 'Field employee count')
  const currentSoftware = text('currentSoftware', LIMITS.currentSoftware, true, 'Current CRM or software')
  const problem = text('problem', LIMITS.problem, true, 'Most serious problem', true)
  const timeframe = choice('timeframe', TIMEFRAMES, 'Launch timeframe')
  const demoInterest = choice('demoInterest', DEMO_INTEREST, 'Demo interest')

  let migrationData: string[] = []
  const md = r.migrationData
  if (md === undefined || md === null || (Array.isArray(md) && md.length === 0)) {
    errors.migrationData = 'Choose at least one option'
  } else if (!Array.isArray(md) || md.some((x) => typeof x !== 'string' || !(MIGRATION_DATA as readonly string[]).includes(x))) {
    errors.migrationData = 'Choose data to migrate from the list'
  } else {
    migrationData = [...new Set(md as string[])]
  }

  if (r.consentPrivacy !== true) errors.consent = 'Please agree to the privacy notice to apply'
  if (r.consentContact !== true) errors.consent = errors.consent ?? 'Please agree that we may contact you about your application'

  if (Object.keys(errors).length) return { ok: false, errors }
  return {
    ok: true,
    value: {
      applicationId: applicationId!.toLowerCase(),
      firstName,
      lastName,
      email: normalizeEmail(emailRaw),
      phone,
      company,
      website,
      trade,
      serviceArea,
      officeEmployees,
      fieldEmployees,
      currentSoftware,
      problem,
      migrationData,
      timeframe,
      demoInterest,
      consent: { privacy: true, contact: true, version: CONSENT_VERSION },
    },
  }
}

/** Keys the CRM uses to match an existing prospect. */
export function dedupeKeys(a: FoundingApplication) {
  return { email: normalizeEmail(a.email), phone: normalizePhone(a.phone), company: normalizeCompany(a.company) }
}
