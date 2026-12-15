import { Layout } from '../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../components/Blocks'

// Multi-crew / multi-location ops is not a trade — it's an organizational
// scale concern that cuts across trades. Moved out of /trades/* (formerly
// /solutions/multi-crew-teams) to its own top-level route.
export function MultiCrewOpsPage() {
  const reps = [
    { name: 'Alex', value: '6', tag: '2 od', tagColor: 'var(--gw-red-500)' },
    { name: 'Marcus', value: '21', tag: '3 od', tagColor: 'var(--gw-red-500)' },
    { name: 'Angela', value: '14', tag: 'clean', tagColor: 'var(--gw-green-500)' },
    { name: 'Rita', value: '8', tag: '1 od', tagColor: 'var(--gw-red-500)' },
    { name: 'Sam', value: '12', tag: 'clean', tagColor: 'var(--gw-green-500)' },
    { name: 'Dana', value: '9', tag: 'clean', tagColor: 'var(--gw-green-500)' },
  ]

  return (
    <Layout
      title="Multi-crew ops — Groundwork CRM"
      description="Multi-role, multi-crew teams — Groundwork's role-based workspaces give each person the screens for their job."
      path="/multi-crew-ops"
    >
      <SubpageHero
        eyebrow="Multi-crew &amp; ops at scale"
        title={<>Every seat sees their layer of the same&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">reality.</em></>}
        lede="When you have office managers coordinating sales reps who feed foremen who lead laborers — Groundwork's role-based workspaces were designed for this. Each person lands on the screens for their job, with permissions enforced on the server."
        primaryLabel="Book a walkthrough"
        secondaryHref="/features"
        secondaryLabel="See all features"
      />

      <section class="section">
        <div class="wrap split">
          <div class="split-content">
            <span class="eyebrow">Ops at scale</span>
            <h2 style="margin-top: 20px;">The controls you need when the org chart gets deep.</h2>
            <p class="lede">
              Once you're past 15 people and 3 crews, coordination cost dominates. Groundwork gives managers the
              basics to run a real operation: role permissions, a lane per crew, team follow-ups and an activity history.
            </p>
            <SplitList
              items={[
                { num: '→', title: 'Role permissions', body: 'Owners, office managers, sales reps, estimators, foremen and crew members, enforced on the server.' },
                { num: '→', title: 'A lane per crew', body: 'The schedule board shows every crew\u2019s week, with drag-and-drop and capacity.' },
                { num: '→', title: 'Team follow-ups', body: 'See each rep\u2019s due and overdue tasks, and a coach view that flags deals going quiet.' },
                { num: '→', title: 'Batch timesheet approval', body: 'Crews clock in against the job; the office approves timesheets in batches.' },
                { num: '→', title: 'End-of-day reports', body: 'Your own questions, answered by each crew before clock-out.' },
                { num: '→', title: 'Activity history', body: 'Key changes such as estimate edits and permission changes are recorded.' },
              ]}
            />
          </div>
          <div class="pm" style="grid-template-columns: 1fr; box-shadow: var(--shadow-lg); min-height: 460px;">
            <div class="pm-main" role="group" aria-label="Sample workspace preview, fictional data" tabindex={0}>
              <div class="pm-title-row">
                <div class="pm-title">Team View <small>THIS WEEK · 6 REPS · 3 CREWS · SAMPLE DATA</small></div>
              </div>
              <div style="display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin-bottom: 12px;">
                {reps.map((r) => (
                  <div style="background: var(--gw-cream-200); border-radius: 6px; padding: 10px 8px; text-align: center;">
                    <div style="font-size: 10px; color: var(--gw-ink-500); margin-bottom: 3px;">{r.name}</div>
                    <div style="font-family: var(--font-serif); font-size: 20px;">{r.value}</div>
                    <div style={`font-size: 9px; color: ${r.tagColor};`}>{r.tag}</div>
                  </div>
                ))}
              </div>
              <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 14px 16px; margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <div style="font-size: 12.5px; font-weight: 600;">Team pipeline</div>
                  <span style="font-family: var(--font-serif); font-size: 20px;">$482k</span>
                </div>
                <div style="height: 6px; background: var(--gw-cream-300); border-radius: 3px; margin-top: 8px; overflow: hidden;">
                  <div style="width: 68%; height: 100%; background: linear-gradient(90deg, var(--gw-forest-600), var(--gw-green-500));"></div>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 10px; color: var(--gw-ink-500); margin-top: 6px;">
                  <span>Q3 goal · $700k</span>
                  <span>68% to goal</span>
                </div>
              </div>
              <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center;">
                <div style="font-size: 12.5px; font-weight: 600;">Timesheets to approve</div>
                <div style="display: flex; gap: 12px; font-size: 11px;">
                  <span><strong>Crew A</strong> · 4</span>
                  <span><strong>Crew B</strong> · 3</span>
                  <span><strong>Crew C</strong> · 5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RelatedCards
        items={[
          { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
          { href: '/product/admin', title: 'Admin', desc: 'Roles and permissions, in detail.' },
          { href: '/roles', title: 'All roles', desc: 'Every seat, explained.' },
          { href: '/product/platform', title: 'Platform architecture', desc: 'How the pieces connect.' },
        ]}
      />

      <CTABand
        eyebrow="Book a demo"
        title={<>Bring your org chart. We'll map it into&nbsp;Groundwork.</>}
        description="On a walkthrough call we’ll go through which roles your team needs and what each one sees."
        primaryLabel="Book a demo"
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
