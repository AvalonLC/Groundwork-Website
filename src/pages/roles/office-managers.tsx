import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { PM, PMMain, PMTitleRow, PMCard, PMTask } from '../../components/ProductMock'
import { WithTryItLink } from '../../components/SplitFeature'

export function OfficeManagersPage() {
  const tasks = [
    { title: 'Maya Ellison · Budget Qualified', rep: 'Alex', overdue: '2d overdue' },
    { title: 'Jordan Pike · Discovery', rep: 'Marcus', overdue: '2d overdue' },
    { title: 'M. Fernández · Presentation', rep: 'Marcus', overdue: '4d overdue' },
    { title: 'Rosa Delgado · Agreement', rep: 'Alex', done: true },
    { title: 'Owen Brightwater · Discovery Prep', rep: 'Angela' },
    { title: 'Hannah Marsh · Send Proposal', rep: 'Alex' },
    { title: 'Sam Whitaker · Email', rep: 'Marcus' },
  ]

  return (
    <Layout
      title="For office managers — Groundwork CRM"
      description="The lateral view over sales, ops, and financials that office managers need to keep the business running."
      path="/roles/office-managers"
    >
      <SubpageHero
        eyebrow="Role · Office Manager"
        title={<>Every follow-up. Every file. Every&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">invoice.</em></>}
        lede="Office managers keep the machine running. Groundwork gives them a view across every deal, job and invoice, plus the follow-ups and reminders to keep sales moving, chase payments and clean up loose ends."
        primaryLabel="Book an office demo"
        secondaryHref="/roles"
        secondaryLabel="See all roles"
      />

      <section class="section">
        <div class="wrap split">
          <div class="split-content">
            <span class="eyebrow">The lateral view</span>
            <h2 style="margin-top: 20px;">See what every rep, every crew, every client is doing.</h2>
            <p class="lede">
              The office manager role sees across the team, with permissions enforced on the server. That means they
              can jump into any deal, coordinate any handoff and unstick anything that's stuck.
            </p>
            <SplitList
              items={[
                { num: '→', title: 'Cross-team pipeline', body: 'Every lead, every rep, every stage you define.' },
                { num: '→', title: 'Follow-up queue', body: 'Tasks and reminders that are due and overdue across the team.' },
                { num: '→', title: 'Invoices', body: 'Create and email invoices from jobs, and record check or cash payments.' },
                { num: '→', title: 'Internal automations', body: 'Create tasks, reminders and team notifications from events. Nothing goes to a customer automatically.' },
                { num: '→', title: 'Timesheet approval', body: 'Review crew time clocked against each job and approve it in batches.' },
                { num: '→', title: 'Activity history', body: 'Key changes such as estimate edits and permission changes are recorded.' },
              ]}
            />
          </div>
          <WithTryItLink panel="leads" label="Try the intake queue yourself">
          <PM minHeight={460} shadow="var(--shadow-lg)">
            <PMMain>
              <PMTitleRow title="All Follow-Ups" sub="OFFICE · 6 REPS · SAMPLE DATA" />
              <PMCard heading="This Week" chip="28 total · 5 overdue">
                {tasks.map((t) => (
                  <PMTask
                    title={t.title}
                    overdue={!!t.overdue}
                    done={t.done}
                    tags={[
                      { label: t.rep, variant: 'name' },
                      ...(t.overdue ? [{ label: t.overdue, variant: 'overdue' }] : []),
                    ]}
                  />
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
          { href: '/product/financial', title: 'Financial', desc: 'The invoicing workspace.' },
          { href: '/product/admin', title: 'Admin', desc: 'Roles, permissions and settings.' },
          { href: '/roles', title: 'All roles', desc: 'See how the team fits together.' },
        ]}
      />

      <CTABand
        title={<>Give your office team the tool they actually&nbsp;need.</>}
        description="Book a walkthrough — we'll show you the office view across the team."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
