import { Trash2 } from 'lucide-react'
import { useConfirm } from '@/components/confirm-context'
import { Button } from '@/components/ui/button'
import { EmptyState, HomeLayout, HomeSection } from '@/components/home-layout'
import { thumbnailUrl } from '@/lib/youtube'
import { getBand } from '@/lib/toefl'
import { formatDuration } from '@/lib/time'
import { getScore, isFullyGraded } from './score'
import { PlaylistsPanel } from './PlaylistsPanel'

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export function ListeningHome({ sessions, onStart, onOpen, onDelete }) {
  function handlePickVideo(video) {
    const existing = sessions.find((s) => s.videoId === video.id && s.status === 'in-progress')
    if (existing) {
      onOpen(existing)
      return
    }
    onStart({
      videoId: video.id,
      start: 0,
      url: `https://www.youtube.com/watch?v=${video.id}`,
      title: video.title,
      playlistId: video.playlistId,
    })
  }

  const inProgress = sessions.filter((s) => s.status === 'in-progress')
  const finished = sessions.filter((s) => s.status === 'finished')

  return (
    <HomeLayout
      main={<PlaylistsPanel sessions={sessions} onPickVideo={handlePickVideo} />}
      aside={
        <>
          {inProgress.length > 0 && (
            <SessionList title="In progress" sessions={inProgress} onOpen={onOpen} onDelete={onDelete} />
          )}
          <HomeSection title="History" count={finished.length}>
            {finished.length > 0 ? (
              <SessionList sessions={finished} onOpen={onOpen} onDelete={onDelete} />
            ) : (
              <EmptyState>Finished practices will show up here.</EmptyState>
            )}
          </HomeSection>
        </>
      }
    />
  )
}

function SessionList({ title, sessions, onOpen, onDelete }) {
  const list = (
    <ul className="flex flex-col gap-2">
      {sessions.map((s) => (
        <SessionItem key={s.id} session={s} onOpen={onOpen} onDelete={onDelete} />
      ))}
    </ul>
  )
  if (!title) return list
  return (
    <HomeSection title={title} count={sessions.length}>
      {list}
    </HomeSection>
  )
}

function SessionItem({ session, onOpen, onDelete }) {
  const confirm = useConfirm()
  const { total, graded, correct } = getScore(session)
  const finished = session.status === 'finished'

  let summary = `${total} question${total === 1 ? '' : 's'}`
  if (finished && isFullyGraded(session)) {
    const { band, cefr } = getBand('listening', { correct, total })
    summary = `${correct}/${total} correct · ${Math.round((correct / total) * 100)}% · Band ${band.toFixed(1)} · ${cefr}`
  } else if (finished && graded > 0) summary = `${correct}/${total} correct · ${graded} of ${total} graded`
  else if (finished) summary += ' · not graded'
  if (session.sections.length > 1) summary += ` · ${session.sections.length} sections`
  if (session.elapsedMs > 0) summary += ` · ${formatDuration(session.elapsedMs)}`

  return (
    <li className="group flex items-center gap-2 rounded-lg border p-2 transition-colors hover:bg-muted/40">
      <button
        type="button"
        onClick={() => onOpen(session)}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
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
            description: 'Your answers for this video will be removed.',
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
