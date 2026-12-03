import { PenLine, Trash2, X } from 'lucide-react'
import { useConfirm } from '@/components/confirm-context'
import { Button } from '@/components/ui/button'
import { EmptyState, HomeLayout, HomeSection } from '@/components/home-layout'
import { WRITING_TESTS, getWritingTest } from '@/data/writing'
import { getWritingFeedback } from '@/data/writing/feedback'
import { formatDuration } from '@/lib/time'
import { PAGE_COUNT, getSentenceScore, getWritingBand } from './model'

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export function WritingHome({ sessions, onStart, onOpen, onDelete }) {
  const finished = sessions.filter((s) => s.status === 'finished')

  return (
    <HomeLayout
      main={
        <HomeSection title="Tests" count={WRITING_TESTS.length}>
          <ul className="grid gap-3 md:grid-cols-2">
            {WRITING_TESTS.map((test) => (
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

function summary(test, session) {
  const feedback = getWritingFeedback(session.id)
  const band = getWritingBand(test, session, feedback)
  if (!band) {
    const { correct, total } = getSentenceScore(test, session)
    return `Sentences ${correct}/${total} · not rated`
  }
  return (
    `${band.points}/${band.max} · ${Math.round(band.fraction * 100)}% · Band ${band.band.toFixed(1)} · ${band.cefr}` +
    (feedback ? ' · feedback' : '')
  )
}

function TestItem({ test, sessions, onStart, onOpen, onDelete }) {
  const confirm = useConfirm()
  const inProgress = sessions.find((s) => s.status === 'in-progress')
  const lastFinished = sessions.find((s) => s.status === 'finished')

  let status = `${PAGE_COUNT} questions · ${test.discussion.course}`
  if (inProgress) {
    status = `In progress · Question ${inProgress.page + 1}`
    if (inProgress.elapsedMs > 0) status += ` · ${formatDuration(inProgress.elapsedMs)}`
  } else if (lastFinished) {
    status = `Last: ${summary(test, lastFinished)}`
  }

  return (
    <li className="flex items-center gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/40">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted">
        <PenLine className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{test.title}</p>
        <p className="truncate text-xs text-muted-foreground">{status}</p>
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
  const test = getWritingTest(session.testId)

  return (
    <li className="group flex items-center gap-2 rounded-lg border p-2 pl-3 transition-colors hover:bg-muted/40">
      <button type="button" onClick={() => onOpen(session)} className="min-w-0 flex-1 text-left">
        <p className="truncate text-sm font-medium">{test.title}</p>
        <p className="text-xs text-muted-foreground">{dateFormat.format(session.updatedAt)}</p>
        <p className="text-xs text-foreground/80">
          {summary(test, session)}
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
            description: 'Your answers and texts for this attempt will be removed.',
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
