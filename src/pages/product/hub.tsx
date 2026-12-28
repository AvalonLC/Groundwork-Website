import { Layout } from '../../components/Layout'
import { SubpageHero, CTABand, BentoCard } from '../../components/Blocks'
import { Icon } from '../../components/Icon'
import { BrowserFrame, PhoneFrame, SampleLabel, SHOTS } from '../../components/ProductShots'

export function ProductHubPage() {
  return (
    <Layout
      title="Product — Groundwork CRM"
      description="The full Groundwork platform: My Day, Sales, Financial, Operations, Admin, and Field Mode."
      path="/product"
    >
      <SubpageHero
        eyebrow="The product"
        title={<>One connected system for the office, the sales floor, and the&nbsp;<em style="font-style: italic; color: var(--gw-forest-700);">field.</em></>}
        lede="Groundwork brings pipeline, follow-ups, estimates, scheduling, dispatch, invoices and role-based dashboards into one workspace. Your team works from the same records, each person filtered to what they need to do today."
      />

      <section class="pv-product-shots" aria-label="Product screens from a sample account">
        <div class="wrap">
          <figure class="pv-hero-shots">
            <div class="pv-hero-stage">
              <BrowserFrame shot={SHOTS.workspace} eager sizes="(max-width: 980px) 100vw, 1000px" />
              <div class="pv-hero-phone">
                <PhoneFrame shot={SHOTS.field} sizes="(max-width: 980px) 34vw, 220px" />
              </div>
            </div>
            <figcaption>
              <SampleLabel>Real Groundwork screens: the office Estimates screen and a foreman’s Field Mode. Every company, person, address and number is fictional.</SampleLabel>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="section" style="padding-top: 40px;">
        <div class="wrap">
          <div class="bento">
            <BentoCard href="/product/my-day" size="wide" dark icon="M" title="My Day" desc="A start-of-day view for office and sales users: tasks and follow-ups that are overdue, due today and coming up." linkLabel="Explore My Day →" />
            <BentoCard href="/product/sales" icon="S" title="Sales" desc="Pipeline, leads, clients, properties, estimates, and communications." linkLabel="Sales module →" />
            <BentoCard href="/product/financial" icon="F" title="Financial" desc="Invoices, recorded payments, job costing, the Money dashboard and Rates & Overhead." linkLabel="Financial module →" />
            <BentoCard href="/product/operations" icon="O" title="Operations" desc="Schedule, dispatch, work orders, After Action Reports, assets, time." linkLabel="Operations module →" />
            <BentoCard href="/product/admin" icon="A" title="Admin & Permissions" desc="Roles, permissions, Client Portal, automations and activity history." linkLabel="Admin module →" />
            <BentoCard href="/product/mobile" icon={<Icon name="smartphone" size={18} />} title="Mobile & Field Mode" desc="Field Mode in the phone browser for foremen and crews." linkLabel="Field Mode →" />
            <BentoCard href="/product/platform" icon={<Icon name="settings" size={18} />} title="Platform architecture" desc="How the modules connect. Data model. Integrations." linkLabel="See architecture →" />
            <BentoCard href="/features" icon="≡" title="All features" desc="The full feature list, module by module." linkLabel="Feature index →" />
          </div>
        </div>
      </section>

      <CTABand
        title={<>See <em>your business</em> running on Groundwork in 30 minutes.</>}
        description="Walk through the platform with a specialist who knows your trade. No slides. Your real workflow."
        secondaryHref="/start"
        secondaryLabel="Start here"
      />
    </Layout>
  )
}
