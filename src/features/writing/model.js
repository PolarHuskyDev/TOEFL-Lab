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

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** The sentence as answered, with '___' for empty blanks. */
export function answeredSentence(sentence, picks) {
  return parseResponse(sentence.response)
    .map((part, i) => {
      if (part.type === 'text') return part.value
      const chunk = picks?.[part.index]
      const text = chunk == null ? '___' : sentence.chunks[chunk]
      return i === 0 ? capitalize(text) : text
    })
    .join(' ')
    .replace(/\s+([.?!,])/g, '$1')
}

/**
 * Ratings used for the band: your own, or the evaluator's score from the feedback when you
 * haven't rated a task yourself.
 */
export function effectiveRatings(session, feedback) {
  const own = session.ratings ?? {}
  return {
    email: own.email ?? feedback?.email?.score ?? null,
    discussion: own.discussion ?? feedback?.discussion?.score ?? null,
  }
}

/** Plain-text copy of an attempt, to paste somewhere for evaluation. */
export function exportAttempt(test, session) {
  const lines = [
    `TOEFL Lab writing attempt`,
    `Session: ${session.id}`,
    `Test: ${test.title} (${test.id})`,
    '',
    '## Build a Sentence',
    ...test.sentences.map(
      (s, i) =>
        `${i + 1}. A: ${s.prompt}\n   B (mine): ${answeredSentence(s, session.sentences[i])}${isSentenceCorrect(s, session.sentences[i]) ? ' ✓' : ` ✗ (correct: ${correctSentence(s)})`}`,
    ),
    '',
    `## Email (${wordCount(session.email)} words, ${Math.round((session.taskMs?.email ?? 0) / 1000)} s)`,
    `To: ${test.email.to} · Subject: ${test.email.subject}`,
    session.email || '(empty)',
    '',
    `## Academic discussion (${wordCount(session.discussion)} words, ${Math.round((session.taskMs?.discussion ?? 0) / 1000)} s)`,
    session.discussion || '(empty)',
  ]
  return lines.join('\n')
}

/**
 * Rough Writing band (1–6). ETS scores Build a Sentence right/wrong (1 point each, no partial
 * credit) and the email and the discussion 0–5 each, 20 points in all, then converts the total to
 * the 1–6 band with a table it does not publish. Here the points are added up and the percentage is
 * spread over 1–6, rounded to the nearest half band.
 * Returns null until the email and the discussion have a score (own rating or evaluator's).
 */
export function getWritingBand(test, session, feedback) {
  const own = session.ratings ?? {}
  const { email, discussion } = effectiveRatings(session, feedback)
  if (email == null || discussion == null) return null
  const { correct, total } = getSentenceScore(test, session)
  const source = (key) => (own[key] != null ? 'own' : 'evaluator')
  const parts = [
    { key: 'sentences', label: 'Build a Sentence', score: correct, max: total, source: 'auto' },
    { key: 'email', label: 'Email', score: email, max: 5, source: source('email') },
    { key: 'discussion', label: 'Discussion', score: discussion, max: 5, source: source('discussion') },
  ]
  const points = parts.reduce((sum, p) => sum + p.score, 0)
  const max = parts.reduce((sum, p) => sum + p.max, 0)
  const fraction = points / max
  const raw = 1 + fraction * 5
  const band = Math.round(raw * 2) / 2
  const cefr = CEFR.find(([min]) => band >= min)[1]
  return { band, cefr, raw, points, max, fraction, parts }
}

export const WRITING_BAND_NOTE =
  'Build a Sentence is checked automatically (1 point each). The email and the discussion use your own 0–5 rating, or the evaluator’s score until you rate them. ETS does not publish its conversion table, so the band is an estimate: 1 + 5 × your percentage, rounded to the nearest half band.'

/**
 * Official ETS scoring guides (TOEFL iBT, 2026), lightly condensed. The email adds social
 * conventions (politeness, register, how requests or refusals are phrased); the discussion doesn't.
 */
export const EMAIL_RUBRIC = [
  { score: 5, text: 'Fully successful: effective and clear. Elaboration effectively supports the purpose; varied syntax and precise, idiomatic words; consistent, appropriate social conventions (politeness, register, organization, how requests are made); almost no errors beyond typos.' },
  { score: 4, text: 'Generally successful: mostly effective and easily understood. Adequate elaboration; syntactic variety and appropriate words; mostly appropriate social conventions; few errors.' },
  { score: 3, text: 'Partially successful: generally accomplishes the task, but language limits keep parts from being clear. Elaboration only partly supports the purpose; moderate range; some noticeable errors in structure, word forms, idioms or social conventions.' },
  { score: 2, text: 'Mostly unsuccessful: an attempt, but mostly ineffective. Limited or irrelevant elaboration; limited range of syntax and vocabulary; errors accumulate.' },
  { score: 1, text: 'Unsuccessful: ineffective attempt. Very little elaboration; telegraphic language; serious, frequent errors; language mostly borrowed from the prompt.' },
  { score: 0, text: 'Blank, rejects the topic, not in English, copied from the prompt, unconnected to it, or random keystrokes.' },
]

export const DISCUSSION_RUBRIC = [
  { score: 5, text: 'Fully successful: a relevant, very clearly expressed contribution. Well-elaborated explanations, examples or details; effective variety of structures and precise, idiomatic words; almost no errors beyond typos.' },
  { score: 4, text: 'Generally successful: a relevant contribution whose ideas are easily understood. Adequately elaborated explanations, examples or details; variety of structures and appropriate words; few errors.' },
  { score: 3, text: 'Partially successful: mostly relevant and mostly understandable. Part of an explanation, example or detail may be missing, unclear or irrelevant; some variety; some noticeable errors in structure, word form or idioms.' },
  { score: 2, text: 'Mostly unsuccessful: an attempt to contribute, but language limits make ideas hard to follow. Poorly elaborated or partly relevant ideas; limited range; errors accumulate.' },
  { score: 1, text: 'Unsuccessful: words and phrases with few or no coherent ideas; severely limited range; serious, frequent errors; language mostly borrowed from the prompt.' },
  { score: 0, text: 'Blank, rejects the topic, not in English, copied from the prompt, unconnected to it, or random keystrokes.' },
]
