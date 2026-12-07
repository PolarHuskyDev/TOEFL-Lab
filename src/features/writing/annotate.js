/** Places the evaluator's corrections (feedback issues with a quote) in the response text. */

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Apostrophes and quotes typed in different ways (´ ’ ') count as the same character. */
function quotePattern(quote) {
  const body = escapeRegExp(quote.trim())
    .replace(/['’´`]/g, "['’´`]")
    .replace(/\s+/g, '\\s+')
  const start = /^\w/.test(quote.trim()) ? '\\b' : ''
  const end = /\w$/.test(quote.trim()) ? '\\b' : ''
  return new RegExp(start + body + end, 'i')
}

/**
 * Finds where each correction's quote is in the response.
 * Returns the ones found, in text order and without overlaps, and the rest.
 */
export function locateIssues(text, issues = []) {
  const placed = []
  const rest = []
  for (const issue of issues) {
    const match = issue.quote && text ? quotePattern(issue.quote).exec(text) : null
    const range = match && { start: match.index, end: match.index + match[0].length }
    if (range && !placed.some((p) => range.start < p.end && p.start < range.end)) placed.push({ ...range, issue })
    else rest.push(issue)
  }
  placed.sort((a, b) => a.start - b.start)
  return { placed, rest }
}
