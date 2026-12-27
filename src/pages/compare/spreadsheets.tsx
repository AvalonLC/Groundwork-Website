import { Layout } from '../../components/Layout'
import { Button } from '../../components/Button'
import { CTABand, SectionHead, StatusBadge } from '../../components/Blocks'
import { claim, STATE_LABEL } from '../../data/claims'
import { COMPARE_ROWS, STAYS } from '../../data/compare'

// /compare/spreadsheets: an honest comparison with the way most small service
// companies run today. No named competitors and no savings figures (Groundwork
// "never say" rules). Every Groundwork cell is a claim-registry entry, shown
// with its status, so the page can never say more than the product does.

export function CompareSpreadsheetsPage() {
  const imp = claim('csv_import')
  return (
    <Layout
      title="Groundwork vs. spreadsheets and a whiteboard | Groundwork"
      description="An honest, job-by-job comparison for service companies on spreadsheets and a whiteboard: what Groundwork replaces, what it doesn’t, and when to stay put."
      path="/compare/spreadsheets"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Compare</span>
          <h1 style="margin-top: 20px; max-width: 900px;">
            Groundwork or spreadsheets, a whiteboard and <em>text threads?</em>
          </h1>
          <p class="lede" style="max-width: 760px;">
            Many service companies run on a patchwork that works until it doesn’t. Here is what Groundwork does
            instead, job by job, what it doesn’t do, and when a spreadsheet is still the right tool. No savings figures,
            no named competitors.
          </p>
          <div class="hero-ctas" style="margin-top: 28px;">
            <Button href="/explore" variant="primary" arrow>
              Try the sample workspace
            </Button>
            <Button href="/demo" variant="secondary">
              Book a walkthrough
            </Button>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 16px;" aria-labelledby="cmp-head">
        <div class="wrap">
          <h2 id="cmp-head" class="eyebrow" style="font-size: 13px; margin: 0 0 16px;">
            Job by job
          </h2>
          <div class="cmp-table" role="table" aria-label="Spreadsheets and paper compared with Groundwork">
            <div class="cmp-row cmp-headrow" role="row">
              <span role="columnheader">The job</span>
              <span role="columnheader">With spreadsheets and paper</span>
              <span role="columnheader">With Groundwork</span>
            </div>
            {COMPARE_ROWS.map((r) => (
              <div class="cmp-row" role="row">
                <strong role="rowheader">{r.job}</strong>
                <span role="cell">{r.today}</span>
                <span role="cell">
                  {r.keys.map((k) => {
                    const c = claim(k)
                    return (
                      <span class="cmp-claim">
                        {c.copy} {c.prerequisites ? <em class="cmp-pre">{c.prerequisites}</em> : null}
                        <StatusBadge state={c.state} label={STATE_LABEL[c.state]} />
                      </span>
                    )
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section class="section v2-band">
        <div class="wrap">
          <SectionHead eyebrow="What Groundwork doesn’t do" title="What stays where it is, and what isn’t ready yet." />
          <ul class="v2-checks" style="max-width: 820px;">
            {STAYS.map((k) => (
              <li>{claim(k).copy}</li>
            ))}
          </ul>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <div>
            <span class="eyebrow">Be honest with yourself</span>
            <h2 style="margin-top: 20px;">When a spreadsheet is enough.</h2>
            <p class="lede">
              If you work alone or with one helper, take a few jobs a week and keep the schedule in your head, a spreadsheet
              and a calendar may serve you fine. The patchwork starts to cost you when several people need the same
              information at once: crews, the office and whoever is selling.
            </p>
          </div>
          <div>
            <span class="eyebrow">Moving over</span>
            <h2 style="margin-top: 20px;">Your spreadsheet is the starting point.</h2>
            <p class="lede">
              {imp.copy} {imp.prerequisites}
            </p>
          </div>
        </div>
      </section>

      <CTABand
        title={
          <>
            See it with <em>your own work.</em>
          </>
        }
        description="Bring a real estimate or a week of your schedule. We’ll walk through how it fits."
        primaryLabel="Book a walkthrough"
      />
    </Layout>
  )
}
