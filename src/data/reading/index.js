/**
 * Reading tests available in the app.
 *
 * Test format:
 * {
 *   id, title,
 *   glossary,                       // { [word]: 'Spanish translation' } — every word of the test, see below
 *   modules: [{ items: Item[] }],   // you can't go back to a module once the next one starts
 * }
 *
 * Item types:
 * - { type: 'complete-words', text }
 *     Each {{letters}} is one question: the missing end of the word right before it.
 *     e.g. 'It produ{{ces}} a ...'
 * - { type: 'passage', kind, heading, title?, author?, fields?, body?: string[], messages?: { from, text }[], questions }
 *     kind: 'notice' | 'announcement' | 'post' | 'email' | 'poster' | 'ad' | 'messages' | 'academic'
 *     body is a list of paragraphs; messages is used instead of body for chats.
 *     fields: { label, value }[] — labeled lines shown before the body ("From:", "Date:", ...).
 *     questions: { prompt, excerpt?: string[], options: [A, B, C, D], answer: 'A' | 'B' | 'C' | 'D', evidence?: number[] }[]
 *     evidence: indexes of the body paragraphs (or messages) where the answer is found; highlighted
 *     in review. Left out for whole-passage questions (main idea, EXCEPT…) and one-paragraph texts.
 *     excerpt: paragraphs shown with the question (sentence-insertion or highlighted-sentence
 *     questions). `**text**` is bold; `[A]`–`[D]` mark insertion points.
 *
 * Glossary: translations shown in translate mode. Keys are words as normalized by normalizeWord
 * (src/lib/words.js): lowercase, straight apostrophe, no possessive 's ("planet’s" → "planet").
 *
 * To add a test:
 *   1. Create practice-N.js and add it to READING_TESTS.
 *   2. Create practice-N.glossary.js and import it as `glossary` in practice-N.js.
 *   3. Run `pnpm check:glossary --missing` to list the words to translate, and repeat until
 *      `pnpm check:glossary` reports 0 missing (CI fails otherwise).
 */
import practice1 from './practice-1'
import practice2 from './practice-2'
import practice3 from './practice-3'
import practice4 from './practice-4'
import practice5 from './practice-5'
import practice6 from './practice-6'
import practice7 from './practice-7'
import practice8 from './practice-8'
import practice9 from './practice-9'
import practice10 from './practice-10'
import practice11 from './practice-11'
import practice12 from './practice-12'
import practice13 from './practice-13'
import practice14 from './practice-14'
import practice15 from './practice-15'
import practice16 from './practice-16'

export const READING_TESTS = [
  practice1,
  practice2,
  practice3,
  practice4,
  practice5,
  practice6,
  practice7,
  practice8,
  practice9,
  practice10,
  practice11,
  practice12,
  practice13,
  practice14,
  practice15,
  practice16,
]

export function getReadingTest(id) {
  return READING_TESTS.find((t) => t.id === id) ?? null
}
