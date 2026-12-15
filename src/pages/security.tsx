import { Layout } from '../components/Layout'
import { Icon } from '../components/Icon'
import { CLAIMS, STATE_LABEL } from '../data/claims'

export function SecurityPage() {
  // MKT-01/MKT-08 (2026-12-15): rebuilt from the claim registry. The previous
  // version claimed SOC 2 Type II, SAML SSO/MFA, EU residency, an immutable
  // audit log, a 30-day restore window, quarterly DR tests and audited
  // sub-processors. None of those had evidence (see src/data/claims.ts).
  const icons: Record<string, string> = {
    sec_tls_hosting: 'lock',
    sec_passwords: 'key',
    sec_permissions: 'user',
    sec_audit_log: 'clipboard',
    sec_backups: 'refresh',
  }
  const items = CLAIMS.filter((c) => c.area === 'security' && c.state === 'available')
  const notYet = CLAIMS.filter((c) => c.area === 'security' && c.state !== 'available')

  return (
    <Layout
      title="Security — Groundwork CRM"
      description="What Groundwork does to protect your data today — and what it does not offer yet."
      path="/security"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Security</span>
          <h1 style="margin-top: 20px;">
            How Groundwork protects your&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">data.</em>
          </h1>
          <p class="lede">
            Groundwork holds your pipeline, client records and job costs. This page lists what is in place today and,
            just as plainly, what is not offered yet.
          </p>
        </div>
      </section>

      <section class="section" style="padding-top: 40px;">
        <div class="wrap">
          <h2 style="font-size: 28px; margin-bottom: 20px;">In place today</h2>
          <div class="security-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px;">
            {items.map((it) => (
              <div style="background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: 12px; padding: 26px 28px;">
                <div style="width: 40px; height: 40px; border-radius: 10px; background: var(--gw-forest-800); color: white; display: grid; place-items: center; font-size: 18px; margin-bottom: 14px;">
                  <Icon name={icons[it.key] ?? 'lock'} size={18} />
                </div>
                <div style="font-family: var(--font-serif); font-size: 20px; font-weight: 500; color: var(--gw-ink-900); margin-bottom: 8px;">
                  {it.name}
                </div>
                <div style="font-size: 13.5px; color: var(--gw-ink-500);">{it.copy}</div>
              </div>
            ))}
            <div style="background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: 12px; padding: 26px 28px;">
              <div style="width: 40px; height: 40px; border-radius: 10px; background: var(--gw-forest-800); color: white; display: grid; place-items: center; font-size: 18px; margin-bottom: 14px;">
                <Icon name="email" size={18} />
              </div>
              <div style="font-family: var(--font-serif); font-size: 20px; font-weight: 500; color: var(--gw-ink-900); margin-bottom: 8px;">
                Report a vulnerability
              </div>
              <div style="font-size: 13.5px; color: var(--gw-ink-500);">
                <a href="mailto:security@groundwork-crm.com" style="color: var(--gw-forest-700); text-decoration: underline;">
                  security@groundwork-crm.com
                </a>
              </div>
            </div>
          </div>

          <h2 style="font-size: 28px; margin: 56px 0 20px;">Not offered yet</h2>
          <ul style="list-style: none; padding: 0; margin: 0; display: grid; gap: 10px;">
            {notYet.map((c) => (
              <li data-claim={c.key} style="background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: 10px; padding: 16px 20px; display: flex; gap: 16px; align-items: baseline; flex-wrap: wrap;">
                <span class={`claim-badge claim-${c.state}`}>{STATE_LABEL[c.state]}</span>
                <strong style="color: var(--gw-ink-900);">{c.name}</strong>
                <span style="font-size: 13.5px; color: var(--gw-ink-500);">{c.copy}</span>
              </li>
            ))}
          </ul>

          <div
            class="security-cta"
            style="margin-top: 60px; padding: 40px; background: var(--gw-forest-900); color: var(--gw-cream-100); border-radius: var(--r-lg); display: grid; grid-template-columns: 2fr 1fr; gap: 40px; align-items: center;"
          >
            <div>
              <div style="font-family: var(--font-serif); font-size: 26px; font-weight: 500; margin-bottom: 10px;">
                Have a security questionnaire?
              </div>
              <p style="color: #B7CFC1; font-size: 14.5px; margin: 0;">
                Send it to us and we will answer it based on what is actually in place, including the gaps listed above.
              </p>
            </div>
            <a href="/contact" class="btn btn-primary" style="justify-content: center; background: var(--gw-green-500);">
              Contact us
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
