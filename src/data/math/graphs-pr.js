// Plots and pictures of the probability lessons; format in ../signals/graphs.js and ../chips/diagrams.js.
const { PI, abs, exp, log10, max, min, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const whole = (a, b) => span(a, b, b - a);

const bell = (z) => exp((-z * z) / 2) / sqrt(2 * PI);
/** P(Z ≤ z) for a standard Gaussian: Simpson's rule from 0. For the tails use `tail`, which keeps its relative precision. */
export const normal = (z) => { const h = z / 200; let s = bell(0) + bell(z); for (let i = 1; i < 200; i++) s += (i % 2 ? 4 : 2) * bell(i * h); return 0.5 + (s * h) / 3; };
/** P(Z > z) for z > 0, by a continued fraction beyond 3. */
export const tail = (z) => { if (z < 3) return 1 - normal(z); let t = z; for (let k = 80; k > 0; k--) t = z + k / t; return bell(z) / t; };
/** All binomial probabilities, 0 to n. */
export const binomial = (n, p) => { let row = [1]; for (let i = 0; i < n; i++) row = Array.from({ length: i + 2 }, (_, k) => (row[k] || 0) * (1 - p) + (row[k - 1] || 0) * p); return row; };
const poisson = (m, top) => { let q = exp(-m); return whole(0, top).map((k) => { const now = q; q *= m / (k + 1); return now; }); };
const mix = (f, g) => { const out = Array(f.length + g.length - 1).fill(0); f.forEach((a, i) => g.forEach((b, j) => { out[i + j] += a * b; })); return out; };
const line = (name, y) => ({ name, y });
const fact = (n) => { let p = 1; for (let i = 2; i <= n; i++) p *= i; return p; };
/** Density of the sum of n uniform numbers (Irwin and Hall). */
const uniforms = (n, x) => { if (x <= 0 || x >= n) return 0; if (x > n / 2) return uniforms(n, n - x); let [s, c] = [0, 1]; for (let k = 0; k <= x; k++) { s += c * (x - k) ** (n - 1); c *= -(n - k) / (k + 1); } return s / fact(n - 1); };

export const PROB_GRAPHS = {
  'pr-temu': {
    param: { label: T('menunggu (menit)', 'waiting (minutes)'), min: 5, max: 30, step: 5, value: 15 },
    make: (w) => { const x = span(30, 180, 150); return [{ title: T('Peluang bertemu', 'Probability of meeting'), x, xName: 'min', range: [0, 1], series: [line('P', x.map((t) => 1 - max(0, 1 - w / t) ** 2))] }]; },
  },
  'pr-tes': {
    param: { label: T('tuduhan salah (%)', 'false alarms (%)'), min: 0.5, max: 10, step: 0.5, value: 2 },
    make: (f) => { const x = span(0, 10, 200); return [{ title: T('Peluang sakit kalau positif', 'Probability of illness if positive'), x, xName: '%', range: [0, 1], series: [line(T('99% yang sakit ditemukan', '99% of the ill are found'), x.map((p) => (0.99 * p) / (0.99 * p + (f / 100) * (100 - p))))] }]; },
  },
  'pr-binom': {
    param: { label: 'p', min: 0.05, max: 0.95, step: 0.05, value: 0.3 },
    make: (p) => { const x = whole(0, 20); return [{ title: T('Peluang k berhasil dari 20', 'Probability of k successes in 20'), x, xName: 'k', range: [0, 0.4], series: [line(`p = ${p}`, binomial(20, p))] }]; },
  },
  'pr-kupon': {
    param: { label: T('jenis n', 'kinds n'), min: 4, max: 50, step: 1, value: 20 },
    make: (n) => {
      let row = [1, ...Array(n).fill(0)]; const x = whole(0, 300); const full = [];
      x.forEach(() => { full.push(row[n]); row = row.map((q, k) => q * (k / n) + (k ? row[k - 1] * ((n - k + 1) / n) : 0)); });
      return [{ title: T('Peluang lengkap, dan bagian yang dipunyai', 'Probability of a full set, and share held'), x, xName: 'n', range: [0, 1], series: [line(T('Lengkap', 'Complete'), full), line(T('Bagian jenis', 'Share of kinds'), x.map((t) => 1 - (1 - 1 / n) ** t))] }];
    },
  },
  'pr-dadu': {
    param: { label: T('dadu', 'dice'), min: 1, max: 8, step: 1, value: 2 },
    make: (n) => { let f = [1]; for (let i = 0; i < n; i++) f = mix(f, Array(6).fill(1 / 6)); const x = whole(n, 6 * n); return [{ title: T('Peluang jumlahnya', 'Probability of the sum'), x, xName: 's', range: [0, 0.2], series: [line(T(`${n} dadu`, `${n} dice`), f)] }]; },
  },
  'pr-gauss': {
    param: { label: 'σ', min: 0.4, max: 2, step: 0.1, value: 1 },
    make: (s) => { const x = span(-5, 5, 200); return [{ title: T('Rapat dan CDF', 'Density and CDF'), x, xName: 'x', range: [0, 1], series: [line(T('rapat f', 'density f'), x.map((v) => bell(v / s) / s)), line('CDF F', x.map((v) => normal(v / s)))] }]; },
  },
  'pr-jarum': {
    param: { label: 'ℓ/d', min: 0.1, max: 1, step: 0.1, value: 0.8 },
    make: (r) => { const x = span(0, 180, 180); return [{ title: T(`Peluang memotong ${((2 * r) / PI).toFixed(3)}`, `Probability of crossing ${((2 * r) / PI).toFixed(3)}`), x, xName: 'θ (°)', range: [0, 0.5], series: [line(T('batas memotong', 'limit for crossing'), x.map((d) => (r / 2) * sin((d * PI) / 180)))] }]; },
  },
  'pr-jumlah': {
    param: { label: 'n', min: 1, max: 10, step: 1, value: 2 },
    make: (n) => { const s = sqrt(n / 12); const x = span(-0.5, n + 0.5, 240); return [{ title: T('Rapat jumlahnya', 'Density of the sum'), x, xName: 's', range: [0, 1.5], series: [line(T(`${n} bilangan merata`, `${n} uniform numbers`), x.map((v) => uniforms(n, v))), line('Gauss', x.map((v) => bell((v - n / 2) / s) / s))] }]; },
  },
  'pr-regresi': {
    param: { label: 'ρ', min: -0.9, max: 0.9, step: 0.1, value: 0.6 },
    make: (r) => { const x = span(-3, 3, 120); const w = sqrt(1 - r * r); return [{ title: T('Y dalam simpangan baku', 'Y in standard deviations'), x, xName: 'x', range: [-3, 3], series: [line('E[Y | X = x]', x.map((v) => r * v)), line('y = x', x), line('+1σ', x.map((v) => (abs(r * v + w) > 3 ? null : r * v + w))), line('−1σ', x.map((v) => (abs(r * v - w) > 3 ? null : r * v - w)))] }]; },
  },
  'pr-hukum': {
    param: { label: 'n', min: 5, max: 100, step: 1, value: 10 },
    make: (n) => { const x = whole(0, 14); const b = binomial(n, 4 / n); return [{ title: T('Peluang k kejadian', 'Probability of k events'), x, xName: 'k', range: [0, 0.45], series: [line(T(`Binomial n = ${n}`), x.map((k) => b[k] || 0)), line('Poisson', poisson(4, 14))] }]; },
  },
  'pr-rantai': {
    param: { label: T('a (bagus ke buruk)', 'a (good to bad)'), min: 0.05, max: 0.95, step: 0.05, value: 0.1 },
    make: (a) => { const x = whole(0, 20); const pi = 0.3 / (a + 0.3); const r = 1 - a - 0.3; return [{ title: T('Peluang bagus, b = 0.3', 'Probability of good, b = 0.3'), x, xName: 'n', range: [0, 1], series: [line(T('mulai bagus', 'from good'), x.map((n) => pi + (1 - pi) * r ** n)), line(T('mulai buruk', 'from bad'), x.map((n) => pi - pi * r ** n)), line('π', x.map(() => pi))] }]; },
  },
  'pr-ekor': {
    param: { label: 'ε', min: 0.05, max: 0.25, step: 0.01, value: 0.1 },
    make: (e) => { const x = span(10, 400, 39); const top = (n) => binomial(n, 0.5).reduce((s, q, k) => (k >= n * (0.5 + e) - 1e-9 ? s + q : s), 0); const cut = (v) => (v < -16 ? null : v); return [{ title: 'log₁₀ P', x, xName: 'n', range: [-16, 0], series: [line(T('sebenarnya', 'actual'), x.map((n) => cut(log10(top(n))))), line('Hoeffding', x.map((n) => cut(-2 * n * e * e * log10(Math.E)))), line('Chebyshev', x.map((n) => log10(min(1, 0.25 / (n * e * e)))))] }]; },
  },
  'pr-limit': {
    param: { label: 'n', min: 1, max: 60, step: 1, value: 4 },
    make: (n) => { const x = span(-3, 4, 210); const f = (z) => { const s = n + z * sqrt(n); if (s <= 0) return 0; let l = -s + (n - 1) * Math.log(s); for (let k = 2; k < n; k++) l -= Math.log(k); return sqrt(n) * exp(l); }; return [{ title: T('Rapat yang dibakukan', 'Standardised density'), x, xName: 'z', range: [0, 1], series: [line(T(`${n} eksponensial`, `${n} exponentials`), x.map(f)), line('Gauss', x.map(bell))] }]; },
  },
  'pr-percaya': {
    param: { label: 'n', min: 10, max: 200, step: 10, value: 10 },
    make: (n) => { const k = 0.7 * n; const x = span(0, 1, 200); let c = Math.log(n + 1); for (let i = 1; i <= k; i++) c += Math.log((n - k + i) / i); return [{ title: T('Rapat kepercayaan', 'Density of belief'), x, xName: 'p', range: [0, 13], series: [line(T(`${Math.round(k)} dari ${n}`, `${Math.round(k)} of ${n}`), x.map((p) => (p <= 0 || p >= 1 ? 0 : exp(c + k * Math.log(p) + (n - k) * Math.log(1 - p))))), line(T('sebelum ada data', 'before any data'), x.map(() => 1))] }]; },
  },
};

export const PROB_DIAGRAMS = {
  'pr-pohon': { w: 620, h: 250, alt: T('Pohon peluang untuk tes medis', 'Probability tree for a medical test'),
    boxes: [[10, 103, 90, 44, T('semua\norang', 'all\npeople')], [210, 45, 90, 44, T('sakit', 'ill'), 'gold'], [210, 160, 90, 44, T('sehat', 'healthy'), 'navy'],
      [430, 10, 180, 40, T('positif: 0.00495', 'positive: 0.00495'), 'gold'], [430, 70, 180, 40, T('negatif: 0.00005', 'negative: 0.00005')], [430, 140, 180, 40, T('positif: 0.0199', 'positive: 0.0199'), 'navy'], [430, 200, 180, 40, T('negatif: 0.9751', 'negative: 0.9751')]],
    arrows: [{ p: [[100, 115], [210, 67]], t: '0.005', at: [146, 78] }, { p: [[100, 135], [210, 182]], t: '0.995', at: [146, 178] }, { p: [[300, 60], [430, 30]], t: '0.99', at: [360, 36] }, { p: [[300, 74], [430, 90]], t: '0.01', at: [360, 98] }, { p: [[300, 175], [430, 160]], t: '0.02', at: [360, 157] }, { p: [[300, 189], [430, 220]], t: '0.98', at: [360, 220] }] },
  'pr-keadaan': { w: 460, h: 180, alt: T('Rantai Markov dengan dua keadaan', 'A Markov chain with two states'),
    boxes: [[70, 68, 100, 48, T('bagus', 'good'), 'emerald'], [290, 68, 100, 48, T('buruk', 'bad'), 'gold']],
    arrows: [{ p: [[170, 82], [290, 82]], t: 'a = 0.1', at: [230, 74] }, { p: [[290, 102], [170, 102]], t: 'b = 0.3', at: [230, 120] }, { p: [[90, 68], [90, 36], [150, 36], [150, 68]], t: '0.9', at: [120, 28] }, { p: [[310, 68], [310, 36], [370, 36], [370, 68]], t: '0.7', at: [340, 28] }] },
};
