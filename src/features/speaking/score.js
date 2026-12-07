import { getBand } from '@/lib/toefl'
import { PARTS } from './parts'

/** 7 Listen and Repeat + 4 Interview items, 0–5 each. */
export const MAX_POINTS = PARTS.reduce((sum, p) => sum + p.items * 5, 0)
const ITEM_COUNT = PARTS.reduce((sum, p) => sum + p.items, 0)

/** Who gave the scores, so a teacher's scores can be told apart from your own. */
export const SCORERS = [
  { id: 'me', label: 'Me' },
  { id: 'teacher', label: 'Teacher' },
]

/** Official ETS Speaking scoring guide (TOEFL iBT, 2026), condensed. */
export const RUBRICS = {
  repeat: [
    { score: 5, text: 'Exact repetition of the sentence, fully intelligible.' },
    { score: 4, text: 'Same meaning, not exact: one or two small words missing or changed, a word replaced with a related one, wrong tense or plural, two words swapped, or a word or two unclear.' },
    { score: 3, text: 'A full sentence with most of the content words, but the original meaning is not accurate; some parts are hard to understand.' },
    { score: 2, text: 'A large part of the sentence is missing (e.g. only the beginning and the last words); fragmentary or hard to understand.' },
    { score: 1, text: 'Only a few words of the sentence, or mostly unintelligible.' },
    { score: 0, text: 'No response, no English, unintelligible, or unrelated (e.g. “I don’t know”).' },
  ],
  interview: [
    { score: 5, text: 'Fully successful: on topic and well elaborated; natural pace and pauses; easily intelligible with effective rhythm and intonation; a range of accurate grammar and vocabulary.' },
    { score: 4, text: 'Generally successful: on topic and elaborated, though connectors may be lacking; some pauses; occasional words need minor effort; grammar and vocabulary adequate most of the time.' },
    { score: 3, text: 'Partially successful: generally on topic but limited elaboration; frequent or long pauses and fillers; pronunciation sometimes affects understanding; limited grammar and vocabulary restrict meaning.' },
    { score: 2, text: 'Mostly unsuccessful: minimally connected to the question, little relevant elaboration or mostly repeats the question; often hard to understand; very limited language.' },
    { score: 1, text: 'Unsuccessful: only vaguely connected to the question; mostly unintelligible; isolated words or phrases.' },
    { score: 0, text: 'No response, no English, unintelligible, or unrelated (e.g. “I don’t know”).' },
  ],
}

/** What ETS looks at in each interview answer. */
export const INTERVIEW_CHECKLIST = [
  'Answers the question and elaborates with reasons, examples or details.',
  'Keeps a natural pace, without long pauses or many fillers (um, eh).',
  'Pronunciation, rhythm and intonation are easy to follow.',
  'Uses a range of accurate grammar and vocabulary.',
]

/** Scores of one part, always the part's length: (0–5 | null)[]. */
export function partScores(session, part) {
  const saved = session.scores?.[part.id] ?? []
  return Array.from({ length: part.items }, (_, i) => saved[i] ?? null)
}

/**
 * Points so far, and the estimated band once all 11 items are scored. Like Reading and Listening,
 * the percentage is scaled to the old 0–30 Speaking score and looked up in the ETS table.
 */
export function getSpeakingScore(session) {
  const all = PARTS.flatMap((p) => partScores(session, p))
  const scored = all.filter((s) => s != null)
  const points = scored.reduce((sum, s) => sum + s, 0)
  const complete = scored.length === ITEM_COUNT
  const band = complete ? getBand('speaking', { correct: points, total: MAX_POINTS }) : null
  return { points, max: MAX_POINTS, scored: scored.length, items: ITEM_COUNT, complete, band }
}

export const SPEAKING_BAND_NOTE =
  'Each item uses the ETS 0–5 scoring guide. Your total is scaled to the old 0–30 Speaking score and converted to the 1–6 band with the ETS table. ETS calibrates its conversion for each test form, so your official score may differ.'
