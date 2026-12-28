// Trades data — one entry per trade, consumed by the shared <TradePage />
// template (src/components/TradePage.tsx). This is the "Option B" approach:
// a single template component driven by data, rather than N bespoke page
// files. Each trade gets its own URL at /trades/:slug via a dynamic route
// in src/index.tsx.

export interface TradeMockRow {
  label: string
  sub?: string
  tag?: string
  tagVariant?: 'qual' | 'rapport' | 'website'
  meta?: string
}

export interface TradeSplitItem {
  num: string
  title: string
  body: string
}

export interface TradeRelated {
  href: string
  title: string
  desc: string
}

export interface TradeData {
  slug: string
  name: string
  icon: string
  navDesc: string // short description used in the nav mega-menu tile
  category: string // eyebrow tag line, e.g. "Heating · Cooling · Ventilation"
  heroTitleMain: string
  heroTitleEm: string
  heroLede: string
  splitEyebrow: string
  splitTitle: string
  splitLede: string
  splitItems: TradeSplitItem[]
  mockTitle: string
  mockRows: TradeMockRow[]
  related: TradeRelated[]
  ctaTitleEm: string
  ctaDescription: string
}

export const TRADES: TradeData[] = [
  {
    slug: 'hvac',
    name: 'HVAC',
    icon: 'fan',
    navDesc: 'Tune-ups, installs, maintenance plans',
    category: 'Install · Service · Maintenance agreements',
    heroTitleMain: 'Maintenance plans you can see coming. Callbacks with the',
    heroTitleEm: 'last visit on file.',
    heroLede:
      'Tune-ups, installs and no-cool calls on the same schedule board. Groundwork keeps each client, property and visit history on one record, so techs walk in with the last visit’s notes and the office can see which plan visits are coming up.',
    splitEyebrow: 'Built for seasonal volume',
    splitTitle: 'Every property has a record. Every visit adds to it.',
    splitLede:
      'HVAC runs on service history and maintenance agreements. Groundwork keeps notes and visits on the client and property record, with photos on the client record, and tracks tune-up agreements as recurring service plans with their cadence and next visit date, so the next tune-up is on record, not in someone’s memory.',
    splitItems: [
      { num: '→', title: 'Maintenance agreements as service plans', body: 'Recurring tune-up plans and visits, with photos and a draft invoice for each visit.' },
      { num: '→', title: 'Unit notes on the property record', body: 'Record model, install date and findings in notes that stay with the property.' },
      { num: '→', title: 'Same-day changes on the board', body: 'Drag a no-cool call into the right crew’s lane and see capacity as you go.' },
      { num: '→', title: 'Install vs. service pipelines', body: 'Your own pipeline stages for replacements, separate from service tickets.' },
      { num: '→', title: 'Estimates clients approve online', body: 'Build the replacement quote from your price list; the client approves in their portal.' },
    ],
    mockTitle: "Today's Schedule — HVAC",
    mockRows: [
      { label: '08:00 — Reyes · AC no-cool', sub: 'Sam · Service call', tag: 'In progress', tagVariant: 'rapport', meta: 'Maintenance plan client' },
      { label: '10:00 — Chen · Fall tune-up', sub: 'Dana · Plan visit', tag: 'Scheduled', tagVariant: 'qual', meta: 'Visit 2 of 2 this year' },
      { label: '12:30 — Ozawa · System replacement quote', sub: 'Sales · Marcus', tag: 'Scheduled', tagVariant: 'website', meta: '18-yr-old unit in notes' },
      { label: '14:00 — Lin · Furnace inspection', sub: 'Dana · Plan visit', tag: 'Scheduled', tagVariant: 'qual', meta: 'Filter noted last visit' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Schedule board and service plans.' },
      { href: '/product/sales', title: 'Sales', desc: 'Separate install & service pipelines.' },
      { href: '/product/financial', title: 'Financial', desc: 'Invoices and job costing.' },
    ],
    ctaTitleEm: 'HVAC',
    ctaDescription: 'Bring your maintenance-plan list. We’ll walk through how it fits.',
  },
  {
    slug: 'plumbing',
    name: 'Plumbing',
    icon: 'wrench',
    navDesc: 'Service calls, inspections, water heaters',
    category: 'Service · Repipe · Water heater · Drain',
    heroTitleMain: 'Every callback opens the last visit’s notes. Every emergency gets',
    heroTitleEm: 'a slot.',
    heroLede:
      'No-hot-water calls at 7am. Slab leaks that turn into a week-long job. Groundwork puts same-day work and multi-day jobs on one schedule board, with the property history on the record, so nobody re-diagnoses a job that was diagnosed last month.',
    splitEyebrow: 'Same-day scheduling, done right',
    splitTitle: 'Schedule crews. Track jobs. Invoice from the job.',
    splitLede:
      'Plumbing runs on urgency and trust. The schedule board handles the daily churn: emergencies, recurring inspections and reshuffling the day when a job runs long.',
    splitItems: [
      { num: '→', title: 'Emergencies onto the board', body: 'Drag an active-leak call into the right crew’s lane and move the rest of the day around it.' },
      { num: '→', title: 'Property history', body: 'Water heater age, last inspection and prior repairs in notes on the property record.' },
      { num: '→', title: 'Recurring inspection plans', body: 'Annual water heater and backflow visits as recurring service plans.' },
      { num: '→', title: 'Invoices by email', body: 'Create the invoice from the job, email it, and record the check or cash payment.' },
      { num: '→', title: 'Callback visibility', body: 'Each visit’s notes and photos stay on the record, so repeat problems are easy to spot.' },
    ],
    mockTitle: "Today's Schedule — Plumbing",
    mockRows: [
      { label: '07:15 — Ozawa · No hot water', sub: 'Jorge · Emergency', tag: 'In progress', tagVariant: 'rapport', meta: 'Water heater · 9 yrs old' },
      { label: '09:30 — Nguyen · Slab leak', sub: 'Alicia · Emergency', tag: 'Scheduled', tagVariant: 'rapport', meta: 'Found at inspection' },
      { label: '11:30 — Ramírez · Toilet install', sub: 'Jorge · Scheduled', tag: 'Scheduled', tagVariant: 'website', meta: 'Repeat customer' },
      { label: '14:00 — Chen · Annual inspection', sub: 'Alicia · Service plan', tag: 'Scheduled', tagVariant: 'qual', meta: 'Backflow due' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Schedule board and dispatch.' },
      { href: '/product/financial', title: 'Financial', desc: 'Invoices and job costing.' },
      { href: '/product/mobile', title: 'Mobile', desc: 'Field Mode in the phone browser.' },
    ],
    ctaTitleEm: 'plumbing',
    ctaDescription: 'Bring your call volume. We’ll walk through how it fits.',
  },
  {
    slug: 'electrical',
    name: 'Electrical',
    icon: 'plug',
    navDesc: 'Panel upgrades, service calls, code work',
    category: 'Service · Panel upgrades · New construction',
    heroTitleMain: 'From a service call to a multi-day panel upgrade — one',
    heroTitleEm: 'system.',
    heroLede:
      'Electrical work spans a five-minute outlet swap and a multi-day panel upgrade. Groundwork tracks both the same way: one client record, one work order, sales and scheduling on the same page.',
    splitEyebrow: 'From diagnostic to finished job',
    splitTitle: 'Property notes, estimates and scheduling that match the job size.',
    splitLede:
      'Electrical jobs vary widely in scope. A quick diagnostic gets a single-day work order; a panel upgrade gets an estimate, client approval and a multi-day work order with its own scope and crew.',
    splitItems: [
      { num: '→', title: 'Service vs. project pipelines', body: 'Your own pipeline stages for installs, separate from same-day service calls.' },
      { num: '→', title: 'Panel notes on the property', body: 'Panel age, amperage and prior upgrades in notes on the property record.' },
      { num: '→', title: 'Multi-day work orders', body: 'Scope, crew and notes for each job. Crews never see prices or margins.' },
      { num: '→', title: 'Estimates from your price list', body: 'Panel upgrades, EV chargers and generator hookups quoted from your own services.' },
      { num: '→', title: 'Online estimate approval', body: 'Clients review and approve the estimate in their client portal.' },
    ],
    mockTitle: 'Job Board — Electrical',
    mockRows: [
      { label: '08:00 — Lin · Panel upgrade', sub: 'Diego · Day 2 of 3', tag: 'In progress', tagVariant: 'website', meta: 'Multi-day work order' },
      { label: '11:00 — Patel · Outlet not working', sub: 'Diego · Service call', tag: 'Scheduled', tagVariant: 'qual', meta: 'Same-day' },
      { label: '13:00 — Ruiz · EV charger install', sub: 'Sales · Angela', tag: 'Quoted', tagVariant: 'website', meta: '200A panel noted' },
      { label: '15:00 — Chen · Generator hookup', sub: 'Diego · Scheduled', tag: 'Scheduled', tagVariant: 'qual', meta: 'Estimate approved' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/sales', title: 'Sales', desc: 'Estimates from your price list.' },
      { href: '/product/operations', title: 'Operations', desc: 'Service and project scheduling.' },
      { href: '/product/admin', title: 'Admin', desc: 'Roles and permissions.' },
    ],
    ctaTitleEm: 'electrical',
    ctaDescription: 'Bring a real panel-upgrade job. We’ll walk through the workflow.',
  },
  {
    slug: 'chimney',
    name: 'Chimney',
    icon: 'chimney',
    navDesc: 'Sweeps, inspections, repairs',
    category: 'Sweep · Inspection · Repair · Liner install',
    heroTitleMain: 'Seasonal rushes. Annual inspections. One system that',
    heroTitleEm: "doesn't lose track.",
    heroLede:
      'Chimney companies live on the fall rush and the annual-inspection cycle. Groundwork tracks annual sweeps as recurring service plans, puts the seasonal surge on one schedule board and keeps each visit’s findings on the property record.',
    splitEyebrow: 'The seasonal rush, organized',
    splitTitle: 'Annual inspections on a plan, not on memory.',
    splitLede:
      'Every chimney has a service history: liner condition, last sweep, flagged repairs. Groundwork keeps that record so the fall rush is a scheduling exercise, not a scramble.',
    splitItems: [
      { num: '→', title: 'Annual sweep plans', body: 'Yearly sweeps and inspections as recurring service plans and visits.' },
      { num: '→', title: 'Photo-documented findings', body: 'Liner and flue photos and notes saved with each visit.' },
      { num: '→', title: 'Surge scheduling with capacity', body: 'A lane per crew and crew capacity, so the calendar fills without overbooking.' },
      { num: '→', title: 'Findings into estimates', body: 'Turn a flagged repair into an estimate and a follow-up task, not a lost opportunity.' },
      { num: '→', title: 'A draft invoice per visit', body: 'Create a draft invoice from each plan visit, then review and email it.' },
    ],
    mockTitle: 'Fall Rush Schedule — Chimney',
    mockRows: [
      { label: 'Sample Lane · Annual sweep', sub: 'Service plan · Last visit 11 mo ago', tag: 'Due', tagVariant: 'qual', meta: 'Plan visit' },
      { label: 'Ridgeline Ct · Sweep + inspection', sub: 'Scheduled Thu', tag: 'Scheduled', tagVariant: 'website', meta: 'Liner flagged last year' },
      { label: 'Patel Residence · Liner repair', sub: 'Follow-up from inspection', tag: 'Quoted', tagVariant: 'website', meta: '$1,850 estimate sent' },
      { label: 'Oakwood Dr · New customer sweep', sub: 'First visit', tag: 'Scheduled', tagVariant: 'qual', meta: 'Referral' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Seasonal surge scheduling.' },
      { href: '/product/sales', title: 'Sales', desc: 'Turn findings into estimates.' },
      { href: '/product/mobile', title: 'Mobile', desc: 'Photos and notes from the job.' },
    ],
    ctaTitleEm: 'chimney service',
    ctaDescription: 'Bring your inspection list. We’ll walk through the fall-rush view.',
  },
  {
    slug: 'roofing',
    name: 'Roofing',
    icon: 'roof',
    navDesc: 'Storm work, insurance jobs, crews',
    category: 'Storm response · Insurance claims · Install',
    heroTitleMain: 'Many people on one job. One',
    heroTitleEm: 'record.',
    heroLede:
      'Roofing runs on coordination: homeowner, adjuster, sales, project manager and crew all need different views of the same job. Groundwork keeps the client, property and conversation on one record, with role-based screens for each person.',
    splitEyebrow: 'Built for insurance-driven work',
    splitTitle: 'The workflow assumes several parties. Because that’s reality.',
    splitLede:
      'Every storm job has a cast: the homeowner, the adjuster who approves the scope, the sales rep, the project manager and the crew. Groundwork holds the job on one record and gives each role the screens for their part of it.',
    splitItems: [
      { num: '→', title: 'One record per job', body: 'Client, property, notes and conversation history together.' },
      { num: '→', title: 'Your own pipeline stages', body: 'Model inspection, adjuster approval and contract as stages you define.' },
      { num: '→', title: 'Storm-week lead intake', body: 'Capture leads fast and assign follow-up tasks so none go quiet.' },
      { num: '→', title: 'Photo and notes documentation', body: 'Notes and photos from the job saved on the work order.' },
      { num: '→', title: 'Job costing', body: 'See labor, equipment and overhead on each job once your rates are entered.' },
    ],
    mockTitle: 'Storm damage · Patel Residence',
    mockRows: [
      { label: 'Homeowner · D. Patel', sub: 'Estimate approved in portal', tag: 'Approved', tagVariant: 'rapport', meta: '' },
      { label: 'Adjuster · Insurance carrier', sub: '$32,400 scope noted', tag: 'Approved', tagVariant: 'website', meta: '' },
      { label: 'PM · A. Reyes', sub: 'Build lead', tag: 'Assigned', tagVariant: 'rapport', meta: '' },
      { label: 'Crew · Crew B', sub: 'Install crew', tag: 'Scheduled', tagVariant: 'qual', meta: 'Aug 12' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Crew scheduling and work orders.' },
      { href: '/product/admin', title: 'Admin', desc: 'Roles and permissions.' },
      { href: '/product/financial', title: 'Financial', desc: 'Invoices and job costing.' },
    ],
    ctaTitleEm: 'roofing',
    ctaDescription: 'Bring a real job file. We’ll walk through how it fits.',
  },
  {
    slug: 'garage-door',
    name: 'Garage Door',
    icon: 'garage-door',
    navDesc: 'Repairs, installs, spring service',
    category: 'Repair · Install · Spring & opener service',
    heroTitleMain: 'Same-day repairs. Scheduled installs. One board that',
    heroTitleEm: "doesn't drop a ticket.",
    heroLede:
      'A broken spring is an emergency. A new door install is a project. Groundwork keeps both on the same schedule board, with the door model, spring type and opener history in the property notes before the tech knocks.',
    splitEyebrow: 'Repairs that don’t need a callback',
    splitTitle: 'Door history on file. Every visit adds to it.',
    splitLede:
      'Garage door service is repeat business: the same house calls again in 8 years for the opener and in 12 for the door. Groundwork keeps the visit history on the property record so the second visit starts smarter than the first.',
    splitItems: [
      { num: '→', title: 'Same-day calls on the board', body: 'Drop a broken-spring call into the right crew’s lane and rearrange the day.' },
      { num: '→', title: 'Door & opener notes', body: 'Model, install date and spring type in notes on the property.' },
      { num: '→', title: 'Install project pipeline', body: 'Multi-door and commercial installs through your own pipeline stages.' },
      { num: '→', title: 'Quotes from your price list', body: 'Springs, openers and panels quoted from your own services and prices.' },
      { num: '→', title: 'Invoices by email', body: 'Create the invoice from the job and record the payment when it comes in.' },
    ],
    mockTitle: "Today's Schedule — Garage Door",
    mockRows: [
      { label: '07:30 — Ozawa · Broken spring', sub: 'Emergency', tag: 'In progress', tagVariant: 'rapport', meta: 'Torsion spring noted' },
      { label: '10:00 — Reyes · Opener not responding', sub: 'Service call', tag: 'Scheduled', tagVariant: 'qual', meta: 'Opener 6 yrs old' },
      { label: '13:00 — Chen Residence · New door install', sub: 'Project · Day 1', tag: 'Scheduled', tagVariant: 'website', meta: 'Estimate approved' },
      { label: '15:30 — Nguyen · Annual tune-up', sub: 'Service plan', tag: 'Scheduled', tagVariant: 'qual', meta: '' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Schedule board and dispatch.' },
      { href: '/product/sales', title: 'Sales', desc: 'Estimates for installs.' },
      { href: '/product/financial', title: 'Financial', desc: 'Invoices and job costing.' },
    ],
    ctaTitleEm: 'garage door',
    ctaDescription: 'Bring your call volume. We’ll walk through how it fits.',
  },
  {
    slug: 'septic',
    name: 'Septic',
    icon: 'tank',
    navDesc: 'Pumping, inspections, install',
    category: 'Pumping · Inspection · Repair · Install',
    heroTitleMain: 'Tank history that outlasts the homeowner. Pump-outs on a',
    heroTitleEm: 'plan.',
    heroLede:
      'Septic is a property business more than a person business: tank size, last pump date and inspection findings belong to the land. Groundwork keeps them on the property record and tracks routine pump-outs as recurring service plans.',
    splitEyebrow: 'A property record that outlasts the sale',
    splitTitle: 'Tank size, pump history and inspection findings — on the property.',
    splitLede:
      'When a house sells, the septic history should stay with it. Groundwork ties every pump-out, inspection and repair to the property record, so a new owner’s first call already has context.',
    splitItems: [
      { num: '→', title: 'Property-based tank records', body: 'Tank size, last pump date and drain field condition in notes on the property.' },
      { num: '→', title: 'Pump-out service plans', body: 'Routine pump-outs as recurring plans and visits, with a draft invoice per visit.' },
      { num: '→', title: 'Truck lanes on the board', body: 'A lane per truck or crew, with capacity, so the week is planned in one view.' },
      { num: '→', title: 'Time-sensitive inspections', body: 'Real-estate inspections tracked as their own pipeline stage with follow-up tasks.' },
      { num: '→', title: 'Repair & install estimates', body: 'Drain field repairs and new systems quoted from your price list.' },
    ],
    mockTitle: 'Pump-Out Schedule — Septic',
    mockRows: [
      { label: 'Maple Hollow Rd · Routine pump-out', sub: 'Service plan · 3 yrs since last', tag: 'Due', tagVariant: 'qual', meta: 'Truck 1' },
      { label: 'Fox Run Ln · Real estate inspection', sub: 'Time-sensitive · closing Fri', tag: 'Priority', tagVariant: 'rapport', meta: 'Truck 1' },
      { label: 'Old Mill Dr · Pump-out + inspection', sub: 'Scheduled', tag: 'Scheduled', tagVariant: 'website', meta: 'Truck 2' },
      { label: 'Sample Lane · Drain field repair', sub: 'Follow-up from inspection', tag: 'Quoted', tagVariant: 'website', meta: '$4,200 estimate' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Schedule board and service plans.' },
      { href: '/product/sales', title: 'Sales', desc: 'Repair & install estimating.' },
      { href: '/product/mobile', title: 'Mobile', desc: 'Field Mode in the phone browser.' },
    ],
    ctaTitleEm: 'septic service',
    ctaDescription: 'Bring your route sheet. We’ll walk through how it fits.',
  },
  {
    slug: 'pest-control',
    name: 'Pest Control',
    icon: 'bug',
    navDesc: 'Recurring treatments, one-time jobs',
    category: 'Recurring treatment · One-time · Termite & wildlife',
    heroTitleMain: 'Recurring treatments on a plan. One-time jobs that',
    heroTitleEm: "don't get lost.",
    heroLede:
      'Pest control is mostly a subscription business with a one-time-job problem mixed in. Groundwork tracks quarterly and bi-monthly treatments as recurring service plans, while urgent one-time calls (termite, wildlife, bed bugs) move through their own pipeline.',
    splitEyebrow: 'Recurring revenue, organized',
    splitTitle: 'Treatment plans with a history behind every visit.',
    splitLede:
      'Groundwork treats recurring treatments as first-class: service plans with a cadence, visit notes and photos, and a draft invoice for each visit.',
    splitItems: [
      { num: '→', title: 'Recurring treatment plans', body: 'Quarterly, bi-monthly or monthly service plans and visits.' },
      { num: '→', title: 'Treatment notes per visit', body: 'Record what was applied, where and when, with photos, on each visit.' },
      { num: '→', title: 'A lane per tech', body: 'See each tech’s day on the schedule board and drag stops between lanes.' },
      { num: '→', title: 'One-time job triage', body: 'Termite, wildlife and bed bug leads through their own pipeline stages.' },
      { num: '→', title: 'Follow-ups that surface', body: 'Tasks and reminders so each rep sees what is due and overdue today.' },
    ],
    mockTitle: "Today's Stops — Pest Control",
    mockRows: [
      { label: 'Oakwood Dr · Quarterly treatment', sub: 'Service plan · Stop 1', tag: 'Scheduled', tagVariant: 'qual', meta: 'Perimeter + interior' },
      { label: 'Ridgeline Ct · Quarterly treatment', sub: 'Service plan · Stop 2', tag: 'Scheduled', tagVariant: 'qual', meta: '' },
      { label: 'Patel Residence · Termite inspection', sub: 'One-time · Priority', tag: 'Priority', tagVariant: 'rapport', meta: 'New lead' },
      { label: 'Chen Residence · Wildlife removal', sub: 'One-time', tag: 'Scheduled', tagVariant: 'website', meta: 'Raccoon in attic' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Recurring service plans.' },
      { href: '/product/financial', title: 'Financial', desc: 'A draft invoice per visit.' },
      { href: '/product/sales', title: 'Sales', desc: 'Convert one-time jobs to plans.' },
    ],
    ctaTitleEm: 'pest control',
    ctaDescription: 'Bring your stop list. We’ll walk through how it fits.',
  },
  {
    slug: 'irrigation',
    name: 'Irrigation',
    icon: 'sprinkler',
    navDesc: 'Startups, winterizations, repairs',
    category: 'Startup · Winterization · Repair · Install',
    heroTitleMain: 'Two seasonal rushes a year. One system that never',
    heroTitleEm: 'forgets a zone map.',
    heroLede:
      'Irrigation companies live between spring startups and fall winterizations, with repair calls in between. Groundwork keeps zone notes, backflow test dates and controller settings on the property record, so every visit starts where the last one left off.',
    splitEyebrow: 'Two rushes a year, scheduled',
    splitTitle: 'Zone notes and backflow dates that live on the property.',
    splitLede:
      'Every irrigation system has a layout: zones, heads, controller, backflow device. Groundwork keeps those notes on the property record, with photos on the client record, so techs aren’t re-discovering the system every visit.',
    splitItems: [
      { num: '→', title: 'Seasonal visits as service plans', body: 'Spring startups and fall winterizations as recurring plans and visits.' },
      { num: '→', title: 'Zone & controller notes', body: 'System layout in notes on the property record, with photos on the client record.' },
      { num: '→', title: 'Backflow testing visits', body: 'Annual backflow tests as part of the property’s service plan.' },
      { num: '→', title: 'Mid-season repairs', body: 'Broken heads and leaks dropped onto the board alongside planned visits.' },
      { num: '→', title: 'Install project pipeline', body: 'New system installs quoted, approved online and scheduled as work orders.' },
    ],
    mockTitle: 'Spring Startups — Irrigation',
    mockRows: [
      { label: 'Maple Hollow Rd · System startup', sub: '8 zones · Backflow due', tag: 'Scheduled', tagVariant: 'qual', meta: 'Crew A' },
      { label: 'Fox Run Ln · System startup + repair', sub: 'Head replacement noted', tag: 'Scheduled', tagVariant: 'website', meta: 'Crew A' },
      { label: 'Old Mill Dr · Backflow test', sub: 'Service plan · Due', tag: 'Due', tagVariant: 'qual', meta: '' },
      { label: 'Sample Lane · New system install', sub: 'Project · Quoted', tag: 'Quoted', tagVariant: 'website', meta: '$6,400 estimate' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Service plans and scheduling.' },
      { href: '/product/sales', title: 'Sales', desc: 'Estimates for installs.' },
      { href: '/trades/landscaping', title: 'Landscaping', desc: 'Often bundled with irrigation.' },
    ],
    ctaTitleEm: 'irrigation',
    ctaDescription: 'Bring your startup list. We’ll walk through how it fits.',
  },
  {
    slug: 'painting',
    name: 'Painting',
    icon: 'paint-roller',
    navDesc: 'Estimates, crews, repeat customers',
    category: 'Interior · Exterior · Commercial · Repaint',
    heroTitleMain: 'Estimates that go out faster. Crews that know the',
    heroTitleEm: 'color code.',
    heroLede:
      'Painting sells on the estimate and delivers on the crew. Groundwork gives estimators consistent quotes from your own price list and gives crews the scope, color codes and prep notes on the work order, so nothing gets lost between the sale and the job.',
    splitEyebrow: 'From walkthrough to final coat',
    splitTitle: 'The estimate carries into the job.',
    splitLede:
      'A painting estimate is a scope document: rooms, surfaces, colors, prep work. Groundwork carries that scope into the work order so the crew shows up knowing what the sales rep promised, without seeing prices or margins.',
    splitItems: [
      { num: '→', title: 'Estimates from your price list', body: 'Rooms, surfaces and prep quoted from your own services; clients approve online.' },
      { num: '→', title: 'Color notes on the property', body: 'Color matches in notes on the property record for the next repaint.' },
      { num: '→', title: 'Multi-day crew scheduling', body: 'Multi-day work orders on the board, with crew capacity per lane.' },
      { num: '→', title: 'Photos and notes from the job', body: 'Crews add notes and photos from Field Mode in the phone browser.' },
      { num: '→', title: 'Repeat & referral follow-ups', body: 'Tasks and reminders for past customers due for a repaint.' },
    ],
    mockTitle: 'Job Board — Painting',
    mockRows: [
      { label: 'Chen Residence · Full interior repaint', sub: 'Crew of 3 · Day 2 of 4', tag: 'In progress', tagVariant: 'website', meta: 'Color code in notes' },
      { label: 'Ridgeline Office · Commercial exterior', sub: 'Crew of 5 · Day 1 of 6', tag: 'In progress', tagVariant: 'website', meta: 'Weather window confirmed' },
      { label: 'Ozawa Residence · Estimate walkthrough', sub: 'Sales · Angela', tag: 'Quoted', tagVariant: 'qual', meta: 'Sent, awaiting approval' },
      { label: 'Patel Residence · Repeat repaint', sub: 'Referral · 4 yrs since last', tag: 'Scheduled', tagVariant: 'rapport', meta: 'Same color on file' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/sales', title: 'Sales', desc: 'Estimates and online approval.' },
      { href: '/product/mobile', title: 'Mobile', desc: 'Notes and photos from the job.' },
      { href: '/product/operations', title: 'Operations', desc: 'Crew scheduling by job size.' },
    ],
    ctaTitleEm: 'painting',
    ctaDescription: 'Bring a real estimate. We’ll walk through how it fits.',
  },
  {
    slug: 'cleaning',
    name: 'Cleaning',
    icon: 'sparkle',
    navDesc: 'Recurring cleans, move-outs, commercial',
    category: 'Residential · Commercial · Move-in/move-out · Specialty',
    heroTitleMain: 'Recurring cleans on a schedule you can see. Notes on every',
    heroTitleEm: 'property.',
    heroLede:
      'Weekly and bi-weekly homes, offices on a contract, move-outs and post-construction jobs. Groundwork tracks repeat work as recurring service plans, puts every team on the schedule board and keeps access notes and preferences on the property record, with photos on the client record.',
    splitEyebrow: 'Repeat work, run properly',
    splitTitle: 'The same home, the same standard, every visit.',
    splitLede:
      'Cleaning is repeat business, and it is won or lost on the details: the gate code, the dog, the rooms to skip. Groundwork keeps those notes on the property record and the photos on the client record, so any team can walk in prepared.',
    splitItems: [
      { num: '→', title: 'Recurring service plans', body: 'Weekly, bi-weekly and monthly cleans as recurring plans and visits, with a draft invoice for each visit.' },
      { num: '→', title: 'Access notes on the property', body: 'Entry instructions, pets and preferences in notes that stay with the property.' },
      { num: '→', title: 'A lane per team', body: 'Move a same-day request into the right team’s lane on the schedule board and see capacity as you go.' },
      { num: '→', title: 'Quotes for one-off jobs', body: 'Move-outs and deep cleans quoted from your own price list; clients approve online.' },
      { num: '→', title: 'Time on the job', body: 'Teams clock in and out against the job, and the office approves timesheets in batches.' },
    ],
    mockTitle: "Today's Schedule — Cleaning",
    mockRows: [
      { label: '08:30 — Alvarez · Bi-weekly clean', sub: 'Team A · Plan visit', tag: 'In progress', tagVariant: 'rapport', meta: 'Gate code in notes' },
      { label: '11:00 — Northgate Dental · Office clean', sub: 'Team B · Contract', tag: 'Scheduled', tagVariant: 'qual', meta: 'After-hours entry' },
      { label: '13:00 — Kim · Move-out deep clean', sub: 'Team A · One-off', tag: 'Quoted', tagVariant: 'website', meta: 'Approved in portal' },
      { label: '15:30 — Patel · Weekly clean', sub: 'Team C · Plan visit', tag: 'Scheduled', tagVariant: 'qual', meta: 'Skip the office room' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Recurring plans and the schedule board.' },
      { href: '/product/sales', title: 'Sales', desc: 'Quotes clients approve online.' },
      { href: '/product/mobile', title: 'Mobile', desc: 'Notes and photos from the job.' },
    ],
    ctaTitleEm: 'cleaning',
    ctaDescription: 'Bring your recurring client list. We’ll walk through how it fits.',
  },
  {
    slug: 'landscaping',
    name: 'Landscaping',
    icon: 'plant',
    navDesc: 'Design-build, hardscape, maintenance',
    category: 'Landscape · Hardscape · Design-build · Maintenance',
    heroTitleMain: 'From design-build firms to maintenance',
    heroTitleEm: 'operations.',
    heroLede:
      'Design-build firms with 10-week projects. Maintenance operations with hundreds of recurring accounts. Companies that do both. Groundwork is set up around your own service lines and pipeline stages during onboarding.',
    splitEyebrow: 'Every property, every service',
    splitTitle: 'The service history that stays with the land.',
    splitLede:
      'Landscape work is property-based. Groundwork keeps the client, property and conversation on one record, with visit notes and photos about soil, drainage, dogs and access. Sales knows what to pitch. Crews know what to expect.',
    splitItems: [
      { num: '→', title: 'Multi-stage sales pipeline', body: 'Your own stages, built around discovery and budget qualification.' },
      { num: '→', title: 'Property records', body: 'Notes and history for every property you service, with photos on the client record and each visit.' },
      { num: '→', title: 'Recurring maintenance plans', body: 'Maintenance contracts as recurring service plans and visits.' },
      { num: '→', title: 'Crew scheduling', body: 'A lane per crew on the schedule board, with drag-and-drop and capacity.' },
      { num: '→', title: 'Estimates from your price list', body: 'For hardscape, softscape and design-build, approved online by the client.' },
    ],
    mockTitle: 'Sample Lane · Property',
    mockRows: [
      { label: 'Pool Coping Replacement', tag: 'Budget Qualified', tagVariant: 'qual', meta: '$58,200 · Stage 4/7 · Next FU Jul 8' },
      { label: 'Bi-weekly Maintenance', tag: 'Active', tagVariant: 'rapport', meta: '$340/visit · 24 visits/yr · Crew B' },
      { label: 'Fall Cleanup 2025', tag: 'Complete', tagVariant: 'website', meta: '$1,850 · Paid · Photos attached' },
      { label: 'Backyard Patio Install', tag: 'Complete', tagVariant: 'website', meta: '$24,000 · 2023 · 32 photos on file' },
    ],
    related: [
      { href: '/trades', title: 'All trades', desc: 'See other trades we serve.' },
      { href: '/product/operations', title: 'Operations', desc: 'Scheduling & dispatch for landscape.' },
      { href: '/product/sales', title: 'Sales', desc: 'Pipeline for design-build.' },
      { href: '/customers', title: 'Use cases', desc: 'Workflow examples by trade and role.' },
    ],
    ctaTitleEm: 'landscape',
    ctaDescription: 'Bring your service lines. We’ll walk through how it fits.',
  },
]

export function getTradeBySlug(slug: string): TradeData | undefined {
  return TRADES.find((t) => t.slug === slug)
}
