import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, SplitList, RelatedCards } from '../../components/Blocks'
import { WithTryItLink, SplitContent, MockFrameWithLink } from '../../components/SplitFeature'
import { PMMain, PMTitleRow, PMStats, PMCard } from '../../components/ProductMock'

export function ForemenPage() {
  const stops = [
    {
      status: 'STOP 1 · IN PROGRESS',
      time: '08:00 – 11:30',
      title: 'Ellison · Pool Coping',
      meta: '118 Sample Lane, Maple Ridge · Crew A (4)',
      accent: true,
    },
    {
      status: 'STOP 2 · SCHEDULED',
      time: '13:00 – 15:00',
      title: 'Delgado · Front Garden Bed',
      meta: 'Brookfield · Crew A (2)',
    },
    {
      status: 'STOP 3 · SCHEDULED',
      time: '15:30 – 17:00',
      title: 'Whitaker · Backyard Tree Install',
      meta: 'Oak Hollow · Crew A (4)',
    },
  ]

  return (
    <Layout
      title="For foremen — Groundwork CRM"
      description="A phone-browser workspace built for foremen who lead crews."
      path="/roles/foremen"
    >
      <SubpageHero
        eyebrow="Role · Foreman"
        title={<>Show up&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">ready.</em> Every job.</>}
        lede="Foremen open Groundwork in their phone's browser in the truck. Today's jobs, crew assignments, scope and notes, plus a clean way to log time and the end-of-day report from the field."
        primaryLabel="Book a foreman demo"
        secondaryHref="/roles"
        secondaryLabel="See all roles"
      />

      <section class="section">
        <div class="wrap split">
          <div class="split-content">
            <span class="eyebrow">The truck view</span>
            <h2 style="margin-top: 20px;">Jobs, scope, crew, log.</h2>
            <p class="lede">
              Field Mode runs in the phone's web browser and can be added to the home screen. It needs a data
              connection. No pipeline. No pricing. Just the day.
            </p>
            <SplitList
              items={[
                { num: '→', title: "Today's jobs", body: 'The day\'s work orders with client, address and job context.' },
                { num: '→', title: 'Scope + notes', body: 'Scope, crew and notes on each work order. Crews never see prices or margins.' },
                { num: '→', title: 'Time tracking', body: 'Crews clock in and out against the job, with breaks.' },
                { num: '→', title: 'Your own checklists', body: 'Add checklist questions (for example a tailgate safety check) to the end-of-day report.' },
                { num: '→', title: 'End-of-day report', body: 'A short report with your own questions that you can require before clock-out, so the office gets a clean record, not a text message.' },
              ]}
            />
          </div>
          <WithTryItLink panel="schedule" label="Try the schedule yourself">
          <div class="pm" style="grid-template-columns: 1fr; box-shadow: var(--shadow-lg); min-height: 460px; overflow:hidden;">
            <div class="pm-main" role="group" aria-label="Sample workspace preview, fictional data" tabindex={0} style="background: var(--gw-forest-900); color: var(--gw-cream-100);">
              <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 14px; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 16px;">
                <div style="font-family: var(--font-serif); font-size: 22px; font-weight: 500;">
                  Field Mode{' '}
                  <span style="font-family: var(--font-sans); font-size: 10.5px; color: #7CC9A3; letter-spacing: 0.06em; text-transform: uppercase; font-weight: 500; margin-left: 12px;">
                    FOREMAN · TODAY
                  </span>
                </div>
                <span style="background: var(--gw-green-500); color: white; padding: 5px 12px; border-radius: 5px; font-size: 11px; font-weight: 500;">
                  ● Clocked in · 07:12
                </span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                {stops.map((s) => (
                  <div
                    style={`background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 14px;${s.accent ? ' border-left: 3px solid var(--gw-green-500);' : ''}`}
                  >
                    <div style="display: flex; justify-content: space-between; font-size: 11px; color: #93AFA1; margin-bottom: 6px;">
                      <span>{s.status}</span>
                      <span>{s.time}</span>
                    </div>
                    <div style="font-size: 15px; font-weight: 600; color: white; margin-bottom: 4px;">{s.title}</div>
                    <div style="font-size: 12px; color: #B7CFC1;">{s.meta}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </WithTryItLink>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <MockFrameWithLink panel="timetracker" label="Try Time Tracker yourself">
            <PMMain>
              <PMTitleRow title="Time Tracker" sub="CREW A · TODAY" />
              <PMStats
                stats={[
                  { label: 'Clocked In', value: '4', variant: 'sold' },
                  { label: 'Hours So Far', value: '4h 12m' },
                ]}
              />
              <PMCard heading="Crew A · On The Clock" chip="Sample">
                {[
                  { name: 'M. Ellison (you)', job: 'Pool Coping · Stop 1', time: '4h 12m' },
                  { name: 'R. Chavez', job: 'Pool Coping · Stop 1', time: '4h 12m' },
                  { name: 'S. Muñoz', job: 'Pool Coping · Stop 1', time: '3h 50m' },
                ].map((r, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < 2 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <div>
                      <div style="font-size: 12.5px; font-weight: 600;">{r.name}</div>
                      <div style="font-size: 11px; color: var(--gw-ink-500);">{r.job}</div>
                    </div>
                    <span style="font-weight: 600; font-size: 12px; color: var(--gw-green-600);">{r.time}</span>
                  </div>
                ))}
              </PMCard>
            </PMMain>
          </MockFrameWithLink>
          <SplitContent
            eyebrow="Time Tracker"
            title="Time tied to the job, not a paper sheet."
            lede="Crews clock in and out against the job from their phones, with breaks, so nobody chases down paper timesheets at the end of the week. The office reviews and approves the hours in batches."
          >
            <SplitList
              items={[
                { num: '→', title: 'Clock in against the job', body: 'Each person clocks in to the job they are working, with breaks.' },
                { num: '→', title: 'Feeds job costing', body: 'Hours worked on a job count toward what that job cost.' },
                { num: '→', title: 'Batch approval', body: 'The office reviews digital hours and approves timesheets in batches.' },
              ]}
            />
          </SplitContent>
        </div>
      </section>

      <RelatedCards
        items={[
          { href: '/product/mobile', title: 'Mobile & Field Mode', desc: 'The whole mobile experience.' },
          { href: '/product/operations', title: 'Operations', desc: 'How the schedule flows to Field Mode.' },
          { href: '/roles/laborers', title: 'For the crew', desc: 'The laborer view.' },
          { href: '/roles', title: 'All roles', desc: 'See how the team fits together.' },
        ]}
      />

      <CTABand
        title={<>Field Mode, in your foreman's <em>hand.</em></>}
        description="Book a walkthrough — we'll go through Field Mode with your field lead."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
