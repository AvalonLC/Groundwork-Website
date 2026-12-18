import { Layout } from '../components/Layout'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { CTABand, SectionHead } from '../components/Blocks'
import { HeroWorkspaceMock } from '../components/HeroWorkspaceMock'
import { claim, displayable, STATE_LABEL, type Claim } from '../data/claims'
import { TRADES } from '../data/trades'
import { PUBLIC_PRODUCTS as PRODUCTS, productStatus } from '../data/products'

// Homepage (MKT-03, AvalonLC/Groundwork-Website#3), approved from the preview
// samples. Every product statement comes from src/data/claims.ts, and the
// product family comes from src/data/products.ts.

function Badge({ c }: { c: Claim }) {
  return <span class={`claim-badge claim-${c.state}`}>{STATE_LABEL[c.state]}</span>
}

const FLOW: { step: string; claimKey: string; title: string; body: string; snip: { label: string; value: string; sub: string } }[] = [
  {
    step: 'Lead',
    claimKey: 'pipeline',
    title: 'Capture the lead',
    body: 'Every call, form and referral lands on one pipeline with its own stage, owner and next follow-up.',
    snip: { label: 'New lead', value: 'Maya Ellison', sub: 'Patio refresh · Maple Ridge' },
  },
  {
    step: 'Estimate',
    claimKey: 'estimate_approval',
    title: 'Send the estimate',
    body: 'Build the estimate from your own price book. The client reviews it and approves it online in their portal.',
    snip: { label: 'Estimate', value: '$9,800', sub: 'Approved by client' },
  },
  {
    step: 'Job',
    claimKey: 'work_orders',
    title: 'Schedule the job',
    body: 'The approved scope becomes a work order on the schedule board. The crew sees it on their phone.',
    snip: { label: 'Crew A', value: 'Tue · 7:30', sub: 'Work order · 2 days' },
  },
  {
    step: 'Invoice',
    claimKey: 'invoicing',
    title: 'Invoice and see the cost',
    body: 'Invoice from the job, record the payment, and compare labor and equipment cost with what you charged.',
    snip: { label: 'Invoice', value: '$9,800', sub: 'Job cost vs. price' },
  },
]

const ROLES = [
  { icon: 'key', role: 'Owner', href: '/roles/owners', first: 'Pipeline, this week’s jobs and money owed, on one screen.' },
  { icon: 'clipboard', role: 'Office manager', href: '/roles/office-managers', first: 'The schedule board, open invoices and today’s follow-ups.' },
  { icon: 'briefcase', role: 'Sales rep', href: '/roles/sales-reps', first: 'A ranked follow-up list and the estimates waiting on clients.' },
  { icon: 'hard-hat', role: 'Foreman', href: '/roles/foremen', first: 'Today’s work orders, crew hours and the end-of-day report.' },
  { icon: 'boot', role: 'Crew', href: '/roles/laborers', first: 'Where to be, what to do and the time clock. Nothing else.' },
]

const ONBOARD = [
  { n: '1', title: 'Pick one workflow', body: 'Usually the pipeline or the schedule. Keep everything else as it is.' },
  { n: '2', title: 'Bring your list over', body: 'Import clients, properties and contacts from a spreadsheet. You preview every import and approve it before it is applied.' },
  { n: '3', title: 'Give each person their view', body: 'Owners, office, sales and crew each learn only the screens their role uses.' },
  { n: '4', title: 'Add the next workflow', body: 'When the first one is running, add estimates, scheduling or job costing.' },
]

export function HomePage() {
  const integrations = displayable('integrations')
  const security = displayable('security').filter((c) => c.state === 'available')
  const notYet = ['sec_mfa_sso', 'sec_certifications', 'online_payments', 'public_api'].map(claim)

  return (
    <Layout
      title="Groundwork: run your service business in one place"
      description="Manage customers, estimates, schedules, crews and job costs in one connected workspace. Keep the tools your business already relies on."
      path="/"
    >

      {/* Hero */}
      <header class="hero v2-hero" data-screen-label="Hero">
        <div class="hero-grid">
          <a href="/explore" class="hero-tag hero-tag-link">
            <span class="pill">Demo</span>
            Sample workspace with fictional data, no signup
            <Icon name="arrow" size={12} />
          </a>
          <h1>
            Run your service business <em>in one place.</em>
          </h1>
          <p class="lede">
            Manage customers, estimates, schedules, crews and job costs in one connected workspace. Keep the tools your
            business already relies on.
          </p>
          <div class="hero-ctas">
            <Button href="/explore" variant="primary" arrow>
              Explore the demo
            </Button>
            <Button href="/demo" variant="secondary">
              Book a walkthrough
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
            <span>QuickBooks stays your books</span>
          </div>

          <a href="/explore" class="hero-mobile-explore">
            <span class="hero-mobile-explore-icon">
              <Icon name="sparkle" size={18} />
            </span>
            <span class="hero-mobile-explore-text">
              <strong>Click around a sample workspace</strong>
              <span>Fictional data · no signup</span>
            </span>
            <Icon name="arrow" size={16} />
          </a>

          <HeroWorkspaceMock />
        </div>
      </header>

      {/* Product family (MKT-02) */}
      <section class="section v2-family" data-screen-label="Products">
        <div class="wrap">
          <SectionHead
            eyebrow="The Groundwork platform"
            title="One platform. A product for each part of the business."
            lede="Start with the CRM, then add what you need. Every product shares the same clients, properties, jobs and people, and each one is labelled with where it stands today."
          />
          <div class="v2-products">
            {PRODUCTS.map((p) => {
              const s = productStatus(p)
              return (
                <a class="v2-product" href={p.href === '/products' ? `/products#${p.key}` : p.href}>
                  <div class="v2-product-top">
                    <span class="v2-product-icon">
                      <Icon name={p.icon} size={20} />
                    </span>
                    <span class={`claim-badge claim-${s.state}`}>{s.label}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.tagline}</p>
                </a>
              )
            })}
          </div>
          <div class="v2-center">
            <Button href="/products" variant="secondary" arrow>
              See all products
            </Button>
          </div>
        </div>
      </section>

      {/* Lead → estimate → job → invoice */}
      <section class="section" data-screen-label="Workflow">
        <div class="wrap">
          <SectionHead
            eyebrow="One connected workflow"
            title="From the first call to the final invoice."
            lede="Each step picks up where the last one left off, so nobody re-types a client, a scope or a price."
          />
          <ol class="v2-flow">
            {FLOW.map((f, i) => {
              const c = claim(f.claimKey)
              return (
                <li class="v2-flow-step">
                  <div class="v2-flow-head">
                    <span class="v2-flow-num">{String(i + 1).padStart(2, '0')}</span>
                    <span class="v2-flow-name">{f.step}</span>
                    <Badge c={c} />
                  </div>
                  <div class="v2-flow-snip" aria-hidden="true">
                    <span class="v2-snip-label">{f.snip.label}</span>
                    <span class="v2-snip-value">{f.snip.value}</span>
                    <span class="v2-snip-sub">{f.snip.sub}</span>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </li>
              )
            })}
          </ol>
          <p class="v2-footnote">
            Payments are recorded against invoices by hand today. {claim('online_payments').copy} Job costing is accurate
            once your labor and equipment rates are entered.
          </p>
        </div>
      </section>

      {/* Roles */}
      <section class="section v2-band" data-screen-label="Roles">
        <div class="wrap">
          <SectionHead
            eyebrow="Built around roles"
            title="Everyone opens the screen built for their job."
            lede="The same records, seen through the view each person needs. The server enforces what each role can see and change."
          />
          <div class="v2-roles">
            {ROLES.map((r) => (
              <a class="v2-role" href={r.href}>
                <span class="v2-role-icon">
                  <Icon name={r.icon} size={18} />
                </span>
                <strong>{r.role}</strong>
                <span>{r.first}</span>
                <span class="v2-role-link">
                  See the {r.role.toLowerCase()} view <Icon name="arrow" size={12} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section class="section" data-screen-label="Integrations">
        <div class="wrap">
          <SectionHead
            eyebrow="Optional integrations"
            title="Keep the tools your business already relies on."
            lede="Groundwork works next to your accounting and email instead of replacing them. Each connection shows its status today."
          />
          <div class="v2-integrations">
            {integrations.map((c) => (
              <div class="v2-int">
                <div class="v2-int-head">
                  <strong>{c.name}</strong>
                  <Badge c={c} />
                </div>
                <p>{c.copy}</p>
                {c.prerequisites && <p class="v2-int-pre">{c.prerequisites}</p>}
              </div>
            ))}
          </div>
          <div class="v2-center">
            <Button href="/products/connect" variant="secondary" arrow>
              See every connection
            </Button>
          </div>
        </div>
      </section>

      {/* Onboarding */}
      <section class="section v2-band" data-screen-label="Onboarding">
        <div class="wrap">
          <SectionHead
            eyebrow="Getting started"
            title="Start with one workflow. Add the rest when it helps."
            lede="You don't have to switch everything at once. Keep your accounting and payroll tools, and move over one part of the business at a time."
          />
          <ol class="v2-onboard">
            {ONBOARD.map((s) => (
              <li>
                <span class="v2-onboard-n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p class="v2-footnote">{claim('rollout_time').copy}</p>
        </div>
      </section>

      {/* Founding Customer programme (owner direction 2026-12-15). An
          application, not a waitlist: the product is live today. */}
      <section class="section" data-screen-label="Founding customers">
        <div class="wrap">
          <div class="fc-home">
            <div>
              <span class="eyebrow">Founding customers</span>
              <h2>Become one of Groundwork’s first 20 service-business customers.</h2>
              <p class="lede">
                Groundwork is available today. We’re taking on a small number of founding customers and working with
                each one directly: we move your records over with you, you talk to the founder rather than a
                ticket queue, and you get preferred early pricing.
              </p>
            </div>
            <ul class="fc-home-list">
              <li><strong>White-glove migration.</strong> We plan the move with you and help import your customers, jobs and estimates.</li>
              <li><strong>Direct founder support.</strong> Questions and setup go straight to Groundwork’s founder.</li>
              <li><strong>Preferred early pricing.</strong> Agreed with you on a walkthrough call, in writing.</li>
            </ul>
            <div class="fc-home-actions">
              <Button href="/founding-customers" arrow>
                See the programme and apply
              </Button>
              <Button href="/explore" variant="secondary">
                Try the interactive demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Industry paths */}
      <section class="section" data-screen-label="Industries">
        <div class="wrap">
          <SectionHead
            eyebrow="By trade"
            title="Set up for the work you do."
            lede="Stages, templates and service lines are configurable for each trade. Pick yours to see an example setup."
          />
          <div class="v2-trades">
            {TRADES.map((t) => (
              <a class="v2-trade" href={`/trades/${t.slug}`}>
                <Icon name={t.icon} size={18} />
                <span>{t.name}</span>
              </a>
            ))}
            <a class="v2-trade v2-trade-all" href="/trades">
              <Icon name="arrow" size={18} />
              <span>All trades</span>
            </a>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section class="section v2-band" data-screen-label="Trust">
        <div class="wrap">
          <SectionHead
            eyebrow="Trust"
            title="What we can tell you today, and what isn't ready yet."
            lede="Every feature on this site is labelled with its status. If something isn't listed, we don't advertise it."
          />
          <div class="v2-trust">
            <div class="v2-trust-col">
              <h3>
                <Icon name="shield-check" size={18} /> In place today
              </h3>
              <ul>
                {security.map((c) => (
                  <li>
                    <strong>{c.name}.</strong> {c.copy}
                  </li>
                ))}
              </ul>
            </div>
            <div class="v2-trust-col">
              <h3>
                <Icon name="clock" size={18} /> Not offered yet
              </h3>
              <ul>
                {notYet.map((c) => (
                  <li>
                    <strong>{c.name}.</strong> {c.copy} <Badge c={c} />
                  </li>
                ))}
              </ul>
              <div class="v2-legend">
                <span class="claim-badge claim-available">{STATE_LABEL.available}</span>
                <span class="claim-badge claim-limited">{STATE_LABEL.limited}</span>
                <span class="claim-badge claim-in_development">{STATE_LABEL.in_development}</span>
              </div>
            </div>
          </div>
          <div class="v2-center">
            <Button href="/security" variant="secondary" arrow>
              Read the security page
            </Button>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Book a walkthrough"
        title={<>See one of <em>your</em> workflows in Groundwork.</>}
        description="A 30-minute walkthrough with the Groundwork team. Bring one workflow, such as sales follow-up, scheduling or job costing, and we'll show you how it would run."
        primaryLabel="Book a walkthrough"
        secondaryHref="/explore"
        secondaryLabel="Explore the demo"
        showLogin
      />
    </Layout>
  )
}
