/**
 * TOEFL iBT 1–6 bands (since Jan 2026) and their CEFR level.
 * `min` is the lowest old 0–30 section score that reaches each band, per section, from the ETS
 * concordance table: https://www.ets.org/toefl/institutions/ibt/score-scale-update.html
 * (Speaking: "A banded score scale for the TOEFL iBT test", ETS 2026, table 6).
 */
const BANDS = [
  { band: 6, cefr: 'C2', min: { reading: 29, listening: 28, speaking: 28 } },
  { band: 5.5, cefr: 'C1', min: { reading: 27, listening: 26, speaking: 27 } },
  { band: 5, cefr: 'C1', min: { reading: 24, listening: 22, speaking: 25 } },
  { band: 4.5, cefr: 'B2', min: { reading: 22, listening: 20, speaking: 23 } },
  { band: 4, cefr: 'B2', min: { reading: 18, listening: 17, speaking: 20 } },
  { band: 3.5, cefr: 'B1', min: { reading: 12, listening: 13, speaking: 18 } },
  { band: 3, cefr: 'B1', min: { reading: 6, listening: 9, speaking: 16 } },
  { band: 2.5, cefr: 'A2', min: { reading: 4, listening: 6, speaking: 13 } },
  { band: 2, cefr: 'A2', min: { reading: 3, listening: 4, speaking: 10 } },
  { band: 1.5, cefr: 'A1', min: { reading: 2, listening: 2, speaking: 5 } },
  { band: 1, cefr: 'A1', min: { reading: 0, listening: 0, speaking: 0 } },
]

/**
 * Estimated band and CEFR level for a section score: the percent correct is scaled to the old
 * 0–30 score and looked up in the ETS table. Only an estimate: the real test is adaptive and
 * weights questions by difficulty.
 * @param {'reading' | 'listening' | 'speaking'} section
 */
export function getBand(section, { correct, total }) {
  const raw = total > 0 ? Math.round((correct / total) * 30) : 0
  const { band, cefr } = BANDS.find((b) => raw >= b.min[section])
  return { band, cefr, raw }
}

/** The steps from percentage to band, for "How it's calculated": ["80%", "24/30", "5.0"]. */
export function bandChain({ correct, total }, { raw, band }) {
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0
  return [`${percent}%`, `${raw}/30`, band.toFixed(1)]
}

export const BAND_NOTE =
  'Your percentage is scaled to the old 0–30 section score and converted to the 1–6 band with the ETS table. The real test is adaptive and weights questions by difficulty, so your official score may differ.'
