// Plots of the electronics lessons; format in ../signals/graphs.js.
const { sqrt, tanh } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

/** Square-law NMOS (threshold 1 V) with a resistor to 5 V; k = K·R in 1/V. */
const resistorInverter = (k, vi) => {
  const u = vi - 1; if (u <= 0) return 5;
  const vo = 5 - (k / 2) * u * u; if (vo >= u) return vo;
  const b = 1 + k * u; return (b - sqrt(b * b - 10 * k)) / k;
};

export const GRAPHS = {
  'el-rantai': {
    param: { label: T('Penguatan di tengah', 'Gain in the middle'), min: 0.5, max: 10, step: 0.5, value: 3 },
    make: (g) => {
      const x = span(0, 1, 300); const f = (v) => 0.5 * (1 - tanh(2 * g * (v - 0.5))); const chain = (n) => x.map((v) => { for (let i = 0; i < n; i++) v = f(v); return v; });
      return [{ title: T('Keluaran / catu', 'Output / supply'), x, xName: 'v / V', range: [0, 1], series: [{ name: T('satu inverter', 'one inverter'), y: chain(1) }, { name: T('tiga', 'three'), y: chain(3) }, { name: T('lima', 'five'), y: chain(5) }] }];
    },
  },
  'el-beban': {
    param: { label: T('K·R (1/V)', 'K·R (1/V)'), min: 0.5, max: 20, step: 0.5, value: 4 },
    make: (k) => {
      const x = span(0, 5, 400);
      return [{ title: T(`Keluaran ${resistorInverter(k, 5).toFixed(2)} V saat masukan 5 V`, `Output ${resistorInverter(k, 5).toFixed(2)} V for an input of 5 V`), x, xName: 'V', range: [0, 5], series: [{ name: T('keluaran', 'output'), y: x.map((v) => resistorInverter(k, v)) }, { name: T('keluaran = masukan', 'output = input'), y: x }] }];
    },
  },
  'el-meta': {
    param: { label: T('Selisih awal / ayunan', 'Initial difference / swing'), min: -9, max: -1, step: 1, value: -3, show: (p) => `10^${p}` },
    make: (p) => {
      const x = span(0, 8, 400); const h = x[1]; let d = 10 ** p / 2; const A = 5; const up = x.map(() => { const v = d; const slope = (y) => 0.5 * tanh(2 * A * y) - y; const half = d + (h / 2) * slope(d); d += h * slope(half); return v; });
      const at = up.findIndex((v) => v >= 0.45);
      return [{ title: at < 0 ? T('Belum diputuskan setelah 8 RC', 'Undecided after 8 RC') : T(`Diputuskan setelah ${x[at].toFixed(1)} RC`, `Decided after ${x[at].toFixed(1)} RC`), x, xName: 't / RC', range: [0, 1], series: [{ name: T('v₁'), y: up.map((v) => 0.5 + v) }, { name: T('v₂'), y: up.map((v) => 0.5 - v) }] }];
    },
  },
  'el-energi': {
    param: { label: T('Porsi bocor di 0,9 V (%)', 'Leakage share at 0.9 V (%)'), min: 0, max: 30, step: 1, value: 5 },
    make: (share) => {
      const x = span(0.36, 1.2, 400); const delay = (v) => v / (v - 0.3) ** 2; const base = 0.81; const leak = (base * share) / (100 - share) / (0.9 * delay(0.9)); const L = x.map((v) => (leak * v * delay(v)) / base); const D = x.map((v) => (v * v) / base); const sum = D.map((d, i) => d + L[i]); const best = sum.indexOf(Math.min(...sum));
      return [{ title: T(`Paling hemat di ${x[best].toFixed(2)} V`, `Cheapest at ${x[best].toFixed(2)} V`), x, xName: 'V', range: [0, 2], series: [{ name: T('total'), y: sum.map((v) => (v <= 2 ? v : null)) }, { name: T('CV²'), y: D }, { name: T('bocor', 'leakage'), y: L.map((v) => (v <= 2 ? v : null)) }] }];
    },
  },
};
/** Home page picture: an inverter's curve; with its mirror image it makes the butterfly of a memory cell. */
export const BUTTERFLY = span(0, 1, 60).map((v) => [v, 0.5 * (1 - tanh(9 * (v - 0.5)))]);
