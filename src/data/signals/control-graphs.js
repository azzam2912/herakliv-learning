// Plots and block diagrams of the control lessons; formats as in graphs.js and diagrams.js, which merge these in.
const { PI, abs, atan, cos, exp, hypot, log10, max, min, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n = 400) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const decades = (a, b, n = 300) => span(a, b, n).map((u) => 10 ** u);
const deg = 180 / PI;
const Y = T('keluaran', 'output');
const GOAL = T('tujuan', 'goal');

/** States of dx/dt = f(x, t) at the times t (Runge-Kutta, `sub` steps in between). */
const solve = (f, start, t, sub = 10) => {
  const out = [start]; let x = start;
  const go = (a, b, h) => a.map((v, i) => v + h * b[i]);
  for (let n = 1; n < t.length; n++) {
    const h = (t[n] - t[n - 1]) / sub;
    for (let k = 0; k < sub; k++) {
      const u = t[n - 1] + k * h;
      const a = f(x, u); const b = f(go(x, a, h / 2), u + h / 2); const c = f(go(x, b, h / 2), u + h / 2); const d = f(go(x, c, h), u + h);
      x = x.map((v, i) => v + (h / 6) * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
    }
    out.push(x);
  }
  return out;
};
/** Step response of num/den (highest power first, den[0] = 1). */
const step = (num, den, t) => {
  const a = den.slice(1); const n = a.length; const b = [...Array(n - num.length).fill(0), ...num];
  return solve((x) => [...x.slice(1), 1 - x.reduce((s, v, i) => s + v * a[n - 1 - i], 0)], Array(n).fill(0), t).map((x) => x.reduce((s, v, i) => s + v * b[n - 1 - i], 0));
};
/** The three roots of s³ + a s² + b s + c as [re, im], the real one first. */
const cubic = (a, b, c) => {
  const f = (s) => ((s + a) * s + b) * s + c; let [lo, hi] = [-1 - max(abs(a), abs(b), abs(c)), 0];
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
  const p = a + lo; const d = p * p / 4 - (b + lo * p); // s² + p s + (b + lo p)
  return d < 0 ? [[lo, 0], [-p / 2, sqrt(-d)], [-p / 2, -sqrt(-d)]] : [[lo, 0], [-p / 2 - sqrt(d), 0], [-p / 2 + sqrt(d), 0]];
};
/** Points of several curves on one shared x axis: each series is null outside its own part. */
const curves = (list) => {
  const x = list.flatMap((c) => c.points.map((p) => p[0])); let from = 0;
  const series = list.map((c) => { const y = Array(x.length).fill(null); c.points.forEach((p, i) => { y[from + i] = p[1]; }); from += c.points.length; return { name: c.name, y }; });
  return { x, series };
};
const ring = (x, y, r) => span(0, 2 * PI, 24).map((u) => [x + r * cos(u), y + r * sin(u)]);
let seed = 7; const noise = Array.from({ length: 801 }, () => { let s = 0; for (let i = 0; i < 12; i++) { seed = (seed * 16807) % 2147483647; s += seed / 2147483647; } return s - 6; });

export const CONTROL_GRAPHS = {
  'ko-mobil': {
    param: { label: T('Penguatan K (N per m/s)', 'Gain K (N per m/s)'), min: 0, max: 2400, step: 100, value: 0 },
    make: (k) => {
      const t = span(0, 60); const drop = 470.4 / (60 + k); const tau = 1200 / (60 + k);
      return [{ title: T(`Kecepatan (m/s), turun ${drop.toFixed(2)}`, `Speed (m/s), down by ${drop.toFixed(2)}`), x: t, xUnit: 's', range: [15, 26], series: [{ name: T('mobil', 'car'), y: t.map((u) => 25 - (u > 5 ? drop * (1 - exp(-(u - 5) / tau)) : 0)) }, { name: GOAL, y: t.map(() => 25) }] }];
    },
  },
  'ko-linear': {
    param: { label: T('Sudut awal (°)', 'Starting angle (°)'), min: 5, max: 170, step: 5, value: 30 },
    make: (k) => {
      const t = span(0, 15); const s = solve(([q, w]) => [w, -sin(q)], [k / deg, 0], t).map((x) => x[0] * deg);
      return [{ title: T('Sudut (°)', 'Angle (°)'), x: t, xName: 'ω₀t', range: [-k * 1.15, k * 1.15], series: [{ name: T('penuh', 'full'), y: s }, { name: T('linear', 'linear'), y: t.map((u) => k * cos(u)) }] }];
    },
  },
  'ko-diskrit': {
    param: { label: 'KT', min: 0.1, max: 2.2, step: 0.1, value: 0.5 },
    make: (k) => {
      const x = span(0, 12, 480); const at = (n) => 1 - (1 - k) ** n; const hold = x.map((u) => at(Math.floor(u + 1e-9)));
      return [{ title: T(`Ketinggian, λ = ${(1 - k).toFixed(1).replace('-', '−')}`, `Height, λ = ${(1 - k).toFixed(1).replace('-', '−')}`), x, xName: 'n', range: k > 2 ? [-8, 10] : [-0.2, 2.2], series: [{ name: T('sampel', 'samples'), y: hold.map((v, i) => (i % 40 === 0 ? v : null)), stem: true }, { name: T('kontinu', 'continuous'), y: x.map((u) => 1 - exp(-k * u)) }] }];
    },
  },
  'ko-dua-kutub': {
    param: { label: 'ζ', min: 0.05, max: 2, step: 0.05, value: 0.4 },
    make: (z) => {
      const t = span(0, 20); const y = step([1], [1, 2 * z, 1], t);
      const over = z < 1 ? 100 * exp((-PI * z) / sqrt(1 - z * z)) : 0;
      const edge = z < 1 ? [1, -1].map((s) => t.map((u) => 1 + (s * exp(-z * u)) / sqrt(1 - z * z))) : [];
      return [{ title: T(`Respons tangga, lonjakan ${over.toFixed(1)}%`, `Step response, overshoot ${over.toFixed(1)}%`), x: t, xName: 'ωₙt', range: [-0.2, 2.2], series: [{ name: Y, y }, ...edge.map((v, i) => ({ name: i ? T('selubung bawah', 'lower envelope') : T('selubung atas', 'upper envelope'), y: v.map((u) => (u > 2.2 || u < -0.2 ? null : u)) }))] }];
    },
  },
  'ko-ramp': {
    param: { label: 'K', min: 1, max: 60, step: 1, value: 20 },
    make: (K) => {
      const t = span(0, 6); const y = solve(([a, v, r]) => [v, K * (r - a) - 2 * v, 0.5], [0, 0, 0], t).map(([a, , r]) => r - a);
      return [{ title: T(`Galat (°), akhirnya ${(1 / K).toFixed(3)}`, `Error (°), finally ${(1 / K).toFixed(3)}`), x: t, xUnit: 's', series: [{ name: T('galat', 'error'), y }, { name: T('batas 0.05°', 'limit 0.05°'), y: t.map(() => 0.05) }] }];
    },
  },
  'ko-pid-grafik': {
    param: { label: 'β', min: 0, max: 1, step: 0.1, value: 1 },
    make: (b) => {
      const t = span(0, 0.6); const y = step([1050 * b, 9000], [1, 50, 1050, 9000], t);
      return [{ title: T(`Posisi, lonjakan ${(100 * (max(...y) - 1)).toFixed(0)}%`, `Position, overshoot ${(100 * (max(...y) - 1)).toFixed(0)}%`), x: t, xUnit: 's', range: [0, 1.5], series: [{ name: Y, y }, { name: GOAL, y: t.map(() => 1) }] }];
    },
  },
  'ko-batas': {
    param: { label: 'K', min: 2, max: 36, step: 1, value: 10 },
    make: (K) => {
      const t = span(0, 25, 500);
      return [{ title: T(K < 30 ? 'Stabil' : K > 30 ? 'Nggak stabil' : 'Tepat di batas', K < 30 ? 'Stable' : K > 30 ? 'Unstable' : 'Exactly at the limit'), x: t, xUnit: 's', range: [-2, 4], series: [{ name: Y, y: step([K], [1, 6, 5, K], t).map((v) => (v > 4 || v < -2 ? null : v)) }, { name: GOAL, y: t.map(() => 1) }] }];
    },
  },
  'ko-lintasan': {
    param: { label: 'a', min: 3, max: 15, step: 0.5, value: 6 },
    make: (a) => {
      const roots = decades(-2, 2.301, 500).map((K) => cubic(a, K, K));
      // Between -a and the zero the whole real axis belongs to the locus; the branches are drawn only where they are complex.
      const branch = (sign) => roots.map((z) => (z[1][1] ? [z[1][0], sign * abs(z[1][1])] : [z[0][0], null])).map(([u, v]) => [u, abs(v) < 7 ? v : null]);
      const { x, series } = curves([{ name: T('sumbu nyata', 'real axis'), points: [[-a, 0], [-1, 0]] }, { name: T('cabang atas', 'upper branch'), points: branch(1) }, { name: T('cabang bawah', 'lower branch'), points: branch(-1) }, { name: T('nol −1', 'zero −1'), points: ring(-1, 0, 0.18) }]);
      return [{ title: T('Letak kutub tertutup (sumbu tegak: bagian imajiner)', 'Closed-loop poles (vertical axis: imaginary part)'), x, xName: 'Re', range: [-7, 7], equal: -4.5, series }];
    },
  },
  'ko-nyquist-kurva': {
    param: { label: 'K', min: 1, max: 14, step: 0.5, value: 4 },
    make: (K) => {
      // K/(1+ju)³ with u = tan θ is K cos³θ e^(-3jθ).
      const { x, series } = curves([{ name: 'L(jω)', points: span(-PI / 2, PI / 2, 400).map((q) => [K * cos(q) ** 3 * cos(3 * q), -K * cos(q) ** 3 * sin(3 * q)]) }, { name: T('titik −1', 'point −1'), points: ring(-1, 0, 0.15) }]);
      return [{ title: T(K < 8 ? 'Titik −1 di luar: stabil' : K > 8 ? 'Titik −1 dilingkari dua kali: nggak stabil' : 'Lewat tepat di −1', K < 8 ? 'The point −1 is outside: stable' : K > 8 ? 'The point −1 is circled twice: unstable' : 'Passes exactly through −1'), x, xName: 'Re', range: [-K * 0.75 - 0.3, K * 0.75 + 0.3], equal: K * 0.42, series }];
    },
  },
  'ko-bode': {
    param: { label: 'K', min: 1, max: 100, step: 1, value: 10 },
    make: (K) => {
      const w = decades(-0.5, 2.5); const size = (u) => K / (u * hypot(1, 0.1 * u) * hypot(1, 0.02 * u)); const phase = (u) => -90 - deg * (atan(0.1 * u) + atan(0.02 * u));
      let [lo, hi] = [0.01, 1000]; for (let i = 0; i < 60; i++) { const m = sqrt(lo * hi); if (size(m) > 1) lo = m; else hi = m; }
      const pm = 180 + phase(lo); const gm = 60 / K; const n = (v, d) => v.toFixed(d).replace('-', '−');
      return [
        { title: T(`Besar (dB), margin penguatan ${n(20 * log10(gm), 1)} dB`, `Magnitude (dB), gain margin ${n(20 * log10(gm), 1)} dB`), x: w, logX: true, xUnit: 'rad/s', range: [-60, 60], yStep: 20, series: [{ name: '|L|', y: w.map((u) => max(-60, min(60, 20 * log10(size(u))))) }, { name: '0 dB', y: w.map(() => 0) }] },
        { title: T(`Fase (°), margin fase ${n(pm, 0)}° di ${lo.toFixed(1)} rad/s`, `Phase (°), phase margin ${n(pm, 0)}° at ${lo.toFixed(1)} rad/s`), x: w, logX: true, xUnit: 'rad/s', range: [-270, -90], yStep: 45, series: [{ name: '∠L', y: w.map(phase) }, { name: '−180°', y: w.map(() => -180) }] },
      ];
    },
  },
  'ko-lead': {
    param: { label: 'α', min: 1.5, max: 20, step: 0.5, value: 4 },
    make: (a) => {
      const x = decades(-2, 2); const T1 = 1 / sqrt(a);
      return [
        { title: T('Besar (dB)', 'Magnitude (dB)'), x, xName: 'ω/ωₘ', logX: true, range: [0, 28], yStep: 7, series: [{ name: '|C|', y: x.map((u) => 20 * log10(hypot(1, a * T1 * u) / hypot(1, T1 * u))) }] },
        { title: T(`Fase (°), paling besar ${(deg * Math.asin((a - 1) / (a + 1))).toFixed(1)}`, `Phase (°), at most ${(deg * Math.asin((a - 1) / (a + 1))).toFixed(1)}`), x, xName: 'ω/ωₘ', logX: true, range: [0, 75], yStep: 15, series: [{ name: '∠C', y: x.map((u) => deg * (atan(a * T1 * u) - atan(T1 * u))) }] },
      ];
    },
  },
  'ko-fase': {
    param: { label: 'ζ', min: -0.3, max: 2, step: 0.1, value: 0.2 },
    make: (z) => {
      const starts = z < 0 ? [[0.4, 0], [-0.4, 0], [0, 0.8]] : [[2, 0], [-2, 1], [0.5, 2]];
      const { x, series } = curves(starts.map((s, i) => ({ name: T(`lintasan ${i + 1}`, `path ${i + 1}`), points: solve(([a, b]) => [b, -a - 2 * z * b], s, span(0, 14, 350)).map((p) => [p[0], abs(p[1]) < 2.6 ? p[1] : null]) })));
      return [{ title: T('Kecepatan terhadap posisi', 'Velocity against position'), x, xName: 'x', range: [-2.6, 2.6], equal: 0, series }];
    },
  },
  'ko-usaha': {
    param: { label: 'p', min: 0.5, max: 4, step: 0.25, value: 2 },
    make: (p) => {
      const t = span(0, 6); const s = solve(([a, v]) => [v, 2 * p * p * (1 - a) - 2 * p * v], [0, 0], t);
      return [
        { title: T('Sudut (rad)', 'Angle (rad)'), x: t, xUnit: 's', range: [0, 1.2], series: [{ name: Y, y: s.map((v) => v[0]) }, { name: GOAL, y: t.map(() => 1) }] },
        { title: T(`Usaha u (rad/s²), mulai dari ${(2 * p * p).toFixed(1)}`, `Effort u (rad/s²), starting at ${(2 * p * p).toFixed(1)}`), x: t, xUnit: 's', range: [-5, 33], series: [{ name: 'u', y: s.map(([a, v]) => 2 * p * p * (1 - a) - 2 * p * v) }] },
      ];
    },
  },
  'ko-lqr-grafik': {
    param: { label: 'log₁₀ q', min: -2, max: 4, step: 0.5, value: 0 },
    make: (k) => {
      const [k1, k2] = [10 ** (k / 2), sqrt(2 * 10 ** (k / 2))]; const t = span(0, 10); const s = solve(([a, v]) => [v, -k1 * a - k2 * v], [1, 0], t);
      return [
        { title: T(`Posisi, K = (${k1.toPrecision(3)}, ${k2.toPrecision(3)})`, `Position, K = (${k1.toPrecision(3)}, ${k2.toPrecision(3)})`), x: t, xUnit: 's', range: [-0.2, 1.1], series: [{ name: 'θ', y: s.map((v) => v[0]) }] },
        { title: T('Usaha u', 'Effort u'), x: t, xUnit: 's', series: [{ name: 'u', y: s.map(([a, v]) => -k1 * a - k2 * v) }] },
      ];
    },
  },
  'ko-pengamat-grafik': {
    param: { label: T('Kutub pengamat p', 'Observer pole p'), min: 1, max: 30, step: 1, value: 8 },
    make: (p) => {
      const t = span(0, 4, 800); const h = t[1]; const truth = (u) => cos(2 * u); let [a, b] = [0, 0]; const est = [0];
      for (let n = 0; n < 800; n++) { const y = sin(2 * t[n]) / 2 + 0.02 * noise[n]; const u = -2 * sin(2 * t[n]); const e = y - a; [a, b] = [a + h * (b + 2 * p * e), b + h * (u + p * p * e)]; est.push(b); }
      return [{ title: T('Kecepatan', 'Velocity'), x: t, xUnit: 's', range: [-2, 2], series: [{ name: T('taksiran', 'estimate'), y: est.map((v) => max(-2, min(2, v))) }, { name: T('sebenarnya', 'true'), y: t.map(truth) }] }];
    },
  },
  'ko-relay': {
    param: { label: T('Keluaran awal', 'Starting output'), min: 0, max: 1, step: 0.05, value: 0.6 },
    make: (k) => {
      const t = span(0, 25, 1000); const s = solve((x) => { const u = x[2] >= 0 ? -1 : 1; return [u - x[0], x[0] - x[1], x[1] - x[2]]; }, [k, k, k], t, 6).map((x) => x[2]);
      return [{ title: T('Keluaran, dan amplitudo ramalan ±0.159', 'Output, and the predicted amplitude ±0.159'), x: t, xUnit: 's', range: [-0.4, 1.05], series: [{ name: Y, y: s }, { name: T('ramalan atas', 'upper prediction'), y: t.map(() => 0.159) }, { name: T('ramalan bawah', 'lower prediction'), y: t.map(() => -0.159) }] }];
    },
  },
  'ko-tersampel': {
    param: { label: 'T (s)', min: 0.1, max: 1.9, step: 0.1, value: 0.5 },
    make: (P) => {
      const N = Math.max(1, Math.round(P * 40)); const x = span(0, 20, 800); let [y, v, u] = [0, 0, 0]; const line = []; const dots = [];
      const E = exp(-1 / 40);
      for (let n = 0; n <= 800; n++) { if (n % N === 0) u = 1.5 * (1 - y); line.push(y); dots.push(n % N === 0 ? y : null); [y, v] = [y + (1 - E) * v + (1 / 40 - 1 + E) * u, E * v + (1 - E) * u]; }
      const cut = (w) => (w === null || w > 3 || w < -1 ? null : w);
      return [{ title: T('Posisi', 'Position'), x, xUnit: 's', range: [-1, 3], series: [{ name: T('di antara sampel', 'between samples'), y: line.map(cut) }, { name: T('sampel', 'samples'), y: dots.map(cut), stem: true }] }];
    },
  },
};

export const CONTROL_DIAGRAMS = {
  'loop-kontrol': {
    w: 640, h: 190,
    alt: T('Perintah r dikurangi pengukuran, masuk ke pengendali C, ditambah gangguan d, masuk ke sistem P, keluar sebagai y. Pengukurannya y ditambah derau n.', 'The command r minus the measurement enters controller C, the disturbance d is added, the plant P gives y. The measurement is y plus noise n.'),
    boxes: [[70, 45, 40, 40, '+'], [175, 45, 110, 40, T('C(s)\npengendali', 'C(s)\ncontroller'), 'emerald'], [335, 45, 40, 40, '+'], [425, 45, 100, 40, T('P(s)\nsistem', 'P(s)\nplant')], [335, 130, 40, 40, '+']],
    arrows: [
      { p: [[15, 65], [68, 65]], t: 'r', at: [36, 57] }, { p: [[110, 65], [173, 65]], t: 'e', at: [142, 57] }, { p: [[285, 65], [333, 65]], t: 'u', at: [308, 57] }, { p: [[375, 65], [423, 65]] }, { p: [[525, 65], [625, 65]], t: 'y', at: [605, 57] },
      { p: [[355, 14], [355, 43]], t: 'd', at: [368, 24] }, { p: [[570, 65], [570, 150], [377, 150]] }, { p: [[355, 188], [355, 172]], t: 'n', at: [370, 186] }, { p: [[335, 150], [90, 150], [90, 87]], t: '−', at: [78, 102] },
    ],
  },
  'pid-windup': {
    w: 640, h: 300,
    alt: T('Galat e masuk ke tiga cabang: Kp, integrator dengan Ki, dan turunan dengan Kd. Jumlahnya melewati batas aktuator. Selisih sesudah dan sebelum batas dikembalikan ke masukan integrator.', 'The error e enters three branches: Kp, an integrator with Ki, and a derivative with Kd. Their sum passes the actuator limit. The difference after and before the limit returns to the input of the integrator.'),
    boxes: [[110, 20, 70, 40, 'Kp', 'emerald'], [110, 100, 50, 40, 'Ki', 'emerald'], [200, 100, 40, 40, '+'], [275, 100, 60, 40, '1/s', 'emerald'], [110, 180, 70, 40, 'Kd·s', 'emerald'], [380, 100, 40, 40, '+'], [470, 100, 80, 40, T('batas\naktuator', 'actuator\nlimit')], [470, 230, 80, 40, T('selisih', 'difference')], [290, 230, 60, 40, 'Kb', 'gold']],
    arrows: [
      { p: [[15, 120], [108, 120]], t: 'e', at: [40, 112] }, { p: [[65, 120], [65, 40], [108, 40]] }, { p: [[65, 120], [65, 200], [108, 200]] }, { p: [[160, 120], [198, 120]] }, { p: [[240, 120], [273, 120]] }, { p: [[335, 120], [378, 120]] },
      { p: [[180, 40], [400, 40], [400, 98]] }, { p: [[180, 200], [400, 200], [400, 142]] }, { p: [[420, 120], [468, 120]] }, { p: [[550, 120], [630, 120]], t: 'u', at: [610, 112] },
      { p: [[445, 120], [445, 250], [468, 250]], t: '−', at: [457, 243] }, { p: [[590, 120], [590, 250], [552, 250]], t: '+', at: [566, 243] }, { p: [[470, 270], [470, 288], [320, 288], [320, 272]] }, { p: [[290, 250], [220, 250], [220, 142]] },
    ],
  },
  pengamat: {
    w: 640, h: 270,
    alt: T('Masukan u menggerakkan sistem dan tiruannya. Selisih keluaran keduanya dikalikan L dan mengoreksi tiruannya. Taksiran keadaannya dikalikan minus K dan menjadi u.', 'The input u drives the plant and its copy. The difference of their outputs is multiplied by L and corrects the copy. Its state estimate is multiplied by minus K and becomes u.'),
    boxes: [[210, 20, 170, 46, T('sistem sungguhan\nA, B, C', 'real plant\nA, B, C')], [210, 120, 170, 46, T('tiruan di komputer\nA, B, C', 'copy in the computer\nA, B, C'), 'emerald'], [480, 122, 40, 40, '+'], [470, 205, 60, 40, 'L', 'gold'], [50, 205, 60, 40, '−K', 'gold']],
    arrows: [
      { p: [[80, 205], [80, 43], [208, 43]], t: 'u', at: [140, 35] }, { p: [[80, 143], [208, 143]] }, { p: [[380, 43], [625, 43]], t: 'y', at: [600, 35] }, { p: [[500, 43], [500, 120]] }, { p: [[380, 143], [478, 143]], t: '− Cx̂', at: [435, 135] },
      { p: [[500, 162], [500, 203]] }, { p: [[470, 225], [340, 225], [340, 168]], t: T('koreksi', 'correction'), at: [400, 217] }, { p: [[250, 166], [250, 225], [112, 225]], t: 'x̂', at: [180, 217] },
    ],
  },
  'loop-digital': {
    w: 640, h: 170,
    alt: T('Galat dihitung di program dari perintah r[n] dan pengukuran y[n]. Hasilnya u[n] ditahan DAC dan masuk ke sistem. Keluaran y(t) disampel ADC.', 'The program computes the error from the command r[n] and the measurement y[n]. Its result u[n] is held by the DAC and enters the plant. The output y(t) is sampled by the ADC.'),
    boxes: [[80, 25, 130, 46, T('program\ntiap T detik', 'program\nevery T seconds'), 'emerald'], [270, 25, 100, 46, T('DAC\nmenahan', 'DAC\nhold')], [430, 25, 110, 46, T('P(s)\nsistem', 'P(s)\nplant')], [270, 110, 100, 46, T('ADC\nsampling', 'ADC\nsampling')]],
    arrows: [{ p: [[10, 48], [78, 48]], t: 'r[n]', at: [40, 40] }, { p: [[210, 48], [268, 48]], t: 'u[n]', at: [239, 40] }, { p: [[370, 48], [428, 48]], t: 'u(t)', at: [399, 40] }, { p: [[540, 48], [630, 48]], t: 'y(t)', at: [608, 40] }, { p: [[580, 48], [580, 133], [372, 133]] }, { p: [[270, 133], [145, 133], [145, 73]], t: 'y[n]', at: [200, 125] }],
  },
};
