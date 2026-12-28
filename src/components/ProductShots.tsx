// Real Groundwork screens, captured from the CRM's own local usability
// harness (Groundwork-crm tests/usability, #370) on a local database with a
// fictional company ("Sample Landscape Co."), fictional people and
// example.com addresses. Nothing here is a customer's data, and nothing is a
// drawn mock. See docs/design/presentation-preview/README.md for how each
// image was made, and regenerate them the same way when the product changes.

export type Shot = { src: string; w: number; h: number; widths: number[]; alt: string }

const P = '/static/product'

/** When the screens were captured. Dates inside the screens are from this month; update it whenever the images are regenerated. */
export const CAPTURED = 'December 2026'

export const SHOTS = {
  workspace: { src: `${P}/workspace-estimates`, w: 1440, h: 900, widths: [960, 1440], alt: 'Groundwork’s Estimates screen in a sample account: four estimates for fictional clients with their totals and status, and the sidebar for Sales, Financials and Operations.' },
  field: { src: `${P}/field-today`, w: 780, h: 1300, widths: [390, 780], alt: 'Field Mode on a phone in a sample account: a foreman’s day, with a Clock In button, today’s job and address, and today’s crew.' },
  lead: { src: `${P}/step-lead`, w: 1200, h: 310, widths: [640, 1200], alt: 'The pipeline board in a sample account: fictional leads in New lead, Site visit, Estimate sent and Won, each with its value, next step and owner.' },
  estimate: { src: `${P}/step-estimate`, w: 1200, h: 361, widths: [640, 1200], alt: 'The estimates list in a sample account: estimate numbers, fictional clients, totals and status, from draft to sent to invoiced.' },
  schedule: { src: `${P}/step-schedule`, w: 1200, h: 354, widths: [640, 1200], alt: 'The schedule board in a sample account: two jobs placed on Crew A’s week.' },
  invoice: { src: `${P}/step-invoice`, w: 1200, h: 405, widths: [640, 1200], alt: 'The invoices screen in a sample account: one draft invoice made from an approved estimate, with its total and balance.' },
} satisfies Record<string, Shot>

export function ShotImg({ shot, sizes, eager = false, class: cls }: { shot: Shot; sizes: string; eager?: boolean; class?: string }) {
  const srcset = shot.widths.map((w) => `${shot.src}-${w}.webp ${w}w`).join(', ')
  const largest = shot.widths[shot.widths.length - 1]
  return (
    <img
      class={cls}
      src={`${shot.src}-${largest}.webp`}
      srcset={srcset}
      sizes={sizes}
      width={shot.w}
      height={shot.h}
      alt={shot.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      {...(eager ? { fetchpriority: 'high' } : {})}
    />
  )
}

/** Desktop screenshot in a plain browser frame (three dots, no fake URL). */
export function BrowserFrame({ shot, sizes, eager }: { shot: Shot; sizes: string; eager?: boolean }) {
  return (
    <div class="shot-browser">
      <div class="shot-browser-bar" aria-hidden="true">
        <span /><span /><span />
      </div>
      <ShotImg shot={shot} sizes={sizes} eager={eager} />
    </div>
  )
}

/** Phone screenshot in a simple device outline. */
export function PhoneFrame({ shot, sizes, eager }: { shot: Shot; sizes: string; eager?: boolean }) {
  return (
    <div class="shot-phone">
      <ShotImg shot={shot} sizes={sizes} eager={eager} />
    </div>
  )
}

export function SampleLabel({ children }: { children?: unknown }) {
  return (
    <p class="shot-label">
      <span class="shot-label-pill">Sample account</span>
      <span>
        {children ?? 'Real Groundwork screens. Every company, person, address and number shown is fictional.'} Captured {CAPTURED}.
      </span>
    </p>
  )
}
