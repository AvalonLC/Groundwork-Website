import { Layout } from '../../components/Layout'
import { CTABand } from '../../components/Blocks'
import { TrackCard } from '../../components/Academy'

export function AcademyHubPage() {
  return (
    <Layout
      title="Groundwork Academy — Groundwork CRM"
      description="Four free training tracks on the Groundwork website — Sales Academy, Estimating 101, Financial Literacy, and the CRM Guide."
      path="/academy"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Groundwork Academy</span>
          <h1 style="margin-top: 20px;">
            Training for the people who&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">run the work.</em>
          </h1>
          <p class="lede">
            Groundwork Academy on this website isn't a PDF nobody reads or a one-time onboarding call. It's four
            free tracks — Sales Academy, Estimating 101, Financial Literacy, and the CRM Guide — with lesson notes
            and phase checklists. It is separate from the short training modules inside the product, where
            progress is saved in the browser for now.
          </p>
        </div>
      </section>

      <section class="section" style="padding-top: 20px;">
        <div class="wrap">
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
            <TrackCard
              href="/academy/sales"
              icon="graduation-cap"
              label="For sales & estimating reps"
              title="Sales Academy"
              desc="Learn consultative selling and close more of the right deals, in three phases from foundations to mastery."
              meta="9 modules · 3 training phases"
            />
            <TrackCard
              href="/academy/estimating-101"
              icon="ruler"
              label="For anyone who builds a price"
              title="Estimating 101"
              desc="How to scope a site walk, price materials and labor honestly, and present an estimate that closes at the right margin."
              meta="6 lessons · scope, pricing, margin"
            />
            <TrackCard
              href="/academy/financial-literacy"
              icon="dollar"
              label="For owners & office managers"
              title="Financial Literacy"
              desc="Read and use financial data with confidence — P&L, gross vs. net margin, cash flow, and budget vs. actual."
              meta="5 lessons · P&L, cash flow, budget vs actual"
            />
            <TrackCard
              href="/academy/crm-guide"
              icon="clipboard"
              label="For every new hire"
              title="CRM Guide"
              desc="Walkthroughs of every major section of Groundwork, to help a new hire find their way around."
              meta="7 modules · navigation, workflows, best practices"
            />
          </div>
        </div>
      </section>

      <section class="section" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);">
        <div class="wrap">
          <div style="max-width: 720px; margin-bottom: 40px;">
            <span class="eyebrow">How to use it</span>
            <h2 style="margin-top: 20px;">Training that matches how the work happens.</h2>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
            {[
              { title: 'Phases, not a pile of videos', body: 'Each track is broken into short lessons and phases, so a new hire knows what to learn first and what comes next.' },
              { title: 'Practical, not generic', body: 'Sales Academy uses an example service-business playbook. Swap in your own pipeline stages when you train your team.' },
              { title: 'Pick by role', body: 'New sales hires start with Sales Academy. New estimators take Estimating 101. Everyone can use the CRM Guide.' },
            ].map((c) => (
              <div style="background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: 12px; padding: 26px 28px;">
                <div style="font-family: var(--font-serif); font-size: 18px; font-weight: 500; color: var(--gw-ink-900); margin-bottom: 8px;">{c.title}</div>
                <div style="font-size: 13.5px; color: var(--gw-ink-500);">{c.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={<>See how Groundwork fits <em>your</em> pipeline.</>}
        description="Book a walkthrough call and we'll go through setting up your own pipeline stages."
        secondaryHref="/resources"
        secondaryLabel="Back to resources"
      />
    </Layout>
  )
}
