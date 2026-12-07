import { useState } from 'react'
import { Mic, Trash2 } from 'lucide-react'
import { useConfirm } from '@/components/confirm-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { EmptyState, HomeLayout, HomeSection } from '@/components/home-layout'
import { PlaylistsPanel } from '@/features/listening/PlaylistsPanel'
import { parseYouTubeUrl, thumbnailUrl } from '@/lib/youtube'
import { formatDuration } from '@/lib/time'
import { recordedParts, totalRecordedMs } from './parts'
import { getSpeakingScore } from './score'
import { isRecordingSupported } from './use-tab-recorder'

/** "Repeat · Interview · 4:12 · 44/55 · Band 4.5 · B2", "Not recorded yet · not scored", … */
function recordingsSummary(session) {
  const parts = recordedParts(session)
  const recorded = parts.length > 0
    ? [...parts.map((p) => p.short), formatDuration(totalRecordedMs(session))]
    : ['Not recorded yet']
  const { band, scored, items, points, max } = getSpeakingScore(session)
  const score = band
    ? `${points}/${max} · Band ${band.band.toFixed(1)} · ${band.cefr}`
    : scored > 0
      ? `${scored} of ${items} scored`
      : 'not scored'
  return [...recorded, score].join(' · ')
}

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export function SpeakingHome({ sessions, onStart, onOpen, onDelete }) {
  function pickVideo({ id, start = 0, title = '', playlistId = null }) {
    const existing = sessions.find((s) => s.videoId === id && s.status === 'in-progress')
    if (existing) {
      onOpen(existing)
      return
    }
    onStart({ videoId: id, start, url: `https://www.youtube.com/watch?v=${id}`, title, playlistId })
  }

  const inProgress = sessions.filter((s) => s.status === 'in-progress')
  const finished = sessions.filter((s) => s.status === 'finished')

  return (
    <HomeLayout
      main={
        <>
          {!isRecordingSupported && (
            <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
              Recording needs Chrome or Edge on a computer: it captures this tab&apos;s audio together with your
              microphone.
            </p>
          )}
          <VideoLinkForm onPick={pickVideo} />
          <PlaylistsPanel
            scope="speaking"
            sessions={sessions}
            onPickVideo={(video) => pickVideo(video)}
            renderStatus={VideoStatus}
          />
        </>
      }
      aside={
        <>
          {inProgress.length > 0 && (
            <HomeSection title="In progress" count={inProgress.length}>
              <SessionList sessions={inProgress} onOpen={onOpen} onDelete={onDelete} />
            </HomeSection>
          )}
          <HomeSection title="Recordings" count={finished.length}>
            {finished.length > 0 ? (
              <SessionList sessions={finished} onOpen={onOpen} onDelete={onDelete} />
            ) : (
              <EmptyState>Finished recordings will show up here.</EmptyState>
            )}
          </HomeSection>
        </>
      }
    />
  )
}

function VideoLinkForm({ onPick }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const parsed = parseYouTubeUrl(value)
    if (!parsed) {
      setError('That does not look like a YouTube video link.')
      return
    }
    onPick(parsed)
  }

  return (
    <HomeSection title="Video">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <div className="flex gap-2">
          <Input
            type="url"
            inputMode="url"
            placeholder="https://www.youtube.com/watch?v=..."
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              if (error) setError('')
            }}
            aria-invalid={!!error}
            aria-label="YouTube video link"
          />
          <Button type="submit" disabled={!value.trim()}>
            <Mic data-icon="inline-start" />
            Start
          </Button>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </form>
    </HomeSection>
  )
}

function VideoStatus({ session }) {
  if (!session) return null
  if (session.status === 'in-progress') {
    return <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px]">In progress</span>
  }
  const { band } = getSpeakingScore(session)
  return (
    <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[11px] text-primary-foreground tabular-nums">
      {band ? `${band.band.toFixed(1)} · ${band.cefr}` : recordedParts(session).length > 0 ? formatDuration(totalRecordedMs(session)) : 'Done'}
    </span>
  )
}

function SessionList({ sessions, onOpen, onDelete }) {
  return (
    <ul className="flex flex-col gap-2">
      {sessions.map((s) => (
        <SessionItem key={s.id} session={s} onOpen={onOpen} onDelete={onDelete} />
      ))}
    </ul>
  )
}

function SessionItem({ session, onOpen, onDelete }) {
  const confirm = useConfirm()
  const summary = recordingsSummary(session)

  return (
    <li className="group flex items-center gap-2 rounded-lg border p-2 transition-colors hover:bg-muted/40">
      <button type="button" onClick={() => onOpen(session)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
        <img
          src={thumbnailUrl(session.videoId)}
          alt=""
          loading="lazy"
          className="aspect-video w-20 shrink-0 rounded-md bg-muted object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{session.title || `Video ${session.videoId}`}</p>
          <p className="text-xs text-muted-foreground">{dateFormat.format(session.createdAt)}</p>
          <p className="text-xs text-foreground/80">{summary}</p>
        </div>
      </button>
      <Button
        variant="ghost"
        size="icon-sm"
        className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
        aria-label="Delete"
        onClick={async () => {
          const ok = await confirm({
            title: 'Delete this practice?',
            description: 'Its recordings will be removed and cannot be recovered.',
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
