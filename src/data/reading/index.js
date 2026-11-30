/**
 * Reading tests available in the app.
 *
 * Test format:
 * {
 *   id, title,
 *   modules: [{ items: Item[] }],   // you can't go back to a module once the next one starts
 * }
 *
 * Item types:
 * - { type: 'complete-words', text }
 *     Each {{letters}} is one question: the missing end of the word right before it.
 *     e.g. 'It produ{{ces}} a ...'
 * - { type: 'passage', kind, heading, title?, author?, body?: string[], messages?: { from, text }[], questions }
 *     kind: 'notice' | 'announcement' | 'post' | 'messages' | 'academic'
 *     body is a list of paragraphs; messages is used instead of body for chats.
 *     questions: { prompt, options: [A, B, C, D], answer: 'A' | 'B' | 'C' | 'D' }[]
 *
 * To add a test: create practice-N.js and add it to READING_TESTS.
 */
import practice1 from './practice-1'

export const READING_TESTS = [practice1]

export function getReadingTest(id) {
  return READING_TESTS.find((t) => t.id === id) ?? null
}
