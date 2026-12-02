import { Check, ChevronDown, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BandBreakdown } from '@/components/band-breakdown'
import { BAND_NOTE, bandChain } from '@/lib/toefl'
import { formatDuration } from '@/lib/time'
import { cn } from '@/lib/utils'
import { OPTIONS, buildModule, getBand, getLookedUpWords, getModuleScore, getScore, isAnswered, isCorrect, pageQuestions } from './model'
import { CompleteWords } from './CompleteWords'
import { PassageView } from './PassageView'
import { QuestionView } from './QuestionView'
import { TranslationPanel } from './Translate'

export function ReadingReview({ test, session, onRetry, onDone }) {
  const { total, correct } = getScore(test, session)
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0
  const lookedUp = getLookedUpWords(session)
  const band = getBand({ correct, total })

  return (
    <>
      <main className="flex flex-1 flex-col gap-6 overflow-y-auto p-4 md:p-6">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-muted-foreground">Score</p>
            <p className="text-4xl font-semibold tabular-nums">
              {correct}/{total}
            </p>
            <p className="text-sm text-muted-foreground">{percent}%</p>
          </div>
          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-muted-foreground">Band · CEFR</p>
            <p className="text-4xl font-semibold tabular-nums">
              {band.band.toFixed(1)} <span className="text-primary">{band.cefr}</span>
            </p>
            <p className="text-sm text-muted-foreground">TOEFL estimate</p>
          </div>
          {session.elapsedMs > 0 && (
            <div className="col-span-2 flex items-baseline justify-between rounded-lg border px-4 py-3">
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="text-2xl font-semibold tabular-nums">{formatDuration(session.elapsedMs)}</p>
            </div>
          )}
          <div className="col-span-2 flex items-baseline justify-between rounded-lg border px-4 py-3">
            <p className="text-sm text-muted-foreground">Words looked up</p>
            <p className="text-sm text-muted-foreground">
              <span className="text-2xl font-semibold tabular-nums text-foreground">{lookedUp.length}</span>
              {' · '}
              {session.lookups?.length ?? 0} lookup{session.lookups?.length === 1 ? '' : 's'}
            </p>
          </div>
        </div>
        <BandBreakdown chainLabel="Score → 0–30 → band" chain={bandChain({ correct, total }, band)} note={BAND_NOTE} />

        {lookedUp.length > 0 && <LookedUpWords words={lookedUp} glossary={test.glossary} />}

        {test.modules.map((module, m) => (
          <ModuleReview key={m} test={test} session={session} moduleIndex={m} />
        ))}
      </main>

      <TranslationPanel />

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

/** Vocabulary list: words translated during the practice, in the order they were first looked up. */
function LookedUpWords({ words, glossary }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-semibold">Words looked up</h2>
      <ul className="divide-y rounded-lg border">
        {words.map(({ word, count }) => (
          <li key={word} className="flex items-baseline gap-3 px-3 py-2 text-sm">
            <span className="font-semibold">{word}</span>
            <span className="min-w-0 flex-1 text-muted-foreground">{glossary?.[word] ?? '—'}</span>
            {count > 1 && <span className="shrink-0 tabular-nums text-muted-foreground">×{count}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

function ModuleReview({ test, session, moduleIndex }) {
  const { pages, questions } = buildModule(test.modules[moduleIndex])
  const answers = session.answers[moduleIndex] ?? []
  const score = getModuleScore(test, session, moduleIndex)

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <h2 className="font-semibold">Module {moduleIndex + 1}</h2>
        <span className="text-sm tabular-nums text-muted-foreground">
          {score.correct}/{score.total}
        </span>
      </div>

      {pages.map((page, p) =>
        page.type === 'complete-words' ? (
          <div key={p} className="rounded-lg border p-3">
            <div className="flex items-baseline justify-between gap-2 pb-1 text-sm text-muted-foreground">
              <span>
                Questions {page.start + 1}–{page.start + page.count} · Complete the words
              </span>
              <PageScore page={page} questions={questions} answers={answers} />
            </div>
            <CompleteWords text={page.item.text} start={page.start} answers={answers} review />
          </div>
        ) : (
          <ChoiceReview key={p} page={page} question={questions[page.index]} value={answers[page.index]} />
        ),
      )}
    </section>
  )
}

/** Score of a single page, e.g. a complete-words section: "8/10". */
function PageScore({ page, questions, answers }) {
  const indexes = pageQuestions(page)
  const correct = indexes.filter((i) => isCorrect(questions[i], answers[i])).length
  return (
    <span className="shrink-0 font-semibold tabular-nums text-foreground">
      {correct}/{indexes.length}
    </span>
  )
}

function ChoiceReview({ page, question, value }) {
  const correct = isCorrect(question, value)
  const answered = isAnswered(value)

  return (
    <details className="group rounded-lg border">
      <summary
        className={cn(
          'flex cursor-pointer list-none items-center gap-3 rounded-lg p-3 [&::-webkit-details-marker]:hidden',
          correct ? 'bg-green-600/10' : 'bg-destructive/10',
        )}
      >
        <span className="w-6 shrink-0 text-right text-sm tabular-nums text-muted-foreground">{page.index + 1}.</span>
        <span className="min-w-0 flex-1 truncate text-sm">{question.prompt}</span>
        <span className="flex shrink-0 items-center gap-1 text-sm font-semibold">
          {answered ? value : '–'}
          {correct ? <Check className="size-4 text-green-600" /> : <X className="size-4 text-destructive" />}
          {!correct && <span className="text-green-700 dark:text-green-400">{question.answer}</span>}
        </span>
        <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="flex flex-col gap-3 p-3 md:grid md:grid-cols-2 md:items-start md:gap-4">
        {/* Desktop: the text is always visible next to the question. */}
        <div className="hidden max-h-[70dvh] overflow-y-auto rounded-md border p-3 md:block">
          <p className="pb-2 text-sm text-muted-foreground">
            {page.item.heading}
            {page.question.evidence?.length > 0 && ' · answer highlighted'}
          </p>
          <PassageView item={page.item} highlight={page.question.evidence} />
        </div>
        {/* Phone: the text is collapsed to save space. */}
        <details className="rounded-md border md:hidden">
          <summary className="cursor-pointer p-2 text-sm text-muted-foreground">
            {page.item.heading} · show text
            {page.question.evidence?.length > 0 && ' · answer highlighted'}
          </summary>
          <div className="p-3 pt-0">
            <PassageView item={page.item} highlight={page.question.evidence} />
          </div>
        </details>
        <QuestionView question={page.question} value={OPTIONS.includes(value) ? value : null} review />
      </div>
    </details>
  )
}
