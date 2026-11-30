import { useEffect, useMemo, useRef } from 'react'
import { cn } from '@/lib/utils'
import { isAnswered, isCorrect, parseBlanks } from './model'
import { Translatable } from './Translate'

/**
 * Paragraph with inline inputs for the missing letters.
 * `start` is the module question index of the first blank.
 * In review mode, shows what was typed next to the correct letters.
 */
export function CompleteWords({ text, start, answers, onAnswer, focus, review = false }) {
  const parts = useMemo(() => parseBlanks(text), [text])
  const refs = useRef([])

  useEffect(() => {
    if (focus == null) return
    refs.current[focus - start]?.focus()
  }, [focus, start])

  return (
    <p className="text-base leading-[2.6]">
      {parts.map((part, i) => {
        if (part.type === 'text') {
          return (
            <span key={i}>
              <Translatable text={part.value} />
            </span>
          )
        }
        const index = start + part.index
        const value = answers[index] ?? ''
        const question = { type: 'blank', stem: part.stem, answer: part.answer }

        return (
          <span key={i} className="whitespace-nowrap">
            {part.stem}
            {review ? (
              <ReviewBlank value={value} question={question} />
            ) : (
              <span className="group relative ml-px inline-flex gap-[3px] align-baseline">
                {/* One underlined cell per missing letter, so the count is always visible. */}
                {Array.from({ length: part.answer.length }, (_, c) => (
                  <span
                    key={c}
                    aria-hidden
                    className={cn(
                      'inline-block w-[1.15ch] border-b-2 border-muted-foreground/60 text-center font-mono font-semibold leading-tight',
                      c === value.length && 'group-focus-within:border-primary group-focus-within:bg-primary/10',
                    )}
                  >
                    {value[c] ?? ' '}
                  </span>
                ))}
                <input
                  ref={(el) => {
                    refs.current[part.index] = el
                  }}
                  value={value}
                  maxLength={part.answer.length}
                  aria-label={`Question ${index + 1}, ${part.answer.length} letters`}
                  autoCapitalize="off"
                  autoCorrect="off"
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(e) => {
                    const next = e.target.value.replace(/\s/g, '')
                    onAnswer(index, next || null)
                    if (next.length >= part.answer.length) refs.current[part.index + 1]?.focus()
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !value) refs.current[part.index - 1]?.focus()
                  }}
                  // Always type at the end: the real caret is hidden, the highlighted cell shows where you are.
                  onSelect={(e) => {
                    const end = e.target.value.length
                    if (e.target.selectionStart !== end) e.target.setSelectionRange(end, end)
                  }}
                  className="absolute inset-0 w-full bg-transparent text-base text-transparent caret-transparent outline-none selection:bg-transparent"
                />
              </span>
            )}
          </span>
        )
      })}
    </p>
  )
}

function ReviewBlank({ value, question }) {
  const correct = isCorrect(question, value)
  if (correct) {
    return <span className="rounded bg-green-600/15 px-0.5 font-semibold text-green-700 dark:text-green-400">{question.answer}</span>
  }
  return (
    <>
      {isAnswered(value) && (
        <span className="rounded bg-destructive/15 px-0.5 text-destructive line-through">{value}</span>
      )}
      <span
        className={cn(
          'rounded px-0.5 font-semibold text-green-700 dark:text-green-400',
          isAnswered(value) ? 'ml-0.5' : 'bg-destructive/10 underline decoration-destructive decoration-2',
        )}
      >
        {question.answer}
      </span>
    </>
  )
}
