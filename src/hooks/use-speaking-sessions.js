import { useCallback, useEffect, useRef, useState } from 'react'
import { deleteRecording } from '@/lib/recordings-db'
import { PARTS } from '@/features/speaking/parts'

const STORAGE_KEY = 'toefl-lab:speaking:sessions'

/** Sessions from before the two-part split had one `recording`, stored under the session id. */
function migrate(session) {
  if (session.recordings) return session
  const { recording, ...rest } = session
  return {
    ...rest,
    activePart: PARTS[0].id,
    recordings: recording ? { full: { ...recording, key: session.id } } : {},
  }
}

function load() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(value) ? value.map(migrate) : []
  } catch {
    return []
  }
}

function newId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

/**
 * Session shape:
 * {
 *   id, videoId, start, url, title, playlistId,
 *   status: 'in-progress' | 'finished',
 *   activePart: 'repeat' | 'interview',   // part selected to record next
 *   recordings: {                         // one per part (see features/speaking/parts); `full` only on old sessions
 *     [partId]: { key, mimeType, size, durationMs, recordedAt }, // the audio itself is in IndexedDB under `key`
 *   },
 *   scores?: { repeat: (0–5 | null)[7], interview: (0–5 | null)[4] }, // ETS 0–5 score per item, set in review
 *   scoredBy?: 'me' | 'teacher',
 *   createdAt, updatedAt
 * }
 */
export function useSpeakingSessions() {
  const [sessions, setSessions] = useState(load)
  const sessionsRef = useRef(sessions)

  useEffect(() => {
    sessionsRef.current = sessions
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
    } catch {
      // storage full or unavailable: keep working in memory
    }
  }, [sessions])

  const createSession = useCallback(({ videoId, start = 0, url, title = '', playlistId = null }) => {
    const now = Date.now()
    const session = {
      id: newId(),
      videoId,
      start,
      url,
      title,
      playlistId,
      status: 'in-progress',
      activePart: PARTS[0].id,
      recordings: {},
      createdAt: now,
      updatedAt: now,
    }
    setSessions((prev) => [session, ...prev])
    return session.id
  }, [])

  /** patch can be an object or a function (session) => partialSession. */
  const updateSession = useCallback((id, patch) => {
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s
        const changes = typeof patch === 'function' ? patch(s) : patch
        return { ...s, ...changes, updatedAt: Date.now() }
      }),
    )
  }, [])

  const deleteSession = useCallback((id) => {
    const session = sessionsRef.current.find((s) => s.id === id)
    for (const recording of Object.values(session?.recordings ?? {})) {
      deleteRecording(recording.key).catch(() => {})
    }
    setSessions((prev) => prev.filter((s) => s.id !== id))
  }, [])

  return { sessions, createSession, updateSession, deleteSession }
}
