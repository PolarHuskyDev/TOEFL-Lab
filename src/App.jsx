import { useState } from 'react'
import { BookOpen, Headphones } from 'lucide-react'
import { useSessions } from '@/hooks/use-sessions'
import { useReadingSessions } from '@/hooks/use-reading-sessions'
import { ThemeToggle } from '@/components/theme-toggle'
import { ExamTimer } from '@/components/exam-timer'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
import { fetchVideoTitle } from '@/lib/youtube'

const AREA_KEY = 'toefl-lab:area'

function loadArea() {
  try {
    return localStorage.getItem(AREA_KEY) === 'reading' ? 'reading' : 'listening'
  } catch {
    return 'listening'
  }
}

function App() {
  const { sessions, createSession, updateSession, deleteSession, setKey } = useSessions()
  const reading = useReadingSessions()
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
    <div className="mx-auto flex min-h-(--app-height) w-full max-w-md flex-col gap-4 p-4 md:max-w-3xl lg:max-w-5xl lg:px-8">
      <header className="flex items-center gap-2 pt-2">
        <img src="/logo.png" alt="" className="size-7 rounded-md" />
        <h1 className="text-xl font-semibold">TOEFL Lab</h1>
        <ThemeToggle className="ml-auto" />
      </header>

      <Tabs value={area} onValueChange={changeArea}>
        <TabsList className="h-10! w-full">
          <TabsTrigger value="listening">
            <Headphones />
            Listening
          </TabsTrigger>
          <TabsTrigger value="reading">
            <BookOpen />
            Reading
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {area === 'listening' ? (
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
    </div>
  )
}

export default App
