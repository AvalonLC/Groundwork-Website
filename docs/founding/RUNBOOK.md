# Founding Customer funnel: runbook

## Turning it on (owner / release steps, in order)

1. **Database.** Apply the outbox migration to the production D1 database as part of a release:
   the "D1 migrations (owner-run)" workflow, or `npm run db:migrate:prod` (applies `migrations/0003_founding_held_submissions.sql`; backup, verification and rollback in `MIGRATION-0003.md`). The deploy workflow
   does not apply migrations. Without the table, a CRM outage returns a 503 asking the visitor to retry
   or email contact@; nothing is silently lost.
2. **CRM connection.** Follow `crm-handoff.md` §2 and set the Pages secrets `GW_CRM_INTAKE_URL` and
   `GW_CRM_INTAKE_TOKEN` for the production environment only. Do not set them for previews. The token
   must come from Groundwork's own workspace through the platform-owner flow (Groundwork-crm#1144),
   never from another tenant's Website Integration screen.
3. **Admin token.** Set `FOUNDING_ADMIN_TOKEN` (32+ random characters) to allow manual retries.
4. **Comms stay in test mode** (`FOUNDING_COMMS_MODE` unset) until the representative journey in the
   delivery report has been reviewed. In test mode the applicant confirmation is delivered to
   contact@groundwork-crm.com with the subject prefix `[TEST: would go to the applicant]`.
5. **Analytics stay off** (`GA4_MEASUREMENT_ID`, `META_PIXEL_ID` unset) until the owner provides the IDs
   and approves the privacy notice wording. No ad account, payment method or spend is involved in
   setting an ID; running ads is a separate owner decision.

## Held applications

A held application means the CRM did not accept it: `not_configured` (secrets missing),
`unavailable` (timeout, 429 or 5xx) or `rejected` (400/401/403, which a retry alone won't fix).

- The visitor sees a normal success with a `gwh_…` reference. The full application is in the owner
  notification email and in the outbox.
- contact@ receives **"Action needed: founding application gwh_… is held"** with the reason and the count,
  and no applicant details.
- Held rows are retried automatically after every new application (up to 5 per run).

Manual retry, after fixing the cause:

```bash
curl -s -X POST https://groundwork-crm.info/api/founding-application/retry-held \
  -H "Authorization: Bearer $FOUNDING_ADMIN_TOKEN"
# {"ok":true,"attempted":1,"delivered":1,"stillHeld":0,"held":0}
```

The response carries counts only. On delivery the payload is erased from the outbox. For `rejected`,
check the token's scope (`commerce:lead`), the workspace's Commerce entitlement, and that the token was
not revoked; then retry.

## Removing an applicant's data

1. In the CRM, delete or anonymise the client and opportunity as for any other prospect.
2. On the website, a held row can be removed by reference:
   `wrangler d1 execute groundwork-crm-marketing-production --command "UPDATE founding_held_submissions SET payload_json = NULL WHERE id = 'gwh_…'"`
   (owner-run; this repository's CI never runs remote D1 commands).
3. Delete the notification emails from the inbox.

## Logs

Worker logs contain only these lines, without personal data:
`founding_application_delivered new|matched`, `founding_application_held <reason> <status>`,
`founding_application_hold_failed`.

## Rollback

The funnel is additive. To take it down, revert the PR; the outbox table can stay (it is unused
without the route). To pause intake without a deploy, unset `GW_CRM_INTAKE_TOKEN`: applications are
then held and alerted, not lost.
