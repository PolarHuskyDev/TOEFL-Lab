export const OPTIONS = ['A', 'B', 'C', 'D']

const BLANK = /\{\{(.+?)\}\}/g

/**
 * Splits a complete-words text into parts:
 * { type: 'text', value } | { type: 'blank', stem, answer, index }
 * `stem` is the visible start of the word ("produ"), `answer` the missing letters ("ces").
 */
export function parseBlanks(text) {
  const parts = []
  let last = 0
  let index = 0
  for (const match of text.matchAll(BLANK)) {
    const before = text.slice(last, match.index)
    const stem = before.match(/\S*$/)[0]
    const prefix = before.slice(0, before.length - stem.length)
    if (prefix) parts.push({ type: 'text', value: prefix })
    parts.push({ type: 'blank', stem, answer: match[1], index: index++ })
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) })
  return parts
}

const cache = new WeakMap()

/**
 * Flattens a module into pages (what is on screen) and questions (what is graded).
 * - A complete-words item is one page with many questions.
 * - Each passage question is its own page, showing the passage next to it.
 */
export function buildModule(module) {
  if (cache.has(module)) return cache.get(module)
  const pages = []
  const questions = []

  for (const item of module.items) {
    if (item.type === 'complete-words') {
      const page = pages.length
      const start = questions.length
      const blanks = parseBlanks(item.text).filter((p) => p.type === 'blank')
      for (const b of blanks) questions.push({ type: 'blank', stem: b.stem, answer: b.answer, page })
      pages.push({ type: 'complete-words', item, start, count: blanks.length })
    } else {
      for (const question of item.questions) {
        const page = pages.length
        questions.push({ type: 'choice', prompt: question.prompt, answer: question.answer, page })
        pages.push({ type: 'choice', item, question, index: questions.length - 1 })
      }
    }
  }

  const built = { pages, questions }
  cache.set(module, built)
  return built
}

/** Question indexes shown on a page. */
export function pageQuestions(page) {
  if (page.type === 'complete-words') return Array.from({ length: page.count }, (_, i) => page.start + i)
  return [page.index]
}

function normalize(value) {
  return (value ?? '').trim().toLowerCase()
}

export function isAnswered(value) {
  return normalize(value) !== ''
}

/** Blanks accept the missing letters ("ces") or the whole word ("produces"), ignoring case. */
export function isCorrect(question, value) {
  if (question.type === 'choice') return value === question.answer
  const v = normalize(value)
  return v === question.answer.toLowerCase() || v === (question.stem + question.answer).toLowerCase()
}

export function getModuleScore(test, session, moduleIndex) {
  const { questions } = buildModule(test.modules[moduleIndex])
  const answers = session.answers[moduleIndex] ?? []
  let correct = 0
  let answered = 0
  questions.forEach((q, i) => {
    if (isAnswered(answers[i])) answered++
    if (isCorrect(q, answers[i])) correct++
  })
  return { total: questions.length, answered, correct }
}

export function getScore(test, session) {
  return test.modules.reduce(
    (acc, _, m) => {
      const s = getModuleScore(test, session, m)
      return { total: acc.total + s.total, answered: acc.answered + s.answered, correct: acc.correct + s.correct }
    },
    { total: 0, answered: 0, correct: 0 },
  )
}

/**
 * TOEFL iBT 1–6 band (since Jan 2026) and its CEFR level, by the lowest old 0–30 Reading score
 * that reaches it (ETS concordance table, ets.org/toefl/institutions/ibt/score-scale-update.html).
 */
const BANDS = [
  { band: 6, cefr: 'C2', min: 29 },
  { band: 5.5, cefr: 'C1', min: 27 },
  { band: 5, cefr: 'C1', min: 24 },
  { band: 4.5, cefr: 'B2', min: 22 },
  { band: 4, cefr: 'B2', min: 18 },
  { band: 3.5, cefr: 'B1', min: 12 },
  { band: 3, cefr: 'B1', min: 6 },
  { band: 2.5, cefr: 'A2', min: 4 },
  { band: 2, cefr: 'A2', min: 3 },
  { band: 1.5, cefr: 'A1', min: 2 },
  { band: 1, cefr: 'A1', min: 0 },
]

/**
 * Estimated Reading band and CEFR level for a score: the percent correct is scaled to the old
 * 0–30 Reading score and looked up in the ETS table. Only an estimate: the real test is adaptive
 * and weights questions by difficulty.
 */
export function getBand({ correct, total }) {
  const raw = total > 0 ? Math.round((correct / total) * 30) : 0
  return BANDS.find((b) => raw >= b.min)
}

export function emptyAnswers(test) {
  return test.modules.map((m) => buildModule(m).questions.map(() => null))
}

/** Distinct words looked up in a session, in the order they were first looked up, with how many times. */
export function getLookedUpWords(session) {
  const counts = new Map()
  for (const { word } of session.lookups ?? []) counts.set(word, (counts.get(word) ?? 0) + 1)
  return [...counts].map(([word, count]) => ({ word, count }))
}
