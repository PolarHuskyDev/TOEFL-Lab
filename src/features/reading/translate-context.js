import { createContext, useContext } from 'react'

/**
 * { enabled, setEnabled, current: { key, word } | null, lookup(word, key), close(), translationOf(key) }
 * Default value: translate mode off, so components also work outside a provider.
 */
export const TranslateContext = createContext({
  enabled: false,
  setEnabled: () => {},
  current: null,
  lookup: () => {},
  close: () => {},
  translationOf: () => null,
})

export function useTranslate() {
  return useContext(TranslateContext)
}
