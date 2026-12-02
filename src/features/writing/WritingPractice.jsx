import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Flag } from 'lucide-react'
import { useConfirm } from '@/components/confirm-context'
import { ExamTimer } from '@/components/exam-timer'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { BuildSentence } from './BuildSentence'
import { DiscussionPrompt, EmailHeader, EmailPrompt, ResponseBox } from './WritingTasks'
import {
  DISCUSSION_LIMIT_MS,
  DISCUSSION_MIN_WORDS,
  DISCUSSION_PAGE,
  EMAIL_LIMIT_MS,
  EMAIL_PAGE,
  PAGE_COUNT,
  isPageAnswered,
} from './model'

export function WritingPractice({ test, session, onChange, onFinish }) {
  const page = Math.min(session.page, PAGE_COUNT - 1)
  const mainRef = useRef(null)
  const confirm = useConfirm()

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
  }, [page])

  function goToPage(index) {
    onChange({ page: index })
  }

  function addTaskTime(task, ms) {
    onChange((s) => ({ taskMs: { ...s.taskMs, [task]: (s.taskMs?.[task] ?? 0) + ms } }))
  }

  async function finish() {
    const missing = Array.from({ length: PAGE_COUNT }, (_, i) => i).filter((i) => !isPageAnswered(session, i)).length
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

  let content
  if (page === EMAIL_PAGE) {
    content = (
      <TaskPage
        heading="Write an email"
        number={EMAIL_PAGE + 1}
        timer={
          <ExamTimer
            key="email"
            elapsedMs={session.taskMs?.email ?? 0}
            limitMs={EMAIL_LIMIT_MS}
            onAddTime={(ms) => addTaskTime('email', ms)}
          />
        }
        prompt={<EmailPrompt email={test.email} />}
      >
        <EmailHeader email={test.email} />
        <ResponseBox label="Your email" value={session.email} onChange={(email) => onChange({ email })} />
      </TaskPage>
    )
  } else if (page === DISCUSSION_PAGE) {
    content = (
      <TaskPage
        heading="Write for an academic discussion"
        number={DISCUSSION_PAGE + 1}
        timer={
          <ExamTimer
            key="discussion"
            elapsedMs={session.taskMs?.discussion ?? 0}
            limitMs={DISCUSSION_LIMIT_MS}
            onAddTime={(ms) => addTaskTime('discussion', ms)}
          />
        }
        prompt={<DiscussionPrompt discussion={test.discussion} />}
      >
        <ResponseBox
          label="Your post"
          value={session.discussion}
          minWords={DISCUSSION_MIN_WORDS}
          onChange={(discussion) => onChange({ discussion })}
        />
      </TaskPage>
    )
  } else {
    content = (
      <section className="mx-auto flex w-full max-w-3xl flex-col gap-3">
        <div>
          <p className="text-sm text-muted-foreground">
            Question {page + 1} of {PAGE_COUNT}
          </p>
          <h2 className="text-lg font-semibold">Make an appropriate sentence</h2>
        </div>
        <BuildSentence
          key={page}
          sentence={test.sentences[page]}
          picks={session.sentences[page]}
          onChange={(picks) =>
            onChange((s) => {
              const sentences = [...s.sentences]
              sentences[page] = picks
              return { sentences }
            })
          }
        />
      </section>
    )
  }

  return (
    <>
      <QuestionStrip session={session} current={page} onSelect={goToPage} />

      <main ref={mainRef} className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4 md:p-6">
        {content}
      </main>

      <footer className="grid grid-cols-3 gap-2 border-t p-3 md:flex md:justify-end md:*:min-w-36">
        <Button variant="outline" size="lg" className="md:mr-auto" onClick={() => goToPage(page - 1)} disabled={page === 0}>
          <ChevronLeft data-icon="inline-start" />
          Back
        </Button>
        <Button variant="secondary" size="lg" onClick={() => goToPage(page + 1)} disabled={page === PAGE_COUNT - 1}>
          Next
          <ChevronRight data-icon="inline-end" />
        </Button>
        <Button size="lg" variant={page === PAGE_COUNT - 1 ? 'default' : 'outline'} onClick={finish}>
          <Flag data-icon="inline-start" />
          Finish
        </Button>
      </footer>
    </>
  )
}

/** Written task: the prompt next to the response box on wide screens, stacked on phones. */
function TaskPage({ heading, number, timer, prompt, children }) {
  return (
    <section className="flex flex-col gap-3 md:min-h-0 md:flex-1">
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-sm text-muted-foreground">
            Question {number} of {PAGE_COUNT}
          </p>
          <h2 className="text-lg font-semibold">{heading}</h2>
        </div>
        {timer}
      </div>
      <div className="grid gap-4 md:min-h-0 md:flex-1 md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] md:gap-6">
        <div className="max-h-[42dvh] overflow-y-auto rounded-lg border bg-card p-4 md:max-h-none">{prompt}</div>
        <div className="flex flex-col gap-3 md:overflow-y-auto md:pr-1">{children}</div>
      </div>
    </section>
  )
}

function QuestionStrip({ session, current, onSelect }) {
  const refs = useRef([])

  useEffect(() => {
    refs.current[current]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [current])

  return (
    <div className="flex shrink-0 gap-2 overflow-x-auto border-b px-4 py-3">
      {Array.from({ length: PAGE_COUNT }, (_, i) => {
        const answered = isPageAnswered(session, i)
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
              i === EMAIL_PAGE && 'ml-2',
              answered && 'bg-muted font-semibold',
              current === i && 'border-primary ring-2 ring-primary/30',
            )}
          >
            {i + 1}
          </button>
        )
      })}
    </div>
  )
}
