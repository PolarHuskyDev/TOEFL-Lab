import { useEffect, useRef, useState } from 'react'
import { Timer } from 'lucide-react'
import { formatDuration } from '@/lib/time'
import { cn } from '@/lib/utils'

const SAVE_EVERY_MS = 10_000

/**
 * Stopwatch for an attempt. It only runs while mounted and the app is visible, so leaving the
 * exam (or sending the app to the background) pauses it, and opening it again resumes it.
 *
 * `elapsedMs` is the time already saved in the session. The running part is saved by calling
 * `onAddTime(ms)` with the extra time: every few seconds, when the app is hidden, and on unmount.
 * Tapping the timer hides the digits (like the real test) without stopping it.
 */
export function ExamTimer({ elapsedMs = 0, onAddTime, limitMs, className }) {
  const startRef = useRef(null)
  const addRef = useRef(onAddTime)
  const [now, setNow] = useState(() => Date.now())
  // Mirror of startRef for rendering (refs can't be read during render).
  const [start, setStart] = useState(null)
  const [shown, setShown] = useState(true)

  useEffect(() => {
    addRef.current = onAddTime
  })

  useEffect(() => {
    function flush() {
      if (startRef.current == null) return
      const at = Date.now()
      const delta = at - startRef.current
      startRef.current = at
      setStart(at)
      if (delta > 0) addRef.current(delta)
    }
    function resume() {
      const at = Date.now()
      if (startRef.current == null && document.visibilityState === 'visible') {
        startRef.current = at
        setStart(at)
      }
      setNow(at)
    }
    function onVisibility() {
      if (document.visibilityState === 'visible') resume()
      else {
        flush()
        startRef.current = null
        setStart(null)
      }
    }

    resume()
    const tick = setInterval(() => setNow(Date.now()), 1000)
    const save = setInterval(flush, SAVE_EVERY_MS)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', flush)
    return () => {
      clearInterval(tick)
      clearInterval(save)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', flush)
      flush()
      startRef.current = null
    }
  }, [])

  const running = start == null ? 0 : Math.max(0, now - start)
  const total = elapsedMs + running
  // With a limit it counts down, and keeps counting (as "+m:ss") once time is up.
  const over = limitMs != null && total > limitMs
  const label =
    limitMs == null ? formatDuration(total) : over ? `+${formatDuration(total - limitMs)}` : formatDuration(limitMs - total)

  return (
    <button
      type="button"
      onClick={() => setShown((v) => !v)}
      aria-label={shown ? `${limitMs == null ? 'Time' : over ? 'Over time by' : 'Time left'} ${label}, tap to hide` : 'Show time'}
      className={cn(
        'flex h-8 items-center gap-1.5 rounded-md px-2 text-sm tabular-nums text-muted-foreground hover:bg-accent',
        over && 'text-destructive',
        className,
      )}
    >
      <Timer className="size-4" />
      {shown && <span>{label}</span>}
    </button>
  )
}
