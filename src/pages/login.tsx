import { Layout } from '../components/Layout'

export function LoginPage() {
  return (
    <Layout title="Log in — Groundwork CRM" description="Log in to your Groundwork workspace." path="/login">
      <section class="section" style="padding: 100px 0; min-height: 70vh; display: flex; align-items: center;">
        <div class="wrap" style="max-width: 460px;">
          <div style="text-align: center; margin-bottom: 32px;">
            <a
              href="/"
              style="display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-serif); font-size: 26px; font-weight: 500; color: var(--gw-ink-900);"
            >
              <span class="brand-mark" style="width: 34px; height: 34px; font-size: 15px;">
                Gw
              </span>
              Groundwork
            </a>
          </div>
          <div style="background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: var(--r-lg); padding: 40px; box-shadow: var(--shadow-md);">
            <h1 style="font-family: var(--font-serif); font-size: 26px; font-weight: 500; text-align: center; margin-bottom: 8px;">Welcome back.</h1>
            <p style="font-size: 13.5px; color: var(--gw-ink-500); text-align: center; margin-bottom: 28px;">
              Your workspace lives at groundwork-crm.com. You sign in there — this marketing site never asks for your
              password.
            </p>
            <a href="https://groundwork-crm.com" class="btn btn-primary" style="justify-content: center; width: 100%;" data-cta="login-handoff">
              Continue to your workspace <span class="arrow">→</span>
            </a>
            <div style="text-align: center; font-size: 12.5px; color: var(--gw-ink-500); margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--gw-cream-300);">
              Don't have a workspace?{' '}
              <a href="/signup" style="color: var(--gw-forest-700); text-decoration: underline; font-weight: 500;">
                Request access
              </a>
            </div>
          </div>
          <div style="text-align: center; margin-top: 20px; font-size: 12px; color: var(--gw-ink-500); font-family: var(--font-mono);">
            Opens groundwork-crm.com
          </div>
        </div>
      </section>
    </Layout>
  )
}
