import { Layout } from '../../components/Layout'
import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { CTABand, SectionHead } from '../../components/Blocks'
import { MockFrame } from '../../components/SplitFeature'
import { PMMain, PMTitleRow } from '../../components/ProductMock'
import { claim, STATE_LABEL, type Claim } from '../../data/claims'

// MKT-04 product page prototype: Finance (AvalonLC/Groundwork-Website#3).
// It is served only on preview hosts at /preview/product/financial. The page
// draws the line the spec asks for: job costing and invoicing happen in
// Groundwork, while the ledger, tax filing and payroll stay in your accounting
// tools. All copy comes from src/data/claims.ts.

function Badge({ c }: { c: Claim }) {
  return <span class={`claim-badge claim-${c.state}`}>{STATE_LABEL[c.state]}</span>
}

const JOB = {
  name: 'Patio refresh · 118 Sample Lane',
  price: 9800,
  lines: [
    { label: 'Labor · 96 crew hours at a burdened $37.90', cost: 3638 },
    { label: 'Equipment · skid steer 14 h at $46.00', cost: 644 },
    { label: 'Overhead share (from your overhead pools)', cost: 2210 },
  ],
}

const fmt = (n: number) => '$' + n.toLocaleString('en-US')

export function FinancialV2Page() {
  const inGroundwork = ['job_costing', 'rates_overhead', 'invoicing', 'quickbooks_import'].map(claim)
  const elsewhere = ['accounting_ledger', 'payroll'].map(claim)
  const coming = ['online_payments', 'quickbooks_connection', 'bank_feed'].map(claim)
  const jc = claim('job_costing')
  const cost = JOB.lines.reduce((a, l) => a + l.cost, 0)
  const margin = JOB.price - cost
  const pct = Math.round((margin / JOB.price) * 100)

  return (
    <Layout
      title="Job costing and invoicing | Groundwork CRM"
      description="See what each job really cost in labor, equipment and overhead, and invoice from the job. QuickBooks stays your books, and your payroll provider stays your payroll."
      path="/product/financial"
      noindex
    >
      <div class="v2-preview-ribbon" role="note">
        Prototype for review · not the live page
      </div>

      <section class="section subpage-hero v2-sub-hero">
        <div class="wrap">
          <span class="eyebrow">Product · Finance</span>
          <h1 style="margin-top: 20px;">
            Know what each job <em>really cost.</em>
          </h1>
          <p class="lede">
            Groundwork turns crew hours, equipment time and your overhead into a cost for every job, next to what you
            charged. Invoices go out from the same job. Your books stay in QuickBooks, and payroll stays with your
            provider.
          </p>
          <div class="hero-ctas">
            <Button href="/explore" variant="primary" arrow>
              Explore the demo
            </Button>
            <Button href="/demo" variant="secondary">
              Book a walkthrough
            </Button>
          </div>
        </div>
      </section>

      {/* Job costing example */}
      <section class="section">
        <div class="wrap split">
          <div>
            <span class="eyebrow">Job costing</span>
            <h2 style="margin-top: 20px;">Price, cost and margin on every job.</h2>
            <p class="lede" style="margin-bottom: 24px;">
              {jc.copy} {jc.prerequisites}
            </p>
            <ul class="v2-checks">
              <li>Labor is costed at a fully burdened rate covering wage, payroll tax, workers’ comp and benefits.</li>
              <li>Equipment and overhead are allocated from the rate tables and pools you set.</li>
              <li>Rates are saved as dated versions, so last season’s jobs keep last season’s costs.</li>
            </ul>
          </div>
          <MockFrame minHeight={360}>
            <PMMain>
              <PMTitleRow title="Job cost" sub="SAMPLE DATA · FICTIONAL JOB" />
              <div class="pm-card">
                <div class="pm-card-h">
                  {JOB.name} <span class="chip">Estimated</span>
                </div>
                {JOB.lines.map((l) => (
                  <div class="v2-cost-row">
                    <span>{l.label}</span>
                    <span>{fmt(l.cost)}</span>
                  </div>
                ))}
                <div class="v2-cost-row v2-cost-total">
                  <span>Total cost</span>
                  <span>{fmt(cost)}</span>
                </div>
                <div class="v2-cost-row">
                  <span>Price on the accepted estimate</span>
                  <span>{fmt(JOB.price)}</span>
                </div>
                <div class="v2-cost-margin">
                  <span>Margin</span>
                  <strong>
                    {fmt(margin)} · {pct}%
                  </strong>
                </div>
              </div>
            </PMMain>
          </MockFrame>
        </div>
      </section>

      {/* The line between Groundwork and your books */}
      <section class="section v2-band">
        <div class="wrap">
          <SectionHead
            eyebrow="Where Groundwork stops"
            title="The operational side of the money. Not the books."
            lede="Groundwork tracks the money around the work: estimates, job costs, invoices and payments you record. Your ledger, tax filing and payroll stay in the tools you use today."
          />
          <div class="v2-split-compare">
            <div class="v2-compare-col">
              <h3>
                <Icon name="check-circle" size={18} /> In Groundwork
              </h3>
              <ul>
                {inGroundwork.map((c) => (
                  <li>
                    <div class="v2-int-head">
                      <strong>{c.name}</strong>
                      <Badge c={c} />
                    </div>
                    <p>{c.copy}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div class="v2-compare-col v2-compare-out">
              <h3>
                <Icon name="building" size={18} /> Stays in your accounting tools
              </h3>
              <ul>
                {elsewhere.map((c) => (
                  <li>
                    <strong>{c.name}</strong>
                    <p>{c.copy}</p>
                  </li>
                ))}
                <li>
                  <strong>Tax filing and financial statements</strong>
                  <p>Groundwork reports revenue and sales tax from your invoices. Filing and statements stay with your accountant.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* In development */}
      <section class="section">
        <div class="wrap">
          <SectionHead
            eyebrow="Not available yet"
            title="What's still in development."
            lede="These are built or being built, and they are not switched on for customers. We'll update this page when they are."
          />
          <div class="v2-integrations">
            {coming.map((c) => (
              <div class="v2-int">
                <div class="v2-int-head">
                  <strong>{c.name}</strong>
                  <Badge c={c} />
                </div>
                <p>{c.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Book a walkthrough"
        title={<>Bring one job. We'll show you <em>what it cost.</em></>}
        description="Bring your labor rates and one recent job, and we'll set up the rates and walk through its cost and margin in Groundwork."
        primaryLabel="Book a walkthrough"
        secondaryHref="/explore"
        secondaryLabel="Explore the demo"
      />
    </Layout>
  )
}
