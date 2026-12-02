import { useState } from 'react'
import { ArrowLeft, Video, VideoOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { YouTubePlayer } from '@/components/youtube-player'
import { cn } from '@/lib/utils'

/**
 * Shared shell for practice and review. Keeping the header and the player here means
 * switching between both views (Finish / Keep practicing) doesn't remount the video.
 * The video is shown while practicing and hidden in review; the header button toggles it.
 * Phones/tablets stack video and content; desktop puts them side by side.
 */
export function SessionLayout({ session, title, review = false, timer, onExit, children }) {
  const [videoShown, setVideoShown] = useState(!review)
  const [prevReview, setPrevReview] = useState(review)
  if (review !== prevReview) {
    setPrevReview(review)
    setVideoShown(!review)
  }

  return (
    <div
      className={cn(
        'mx-auto flex h-(--app-height) w-full max-w-md flex-col md:max-w-2xl',
        videoShown ? 'lg:max-w-7xl' : 'lg:max-w-3xl',
      )}
    >
      <header className="flex items-center gap-2 px-2 py-2">
        <Button variant="ghost" size="icon" aria-label="Back to home" onClick={onExit}>
          <ArrowLeft />
        </Button>
        <p className="min-w-0 flex-1 truncate text-sm font-medium">{session.title || title}</p>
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
        <ThemeToggle />
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row lg:gap-6 lg:px-4 lg:pb-4">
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
    </div>
  )
}
