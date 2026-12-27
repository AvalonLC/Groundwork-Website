# Atlas and Exchange product pages: owner decision pack

Status 2026-12-27: **neither page is published.** Draft copy is below so each can ship as a small PR
once its condition is met. Evidence was read from Groundwork-crm `main` @ `d337e26`, read-only.

| Product | What exists today | Why there is no page | What would unblock it | Who decides |
| --- | --- | --- | --- | --- |
| **Atlas** (property maps) | A property boundary API (versioned parcel lines and service areas, area in square feet) and a map kit. No CRM screen: the property map editor is in Groundwork-crm #989 and #991. The launcher shows Atlas as a non-clickable "Coming soon" tile. Measurement and takeoffs are not started (GW-049 "gap"). | `/products` already says: "We'll publish a page for Atlas when customers can use it." Customers can't use it yet. | #989/#991 merged and released, and a customer can draw and save a boundary in the CRM. Then the claim moves to `available` for that slice only. | Maps lane verifies; owner approves publishing |
| **Exchange** (marketplace) | A separate Worker, built and tested with synthetic data. Every feature flag is off, there is no deployment, the platform fee is 0, and nothing is charged. | The owner hold H-EXCHANGE-DEPLOY, and issue #3 keeps Exchange off the public site. The CRM's own pilot kit says: "DRAFT - NOT APPROVED FOR USE … legal review required." | Written owner approval to talk about Exchange publicly, legal review of the wording, and a name check. Even then the page can only say "not available yet" until a pilot runs. | Owner and counsel |

## Draft: `/products/atlas` (for use only once a customer-usable slice ships)

- **Title:** Groundwork Atlas: property maps and service boundaries | Groundwork
- **Eyebrow:** Groundwork Atlas · In development
- **H1:** The property, on a map, on the client record.
- **Lede:** Draw a property's boundary and service areas once, keep them with the client and property
  record, and see each area in square feet. *[Only once this works in the CRM.]*
- **Available now:** [the single shipped slice, quoted from the claim].
- **In development:** map views inside the CRM.
- **Not built yet:** measurement from imagery, takeoffs, and plan takeoffs. No dates are set.
- **Never say:** that maps are accurate to a stated tolerance, that Atlas measures or quotes
  automatically, or anything about ranking (pilot-kit rule 5.4). Never show a map screenshot that is
  not a real product screen ("no fake maps", Winter design rule).

## Draft: `/products/exchange` (only after owner and legal approval; held on previews like Winter)

- **Title:** Groundwork Exchange | Groundwork
- **Status line (required wording):** Not available. Exchange is being built and tested with sample
  data only. Nothing is live, and no one can sign up yet.
- **What it is (repo's own words):** An independent marketplace for homeowners, commercial buyers and
  trade providers.
- **Never say** (from `docs/spec/EXCHANGE-PILOT-KIT.md` §5.4):
  - that providers are background-checked, insured or licensed beyond what was verified;
  - any guarantee of quality, price, response time or jobs;
  - that paying, or using the CRM or Atlas, improves ranking;
  - comparisons with named competitors, or savings figures;
  - that a category or area is available before it is enabled.

## Exact owner actions

1. **Atlas:** none now. When the Maps lane reports a released, customer-usable boundary screen, reply
   "publish Atlas page". I'll open the PR with the copy above, limited to what shipped.
2. **Exchange:** decide whether Exchange may be mentioned publicly at all before a pilot. If yes, send
   the wording to counsel and confirm the name. Until then the site keeps the current state: Exchange
   appears nowhere (tested in `tests/site/site.test.mjs`).
