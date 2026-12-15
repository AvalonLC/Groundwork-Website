import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { PM, PMMain, PMTitleRow, PMStats, PMCard, PMTask } from '../../components/ProductMock'
import { WithTryItLink } from '../../components/SplitFeature'

export function SalesRepsPage() {
  const checklist = [
    'Review all open opportunities and follow-up dates',
    'Identify the top 3 priorities for today',
    'Check for any overdue follow-ups (7+ days no contact)',
    'Confirm all scheduled calls, site walks, meetings',
    'Review any outstanding proposals awaiting decision',
    'Prepare for any discovery calls scheduled today',
    'Update the pipeline after any calls or site visits',
    'Log all activity, notes, and next steps in the system',
  ]

  return (
    <Layout
      title="For sales reps — Groundwork CRM"
      description="Work your pipeline, not your inbox. The workspace built for reps."
      path="/roles/sales-reps"
    >
      <SubpageHero
        eyebrow="Role · Sales Rep"
        title={<>Work your pipeline. Not your&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">inbox.</em></>}
        lede="Sales reps get their own home screen, leads sorted by stage, follow-up tasks that show what is due today, and estimates built from your price list."
        primaryLabel="Book a sales-rep demo"
        secondaryHref="/roles"
        secondaryLabel="See all roles"
      />

      <section class="section">
        <div class="wrap split">
          <div class="split-content">
            <span class="eyebrow">A rep's day, structured</span>
            <h2 style="margin-top: 20px;">The ritual reps actually follow.</h2>
            <p class="lede">
              Every morning: open your home screen, work what is overdue, work what is due today, log
              activity. Every deal you touch moves the pipeline forward.
            </p>
            <SplitList
              items={[
                { num: '→', title: 'Due and overdue, first', body: 'Tasks and follow-up reminders so you see what is due and overdue today.' },
                { num: '→', title: 'One record per client', body: 'Client, property and every conversation on one record before the call.' },
                { num: '→', title: 'Your own pipeline stages', body: 'Move opportunities through the stages your company uses.' },
                { num: '→', title: 'Estimates & proposals', body: 'Build from your price list, email from the lead, and let the client approve online.' },
                { num: '→', title: 'Groundwork AI', body: 'Rule-based suggestions and a coach view that flags deals going quiet. AI drafting of follow-ups is in development.' },
              ]}
            />
          </div>
          <WithTryItLink panel="command" label="Try Command Center yourself">
          <PM minHeight={460} shadow="var(--shadow-lg)">
            <PMMain>
              <PMTitleRow title="My Day" sub="SALES REP · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Open', value: '21' },
                  { label: 'Proposals', value: '4' },
                  { label: 'Overdue', value: '3', variant: 'overdue' },
                  { label: 'Sold WTD', value: '$42k', variant: 'sold' },
                ]}
              />
              <PMCard heading="Today's Tasks" chip="0/8 · 0% done">
                {checklist.map((title) => (
                  <PMTask title={title} />
                ))}
              </PMCard>
            </PMMain>
          </PM>
          </WithTryItLink>
        </div>
      </section>

      <RelatedCards
        items={[
          { href: '/product/my-day', title: 'My Day', desc: 'The daily starting view.' },
          { href: '/product/sales', title: 'Sales module', desc: 'Pipeline, leads, follow-ups.' },
          { href: '/features', title: 'All features', desc: 'The full capability list.' },
          { href: '/roles', title: 'All roles', desc: 'See how the team fits together.' },
        ]}
      />

      <CTABand
        title={<>Give your reps a queue they can actually&nbsp;work.</>}
        description="Book a walkthrough — we'll go through a rep's day using sample data."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
