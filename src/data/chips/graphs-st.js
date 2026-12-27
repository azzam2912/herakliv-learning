// Plots of the lessons on computation structures; format as in ../signals/graphs.js.
const { ceil, floor, log2, max, min } = Math;
const T = (id, en = id) => ({ id, en });
const from = (a, b, step = 1) => Array.from({ length: floor((b - a) / step + 1e-9) + 1 }, (_, i) => a + i * step);
const line = (name, y) => ({ name, y });

/** Gates for any function of n inputs: muxes down to k inputs, then every function of k inputs once. */
export const shared = (n) => min(...from(0, 5).filter((k) => k <= n).map((k) => 3 * 2 ** (2 ** k) + 3 * (2 ** (n - k) - 1)));
/** Largest load of a second, less frequent task with period ratio r when the first has load u, under fixed priorities. */
export const spare = (u, r) => { const m = floor(r + 1e-9); return max(r - ceil(r - 1e-9) * u, m * (1 - u)) / r; };
/** Share of time the consumer works, with n slots, exponential times, and a producer r times as fast. */
export const busy = (n, r) => { let [term, all] = [1, 1]; for (let k = 0; k < n; k++) { term *= r; all += term; } return 1 - 1 / all; };

export const STRUCT_GRAPHS = {
  'st-biaya': {
    param: { label: T('anggaran (log₂)', 'budget (log₂)'), min: 10, max: 40, step: 1, value: 33 },
    make: (b) => { const n = from(7, 40); return [{ title: T('log₂ gerbang', 'log₂ of gates'), x: n, xName: 'n', range: [0, 45], series: [line(T('Pohon mux', 'Mux tree'), n.map((v) => log2(3) + v)), line(T('Dengan berbagi', 'With sharing'), n.map((v) => log2(shared(v)))), line(T('Batas Shannon', 'Shannon\'s bound'), n.map((v) => v - 1 - log2(v))), line(T('Anggaran', 'Budget'), n.map(() => b))] }]; },
  },
  'st-kedip': {
    param: { label: T('tunda inverter', 'inverter delay'), min: 0, max: 2, step: 0.1, value: 1 },
    make: (d) => { const t = from(0, 12, 0.05); const s = (v) => (v < 2 || v >= 8 ? 1 : 0); const late = (v) => 1 - s(v - d); const out = (v) => (s(v) || late(v) ? 1 : 0);
      return [{ title: T('Sinyal, a = b = 1', 'Signals, a = b = 1'), x: t, xName: 't', range: [0, 8], series: [line('s', t.map((v) => 6.4 + 1.2 * s(v))), line(T('s dibalik', 's inverted'), t.map((v) => 4.4 + 1.2 * late(v))), line('sa + s̅b', t.map((v) => 2.4 + 1.2 * out(v))), line(T('dengan ab', 'with ab'), t.map(() => 1.6))] }]; },
  },
  'st-lipat': {
    param: { label: 'q', min: 1, max: 31, step: 2, value: 3 },
    make: (q) => { const k = from(0, 10); return [{ title: T('log₂ banyaknya state', 'log₂ of the states'), x: k, xName: 'k', range: [0, 16], series: [line(T('Semua sisa', 'All remainders'), k.map((v) => log2(q) + v)), line(T('Mesin terkecil', 'Smallest machine'), k.map((v) => log2(q + v)))] }]; },
  },
  'st-tenggat': {
    param: { label: 'T₂/T₁', min: 1, max: 4, step: 0.1, value: 1.4 },
    make: (r) => { const u = from(0, 1, 0.01); return [{ title: 'U₂', x: u, xName: 'U₁', range: [0, 1], series: [line('EDF', u.map((v) => 1 - v)), line(T('Prioritas tetap, tepat', 'Fixed priority, exact'), u.map((v) => spare(v, r))), line(T('Batas hiperbolik', 'Hyperbolic bound'), u.map((v) => 2 / (1 + v) - 1)), line('Liu, Layland', u.map((v) => max(0, 2 * (2 ** 0.5 - 1) - v)))] }]; },
  },
  'st-penampung': {
    param: { label: T('produsen : konsumen', 'producer : consumer'), min: 0.5, max: 2, step: 0.05, value: 1 },
    make: (r) => { const n = from(1, 30); return [{ title: T('Konsumen sibuk (%)', 'Consumer busy (%)'), x: n, xName: 'n', range: [0, 100], series: [line(T('Dengan n tempat', 'With n slots'), n.map((v) => 100 * busy(v, r))), line(T('Buffer tak terbatas', 'Unlimited buffer'), n.map(() => 100 * min(1, r)))] }]; },
  },
  'st-jumlah': {
    param: { label: 'log₂ n', min: 4, max: 30, step: 1, value: 20 },
    make: (k) => { const p = from(0, 30); return [{ title: T('log₂ percepatan', 'log₂ of the speed-up'), x: p, xName: 'log₂ p', range: [0, 30], series: [line(T('Sempurna', 'Perfect'), p), line(T('Menjumlah', 'Adding'), p.map((q) => { const w = min(q, k); return log2((2 ** k - 1) / (2 ** (k - w) - 1 + w)); }))] }]; },
  },
};
