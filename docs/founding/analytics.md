# Founding Customer funnel: analytics and attribution

## Principles

- Nothing third-party loads without an ID configured on the server **and** the visitor choosing
  "Allow analytics". Without IDs there is no banner and the page is unchanged.
- No personal data in browser analytics. `gwTrack` accepts only the events below and only the
  parameters `page_path`, `source_platform`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`,
  `utm_id`. Form values are never passed to it (tested in `scripts/qa/founding.cjs`).
- GA4 is configured with `allow_google_signals: false` and `allow_ad_personalization_signals: false`.
- No paid advertising is enabled by any of this. Owner direction: do not activate Meta advertising,
  add a payment method or incur spend.

## Attribution capture

`public/static/funnel.js` runs on every page:

| Item | Rule |
| --- | --- |
| Tags read | `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id` (campaign id) |
| Normalisation | trimmed, lowercased, 100 characters max (60 for the id), characters outside `[a-z0-9 _.-+/:|]` removed |
| PII guard | values containing `@`, `?`, `&`, `=` or a formatted phone number are dropped (client and server) |
| Platform | derived from the source or referrer: meta, google, microsoft, linkedin, youtube, email, referral, other, direct |
| Touch | tags + platform + landing path (no query string) + timestamp |
| First touch | kept from the first tagged or referred visit |
| Latest touch | replaced by every new tagged or referred visit; internal navigation is not a touch |
| Storage | `sessionStorage` (`gw_attr_v1`) without consent; moved to `localStorage` after "Allow" so first touch survives later visits; moved back on "Decline" |
| Server | `sanitizeAttribution()` rebuilds both touches from the allow-list before anything reaches the CRM |

## Events

| Event | Where it fires | GA4 | Meta Pixel |
| --- | --- | --- | --- |
| `founding_page_view` | /founding-customers load | custom event | `trackCustom` |
| `application_start` | first focus inside the form | custom event | `trackCustom` |
| `application_submit` | server accepted the application | custom event (mark as key event) | `Lead` |
| `demo_booking_click` | booking link on the success panel | custom event | `Schedule` |
| `demo_booked` | CRM stage Demo Booked | server-side (below) | server-side |
| `qualified_lead` | CRM stage Qualified | server-side | server-side |
| `demo_completed` | CRM stage Demo Completed | server-side | server-side |
| `pilot_started` | CRM stage Pilot Active | server-side | server-side |
| `customer_won` | CRM stage Customer Won | server-side | server-side |

## Server-side events (design only; not built, needs owner approval)

The CRM-stage events happen after the visitor has left the site, so they can only be sent server to
server. Design:

1. **Consent first.** Only for applicants whose stored attribution was captured with analytics consent
   (`consent: granted` flag to be added to the touch), and only after the owner approves the privacy
   notice wording for it.
2. **Meta Conversions API.** On a stage change in the Groundwork workspace, the CRM sends one event to
   `graph.facebook.com/<version>/<pixel id>/events` with `event_name` from the table, `event_id`
   = `<opportunity id>:<event>` (dedupes with the browser `Lead`), `action_source: "system_generated"`,
   and `user_data.em` = SHA-256 of the lowercased email. Never the raw email, phone or name.
3. **GA4 Measurement Protocol.** Same trigger; sends the event with the GA `client_id` captured at
   application time (requires adding the cookie-derived client id to the payload after consent).
4. **Secrets.** The Meta access token and GA4 API secret are server secrets on the CRM, never in the
   browser. Owner provides them.
5. **Kill switch.** Off unless both the secret and an explicit enable flag are set.

## Turning analytics on

Set `GA4_MEASUREMENT_ID` (format `G-XXXXXXX`) and/or `META_PIXEL_ID` (digits) as Pages variables for
production. The Worker then adds `<meta name="gw-analytics">` to every HTML page and widens the CSP for
exactly those tools' hosts (`src/lib/founding/analytics-config.ts`). Both are tested in
`tests/site/site.test.mjs`.
