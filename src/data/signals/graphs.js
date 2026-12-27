// Plots of the signal lessons, computed in the browser. make(k) gets the slider value and returns panels:
//   { title, x, xName, xUnit, yUnit, range, series: [{ name, y, stem }] }
import { CONTROL_GRAPHS } from './control-graphs.js';
import { COMM_GRAPHS } from './graphs-kd.js';
import { INFER_GRAPHS } from './graphs-in.js';

const { PI, abs, acosh, cos, cosh, exp, hypot, log10, max, sin, sqrt, tan } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 400) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
/** Values f(n) at whole n on a fine axis, null elsewhere, so stems share a plot with a curve. */
const stems = (x, f, step = 1) => { const h = x[1] - x[0]; return x.map((u) => { const n = Math.round(u / step); return abs(u - n * step) < h / 2 ? f(n) : null; }); };
const sinc = (u) => (abs(u) < 1e-9 ? 1 : sin(PI * u) / (PI * u));
/** Integral of f from a to b (Simpson). */
const area = (f, a, b, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
const two = (k) => k.toFixed(2);
const dB = (v, floor = -100) => max(floor, 20 * log10(max(v, 1e-12)));
/** |Σ c[n] e^{-jωn}| of a short sequence. */
const mag = (c, w) => { let re = 0; let im = 0; c.forEach((v, n) => { re += v * cos(w * n); im -= v * sin(w * n); }); return hypot(re, im); };
const times = (a, b) => { const out = Array(a.length + b.length - 1).fill(0); a.forEach((u, i) => b.forEach((v, j) => { out[i + j] += u * v; })); return out; };
const bessel = (x) => { let s = 1; let t = 1; for (let k = 1; k < 40; k++) { t *= (x / (2 * k)) ** 2; s += t; } return s; };
/** Kaiser low-pass with M + 1 coefficients and cutoff wc. */
const kaiser = (M, wc, beta) => Array.from({ length: M + 1 }, (_, n) => { const u = n - M / 2; return ((wc / PI) * sinc((wc * u) / PI) * bessel(beta * sqrt(max(0, 1 - (2 * u / M) ** 2)))) / bessel(beta); });
/** Hann window response at d bins from the tone, peak 1. */
const hann = (d) => (abs(abs(d) - 1) < 1e-6 ? 0.5 : sinc(d) / (1 - d * d));
// The 21-tap optimal filter found by dsp/remez.py: A(ω) = Σ a[k] cos kω.
const OPTIMAL = [0.5, 0.6290349, 0, -0.1902328, 0, 0.0931697, 0, -0.0478737, 0, 0.0272858, 0];
// Fourth-order digital Butterworth, ω_c = 0.1π: the two denominators [1, a1, a2] by the bilinear transform.
const SECTIONS = [1, 3].map((k) => { const c = tan(0.05 * PI); const q = 2 * sin((k * PI) / 8) * c; const g = 1 + q + c * c; return [1, (2 * (c * c - 1)) / g, (1 - q + c * c) / g]; });

export const GRAPHS = {
  ...CONTROL_GRAPHS,
  ...COMM_GRAPHS,
  ...INFER_GRAPHS,
  'sinus-diskrit': {
    param: { label: T('Frekuensi ω (rad/sampel)', 'Frequency ω (rad/sample)'), min: 0, max: 2, step: 0.05, value: 0.25, show: (k) => `${two(k)}π` },
    make: (k) => {
      const x = span(0, 20, 800);
      return [{ title: T('cos ωn dan cos ωt', 'cos ωn and cos ωt'), x, xName: 'n', range: [-1.2, 1.2], series: [{ name: T('sampel', 'samples'), y: stems(x, (n) => cos(k * PI * n)), stem: true }, { name: T('kontinu', 'continuous'), y: x.map((u) => cos(k * PI * u)) }] }];
    },
  },
  'uji-geser': {
    param: { label: T('Geseran T', 'Shift T'), min: 0, max: 4, step: 0.1, value: 2 },
    make: (k) => {
      const x = span(-1, 6, 700); const p = (u) => (u >= 0 && u <= 2 ? 1 - u / 2 : 0);
      return [{ title: T('Dua jalur untuk y(t) = x(2t)', 'Two paths for y(t) = x(2t)'), x, range: [0, 1.15], series: [{ name: T('A: geser dulu, x(2t − T)', 'A: shift first, x(2t − T)'), y: x.map((u) => p(2 * u - k)) }, { name: T('B: geser belakangan, x(2(t − T))', 'B: shift last, x(2(t − T))'), y: x.map((u) => p(2 * (u - k))) }] }];
    },
  },
  konvolusi: {
    param: { label: T('Waktu t', 'Time t'), min: -1, max: 6, step: 0.1, value: 1.5 },
    make: (k) => {
      const a = span(-3, 6, 720); const x = (u) => (u >= 0 && u < 2 ? 1 : 0); const h = (u) => (u >= 0 ? exp(-u) : 0);
      const y = (t) => (t < 0 ? 0 : t < 2 ? 1 - exp(-t) : exp(-t) * (exp(2) - 1));
      const b = span(-1, 6, 700);
      return [
        { title: T('Di bawah integral', 'Under the integral'), x: a, xName: 'τ', range: [0, 1.15], series: [{ name: T('x(τ)'), y: a.map(x) }, { name: T('h(t − τ)'), y: a.map((u) => h(k - u)) }, { name: T('hasil kali', 'product'), y: a.map((u) => x(u) * h(k - u)) }] },
        { title: T('Keluaran sampai saat t', 'Output up to time t'), x: b, range: [0, 1], series: [{ name: T('y(t)'), y: b.map(y) }, { name: T('titik sekarang', 'current point'), y: stems(b, () => y(k), 1).map((_, i) => (abs(b[i] - k) < 0.0051 ? y(k) : null)), stem: true }] },
      ];
    },
  },
  bibo: {
    param: { label: T('Jari-jari r', 'Radius r'), min: 0.7, max: 1.04, step: 0.02, value: 0.86, show: two },
    make: (k) => {
      const n = span(0, 60, 60); let s = 0; const h = n.map((i) => k ** i * cos(0.6 * i));
      return [
        { title: T('h[n]'), x: n, xName: 'n', series: [{ name: T('h[n]'), y: h, stem: true }] },
        { title: T('Keluaran untuk masukan terburuk', 'Output for the worst input'), x: n, xName: 'N', series: [{ name: T('jumlah |h[n]| sampai N', 'sum of |h[n]| up to N'), y: h.map((v) => { s += abs(v); return s; }) }] },
      ];
    },
  },
  gibbs: {
    param: { label: T('Banyak harmonik N', 'Number of harmonics N'), min: 1, max: 40, step: 1, value: 5 },
    make: (k) => {
      const x = span(-0.25, 1.25, 1200); const sq = (u) => (((u % 1) + 1) % 1 < 0.5 ? 1 : -1);
      return [{ title: T('Gelombang kotak', 'Square wave'), x, xName: 't/T', range: [-1.4, 1.4], series: [{ name: T(`${k} harmonik`, `${k} harmonic${k > 1 ? 's' : ''}`), y: x.map((u) => { let s = 0; for (let m = 1; m < 2 * k; m += 2) s += sin(2 * PI * m * u) / m; return (4 / PI) * s; }) }, { name: T('kotak', 'square'), y: x.map(sq) }] }];
    },
  },
  pulsa: {
    param: { label: T('Setengah lebar T₁', 'Half width T₁'), min: 0.25, max: 3, step: 0.25, value: 1 },
    make: (k) => {
      const t = span(-4, 4, 800); const w = span(-15, 15, 600);
      return [
        { title: T('x(t)'), x: t, range: [0, 1.2], series: [{ name: T('x(t)'), y: t.map((u) => (abs(u) <= k ? 1 : 0)) }] },
        { title: T('X(jω)'), x: w, xName: 'ω', range: [-1.5, 6.3], series: [{ name: T('X(jω)'), y: w.map((u) => 2 * k * sinc((u * k) / PI)) }] },
      ];
    },
  },
  dirichlet: {
    param: { label: T('M'), min: 0, max: 8, step: 1, value: 3 },
    make: (k) => {
      const n = span(-12, 12, 24); const w = span(-3, 3, 900);
      return [
        { title: T('x[n]'), x: n, xName: 'n', range: [0, 1.2], series: [{ name: T('x[n]'), y: n.map((u) => (abs(u) <= k ? 1 : 0)), stem: true }] },
        { title: T('Spektrum X(e^jω)', 'Spectrum X(e^jω)'), x: w, xName: 'ω/π', series: [{ name: T('X'), y: w.map((u) => { let s = 1; for (let m = 1; m <= k; m++) s += 2 * cos(m * PI * u); return s; }) }] },
      ];
    },
  },
  'potong-sinc': {
    param: { label: T('Tunda D (dalam π/ωc)', 'Delay D (in units of π/ωc)'), min: 1, max: 20, step: 1, value: 4 },
    make: (k) => {
      const t = span(-2, 42, 1100); const w = span(0, 2, 400);
      return [
        { title: T('Respons impuls yang dipotong lalu ditunda', 'Impulse response, cut then delayed'), x: t, xName: 't·ωc/π', range: [-0.3, 1.1], series: [{ name: T('h(t)·π/ωc'), y: t.map((u) => (u >= 0 && u <= 2 * k ? sinc(u - k) : 0)) }] },
        { title: T('Respons frekuensi', 'Frequency response'), x: w, xName: 'ω/ωc', range: [0, 1.2], series: [{ name: T('|H|'), y: w.map((v) => abs(2 * area((u) => sinc(u) * cos(PI * v * u), 0, k, 40 * k))) }, { name: T('ideal'), y: w.map((v) => (v <= 1 ? 1 : 0)) }] },
      ];
    },
  },
  am: {
    param: { label: T('Indeks modulasi m', 'Modulation index m'), min: 0, max: 2, step: 0.1, value: 0.6, show: (k) => k.toFixed(1) },
    make: (k) => {
      const t = span(0, 2, 1200); const e = (u) => 1 + k * cos(2 * PI * u);
      return [{ title: T('Sinyal AM', 'AM signal'), x: t, range: [-3.2, 3.2], series: [{ name: T('sinyal', 'signal'), y: t.map((u) => e(u) * cos(2 * PI * 20 * u)) }, { name: T('yang dilihat detektor, |1 + m cos ωt|', 'what the detector sees, |1 + m cos ωt|'), y: t.map((u) => abs(e(u))) }] }];
    },
  },
  aliasing: {
    param: { label: T('Laju sampling fs (Hz)', 'Sampling rate fs (Hz)'), min: 5, max: 40, step: 1, value: 9 },
    make: (k) => {
      const t = span(0, 1, 1200); const f = 7 - k * Math.round(7 / k);
      const near = (n) => { const i = Math.round((n / k) * 1200); return i; };
      const y = t.map(() => null); for (let n = 0; n <= k; n++) y[near(n)] = cos(2 * PI * 7 * (n / k));
      return [{ title: T('Sinus 7 Hz', '7 Hz sinusoid'), x: t, xUnit: 's', range: [-1.2, 1.2], series: [{ name: T('asli, 7 Hz', 'original, 7 Hz'), y: t.map((u) => cos(2 * PI * 7 * u)) }, { name: T(`rekonstruksi, ${abs(f)} Hz`, `reconstruction, ${abs(f)} Hz`), y: t.map((u) => cos(2 * PI * f * u)) }, { name: T('sampel', 'samples'), y, stem: true }] }];
    },
  },
  interpolasi: {
    param: { label: T('Sampel per detik', 'Samples per second'), min: 7, max: 30, step: 1, value: 9 },
    make: (k) => {
      const t = span(0, 1, 900); const x = (u) => 0.6 * sin(2 * PI * u) + 0.4 * cos(2 * PI * 3 * u);
      return [{ title: T('Tiga interpolasi', 'Three interpolations'), x: t, xUnit: 's', series: [
        { name: T('sinc (= sinyal asli)', 'sinc (= the original)'), y: t.map(x) }, { name: T('tangga', 'staircase'), y: t.map((u) => x(Math.floor(u * k + 1e-9) / k)) },
        { name: T('garis lurus', 'straight lines'), y: t.map((u) => { const n = Math.floor(u * k + 1e-9); const f = u * k - n; return (1 - f) * x(n / k) + f * x((n + 1) / k); }) }] }];
    },
  },
  'kutub-s': {
    param: { label: T('σ'), min: -2, max: 0.5, step: 0.1, value: -0.5, show: (k) => k.toFixed(1) },
    make: (k) => {
      const t = span(0, 8, 700); const w = span(0, 8, 400);
      const h = { title: T('Respons impuls kausal', 'Causal impulse response'), x: t, series: [{ name: T('h(t)'), y: t.map((u) => (exp(k * u) * sin(3 * u)) / 3) }] };
      if (k > -0.05) return [h];
      return [h, { title: T('Respons frekuensi', 'Frequency response'), x: w, xName: 'ω', series: [{ name: T('|H(jω)|'), y: w.map((u) => 1 / (hypot(k, u - 3) * hypot(k, u + 3))) }] }];
    },
  },
  'kutub-z': {
    param: { label: T('Jari-jari r', 'Radius r'), min: 0.5, max: 0.98, step: 0.02, value: 0.9, show: two },
    make: (k) => {
      const n = span(0, 50, 50); const w = span(0, 1, 500); const a = PI / 4;
      const d = (v, s) => hypot(cos(PI * v) - k * cos(a), sin(PI * v) - s * k * sin(a));
      return [
        { title: T('h[n]'), x: n, xName: 'n', series: [{ name: T('h[n]'), y: n.map((i) => (k ** i * sin((i + 1) * a)) / sin(a)), stem: true }] },
        { title: T('Respons frekuensi', 'Frequency response'), x: w, xName: 'ω/π', series: [{ name: T('|H|'), y: w.map((v) => 1 / (d(v, 1) * d(v, -1))) }] },
      ];
    },
  },
  butterworth: {
    param: { label: T('Orde N', 'Order N'), min: 1, max: 8, step: 1, value: 3 },
    make: (k) => {
      const w = span(0, 3, 400); const h = 0.01; const t = span(0, 25, 2500);
      // Each pole pair (and the real pole for odd N) is one section; the step runs through them in turn.
      let y = t.map(() => 1);
      for (let m = 1; m <= Math.ceil(k / 2); m++) {
        const c = -cos((PI * (2 * m + k - 1)) / (2 * k)); let [v, d] = [0, 0];
        y = 2 * m - 1 === k ? y.map((u) => { v += h * (u - v); return v; }) : y.map((u) => { d += h * (u - v - 2 * c * d); v += h * d; return v; });
      }
      return [
        { title: T('Respons frekuensi', 'Frequency response'), x: w, xName: 'ω/ωc', range: [0, 1.1], series: [{ name: T('|H|'), y: w.map((v) => 1 / sqrt(1 + v ** (2 * k))) }] },
        { title: T('Respons tangga', 'Step response'), x: t.filter((_, i) => i % 5 === 0), xName: 't·ωc', range: [0, 1.25], series: [{ name: T('s(t)'), y: y.filter((_, i) => i % 5 === 0) }] },
      ];
    },
  },
  bandul: {
    param: { label: T('K₂ (m/s)'), min: 0, max: 12, step: 0.5, value: 2, show: (k) => k.toFixed(1) },
    make: (k) => {
      const t = span(0, 4, 800); const b = k / 0.5; const c = 9.8 / 0.5; const D = b * b / 4 - c; const q = sqrt(abs(D));
      const s = (u) => (abs(D) < 1e-9 ? u : D < 0 ? sin(q * u) / q : (exp(q * u) - exp(-q * u)) / (2 * q));
      return [{ title: T('Sudut setelah dorongan 0.5 rad/s', 'Angle after a push of 0.5 rad/s'), x: t, xUnit: 's', yUnit: '°', series: [{ name: T('θ'), y: t.map((u) => ((0.5 * 180) / PI) * exp((-b * u) / 2) * s(u)) }] }];
    },
  },
  desimasi: {
    param: { label: T('Faktor desimasi M', 'Decimation factor M'), min: 1, max: 6, step: 1, value: 2 },
    make: (k) => {
      const w = span(-1, 1, 800); const wide = 0.3; // bandwidth in units of π
      const tri = (u) => { const v = u - 2 * Math.round(u / 2); return max(0, 1 - abs(v) / wide); };
      const copies = Array.from({ length: k }, (_, i) => i);
      return [
        { title: T('Sebelum: X', 'Before: X'), x: w, xName: 'ω/π', range: [0, 1.1], series: [{ name: T('|X|'), y: w.map(tri) }] },
        { title: T('Sesudah: M·X_d', 'After: M·X_d'), x: w, xName: 'ω/π', range: [0, 1.6], series: [{ name: T('jumlah semua salinan', 'sum of all copies'), y: w.map((u) => copies.reduce((a, i) => a + tri((u - 2 * i) / k), 0)) }, { name: T('salinan aslinya', 'the original copy'), y: w.map((u) => tri(u / k)) }] },
      ];
    },
  },
  'tunda-grup': {
    param: { label: T('Jari-jari kutub r', 'Pole radius r'), min: 0, max: 0.95, step: 0.05, value: 0.7, show: two },
    make: (k) => {
      const w = span(0, 1, 500); const one = (v, s) => (1 - k * k) / (1 - 2 * k * cos(v * PI - (s * PI) / 4) + k * k);
      return [{ title: T('Tunda grup (sampel)', 'Group delay (samples)'), x: w, xName: 'ω/π', series: [{ name: T('τ(ω)'), y: w.map((v) => one(v, 1) + one(v, -1)) }] }];
    },
  },
  'koefisien-bulat': {
    param: { label: T('Bit di belakang koma', 'Fractional bits'), min: 5, max: 16, step: 1, value: 8 },
    make: (k) => {
      const w = span(0.002, 0.3, 500); const q = (v) => Math.round(v * 2 ** k) / 2 ** k;
      const top = (v) => SECTIONS.reduce((g, d) => g * (d[0] + d[1] + d[2]) / 4, 1) * (2 * cos((v * PI) / 2)) ** 4;
      const exact = times(...SECTIONS); const direct = exact.map(q); const cascade = times(...SECTIONS.map((d) => d.map(q)));
      const y = (den) => w.map((v) => Math.min(20, dB(top(v) / max(mag(den, v * PI), 1e-9), -60)));
      return [{ title: T('Besar respons (dB)', 'Magnitude (dB)'), x: w, xName: 'ω/π', yUnit: 'dB', range: [-60, 22], series: [{ name: T('tepat', 'exact'), y: y(exact) }, { name: T('bentuk langsung', 'direct form'), y: y(direct) }, { name: T('kaskade', 'cascade'), y: y(cascade) }] }];
    },
  },
  chebyshev: {
    param: { label: T('Orde N', 'Order N'), min: 1, max: 8, step: 1, value: 4 },
    make: (k) => {
      const w = span(0, 3, 600); const e2 = 10 ** 0.1 - 1; const c = (v) => (v <= 1 ? cos(k * Math.acos(v)) : cosh(k * acosh(v)));
      return [{ title: T('Besar respons (dB)', 'Magnitude (dB)'), x: w, xName: 'Ω/Ωp', yUnit: 'dB', range: [-80, 3], series: [{ name: T('Chebyshev'), y: w.map((v) => dB(1 / sqrt(1 + e2 * c(v) ** 2), -80)) }, { name: T('Butterworth'), y: w.map((v) => dB(1 / sqrt(1 + e2 * v ** (2 * k)), -80)) }] }];
    },
  },
  jendela: {
    param: { label: T('β Kaiser', 'Kaiser β'), min: 0, max: 10, step: 0.5, value: 0, show: (k) => k.toFixed(1) },
    make: (k) => {
      const w = span(0, 1, 700); const h = kaiser(50, 0.4 * PI, k); const n = span(0, 50, 50);
      return [
        { title: T('Besar respons (dB)', 'Magnitude (dB)'), x: w, xName: 'ω/π', yUnit: 'dB', range: [-120, 5], series: [{ name: T('|H|'), y: w.map((v) => dB(mag(h, v * PI), -120)) }] },
        { title: T('Jendelanya', 'The window'), x: n, xName: 'n', range: [0, 1.1], series: [{ name: T('w[n]'), y: n.map((i) => bessel(k * sqrt(max(0, 1 - (i / 25 - 1) ** 2))) / bessel(k)), stem: true }] },
      ];
    },
  },
  equiripple: {
    param: { label: T('β jendela Kaiser', 'β of the Kaiser window'), min: 0, max: 6, step: 0.25, value: 1, show: two },
    make: (k) => {
      const w = span(0, 1, 800); const h = kaiser(20, 0.5 * PI, k); const mid = (v) => v > 0.4 + 1e-9 && v < 0.6 - 1e-9;
      const err = (A) => w.map((v) => (mid(v) ? null : A(v * PI) - (v < 0.5 ? 1 : 0)));
      return [{ title: T('Galat A(ω) di kedua pita', 'Error of A(ω) in both bands'), x: w, xName: 'ω/π', range: [-0.06, 0.06], series: [{ name: T('optimal'), y: err((v) => OPTIMAL.reduce((s, a, i) => s + a * cos(i * v), 0)) }, { name: T('Kaiser'), y: err((v) => h.reduce((s, a, n) => s + a * cos((n - 10) * v), 0)).map((v) => (v === null || abs(v) > 0.06 ? null : v)) }] }];
    },
  },
  bocor: {
    param: { label: T('Frekuensi nada (titik)', 'Tone frequency (bins)'), min: 10, max: 11, step: 0.05, value: 10.5, show: two },
    make: (k) => {
      const N = 32; const n = span(0, N - 1, N - 1); const bin = span(0, N - 1, N - 1);
      const dft = (win) => bin.map((b) => { let re = 0; let im = 0; n.forEach((i) => { const p = (2 * PI * (k - b) * i) / N; re += win(i) * cos(p); im += win(i) * sin(p); }); return dB(hypot(re, im) / n.reduce((s, i) => s + win(i), 0), -80); });
      return [
        { title: T('Bagian real sinyalnya, 32 sampel', 'Real part of the signal, 32 samples'), x: n, xName: 'n', range: [-1.1, 1.1], series: [{ name: T('x[n]'), y: n.map((i) => cos((2 * PI * k * i) / N)), stem: true }] },
        { title: T('DFT (dB terhadap puncak)', 'DFT (dB below the peak)'), x: bin, xName: 'k', yUnit: 'dB', range: [-80, 3], series: [{ name: T('persegi', 'rectangular'), y: dft(() => 1) }, { name: T('Hann'), y: dft((i) => 0.5 - 0.5 * cos((2 * PI * i) / N)) }] },
      ];
    },
  },
  stft: {
    param: { label: T('Panjang jendela T (ms)', 'Window length T (ms)'), min: 5, max: 120, step: 5, value: 40 },
    make: (k) => {
      const f = span(900, 1130, 600); const t = span(-80, 100, 600);
      const w = (u) => (abs(u) < k / 2 ? 0.5 + 0.5 * cos((2 * PI * u) / k) : 0);
      return [
        { title: T('Dua nada: 1000 dan 1030 Hz', 'Two tones: 1000 and 1030 Hz'), x: f, xName: 'f', xUnit: 'Hz', range: [0, 1.5], series: [{ name: T('spektrum', 'spectrum'), y: f.map((v) => hypot(hann(((v - 1000) * k) / 1000), hann(((v - 1030) * k) / 1000))) }] },
        { title: T('Dua ketukan: di 0 dan 20 ms', 'Two clicks: at 0 and 20 ms'), x: t, xUnit: 'ms', range: [0, 1.5], series: [{ name: T('besar STFT', 'STFT magnitude'), y: t.map((u) => hypot(w(u), w(u - 20))) }] },
      ];
    },
  },
};
