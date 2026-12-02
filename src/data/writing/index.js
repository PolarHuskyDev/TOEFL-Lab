/**
 * Writing tests available in the app (new TOEFL format: 10 "Build a Sentence" + email + academic discussion).
 *
 * Test format:
 * {
 *   id, title,
 *   sentences: { prompt, response, chunks }[],
 *     prompt: what the first speaker says.
 *     response: the correct answer. Each [chunk] is a blank; text outside brackets is already shown
 *       (e.g. 'Please [summarize] [the main] [points].'). Compared ignoring case.
 *     chunks: the word boxes in the order shown, including distractors that are not used.
 *   email: { scenario, instruction, bullets: string[], to, subject },
 *   discussion: { course, professor, students: { name?, text }[] },
 * }
 *
 * To add a test: create practice-N.js and add it to WRITING_TESTS.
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

export const WRITING_TESTS = [
  practice1, practice2, practice3, practice4, practice5, practice6, practice7, practice8,
  practice9, practice10, practice11, practice12, practice13, practice14, practice15,
]

export function getWritingTest(id) {
  return WRITING_TESTS.find((t) => t.id === id) ?? null
}
