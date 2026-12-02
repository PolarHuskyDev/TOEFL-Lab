import { Check, MessageSquare, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Comment } from './Feedback'
import { answeredSentence, correctSentence, parseResponse } from './model'

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** Two-line chat: the prompt, then the reply with blanks to fill. */
function Speaker({ side, children }) {
  return (
    <div className="flex items-start gap-3">
      <span
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
          side === 'a' ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground',
        )}
        aria-hidden
      >
        {side === 'a' ? 'A' : 'B'}
      </span>
      <div className="min-w-0 flex-1 pt-1.5">{children}</div>
    </div>
  )
}

/**
 * "Build a Sentence": tap a word box to put it in the next empty blank, tap a filled blank to take
 * it back. In review, each blank is green or red and the correct sentence is shown.
 */
export function BuildSentence({ sentence, picks, onChange, review = false }) {
  const parts = parseResponse(sentence.response)
  const used = new Set(picks.filter((p) => p != null))

  function place(chunk) {
    const slot = picks.indexOf(null)
    if (slot < 0) return
    const next = [...picks]
    next[slot] = chunk
    onChange(next)
  }

  function clear(slot) {
    const next = [...picks]
    next[slot] = null
    onChange(next)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-lg border bg-card p-4">
        <Speaker side="a">
          <p className="text-base font-semibold leading-snug">{sentence.prompt}</p>
        </Speaker>
        <Speaker side="b">
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-base leading-snug">
            {parts.map((part, i) => {
              if (part.type === 'text') return <span key={i}>{part.value}</span>
              const chunk = picks[part.index]
              const text = chunk == null ? null : sentence.chunks[chunk]
              const shown = text && i === 0 ? capitalize(text) : text
              const correct = review && text?.toLowerCase() === part.answer.toLowerCase()
              return (
                <button
                  key={i}
                  type="button"
                  disabled={review || chunk == null}
                  onClick={() => clear(part.index)}
                  aria-label={text ? `Blank ${part.index + 1}: ${text}, tap to remove` : `Blank ${part.index + 1}, empty`}
                  className={cn(
                    'inline-flex h-9 min-w-14 items-center justify-center rounded-md border-b-2 px-2 transition-colors',
                    chunk == null ? 'border-muted-foreground/40 bg-muted/40' : 'border-primary bg-primary/10 font-medium',
                    review && (correct ? 'border-green-600 bg-green-600/10' : 'border-destructive bg-destructive/10'),
                  )}
                >
                  {shown}
                </button>
              )
            })}
          </p>
        </Speaker>
      </div>

      {review ? (
        <p className="flex items-start gap-2 text-sm">
          <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
          <span className="font-medium">{correctSentence(sentence)}</span>
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Tap the words in order. Not every word is used.</p>
          <div className="flex flex-wrap gap-2">
            {sentence.chunks.map((chunk, c) => (
              <button
                key={c}
                type="button"
                onClick={() => place(c)}
                disabled={used.has(c)}
                className={cn(
                  'h-10 rounded-md border bg-background px-3 text-base shadow-xs transition-colors hover:bg-accent',
                  used.has(c) && 'invisible',
                )}
              >
                {chunk}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/** One-line result for the review list, with the evaluator's comment if there is one. */
export function SentenceResult({ index, sentence, picks, correct, comment }) {
  const answer = answeredSentence(sentence, picks)

  return (
    <details className="group rounded-lg border" open={comment ? true : undefined}>
      <summary
        className={cn(
          'flex cursor-pointer list-none items-center gap-3 rounded-lg p-3 [&::-webkit-details-marker]:hidden',
          correct ? 'bg-green-600/10' : 'bg-destructive/10',
        )}
      >
        <span className="w-6 shrink-0 text-right text-sm tabular-nums text-muted-foreground">{index + 1}.</span>
        <span className="min-w-0 flex-1 text-sm">{answer}</span>
        {comment && <MessageSquare className="size-4 shrink-0 text-primary" aria-label="Has a comment" />}
        {correct ? <Check className="size-4 shrink-0 text-green-600" /> : <X className="size-4 shrink-0 text-destructive" />}
      </summary>
      <div className="flex flex-col gap-3 p-3">
        <BuildSentence sentence={sentence} picks={picks ?? []} review />
        {comment && <Comment>{comment}</Comment>}
      </div>
    </details>
  )
}
