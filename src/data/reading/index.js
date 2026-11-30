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
 *     questions: { prompt, options: [A, B, C, D], answer: 'A' | 'B' | 'C' | 'D' }[]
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

export const READING_TESTS = [practice1, practice2]

export function getReadingTest(id) {
  return READING_TESTS.find((t) => t.id === id) ?? null
}
