import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { SplitContent, MockFrame, MockFrameWithLink } from '../../components/SplitFeature'
import { PMMain, PMTitleRow, PMStats, PMCard, PMTask, PMStatRow } from '../../components/ProductMock'

export function OperationsPage() {

  return (
    <Layout
      title="Operations — Groundwork CRM"
      description="Schedule, dispatch, work orders, recurring services, assets, and time tracking — the operational nervous system."
      path="/product/operations"
    >
      <SubpageHero
        eyebrow="Product · Operations"
        title={<>The nervous system for field&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">teams.</em></>}
        lede="Schedule the week. Dispatch the crews. Manage recurring services. Track work orders, assets, maintenance, inventory, tools, and time. Operations in Groundwork is not an afterthought — it is half the system."
        primaryLabel="Book an ops demo"
      />

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="Schedule & Dispatch"
            title="The whole week, one screen."
            lede="Groundwork's schedule board gives each crew a lane for the week. Drag jobs between days and crews, see each crew's capacity, and crews see their assigned work in Field Mode. Fewer 6am calls to tell foremen where to go."
          >
            <SplitList
              items={[
                { num: '→', title: 'Crew-by-crew week', body: "See each crew's week. Reschedule with a drag." },
                { num: '→', title: 'Dispatch by crew', body: "See the day's jobs grouped by crew and assign work to the right people." },
                { num: '→', title: 'Assigned work in Field Mode', body: 'Crews see their assigned work orders in Field Mode on their phone.' },
                { num: '→', title: 'Crew capacity', body: 'Capacity from crew size and productive hours, plus a warning when equipment is booked on two jobs the same day.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="dispatch" label="Try the dispatch board yourself">
            <PMMain>
              <PMTitleRow title="Dispatch Board" sub="THIS WEEK · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Scheduled', value: '18' },
                  { label: 'In Progress', value: '3', variant: 'sold' },
                  { label: 'Completed', value: '11' },
                  { label: 'Active Crews', value: '3' },
                ]}
              />
              <div style="display: grid; grid-template-columns: 1.3fr 1fr; gap: 14px;">
                <div class="pm-card">
                  <div class="pm-card-h">Crews <span class="chip">Today's dispatched jobs</span></div>
                  {[
                    { crew: 'Crew A', label: 'Ellison · Pool Coping', status: '● In progress', color: 'var(--gw-green-500)' },
                    { crew: 'Crew B', label: 'Recurring maint. · 6 stops', status: '● Scheduled', color: 'var(--gw-amber-500)' },
                    { crew: 'Crew C', label: 'Patel · Hardscape', status: '● In progress', color: 'var(--gw-green-500)' },
                  ].map((row, i) => (
                    <div style={`display: flex; justify-content: space-between; padding: 8px 0; font-size: 12px;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                      <span><strong>{row.crew}</strong><br /><span style="color: var(--gw-ink-500); font-size: 11px;">{row.label}</span></span>
                      <span style={`color: ${row.color}; font-weight: 600; font-size: 11px; white-space: nowrap;`}>{row.status}</span>
                    </div>
                  ))}
                </div>
                <div class="pm-card">
                  <div class="pm-card-h">Activity Feed</div>
                  {[
                    { text: 'Crew A clocked in · Ellison', time: '07:12' },
                    { text: 'Crew C clocked in · Patel', time: '07:45' },
                    { text: 'Crew B completed · Maint. stop 2 of 6', time: '08:10' },
                  ].map((row, i) => (
                    <div style={`padding: 8px 0; font-size: 11.5px; color: var(--gw-ink-700);${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                      {row.text}
                      <div style="font-size: 10px; color: var(--gw-ink-400); margin-top: 2px;">{row.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <MockFrameWithLink panel="workorders" label="Try work orders yourself">
            <PMMain>
              <PMTitleRow title="Work Order #WO-2264" sub="ELLISON · POOL COPING · SAMPLE DATA" />
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
                <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 12px;">
                  <div style="font-size: 10px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; margin-bottom: 4px;">Scheduled</div>
                  <div style="font-size: 13px; font-weight: 600;">Mon – Tue</div>
                </div>
                <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 12px;">
                  <div style="font-size: 10px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; margin-bottom: 4px;">Crew</div>
                  <div style="font-size: 13px; font-weight: 600;">Crew A · 4 people</div>
                </div>
              </div>
              <PMCard heading="Scope & Checklist" chip="6/9 done">
                <PMTask title="Remove existing coping" done />
                <PMTask title="Prep bond beam" done />
                <PMTask title="Deliver new coping stone" done />
                <PMTask title="Set stones" done />
                <PMTask title="Grout & seal" />
                <PMTask title="Final walkthrough with client" />
              </PMCard>
            </PMMain>
          </MockFrameWithLink>
          <SplitContent
            eyebrow="Work Orders"
            title="Every job has a paper trail."
            lede="Work orders carry the scope, checklist and notes into the field, for one day or several, so less is left to memory once a crew is on site. Crews don't see prices or margins."
          >
            <SplitList
              items={[
                { num: '→', title: 'Work Orders', body: 'Scope, checklist, crew notes and before-and-after photos in one place.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <MockFrameWithLink panel="recurring" label="Try Recurring Services yourself">
            <PMMain>
              <PMTitleRow title="Recurring Services" sub="SERVICE PLANS · SAMPLE DATA" />
              <PMStatRow
                columns={3}
                stats={[
                  { label: 'Active Contracts', value: '6' },
                  { label: 'Recurring Revenue / mo', value: '$18.4k', variant: 'sold' },
                  { label: 'Visits This Week', value: '14' },
                ]}
              />
              <PMCard heading="Service Plans" chip="Draft invoice per visit">
                {[
                  { name: 'Bi-Weekly Maintenance', sub: 'M. Ellison · Crew B', status: 'Active', variant: 'rapport' },
                  { name: 'Weekly Route 1', sub: '6 stops · Crew B', status: 'Active', variant: 'rapport' },
                  { name: 'Maint. Contract', sub: 'L. Ozawa · Crew A', status: 'Paused', variant: 'follow' },
                ].map((c, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{c.name}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{c.sub}</div>
                    </div>
                    <span class={`tag tag-${c.variant}`}>{c.status}</span>
                  </div>
                ))}
              </PMCard>
            </PMMain>
          </MockFrameWithLink>
          <SplitContent
            eyebrow="Recurring Services"
            title="Maintenance plans, visit by visit."
            lede="Recurring service plans hold each client's maintenance work. Schedule each visit, assign the crew, capture photos, and create a draft invoice for the visit for the office to review and send."
          >
            <SplitList
              items={[
                { num: '→', title: 'Service Plans', body: 'Set up the plans you sell, then add clients to them.' },
                { num: '→', title: 'Draft Invoice per Visit', body: 'Each visit can become a draft invoice for the office to check and send.' },
                { num: '→', title: 'Visit Photos', body: 'Crews add photos to each visit from their phone.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <MockFrameWithLink panel="assets" label="Try Assets yourself">
            <PMMain>
              <PMTitleRow title="Assets & Equipment" sub="FLEET & TOOLS · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Total Assets', value: '42' },
                  { label: 'On a Job Today', value: '9', variant: 'sold' },
                  { label: 'Due for Service', value: '3', variant: 'overdue' },
                ]}
              />
              <PMCard heading="Fleet & Equipment" chip="Flagged first">
                {[
                  { name: 'Truck 04 · F-250', sub: 'Assigned · Crew A', status: 'Active', variant: 'rapport' },
                  { name: 'Mower · Toro Z Master', sub: 'Service due · 12 hrs overdue', status: 'Due', variant: 'overdue' },
                  { name: 'Trailer 02 · 16ft Dump', sub: 'Assigned · Crew C', status: 'Active', variant: 'rapport' },
                  { name: 'Skid Steer · Bobcat S70', sub: 'In shop · new blade', status: 'In Shop', variant: 'follow' },
                ].map((a, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < 3 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{a.name}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{a.sub}</div>
                    </div>
                    <span class={`tag tag-${a.variant}`}>{a.status}</span>
                  </div>
                ))}
              </PMCard>
            </PMMain>
          </MockFrameWithLink>
          <SplitContent
            eyebrow="Assets & Maintenance"
            title="Trucks, tools and trailers, accounted for."
            lede="Groundwork tracks equipment the way a fleet manager would, not just a spreadsheet with serial numbers. Meter hours, maintenance schedules and service logs sit alongside the jobs each machine works on."
          >
            <SplitList
              items={[
                { num: '→', title: 'Maintenance Schedules', body: 'See what is due for service before a mower blows a belt mid-route.' },
                { num: '→', title: 'Double-Booking Warnings', body: 'See when a machine is booked on two jobs the same day.' },
                { num: '→', title: 'Meter Readings & Logs', body: 'Hours and service records kept per machine.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="Inventory & Tools"
            title="Know what tools and stock you have."
            lede="Power tools are tracked like small assets, service status and all. Consumable stock, such as mulch, fittings and chemicals, is tracked alongside your equipment so you can see what is on hand."
          >
            <SplitList
              items={[
                { num: '→', title: 'Tool Tracking', body: 'Your tools, and whether they need service.' },
                { num: '→', title: 'Consumable Stock', body: 'Keep a count of what is on hand.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="inventory" label="Try Inventory & Tools yourself">
            <PMMain>
              <PMTitleRow title="Inventory & Tools" sub="TOOLS & STOCK · SAMPLE DATA" />
              <PMStatRow
                columns={3}
                stats={[
                  { label: 'Tools Needing Service', value: '2', variant: 'overdue' },
                  { label: 'Tools Tracked', value: '18' },
                  { label: 'Stock Items', value: '24' },
                ]}
              />
              <PMCard heading="Consumable Stock" chip="On hand">
                {[
                  { name: 'Pre-Emergent Herbicide', sub: '2.5-gal jugs · 3 on hand', status: 'In Stock', variant: 'rapport' },
                  { name: 'Irrigation Fittings Kit', sub: '¾" PVC · 5 on hand', status: 'In Stock', variant: 'rapport' },
                  { name: 'Mulch (Dyed Brown)', sub: '18 cu yd on hand', status: 'In Stock', variant: 'rapport' },
                ].map((s, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{s.name}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{s.sub}</div>
                    </div>
                    <span class={`tag tag-${s.variant}`}>{s.status}</span>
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
            eyebrow="Time Tracker"
            title="Clock in from the truck. Approve from the office."
            lede="Crews clock in and out against the job, with breaks, right from Field Mode: no separate timesheet app, no re-typing hours at the end of the week. The office reviews and approves timesheets in batches."
          >
            <SplitList
              items={[
                { num: '→', title: 'Clock In/Out by Job', body: 'Time is tied to the job, not just the day, with breaks.' },
                { num: '→', title: 'Timesheet Review', body: 'The office approves hours in batches. Keep your payroll provider for pay runs.' },
                { num: '→', title: 'Feeds Job Costing', body: 'Posted hours feed job costing and overhead coverage.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="timetracker" label="Try Time Tracker yourself">
            <PMMain>
              <PMTitleRow title="Time Tracker" sub="TODAY · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Clocked In', value: '6', variant: 'sold' },
                  { label: 'Hours Today', value: '38.5' },
                  { label: 'Pending Approval', value: '2', variant: 'overdue' },
                ]}
              />
              <PMCard heading="On The Clock" chip="Sample data">
                {[
                  { name: 'M. Ellison · Crew A', job: 'Pool Coping', time: '4h 12m' },
                  { name: 'D. Patel · Crew C', job: 'Hardscape', time: '3h 48m' },
                  { name: 'J. Ozawa · Crew B', job: 'Recurring maint. · stop 3', time: '1h 05m' },
                ].map((r, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{r.name}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{r.job}</div>
                    </div>
                    <span style="font-weight: 600; font-size: 12px; color: var(--gw-green-600);">{r.time}</span>
                  </div>
                ))}
              </PMCard>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <section class="section" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);">
        <div class="wrap split">
          <SplitContent
            eyebrow="After Action Reports"
            title="A real end-of-day report, not a text to the office."
            lede="Crews close the day with a short After Action Report, which you can require before clock-out. Build your own question set once; the office reviews submitted reports instead of chasing down what happened."
          >
            <SplitList
              items={[
                { num: '→', title: 'Required before clock-out', body: 'Turn it on and crews file the report before they clock out.' },
                { num: '→', title: 'Configurable question builder', body: 'Yes/No, text, rating, checklist and pick-list question types.' },
                { num: '→', title: 'Office review', body: 'Managers review submitted reports and flag the ones that need follow-up.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="aar" label="Try AAR Reviews yourself" minHeight={340}>
            <PMMain>
              <PMTitleRow title="AAR Template Builder" sub="END-OF-DAY QUESTION SET · SAMPLE" />
              <div style="display: flex; flex-direction: column; gap: 8px;">
                {[
                  { n: 1, q: 'Was the job completed as scoped?', type: 'Yes / No', required: true },
                  { n: 2, q: "Rate the crew's pace today", type: 'Rating', required: true },
                  { n: 3, q: 'Any materials shortages?', type: 'Yes / No', required: false },
                  { n: 4, q: 'Notes for the office', type: 'Text', required: false },
                ].map((r) => (
                  <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 10px 12px; display: flex; align-items: center; gap: 10px;">
                    <span style="color: var(--gw-ink-400); font-size: 11px; width: 14px;">{r.n}</span>
                    <span style="flex: 1; font-size: 12px; font-weight: 600; color: var(--gw-ink-900);">{r.q}</span>
                    <span style="background: white; border: 1px solid var(--gw-line); border-radius: 5px; padding: 3px 8px; font-size: 10.5px; color: var(--gw-ink-500);">{r.type} ▾</span>
                    <span style="display: flex; align-items: center; gap: 4px; font-size: 10px; color: var(--gw-ink-500); white-space: nowrap;">
                      <span style={`width: 11px; height: 11px; display: inline-block; border-radius: 3px; border: 1.5px solid ${r.required ? 'var(--gw-green-600)' : 'var(--gw-ink-300)'}; background: ${r.required ? 'var(--gw-green-600)' : 'transparent'};`}></span> Required
                    </span>
                    <span style="color: var(--gw-ink-400); font-size: 12px;">⋮⋮</span>
                  </div>
                ))}
              </div>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <RelatedCards
        items={[
          { href: '/product/my-day', title: 'My Day', desc: 'Where each role starts the day.' },
          { href: '/product/mobile', title: 'Field Mode', desc: 'Assigned work on the crew\'s phone.' },
          { href: '/product/admin', title: 'Admin', desc: 'Roles, permissions and activity history.' },
          { href: '/roles/foremen', title: 'For foremen', desc: 'The workspace built for field leaders.' },
        ]}
      />

      <CTABand
        title={<>See next week's schedule in <em>Groundwork.</em></>}
        description="Bring your crew list and a typical week, and we will walk through scheduling and dispatch with you."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
