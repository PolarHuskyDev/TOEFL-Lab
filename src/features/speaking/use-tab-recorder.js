import { useCallback, useEffect, useRef, useState } from 'react'

/** Preferred first: .m4a plays everywhere (phones, WhatsApp); .webm is Chrome's fallback. */
const MIME_TYPES = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm']

export const isRecordingSupported =
  typeof window !== 'undefined' &&
  typeof navigator.mediaDevices?.getDisplayMedia === 'function' &&
  typeof navigator.mediaDevices?.getUserMedia === 'function' &&
  typeof MediaRecorder !== 'undefined'

function pickMimeType() {
  return MIME_TYPES.find((type) => MediaRecorder.isTypeSupported(type)) ?? ''
}

class RecorderError extends Error {}

/** Returns a function that reads the source's current peak level, 0–1. */
function levelMeter(ctx, source) {
  const analyser = ctx.createAnalyser()
  analyser.fftSize = 512
  source.connect(analyser)
  const samples = new Uint8Array(analyser.fftSize)
  return () => {
    analyser.getByteTimeDomainData(samples)
    let peak = 0
    for (const v of samples) peak = Math.max(peak, Math.abs(v - 128))
    return Math.min(1, peak / 64)
  }
}

/**
 * The tab capture is kept open after a recording stops, so "Record again" doesn't ask for
 * permission again. It is released when the user leaves the practice (see releaseTabCapture)
 * or clicks Chrome's "Stop sharing".
 */
let sharedTab = null

const isLive = (stream) => stream?.getTracks().every((t) => t.readyState === 'live')

async function getTabCapture() {
  if (isLive(sharedTab)) return sharedTab
  releaseTabCapture()
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: true, // required by the API; only the audio is recorded
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    preferCurrentTab: true,
    selfBrowserSurface: 'include',
    surfaceSwitching: 'exclude',
    systemAudio: 'exclude',
  })
  if (stream.getAudioTracks().length === 0) {
    stream.getTracks().forEach((t) => t.stop())
    throw new RecorderError('No tab audio was shared. Choose "This tab" and turn on "Also share tab audio".')
  }
  sharedTab = stream
  return stream
}

export function releaseTabCapture() {
  sharedTab?.getTracks().forEach((t) => t.stop())
  sharedTab = null
}

function readableError(err) {
  if (err instanceof RecorderError) return err.message
  if (err?.name === 'NotAllowedError') return 'Permission denied. Allow tab sharing and the microphone to record.'
  if (err?.name === 'NotFoundError') return 'No microphone found.'
  return err?.message || 'Could not start recording.'
}

/**
 * Records this browser tab's audio (the YouTube video) mixed with the microphone into one file.
 * Uses tab capture (getDisplayMedia), so it only works in Chrome / Edge on a computer:
 * the user has to pick "This tab" and keep "Also share tab audio" on.
 *
 * status: 'idle' | 'starting' | 'recording' | 'paused' | 'stopping'
 * onComplete(blob, { mimeType, durationMs }) is called once the recording is stopped.
 */
export function useTabRecorder({ onComplete }) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [elapsedMs, setElapsedMs] = useState(0)
  const [levels, setLevels] = useState({ mic: 0, tab: 0 })
  const rec = useRef(null)
  const onCompleteRef = useRef(onComplete)
  useEffect(() => {
    onCompleteRef.current = onComplete
  })

  /** Time recorded so far, not counting pauses. */
  const recordedMs = useCallback(() => {
    const r = rec.current
    if (!r) return 0
    return r.doneMs + (r.resumedAt ? performance.now() - r.resumedAt : 0)
  }, [])

  const cleanup = useCallback(() => {
    const r = rec.current
    if (!r) return
    cancelAnimationFrame(r.raf)
    clearInterval(r.tick)
    // The tab capture stays open for the next recording; only the mic is closed.
    r.tab?.getTracks().forEach((t) => t.removeEventListener('ended', r.onEnded))
    r.mic?.getTracks().forEach((t) => t.stop())
    r.ctx?.close().catch(() => {})
    rec.current = null
    setLevels({ mic: 0, tab: 0 })
  }, [])

  const stop = useCallback(() => {
    const r = rec.current
    if (!r || r.recorder.state === 'inactive') return
    r.doneMs = recordedMs()
    r.resumedAt = null
    setStatus('stopping')
    r.recorder.stop()
  }, [recordedMs])

  const start = useCallback(async () => {
    if (rec.current) return
    setError('')
    setElapsedMs(0)
    setStatus('starting')
    const r = { tab: null, mic: null, ctx: null, doneMs: 0, resumedAt: null }
    rec.current = r
    try {
      r.tab = await getTabCapture()
      const tabAudio = r.tab.getAudioTracks()

      // Echo cancellation keeps the video (playing through speakers) out of the mic: it is already in the tab track.
      r.mic = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      })

      const ctx = new AudioContext()
      r.ctx = ctx
      const out = ctx.createMediaStreamDestination()
      const tabSource = ctx.createMediaStreamSource(new MediaStream(tabAudio))
      tabSource.connect(out)
      const micSource = ctx.createMediaStreamSource(r.mic)
      micSource.connect(out)

      const micMeter = levelMeter(ctx, micSource)
      const tabMeter = levelMeter(ctx, tabSource)
      const meter = () => {
        setLevels({ mic: micMeter(), tab: tabMeter() })
        r.raf = requestAnimationFrame(meter)
      }
      meter()

      const mimeType = pickMimeType()
      const recorder = new MediaRecorder(out.stream, mimeType ? { mimeType, audioBitsPerSecond: 128_000 } : undefined)
      r.recorder = recorder
      const chunks = []
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data)
      }
      recorder.onstop = () => {
        const type = recorder.mimeType || mimeType || 'audio/webm'
        const blob = new Blob(chunks, { type })
        const durationMs = r.doneMs
        cleanup()
        setStatus('idle')
        if (blob.size > 0) onCompleteRef.current?.(blob, { mimeType: type, durationMs })
      }

      // Clicking Chrome's "Stop sharing" ends the tab tracks: save what was recorded.
      r.onEnded = stop
      r.tab.getTracks().forEach((t) => t.addEventListener('ended', r.onEnded))

      recorder.start(1000)
      r.resumedAt = performance.now()
      r.tick = setInterval(() => setElapsedMs(recordedMs()), 250)
      setStatus('recording')
    } catch (err) {
      cleanup()
      setStatus('idle')
      if (err?.name !== 'AbortError') setError(readableError(err))
    }
  }, [cleanup, recordedMs, stop])

  const pause = useCallback(() => {
    const r = rec.current
    if (r?.recorder?.state !== 'recording') return
    r.recorder.pause()
    r.doneMs = recordedMs()
    r.resumedAt = null
    setElapsedMs(r.doneMs)
    setStatus('paused')
  }, [recordedMs])

  const resume = useCallback(() => {
    const r = rec.current
    if (r?.recorder?.state !== 'paused') return
    r.recorder.resume()
    r.resumedAt = performance.now()
    setStatus('recording')
  }, [])

  /** Leaving the page mid-recording keeps what was recorded. */
  useEffect(() => () => stop(), [stop])

  useEffect(() => {
    if (status !== 'recording' && status !== 'paused') return
    const warn = (e) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [status])

  return { status, error, elapsedMs, levels, start, pause, resume, stop }
}
