// What the Founding Customer page says Groundwork replaces. Each row names
// the claim-registry key that backs it; tests/unit/founding.test.ts checks
// every one is an available feature.

export const REPLACES = [
  { before: 'Leads in inboxes and notebooks', after: 'One pipeline, with every client and conversation on one record', key: 'pipeline' },
  { before: 'Estimates in a separate tool or Word', after: 'Estimates and proposals your customer approves online', key: 'estimate_approval' },
  { before: 'A whiteboard schedule', after: 'A schedule board with a lane per crew', key: 'schedule' },
  { before: 'Paper timesheets', after: 'A time clock and end-of-day reports from the field', key: 'time_clock' },
  { before: 'Guessing which jobs made money', after: 'Job costing by labor, equipment and overhead', key: 'job_costing' },
]

// Campaign landing pages: /founding-customers/<slug> (campaign-only: noindex,
// canonical to /founding-customers, not in the sitemap, not linked). One per
// trade the CRM has a starter setup for (src/data/trade-starters.ts). `trade`
// is the form option it preselects (src/lib/founding/schema.ts TRADES).
export const FOUNDING_CAMPAIGNS: Readonly<Record<string, { label: string; trade: string }>> = {
  landscaping: { label: 'Landscaping', trade: 'Landscaping' },
  hvac: { label: 'HVAC', trade: 'HVAC' },
  plumbing: { label: 'Plumbing', trade: 'Plumbing' },
  electrical: { label: 'Electrical', trade: 'Electrical' },
  painting: { label: 'Painting', trade: 'Painting' },
  cleaning: { label: 'Cleaning', trade: 'Cleaning' },
}
