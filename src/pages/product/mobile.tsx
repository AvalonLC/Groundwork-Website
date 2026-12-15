import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { Button } from '../../components/Button'

export function MobilePage() {
  return (
    <Layout
      title="Mobile & Field Mode — Groundwork CRM"
      description="Field Mode: the phone view your foremen and crews will actually use. Runs in the phone's web browser."
      path="/product/mobile"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Product · Mobile &amp; Field Mode</span>
          <h1 style="margin-top: 20px;">
            Built for the truck. Not the&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">boardroom.</em>
          </h1>
          <p class="lede">
            The office runs on desktops. The field runs on phones. Groundwork's Field Mode is built for foremen at work:
            with gloves, in sun, on the way to the next site. It runs in the phone's web browser and can be added to the home screen.
          </p>
          <div style="display:flex; gap:12px; margin-top:32px; flex-wrap:wrap;">
            <Button href="/demo" variant="primary" arrow>Book a demo</Button>
            <Button href="/download" variant="secondary">Set it up on a phone</Button>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <div class="split-content">
            <span class="eyebrow">Field Mode</span>
            <h2 style="margin-top: 20px;">A phone view your foremen will actually open.</h2>
            <p class="lede">
              Most "field service" apps are just a mobile version of the office. Field Mode is the opposite: a
              purpose-built view with big buttons for the crew's day, showing what a foreman needs in the truck.
            </p>
            <SplitList
              items={[
                { num: '→', title: "Today's work", body: 'Scheduled work orders with client, address and job context.' },
                { num: '→', title: 'Scope and notes on the job', body: 'Scope, checklist and notes, plus before-and-after photos.' },
                { num: '→', title: 'Clock in from the truck', body: "Clock in and out against the job you're on, with breaks." },
                { num: '→', title: 'After Action Report', body: 'A short end-of-day report that you can require before clock-out.' },
                { num: '→', title: 'Runs in the browser', body: 'No app store needed: add it to the home screen. It needs a data connection.' },
                { num: '→', title: 'Foreman and laborer views', body: 'Same data, different lens. Crew roles don\'t see prices or margins.' },
              ]}
            />
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div style="background: var(--gw-forest-900); border-radius: 24px; padding: 8px; aspect-ratio: 9/19; box-shadow: var(--shadow-lg); position: relative;">
              <div style="background: var(--gw-forest-900); color: var(--gw-cream-100); border-radius: 18px; padding: 40px 16px 16px; height: 100%; overflow: hidden;">
                <div style="font-size: 10px; color: #7CC9A3; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">Field Mode · Foreman</div>
                <div style="font-family: var(--font-serif); font-size: 22px; font-weight: 500; margin-bottom: 4px;">Tuesday</div>
                <div style="font-size: 11px; color: #93AFA1; margin-bottom: 16px;">Jul 8 · 3 stops</div>
                {[
                  { stop: 'STOP 1 · ON SITE', time: '07:12', title: 'Ellison · Pool Coping', sub: 'Maple Ridge · Crew A', border: true },
                  { stop: 'STOP 2', time: '13:00', title: 'Delgado · Garden', sub: 'Brookfield · Crew A' },
                  { stop: 'STOP 3', time: '15:30', title: 'Whitaker · Tree', sub: 'Oak Hollow' },
                ].map((s, i) => (
                  <div style={`background: rgba(255,255,255,0.06);${s.border ? ' border-left: 3px solid var(--gw-green-500);' : ''} border-radius: 8px; padding: 12px;${i < 2 ? ' margin-bottom: 8px;' : ''}`}>
                    <div style="display: flex; justify-content: space-between; font-size: 10px; color: #93AFA1; margin-bottom: 4px;">
                      <span>{s.stop}</span><span>{s.time}</span>
                    </div>
                    <div style="font-size: 13px; font-weight: 600; margin-bottom: 3px;">{s.title}</div>
                    <div style="font-size: 11px; color: #B7CFC1;">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style="background: var(--gw-cream-100); border-radius: 24px; padding: 8px; aspect-ratio: 9/19; box-shadow: var(--shadow-lg); border: 1px solid var(--gw-line);">
              <div style="background: var(--gw-cream-100); border-radius: 18px; padding: 40px 16px 16px; height: 100%; overflow: hidden;">
                <div style="font-size: 10px; color: var(--gw-forest-700); letter-spacing: 0.1em; text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">My Work · Laborer</div>
                <div style="font-family: var(--font-serif); font-size: 22px; font-weight: 500; margin-bottom: 4px;">Diego</div>
                <div style="font-size: 11px; color: var(--gw-ink-500); margin-bottom: 16px;">Tuesday · Crew A</div>
                <div style="background: var(--gw-green-050); border-radius: 8px; padding: 12px; margin-bottom: 8px;">
                  <div style="font-size: 10px; color: var(--gw-forest-700); letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; margin-bottom: 4px;">Now</div>
                  <div style="font-size: 13px; font-weight: 600; color: var(--gw-ink-900); margin-bottom: 3px;">Ellison · Pool Coping</div>
                  <button style="background: var(--gw-green-600); color: white; padding: 6px 12px; border-radius: 5px; font-size: 11px; border: none; margin-top: 6px;">● Clocked in</button>
                </div>
                <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 12px; margin-bottom: 8px;">
                  <div style="font-size: 10px; color: var(--gw-ink-500); letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; margin-bottom: 4px;">Next</div>
                  <div style="font-size: 13px; font-weight: 600; color: var(--gw-ink-900); margin-bottom: 3px;">Delgado · Garden</div>
                  <div style="font-size: 11px; color: var(--gw-ink-500);">Brookfield · 13:00</div>
                </div>
                <div style="background: var(--gw-cream-200); border-radius: 8px; padding: 12px;">
                  <div style="font-size: 10px; color: var(--gw-ink-500); letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; margin-bottom: 4px;">Later</div>
                  <div style="font-size: 13px; font-weight: 600; color: var(--gw-ink-900);">Whitaker · Tree</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <div style="background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: var(--r-lg); padding: 32px;">
            <div style="font-family: var(--font-serif); font-size: 26px; font-weight: 500; margin-bottom: 20px;">The bridge, illustrated.</div>
            <div style="position: relative; padding: 20px 0;">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 20px;">
                <div style="flex:1; background: var(--gw-cream-200); border-radius: 8px; padding: 16px;">
                  <div style="font-size: 10px; color: var(--gw-ink-500); letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">Office · Sales</div>
                  <div style="font-size: 13px; font-weight: 600;">Sale closed<br />Ellison · Pool Coping</div>
                </div>
                <div style="color: var(--gw-forest-600); font-size: 20px;">→</div>
                <div style="flex:1; background: var(--gw-forest-800); color: var(--gw-cream-100); border-radius: 8px; padding: 16px;">
                  <div style="font-size: 10px; color: #7CC9A3; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">Field · Foreman</div>
                  <div style="font-size: 13px; font-weight: 600;">Sees job on tomorrow's schedule<br />Scope + notes attached</div>
                </div>
              </div>
              <div style="text-align: center; padding: 14px 0; color: var(--gw-ink-500); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 600;">↓ later that week ↓</div>
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 20px;">
                <div style="flex:1; background: var(--gw-forest-800); color: var(--gw-cream-100); border-radius: 8px; padding: 16px;">
                  <div style="font-size: 10px; color: #7CC9A3; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">Field · Foreman</div>
                  <div style="font-size: 13px; font-weight: 600;">Uploads 12 site photos<br />Notes scope change: +extra step</div>
                </div>
                <div style="color: var(--gw-forest-600); font-size: 20px;">→</div>
                <div style="flex:1; background: var(--gw-cream-200); border-radius: 8px; padding: 16px;">
                  <div style="font-size: 10px; color: var(--gw-ink-500); letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">Office · Sales + Finance</div>
                  <div style="font-size: 13px; font-weight: 600;">Notes reviewed<br />Photos on the job record</div>
                </div>
              </div>
            </div>
          </div>
          <div class="split-content">
            <span class="eyebrow">Same data. Different lens.</span>
            <h2 style="margin-top: 20px;">The office and the field see the same reality.</h2>
            <p class="lede">
              Crew notes, photos and status updates go on the same work order the office sees, so nobody re-types them.
              This is the connective tissue between sales and execution.
            </p>
            <SplitList
              items={[
                { num: '→', title: 'One record', body: 'The office and the crew work on the same work order.' },
                { num: '→', title: 'Photos from the phone', body: 'Crews add photos to the job from their phone.' },
                { num: '→', title: 'Status from the field', body: 'Crews update status, notes, checklists and actual hours.' },
                { num: '→', title: 'No prices on crew screens', body: 'Crews see the scope, not amounts or margins.' },
              ]}
            />
          </div>
        </div>
      </section>

      <RelatedCards
        items={[
          { href: '/product/operations', title: 'Operations', desc: 'Scheduling that flows into Field Mode.' },
          { href: '/product/my-day', title: 'My Day', desc: 'The daily view on desktop.' },
          { href: '/roles/foremen', title: 'For foremen', desc: 'How field leaders use Groundwork.' },
          { href: '/roles/laborers', title: 'For crews', desc: 'The laborer view.' },
        ]}
      />

      <CTABand
        title={<>Put Groundwork in your foreman's <em>hands.</em></>}
        description="A specialist will walk your field team through Field Mode in the demo."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
