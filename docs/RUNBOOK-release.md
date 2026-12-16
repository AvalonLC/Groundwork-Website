# Release runbook: groundwork-crm.info (MKT-10)

Merging to `main` publishes production. Never edit `main` directly. A merged PR is not evidence that a feature exists: product claims change only through `src/data/claims.ts`, with evidence.

## 1. Preview (every PR)

`.github/workflows/ci.yml` runs on each pull request to `main`:

1. `npm test` (unit and claim registry) and `npm run test:site` (build plus whole-site tests).
2. For same-repo branches only, it publishes a preview to `https://pr-<n>.groundwork-crm-marketing.pages.dev`.
3. It runs `scripts/smoke.mjs` against the preview, pinned to the PR head SHA, then posts or updates a PR comment with the link and result.

Preview deployments:

- send `X-Robots-Tag: noindex, nofollow`;
- have no D1 database, so chat returns 503;
- accept form posts without sending email, returning `{ok:true, preview:true}`.

Use only synthetic data in previews.

## 2. Review

Before merging:

- **Core review**: every product statement matches the registry and its evidence.
- **Design review**: layout at 390 px and 1440 px, with Groundwork branding kept.
- **Owner approval**: needed for the representative homepage, product page and mobile samples before a broad redesign rollout, and for any pricing change.

## 3. Production

On push to `main`, `.github/workflows/deploy.yml`:

1. runs the unit and whole-site tests again;
2. records the current production deployment id, which is the rollback point;
3. publishes `dist/` to the `main` branch of `groundwork-crm-marketing`;
4. runs `node scripts/smoke.mjs https://groundwork-crm.info <sha> --production`. This waits until `/version.json` reports the commit, then checks routes, the absence of noindex, banned claims and redirects;
5. if the smoke check fails, rolls back to the recorded deployment through the Pages API and fails the run.

Record the following on the tracking issue:

- the merged SHA;
- the Actions run link;
- the live `/version.json` output.

## 4. Manual rollback

- **Cloudflare dashboard**: Workers & Pages → `groundwork-crm-marketing` → Deployments → choose the last good production deployment → **Rollback to this deployment**.
- **API**, with an account-scoped token:
  ```bash
  curl -X POST -H "Authorization: Bearer $CF_TOKEN" \
    "https://api.cloudflare.com/client/v4/accounts/$CF_ACCOUNT/pages/projects/groundwork-crm-marketing/deployments/<deployment_id>/rollback"
  ```
- Then confirm it: `node scripts/smoke.mjs https://groundwork-crm.info --production` (no SHA). Also check that `/version.json` reports the expected commit.
- To fix forward, revert the commit in a PR and merge it. The normal pipeline then publishes it.

## 5. Monthly maintenance (MKT-11)

- `npm test` fails when any claim's `verified` date is older than 45 days. To fix it, re-verify the claim against the product and update its `state`, `copy`, `evidence` and `verified` fields.
- Run `npm run claims:report` to regenerate `docs/claims/REGISTRY.md`, and commit it.
- Add any newly found false claim to `tests/claims/banned.json`.
