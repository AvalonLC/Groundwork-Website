import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { SplitContent, MockFrame, MockFrameWithLink } from '../../components/SplitFeature'
import { PMMain, PMTitleRow, PMStats, PMStatRow } from '../../components/ProductMock'
import { Icon } from '../../components/Icon'
import { AccessMatrix } from '../../components/Matrix'

export function AdminPage() {
  const roleChips = [
    { icon: 'key', label: 'Owner', views: 'Full views' },
    { icon: 'clipboard', label: 'Office Mgr', views: '43 views' },
    { icon: 'briefcase', label: 'Sales Rep', views: '21 views' },
    { icon: 'ruler', label: 'Estimator', views: '7 views' },
    { icon: 'eye', label: 'View', views: '4 views' },
  ]

  const matrixRows = [
    { label: 'Pipeline', access: [true, true, true, true] },
    { label: 'Leads', access: [true, true, false, false] },
    { label: 'Clients / Properties', access: [true, true, true, false] },
    { label: 'Financial Overview', access: [true, false, false, false] },
    { label: 'Invoices', access: [true, false, false, false] },
    { label: 'Payments', access: [true, false, false, false] },
    { label: 'Schedule', access: [true, true, true, true] },
    { label: 'Work Orders', access: [true, true, true, false] },
    { label: 'Field Mode', access: [true, false, false, false] },
    { label: 'Activity History', access: [true, false, false, false] },
  ]

  const approvals = [
    { title: 'Timesheets · Crew A · 38.5 hrs', sub: 'Week of Jul 7 · M. Ellison (Foreman)' },
    { title: 'End-of-day report · Crew B', sub: 'Recurring maint. · J. Ozawa (Laborer)' },
    { title: 'Client import · 212 rows', sub: 'Preview ready · Angela (Office)' },
  ]

  const roster = [
    { name: 'Marcus Reyes', role: 'Sales rep', team: 'Sales Team', status: 'Active' },
    { name: 'M. Ellison', role: 'Foreman', team: 'Crew A', status: 'Active' },
    { name: 'D. Patel', role: 'Estimator', team: 'Estimating', status: 'Active' },
    { name: 'J. Ozawa', role: 'Laborer', team: 'Crew B', status: 'Invited' },
  ]

  return (
    <Layout
      title="Admin & Permissions — Groundwork CRM"
      description="Screen-level roles and permissions, automations, integrations, Client Portal and activity history."
      path="/product/admin"
    >
      <SubpageHero
        eyebrow="Product · Admin & Permissions"
        title={<>Configure once. Run&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">everywhere.</em></>}
        lede="The most under-rated feature in Groundwork is its permission model. Screens are assigned by role, and the server enforces it. Start from sensible defaults, then adjust what each role sees."
        primaryLabel="Book a demo"
      />

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="Roles & permissions"
            title="Screen-level access. Not module-level."
            lede="Most CRMs give you two roles: admin and user. Groundwork has ten built-in roles with screen-level access you can adjust, because a service business is not two kinds of people."
          >
            <SplitList
              items={[
                { num: '→', title: 'Built-in roles', body: 'Owner, admin, office manager, sales rep, estimator, division manager, foreman, laborer, mechanic and view-only.' },
                { num: '→', title: 'Screen-level matrix', body: 'Grant Pipeline but not Financial. Grant Reports but not Payments.' },
                { num: '→', title: 'Company defaults', body: 'Set once as the baseline. Future hires start from there.' },
                { num: '→', title: 'Enforced on the server', body: 'Permissions are checked on the server, every record is scoped to its company, and crews don\'t see prices or margins.' },
              ]}
            />
          </SplitContent>
          <MockFrame>
            <PMMain>
              <PMTitleRow title="Roles & Permissions" sub="SCREEN LEVEL · SAMPLE" />
              <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 14px;">
                {roleChips.map((r) => (
                  <div style="background: var(--gw-cream-200); border-radius: 6px; padding: 10px; text-align: center;">
                    <div style="font-size: 16px; margin-bottom: 4px;"><Icon name={r.icon} size={18} /></div>
                    <div style="font-size: 10px; letter-spacing: 0.08em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; margin-bottom: 4px;">{r.label}</div>
                    <div style="font-size: 11px; font-weight: 600;">{r.views}</div>
                  </div>
                ))}
              </div>
              <div class="pm-card">
                <div class="pm-card-h">View Access Matrix</div>
                <AccessMatrix columns={['Office', 'Sales', 'Estimator', 'View']} rows={matrixRows} />
              </div>
            </PMMain>
          </MockFrame>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <MockFrame>
            <PMMain>
              <PMTitleRow title="Review & Approve" sub="PENDING · 3 ITEMS · SAMPLE" />
              <div style="display: flex; flex-direction: column; gap: 8px;">
                {approvals.map((a) => (
                  <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                      <div style="font-size: 13px; font-weight: 600; color: var(--gw-ink-900);">{a.title}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{a.sub}</div>
                    </div>
                    <div style="display: flex; gap: 6px;">
                      <button style="background: var(--gw-green-600); color: white; padding: 6px 12px; border-radius: 5px; font-size: 11px; border: none;">Approve</button>
                      <button style="background: white; border: 1px solid var(--gw-line); padding: 6px 12px; border-radius: 5px; font-size: 11px;">Deny</button>
                    </div>
                  </div>
                ))}
              </div>
            </PMMain>
          </MockFrame>
          <SplitContent
            eyebrow="Automations, reviews & activity"
            title="Automation without magic."
            lede="Automations create tasks, reminders, notes and team notifications from events. Nothing goes to a customer automatically, and an activity history records key changes."
          >
            <SplitList
              items={[
                { num: '→', title: 'Automations', body: 'Tasks, reminders, notes and team notifications created from events. Internal only.' },
                { num: '→', title: 'AAR Template builder', body: 'Configure the end-of-day report question set: Yes/No, text, rating, checklist, pick-list.' },
                { num: '→', title: 'Review queues', body: 'Approve timesheets in batches, review end-of-day reports, and approve imports before they apply.' },
                { num: '→', title: 'Activity history', body: 'Who changed what, and when.' },
                { num: '→', title: 'Integrations', body: 'Email is built in. Gmail and Google Calendar need your company\'s own Google Workspace connection, set up during onboarding. Two-way texting needs your own Twilio account. QuickBooks customers and open invoices come in from export files.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <section class="section" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);">
        <div class="wrap split">
          <MockFrameWithLink panel="audit" label="Try the activity history yourself" minHeight={340}>
            <PMMain>
              <PMTitleRow title="Activity History" sub="SAMPLE DATA" />
              <PMStatRow columns={3} stats={[
                { label: 'Events (7d)', value: '142' },
                { label: 'Unique Actors', value: '6' },
                { label: 'Permission Changes', value: '2' },
              ]} />
              <div class="pm-card">
                <div class="pm-card-h">Recent Events</div>
                {[
                  { event: 'Estimate discounted −15%', actor: 'Alex', when: '2m ago' },
                  { event: 'Role permission changed', actor: 'Alex', when: '18m ago' },
                  { event: 'Client Portal access revoked', actor: 'Alex', when: '1h ago' },
                ].map((a, i) => (
                  <div style={`display: flex; justify-content: space-between; padding: 8px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <span style="font-size: 12px;">{a.event}</span>
                    <span style="font-size: 11px; color: var(--gw-ink-500); white-space: nowrap;">{a.actor} · {a.when}</span>
                  </div>
                ))}
              </div>
            </PMMain>
          </MockFrameWithLink>
          <SplitContent
            eyebrow="Activity history"
            title="Who changed what, and when."
            lede="An activity history records key changes such as estimate edits, permission changes and client-portal access. Owners, admins and office managers can review it."
          >
            <SplitList
              items={[
                { num: '→', title: 'Key changes recorded', body: 'Estimate edits, permission changes, sign-ins, imports and exports.' },
                { num: '→', title: 'Client portal activity', body: 'See what your clients viewed and approved.' },
                { num: '→', title: 'For managers', body: 'Owners, admins and office managers can review it.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="Employees & Teams"
            title="Everyone's role, team, and access — in one roster."
            lede="Employees & Teams is where staff get created, assigned to a role and a crew, and tied to the permission model above. It's the roster the rest of Admin points back to."
          >
            <SplitList
              items={[
                { num: '→', title: 'One roster, every seat', body: 'Office, sales, estimators, and field crews in one place.' },
                { num: '→', title: 'Crews', body: 'Organize field staff into crews with a crew leader for scheduling.' },
                { num: '→', title: 'Feeds Roles & Permissions', body: 'Assign a role here; the access matrix applies automatically.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="employees" label="Try Employees & Teams yourself">
            <PMMain>
              <PMTitleRow title="Employees & Teams" sub="ROSTER · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Active', value: '22', variant: 'sold' },
                  { label: 'Invited', value: '1' },
                  { label: 'Teams', value: '5' },
                ]}
              />
              <div class="pm-card">
                <div class="pm-card-h">Roster <span class="chip">Recently active</span></div>
                {roster.map((p, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < roster.length - 1 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{p.name}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{p.role} · {p.team}</div>
                    </div>
                    <span class={`tag ${p.status === 'Active' ? 'tag-rapport' : 'tag-follow'}`}>{p.status}</span>
                  </div>
                ))}
              </div>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <section class="section" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);">
        <div class="wrap split">
          <SplitContent
            eyebrow="Client Portal"
            title="Give clients their own door — that you still control."
            lede="Clients sign in to their own portal to see their estimates, invoices and job updates, and approve estimates online, without touching your internal workspace. Staff manage invites from Admin and can preview a client's exact view."
          >
            <SplitList
              items={[
                { num: '→', title: 'Scoped to their own records', body: 'Clients see their own estimates, invoices, job updates and photos, and approve or decline estimates.' },
                { num: '→', title: 'Invite & disable from Admin', body: 'Staff control who gets portal access, and can turn it off at any time.' },
                { num: '→', title: 'Preview as client', body: "Step into a client's exact portal view to troubleshoot or demo, with no separate login." },
                { num: '→', title: 'Portal activity', body: 'Sign-ins, invites and approvals are recorded in the activity history.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="clientportal" label="Try Client Portal yourself" minHeight={340}>
            <PMMain>
              <PMTitleRow title="Client Portal" sub="ADMIN · MANAGE ACCESS · SAMPLE" />
              <PMStats
                stats={[
                  { label: 'Active Users', value: '1', variant: 'sold' },
                  { label: 'Pending Invites', value: '1' },
                  { label: 'Disabled', value: '1', variant: 'overdue' },
                ]}
              />
              <div class="pm-card" style="margin-bottom: 10px;">
                <div class="pm-card-h">Portal Users <span class="chip">3 total</span></div>
                {[
                  { name: 'Maya Ellison', status: 'Active', last: 'Logged in 2d ago' },
                  { name: 'D. Patel', status: 'Pending', last: 'Invited · not yet accepted' },
                  { name: 'R. Aleman', status: 'Disabled', last: 'Revoked by Alex' },
                ].map((u, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{u.name}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{u.last}</div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <span class={`tag ${u.status === 'Active' ? 'tag-rapport' : u.status === 'Pending' ? 'tag-follow' : 'tag-red'}`}>{u.status}</span>
                      {u.status !== 'Disabled' && <button style="background: white; border: 1px solid var(--gw-line); padding: 3px 9px; border-radius: 5px; font-size: 10px;">Disable</button>}
                    </div>
                  </div>
                ))}
              </div>
              <div class="pm-card">
                <div class="pm-card-h">Recent Portal Activity</div>
                <div style="display: grid; grid-template-columns: 1.3fr 1fr 1.6fr 0.8fr; gap: 6px;">
                  <span style="font-size: 9.5px; letter-spacing: 0.06em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 6px; border-bottom: 1px solid var(--gw-cream-300);">Event</span>
                  <span style="font-size: 9.5px; letter-spacing: 0.06em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 6px; border-bottom: 1px solid var(--gw-cream-300);">Actor</span>
                  <span style="font-size: 9.5px; letter-spacing: 0.06em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 6px; border-bottom: 1px solid var(--gw-cream-300);">Detail</span>
                  <span style="font-size: 9.5px; letter-spacing: 0.06em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 6px; border-bottom: 1px solid var(--gw-cream-300);">Date</span>
                  {[
                    { event: 'Login', actor: 'Maya Ellison', detail: 'Portal home', date: 'Jul 6' },
                    { event: 'Invite sent', actor: 'Alex', detail: 'D. Patel', date: 'Jul 3' },
                    { event: 'Access revoked', actor: 'Alex', detail: 'R. Aleman', date: 'Jun 28' },
                  ].map((r, i) => (
                    <>
                      <span style={`font-size: 11px; padding: 6px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>{r.event}</span>
                      <span style={`font-size: 11px; color: var(--gw-ink-500); padding: 6px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>{r.actor}</span>
                      <span style={`font-size: 11px; color: var(--gw-ink-500); padding: 6px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>{r.detail}</span>
                      <span style={`font-size: 11px; color: var(--gw-ink-500); padding: 6px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>{r.date}</span>
                    </>
                  ))}
                </div>
              </div>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <RelatedCards
        items={[
          { href: '/features', title: 'All features', desc: 'The complete capability list.' },
          { href: '/product/platform', title: 'Platform architecture', desc: 'Data model, integrations, security.' },
          { href: '/security', title: 'Security', desc: 'How Groundwork protects your data.' },
          { href: '/roles', title: 'Roles overview', desc: 'What each seat sees.' },
        ]}
      />

      <CTABand
        title={<>The permission model that fits your <em>real</em> team.</>}
        description="Walk through your org chart with us — we will map it into Groundwork's access matrix in the demo."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
