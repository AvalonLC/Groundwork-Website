import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { PM, PMMain, PMTitleRow, PMStats, PMStatRow, PMCard, PMTask } from '../../components/ProductMock'
import { WithTryItLink, SplitContent, MockFrameWithLink } from '../../components/SplitFeature'

export function OwnersPage() {
  const stageBars = [
    { label: 'Intake', height: 40, color: 'var(--gw-forest-600)' },
    { label: 'Agreement', height: 72, color: 'var(--gw-forest-600)' },
    { label: 'Discovery', height: 55, color: 'var(--gw-forest-600)' },
    { label: 'Budget', height: 88, color: 'var(--gw-green-500)' },
    { label: 'Decision', height: 45, color: 'var(--gw-forest-600)' },
    { label: 'Present', height: 30, color: 'var(--gw-forest-600)' },
    { label: 'Won', height: 22, color: 'var(--gw-clay-500)' },
  ]

  return (
    <Layout
      title="For owners — Groundwork CRM"
      description="Clarity, not spreadsheets. Owners see pipeline, jobs, invoices and job costs in one place."
      path="/roles/owners"
    >
      <SubpageHero
        eyebrow="Role · Owner"
        title={<>Clarity, not&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">spreadsheets.</em></>}
        lede="Owners open Groundwork and see the state of the business: pipeline, open invoices, jobs and team activity. Less piecing it together from three tools and a phone call."
        primaryLabel="Book an owner demo"
        secondaryHref="/roles"
        secondaryLabel="See all roles"
      />

      <section class="section">
        <div class="wrap split">
          <div class="split-content">
            <span class="eyebrow">Your morning</span>
            <h2 style="margin-top: 20px;">What owners see when they log in.</h2>
            <p class="lede">
              Command Center dashboards for pipeline, operations and business performance, filtered by what
              each role is allowed to see. That's the morning.
            </p>
            <SplitList
              items={[
                { num: '→', title: 'Pipeline', body: 'Opportunities by stage, open proposals and deals going quiet.' },
                { num: '→', title: 'Invoices', body: 'What is outstanding and past due, from the invoices you send.' },
                { num: '→', title: 'Operations', body: 'Jobs scheduled, work orders in progress and crew capacity.' },
                { num: '→', title: 'Job costing', body: 'What each job cost in labor, equipment and overhead, once your rates are entered.' },
                { num: '→', title: 'Full access', body: 'The owner role sees every screen; other roles see only what you allow.' },
              ]}
            />
          </div>
          <WithTryItLink panel="pipeline" label="Try the pipeline yourself">
          <PM minHeight={460} shadow="var(--shadow-lg)">
            <PMMain>
              <PMTitleRow title="Business Pulse" sub="OWNER · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Pipeline Value', value: '$482k' },
                  { label: 'Close Rate', value: '38%' },
                  { label: 'Sold MTD', value: '$186k', variant: 'sold' },
                  { label: 'At Risk', value: '4', variant: 'overdue' },
                ]}
              />
              <PMCard heading="Pipeline by Stage">
                <div style="display: flex; align-items: flex-end; gap: 14px; height: 120px; padding: 12px 0;">
                  {stageBars.map((s) => (
                    <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:6px;">
                      <div style={`width: 100%; height: ${s.height}%; background: ${s.color}; border-radius: 4px 4px 0 0;`}></div>
                      <span style="font-size: 10px; color: var(--gw-ink-500);">{s.label}</span>
                    </div>
                  ))}
                </div>
              </PMCard>
            </PMMain>
          </PM>
          </WithTryItLink>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <WithTryItLink panel="money" label="Try Money Loop yourself">
          <PM minHeight={460} shadow="var(--shadow-lg)">
            <PMMain>
              <PMTitleRow title="Financial Snapshot" sub="OWNER · THIS MONTH · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Outstanding', value: '$48.2k' },
                  { label: 'Invoiced MTD', value: '$96.4k', variant: 'sold' },
                  { label: 'Paid MTD', value: '$82.0k' },
                  { label: 'Past Due 30+', value: '$8.1k', variant: 'overdue' },
                ]}
              />
              <PMCard heading="At-risk deals">
                <PMTask title="Maya Ellison · $58k · No contact 7 days" overdue />
                <PMTask title="Jordan Pike · $18k · Missed follow-up" overdue />
                <PMTask title="M. Fernández · $46k · Stalled at Presentation" overdue />
                <PMTask title="D. Patel change order · Awaiting approval" />
              </PMCard>
            </PMMain>
          </PM>
          </WithTryItLink>
          <div class="split-content">
            <span class="eyebrow">The questions Groundwork answers for you</span>
            <h2 style="margin-top: 20px;">The ones you used to have to ask three people.</h2>
            <p class="lede">
              Groundwork exists to shorten the distance between "I want to know" and "I know." These are the
              questions an owner asks before their first coffee.
            </p>
              <SplitList
                items={[
                  { num: '→', title: 'How is the month going?', body: 'Command Center shows pipeline and sold work for the period.' },
                  { num: '→', title: 'Are we pricing jobs right?', body: 'Job costing shows labor, equipment and overhead per job, with a confidence label on every number.' },
                  { num: '→', title: "Who's behind?", body: 'The Groundwork AI coach view flags deals that have gone quiet. It is rule-based and works without an AI model.' },
                  { num: '→', title: "Who owes us?", body: 'Outstanding and past-due invoices by client.' },
                  { num: '→', title: "Who's clocked in?", body: 'Crews clock in and out against the job; you approve timesheets in batches.' },
                ]}
              />
          </div>
        </div>
      </section>

      <section class="section" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);">
        <div class="wrap split">
          <SplitContent
            eyebrow="Reports & Analytics"
            title="The trend line behind the snapshot."
            lede="The dashboard tells you where things stand today. Reports show whether that's getting better: sold work over time, who's closing, and how full each crew's week is."
          >
            <SplitList
              items={[
                { num: '→', title: 'Sales trend', body: 'Sold work by month, without a spreadsheet.' },
                { num: '→', title: 'Rep leaderboard', body: 'Who is actually closing this quarter, ranked by dollars sold.' },
                { num: '→', title: 'Crew capacity', body: 'How full each crew\'s week is on the schedule board.' },
                { num: '→', title: 'Same numbers as everywhere else', body: 'Pulled from the pipeline and schedule, not a separate export.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="reports" label="Try Reports & Analytics yourself">
            <PMMain>
              <PMTitleRow title="Reports & Analytics" sub="LAST 6 MONTHS · SAMPLE DATA" />
              <PMStatRow columns={2} stats={[
                { label: 'Revenue (6mo)', value: '$612k', trend: { direction: 'up', label: '18% vs prior 6mo' } },
                { label: 'Close Rate', value: '58%', trend: { direction: 'up', label: '4pt vs prior 6mo' } },
              ]} />
              <PMCard heading="Rep Leaderboard" chip="Sold this quarter">
                {[
                  { name: 'Alex Reyes', value: '$186k' },
                  { name: 'Marcus Webb', value: '$94k' },
                  { name: 'D. Patel (Estimator)', value: '$52k' },
                ].map((r, i) => (
                  <div style={`display: flex; justify-content: space-between; padding: 8px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <span style="font-size: 12.5px; font-weight: 600;">{r.name}</span>
                    <span style="font-size: 12.5px; font-weight: 700; color: var(--gw-ink-900);">{r.value}</span>
                  </div>
                ))}
              </PMCard>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="Team View"
            title="Every rep's pipeline. Every crew's status."
            lede="Team View sits on top of Employees & Teams — the roster of who's on staff, what role they hold, and which crew they belong to. Owners filter it by team, role, or status without digging through Admin."
          >
            <SplitList
              items={[
                { num: '→', title: 'Filter by team or role', body: 'See sales, estimators, or a single crew in isolation.' },
                { num: '→', title: 'Status at a glance', body: 'Active, on leave, or offboarded — no guessing.' },
                { num: '→', title: 'One roster for the business', body: 'The same list Admin uses to assign roles and permissions.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="employees" label="Try Employees & Teams yourself">
            <PMMain>
              <PMTitleRow title="Employees & Teams" sub="OWNER · FULL ROSTER" />
              <PMStats
                stats={[
                  { label: 'Active', value: '22', variant: 'sold' },
                  { label: 'On Leave', value: '1' },
                  { label: 'Teams', value: '5' },
                ]}
              />
              <PMCard heading="Team Leads">
                <PMTask title="Marcus Reyes · Sales Team" />
                <PMTask title="M. Ellison · Crew A (Foreman)" />
                <PMTask title="D. Patel · Estimating" />
                <PMTask title="Angela Cho · Office" />
              </PMCard>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <RelatedCards
        items={[
          { href: '/product/my-day', title: 'My Day', desc: 'How the daily view works.' },
          { href: '/product/financial', title: 'Financial module', desc: 'Invoices and job costing in detail.' },
          { href: '/product/admin', title: 'Admin & roles', desc: 'How access is configured.' },
          { href: '/features', title: 'All features', desc: 'The full capability list.' },
        ]}
      />

      <CTABand
        title={<>See your business through the owner's&nbsp;lens.</>}
        description="Book a walkthrough call and we’ll go through the owner view with you, using sample data."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
