import { useState } from 'react'
import { Pencil } from 'lucide-react'
import { BandBreakdown } from '@/components/band-breakdown'
import { Button } from '@/components/ui/button'
import { formatDuration } from '@/lib/time'
import { cn } from '@/lib/utils'
import { getWritingFeedback } from '@/data/writing/feedback'
import { SentenceResult } from './BuildSentence'
import { AnnotatedResponse, ExportAttempt, FeedbackSummary, TaskFeedback } from './Feedback'
import { locateIssues } from './annotate'
import { DiscussionPrompt, EmailHeader, EmailPrompt, ResponseBox } from './WritingTasks'
import {
  DISCUSSION_LIMIT_MS,
  DISCUSSION_MIN_WORDS,
  EMAIL_LIMIT_MS,
  DISCUSSION_RUBRIC,
  EMAIL_RUBRIC,
  WRITING_BAND_NOTE,
  exportAttempt,
  getSentenceScore,
  getWritingBand,
  isSentenceCorrect,
  wordCount,
} from './model'

export function WritingReview({ test, session, onRate, onRetry, onDone }) {
  const { correct, total } = getSentenceScore(test, session)
  const feedback = getWritingFeedback(session.id)
  const band = getWritingBand(test, session, feedback)

  return (
    <>
      <main className="flex flex-1 flex-col gap-6 overflow-y-auto p-4 md:p-6">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-muted-foreground">Score</p>
            <p className="text-4xl font-semibold tabular-nums">{band ? `${band.points}/${band.max}` : '–'}</p>
            <p className="text-sm text-muted-foreground">
              {band ? `${Math.round(band.fraction * 100)}%` : 'Rate both tasks below'}
            </p>
          </div>
          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-muted-foreground">Band · CEFR</p>
            <p className="text-4xl font-semibold tabular-nums">
              {band ? (
                <>
                  {band.band.toFixed(1)} <span className="text-primary">{band.cefr}</span>
                </>
              ) : (
                '–'
              )}
            </p>
            <p className="text-sm text-muted-foreground">TOEFL estimate</p>
          </div>
          {session.elapsedMs > 0 && (
            <div className="col-span-2 flex items-baseline justify-between rounded-lg border px-4 py-3">
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="text-2xl font-semibold tabular-nums">{formatDuration(session.elapsedMs)}</p>
            </div>
          )}
        </div>
        {band && (
          <BandBreakdown
            rows={band.parts.map((p) => ({
              label: `${p.label} (${SOURCE[p.source]})`,
              value: `${p.score}/${p.max} = ${Math.round((p.score / p.max) * 100)}%`,
            }))}
            chainLabel={`Total ${band.points}/${band.max} → 1 + 5 × % → band`}
            chain={[`${Math.round(band.fraction * 100)}%`, band.raw.toFixed(2), band.band.toFixed(1)]}
            note={WRITING_BAND_NOTE}
          />
        )}

        {feedback?.summary && <FeedbackSummary summary={feedback.summary} />}

        <section className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <h2 className="font-semibold">Build a Sentence</h2>
            <span className="text-sm tabular-nums text-muted-foreground">
              {correct}/{total}
            </span>
          </div>
          {test.sentences.map((sentence, i) => (
            <SentenceResult
              key={i}
              index={i}
              sentence={sentence}
              picks={session.sentences[i]}
              correct={isSentenceCorrect(sentence, session.sentences[i])}
              comment={feedback?.sentences?.[i]}
            />
          ))}
        </section>

        <TaskReview
          title="Write an email"
          prompt={<EmailPrompt email={test.email} />}
          text={session.email}
          timeMs={session.taskMs?.email}
          limitMs={EMAIL_LIMIT_MS}
          rating={session.ratings?.email}
          onRate={(value) => onRate('email', value)}
          feedback={feedback?.email}
          rubric={EMAIL_RUBRIC}
          checklist={test.email.bullets}
        >
          <EmailHeader email={test.email} />
        </TaskReview>

        <TaskReview
          title="Academic discussion"
          prompt={<DiscussionPrompt discussion={test.discussion} />}
          text={session.discussion}
          timeMs={session.taskMs?.discussion}
          limitMs={DISCUSSION_LIMIT_MS}
          minWords={DISCUSSION_MIN_WORDS}
          rating={session.ratings?.discussion}
          onRate={(value) => onRate('discussion', value)}
          feedback={feedback?.discussion}
          rubric={DISCUSSION_RUBRIC}
          checklist={[
            'States a clear opinion on the professor’s question.',
            'Supports it with reasons, examples or details.',
            'Adds a new idea instead of repeating the other students.',
            `Has at least ${DISCUSSION_MIN_WORDS} words.`,
          ]}
        />

        <ExportAttempt text={exportAttempt(test, session)} />
      </main>

      <footer className="grid grid-cols-2 gap-2 border-t p-3 md:flex md:justify-end md:*:min-w-36">
        <Button variant="outline" size="lg" className="md:mr-auto" onClick={onRetry}>
          Try again
        </Button>
        <Button size="lg" onClick={onDone}>
          Done
        </Button>
      </footer>
    </>
  )
}

const SOURCE = { auto: 'auto-checked', own: 'your rating', evaluator: 'evaluator' }

function TaskReview({ title, prompt, text, timeMs, limitMs, minWords, rating, onRate, checklist, feedback, rubric, children }) {
  const words = wordCount(text)
  const { placed, rest } = locateIssues(text, feedback?.issues)
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-semibold">{title}</h2>
        <span className="text-sm tabular-nums text-muted-foreground">
          {words} word{words === 1 ? '' : 's'}
          {timeMs > 0 && (
            <span className={cn(timeMs > limitMs && 'text-destructive')}>
              {' · '}
              {formatDuration(timeMs)} / {formatDuration(limitMs)}
            </span>
          )}
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-2 md:items-start md:gap-4">
        <details className="rounded-lg border md:open:max-h-[70dvh] md:open:overflow-y-auto" open>
          <summary className="cursor-pointer p-3 text-sm text-muted-foreground">Task</summary>
          <div className="p-3 pt-0">{prompt}</div>
        </details>
        <div className="flex flex-col gap-2">
          {children}
          {feedback ? (
            <AnnotatedResponse text={text} placed={placed} improved={feedback.improved} label={`Your ${title.toLowerCase()}`} />
          ) : (
            <ResponseBox label={`Your ${title.toLowerCase()}`} value={text} readOnly minWords={minWords} />
          )}
        </div>
      </div>

      {feedback && <TaskFeedback feedback={feedback} issues={rest} />}

      <div className="flex flex-col gap-3 rounded-lg border p-3">
        <div>
          <p className="text-sm font-medium">Check your response</p>
          <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <TaskRating title={title} rating={rating} onRate={onRate} evaluatorScore={feedback?.score} rubric={rubric} />
      </div>
    </section>
  )
}

/**
 * The 0–5 picker shows until the task has a score (yours or the evaluator's); after that only the
 * score is shown, with Edit to change it.
 */
function TaskRating({ title, rating, onRate, evaluatorScore, rubric }) {
  const [editing, setEditing] = useState(false)
  const score = rating ?? evaluatorScore
  const evaluated = score != null
  const picking = editing || !evaluated

  function pick(value) {
    onRate(rating === value ? null : value)
    setEditing(false)
  }

  return (
    <div className="flex flex-col gap-2">
      {picking ? (
        <>
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium">Rate it (ETS 0–5 scale)</p>
            {editing && (
              <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            )}
          </div>
          <div className="flex gap-1.5" role="radiogroup" aria-label={`Rating for ${title}`}>
            {[0, 1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={rating === value}
                onClick={() => pick(value)}
                className={cn(
                  'flex size-10 items-center justify-center rounded-md border text-sm font-semibold tabular-nums transition-colors hover:bg-accent',
                  rating === value && 'border-primary bg-primary text-primary-foreground hover:bg-primary',
                )}
              >
                {value}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            {rating == null
              ? evaluatorScore != null
                ? `Using the evaluator’s score (${evaluatorScore}) until you rate it.`
                : 'Pick a score using the guide below.'
              : rubric.find((r) => r.score === rating).text}
          </p>
        </>
      ) : (
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-semibold tabular-nums text-primary-foreground">
            {score}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{rating != null ? 'Your rating' : 'Evaluator’s score'} · {score}/5</p>
            <p className="text-xs text-muted-foreground">{rubric.find((r) => r.score === score).text}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
            <Pencil data-icon="inline-start" />
            Edit
          </Button>
        </div>
      )}
      <details>
        <summary className="cursor-pointer text-xs text-muted-foreground">ETS scoring guide</summary>
        <ul className="mt-2 flex flex-col gap-1 text-xs">
          {rubric.map((r) => (
            <li key={r.score}>
              <span className="font-semibold tabular-nums">{r.score}</span> — {r.text}
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}
