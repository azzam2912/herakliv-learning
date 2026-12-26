// Numbers with SI prefixes: "2.2k", "4,7 mA", "100n", "3meg".
// m = milli and M = mega (case matters); "meg" also works, as in SPICE.

const PREFIX = { f: 1e-15, p: 1e-12, n: 1e-9, u: 1e-6, µ: 1e-6, μ: 1e-6, m: 1e-3, k: 1e3, K: 1e3, M: 1e6, meg: 1e6, G: 1e9 };
const RE = /^([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?)\s*(meg|[fpnuµμmkKMG])?\s*(?:rad\/s|rad|m\/s|ohms?|Ohms?|Ω|Ω|Hz|VA|var|V[·.]?s|A\/s|V|A|F|H|W|S|J|s|dB|°|%|λ)?$/;

/** Parse a number with an optional prefix and unit. Returns NaN when it can't be read. */
export function parseSI(text) {
  const m = RE.exec(String(text).trim().replace(/−/g, '-'));
  if (!m) return NaN;
  return Number(m[1].replace(',', '.')) * (m[2] ? PREFIX[m[2]] : 1);
}

const STEPS = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']];

/** 0.0047 → "4.7 mA" (3 significant digits by default). */
export function formatSI(x, unit = '', digits = 3) {
  if (!Number.isFinite(x)) return '?';
  if (Math.abs(x) < (unit === 'F' ? 1e-16 : 1e-13)) return `0 ${unit}`.trim();
  let [scale, prefix] = STEPS.find(([s]) => Math.abs(x) >= s) || STEPS[STEPS.length - 1];
  let n = Number((x / scale).toPrecision(digits));
  // 999.96 rounds up to 1000: move to the next prefix.
  if (Math.abs(n) >= 1000) {
    const i = STEPS.findIndex(([s]) => s === scale);
    if (i > 0) { [scale, prefix] = STEPS[i - 1]; n = Number((x / scale).toPrecision(digits)); }
  }
  return `${String(n).replace('-', '−')} ${prefix}${unit}`.trim();
}

/** Units that never take a prefix (degrees, dB, plain ratios) are shown as ordinary numbers. */
export const showAnswer = (x, unit) => (['', '°', '%', 'dB', 'λ', 'A/s', 'rad/s', 'rad', 'm/s'].includes(unit)
  ? `${String(Number(x.toPrecision(4))).replace('-', '−')} ${unit}`.trim() : formatSI(x, unit, 4));

/** "right" | "prefix" (right digits, wrong power of ten) | "sign" | "wrong" | "unreadable" */
export function checkAnswer(text, expected, tol = 0.02) {
  const x = parseSI(text);
  if (Number.isNaN(x)) return 'unreadable';
  const close = (a, b) => Math.abs(a - b) <= Math.max(Math.abs(b) * tol, 1e-12);
  if (close(x, expected)) return 'right';
  if (x === 0 || expected === 0) return 'wrong';
  if (close(-x, expected)) return 'sign';
  for (const p of [3, 6, 9]) {
    if (close(x * 10 ** p, expected) || close(x / 10 ** p, expected)) return 'prefix';
  }
  return 'wrong';
}
