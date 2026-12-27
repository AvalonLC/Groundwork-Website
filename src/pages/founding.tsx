import { Layout } from '../components/Layout'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { FAQItem, SectionHead } from '../components/Blocks'
import { claim } from '../data/claims'
import {
  CONTACT_CONSENT_TEXT,
  DEMO_INTEREST,
  HEADCOUNTS,
  LIMITS,
  MIGRATION_DATA,
  PRIVACY_CONSENT_TEXT,
  TIMEFRAMES,
  TRADES,
} from '../lib/founding/schema'
import { BOOKING_URL } from '../lib/founding/templates'
import { FOUNDING_CAMPAIGNS, REPLACES } from '../data/founding'
import { TRADE_STARTERS } from '../data/trade-starters'

// /founding-customers (owner direction, 2026-12-15, Phase 2). Positioning:
// "Apply to become one of Groundwork's first 20 service-business customers.
// Receive white-glove migration, direct founder support and preferred early
// pricing." No countdowns, no false urgency, no dollar amounts. Every product
// statement on this page comes from the claim registry's available features.

const WHO = [
  { icon: 'users', title: 'Service businesses with crews', body: 'Landscaping, snow, lawn care, HVAC, plumbing, electrical, pest control and other field-service companies that schedule people and send them to jobs.' },
  { icon: 'clipboard', title: 'Teams that have outgrown the patchwork', body: 'You run the business across spreadsheets, a whiteboard, text threads and a separate estimating tool, and things fall between them.' },
  { icon: 'user', title: 'Owners who want a say in the product', body: 'You’re willing to tell us what works and what doesn’t, and to talk with us regularly while you move over.' },
]


const BENEFITS = [
  { title: 'White-glove migration', body: 'We map your customers, properties and open work with you and do the import together, rather than handing you a spreadsheet template.' },
  { title: 'Direct founder support', body: 'You work directly with Groundwork’s founder during setup and after you go live, not through a ticket queue.' },
  { title: 'Preferred early pricing', body: 'Founding customers get early pricing, agreed in writing before you start. We don’t publish a price on this page.' },
  { title: 'A voice in what we build next', body: 'Your feedback goes straight into the roadmap. We’ll tell you plainly what we can and can’t take on.' },
]

const STEPS = [
  { title: 'Apply', body: 'Tell us about your company on the form below. It takes a few minutes.' },
  { title: 'Walkthrough', body: 'If it looks like a fit, we show you Groundwork on sample data and talk through how you work today.' },
  { title: 'Written proposal', body: 'Scope, the data that moves over, who on your team takes part, and pricing, all agreed in writing.' },
  { title: 'Migration and setup', body: 'We import your records with you and set up your workspace, users and permissions.' },
  { title: 'Go live, one workflow first', body: 'Most companies start with the pipeline or the schedule and keep their accounting and payroll tools.' },
]

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: any }) {
  return (
    <div class="fc-field" data-field={id}>
      <label for={`fc-${id}`} class="fc-label">
        {label}
      </label>
      {hint ? (
        <div class="fc-hint" id={`fc-${id}-hint`}>
          {hint}
        </div>
      ) : null}
      {children}
      <div class="fc-error" id={`fc-${id}-error`} data-error-for={id}></div>
    </div>
  )
}

function describedBy(id: string, hint = false) {
  return `${hint ? `fc-${id}-hint ` : ''}fc-${id}-error`
}

function Select({ id, options, required = true, selected }: { id: string; options: readonly string[]; required?: boolean; selected?: string }) {
  return (
    <select id={`fc-${id}`} name={id} required={required} aria-describedby={describedBy(id)} class="fc-input">
      <option value="">Choose one…</option>
      {options.map((o) => (
        <option selected={o === selected}>{o}</option>
      ))}
    </select>
  )
}

export function FoundingPage({ campaign }: { campaign?: string } = {}) {
  const migration = claim('assisted_migration')
  const imp = claim('csv_import')
  const camp = campaign ? FOUNDING_CAMPAIGNS[campaign] : undefined
  const starter = campaign ? TRADE_STARTERS[campaign] : undefined
  return (
    <Layout
      title={camp ? `Founding customers for ${camp.label} | Groundwork` : 'Founding customers | Groundwork'}
      description="Apply to become one of Groundwork's first 20 service-business customers. White-glove migration, direct founder support and preferred early pricing."
      // Campaign pages are for links in campaigns only: canonical to the main page, never indexed.
      path="/founding-customers"
      noindex={!!camp}
    >
      <section class="section subpage-hero" data-founding-page>
        <div class="wrap">
          <span class="eyebrow">{camp ? `Founding customers · ${camp.label}` : 'Founding customers'}</span>
          <h1 style="margin-top: 20px; max-width: 900px;">
            Become one of Groundwork’s first 20 <em>service-business customers.</em>
          </h1>
          <p class="lede" style="max-width: 760px;">
            Apply to become one of Groundwork’s first 20 service-business customers. Receive white-glove migration, direct
            founder support and preferred early pricing.
          </p>
          <div class="hero-ctas" style="margin-top: 28px;">
            <Button href="#apply" variant="primary" arrow>
              Apply now
            </Button>
            <Button href="/explore" variant="secondary">
              Try the interactive demo
            </Button>
          </div>
          <p class="fc-note">
            We review every application ourselves and reply either way. The interactive demo uses sample data.
          </p>
          {camp && starter ? (
            <div class="fc-campaign" aria-label={`Starting setup for ${camp.label}`}>
              <p class="fc-campaign-h">
                For {camp.label === camp.label.toUpperCase() ? camp.label : camp.label.toLowerCase()} companies, setup starts from suggested divisions, which you rename or replace:
              </p>
              <ul class="fc-chips">{starter.divisions.map((d) => <li>{d}</li>)}</ul>
            </div>
          ) : null}
        </div>
      </section>

      <section class="section" style="padding-top: 16px;">
        <div class="wrap">
          <SectionHead eyebrow="Who it’s for" title="Built for companies that run crews." />
          <ul class="v2-onboard v2-onboard-3">
            {WHO.map((w) => (
              <li>
                <span class="v2-onboard-n" style="background: var(--gw-green-050); color: var(--gw-forest-700);">
                  <Icon name={w.icon} size={16} />
                </span>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section class="section v2-band">
        <div class="wrap">
          <SectionHead
            eyebrow="What it replaces"
            title="The patchwork, in one connected workspace."
            lede="Everything listed here is available in Groundwork today."
          />
          <div class="fc-replace" role="list">
            {REPLACES.map((r) => (
              <div class="fc-replace-row" role="listitem">
                <span class="fc-before">{r.before}</span>
                <span class="fc-arrow" aria-hidden="true">
                  →
                </span>
                <span class="fc-after">{r.after}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <div>
            <span class="eyebrow">Migration</span>
            <h2 style="margin-top: 20px;">We move your records with you.</h2>
            <p class="lede">{migration.copy}</p>
            <ul class="v2-checks">
              <li>Customers, contacts and properties from spreadsheets or exports.</li>
              <li>Customers and open invoices from QuickBooks export files.</li>
              <li>We preview every import with you before it’s applied.</li>
            </ul>
            <p class="v2-footnote">{imp.prerequisites}</p>
          </div>
          <div>
            <span class="eyebrow">Onboarding</span>
            <h2 style="margin-top: 20px;">Set up with a person, not a checklist.</h2>
            <p class="lede">
              We set up your workspace, users and permissions with you, train the office first, then the crews on Field
              Mode. You start with one workflow and add the rest when you’re ready.
            </p>
            <p class="v2-footnote">There’s no fixed rollout timeline: we agree the plan with you.</p>
          </div>
        </div>
      </section>

      <section class="section v2-band">
        <div class="wrap">
          <SectionHead eyebrow="What founding customers get" title="Early access, with real support." />
          <div class="v2-integrations">
            {BENEFITS.map((b) => (
              <div class="v2-int">
                <div class="v2-int-head">
                  <strong>{b.title}</strong>
                </div>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <SectionHead
            eyebrow="Qualification"
            title="What makes a good fit."
            lede="We’re choosing a small group so we can support each company properly. A good fit usually looks like this:"
          />
          <ul class="v2-checks fc-qual">
            <li>You run a service business with at least one crew or field employee.</li>
            <li>You’re ready to move off your current tools within the next few months.</li>
            <li>Someone in your company can own the setup with us.</li>
            <li>You’re happy to give regular, honest feedback.</li>
          </ul>
          <p class="v2-footnote">
            Applying doesn’t commit you to anything and doesn’t guarantee a place. If it isn’t the right time, we’ll say so.
          </p>
        </div>
      </section>

      <section class="section v2-band">
        <div class="wrap">
          <SectionHead eyebrow="How it works" title="From application to go-live." />
          <ol class="v2-onboard">
            {STEPS.map((s, i) => (
              <li>
                <span class="v2-onboard-n">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section class="section" id="apply" aria-labelledby="apply-head" tabindex={-1}>
        <div class="wrap fc-apply">
          <div class="fc-apply-intro">
            <span class="eyebrow">Application</span>
            <h2 id="apply-head" style="margin-top: 20px;">
              Apply to be a founding customer.
            </h2>
            <p class="lede">All fields are required unless marked optional.</p>
            <div class="fc-privacy" id="fc-privacy">
              <strong>How we use your application.</strong> We store it in Groundwork’s own CRM so we can review it and
              follow up with you. We don’t sell it or add you to a mailing list. Read the{' '}
              <a href="/privacy#founding">privacy notice</a>. Questions: <a href="mailto:contact@groundwork-crm.com">contact@groundwork-crm.com</a>.
            </div>
          </div>

          {/* method=post keeps answers out of the URL even if the script never
              runs; the script always handles the submit itself. */}
          <noscript>
            <p class="fc-privacy">
              This form needs JavaScript. You can also apply by email at{' '}
              <a href="mailto:contact@groundwork-crm.com">contact@groundwork-crm.com</a>.
            </p>
          </noscript>
          <form class="fc-form" data-founding-form method="post" action="/api/founding-application" novalidate aria-describedby="fc-privacy">
            <input type="hidden" name="applicationId" value="" />
            <div class="form-hp" aria-hidden="true">
              <label>
                Leave this empty
                <input type="text" name="website_url" tabindex={-1} autocomplete="off" />
              </label>
            </div>

            <fieldset class="fc-fieldset">
              <legend>About you</legend>
              <div class="fc-grid-2">
                <Field id="firstName" label="First name">
                  <input id="fc-firstName" class="fc-input" name="firstName" autocomplete="given-name" required maxlength={LIMITS.name} aria-describedby={describedBy('firstName')} />
                </Field>
                <Field id="lastName" label="Last name">
                  <input id="fc-lastName" class="fc-input" name="lastName" autocomplete="family-name" required maxlength={LIMITS.name} aria-describedby={describedBy('lastName')} />
                </Field>
              </div>
              <div class="fc-grid-2">
                <Field id="email" label="Work email">
                  <input id="fc-email" class="fc-input" name="email" type="email" autocomplete="email" required maxlength={LIMITS.email} aria-describedby={describedBy('email')} />
                </Field>
                <Field id="phone" label="Phone">
                  <input id="fc-phone" class="fc-input" name="phone" type="tel" autocomplete="tel" required maxlength={LIMITS.phone} aria-describedby={describedBy('phone')} />
                </Field>
              </div>
            </fieldset>

            <fieldset class="fc-fieldset">
              <legend>Your company</legend>
              <div class="fc-grid-2">
                <Field id="company" label="Company">
                  <input id="fc-company" class="fc-input" name="company" autocomplete="organization" required maxlength={LIMITS.company} aria-describedby={describedBy('company')} />
                </Field>
                <Field id="website" label="Website (optional)">
                  <input id="fc-website" class="fc-input" name="website" type="url" inputmode="url" autocomplete="url" maxlength={LIMITS.website} aria-describedby={describedBy('website')} />
                </Field>
              </div>
              <div class="fc-grid-2">
                <Field id="trade" label="Trade or service category">
                  <Select id="trade" options={TRADES} selected={camp?.trade} />
                </Field>
                <Field id="serviceArea" label="Primary service area" hint="City, county or region">
                  <input id="fc-serviceArea" class="fc-input" name="serviceArea" required maxlength={LIMITS.serviceArea} aria-describedby={describedBy('serviceArea', true)} />
                </Field>
              </div>
              <div class="fc-grid-2">
                <Field id="officeEmployees" label="Office employees">
                  <Select id="officeEmployees" options={HEADCOUNTS} />
                </Field>
                <Field id="fieldEmployees" label="Field employees">
                  <Select id="fieldEmployees" options={HEADCOUNTS} />
                </Field>
              </div>
            </fieldset>

            <fieldset class="fc-fieldset">
              <legend>How you work today</legend>
              <Field id="currentSoftware" label="Current CRM or software" hint="For example: spreadsheets, QuickBooks, another field-service app">
                <input id="fc-currentSoftware" class="fc-input" name="currentSoftware" required maxlength={LIMITS.currentSoftware} aria-describedby={describedBy('currentSoftware', true)} />
              </Field>
              <Field id="problem" label="What’s the most serious problem you want to solve?">
                <textarea id="fc-problem" class="fc-input" name="problem" rows={4} required maxlength={LIMITS.problem} aria-describedby={describedBy('problem')}></textarea>
              </Field>
              <div class="fc-field" data-field="migrationData">
                <fieldset class="fc-checks" aria-describedby="fc-migrationData-error">
                  <legend class="fc-label">What data would you want to move over?</legend>
                  {MIGRATION_DATA.map((m, i) => (
                    <label class="fc-check">
                      <input type="checkbox" name="migrationData" value={m} id={i === 0 ? 'fc-migrationData' : undefined} /> {m}
                    </label>
                  ))}
                </fieldset>
                <div class="fc-error" id="fc-migrationData-error" data-error-for="migrationData"></div>
              </div>
              <div class="fc-grid-2">
                <Field id="timeframe" label="When would you like to launch?">
                  <Select id="timeframe" options={TIMEFRAMES} />
                </Field>
                <Field id="demoInterest" label="Would you like a demo?">
                  <Select id="demoInterest" options={DEMO_INTEREST} />
                </Field>
              </div>
            </fieldset>

            <div class="fc-field" data-field="consent">
              <label class="fc-check fc-consent">
                <input type="checkbox" name="consentPrivacy" id="fc-consent" required aria-describedby="fc-consent-error" /> {PRIVACY_CONSENT_TEXT}{' '}
                <a href="/privacy#founding">Privacy notice</a>.
              </label>
              <label class="fc-check fc-consent">
                <input type="checkbox" name="consentContact" required aria-describedby="fc-consent-error" /> {CONTACT_CONSENT_TEXT}
              </label>
              <div class="fc-error" id="fc-consent-error" data-error-for="consent"></div>
            </div>

            <div class="fc-form-error" role="alert" aria-live="assertive" data-form-error></div>
            <button type="submit" class="btn btn-primary fc-submit">
              Submit application <span class="arrow">→</span>
            </button>
          </form>

          <div class="fc-done" data-founding-done hidden tabindex={-1} aria-labelledby="fc-done-head">
            <h2 id="fc-done-head">Thanks, we’ve received your application.</h2>
            <p class="lede">
              Your reference is <strong data-founding-ref></strong>. We read every application ourselves and will reply by
              email either way.
            </p>
            <div class="fc-next">
              <h3>Next step: book a walkthrough</h3>
              <p>If you’d like to see Groundwork now, pick a time for a walkthrough. You can also wait to hear from us.</p>
              <a class="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener" data-demo-booking-link>
                Book a walkthrough <span class="arrow">→</span>
                <span class="sr-only"> (opens Google Calendar in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="section v2-band">
        <div class="wrap" style="max-width: 820px;">
          <SectionHead eyebrow="Questions" title="Founding customer FAQ" />
          <div class="faq">
            <FAQItem question="Does applying commit me to anything?">
              No. Applying starts a conversation. Nothing is agreed until we both sign a written proposal.
            </FAQItem>
            <FAQItem question="How much does it cost?">
              Founding customers get preferred early pricing, agreed in writing before anything starts. We don’t publish a
              price yet. See the <a href="/pricing">pricing page</a> for why.
            </FAQItem>
            <FAQItem question="Why only 20?">
              So we can give each company direct founder support and a hands-on migration. When the group is full we’ll say
              so on this page.
            </FAQItem>
            <FAQItem question="What does white-glove migration include?">
              We map your existing records with you, import them together and check the results with you. Large or unusual
              data sets are scoped on the walkthrough call.
            </FAQItem>
            <FAQItem question="Do I have to replace my accounting or payroll software?">
              No. Groundwork works alongside them. It imports from QuickBooks export files and doesn’t run payroll.
            </FAQItem>
            <FAQItem question="What happens to my application data?">
              It’s stored in the Groundwork CRM so we can review it and follow up. You can ask us to delete it at any time by
              emailing <a href="mailto:contact@groundwork-crm.com">contact@groundwork-crm.com</a>.
            </FAQItem>
          </div>
        </div>
      </section>
    </Layout>
  )
}
