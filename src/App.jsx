import { useState } from 'react'
import { BookOpen, Headphones, PenLine } from 'lucide-react'
import { useSessions } from '@/hooks/use-sessions'
import { useReadingSessions } from '@/hooks/use-reading-sessions'
import { useWritingSessions } from '@/hooks/use-writing-sessions'
import { ThemeToggle } from '@/components/theme-toggle'
import { ExamTimer } from '@/components/exam-timer'
import { cn } from '@/lib/utils'
import { ListeningHome } from '@/features/listening/ListeningHome'
import { ListeningPractice } from '@/features/listening/ListeningPractice'
import { ListeningReview } from '@/features/listening/ListeningReview'
import { SessionLayout } from '@/features/listening/SessionLayout'
import { finalizeSections } from '@/features/listening/score'
import { ReadingHome } from '@/features/reading/ReadingHome'
import { ReadingLayout } from '@/features/reading/ReadingLayout'
import { ReadingPractice } from '@/features/reading/ReadingPractice'
import { ReadingReview } from '@/features/reading/ReadingReview'
import { TranslateProvider } from '@/features/reading/Translate'
import { getReadingTest } from '@/data/reading'
import { getWritingTest } from '@/data/writing'
import { WritingHome } from '@/features/writing/WritingHome'
import { WritingLayout } from '@/features/writing/WritingLayout'
import { WritingPractice } from '@/features/writing/WritingPractice'
import { WritingReview } from '@/features/writing/WritingReview'
import { PAGE_COUNT } from '@/features/writing/model'
import { fetchVideoTitle } from '@/lib/youtube'

const AREA_KEY = 'toefl-lab:area'
const AREA_TABS = [
  { value: 'listening', label: 'Listening', icon: Headphones },
  { value: 'reading', label: 'Reading', icon: BookOpen },
  { value: 'writing', label: 'Writing', icon: PenLine },
]
const AREAS = AREA_TABS.map((a) => a.value)

function loadArea() {
  try {
    const value = localStorage.getItem(AREA_KEY)
    return AREAS.includes(value) ? value : 'listening'
  } catch {
    return 'listening'
  }
}

function App() {
  const { sessions, createSession, updateSession, deleteSession, setKey } = useSessions()
  const reading = useReadingSessions()
  const writing = useWritingSessions()
  const [view, setView] = useState({ name: 'home' })
  const [area, setArea] = useState(loadArea)

  const goHome = () => setView({ name: 'home' })

  function changeArea(next) {
    setArea(next)
    try {
      localStorage.setItem(AREA_KEY, next)
    } catch {
      // ignore
    }
  }

  function startReading(test) {
    const id = reading.createSession(test)
    setView({ name: 'reading', sessionId: id })
  }

  function startWriting(test) {
    const id = writing.createSession(test)
    setView({ name: 'writing', sessionId: id })
  }

  if (view.name === 'writing') {
    const writingSession = writing.sessions.find((s) => s.id === view.sessionId)
    const test = writingSession && getWritingTest(writingSession.testId)
    if (writingSession && test) {
      const finished = writingSession.status === 'finished'
      return (
        <WritingLayout
          title={test.title}
          subtitle={finished ? 'Review' : `Question ${Math.min(writingSession.page, PAGE_COUNT - 1) + 1} of ${PAGE_COUNT}`}
          timer={
            !finished && (
              <ExamTimer
                key={writingSession.id}
                elapsedMs={writingSession.elapsedMs}
                onAddTime={(ms) =>
                  writing.updateSession(writingSession.id, (s) => ({ elapsedMs: (s.elapsedMs ?? 0) + ms }))
                }
              />
            )
          }
          onExit={goHome}
        >
          {finished ? (
            <WritingReview
              test={test}
              session={writingSession}
              onRate={(task, value) =>
                writing.updateSession(writingSession.id, (s) => ({ ratings: { ...s.ratings, [task]: value } }))
              }
              onRetry={() => startWriting(test)}
              onDone={goHome}
            />
          ) : (
            <WritingPractice
              key={writingSession.id}
              test={test}
              session={writingSession}
              onChange={(patch) => writing.updateSession(writingSession.id, patch)}
              onFinish={() => writing.updateSession(writingSession.id, { status: 'finished', page: 0 })}
            />
          )}
        </WritingLayout>
      )
    }
  }

  if (view.name === 'reading') {
    const readingSession = reading.sessions.find((s) => s.id === view.sessionId)
    const test = readingSession && getReadingTest(readingSession.testId)
    if (readingSession && test) {
      const finished = readingSession.status === 'finished'
      // Only words translated while practicing count; translating in review is not recorded.
      const recordLookup = finished
        ? undefined
        : (word) =>
            reading.updateSession(readingSession.id, (s) => ({
              lookups: [...(s.lookups ?? []), { word, module: s.module, page: s.page, at: Date.now() }],
            }))
      return (
        <TranslateProvider key={readingSession.id} glossary={test.glossary} onLookup={recordLookup}>
          <ReadingLayout
            title={test.title}
            subtitle={finished ? 'Review' : `Module ${readingSession.module + 1} of ${test.modules.length}`}
            timer={
              !finished && (
                <ExamTimer
                  elapsedMs={readingSession.elapsedMs}
                  onAddTime={(ms) =>
                    reading.updateSession(readingSession.id, (s) => ({ elapsedMs: (s.elapsedMs ?? 0) + ms }))
                  }
                />
              )
            }
            onExit={goHome}
          >
            {finished ? (
              <ReadingReview test={test} session={readingSession} onRetry={() => startReading(test)} onDone={goHome} />
            ) : (
              <ReadingPractice
                key={readingSession.id}
                test={test}
                session={readingSession}
                onChange={(patch) => reading.updateSession(readingSession.id, patch)}
                onFinish={() => reading.updateSession(readingSession.id, { status: 'finished', page: 0 })}
              />
            )}
          </ReadingLayout>
        </TranslateProvider>
      )
    }
  }

  const session = sessions.find((s) => s.id === view.sessionId)

  // Practice and review share the same layout so the video player stays mounted when switching.
  if ((view.name === 'practice' || view.name === 'review') && session) {
    const isPractice = view.name === 'practice'
    return (
      <SessionLayout
        session={session}
        title={isPractice ? 'Listening practice' : 'Review'}
        review={!isPractice}
        timer={
          isPractice && (
            <ExamTimer
              key={session.id}
              elapsedMs={session.elapsedMs}
              onAddTime={(ms) => updateSession(session.id, (s) => ({ elapsedMs: (s.elapsedMs ?? 0) + ms }))}
            />
          )
        }
        onExit={goHome}
      >
        {isPractice ? (
          <ListeningPractice
            session={session}
            onChange={(patch) => updateSession(session.id, patch)}
            onFinish={() => {
              updateSession(session.id, (s) => {
                const sections = finalizeSections(s.sections)
                return { sections, section: 0, current: 0, status: 'finished' }
              })
              setView({ name: 'review', sessionId: session.id })
            }}
          />
        ) : (
          <ListeningReview
            key={session.id}
            session={session}
            onSetKey={(sectionIndex, index, option) => setKey(session.videoId, sectionIndex, index, option)}
            onDone={goHome}
            onResume={() => {
              updateSession(session.id, (s) => {
                const section = s.sections.length - 1
                return { status: 'in-progress', section, current: s.sections[section].answers.length - 1 }
              })
              setView({ name: 'practice', sessionId: session.id })
            }}
          />
        )}
      </SessionLayout>
    )
  }

  return (
    <div className="flex min-h-(--app-height) flex-col">
      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-6 px-6">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="" className="size-7 rounded-md" />
            <h1 className="text-base font-semibold tracking-tight">TOEFL Lab</h1>
          </div>
          <nav aria-label="Sections" className="flex items-center gap-1">
            {AREA_TABS.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                aria-current={area === value ? 'page' : undefined}
                onClick={() => changeArea(value)}
                className={cn(
                  'inline-flex h-8 items-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none [&_svg]:size-4',
                  area === value && 'bg-muted text-foreground',
                )}
              >
                <Icon />
                {label}
              </button>
            ))}
          </nav>
          <ThemeToggle className="ml-auto" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
      {area === 'writing' ? (
        <WritingHome
          sessions={writing.sessions}
          onStart={startWriting}
          onOpen={(s) => setView({ name: 'writing', sessionId: s.id })}
          onDelete={writing.deleteSession}
        />
      ) : area === 'listening' ? (
        <ListeningHome
          sessions={sessions}
          onStart={(data) => {
            const id = createSession(data)
            setView({ name: 'practice', sessionId: id })
            if (!data.title) {
              fetchVideoTitle(data.videoId).then((title) => {
                if (title) updateSession(id, (s) => (s.title ? {} : { title }))
              })
            }
          }}
          onOpen={(s) => setView({ name: s.status === 'finished' ? 'review' : 'practice', sessionId: s.id })}
          onDelete={deleteSession}
        />
      ) : (
        <ReadingHome
          sessions={reading.sessions}
          onStart={startReading}
          onOpen={(s) => setView({ name: 'reading', sessionId: s.id })}
          onDelete={reading.deleteSession}
        />
      )}
      </main>
    </div>
  )
}

export default App
