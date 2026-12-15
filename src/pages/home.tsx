import { Layout } from '../components/Layout'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { CTABand, FAQItem, SectionHead, WorkflowCard } from '../components/Blocks'
import { PM, PMCard, PMMain, PMSectionLabel, PMSidebar, PMSidebarSimple, PMStats, PMTask, PMTitleRow } from '../components/ProductMock'

export function HomePage() {
  return (
    <Layout
      title="Groundwork CRM — The operating system for service businesses"
      description="Groundwork CRM runs sales, operations, financials, and daily execution for landscape, home service, and field service businesses — in one system."
      path="/"
    >
      {/* Hero — tightened to one clear idea (run the business in one
          place) and two CTAs instead of three, both built around getting
          a visitor into /explore fast: the hero tag is itself a link to
          it, "Explore the demo" leads the button row, and the whole
          product mock below is wrapped as a clickable link into it too.
          Mobile swaps that dense desktop mock for a short, dedicated
          explore card instead of a scaled-down (and still scroll-heavy)
          copy of it — the thing this page previously failed to do. */}
      <header class="hero" data-screen-label="Hero">
        <div class="hero-grid">
          <a href="/explore" class="hero-tag hero-tag-link">
            <span class="pill">Demo</span>
            Click around a sample workspace — no signup
            <Icon name="arrow" size={12} />
          </a>
          <h1>
            Run your service business <em>in one place,</em> not six.
          </h1>
          <p class="lede">
            Sales, scheduling, dispatch, invoicing, and the daily work of your crew — one connected system built for
            landscape, home service, and field teams.
          </p>
          <div class="hero-ctas">
            <Button href="/explore" variant="primary" arrow>
              Explore the demo
            </Button>
            <Button href="/demo" variant="secondary">
              Book a call
            </Button>
          </div>
          <div class="hero-meta">
            <span class="check">
              <svg class="ico" viewBox="0 0 24 24">
                <polyline points="4 12 10 18 20 6" />
              </svg>
              Start with one workflow
            </span>
            <span class="dot"></span>
            <span>Role-based views from owner to laborer</span>
          </div>

          {/* Mobile-only: a short, dedicated card that does what the full
              dashboard mock below never did on a phone — put the live
              demo one tap away instead of several scroll-screens down a
              worded page. Hidden on desktop (see .hero-mobile-explore in
              styles.css), where the clickable mock below does this job. */}
          <a href="/explore" class="hero-mobile-explore">
            <span class="hero-mobile-explore-icon">
              <Icon name="sparkle" size={18} />
            </span>
            <span class="hero-mobile-explore-text">
              <strong>Try it yourself — no signup</strong>
              <span>A clickable sample workspace with fictional data</span>
            </span>
            <Icon name="arrow" size={16} />
          </a>

          {/* Hero product mock — now a link straight into /explore, with a
              badge saying it is a sample workspace with fictional data. */}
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
                  <div class="search">Search scripts, forms, stages, templates…</div>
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
        </div>
      </header>

      {/* Problem */}
      <section class="section" data-screen-label="Problem">
        <div class="wrap">
          <SectionHead
            eyebrow="The problem"
            title={<>Your business runs on six tools that don't talk to each&nbsp;other.</>}
            lede="Sales lives in a spreadsheet. Scheduling lives in a whiteboard. Invoices live somewhere else. Crews find out what's happening by text message. Owners never see the whole picture until it's already a problem."
          />
          <div class="problems">
            <div class="problem-card">
              <div class="num">01</div>
              <h3>Owners can't see what's actually happening today.</h3>
              <p>
                Pipeline health, cash position, overdue follow-ups, jobs in progress — you shouldn't need three
                logins and a phone tree to know where you stand at 8am.
              </p>
            </div>
            <div class="problem-card">
              <div class="num">02</div>
              <h3>Sales reps chase leads out of memory.</h3>
              <p>
                Follow-ups slip. Stages get skipped. Estimates go out inconsistent. Deals that should have closed
                don't — not because the lead was bad, but because the process wasn't there.
              </p>
            </div>
            <div class="problem-card">
              <div class="num">03</div>
              <h3>Crews arrive to jobs missing context.</h3>
              <p>
                Foremen call the office. Laborers wait around. Scope changes never make it back to the file. Every
                gap between office and field costs you a real day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform — consolidated "What Groundwork is" + "Pillars" + "Roles"
          into one section. Rationale: the old page pitched the same
          four-part story (Sales/Financial/Operations/Admin) three times in a
          row (What → Pillars → Features) and separately ran a 5-tab Roles
          section right after Pillars — on mobile nobody tapped the role
          tabs, so three of four pillars and four of five roles went unseen
          by anyone who didn't scroll-and-tap exhaustively. Now: one eyebrow/
          headline/lede, then four <details> "pillar rows" (Sales, Financial,
          Operations, Admin & Roles) — each a one-line always-visible summary
          that expands in place to a short list + a cropped product snippet.
          Role-specific content folds into the Admin & Roles row with a link
          out to /roles for full depth. Sales starts open so the pattern is
          obvious; see bindPillarRows() in site.js for one-open-at-a-time. */}
      <section class="section platform-section" id="platform" data-screen-label="Platform">
        <div class="wrap">
          <SectionHead
            eyebrow="The platform"
            title="Four surfaces. One connected system."
            lede="Groundwork is organized around how service businesses actually operate. Every module talks to the others — a lead in Sales becomes a job in Operations, an invoice in Financial, and a task on someone's day."
          />

          <div class="pillars-compact" data-pillar-group>
            <details class="pillar-row" data-pillar-row open>
              <summary>
                <span class="pillar-row-icon">S</span>
                <span class="pillar-row-head">
                  <strong>Sales</strong>
                  <span>Pipeline, leads, and follow-ups that don't slip.</span>
                </span>
                <span class="pillar-row-chevron">
                  <Icon name="arrow" size={14} />
                </span>
              </summary>
              <div class="pillar-row-body">
                <ul class="pillar-row-list">
                  <li>Pipeline with your own stages</li>
                  <li>Follow-up tasks and reminders</li>
                  <li>Estimates and proposals clients approve online</li>
                </ul>
                <div class="pillar-row-snip">
                  <div class="snip-card">
                    <div class="snip-row">
                      <span class="snip-label">Budget</span>
                      <span class="snip-badge">Stage 4 of 7</span>
                    </div>
                    <div class="snip-value" style="font-size: 15px;">Maya Ellison</div>
                    <div class="snip-sub">Pool Coping · Maple Ridge</div>
                  </div>
                </div>
              </div>
            </details>

            <details class="pillar-row" data-pillar-row>
              <summary>
                <span class="pillar-row-icon">F</span>
                <span class="pillar-row-head">
                  <strong>Financial</strong>
                  <span>See the money — and what it costs you — at a glance.</span>
                </span>
                <span class="pillar-row-chevron">
                  <Icon name="arrow" size={14} />
                </span>
              </summary>
              <div class="pillar-row-body">
                <ul class="pillar-row-list">
                  <li>Invoices tied to jobs and estimates</li>
                  <li>Money dashboard — how much overhead you have covered</li>
                  <li>Rates &amp; Overhead — burdened labor, equipment and overhead costing</li>
                </ul>
                <div class="pillar-row-snip">
                  <div class="snip-card">
                    <div class="snip-row">
                      <span class="snip-label">Overhead covered</span>
                      <span class="snip-value" style="color: var(--gw-green-500);">83%</span>
                    </div>
                    <div class="snip-row">
                      <span class="snip-label">Outstanding</span>
                      <span class="snip-value">$48,200</span>
                    </div>
                  </div>
                </div>
              </div>
            </details>

            <details class="pillar-row" data-pillar-row>
              <summary>
                <span class="pillar-row-icon">O</span>
                <span class="pillar-row-head">
                  <strong>Operations</strong>
                  <span>Schedule, dispatch, and work — connected.</span>
                </span>
                <span class="pillar-row-chevron">
                  <Icon name="arrow" size={14} />
                </span>
              </summary>
              <div class="pillar-row-body">
                <ul class="pillar-row-list">
                  <li>Schedule board, dispatch and recurring service plans</li>
                  <li>Crew view, work orders &amp; time tracking</li>
                  <li>Assets and equipment maintenance</li>
                </ul>
                <div class="pillar-row-snip">
                  <div class="snip-card">
                    <div class="snip-row">
                      <span class="snip-label">Crew A · Sample Lane</span>
                      <span class="snip-value" style="font-size: 11px; color: var(--gw-green-500);">On site</span>
                    </div>
                    <div class="snip-row">
                      <span class="snip-label">Crew B · Backyard install</span>
                      <span class="snip-value" style="font-size: 11px; color: var(--gw-amber-500);">En route</span>
                    </div>
                  </div>
                </div>
              </div>
            </details>

            <details class="pillar-row" data-pillar-row>
              <summary>
                <span class="pillar-row-icon">A</span>
                <span class="pillar-row-head">
                  <strong>Admin &amp; Roles</strong>
                  <span>Give every person the view built for their job.</span>
                </span>
                <span class="pillar-row-chevron">
                  <Icon name="arrow" size={14} />
                </span>
              </summary>
              <div class="pillar-row-body">
                <p class="pillar-row-para">
                  One system with five doors — Owner, Office Manager, Sales Rep, Foreman, and Laborer all see the
                  same data through a workspace tuned to their job.
                </p>
                <div class="pillar-role-chips">
                  {[
                    { icon: 'key', label: 'Owner' },
                    { icon: 'clipboard', label: 'Office Manager' },
                    { icon: 'briefcase', label: 'Sales Rep' },
                    { icon: 'hard-hat', label: 'Foreman' },
                    { icon: 'boot', label: 'Laborer' },
                  ].map((r) => (
                    <span class="pillar-role-chip">
                      <Icon name={r.icon} size={14} style="vertical-align:-2px; margin-right:6px;" />
                      {r.label}
                    </span>
                  ))}
                </div>
                <ul class="pillar-row-list">
                  <li>Role permissions enforced on the server</li>
                  <li>Client Portal — invite, activity log, preview as client</li>
                </ul>
                <Button href="/roles" variant="secondary" arrow>
                  See every role's view
                </Button>
              </div>
            </details>
          </div>

          <div style="text-align: center; margin-top: 28px;">
            <Button href="/product" variant="secondary" arrow>
              Explore the full platform
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials — moved up to directly follow the consolidated
          Platform section so social proof lands right after the pitch,
          before the scroll-fatigue drop-off point. */}
      <section
        class="section"
        style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);"
        data-screen-label="Workflows"
      >
        <div class="wrap">
          <SectionHead
            eyebrow="How teams use it"
            title="One workflow at a time, for each person on the team."
          />
          <div class="testimonials">
            <WorkflowCard
              role="Owner"
              title="Start the day with the whole picture."
              body="Open pipeline, overdue follow-ups and this week's jobs on one screen, so the morning check-in takes minutes instead of three logins."
            />
            <WorkflowCard
              role="Sales & office"
              title="Work the follow-up queue, not your memory."
              body="Each rep sees what is due, what is overdue and what changed. Estimates and notes stay on the client record for whoever picks it up next."
            />
            <WorkflowCard
              role="Foreman & crew"
              title="Show up knowing the job."
              body="Crews see today's work orders, scope and client notes on their phone, then close the day with a short end-of-day report."
            />
          </div>
          <div class="tm-note">Workflow examples, not customer quotes.</div>
        </div>
      </section>

      {/* My Day — redesigned as a full-bleed dark band instead of another
          eyebrow/serif-h2/cream-card split, to break the page's repeating
          visual formula per the redesign brief. Beats replace SplitList;
          the PM mock is unchanged. */}
      <section class="section myday-band" data-screen-label="MyDay">
        <div class="wrap">
          <div class="myday-head">
            <span class="eyebrow">Feature spotlight</span>
            <h2>The My Day dashboard — the first thing your team opens.</h2>
            <p class="lede">Every user gets a personalized start-of-day view: what's open, overdue, and next.</p>
          </div>
          <div class="myday-beats">
            <div class="myday-beat">
              <Icon name="trending" size={18} />
              <div>
                <strong>Ranked by urgency</strong>
                <span>Overdue rises. Today gets attention.</span>
              </div>
            </div>
            <div class="myday-beat">
              <Icon name="check" size={18} />
              <div>
                <strong>Daily Sales Start-Up</strong>
                <span>A short, opinionated ritual: review, prioritize, chase, log.</span>
              </div>
            </div>
            <div class="myday-beat">
              <Icon name="refresh" size={18} />
              <div>
                <strong>Recently Updated stream</strong>
                <span>See what changed while you were out.</span>
              </div>
            </div>
          </div>
          <div class="myday-mock">
            <div class="pm pm-lg" style="box-shadow: var(--shadow-lg);">
              <PMSidebarSimple
                items={[
                  [{ label: 'Today', active: true }, { label: 'My Dashboard' }, { label: 'Team View' }],
                  [{ label: 'Pipeline' }, { label: 'Leads' }, { label: 'Clients' }],
                ]}
              />
              <PMMain>
                <PMTitleRow title="Today" sub="ALEX · TODAY · SAMPLE DATA" />
                <PMStats
                  stats={[
                    { label: 'Open', value: '5' },
                    { label: 'Proposals', value: '0' },
                    { label: 'Overdue', value: '2', variant: 'overdue' },
                    { label: 'Sold', value: '0', variant: 'sold' },
                  ]}
                />
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                  <PMCard heading="Due Now" chip="2 follow-ups">
                    <div style="border-left: 3px solid var(--gw-red-500); padding: 8px 10px; background: rgba(178,58,58,0.04); border-radius: 4px; margin-bottom: 8px;">
                      <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div style="font-weight: 600; color: var(--gw-ink-900); font-size: 12.5px;">Maya Ellison</div>
                        <span class="tag tag-red">OVERDUE</span>
                      </div>
                      <div style="font-size: 11px; color: var(--gw-ink-500); margin-top: 4px;">Pool Coping · Maple Ridge · Next: yesterday</div>
                    </div>
                    <div style="border-left: 3px solid var(--gw-red-500); padding: 8px 10px; background: rgba(178,58,58,0.04); border-radius: 4px;">
                      <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div style="font-weight: 600; color: var(--gw-ink-900); font-size: 12.5px;">Jordan Pike</div>
                        <span class="tag tag-red">OVERDUE</span>
                      </div>
                      <div style="font-size: 11px; color: var(--gw-ink-500); margin-top: 4px;">Landscape / lighting · Brookfield · Next: Jul 6</div>
                    </div>
                  </PMCard>
                  <PMCard heading="Recently Updated" chip="6 items">
                    <div style="padding: 6px 0; border-bottom: 1px solid var(--gw-cream-300); font-size: 12px;">
                      <div style="font-weight: 600; color: var(--gw-ink-900);">Maya Ellison</div>
                      <div style="color: var(--gw-ink-500);">Pool Coping · Today</div>
                    </div>
                    <div style="padding: 6px 0; border-bottom: 1px solid var(--gw-cream-300); font-size: 12px;">
                      <div style="font-weight: 600; color: var(--gw-ink-900);">Owen Brightwater</div>
                      <div style="color: var(--gw-ink-500);">Backyard Hardscape · Yesterday</div>
                    </div>
                    <div style="padding: 6px 0; font-size: 12px;">
                      <div style="font-weight: 600; color: var(--gw-ink-900);">Rosa Delgado</div>
                      <div style="color: var(--gw-ink-500);">Front Garden · 4d ago</div>
                    </div>
                  </PMCard>
                </div>
              </PMMain>
            </div>
          </div>
        </div>
      </section>

      {/* Features — trimmed from 12 bento cards to 6, keeping only
          capability NOT already covered by a Platform pillar above (cut:
          pipeline, discovery checklists, estimates/pricing, scheduling,
          invoices, roles & permissions, client portal — all now implied by
          the Sales/Operations/Financial/Admin pillars). */}
      <section class="section" data-screen-label="Features">
        <div class="wrap">
          <SectionHead
            eyebrow="Features"
            title="And everything that's not just a pipeline with a paint job."
            lede="Capability that goes beyond the four core surfaces above."
          />
          <div class="bento bento-tight">
            <div class="bento-card narrow dark">
              <div class="b-icon">AI</div>
              <h4>Groundwork AI</h4>
              <p>Suggestions, a setup checklist and a coach view that flags deals going quiet. AI drafting is being verified in production.</p>
            </div>
            <div class="bento-card narrow">
              <div class="b-icon">
                <Icon name="chart-bar" size={18} />
              </div>
              <h4>Reports across every surface</h4>
              <p>Built-in reporting for the numbers owners actually track — no BI tool required.</p>
            </div>
            <div class="bento-card narrow">
              <div class="b-icon">
                <Icon name="file-text" size={18} />
              </div>
              <h4>After Action Reports</h4>
              <p>A configurable end-of-day field report you can require before clock-out.</p>
            </div>
            <div class="bento-card narrow">
              <div class="b-icon">
                <Icon name="refresh" size={18} />
              </div>
              <h4>Workflows &amp; automations</h4>
              <p>Create tasks, reminders and team notifications from events. Nothing goes to a customer automatically.</p>
            </div>
            <div class="bento-card narrow">
              <div class="b-icon">
                <Icon name="smartphone" size={18} />
              </div>
              <h4>Field Mode &amp; mobile</h4>
              <p>Runs in the phone’s browser. Crews see today’s work orders, clock time and close out the day.</p>
            </div>
            <div class="bento-card narrow">
              <div class="b-icon">
                <Icon name="bolt" size={18} />
              </div>
              <h4>Works with your tools</h4>
              <p>Email built in. Gmail, Google Calendar and texting with your own accounts. QuickBooks stays your books.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation */}
      <section class="section" data-screen-label="Implementation">
        <div class="wrap">
          <SectionHead
            eyebrow="Implementation"
            title="Start with one workflow. Add the rest when it helps."
            lede="You don't have to switch everything at once. We suggest starting with the pipeline or the schedule, keeping your accounting and payroll tools, and bringing the rest of the business in step by step."
          />
          <div class="steps">
            <div class="step">
              <div class="step-num">Step 1 — Scope</div>
              <h4>Discovery &amp; migration plan</h4>
              <p>Pick the first workflow, map your roles, stages and service lines, and agree on what moves over.</p>
            </div>
            <div class="step">
              <div class="step-num">Step 2 — Set up</div>
              <h4>Configuration &amp; data import</h4>
              <p>Configure roles and stages, then import clients, properties and contacts from spreadsheets. You preview every import before it is applied.</p>
            </div>
            <div class="step">
              <div class="step-num">Step 3 — Train</div>
              <h4>Role-based training</h4>
              <p>Separate short sessions for owners, office, sales, and field. Everyone learns their view, not the whole app.</p>
            </div>
            <div class="step">
              <div class="step-num">Step 4 — Go live</div>
              <h4>Go live, then expand</h4>
              <p>Run the first workflow for real, review it with us, then add the next one. Timing depends on your data and team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark CTA band */}
      <CTABand
        title={<>See <em>your business</em> running on Groundwork in 30 minutes.</>}
        description="Walk through the workspace with a Groundwork specialist. We'll map one of your real workflows — sales, scheduling or job costing — and show you what changes."
        secondaryHref="/features"
        secondaryLabel="Explore the product"
        showLogin
        meta={
          <div style="color: #93AFA1; font-size: 12.5px; padding: 8px 4px 0; line-height: 1.6; border-top: 1px solid rgba(255,255,255,0.08); margin-top: 6px;">
            <div>
              <Icon name="clock" size={14} style="vertical-align:-2px; margin-right:6px;" />
              30-minute walkthrough
            </div>
            <div>
              <Icon name="email" size={14} style="vertical-align:-2px; margin-right:6px;" />
              With a Groundwork specialist
            </div>
            <div>
              <Icon name="check" size={14} style="color: var(--gw-green-600); vertical-align:-2px;" /> Tailored to your service lines
            </div>
          </div>
        }
      />

      {/* FAQ */}
      <section class="section" data-screen-label="FAQ">
        <div class="wrap">
          <SectionHead eyebrow="FAQ" title="Questions we hear from operators." center />
          <div class="faq">
            <FAQItem question="Is Groundwork built for a specific trade?" open>
              Groundwork is built for service businesses — landscape, home services, HVAC, plumbing, restoration,
              exteriors, and multi-service field operations. The stages, templates, and workflows are configurable
              to your service lines. It is not a general-purpose CRM re-marketed to contractors.
            </FAQItem>
            <FAQItem question="How does Groundwork handle multiple roles across office, sales, and field?">
              Each person has a role — owner, admin, office manager, sales rep, estimator, division manager, foreman,
              laborer, mechanic or view-only — and the server enforces what that role can see and do. Field crews use
              Field Mode in their phone's browser.
            </FAQItem>
            <FAQItem question="Can we import our existing clients, properties, and open deals?">
              Yes. You can import clients, properties and contacts from spreadsheets (up to 1,000 rows per file): you
              preview each import and approve it before anything is applied. For larger moves we help you map and
              import your records on a walkthrough call.
            </FAQItem>
            <FAQItem question="Does it integrate with QuickBooks and Google?">
              Groundwork works alongside QuickBooks rather than replacing it: you can import customers and open
              invoices from QuickBooks export files, and QuickBooks stays your books. A read-only QuickBooks Online
              connection is in development. Gmail and Google Calendar connect per user once your company's Google
              Workspace connection is set up. There is no public API yet. See{' '}
              <a href="/product/platform" style="color: var(--gw-forest-700); text-decoration: underline;">
                what connects today
              </a>
              .
            </FAQItem>
            <FAQItem question="What about the field crew? Do laborers need to learn a CRM?">
              No. Crew members use Field Mode on their phone: today's assigned work orders, the time clock and an
              end-of-day report. They don't see the pipeline, prices or admin screens.
            </FAQItem>
            <FAQItem question="How long does implementation take?">
              It depends on how much you move over at once. We recommend starting with one workflow, such as the
              pipeline or the schedule, and adding the rest step by step. We don't publish a fixed timeline because
              we haven't measured one across enough teams yet.
            </FAQItem>
            <FAQItem question="How is Groundwork priced?">
              Pricing is a monthly <strong>plan</strong> (Core, Growth, Pro or Enterprise) that includes a number of
              internal users, plus a flat rate for each additional user. <strong>Groundwork AI</strong> is a
              company-wide monthly allowance, not billed per user. Client-portal logins don't count as users. See{' '}
              <a href="/pricing" style="color: var(--gw-forest-700); text-decoration: underline;">
                pricing
              </a>
              , or a specialist will walk through it on the demo call.
            </FAQItem>
            <FAQItem question="Can I try Groundwork before committing?">
              Yes. Click through the sample workspace at any time — it uses fictional data — or book a 30-minute
              walkthrough where we map one of your own workflows in Groundwork.
            </FAQItem>
          </div>
        </div>
      </section>
    </Layout>
  )
}
