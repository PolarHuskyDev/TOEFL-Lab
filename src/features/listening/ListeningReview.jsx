import { useState } from 'react'
import { Check, Pencil, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BandBreakdown } from '@/components/band-breakdown'
import { BAND_NOTE, bandChain, getBand } from '@/lib/toefl'
import { formatDuration } from '@/lib/time'
import { cn } from '@/lib/utils'
import { OPTIONS, getScore, getSectionScore, isFullyGraded, missingKeys } from './score'

/**
 * Results of a listening attempt. Correct answers are saved per video: the first time you pick them
 * here, later attempts of the same video are graded automatically and show read-only results.
 * Only questions with no saved answer ask for one; "Edit answer key" unlocks all of them.
 */
export function ListeningReview({ session, onSetKey, onResume, onDone }) {
  const [editing, setEditing] = useState(false)
  // Questions with no saved answer when the screen opened keep their picker until you leave,
  // so a mistap on the last one can be fixed without "Edit answer key".
  const [grading] = useState(() => session.sections.map((s) => new Set(missingKeys(s))))
  const { total, graded, correct } = getScore(session)
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0
  const complete = isFullyGraded(session)
  const band = complete ? getBand('listening', { correct, total }) : null
  const missing = session.sections.reduce((n, s) => n + missingKeys(s).length, 0)

  const multiple = session.sections.length > 1

  return (
    <>
      <main className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-muted-foreground">Score</p>
            <p className="text-4xl font-semibold tabular-nums">
              {correct}/{total}
            </p>
            <p className="text-sm text-muted-foreground">{complete ? `${percent}%` : `${graded} of ${total} graded`}</p>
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
            <p className="text-sm text-muted-foreground">{band ? 'TOEFL estimate' : 'Grade all questions'}</p>
          </div>
          {session.elapsedMs > 0 && (
            <div className="col-span-2 flex items-baseline justify-between rounded-lg border px-4 py-3">
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="text-2xl font-semibold tabular-nums">{formatDuration(session.elapsedMs)}</p>
            </div>
          )}
        </div>
        {band && (
          <BandBreakdown chainLabel="Score → 0–30 → band" chain={bandChain({ correct, total }, band)} note={BAND_NOTE} className="-mt-2" />
        )}

        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            {editing
              ? 'Changes apply to every attempt of this video.'
              : missing > 0
                ? `Tap the correct answer for ${missing === total ? 'each question' : `the ${missing} new question${missing === 1 ? '' : 's'}`}. It’s saved for your next attempts.`
                : 'Graded with your saved answer key.'}
          </p>
          {editing ? (
            <Button size="sm" onClick={() => setEditing(false)}>
              <Check data-icon="inline-start" />
              Done
            </Button>
          ) : (
            graded > 0 && (
              <Button size="sm" variant="outline" className="shrink-0" onClick={() => setEditing(true)}>
                <Pencil data-icon="inline-start" />
                Edit answer key
              </Button>
            )
          )}
        </div>

        {session.sections.map((section, sectionIndex) => (
          <SectionAnswers
            key={sectionIndex}
            section={section}
            title={multiple ? `Section ${sectionIndex + 1}` : null}
            editing={editing}
            grading={grading[sectionIndex] ?? new Set()}
            onSetKey={(i, option) => onSetKey(sectionIndex, i, option)}
          />
        ))}
      </main>

      <footer className="grid grid-cols-2 gap-2 border-t p-3 md:flex md:justify-end md:*:min-w-36">
        <Button variant="outline" size="lg" className="md:mr-auto" onClick={onResume}>
          Keep practicing
        </Button>
        <Button size="lg" onClick={onDone}>
          Done
        </Button>
      </footer>
    </>
  )
}

function SectionAnswers({ section, title, editing, grading, onSetKey }) {
  const { total, graded, correct } = getSectionScore(section)

  return (
    <section className="flex flex-col gap-2">
      {title && (
        <div className="flex items-baseline justify-between pt-2">
          <h2 className="text-sm font-medium">{title}</h2>
          <span className="text-sm tabular-nums text-muted-foreground">
            {graded > 0 ? `${correct}/${total}` : `${total} question${total === 1 ? '' : 's'}`}
          </span>
        </div>
      )}
      <ol className="flex flex-col gap-2">
        {section.answers.map((answer, i) => {
          const key = section.key[i] ?? null
          const isCorrect = key && answer === key
          // Pick the key only where it is (or was, on opening) missing, or for every question while editing.
          const picking = editing || !key || grading.has(i)
          return (
            <li
              key={i}
              className={cn(
                'flex min-h-12 items-center gap-3 rounded-lg border p-2',
                key && (isCorrect ? 'border-green-600/40 bg-green-600/10' : 'border-destructive/40 bg-destructive/10'),
              )}
            >
              <span className="w-6 text-right text-sm tabular-nums text-muted-foreground">{i + 1}.</span>
              <div className="flex w-12 items-center gap-1">
                <span className="text-lg font-semibold">{answer ?? '–'}</span>
                {key && (isCorrect ? <Check className="size-4 text-green-600" /> : <X className="size-4 text-destructive" />)}
              </div>
              {picking ? (
                <div className="ml-auto flex gap-1" role="group" aria-label={`Correct answer for question ${i + 1}`}>
                  {OPTIONS.map((option) => (
                    <Button
                      key={option}
                      size="icon"
                      variant={key === option ? 'default' : 'outline'}
                      aria-pressed={key === option}
                      onClick={() => onSetKey(i, option)}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              ) : (
                !isCorrect && (
                  <span className="ml-auto pr-2 text-sm text-muted-foreground">
                    Correct: <span className="text-lg font-semibold text-green-700 dark:text-green-400">{key}</span>
                  </span>
                )
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
