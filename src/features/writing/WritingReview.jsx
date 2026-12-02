import { Button } from '@/components/ui/button'
import { formatDuration } from '@/lib/time'
import { cn } from '@/lib/utils'
import { SentenceResult } from './BuildSentence'
import { DiscussionPrompt, EmailHeader, EmailPrompt, ResponseBox } from './WritingTasks'
import {
  DISCUSSION_LIMIT_MS,
  DISCUSSION_MIN_WORDS,
  EMAIL_LIMIT_MS,
  RUBRIC,
  WRITING_BAND_NOTE,
  getSentenceScore,
  getWritingBand,
  isSentenceCorrect,
  wordCount,
} from './model'

export function WritingReview({ test, session, onRate, onRetry, onDone }) {
  const { correct, total } = getSentenceScore(test, session)
  const band = getWritingBand(test, session)

  return (
    <>
      <main className="flex flex-1 flex-col gap-6 overflow-y-auto p-4 md:p-6">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-muted-foreground">Build a Sentence</p>
            <p className="text-4xl font-semibold tabular-nums">
              {correct}/{total}
            </p>
            <p className="text-sm text-muted-foreground">{Math.round((correct / total) * 100)}%</p>
          </div>
          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-muted-foreground">Band · CEFR</p>
            {band ? (
              <p className="text-4xl font-semibold tabular-nums">
                {band.band.toFixed(1)} <span className="text-primary">{band.cefr}</span>
              </p>
            ) : (
              <p className="text-4xl font-semibold text-muted-foreground">–</p>
            )}
            <p className="text-sm text-muted-foreground">{band ? 'Rough estimate' : 'Rate both tasks below'}</p>
          </div>
          {session.elapsedMs > 0 && (
            <div className="col-span-2 flex items-baseline justify-between rounded-lg border px-4 py-3">
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="text-2xl font-semibold tabular-nums">{formatDuration(session.elapsedMs)}</p>
            </div>
          )}
        </div>
        <p className="-mt-4 text-xs text-muted-foreground">{WRITING_BAND_NOTE}</p>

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
          checklist={[
            'States a clear opinion on the professor’s question.',
            'Supports it with reasons, examples or details.',
            'Adds a new idea instead of repeating the other students.',
            `Has at least ${DISCUSSION_MIN_WORDS} words.`,
          ]}
        />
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

function TaskReview({ title, prompt, text, timeMs, limitMs, minWords, rating, onRate, checklist, children }) {
  const words = wordCount(text)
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
          <ResponseBox label={`Your ${title.toLowerCase()}`} value={text} readOnly minWords={minWords} />
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-lg border p-3">
        <div>
          <p className="text-sm font-medium">Check your response</p>
          <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">Rate it (ETS 0–5 scale)</p>
          <div className="flex gap-1.5" role="radiogroup" aria-label={`Rating for ${title}`}>
            {[0, 1, 2, 3, 4, 5].map((score) => (
              <button
                key={score}
                type="button"
                role="radio"
                aria-checked={rating === score}
                onClick={() => onRate(rating === score ? null : score)}
                className={cn(
                  'flex size-10 items-center justify-center rounded-md border text-sm font-semibold tabular-nums transition-colors hover:bg-accent',
                  rating === score && 'border-primary bg-primary text-primary-foreground hover:bg-primary',
                )}
              >
                {score}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            {rating == null ? 'Pick a score using the guide below.' : RUBRIC.find((r) => r.score === rating).text}
          </p>
          <details>
            <summary className="cursor-pointer text-xs text-muted-foreground">Scoring guide</summary>
            <ul className="mt-2 flex flex-col gap-1 text-xs">
              {RUBRIC.map((r) => (
                <li key={r.score}>
                  <span className="font-semibold tabular-nums">{r.score}</span> — {r.text}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  )
}
