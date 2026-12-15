# Pricing decision table (owner decision needed)

Status, 2026-12-15: **pricing is unpublished.** There is no approved canonical price list. The two sources below
disagree on every plan, so the site no longer shows any number. Production `/pricing` says "pricing isn't
published yet" and offers a walkthrough call or contact@groundwork-crm.com. The draft figures and the calculator
show only on preview hosts, under a "Test mode" banner. The draft pricing bundle (`/draft/pricing.js`) returns 404
on groundwork-crm.info. The marketing assistant has no pricing tools and is told never to state a dollar amount.

Switch: `PRICING_PUBLISHED` in `src/lib/pricing.ts`. Leave it `false` until the owner approves one price list here.

Sources:
- **Site (S):** `src/lib/pricing.ts` (`CALC_PLANS`, `AI_PACKAGES`), last changed 2026-10-24 (935c33b). It was
  rendered on the public `/pricing` page until this PR.
- **Product (P):** `AvalonLC/Groundwork-crm` `migrations/0038_real_pricing_import.sql` (`gw_pricing_plans`,
  `gw_ai_packages`) and `src/ai/infra.ts:270-271` (AI allowances), at origin/main 6df8772f. P is the platform
  admin's internal catalog. It does not show that any customer has been billed at these rates. Live billing is
  off (`/api/status`: `stripe_configured: false`, `live_payments_enabled: false`).

| Item | Site (S) | Product catalog (P) | Conflict | Recommendation |
|---|---|---|---|---|
| Pricing model | Flat base fee with users included, then one flat rate for every additional user | Per seat, with a different rate for each role (rep, field, office, view-only) | Different models | Owner picks one model before any number is published |
| Starter | Not offered | $29/mo, 1 rep seat, 50 AI actions | S has no Starter | Decide whether Starter exists |
| Core | $259/mo, 1 user included, $25 per extra user | $49 per rep seat, $25 field, $89 office, $10 view-only (1 included) | Base and seat rates differ | Owner approval needed. Keep unpublished |
| Growth | $359/mo, 5 users included, $25 per extra user | $65 per rep seat, $30 field, $105 office, $10 view-only (3 included) | Base and seat rates differ | Owner approval needed. Keep unpublished |
| Pro | $459/mo, 10 users included, $25 per extra user | $85 per rep seat, $35 field, $135 office, $10 view-only (5 included) | Base and seat rates differ | Owner approval needed. Keep unpublished |
| Enterprise | Custom | Custom | Agree | Can say "custom pricing" once the other plans are approved |
| AI allowance per plan | Core 100, Growth 250, Pro 500 actions | Starter 50, Core 100, Growth 250, Pro 500 | Mostly agree | **Do not publish.** AI drafting is in development, so no allowance can be sold (owner direction) |
| AI packages | Essentials $12, Plus $29, Max $59, BYOK $0 | Essentials $12, Plus $29, Max $59, Custom | Agree | **Do not publish** until AI generation is production-ready (Groundwork-crm #982) |
| Plan features (API) | Not listed | Pro lists "API access" | P lists a capability the claim registry says does not exist | Remove "API access" from P before P is used publicly |
| Plan features (AI) | Not listed after this PR | Growth lists "Advanced AI drafting tools" | P sells an in-development feature | Remove from P while AI drafting is in development |
| Setup fee, minimums, cancellation | S said "No setup fee, ever", "Cancel anytime, no lock-in contract" | Not defined | No billing terms are approved | Removed from the site. Owner and legal to set terms |

What the owner needs to decide (one decision unblocks publishing):
1. Which pricing model: flat base plus users (S) or per seat by role (P).
2. The approved numbers for each plan.
3. Whether founding customers get a separate offer. The Founding Customer PR uses "Founding access: apply for
   pricing" and shows no dollar amounts.
4. Billing terms (setup fee, contract length, cancellation), reviewed by legal.

Once approved: update `src/lib/pricing.ts` (and P if it changes), set `PRICING_PUBLISHED = true`, and restore
the public plan cards in `src/pages/pricing.tsx`. Then confirm the site tests still pass (they check that no
price is published while the switch is off).
