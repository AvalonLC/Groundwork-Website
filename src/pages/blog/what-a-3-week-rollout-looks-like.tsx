import { Layout } from '../../components/Layout'
import { CTABand } from '../../components/Blocks'
import { ArticleHero, ArticleBody, PullQuote, AuthorByline, RelatedPosts } from '../../components/Blog'
import { getPostBySlug, getRelatedPosts } from '../../data/blog'

export function WhatA3WeekRolloutLooksLikePost() {
  const post = getPostBySlug('what-a-3-week-rollout-looks-like')!
  const related = getRelatedPosts(post.slug)

  return (
    <Layout
      title={`${post.title} — Groundwork CRM`}
      description={post.desc}
      path={`/blog/${post.slug}`}
      structuredData={[{
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.desc,
        author: { '@type': 'Organization', name: post.authorName },
        datePublished: post.date,
      }]}
    >
      <ArticleHero
        tag={post.tag}
        date={post.date}
        readTime={post.readTime}
        title={post.title}
        lede={post.desc}
      />

      <ArticleBody>
        <p>
          The single biggest reason service business owners put off switching CRMs isn't the price and it
          isn't even the learning curve — it's the fear of a dead month. Spreadsheets and sticky notes are
          ugly, but they work today. A rollout that stalls the business to fix "ugly but working" is a hard
          sell, and honestly, it should be.
        </p>
        <p>
          A rollout doesn't have to look like that. This is practical guidance for planning one, step by step.
          It isn't a promised timeline: how long it takes depends on your data, your team and how much you try
          to change at once.
        </p>

        <h2>Step 1 — Start with one workflow</h2>
        <p>
          Don't try to move the whole business at once. Pick the one workflow that hurts most today — usually
          leads and follow-ups, or the weekly schedule — and move that first. Before building anything, write
          down what you use now (spreadsheets, a legacy CRM, a scheduling app, a shared inbox — usually some
          combination), your pipeline stages (even informal ones — "a lead goes from inquiry to quoted to
          scheduled" counts), service lines and roles.
        </p>
        <p>
          The output of this step is a short written plan the owner agrees to before anything gets built:
          which workflow moves first, the pipeline stages, the roles, and which data comes over. No surprises
          mid-build, because nothing gets built until this is agreed.
        </p>

        <h2>Step 2 — Keep your accounting and payroll</h2>
        <p>
          A CRM rollout is not the moment to change your books. Keep QuickBooks (or whatever your accountant
          uses) as your accounting system, and keep your payroll provider. Groundwork is not an accounting or
          payroll system: it handles the work in front of the books — leads, estimates, scheduling, time,
          invoices and job costs. Leaving the books alone removes the riskiest part of the change.
        </p>

        <h2>Step 3 — Import in reviewed batches</h2>
        <p>
          Bring clients, properties and contacts over from spreadsheets in small batches, and review each one
          before it is applied. In Groundwork, an import shows a preview to approve before anything is written,
          and each file is capped at 1,000 rows. There is no undo, so check a batch before you apply it.
        </p>
        <p>
          Reviewing is doing real work here. Data that's just dumped in raw — duplicate clients, properties
          with no address format, leads with no stage — creates more mess than it solves. Someone should check
          the data makes sense before the team ever logs in.
        </p>

        <PullQuote>
          Keep the team on their current tools until the new workflow is ready for them. Nobody should be asked
          to switch systems before the new one works.
        </PullQuote>

        <h2>Step 4 — Train by role, not all at once</h2>
        <p>
          This is the step most rollouts get wrong, and it's the one that decides whether a system gets adopted
          or quietly abandoned. Training the whole company on the whole system at once means an owner sits
          through scheduling detail they'll never use, and a foreman sits through pipeline training that's
          irrelevant to Field Mode on their phone.
        </p>
        <p>
          Instead: separate, short sessions by role. Owners and office managers get the full picture.
          Sales reps get the pipeline, follow-ups and estimating. Foremen and crew members get Field Mode —
          today's assigned work, time tracking, the end-of-day report — because that is what's relevant to
          their day.
        </p>

        <h2>Step 5 — Go live, then add the next workflow</h2>
        <p>
          Expect questions in the first weeks of real use that no amount of training anticipates — "where does
          this specific edge case go" questions that are easy to answer in five minutes and demoralizing to sit
          with for a week. Decide in advance who on your team collects them, and keep the old tools accessible
          (read-only is fine) while people settle in.
        </p>
        <p>
          Once the first workflow is steady, move the next one. A rollout that stays focused on specific,
          named pain points moves steadily. One that turns into a full operational redesign halfway through
          usually loses momentum before it finishes.
        </p>
      </ArticleBody>

      <section class="section" style="padding-top: 0;">
        <div class="wrap" style="max-width: 700px; margin: 0 auto;">
          <AuthorByline initials={post.authorInitials} name={post.authorName} role={post.authorRole} />
        </div>
      </section>

      <RelatedPosts
        items={related.map((p) => ({ href: `/blog/${p.slug}`, tag: p.tag, title: p.title }))}
      />

      <CTABand
        title={<>Plan your rollout&nbsp;with us.</>}
        description="Book a walkthrough call and we'll talk through which workflow to start with and how your data would come over."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
