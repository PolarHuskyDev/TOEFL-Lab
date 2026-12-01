import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { OPTIONS } from './model'
import { Translatable } from './Translate'
import { useTranslate } from './translate-context'

/**
 * Multiple-choice question. Tapping the selected option again clears it.
 * In review mode, the correct option is green and a wrong pick is red.
 * While translate mode is on, tapping an option translates its words instead of selecting it.
 */
/**
 * Text quoted by the question itself (sentence to insert, highlighted sentence).
 * `**text**` is shown bold; `[A]`–`[D]` insertion points are shown as badges.
 */
function Excerpt({ paragraphs }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border bg-muted/40 p-3 text-base leading-relaxed">
      {paragraphs.map((p, i) => (
        <p key={i}>
          {p.split(/(\*\*.+?\*\*|\[[A-D]\])/).map((part, j) => {
            if (/^\[[A-D]\]$/.test(part)) {
              return (
                <span key={j} className="mx-0.5 rounded bg-primary px-1 text-xs font-bold text-primary-foreground">
                  {part.slice(1, -1)}
                </span>
              )
            }
            if (part.startsWith('**')) {
              return (
                <strong key={j} className="font-semibold">
                  <Translatable text={part.slice(2, -2)} />
                </strong>
              )
            }
            return part && <Translatable key={j} text={part} />
          })}
        </p>
      ))}
    </div>
  )
}

export function QuestionView({ question, value, onSelect, review = false }) {
  const { enabled: translating } = useTranslate()
  return (
    <div className="flex flex-col gap-3">
      <p className="text-base font-semibold leading-snug">
        <Translatable text={question.prompt} />
      </p>
      {question.excerpt && <Excerpt paragraphs={question.excerpt} />}
      <div className="flex flex-col gap-2" role={review ? undefined : 'radiogroup'}>
        {question.options.map((text, i) => {
          const option = OPTIONS[i]
          const selected = value === option
          const isKey = question.answer === option
          return (
            <button
              key={option}
              type="button"
              role={review ? undefined : 'radio'}
              aria-checked={review ? undefined : selected}
              // Review options stay clickable in translate mode so their words can be translated.
              disabled={review && !translating}
              onClick={() => {
                if (!translating) onSelect?.(selected ? null : option)
              }}
              className={cn(
                'flex items-start gap-3 rounded-lg border p-3 text-left text-base transition-colors',
                !review && (selected ? 'border-primary bg-primary/10' : 'hover:bg-muted'),
                review && isKey && 'border-green-600/50 bg-green-600/10',
                review && selected && !isKey && 'border-destructive/50 bg-destructive/10',
              )}
            >
              <span
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
                  selected && 'border-primary bg-primary text-primary-foreground',
                )}
              >
                {option}
              </span>
              <span className="flex-1">
                <Translatable text={text} />
              </span>
              {review && isKey && <Check className="size-5 shrink-0 text-green-600" />}
              {review && selected && !isKey && <X className="size-5 shrink-0 text-destructive" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
