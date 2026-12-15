import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { SplitContent, MockFrame, MockFrameWithLink } from '../../components/SplitFeature'
import { PMMain, PMTitleRow, PMStats } from '../../components/ProductMock'

export function FinancialPage() {
  return (
    <Layout
      title="Financial — Groundwork CRM"
      description="Invoices, recorded payments, job costing and overhead tied to jobs, clients and properties. QuickBooks stays your books."
      path="/product/financial"
    >
      <SubpageHero
        eyebrow="Product · Financial"
        title={<>See the money without opening the&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">books.</em></>}
        lede="Invoices, recorded payments, job costs and overhead, attached to the client, property and job behind them. Groundwork is not your accounting system: QuickBooks stays your books. Groundwork is the operational layer alongside it."
        primaryLabel="Book a demo"
      />

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="Financial Overview"
            title="What you are owed, in one place."
            lede="Receivables, revenue by customer and sales tax reports from your own invoices, with each figure linked to the invoices behind it."
          >
            <SplitList
              items={[
                { num: '→', title: 'Receivables at a glance', body: 'What is outstanding and what is past due, from your invoices.' },
                { num: '→', title: 'Revenue & sales tax reports', body: 'Revenue by customer and sales tax, without a spreadsheet.' },
                { num: '→', title: 'Works alongside QuickBooks', body: 'Bring customers and open invoices over from QuickBooks export files. Nothing is written until a person reviews it, and QuickBooks stays your books.' },
                { num: '→', title: 'Deposits on estimates', body: 'Track deposits recorded by check or cash. Online deposits are in development.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="invoicing" label="Try invoice reporting yourself">
            <PMMain>
              <PMTitleRow title="Financial Snapshot" sub="OWNER VIEW · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Outstanding', value: '$48.2k' },
                  { label: 'Deposits MTD', value: '$24.9k', variant: 'sold' },
                  { label: 'Invoiced MTD', value: '$142k' },
                  { label: 'Past Due 30+', value: '$8.1k', variant: 'overdue' },
                ]}
              />
              <div class="pm-card">
                <div class="pm-card-h">
                  Recent Invoices <span class="chip">14 items</span>
                </div>
                <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr 0.7fr; gap: 8px; font-size: 10px; letter-spacing: 0.08em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 8px; border-bottom: 1px solid var(--gw-cream-300); margin-bottom: 6px;">
                  <span>Client</span><span>Job</span><span>Amount</span><span>Status</span>
                </div>
                {[
                  { client: 'R. Aleman', job: 'Full landscape', amount: '$84,000', tag: 'Paid', variant: 'rapport' },
                  { client: 'D. Patel', job: 'Hardscape', amount: '$52,000', tag: 'Deposit', variant: 'qual' },
                  { client: 'L. Ozawa', job: 'Maint. Contract', amount: '$1,200', tag: 'Past due', variant: 'red' },
                  { client: 'H. Marsh', job: 'Tree Removal', amount: '$8,200', tag: 'Sent', variant: 'website' },
                ].map((row, i) => (
                  <div style={`display: grid; grid-template-columns: 1.5fr 1fr 1fr 0.7fr; gap: 8px; font-size: 12px; padding: 8px 0;${i < 3 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <span style="font-weight:600;">{row.client}</span>
                    <span style="color: var(--gw-ink-500);">{row.job}</span>
                    <span>{row.amount}</span>
                    <span><span class={`tag tag-${row.variant}`}>{row.tag}</span></span>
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
            eyebrow="Money dashboard"
            title="The health question, answered in plain language."
            lede="Owners don't think in balance sheets. They think 'are we covering what it costs to keep the doors open?' The Money dashboard turns overhead recovery into one plain number, next to a short list of what to collect, bill and pay."
          >
            <SplitList
              items={[
                { num: '→', title: 'Overhead covered', body: "How much of this year's overhead your crews' posted hours have covered so far." },
                { num: '→', title: 'Plain-language framing', body: 'No jargon. "How we\'re tracking", the way an owner would actually say it.' },
                { num: '→', title: 'Tied to Rates & Overhead', body: 'Uses the burdened rates and overhead pools you set up, not a separate estimate.' },
                { num: '→', title: 'What needs doing', body: 'What to collect, what to bill, what to pay and what needs your decision, on one page.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="money" label="Try the Money dashboard yourself" minHeight={340}>
            <PMMain>
              <PMTitleRow title="Money" sub="OWNER · SAMPLE DATA" />
              <div style="background: var(--gw-cream-200); border-radius: 10px; padding: 20px; margin-top: 6px;">
                <div style="font-size: 12.5px; color: var(--gw-ink-700); margin-bottom: 10px;">
                  How we're tracking: <strong style="color: var(--gw-ink-900);">83%</strong> of what it costs to keep the doors open this year
                </div>
                <div style="height: 10px; background: var(--gw-cream-300); border-radius: 5px; overflow: hidden;">
                  <div style="width: 83%; height: 100%; background: linear-gradient(90deg, var(--gw-forest-600), var(--gw-green-500));"></div>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 10.5px; color: var(--gw-ink-500); margin-top: 8px;">
                  <span>Overhead pool · $612k</span>
                  <span>Covered · $508k</span>
                </div>
              </div>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <MockFrameWithLink panel="budget" label="Try Rates & Overhead yourself" minHeight={340}>
            <PMMain>
              <PMTitleRow title="Rates & Overhead" sub="LABOR · MACHINE · OVERHEAD · SAMPLE DATA" />
              <div class="pm-card" style="margin-bottom: 10px;">
                <div class="pm-card-h">Labor Rates <span class="chip">Crew A Install</span></div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                  {[
                    { label: 'Base wage', value: '$24.00/hr' },
                    { label: 'Burden (tax, comp, benefits)', value: '+$9.80/hr' },
                    { label: 'Equipment allocation', value: '+$4.10/hr' },
                    { label: 'Fully burdened rate', value: '$37.90/hr', strong: true },
                  ].map((r) => (
                    <div style={`background: ${r.strong ? 'var(--gw-forest-800)' : 'var(--gw-cream-200)'}; color: ${r.strong ? 'white' : 'inherit'}; border-radius: 6px; padding: 8px 10px;`}>
                      <div style={`font-size: 9.5px; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 2px; ${r.strong ? 'color: #B7CFC1;' : 'color: var(--gw-ink-500);'}`}>{r.label}</div>
                      <div style="font-size: 13px; font-weight: 600;">{r.value}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div class="pm-card" style="margin-bottom: 10px;">
                <div class="pm-card-h">Machine Rates <span class="chip">Fleet</span></div>
                {[
                  { name: 'Skid steer', rate: '$46.00/hr burdened' },
                  { name: '¾-ton dump truck', rate: '$31.50/hr burdened' },
                ].map((m, i) => (
                  <div style={`display: flex; justify-content: space-between; padding: 6px 0; font-size: 11.5px;${i < 1 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <span>{m.name}</span><span style="color: var(--gw-ink-500);">{m.rate}</span>
                  </div>
                ))}
              </div>
              <div class="pm-card">
                <div class="pm-card-h">Overhead Pools <span class="chip">Dated versions</span></div>
                <div style="font-size: 11.5px; color: var(--gw-ink-500); padding: 6px 0; border-bottom: 1px solid var(--gw-cream-300);">Shop & yard · $612k/yr pool · effective Jul 1</div>
                <div style="font-size: 11.5px; color: var(--gw-ink-500); padding: 6px 0;">Insurance & admin · $198k/yr pool · effective Jan 1</div>
              </div>
            </PMMain>
          </MockFrameWithLink>
          <SplitContent
            eyebrow="Rates & Overhead"
            title="What an hour of work really costs you."
            lede="Most CRMs let you type in a price. Rates & Overhead works out what an hour of labor and equipment really costs, with burden and overhead included, so you can see what each job cost you."
          >
            <SplitList
              items={[
                { num: '→', title: 'True burdened labor cost', body: 'Wage + payroll tax + workers comp + benefits, rolled into one rate.' },
                { num: '→', title: 'Equipment & overhead pools', body: 'Allocate fleet, tools, and overhead into the rate that prices the job.' },
                { num: '→', title: 'Dated rate versions', body: 'Saving a rate writes a new dated version instead of overwriting the old one.' },
                { num: '→', title: 'Job costing with confidence labels', body: 'See what each job cost in labor, equipment and overhead, with a confidence label on every number. Accurate once your rates are entered.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <MockFrame>
            <PMMain>
              <PMTitleRow title="Invoice #INV-2026-0184" sub="D. PATEL · HARDSCAPE INSTALL · SAMPLE" />
              <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 14px; margin-bottom: 12px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                  <span style="font-size: 11px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600;">Total invoiced</span>
                  <span style="font-family: var(--font-serif); font-size: 24px; font-weight: 500;">$52,000.00</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                  <span style="font-size: 12px; color: var(--gw-ink-500);">Deposit recorded, check (Jul 3)</span>
                  <span style="font-size: 12px; color: var(--gw-green-500);">−$15,600.00</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                  <span style="font-size: 12px; color: var(--gw-ink-500);">Balance due (Aug 15)</span>
                  <span style="font-size: 12px; font-weight: 600;">$36,400.00</span>
                </div>
              </div>
              <div style="display: flex; gap: 8px;">
                <button style="background: var(--gw-green-600); color: white; padding: 8px 14px; border-radius: 6px; font-size: 12px; font-weight: 500; border: none;">Record payment</button>
                <button style="background: white; border: 1px solid var(--gw-line); color: var(--gw-ink-900); padding: 8px 14px; border-radius: 6px; font-size: 12px; font-weight: 500;">Email invoice</button>
              </div>
            </PMMain>
          </MockFrame>
          <SplitContent
            eyebrow="Invoices & Payments"
            title="Create. Send. Record the payment."
            lede="Create invoices from jobs or accepted estimates, email them from Groundwork and record check or cash payments against them, in the same system that closed the deal."
          >
            <SplitList
              items={[
                { num: '→', title: 'Invoices tied to jobs', body: 'Each invoice links back to the estimate and job behind it.' },
                { num: '→', title: 'Record payments', body: 'Record deposits and check or cash payments against the balance.' },
                { num: '→', title: 'Void, not delete', body: 'Once money is recorded, an invoice is voided rather than deleted, so the history stays.' },
                { num: '→', title: 'Online payments (in development)', body: 'Online card and bank payments on invoices are in development and not yet available.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <RelatedCards
        items={[
          { href: '/product/sales', title: 'Sales', desc: 'Accepted estimates become invoices.' },
          { href: '/product/operations', title: 'Operations', desc: 'Crew hours feed job costing.' },
          { href: '/product/my-day', title: 'My Day', desc: 'What needs attention today.' },
          { href: '/product/admin', title: 'Admin', desc: 'Roles that decide who sees the money.' },
        ]}
      />

      <CTABand
        title={<>Stop chasing money you already <em>earned.</em></>}
        description="Bring a sample of your open invoices and we will show you how they would look in Groundwork."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
