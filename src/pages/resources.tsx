import { Layout } from '../components/Layout'
import { CTABand, SectionHead } from '../components/Blocks'
import { PM, PMMain, PMTitleRow, PMStats, PMCard } from '../components/ProductMock'
import { BLOG_POSTS } from '../data/blog'

export function ResourcesPage() {
  const cards = [
    {
      href: '/academy',
      title: 'Groundwork Academy',
      desc: 'Free training tracks on this website — Sales Academy, Estimating 101, Financial Literacy, and the CRM Guide.',
    },
    {
      href: '/blog/what-a-3-week-rollout-looks-like',
      title: 'Planning a rollout',
      desc: 'Practical guidance for moving to a new CRM: start with one workflow, keep your accounting and payroll, import in reviewed batches.',
    },
    {
      href: '/blog',
      title: 'Blog · Field notes',
      desc: 'Writing about running service businesses well — process, people, systems, and the software that supports the work.',
    },
    {
      href: '/contact',
      title: 'Support',
      desc: 'There is no public help center yet. Customers get support by email; reach us through the contact page.',
    },
    {
      href: '/explore',
      title: 'Sample workspace',
      desc: 'Click through a sample Groundwork workspace with fictional data. It shows the screens; it is not the live product.',
    },
    {
      href: '/compare/spreadsheets',
      title: 'Groundwork vs. spreadsheets',
      desc: 'What it replaces, what it doesn’t, and when a spreadsheet is enough.',
    },
    {
      href: '/faq',
      title: 'FAQ',
      desc: 'Answers to the most common questions from operators evaluating Groundwork.',
    },
  ]

  const posts = BLOG_POSTS.slice(0, 3)

  return (
    <Layout
      title="Resources — Groundwork CRM"
      description="Groundwork Academy training, rollout planning, FAQ, blog, a sample workspace and support contacts."
      path="/resources"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Resources</span>
          <h1 style="margin-top: 20px;">
            Everything to help you use&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">Groundwork.</em>
          </h1>
          <p class="lede">
            Free training, rollout planning, a sample workspace, and a growing library of writing about
            how service businesses actually run.
          </p>
        </div>
      </section>

      <section class="section" style="padding-top: 40px;">
        <div class="wrap">
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
            {cards.map((card) => (
              <a
                href={card.href}
                style="text-decoration: none; background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: 14px; padding: 28px; display: block;"
              >
                <div style="font-family: var(--font-serif); font-size: 22px; font-weight: 500; color: var(--gw-ink-900); margin-bottom: 10px;">
                  {card.title}
                </div>
                <div style="font-size: 14px; color: var(--gw-ink-500);">{card.desc}</div>
                <div style="margin-top: 16px; font-size: 12px; color: var(--gw-forest-700); font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;">
                  Explore →
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section class="section" id="academy" style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);">
        <div class="wrap split" style="align-items: center;">
          <div class="split-content">
            <span class="eyebrow">Groundwork Academy</span>
            <h2 style="margin-top: 20px;">Structured training, free on this site.</h2>
            <p class="lede">
              Groundwork Academy on this website isn't a PDF nobody reads. It's a set of role-specific training
              tracks — Sales Academy, Estimating 101, Financial Literacy, and the CRM Guide — with lesson notes
              and phase checklists. It is separate from the short training modules inside the product.
            </p>
            <a
              href="/academy"
              style="display: inline-flex; align-items: center; gap: 6px; margin-top: 4px; min-height: 44px; font-size: 13px; font-weight: 600; color: var(--gw-forest-700); text-decoration: none; letter-spacing: 0.02em;"
            >
              See all 4 tracks, with real lesson notes →
            </a>
          </div>
          <PM minHeight={460} shadow="var(--shadow-lg)">
            <PMMain>
              <PMTitleRow title="Sales Academy" sub="TRAINING · SAMPLE PROGRESS" />
              <PMStats
                stats={[
                  { label: 'Enrolled', value: '6' },
                  { label: 'Completed', value: '4', variant: 'sold' },
                  { label: 'In Progress', value: '2' },
                  { label: 'Phases', value: '4' },
                ]}
              />
              <PMCard heading="Training Phases" chip="4 phases">
                {[
                  { phase: 'Phase 1 · Discovery Fundamentals', status: 'Complete', variant: 'rapport' },
                  { phase: 'Phase 2 · Budget Conversations', status: 'Complete', variant: 'rapport' },
                  { phase: 'Phase 3 · Objection Handling', status: 'In Progress', variant: 'follow' },
                  { phase: 'Phase 4 · Closing the Deal', status: 'Not Started', variant: 'website' },
                ].map((p, i) => (
                  <div style={`display: flex; justify-content: space-between; align-items: center; padding: 8px 0;${i < 3 ? ' border-bottom: 1px solid var(--gw-cream-300);' : ''}`}>
                    <span style="font-size: 12.5px; font-weight: 600;">{p.phase}</span>
                    <span class={`tag tag-${p.variant}`}>{p.status}</span>
                  </div>
                ))}
              </PMCard>
            </PMMain>
          </PM>
        </div>
      </section>

      <section
        class="section"
        id="blog"
        style="background: var(--gw-cream-100); border-top: 1px solid var(--gw-line); border-bottom: 1px solid var(--gw-line);"
      >
        <div class="wrap">
          <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 20px; margin-bottom: 0;">
            <SectionHead eyebrow="Latest from the blog" title="Field notes for operators." />
            <a
              href="/blog"
              style="flex: none; font-size: 13px; font-weight: 600; color: var(--gw-forest-700); text-decoration: none; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin-top: -20px;"
            >
              View all posts →
            </a>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
            {posts.map((p) => (
              <a
                href={`/blog/${p.slug}`}
                style="display: block; background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: 12px; padding: 24px; text-decoration: none;"
              >
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                  <span style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gw-forest-600); font-weight: 600;">
                    {p.tag}
                  </span>
                  <span style="font-size: 12px; color: var(--gw-ink-500);">{p.readTime}</span>
                </div>
                <div style="font-family: var(--font-serif); font-size: 20px; font-weight: 500; color: var(--gw-ink-900); margin-bottom: 10px; line-height: 1.25;">
                  {p.title}
                </div>
                <div style="font-size: 13.5px; color: var(--gw-ink-500);">{p.desc}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={<>Prefer to see the software in&nbsp;action?</>}
        description="Book a walkthrough call, or click through the sample workspace first."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
