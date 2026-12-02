import { useState } from 'react'
import { ArrowRight, Check, Copy, MessageSquare, ThumbsUp, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** A single evaluator comment. */
export function Comment({ children, className }) {
  return (
    <div className={cn('flex items-start gap-2 rounded-md border border-primary/30 bg-primary/5 p-3 text-sm leading-relaxed', className)}>
      <MessageSquare className="mt-0.5 size-4 shrink-0 text-primary" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

/** Overall comment at the top of the review. */
export function FeedbackSummary({ summary }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-semibold">Evaluator feedback</h2>
      <Comment className="text-base">
        {summary.split('\n\n').map((p, i) => (
          <p key={i} className={i > 0 ? 'mt-2' : undefined}>
            {p}
          </p>
        ))}
      </Comment>
    </section>
  )
}

/** Evaluator feedback on the email or the discussion. */
export function TaskFeedback({ feedback }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-primary/30 bg-primary/5 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <MessageSquare className="size-4 text-primary" />
          Evaluator feedback
        </p>
        {feedback.score != null && (
          <span className="rounded-md bg-primary px-2 py-0.5 text-sm font-semibold tabular-nums text-primary-foreground">
            {feedback.score}/5
          </span>
        )}
      </div>

      {feedback.strengths?.length > 0 && (
        <div>
          <p className="flex items-center gap-1.5 text-sm font-medium">
            <ThumbsUp className="size-3.5 text-green-600" /> What works
          </p>
          <ul className="mt-1 list-disc pl-5 text-sm leading-relaxed">
            {feedback.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {feedback.issues?.length > 0 && (
        <div>
          <p className="text-sm font-medium">Corrections</p>
          <ul className="mt-1 flex flex-col gap-2">
            {feedback.issues.map((issue, i) => (
              <li key={i} className="rounded-md bg-background p-2 text-sm leading-relaxed">
                {issue.quote && (
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-destructive line-through decoration-destructive/50">{issue.quote}</span>
                    {issue.fix && (
                      <>
                        <ArrowRight className="size-3.5 shrink-0 self-center text-muted-foreground" />
                        <span className="font-medium text-green-700 dark:text-green-400">{issue.fix}</span>
                      </>
                    )}
                  </p>
                )}
                <p className={cn(issue.quote && 'mt-1 text-muted-foreground')}>{issue.note}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {feedback.tips?.length > 0 && (
        <div>
          <p className="flex items-center gap-1.5 text-sm font-medium">
            <Lightbulb className="size-3.5 text-amber-500" /> To score higher
          </p>
          <ul className="mt-1 list-disc pl-5 text-sm leading-relaxed">
            {feedback.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      {feedback.improved && (
        <details className="rounded-md bg-background">
          <summary className="cursor-pointer p-2 text-sm font-medium">Improved version</summary>
          <div className="flex flex-col gap-2 p-2 pt-0 text-sm leading-relaxed">
            {feedback.improved.split('\n').filter(Boolean).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}

/** The attempt as plain text, to copy and send for evaluation. */
export function ExportAttempt({ text }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard blocked: the text can still be selected by hand
    }
  }

  return (
    <details className="rounded-lg border">
      <summary className="cursor-pointer p-3 text-sm text-muted-foreground">Export for evaluation</summary>
      <div className="flex flex-col gap-2 p-3 pt-0">
        <p className="text-xs text-muted-foreground">
          Copy this text and send it to get comments on your attempt. They will show up here once added.
        </p>
        <textarea
          readOnly
          value={text}
          aria-label="Attempt as text"
          onFocus={(e) => e.target.select()}
          className="h-40 w-full resize-y rounded-md border bg-muted/40 p-2 font-mono text-xs"
        />
        <Button variant="outline" size="sm" className="self-end" onClick={copy}>
          {copied ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
    </details>
  )
}
