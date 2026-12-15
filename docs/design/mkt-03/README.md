# MKT-03 / MKT-04 prototypes for owner review

| Page | Preview route (preview hosts only) | Desktop 1440 | Mobile 390 |
|---|---|---|---|
| Homepage | `/preview/home` | [home-1440.jpg](home-1440.jpg) | [home-390.jpg](home-390.jpg) |
| Finance product page | `/preview/product/financial` | [finance-1440.jpg](finance-1440.jpg) | [finance-390.jpg](finance-390.jpg) |

The prototype routes return 404 on `groundwork-crm.info`, which the smoke check and the site tests verify, and they are noindex everywhere. Merging this branch therefore does not change the live homepage. After the owner approves, a follow-up change moves `HomeV2Page` to `/` and `FinancialV2Page` to `/product/financial`.

What these pages implement from issue #3:

- **Homepage:**
  - the specified H1, supporting line and CTAs (Explore the demo / Book a walkthrough);
  - the lead → estimate → job → invoice workflow;
  - role entry points and optional integrations, rendered from the claim registry with their status;
  - "start with one workflow" onboarding, industry paths, and a trust section that lists what is in place and what is not offered yet.
- **Finance:** job costing with a worked example, then a clear split between what happens in Groundwork and what stays in the accounting tools (ledger, payroll, tax filing). In-development items are labelled.

Open item: the hero still uses the labelled sample-workspace illustration. Swapping it for a real, verified product screenshot taken from a synthetic-data workspace needs product access, which this lane doesn't have.
