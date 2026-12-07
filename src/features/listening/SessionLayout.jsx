import { useState } from 'react'
import { Video, VideoOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SessionShell } from '@/components/session-shell'
import { YouTubePlayer } from '@/components/youtube-player'
import { cn } from '@/lib/utils'

/**
 * Shared shell for practice and review. Keeping the header and the player here means
 * switching between both views (Finish / Keep practicing) doesn't remount the video.
 * The video is shown while practicing and hidden in review; the header button toggles it.
 * Video and content sit side by side on desktop.
 */
export function SessionLayout({ session, title, subtitle = 'Listening practice', review = false, timer, onExit, children }) {
  const [videoShown, setVideoShown] = useState(!review)
  const [prevReview, setPrevReview] = useState(review)
  if (review !== prevReview) {
    setPrevReview(review)
    setVideoShown(!review)
  }

  return (
    <SessionShell
      title={session.title || title}
      subtitle={review ? 'Review' : subtitle}
      onExit={onExit}
      actions={
        <>
          {timer}
          <Button
            variant="ghost"
            size="sm"
            aria-label={videoShown ? 'Hide video' : 'Show video'}
            aria-pressed={videoShown}
            onClick={() => setVideoShown((v) => !v)}
          >
            {videoShown ? <VideoOff data-icon="inline-start" /> : <Video data-icon="inline-start" />}
            <span className="hidden sm:inline">{videoShown ? 'Hide video' : 'Show video'}</span>
          </Button>
        </>
      }
    >
      <div
        className={cn(
          'mx-auto flex min-h-0 w-full flex-1 flex-col lg:flex-row lg:gap-6 lg:p-6',
          !videoShown && 'lg:max-w-3xl',
        )}
      >
        <div className={cn('shrink-0 lg:w-[58%] lg:self-start', !videoShown && 'hidden')}>
          <YouTubePlayer
            videoId={session.videoId}
            start={session.start}
            hidden={!videoShown}
            className="md:rounded-lg"
          />
        </div>
        <div className="flex min-h-0 flex-1 flex-col lg:overflow-hidden lg:rounded-lg lg:border">{children}</div>
      </div>
    </SessionShell>
  )
}
