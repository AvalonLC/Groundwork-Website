import { Layout } from '../components/Layout'
import { CTABand, FAQItem } from '../components/Blocks'
import { Icon } from '../components/Icon'
import { PricingCalculator } from '../components/PricingCalculator'

export function PricingPage() {
  const plans = [
    {
      name: 'Core',
      tagline: 'One crew, one office. Everything you need to stop running the business out of a spreadsheet.',
      basePrice: '$259',
      includedUsers: 1,
      perUserPrice: '$25',
      aiAllowance: '100 AI actions/mo',
      dark: false,
      badge: undefined as string | undefined,
      cta: 'Request pricing',
      features: [
        'Pipeline, Leads, Clients & Properties',
        'Estimates & proposals',
        'Email & templates',
        'Schedule Board & Dispatch',
        'Work Orders & Time Tracker',
        'Invoices & payment recording',
        'Field Mode (mobile) & After Action Reports',
        'Groundwork AI — 100 actions/mo allowance',
      ],
    },
    {
      name: 'Growth',
      tagline: 'Multi-crew operations that want dashboards and job costing.',
      basePrice: '$359',
      includedUsers: 5,
      perUserPrice: '$25',
      aiAllowance: '250 AI actions/mo',
      dark: true,
      badge: 'Most popular',
      cta: 'Request pricing',
      features: [
        'Everything in Core',
        'Command Center & Money dashboard',
        'Rates & Overhead — burdened labor & equipment costing',
        'Recurring services & asset / maintenance tracking',
        'Statement & QuickBooks file uploads',
        'Approval queue',
        'In-product Academy training',
        'Groundwork AI — 250 actions/mo allowance',
      ],
    },
    {
      name: 'Pro',
      tagline: 'Established operators who want automations, activity history and a client-facing portal.',
      basePrice: '$459',
      includedUsers: 10,
      perUserPrice: '$25',
      aiAllowance: '500 AI actions/mo',
      dark: false,
      badge: undefined as string | undefined,
      cta: 'Request pricing',
      features: [
        'Everything in Growth',
        'Internal automations (tasks, reminders, notifications)',
        'Activity history',
        'Client Portal — invite, activity log, preview as client',
        'Groundwork AI coach — flags deals going quiet',
        'System config, custom templates & AAR question builder',
        'Groundwork AI — 500 actions/mo allowance',
        'Option to use your own AI provider key',
      ],
    },
    {
      name: 'Enterprise',
      tagline: 'Larger and multi-location companies that need custom pricing and a contract.',
      basePrice: 'Custom',
      includedUsers: undefined as number | undefined,
      perUserPrice: undefined as string | undefined,
      aiAllowance: 'Custom AI allowance',
      dark: false,
      badge: undefined as string | undefined,
      cta: 'Talk to sales',
      features: [
        'Everything in Pro',
        'Custom pricing across locations',
        'Custom contract',
        'Custom AI allowance',
      ],
    },
  ]

  // Company-wide AI packages, shown in the dedicated Groundwork AI section.
  // Publicly capped at Max (5,000 actions) — heavier usage is scoped as a
  // custom allowance via sales rather than published as a 5th equal-weight
  // tier. Mirrors the calculator's AI_PACKAGES in PricingCalculator.tsx.
  const aiPackages = [
    {
      name: 'Included AI',
      price: '$0',
      priceSuffix: '/mo',
      actions: "Your plan's included allowance",
      features: ['No setup, on by default', 'Shared across the whole company', 'Live usage tracking'],
      cta: 'Included on your plan',
      popular: false,
    },
    {
      name: 'AI Essentials',
      price: '$12',
      priceSuffix: '/mo',
      actions: '500 actions/mo',
      features: ['Stacks on top of your plan allowance', 'Good for one or two busy estimators', 'Cancel or downgrade anytime'],
      cta: 'Add AI Essentials',
      popular: false,
    },
    {
      name: 'AI Plus',
      price: '$29',
      priceSuffix: '/mo',
      actions: '1,500 actions/mo',
      features: ['Best for a full estimating team', 'Covers most Growth-plan companies', 'Live usage bar with heads-up at 80%'],
      cta: 'Add AI Plus',
      popular: true,
    },
    {
      name: 'AI Max',
      price: '$59',
      priceSuffix: '/mo',
      actions: '5,000 actions/mo',
      features: ['Our highest published tier', 'Built for multi-crew, high-volume shops', 'Priority support on AI issues'],
      cta: 'Add AI Max',
      popular: false,
    },
  ]

  return (
    <Layout
      title="Pricing — Groundwork CRM"
      description="Simple, predictable pricing: a flat monthly base fee per plan, one flat rate for every additional internal user, and a shared company-wide AI allowance. No role-based seat math, no seat minimums."
      path="/pricing"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Pricing</span>
          <h1 style="margin-top: 20px;">Simple pricing for what your company&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">can do.</em></h1>
          <p class="lede">
            Groundwork is priced on two simple axes. A <strong>plan</strong> sets which workspaces your whole
            company can use — reporting, automation, the client portal — and includes a starting allotment of
            internal users (Core 1, Growth 5, Pro 10). Every <strong>additional internal user</strong> beyond that
            is a flat $25/mo, no matter their role. And <strong> Groundwork AI</strong> is a shared, company-wide
            allowance included on every plan — not billed per user. Customer-portal and other external logins are
            always free and never count toward your bill.
          </p>
          <div class="pricing-trust-row">
            <span>
              <Icon name="check-circle" size={15} /> No setup fee, ever
            </span>
            <span>
              <Icon name="check-circle" size={15} /> No seat minimums, ever
            </span>
            <span>
              <Icon name="check-circle" size={15} /> Cancel anytime, no lock-in contract
            </span>
          </div>
          <div class="pricing-ai-strip">
            <span class="pricing-ai-strip-icon">
              <Icon name="bolt" size={16} />
            </span>
            <div class="pricing-ai-strip-copy">
              <strong>Groundwork AI is available on every plan.</strong> Each subscription includes a monthly AI
              allowance, shared across your whole company — not charged per employee. Need more? Add a company-wide
              package anytime. No automatic overages, no hidden token charges.
            </div>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 24px;">
        <div class="wrap">
          <div class="pricing-grid">
            {plans.map((p) => (
              <div class={`pricing-card${p.dark ? ' dark' : ''}`}>
                {p.badge ? <div class="pricing-badge">{p.badge}</div> : <div class="pricing-badge-spacer"></div>}
                <div class="pricing-name">{p.name}</div>
                <div class="pricing-tagline">{p.tagline}</div>

                <div class="pricing-startingat">
                  {p.basePrice === 'Custom' ? (
                    <span class="pricing-startingat-num">Custom</span>
                  ) : (
                    <>
                      <span class="pricing-startingat-num">{p.basePrice}</span>
                      <span class="pricing-startingat-suffix">/mo</span>
                    </>
                  )}
                </div>
                <div class="pricing-ai-allowance">
                  <Icon name="bolt" size={12} /> {p.aiAllowance}
                </div>

                {p.perUserPrice ? (
                  <div class="pricing-seat-table">
                    <div class="pricing-seat-row primary">
                      <span>
                        {p.includedUsers} internal user{p.includedUsers === 1 ? '' : 's'}
                      </span>
                      <span>Included</span>
                    </div>
                    <div class="pricing-seat-row">
                      <span>Each additional user</span>
                      <span>{p.perUserPrice}/mo flat</span>
                    </div>
                    <div class="pricing-seat-footnote">
                      Same flat rate for every role — owner, admin, rep, field, or office. Customer-portal and other
                      external users are free and never count.
                    </div>
                  </div>
                ) : (
                  <div class="pricing-seat-table">
                    <div class="pricing-seat-row primary">
                      <span>Users</span>
                      <span>Built around your locations</span>
                    </div>
                    <div class="pricing-seat-footnote">
                      Need 25+ users or multi-location access? Contact us for custom pricing.
                    </div>
                  </div>
                )}

                <ul class="pricing-features">
                  {p.features.map((f) => (
                    <li>
                      <span class="pricing-feature-check">
                        <Icon name="check" size={14} />
                      </span>{' '}
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="/demo" class={`pricing-cta${p.badge ? ' primary' : ''}`}>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>

          <PricingCalculator />

          <div class="ai-section" id="ai-packages">
            <div class="ai-section-head">
              <span class="eyebrow">Groundwork AI</span>
              <h3>Built-in AI, with a bill you can predict.</h3>
              <p>
                Groundwork AI drafts proposals, quote descriptions, scopes of work, and follow-up emails — the
                writing that eats an estimator's afternoon. It's included on every plan as a shared, company-wide
                allowance, not a per-seat charge. Need more headroom during a busy season? Add a package. There's no
                metered token bill and no automatic overage — when you hit your limit, generation simply pauses until
                you upgrade, connect your own API key, or the month resets.
              </p>
              <div class="ai-trust-strip">
                <span>
                  <Icon name="check-circle" size={14} /> Priced per company, not per user
                </span>
                <span>
                  <Icon name="check-circle" size={14} /> No automatic overage charges
                </span>
                <span>
                  <Icon name="check-circle" size={14} /> Live usage tracking, always visible
                </span>
                <span>
                  <Icon name="check-circle" size={14} /> Change packages anytime
                </span>
              </div>
            </div>

            <div class="ai-package-grid">
              {aiPackages.map((pkg) => (
                <div class={`ai-package-card${pkg.popular ? ' popular' : ''}`}>
                  {pkg.popular ? <div class="ai-package-badge">Most popular</div> : <div class="ai-package-badge-spacer"></div>}
                  <div class="ai-package-name">{pkg.name}</div>
                  <div class="ai-package-price">
                    <span class="ai-package-price-num">{pkg.price}</span>
                    {pkg.priceSuffix && <span class="ai-package-price-suffix">{pkg.priceSuffix}</span>}
                  </div>
                  <div class="ai-package-actions">{pkg.actions}</div>
                  <ul class="ai-package-features">
                    {pkg.features.map((f) => (
                      <li>
                        <Icon name="check" size={13} /> {f}
                      </li>
                    ))}
                  </ul>
                  <a href="/demo" class={`ai-package-cta${pkg.popular ? ' primary' : ''}`}>
                    {pkg.cta}
                  </a>
                </div>
              ))}
            </div>

            <div class="ai-package-cap-note">
              Need more than 5,000 actions a month? <a href="/demo">Ask about a custom allowance</a> — we scope those
              case by case rather than publish a fifth tier that most teams will never touch.
            </div>

            <div class="ai-action-def" id="what-is-an-ai-action">
              <div class="ai-action-def-head">
                <Icon name="bolt" size={16} />
                <h4>What counts as an AI action?</h4>
              </div>
              <div class="ai-action-def-grid">
                <div class="ai-action-def-col ai-action-def-yes">
                  <div class="ai-action-def-col-label">Counts as 1 action</div>
                  <p>
                    A successful AI generation or substantial rewrite of a proposal, a quote description, a scope of
                    work, or a follow-up email.
                  </p>
                </div>
                <div class="ai-action-def-col ai-action-def-no">
                  <div class="ai-action-def-col-label">Counts as 0 actions</div>
                  <p>A failed request, a system error, or viewing a draft you already generated.</p>
                </div>
              </div>
            </div>

            <div class="ai-usage-bar-block">
              <div class="ai-usage-bar-headline">No hidden token charges. No surprise overages.</div>
              <p class="ai-usage-bar-copy">
                Your AI usage bar fills as your company uses its monthly allowance — visible to every admin, in real
                time. There's no metered per-token bill running in the background.
              </p>
              <div class="ai-usage-bar-track">
                <div class="ai-usage-bar-fill" style="width: 100%;">
                  <span class="ai-usage-bar-seg normal" style="width: 79%;"></span>
                  <span class="ai-usage-bar-seg warning" style="width: 20%;"></span>
                  <span class="ai-usage-bar-seg blocked" style="width: 1%;"></span>
                </div>
              </div>
              <div class="ai-usage-bar-legend">
                <span class="ai-usage-bar-legend-item">
                  <span class="ai-usage-bar-dot normal"></span> 0–79% · normal
                </span>
                <span class="ai-usage-bar-legend-item">
                  <span class="ai-usage-bar-dot warning"></span> 80–99% · heads-up
                </span>
                <span class="ai-usage-bar-legend-item">
                  <span class="ai-usage-bar-dot blocked"></span> 100% · paused until upgrade, BYOK, or reset
                </span>
              </div>
            </div>

            <div class="ai-byok-block">
              <div class="ai-byok-copy">
                <div class="ai-byok-eyebrow">Advanced option</div>
                <h5>Already have an OpenAI API account?</h5>
                <p>
                  Connect your own OpenAI API key and Groundwork's AI allowance cap no longer applies — your usage
                  bills directly to your OpenAI account instead. Your CRM subscription fee still applies; this only
                  replaces the Groundwork-metered AI allowance. Available on every paid plan, not just the higher
                  tiers.
                </p>
              </div>
              <a href="/demo" class="ai-byok-cta">
                Learn about connecting your API key <span class="arrow">→</span>
              </a>
            </div>
          </div>

          <div class="pricing-explainer">
            <div class="pricing-explainer-title">Why plans, users, and AI usage?</div>
            <p class="pricing-explainer-intro">
              Groundwork prices on two simple axes, plus a separate AI allowance — each tracking a different thing
              your company actually varies on. No role math, no brackets, no minimums to hit.
            </p>
            <div class="pricing-explainer-cols">
              <div class="pricing-explainer-col">
                <div class="pricing-explainer-col-label">Plans</div>
                <p>
                  Your <strong>plan</strong> (Core, Growth, Pro, Enterprise) sets which workspaces your whole company
                  can use — reporting, automation, the client portal. It's what your business can do, not who's
                  logged in.
                </p>
              </div>
              <div class="pricing-explainer-col">
                <div class="pricing-explainer-col-label">Users</div>
                <p>
                  Every plan includes a starting allotment of <strong>internal users</strong> — Core 1, Growth 5,
                  Pro 10 — and every user beyond that is a flat $25/mo, the same rate for an owner, a rep, or a field
                  crew member. Customer-portal and other external logins are free and never count toward this
                  number.
                </p>
              </div>
              <div class="pricing-explainer-col">
                <div class="pricing-explainer-col-label">AI usage</div>
                <p>
                  Your <strong>AI usage</strong> is shared across the whole company, not billed per user — because how
                  much your team drafts with AI has nothing to do with headcount. Every plan includes an allowance;
                  heavier users add a package instead of paying per employee.
                </p>
              </div>
            </div>
          </div>

          {/* MKT-01 (2026-12-15): competitor price comparisons (Jobber, Housecall Pro,
              JobNimbus, ServiceTitan, Buildertrend) removed — undated, partly from
              third-party estimates, and not approved by Finance/Commerce. */}

          <div class="pricing-faq">
            <div class="pricing-faq-head">Pricing questions</div>
            <div class="faq">
              <FAQItem question="How does per-user pricing work?">
                Every plan includes a starting allotment of internal users in the base fee — Core includes 1,
                Growth includes 5, and Pro includes 10. Every user beyond that allotment is a flat $25/mo — the same
                rate no matter their role or permission level. There's no separate rate for an owner, an admin, a
                rep, a field crew member, or office staff; it's one number to remember.
              </FAQItem>
              <FAQItem question="Do customer-portal or other external users cost anything?">
                No. Client-portal logins (a client checking their work or approving an estimate, for example) don't
                count toward your paid internal-user total. The
                $25/mo additional-user rate only applies to people on your team who log in to run the business,
                once you're past your plan's included allotment.
              </FAQItem>
              <FAQItem question="If every plan charges the same $25/mo per additional user, why does Core cost less than Pro?">
                The per-user rate above your plan's included allotment is identical across Core, Growth, and Pro —
                what changes is how many users are included before that rate kicks in (1 on Core, 5 on Growth, 10
                on Pro), the AI allowance, and the plan contents listed above.
              </FAQItem>
              <FAQItem question="I'm a solo operator with no employees yet — what do I sign up for?">
                Core. It includes your first user — you — in the $259/mo base fee, with no minimums to hit. You pay
                the base fee and nothing else until you add a second internal user. The moment you hire your first
                crew member or estimator, they're just $25/mo more on the same account.
              </FAQItem>
              <FAQItem question="Is Groundwork AI included?" id="faq-ai-included">
                Yes — every plan includes a monthly AI allowance at no extra charge: 100 actions/mo on Core, 250 on
                Growth, 500 on Pro, and a custom allowance on Enterprise. If you need more than your plan includes,
                add an AI package or connect your own AI provider key.
              </FAQItem>
              <FAQItem question="Is AI charged per employee? Are AI packages priced per user?">
                No. Groundwork AI is priced per company, not per user. Your AI allowance and any package you add are
                shared across your whole team — adding a team member doesn't add an AI cost, and your AI cost
                doesn't change based on how many users you have.
              </FAQItem>
              <FAQItem question="What counts as an AI action?">
                A successful AI generation or substantial rewrite of a proposal, a quote description, a scope of
                work, or a follow-up email counts as 1 action. A failed request, a system error, or viewing a draft
                you already generated counts as 0 actions.
              </FAQItem>
              <FAQItem question="What happens when we reach our AI allowance?">
                New AI generations pause until you upgrade your AI package, connect your own API key (BYOK), or your
                monthly allowance resets. Nothing you've already created is affected, and there's no automatic
                overage charge — you decide how to proceed.
              </FAQItem>
              <FAQItem question="Do unused AI actions roll over?">
                No. Your AI allowance resets each month and unused actions don't carry over.
              </FAQItem>
              <FAQItem question="Can we use our own OpenAI API key?">
                Yes. Connecting your own key (BYOK) removes Groundwork's AI allowance cap; your AI usage is billed
                by your AI provider instead. Your CRM subscription fee
                still applies — BYOK replaces the metered AI allowance, not the plan itself.
              </FAQItem>
              <FAQItem question="What if we need 25+ users or multiple locations?">
                Talk to us about Enterprise for custom pricing, a contract and an AI allowance sized to your team.
              </FAQItem>
            </div>
          </div>

          <div style="margin-top: 20px; padding: 40px; background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: var(--r-lg); display: grid; grid-template-columns: 2fr 1fr; gap: 40px; align-items: center;">
            <div>
              <div style="font-family: var(--font-serif); font-size: 30px; font-weight: 500; margin-bottom: 12px;">
                Start with one workflow.
              </div>
              <p style="color: var(--gw-ink-500); font-size: 15px; margin: 0;">
                You don't have to move everything at once. On a walkthrough call we'll agree on the first workflow,
                what data comes over and how we help with the import. Keep your accounting and payroll tools.
              </p>
            </div>
            <a href="/demo" class="btn btn-primary" style="justify-content: center;">
              Book a demo <span class="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <CTABand
        title={<>Get pricing tailored to your team&nbsp;size.</>}
        description="Send us your team makeup and we'll confirm a quote in writing on the walkthrough call."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
