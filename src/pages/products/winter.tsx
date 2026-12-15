import { Layout } from '../../components/Layout'
import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { CTABand, SectionHead, StatusBadge } from '../../components/Blocks'
import { claim, CLAIMS } from '../../data/claims'

// /products/winter: Groundwork Winter, snow and ice operations (MKT-04).
// It is a limited pilot, so every feature carries a "Pilot" badge, and GPS and
// device limits are stated on the page, as issue #3 requires. Winter has its
// own accent palette in the product (docs/stormforge/GROUNDWORK-WINTER.md);
// this page uses it only for the hero and the sample mock. Everything else is
// Groundwork's brand.

const COUNTERS = [
  { label: 'Assigned', value: '42' },
  { label: 'Completed', value: '29' },
  { label: 'Crews out', value: '6' },
  { label: 'Requires review', value: '3', warn: true },
  { label: 'Awaiting approval', value: '8' },
  { label: 'Ready to bill', value: '17' },
]

const ROUTES = [
  { name: 'Route 1 · North lots', crew: 'Crew A', done: 9, total: 12 },
  { name: 'Route 2 · Retail strip', crew: 'Crew B', done: 7, total: 7 },
  { name: 'Route 3 · Residential', crew: 'Crew C', done: 4, total: 11 },
]

export function WinterPage() {
  const winter = claim('winter')
  const features = CLAIMS.filter((c) => c.area === 'winter' && c.state !== 'planned')
  // The claims are held from public surfaces; this page renders only on preview hosts.
  const limits = [claim('winter_gps'), claim('winter_weather')]

  return (
    <Layout
      title="Snow & Ice Operations (private preview) | Groundwork"
      description="Snow agreements, storm dispatch, crew service logs and contract billing for snow and ice operations. Currently being tested in a private pilot."
      path="/products/winter"
      noindex
    >
      <div class="v2-preview-ribbon" role="note">
        Private preview · working name, not a final product name · not published on groundwork-crm.info
      </div>
      <section class="winter-hero">
        <div class="wrap winter-hero-grid">
          <div>
            <span class="eyebrow winter-eyebrow">Snow &amp; Ice Operations · private pilot</span>
            <h1>
              Command the <em>season.</em>
            </h1>
            <p class="lede">
              Snow and ice operations in one place: the agreements, the storm, the crews in the field and the bill that
              follows. Built on the same clients and properties as Groundwork CRM.
            </p>
            <div class="winter-pilot-note" role="note">
              <Icon name="clock" size={16} />
              <span>
                <strong>Status:</strong> {winter.prerequisites}
              </span>
            </div>
            <div class="hero-ctas" style="margin-top: 28px;">
              <Button href="/contact" variant="primary" arrow>
                Ask about the pilot
              </Button>
              <Button href="/products" variant="secondary">
                All products
              </Button>
            </div>
          </div>

          <div class="winter-mock" aria-label="Sample office console screen with fictional data">
            <div class="winter-mock-head">
              <span>Office console</span>
              <span class="winter-live">Storm active · sample data</span>
            </div>
            <div class="winter-counters">
              {COUNTERS.map((c) => (
                <div class={`winter-counter${c.warn ? ' warn' : ''}`}>
                  <span>{c.label}</span>
                  <strong>{c.value}</strong>
                </div>
              ))}
            </div>
            <div class="winter-routes">
              {ROUTES.map((r) => (
                <div class="winter-route">
                  <div class="winter-route-top">
                    <span>{r.name}</span>
                    <span>
                      {r.crew} · {r.done}/{r.total}
                    </span>
                  </div>
                  <div class="winter-bar">
                    <div style={`width: ${Math.round((r.done / r.total) * 100)}%`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <SectionHead
            eyebrow="Two apps, one season"
            title="An office console for planning. A crew app for the field."
            lede="The office plans, dispatches, reviews and bills from a desktop or tablet. Crew leaders work from their phone’s browser."
          />
          <div class="v2-trust">
            <div class="v2-trust-col">
              <h3>
                <Icon name="chart-bar" size={18} /> Office console
              </h3>
              <ul>
                <li>Storm status and six counters, from assigned to ready to bill.</li>
                <li>Dispatch by route or single site, with reassignment during the storm.</li>
                <li>Review queue: approve, reject or send back each service record.</li>
                <li>Draft invoices from the agreement, plus storm and season cost totals.</li>
              </ul>
            </div>
            <div class="v2-trust-col">
              <h3>
                <Icon name="smartphone" size={18} /> Crew app
              </h3>
              <ul>
                <li>Today’s route and site details on the phone.</li>
                <li>Start and Done for each visit, with salt used, notes and photos.</li>
                <li>Keeps working when the signal drops and sends records when it returns.</li>
                <li>English and Spanish.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section v2-band">
        <div class="wrap">
          <SectionHead
            eyebrow="What the pilot covers"
            title="From agreement to draft invoice."
            lede="Every feature below works in the pilot today. None of it is generally available yet."
          />
          <div class="v2-integrations">
            {features.map((c) => (
              <div class="v2-int">
                <div class="v2-int-head">
                  <strong>{c.name}</strong>
                  <StatusBadge state="limited" label="Pilot" />
                </div>
                <p>{c.copy}</p>
                {c.prerequisites && c.prerequisites !== 'Part of the private pilot.' && (
                  <p class="v2-int-pre">{c.prerequisites}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <SectionHead
            eyebrow="Limits, stated plainly"
            title="What it does not do yet."
            lede="Location, weather and phone apps are where snow software usually overpromises. Here is exactly where it stands."
          />
          <div class="v2-integrations">
            {limits.map((c) => (
              <div class="v2-int">
                <div class="v2-int-head">
                  <strong>{c.name}</strong>
                  <StatusBadge state={c.state} label={c.state === 'planned' ? 'Not available yet' : 'In development'} />
                </div>
                <p>{c.copy}</p>
              </div>
            ))}
            <div class="v2-int">
              <div class="v2-int-head">
                <strong>Phone apps</strong>
                <StatusBadge state="in_development" label="In development" />
              </div>
              <p>The crew app runs in the phone’s browser. A phone app is being built and tested; it is not published.</p>
            </div>
            <div class="v2-int">
              <div class="v2-int-head">
                <strong>Payments</strong>
                <StatusBadge state="in_development" label="In development" />
              </div>
              <p>It produces draft invoices for your review. It does not collect payments. {claim('online_payments').copy}</p>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Snow & ice operations"
        title={<>Run snow and ice on Groundwork <em>next season?</em></>}
        description="Currently being tested in a private landscape and snow-operations pilot. Tell us about your sites, crews and agreements, and we'll tell you honestly whether it fits."
        primaryHref="/contact"
        primaryLabel="Ask about the pilot"
        secondaryHref="/product"
        secondaryLabel="See Groundwork CRM"
      />
    </Layout>
  )
}
