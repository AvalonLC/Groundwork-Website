import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { SplitContent, MockFrame, MockFrameWithLink } from '../../components/SplitFeature'
import { PMCard, PMMain, PMStats, PMTask, PMTitleRow, PMSectionLabel } from '../../components/ProductMock'

export function MyDayPage() {
  return (
    <Layout
      title="My Day — Groundwork CRM"
      description="The start-of-day view your office and sales team opens first."
      path="/product/my-day"
    >
      <SubpageHero
        eyebrow="Product · My Day"
        title={<>The first thing your team opens every&nbsp;morning.</>}
        lede="My Day is a start-of-day view for office and sales users: what is overdue, due today and coming up, with no reports to run. Foremen and crews start on Field Mode instead."
        secondaryHref="/product"
        secondaryLabel="See other modules"
      />

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="The ritual"
            title="A structured start to every workday."
            lede="Reps do not have to remember what to do first. Owners do not have to hunt down status. Foremen do not have to text the office for direction. My Day puts the queue that matters today at the top."
          >
            <SplitList
              items={[
                { num: '→', title: 'Tasks and follow-ups by urgency', body: 'Overdue first, then today, then upcoming.' },
                { num: '→', title: 'Suggestions from your own data', body: 'Rule-based suggestions flag overdue follow-ups, stale leads and unanswered estimates.' },
                { num: '→', title: 'Pipeline at a glance', body: 'Open deals, proposals out and what has sold.' },
                { num: '→', title: 'A home screen for each role', body: 'Owners and office staff get the Command Center. Foremen and crews get Field Mode.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="command" label="Try Command Center yourself">
            <PMMain>
              <PMTitleRow title="Today" sub="ALEX · TODAY · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Open', value: '6' },
                  { label: 'Proposals', value: '4' },
                  { label: 'Overdue', value: '2', variant: 'overdue' },
                  { label: 'Sold', value: '3', variant: 'sold' },
                ]}
              />
              <PMCard heading="My Tasks" chip="2 overdue">
                <PMSectionLabel label="Overdue (2)" />
                <PMTask title="Follow up with Maya Ellison" overdue tags={[{ label: 'Follow-Up', variant: 'follow' }, { label: 'Jul 6', variant: 'overdue' }]} />
                <PMTask title="Follow up with Jordan Pike" overdue tags={[{ label: 'Follow-Up', variant: 'follow' }, { label: 'Jul 6', variant: 'overdue' }]} />
                <PMSectionLabel label="Upcoming" upcoming />
                <PMTask title="Rosa Delgado follow-up" done tags={[{ label: 'Alex', variant: 'name' }]} />
                <PMTask title="Post Site Visit Email" tags={[{ label: 'Email', variant: 'email' }]} />
                <PMTask title="Owen Brightwater discovery" />
              </PMCard>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <section class="section" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);">
        <div class="wrap">
          <div class="section-head" style="text-align: center; margin: 0 auto 56px; max-width: 760px;">
            <span class="eyebrow" style="justify-content: center;">Same data, five lenses</span>
            <h2 style="margin-top: 20px;">Each role gets its own start screen.</h2>
            <p class="lede" style="margin: 20px auto 0;">
              The underlying data is the same. The lens is not. Owners see pipeline and money. Reps see their queue.
              Foremen and crews see today's work orders.
            </p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px;">
            {[
              { href: '/roles/owners', title: 'Owner', desc: 'Command Center: pipeline, operations and business performance.' },
              { href: '/roles/office-managers', title: 'Office manager', desc: 'Team follow-ups and invoices to send.' },
              { href: '/roles/sales-reps', title: 'Sales rep', desc: 'Their own leads, tasks and follow-ups.' },
              { href: '/roles/foremen', title: 'Foreman', desc: 'Field Mode: work orders, scope, time clock, end-of-day report.' },
              { href: '/roles/laborers', title: 'Laborer', desc: 'Today\'s assigned work and the time clock. No prices.' },
            ].map((r) => (
              <a href={r.href} style="text-decoration: none; background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: 12px; padding: 20px; display: block;">
                <div style="font-family: var(--font-serif); font-size: 18px; font-weight: 500; color: var(--gw-ink-900); margin-bottom: 6px;">{r.title}</div>
                <div style="font-size: 13px; color: var(--gw-ink-500);">{r.desc}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <RelatedCards
        heading="Explore related modules"
        items={[
          { href: '/product/sales', title: 'Sales', desc: 'Pipeline, leads, follow-ups, estimates.' },
          { href: '/product/operations', title: 'Operations', desc: 'Schedule, dispatch, work orders, time.' },
          { href: '/product/admin', title: 'Admin', desc: 'Roles, permissions, activity history.' },
          { href: '/features', title: 'All features', desc: 'The full capability list.' },
        ]}
      />

      <CTABand
        title={<>See My Day tuned to <em>your</em> role.</>}
        description="Owner, office, sales, foreman, or crew — we will show you the exact view your team gets."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
