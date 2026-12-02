/**
 * Collapsible "How it's calculated" under the score cards: optional rows (label → value), then the
 * chain from your percentage to the band (e.g. "70% → 4.50 → 4.5"), then a note.
 */
export function BandBreakdown({ rows = [], chainLabel, chain, note, className = '-mt-4' }) {
  return (
    <details className={`rounded-lg border px-4 py-3 ${className}`}>
      <summary className="cursor-pointer text-xs text-muted-foreground">How it’s calculated</summary>
      <ul className="mt-2 flex flex-col gap-1 text-xs tabular-nums">
        {rows.map((row) => (
          <li key={row.label} className="flex justify-between gap-2">
            <span>{row.label}</span>
            <span>{row.value}</span>
          </li>
        ))}
        <li className={`flex justify-between gap-2 font-medium ${rows.length ? 'border-t pt-1' : ''}`}>
          <span>{chainLabel}</span>
          <span>{chain.join(' → ')}</span>
        </li>
      </ul>
      {note && <p className="mt-2 text-xs text-muted-foreground">{note}</p>}
    </details>
  )
}
