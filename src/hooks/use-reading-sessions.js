import { useCallback, useEffect, useState } from 'react'
import { getReadingTest } from '@/data/reading'
import { emptyAnswers } from '@/features/reading/model'

const STORAGE_KEY = 'toefl-lab:reading:sessions'

function load() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY))
    // Drop sessions whose test no longer exists.
    return Array.isArray(value) ? value.filter((s) => getReadingTest(s.testId)) : []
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
 *   id, testId,
 *   status: 'in-progress' | 'finished',
 *   module: number,            // current module; earlier modules are locked
 *   page: number,              // current page inside the module
 *   answers: (string | null)[][], // [module][question]: letters typed or 'A'-'D'
 *   lookups: { word, module, page, at }[], // words translated while practicing (word = glossary key)
 *   elapsedMs: number,         // time spent practicing; only runs while the test is open (see ExamTimer)
 *   createdAt, updatedAt
 * }
 */
export function useReadingSessions() {
  const [sessions, setSessions] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
    } catch {
      // storage full or unavailable: keep working in memory
    }
  }, [sessions])

  const createSession = useCallback((test) => {
    const now = Date.now()
    const session = {
      id: newId(),
      testId: test.id,
      status: 'in-progress',
      module: 0,
      page: 0,
      answers: emptyAnswers(test),
      lookups: [],
      elapsedMs: 0,
      createdAt: now,
      updatedAt: now,
    }
    setSessions((prev) => [session, ...prev])
    return session.id
  }, [])

  /** patch can be an object or a function (session) => partialSession */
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
    setSessions((prev) => prev.filter((s) => s.id !== id))
  }, [])

  return { sessions, createSession, updateSession, deleteSession }
}
