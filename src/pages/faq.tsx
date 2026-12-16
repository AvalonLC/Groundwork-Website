import { Layout } from '../components/Layout'
import { CTABand, FAQItem } from '../components/Blocks'

// Questions/answers live in src/data/faq.ts (shared with the chat assistant).
import { FAQS } from '../data/faq'

const FAQ_LD = [
  {
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
]

export function FAQPage() {
  return (
    <Layout
      title="FAQ — Groundwork CRM"
      description="Straight answers to common questions from service businesses evaluating Groundwork."
      path="/faq"
      structuredData={FAQ_LD}
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">FAQ</span>
          <h1 style="margin-top: 20px;">
            Questions we hear from&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">operators.</em>
          </h1>
          <p class="lede">Straight answers, including what Groundwork doesn’t do yet.</p>
        </div>
      </section>
      <section class="section" style="padding-top: 40px;">
        <div class="wrap">
          <div class="faq">
            {FAQS.map((f, i) => (
              <FAQItem question={f.q} open={i === 0}>
                {f.a}
                {f.link ? (
                  <>
                    {' '}
                    <a href={f.link.href} style="color: var(--gw-forest-700); text-decoration: underline;">
                      {f.link.label}
                    </a>
                    .
                  </>
                ) : null}
              </FAQItem>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={<>Still have&nbsp;questions?</>}
        description="Book a 30-minute walkthrough and ask us directly."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
