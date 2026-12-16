import { Layout } from '../../components/Layout'
import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { CTABand, SectionHead, StatusBadge } from '../../components/Blocks'
import { claim, CLAIMS, STATE_LABEL, type Claim } from '../../data/claims'

// /products/connect: Groundwork Connect, integrations (MKT-04: "Connect
// catalog: availability per provider"). Each provider row is a registry claim.
// Planned integrations are named only where the banned-claim list allows it.
// Brand names that the list bans outright stay off the page, even with a "not
// available" label, so a crawler or chat answer can't pick them up as features.

function Row({ c }: { c: Claim }) {
  return (
    <div class="v2-int">
      <div class="v2-int-head">
        <strong>{c.name}</strong>
        <StatusBadge state={c.state} label={STATE_LABEL[c.state]} />
      </div>
      <p>{c.copy}</p>
      {c.prerequisites && <p class="v2-int-pre">{c.prerequisites}</p>}
    </div>
  )
}

export function ConnectPage() {
  const integrations = CLAIMS.filter((c) => c.area === 'integrations')
  const today = integrations.filter((c) => c.state === 'available' || c.state === 'limited')
  const building = [...integrations.filter((c) => c.state === 'in_development'), claim('bank_feed')]
  const framework = claim('connect_catalog')

  return (
    <Layout
      title="Groundwork Connect: integrations | Groundwork"
      description="What connects to Groundwork today, what needs your own account, and what is still in development, provider by provider."
      path="/products/connect"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Groundwork Connect</span>
          <h1 style="margin-top: 20px;">
            Keep the tools your business <em>already relies on.</em>
          </h1>
          <p class="lede">
            Groundwork works next to your accounting, email and phone tools instead of replacing them. Here is every
            connection, provider by provider, with its status today.
          </p>
          <div class="hero-ctas" style="margin-top: 32px;">
            <Button href="/demo" variant="primary" arrow>
              Book a walkthrough
            </Button>
            <Button href="/products" variant="secondary">
              All products
            </Button>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 24px;">
        <div class="wrap">
          <SectionHead
            eyebrow="Works today"
            title="Connected now, or with your own account."
            lede="“Available with setup” means it works once your company connects its own account. We'll do that with you during onboarding."
          />
          <div class="v2-integrations">
            {today.map((c) => (
              <Row c={c} />
            ))}
          </div>
        </div>
      </section>

      <section class="section v2-band">
        <div class="wrap">
          <SectionHead
            eyebrow="In development"
            title="Being built, and not switched on yet."
            lede="We list these so you can plan, not so you can buy on them. Each moves to “Available” only once it works for customers in production."
          />
          <div class="v2-integrations">
            {building.map((c) => (
              <Row c={c} />
            ))}
            <Row c={framework} />
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="v2-trust">
            <div class="v2-trust-col">
              <h3>
                <Icon name="shield-check" size={18} /> How Connect treats your accounts
              </h3>
              <ul>
                <li>
                  <strong>Your books stay yours.</strong> Groundwork never writes to QuickBooks. Imports are reviewed
                  by a person before anything is applied.
                </li>
                <li>
                  <strong>Your own accounts.</strong> Gmail, Google Calendar and texting run through your company’s own
                  accounts, not a shared Groundwork one.
                </li>
                <li>
                  <strong>Nothing goes out on its own.</strong> Automations create tasks and reminders for your team;
                  they don’t message customers by themselves.
                </li>
              </ul>
            </div>
            <div class="v2-trust-col">
              <h3>
                <Icon name="clock" size={18} /> Not available yet
              </h3>
              <ul>
                <li>
                  <strong>{claim('public_api').name}.</strong> {claim('public_api').copy}
                </li>
                <li>
                  <strong>Payroll providers.</strong> {claim('payroll').copy}
                </li>
                <li>
                  <strong>Other apps and automation tools.</strong> Not available yet. Tell us which tools you rely on:
                  it shapes what Connect builds next.
                </li>
              </ul>
              <div style="margin-top: 18px;">
                <Button href="/contact" variant="secondary" arrow>
                  Tell us what you use
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Book a walkthrough"
        title={<>Bring your tool list. We'll show you <em>what connects.</em></>}
        description="List the tools you run the business on, and we'll walk through which ones connect today, which need your own account, and what to keep as it is."
        primaryLabel="Book a walkthrough"
        secondaryHref="/products"
        secondaryLabel="All products"
      />
    </Layout>
  )
}
