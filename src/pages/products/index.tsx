import { Layout } from '../../components/Layout'
import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { CTABand, SectionHead, StatusBadge } from '../../components/Blocks'
import { PRODUCTS, productStatus } from '../../data/products'
import { claim } from '../../data/claims'

// /products: the Groundwork product family (MKT-02). Status comes from the
// claim registry through src/data/products.ts.
export function ProductsPage() {
  const launcher = claim('launcher')
  const atlas = claim('atlas')
  return (
    <Layout
      title="Products | Groundwork"
      description="The Groundwork product family: CRM, Finance, Winter, Connect, AI and Atlas, with the status of each one stated plainly."
      path="/products"
    >
      <section class="section subpage-hero">
        <div class="wrap">
          <span class="eyebrow">Products</span>
          <h1 style="margin-top: 20px;">
            One platform for the <em>whole</em> service business.
          </h1>
          <p class="lede">
            Groundwork started as a CRM for service companies and is growing into a family of products that share the
            same clients, properties, jobs and people. Each one is labelled with where it stands today.
          </p>
          <div class="hero-ctas" style="margin-top: 32px;">
            <Button href="/explore" variant="primary" arrow>
              Explore the demo
            </Button>
            <Button href="/demo" variant="secondary">
              Book a walkthrough
            </Button>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 24px;">
        <div class="wrap">
          <div class="v2-products">
            {PRODUCTS.map((p) => {
              const s = productStatus(p)
              const isAnchor = p.href === '/products'
              return (
                <a class="v2-product" href={isAnchor ? `#${p.key}` : p.href}>
                  <div class="v2-product-top">
                    <span class="v2-product-icon">
                      <Icon name={p.icon} size={20} />
                    </span>
                    <StatusBadge state={s.state} label={s.label} />
                  </div>
                  <h2>{p.name}</h2>
                  <p>{p.tagline}</p>
                  <span class="v2-role-link">
                    {isAnchor ? 'Where it stands' : `Explore ${p.name.replace('Groundwork ', '')}`} <Icon name="arrow" size={12} />
                  </span>
                </a>
              )
            })}
          </div>
          <div class="v2-legend" style="border-top: 0; margin-top: 24px; padding-top: 0;">
            <StatusBadge state="available" label="Available" />
            <span class="v2-legend-text">you can use it today</span>
            <StatusBadge state="limited" label="Pilot / some available" />
            <span class="v2-legend-text">working, with limits we state</span>
            <StatusBadge state="in_development" label="In development" />
            <span class="v2-legend-text">being built, not switched on for customers</span>
          </div>
        </div>
      </section>

      <section class="section v2-band">
        <div class="wrap">
          <SectionHead
            eyebrow="How they fit together"
            title="Shared records. One login."
            lede="Every product works from the same clients, properties, jobs and people, so nothing is re-typed between them."
          />
          <div class="v2-integrations">
            <div class="v2-int">
              <div class="v2-int-head">
                <strong>{launcher.name}</strong>
                <StatusBadge state={launcher.state} label="Available" />
              </div>
              <p>{launcher.copy}</p>
            </div>
            <div class="v2-int">
              <div class="v2-int-head">
                <strong>One set of records</strong>
                <StatusBadge state="available" label="Available" />
              </div>
              <p>A client, property or job created in one product is the same record everywhere else. Winter uses the CRM’s clients and properties.</p>
            </div>
            <div class="v2-int">
              <div class="v2-int-head">
                <strong>Permissions follow the person</strong>
                <StatusBadge state="available" label="Available" />
              </div>
              <p>{claim('roles').copy}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="atlas">
        <div class="wrap split">
          <div>
            <span class="eyebrow">Groundwork Atlas</span>
            <h2 style="margin-top: 20px;">Property maps, in development.</h2>
            <p class="lede">
              {atlas.copy} The first piece, property service boundaries, is used inside the Winter pilot today.
            </p>
          </div>
          <div class="v2-int" style="align-self: center;">
            <div class="v2-int-head">
              <strong>Where Atlas stands</strong>
              <StatusBadge state={atlas.state} label="In development" />
            </div>
            <p>
              We’ll publish a page for Atlas when customers can use it. Until then, nothing on this site depends on it.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Book a walkthrough"
        title={<>Start with the product you <em>need now.</em></>}
        description="Most teams start with the CRM and one workflow, then add Finance or Winter when they're ready. We'll help you pick the first step."
        primaryLabel="Book a walkthrough"
        secondaryHref="/explore"
        secondaryLabel="Explore the demo"
      />
    </Layout>
  )
}
