// Interactive "what would my team pay?" calculator for the pricing page.
// Purely client-side math (site.js: bindPricingCalculator) — no backend call.
// Model: every plan includes a starting allotment of internal users in its
// base fee (Core 1, Growth 5, Pro 10); every additional internal user beyond
// that allotment is a flat $25/mo, regardless of role or permission level.
// Customer-portal / external users are free and are never counted here. The
// AI add-on axis is untouched and priced per-company, layered on as its own
// line item.
//
// Constants moved to src/lib/pricing.ts — this is now the ONLY place they're
// defined. site.js's recalc() and Groundwork AI's get_pricing_estimate tool
// both consume the same module (see src/lib/pricing.ts header comment for
// how site.js gets a compiled copy of the math itself, not just the data).
import { CALC_PLANS, calculatePricing } from '../lib/pricing'

// Default team size shown before any interaction. Must match the input's
// initial value below. The totals are server-rendered from the same math as
// site.js so no-JS readers, crawlers and the first paint never see the old
// "$0 estimated total" placeholder (MKT-06 finding, 2026-12-15).
const DEFAULT_USERS = 6

function initial(planKey: string) {
  const r = calculatePricing(planKey, DEFAULT_USERS, 'included')
  if (!r.ok) throw new Error(r.error)
  return r
}

// Test mode only (owner direction, 2026-12-15): the route renders this on
// preview hosts, never on production, until pricing is approved. AI is not
// part of any purchasable allowance while AI drafting is in development.
export function PricingCalculator() {
  return (
    <div class="pricing-calc" data-pricing-calc>
      <div class="pricing-calc-head">
        <span class="eyebrow">Test mode · draft figures</span>
        <h3>Draft pricing calculator</h3>
        <p>Unpublished draft figures for internal review only. Not an offer, not approved and not shown on groundwork-crm.info.</p>
      </div>

      <div class="pricing-calc-inputs">
        <label class="calc-field calc-field-users">
          <div class="calc-label">
            Internal users
            <span>Everyone who logs in to run the business — owners, admins, reps, field crew, office staff. Any role, same rate.</span>
          </div>
          <div class="calc-stepper">
            <button type="button" class="calc-step" data-calc-step="users" data-dir="-1" aria-label="Decrease">
              −
            </button>
            <input type="number" min="1" max="999" value={String(DEFAULT_USERS)} data-calc-input="users" inputmode="numeric" />
            <button type="button" class="calc-step" data-calc-step="users" data-dir="1" aria-label="Increase">
              +
            </button>
          </div>
        </label>
      </div>

      <div class="calc-volume-note">
        Core includes 1 user, Growth includes 5, and Pro includes 10 — all in the base fee. Every user beyond that
        allotment is a flat $25/mo, no matter the role or permission level — no seat minimums, no volume brackets to
        negotiate. Customer-portal and other external logins are free and never count toward this number.
      </div>

      <div class="pricing-calc-results">
        {CALC_PLANS.map((p) => {
          const init = initial(p.key)
          return (
          <div
            class={`calc-result${p.badge ? ' active' : ''}`}
            data-calc-plan={p.key}
            data-base-price={p.basePrice}
            data-included-users={p.includedUsers}
            data-per-user-price={p.perUserPrice}
          >
            {p.badge ? <div class="calc-badge">{p.badge}</div> : <div class="calc-badge-spacer"></div>}
            <div class="calc-plan-name">{p.name}</div>

            <div class="calc-line-items">
              <div class="calc-line">
                <span>Base platform fee</span>
                <span data-calc-base-line>${p.basePrice}/mo</span>
              </div>
              <div class="calc-line">
                <span>Additional users</span>
                <span data-calc-users-line>${init.additionalUsersCost}/mo</span>
              </div>
            </div>

            <div class="calc-total">
              <span class="calc-total-label">Estimated total</span>
              <span data-calc-total>${init.grandTotal}</span>
              <small>/mo</small>
            </div>
            <div class="calc-note" data-calc-note></div>
            <a href="/demo" class="calc-cta">
              Talk to us →
            </a>
          </div>
          )
        })}
        <div class="calc-result calc-result-enterprise">
          <div class="calc-badge-spacer"></div>
          <div class="calc-plan-name">Enterprise</div>
          <div class="calc-total">
            <span>Custom</span>
          </div>
          <div class="calc-note">Need 25+ users or multi-location access? Contact us for custom pricing.</div>
          <a href="/demo" class="calc-cta">
            Talk to sales →
          </a>
        </div>
      </div>
    </div>
  )
}
