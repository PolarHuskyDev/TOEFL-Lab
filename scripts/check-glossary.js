/**
 * Checks that every reading test has a glossary covering all its words.
 *   pnpm check:glossary            → lists missing and unused words, fails if any word is missing
 *   pnpm check:glossary --missing  → prints only the missing words of each test, one per line
 */
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { testWords } from '../src/lib/words.js'

const DIR = join(import.meta.dirname, '../src/data/reading')
const onlyMissing = process.argv.includes('--missing')

const files = readdirSync(DIR).filter((f) => /^practice-\d+\.js$/.test(f))
let failed = false

for (const file of files) {
  const { default: test } = await import(pathToFileURL(join(DIR, file)))
  const glossary = test.glossary ?? {}
  const words = testWords(test)
  const missing = words.filter((w) => !glossary[w])
  const unused = Object.keys(glossary).filter((w) => !words.includes(w))

  if (onlyMissing) {
    if (missing.length) console.log(`# ${file}\n${missing.join('\n')}`)
  } else {
    console.log(`${file}: ${words.length} words, ${missing.length} missing, ${unused.length} unused`)
    if (missing.length) console.log(`  missing: ${missing.join(', ')}`)
    if (unused.length) console.log(`  unused:  ${unused.join(', ')}`)
  }
  if (missing.length) failed = true
}

if (failed) process.exitCode = 1
