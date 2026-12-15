import { Layout } from '../components/Layout'
import { CTABand, SplitList } from '../components/Blocks'
import { PMMain, PMTitleRow, PMStats, PMStatRow, PMCard } from '../components/ProductMock'
import { AccessMatrix } from '../components/Matrix'
import { Icon } from '../components/Icon'

function PillarIcon({ letter }: { letter: string }) {
  return (
    <div style="width: 32px; height: 32px; border-radius: 7px; background: var(--gw-forest-800); color: var(--gw-green-100); display: grid; place-items: center; font-weight: 700; font-size: 14px;">
      {letter}
    </div>
  )
}

export function FeaturesPage() {
  const salesColumns = [
    { title: 'Discovery · 8', border: 'var(--gw-forest-600)', cards: [
      { name: 'Hannah Marsh', sub: 'Tree Removal · $8.2k' },
      { name: 'Owen Brightwater', sub: 'Backyard · $32k' },
      { name: 'Sam Whitaker', sub: 'Tree Install · $14k' },
    ] },
    { title: 'Budget · 4', border: 'var(--gw-green-500)', cards: [
      { name: 'Maya Ellison', sub: 'Pool Coping · $58k', tag: 'Qualified' },
      { name: 'R. Delgado', sub: 'Front Garden · $22k' },
    ] },
    { title: 'Decision · 3', border: 'var(--gw-clay-500)', cards: [
      { name: 'J. Pike', sub: 'Deck lighting · $18k' },
      { name: 'M. Fernández', sub: 'Patio walls · $46k' },
    ] },
    { title: 'Won · 12', border: 'var(--gw-forest-800)', dark: true, cards: [
      { name: 'R. Aleman', sub: 'Full landscape · $84k' },
      { name: 'D. Patel', sub: 'Hardscape · $52k' },
    ] },
  ]

  return (
    <Layout
      title="Platform — Groundwork CRM"
      description="Explore Groundwork CRM's platform — Sales, Financial, Operations, Admin, and Field workflows in one connected system."
      path="/features"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">The platform</span>
          <h1 style="margin-top: 20px;">Every surface your business runs on. <em style="font-style: italic; color: var(--gw-forest-700);">One system.</em></h1>
          <p class="lede">
            Groundwork is organized around how service businesses actually operate: Sales, Financial, Operations,
            Admin and Field. Each works on its own. Together, they close the gaps between office and field.
          </p>
          <div style="display: flex; gap: 12px; margin-top: 32px; flex-wrap: wrap;">
            <a href="#sales" class="btn btn-light">Sales</a>
            <a href="#financial" class="btn btn-light">Financial</a>
            <a href="#operations" class="btn btn-light">Operations</a>
            <a href="#admin" class="btn btn-light">Admin &amp; Roles</a>
            <a href="#field" class="btn btn-light">Field &amp; Dashboards</a>
          </div>
        </div>
      </section>

      {/* SALES */}
      <section class="section" id="sales" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line);">
        <div class="wrap split">
          <div class="split-content">
            <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 20px;">
              <PillarIcon letter="S" />
              <span class="eyebrow" style="margin: 0;">Sales</span>
            </div>
            <h2>The pipeline is the product.</h2>
            <p class="lede">
              Leads in Groundwork move through stages you name, such as Intake, Discovery, Budget, Decision and Won.
              Follow-up tasks, reminders and your own price list sit alongside each deal, and clients approve
              estimates online.
            </p>
            <SplitList
              items={[
                { num: '→', title: 'Pipeline & Leads', body: 'A drag-and-drop board with your own stages, and what is due and overdue.' },
                { num: '→', title: 'Clients & Properties', body: 'Multiple properties per client, each with its own job history.' },
                { num: '→', title: 'Communications & Automations', body: 'Email from Groundwork, two-way texting with your own Twilio account, and automations that create tasks and reminders. Nothing goes to a customer automatically.' },
                { num: '→', title: 'Price list & Sales Academy', body: 'Your own price list behind your estimates, plus built-in sales lessons and quizzes.' },
                { num: '→', title: 'Estimates & Proposals', body: 'Build from your price list, email from the deal, and let clients approve online.' },
              ]}
            />
          </div>
          <div class="pm" style="grid-template-columns: 1fr; box-shadow: var(--shadow-lg); min-height: 500px;">
            <div class="pm-main" role="group" aria-label="Sample workspace preview, fictional data" tabindex={0}>
              <PMTitleRow title="Pipeline" sub="SALES · SAMPLE DATA" />
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
                {salesColumns.map((col) => (
                  <div>
                    <div style={`font-size: 10px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 8px; border-bottom: 2px solid ${col.border}; margin-bottom: 10px;`}>
                      {col.title}
                    </div>
                    {col.cards.map((card, i) => (
                      <div style={`background: ${col.dark ? 'var(--gw-forest-800)' : card.tag ? 'var(--gw-green-050)' : 'var(--gw-cream-200)'};${card.tag ? ' border: 1px solid #C5DDCC;' : ''} color: ${col.dark ? 'white' : 'inherit'}; border-radius: 6px; padding: 10px;${i < col.cards.length - 1 ? ' margin-bottom: 6px;' : ''}`}>
                        <div style="font-size: 12px; font-weight: 600;">{card.name}</div>
                        <div style={`font-size: 10.5px; color: ${col.dark ? '#B7CFC1' : 'var(--gw-ink-500)'};`}>{card.sub}</div>
                        {card.tag && <div style="margin-top: 4px;"><span class="tag tag-qual">{card.tag}</span></div>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINANCIAL */}
      <section class="section" id="financial">
        <div class="wrap split">
          <div class="pm" style="grid-template-columns: 1fr; box-shadow: var(--shadow-lg); min-height: 460px;">
            <PMMain>
              <PMTitleRow title="Money" sub="OWNER VIEW · SAMPLE DATA" />
              <div style="background: var(--gw-cream-200); border-radius: 10px; padding: 16px 18px; margin-bottom: 16px;">
                <div style="font-size: 11px; letter-spacing: 0.08em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">How we're tracking</div>
                <div style="font-size: 12.5px; color: var(--gw-ink-700); margin-bottom: 10px;">
                  <strong style="font-family: var(--font-serif); font-size: 20px; color: var(--gw-ink-900);">83%</strong> of what it costs to keep the doors open this year
                </div>
                <div style="height: 9px; background: var(--gw-cream-300); border-radius: 5px; overflow: hidden;">
                  <div style="width: 83%; height: 100%; background: linear-gradient(90deg, var(--gw-forest-600), var(--gw-green-500));"></div>
                </div>
              </div>
              <PMStatRow
                columns={5}
                stats={[
                  { label: 'Money to Collect', value: '$48.2k' },
                  { label: 'Needs an Invoice', value: '5' },
                  { label: 'Needs to be Paid', value: '9', variant: 'overdue' },
                  { label: "Something's Off", value: '2', variant: 'overdue' },
                  { label: 'Needs Your Call', value: '3' },
                ]}
              />
              <PMCard heading="What Needs Doing" chip="19 items">
                {[
                  { client: 'R. Aleman', job: 'Full landscape · job complete, not yet invoiced', tag: 'Needs an Invoice', variant: 'qual' },
                  { client: 'D. Patel', job: 'Hardscape · invoiced Jul 3, unpaid 12 days', tag: 'Needs to be Paid', variant: 'red' },
                  { client: 'L. Ozawa', job: 'Maint. Contract · amount doesn\'t match estimate', tag: "Something's Off", variant: 'red' },
                  { client: 'H. Marsh', job: 'Tree Removal · 3 calls, no answer', tag: 'Needs Your Call', variant: 'follow' },
                ].map((row, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 8px 0;${i < 3 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{row.client}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{row.job}</div>
                    </div>
                    <span class={`tag tag-${row.variant}`}>{row.tag}</span>
                  </div>
                ))}
              </PMCard>
            </PMMain>
          </div>
          <div class="split-content">
            <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 20px;">
              <PillarIcon letter="F" />
              <span class="eyebrow" style="margin: 0;">Financial</span>
            </div>
            <h2>See the money — and what it costs — without opening the books.</h2>
            <p class="lede">
              Invoices, recorded payments, deposits and job costs, tied to the client, property and job behind them.
              The Money dashboard shows what to collect, bill and pay, and how much overhead is covered; Rates &amp;
              Overhead runs the burdened-cost math underneath. QuickBooks stays your books.
            </p>
            <SplitList
              items={[
                { num: '→', title: 'Money dashboard', body: "What needs doing with your money, plus how much of this year's overhead your crews' posted hours have covered." },
                { num: '→', title: 'Rates & Overhead', body: 'Burdened labor and equipment rates and overhead pools, kept as dated versions. Feeds job costing.' },
                { num: '→', title: 'Invoices & Payments', body: 'Create invoices from estimates, email them and record check or cash payments. Online payments are in development.' },
                { num: '→', title: 'QuickBooks import', body: 'Bring customers and open invoices over from QuickBooks export files. QuickBooks stays your books.' },
              ]}
            />
          </div>
        </div>
      </section>

      {/* OPERATIONS */}
      <section class="section" id="operations" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);">
        <div class="wrap split">
          <div class="split-content">
            <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 20px;">
              <PillarIcon letter="O" />
              <span class="eyebrow" style="margin: 0;">Operations</span>
            </div>
            <h2>The nervous system for field teams.</h2>
            <p class="lede">
              Schedule the week. Dispatch the crews. Manage recurring service plans. Track work orders, assets,
              maintenance, tools, stock and time. Operations in Groundwork isn't an afterthought: it's half the system.
            </p>
            <SplitList
              items={[
                { num: '→', title: 'Schedule & Dispatch', body: 'A week board with a lane per crew, drag-and-drop jobs and crew capacity.' },
                { num: '→', title: 'Recurring Services', body: 'Recurring service plans and visits, with photos and a draft invoice for each visit.' },
                { num: '→', title: 'Work Orders & Crew View', body: 'Single- and multi-day work orders with scope, crew and notes. Crews don\'t see prices.' },
                { num: '→', title: 'Assets, Maintenance, Inventory, Tools', body: 'Track equipment, maintenance schedules, tools and stock.' },
                { num: '→', title: 'Time Tracker & Timesheet Review', body: 'Clock in and out against the job, with breaks. Approve timesheets in batches at the office.' },
              ]}
            />
          </div>
          <div class="pm" style="grid-template-columns: 1fr; box-shadow: var(--shadow-lg); min-height: 500px;">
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
                    { crew: 'Crew A', label: 'Ellison · Pool Coping', status: '● In progress', color: 'var(--gw-green-600)' },
                    { crew: 'Crew B', label: 'Recurring maint. · 6 stops', status: '● Scheduled', color: '#946212' },
                    { crew: 'Crew C', label: 'Patel · Hardscape', status: '● In progress', color: 'var(--gw-green-600)' },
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
          </div>
        </div>
      </section>

      {/* ADMIN */}
      <section class="section" id="admin">
        <div class="wrap split">
          <div class="pm" style="grid-template-columns: 1fr; box-shadow: var(--shadow-lg); min-height: 500px;">
            <PMMain>
              <PMTitleRow title="Roles & Permissions" sub="SAMPLE" />
              <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 16px;">
                {[
                  { icon: 'key', label: 'Owner', views: 'Full access' },
                  { icon: 'clipboard', label: 'Office Mgr', views: '43 views' },
                  { icon: 'briefcase', label: 'Sales Rep', views: '21 views' },
                  { icon: 'ruler', label: 'Estimator', views: '7 views' },
                  { icon: 'eye', label: 'View Only', views: '4 views' },
                ].map((r) => (
                  <div style="background: var(--gw-cream-200); border-radius: 6px; padding: 10px; text-align: center;">
                    <div style="font-size: 16px; margin-bottom: 4px;"><Icon name={r.icon} size={18} /></div>
                    <div style="font-size: 10px; letter-spacing: 0.08em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; margin-bottom: 4px;">{r.label}</div>
                    <div style="font-size: 11px; font-weight: 600;">{r.views}</div>
                  </div>
                ))}
              </div>
              <div class="pm-card">
                <div class="pm-card-h">View Access Matrix <span class="chip">Screen level</span></div>
                <AccessMatrix
                  columns={['Office', 'Sales', 'Estimator', 'View']}
                  rows={[
                    { label: 'Command Center', access: [true, true, true, true] },
                    { label: 'Pipeline', access: [true, true, false, false] },
                    { label: 'Money', access: [true, false, false, false] },
                    { label: 'Rates & Overhead', access: [false, false, false, false] },
                    { label: 'Schedule', access: [true, true, true, true] },
                    { label: 'Admin Settings', access: [true, false, false, false] },
                  ]}
                />
              </div>
            </PMMain>
          </div>
          <div class="split-content">
            <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 20px;">
              <PillarIcon letter="A" />
              <span class="eyebrow" style="margin: 0;">Admin &amp; Roles</span>
            </div>
            <h2>Configure once. Run everywhere.</h2>
            <p class="lede">
              The most under-rated feature in Groundwork is its permission model. Screens are assigned by role, and
              the server enforces it. Start from sensible defaults, then adjust what each role sees.
            </p>
            <SplitList
              items={[
                { num: '→', title: 'Built-in roles', body: 'Owner, admin, office manager, sales rep, estimator, division manager, foreman, laborer, mechanic and view-only.' },
                { num: '→', title: 'Screen-level access matrix', body: 'Grant Pipeline but not Financial. Grant Reports but not Payments.' },
                { num: '→', title: 'Client Portal', body: "Clients see only their own records and approve or decline estimates online. Staff manage access and can preview a client's exact view." },
                { num: '→', title: 'AAR Template builder', body: 'Configure the end-of-day field report question set: Yes/No, text, rating, checklist, pick-list.' },
                { num: '→', title: 'Review queues & activity history', body: 'Approve timesheets and imports, review end-of-day reports, and see who changed what.' },
              ]}
            />
          </div>
        </div>
      </section>

      {/* FIELD / DASHBOARDS */}
      <section class="section" id="field" style="background: var(--gw-forest-900); color: var(--gw-cream-100); border-top: 1px solid rgba(255,255,255,0.06);">
        <div class="wrap">
          <div class="section-head" style="max-width: 720px;">
            <span class="eyebrow" style="color: #7CC9A3;">Field &amp; Daily Dashboards</span>
            <h2 style="color: var(--gw-cream-100); margin-top: 20px;">The bridge between the office and the truck.</h2>
            <p class="lede" style="color: #B7CFC1;">
              The office runs on desktops. The field runs on phones. Groundwork's My Day, Command Center and Field Mode
              connect the two without asking either side to change how they work, and Groundwork AI opens from any
              screen.
            </p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;">
            {[
              { letter: 'M', title: 'My Day', body: 'A start-of-day view of tasks and follow-ups: overdue, due today and upcoming.' },
              { letter: 'C', title: 'Command Center', body: 'Owner and office dashboards for pipeline, operations and business performance, filtered by what each role may see.' },
              { letter: 'F', title: 'Field Mode', body: 'Runs in the phone browser for foremen and crews: work orders, scope, time clock, photos, end-of-day report. Needs a data connection.' },
              { letter: 'AI', title: 'Groundwork AI', body: 'Rule-based suggestions, a setup checklist and a Coach that flags deals going quiet. AI drafting and chat are in development; nothing is sent without a person confirming it.' },
            ].map((c) => (
              <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--r-lg); padding: 32px;">
                <div style="width: 32px; height: 32px; border-radius: 7px; background: var(--gw-forest-700); color: var(--gw-green-100); display: grid; place-items: center; font-weight: 700; margin-bottom: 18px;">{c.letter}</div>
                <h3 style="color: var(--gw-cream-100); font-family: var(--font-serif); font-weight: 500; margin-bottom: 12px;">{c.title}</h3>
                <p style="color: #B7CFC1; font-size: 15px;">{c.body}</p>
              </div>
            ))}
          </div>

          <div style="margin-top: 40px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: var(--r-lg); overflow: hidden; max-width: 420px; margin-left: auto; margin-right: 0;">
            <div style="display: flex; gap: 4px; padding: 12px 14px 0;">
              {['Home', 'Suggestions', 'Coach', 'Setup', 'Chat'].map((t, i) => (
                <span style={`font-size: 10px; letter-spacing: 0.04em; padding: 6px 9px; border-radius: 5px 5px 0 0; ${i === 2 ? 'background: rgba(255,255,255,0.08); color: white; font-weight: 600;' : 'color: #9AB8A9;'}`}>{t}</span>
              ))}
            </div>
            <div style="padding: 16px 18px 20px; border-top: 1px solid rgba(255,255,255,0.08);">
              <div style="font-size: 10px; letter-spacing: 0.1em; color: #7CC9A3; text-transform: uppercase; font-weight: 600; margin-bottom: 10px;">Coach · Deals going quiet</div>
              {[
                { name: 'Maya Ellison', detail: 'Pool Coping · $58,200 · no contact 7 days', risk: '$58,200 at risk' },
                { name: 'Jordan Pike', detail: 'Deck lighting · $18,000 · missed follow-up', risk: '$18,000 at risk' },
              ].map((d, i) => (
                <div style={`background: rgba(255,255,255,0.05); border-left: 3px solid var(--gw-red-500); border-radius: 6px; padding: 10px 12px;${i < 1 ? ' margin-bottom: 8px;' : ''}`}>
                  <div style="font-size: 12.5px; font-weight: 600; color: white; margin-bottom: 2px;">{d.name}</div>
                  <div style="font-size: 11px; color: #B7CFC1; margin-bottom: 4px;">{d.detail}</div>
                  <div style="font-size: 10.5px; color: #F0A8A0; font-weight: 600;">{d.risk}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Ready to see it live?"
        title={<>Walk the platform with a specialist who <em>knows your trade.</em></>}
        description="30 minutes, your workflow, no slides."
        secondaryHref="/trades"
        secondaryLabel="See it for my industry"
      />
    </Layout>
  )
}
