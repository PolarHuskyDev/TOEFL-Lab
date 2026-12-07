import { useState } from 'react'
import { Check, Pencil } from 'lucide-react'
import { BandBreakdown } from '@/components/band-breakdown'
import { Button } from '@/components/ui/button'
import { bandChain } from '@/lib/toefl'
import { cn } from '@/lib/utils'
import { PARTS } from './parts'
import { INTERVIEW_CHECKLIST, RUBRICS, SCORERS, SPEAKING_BAND_NOTE, getSpeakingScore, partScores } from './score'

/** Score and band cards at the top of the review. */
export function ScoreSummary({ session }) {
  const score = getSpeakingScore(session)
  const { band } = score

  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border p-4 text-center">
          <p className="text-sm text-muted-foreground">Score</p>
          <p className="text-4xl font-semibold tabular-nums">
            {score.scored > 0 ? `${score.points}/${score.max}` : '–'}
          </p>
          <p className="text-sm text-muted-foreground tabular-nums">
            {score.complete
              ? `${Math.round((score.points / score.max) * 100)}%`
              : `${score.scored} of ${score.items} items scored`}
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
          <p className="text-sm text-muted-foreground">{band ? 'TOEFL estimate' : 'Score every item below'}</p>
        </div>
      </div>
      {band && (
        <BandBreakdown
          className="-mt-2"
          rows={PARTS.map((part) => {
            const points = partScores(session, part).reduce((sum, s) => sum + s, 0)
            return { label: part.label, value: `${points}/${part.items * 5}` }
          })}
          chainLabel="Score → 0–30 → band"
          chain={bandChain({ correct: score.points, total: score.max }, band)}
          note={SPEAKING_BAND_NOTE}
        />
      )}
    </>
  )
}

/**
 * Rate each of the 11 items with the ETS 0–5 guide, listening to the recordings above.
 * Once every item is scored the pickers are hidden; Edit evaluation brings them back.
 */
export function ItemScoring({ session, onScore, onScorer }) {
  const scorer = session.scoredBy ?? 'me'
  const { complete } = getSpeakingScore(session)
  const [editing, setEditing] = useState(false)
  const locked = complete && !editing

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold">Evaluation</h2>
          <p className="text-sm text-muted-foreground">
            {locked
              ? `Scored by ${SCORERS.find((s) => s.id === scorer).label.toLowerCase()}.`
              : 'Score each item from 0 to 5 while you listen.'}
          </p>
        </div>
        {locked ? (
          <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
            <Pencil data-icon="inline-start" />
            Edit evaluation
          </Button>
        ) : (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">Scored by</span>
            <div role="radiogroup" aria-label="Scored by" className="flex rounded-lg border p-0.5">
              {SCORERS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={scorer === s.id}
                  onClick={() => onScorer(s.id)}
                  className={cn(
                    'rounded-md px-3 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                    scorer === s.id && 'bg-muted text-foreground',
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
            {editing && (
              <Button size="sm" disabled={!complete} onClick={() => setEditing(false)}>
                <Check data-icon="inline-start" />
                Done
              </Button>
            )}
          </div>
        )}
      </div>

      {PARTS.map((part) =>
        locked ? (
          <PartResult key={part.id} session={session} part={part} />
        ) : (
          <PartScoring key={part.id} session={session} part={part} onScore={onScore} />
        ),
      )}
    </section>
  )
}

function PartScoring({ session, part, onScore }) {
  const scores = partScores(session, part)
  const rubric = RUBRICS[part.id]
  const points = scores.reduce((sum, s) => sum + (s ?? 0), 0)
  // The last item scored, to show what its score means.
  const [last, setLast] = useState(null)
  const lastScore = last != null ? scores[last] : null

  function rate(index, value) {
    const next = scores[index] === value ? null : value
    onScore(part.id, index, next)
    setLast(next == null ? null : index)
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border p-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-medium">{part.label}</h3>
        <span className="text-sm tabular-nums text-muted-foreground">
          {points}/{part.items * 5}
        </span>
      </div>

      {part.id === 'interview' && (
        <ul className="list-disc pl-5 text-sm text-muted-foreground">
          {INTERVIEW_CHECKLIST.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      <ul className="flex flex-col gap-1.5">
        {scores.map((value, i) => (
          <li key={i} className="flex items-center gap-3">
            <span className="w-7 shrink-0 text-sm font-medium tabular-nums text-muted-foreground">
              {part.prefix}
              {i + 1}
            </span>
            <div
              role="radiogroup"
              aria-label={`Score for ${part.label} item ${i + 1}`}
              className="flex flex-wrap gap-1.5"
            >
              {[0, 1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  type="button"
                  role="radio"
                  aria-checked={value === score}
                  title={rubric.find((r) => r.score === score).text}
                  onClick={() => rate(i, score)}
                  className={cn(
                    'flex size-9 items-center justify-center rounded-md border text-sm font-semibold tabular-nums transition-colors hover:bg-accent',
                    value === score && 'border-primary bg-primary text-primary-foreground hover:bg-primary',
                  )}
                >
                  {score}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <p className="min-h-8 text-xs text-muted-foreground" aria-live="polite">
        {lastScore != null ? (
          <>
            <span className="font-semibold text-foreground">
              {part.prefix}
              {last + 1} · {lastScore}
            </span>{' '}
            — {rubric.find((r) => r.score === lastScore).text}
          </>
        ) : (
          'Pick a score to see what it means, or open the guide below.'
        )}
      </p>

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

/** Read-only scores of one part, shown once the evaluation is complete. */
function PartResult({ session, part }) {
  const scores = partScores(session, part)
  const rubric = RUBRICS[part.id]
  const points = scores.reduce((sum, s) => sum + (s ?? 0), 0)

  return (
    <div className="flex flex-col gap-3 rounded-lg border p-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-medium">{part.label}</h3>
        <span className="text-sm tabular-nums text-muted-foreground">
          {points}/{part.items * 5}
        </span>
      </div>
      <ul className="flex flex-col gap-1.5">
        {scores.map((value, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="w-7 shrink-0 pt-1 text-sm font-medium tabular-nums text-muted-foreground">
              {part.prefix}
              {i + 1}
            </span>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-semibold tabular-nums text-primary-foreground">
              {value}
            </span>
            <span className="min-w-0 pt-1 text-xs text-muted-foreground">
              {rubric.find((r) => r.score === value).text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
