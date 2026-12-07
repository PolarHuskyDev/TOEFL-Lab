import { useMemo, useState } from 'react'
import { ChevronDown, Plus, RefreshCw, Trash2, X } from 'lucide-react'
import { useConfirm } from '@/components/confirm-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { HomeSection } from '@/components/home-layout'
import { usePlaylists } from '@/hooks/use-playlists'
import { thumbnailUrl } from '@/lib/youtube'
import { cn } from '@/lib/utils'
import { getBand } from '@/lib/toefl'
import { getScore, isFullyGraded } from './score'

export function PlaylistsPanel({ scope = 'listening', sessions, onPickVideo, renderStatus = VideoStatus }) {
  const confirm = useConfirm()
  const { playlists, loading, refresh, addPlaylist, removePlaylist, enabled } = usePlaylists(scope)
  const [adding, setAdding] = useState(false)
  const [open, setOpen] = useState(() => new Set(playlists[0] ? [playlists[0].id] : []))

  // Latest session per video, to show progress next to each video.
  const latestByVideo = useMemo(() => {
    const map = new Map()
    for (const s of sessions) {
      const prev = map.get(s.videoId)
      if (!prev || s.updatedAt > prev.updatedAt) map.set(s.videoId, s)
    }
    return map
  }, [sessions])

  if (!enabled) {
    return (
      <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        To load playlists, add <code className="font-mono">VITE_YOUTUBE_API_KEY</code> to{' '}
        <code className="font-mono">.env.local</code> and restart the app.
      </p>
    )
  }

  function toggle(id) {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <HomeSection
      title="Playlists"
      actions={
        <>
          <Button variant="ghost" size="sm" onClick={refresh} disabled={loading}>
            <RefreshCw data-icon="inline-start" className={cn(loading && 'animate-spin')} />
            {loading ? 'Loading…' : 'Refresh'}
          </Button>
          <Button
            variant={adding ? 'secondary' : 'outline'}
            size="icon"
            aria-label={adding ? 'Cancel' : 'Add playlist'}
            onClick={() => setAdding((v) => !v)}
          >
            {adding ? <X /> : <Plus />}
          </Button>
        </>
      }
    >

      {adding && (
        <AddPlaylistForm
          onAdd={addPlaylist}
          onAdded={(id) => {
            setAdding(false)
            setOpen((prev) => new Set(prev).add(id))
          }}
          onCancel={() => setAdding(false)}
        />
      )}

      {playlists.map((playlist) => {
        const isOpen = open.has(playlist.id)
        return (
          <div key={playlist.id} className="overflow-hidden rounded-lg border">
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => toggle(playlist.id)}
                aria-expanded={isOpen}
                className="flex min-w-0 flex-1 items-center gap-3 p-4 text-left hover:bg-muted/40"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{playlist.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {[playlist.channel, `${playlist.videos.length} videos`].filter(Boolean).join(' · ')}
                  </p>
                  {playlist.error && <p className="text-xs text-destructive">{playlist.error}</p>}
                </div>
                <ChevronDown className={cn('size-4 shrink-0 transition-transform', isOpen && 'rotate-180')} />
              </button>
              {!playlist.isDefault && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="mr-2"
                  aria-label="Remove playlist"
                  onClick={async () => {
                    const ok = await confirm({
                      title: `Remove "${playlist.name}"?`,
                      description: 'Your practice history is kept.',
                      confirmText: 'Remove',
                      destructive: true,
                    })
                    if (ok) removePlaylist(playlist.id)
                  }}
                >
                  <Trash2 />
                </Button>
              )}
            </div>

            {isOpen && (
              <ul className="grid border-t md:grid-cols-2">
                {playlist.videos.length === 0 && (
                  <li className="p-3 text-sm text-muted-foreground">{loading ? 'Loading videos…' : 'No videos.'}</li>
                )}
                {playlist.videos.map((video, i) => (
                  <li key={video.id} className="border-b last:border-b-0 md:odd:border-r">

                    <button
                      type="button"
                      onClick={() => onPickVideo({ ...video, playlistId: playlist.id })}
                      className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-muted/60"
                    >
                      <span className="w-5 shrink-0 text-right text-xs tabular-nums text-muted-foreground">{i + 1}</span>
                      <img
                        src={thumbnailUrl(video.id)}
                        alt=""
                        loading="lazy"
                        className="aspect-video w-24 shrink-0 rounded-md bg-muted object-cover"
                      />
                      <p className="line-clamp-2 min-w-0 flex-1 text-sm">{video.title}</p>
                      {renderStatus({ session: latestByVideo.get(video.id) })}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </HomeSection>
  )
}

function VideoStatus({ session }) {
  if (!session) return null
  if (session.status === 'in-progress') {
    return <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px]">In progress</span>
  }
  const { total, graded, correct } = getScore(session)
  const band = isFullyGraded(session) && getBand('listening', { correct, total })
  return (
    <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[11px] text-primary-foreground tabular-nums">
      {graded > 0 ? `${correct}/${total}` : 'Done'}
      {band && ` · ${band.cefr}`}
    </span>
  )
}

function AddPlaylistForm({ onAdd, onAdded, onCancel }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const id = await onAdd(value)
      onAdded(id)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 rounded-lg border p-3">
      <Input
        autoFocus
        type="url"
        inputMode="url"
        placeholder="https://www.youtube.com/playlist?list=..."
        value={value}
        onChange={(e) => {
          setValue(e.target.value)
          if (error) setError('')
        }}
        aria-invalid={!!error}
        disabled={saving}
        required
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving || !value.trim()}>
          {saving ? 'Adding…' : 'Add playlist'}
        </Button>
      </div>
    </form>
  )
}
