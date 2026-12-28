import { FAQItem } from './Blocks'
import { claim } from '../data/claims'
import { TRADE_STARTERS } from '../data/trade-starters'
import type { TradeData } from '../data/trades'

// Verified, trade-specific sections for /trades/:slug. Everything here comes
// from the claim registry (src/data/claims.ts) or the CRM's own starter lists
// (src/data/trade-starters.ts), so a page never says more than the product does.

export interface TradeFaq {
  q: string
  a: string
}

/** "HVAC" stays upper case; other trade names read lower case mid-sentence. */
export function tradeWord(trade: TradeData): string {
  return trade.name === trade.name.toUpperCase() ? trade.name : trade.name.toLowerCase()
}

export function tradeFaqs(trade: TradeData): TradeFaq[] {
  const starter = TRADE_STARTERS[trade.slug]
  const name = tradeWord(trade)
  const csv = claim('csv_import')
  const migrate = claim('assisted_migration')
  return [
    starter
      ? {
          q: `Does Groundwork come set up for ${name} companies?`,
          a: `As a starting point, yes. ${claim('trade_starter').copy} For ${name}, the suggested divisions are ${starter.divisions.join(', ')}.`,
        }
      : {
          q: `Does Groundwork come set up for ${name} companies?`,
          a: `There is no ${name} template yet. You start from a general list and enter your own service lines during setup, and your pipeline stages are your own too.`,
        },
    {
      q: 'Can we bring our existing client list?',
      a: `${csv.copy} ${csv.prerequisites ?? ''} ${migrate.copy} ${migrate.prerequisites ?? ''}`.replace(/\s+/g, ' ').trim(),
    },
    {
      q: 'Do our crews need to install an app?',
      a: `No. ${claim('mobile_web').copy} There are no app-store apps.`,
    },
    {
      q: 'Can clients pay invoices online?',
      a: `Not yet. ${claim('online_payments').copy} ${claim('client_portal').copy}`,
    },
    {
      q: 'How do we get started?',
      a: 'Book a demo. We walk through your services, crews and pipeline on the call, then set up your company with you.',
    },
  ]
}

export function TradeStarterSection({ trade }: { trade: TradeData }) {
  const starter = TRADE_STARTERS[trade.slug]
  const name = tradeWord(trade)
  return (
    <section class="section" aria-labelledby="trade-starter-head">
      <div class="wrap trade-starter">
        <span class="eyebrow">Your starting point</span>
        <h2 id="trade-starter-head" style="margin-top: 20px;">
          {starter ? `A starting setup for ${name}, not a blank screen.` : `Set up around the way your ${name} company works.`}
        </h2>
        {starter ? (
          <>
            <p class="lede">{claim('trade_starter').copy}</p>
            <div class="ts-grid">
              <div>
                <h3 class="ts-h">Suggested divisions</h3>
                <ul class="ts-chips">{starter.divisions.map((d) => <li>{d}</li>)}</ul>
              </div>
              <div>
                <h3 class="ts-h">Suggested service types</h3>
                <ul class="ts-chips">{starter.services.map((d) => <li>{d}</li>)}</ul>
              </div>
            </div>
            <p class="ts-note">These are the names suggested in setup today. No prices are filled in.</p>
          </>
        ) : (
          <p class="lede">
            There is no {name} template in Groundwork yet. During setup you enter your own service lines, divisions and pipeline stages,
            and import your client list. We do that with you on the setup call.
          </p>
        )}
      </div>
    </section>
  )
}

export function TradeFaqSection({ faqs }: { faqs: TradeFaq[] }) {
  return (
    <section class="section" aria-labelledby="trade-faq-head">
      <div class="wrap" style="max-width: 860px;">
        <span class="eyebrow">Questions</span>
        <h2 id="trade-faq-head" style="margin-top: 20px; margin-bottom: 24px;">Common questions</h2>
        {faqs.map((f, i) => (
          <FAQItem question={f.q} open={i === 0}>
            <p>{f.a}</p>
          </FAQItem>
        ))}
      </div>
    </section>
  )
}
