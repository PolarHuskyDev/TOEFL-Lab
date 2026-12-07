import { useEffect, useState } from 'react'
import { Download, House, Mic, RotateCcw } from 'lucide-react'
import { useConfirm } from '@/components/confirm-context'
import { Button, buttonVariants } from '@/components/ui/button'
import { getRecording } from '@/lib/recordings-db'
import { formatDuration } from '@/lib/time'
import { cn } from '@/lib/utils'
import { ItemScoring, ScoreSummary } from './Evaluation'
import { LEGACY_PART, PARTS } from './parts'

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

function fileName(session, part, recording) {
  const ext = recording.mimeType.includes('mp4') ? 'm4a' : 'webm'
  const slug = (session.title || session.videoId)
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60)
  const date = new Date(recording.recordedAt).toISOString().slice(0, 10)
  return `speaking-${slug}-${part.id}-${date}.${ext}`
}

function formatSize(bytes) {
  return bytes < 1_000_000 ? `${Math.max(1, Math.round(bytes / 1000))} KB` : `${(bytes / 1_000_000).toFixed(1)} MB`
}

/** Loads a recording's blob from IndexedDB as an object URL. */
function useRecordingUrl(key, recordedAt) {
  const [state, setState] = useState({ id: null, url: null, error: false })
  const id = `${key}:${recordedAt}`

  useEffect(() => {
    let url = null
    let cancelled = false
    getRecording(key)
      .then((blob) => {
        if (cancelled) return
        url = blob ? URL.createObjectURL(blob) : null
        setState({ id, url, error: !blob })
      })
      .catch(() => {
        if (!cancelled) setState({ id, url: null, error: true })
      })
    return () => {
      cancelled = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [key, id])

  return state.id === id ? state : { url: null, error: false, loading: true }
}

/**
 * Chrome's MediaRecorder writes WebM files without a duration, so the player shows no length
 * until the file is read to the end once. Seeking far ahead forces that.
 */
function fixDuration(e) {
  const audio = e.currentTarget
  if (audio.duration !== Infinity) return
  audio.addEventListener('timeupdate', () => (audio.currentTime = 0), { once: true })
  audio.currentTime = 1e101
}

export function SpeakingReview({ session, onRecordPart, onScore, onScorer, onDone }) {
  const legacy = session.recordings[LEGACY_PART.id]

  return (
    <>
      <main className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 lg:p-6">
        <ScoreSummary session={session} />
        <div>
          <h2 className="text-lg font-semibold">Your recordings</h2>
          <p className="text-sm text-muted-foreground">
            Each file includes the video&apos;s questions and your answers, ready to send to a teacher.
          </p>
        </div>
        {PARTS.map((part, i) => (
          <PartCard
            key={part.id}
            session={session}
            part={part}
            caption={`Part ${i + 1}`}
            onRecord={() => onRecordPart(part.id)}
          />
        ))}
        {legacy && <PartCard session={session} part={LEGACY_PART} caption="Recorded before the split" />}
        <ItemScoring session={session} onScore={onScore} onScorer={onScorer} />
      </main>

      <footer className="flex justify-end gap-2 border-t p-3 *:min-w-36">
        <Button size="lg" onClick={onDone}>
          <House data-icon="inline-start" />
          Done
        </Button>
      </footer>
    </>
  )
}

function PartCard({ session, part, caption, onRecord }) {
  const confirm = useConfirm()
  const recording = session.recordings[part.id]

  async function handleRecord() {
    const ok =
      !recording ||
      (await confirm({
        title: `Record ${part.label} again?`,
        description: 'If you save a new recording it will replace this one.',
        confirmText: 'Record again',
      }))
    if (ok) onRecord()
  }

  return (
    <section className="flex flex-col gap-3 rounded-lg border p-4">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">{caption}</p>
          <h3 className="font-medium">{part.label}</h3>
          {recording && (
            <p className="text-xs text-muted-foreground">
              {formatDuration(recording.durationMs)} · {formatSize(recording.size)} · recorded{' '}
              {dateFormat.format(recording.recordedAt)}
            </p>
          )}
        </div>
        {onRecord && (
          <Button variant={recording ? 'ghost' : 'outline'} size="sm" onClick={handleRecord}>
            {recording ? <RotateCcw data-icon="inline-start" /> : <Mic data-icon="inline-start" />}
            {recording ? 'Record again' : 'Record'}
          </Button>
        )}
      </div>
      {recording ? (
        <RecordingPlayer session={session} part={part} recording={recording} />
      ) : (
        <p className="text-sm text-muted-foreground">Not recorded yet.</p>
      )}
    </section>
  )
}

function RecordingPlayer({ session, part, recording }) {
  const { url, error, loading } = useRecordingUrl(recording.key, recording.recordedAt)

  if (error) return <p className="text-sm text-muted-foreground">The audio file could not be found on this device.</p>
  if (loading) return <div className="h-14 animate-pulse rounded-lg bg-muted" />
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <audio
        controls
        src={url}
        preload="metadata"
        onLoadedMetadata={fixDuration}
        className="w-full min-w-0 flex-1"
        aria-label={`${part.label} recording`}
      />
      <a
        href={url}
        download={fileName(session, part, recording)}
        className={cn(buttonVariants({ variant: 'outline' }), 'shrink-0 self-start sm:self-auto')}
      >
        <Download data-icon="inline-start" />
        Download
      </a>
    </div>
  )
}
