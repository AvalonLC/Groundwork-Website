import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { SplitContent, MockFrame, MockFrameWithLink } from '../../components/SplitFeature'
import { PMCard, PMMain, PMTitleRow, PMStats } from '../../components/ProductMock'
import { Icon } from '../../components/Icon'

export function SalesPage() {
  return (
    <Layout
      title="Sales — Groundwork CRM"
      description="Pipeline, leads, follow-ups, estimates and online estimate approval, on one client record."
      path="/product/sales"
    >
      <SubpageHero
        eyebrow="Product · Sales"
        title={<>The pipeline is the&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">product.</em></>}
        lede="Leads in Groundwork move through stages you name, such as Intake, Discovery, Budget, Decision and Won. Follow-up tasks, reminders and your own price list sit alongside each deal."
        primaryLabel="Book a sales demo"
      />

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="Pipeline"
            title="A stage system that matches how you actually sell."
            lede="A drag-and-drop pipeline board with your own stages. Name them the way your team sells, and see what is due and overdue on every deal."
          >
            <SplitList
              items={[
                { num: '→', title: 'Your own stages', body: 'For example Intake → Discovery → Budget → Decision → Won.' },
                { num: '→', title: 'Follow-up reminders', body: 'Automations create tasks and reminders for your team. Nothing goes to a customer automatically.' },
                { num: '→', title: 'Deals going quiet', body: 'The coach view flags stalled deals, stale leads and unanswered estimates.' },
                { num: '→', title: 'Drag-and-drop board', body: 'Move a deal to its next stage with a drag.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="pipeline" label="Try the pipeline yourself">
            <PMMain>
              <PMTitleRow title="Pipeline" sub="SALES · SAMPLE DATA" />
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
                <div>
                  <div style="font-size: 10px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 8px; border-bottom: 2px solid var(--gw-forest-600); margin-bottom: 10px;">Discovery · 8</div>
                  <div style="background: var(--gw-cream-200); border-radius: 6px; padding: 10px; margin-bottom: 6px;"><div style="font-size: 12px; font-weight: 600;">Hannah Marsh</div><div style="font-size: 10.5px; color: var(--gw-ink-500);">Tree Removal · $8.2k</div></div>
                  <div style="background: var(--gw-cream-200); border-radius: 6px; padding: 10px;"><div style="font-size: 12px; font-weight: 600;">Owen Brightwater</div><div style="font-size: 10.5px; color: var(--gw-ink-500);">Backyard · $32k</div></div>
                </div>
                <div>
                  <div style="font-size: 10px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 8px; border-bottom: 2px solid var(--gw-green-500); margin-bottom: 10px;">Budget · 4</div>
                  <div style="background: var(--gw-green-050); border: 1px solid #C5DDCC; border-radius: 6px; padding: 10px; margin-bottom: 6px;"><div style="font-size: 12px; font-weight: 600;">Maya Ellison</div><div style="font-size: 10.5px; color: var(--gw-ink-500);">Pool Coping · $58k</div><div style="margin-top: 4px;"><span class="tag tag-qual">Qualified</span></div></div>
                  <div style="background: var(--gw-cream-200); border-radius: 6px; padding: 10px;"><div style="font-size: 12px; font-weight: 600;">R. Delgado</div><div style="font-size: 10.5px; color: var(--gw-ink-500);">Front Garden · $22k</div></div>
                </div>
                <div>
                  <div style="font-size: 10px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 8px; border-bottom: 2px solid var(--gw-clay-500); margin-bottom: 10px;">Decision · 3</div>
                  <div style="background: var(--gw-cream-200); border-radius: 6px; padding: 10px;"><div style="font-size: 12px; font-weight: 600;">J. Pike</div><div style="font-size: 10.5px; color: var(--gw-ink-500);">Deck lighting · $18k</div></div>
                </div>
                <div>
                  <div style="font-size: 10px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; padding-bottom: 8px; border-bottom: 2px solid var(--gw-forest-800); margin-bottom: 10px;">Won · 12</div>
                  <div style="background: var(--gw-forest-800); color: white; border-radius: 6px; padding: 10px; margin-bottom: 6px;"><div style="font-size: 12px; font-weight: 600;">R. Aleman</div><div style="font-size: 10.5px; color: #B7CFC1;">Full landscape · $84k</div></div>
                  <div style="background: var(--gw-forest-800); color: white; border-radius: 6px; padding: 10px;"><div style="font-size: 12px; font-weight: 600;">D. Patel</div><div style="font-size: 10.5px; color: #B7CFC1;">Hardscape · $52k</div></div>
                </div>
              </div>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <MockFrameWithLink panel="clients" label="Try the client view yourself">
            <PMMain>
              <PMTitleRow title="Maya Ellison" sub="CLIENT · SAMPLE DATA" />
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
                <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 12px;"><div style="font-size: 10px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; margin-bottom: 4px;">Contact</div><div style="font-size: 13px; font-weight: 600;">Maya Ellison</div><div style="font-size: 11px; color: var(--gw-ink-500);">(555) 010-0142</div></div>
                <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 12px;"><div style="font-size: 10px; letter-spacing: 0.1em; color: var(--gw-ink-500); text-transform: uppercase; font-weight: 600; margin-bottom: 4px;">Property</div><div style="font-size: 13px; font-weight: 600;">118 Sample Lane</div><div style="font-size: 11px; color: var(--gw-ink-500);">Maple Ridge 22079</div></div>
              </div>
              <PMCard heading="Opportunities" chip="2 open · 1 won">
                <div style="padding: 8px 0; border-bottom: 1px solid var(--gw-cream-300); display: flex; justify-content: space-between; font-size: 12.5px;"><span><strong>Pool Coping Replacement</strong> · $58,200</span><span class="tag tag-qual">Budget Qualified</span></div>
                <div style="padding: 8px 0; border-bottom: 1px solid var(--gw-cream-300); display: flex; justify-content: space-between; font-size: 12.5px;"><span><strong>Bi-weekly Maintenance</strong> · $340/visit</span><span class="tag tag-rapport">Active</span></div>
                <div style="padding: 8px 0; display: flex; justify-content: space-between; font-size: 12.5px;"><span><strong>Fall Cleanup 2025</strong> · $1,850</span><span class="tag tag-website">Complete</span></div>
              </PMCard>
            </PMMain>
          </MockFrameWithLink>
          <SplitContent
            eyebrow="Clients & properties"
            title="Clients, properties and services, together."
            lede="Service is inherently place-based. Groundwork keeps clients, their properties and the work done there as separate records, with history, notes and photos."
          >
            <SplitList
              items={[
                { num: '→', title: 'Clients', body: 'One record per household or company. Multiple properties attached.' },
                { num: '→', title: 'Properties', body: 'Each address you service, with notes on soil, access, equipment, dogs.' },
                { num: '→', title: 'Opportunities', body: 'A lead lives on a property. Won work becomes a work order.' },
                { num: '→', title: 'Estimates & proposals', body: 'Built from your price list, emailed from the deal, approved online by the client.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="Properties"
            title="Each address you service, with the notes that matter."
            lede="A property is its own record, not a text field on a client. Access notes, soil conditions, gate codes, and the jobs performed there travel with the address — not with whichever rep happened to write them down."
          >
            <SplitList
              items={[
                { num: '→', title: 'One record per address', body: 'Multiple properties can belong to the same client — each with its own history.' },
                { num: '→', title: 'Access & site notes', body: 'Gate codes, dogs, utility markouts, HOA approvals — visible before anyone drives out.' },
                { num: '→', title: 'Service history', body: 'Jobs, estimates and invoices tied to that address, in one place.' },
                { num: '→', title: 'Recurring plans', body: 'Maintenance plans and their visits stay tied to the client.' },
              ]}
            />
          </SplitContent>
          <MockFrameWithLink panel="properties" label="Try Properties yourself">
            <PMMain>
              <PMTitleRow title="Properties" sub="SAMPLE DATA" />
              <div class="pm-card">
                <div class="pm-card-h">Property Records <span class="chip">4 on file</span></div>
                {[
                  { addr: '118 Sample Lane, Maple Ridge', client: 'Maya Ellison', status: 'Pool coping in progress' },
                  { addr: '42 Example Ct, Cedar Grove', client: 'Hannah Marsh', status: 'Site walk scheduled' },
                  { addr: '88 Birchwood Ln, Oak Hollow', client: 'Owen Brightwater', status: 'Awaiting 2nd measurement' },
                ].map((p, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{p.addr}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{p.client}</div>
                    </div>
                    <span style="font-size: 11px; color: var(--gw-ink-500);">{p.status}</span>
                  </div>
                ))}
              </div>
            </PMMain>
          </MockFrameWithLink>
        </div>
      </section>

      <section class="section" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);">
        <div class="wrap split">
          <MockFrameWithLink panel="estimates" label="Try Estimates yourself">
            <PMMain>
              <PMTitleRow title="Estimates" sub="PROPOSALS OUT · SAMPLE DATA" />
              <PMStats
                stats={[
                  { label: 'Total Active', value: '4' },
                  { label: 'Awaiting Response', value: '2' },
                  { label: 'Accepted', value: '1', variant: 'sold' },
                  { label: 'Drafts', value: '1' },
                ]}
              />
              <div class="pm-card">
                <div class="pm-card-h">Open Estimates <span class="chip">Sorted by last updated</span></div>
                {[
                  { num: 'EST-1042', client: 'M. Ellison', title: 'Pool Coping Replacement', amount: '$58,200', tag: 'Follow-up needed', variant: 'follow' },
                  { num: 'EST-1039', client: 'O. Brightwater', title: 'Backyard Redesign', amount: '$32,000', tag: 'Sent', variant: 'website' },
                  { num: 'EST-1035', client: 'J. Pike', title: 'Deck Lighting', amount: '$18,000', tag: 'Accepted', variant: 'rapport' },
                ].map((e, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{e.title}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{e.num} · {e.client} · {e.amount}</div>
                    </div>
                    <span class={`tag tag-${e.variant}`}>{e.tag}</span>
                  </div>
                ))}
              </div>
            </PMMain>
          </MockFrameWithLink>
          <SplitContent
            eyebrow="Estimates"
            title="From estimate to approved job, tracked the whole way."
            lede="Estimates live on the property and the deal, not as a loose PDF in someone's inbox. Clients approve them online, and Groundwork flags the ones that have gone quiet."
          >
            <SplitList
              items={[
                { num: '→', title: 'Online approval', body: 'Clients review and approve estimates through their client portal.' },
                { num: '→', title: 'Follow-up flags', body: 'Unanswered estimates show up in your suggestions, so you know whom to call.' },
                { num: '→', title: 'Your own price list', body: 'Each company builds or imports its own services, materials and labor prices.' },
                { num: '→', title: 'Estimate to invoice', body: 'Turn an accepted estimate into an invoice without retyping it.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <SplitContent
            eyebrow="Sales resources"
            title="Pricing and training in hand before the call."
            lede="Reps price from your own list, learn in the built-in Sales Academy, and get suggestions on which deals need attention next."
          >
            <SplitList
              items={[
                { num: '→', title: 'Services & Pricing', body: 'Your own price book of services, materials and labor, built in the app or imported from a spreadsheet.' },
                { num: '→', title: 'Sales Academy', body: 'Short sales lessons and quizzes inside the product. Progress is saved in the browser for now.' },
                { num: '→', title: 'Suggestions & coach', body: 'Rule-based suggestions and a coach view that flags deals going quiet. No AI model needed.' },
                { num: '→', title: 'AI drafting (in development)', body: 'Drafting quote descriptions and follow-ups is in development and is not sold or included in any plan. It will only draft: nothing is sent until a person confirms it.' },
              ]}
            />
          </SplitContent>
          <MockFrame>
            <PMMain>
              <PMTitleRow title="Sales Resources" sub="BUDGET STAGE · SAMPLE DATA" />
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
                {[
                  { icon: 'money', title: 'Price list: Hardscape', sub: 'Your services, materials and labor' },
                  { icon: 'clipboard', title: 'Estimate draft', sub: 'Pool Coping · 6 line items' },
                  { icon: 'mail-plus', title: 'Follow-up due tomorrow', sub: 'Task · created by automation' },
                  { icon: 'check-circle', title: 'Suggestion: estimate unanswered', sub: 'Sent 9 days ago' },
                  { icon: 'no-symbol', title: 'Coach: deal going quiet', sub: 'No contact in 7 days' },
                  { icon: 'graduation-cap', title: 'Academy: the budget conversation', sub: 'Lesson · quiz' },
                ].map((r) => (
                  <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 12px 14px;">
                    <div style="font-size: 18px; margin-bottom: 6px;"><Icon name={r.icon} size={18} /></div>
                    <div style="font-size: 12.5px; font-weight: 600; color: var(--gw-ink-900); margin-bottom: 2px;">{r.title}</div>
                    <div style="font-size: 11px; color: var(--gw-ink-500);">{r.sub}</div>
                  </div>
                ))}
              </div>
            </PMMain>
          </MockFrame>
        </div>
      </section>

      <RelatedCards
        items={[
          { href: '/product/my-day', title: 'My Day', desc: 'Where reps start their day.' },
          { href: '/product/financial', title: 'Financial', desc: 'From accepted estimate to invoice.' },
          { href: '/product/operations', title: 'Operations', desc: 'Sold work becomes scheduled work orders.' },
          { href: '/roles/sales-reps', title: 'For sales reps', desc: 'The workspace built for reps.' },
        ]}
      />

      <CTABand
        title={<>See <em>your pipeline</em> in Groundwork.</>}
        description="Bring a sample of your client list and we will walk through how your deals would run in Groundwork."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
