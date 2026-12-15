// The Groundwork product family (MKT-02). Every product's public status comes
// from its claim in src/data/claims.ts, so the menu, the /products page and the
// homepage can never call something "available" that the registry doesn't.
//
// Sites and Exchange are deliberately absent. The product repo has no Sites
// code yet (roadmap GW-035/036 "gap"), and Exchange stays off the public site
// until the owner approves it (issue #3). Add them here only with evidence.
import { claim, STATE_LABEL, type Claim, type ClaimState } from './claims'

export interface Product {
  key: string
  name: string
  short: string // menu description
  tagline: string
  href: string
  icon: string
  claimKey: string
  /** Held from public surfaces (see the claim's `hold`). Shown only on preview hosts. */
  held?: boolean
  /** Display status. Defaults to the claim's state. */
  status?: ClaimState
  statusLabel?: string
}

export const PRODUCTS: Product[] = [
  {
    key: 'crm',
    name: 'Groundwork CRM',
    short: 'Sales, scheduling, work orders and crews',
    tagline: 'Leads, estimates, scheduling, dispatch, work orders, field mode and the client portal, in one workspace.',
    href: '/product',
    icon: 'target',
    claimKey: 'pipeline',
  },
  {
    key: 'finance',
    name: 'Groundwork Finance',
    short: 'Job costing, rates and invoicing',
    tagline: 'Know what each job really cost, invoice from the job, and keep QuickBooks as your books.',
    href: '/product/financial',
    icon: 'dollar',
    claimKey: 'job_costing',
  },
  {
    key: 'winter',
    // Working name only: "Groundwork Winter" has not completed trademark and
    // name-availability review, so the page is a private preview (404 on
    // production, noindex everywhere) and the product is off every public list.
    name: 'Snow & Ice Operations',
    short: 'Working name · private preview',
    held: true,
    tagline: 'Snow agreements, storm dispatch, crew service logs and contract billing for snow and ice operations.',
    href: '/products/winter',
    icon: 'truck',
    claimKey: 'winter',
    statusLabel: 'Pilot',
  },
  {
    key: 'connect',
    name: 'Groundwork Connect',
    short: 'Integrations and what connects today',
    tagline: 'Email, Gmail, Google Calendar, texting and QuickBooks import today, with more connections in development.',
    href: '/products/connect',
    icon: 'bolt',
    claimKey: 'connect_catalog',
    status: 'limited',
    statusLabel: 'Some available',
  },
  {
    key: 'ai',
    name: 'Groundwork AI',
    short: 'Suggestions and coach',
    tagline: 'Suggestions and a coach built from your own records today. AI drafting and chat are in development.',
    href: '/products/ai',
    icon: 'sparkle',
    claimKey: 'ai_rules',
    status: 'limited',
    statusLabel: 'Some available',
  },
  {
    key: 'atlas',
    name: 'Groundwork Atlas',
    short: 'Property maps · in development',
    tagline: 'Property maps and service boundaries. In development; there are no measurement or takeoff tools yet.',
    href: '/products',
    icon: 'globe',
    claimKey: 'atlas',
  },
]

/** Products shown on public surfaces (menus, /products, homepage, footer). */
export const PUBLIC_PRODUCTS: Product[] = PRODUCTS.filter((p) => !p.held)

export function productStatus(p: Product): { state: ClaimState; label: string; claim: Claim } {
  const c = claim(p.claimKey)
  const state = p.status ?? c.state
  return { state, label: p.statusLabel ?? STATE_LABEL[state], claim: c }
}
