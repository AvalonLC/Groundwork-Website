import { Layout } from '../components/Layout'
import { CTABand, SectionHead, WorkflowCard } from '../components/Blocks'

// MKT-01 (2026-12-15): this page used to show six illustrative testimonials
// and three fictional case studies with invented metrics. They were removed.
// Nothing here may quote a person or report a customer outcome unless the
// customer gave written permission and the claim has an evidence entry in
// src/data/claims.ts. /case-studies 301-redirects here (#stories).
export function CustomersPage() {
  const workflows = [
    {
      role: 'Landscape & outdoor services',
      title: 'Sell the install, then keep the maintenance.',
      body: 'Track the design-build estimate through the pipeline, schedule the install crew, then move the client to a recurring maintenance service on the same record.',
    },
    {
      role: 'Home service trades',
      title: 'From a call to a scheduled visit.',
      body: 'Log the lead, send the estimate, book the visit on the schedule and dispatch it to the crew, with the client and property history in one place.',
    },
    {
      role: 'Multi-crew operations',
      title: 'One schedule for every crew.',
      body: 'Plan the week across crews, see which jobs are dispatched, and compare hours worked with what the job was estimated to take.',
    },
    {
      role: 'Owners',
      title: 'Know what each job really cost.',
      body: 'Burdened labor rates and overhead pools give each job a cost you can compare against the price — while your accounting system stays your books.',
    },
    {
      role: 'Office managers',
      title: 'Keep follow-ups and files from slipping.',
      body: 'One queue shows what is due today across sales and the office, and every note, estimate and invoice stays on the client record.',
    },
    {
      role: 'Field crews',
      title: 'Today’s work, on a phone.',
      body: 'Crew members see their assigned work orders and client notes, clock time against the job and close out the day.',
    },
  ]

  return (
    <Layout
      title="How teams use Groundwork — Groundwork CRM"
      description="Workflow examples showing how landscape, home service and field service teams use Groundwork."
      path="/customers"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Use cases</span>
          <h1 style="margin-top: 20px;">
            How service teams use&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">Groundwork.</em>
          </h1>
          <p class="lede">
            Workflow examples by trade and by role. They describe what the product does — they are not customer
            quotes or reported results.
          </p>
        </div>
      </section>

      <section class="section" style="padding-top: 20px;">
        <div class="wrap">
          <div class="testimonials workflow-grid">
            {workflows.map((w) => (
              <WorkflowCard role={w.role} title={w.title} body={w.body} />
            ))}
          </div>
        </div>
      </section>

      <section
        class="section"
        id="stories"
        style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);"
      >
        <div class="wrap" style="max-width: 760px;">
          <SectionHead
            eyebrow="Customer stories"
            title="No published customer stories yet."
            lede="We will publish customer stories only with the customer's written permission and real, checked numbers. Until then, the best way to judge Groundwork is to click through the sample workspace or book a walkthrough."
          />
        </div>
      </section>

      <CTABand
        title={<>See it with your own&nbsp;workflow.</>}
        description="Walk through the sample workspace, or book a call and we'll map one of your workflows in Groundwork."
        secondaryHref="/explore"
        secondaryLabel="Explore the sample workspace"
      />
    </Layout>
  )
}
