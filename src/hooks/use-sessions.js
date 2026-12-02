import { useCallback, useEffect, useMemo, useState } from 'react'
import { emptySection } from '@/features/listening/score'

const STORAGE_KEY = 'toefl-lab:listening:sessions'
const KEYS_STORAGE_KEY = 'toefl-lab:listening:keys'

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage full or unavailable: keep working in memory
  }
}

/** Sessions saved before sections existed had answers/key at the top level. */
function migrate(session) {
  if (Array.isArray(session.sections)) return session
  const migrated = {
    ...session,
    section: 0,
    sections: [{ answers: session.answers?.length ? session.answers : [null], key: session.key ?? [] }],
  }
  delete migrated.answers
  delete migrated.key
  return migrated
}

/** Answer keys live per video (see `keys` below), not inside sessions. */
function stripKeys(session) {
  return { ...session, sections: session.sections.map(({ answers }) => ({ answers })) }
}

/**
 * Keys used to be saved per session. The first time, they are merged into one key per video:
 * newer sessions win, but only for the questions they had graded.
 */
function keysFromSessions(sessions) {
  const keys = {}
  const oldestFirst = [...sessions].sort((a, b) => a.updatedAt - b.updatedAt)
  for (const s of oldestFirst) {
    s.sections.forEach((section, si) => {
      section.key?.forEach((option, i) => {
        if (!option) return
        keys[s.videoId] ??= []
        keys[s.videoId][si] ??= []
        keys[s.videoId][si][i] = option
      })
    })
  }
  return keys
}

function load() {
  const value = read(STORAGE_KEY)
  const sessions = Array.isArray(value) ? value.map(migrate) : []
  const saved = read(KEYS_STORAGE_KEY)
  const keys = saved && typeof saved === 'object' ? saved : keysFromSessions(sessions)
  return { sessions: sessions.map(stripKeys), keys }
}

function newId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

/**
 * Session shape (as returned by the hook):
 * {
 *   id, videoId, start, url, title, playlistId,
 *   status: 'in-progress' | 'finished',
 *   section: number,            // index of the current section
 *   current: number,            // index of the question inside the current section
 *   sections: {
 *     answers: ('A'|'B'|'C'|'D'|null)[],
 *     key: ('A'|'B'|'C'|'D'|null)[], // correct answers: the video's saved key, shared by all its attempts
 *   }[],
 *   elapsedMs: number,          // time spent practicing; only runs while practice is open (see ExamTimer)
 *   createdAt, updatedAt
 * }
 *
 * Keys are stored once per video ({ [videoId]: key[][] }, one key per section), so every attempt
 * of the same video is graded automatically, and editing the key regrades all of them.
 */
export function useSessions() {
  const [initial] = useState(load)
  const [stored, setStored] = useState(initial.sessions)
  const [keys, setKeys] = useState(initial.keys)

  useEffect(() => write(STORAGE_KEY, stored), [stored])
  useEffect(() => write(KEYS_STORAGE_KEY, keys), [keys])

  const sessions = useMemo(
    () =>
      stored.map((s) => ({
        ...s,
        sections: s.sections.map((section, i) => ({ ...section, key: keys[s.videoId]?.[i] ?? [] })),
      })),
    [stored, keys],
  )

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
      section: 0,
      current: 0,
      sections: [emptySection()],
      elapsedMs: 0,
      createdAt: now,
      updatedAt: now,
    }
    setStored((prev) => [stripKeys(session), ...prev])
    return session.id
  }, [])

  /**
   * patch can be an object or a function (session) => partialSession.
   * The function gets the stored session, whose sections have answers only (use setKey for keys).
   */
  const updateSession = useCallback((id, patch) => {
    setStored((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s
        const changes = typeof patch === 'function' ? patch(s) : patch
        return stripKeys({ ...s, ...changes, updatedAt: Date.now() })
      }),
    )
  }, [])

  /** Sets (or clears, when tapping the same option) the correct answer of a question for a whole video. */
  const setKey = useCallback((videoId, sectionIndex, index, option) => {
    setKeys((prev) => {
      const video = [...(prev[videoId] ?? [])]
      const key = [...(video[sectionIndex] ?? [])]
      key[index] = key[index] === option ? null : option
      video[sectionIndex] = key
      return { ...prev, [videoId]: video }
    })
  }, [])

  const deleteSession = useCallback((id) => {
    setStored((prev) => prev.filter((s) => s.id !== id))
  }, [])

  return { sessions, createSession, updateSession, deleteSession, setKey }
}
