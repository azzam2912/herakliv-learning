// Plots of the lessons on constructive computer architecture; format as in ../signals/graphs.js.
const { log10, max } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 300) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const from = (a, b, step = 1) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);
const logFactorial = (n) => { let s = 0; for (let i = 2; i <= n; i++) s += log10(i); return s; };

/** Share of right guesses of an n-bit counter on a branch taken with probability p, from its steady distribution. */
export const counterAccuracy = (n, p) => {
  const states = 2 ** n; const r = p / (1 - p); let [all, up] = [0, 0];
  for (let i = 0; i < states; i++) { const w = r ** i; all += w; if (i >= states / 2) up += w; }
  return p * (up / all) + (1 - p) * (1 - up / all);
};

export const ARCH_GRAPHS = {
  'ak-tumpang': {
    param: { label: 'k', min: 1, max: 6, step: 1, value: 2 },
    make: (k) => { const n = from(1, 24); return [{ title: T('log₁₀ banyaknya urutan', 'log₁₀ of the number of orders'), x: n, xName: 'n', range: [0, 24], series: [{ name: T(`Rantai sepanjang ${k}`, `Chains of ${k}`), y: n.map((v) => logFactorial(v) - Math.floor(v / k) * logFactorial(k) - logFactorial(v % k)) }, { name: T('Tanpa panah', 'No arrows'), y: n.map(logFactorial) }] }]; },
  },
  'ak-tunggu': {
    param: { label: 'λ', min: 1, max: 6, step: 1, value: 3 },
    make: (lambda) => { const x = span(0, 0.5, 50); return [{ title: 'CPI', x, xName: 'load', range: [1, 2], series: [{ name: `λ = ${lambda}`, y: x.map((v) => 1 + 0.4 * v * (lambda - 1)) }, { name: 'λ = 2', y: x.map((v) => 1 + 0.4 * v) }] }]; },
  },
  'ak-dalam': {
    param: { label: 'γ (%)', min: 1, max: 20, step: 1, value: 9 },
    make: (g) => { const n = from(1, 50); const y = (c) => n.map((v) => { const t = (2000 / v + 40) * (1 + c * v); return t <= 1200 ? t : null; }); return [{ title: T('ps per instruksi', 'ps per instruction'), x: n, xName: 'n', range: [0, 1200], series: [{ name: `γ = ${g}%`, y: y(g / 100) }, { name: T('Tanpa koreksi', 'No corrections'), y: y(0) }] }]; },
  },
  'ak-tebak': {
    param: { label: T('bit', 'bits'), min: 1, max: 5, step: 1, value: 2 },
    make: (n) => { const p = span(0.005, 0.995, 198); return [{ title: T('Tebakan yang benar', 'Right guesses'), x: p, xName: 'p', range: [0.4, 1], series: [{ name: T(`${n} bit`, `${n} bit${n > 1 ? 's' : ''}`), y: p.map((v) => counterAccuracy(n, v)) }, { name: T('Tebakan tetap', 'Fixed guess'), y: p.map((v) => max(v, 1 - v)) }] }]; },
  },
  'ak-garis': {
    param: { label: 'W', min: 10, max: 200, step: 10, value: 60 },
    make: (W) => { const B = from(1, 64); return [{ title: T('Clock tambahan', 'Extra clocks'), x: B, xName: 'B', range: [0, 15], series: [{ name: T('Waktu', 'Time'), y: B.map((b) => { const t = (0.2 / b + 0.0002 * b) * (W + b); return t <= 15 ? t : null; }) }, { name: T('Meleset (%)', 'Misses (%)'), y: B.map((b) => { const m = 100 * (0.2 / b + 0.0002 * b); return m <= 15 ? m : null; }) }] }]; },
  },
  'ak-jangkau': {
    param: { label: T('tempat', 'places'), min: 16, max: 512, step: 16, value: 64 },
    make: (k) => { const e = span(4, 12, 160); const cost = (reach) => e.map((v) => 2 * max(0, 1 - reach / 2 ** v)); return [{ title: T('Bacaan tambahan per akses', 'Extra reads per access'), x: e, xName: 'log₂', range: [0, 2], series: [{ name: T(`${k} tempat`, `${k} places`), y: cost(k) }, { name: T('16 tempat', '16 places'), y: cost(16) }] }]; },
  },
  'ak-pingpong': {
    param: { label: T('clock per pindah', 'clocks per move'), min: 20, max: 300, step: 20, value: 100 },
    make: (m) => { const n = from(1, 16); return [{ title: T('Tambahan per clock', 'Increments per clock'), x: n, xName: 'N', range: [0, 4], series: [{ name: T('Baris terpisah', 'Separate lines'), y: n.map((v) => v / 4) }, { name: T('Satu baris', 'One line'), y: n.map((v) => (v === 1 ? 0.25 : 1 / m)) }] }]; },
  },
  'ak-selang': {
    param: { label: T('perbandingan', 'ratio'), min: 0.5, max: 3, step: 0.5, value: 1 },
    make: (r) => { const n = from(2, 40, 2); return [{ title: T('log₁₀ banyaknya cara', 'log₁₀ of the number of ways'), x: n, xName: 'n', range: [0, 45], series: [{ name: T('Selang-seling', 'Interleavings'), y: n.map((v) => logFactorial(v + r * v) - logFactorial(v) - logFactorial(r * v)) }] }]; },
  },
};
