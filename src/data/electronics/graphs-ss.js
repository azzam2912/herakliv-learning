// Plots of the solid-state circuit lessons, merged into graphs.js; format in ../signals/graphs.js.
const { PI, atan, exp, hypot, log, log10, max, min, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const VT = 0.02585;
const f0 = (x, d = 3) => String(Number(x.toPrecision(d)));
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const decades = (a, b, n = 300) => span(a, b, n).map((e) => 10 ** e);
const dB = (x) => 20 * log10(x);
const par = (a, b) => (a * b) / (a + b);
const root = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if ((f(m) > 0) === up) b = m; else a = m; } return (a + b) / 2; };

/** Step response of p(1 − s/z)/(s² + a·s + p), time in units of 1/ω_u. */
const step = (a, p, z, xs) => {
  let [q, v] = [0, 0]; const h = xs[1] / 20; const g = (u, w) => 1 - a * w - p * u;
  return xs.map((_, i) => {
    if (i) for (let k = 0; k < 20; k++) { const [q1, v1] = [q + (h / 2) * v, v + (h / 2) * g(q, v)]; q += h * v1; v += h * g(q1, v1); }
    return p * (q - v / z);
  });
};

export const SS_GRAPHS = {
  'ss-kurs': {
    param: { label: T('Faktor lereng n', 'Slope factor n'), min: 1, max: 1.7, step: 0.05, value: 1.3 },
    make: (n) => {
      const x = decades(-2, 3); const top = 1 / (n * VT); const cut = (v) => (v <= 42 ? v : null);
      return [{ title: T(`gₘ/I (1/V), paling besar ${f0(top)}`, `gₘ/I (1/V), at most ${f0(top)}`), x, xName: 'IC', logX: true, range: [0, 42], series: [{ name: 'MOSFET', y: x.map((c) => (top * (1 - exp(-sqrt(c)))) / sqrt(c)) }, { name: T('batas eksponensial', 'exponential limit'), y: x.map(() => top) }, { name: T('hukum kuadrat', 'square law'), y: x.map((c) => cut(top / sqrt(c))) }, { name: 'BJT', y: x.map(() => 1 / VT) }] }];
    },
  },
  'ss-tumpuk': {
    param: { label: T('β'), min: 25, max: 400, step: 25, value: 150 },
    make: (b) => {
      const x = decades(-3, 4); const [gm, ro] = [1e-3 / VT, 80e3]; const out = (r) => ro + (1 + gm * ro) * r;
      return [{ title: T(`log₁₀ hambatan keluaran (Ω), batas BJT ${f0((ro + (1 + gm * ro) * (b / gm)) / 1e6)} MΩ`, `log₁₀ output resistance (Ω), BJT limit ${f0((ro + (1 + gm * ro) * (b / gm)) / 1e6)} MΩ`), x, xName: 'kΩ', logX: true, range: [4, 11], series: [{ name: 'BJT', y: x.map((r) => log10(out(par(r * 1e3, b / gm)))) }, { name: T('tanpa arus basis (MOS)', 'no base current (MOS)'), y: x.map((r) => log10(out(r * 1e3))) }] }];
    },
  },
  'ss-taksir': {
    param: { label: T('Pole kedua / pole pertama', 'Second pole / first pole'), min: 1, max: 20, step: 0.5, value: 2 },
    make: (r) => {
      const x = decades(-1, 1.5); const b = 1 + 1 / r; const H = (w) => 1 / (hypot(1, w) * hypot(1, w / r)); const edge = root((w) => H(w) - Math.SQRT1_2, 0.1, 2);
      return [{ title: T(`Penguatan (dB): sesungguhnya ${edge.toFixed(2)}, taksiran ${(1 / b).toFixed(2)}`, `Gain (dB): true edge ${edge.toFixed(2)}, estimate ${(1 / b).toFixed(2)}`), x, xName: 'ω/p₁', logX: true, range: [-40, 0], series: [{ name: T('sesungguhnya', 'true'), y: x.map((w) => max(-40, dB(H(w)))) }, { name: T('satu pole di 1/b₁', 'one pole at 1/b₁'), y: x.map((w) => max(-40, dB(1 / hypot(1, w * b)))) }] }];
    },
  },
  'ss-bawah': {
    param: { label: T('Kapasitor emitor (µF)', 'Emitter capacitor (µF)'), min: 5, max: 200, step: 5, value: 60 },
    make: (C) => {
      const x = decades(-1, 4); const [rp, Rb, RL, RE] = [150 * 25.85, par(1e3, 8e3), par(4.7e3, 10e3), 1300]; const base = (8 / 9) * 150 * RL;
      const gain = (f) => { const w = 2 * PI * f * C * 1e-6; const d = 1 + (w * RE) ** 2; return base / hypot(Rb + rp + (151 * RE) / d, (151 * RE * RE * w) / d); };
      const zero = 1 / (2 * PI * RE * C * 1e-6); const pole = zero * (1 + (151 * RE) / (Rb + rp));
      return [{ title: T(`Penguatan (dB): zero ${f0(zero)} Hz, pole ${f0(pole)} Hz`, `Gain (dB): zero ${f0(zero)} Hz, pole ${f0(pole)} Hz`), x, xName: 'Hz', logX: true, range: [0, 45], series: [{ name: T('dengan C', 'with C'), y: x.map((f) => dB(gain(f))) }, { name: T('tanpa bypass', 'no bypass'), y: x.map(() => dB(base / (Rb + rp + 151 * RE))) }] }];
    },
  },
  'ss-catu': {
    param: { label: T('Tegangan Early (V)', 'Early voltage (V)'), min: 20, max: 200, step: 10, value: 60 },
    make: (VA) => {
      const x = span(2, 15, 200); const early = (v) => 1 + (v - 5) / VA; const R = (VT * log(1000 / 50)) / 50e-6;
      const widlar = (v) => { const ref = (1e-3 * (v - 0.65) * early(v)) / 4.35; return 1e6 * root((i) => i * R - VT * log(ref / i), 1e-7, 1e-3); };
      const own = (v) => (50 * log(8 * early(v))) / log(8);
      return [{ title: T(`Arus (µA); acuan sendiri di 15 V: ${own(15).toFixed(1)}`, `Current (µA); self-biased at 15 V: ${own(15).toFixed(1)}`), x, xName: 'V', range: [0, 200], series: [{ name: T('bias sendiri', 'self-biased'), y: x.map(own) }, { name: 'Widlar', y: x.map(widlar) }, { name: T('resistor + cermin', 'resistor + mirror'), y: x.map((v) => min(200, (50 * (v - 0.65) * early(v)) / 4.35)) }] }];
    },
  },
  'ss-bode741': {
    param: { label: T('Cc (pF)'), min: 5, max: 60, step: 5, value: 30 },
    make: (C) => {
      const x = decades(-3, 4); const A = 241e3; const p1 = 183 / (2 * PI * C) / A * 1e3; const p2 = 3e3; const size = (f) => A / (hypot(1, f / p1) * hypot(1, f / p2)); const phase = (f) => (-(atan(f / p1) + atan(f / p2)) * 180) / PI; const u = root((f) => size(f) - 1, 10, 1e5);
      return [
        { title: T(`Besar (dB), 0 dB di ${f0(u / 1e3)} MHz`, `Magnitude (dB), 0 dB at ${f0(u / 1e3)} MHz`), x, xName: 'kHz', logX: true, range: [-40, 120], yStep: 40, series: [{ name: '|A|', y: x.map((f) => dB(size(f))) }, { name: '0 dB', y: x.map(() => 0) }] },
        { title: T(`Fase (°), margin fase ${(180 + phase(u)).toFixed(0)}° dengan pole kedua di 3 MHz`, `Phase (°), phase margin ${(180 + phase(u)).toFixed(0)}° with a second pole at 3 MHz`), x, xName: 'kHz', logX: true, range: [-180, 0], yStep: 45, series: [{ name: '∠A', y: x.map(phase) }] },
      ];
    },
  },
  'ss-langkah': {
    param: { label: T('gₘ₂ / gₘ₁'), min: 1.4, max: 12, step: 0.2, value: 3 },
    make: (r) => {
      const x = span(0, 15, 400); const y = step((r / 2) * (1 - 1 / r), r / 2, r, x); const over = Math.max(...y);
      return [{ title: T(`Keluaran / masukan, lewatan ${(100 * max(0, over - 1)).toFixed(0)}%`, `Output / input, overshoot ${(100 * max(0, over - 1)).toFixed(0)}%`), x, xName: 'ωᵤt', range: [-0.8, 2], series: [{ name: T('dengan zero kanan', 'with the right zero'), y: y.map((v) => max(-0.8, min(2, v))) }, { name: T('zero dihapus', 'zero removed'), y: step(r / 2, r / 2, Infinity, x) }] }];
    },
  },
  'ss-puncak': {
    param: { label: T('CF (pF)'), min: 0, max: 2, step: 0.05, value: 0.55 },
    make: (C) => {
      const x = decades(-1, 2, 600); const wu = 2 * PI * 100; const Z = (f) => { const w = 2 * PI * f; return 1 / hypot(1 - (w * w) / wu, w * (0.1 * C + 1 / wu)); }; // MΩ·pF = µs, MHz
      const top = Math.max(...x.map(Z)); const edge = root((f) => Z(f) - Math.SQRT1_2, 0.2, 30);
      return [{ title: T(`|Z|/RF (dB): puncak ${max(0, dB(top)).toFixed(1)} dB, pita ${edge.toFixed(1)} MHz`, `|Z|/RF (dB): peak ${max(0, dB(top)).toFixed(1)} dB, bandwidth ${edge.toFixed(1)} MHz`), x, xName: 'MHz', logX: true, range: [-40, 30], series: [{ name: T('dengan op-amp', 'with the op-amp'), y: x.map((f) => max(-40, dB(Z(f)))) }, { name: T('resistor saja', 'resistor alone'), y: x.map((f) => max(-40, dB(1 / hypot(1, 2 * PI * f)))) }] }];
    },
  },
  'ss-gilbert': {
    param: { label: T('Hambatan emitor (Ω)', 'Emitter resistance (Ω)'), min: 0, max: 20, step: 1, value: 4 },
    make: (re) => {
      const x = span(-0.99, 0.99, 200); const split = (v) => root((y) => VT * log((1 + y) / (1 - y)) + re * 2e-3 * y - v, -0.999999, 0.999999);
      return [{ title: T('Selisih arus / arus ekor (ekor 2 mA)', 'Current difference / tail current (2 mA tail)'), x, xName: 'x', range: [-1, 1], series: [{ name: T('dengan dioda', 'with diodes'), y: x.map((u) => split(VT * log((1 + u) / (1 - u)))) }, { name: T('tanpa dioda', 'without diodes'), y: x.map((u) => split(2 * VT * u)) }, { name: T('hasil kali ideal', 'ideal product'), y: x }] }];
    },
  },
  'ss-lengkung': {
    param: { label: T('Galat K (%)', 'Error of K (%)'), min: -2, max: 2, step: 0.2, value: 0.6 },
    make: (e) => {
      const x = span(-55, 150, 205); const dev = (err) => x.map((c) => { const t = (c + 273.15) / 300; return 1e3 * VT * (2.8 * (t - 1 - t * log(t)) + 24.27 * (err / 100) * (t - 1)); }); const y = dev(e);
      return [{ title: T(`Simpangan (mV), rentang ${f0(Math.max(...y) - Math.min(...y))} mV`, `Deviation (mV), range ${f0(Math.max(...y) - Math.min(...y))} mV`), x, xName: '°C', range: [-12, 8], series: [{ name: T('dengan galat ini', 'with this error'), y }, { name: T('disetel tepat', 'trimmed exactly'), y: dev(0) }] }];
    },
  },
  'ss-simpan': {
    param: { label: T('Arus basis balik (mA)', 'Reverse base current (mA)'), min: 0, max: 4, step: 0.25, value: 1 },
    make: (I) => {
      const x = span(0, 2000, 400); const q = x.map((t) => max(0, -I + (1 + I) * exp(-t / 500))); const ts = 500 * log((1 + I) / (0.2 + I));
      return [{ title: T(`Relatif ke awal; waktu simpan ${ts.toFixed(0)} ns`, `Relative to the start; storage time ${ts.toFixed(0)} ns`), x, xName: 'ns', range: [0, 1.1], series: [{ name: T('arus kolektor', 'collector current'), y: q.map((v) => min(1, v / 0.2)) }, { name: T('muatan basis', 'base charge'), y: q }] }];
    },
  },
  'ss-nf': {
    param: { label: T('β'), min: 50, max: 500, step: 25, value: 200 },
    make: (b) => {
      const x = decades(0, 5); const F = (R) => x.map((i) => { const m = (VT * sqrt(b)) / R / (i * 1e-6); return min(10, 10 * log10(1 + (m + 1 / m) / (2 * sqrt(b)))); });
      return [{ title: T(`Angka derau (dB), terkecil ${(10 * log10(1 + 1 / sqrt(b))).toFixed(2)} dB`, `Noise figure (dB), at best ${(10 * log10(1 + 1 / sqrt(b))).toFixed(2)} dB`), x, xName: 'µA', logX: true, range: [0, 5], series: [['100 Ω', 100], ['1 kΩ', 1e3], ['10 kΩ', 1e4]].map(([name, R]) => ({ name, y: F(R).map((v) => (v <= 5 ? v : null)) })) }];
    },
  },
  'ss-im3': {
    param: { label: T('Derau masukan (µV)', 'Input noise (µV)'), min: 1, max: 50, step: 1, value: 10 },
    make: (e) => {
      const x = decades(-2, 2.2); const im = (a) => dB((a * 1e-3) ** 3 / (16 * VT * VT)); const floor = dB(e * 1e-6); const range = (2 / 3) * (dB(4 * VT) - floor); const cut = (v) => (v >= -140 && v <= 0 ? v : null);
      return [{ title: T(`Setara masukan (dB terhadap 1 V), rentang ${range.toFixed(0)} dB`, `Input-referred (dB relative to 1 V), range ${range.toFixed(0)} dB`), x, xName: 'mV', logX: true, range: [-140, 0], yStep: 20, series: [{ name: T('sinyal', 'signal'), y: x.map((a) => dB(a * 1e-3)) }, { name: 'IM₃', y: x.map((a) => cut(im(a))) }, { name: T('derau', 'noise'), y: x.map(() => floor) }] }];
    },
  },
};
