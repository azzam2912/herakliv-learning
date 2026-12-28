// Plots of the quantum lessons; format in ../signals/graphs.js. Units with ħ = m = 1.
import { PK_GRAPHS } from './graphs-pk.js';
import { QC_GRAPHS } from './graphs-qc.js';
import { QS_GRAPHS } from './graphs-qs.js';
import { SP_GRAPHS } from './graphs-sp.js';

const { PI, abs, atan2, ceil, cos, exp, hypot, sin, sinh, sqrt, tan } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

/** Free Gaussian packet with width 1 and momentum 5 at time t: [real part, |ψ|²]. */
export const packet = (x, t, k0 = 5) => {
  const [ar, ai] = [1, t / 2]; const n = ar * ar + ai * ai; // a = 1 + it/2
  const [br, bi] = [4 * k0 * k0 - x * x, 4 * k0 * x]; // (2k0 + ix)²
  const re = (br * ar + bi * ai) / (4 * n) - k0 * k0; const im = (bi * ar - br * ai) / (4 * n);
  const size = (2 / PI) ** 0.25 / sqrt(2 * sqrt(n)) * exp(re); const phase = im - atan2(ai, ar) / 2;
  return [size * cos(phase), size * size];
};

/** Bound states of a symmetric well of half width 1 and strength z0: z = ka for each, rising. */
export const levels = (z0) => Array.from({ length: ceil(z0 / (PI / 2)) }, (_, j) => {
  let [a, b] = [j * PI / 2, Math.min((j + 1) * PI / 2, z0)];
  for (let i = 0; i < 60; i++) { const z = (a + b) / 2; const left = j % 2 ? -z / tan(z) : z * tan(z); if (left < sqrt(z0 * z0 - z * z)) a = z; else b = z; }
  return (a + b) / 2;
});

/** Transmission of a square wall; e = E/V0, s = thickness · √(2mV0)/ħ. */
export const passes = (e, s) => (abs(e - 1) < 1e-6 ? 1 / (1 + s * s / 4)
  : 1 / (1 + (e < 1 ? sinh(s * sqrt(1 - e)) ** 2 : -(sin(s * sqrt(e - 1)) ** 2)) / (4 * e * (1 - e))));

/** Wall at 0 and a delta fence at 1: [intensity inside, phase of the outside wave at the fence]. */
export const fence = (q, b) => { const [y, x] = [sin(q), cos(q) + (b / q) * sin(q)]; return [1 / hypot(x, y) ** 2, atan2(y, x)]; };

export const GRAPHS = {
  ...QS_GRAPHS,
  ...QC_GRAPHS,
  ...PK_GRAPHS,
  ...SP_GRAPHS,
  'ku-celah': {
    param: { label: T('Amplitudo celah kedua', 'Amplitude of the second slit'), min: 0, max: 1, step: 0.05, value: 1 },
    make: (k) => {
      const x = span(-3, 3, 480);
      return [{ title: T('Peluang di layar, terhadap beda fase', 'Probability on the screen, against phase difference'), x, xName: 'φ/π', range: [0, 4.2], series: [
        { name: T('jumlahkan amplitudo', 'add amplitudes'), y: x.map((p) => 1 + k * k + 2 * k * cos(PI * p)) },
        { name: T('jumlahkan peluang', 'add probabilities'), y: x.map(() => 1 + k * k) },
      ] }];
    },
  },
  'ku-paket': {
    param: { label: T('Waktu t', 'Time t'), min: 0, max: 6, step: 0.1, value: 0 },
    make: (t) => {
      const x = span(-5, 45, 1000); const y = x.map((v) => packet(v, t));
      return [{ title: T('Paket gelombang', 'The wave packet'), x, xName: 'x', range: [-0.7, 0.7], series: [{ name: T('bagian real ψ', 'real part of ψ'), y: y.map((v) => v[0]) }, { name: '|ψ|²', y: y.map((v) => v[1]) }] }];
    },
  },
  'ku-sumur': {
    param: { label: T('Kekuatan sumur z₀', 'Strength of the well z₀'), min: 0.5, max: 4.7, step: 0.1, value: 2.5 },
    make: (z0) => {
      const x = span(-2.5, 2.5, 500); const zs = levels(z0); const step = z0 * z0 / 7;
      const wave = (z, j) => x.map((v) => { const f = j % 2 ? sin : cos; const u = Math.min(abs(v), 1); const s = j % 2 && v < 0 ? -1 : 1; return z * z + step * s * f(z * u) * exp(-sqrt(z0 * z0 - z * z) * (abs(v) - u)); });
      return [{ title: T('Keadaan terikat, digambar di ketinggian energinya', 'Bound states, drawn at the height of their energy'), x, xName: 'x/a', series: [
        { name: 'V', y: x.map((v) => (abs(v) < 1 ? 0 : z0 * z0)) }, ...zs.map((z, j) => ({ name: `ψ${'₀₁₂'[j]}`, y: wave(z, j) })),
      ] }];
    },
  },
  'ku-terowong': {
    param: { label: T('Tebal tembok a√(2mV₀)/ħ', 'Wall thickness a√(2mV₀)/ħ'), min: 1, max: 10, step: 0.5, value: 4 },
    make: (s) => {
      const x = span(0.01, 4, 798);
      return [{ title: T('Peluang lewat T', 'Transmission T'), x, xName: 'E/V₀', range: [0, 1.05], series: [
        { name: T('kuantum', 'quantum'), y: x.map((e) => passes(e, s)) }, { name: T('klasik', 'classical'), y: x.map((e) => (e < 1 ? 0 : 1)) },
      ] }];
    },
  },
  'ku-fase': {
    param: { label: T('Kekuatan pagar βa', 'Strength of the fence βa'), min: 0, max: 40, step: 1, value: 10 },
    make: (b) => {
      const x = span(0.02, 10, 2495); const y = x.map((q) => fence(q, b));
      let turn = 0; let last = 0;
      const delta = y.map(([, p], i) => { if (p + turn < last - PI) turn += 2 * PI; last = p + turn; return (last - x[i]) / PI; });
      return [
        { title: T('Intensitas di dalam, A²', 'Intensity inside, A²'), x, xName: 'ka', series: [{ name: 'A²', y: y.map((v) => v[0]) }] },
        { title: T('Geseran fase δ/π', 'Phase shift δ/π'), x, xName: 'ka', series: [{ name: 'δ/π', y: delta }] },
      ];
    },
  },
};

/** Front page: a wave that tunnels through a wall. Energy below the wall; real part, scaled to 1 on the left. */
export const TUNNEL = (() => {
  const [k, K, a] = [0.42, 0.045, 24]; // per picture unit: outside, inside, thickness
  const x = span(0, 240, 480); const [l, r] = [108, 108 + a];
  // Start on the right with cos k(x − r) and match value and slope going left.
  const [c, s] = [Math.cosh(K * a), sinh(K * a)]; const v = c; const d = -K * s;
  const right = x.map((u) => (u > r ? cos(k * (u - r)) : u > l ? Math.cosh(K * (u - r)) : v * cos(k * (u - l)) + (d / k) * sin(k * (u - l))));
  const top = Math.max(...right.map(abs));
  return { x, y: right.map((u) => u / top), wall: [l, r] };
})();

export const KU_DIAGRAMS = {
  'ku-mz': {
    w: 600, h: 250,
    alt: T('Foton masuk ke S₁. Jalur atas: cermin, kaca φ, lalu S₂. Jalur bawah: cermin, lalu S₂. Dari S₂ ada jalan ke detektor 0 dan detektor 1.', 'A photon enters S₁. Upper route: a mirror, the glass φ, then S₂. Lower route: a mirror, then S₂. From S₂ there are ways to detector 0 and detector 1.'),
    boxes: [[110, 180, 44, 36, 'S₁', 'navy'], [110, 70, 44, 36, 'C'], [230, 70, 44, 36, 'φ', 'emerald'], [360, 180, 44, 36, 'C'], [360, 70, 44, 36, 'S₂', 'navy'], [490, 70, 96, 36, T('detektor 0', 'detector 0'), 'emerald'], [334, 6, 96, 34, T('detektor 1', 'detector 1'), 'emerald']],
    arrows: [
      { p: [[14, 198], [108, 198]], t: T('foton', 'photon'), at: [58, 190] }, { p: [[132, 180], [132, 108]] }, { p: [[154, 88], [228, 88]], t: T('jalur atas', 'upper route'), at: [190, 62] }, { p: [[274, 88], [358, 88]] },
      { p: [[154, 198], [358, 198]], t: T('jalur bawah', 'lower route'), at: [256, 216] }, { p: [[382, 180], [382, 108]] }, { p: [[404, 88], [488, 88]] }, { p: [[382, 70], [382, 42]] },
    ],
  },
};
