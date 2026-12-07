import { useRef } from 'react'
import { Check, ListMusic, Mic, Pause, Play, Square } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDuration } from '@/lib/time'
import { cn } from '@/lib/utils'
import { PARTS } from './parts'
import { isRecordingSupported, useTabRecorder } from './use-tab-recorder'

/**
 * Records the video's audio and the user's voice into one file per part (Listen and Repeat, Interview).
 * onRecorded(partId, blob, meta) is called when a recording stops, even if the user already left this view.
 */
export function SpeakingPractice({ session, onRecorded, onSelectPart, onReview }) {
  // The part being recorded is fixed when recording starts, so changing the selection can't mislabel it.
  const recordingPart = useRef(null)
  const { status, error, elapsedMs, levels, start, pause, resume, stop } = useTabRecorder({
    onComplete: (blob, meta) => onRecorded(recordingPart.current, blob, meta),
  })
  const active = status === 'recording' || status === 'paused'
  const busy = status !== 'idle'
  const part = PARTS.find((p) => p.id === session.activePart) ?? PARTS[0]
  const hasRecordings = Object.keys(session.recordings).length > 0

  function handleStart() {
    recordingPart.current = part.id
    start()
  }

  return (
    <>
      <main className="flex flex-1 flex-col gap-5 overflow-y-auto p-4 lg:p-6">
        <PartPicker session={session} selected={part.id} disabled={busy} onSelect={onSelectPart} />

        {!isRecordingSupported ? (
          <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            Recording needs Chrome or Edge on a computer. You can still watch the video and practice out loud.
          </p>
        ) : active || status === 'stopping' ? (
          <RecordingStatus part={part} status={status} elapsedMs={elapsedMs} levels={levels} />
        ) : (
          <Instructions part={part} replacing={!!session.recordings[part.id]} />
        )}

        {error && (
          <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
            {error}
          </p>
        )}
      </main>

      <footer className="flex flex-wrap justify-end gap-2 border-t p-3 *:min-w-36">
        {hasRecordings && (
          <Button variant="outline" size="lg" className="mr-auto" onClick={onReview} disabled={busy}>
            <ListMusic data-icon="inline-start" />
            Recordings
          </Button>
        )}
        {active ? (
          <>
            {status === 'paused' ? (
              <Button variant="secondary" size="lg" onClick={resume}>
                <Play data-icon="inline-start" />
                Resume
              </Button>
            ) : (
              <Button variant="secondary" size="lg" onClick={pause}>
                <Pause data-icon="inline-start" />
                Pause
              </Button>
            )}
            <Button size="lg" onClick={stop}>
              <Square data-icon="inline-start" />
              Stop &amp; save
            </Button>
          </>
        ) : (
          <Button size="lg" onClick={handleStart} disabled={!isRecordingSupported || busy}>
            <Mic data-icon="inline-start" />
            {status === 'starting' ? 'Starting…' : status === 'stopping' ? 'Saving…' : `Record ${part.short}`}
          </Button>
        )}
      </footer>
    </>
  )
}

function PartPicker({ session, selected, disabled, onSelect }) {
  return (
    <div role="radiogroup" aria-label="Part to record" className="grid grid-cols-2 gap-2">
      {PARTS.map((p, i) => {
        const recording = session.recordings[p.id]
        const isSelected = p.id === selected
        return (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled && !isSelected}
            onClick={() => onSelect(p.id)}
            className={cn(
              'flex flex-col gap-0.5 rounded-lg border p-3 text-left transition-colors hover:bg-muted/40 disabled:opacity-50',
              isSelected && 'border-primary bg-muted/40 ring-2 ring-primary/20',
            )}
          >
            <span className="text-xs text-muted-foreground">Part {i + 1}</span>
            <span className="text-sm font-medium">{p.label}</span>
            <span className={cn('flex items-center gap-1 text-xs', recording ? 'text-foreground/80' : 'text-muted-foreground')}>
              {recording ? (
                <>
                  <Check className="size-3" />
                  Recorded · {formatDuration(recording.durationMs)}
                </>
              ) : (
                'Not recorded'
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function Instructions({ part, replacing }) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold">Record: {part.label}</h2>
        <p className="text-sm text-muted-foreground">
          Each task is saved in its own file, with the video&apos;s audio and your voice together.
        </p>
      </div>
      <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm">
        <li>
          Press <strong>Record {part.short}</strong>.
        </li>
        <li>
          The first time, choose <strong>This tab</strong>, keep <strong>Also share tab audio</strong> on, and allow
          the microphone.
        </li>
        <li>Play the video and answer each question out loud when the timer appears.</li>
        <li>
          When the task ends press <strong>Stop &amp; save</strong>. The next part is selected for you.
        </li>
      </ol>
      <p className="text-xs text-muted-foreground">
        Headphones give the cleanest result. With speakers, echo cancellation keeps the video from being recorded twice.
      </p>
      {replacing && (
        <p className="rounded-lg bg-muted p-3 text-sm">A new recording will replace the {part.label} one you already have.</p>
      )}
    </div>
  )
}

function RecordingStatus({ part, status, elapsedMs, levels }) {
  const recording = status === 'recording'
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 py-6 text-center">
      <div className="flex items-center gap-2 text-sm font-medium">
        <span
          className={cn('size-2.5 rounded-full', recording ? 'animate-pulse bg-red-500' : 'bg-muted-foreground')}
          aria-hidden
        />
        {status === 'stopping' ? 'Saving…' : recording ? `Recording ${part.label}` : 'Paused'}
      </div>
      <p className="text-5xl font-semibold tabular-nums">{formatDuration(elapsedMs)}</p>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <LevelMeter label="Video" level={levels.tab} />
        <LevelMeter label="Your microphone" level={levels.mic} />
      </div>
      <p className="max-w-sm text-xs text-muted-foreground">
        Keep this tab open. Stopping the tab sharing from the browser bar also saves the recording.
      </p>
    </div>
  )
}

function LevelMeter({ label, level }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-75"
          style={{ width: `${Math.round(level * 100)}%` }}
        />
      </div>
      <p className="text-left text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
