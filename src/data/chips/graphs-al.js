// Plots of the lessons on advanced computer architecture; format as in ../signals/graphs.js.
const { ceil, exp, floor, log10, max, min, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const from = (a, b, step = 1) => Array.from({ length: floor((b - a) / step + 1e-9) + 1 }, (_, i) => a + i * step);
const cut = (top) => (v) => (v <= top ? v : null);
const line = (name, y) => ({ name, y });

/** Useful share of clocks with n threads whose run and wait times are exponential; ratio = wait / run. */
export const randomThreads = (n, ratio) => { let [term, all] = [1, 1]; for (let k = 1; k <= n; k++) { term *= (n - k + 1) / ratio; all += term; } return 1 - 1 / all; };
/** Reliability of a majority of n copies that each work with probability R. */
export const majority = (n, R) => { let [sum, choose] = [0, 1]; for (let k = 0; k <= n; k++) { if (2 * k > n) sum += choose * R ** k * (1 - R) ** (n - k); choose = (choose * (n - k)) / (k + 1); } return sum; };

export const MODERN_GRAPHS = {
  'al-inti': {
    param: { label: T('paralel (%)', 'parallel (%)'), min: 50, max: 99, step: 1, value: 90 },
    make: (p) => { const f = p / 100; const r = from(1, 256); return [{ title: T('Percepatan', 'Speed-up'), x: r, xName: 'r', range: [0, f > 0.97 ? 180 : f > 0.92 ? 100 : 60], series: [line(T('Inti sama besar', 'Equal cores'), r.map((v) => 1 / ((1 - f) / sqrt(v) + (f * sqrt(v)) / 256))), line(T('Satu besar, sisanya kecil', 'One large, the rest small'), r.map((v) => 1 / ((1 - f) / sqrt(v) + f / (sqrt(v) + 256 - v))))] }]; },
  },
  'al-nano': {
    param: { label: T('baris berbeda (%)', 'different lines (%)'), min: 5, max: 100, step: 5, value: 60 },
    make: (d) => { const L = from(20, 1000, 20); const D = (v) => max(2, floor((v * d) / 100)); return [{ title: T('Kilobit', 'Kilobits'), x: L, xName: 'L', range: [0, 40], series: [line(T('Satu tingkat', 'One level'), L.map((v) => (29 * v) / 1000)), line(T('Dua tingkat', 'Two levels'), L.map((v) => (v * ceil(Math.log2(D(v))) + 29 * D(v)) / 1000))] }]; },
  },
  'al-sibuk': {
    param: { label: T('clock per pemakaian', 'clocks per use'), min: 2, max: 30, step: 1, value: 10 },
    make: (b) => { const x = from(0, 0.2, 0.004); return [{ title: 'CPI', x, xName: 'x', range: [1, 4], series: [line(T('Datang acak', 'Random arrivals'), x.map((v) => cut(4)(b * v + (1 - v) ** b))), line(T('Batas bawah', 'Lower bound'), x.map((v) => cut(4)(max(1, b * v))))] }]; },
  },
  'al-graham': {
    param: { label: 'W/L', min: 1, max: 16, step: 1, value: 6 },
    make: (p) => { const m = from(1, 16); return [{ title: T('Operasi per clock', 'Operations per clock'), x: m, xName: 'm', range: [0, 16], series: [line(T('Batas atas', 'Upper bound'), m.map((v) => min(v, p))), line(T('Dijamin serakah', 'Greedy guarantee'), m.map((v) => 1 / (1 / v + (1 - 1 / v) / p)))] }]; },
  },
  'al-jalur': {
    param: { label: T('tebakan benar (%)', 'right guesses (%)'), min: 85, max: 99, step: 1, value: 95 },
    make: (a) => { const W = from(5, 500, 5); const q = a / 100; return [{ title: T('Instruksi berguna', 'Useful instructions'), x: W, xName: 'W', range: [0, 500], series: [line(T(`Benar ${a}%`, `${a}% right`), W.map((w) => (5 * (1 - q ** (w / 5))) / (1 - q))), line(T('Seluruh jendela', 'Whole window'), W)] }]; },
  },
  'al-tumpuk': {
    param: { label: T('meleset per 1000', 'misses per 1000'), min: 1, max: 20, step: 1, value: 10 },
    make: (k) => { const W = from(1, 601, 10); const m = k / 1000; return [{ title: T('Tambahan CPI', 'Added CPI'), x: W, xName: 'W', range: [0, 6], series: [line(T('Bertumpuk', 'Overlapping'), W.map((w) => 300 / (w - 1 + 1 / m))), line(T('Satu per satu', 'One by one'), W.map(() => 300 * m))] }]; },
  },
  'al-putaran': {
    param: { label: 'II', min: 1, max: 10, step: 1, value: 3 },
    make: (ii) => { const n = from(1, 60); return [{ title: T('Clock per putaran', 'Clocks per round'), x: n, xName: 'n', range: [0, 11], series: [line(`II = ${ii}`, n.map((v) => ((v - 1) * ii + 10) / v)), line(T('Tanpa tumpang-tindih', 'No overlap'), n.map(() => 10))] }]; },
  },
  'al-utas': {
    param: { label: 'L/R', min: 1, max: 15, step: 1, value: 5 },
    make: (q) => { const n = from(1, 32); return [{ title: T('Clock berguna (%)', 'Useful clocks (%)'), x: n, xName: 'N', range: [0, 100], series: [line(T('Waktu tetap', 'Fixed times'), n.map((v) => 100 * min(1, v / (1 + q)))), line(T('Waktu acak', 'Random times'), n.map((v) => 100 * randomThreads(v, q)))] }]; },
  },
  'al-ukuran': {
    param: { label: 'P', min: 10, max: 300, step: 10, value: 100 },
    make: (P) => { const e = from(0, 12, 0.1); return [{ title: T('Clock', 'Clocks'), x: e, xName: 'log₂ C', range: [0, 24], series: [line(T('Rata-rata', 'Mean'), e.map((v) => cut(24)(0.35 * 2 ** (v / 2) + 0.1 * P * 2 ** (-v / 2)))), line(T('Waktu kena', 'Hit time'), e.map((v) => cut(24)(0.35 * 2 ** (v / 2))))] }]; },
  },
  'al-blok': {
    param: { label: 'log₂ n', min: 8, max: 14, step: 1, value: 10 },
    make: (k) => { const e = from(8, 20, 0.25); const n = 2 ** k; const blocks = (M) => (3 * n * n <= M ? 3 / n : max(3 / n, 2 * sqrt(3 / M))); const y = (f) => e.map((v) => { const t = log10(f(2 ** v)); return t >= -4 ? t : null; }); return [{ title: T('log₁₀ angka per perkalian', 'log₁₀ of numbers per product'), x: e, xName: 'log₂ M', range: [-4, 0], series: [line(T('Blok', 'Blocks'), y(blocks)), line(T('Batas bawah', 'Lower bound'), y((M) => max(1e-9, 1 / (2 * sqrt(2 * M)) - M / n ** 3)))] }]; },
  },
  'al-telusur': {
    param: { label: T('tingkat', 'levels'), min: 2, max: 5, step: 1, value: 4 },
    make: (g) => { const m = from(0, 5, 0.1); return [{ title: T('Clock tambahan', 'Extra clocks'), x: m, xName: '%', range: [0, 40], series: [line(T('Mesin virtual', 'Virtual machine'), m.map((v) => cut(40)((v / 100) * 20 * ((g + 1) ** 2 - 1)))), line(T('Langsung', 'Direct'), m.map((v) => (v / 100) * 20 * g))] }]; },
  },
  'al-antre': {
    param: { label: T('inti per pelepasan', 'cores per release'), min: 1, max: 16, step: 1, value: 4 },
    make: (k) => { const N = from(2, 64); const some = (n) => { let s = 0; for (let left = n - 1; left > 0; left--) s += min(k, left); return s; }; return [{ title: T('log₁₀ pemuatan ulang', 'log₁₀ of reloads'), x: N, xName: 'N', range: [0, 3.5], series: [line(T('Tiket', 'Ticket'), N.map((n) => log10((n * (n - 1)) / 2))), line(T(`Paling banyak ${k}`, `At most ${k}`), N.map((n) => log10(some(n)))), line(T('Antrean', 'Queue'), N.map((n) => log10(2 * n)))] }]; },
  },
  'al-bus': {
    param: { label: T('bus per inti (%)', 'bus per core (%)'), min: 2, max: 40, step: 1, value: 13 },
    make: (p) => { const u = p / 100; const N = from(1, 32); return [{ title: T('Percepatan', 'Speed-up'), x: N, xName: 'N', range: [0, 32], series: [line(T('Batas atas', 'Upper bound'), N.map((n) => min(n, 1 / u))), line(T('Dengan antrean', 'With queueing'), N.map((n) => randomThreads(n, (1 - u) / u) / u))] }]; },
  },
  'al-suara': {
    param: { label: T('salinan', 'copies'), min: 3, max: 15, step: 2, value: 3 },
    make: (n) => { const t = from(0, 2, 0.02); return [{ title: T('Peluang masih bekerja', 'Probability of still working'), x: t, xName: 't', range: [0, 1], series: [line(T(`${n} salinan`, `${n} copies`), t.map((v) => majority(n, exp(-v)))), line(T('Satu salinan', 'One copy'), t.map((v) => exp(-v)))] }]; },
  },
  'al-atap': {
    param: { label: 'TB/s', min: 0.1, max: 4, step: 0.1, value: 0.5 },
    make: (b) => { const e = from(0, 12, 0.1); return [{ title: T('Tera operasi per detik', 'Tera-operations per second'), x: e, xName: 'log₂ I', range: [0, 110], series: [line(T(`${b} TB per detik`, `${b} TB per second`), e.map((v) => min(100, b * 2 ** v))), line(T('0.1 TB per detik', '0.1 TB per second'), e.map((v) => min(100, 0.1 * 2 ** v)))] }]; },
  },
};
