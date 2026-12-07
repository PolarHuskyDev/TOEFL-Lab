import { useEffect } from 'react'
import { BookOpen, Headphones, Mic, PenLine } from 'lucide-react'
import { useSessions } from '@/hooks/use-sessions'
import { useReadingSessions } from '@/hooks/use-reading-sessions'
import { useWritingSessions } from '@/hooks/use-writing-sessions'
import { useSpeakingSessions } from '@/hooks/use-speaking-sessions'
import { useRoute } from '@/hooks/use-route'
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
import { SpeakingHome } from '@/features/speaking/SpeakingHome'
import { SpeakingPractice } from '@/features/speaking/SpeakingPractice'
import { SpeakingReview } from '@/features/speaking/SpeakingReview'
import { releaseTabCapture } from '@/features/speaking/use-tab-recorder'
import { nextPartToRecord, recordingKey } from '@/features/speaking/parts'
import { fetchVideoTitle } from '@/lib/youtube'
import { saveRecording } from '@/lib/recordings-db'

const AREA_TABS = [
  { value: 'listening', label: 'Listening', icon: Headphones },
  { value: 'reading', label: 'Reading', icon: BookOpen },
  { value: 'writing', label: 'Writing', icon: PenLine },
  { value: 'speaking', label: 'Speaking', icon: Mic },
]

function App() {
  const { sessions, createSession, updateSession, deleteSession, setKey } = useSessions()
  const reading = useReadingSessions()
  const writing = useWritingSessions()
  const speaking = useSpeakingSessions()
  const [route, navigate] = useRoute()
  const { area } = route

  // The tab capture is reused while recording again in the same practice; leaving it closes it.
  const speakingSessionId = area === 'speaking' ? route.sessionId : null
  useEffect(() => () => releaseTabCapture(), [speakingSessionId])

  /** Opens an attempt; its URL (#/area/id) can be shared, e.g. to ask for an evaluation. */
  const openSession = (sessionArea, sessionId, options) => navigate({ area: sessionArea, sessionId }, options)
  const goHome = () => navigate({ area, sessionId: null })
  const changeArea = (next) => navigate({ area: next, sessionId: null }, { replace: true })

  function startReading(test) {
    const id = reading.createSession(test)
    openSession('reading', id, { replace: route.sessionId != null })
  }

  function startWriting(test) {
    const id = writing.createSession(test)
    openSession('writing', id, { replace: route.sessionId != null })
  }

  function startSpeaking(data) {
    const id = speaking.createSession(data)
    openSession('speaking', id)
    if (!data.title) {
      fetchVideoTitle(data.videoId).then((title) => {
        if (title) speaking.updateSession(id, (s) => (s.title ? {} : { title }))
      })
    }
  }

  /** Runs when a recording stops, even if the user already left the practice screen. */
  async function saveSpeakingRecording(id, partId, blob, { mimeType, durationMs }) {
    const key = recordingKey(id, partId)
    try {
      await saveRecording(key, blob)
      speaking.updateSession(id, (s) => {
        const recordings = {
          ...s.recordings,
          [partId]: { key, mimeType, size: blob.size, durationMs, recordedAt: Date.now() },
        }
        // Moves on to the next part still to record; once every part is recorded, shows the review.
        const next = nextPartToRecord(recordings)
        return next ? { recordings, activePart: next } : { recordings, status: 'finished' }
      })
    } catch {
      window.alert('The recording could not be saved on this device (storage full or unavailable).')
    }
  }

  if (area === 'speaking' && route.sessionId) {
    const speakingSession = speaking.sessions.find((s) => s.id === route.sessionId)
    if (speakingSession) {
      const finished = speakingSession.status === 'finished'
      return (
        <SessionLayout
          session={speakingSession}
          title="Speaking practice"
          subtitle="Speaking practice"
          review={finished}
          onExit={goHome}
        >
          {finished ? (
            <SpeakingReview
              key={speakingSession.id}
              session={speakingSession}
              onRecordPart={(partId) =>
                speaking.updateSession(speakingSession.id, { status: 'in-progress', activePart: partId })
              }
              onScore={(partId, index, value) =>
                speaking.updateSession(speakingSession.id, (s) => {
                  const part = [...(s.scores?.[partId] ?? [])]
                  part[index] = value
                  return { scores: { ...s.scores, [partId]: part } }
                })
              }
              onScorer={(scoredBy) => speaking.updateSession(speakingSession.id, { scoredBy })}
              onDone={goHome}
            />
          ) : (
            <SpeakingPractice
              key={speakingSession.id}
              session={speakingSession}
              onRecorded={(partId, blob, meta) => saveSpeakingRecording(speakingSession.id, partId, blob, meta)}
              onSelectPart={(partId) => speaking.updateSession(speakingSession.id, { activePart: partId })}
              onReview={() => speaking.updateSession(speakingSession.id, { status: 'finished' })}
            />
          )}
        </SessionLayout>
      )
    }
  }

  if (area === 'writing' && route.sessionId) {
    const writingSession = writing.sessions.find((s) => s.id === route.sessionId)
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

  if (area === 'reading' && route.sessionId) {
    const readingSession = reading.sessions.find((s) => s.id === route.sessionId)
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

  const session = area === 'listening' && route.sessionId && sessions.find((s) => s.id === route.sessionId)

  // Practice and review share the same layout so the video player stays mounted when switching.
  if (session) {
    const isPractice = session.status !== 'finished'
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
            }}
          />
        )}
      </SessionLayout>
    )
  }

  return (
    <div className="flex min-h-(--app-height) flex-col">
      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
        <div className="mx-auto grid h-14 w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:gap-6 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <img src="/logo.png" alt="" className="size-7 shrink-0 rounded-md" />
            <h1 className="hidden truncate text-base font-semibold tracking-tight md:block">TOEFL Lab</h1>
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
                <span className="sr-only sm:not-sr-only">{label}</span>
              </button>
            ))}
          </nav>
          <ThemeToggle className="justify-self-end" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
      {area === 'speaking' ? (
        <SpeakingHome
          sessions={speaking.sessions}
          onStart={startSpeaking}
          onOpen={(s) => openSession('speaking', s.id)}
          onDelete={speaking.deleteSession}
        />
      ) : area === 'writing' ? (
        <WritingHome
          sessions={writing.sessions}
          onStart={startWriting}
          onOpen={(s) => openSession('writing', s.id)}
          onDelete={writing.deleteSession}
        />
      ) : area === 'listening' ? (
        <ListeningHome
          sessions={sessions}
          onStart={(data) => {
            const id = createSession(data)
            openSession('listening', id)
            if (!data.title) {
              fetchVideoTitle(data.videoId).then((title) => {
                if (title) updateSession(id, (s) => (s.title ? {} : { title }))
              })
            }
          }}
          onOpen={(s) => openSession('listening', s.id)}
          onDelete={deleteSession}
        />
      ) : (
        <ReadingHome
          sessions={reading.sessions}
          onStart={startReading}
          onOpen={(s) => openSession('reading', s.id)}
          onDelete={reading.deleteSession}
        />
      )}
      </main>
    </div>
  )
}

export default App
