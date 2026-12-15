# Legal review items (privacy notice, terms, trust pages)

Status 2026-12-15: `/privacy` and `/terms` are plain-language drafts. They describe only behaviour verified in
this repository. Each page carries a "Still under legal review" section. Counsel and the owner need to decide the
items below. Do not fill these gaps with boilerplate.

| # | Item | Page | What we know | Decision needed |
|---|---|---|---|---|
| 1 | Legal entity name and address | both | Not recorded in this repo | Entity and registered address |
| 2 | Legal bases and regional rights (GDPR, UK, CCPA/CPRA and others) | /privacy | No region-specific handling is built | Which regimes apply; rights wording |
| 3 | Retention periods | /privacy | No automatic deletion exists for `chat_messages`, `chat_leads`, `chat_events` or rate-limit rows (D1). Form submissions live in email only | Set periods, then implement deletion before publishing them |
| 4 | OpenAI as processor | /privacy | The site assistant sends messages to OpenAI when `OPENAI_API_KEY` is set. Whether production has it switched on was not checked, to avoid writing to the production database | Confirm production state and the OpenAI data-use terms in force |
| 5 | Subprocessor list | /privacy | Site providers verified from code: Cloudflare, Twilio SendGrid, OpenAI, Google (Fonts, Calendar booking). The application (groundwork-crm.com) has its own list, not covered here | Approve the site list; publish the application list separately |
| 6 | Customer terms for the application | /terms | No online purchase exists (live billing is off). Pricing is agreed in writing | Customer agreement, billing, cancellation and refund terms |
| 7 | Warranty, liability, governing law, changes to terms | /terms | Deliberately omitted | Counsel to draft |
| 8 | Content and trademark ownership, including the working product names | /terms | "Groundwork Winter" has not been cleared (held page) | Trademark review before any product-name claim |
| 9 | Data-request process | /privacy | Requests go to contact@groundwork-crm.com. There is no identity-verification procedure written down | Written procedure and response time |
| 10 | Security page | /security | Built from the claim registry. No certifications or uptime claims | Confirm wording is acceptable |
| 11 | Cloudflare Web Analytics | /privacy | Enabled at the Cloudflare zone (beacon injected on production HTML, seen 2026-12-15); not in this repo's code. Described from Cloudflare's own documentation as cookieless | Confirm wording, or turn it off. Phase 2 (GA4, Meta) will need a consent banner and a notice update before launch |
