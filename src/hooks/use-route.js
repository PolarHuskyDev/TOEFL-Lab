import { useCallback, useEffect, useState } from 'react'

export const AREAS = ['listening', 'reading', 'writing', 'speaking']
const AREA_KEY = 'toefl-lab:area'

function savedArea() {
  try {
    const value = localStorage.getItem(AREA_KEY)
    return AREAS.includes(value) ? value : 'listening'
  } catch {
    return 'listening'
  }
}

/**
 * Reads the hash: `#/writing` is the Writing home, `#/writing/<sessionId>` an open attempt.
 * Without a hash, the last area visited is shown.
 */
function parse() {
  const [area, sessionId] = window.location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent)
  if (!AREAS.includes(area)) return { area: savedArea(), sessionId: null }
  return { area, sessionId: sessionId || null }
}

function toHash({ area, sessionId }) {
  return sessionId ? `#/${area}/${encodeURIComponent(sessionId)}` : `#/${area}`
}

/**
 * The open screen lives in the URL hash, so an attempt can be linked to and the browser's
 * back button returns home. Hash routing also works in the Android app (file URLs).
 */
export function useRoute() {
  const [route, setRoute] = useState(parse)

  useEffect(() => {
    const onChange = () => setRoute(parse())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(AREA_KEY, route.area)
    } catch {
      // ignore
    }
  }, [route.area])

  const navigate = useCallback((next, { replace = false } = {}) => {
    const hash = toHash(next)
    if (hash !== window.location.hash) {
      if (replace) window.history.replaceState(null, '', hash)
      else window.history.pushState(null, '', hash)
    }
    setRoute(next)
  }, [])

  return [route, navigate]
}
