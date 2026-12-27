// Plots of the lessons on signals, systems and inference; format as in graphs.js, which merges these in.
const { PI, abs, cos, exp, log, log10, max, sin, sqrt, tanh } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 400) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const count = (n) => Array.from({ length: n }, (_, i) => i);
/** Gaussian noise that is the same on every visit. */
const noise = (n, start) => { let s = start; const next = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; return Array.from({ length: n }, () => sqrt(-2 * log(next())) * cos(2 * PI * next())); };
const Q = (x) => { if (x < 0) return 1 - Q(-x); const n = 200; let s = 0; for (let i = 0; i < n; i++) s += exp(-(x * x) / (2 * sin(((i + 0.5) * PI) / (2 * n)) ** 2)); return s / (2 * n); };
/** Chance that a steady echo of power s in complex noise of power 1 exceeds the threshold t (a Poisson mixture). */
const steady = (s, t) => { if (s > 250) return 1; let [weight, term] = [exp(-s), exp(-t)]; let [tail, sum] = [term, weight * term]; for (let j = 1; j < 600; j++) { weight *= s / j; term *= t / j; tail += term; sum += weight * tail; } return sum; };
/** |Σ x[n] e^{-jωn}|² at each ω. */
const power = (x, ws) => ws.map((w) => { let [re, im] = [0, 0]; x.forEach((v, n) => { re += v * cos(w * n); im += v * sin(w * n); }); return re * re + im * im; });
const ar1 = (a, w) => (1 - a * a) / (1 - 2 * a * cos(w) + a * a);
const recording = (a, w) => { let x = w[0]; return w.slice(1).map((v) => { x = a * x + sqrt(1 - a * a) * v; return x; }); };

const [N1, N2, N3, N4, N5] = [noise(161, 11), noise(161, 77), noise(60, 5), noise(4100, 31), noise(200, 1488)];
const BARKER = [1, 1, 1, 1, 1, -1, -1, 1, 1, -1, 1, -1, 1];
const TRUE_H = count(16).map((n) => 0.8 ** n * cos(0.9 * n));
const COINS = noise(12100, 91).map((v) => (v > 0 ? 1 : -1));
const HISS = noise(12100, 123);

/** White noise through a resonance at 0.09 cycles per sample, as in dsp/welch.py. */
const RESONANT = (() => { let [a, b] = [0, 0]; return N4.map((v) => { [a, b] = [1.6 * a - 0.9 * b + v, a]; return a; }).slice(-4096); })();
const resonance = (f) => { const [c, d] = [cos(2 * PI * f), cos(4 * PI * f)]; const [s, t] = [sin(2 * PI * f), sin(4 * PI * f)]; return 1 / ((1 - 1.6 * c + 0.9 * d) ** 2 + (1.6 * s - 0.9 * t) ** 2); };

/** An artificial "a": pulses at 125 Hz through three resonances, 8 kHz, with a Hann window. */
const VOWEL = (() => {
  let x = count(1200).map((n) => (n % 64 === 0 ? 1 : 0));
  for (const [f, w] of [[700, 90], [1150, 110], [2500, 170]]) { const r = exp((-PI * w) / 8000); const c = 2 * r * cos((2 * PI * f) / 8000); let [a, b] = [0, 0]; x = x.map((v) => { [a, b] = [v + c * a - r * r * b, a]; return a; }); }
  return x.slice(-512).map((v, n) => v * (0.5 - 0.5 * cos((2 * PI * n) / 512)));
})();
const VOWEL_R = count(25).map((m) => VOWEL.reduce((s, v, n) => s + v * (VOWEL[n + m] ?? 0), 0));
/** Levinson's recursion: predictor and error of order p. */
const levinson = (R, p) => { let a = []; let E = R[0]; for (let m = 0; m < p; m++) { const k = (R[m + 1] - a.reduce((s, v, i) => s + v * R[m - i], 0)) / E; a = [...a.map((v, i) => v - k * a[m - 1 - i]), k]; E *= 1 - k * k; } return { a, E }; };

export const INFER_GRAPHS = {
  'in-barker': {
    param: { label: T('simpangan derau', 'noise standard deviation'), min: 0, max: 1.5, step: 0.1, value: 0.4 },
    make: (s) => {
      const lags = count(41).map((i) => i - 20);
      const heard = (p) => { const y = count(60).map((n) => (p[n - 20] ?? 0) + s * N3[n]); return lags.map((m) => p.reduce((t, v, k) => t + v * (y[20 + m + k] ?? 0), 0)); };
      return [{ title: T('Keluaran filter cocok', 'Output of the matched filter'), x: lags, xName: 'm', range: [-16, 18], series: [{ name: 'Barker 13', y: heard(BARKER) }, { name: T('Pulsa datar', 'Flat pulse'), y: heard(Array(13).fill(1)) }] }];
    },
  },
  'in-hantu': {
    param: { label: T('kutub', 'pole'), min: 0.8, max: 1.3, step: 0.05, value: 1.15 },
    make: (p) => {
      // hidden state grows as p^n from a disturbance of 0.02; the output only shows the stable mode 0.7
      const n = count(31);
      return [{ title: T('Keluaran dan keadaan di dalam', 'Output and inner state'), x: n, xName: 'n', range: [0, 5], series: [{ name: T('Keluaran', 'Output'), y: n.map((k) => (1 - 0.7 ** k) / 0.3) }, { name: T('Keadaan tersembunyi', 'Hidden state'), y: n.map((k) => { const v = 0.02 * p ** k; return v <= 5 ? v : null; }) }] }];
    },
  },
  'in-tanh': {
    param: { label: T('simpangan derau σ', 'noise standard deviation σ'), min: 0.3, max: 2, step: 0.1, value: 0.7 },
    make: (s) => { const x = span(-3, 3); return [{ title: T('Tebakan bit dari yang terukur', 'The guess of the bit from the measurement'), x, xName: 'x', range: [-2, 2], series: [{ name: T('Terbaik', 'Best'), y: x.map((v) => tanh(v / (s * s))) }, { name: T('Linear', 'Linear'), y: x.map((v) => { const y = v / (1 + s * s); return abs(y) <= 2 ? y : null; }) }] }]; },
  },
  'in-bobot': {
    param: { label: T('varians sensor kedua', 'variance of the second sensor'), min: 1.5, max: 9, step: 0.5, value: 4 },
    make: (v) => { const x = span(-0.95, 0.9); const w = (r) => { const c = r * sqrt(v); return (v - c) / (1 + v - 2 * c); }; return [{ title: T('Bobot dan varians hasilnya', 'Weights and the resulting variance'), x, xName: 'ρ', range: [-1.5, 2.5], series: [{ name: T('Sensor pertama', 'First sensor'), y: x.map(w) }, { name: T('Sensor kedua', 'Second sensor'), y: x.map((r) => 1 - w(r)) }, { name: T('Varians', 'Variance'), y: x.map((r) => (v * (1 - r * r)) / (1 + v - 2 * r * sqrt(v))) }] }]; },
  },
  'in-rekaman': {
    param: { label: T('korelasi antarsampel', 'correlation between neighbours'), min: 0, max: 0.98, step: 0.02, value: 0.9 },
    make: (a) => { const n = count(160); return [{ title: T('Dua rekaman dari aturan yang sama', 'Two recordings under the same rule'), x: n, xName: 'n', range: [-5, 5], series: [{ name: T('Rekaman 1', 'Recording 1'), y: recording(a, N1) }, { name: T('Rekaman 2', 'Recording 2'), y: recording(a, N2) }] }]; },
  },
  'in-kenal': {
    param: { label: T('banyak sampel (ratusan)', 'samples (hundreds)'), min: 1, max: 120, step: 1, value: 10 },
    make: (k) => {
      const N = 100 * k; const z = Array(N).fill(0).map((_, n) => TRUE_H.reduce((s, h, m) => s + h * COINS[n + 16 - m], 0) + 1.5 * HISS[n]);
      return [{ title: T('Respons impuls', 'Impulse response'), x: count(16), xName: 'm', range: [-1.2, 1.6], series: [{ name: T('Sebenarnya', 'True'), y: TRUE_H }, { name: T('Taksiran', 'Estimate'), y: count(16).map((m) => z.reduce((s, v, n) => s + v * COINS[n + 16 - m], 0) / N) }] }];
    },
  },
  'in-warna': {
    param: { label: T('korelasi antarsampel', 'correlation between neighbours'), min: -0.9, max: 0.9, step: 0.1, value: 0.7 },
    make: (a) => { const w = span(-1, 1); return [{ title: T('Spektrum daya', 'Power spectrum'), x: w, xName: 'ω/π', range: [0, 20], series: [{ name: 'S', y: w.map((v) => ar1(a, PI * v)) }] }, { title: T('Sepotong rekaman', 'A piece of recording'), x: count(80), xName: 'n', range: [-5, 5], series: [{ name: 'x[n]', y: recording(a, N1).slice(0, 80) }] }]; },
  },
  'in-pisah': {
    param: { label: T('daya derau', 'noise power'), min: 0.1, max: 6, step: 0.1, value: 1 },
    make: (r) => { const w = span(0, 1); const S = w.map((v) => ar1(0.8, PI * v)); return [{ title: T('Dua spektrum', 'Two spectra'), x: w, xName: 'ω/π', range: [0, 9.5], series: [{ name: T('Sinyal', 'Signal'), y: S }, { name: T('Derau', 'Noise'), y: w.map(() => r) }] }, { title: T('Filter Wiener', 'Wiener filter'), x: w, xName: 'ω/π', range: [0, 1], series: [{ name: 'H', y: S.map((v) => v / (v + r)) }] }]; },
  },
  'in-ikut': {
    param: { label: T('simpangan derau pengukuran', 'measurement noise standard deviation'), min: 0.5, max: 8, step: 0.5, value: 4 },
    make: (s) => {
      // position and speed; the speed changes by a random step of standard deviation 0.15 at each sample
      const q = 0.0225; let [x, v] = [0, 0.3]; let [a, b] = [0, 0]; let [p, c, d] = [100, 0, 1]; const [real, seen, guess] = [[], [], []];
      for (let n = 0; n < 100; n++) {
        x += v; v += 0.15 * N5[n]; const y = x + s * N5[100 + n];
        a += b; [p, c, d] = [p + 2 * c + d, c + d, d + q];
        const k = p / (p + s * s); const l = c / (p + s * s); const e = y - a; a += k * e; b += l * e; [p, c, d] = [(1 - k) * p, (1 - k) * c, d - l * c];
        real.push(x); seen.push(y); guess.push(a);
      }
      return [{ title: T('Posisi', 'Position'), x: count(100), xName: 'n', range: [Math.min(...real) - 2.5 * s, max(...real) + 2.5 * s], series: [{ name: T('Sebenarnya', 'True'), y: real }, { name: T('Terukur', 'Measured'), y: seen }, { name: 'Kalman', y: guess }] }];
    },
  },
  'in-vokal': {
    param: { label: T('orde prediktor', 'predictor order'), min: 1, max: 20, step: 1, value: 8 },
    make: (p) => {
      const f = span(0, 4, 320); const ws = f.map((v) => (2 * PI * v) / 8); const { a, E } = levinson(VOWEL_R, p);
      const model = power([1, ...a.map((v) => -v)], ws).map((v) => E / v);
      return [{ title: T('Daya (log₁₀)', 'Power (log₁₀)'), x: f, xName: 'kHz', range: [-3, 6], series: [{ name: T('Suara', 'Sound'), y: power(VOWEL, ws).map((v) => max(-3, log10(v + 1e-9))) }, { name: T('Model', 'Model'), y: model.map(log10) }] }];
    },
  },
  'in-welch': {
    param: { label: T('banyak potongan, 2^', 'number of pieces, 2^'), min: 0, max: 8, step: 1, value: 4 },
    make: (k) => {
      const L = 4096 / 2 ** k; const f = span(0, 0.5, 200); const sum = Array(201).fill(0);
      for (let i = 0; i < 2 ** k; i++) power(RESONANT.slice(i * L, (i + 1) * L), f.map((v) => 2 * PI * v)).forEach((v, j) => { sum[j] += v; });
      return [{ title: T('Spektrum (log₁₀)', 'Spectrum (log₁₀)'), x: f, xName: 'f/fs', range: [-3, 3.5], series: [{ name: T('Taksiran', 'Estimate'), y: sum.map((v) => max(-3, log10(v / 4096))) }, { name: T('Sebenarnya', 'True'), y: f.map((v) => log10(resonance(v))) }] }];
    },
  },
  'in-roc': {
    param: { label: 'd', min: 0, max: 4, step: 0.1, value: 1.5 },
    make: (d) => { const g = span(-5, 9, 280).reverse(); const x = [0, ...g.map(Q), 1]; return [{ title: T('Peluang mendeteksi', 'Detection probability'), x, xName: 'P_F', range: [0, 1], series: [{ name: 'P_D', y: [0, ...g.map((v) => Q(v - d)), 1] }, { name: T('Menebak acak', 'Random guessing'), y: x }] }]; },
  },
  'in-kedip': {
    param: { label: T('k pada alarm palsu 10⁻ᵏ', 'k in the false alarm rate 10⁻ᵏ'), min: 2, max: 10, step: 1, value: 6 },
    make: (k) => { const x = span(0, 35, 140); return [{ title: T('Peluang terdeteksi', 'Detection probability'), x, xName: 'SNR (dB)', range: [0, 1], series: [{ name: T('Berkedip', 'Flickering'), y: x.map((v) => 10 ** (-k / (1 + 10 ** (v / 10)))) }, { name: T('Tetap', 'Steady'), y: x.map((v) => steady(10 ** (v / 10), k * log(10))) }] }]; },
  },
};
