// Plots and pictures of the algorithm lessons; format in ../signals/graphs.js and ../chips/diagrams.js.
const { abs, ceil, exp, log10, log2, max, min } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const whole = (a, b) => span(a, b, b - a);
const line = (name, y) => ({ name, y });

/** Copies made while appending n items to an array that starts with one place and grows by a factor g. */
export const copies = (n, g) => { let [cap, all] = [1, 0]; while (cap < n) { all += cap; cap = ceil(cap * g - 1e-9); } return all; };
/** Fewest nodes of a tree of height h whose children may differ in height by at most k. */
export const fewest = (h, k = 1) => { const N = [0]; for (let i = 1; i <= h; i++) N.push(N[i - 1] + (N[i - 1 - k] || 0) + 1); return N[h]; };
/** Cells an A* search with guess `a` times the Manhattan distance must consider on an endless grid. */
export const cells = (gx, gy, a) => { const L = gx + gy; let c = 0; for (let x = -L; x <= L; x++) for (let y = -L; y <= L; y++) if (abs(x) + abs(y) + a * (abs(gx - x) + abs(gy - y)) <= L + 1e-9) c++; return c; };

export const ALGO_GRAPHS = {
  'ag-salin': {
    param: { label: T('faktor g', 'factor g'), min: 1.2, max: 3, step: 0.1, value: 1.5 },
    make: (g) => { const x = span(4, 20, 160); return [{ title: T('Salinan per data', 'Copies per item'), x, xName: 'log₂ n', range: [0, 7], series: [line(T('diukur', 'measured'), x.map((e) => { const n = Math.round(2 ** e); return copies(n, g) / n; })), line('g/(g − 1)', x.map(() => g / (g - 1)))] }]; },
  },
  'ag-radix': {
    param: { label: 'log₂ n', min: 8, max: 24, step: 1, value: 20 },
    make: (e) => { const x = whole(1, 24); const y = x.map((d) => ceil(32 / d) * (1 + 2 ** (d - e))); return [{ title: T('Kerja per data', 'Work per item'), x, xName: 'd', range: [0, 34], series: [line('radix sort', y.map((v) => (v > 34 ? null : v))), line(T('perbandingan', 'comparing'), x.map(() => e))] }]; },
  },
  'ag-bloom': {
    param: { label: T('bit per kunci', 'bits per key'), min: 4, max: 20, step: 1, value: 10 },
    make: (c) => { const x = whole(1, 16); return [{ title: T('log₁₀ peluang salah', 'log₁₀ of the error probability'), x, xName: 'k', range: [-4.5, 0], series: [line(T(`${c} bit`, `${c} bits`), x.map((k) => k * log10(1 - exp(-k / c)))), line(T('batas terbaik', 'best possible'), x.map(() => c * log10(0.6185)))] }]; },
  },
  'ag-tinggi': {
    param: { label: T('selisih yang boleh', 'difference allowed'), min: 1, max: 5, step: 1, value: 1 },
    make: (k) => { const x = span(1, 24, 92); const h = (e) => { let t = 0; while (fewest(t + 1, k) <= 2 ** e) t++; return t; }; return [{ title: T('Tinggi', 'Height'), x, xName: 'log₂ n', range: [0, 72], series: [line(T('terburuk', 'worst'), x.map(h)), line(T('sempurna', 'perfect'), x.map((e) => Math.floor(log2(2 ** e + 1e-9)) + 1))] }]; },
  },
  'ag-anak': {
    param: { label: T('naik per tenggelam', 'rises per sink'), min: 0, max: 40, step: 1, value: 8 },
    make: (r) => { const x = whole(2, 32); return [{ title: T('Biaya / log₂ n', 'Cost / log₂ n'), x, xName: 'd', range: [0, 24], series: [line(T('biaya', 'cost'), x.map((d) => min(24, (d + r) / log2(d))))] }]; },
  },
  'ag-lebar': {
    param: { label: T('cabang b', 'branches b'), min: 2, max: 10, step: 1, value: 3 },
    make: (b) => { const x = whole(1, 20); return [{ title: T('log₁₀ banyaknya titik di jarak itu', 'log₁₀ of the nodes at that distance'), x, xName: 'd', range: [0, 20], series: [line(T(`bercabang ${b}`, `${b} branches`), x.map((d) => d * log10(b))), line(T('kisi, 4 arah', 'grid, 4 directions'), x.map((d) => log10(4 * d)))] }]; },
  },
  'ag-duga': {
    param: { label: 'α', min: 0, max: 1, step: 0.1, value: 0.5 },
    make: (a) => { const x = whole(1, 30).map((i) => 2 * i); return [{ title: T('Kotak yang diambil', 'Cells taken'), x, xName: 'L', range: [0, 7500], series: [line(T('sasaran segaris', 'goal along a line'), x.map((L) => cells(L, 0, a))), line(T('sasaran di diagonal', 'goal on the diagonal'), x.map((L) => cells(L / 2, L / 2, a)))] }]; },
  },
  'ag-skew': {
    param: { label: T('jalur kembali (ps)', 'path back (ps)'), min: 300, max: 900, step: 50, value: 600 },
    make: (D) => { const x = span(-200, 400, 240); return [{ title: T('Periode terpendek (ps)', 'Shortest period (ps)'), x, xName: 'ps', range: [0, 1400], series: [line(T('keduanya', 'both'), x.map((s) => max(900 - s, D + s))), line(T('jalur pergi, 900 ps', 'path out, 900 ps'), x.map((s) => 900 - s)), line(T('jalur kembali', 'path back'), x.map((s) => D + s))] }]; },
  },
  'ag-ransel': {
    param: { label: T('galat (%)', 'error (%)'), min: 1, max: 50, step: 1, value: 10 },
    make: (e) => { const x = span(1, 9, 160); const n = 30; return [{ title: T('log₁₀ langkah', 'log₁₀ of the steps'), x, xName: 'log₁₀ V', range: [0, 13], series: [line(T('tepat, n²V', 'exact, n²V'), x.map((v) => 2 * log10(n) + v)), line(T(`dalam ${e}%`, `within ${e}%`), x.map((v) => 2 * log10(n) + min(v, log10(n / (e / 100)))))] }]; },
  },
  'ag-tebak': {
    param: { label: T('log₁₀ langkah per detik', 'log₁₀ of steps per second'), min: 6, max: 15, step: 1, value: 9 },
    make: (s) => { const x = whole(2, 64); return [{ title: T('log₁₀ detik', 'log₁₀ of seconds'), x, xName: 'bit', range: [-15, 35], series: [line(T('semua masukan', 'all inputs'), x.map((n) => log10(2) * (2 * n + 1) - s)), line(T('satu bit tiap kali', 'one bit at a time'), x.map((n) => log10(10 * (n - 1)) - s)), line(T('satu tahun', 'one year'), x.map(() => 7.499))] }]; },
  },
};

const edge = (...p) => ({ p, plain: true });
export const ALGO_DIAGRAMS = {
  'ag-rotasi': { w: 620, h: 230, alt: T('Rotasi ke kanan di pohon pencarian', 'A right rotation in a search tree'),
    boxes: [[150, 14, 44, 36, 'y', 'navy'], [80, 90, 44, 36, 'x', 'gold'], [220, 90, 44, 36, 'C'], [30, 168, 44, 36, 'A'], [130, 168, 44, 36, 'B'],
      [446, 14, 44, 36, 'x', 'gold'], [376, 90, 44, 36, 'A'], [516, 90, 44, 36, 'y', 'navy'], [466, 168, 44, 36, 'B'], [566, 168, 44, 36, 'C']].map((b) => [...b.slice(0, 4), T(b[4]), b[5]]),
    arrows: [edge([162, 50], [112, 90]), edge([182, 50], [232, 90]), edge([92, 126], [62, 168]), edge([112, 126], [142, 168]), edge([458, 50], [408, 90]), edge([478, 50], [528, 90]), edge([528, 126], [498, 168]), edge([548, 126], [578, 168]),
      { p: [[290, 70], [360, 70]], t: T('putar', 'rotate'), at: [324, 60] }] },
  'ag-masker': { w: 620, h: 190, alt: T('Kabel yang terlalu dekat sebagai graf dua warna', 'Wires that are too close as a graph to colour'),
    boxes: [[10, 77, 60, 36, '1', 'gold'], [100, 77, 60, 36, '2', 'navy'], [190, 77, 60, 36, '3', 'gold'], [280, 77, 60, 36, '4', 'navy'],
      [470, 16, 60, 36, 'a', 'gold'], [400, 130, 60, 36, 'b', 'navy'], [540, 130, 60, 36, 'c = ?']].map((b) => [...b.slice(0, 4), T(b[4]), b[5]]),
    arrows: [edge([70, 95], [100, 95]), edge([160, 95], [190, 95]), edge([250, 95], [280, 95]), edge([486, 52], [440, 130]), edge([514, 52], [560, 130]), edge([460, 148], [540, 148])] },
  'ag-klausa': { w: 560, h: 220, alt: T('Dua klausa sebagai dua segitiga dengan sisi pertentangan', 'Two clauses as two triangles with edges for contradictions'),
    boxes: [[60, 90, 50, 36, 'y'], [160, 20, 50, 36, 'x', 'gold'], [160, 160, 50, 36, 'z', 'navy'], [350, 20, 50, 36, 'x̄', 'gold'], [350, 160, 50, 36, 'z̄', 'navy'], [450, 90, 50, 36, 'y']].map((b) => [...b.slice(0, 4), T(b[4]), b[5]]),
    arrows: [edge([100, 90], [160, 48]), edge([100, 126], [160, 170]), edge([185, 56], [185, 160]), edge([400, 48], [460, 90]), edge([400, 170], [460, 126]), edge([375, 56], [375, 160]), { ...edge([210, 38], [350, 38]), dash: true }, { ...edge([210, 178], [350, 178]), dash: true }] },
};
