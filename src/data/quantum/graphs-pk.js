// Plots and pictures of the quantum platform lessons; format in ../signals/graphs.js and ../chips/diagrams.js.
import { h2 } from './graphs-qs.js';

const { PI, abs, cos, exp, expm1, log, log10, max, round, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const clip = (y, lo, hi) => (y >= lo && y <= hi ? y : null);

/** Mean number of thermal photons in a mode of frequency f (Hz) at temperature t (K). */
export const warm = (f, t) => 1 / expm1((6.62607015e-34 * f) / (1.380649e-23 * t));
/** Noise photons after a chain of attenuators [power ratio, temperature], starting from 300 K. */
export const descend = (f, chain) => chain.reduce((n, [a, t]) => n / a + (1 - 1 / a) * warm(f, t), warm(f, 300));
/** ODMR frequencies in MHz of a spin 1 with D = 2870 MHz in a field gb (MHz) at an angle th (rad): roots of a cubic. */
export const odmr = (gb, th, D = 2870) => {
  const [c2, s2] = [(gb * cos(th)) ** 2, (gb * sin(th)) ** 2]; const p = D * D / 3 + gb * gb; const q = (2 * D ** 3) / 27 - (D * (2 * c2 - s2)) / 3; // x³ - p x + q = 0, trace removed
  const r = 2 * sqrt(p / 3); const a = Math.acos(max(-1, Math.min(1, (-3 * q) / (p * r)))) / 3; const e = [0, 1, 2].map((k) => r * cos(a - (2 * PI * k) / 3)).sort((x, y) => x - y);
  return [e[1] - e[0], e[2] - e[0]];
};
/** Key rate per pulse at a fibre length km: a perfect single-photon source, a laser with ideal decoys, a laser without. */
export const keyRates = (km, eff) => {
  const [t, dark, slip, f] = [eff * 10 ** (-0.02 * km), 2e-6, 0.01, 1.16];
  const click = (sig) => { const Q = dark + sig; return [Q, (dark / 2 + slip * sig) / Q]; };
  const [Q1, E1] = click(t); const single = Q1 * (1 - (1 + f) * h2(E1)) / 2;
  const laser = (mu, decoy) => { const [Q, E] = click(1 - exp(-t * mu)); const one = decoy ? mu * exp(-mu) * Q1 : Q - (1 - exp(-mu) * (1 + mu)); if (one <= 0) return -1; const e1 = decoy ? E1 : (E * Q) / one; return e1 >= 0.5 ? -1 : (one * (1 - h2(e1)) - f * Q * h2(E)) / 2; };
  let bare = -1; for (let m = -4; m < 0; m += 0.1) bare = max(bare, laser(10 ** m, false));
  return [single, laser(0.5, true), bare];
};
/** Motion in a Paul trap over some swings of the voltage, from x = 1 at rest at the start: values at the given times. */
export const paul = (q, times) => {
  const step = 0.005; let [x, v, t] = [1, 0, 0]; const pull = (s, y) => -2 * PI * PI * q * cos(2 * PI * s) * y;
  return times.map((goal) => { while (t < goal - 1e-9) { v += (step / 2) * pull(t, x); x += step * v; t += step; v += (step / 2) * pull(t, x); } return x; });
};

export const PK_GRAPHS = {
  'pk-hitung': {
    param: { label: T('Rata-rata foton', 'Mean photons'), min: 1, max: 12, step: 1, value: 4 },
    make: (m) => { const x = span(0, 25, 1000); const bar = (g) => x.map((v) => (abs(v - round(v)) < 0.3 ? g(round(v)) : 0)); const fact = (n) => { let r = 0; for (let i = 2; i <= n; i++) r += log(i); return r; };
      return [{ title: T('Peluang', 'Probability'), x, xName: 'n', range: [0, 1.1], series: [{ name: 'laser', y: bar((n) => exp(n * log(m) - m - fact(n))) }, { name: T('panas', 'thermal'), y: x.map((v) => m ** v / (1 + m) ** (v + 1)) }, { name: T('tepat N', 'exactly N'), y: bar((n) => (n === m ? 1 : 0)) }] }]; },
  },
  'pk-noon': {
    param: { label: T('Efisiensi (%)', 'Efficiency (%)'), min: 60, max: 99, step: 1, value: 90 },
    make: (pc) => { const e = pc / 100; const x = span(1, 40, 39); return [{ title: T('Galat × √foton', 'Error × √photons'), x, xName: 'N', range: [0, 2], series: [{ name: 'NOON', y: x.map((n) => clip(1 / sqrt(n * e ** n), 0, 2)) }, { name: T('foton biasa', 'ordinary photons'), y: x.map(() => 1 / sqrt(e)) }, { name: T('batas terbaik', 'best possible'), y: x.map(() => sqrt((1 - e) / e)) }] }]; },
  },
  'pk-lembah': {
    param: { label: T('Umur (ns)', 'Lifetime (ns)'), min: 1, max: 25, step: 1, value: 12 },
    make: (life) => { const x = span(-50, 50, 500); const dip = x.map((t) => exp(-abs(t) / life)); return [{ title: 'g²(τ)', x, xName: 'τ (ns)', range: [0, 1.2], series: [1, 2, 5].map((k) => ({ name: T(`${k} atom`, k === 1 ? '1 atom' : `${k} atoms`), y: dip.map((d) => 1 - d / k) })) }]; },
  },
  'pk-hom': {
    param: { label: T('Saringan (nm)', 'Filter (nm)'), min: 0.5, max: 10, step: 0.5, value: 3 },
    make: (nm) => { const s = (2 * PI * 2.99792458e8 * nm * 1e-9) / (810e-9) ** 2 / 2.354820045 * 1e-12; const x = span(-1.5, 1.5, 600); return [{ title: T('Peluang terpisah', 'Chance of separating'), x, xName: 'τ (ps)', range: [0, 0.6], series: [{ name: `${nm} nm`, y: x.map((t) => (1 - exp(-((s * t) ** 2))) / 2) }, { name: T('batas gelombang klasik', 'classical waves reach'), y: x.map(() => 0.25) }] }]; },
  },
  'pk-umpan': {
    param: { label: T('Efisiensi detektor (%)', 'Detector efficiency (%)'), min: 5, max: 90, step: 5, value: 20 },
    make: (pc) => { const x = span(0, 260, 130); const r = x.map((km) => keyRates(km, pc / 100)); const y = (i) => r.map((v) => (v[i] > 1e-9 ? log10(v[i]) : null)); return [{ title: T('log₁₀ bit kunci per pulsa', 'log₁₀ of key bits per pulse'), x, xName: 'km', range: [-9, 0], series: [{ name: T('foton tunggal', 'single photons'), y: y(0) }, { name: T('laser dengan umpan', 'laser with decoys'), y: y(1) }, { name: T('laser tanpa umpan', 'laser without decoys'), y: y(2) }] }]; },
  },
  'pk-odmr': {
    param: { label: T('Sudut (°)', 'Angle (°)'), min: 0, max: 90, step: 5, value: 30 },
    make: (a) => { const x = span(0, 20, 200); const f = x.map((mt) => odmr(28.03 * mt, (a * PI) / 180)); return [{ title: T('Frekuensi (GHz)', 'Frequency (GHz)'), x, xName: 'B (mT)', range: [2, 3.8], series: [{ name: 'f₁', y: f.map((v) => v[0] / 1000) }, { name: 'f₂', y: f.map((v) => v[1] / 1000) }] }]; },
  },
  'pk-fluks': {
    param: { label: T('Beda sambungan (%)', 'Junction difference (%)'), min: 0, max: 80, step: 5, value: 0 },
    make: (pc) => { const x = span(-1, 1, 400); const d = pc / 100; return [{ title: T('Frekuensi (GHz)', 'Frequency (GHz)'), x, xName: 'Φ/Φ₀', range: [0, 6], series: [{ name: `${pc}%`, y: x.map((v) => clip(5.74 * (cos(PI * v) ** 2 + (d * sin(PI * v)) ** 2) ** 0.25 - 0.22, 0, 6)) }] }]; },
  },
  'pk-paul': {
    param: { label: 'q', min: 0.05, max: 1, step: 0.05, value: 0.3 },
    make: (q) => { const x = span(0, 30, 600); const w = q / (2 * sqrt(2)); return [{ title: T('Posisi', 'Position'), x, xName: 'Ωt/2π', range: [-3, 3], series: [{ name: T('gerak asli', 'full motion'), y: paul(q, x).map((v) => clip(v, -3, 3)) }, { name: T('gerak lambat', 'slow motion'), y: x.map((t) => cos(2 * PI * w * t) / (1 + q / 2)) }] }]; },
  },
  'pk-tangga': {
    param: { label: T('Peredaman di 10 mK (dB)', 'Attenuation at 10 mK (dB)'), min: 0, max: 40, step: 5, value: 20 },
    make: (db) => { const steps = [[1, 300], [100, 4], [100, 0.1], [10 ** (db / 10), 0.01]]; const n = steps.map((_, i) => descend(5e9, steps.slice(1, i + 1))); const x = span(0, 4, 400);
      return [{ title: T('log₁₀ foton derau (300 K, 4 K, 0.1 K, 0.01 K)', 'log₁₀ of noise photons (300 K, 4 K, 0.1 K, 0.01 K)'), x, xName: '→', range: [-5, 4], series: [{ name: `${db} dB`, y: x.map((v) => log10(n[Math.min(3, Math.floor(v))])) }, { name: T('batas yang diinginkan', 'the goal'), y: x.map(() => -2) }] }]; },
  },
  'pk-ekstra': {
    param: { label: T('Kedalaman', 'Depth'), min: 5, max: 100, step: 5, value: 30 },
    make: (d) => { const E = (l) => 0.7 * exp(-0.01 * d * l) + 0.3 * exp(-0.03 * d * l); const x = span(0, 3, 150); const [a, b, c] = [E(1), E(2), E(3)];
      return [{ title: T('Rata-rata', 'Average'), x, xName: 'λ', range: [0, 1.1], series: [{ name: T('sebenarnya', 'true'), y: x.map(E) }, { name: T('garis (1, 2)', 'line (1, 2)'), y: x.map((l) => clip(a + (b - a) * (l - 1), 0, 1.1)) }, { name: T('parabola (1, 2, 3)'), y: x.map((l) => clip((a * (l - 2) * (l - 3)) / 2 - b * (l - 1) * (l - 3) + (c * (l - 1) * (l - 2)) / 2, 0, 1.1)) }] }]; },
  },
};

export const PK_DIAGRAMS = {
  'pk-d-hbt': { w: 480, h: 190, alt: T('Percobaan Hanbury Brown-Twiss', 'The Hanbury Brown-Twiss experiment'),
    boxes: [[10, 30, 90, 44, T('sumber', 'source'), 'gold'], [170, 30, 44, 44, 'BS', 'navy'], [290, 30, 70, 44, T('detektor\n1', 'detector\n1'), 'emerald'], [157, 130, 70, 44, T('detektor\n2', 'detector\n2'), 'emerald'], [390, 130, 80, 44, T('klik\nbersama', 'joint\nclicks')]],
    arrows: [{ p: [[100, 52], [170, 52]] }, { p: [[214, 52], [290, 52]] }, { p: [[192, 74], [192, 130]] }, { p: [[360, 52], [430, 52], [430, 130]] }, { p: [[227, 152], [390, 152]] }] },
  'pk-d-kulkas': { w: 640, h: 214, alt: T('Jalur sinyal di kulkas pengencer', 'Signal lines in a dilution refrigerator'),
    boxes: [[10, 30, 84, 44, T('sinyal\n300 K', 'signal\n300 K'), 'gold'], [130, 30, 84, 44, '−20 dB\n4 K'], [250, 30, 84, 44, '−20 dB\n100 mK'], [370, 30, 84, 44, '−20 dB\n10 mK'], [500, 84, 124, 44, T('qubit dan\nresonator', 'qubit and\nresonator'), 'gold'], [370, 140, 84, 44, T('param.\n10 mK', 'param.\n10 mK'), 'navy'], [190, 140, 84, 44, 'HEMT\n4 K', 'navy'], [10, 140, 84, 44, T('pembaca\n300 K', 'readout\n300 K'), 'emerald']],
    arrows: [{ p: [[94, 52], [130, 52]] }, { p: [[214, 52], [250, 52]] }, { p: [[334, 52], [370, 52]] }, { p: [[454, 52], [562, 52], [562, 84]] }, { p: [[562, 128], [562, 162], [454, 162]] }, { p: [[370, 162], [274, 162]] }, { p: [[190, 162], [94, 162]] }] },
};
