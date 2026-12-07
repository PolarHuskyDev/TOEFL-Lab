/**
 * Each speaking practice is recorded in two files, one per task of the test.
 * `items` is how many questions the task has (each scored 0–5); `prefix` labels them (R1, I1…).
 */
export const PARTS = [
  { id: 'repeat', label: 'Listen and Repeat', short: 'Repeat', items: 7, prefix: 'R' },
  { id: 'interview', label: 'Take an Interview', short: 'Interview', items: 4, prefix: 'I' },
]

/** Practices recorded before the split have a single recording of the whole video. */
export const LEGACY_PART = { id: 'full', label: 'Full test', short: 'Full' }

export const recordingKey = (sessionId, partId) => `${sessionId}:${partId}`

/** Recorded parts in display order, the legacy one last. */
export function recordedParts(session) {
  return [...PARTS, LEGACY_PART].filter((p) => session.recordings?.[p.id])
}

export function totalRecordedMs(session) {
  return recordedParts(session).reduce((sum, p) => sum + session.recordings[p.id].durationMs, 0)
}

/** First part without a recording, or null when every part is recorded. */
export function nextPartToRecord(recordings) {
  return PARTS.find((p) => !recordings?.[p.id])?.id ?? null
}
