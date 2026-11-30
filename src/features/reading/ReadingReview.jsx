import { Check, ChevronDown, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { OPTIONS, buildModule, getModuleScore, getScore, isAnswered, isCorrect } from './model'
import { CompleteWords } from './CompleteWords'
import { PassageView } from './PassageView'
import { QuestionView } from './QuestionView'

export function ReadingReview({ test, session, onRetry, onDone }) {
  const { total, correct } = getScore(test, session)
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0

  return (
    <>
      <main className="flex flex-1 flex-col gap-6 overflow-y-auto p-4">
        <div className="rounded-lg border p-4 text-center">
          <p className="text-sm text-muted-foreground">Score</p>
          <p className="text-4xl font-semibold tabular-nums">
            {correct}/{total}
          </p>
          <p className="text-sm text-muted-foreground">{percent}%</p>
        </div>

        {test.modules.map((module, m) => (
          <ModuleReview key={m} test={test} session={session} moduleIndex={m} />
        ))}
      </main>

      <footer className="grid grid-cols-2 gap-2 border-t p-3">
        <Button variant="outline" size="lg" onClick={onRetry}>
          Try again
        </Button>
        <Button size="lg" onClick={onDone}>
          Done
        </Button>
      </footer>
    </>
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
            <p className="pb-1 text-sm text-muted-foreground">
              Questions {page.start + 1}–{page.start + page.count} · Complete the words
            </p>
            <CompleteWords text={page.item.text} start={page.start} answers={answers} review />
          </div>
        ) : (
          <ChoiceReview key={p} page={page} question={questions[page.index]} value={answers[page.index]} />
        ),
      )}
    </section>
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
      <div className="flex flex-col gap-3 p-3">
        <details className="rounded-md border">
          <summary className="cursor-pointer p-2 text-sm text-muted-foreground">{page.item.heading} · show text</summary>
          <div className="p-3 pt-0">
            <PassageView item={page.item} />
          </div>
        </details>
        <QuestionView question={page.question} value={OPTIONS.includes(value) ? value : null} review />
      </div>
    </details>
  )
}
