// Plots of the nanoelectronics lessons, merged into graphs.js; format in ../signals/graphs.js. Energies in eV or meV, lengths in nm.
const { PI, abs, atan, ceil, cos, exp, floor, log10, max, min, sin, sqrt, tanh } = Math;
const T = (id, en = id) => ({ id, en });
const A = 0.0381; // ħ²/2m₀, eV·nm²
const HBAR = 0.6582; // eV·fs
const KB = 8.617333e-5;
const VT = 0.02585;
const span = (a, b, n = 400) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const f0 = (x, d = 3) => String(Number(x.toPrecision(d)));
const fermi = (x) => 1 / (1 + exp(min(x, 700)));
const root = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if ((f(m) > 0) === up) b = m; else a = m; } return (a + b) / 2; };

/** Level j (from 1) of a well of width w, wall height V and mass m, or null if it isn't bound. */
const level = (j, w, V, m) => {
  const top = (w / 2) * sqrt((m * V) / A); const from = ((j - 1) * PI) / 2;
  if (from >= top) return null;
  const u = root((x) => x - from - atan(sqrt(max(0, (top / x) ** 2 - 1))), from + 1e-9, min(top, from + PI / 2));
  return V * (u / top) ** 2;
};
/** Its wave at z (centre of the well at 0), largest value about 1. */
const wave = (j, w, V, m, E) => {
  const k = sqrt((m * E) / A); const decay = sqrt((m * (V - E)) / A); const inside = j % 2 ? (z) => cos(k * z) : (z) => sin(k * z);
  return (z) => (abs(z) <= w / 2 ? inside(z) : inside((w / 2) * (z < 0 ? -1 : 1)) * exp(-decay * (abs(z) - w / 2)));
};

export const NANO_GRAPHS = {
  'na-paket': {
    param: { label: T('Waktu (fs)', 'Time (fs)'), min: 0, max: 100, step: 2, value: 28 },
    make: (t) => {
      const m = 0.067; const v = (2 * A * sqrt((0.1 * m) / A)) / m / HBAR; const wide = 5 * sqrt(1 + ((A * t) / (HBAR * m * 25)) ** 2); const x = span(-25, 125);
      const shape = (c, s) => x.map((u) => exp(-((u - c) ** 2) / (2 * s * s)) / (s * sqrt(2 * PI)));
      return [{ title: T(`Peluang per nm: pusat di ${(v * t).toFixed(0)} nm, simpangan baku ${wide.toFixed(1)} nm`, `Probability per nm: centre at ${(v * t).toFixed(0)} nm, standard deviation ${wide.toFixed(1)} nm`), x, xName: 'x', xUnit: 'nm', range: [0, 0.09], series: [{ name: T('sekarang', 'now'), y: shape(v * t, wide) }, { name: T('saat berangkat', 'at the start'), y: shape(0, 5) }] }];
    },
  },
  'na-sumur': {
    param: { label: T('Lebar sumur (nm)', 'Well width (nm)'), min: 2, max: 20, step: 0.5, value: 10 },
    make: (w) => {
      const [V, m] = [0.3, 0.067]; const count = ceil((w * sqrt((m * V) / A)) / PI); const E = level(count, w, V, m); const E1 = level(1, w, V, m);
      const z = span(-16, 16); const ws = span(2, 20, 300); const mev = (e) => (e === null ? null : 1e3 * e);
      const first = wave(1, w, V, m, E1); const last = wave(count, w, V, m, E);
      return [
        { title: T(`Energi (meV): ${count} tingkat terikat, E₁ = ${f0(1e3 * E1)} meV`, `Energy (meV): ${count} bound level${count > 1 ? 's' : ''}, E₁ = ${f0(1e3 * E1)} meV`), x: z, xName: 'z', xUnit: 'nm', range: [-40, 360], series: [{ name: T('dasar pita', 'band edge'), y: z.map((u) => (abs(u) <= w / 2 ? 0 : 300)) }, { name: T('gelombang E₁', 'E₁ wave'), y: z.map((u) => 1e3 * E1 + 40 * first(u)) }, { name: T('tingkat teratas', 'highest level'), y: z.map((u) => 1e3 * E + 40 * last(u)) }] },
        { title: T('Tingkat (meV) terhadap lebar sumur', 'Levels (meV) against well width'), x: ws, xName: 'w', xUnit: 'nm', range: [0, 300], series: [1, 2, 3].map((j) => ({ name: `E${'₁₂₃'[j - 1]}`, y: ws.map((u) => mev(level(j, u, V, m))) })) },
      ];
    },
  },
  'na-terobos': {
    param: { label: T('Massa efektif di oksida (m₀)', 'Effective mass in the oxide (m₀)'), min: 0.1, max: 0.6, step: 0.05, value: 0.4 },
    make: (m) => {
      const x = span(0.5, 3); const loss = (phi, d) => (2 * sqrt((m * phi) / A) * d) / Math.LN10; const cut = (v) => (v < -40 ? null : v);
      const step = 10 ** loss(3.1, 0.2);
      return [{ title: T(`log₁₀ bocor relatif; SiO₂ 0.2 nm lebih tipis: ${f0(step, 2)} kali`, `log₁₀ relative leakage; SiO₂ thinner by 0.2 nm: ${f0(step, 2)} times`), x, xName: 'EOT', xUnit: 'nm', range: [-40, 20], series: [{ name: 'SiO₂', y: x.map((d) => cut(loss(3.1, 3 - d))) }, { name: 'HfO₂', y: x.map((d) => cut(loss(3.1, 3) - loss(1.5, (d * 22) / 3.9))) }] }];
    },
  },
  'na-fermi': {
    param: { label: T('Suhu (K)', 'Temperature (K)'), min: 20, max: 600, step: 10, value: 300 },
    make: (K) => {
      const x = span(-200, 200, 800); const kT = KB * K * 1e3; const f = (e) => fermi(e / kT);
      return [
        { title: T('Peluang terisi f(E)', 'Chance of being filled, f(E)'), x, xName: 'E − µ', xUnit: 'meV', range: [0, 1], series: [{ name: 'f', y: x.map(f) }, { name: 'Boltzmann', y: x.map((e) => (e < 0 ? null : exp(-e / kT))) }] },
        { title: T(`−df/dE (per eV): lebar ${f0(3.525 * kT)} meV, luas selalu 1`, `−df/dE (per eV): ${f0(3.525 * kT)} meV wide, area always 1`), x, xName: 'E − µ', xUnit: 'meV', series: [{ name: '−df/dE', y: x.map((e) => (1e3 * f(e) * f(-e)) / kT) }] },
      ];
    },
  },
  'na-keadaan': {
    param: { label: T('Tebal lapisan (nm)', 'Layer thickness (nm)'), min: 4, max: 60, step: 1, value: 12 },
    make: (w) => {
      const m = 0.067; const x = span(0, 0.4, 800); const E1 = (A * PI * PI) / (m * w * w); const D2 = m / (2 * PI * A);
      return [{ title: T(`Keadaan per eV·nm³, E₁ = ${f0(1e3 * E1)} meV`, `States per eV·nm³, E₁ = ${f0(1e3 * E1)} meV`), x, xName: 'E', xUnit: 'eV', range: [0, 0.08], series: [{ name: T('lapisan', 'layer'), y: x.map((e) => (floor(sqrt(e / E1)) * D2) / w) }, { name: T('bahan tebal (3D)', 'thick material (3D)'), y: x.map((e) => ((m / A) ** 1.5 * sqrt(e)) / (2 * PI * PI)) }] }];
    },
  },
  'na-molekul': {
    param: { label: T('Suhu (K)', 'Temperature (K)'), min: 20, max: 400, step: 10, value: 100 },
    make: (K) => {
      const x = span(0, 1, 500); const kT = KB * K; const top = 24.34; const f = (e) => fermi(e / kT); const win = (e) => (f(e) * f(-e)) / kT;
      return [
        { title: T('Arus (nA)', 'Current (nA)'), x, xName: 'V', xUnit: 'V', range: [0, 26], series: [{ name: 'I', y: x.map((v) => top * (f(0.2 - v / 2) - f(0.2 + v / 2))) }] },
        { title: T('Konduktansi dI/dV (nS)', 'Conductance dI/dV (nS)'), x, xName: 'V', xUnit: 'V', series: [{ name: 'dI/dV', y: x.map((v) => (top / 2) * (win(0.2 - v / 2) + win(0.2 + v / 2))) }] },
      ];
    },
  },
  'na-pulau': {
    param: { label: T('Suhu (K)', 'Temperature (K)'), min: 1, max: 150, step: 1, value: 10 },
    make: (K) => {
      const x = span(0, 640, 640); const [EC, period] = [0.02, 160.2]; const kT = KB * K; const ns = span(-6, 12, 18);
      const at = (g) => { const w = ns.map((n) => exp(-(EC * (n - g / period) ** 2 - EC * (Math.round(g / period) - g / period) ** 2) / (2 * kT))); const sum = w.reduce((a, b) => a + b); return w.map((p) => p / sum); };
      const rate = (u) => (abs(u) < 1e-6 ? 1 : u < -600 ? 0 : u / (1 - exp(-u))); const all = x.map(at);
      return [
        { title: T('Rata-rata elektron tambahan di pulau (q²/C = 20 meV)', 'Mean number of extra electrons on the island (q²/C = 20 meV)'), x, xName: 'Vg', xUnit: 'mV', range: [0, 4], series: [{ name: 'N', y: all.map((p) => p.reduce((s, q, i) => s + q * ns[i], 0)) }] },
        { title: T('Konduktansi / nilainya di suhu tinggi', 'Conductance / its high-temperature value'), x, xName: 'Vg', xUnit: 'mV', range: [0, 1], series: [{ name: 'G', y: all.map((p, i) => p.reduce((s, q, j) => s + q * rate((EC * (x[i] / period - ns[j] - 0.5)) / kT), 0)) }] },
      ];
    },
  },
  'na-tangga': {
    param: { label: T('Suhu (K)', 'Temperature (K)'), min: 0.5, max: 60, step: 0.5, value: 2 },
    make: (K) => {
      const x = span(5, 125, 600); const kT = KB * K; const EF = (2 * PI * 0.004 * A) / 0.067;
      const G = (w) => { let s = 0; for (let n = 1; n < 40; n++) s += fermi(((A * PI * PI * n * n) / (0.067 * w * w) - EF) / kT); return s; };
      return [{ title: T('Konduktansi dalam satuan 2q²/h', 'Conductance in units of 2q²/h'), x, xName: 'W', xUnit: 'nm', range: [0, 7], series: [{ name: 'G', y: x.map(G) }, { name: T('tanpa kuantisasi', 'without quantisation'), y: x.map((w) => (w * sqrt(2 * PI * 0.004)) / PI) }] }];
    },
  },
  'na-panjang': {
    param: { label: T('Lintasan bebas (nm)', 'Mean free path (nm)'), min: 10, max: 200, step: 5, value: 50 },
    make: (free) => {
      const x = span(0, 200); const R = 12.906;
      return [{ title: T('Hambatan satu jalur (kΩ)', 'Resistance of one path (kΩ)'), x, xName: 'L', xUnit: 'nm', range: [0, 120], series: [{ name: T('jumlah', 'sum'), y: x.map((l) => min(120, R * (1 + l / free))) }, { name: T('hukum Ohm saja', "Ohm's law alone"), y: x.map((l) => min(120, (R * l) / free)) }, { name: T('kontak saja', 'contacts alone'), y: x.map(() => R) }] }];
    },
  },
  'na-fet': {
    param: { label: T('Panjang kanal (nm)', 'Channel length (nm)'), min: 10, max: 200, step: 5, value: 20 },
    make: (L) => {
      const x = span(0, 0.7); const [Vov, sat, free] = [0.5, 1.543, 12.57]; const drop = (v) => Vov * v - (v * v) / 2;
      const scattered = (V) => { if (V === 0) return 0; const d = min(V, Vov); const reach = L * (drop(VT * (1 - exp(-d / VT))) / drop(d)); const t = free / (free + reach); const e = exp(-V / VT); return (sat * t * (1 - e)) / (2 - t + t * e); };
      const law = (V) => (7.5 / L) * drop(min(V, Vov)) * 100;
      return [{ title: T(`Arus (mA/µm) di 0.7 V: ${f0(scattered(0.7))}, rumus kuadrat ${f0(law(0.7))}`, `Current (mA/µm) at 0.7 V: ${f0(scattered(0.7))}, square law ${f0(law(0.7))}`), x, xName: 'VDS', xUnit: 'V', range: [0, 4], series: [{ name: T('dengan hamburan', 'with scattering'), y: x.map(scattered) }, { name: T('balistik', 'ballistic'), y: x.map((v) => sat * tanh(v / (2 * VT))) }, { name: T('rumus kuadrat', 'square law'), y: x.map((v) => (law(v) > 4 ? null : law(v))) }] }];
    },
  },
  'na-dennard': {
    param: { label: T('Generasi saat tegangan berhenti turun', 'Generation at which the voltage stops'), min: 0, max: 9, step: 1, value: 5 },
    make: (stop) => {
      const x = span(0, 10, 200); const after = (g) => max(0, g - stop); const k = log10(1.4);
      return [{ title: T(`log₁₀ terhadap generasi 0; daya per luas akhirnya ${f0(1.4 ** (2 * after(10)))} kali`, `log₁₀ relative to generation 0; power per area ends at ${f0(1.4 ** (2 * after(10)))} times`), x, xName: 'n', range: [-1.5, 3.5], series: [{ name: T('daya per luas, frekuensi terus naik', 'power per area, frequency still rising'), y: x.map((g) => 2 * k * after(g)) }, { name: T('frekuensi pada daya per luas tetap', 'frequency at constant power per area'), y: x.map((g) => k * (min(g, stop) - after(g))) }, { name: T('frekuensi menurut Dennard', "Dennard's frequency"), y: x.map((g) => k * g) }] }];
    },
  },
  'na-adiabatik': {
    param: { label: T('Hambatan bocor (MΩ)', 'Leakage resistance (MΩ)'), min: 10, max: 1000, step: 10, value: 100 },
    make: (leak) => {
      const x = span(-2, 3).map((e) => 10 ** e); const rc = 0.01; const wire = (t) => (rc / t) * (1 - (rc / t) * (1 - exp(-t / rc))); const lost = (t) => t / (3 * leak); const best = sqrt(3 * rc * leak);
      return [{ title: T(`log₁₀ energi terbuang / CV², paling hemat di ${f0(best, 2)} ns`, `log₁₀ energy wasted / CV², least at ${f0(best, 2)} ns`), x, xName: 't', xUnit: 'ns', logX: true, range: [-4, 0.5], series: [{ name: T('jumlah', 'sum'), y: x.map((t) => log10(wire(t) + lost(t))) }, { name: T('di saklar', 'in the switch'), y: x.map((t) => (wire(t) < 1e-4 ? null : log10(wire(t)))) }, { name: T('bocor', 'leakage'), y: x.map((t) => (lost(t) < 1e-4 ? null : log10(lost(t)))) }, { name: T('saklar mendadak', 'sudden switch'), y: x.map(() => log10(0.5)) }] }];
    },
  },
  'na-rantai': {
    param: { label: T('t₂ (eV)'), min: 0, max: 2, step: 0.05, value: 0.6 },
    make: (t2) => {
      const x = span(-1, 1); const E = (u) => sqrt(max(0, 1 + t2 * t2 + 2 * t2 * cos(PI * u)));
      return [{ title: T(`Energi (eV), celah ${f0(2 * abs(1 - t2))} eV (t₁ = 1 eV)`, `Energy (eV), gap ${f0(2 * abs(1 - t2))} eV (t₁ = 1 eV)`), x, xName: 'ka/π', range: [-3, 3], series: [{ name: T('pita atas', 'upper band'), y: x.map(E) }, { name: T('pita bawah', 'lower band'), y: x.map((u) => -E(u)) }] }];
    },
  },
};
