// Plots of the electronics lessons; format in ../signals/graphs.js.
const { exp, hypot, log, log10, max, min, PI, sign, sqrt, tanh } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

/** Square-law NMOS (threshold 1 V) with a resistor to 5 V; k = K·R in 1/V. */
const resistorInverter = (k, vi) => {
  const u = vi - 1; if (u <= 0) return 5;
  const vo = 5 - (k / 2) * u * u; if (vo >= u) return vo;
  const b = 1 + k * u; return (b - sqrt(b * b - 10 * k)) / k;
};

// Silicon at 300 K: volts, cm, farads, /cm³. The numbers are those of the lessons.
const [VT, Q, EPS, OX, NI] = [0.02585, 1.602e-19, 1.036e-12, 3.453e-13, 1e10];
const root = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if ((f(m) > 0) === up) b = m; else a = m; } return (a + b) / 2; };

/** Electrons in n-type silicon with donors 45 meV deep; the band gap is taken as constant. */
const electrons = (Nd, T) => {
  const kT = 8.617e-5 * T; const [nc, nv] = [2.8e19, 1.0e19].map((c) => c * (T / 300) ** 1.5); const ni2 = nc * nv * exp(-1.12 / kT);
  return 10 ** root((e) => { const n = 10 ** e; return n - ni2 / n - Nd / (1 + (2 * n * exp(0.045 / kT)) / nc); }, 0, 20);
};
/** Potential / V_t to the left and right of a step from N to r·N, lengths in Debye lengths of the left side. */
const step = (r, x) => {
  const u0 = (r * log(r)) / (r - 1) - 1; const h = 0.01;
  const left = (u) => -sqrt(2 * max(0, exp(u) - u - 1)); const right = (u) => sqrt(2 * max(0, exp(u) - r * u - r + r * log(r)));
  const walk = (f, end) => { const out = [u0]; let u = u0; for (let i = 0; i * h < end; i++) { const m = u + (h / 2) * f(u); u += h * f(m); out.push(u); } return out; };
  const [a, b] = [walk(left, 12), walk(right, 6)]; return x.map((v) => (v < 0 ? a : b)[Math.round(Math.abs(v) / h)]);
};
/** Drain current with velocity saturation; ec = E_c·L in volts, ∞ for the square law. */
const drain = (k, vov, vds, ec = Infinity) => { const sat = ec === Infinity ? vov : ec * (sqrt(1 + (2 * vov) / ec) - 1); const v = min(vds, sat); return (k * (vov * v - (v * v) / 2)) / (1 + v / ec); };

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
  'dv-suhu': {
    param: { label: T('Doping, log₁₀ (cm⁻³)'), min: 13, max: 18, step: 0.5, value: 15 },
    make: (e) => {
      const x = span(40, 900, 215); const n = x.map((t) => log10(electrons(10 ** e, t)));
      const ni = x.map((t) => log10(sqrt(2.8e19 * 1.0e19) * (t / 300) ** 1.5) - 1.12 / (2 * 8.617e-5 * t) / log(10));
      return [{ title: T('log₁₀ konsentrasi (cm⁻³)', 'log₁₀ concentration (cm⁻³)'), x, xName: 'K', range: [10, 19], series: [{ name: T('elektron', 'electrons'), y: n.map((v) => (v < 10 ? null : v)) }, { name: 'nᵢ', y: ni.map((v) => (v < 10 || v > 19 ? null : v)) }] }];
    },
  },
  'dv-paket': {
    param: { label: T('Waktu (µs)', 'Time (µs)'), min: 2, max: 40, step: 1, value: 16 },
    make: (t) => {
      const x = span(0, 12, 960); const packet = (life) => x.map((v) => sqrt(2 / t) * exp(-((v / 10 - 0.025 * t) ** 2) / (4 * 13e-6 * t)) * exp(-t / life));
      return [{ title: T(`Puncak di ${(0.25 * t).toFixed(1)} mm, lebar σ = ${(10 * sqrt(26e-6 * t)).toFixed(2)} mm`, `Peak at ${(0.25 * t).toFixed(1)} mm, width σ = ${(10 * sqrt(26e-6 * t)).toFixed(2)} mm`), x, xName: 'mm', range: [0, 1], series: [{ name: T('hole berlebih', 'excess holes'), y: packet(20) }, { name: T('kalau nggak ada rekombinasi', 'without recombination'), y: packet(1e9) }] }];
    },
  },
  'dv-tangga': {
    param: { label: T('Dekade doping', 'Decades of doping'), min: 0.5, max: 3, step: 0.5, value: 2 },
    make: (d) => {
      const r = 10 ** d; const x = span(-5, 2, 350); const u = step(r, x); const nm = x.map((v) => v * 40.9);
      return [
        { title: T('log₁₀ konsentrasi (cm⁻³), sisi kiri 10¹⁶', 'log₁₀ concentration (cm⁻³), left side 10¹⁶'), x: nm, xName: 'nm', range: [15.5, 19.5], series: [{ name: T('elektron', 'electrons'), y: u.map((v) => 16 + v / log(10)) }, { name: T('donor', 'donors'), y: x.map((v) => (v < 0 ? 16 : 16 + d)) }] },
        { title: T(`Potensial (mV), total ${(1000 * VT * log(r)).toFixed(0)}`, `Potential (mV), total ${(1000 * VT * log(r)).toFixed(0)}`), x: nm, xName: 'nm', range: [0, 200], series: [{ name: 'φ', y: u.map((v) => 1000 * VT * v) }] },
      ];
    },
  },
  'dv-deplesi': {
    param: { label: T('Tegangan mundur (V)', 'Reverse voltage (V)'), min: 0, max: 5, step: 0.25, value: 0 },
    make: (V) => {
      const [Na, Nd] = [1e17, 1e16]; const b = VT * log((Na * Nd) / NI ** 2) + V; const W = sqrt(((2 * EPS * b) / Q) * (1 / Na + 1 / Nd)); const xn = (1e4 * W * Na) / (Na + Nd); const xp = 1e4 * W - xn; const x = span(-0.2, 1, 480); const peak = (2 * b) / W;
      const E = x.map((v) => (v < -xp || v > xn ? 0 : v < 0 ? -peak * (1 + v / xp) : -peak * (1 - v / xn)));
      const phi = x.map((v) => (v < -xp ? 0 : v < 0 ? (peak * (v + xp) ** 2) / (2e4 * xp) : v < xn ? b - (peak * (xn - v) ** 2) / (2e4 * xn) : b));
      return [
        { title: T('Muatan / q (10¹⁶ cm⁻³)', 'Charge / q (10¹⁶ cm⁻³)'), x, xName: 'µm', range: [-11, 3], series: [{ name: 'ρ/q', y: x.map((v) => (v < -xp || v > xn ? 0 : v < 0 ? -10 : 1)) }] },
        { title: T('Medan (kV/cm)', 'Field (kV/cm)'), x, xName: 'µm', range: [-140, 10], series: [{ name: 'E', y: E.map((v) => v / 1000) }] },
        { title: T('Potensial (V)', 'Potential (V)'), x, xName: 'µm', range: [0, 6], series: [{ name: 'φ', y: phi }] },
      ];
    },
  },
  'dv-iv': {
    param: { label: T('Hambatan seri (Ω)', 'Series resistance (Ω)'), min: 0, max: 100, step: 5, value: 20 },
    make: (R) => {
      const vj = span(0.05, 0.95, 900); const ideal = vj.map((v) => 3.84e-16 * (exp(v / VT) - 1)); const I = vj.map((v, i) => ideal[i] + 1e-12 * (exp(v / (2 * VT)) - 1)); const x = span(0.05, 1, 380);
      const at = (v) => { const m = I.map((c, i) => vj[i] + c * R); let i = m.findIndex((u) => u >= v); if (i < 1) i = max(i, 1); return log10(I[i - 1]) + ((log10(I[i]) - log10(I[i - 1])) * (v - m[i - 1])) / (m[i] - m[i - 1]); };
      return [{ title: T('log₁₀ arus (A)', 'log₁₀ current (A)'), x, xName: 'V', range: [-14, 0], series: [{ name: T('dioda', 'diode'), y: x.map((v) => { const y = at(v); return y > 0 ? null : y; }) }, { name: 'Shockley', y: x.map((v) => { const y = log10(3.84e-16 * (exp(v / VT) - 1)); return y < -14 || y > 0 ? null : y; }) }] }];
    },
  },
  'dv-keluaran': {
    param: { label: T('Arus basis (µA)', 'Base current (µA)'), min: 2, max: 20, step: 1, value: 10 },
    make: (ib) => {
      const x = span(0, 3, 600); const ic = (v, early) => { const e = exp(-v / VT); return ((ib / 1000) * (1 - 2 * e)) / (0.01 + e) * (early ? 1 + v / 50 : 1); };
      return [{ title: T('Arus kolektor (mA), β = 100', 'Collector current (mA), β = 100'), x, xName: 'V', range: [0, 2.2], series: [{ name: T('dengan efek Early', 'with the Early effect'), y: x.map((v) => max(0, ic(v, true))) }, { name: T('tanpa', 'without'), y: x.map((v) => max(0, ic(v, false))) }] }];
    },
  },
  'dv-sel': {
    param: { label: T('log₁₀ J₀ (A/cm²)'), min: -14, max: -8, step: 1, value: -12 },
    make: (e) => {
      const J0 = 1000 * 10 ** e; const x = span(0, 0.8, 400); const J = x.map((v) => 35 - J0 * (exp(v / VT) - 1)); const P = J.map((j, i) => j * x[i]);
      return [{ title: T(`Efisiensi ${max(...P).toFixed(1)}%, tegangan terbuka ${(VT * log(35 / J0 + 1)).toFixed(3)} V`, `Efficiency ${max(...P).toFixed(1)}%, open circuit ${(VT * log(35 / J0 + 1)).toFixed(3)} V`), x, xName: 'V', range: [0, 40], series: [{ name: T('arus (mA/cm²)', 'current (mA/cm²)'), y: J.map((v) => (v < 0 ? null : v)) }, { name: T('daya (mW/cm²)', 'power (mW/cm²)'), y: P.map((v) => (v < 0 ? null : v)) }] }];
    },
  },
  'dv-cv': {
    param: { label: T('Tebal oksida (nm)', 'Oxide thickness (nm)'), min: 2, max: 20, step: 1, value: 10 },
    make: (t) => {
      const Na = 1e17; const Cox = OX / (t * 1e-7); const F = VT * log(Na / NI); const ratio = (NI / Na) ** 2; const A = sqrt(2 * Q * EPS * Na * VT);
      const f = (u) => sqrt(max(0, exp(-u) + u - 1 + ratio * (exp(u) - u - 1))); const [x, low, high] = [[], [], []];
      for (const psi of span(-0.25, 1.1, 1350)) {
        const u = psi / VT; if (Math.abs(u) < 1e-3) continue; const q = sign(u) * A * f(u); const V = -(0.55 + F) + psi + q / Cox; if (V < -2 || V > 2) continue;
        const c = (A * sign(u) * (1 - exp(-u) + ratio * (exp(u) - 1))) / (2 * f(u) * VT); const deep = psi > 2 * F ? EPS / sqrt((4 * EPS * F) / (Q * Na)) : (A * sign(u) * (1 - exp(-u))) / (2 * sqrt(exp(-u) + u - 1) * VT);
        x.push(V); low.push(c / (c + Cox)); high.push(deep / (deep + Cox));
      }
      const VTH = -(0.55 + F) + 2 * F + sqrt(4 * Q * EPS * Na * F) / Cox;
      return [{ title: T(`C / Cₒₓ, ambang di ${VTH.toFixed(2)} V`, `C / Cₒₓ, threshold at ${VTH.toFixed(2)} V`), x, xName: 'V', range: [0, 1], series: [{ name: T('frekuensi rendah', 'low frequency'), y: low }, { name: T('frekuensi tinggi', 'high frequency'), y: high }] }];
    },
  },
  'dv-kanal': {
    param: { label: T('Panjang kanal (µm)', 'Channel length (µm)'), min: 0.1, max: 3, step: 0.1, value: 1 },
    make: (L) => {
      const x = span(0, 2, 200); const real = x.map((v) => 1.7265 * drain(1, 1, v, 2 * L)); const law = x.map((v) => 1.7265 * drain(1, 1, v)); const part = (100 * real.at(-1)) / law.at(-1);
      return [{ title: T(`Arus (mA), W/L = 10: tinggal ${part.toFixed(0)}% di saturasi`, `Current (mA), W/L = 10: ${part.toFixed(0)}% left in saturation`), x, xName: 'V', range: [0, 1], series: [{ name: T('kecepatan jenuh', 'saturating velocity'), y: real }, { name: T('hukum kuadrat', 'square law'), y: law }] }];
    },
  },
  'dv-subambang': {
    param: { label: T('Faktor n', 'Factor n'), min: 1, max: 2, step: 0.05, value: 1.3 },
    make: (n) => {
      const x = span(0, 1, 200); const I = x.map((v) => log10(1e-6 * (log(1 + exp((v - 0.35) / (2 * n * VT))) / log(2)) ** 2));
      return [{ title: T(`log₁₀ arus (A), S = ${(1000 * n * VT * log(10)).toFixed(0)} mV per dekade`, `log₁₀ current (A), S = ${(1000 * n * VT * log(10)).toFixed(0)} mV per decade`), x, xName: 'V', range: [-13, -3], series: [{ name: T('arus drain', 'drain current'), y: I }, { name: T('ambang', 'threshold'), y: x.map((v) => (v <= 0.35 ? -6 : null)) }] }];
    },
  },
  'dv-tombol': {
    param: { label: T('Kecepatan jenuh (1/V)', 'Velocity saturation (1/V)'), min: 0, max: 5, step: 0.5, value: 2 },
    make: (theta) => {
      const n = 1.3; const x = span(0, 1, 200); const q = (v) => 2 * n * VT * log(1 + exp(v / (2 * n * VT))); const I = (v) => q(v) ** 2 / (1 + theta * q(v));
      const gm = x.map((v) => (I(v + 1e-4) - I(v - 1e-4)) / 2e-4); const eff = x.map((v, i) => gm[i] / I(v)); const part = (y) => y.map((v) => v / max(...y));
      return [{ title: T('Dibagi nilai terbesarnya', 'Divided by its largest value'), x, xName: 'V', range: [0, 1.05], series: [{ name: T('efisiensi', 'efficiency'), y: part(eff) }, { name: T('kecepatan', 'speed'), y: part(gm) }, { name: T('hasil kalinya', 'their product'), y: part(eff.map((v, i) => v * gm[i])) }] }];
    },
  },
  'dv-vtc': {
    param: { label: T('Kekuatan PMOS / NMOS', 'Strength PMOS / NMOS'), min: 0.2, max: 3, step: 0.1, value: 1 },
    make: (k) => {
      const V = 1.8; const x = span(0, V, 360); const lam = (v) => 1 + 0.1 * v; const n = (a, o) => (a > 0.45 ? drain(1, a - 0.45, o) * lam(o) : 0); const p = (a, o) => k * n(V - a, V - o);
      const o = x.map((v) => (v <= 0.45 ? V : v >= V - 0.45 ? 0 : root((u) => n(v, u) - p(v, u), 0, V))); const r = sqrt(k);
      return [
        { title: T(`Keluaran (V), pindah di ${((0.45 + r * 1.35) / (1 + r)).toFixed(2)} V`, `Output (V), switching at ${((0.45 + r * 1.35) / (1 + r)).toFixed(2)} V`), x, xName: 'V', range: [0, 1.9], series: [{ name: T('keluaran', 'output'), y: o }, { name: T('keluaran = masukan', 'output = input'), y: x }] },
        { title: T('Arus dari catu (mA), kₙ = 1 mA/V²', 'Supply current (mA), kₙ = 1 mA/V²'), x, xName: 'V', range: [0, 0.25], series: [{ name: T('arus', 'current'), y: x.map((v, i) => n(v, o[i])) }] },
      ];
    },
  },
  'dv-ayunan': {
    param: { label: T('Resistor beban (kΩ)', 'Load resistor (kΩ)'), min: 1, max: 20, step: 1, value: 6 },
    make: (R) => {
      const x = span(0, 1, 500); const out = x.map((v) => (v <= 0.45 ? 1.8 : root((o) => o - 1.8 + R * drain(10, v - 0.45, o) * (1 + 0.1 * o), 0, 1.8))); const slope = out.map((v, i) => (i ? -(v - out[i - 1]) / 0.002 : 0));
      return [{ title: T(`Keluaran (V), penguatan terbesar ${max(...slope).toFixed(0)}`, `Output (V), largest gain ${max(...slope).toFixed(0)}`), x, xName: 'V', range: [0, 1.9], series: [{ name: T('keluaran', 'output'), y: out }, { name: T('batas triode', 'triode limit'), y: x.map((v) => (v >= 0.45 ? v - 0.45 : null)) }] }];
    },
  },
  'dv-pasangan': {
    param: { label: T('Tegangan lebih pasangan MOS (V)', 'Overdrive of the MOS pair (V)'), min: 0.1, max: 0.5, step: 0.05, value: 0.2 },
    make: (v0) => {
      const x = span(-0.5, 0.5, 400); const mos = (v) => (v * v >= 2 * v0 * v0 ? sign(v) : (v / (2 * v0)) * sqrt(4 - (v / v0) ** 2));
      return [{ title: T('(I₁ − I₂) / total'), x, xName: 'V', range: [-1.1, 1.1], series: [{ name: 'MOS', y: x.map(mos) }, { name: 'BJT', y: x.map((v) => tanh(v / (2 * VT))) }] }];
    },
  },
  'dv-miller': {
    param: { label: T('Kapasitansi gerbang-drain (fF)', 'Gate-drain capacitance (fF)'), min: 0, max: 50, step: 5, value: 20 },
    make: (c) => {
      const [Rs, RL, g, Cg, CL, C] = [5e3, 1e4, 2e-3, 1e-13, 1e-13, c * 1e-15]; const b1 = Rs * (Cg + C * 21) + RL * (CL + C); const b2 = Rs * RL * (Cg * C + Cg * CL + C * CL);
      const gain = (f) => { const s = 2e6 * PI * f; return (20 * hypot(1, (s * C) / g)) / hypot(1 - s * s * b2, s * b1); }; const x = Array.from({ length: 200 }, (_, i) => 10 ** ((4 * i) / 199)); const edge = root((f) => gain(f) - 20 / Math.SQRT2, 1, 1e3); const guess = 1e-6 / (2 * PI * b1);
      return [{ title: T(`Penguatan (dB): persis ${edge.toFixed(0)} MHz, taksiran ${guess.toFixed(0)} MHz`, `Gain (dB): exact ${edge.toFixed(0)} MHz, estimate ${guess.toFixed(0)} MHz`), x, logX: true, xName: 'MHz', range: [-40, 30], series: [{ name: T('persis', 'exact'), y: x.map((f) => max(-40, 20 * log10(gain(f)))) }, { name: T('satu kutub dari taksiran', 'one pole from the estimate'), y: x.map((f) => max(-40, 20 * log10(20 / hypot(1, f / guess)))) }] }];
    },
  },
};
/** Home page picture: an inverter's curve; with its mirror image it makes the butterfly of a memory cell. */
export const BUTTERFLY = span(0, 1, 60).map((v) => [v, 0.5 * (1 - tanh(9 * (v - 0.5)))]);
