import { Layout } from '../components/Layout'
import { CTABand, SectionHead } from '../components/Blocks'

export function AboutPage() {
  const principles = [
    {
      title: 'Grounded, not clever',
      body: 'If a feature does not help an owner, an office manager, a rep, a foreman, or a laborer do their actual job — it does not ship.',
    },
    {
      title: 'Configured, not templated',
      body: 'Every business is different. Groundwork adapts to yours during onboarding, not the other way around.',
    },
    {
      title: 'Office and field, together',
      body: 'The gap between office and truck is where money leaks. Groundwork closes it.',
    },
    {
      title: 'Start where it helps',
      body: 'Begin with one workflow — sales, scheduling, or job costing — and keep the accounting and payroll tools you already trust.',
    },
    {
      title: 'Honest',
      body: 'No manufactured urgency. No dark patterns. If Groundwork is not right for you, we will say so.',
    },
  ]

  return (
    <Layout title="About — Groundwork CRM" description="Why Groundwork exists — and who built it." path="/about">
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">About</span>
          <h1 style="margin-top: 20px;">
            Practical software, built for real&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">operators.</em>
          </h1>
          <p class="lede">
            Groundwork is built alongside a working service company. Screens, defaults and stages are shaped by the
            actual work of selling, scheduling and running crews.
          </p>
        </div>
      </section>

      <section class="section" style="padding-top: 40px;">
        <div class="wrap">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start;">
            <div>
              <span class="eyebrow">The why</span>
              <h2 style="margin-top: 20px;">Service businesses deserve better tools.</h2>
              <p class="lede" style="margin-top: 20px;">
                The market gave service operators a choice: generic CRMs (Salesforce, HubSpot) that treat every
                business the same, or industry-specific tools that peaked in 2015 and never modernized. Neither
                works.
              </p>
              <p style="color: var(--gw-ink-700); font-size: 15.5px; margin-top: 16px;">
                Groundwork grew out of the day-to-day work of running a landscape and outdoor-services company: the
                follow-ups, the crew schedules, the job costs. It is built and used in that business first, then
                shaped for other service trades.
              </p>
            </div>
            <div>
              <span class="eyebrow">Principles</span>
              <ul style="list-style: none; padding: 0; margin: 20px 0 0;">
                {principles.map((p) => (
                  <li style="padding: 18px 0; border-bottom: 1px solid var(--gw-cream-300);">
                    <div style="font-weight: 600; color: var(--gw-ink-900); margin-bottom: 4px;">{p.title}</div>
                    <div style="font-size: 14px; color: var(--gw-ink-500);">{p.body}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={<>Come see what&nbsp;we've built.</>}
        description="A specialist will walk you through the workspace. Then you decide."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
