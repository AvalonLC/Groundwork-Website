import { Layout } from '../components/Layout'
import { CTABand, FAQItem } from '../components/Blocks'
import { Icon } from '../components/Icon'
import { PricingCalculator } from '../components/PricingCalculator'
import { PRICING_PUBLISHED } from '../lib/pricing'

// Owner direction (2026-12-15): no approved canonical pricing exists, and the
// site's figures conflict with the product's internal catalog (see
// docs/pricing-decision.md). Production shows no prices. The draft plan cards
// and calculator render only on preview hosts (testMode), under a banner, for
// internal review. AI drafting is in development and is not part of any plan.

type DraftPlan = {
  name: string
  tagline: string
  basePrice: string
  includedUsers?: number
  perUserPrice?: string
  dark: boolean
  badge?: string
  features: string[]
}

const DRAFT_PLANS: DraftPlan[] = [
  {
    name: 'Core',
    tagline: 'One crew, one office. Everything you need to stop running the business out of a spreadsheet.',
    basePrice: '$259',
    includedUsers: 1,
    perUserPrice: '$25',
    dark: false,
    features: [
      'Pipeline, Leads, Clients & Properties',
      'Estimates & proposals',
      'Email & templates',
      'Schedule Board & Dispatch',
      'Work Orders & Time Tracker',
      'Invoices & payment recording',
      'Field Mode (mobile) & After Action Reports',
    ],
  },
  {
    name: 'Growth',
    tagline: 'Multi-crew operations that want dashboards and job costing.',
    basePrice: '$359',
    includedUsers: 5,
    perUserPrice: '$25',
    dark: true,
    badge: 'Draft',
    features: [
      'Everything in Core',
      'Command Center & Money dashboard',
      'Rates & Overhead — burdened labor & equipment costing',
      'Recurring services & asset / maintenance tracking',
      'Statement & QuickBooks file uploads',
      'Approval queue',
      'In-product Academy training',
    ],
  },
  {
    name: 'Pro',
    tagline: 'Established operators who want automations, activity history and a client-facing portal.',
    basePrice: '$459',
    includedUsers: 10,
    perUserPrice: '$25',
    dark: false,
    features: [
      'Everything in Growth',
      'Internal automations (tasks, reminders, notifications)',
      'Activity history',
      'Client Portal — invite, activity log, preview as client',
      'Coach view — flags deals going quiet',
      'System config, custom templates & AAR question builder',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'Larger and multi-location companies that need custom pricing and a contract.',
    basePrice: 'Custom',
    dark: false,
    features: ['Everything in Pro', 'Custom pricing across locations', 'Custom contract'],
  },
]

const COVER = [
  { title: 'What you run today', body: 'Your trade, crews, office team and the tools you use now, so we can see what Groundwork would replace and what it should leave alone.' },
  { title: 'Who needs access', body: 'How many people work in the office and in the field, and which parts of Groundwork each of them would use.' },
  { title: 'What comes over', body: 'Which customer, job and estimate records you want to move, and how we help with the import.' },
]

export function PricingPage({ testMode = false }: { testMode?: boolean }) {
  const showDraft = testMode && !PRICING_PUBLISHED
  return (
    <Layout
      title="Pricing — Groundwork CRM"
      description="Groundwork pricing isn’t published yet. We’re onboarding early customers one at a time and set pricing with you on a walkthrough call."
      path="/pricing"
      pricingDraft={showDraft}
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Pricing</span>
          <h1 style="margin-top: 20px;">Pricing is set with you, on a&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">walkthrough call.</em></h1>
          <p class="lede">
            Groundwork pricing isn’t published yet. We’re onboarding early customers one at a time, and we agree
            pricing with each company once we understand its team, its trade and what it wants to move over. When
            pricing is final, it will be published on this page.
          </p>
          <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 28px;">
            <a href="/demo" class="btn btn-primary">
              Book a walkthrough <span class="arrow">→</span>
            </a>
            <a href="/contact" class="btn btn-secondary">
              Contact us about pricing
            </a>
          </div>
          <p style="margin-top: 16px; color: var(--gw-ink-500); font-size: 14px;">
            Prefer email? Write to <a href="mailto:contact@groundwork-crm.com">contact@groundwork-crm.com</a>.
          </p>
          <p class="fc-pricing-note">
            <strong>Founding access — apply for pricing.</strong> Service businesses joining as one of our first 20
            customers get white-glove migration, direct founder support and preferred early pricing.{' '}
            <a href="/founding-customers">About the Founding Customer programme</a>
          </p>
        </div>
      </section>

      <section class="section" style="padding-top: 24px;">
        <div class="wrap">
          <div class="pricing-explainer">
            <div class="pricing-explainer-title">What we’ll cover on the call</div>
            <p class="pricing-explainer-intro">
              A walkthrough is about 30 minutes. We show you the product on sample data and talk through these three
              things, then follow up with pricing in writing.
            </p>
            <div class="pricing-explainer-cols">
              {COVER.map((c) => (
                <div class="pricing-explainer-col">
                  <div class="pricing-explainer-col-label">{c.title}</div>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
          </div>

          {showDraft ? <DraftPricing /> : null}

          <div class="pricing-faq">
            <div class="pricing-faq-head">Pricing questions</div>
            <div class="faq">
              <FAQItem question="Why isn’t pricing published?">
                We’re onboarding early customers one at a time and haven’t finalised list pricing. Rather than publish
                numbers that might change, we set pricing with you on a walkthrough call and confirm it in writing.
              </FAQItem>
              <FAQItem question="Is there a free trial?">
                No free trial is advertised. You can click through a sample workspace with fictional data at{' '}
                <a href="/explore">/explore</a>, or book a walkthrough to see the product with someone from Groundwork.
              </FAQItem>
              <FAQItem question="Is AI drafting included?" id="faq-ai-included">
                Not today. AI drafting and chat are in development. They are not sold, priced or included in any plan.
                The rule-based assistant features that are available now are described on the{' '}
                <a href="/products/ai">Groundwork AI page</a>, with their status.
              </FAQItem>
              <FAQItem question="Do we have to move everything at once?">
                No. Most companies start with one workflow, such as the pipeline or the schedule, and keep their
                accounting and payroll tools. We agree the first workflow on the walkthrough call.
              </FAQItem>
              <FAQItem question="Who do I contact about billing?">
                For pricing questions before you sign up, use <a href="mailto:contact@groundwork-crm.com">contact@groundwork-crm.com</a>.
                Existing customers can reach <a href="mailto:billing@groundwork-crm.com">billing@groundwork-crm.com</a>.
              </FAQItem>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={<>Talk to us about pricing for your&nbsp;team.</>}
        description="Tell us about your team and your trade on a walkthrough call. We’ll follow up with pricing in writing."
        secondaryHref="/contact"
        secondaryLabel="Contact us"
      />
    </Layout>
  )
}

// Preview hosts only. Draft figures from the previous public pricing page,
// kept so reviewers can compare them with the product catalog. Not an offer.
function DraftPricing() {
  return (
    <div class="pricing-draft" data-pricing-draft style="margin: 40px 0;">
      <div class="v2-preview-ribbon" role="note" style="border-radius: var(--r-md);">
        Test mode · unpublished draft figures for internal review · not an offer, not approved, never shown on
        groundwork-crm.info
      </div>
      <div class="pricing-grid" style="margin-top: 20px;">
        {DRAFT_PLANS.map((p) => (
          <div class={`pricing-card${p.dark ? ' dark' : ''}`}>
            {p.badge ? <div class="pricing-badge">{p.badge}</div> : <div class="pricing-badge-spacer"></div>}
            <div class="pricing-name">{p.name}</div>
            <div class="pricing-tagline">{p.tagline}</div>
            <div class="pricing-startingat">
              <span class="pricing-startingat-num">{p.basePrice}</span>
              {p.basePrice === 'Custom' ? null : <span class="pricing-startingat-suffix">/mo (draft)</span>}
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
                  <span>{p.perUserPrice}/mo</span>
                </div>
              </div>
            ) : null}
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
          </div>
        ))}
      </div>
      <PricingCalculator />
    </div>
  )
}
