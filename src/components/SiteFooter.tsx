// <SiteFooter /> — recreation of chrome.js renderFooter().
//
// Link columns are rendered as <details class="footer-col"> on every
// viewport. Desktop CSS (>720px) neutralizes the <details>/<summary> box
// model back into the original always-open column look; only the mobile
// media query turns them into real collapsing accordions, so a phone
// visitor sees five one-line headings instead of ~40 stacked links.
export function SiteFooter() {
  return (
    <footer class="footer" data-screen-label="Footer">
      <div class="wrap">
        <div class="footer-grid">
          <div class="footer-brand-col">
            <div class="brand">
              <span class="brand-mark"></span> Groundwork
            </div>
            <div class="footer-lede">
              Software for service businesses: one platform for customers, estimates, schedules, crews and job costs.
            </div>
          </div>
          <details class="footer-col" open>
            <summary>Products</summary>
            <ul>
              <li><a href="/products">All products</a></li>
              <li><a href="/product">Groundwork CRM</a></li>
              <li><a href="/product/financial">Groundwork Finance</a></li>
              <li><a href="/products/connect">Groundwork Connect</a></li>
              <li><a href="/products/ai">Groundwork AI</a></li>
              <li><a href="/features">All features</a></li>
            </ul>
          </details>
          <details class="footer-col footer-col-trades">
            <summary>Trades</summary>
            <div class="footer-trades-cols">
              <ul>
                <li><a href="/trades/hvac">HVAC</a></li>
                <li><a href="/trades/plumbing">Plumbing</a></li>
                <li><a href="/trades/electrical">Electrical</a></li>
                <li><a href="/trades/chimney">Chimney</a></li>
                <li><a href="/trades/roofing">Roofing</a></li>
                <li><a href="/trades/garage-door">Garage door</a></li>
              </ul>
              <ul>
                <li><a href="/trades/septic">Septic</a></li>
                <li><a href="/trades/pest-control">Pest control</a></li>
                <li><a href="/trades/irrigation">Irrigation</a></li>
                <li><a href="/trades/painting">Painting</a></li>
                <li><a href="/trades/landscaping">Landscaping</a></li>
              </ul>
            </div>
          </details>
          <details class="footer-col">
            <summary>Roles</summary>
            <ul>
              <li><a href="/roles/owners">Owners</a></li>
              <li><a href="/roles/office-managers">Office managers</a></li>
              <li><a href="/roles/sales-reps">Sales reps</a></li>
              <li><a href="/roles/foremen">Foremen</a></li>
              <li><a href="/roles/laborers">Laborers</a></li>
            </ul>
          </details>
          <details class="footer-col">
            <summary>Company</summary>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/customers">Use cases</a></li>
              <li><a href="/security">Security</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
            <h5 style="margin-top: 24px;">Get started</h5>
            <ul>
              <li><a href="/demo">Book a demo</a></li>
              <li><a href="/founding-customers">Founding customers</a></li>
              <li><a href="/start">Start here</a></li>
              <li><a href="/signup">Sign up</a></li>
              <li><a href="/login">Log in</a></li>
            </ul>
          </details>
          <details class="footer-col">
            <summary>Resources</summary>
            <ul>
              <li><a href="/resources">Resource hub</a></li>
              <li><a href="/resources#academy">Academy</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/download">On your phone</a></li>
            </ul>
            <h5 style="margin-top: 24px;">Product login</h5>
            <ul>
              <li>
                <a href="/login" style="font-family: var(--font-mono); font-size: 12px;">
                  groundwork-crm.com
                </a>
              </li>
            </ul>
          </details>
        </div>
        <div class="footer-bottom">
          <div>© 2026 Groundwork CRM · All rights reserved</div>
          <div class="site-domain">groundwork-crm.info</div>
          <div style="display: flex; gap: 20px;">
            <a href="/contact">Contact</a>
            <a href="/security">Security</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <button type="button" class="footer-link-btn" data-consent-open hidden>Analytics choices</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
