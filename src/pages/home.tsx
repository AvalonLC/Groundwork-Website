import { Layout } from '../components/Layout'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { CTABand, SectionHead } from '../components/Blocks'
import { BrowserFrame, PhoneFrame, SampleLabel, ShotImg, SHOTS, type Shot } from '../components/ProductShots'
import { FAQItem } from '../components/Blocks'
import { FAQS } from '../data/faq'
import { claim, displayable, STATE_LABEL, type Claim } from '../data/claims'
import { TRADES } from '../data/trades'
import { PUBLIC_PRODUCTS as PRODUCTS, productStatus } from '../data/products'

// Homepage (MKT-03, AvalonLC/Groundwork-Website#3), approved from the preview
// samples. Every product statement comes from src/data/claims.ts, and the
// product family comes from src/data/products.ts.

function Badge({ c }: { c: Claim }) {
  return <span class={`claim-badge claim-${c.state}`}>{STATE_LABEL[c.state]}</span>
}

const FLOW: { step: string; claimKey: string; title: string; body: string; shot: Shot }[] = [
  {
    step: 'Lead',
    claimKey: 'pipeline',
    title: 'Capture the lead',
    body: 'Every call, form and referral lands on one pipeline with its own stage, owner and next follow-up.',
    shot: SHOTS.lead,
  },
  {
    step: 'Estimate',
    claimKey: 'estimate_approval',
    title: 'Send the estimate',
    body: 'Build the estimate from your own price book. The client reviews it and approves it online in their portal.',
    shot: SHOTS.estimate,
  },
  {
    step: 'Job',
    claimKey: 'work_orders',
    title: 'Schedule the job',
    body: 'The approved scope becomes a work order on the schedule board. The crew sees it on their phone.',
    shot: SHOTS.schedule,
  },
  {
    step: 'Invoice',
    claimKey: 'invoicing',
    title: 'Invoice and see the cost',
    body: 'Invoice from the job, record the payment, and compare labor and equipment cost with what you charged.',
    shot: SHOTS.invoice,
  },
]

// Product family, grouped by where each product stands today (no empty grid cells).
const FAMILY_GROUPS: { state: string[]; title: string }[] = [
  { state: ['available'], title: 'Available today' },
  { state: ['limited'], title: 'Partly available' },
  { state: ['in_development', 'planned'], title: 'In development' },
]

// Homepage FAQ: a short selection from src/data/faq.ts (the full list is /faq).
const HOME_FAQ = [0, 2, 4, 5, 7, 8].map((i) => FAQS[i])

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
  const family = PRODUCTS.map((p) => ({ p, s: productStatus(p) }))

  return (
    <Layout
      title="Groundwork: run your service business in one place"
      description="Manage customers, estimates, schedules, crews and job costs in one connected workspace. Keep the tools your business already relies on."
      path="/"
    >

      {/* Hero: copy left (45%), real product screens right (55%). On phones: copy, CTAs, then the preview. */}
      <header class="hero v2-hero pv-hero" data-screen-label="Hero">
        <div class="pv-hero-grid">
          <div class="pv-hero-copy">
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
                <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="4 12 10 18 20 6" />
                </svg>
                Start with one workflow
              </span>
              <span class="dot"></span>
              <span>QuickBooks stays your books</span>
            </div>
          </div>
          <figure class="pv-hero-shots">
            <div class="pv-hero-stage">
              <BrowserFrame shot={SHOTS.workspace} eager sizes="(max-width: 980px) 100vw, 640px" />
              <div class="pv-hero-phone">
                <PhoneFrame shot={SHOTS.field} eager sizes="(max-width: 980px) 34vw, 200px" />
              </div>
            </div>
            <figcaption>
              <SampleLabel>Real Groundwork screens: office estimates and a foreman’s Field Mode. Every company, person, address and number is fictional.</SampleLabel>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Lead → estimate → job → invoice, shown with the real screens */}
      <section class="section" data-screen-label="Workflow">
        <div class="wrap">
          <SectionHead
            eyebrow="One connected workflow"
            title="From the first call to the final invoice."
            lede="Each step picks up where the last one left off, so nobody re-types a client, a scope or a price."
          />
          <ol class="pv-flow">
            {FLOW.map((f, i) => {
              const c = claim(f.claimKey)
              return (
                <li class="pv-flow-step">
                  <div class="pv-flow-text">
                    <div class="v2-flow-head">
                      <span class="v2-flow-num">{String(i + 1).padStart(2, '0')}</span>
                      <span class="v2-flow-name">{f.step}</span>
                      <Badge c={c} />
                    </div>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </div>
                  <div class="pv-flow-shot">
                    <ShotImg shot={f.shot} sizes="(max-width: 980px) 100vw, 720px" />
                  </div>
                </li>
              )
            })}
          </ol>
          <SampleLabel />
          <p class="v2-footnote">
            Payments are recorded against invoices by hand today. {claim('online_payments').copy} Job costing is accurate
            once your labor and equipment rates are entered.
          </p>
        </div>
      </section>

      {/* Product family, grouped by availability */}
      <section class="section v2-family" data-screen-label="Products">
        <div class="wrap">
          <SectionHead
            eyebrow="The Groundwork platform"
            title="One platform. A product for each part of the business."
            lede="Start with the CRM, then add what you need. Every product shares the same clients, properties, jobs and people, and each one is labelled with where it stands today."
          />
          <div class="pv-family">
            {FAMILY_GROUPS.map((g) => {
              const items = family.filter(({ s }) => g.state.includes(s.state))
              if (!items.length) return null
              return (
                <div class="pv-family-group">
                  <h3 class="pv-family-title">{g.title}</h3>
                  <div class="pv-family-list">
                    {items.map(({ p, s }) => (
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
                    ))}
                  </div>
                </div>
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

      {/* Office and field: roles, with the real Field Mode screen */}
      <section class="section" data-screen-label="Roles">
        <div class="wrap pv-roles-wrap">
          <div>
            <SectionHead
              eyebrow="Built around roles"
              title="Everyone opens the screen built for their job."
              lede="The same records, seen through the view each person needs. The server enforces what each role can see and change."
            />
            <div class="pv-roles">
              {ROLES.map((r) => (
                <a class="pv-role" href={r.href}>
                  <span class="v2-role-icon">
                    <Icon name={r.icon} size={18} />
                  </span>
                  <span class="pv-role-text">
                    <strong>{r.role}</strong>
                    <span>{r.first}</span>
                  </span>
                  <Icon name="arrow" size={14} />
                </a>
              ))}
            </div>
          </div>
          <figure class="pv-roles-shot">
            <PhoneFrame shot={SHOTS.field} sizes="(max-width: 980px) 60vw, 300px" />
            <figcaption>
              <SampleLabel>Field Mode for a foreman: today’s job, crew and time clock. Sample account.</SampleLabel>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Trade spotlight: the existing /trades pages */}
      <section class="section v2-band" data-screen-label="Industries">
        <div class="wrap">
          <SectionHead
            eyebrow="By trade"
            title="Set up for the work you do."
            lede={claim('trade_starter').copy}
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

      {/* Short trust + integrations */}
      <section class="section" data-screen-label="Trust">
        <div class="wrap">
          <SectionHead
            eyebrow="Trust and connections"
            title="What we can tell you today, and what isn't ready yet."
            lede="Every feature on this site is labelled with its status. If something isn't listed, we don't advertise it."
          />
          <div class="pv-trust">
            <div class="pv-trust-col">
              <h3>
                <Icon name="shield-check" size={18} /> In place today
              </h3>
              <ul>
                {security.map((c) => (
                  <li>{c.name}</li>
                ))}
              </ul>
            </div>
            <div class="pv-trust-col">
              <h3>
                <Icon name="clock" size={18} /> Not offered yet
              </h3>
              <ul>
                {notYet.map((c) => (
                  <li>
                    {c.name} <Badge c={c} />
                  </li>
                ))}
              </ul>
            </div>
            <div class="pv-trust-col">
              <h3>
                <Icon name="plug" size={18} /> Connections
              </h3>
              <ul>
                {integrations.map((c) => (
                  <li>
                    {c.name} <Badge c={c} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div class="v2-center pv-trust-links">
            <Button href="/security" variant="secondary" arrow>
              Read the security page
            </Button>
            <Button href="/products/connect" variant="secondary" arrow>
              See every connection
            </Button>
          </div>
        </div>
      </section>

      {/* Getting started */}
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

      {/* FAQ */}
      <section class="section" data-screen-label="FAQ">
        <div class="wrap pv-faq-wrap">
          <SectionHead eyebrow="FAQ" title="Straight answers." lede="Including what Groundwork doesn’t do yet." />
          <div class="faq">
            {HOME_FAQ.map((f) => (
              <FAQItem question={f.q}>
                {f.a}
                {f.link ? (
                  <>
                    {' '}
                    <a href={f.link.href} class="pv-faq-link">
                      {f.link.label}
                    </a>
                    .
                  </>
                ) : null}
              </FAQItem>
            ))}
          </div>
          <div class="v2-center">
            <Button href="/faq" variant="secondary" arrow>
              All questions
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
