// Second calculations for the analogue and mixed-signal exams and practice problems, used by electronics.test.js: currents differentiated,
// noise spectra integrated, charge moved step by step, converters and loops simulated.
import { area, peak, root, slope, until } from './devices.js';

const { PI, abs, atan2, cos, exp, hypot, log, log10, max, min, sin, sqrt } = Math;
const KT = 1.380649e-23 * 300; const VT = 0.02585; const DEG = 180 / PI;

/** Current of an EKV transistor of W/L = 1 for an overdrive, and its operating point for a current. */
const ekv = (n, k) => (v) => 2 * n * k * VT * VT * log(1 + exp(v / (2 * n * VT))) ** 2;
const point = (n, k, ic) => { const i = ekv(n, k); const v = root((x) => i(x) - ic * 2 * n * k * VT * VT, -1, 3); return { i: i(v), gm: slope(i, v, 1e-5) }; };
/** Follower whose slope is limited: time until the error is e. */
const settle = (w, s, V, e) => until((x) => min(s, w * (V - x)), 0, V - e, (V / s + 9 / w) / 40000);
/** Integral of a noise density over a log axis. */
const band = (S, a, b) => area((u) => S(exp(u)) * exp(u), log(a), log(b), 20000);
/** Output noise of a one-pole feedback amplifier. */
const loopNoise = (C, b, q, g) => { const gm = 1e-3; const S = ((8 * KT * g) / gm) * (1 + q); return sqrt(band((f) => S / (b * b) / (1 + ((2 * PI * f * C) / (b * gm)) ** 2), 1e2, 1e15)); };
/** Resistance seen when a cascode's output is moved by one volt: node voltages by elimination. */
const cascode = (gm, r1, r2, A) => { const g = gm * (A + 1); const vx = 1 / r2 / (1 / r1 + 1 / r2 + g); return r1 / vx; };
const leaky = (A, q, n) => { let y = 0; for (let k = 0; k < n; k++) y = root((v) => (1 + 1 / A) * (v - y) - q * (1 - v / A), 0, 2 * A); return y; };
const pipeline = (x, n) => { let r = x; let s = 0; for (let i = 0; i < n; i++) { const d = (r > 0.25) - (r < -0.25); s = 2 * s + d; r = 2 * r - d; } return s; };
const tail = (z) => area((x) => exp((-x * x) / 2), z, z + 10, 40000) / sqrt(2 * PI);
/** In-band noise of a shaper by the integral of its true response, and the oversampling for an SNR. */
const inband = (L, M) => (2 ** (2 * L) * area((w) => (sin(w / 2) ** (2 * L)), 0, PI / M, 2000)) / PI;
const snr = (L, bits, M) => 10 * log10((1.5 * 4 ** bits) / inband(L, M));
/** Loop of a PLL as complex numbers, with C the sum and the resistor written out. */
const pll = ({ N, Ip, K, C, R, C1 }) => (w) => {
  const C2 = C - C1; const y = [0, w * C2]; const z = [R, -1 / (w * C1)]; const m = z[0] ** 2 + z[1] ** 2; const total = [z[0] / m, y[1] - z[1] / m]; const t = total[0] ** 2 + total[1] ** 2; const zf = [total[0] / t, -total[1] / t];
  const g = (Ip * K) / N / w; return [g * zf[1], -g * zf[0]]; // I/(2π) · Z · 2πK/(jw) / N
};
/** Total capacitance and resistor that make the loop cross at fc with zero and pole b apart around it. */
const design = (N, Ip, K, fc, b) => { const wc = 2 * PI * fc; const of = (C) => { const C1 = (C * (b - 1)) / b; return { N, Ip, K, C, C1, R: sqrt(b) / (wc * C1) }; }; const C = root((c) => 1 - hypot(...pll(of(c))(wc)), 1e-14, 1e-6); return of(C); };
const margin = (d) => (w) => { const [a, b] = pll(d)(w); return 180 + DEG * atan2(b, a) - (atan2(b, a) > 0 ? 360 : 0); };
const means = (p, d, g) => { const at = (c) => { const v = [...p].map((x, i) => [x, g((i - (p.length - 1) / 2) * d)]).filter(([x]) => x === c).map(([, y]) => y); return v.reduce((a, y) => a + y, 0) / v.length; }; return abs(at('A') - at('B')); };
/** Spread of a sum of independent unit errors with given weights. */
const spread = (weights) => sqrt(weights.reduce((a, w) => a + w * w, 0));

export const exams = {
  'ms-x-gmid': (() => {
    const p = () => point(1.4, 250e-6, 4); const gm = 2 * PI * 0.8 * 0.5e-3 * 1e3; const I = () => (gm * p().i) / p().gm;
    return [() => 1e3 * root((g) => g / (2 * PI * 0.5e-12) - 8e8, 0, 1), () => p().gm / p().i, () => 1e3 * I(), () => (1e-3 * gm) / p().gm, () => (100 * ((1e-3 * gm) / p().gm) * 0.15 * 1.2) / 500,
      () => { const low = point(1.4, 250e-6, 1e-4); return low.gm / (2 * PI * 1.2e-15 * 0.15) / (0.01 * (1 - exp(-0.01))) / 1e9; }];
  })(),
  'ms-x-dua-tahap': (() => {
    const w = 2 * PI * 20e6; const loop = (g2) => (f) => { const x = f / 20e6; const p = g2 / 12e-12 / w; return [1 / (x * hypot(1, x / p)), 90 - DEG * atan2(x, p)]; }; const g2 = () => 1e-3 * root((g) => loop(g * 1e-3)(20e6)[1] - 65, 0.1, 50);
    return [() => { const I = 0.5 * 15e6 * 3e-12; return (w * 3e-12) / I; }, () => 1e3 * g2(), () => 1e6 * (15e6 * 3e-12 + g2() / 11),
      () => { const g1 = w * 3e-12; const r1 = 1 / (0.16 * 22.5e-6); const i2 = g2() / 11; return 20 * log10(g1 * r1 * g2() * (1 / (0.16 * i2))); }, () => 1e9 * settle(w, 15e6, 2, 1e-3), () => { const L = loop(g2()); return L(root((f) => 1 - L(f)[0], 1e6, 1e8))[1]; }];
  })(),
  'ms-x-teleskop': (() => {
    const left = (V, n) => { for (let k = 0; k < n; k++) V -= 0.18; return V; }; const R = (A) => 5.5 * 1e-3 * cascode(5.5e-3, 1 / (0.15 * 0.5e-3), 1 / (0.15 * 0.5e-3), A);
    return [() => left(1.5, 5), () => (2 * left(1.5, 5) ** 2) / left(1.5, 4) ** 2, () => root((V) => left(V, 5) / left(V, 4) - sqrt(0.5), 0.95, 5), () => 20 * log10((R(0) - (2 * 11) / 0.15) / 2), () => root((A) => 20 * log10((R(A) - (2 * 11) / 0.15) / 2) - 95, 0, 200),
      () => { const Vb = 1; const ok = (o) => { const x = Vb - 0.63; return x >= o - 0.45 - 1e-9 && o >= Vb - 0.45 - 1e-9; }; let n = 0; for (let o = 0; o < 1.5; o += 1e-4) n += ok(o); return n * 1e-4; }];
  })(),
  'ms-x-diferensial': [
    () => 1e3 * root((g) => 5e-3 * (g + 1 / 8e5) - 3e-6, 0, 1), () => { const S = area((t) => (1.4 * sin(t)) ** 2, 0, 2 * PI) / (2 * PI); const n = 2 * band((f) => (4 * KT * 1e3) / (1 + (2 * PI * f * 1e3 * 2e-12) ** 2), 1, 1e13); return 10 * log10(S / n); },
    () => { const a2 = 2 * 10 ** (-38 / 20); const f = (g) => (v) => g * (v + a2 * v * v); const y = (t) => f(1.0075)(cos(t)) - f(0.9925)(-cos(t)); const h = (k) => abs(area((t) => y(t) * cos(k * t), 0, 2 * PI, 2000)); return 20 * log10(h(2) / h(1)); },
    () => 20 * log10(0.8 * (1 / 0.8 + 1 / 2)), () => { let [e, n] = [250, 0]; while (e >= 1) { e = (e * 6) / 7; n++; } return n; },
  ],
  'ms-x-derau': (() => {
    const [g1, g3] = [0.2e-3, 0.05e-3]; const white = (2 * 4 * KT * (2 / 3) * (g1 + g3)) / g1 ** 2; const pink = (2 * ((2e-25 / (200 * 8e-15)) * g1 ** 2 + (2e-25 / (100 * 8e-15)) * g3 ** 2)) / g1 ** 2;
    return [() => 1e9 * sqrt(white), () => 1e6 * sqrt(pink), () => root((f) => white - pink / f, 1, 1e6) / 1e3, () => 1e6 * sqrt(band((f) => white + pink / f, 0.05, 150)), () => 1e9 * sqrt(band(() => white, 0.05, 150)), () => { const d = (t) => sin(2 * PI * 1e3 * t) - sin(2 * PI * 1e3 * (t - 1e-5)); return max(...Array.from({ length: 4000 }, (_, i) => d(i * 2.5e-7))); }];
  })(),
  'ms-x-cocok': [
    () => root((S) => 0.4 - 2.8 / sqrt(S), 1, 1e4), () => { const dv = 2.8e-3 / 3; const f = ekv(1.3, 3e-4); const v = root((x) => 7 - slope(f, x, 1e-5) / f(x), -0.2, 1); return (100 * (f(v + dv / 2) - f(v - dv / 2))) / f(v); },
    () => sqrt(-peak((s) => -(2.8 ** 2 / s + (0.4 * 2.8) ** 2 / (98 - s)), 10, 90)[1]), () => { const D = 1000; const S = (2.8e-3 * D) ** 2; return (S * 12e-15) / (KT * D * D); },
    () => spread([1, ...Array(8).fill(1 / 8)]) / spread([1, 1]), () => { let b = 0; while (8 / 2 ** b > 0.1) b++; return b; },
  ],
  'ms-x-kapasitor': [
    () => root((c) => 2.4e6 * c * 1e-15 * 5e6 - 1, 1, 1e4), () => 1e12 * root((C) => 2 * PI * 2e4 * 5e6 * C - 1, 0, 1e-9), () => { const lsb = 1.6 / 8192; const q = area((e) => e * e, -lsb / 2, lsb / 2) / lsb; return (1e12 * KT) / q; },
    () => 1e9 * root((t) => exp(-1 / 4.8e6 / t) - 2 ** -14, 1e-9, 1e-7), () => leaky(250, 0.4, 100), () => { let [v, heat] = [0, 0]; for (let k = 1; k <= 4; k++) { const V = 0.3 * k; heat += V * 3 * (V - v) - 1.5 * (V * V - v * v); v = V; } return heat; },
  ],
  'ms-x-pembanding': (() => {
    const fails = (t) => { const edge = root((v) => v * exp(t / 14) - 0.8, 0, 1); return (2 * edge) / (1 / 128); };
    return [() => until((v) => v / 14, 0.4e-3, 0.8, 1e-3), () => 2e9 * fails(200), () => root((t) => 1 - 2e9 * 86400 * fails(200 + t), 0, 500), () => { let v = [1, 0, 0, 0, 0, 0]; let t = 0; const h = 1e-4; while (v[5] < 2000) { const u = [...v]; for (let k = 5; k >= 1; k--) { let [a, c] = [0, 1]; for (let j = k; j >= 0; j--) { a += v[j] * c; c *= h / (k - j + 1); } u[k] = a; } v = u; t += h; } return 14 * t; },
      () => root((A) => 0.5 / 128 - 18e-3 / A, 1, 100), () => root((s) => tail(1.1 / s) - 0.0228, 0.1, 3)];
  })(),
  'ms-x-nyquist': [
    () => 0.004 * spread([...Array(1023).fill(-1), ...Array(1024).fill(1)]), () => 0.004 * spread([...Array(127).fill(-1), ...Array(128).fill(1)]), () => 0.004 * spread(Array.from({ length: 2048 }, (_, i) => (i < 512 ? 0.75 : -0.25))),
    () => { const step = until((x) => (1 - x) / 0.25, 0, 1 - 2 ** -12, 1e-4) + 1; return 1e3 / (11 * step); }, () => pipeline(0.41, 5),
    () => { const N = 1000; const f0 = 77; const at = (k) => { let [re, im] = [0, 0]; for (let n = 0; n < N; n++) { const w = (2 * PI * f0) / N; const x = sin(w * n + (n % 2 ? 2 * PI * 2.4e8 * 6e-13 : 0)); re += x * cos((2 * PI * k * n) / N); im += x * sin((2 * PI * k * n) / N); } return hypot(re, im); }; return 20 * log10(at(N / 2 - f0) / at(f0)); },
  ],
  'ms-x-sigma-delta': (() => {
    const run = (n) => { let u = 0; const y = []; for (let i = 0; i < n; i++) { const v = u >= 0 ? 1 : -1; y.push(v); u += 3 - 35 * v; } return y; };
    return [() => snr(2, 1, 96), () => root((M) => snr(2, 3, M) - 110, 8, 1000), () => (2 ** 4 * area((w) => sin(w / 2) ** 4, 0, PI)) / PI, () => root((C) => (0.5 * C * 1e-12 * 96) / KT - 10 ** 10.8, 1e-3, 1e3),
      () => { const y = run(1000).slice(200); let q = 1; while (!y.every((v, i) => i + q >= y.length || v === y[i + q])) q++; return 4620 / q; }, () => run(1000).slice(200, 235).filter((v) => v > 0).length];
  })(),
  'ms-x-pll': (() => {
    const d = () => design(200, 250e-6, 80e6, 4e5, 12); const [a, b] = [10 ** -10.4, 10 ** -11.4 * 1e12]; const total = (f) => 2 * (a * f + band((x) => b / (x * x), f, f * 1e7)); const best = () => exp(peak((u) => -total(exp(u)), log(1e4), log(1e7))[0]);
    return [() => max(...Array.from({ length: 400 }, (_, i) => margin(d())(2 * PI * 4e5 * (0.5 + i / 400)))), () => 1e12 * d().C, () => 1e-3 * d().R, () => best() / 1e3, () => (1e15 * sqrt(total(1e6 * sqrt(0.1)))) / (2 * PI * 5e9),
      () => 1e3 * sqrt(area((x) => 2 * b * 4 * (sin(PI * x) / x) ** 2 * 1e-5, 1e-9, 400, 400000) + (2 * b * 4 * 0.5 * 1e-5) / 400)];
  })(),
  'ms-x-letak': (() => {
    const g = (x) => 4 * x + 0.03 * x * x; const wire = () => { let [v, sum] = [0, 0]; for (let k = 7; k >= 1; k--) { sum += 0.05; v += 0.6 * sum; } return v; };
    return [() => means('AABB', 12, g), () => means('ABBA', 12, g), () => { const cut = (s) => (s - 0.16) * (s - 0.16); return 100 * (cut(24) / cut(12) / 4 - 1); }, () => root((w) => (2 * (w + (1.6 * 144) / w)) / (1.6 * 144) - 48 / 144, 16, 60), wire, () => 100 * 18e-3 * wire()];
  })(),
};

export const practice = {
  'ms-ukur-transistor': ({ g, fu, C, L }) => { const k = 3e-4; const ic = root((u) => { const p = point(1.3, k, exp(u)); return g - p.gm / p.i; }, -4, 5); const p = point(1.3, k, exp(ic)); return ((2 * PI * fu * 1e6 * C * 1e-12) / p.gm) * L; },
  'ms-waktu-mapan': ({ fu, sr, V, e }) => settle(2 * PI * fu * 1e-3, sr * 1e-3, V, e * 1e-3),
  'ms-hambatan-kaskode': ({ gm, r1, r2, A }) => cascode(gm, r1, r2, A) / 1e3,
  'ms-siklus-cmfb': ({ c1, c2, start, end }) => { let [q, n] = [start * c1, 0]; while (q / c1 >= end) { q = (q / (c1 + c2)) * c1; n++; } return n; },
  'ms-derau-loop': ({ C, b, q, g }) => 1e6 * loopNoise(C * 1e-12, b, q, g),
  'ms-offset-pasangan': ({ a1, a3, s1, s3, q }) => { const units = 20; const part = (a, s, w) => Array(units).fill((w * a) / sqrt(s) / sqrt(units)); return spread([...part(a1, s1, 1), ...part(a3, s3, q)]); },
  'ms-integrator-bocor': ({ A, q, n }) => leaky(A, q, n),
  'ms-latch-ragu': ({ tau, V, N, e }) => root((t) => 1 - 2 * V * 2 ** N * exp(-t / tau) * 10 ** e, 0, 100 * tau),
  'ms-sisa-pipeline': ({ x, n }) => pipeline(x, n),
  'ms-sampel-berlebih': ({ L, bits, snr: goal }) => { const plain = (M) => 10 * log10((1.5 * 4 ** bits * PI) / area((w) => w ** (2 * L), 0, PI / M, 2000)); return exp(root((u) => plain(exp(u)) - goal, 0, 20)); },
  'ms-filter-pll': ({ N, Ip, K, fc, b }) => 1e12 * design(N, Ip * 1e-6, K * 1e6, fc * 1e3, b).C,
  'ms-pola-gradien': ({ p, d, g }) => means(p, d, (x) => g * x),
};
