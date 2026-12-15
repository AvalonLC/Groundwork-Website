import { Icon } from './Icon'
import { PMCard, PMMain, PMSectionLabel, PMSidebar, PMStats, PMTask, PMTitleRow } from './ProductMock'

// The homepage hero's sample-workspace mock. It is a labelled illustration
// with fictional data, not a product screenshot (MKT-05). It links into /explore.
export function HeroWorkspaceMock() {
  return (
    <a href="/explore" class="hero-mock-link" aria-label="Open the interactive sample workspace">
    <div class="hero-mock">
      <span class="hero-mock-badge">
        <Icon name="sparkle" size={13} />
        Sample workspace · fictional data · click to explore
      </span>
      <div class="pm pm-lg">
        <PMSidebar />
        <PMMain>
          <div class="pm-topbar">
            <div class="search">Search clients, jobs, estimates…</div>
            <span class="new-btn">+ New</span>
            <span style="opacity: 0.7;">Admin</span>
          </div>
          <PMTitleRow
            title="Today"
            sub="ALEX · TODAY · SAMPLE DATA"
            actions={
              <div style="display:flex; gap: 6px;">
                <span style="background: var(--gw-forest-800); color: white; padding: 5px 12px; border-radius: 5px; font-size: 11px; font-weight: 500;">
                  + New Task
                </span>
                <span style="background: var(--gw-cream-100); border: 1px solid var(--gw-line); padding: 5px 12px; border-radius: 5px; font-size: 11px; color: var(--gw-ink-700);">
                  + New Lead
                </span>
                <span style="background: var(--gw-cream-100); border: 1px solid var(--gw-line); padding: 5px 12px; border-radius: 5px; font-size: 11px; color: var(--gw-ink-700);">
                  Pipeline
                </span>
              </div>
            }
          />
          <PMStats
            stats={[
              { label: 'Open', value: '6' },
              { label: 'Proposals', value: '4' },
              { label: 'Overdue', value: '2', variant: 'overdue' },
              { label: 'Sold', value: '3', variant: 'sold' },
            ]}
          />
          <PMCard heading="My Tasks" chip="2 overdue · Add Task">
            <PMSectionLabel label="Overdue (2)" />
            <PMTask
              title="Follow up with Maya Ellison"
              overdue
              tags={[
                { label: 'Follow-Up', variant: 'follow' },
                { label: '1 day overdue', variant: 'overdue' },
                { label: 'Maya Ellison', variant: 'name' },
              ]}
            />
            <PMTask
              title="Follow up with Jordan Pike"
              overdue
              tags={[
                { label: 'Follow-Up', variant: 'follow' },
                { label: '1 day overdue', variant: 'overdue' },
                { label: 'Jordan Pike', variant: 'name' },
              ]}
            />
            <PMSectionLabel label="Upcoming" upcoming />
            <PMTask
              title="Follow up with Rosa Delgado"
              done
              tags={[
                { label: 'Follow-Up', variant: 'follow' },
                { label: 'Rosa Delgado', variant: 'name' },
              ]}
            />
            <PMTask
              title="Follow up with Sam Whitaker"
              done
              tags={[
                { label: 'Follow-Up', variant: 'follow' },
                { label: 'Sam Whitaker', variant: 'name' },
              ]}
            />
            <PMTask
              title="Post Site Visit Email"
              tags={[
                { label: 'Email', variant: 'email' },
                { label: 'Maya Ellison', variant: 'name' },
              ]}
            />
            <PMTask
              title="Follow up with Owen Brightwater"
              tags={[
                { label: 'Follow-Up', variant: 'follow' },
                { label: 'Owen Brightwater', variant: 'name' },
              ]}
            />
          </PMCard>
        </PMMain>
      </div>
    </div>
    </a>
  )
}
