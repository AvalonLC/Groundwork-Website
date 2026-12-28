// Site navigation IA — ported 1:1 from the design handoff's chrome.js NAV
// constant. Drives both the desktop dropdown nav and the mobile menu.
// Products lists the Groundwork product family (MKT-02) from src/data/products.ts.
import { PUBLIC_PRODUCTS as PRODUCTS } from './products'

export interface NavLinkItem {
  label: string
  href: string
  desc?: string
  icon?: string // when set + parent NavItem.mega is true, renders as an icon tile
}

export interface NavSectionBreak {
  section: string
}

export type NavMenuEntry = NavLinkItem | NavSectionBreak

export interface NavItem {
  label: string
  href: string
  menu?: NavMenuEntry[]
  mega?: boolean // render this item's dropdown as an icon-grid mega-menu (see Trades)
  columns?: boolean // render each section of the dropdown as its own column (see Products)
  viewAllHref?: string
  viewAllLabel?: string
}

export function isSection(entry: NavMenuEntry): entry is NavSectionBreak {
  return 'section' in entry
}

export const NAV: NavItem[] = [
  {
    label: 'Products',
    href: '/products',
    columns: true,
    menu: [
      { section: 'Groundwork products' },
      ...PRODUCTS.map((p) => ({ label: p.name, href: p.href === '/products' ? `/products#${p.key}` : p.href, desc: p.short })),
      { section: 'Inside Groundwork CRM' },
      { label: 'My Day', href: '/product/my-day', desc: 'Role-based daily dashboards' },
      { label: 'Sales', href: '/product/sales', desc: 'Pipeline, leads, follow-ups' },
      { label: 'Operations', href: '/product/operations', desc: 'Schedule, dispatch, work orders' },
      { label: 'Admin & Permissions', href: '/product/admin', desc: 'Roles, access, workflow' },
      { label: 'Mobile & Field Mode', href: '/product/mobile', desc: 'Built for the truck' },
      { label: 'Full feature list', href: '/features', desc: 'Every capability, module by module' },
    ],
  },
  {
    label: 'Trades',
    href: '/trades',
    mega: true,
    viewAllHref: '/trades',
    viewAllLabel: 'View all',
    menu: [
      { label: 'HVAC', href: '/trades/hvac', icon: 'fan' },
      { label: 'Plumbing', href: '/trades/plumbing', icon: 'wrench' },
      { label: 'Electrical', href: '/trades/electrical', icon: 'plug' },
      { label: 'Chimney', href: '/trades/chimney', icon: 'chimney' },
      { label: 'Roofing', href: '/trades/roofing', icon: 'roof' },
      { label: 'Garage Door', href: '/trades/garage-door', icon: 'garage-door' },
      { label: 'Septic', href: '/trades/septic', icon: 'tank' },
      { label: 'Pest Control', href: '/trades/pest-control', icon: 'bug' },
      { label: 'Irrigation', href: '/trades/irrigation', icon: 'sprinkler' },
      { label: 'Painting', href: '/trades/painting', icon: 'paint-roller' },
      { label: 'Cleaning', href: '/trades/cleaning', icon: 'sparkle' },
      { label: 'Landscaping', href: '/trades/landscaping', icon: 'plant' },
    ],
  },
  {
    label: 'Roles',
    href: '/roles',
    menu: [
      { section: 'Built for every seat' },
      { label: 'Owners', href: '/roles/owners', desc: 'Clarity, cash, and pipeline' },
      { label: 'Office managers', href: '/roles/office-managers', desc: 'Coordination and control' },
      { label: 'Sales reps', href: '/roles/sales-reps', desc: 'Work the queue, not the inbox' },
      { label: 'Foremen', href: '/roles/foremen', desc: 'Field leadership, mobile-first' },
      { label: 'Laborers', href: '/roles/laborers', desc: "Just today's work, nothing else" },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
  {
    label: 'Resources',
    href: '/resources',
    menu: [
      { section: 'Learn' },
      { label: 'Groundwork Academy', href: '/resources#academy', desc: 'Training for every role' },
      { label: 'Implementation guide', href: '/resources#implementation', desc: 'What to expect' },
      { label: 'FAQ', href: '/faq', desc: 'Common questions' },
      { label: 'Blog', href: '/blog', desc: 'Field notes & operator writing' },
      { label: 'Use cases', href: '/customers', desc: 'How service teams use Groundwork' },
      { label: 'Security', href: '/security', desc: 'How we protect your data' },
    ],
  },
  { label: 'About', href: '/about' },
]
