# Founding Customer funnel: representative journey

Owner direction §19: "Landing page → application → Groundwork prospect → follow-up task → confirmation
email test → demo booking path → reporting attribution." Recorded 2026-12-15. Nothing in this journey
touched production: the website ran locally, and the CRM part ran the CRM's own code (Groundwork-crm
`origin/main` `6df8772f`) in a scratch clone on local Miniflare D1. The CRM repository was not modified.
All people and companies below are fictitious.

| Step | Evidence | Result |
| --- | --- | --- |
| 1. Landing page | `/founding-customers` with `?utm_source=Facebook&utm_medium=paid_social&utm_campaign=Founding-Q1&utm_id=120200001`, later a visit from `?utm_source=google&utm_medium=cpc` (`scripts/qa/founding.cjs` §5) | First touch `facebook / paid_social / founding-q1 / 120200001 (meta)`, latest touch `google / cpc / brand (google)`, lowercased, session storage only without consent |
| 2. Application | Keyboard-only and phone submissions (`scripts/qa/founding.cjs` §1, §7) | Accepted; success panel focused with an opaque `gwf_…` reference; events `founding_page_view → application_start → application_submit` with no personal data |
| 3. Groundwork prospect | Website payload (`journey/website-payloads.json`, made by `buildCrmPayload`) posted to the real `/api/commerce/contact` with a `commerce:lead` token | Client + opportunity created in the token's workspace only, stage **New Application** (first of the nine configured stages), unassigned, audit rows written |
| 3a. Retry | Same payload again | Identical response, no new records |
| 3b. Same person applies again | New application id, same email (different case) | Matched the client by email; fresh opportunity |
| 4. Follow-up task | CRM's built-in "Follow up on new website inquiries" template, configured: condition service line contains "Founding application", assign to Tyler | One high-priority task per application, assigned to Tyler, linked to the lead, due next working day; a second tick creates none |
| 5. Confirmation email test | `tests/unit/founding.test.ts` "route: success …" | In test mode the confirmation goes to contact@ prefixed `[TEST: would go to the applicant]`; nothing to the applicant. Owner notification to Tyler with the full application and both touches |
| 6. Demo booking path | Success panel and confirmation email link to the Google Calendar appointment page used on `/demo`; click tracked as `demo_booking_click` | Works; Tyler moves the opportunity to Demo Booked in the CRM (shown: New Application → Qualified → Demo Booked) |
| 7. Reporting attribution | — | **Not yet in the CRM.** The intake ignores `attribution`, `company`, `application` and `consent` today; they reach Tyler in the owner notification. Storing them is the additive CRM change in `crm-handoff.md` §3 |
| Isolation | A second workspace with its own token | Sees no rows from the first; the same submission there creates a separate client |

Gaps this journey shows (all in `crm-handoff.md`): opportunity `source` is `Groundwork Commerce`
rather than `Founding application`; client `type` is `Residential`; company, attribution, consent
and the raw application are not stored in the CRM yet.

## Raw output (scratch CRM test)

```text
JOURNEY rule: "auto_f4e4334e27c54592b32c"
JOURNEY intake response: {"ok":true,"client_id":"cli_7b7566ad-950","opportunity_id":"opp_mxp7qrf2cz9sfh","matched":false,"match_reason":null}
JOURNEY opportunity: {"id":"opp_mxp7qrf2cz9sfh","company_id":"gw-journey","client":"Quinn Okafor","email":"quinn.okafor@harborlawn.example","phone":"5554107788","status":"New Application","pipeline_stage":"New Application","source":"Groundwork Commerce","service_line":"Founding application: Landscaping","rep_id":null,"assigned_to_rep_id":""}
JOURNEY client: {"id":"cli_7b7566ad-950","company_id":"gw-journey","name":"Quinn Okafor","email":"quinn.okafor@harborlawn.example","phone":"5554107788","type":"Residential"}
JOURNEY replay: {"same":true}
JOURNEY repeat application: {"matched":true,"match_reason":"email","fresh_opportunity":true}
JOURNEY tasks: [{"title":"Review founding application: Quinn Okafor","assigned_user_id":"gw-journey-tyler","linked_record_type":"lead","linked_record_id":"opp_mxp7qrf2cz9sfh","due_date":"2026-12-16","priority":"high"},{"title":"Review founding application: Quinn Okafor","assigned_user_id":"gw-journey-tyler","linked_record_type":"lead","linked_record_id":"opp_mxp7qrfj93fvfw","due_date":"2026-12-16","priority":"high"}]
JOURNEY audit rows: 2
JOURNEY stage now: "Demo Booked"
JOURNEY isolation: {"other_tenant_rows_before":0,"same_submission_in_other_tenant_creates_separate_client":true}
      Tests  1 passed (1)
```

The scratch test source is kept for review in `journey/crm-journey.scratch.test.ts.txt`
(a `.txt` so neither repository runs it). It belongs in the Core lane if they want it as a permanent test.

## Rerun against the #1144 intake fields (Groundwork-crm PR #1226, head 055106e0), 2026-12-18

Same scratch test on local Miniflare D1 only (nothing deployed, no remote D1), with the website payloads
plus `client_type: "commercial"` (PR #5 head a8d803c) and extra assertions
(`journey/crm-journey-1226.scratch.test.ts.txt`). #1226 is a draft, not reviewed, merged or released;
this shows only that the two sides fit. Result: **1 test passed.** The step 7 gaps above are closed by it:

- Opportunity `source` is `Founding application`; client `type` is `Commercial`, with company and website in the client record.
- The submission row stores source, company, website, client type, `campaign_id` and `source_platform` (from the latest touch), both touches, consent version and answers, the visitor's `submitted_at` and the cleaned raw body (application included).
- A replay writes no second row and changes nothing; a repeat application matches by email and leaves the client unchanged.
- Tyler's follow-up tasks, audit rows, stage moves and tenant isolation behave as before.

```text
JOURNEY opportunity: {"company_id":"gw-journey","status":"New Application","source":"Founding application","service_line":"Founding application: Landscaping","assigned_to_rep_id":""}
JOURNEY client: {"company_id":"gw-journey","name":"Quinn Okafor","type":"Commercial"}
JOURNEY client extra: {"extra":"{\"company\":\"Harbor Lawn & Snow LLC\",\"website\":\"https://harborlawn.example\"}"}
JOURNEY submission evidence: {"source":"Founding application","company_name":"Harbor Lawn & Snow LLC","website":"https://harborlawn.example","client_type":"Commercial","campaign_id":"120200001","source_platform":"google","consent_version":"founding-2026-12-15","visitor_submitted_at":"2026-12-15T16:00:00.000Z","ft":224,"lt":177,"rp":1329}
JOURNEY replay: {"same":true}
JOURNEY repeat application: {"matched":true,"match_reason":"email","fresh_opportunity":true}
JOURNEY tasks: 2, both assigned to gw-journey-tyler, high priority, linked to each lead
JOURNEY audit rows: 2 · stage now: "Demo Booked" · isolation: separate client in the other tenant
```
(Fictional applicant; `.example` domains.)

Rerun 2026-12-19 against Groundwork-crm `main` at `6b7af542` (#1226 merged 15:16Z): 1 test passed, same results. Production release of the CRM change is Core's step and is not confirmed here.
