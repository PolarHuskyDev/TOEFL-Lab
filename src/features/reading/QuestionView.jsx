import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { OPTIONS } from './model'

/**
 * Multiple-choice question. Tapping the selected option again clears it.
 * In review mode, the correct option is green and a wrong pick is red.
 */
export function QuestionView({ question, value, onSelect, review = false }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-base font-semibold leading-snug">{question.prompt}</p>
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
              disabled={review}
              onClick={() => onSelect?.(selected ? null : option)}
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
              <span className="flex-1">{text}</span>
              {review && isKey && <Check className="size-5 shrink-0 text-green-600" />}
              {review && selected && !isKey && <X className="size-5 shrink-0 text-destructive" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
