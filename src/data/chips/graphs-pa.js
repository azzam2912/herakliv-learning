// Plots for the final project; format as in ../signals/graphs.js.
const { floor, log10, log2, PI, sin } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 240) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const from = (a, b, d = 1) => Array.from({ length: floor((b - a) / d) + 1 }, (_, i) => a + d * i);

export const FINAL_GRAPHS = {
  'pa-galat': {
    param: { label: T('derau masukan (LSB)', 'input noise (LSB)'), min: 0.5, max: 8, step: 0.5, value: 1 },
    make: (rms) => {
      const m = from(2, 16); const dB = (n) => 10 * log10((8192 ** 2) / n);
      return [{ title: T('Nada penuh di atas derau (dB)', 'Full tone above the noise (dB)'), x: m, xName: 'log₂ N', range: [60, 120], series: [
        { name: T('Mesin 16 bit', '16-bit engine'), y: m.map((v) => dB((rms * rms * 0.375) / 2 ** v + 1 / 3)) },
        { name: T('Tanpa pembulatan', 'No rounding'), y: m.map((v) => { const y = rms ? dB((rms * rms * 0.375) / 2 ** v) : 999; return y <= 120 ? y : null; }) }] }];
    },
  },
  'pa-log': {
    param: { label: T('bit di belakang koma', 'bits behind the point'), min: 1, max: 6, step: 1, value: 3 },
    make: (b) => { const x = span(1, 4, 600); const err = (v) => { const k = floor(log2(v) + 1e-12); const f = v / 2 ** k - 1; return 10 * log10(2) * (log2(1 + f) - floor(f * 2 ** b + 1e-9) / 2 ** b); };
      return [{ title: T('Kurangnya bacaan (dB)', 'Reading too low by (dB)'), x, xName: '|X|²', range: [0, 2], series: [{ name: T('Dipotong', 'Cut off'), y: x.map(err) }] }]; },
  },
  'pa-cic': {
    param: { label: T('tingkat', 'stages'), min: 1, max: 5, step: 1, value: 3 },
    make: (N) => { const f = span(0.05, 24.4); const R = 64; const fs = 48.828125; const g = (v) => 20 * N * log10(Math.abs(sin((PI * v) / fs) / (R * sin((PI * v) / fs / R)))); const cut = (y) => (y >= -120 ? y : null);
      return [{ title: 'dB', x: f, xName: 'kHz', range: [-120, 0], series: [{ name: T('Suara', 'Sound'), y: f.map((v) => cut(g(v))) }, { name: T('Yang menyamar', 'Alias'), y: f.map((v) => cut(g(fs - v))) }] }]; },
  },
  'pa-tangkap': {
    param: { label: T('peluang per uji (%)', 'chance per test (%)'), min: 0.2, max: 5, step: 0.2, value: 1 },
    make: (p) => { const n = from(0, 1500, 10); return [{ title: T('Peluang bug masih lolos', 'Chance that the bug still escapes'), x: n, xName: 'n', range: [0, 1], series: [{ name: T('Lolos', 'Escapes'), y: n.map((v) => (1 - p / 100) ** v) }, { name: '5%', y: n.map(() => 0.05) }] }]; },
  },
  'pa-memori': {
    param: { label: T('luas di sekeliling SRAM (µm²)', 'area around an SRAM (µm²)'), min: 5000, max: 50000, step: 5000, value: 20000 },
    make: (fixed) => { const kb = span(0.25, 16); return [{ title: 'mm²', x: kb, xName: 'Kb', range: [0, 0.4], series: [{ name: 'Flip-flop', y: kb.map((v) => { const y = (v * 1024 * 21.27) / 1e6; return y <= 0.4 ? y : null; }) }, { name: 'SRAM', y: kb.map((v) => (fixed + v * 1024 * 4) / 1e6) }] }]; },
  },
};
