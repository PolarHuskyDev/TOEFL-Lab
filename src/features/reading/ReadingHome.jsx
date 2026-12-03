import { BookOpen, Trash2, X } from 'lucide-react'
import { useConfirm } from '@/components/confirm-context'
import { Button } from '@/components/ui/button'
import { EmptyState, HomeLayout, HomeSection } from '@/components/home-layout'
import { READING_TESTS, getReadingTest } from '@/data/reading'
import { formatDuration } from '@/lib/time'
import { buildModule, getBand, getScore } from './model'

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export function ReadingHome({ sessions, onStart, onOpen, onDelete }) {
  const finished = sessions.filter((s) => s.status === 'finished')

  return (
    <HomeLayout
      main={
        <HomeSection title="Tests" count={READING_TESTS.length}>
          <ul className="grid gap-3 md:grid-cols-2">
            {READING_TESTS.map((test) => (
              <TestItem
                key={test.id}
                test={test}
                sessions={sessions.filter((s) => s.testId === test.id)}
                onStart={onStart}
                onOpen={onOpen}
                onDelete={onDelete}
              />
            ))}
          </ul>
        </HomeSection>
      }
      aside={
        <HomeSection title="History" count={finished.length}>
          {finished.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {finished.map((s) => (
                <HistoryItem key={s.id} session={s} onOpen={onOpen} onDelete={onDelete} />
              ))}
            </ul>
          ) : (
            <EmptyState>Finished tests will show up here.</EmptyState>
          )}
        </HomeSection>
      }
    />
  )
}

function TestItem({ test, sessions, onStart, onOpen, onDelete }) {
  const confirm = useConfirm()
  const questionCount = test.modules.reduce((n, m) => n + buildModule(m).questions.length, 0)
  const inProgress = sessions.find((s) => s.status === 'in-progress')
  const lastFinished = sessions.find((s) => s.status === 'finished')

  let status = `${test.modules.length} modules · ${questionCount} questions`
  if (inProgress) {
    status = `In progress · Module ${inProgress.module + 1}`
    if (inProgress.elapsedMs > 0) status += ` · ${formatDuration(inProgress.elapsedMs)}`
  }
  else if (lastFinished) {
    const score = getScore(test, lastFinished)
    const { band, cefr } = getBand(score)
    status += ` · Last: ${score.correct}/${score.total} · ${band.toFixed(1)} ${cefr}`
  }

  return (
    <li className="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/40">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted">
        <BookOpen className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{test.title}</p>
        <p className="text-xs text-muted-foreground">{status}</p>
      </div>
      {inProgress ? (
        <>
          <Button size="sm" onClick={() => onOpen(inProgress)}>
            Continue
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Discard attempt"
            onClick={async () => {
              const ok = await confirm({
                title: 'Discard this attempt?',
                description: 'Your answers so far will be removed and the test will start over.',
                confirmText: 'Discard',
                destructive: true,
              })
              if (ok) onDelete(inProgress.id)
            }}
          >
            <X />
          </Button>
        </>
      ) : (
        <Button size="sm" variant={lastFinished ? 'outline' : 'default'} onClick={() => onStart(test)}>
          {lastFinished ? 'Retry' : 'Start'}
        </Button>
      )}
    </li>
  )
}

function HistoryItem({ session, onOpen, onDelete }) {
  const confirm = useConfirm()
  const test = getReadingTest(session.testId)
  const { correct, total } = getScore(test, session)
  const { band, cefr } = getBand({ correct, total })

  return (
    <li className="group flex items-center gap-2 rounded-lg border p-2 pl-3 transition-colors hover:bg-muted/40">
      <button type="button" onClick={() => onOpen(session)} className="min-w-0 flex-1 text-left">
        <p className="truncate text-sm font-medium">{test.title}</p>
        <p className="text-xs text-muted-foreground">{dateFormat.format(session.updatedAt)}</p>
        <p className="text-xs text-foreground/80">
          {correct}/{total} correct · {Math.round((correct / total) * 100)}% · Band {band.toFixed(1)} · {cefr}
          {session.elapsedMs > 0 && ` · ${formatDuration(session.elapsedMs)}`}
        </p>
      </button>
      <Button
        variant="ghost"
        size="icon-sm"
        className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
        aria-label="Delete"
        onClick={async () => {
          const ok = await confirm({
            title: 'Delete this attempt?',
            description: 'Your answers and score for this attempt will be removed.',
            confirmText: 'Delete',
            destructive: true,
          })
          if (ok) onDelete(session.id)
        }}
      >
        <Trash2 />
      </Button>
    </li>
  )
}
