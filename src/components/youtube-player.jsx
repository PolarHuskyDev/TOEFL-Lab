import { memo, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { embedUrl } from '@/lib/youtube'

/**
 * Embedded YouTube video. `hidden` hides it without unmounting (so the position is kept)
 * and pauses it, so it doesn't keep playing out of sight.
 */
export const YouTubePlayer = memo(function YouTubePlayer({ videoId, start = 0, hidden = false, className }) {
  const iframeRef = useRef(null)

  useEffect(() => {
    if (!hidden) return
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
      'https://www.youtube-nocookie.com',
    )
  }, [hidden])

  return (
    <div className={cn('relative aspect-video w-full overflow-hidden bg-black', hidden && 'hidden', className)}>
      <iframe
        ref={iframeRef}
        key={videoId}
        src={embedUrl(videoId, start)}
        title="YouTube video player"
        className="absolute inset-0 size-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  )
})
