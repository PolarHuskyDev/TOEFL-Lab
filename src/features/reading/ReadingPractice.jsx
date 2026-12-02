import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ChevronsRight, Flag } from 'lucide-react'
import { useConfirm } from '@/components/confirm-context'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { buildModule, isAnswered, pageQuestions } from './model'
import { CompleteWords } from './CompleteWords'
import { PassageView } from './PassageView'
import { QuestionView } from './QuestionView'
import { TranslationPanel } from './Translate'

export function ReadingPractice({ test, session, onChange, onFinish }) {
  const moduleIndex = session.module
  const { pages, questions } = buildModule(test.modules[moduleIndex])
  const page = pages[session.page] ?? pages[0]
  const answers = session.answers[moduleIndex]
  const isLastModule = moduleIndex === test.modules.length - 1
  const isLastPage = session.page === pages.length - 1
  const current = pageQuestions(page)
  // Blank to focus after tapping it in the question strip.
  const [focus, setFocus] = useState(null)
  const mainRef = useRef(null)
  const confirm = useConfirm()

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
  }, [session.page, moduleIndex])

  function setAnswer(index, value) {
    onChange((s) => {
      const all = s.answers.map((a) => [...a])
      all[s.module][index] = value
      return { answers: all }
    })
  }

  function goToPage(index) {
    onChange({ page: index })
  }

  function unansweredCount() {
    return answers.filter((a) => !isAnswered(a)).length
  }

  async function nextModule() {
    const missing = unansweredCount()
    const ok = await confirm({
      title: `Go to Module ${moduleIndex + 2}?`,
      description: (
        <>
          You won't be able to return to Module {moduleIndex + 1}.
          {missing > 0 && (
            <span className="mt-2 block font-medium text-destructive">
              You have {missing} unanswered question{missing === 1 ? '' : 's'}.
            </span>
          )}
        </>
      ),
      confirmText: 'Continue',
    })
    if (!ok) return
    onChange((s) => ({ module: s.module + 1, page: 0 }))
  }

  async function finish() {
    const missing = unansweredCount()
    if (missing > 0) {
      const ok = await confirm({
        title: 'Finish anyway?',
        description: `You have ${missing} unanswered question${missing === 1 ? '' : 's'}.`,
        confirmText: 'Finish',
      })
      if (!ok) return
    }
    onFinish()
  }

  return (
    <>
      <QuestionStrip
        key={moduleIndex}
        questions={questions}
        answers={answers}
        current={current}
        onSelect={(i) => {
          goToPage(questions[i].page)
          setFocus(questions[i].type === 'blank' ? i : null)
        }}
      />

      <main ref={mainRef} className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4 md:p-6">
        {page.type === 'complete-words' ? (
          <section className="mx-auto flex w-full max-w-3xl flex-col gap-3">
            <div>
              <p className="text-sm text-muted-foreground">
                Questions {page.start + 1}–{page.start + page.count}
              </p>
              <h2 className="text-lg font-semibold">Fill in the missing letters in the paragraph</h2>
            </div>
            <CompleteWords
              text={page.item.text}
              start={page.start}
              answers={answers}
              onAnswer={setAnswer}
              focus={focus}
            />
          </section>
        ) : (
          <section className="flex flex-col gap-3 md:min-h-0 md:flex-1">
            <div>
              <p className="text-sm text-muted-foreground">
                Question {page.index + 1} of {questions.length}
              </p>
              <h2 className="text-lg font-semibold">{page.item.heading}</h2>
            </div>
            {/* Desktop: passage and question side by side, each scrolling on its own (like the real test). */}
            <div className="grid gap-4 md:min-h-0 md:flex-1 md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] md:gap-6">
              <div className="max-h-[42dvh] overflow-y-auto rounded-lg border bg-card p-4 md:max-h-none">
                <PassageView item={page.item} />
              </div>
              <div className="md:overflow-y-auto md:pr-1">
                <QuestionView
                  question={page.question}
                  value={answers[page.index]}
                  onSelect={(option) => setAnswer(page.index, option)}
                />
              </div>
            </div>
          </section>
        )}
      </main>

      <TranslationPanel />

      <footer className="grid grid-cols-3 gap-2 border-t p-3 md:flex md:justify-end md:*:min-w-36">
        <Button variant="outline" size="lg" className="md:mr-auto" onClick={() => goToPage(session.page - 1)} disabled={session.page === 0}>
          <ChevronLeft data-icon="inline-start" />
          Back
        </Button>
        <Button variant="secondary" size="lg" onClick={() => goToPage(session.page + 1)} disabled={isLastPage}>
          Next
          <ChevronRight data-icon="inline-end" />
        </Button>
        {isLastModule ? (
          <Button size="lg" onClick={finish}>
            <Flag data-icon="inline-start" />
            Finish
          </Button>
        ) : (
          <Button size="lg" variant={isLastPage ? 'default' : 'outline'} onClick={nextModule}>
            <ChevronsRight data-icon="inline-start" />
            Module {moduleIndex + 2}
          </Button>
        )}
      </footer>
    </>
  )
}

function QuestionStrip({ questions, answers, current, onSelect }) {
  const refs = useRef([])
  const first = current[0]

  useEffect(() => {
    refs.current[first]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [first])

  return (
    <div className="flex shrink-0 gap-2 overflow-x-auto border-b px-4 py-3">
      {questions.map((q, i) => {
        const answered = isAnswered(answers[i])
        return (
          <button
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Question ${i + 1}${answered ? ', answered' : ''}`}
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-full border text-xs tabular-nums',
              answered && 'bg-muted font-semibold',
              current.includes(i) && 'border-primary ring-2 ring-primary/30',
            )}
          >
            {i + 1}
          </button>
        )
      })}
    </div>
  )
}
