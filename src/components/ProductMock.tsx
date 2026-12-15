import type { PropsWithChildren } from 'hono/jsx'
import { Icon } from './Icon'

// Product-mock building blocks — ported from styles.css .pm / .pm-sidebar /
// .pm-stats / .pm-card / .pm-task / .tag component classes. These are
// stylized recreations of the real Groundwork product UI, used throughout
// the marketing site's hero and split-feature sections.

// `className` is an optional extra class appended alongside `pm`/`pm-lg` —
// used by /explore to tag its box `pm-workspace` so the mobile "phone
// frame" + persistent bottom tab bar CSS (styles.css) applies only to the
// interactive sample workspace, not every other page's smaller PM mock.
// `rootAttrs` passes arbitrary data-* attributes straight onto the root
// div — used by /explore for `data-demo-role` (role-switcher state) so
// site.js and styles.css can read/target it without a second wrapper.
export function PM({
  large = false,
  minHeight = 500,
  shadow,
  className,
  rootAttrs,
  children,
}: PropsWithChildren<{ large?: boolean; minHeight?: number; shadow?: string; className?: string; rootAttrs?: Record<string, string> }>) {
  return (
    <div
      class={`pm${large ? ' pm-lg' : ''}${className ? ' ' + className : ''}`}
      style={!large ? `grid-template-columns: 1fr; min-height: ${minHeight}px;${shadow ? ` box-shadow: ${shadow};` : ''}` : undefined}
      {...(rootAttrs ?? {})}
    >
      {children}
    </div>
  )
}

// `active` selects which item carries the .active highlight (defaults to
// 'command', matching every existing static usage). `interactive`, when
// true, tags EVERY item with data-demo-sidebar-target=<key> so the
// /explore page's client-side JS can wire the whole sidebar up to a real
// panel — not just a curated subset. Inert on any page that isn't /explore.
// `showMobileChrome`, when true, additionally renders a close button and a
// user-profile footer that are display:none above the 720px breakpoint and
// only appear when this same sidebar is repurposed into a mobile slide-in
// drawer (see .pm-workspace .pm-sidebar in styles.css) — i.e. only passed
// from /explore, never from the decorative, non-interactive PM mocks on
// home.tsx or the role pages, which keep the plain "hidden on mobile"
// behavior untouched.
export function PMSidebar({
  active = 'command',
  interactive = false,
  showMobileChrome = false,
}: { active?: string; interactive?: boolean; showMobileChrome?: boolean } = {}) {
  const attr = (key: string) => (interactive ? { 'data-demo-sidebar-target': key } : {})
  const cls = (key: string) => `sb-item${active === key ? ' active' : ''}`
  return (
    <aside class="pm-sidebar">
      {showMobileChrome && (
        <button type="button" class="pm-sidebar-close" data-demo-sidebar-close aria-label="Close menu">
          <Icon name="x" size={14} />
        </button>
      )}
      <div class="brand">
        <span class="brand-mark"></span> Groundwork
      </div>
      <div class="brand-sub">Cedar Grove Landscape Co.</div>

      <div class={cls('command')} style="margin-top: 10px;" {...attr('command')}>
        <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>{' '}
        Command Center
      </div>

      <div class="sb-group" data-group="sales">
        <div class="sb-label">Sales</div>
        <div class={cls('pipeline')} {...attr('pipeline')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M4 6h16M4 12h10M4 18h6" />
          </svg>{' '}
          Pipeline
        </div>
        <div class={cls('leads')} {...attr('leads')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="9" cy="8" r="4" />
            <path d="M2 20c0-4 3-7 7-7s7 3 7 7" />
          </svg>{' '}
          Leads
        </div>
        <div class={cls('clients')} {...attr('clients')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="9" cy="8" r="4" />
            <circle cx="17" cy="10" r="3" />
          </svg>{' '}
          Clients
        </div>
        <div class={cls('properties')} {...attr('properties')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-4v-6h-8v6H4a1 1 0 0 1-1-1z" />
          </svg>{' '}
          Properties
        </div>
        <div class={cls('estimates')} {...attr('estimates')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <line x1="4" y1="9" x2="20" y2="9" />
          </svg>{' '}
          Estimates
        </div>
      </div>
      <div class="sb-group" data-group="financial">
        <div class="sb-label">Financial</div>
        <div class={cls('money')} {...attr('money')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M4 4v16h16" />
            <path d="M8 16l4-6 3 3 5-7" />
          </svg>{' '}
          Money Loop
        </div>
        <div class={cls('budget')} {...attr('budget')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v10M9 10c0-1.5 1.5-2 3-2s3 1 3 2-1 2-3 2-3 1-3 2 1.5 2 3 2 3-.5 3-2" />
          </svg>{' '}
          Budget &amp; Rates
        </div>
        <div class={cls('invoicing')} {...attr('invoicing')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>{' '}
          Invoice Reporting
        </div>
      </div>
      <div class="sb-group" data-group="insights">
        <div class="sb-label">Insights</div>
        <div class={cls('reports')} {...attr('reports')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <line x1="4" y1="20" x2="4" y2="10" />
            <line x1="10" y1="20" x2="10" y2="4" />
            <line x1="16" y1="20" x2="16" y2="14" />
            <line x1="3" y1="20" x2="21" y2="20" />
          </svg>{' '}
          Reports &amp; Analytics
        </div>
      </div>
      <div class="sb-group" data-group="operations">
        <div class="sb-label">Operations</div>
        <div class={cls('schedule')} {...attr('schedule')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <line x1="8" y1="3" x2="8" y2="7" />
            <line x1="16" y1="3" x2="16" y2="7" />
          </svg>{' '}
          Schedule
        </div>
        <div class={cls('recurring')} {...attr('recurring')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
            <path d="M3 21v-5h5" />
          </svg>{' '}
          Recurring Services
        </div>
        <div class={cls('dispatch')} {...attr('dispatch')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M9 20l-5-9 5-9M15 4l5 9-5 9" />
          </svg>{' '}
          Dispatch
        </div>
        <div class={cls('workorders')} {...attr('workorders')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M17 8h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h2" />
            <rect x="7" y="4" width="10" height="6" rx="1" />
          </svg>{' '}
          Work Orders
        </div>
        <div class={cls('assets')} {...attr('assets')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="1" y="7" width="14" height="10" rx="1" />
            <path d="M15 10h4l3 3v4h-7z" />
            <circle cx="6" cy="18" r="2" />
            <circle cx="17.5" cy="18" r="1.5" />
          </svg>{' '}
          Assets
        </div>
        <div class={cls('inventory')} {...attr('inventory')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M21 8l-9-5-9 5 9 5 9-5z" />
            <path d="M3 8v8l9 5 9-5V8" />
            <path d="M12 13v8" />
          </svg>{' '}
          Inventory &amp; Tools
        </div>
        <div class={cls('timetracker')} {...attr('timetracker')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="12" cy="13" r="8" />
            <path d="M12 9v4l3 2" />
            <path d="M9 2h6" />
          </svg>{' '}
          Time Tracker
        </div>
      </div>
      <div class="sb-group" data-group="admin">
        <div class="sb-label">Admin</div>
        <div class={cls('clientportal')} {...attr('clientportal')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="9" cy="8" r="4" />
            <circle cx="17" cy="10" r="3" />
          </svg>{' '}
          Client Portal
        </div>
        <div class={cls('employees')} {...attr('employees')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="9" cy="8" r="4" />
            <path d="M2 21c0-4 3-7 7-7s7 3 7 7" />
            <circle cx="18" cy="8" r="2.6" />
            <path d="M22 21c0-3.2-1.8-5.6-4.4-6.6" />
          </svg>{' '}
          Employees &amp; Teams
        </div>
        <div class={cls('aar')} {...attr('aar')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="8" y="4" width="8" height="3" rx="1" />
            <path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          </svg>{' '}
          AAR Reviews
        </div>
        <div class={cls('audit')} {...attr('audit')}>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M9 12l2 2 4-4" />
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
          </svg>{' '}
          Audit Log
        </div>
      </div>

      {showMobileChrome && (
        <div class="pm-sidebar-footer">
          <span class="pm-sidebar-avatar" data-demo-sidebar-avatar>T</span>
          <span class="pm-sidebar-footer-text">
            <strong data-demo-sidebar-footer-name>Alex</strong>
            <small data-demo-sidebar-footer-role>Owner / Admin</small>
          </span>
        </div>
      )}
    </aside>
  )
}

export function PMSidebarSimple({ items }: { items: { label: string; active?: boolean }[][] }) {
  const groupLabels = ['Dashboard', 'Sales']
  return (
    <aside class="pm-sidebar">
      <div class="brand">
        <span class="brand-mark"></span> Groundwork
      </div>
      {items.map((group, i) => (
        <div class="sb-group" style={i === 0 ? 'margin-top: 22px;' : undefined}>
          <div class="sb-label">{groupLabels[i] ?? ''}</div>
          {group.map((it) => (
            <div class={`sb-item${it.active ? ' active' : ''}`}>
              {it.active ? '■' : '□'} {it.label}
            </div>
          ))}
        </div>
      ))}
    </aside>
  )
}

// A div, not <main>: pages have exactly one main landmark. tabindex lets
// keyboard users scroll the mock where it overflows on small screens
// (WCAG 2.1.1, axe scrollable-region-focusable); pass focusable={false}
// when the mock sits inside a link.
export function PMMain({ children, style, dark = false, focusable = true }: PropsWithChildren<{ style?: string; dark?: boolean; focusable?: boolean }>) {
  return (
    <div
      class="pm-main"
      role={focusable ? 'group' : undefined}
      aria-label={focusable ? 'Sample workspace preview, fictional data' : undefined}
      tabindex={focusable ? 0 : undefined}
      style={`${dark ? 'background: var(--gw-forest-900); color: var(--gw-cream-100);' : ''}${style ?? ''}`}
    >
      {children}
    </div>
  )
}

export function PMTitleRow({ title, sub, actions }: { title: string; sub?: string; actions?: any }) {
  return (
    <div class="pm-title-row">
      <div class="pm-title">
        {title} {sub && <small>{sub}</small>}
      </div>
      {actions}
    </div>
  )
}

// Optional `trend` on a stat card renders a small up/down arrow + percentage
// underneath the value (e.g. "↑ 12% vs last month") — `direction: 'up'`
// colors it green, `'down'` colors it red, matching how a real analytics
// dashboard signals whether a trend is favorable, not just its arithmetic
// sign (a "down" trend on Overdue count is good; PMStat callers decide that).
type StatTrend = { direction: 'up' | 'down'; label: string }

function PMStatTrend({ trend }: { trend?: StatTrend }) {
  if (!trend) return null
  return (
    <div class={`pm-stat-trend ${trend.direction}`}>
      <svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="currentColor" stroke-width="2.5">
        {trend.direction === 'up' ? <polyline points="3 17 9 11 13 15 21 6" /> : <polyline points="3 7 9 13 13 9 21 18" />}
      </svg>
      {trend.label}
    </div>
  )
}

export function PMStats({ stats }: { stats: { label: string; value: string; variant?: 'overdue' | 'sold'; trend?: StatTrend }[] }) {
  return (
    <div class="pm-stats">
      {stats.map((s) => (
        <div class={`pm-stat${s.variant ? ' ' + s.variant : ''}`}>
          <div class="lbl">{s.label}</div>
          <div class="val">{s.value}</div>
          <PMStatTrend trend={s.trend} />
        </div>
      ))}
    </div>
  )
}

// Like PMStats, but supports an arbitrary number of columns — used for
// screens whose real stat row doesn't fit the 4-up grid (e.g. Money Loop's
// 5-card "what needs doing" row, Dispatch Board's 4-card row reused at a
// different width).
export function PMStatRow({ stats, columns }: { stats: { label: string; value: string; variant?: 'overdue' | 'sold'; trend?: StatTrend }[]; columns?: number }) {
  return (
    <div style={`display: grid; grid-template-columns: repeat(${columns ?? stats.length}, 1fr); gap: 10px; margin-bottom: 18px;`}>
      {stats.map((s) => (
        <div class={`pm-stat${s.variant ? ' ' + s.variant : ''}`}>
          <div class="lbl">{s.label}</div>
          <div class="val">{s.value}</div>
          <PMStatTrend trend={s.trend} />
        </div>
      ))}
    </div>
  )
}

export function PMCard({ heading, chip, children }: PropsWithChildren<{ heading: string; chip?: string }>) {
  return (
    <div class="pm-card">
      <div class="pm-card-h">
        {heading} {chip && <span class="chip">{chip}</span>}
      </div>
      {children}
    </div>
  )
}

export function PMTask({
  title,
  done = false,
  overdue = false,
  tags,
}: {
  title: string
  done?: boolean
  overdue?: boolean
  tags?: { label: string; variant: string }[]
}) {
  return (
    <div class={`pm-task${overdue ? ' overdue' : ''}`}>
      <span class={`cb${done ? ' done' : ''}`}></span>
      <span class="tk-title">{title}</span>
      {tags && (
        <span class="tk-tags">
          {tags.map((t) => (
            <span class={`tag tag-${t.variant}`}>{t.label}</span>
          ))}
        </span>
      )}
    </div>
  )
}

export function PMSectionLabel({ label, upcoming = false }: { label: string; upcoming?: boolean }) {
  return <div class={`pm-section-label${upcoming ? ' upcoming' : ''}`}>{label}</div>
}
