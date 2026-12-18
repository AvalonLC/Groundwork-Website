// Recoverable outbox for Founding Customer applications the CRM could not
// accept yet. Rows are keyed by an unguessable reference and erased (payload
// set to NULL) as soon as the application reaches the CRM.

export function randomReference(prefix = 'gwh'): string {
  const b = new Uint8Array(12)
  crypto.getRandomValues(b)
  return `${prefix}_${[...b].map((x) => x.toString(16).padStart(2, '0')).join('')}`
}

export interface HeldRow {
  id: string
  submission_id: string
  status: 'held' | 'delivered'
  attempts: number
  payload_json: string | null
}

/**
 * Hold a submission. Idempotent on submission_id: a repeat of the same
 * application returns the existing reference instead of a second row.
 */
export async function holdSubmission(
  db: D1Database,
  submissionId: string,
  payload: unknown,
  reason: string,
  httpStatus: number
): Promise<{ id: string; existing: boolean }> {
  const existing = await db
    .prepare('SELECT id FROM founding_held_submissions WHERE submission_id = ?1')
    .bind(submissionId)
    .first<{ id: string }>()
  if (existing) return { id: existing.id, existing: true }
  const id = randomReference()
  await db
    .prepare(
      `INSERT INTO founding_held_submissions (id, submission_id, status, reason, http_status, attempts, payload_json)
       VALUES (?1, ?2, 'held', ?3, ?4, 1, ?5)
       ON CONFLICT(submission_id) DO NOTHING`
    )
    .bind(id, submissionId, reason, httpStatus, JSON.stringify(payload))
    .run()
  const row = await db
    .prepare('SELECT id FROM founding_held_submissions WHERE submission_id = ?1')
    .bind(submissionId)
    .first<{ id: string }>()
  return { id: row?.id ?? id, existing: row?.id !== id }
}

export async function findHeld(db: D1Database, submissionId: string): Promise<HeldRow | null> {
  return (
    (await db
      .prepare('SELECT id, submission_id, status, attempts, payload_json FROM founding_held_submissions WHERE submission_id = ?1')
      .bind(submissionId)
      .first<HeldRow>()) ?? null
  )
}

export async function listHeld(db: D1Database, limit = 25): Promise<HeldRow[]> {
  const r = await db
    .prepare(
      `SELECT id, submission_id, status, attempts, payload_json FROM founding_held_submissions
        WHERE status = 'held' ORDER BY created_at LIMIT ?1`
    )
    .bind(limit)
    .all<HeldRow>()
  return r.results ?? []
}

export async function markDelivered(db: D1Database, id: string): Promise<void> {
  await db
    .prepare(
      `UPDATE founding_held_submissions
          SET status = 'delivered', payload_json = NULL, delivered_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now'),
              updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
        WHERE id = ?1`
    )
    .bind(id)
    .run()
}

export async function markAttempt(db: D1Database, id: string, reason: string, httpStatus: number): Promise<void> {
  await db
    .prepare(
      `UPDATE founding_held_submissions
          SET attempts = attempts + 1, reason = ?2, http_status = ?3, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
        WHERE id = ?1`
    )
    .bind(id, reason, httpStatus)
    .run()
}

export async function countHeld(db: D1Database): Promise<number> {
  const r = await db.prepare(`SELECT COUNT(*) AS n FROM founding_held_submissions WHERE status = 'held'`).first<{ n: number }>()
  return r?.n ?? 0
}

/**
 * Record that an application reached the CRM directly, so a repeat of the
 * same application (double-click, network retry) is answered with the same
 * reference and does not send its notifications twice. The row carries no
 * applicant data: only the opaque reference and the submission id.
 * Returns false when another request recorded it first.
 */
export async function recordDelivered(db: D1Database, submissionId: string, reference: string): Promise<boolean> {
  const r = await db
    .prepare(
      `INSERT INTO founding_held_submissions (id, submission_id, status, reason, http_status, attempts, payload_json, delivered_at)
       VALUES (?1, ?2, 'delivered', 'delivered', 200, 1, NULL, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
       ON CONFLICT(submission_id) DO NOTHING`
    )
    .bind(reference, submissionId)
    .run()
  return (r.meta?.changes ?? 0) > 0
}
