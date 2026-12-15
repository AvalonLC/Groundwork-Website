import { Layout } from '../../components/Layout'
import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { CTABand, SectionHead, StatusBadge } from '../../components/Blocks'
import { MockFrame } from '../../components/SplitFeature'
import { PMMain, PMTitleRow } from '../../components/ProductMock'
import { claim } from '../../data/claims'

// /products/ai: Groundwork AI (MKT-04: "AI page: actual capabilities and
// limits"). Rule-based suggestions and the coach work today without an AI
// model. Generated text and chat are in development until production
// generation is verified (Groundwork-crm #982).

const SUGGESTIONS = [
  { kind: 'Overdue follow-up', who: 'Maya Ellison', detail: 'Patio refresh · due 2 days ago' },
  { kind: 'Estimate unanswered', who: 'Owen Brightwater', detail: 'Sent 9 days ago · $9,800' },
  { kind: 'Lead going quiet', who: 'Rosa Delgado', detail: 'No activity for 14 days' },
]

export function AIPage() {
  const rules = claim('ai_rules')
  const gen = claim('ai_generation')

  return (
    <Layout
      title="Groundwork AI: suggestions, coach and drafting | Groundwork"
      description="What Groundwork AI does today, from your own records, and what is still being verified. AI only drafts: a person confirms before anything is sent."
      path="/products/ai"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Groundwork AI</span>
          <h1 style="margin-top: 20px;">
            Help that starts from <em>your own records.</em>
          </h1>
          <p class="lede">
            Groundwork AI points out what needs attention: the overdue follow-up, the estimate nobody answered, the deal
            going quiet. It works from your CRM data, and it never sends anything to a customer on its own.
          </p>
          <div class="hero-ctas" style="margin-top: 32px;">
            <Button href="/explore" variant="primary" arrow>
              Explore the demo
            </Button>
            <Button href="/demo" variant="secondary">
              Book a walkthrough
            </Button>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 24px;">
        <div class="wrap split">
          <div>
            <span class="eyebrow">Available today</span>
            <h2 style="margin-top: 20px;">Suggestions and a coach, no AI model needed.</h2>
            <p class="lede" style="margin-bottom: 24px;">{rules.copy}</p>
            <ul class="v2-checks">
              <li>Needs attention: overdue follow-ups, stale leads, unanswered estimates and, for managers, overdue invoices.</li>
              <li>Coach view for managers: flags stalled deals, stale leads and unanswered estimates.</li>
              <li>Setup checklist for owners and admins, so new workspaces don’t miss a step.</li>
              <li>If a check fails, it says so. It never shows “all clear” on a check that didn’t run.</li>
            </ul>
          </div>
          <MockFrame minHeight={320}>
            <PMMain>
              <PMTitleRow title="Needs attention" sub="GROUNDWORK AI · SAMPLE DATA" />
              {SUGGESTIONS.map((s, i) => (
                <div class="v2-cost-row" style={i === SUGGESTIONS.length - 1 ? 'border-bottom: 0;' : ''}>
                  <span>
                    <strong style="display:block; color: var(--gw-ink-900);">{s.who}</strong>
                    <span style="color: var(--gw-ink-500);">
                      {s.kind} · {s.detail}
                    </span>
                  </span>
                  <span style="color: var(--gw-green-600); font-weight: 600;">Open</span>
                </div>
              ))}
            </PMMain>
          </MockFrame>
        </div>
      </section>

      <section class="section v2-band">
        <div class="wrap">
          <SectionHead
            eyebrow="In development"
            title="Drafting and chat, once they’re verified."
            lede="These features are built. We'll mark them available only once they work reliably for customers in production."
          />
          <div class="v2-integrations">
            <div class="v2-int">
              <div class="v2-int-head">
                <strong>{gen.name}</strong>
                <StatusBadge state={gen.state} label="In development" />
              </div>
              <p>{gen.copy}</p>
              {gen.prerequisites && <p class="v2-int-pre">{gen.prerequisites}</p>}
            </div>
            <div class="v2-int">
              <div class="v2-int-head">
                <strong>Ask about your pipeline</strong>
                <StatusBadge state="in_development" label="In development" />
              </div>
              <p>Questions about your own records, answered inside Groundwork. It only reads your own company’s records.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <SectionHead
            eyebrow="How we build AI"
            title="Assisted, not automated."
            lede="The rules every Groundwork AI feature follows."
          />
          <ul class="v2-onboard v2-onboard-3">
            {[
              { icon: 'user', title: 'A person confirms', body: 'AI can draft text. Nothing goes to a customer until someone on your team reviews and sends it.' },
              { icon: 'lock', title: 'Your data, your company', body: 'AI features only read your own company’s records.' },
              { icon: 'eye', title: 'Honest about failures', body: 'When a check fails or AI is off for your company, Groundwork says so instead of guessing.' },
            ].map((r) => (
              <li>
                <span class="v2-onboard-n" style="background: var(--gw-green-050); color: var(--gw-forest-700);">
                  <Icon name={r.icon} size={16} />
                </span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p class="v2-footnote">
            Plans include a company-wide monthly AI allowance for drafting, shown on the{' '}
            <a href="/pricing">pricing page</a>. Suggestions and the coach don’t use the allowance.
          </p>
        </div>
      </section>

      <CTABand
        eyebrow="Book a walkthrough"
        title={<>See what needs attention <em>in your pipeline.</em></>}
        description="We'll walk through Groundwork AI's suggestions and coach view on sample data, and how they'd read your own records."
        primaryLabel="Book a walkthrough"
        secondaryHref="/products"
        secondaryLabel="All products"
      />
    </Layout>
  )
}
