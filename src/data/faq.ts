// MKT-01 (2026-12-15): answers rewritten against src/data/claims.ts. One
// array now drives both the visible accordion and the FAQPage structured
// data, so the two can't drift apart. Plain text only; links go in `link`.
export const FAQS: { q: string; a: string; link?: { href: string; label: string } }[] = [
  {
    q: 'Is Groundwork built for a specific trade?',
    a: 'Groundwork is built for service businesses: landscape and outdoor services, home service trades and multi-crew field operations. Pipeline stages, services and end-of-day report questions are set up for your own business.',
  },
  {
    q: 'How does Groundwork handle multiple roles across office, sales, and field?',
    a: 'Each person has a role — owner, admin, office manager, sales rep, estimator, division manager, foreman, laborer, mechanic or view-only — and the server enforces what that role can see and do. Crews never see prices or margins.',
  },
  {
    q: 'Can we import our existing clients, properties, and open deals?',
    a: 'You can import clients, properties and contacts from spreadsheets, up to 1,000 rows per file. You preview each import and approve it before anything is applied. Your price list can be imported from CSV or Excel too. For larger moves we help you map your records on a walkthrough call. Open estimates and time history from another system cannot be imported yet.',
  },
  {
    q: 'Does it integrate with QuickBooks and Google?',
    a: 'Groundwork works alongside QuickBooks rather than replacing it. You can import customers and open invoices from QuickBooks export files, and QuickBooks stays your books — Groundwork never writes to it. A read-only QuickBooks Online connection is in development. Gmail and Google Calendar connect per user once your company’s Google Workspace connection is set up. There is no public API yet.',
    link: { href: '/product/platform', label: 'See what connects today' },
  },
  {
    q: 'Can clients pay invoices online?',
    a: 'Not yet. Online card and bank payments are in development. Today you send invoices by email and record check or cash payments against them.',
  },
  {
    q: 'Do laborers need to learn a CRM?',
    a: 'No. Crew members use Field Mode on their phone: today’s assigned work orders, the time clock and a short end-of-day report. They don’t see the pipeline, prices or admin screens.',
  },
  {
    q: 'How long does implementation take?',
    a: 'It depends on how much you move at once. We recommend starting with one workflow, such as the pipeline or the schedule, and adding the rest step by step. We don’t publish a fixed timeline because we haven’t measured one across enough teams yet.',
  },
  {
    q: 'How is Groundwork priced?',
    a: 'A monthly plan (Core, Growth, Pro or Enterprise) that includes a number of internal users, plus a flat rate for each additional user. Groundwork AI is a company-wide monthly allowance, not billed per user. Client-portal logins don’t count as users.',
    link: { href: '/pricing', label: 'See pricing' },
  },
  {
    q: 'Can I try Groundwork before committing?',
    a: 'Yes. Click through the sample workspace any time — it uses fictional data and changes nothing — or book a 30-minute walkthrough where we map one of your own workflows.',
    link: { href: '/explore', label: 'Explore the sample workspace' },
  },
  {
    q: 'Where does the software live?',
    a: 'This site, groundwork-crm.info, is the public marketing site. Your workspace lives at groundwork-crm.com, and you sign in there.',
  },
  {
    q: 'Do you have a mobile app?',
    a: 'Field Mode runs in your phone’s web browser on iPhone and Android, and you can add it to your home screen. There is no app-store app, and Field Mode needs a data connection.',
  },
  {
    q: 'How secure is Groundwork?',
    a: 'Connections use HTTPS, passwords are stored as slow salted hashes, role permissions are enforced on the server, and every record is scoped to its company. Groundwork does not offer MFA, SSO, a SOC 2 report or an uptime SLA yet. The security page lists exactly what is and isn’t in place.',
    link: { href: '/security', label: 'Security' },
  },
  {
    q: 'Can we take our data with us?',
    a: 'Yes. Owners and admins can download a full backup of the company’s data, and CSV exports are available for pipeline, clients, time, payments, price list and assets.',
  },
]
