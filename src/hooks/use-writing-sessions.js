import { useCallback, useEffect, useState } from 'react'
import { getWritingTest } from '@/data/writing'
import { emptyPicks } from '@/features/writing/model'

const STORAGE_KEY = 'toefl-lab:writing:sessions'

function load() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(value) ? value.filter((s) => getWritingTest(s.testId)) : []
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
 *   page: number,                       // 0–9 sentences, 10 email, 11 discussion
 *   sentences: (number | null)[][],     // per sentence, per blank: index of the chunk placed there
 *   email: string, discussion: string,  // texts written
 *   taskMs: { email: number, discussion: number }, // time spent on each written task
 *   ratings: { email: 0–5 | null, discussion: 0–5 | null }, // self-rating in review
 *   elapsedMs: number,
 *   createdAt, updatedAt
 * }
 */
export function useWritingSessions() {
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
      page: 0,
      sentences: test.sentences.map(emptyPicks),
      email: '',
      discussion: '',
      taskMs: { email: 0, discussion: 0 },
      ratings: { email: null, discussion: null },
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
