import { Layout } from '../components/Layout'

// /privacy and /terms: truthful drafts (owner direction, 2026-12-15).
// Every statement here describes behaviour verified in this repository on
// 2026-12-15 (src/index.tsx form handlers, src/routes/chat.ts,
// migrations/0001_chat_schema.sql, public/static/chat-widget.js, Layout.tsx).
// Nothing here claims a certification, an uptime guarantee, an encryption
// standard, a retention or deletion period, or a subprocessor list that has
// not been verified. Items still needing legal review are listed in
// docs/legal-review.md and summarised in the "Still under legal review"
// section of each page. Do not add legal language to fill those gaps without
// that review.

const UPDATED = '15 December 2026'

function LegalShell({ title, h1, description, path, children }: { title: string; h1: string; description: string; path: string; children: any }) {
  return (
    <Layout title={title} description={description} path={path}>
      <section class="section subpage-hero">
        <div class="wrap" style="max-width: 760px;">
          <span class="eyebrow">Legal</span>
          <h1 style="margin-top: 20px;">{h1}</h1>
          <p class="lede">
            Last updated {UPDATED}. This is a plain-language draft that describes what this website does today. It is
            being reviewed by counsel and may change.
          </p>
        </div>
      </section>
      <section class="section" style="padding-top: 0;">
        <div class="wrap" style="max-width: 760px;">
          <div class="article-body">{children}</div>
        </div>
      </section>
    </Layout>
  )
}

export function PrivacyPage() {
  return (
    <LegalShell
      title="Privacy notice — Groundwork CRM"
      h1="Privacy notice"
      description="What information the Groundwork website collects, why, who helps us process it, and how to contact us about your data."
      path="/privacy"
    >
      <h2>What this notice covers</h2>
      <p>
        This notice covers this website, groundwork-crm.info, including its forms and its site assistant. The Groundwork
        application at groundwork-crm.com, and the records a company keeps in its Groundwork workspace, will be covered
        by customer terms that are being prepared. Our <a href="/security">Security page</a> describes how the application
        protects workspace data today.
      </p>

      <h2>Information we collect</h2>
      <h3>When you fill in a form</h3>
      <p>
        The demo request, contact and early-access forms ask for details such as your name, work email, company, trade,
        team size, role and your message. We use what you send to reply to you, arrange a walkthrough and decide
        whether Groundwork is a fit for your company.
      </p>
      <p>
        The website does not store these form submissions in its own database. Each one is sent by email to the
        Groundwork team through our email provider, and we keep it in our email and sales records.
      </p>
      <h3 id="founding">When you apply to the Founding Customer programme</h3>
      <p>
        The <a href="/founding-customers">Founding Customer application</a> asks for your name, work email, phone,
        company, website, trade, service area, team size, current software, the problem you want to solve, the data you
        would move over, your timeframe and whether you’d like a demo. It also records which consent boxes you ticked,
        the version of their wording, when you applied, and how you found us (see “Campaign attribution” below).
      </p>
      <p>
        We use your application to review whether Groundwork is a fit, to contact you about it and about a demo, and to
        keep a record of our conversations with you. It is sent to the Groundwork team by email and stored as a
        prospect record in Groundwork’s own CRM workspace, where only the Groundwork team can see it. If the CRM can’t be
        reached when you apply, the website keeps your application in its database until it has been delivered, then
        erases the copy it kept.
      </p>
      <p>
        Until we switch automated email on, the confirmation of your application is checked by a person first. We
        don’t add applicants to a mailing list.
      </p>
      <h3>When you use the site assistant</h3>
      <p>
        The chat assistant on this site keeps a conversation record: the messages you type, its replies, the page you
        were on and the time. If you choose to leave your contact details in the chat, we also keep those details and
        a short summary of the conversation so we can follow up. If you rate a reply, we keep the rating.
      </p>
      <p>
        When the assistant is switched on, your messages are sent to our AI provider, OpenAI, to generate replies.
        Please don’t share sensitive personal information, payment details or passwords in the chat.
      </p>
      <h3>Technical information</h3>
      <p>
        To protect the forms and the assistant from abuse, we use your IP address to limit how many submissions and
        messages can be sent in a short period. Like any website, our hosting provider also processes standard request
        information such as your IP address and browser type in order to deliver pages.
      </p>

      <h2 id="analytics">Cookies, analytics and browser storage</h2>
      <ul>
        <li>This website does not set cookies of its own.</li>
        <li>
          We use Cloudflare Web Analytics to count page visits and measure page speed. Cloudflare describes this
          service as working without cookies or local storage.
        </li>
        <li>
          Google Analytics and the Meta Pixel are not switched on today. If we switch them on, this site will ask for
          your choice first, and they will load only if you choose “Allow analytics”. Those services set their own
          cookies and receive the pages you visit and a small set of events, such as starting or submitting the
          application. They never receive what you type into a form. You can change your choice at any time with the
          “Analytics choices” link at the bottom of every page.
        </li>
        <li>
          <strong>Campaign attribution.</strong> When you arrive from a campaign link, the site records the campaign
          tags in the link (such as utm_source and utm_campaign), the platform they point to, the page you landed on and
          the time. This stays in your browser’s session storage for the current visit, or in its local storage if you
          allow analytics, and is sent with your application if you apply. It never includes your name, email or
          phone number.
        </li>
        <li>
          The site assistant stores a conversation ID and your recent chat history in your browser’s session storage, so
          the conversation follows you between pages. Session storage is cleared when you close the tab.
        </li>
        <li>Fonts are loaded from Google Fonts, which means your browser requests them from Google.</li>
        <li>
          The booking calendar on the <a href="/demo">demo page</a> is provided by Google Calendar. If you book a time,
          Google processes the details you enter there.
        </li>
      </ul>

      <h2>Service providers</h2>
      <p>We use these providers to run this website:</p>
      <ul>
        <li>Cloudflare: hosting, page-visit analytics, and the database that holds site assistant conversations, rate-limit records and any Founding Customer applications waiting to be delivered to our CRM.</li>
        <li>Twilio SendGrid: delivering form submissions and assistant follow-up details to the Groundwork team by email.</li>
        <li>OpenAI: generating site assistant replies, when the assistant is switched on.</li>
        <li>Google: web fonts and the demo booking calendar (and Google Analytics, only if it is switched on and you allow it).</li>
        <li>Meta: the Meta Pixel, only if it is switched on and you allow it.</li>
      </ul>
      <p>We do not sell your information.</p>

      <h2>How we protect it</h2>
      <p>
        This website is served over HTTPS. Email and AI provider keys are kept on the server and are never sent to
        your browser. Form fields are checked on the server, and automated spam is filtered before anything is sent.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We have not yet set a fixed retention period for form emails or site assistant conversations. Until we do, we
        keep them while they are useful for following up with you. You can ask us to delete them at any time (see below).
      </p>

      <h2>Your requests</h2>
      <p>
        To ask what information we hold about you, or to ask us to correct or delete it, email{' '}
        <a href="mailto:contact@groundwork-crm.com">contact@groundwork-crm.com</a>. We’ll confirm the request came from
        you before acting on it. To report a security concern, email{' '}
        <a href="mailto:security@groundwork-crm.com">security@groundwork-crm.com</a>.
      </p>

      <h2>Still under legal review</h2>
      <p>
        The legal entity responsible for this website, its address, the legal bases for processing, the rights that
        apply in your region, and fixed retention periods will be added once counsel has reviewed this notice.
      </p>
    </LegalShell>
  )
}

export function TermsPage() {
  return (
    <LegalShell
      title="Website terms of use — Groundwork CRM"
      h1="Website terms of use"
      description="The terms for using the Groundwork marketing website, its sample workspace and its site assistant."
      path="/terms"
    >
      <h2>What these terms cover</h2>
      <p>
        These terms cover your use of this website, groundwork-crm.info, including the sample workspace and the site
        assistant. Use of the Groundwork application is governed by a separate written agreement with each customer.
      </p>

      <h2>Information on this site</h2>
      <ul>
        <li>
          We label each feature as available, limited, in development or planned. Features that are in development
          or planned are not available to buy and may change or never ship.
        </li>
        <li>
          Pricing is not published on this site. Nothing on this site, including anything the site assistant says, is
          an offer, a quote or a commitment to provide a feature, a price or a date.
        </li>
        <li>
          The sample workspace at <a href="/explore">/explore</a> uses fictional companies, people and figures. It is
          not customer data and not a record of results.
        </li>
        <li>
          The site assistant can be wrong. Check anything important with the Groundwork team before relying on it.
        </li>
      </ul>

      <h2>Buying Groundwork</h2>
      <p>
        You can’t sign up for a paid plan or make a payment on this site. Access to Groundwork is set up with the
        Groundwork team, and pricing, billing and cancellation are agreed in writing at that point. Billing questions
        go to <a href="mailto:billing@groundwork-crm.com">billing@groundwork-crm.com</a>.
      </p>

      <h2>Acceptable use</h2>
      <p>When you use this website, please don’t:</p>
      <ul>
        <li>submit someone else’s personal information without their permission, or submit false information;</li>
        <li>send spam, automated or bulk submissions through the forms or the site assistant;</li>
        <li>try to get the site assistant to ignore its instructions, reveal internal information or produce harmful content;</li>
        <li>probe, scan or attack the site, get around its rate limits, or interfere with other visitors;</li>
        <li>copy or reuse the site’s content, design or branding in a way that suggests you are Groundwork.</li>
      </ul>
      <p>We may block traffic or submissions that break these rules.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href="mailto:contact@groundwork-crm.com">contact@groundwork-crm.com</a>.
        Security concerns: <a href="mailto:security@groundwork-crm.com">security@groundwork-crm.com</a>.
      </p>

      <h2>Still under legal review</h2>
      <p>
        The legal entity name, ownership of site content and trademarks, warranty and liability terms, governing law
        and how changes to these terms take effect will be added once counsel has reviewed them.
      </p>
    </LegalShell>
  )
}
