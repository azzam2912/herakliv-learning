// Plots of the lessons on complex digital systems; format as in ../signals/graphs.js.
const { PI, ceil, exp, log, log10, min, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 300) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const from = (a, b, step = 1) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);

/** Clocks of the two circuits in hdl/soc/gcd.sv. */
export const subtracting = (x, z) => { let n = 1; while (z) { [x, z] = x < z ? [z, x] : [x - z, z]; n++; } return n; };
export const halving = (x, z) => { let n = 1; while (x && z && x !== z) { if (x % 2 && z % 2) { if (x > z) x = (x - z) / 2; else z = (z - x) / 2; } else { if (x % 2 === 0) { x /= 2; if (z % 2 === 0) z /= 2; } else z /= 2; } n++; } return n; };

/** Part of a square of side 10 within |x| + |y| <= d of its centre. */
const reach = (d) => { if (d <= 0) return 0; const cut = 5; const area = d <= cut ? 2 * d * d : d >= 2 * cut ? 100 : 2 * d * d - 4 * (d - cut) ** 2; return area / 100; };
/** Normal distribution function. */
const Phi = (z) => { const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2); const e = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * exp((-z * z) / 2); return z >= 0 ? 1 - e / 2 : e / 2; };
const logFactorial = (n) => { let s = 0; for (let i = 2; i <= n; i++) s += log10(i); return s; };

export const SOC_GRAPHS = {
  'sk-langkah': {
    param: { label: T('a'), min: 1, max: 255, step: 1, value: 200 },
    make: (a) => { const b = from(1, 255); return [{ title: T('Clock', 'Clocks'), x: b, xName: 'b', range: [0, 260], series: [{ name: T('Mengurangkan', 'Subtracting'), y: b.map((v) => subtracting(a, v)) }, { name: T('Membagi dua', 'Halving'), y: b.map((v) => halving(a, v)) }] }]; },
  },
  'sk-jangkau': {
    param: { label: T('tunda kawat (ps/mm)', 'wire delay (ps/mm)'), min: 30, max: 200, step: 10, value: 70 },
    make: (tau) => { const f = span(0.5, 6); return [{ title: T('Bagian chip yang tercapai', 'Share of the chip reached'), x: f, xName: 'GHz', range: [0, 1], series: [{ name: T('Dari tengah', 'From the centre'), y: f.map((v) => reach((1000 / v - 150) / tau)) }] }]; },
  },
  'sk-tingkat': {
    param: { label: T('masukan per tabel', 'inputs per table'), min: 2, max: 8, step: 1, value: 4 },
    make: (k) => { const n = from(2, 64); const levels = (m) => { let [d, r] = [0, 1]; while (r < m) { r *= k; d++; } return d; }; return [{ title: T('Tingkat', 'Levels'), x: n, xName: 'n', range: [0, 64], series: [{ name: T('Rantai', 'Chain'), y: n.map((v) => ceil((v - 1) / (k - 1))) }, { name: T('Batas bawah', 'Lower bound'), y: n.map(levels) }] }]; },
  },
  'sk-blok': {
    param: { label: T('n'), min: 16, max: 128, step: 8, value: 32 },
    make: (n) => { const m = span(2, 16); return [{ title: T('Tunda (satuan gerbang)', 'Delay (gate units)'), x: m, xName: 'm', range: [0, Math.max(3 * n, 64 + n / 8)], series: [{ name: T('Nyata', 'Real'), y: m.map((v) => 4 * v + (2 * n) / v) }, { name: T('Alat statis', 'Static tool'), y: m.map((v) => 2 * n + (2 * n) / v) }] }]; },
  },
  'sk-kelompok': {
    param: { label: T('p (%)', 'p (%)'), min: 0.5, max: 20, step: 0.5, value: 1 },
    make: (p) => { const m = from(1, 64); return [{ title: T('Daya clock relatif', 'Relative clock power'), x: m, xName: 'm', range: [0, 2], series: [{ name: T('Dengan gerbang', 'With gates'), y: m.map((v) => { const y = 1 - (1 - p / 100) ** v + 3 / v; return y <= 2 ? y : null; }) }, { name: T('Tanpa gerbang', 'Without'), y: m.map(() => 1) }] }]; },
  },
  'sk-selang': {
    param: { label: T('panjang kedua', 'second length'), min: 10, max: 200, step: 10, value: 200 },
    make: (k) => { const n = from(0, 200, 4); const own = logFactorial(k); return [{ title: T('log₁₀ banyaknya cara', 'log₁₀ of the number of ways'), x: n, xName: 'n', range: [0, 120], series: [{ name: T('Selang-seling', 'Interleavings'), y: n.map((v) => logFactorial(v + k) - logFactorial(v) - own) }] }]; },
  },
  'sk-tumpuk': {
    param: { label: T('bolak-balik (clock)', 'round trip (clocks)'), min: 5, max: 100, step: 5, value: 25 },
    make: (R) => { const n = from(1, 32); return [{ title: T('Bagian bus yang terpakai', 'Share of the bus in use'), x: n, xName: 'N', range: [0, 1], series: [{ name: T('Terpakai', 'In use'), y: n.map((v) => min(1, (4 * v) / R)) }] }]; },
  },
  'sk-muat': {
    param: { label: T('beban per blok', 'load per block'), min: 0.02, max: 1, step: 0.02, value: 0.2 },
    make: (load) => { const k = from(2, 16, 2); return [{ title: T('Paket per clock', 'Packets per clock'), x: k, xName: 'k', range: [0, 64], series: [{ name: 'Mesh', y: k.map((v) => min(load, 4 / v) * v * v) }, { name: 'Bus', y: k.map((v) => min(1, load * v * v)) }] }]; },
  },
  'sk-suhu': {
    param: { label: T('Δ'), min: 1, max: 20, step: 1, value: 4 },
    make: (d) => { const t = span(0.05, 10); return [{ title: T('Peluang diterima', 'Chance of acceptance'), x: t, xName: 'T', range: [0, 1], series: [{ name: `Δ = ${d}`, y: t.map((v) => exp(-d / v)) }] }]; },
  },
  'sk-lambat': {
    param: { label: T('jalur (pangkat 10)', 'paths (power of 10)'), min: 0, max: 5, step: 0.5, value: 2.5 },
    make: (e) => {
      const N = 10 ** e; const x = span(850, 1300, 180); const [whole, own] = [50, 1000 * (0.1 / sqrt(20))];
      const g = span(-5, 5, 80); const w = g.map((v) => (exp((-v * v) / 2) / sqrt(2 * PI)) * 0.125);
      const y = x.map((v) => min(1, g.reduce((s, a, i) => s + w[i] * exp(N * log(Math.max(1e-300, Phi((v - 1000 - whole * a) / own)))), 0)));
      return [{ title: T('Bagian chip yang lebih cepat', 'Share of chips that are faster'), x, xName: 'ps', range: [0, 1], series: [{ name: T('Chip', 'Chips'), y }, { name: T('Satu jalur', 'One path'), y: x.map((v) => Phi((v - 1000) / sqrt(whole ** 2 + own ** 2))) }] }];
    },
  },
};
