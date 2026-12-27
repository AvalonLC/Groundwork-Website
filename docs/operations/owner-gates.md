# Owner-run gates: a delegation proposal (for CORE and owner review)

Status: **proposal only.** No permission, environment, secret or protection has been changed. Each option keeps the owner as the final approver. It cuts the owner's part from "do the work" to "approve one audited request".

## Today

| Gate | Who does it now | What it costs the owner |
| --- | --- | --- |
| Apply a production D1 migration | Owner runs Actions → `D1 migrations (owner-run)` with `mode=apply` | Read the runbook, type the confirmation, check the summary |
| CRM website credential and Pages secrets | Owner: CRM panel → Cloudflare Pages settings | One visit to each, then retry the deployment |
| Merging the founding funnel (live intake) | Owner, after legal and journey review | Two reviews and a merge |
| Live applicant email, promotion, ads, pricing | Owner | Separate decisions |

Weak point: the apply step's only guard is a typed phrase. Anyone with write access could dispatch it.

## Proposal A: migration apply behind a GitHub Environment (recommended)

1. The owner creates a GitHub Environment `production-db` (Settings → Environments). Set **Required reviewers: the owner**, turn **prevent self-review** on, and allow deployment branches: `main` only.
2. A follow-up PR adds `environment: production-db` to the `migrate` job, only when `mode == apply`. That PR needs Core review.
3. After that, the website session may *dispatch* `mode=apply`. The run pauses until the owner clicks **Approve** in GitHub. GitHub records who asked, who approved, the commit and the Time Travel bookmark.

This makes protection stronger: a typed phrase becomes a named approver. The decision itself isn't delegated.

**Precondition (raised in Core review):** agent sessions and the owner currently use the same GitHub account. A required reviewer only separates duties if the identity that dispatches is different from the identity that approves. With one shared account, an agent token could approve its own run through `POST /repos/{owner}/{repo}/actions/runs/{run_id}/pending_deployments`, or "prevent self-review" would block the owner. So Proposal A needs one of these first:
- agents dispatch through a separate bot account or GitHub App with no approval rights; or
- the owner approves from a personal account that agents can't use.

Until then the typed confirmation stays, and **agents don't dispatch `mode=apply` at all**. The same separation is what makes "an agent never approves its own PR" meaningful. Today a Core review is posted as a comment from the shared account, so it carries weight as a review record, not as a GitHub approval.

## Proposal B: credentials stay owner-only

There's no safe delegation for the credential. The token must never pass through an agent. The one improvement is for CORE or Company Setup to decide: the CRM panel could write the three Pages secrets itself through a narrowly scoped Cloudflare token, so the owner makes one click in one place. Until then, the steps in `docs/founding/crm-handoff.md` §2.1 stand.

## Proposal C: reviews for content merges

The runbook needs Core review of product statements and Design review of layout. Proposal: CORE (or a reviewer CORE names) leaves a PR review that names the registry keys it checked. The website session merges after that review and green CI, under the standing direction in `CLAUDE.md`. Anything that touches pricing or legal text, or publishes a held product, still needs the owner.

## Not proposed

There's no change to branch protection, no admin bypass and no wider token scopes. No agent approves its own work.
