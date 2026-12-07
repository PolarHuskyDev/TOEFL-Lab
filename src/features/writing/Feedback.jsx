import { useRef, useState } from 'react'
import { Popover } from 'radix-ui'
import { ArrowRight, Check, Copy, MessageSquare, ThumbsUp, Lightbulb, Sparkles } from 'lucide-react'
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

/**
 * Evaluator feedback on the email or the discussion. Corrections already underlined in the
 * response are left out: `issues` holds only the remaining ones (general notes, or quotes not found).
 */
export function TaskFeedback({ feedback, issues = feedback.issues }) {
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

      {issues?.length > 0 && (
        <div>
          <p className="text-sm font-medium">{issues.length < (feedback.issues?.length ?? 0) ? 'Other notes' : 'Corrections'}</p>
          <ul className="mt-1 flex flex-col gap-2">
            {issues.map((issue, i) => (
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

    </div>
  )
}

/**
 * The response with the evaluator's corrections underlined: hover (or tap) one to see the fix and
 * why. The toggle swaps in the evaluator's improved version.
 */
export function AnnotatedResponse({ text, placed, improved, label }) {
  const [showImproved, setShowImproved] = useState(false)
  const [active, setActive] = useState(null)
  const closeTimer = useRef(null)

  const hoverOpen = (i) => (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(closeTimer.current)
    setActive(i)
  }
  const hoverClose = (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setActive(null), 150)
  }
  const keepOpen = () => clearTimeout(closeTimer.current)

  const parts = []
  let at = 0
  placed.forEach(({ start, end, issue }, i) => {
    if (start > at) parts.push(text.slice(at, start))
    parts.push(
      <Popover.Root key={i} open={active === i} onOpenChange={(open) => setActive(open ? i : null)}>
        <Popover.Trigger asChild>
          <mark
            role="button"
            tabIndex={0}
            aria-label={`Correction: ${text.slice(start, end)}`}
            onPointerEnter={hoverOpen(i)}
            onPointerLeave={hoverClose}
            className={cn(
              'cursor-pointer rounded-sm bg-destructive/10 text-inherit underline decoration-destructive decoration-wavy decoration-1 underline-offset-4 outline-none',
              'hover:bg-destructive/20 focus-visible:ring-2 focus-visible:ring-ring/50',
              active === i && 'bg-destructive/20',
            )}
          >
            {text.slice(start, end)}
          </mark>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            side="top"
            align="start"
            sideOffset={6}
            collisionPadding={12}
            onOpenAutoFocus={(e) => e.preventDefault()}
            onPointerEnter={keepOpen}
            onPointerLeave={hoverClose}
            className="z-50 flex w-80 max-w-[calc(100vw-24px)] flex-col gap-1.5 rounded-lg border bg-popover p-3 text-sm leading-relaxed text-popover-foreground shadow-lg"
          >
            {issue.fix && (
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-destructive line-through decoration-destructive/50">{issue.quote}</span>
                <ArrowRight className="size-3.5 shrink-0 self-center text-muted-foreground" />
                <span className="font-medium text-green-700 dark:text-green-400">{issue.fix}</span>
              </p>
            )}
            <p className={cn(issue.fix && 'text-muted-foreground')}>{issue.note}</p>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>,
    )
    at = end
  })
  if (at < text.length) parts.push(text.slice(at))

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          {showImproved
            ? 'Evaluator’s improved version'
            : placed.length > 0
              ? `${placed.length} correction${placed.length === 1 ? '' : 's'} · hover or tap the underlined text`
              : label}
        </p>
        {improved && (
          <Button variant={showImproved ? 'secondary' : 'outline'} size="sm" aria-pressed={showImproved} onClick={() => setShowImproved((v) => !v)}>
            <Sparkles data-icon="inline-start" />
            {showImproved ? 'Show mine' : 'Show improved'}
          </Button>
        )}
      </div>
      <div
        aria-label={showImproved ? 'Improved version' : label}
        className={cn(
          'min-h-64 w-full whitespace-pre-wrap rounded-lg border p-3 text-base leading-relaxed md:min-h-80',
          showImproved ? 'border-primary/30 bg-primary/5' : 'bg-muted/40',
        )}
      >
        {showImproved ? improved : text ? parts : <span className="text-muted-foreground">No response</span>}
      </div>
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
