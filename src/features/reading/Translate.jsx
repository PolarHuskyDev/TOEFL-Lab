import { useCallback, useMemo, useState } from 'react'
import { Languages, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { tokenize } from '@/lib/words'
import { cn } from '@/lib/utils'
import { TranslateContext, useTranslate } from './translate-context'

/**
 * Translate mode for a reading test. `onLookup(key)` is called on every tapped word
 * (omit it to translate without recording, e.g. in review).
 */
export function TranslateProvider({ glossary, onLookup, children }) {
  const [enabled, setEnabledState] = useState(false)
  const [current, setCurrent] = useState(null)

  const setEnabled = useCallback((value) => {
    setEnabledState(value)
    if (!value) setCurrent(null)
  }, [])

  const lookup = useCallback(
    (word, key) => {
      setCurrent({ word, key })
      onLookup?.(key)
    },
    [onLookup],
  )

  const value = useMemo(
    () => ({
      enabled,
      setEnabled,
      current,
      lookup,
      close: () => setCurrent(null),
      translationOf: (key) => glossary?.[key] ?? null,
    }),
    [enabled, setEnabled, current, lookup, glossary],
  )

  return <TranslateContext.Provider value={value}>{children}</TranslateContext.Provider>
}

/** Header button that turns translate mode on and off. */
export function TranslateToggle() {
  const { enabled, setEnabled } = useTranslate()
  return (
    <Button
      variant={enabled ? 'default' : 'ghost'}
      size="icon"
      aria-label={enabled ? 'Stop translating words' : 'Translate words'}
      aria-pressed={enabled}
      onClick={() => setEnabled(!enabled)}
    >
      <Languages />
    </Button>
  )
}

/** Text whose words can be tapped to translate them while translate mode is on. */
export function Translatable({ text }) {
  const { enabled, current, lookup } = useTranslate()
  const parts = useMemo(() => (enabled ? tokenize(text) : null), [enabled, text])
  if (!parts) return text

  return parts.map((part, i) =>
    part.type === 'text' ? (
      part.value
    ) : (
      <span
        key={i}
        role="button"
        tabIndex={0}
        onClick={(e) => {
          e.stopPropagation()
          lookup(part.value, part.key)
        }}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return
          e.preventDefault()
          e.stopPropagation()
          lookup(part.value, part.key)
        }}
        className={cn(
          'cursor-pointer rounded-sm underline decoration-muted-foreground/40 decoration-dotted underline-offset-4 hover:bg-primary/10',
          current?.key === part.key && 'bg-primary/15 decoration-primary',
        )}
      >
        {part.value}
      </span>
    ),
  )
}

/** Bar above the footer with the translation of the last tapped word. */
export function TranslationPanel() {
  const { enabled, current, close, translationOf } = useTranslate()
  if (!enabled) return null

  const translation = current && translationOf(current.key)

  return (
    <div className="shrink-0 border-t px-3 py-2">
      <div
        role="status"
        aria-live="polite"
        className="flex items-start gap-3 rounded-lg bg-muted p-3"
      >
        <Languages className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
        {current ? (
          <p className="min-w-0 flex-1 text-base">
            <span className="font-semibold">{current.word}</span>
            <span className="text-muted-foreground"> → </span>
            {translation ?? <span className="text-muted-foreground">No translation available</span>}
          </p>
        ) : (
          <p className="min-w-0 flex-1 text-sm text-muted-foreground">Tap a word to translate it.</p>
        )}
        {current && (
          <button type="button" aria-label="Close translation" onClick={close} className="shrink-0 text-muted-foreground">
            <X className="size-5" />
          </button>
        )}
      </div>
    </div>
  )
}
