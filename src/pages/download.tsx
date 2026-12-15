import { Layout } from '../components/Layout'
import { Button } from '../components/Button'

// MKT-01 (2026-12-15): this page used to show App Store / Google Play
// badges linking to "#". There are no store apps (claim keys store_apps,
// mobile_web in src/data/claims.ts). It now explains the browser-based
// Field Mode honestly. The URL is kept because the footer and old links point here.
export function DownloadPage() {
  const steps = [
    { title: 'Open groundwork-crm.com on the phone', body: 'Use Safari on iPhone or Chrome on Android and sign in with your work account.' },
    { title: 'Add it to the home screen', body: 'Use the browser’s Share or menu button and choose “Add to Home Screen” so it opens like an app.' },
    { title: 'Work the day', body: 'Crew members see their assigned work orders, clock time against the job and finish the day with the end-of-day report.' },
  ]
  return (
    <Layout
      title="Groundwork on your phone — Groundwork CRM"
      description="Field Mode runs in your phone's web browser. There's nothing to download from an app store."
      path="/download"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Mobile</span>
          <h1 style="margin-top: 20px;">
            Groundwork on your crew’s&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">phones.</em>
          </h1>
          <p class="lede">
            Field Mode runs in the phone’s web browser, on iPhone and Android. There is no app-store app to install,
            and it needs a data connection to work.
          </p>
        </div>
      </section>

      <section class="section" style="padding-top: 40px;">
        <div class="wrap" style="max-width: 860px;">
          <ol class="steps-list" style="list-style: none; padding: 0; margin: 0; display: grid; gap: 16px;">
            {steps.map((s, i) => (
              <li style="background: var(--gw-cream-100); border: 1px solid var(--gw-line); border-radius: 12px; padding: 22px 24px; display: flex; gap: 18px;">
                <div style="flex: none; width: 34px; height: 34px; border-radius: 50%; background: var(--gw-forest-700); color: white; display: grid; place-items: center; font-weight: 600;">
                  {i + 1}
                </div>
                <div>
                  <div style="font-family: var(--font-serif); font-size: 19px; font-weight: 500; color: var(--gw-ink-900); margin-bottom: 4px;">{s.title}</div>
                  <div style="font-size: 14px; color: var(--gw-ink-500);">{s.body}</div>
                </div>
              </li>
            ))}
          </ol>
          <div style="display: flex; gap: 12px; margin-top: 32px; flex-wrap: wrap;">
            <Button href="https://groundwork-crm.com" variant="primary" arrow>Open groundwork-crm.com</Button>
            <Button href="/product/mobile" variant="secondary">About Field Mode</Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
