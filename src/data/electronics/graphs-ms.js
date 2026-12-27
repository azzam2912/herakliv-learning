// Plots and the layout picture of the analogue and mixed-signal lessons, merged into graphs.js and diagrams.js; format in ../signals/graphs.js.
const { PI, abs, exp, hypot, log, log10, max, min, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const KT = 4.142e-21;
const span = (a, b, n = 300) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const tens = (a, b, n = 300) => span(a, b, n).map((e) => 10 ** e);
const f0 = (x, d = 3) => String(Number(x.toPrecision(d)));
const clip = (v, low, high) => (v >= low && v <= high ? v : null);
/** Signs of a pattern of eight pieces, 10 µm apart around the middle. */
const pattern = (s) => [...s].map((c, i) => [c === 'A' ? 1 : -1, 10 * (i - 3.5)]);
/** 256 unit elements with a normal spread, the same chip every time. */
const CHIP = (() => { let seed = 11; const next = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; return Array.from({ length: 256 }, () => sqrt(-2 * log(next())) * sin(2 * PI * next())); })();
const straight = (levels) => { const lsb = levels[levels.length - 1] / (levels.length - 1); return levels.map((v, i) => v / lsb - i); };

export const MS_GRAPHS = {
  'ms-arus': {
    param: { label: T('log₁₀ r'), min: -3, max: 0, step: 0.25, value: -1 },
    make: (e) => {
      const r = 10 ** e; const x = tens(-2, 2); const plain = x.map((ic) => sqrt(ic) / (1 - exp(-sqrt(ic)))); const all = x.map((ic, i) => { const h = sqrt(ic) * (1 - exp(-sqrt(ic))); return h > r ? plain[i] / (1 - r / h) : Infinity; }); const best = all.indexOf(min(...all));
      return [{ title: T(`Arus / batas bawah; terbaik ${f0(all[best])} di IC = ${f0(x[best], 2)}`, `Current / floor; best ${f0(all[best])} at IC = ${f0(x[best], 2)}`), x, xName: 'IC', logX: true, range: [0, 10], series: [{ name: T('dengan beban sendiri', 'with its own load'), y: all.map((v) => clip(v, 0, 10)) }, { name: T('tanpa', 'without'), y: plain.map((v) => clip(v, 0, 10)) }] }];
    },
  },
  'ms-mapan': {
    param: { label: T('Slew (V/µs)'), min: 20, max: 200, step: 5, value: 40 },
    make: (sr) => {
      const w = 0.314159; const s = sr / 1e3; const x = span(0, 70); const edge = min(1, s / w); const t0 = (1 - edge) / s; const e = (t) => (t < t0 ? 1 - s * t : edge * exp(-w * (t - t0)));
      return [{ title: T(`log₁₀ galat (V); 0.1% setelah ${f0(t0 + log(edge / 1e-3) / w)} ns`, `log₁₀ error (V); 0.1% after ${f0(t0 + log(edge / 1e-3) / w)} ns`), x, xName: 't', xUnit: 'ns', range: [-4, 0], series: [{ name: T('dengan slew', 'with slewing'), y: x.map((t) => clip(log10(e(t)), -4, 0)) }, { name: T('linear', 'linear'), y: x.map((t) => clip((-w * t) / log(10), -4, 0)) }] }];
    },
  },
  'ms-ayunan': {
    param: { label: T('V_ov (V)'), min: 0.08, max: 0.2, step: 0.01, value: 0.15 },
    make: (v) => {
      const x = span(0.6, 2); const even = ((5 * sqrt(2) - 4) / (sqrt(2) - 1)) * v; const power = (n, k) => (V) => (V > n * v ? clip(k / (V - n * v) ** 2, 0, 20) : null);
      return [{ title: T(`Daya relatif; seri di ${f0(even)} V`, `Relative power; a tie at ${f0(even)} V`), x, xName: 'V', xUnit: 'V', range: [0, 20], series: [{ name: T('teleskopik', 'telescopic'), y: x.map(power(5, 1)) }, { name: T('terlipat', 'folded'), y: x.map(power(4, 2)) }] }];
    },
  },
  'ms-cmfb': {
    param: { label: T('G_c (mS)'), min: 0.01, max: 0.5, step: 0.01, value: 0.05 },
    make: (g) => {
      const x = span(-5, 5); const level = (G) => (p) => max(0, min(1.2, 0.6 + p / (1e3 * G + 1)));
      return [{ title: T(`Mode bersama (V); 1% menggeser ${f0(1e3 / (1e3 * g + 1))} mV`, `Common mode (V); 1% moves it ${f0(1e3 / (1e3 * g + 1))} mV`), x, xName: 'ΔI/I', xUnit: '%', range: [0, 1.2], series: [{ name: T('dengan CMFB', 'with CMFB'), y: x.map(level(g)) }, { name: T('tanpa', 'without'), y: x.map(level(0)) }] }];
    },
  },
  'ms-noda': {
    param: { label: T('Luas gerbang (µm²)', 'Gate area (µm²)'), min: 1, max: 100, step: 1, value: 10 },
    make: (S) => {
      const x = tens(0, 9); const white = (4 * KT * (2 / 3)) / 1e-3; const pink = 1e-24 / (S * 1e-14); const nv = (d) => log10(1e9 * sqrt(d));
      return [{ title: T(`log₁₀ derau (nV/√Hz); sudut di ${f0(pink / white / 1e6)} MHz`, `log₁₀ noise (nV/√Hz); corner at ${f0(pink / white / 1e6)} MHz`), x, xName: 'f', xUnit: 'Hz', logX: true, range: [0, 5], series: [{ name: T('jumlah', 'total'), y: x.map((f) => nv(white + pink / f)) }, { name: T('termal', 'thermal'), y: x.map(() => nv(white)) }, { name: '1/f', y: x.map((f) => clip(nv(pink / f), 0, 5)) }] }];
    },
  },
  'ms-luas': {
    param: { label: T('A_VT (mV·µm)'), min: 1, max: 6, step: 0.5, value: 3.5 },
    make: (A) => {
      const x = tens(-1, 4); const ratio = (1e-14 * (A * 1e-3) ** 2) / KT;
      return [{ title: T(`log₁₀ σ (mV); offset ${f0(sqrt(ratio))} kali di atas derau`, `log₁₀ σ (mV); offset ${f0(sqrt(ratio))} times above noise`), x, xName: 'WL', xUnit: 'µm²', logX: true, range: [-3, 2], series: [{ name: T('offset'), y: x.map((S) => log10(A / sqrt(S))) }, { name: '√(kT/C)', y: x.map((S) => log10(1e3 * sqrt(KT / (1e-14 * S)))) }] }];
    },
  },
  'ms-integrator': {
    param: { label: T('Penguatan op-amp', 'Op-amp gain'), min: 10, max: 500, step: 10, value: 50 },
    make: (A) => {
      const x = span(0, 400, 400); let y = 0; const out = x.map((_, n) => { if (n) y = (y * (1 + 1 / A) + 0.1) / (1 + 1.1 / A); return y; });
      return [{ title: T(`Keluaran / masukan untuk C_s/C_i = 0.1; berhenti di ${A}`, `Output / input for C_s/C_i = 0.1; stops at ${A}`), x, xName: 'n', range: [0, 40], series: [{ name: T('bocor', 'leaky'), y: out }, { name: T('ideal'), y: x.map((n) => n / 10) }] }];
    },
  },
  'ms-adu': {
    param: { label: T('log₁₀ G'), min: 1, max: 5, step: 0.5, value: 3 },
    make: (e) => {
      const x = span(1, 14, 13); const G = 10 ** e; let fact = 1; const y = x.map((n) => { fact *= n; return (fact * G) ** (1 / n); }); const best = min(...y);
      return [{ title: T(`Waktu (τ); latch ${f0(log(G))}, rantai terbaik ${f0(best)} dengan ${x[y.indexOf(best)]} tahap`, `Time (τ); latch ${f0(log(G))}, best chain ${f0(best)} with ${x[y.indexOf(best)]} stages`), x, xName: 'n', range: [0, 30], series: [{ name: T('rantai', 'chain'), y: y.map((v) => clip(v, 0, 30)) }, { name: 'latch', y: x.map(() => log(G)) }] }];
    },
  },
  'ms-inl': {
    param: { label: T('Sebaran unsur (%)', 'Element spread (%)'), min: 0.5, max: 5, step: 0.5, value: 2 },
    make: (s) => {
      const units = CHIP.map((g) => 1 + (s / 100) * g); let binary = [0]; for (let b = 0; b < 8; b++) { const w = units.slice(1 << b, 2 << b).reduce((a, u) => a + u, 0); binary = [...binary, ...binary.map((v) => v + w)]; } const unary = [0]; for (let i = 1; i < 256; i++) unary.push(unary[i - 1] + units[i]);
      const [p, q] = [straight(binary), straight(unary)]; const worst = max(...p.slice(1).map((v, i) => abs(v - p[i])));
      return [{ title: T(`INL (LSB); DNL biner terburuk ${f0(worst, 2)} LSB`, `INL (LSB); worst binary DNL ${f0(worst, 2)} LSB`), x: span(0, 255, 255), xName: 'k', range: [-1, 1], series: [{ name: T('biner', 'binary'), y: p.map((v) => clip(v, -1, 1)) }, { name: T('satuan', 'unary'), y: q.map((v) => clip(v, -1, 1)) }] }];
    },
  },
  'ms-bentuk': {
    param: { label: T('Sampel berlebih M', 'Oversampling M'), min: 8, max: 256, step: 8, value: 64 },
    make: (M) => {
      const x = tens(-3, log10(0.5)); const snr = (L) => 7.78 - 6.02 - 10 * log10(PI ** (2 * L) / (2 * L + 1)) + (2 * L + 1) * 10 * log10(M) + 6.02; const db = (L) => x.map((f) => clip(20 * L * log10(2 * sin(PI * f)), -100, 20));
      return [{ title: T(`Penguatan derau (dB); SNR penuh ${f0(snr(1))}, ${f0(snr(2))}, ${f0(snr(3))} dB`, `Noise gain (dB); full-scale SNR ${f0(snr(1))}, ${f0(snr(2))}, ${f0(snr(3))} dB`), x, xName: 'f/fₛ', logX: true, range: [-100, 20], series: [{ name: 'L = 1', y: db(1) }, { name: 'L = 2', y: db(2) }, { name: 'L = 3', y: db(3) }, { name: T('pita sinyal', 'signal band'), y: x.map((f) => (f <= 0.5 / M ? -99 : null)) }] }];
    },
  },
  'ms-fase': {
    param: { label: T('f_c (kHz)'), min: 20, max: 1000, step: 20, value: 100 },
    make: (kc) => {
      const fc = kc * 1e3; const x = tens(3, 8, 500);
      const y = x.map((f) => { const v = f / fc; const k = 1 / 3 / v ** 2; const d = 1 + (v * v) / 9; const re = (-k * (1 + v * v)) / d; const im = (-k * (3 * v - v / 3)) / d; const err = 1 / hypot(1 + re, im) ** 2; return [1e-10 * (re * re + im * im) * err, err / f ** 2]; });
      let sum = 0; for (let i = 1; i < x.length; i++) sum += (x[i] - x[i - 1]) * (y[i][0] + y[i][1] + y[i - 1][0] + y[i - 1][1]);
      const db = (v) => clip(10 * log10(v), -170, -80);
      return [{ title: T(`ℒ (dBc/Hz); jitter ${f0((1e12 * sqrt(sum)) / (2 * PI * 2.4e9))} ps`, `ℒ (dBc/Hz); jitter ${f0((1e12 * sqrt(sum)) / (2 * PI * 2.4e9))} ps`), x, xName: 'f', xUnit: 'Hz', logX: true, range: [-170, -80], series: [{ name: T('jumlah', 'total'), y: y.map(([a, b]) => db(a + b)) }, { name: T('dalam pita', 'in-band'), y: y.map(([a]) => db(a)) }, { name: T('osilator', 'oscillator'), y: y.map(([, b]) => db(b)) }] }];
    },
  },
  'ms-gradien': {
    param: { label: T('Kemiringan (µV/µm)', 'Slope (µV/µm)'), min: 0, max: 5, step: 0.5, value: 1 },
    make: (s) => {
      const x = span(-0.05, 0.05, 100); const row = (p) => ({ name: p, y: x.map((c) => clip(pattern(p).reduce((a, [t, r]) => a + (t * (s * r + c * r * r)) / 4, 0), -200, 200)) });
      return [{ title: T('Rata-rata A dikurangi rata-rata B (µV)', 'Mean of A minus mean of B (µV)'), x, xName: 'µV/µm²', range: [-200, 200], series: ['AAAABBBB', 'AABBAABB', 'AABBBBAA', 'ABBABAAB'].map(row) }];
    },
  },
};

const cell = (s, y) => [...s].map((c, i) => [20 + 100 * i, y, 90, 60, c === 'x' ? T('mati', 'dummy') : T(c), { A: 'navy', B: 'gold' }[c]].filter(Boolean));
export const MS_DIAGRAMS = {
  'ms-abba': { w: 640, h: 170, alt: T('Dua baris potongan transistor: mati, A, B, B, A, mati, lalu mati, B, A, A, B, mati', 'Two rows of transistor pieces: dummy, A, B, B, A, dummy, then dummy, B, A, A, B, dummy'), boxes: [...cell('xABBAx', 15), ...cell('xBAABx', 90)], arrows: [] },
};
