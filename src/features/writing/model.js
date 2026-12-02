/** Time limits of the written tasks, as in the real test. */
export const EMAIL_LIMIT_MS = 7 * 60_000
export const DISCUSSION_LIMIT_MS = 10 * 60_000
export const DISCUSSION_MIN_WORDS = 100

/** Pages of an attempt: 0–9 sentences, then the email, then the discussion. */
export const EMAIL_PAGE = 10
export const DISCUSSION_PAGE = 11
export const PAGE_COUNT = 12

const cache = new Map()

/**
 * Splits a sentence response into parts: { type: 'text', value } | { type: 'blank', answer, index }.
 * '[I] [saw] it on [the] [table].' → blank, blank, text ' it on ', blank, blank, text '.'
 */
export function parseResponse(response) {
  if (cache.has(response)) return cache.get(response)
  const parts = []
  let last = 0
  let index = 0
  for (const match of response.matchAll(/\[(.+?)\]/g)) {
    const before = response.slice(last, match.index)
    if (before.trim()) parts.push({ type: 'text', value: before.trim() })
    parts.push({ type: 'blank', answer: match[1], index: index++ })
    last = match.index + match[0].length
  }
  const rest = response.slice(last)
  if (rest) parts.push({ type: 'text', value: rest.trim() })
  cache.set(response, parts)
  return parts
}

export function blankCount(sentence) {
  return parseResponse(sentence.response).filter((p) => p.type === 'blank').length
}

/** The correct sentence as plain text. */
export function correctSentence(sentence) {
  return sentence.response.replace(/\[(.+?)\]/g, '$1')
}

/** An empty answer for a sentence: one slot per blank, each holding a chunk index or null. */
export function emptyPicks(sentence) {
  return Array.from({ length: blankCount(sentence) }, () => null)
}

export function isSentenceAnswered(picks) {
  return Array.isArray(picks) && picks.length > 0 && picks.every((p) => p != null)
}

/** Correct when every blank holds a chunk with the expected text (so repeated chunks are interchangeable). */
export function isSentenceCorrect(sentence, picks) {
  if (!isSentenceAnswered(picks)) return false
  const blanks = parseResponse(sentence.response).filter((p) => p.type === 'blank')
  return blanks.every((b, i) => sentence.chunks[picks[i]]?.toLowerCase() === b.answer.toLowerCase())
}

export function wordCount(text) {
  return (text ?? '').trim().split(/\s+/).filter(Boolean).length
}

export function getSentenceScore(test, session) {
  const correct = test.sentences.filter((s, i) => isSentenceCorrect(s, session.sentences[i])).length
  return { correct, total: test.sentences.length }
}

/** Whether a page has something written on it (used by the question strip). */
export function isPageAnswered(session, page) {
  if (page === EMAIL_PAGE) return wordCount(session.email) > 0
  if (page === DISCUSSION_PAGE) return wordCount(session.discussion) > 0
  return isSentenceAnswered(session.sentences[page])
}

const CEFR = [
  [6, 'C2'],
  [5, 'C1'],
  [4, 'B2'],
  [3, 'B1'],
  [2, 'A2'],
  [1, 'A1'],
]

/**
 * Rough Writing band (1–6) from the sentence score and your own 0–5 ratings of the email and the
 * discussion, each task weighing a third. Null until both tasks are rated.
 */
export function getWritingBand(test, session) {
  const { email, discussion } = session.ratings ?? {}
  if (email == null || discussion == null) return null
  const { correct, total } = getSentenceScore(test, session)
  const fraction = (correct / total + email / 5 + discussion / 5) / 3
  const band = Math.round((1 + fraction * 5) * 2) / 2
  const cefr = CEFR.find(([min]) => band >= min)[1]
  return { band, cefr }
}

export const WRITING_BAND_NOTE =
  'Only Build a Sentence is graded automatically. The email and the discussion are rated by you with the ETS 0–5 rubric, so the band is a rough estimate.'

/** ETS 0–5 rubric, summarized, for self-rating the email and the discussion. */
export const RUBRIC = [
  { score: 5, text: 'Fully successful: clear, well elaborated, almost no language errors, all parts of the task done.' },
  { score: 4, text: 'Generally successful: relevant and clear, a few minor errors, all parts of the task done.' },
  { score: 3, text: 'Partially successful: mostly relevant, some unclear parts or noticeable errors.' },
  { score: 2, text: 'Mostly unsuccessful: limited ideas, frequent errors, parts of the task missing.' },
  { score: 1, text: 'Unsuccessful: very little relevant content, errors make it hard to follow.' },
  { score: 0, text: 'No response, off topic, or copied from the prompt.' },
]
