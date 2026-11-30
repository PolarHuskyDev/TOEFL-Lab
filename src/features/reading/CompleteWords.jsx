import { useEffect, useMemo, useRef } from 'react'
import { cn } from '@/lib/utils'
import { isAnswered, isCorrect, parseBlanks } from './model'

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
        if (part.type === 'text') return <span key={i}>{part.value}</span>
        const index = start + part.index
        const value = answers[index] ?? ''
        const question = { type: 'blank', stem: part.stem, answer: part.answer }

        return (
          <span key={i} className="whitespace-nowrap">
            {part.stem}
            {review ? (
              <ReviewBlank value={value} question={question} />
            ) : (
              <input
                ref={(el) => {
                  refs.current[part.index] = el
                }}
                value={value}
                maxLength={part.answer.length}
                placeholder={'_'.repeat(part.answer.length)}
                aria-label={`Question ${index + 1}`}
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
                style={{ width: `calc(${part.answer.length}ch + 0.75rem)` }}
                className="mx-0.5 rounded-md border border-input bg-muted/50 px-1.5 py-0.5 font-mono text-base leading-tight outline-none placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
              />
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
