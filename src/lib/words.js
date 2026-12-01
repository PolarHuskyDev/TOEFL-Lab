/**
 * Word helpers for the translate feature. No imports: also used by scripts/check-glossary.js in Node.
 */

// Group 1: emails and links, left as plain text.
// Group 2: abbreviations ("p.m.", "U.S.") or letters joined by apostrophes/hyphens ("don't", "planet’s", "well-known", "café").
const WORD = /(\S+@\S+\.\w+|https?:\/\/\S+)|((?:\p{L}\.){2,}|\p{L}+(?:['’-]\p{L}+)*)/gu

/** Glossary key for a word as it appears in the text: lowercase, straight apostrophe, no possessive 's. */
export function normalizeWord(word) {
  return word.toLowerCase().replace(/’/g, "'").replace(/'s$/, '')
}

/** Splits text into { type: 'word', value, key } and { type: 'text', value } parts. */
export function tokenize(text) {
  const parts = []
  let last = 0
  for (const match of text.matchAll(WORD)) {
    if (!match[2]) continue
    if (match.index > last) parts.push({ type: 'text', value: text.slice(last, match.index) })
    parts.push({ type: 'word', value: match[2], key: normalizeWord(match[2]) })
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) })
  return parts
}

/** Every text of a reading test that can be translated (what the glossary must cover). */
export function translatableTexts(test) {
  const texts = []
  for (const module of test.modules) {
    for (const item of module.items) {
      if (item.type === 'complete-words') {
        // Full words, as they read once the blanks are filled in.
        texts.push(item.text.replace(/\{\{(.+?)\}\}/g, '$1'))
        continue
      }
      if (item.title) texts.push(item.title)
      for (const f of item.fields ?? []) texts.push(f.label, f.value)
      texts.push(...(item.body ?? []))
      for (const m of item.messages ?? []) texts.push(m.text)
      for (const q of item.questions) {
        texts.push(q.prompt, ...q.options)
        // Excerpts: drop bold markers and [A]–[D] insertion points.
        for (const p of q.excerpt ?? []) texts.push(p.replace(/\*\*|\[[A-D]\]/g, ''))
      }
    }
  }
  return texts
}

/** Sorted unique glossary keys used by a test. */
export function testWords(test) {
  const keys = new Set()
  for (const text of translatableTexts(test)) {
    for (const part of tokenize(text)) if (part.type === 'word') keys.add(part.key)
  }
  return [...keys].sort()
}
