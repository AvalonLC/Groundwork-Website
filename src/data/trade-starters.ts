// Trade starter setups: the divisions and service types the Groundwork CRM
// suggests during company setup for a trade (claim 'trade_starter').
//
// Copied verbatim from Groundwork-crm main @ d337e26 (2026-12-27):
//   src/groundwork-ai/setup-advisor.ts  TEMPLATES
//   public/js/onboarding.js             _onbSeeds  (same lists)
// They are suggestions the owner edits during setup. Service types carry no
// prices: the price list is always the company's own (claim 'estimates').
// Trades not listed here have no template in the CRM; their pages say so.
// Re-check against the CRM whenever claim 'trade_starter' is re-verified.

export interface TradeStarter {
  divisions: readonly string[]
  services: readonly string[]
}

export const TRADE_STARTERS: Readonly<Record<string, TradeStarter>> = {
  landscaping: {
    divisions: ['Landscape', 'Maintenance', 'Snow & Ice'],
    services: ['Lawn Mowing', 'Mulching & Bed Cleanup', 'Aeration & Seeding', 'Fertilization', 'Hedge Trimming', 'Leaf Removal', 'Irrigation Check'],
  },
  hvac: {
    divisions: ['Service', 'Installation', 'Maintenance Plans'],
    services: ['AC Tune-Up', 'Furnace Inspection', 'Duct Cleaning', 'Filter Replacement', 'Refrigerant Recharge', 'System Installation', 'Emergency Service'],
  },
  plumbing: {
    divisions: ['Service', 'Installation', 'Emergency'],
    services: ['Drain Cleaning', 'Water Heater Service', 'Leak Detection', 'Fixture Installation', 'Re-Pipe', 'Sewer Line Inspection', 'Emergency Call'],
  },
  electrical: {
    divisions: ['Residential', 'Commercial', 'Service Calls'],
    services: ['Panel Upgrade', 'Outlet Installation', 'Lighting Install', 'Surge Protection', 'EV Charger Install', 'Code Compliance Work', 'Emergency Service'],
  },
  painting: {
    divisions: ['Interior', 'Exterior', 'Commercial'],
    services: ['Interior Painting', 'Exterior Painting', 'Cabinet Refinishing', 'Deck Staining', 'Power Washing', 'Drywall Repair & Paint', 'Commercial Painting'],
  },
  cleaning: {
    divisions: ['Residential', 'Commercial', 'Specialty'],
    services: ['Standard Cleaning', 'Deep Clean', 'Move-In/Move-Out', 'Post-Construction', 'Window Cleaning', 'Carpet Cleaning', 'Commercial Cleaning'],
  },
}
