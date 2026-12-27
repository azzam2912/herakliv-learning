// Plots and the beam picture of quantum physics 2; format in ../signals/graphs.js and ../chips/diagrams.js.
const { PI, abs, cos, cosh, exp, hypot, log10, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const clip = (y, lo, hi) => (y >= lo && y <= hi ? y : null);
const DEG = PI / 180;

/** Lowest energy of p²/2 + V(x) for an even V, ħ = m = 1, on a grid (bisection on the number of negative pivots). */
export const ground = (V) => {
  const [n, d] = [150, 0.04]; let [lo, hi] = [0, 20];
  for (let k = 0; k < 40; k++) {
    const E = (lo + hi) / 2; let p = 1; let below = 0;
    // The even half: the point at zero couples to its neighbour with √2 of the usual strength.
    for (let i = 0; i < n; i++) { p = 1 / (d * d) + V(i * d) - E - (i ? (i === 1 ? 0.5 : 0.25) / d ** 4 / p : 0); if (p < 0) below++; }
    if (below) hi = E; else lo = E;
  }
  return (lo + hi) / 2;
};

/** Legendre polynomials P_0 to P_n at x. */
export const legendre = (n, x) => { const P = [1, x]; for (let k = 1; k < n; k++) P.push(((2 * k + 1) * x * P[k] - k * P[k - 1]) / (k + 1)); return P.slice(0, n + 1); };

/** Oscillator strength from level k to n of a box. */
export const strength = (n, k) => ((n - k) % 2 ? (64 * n * n * k * k) / (PI * PI * (n * n - k * k) ** 3) : 0);

/** Chance of j + m = up for a spin j that points at angle a from z. */
export const tilted = (j2, up, a) => { let c = 1; for (let i = 0; i < up; i++) c = (c * (j2 - i)) / (i + 1); return c * cos(a / 2) ** (2 * up) * sin(a / 2) ** (2 * (j2 - up)); };

/** Landau-Zener: chance of still having the first character while the knob runs from −15V to 15V (ħ = V = 1). */
const sweep = (v, points) => {
  const steps = 3000; const dt = 60 / v / steps; let [a, b, c, d] = [1, 0, 0, 0]; const out = [1];
  for (let i = 0; i < steps; i++) {
    const D = -15 + (30 * (i + 0.5)) / steps; const w = hypot(D, 1); const [co, si] = [cos(w * dt), sin(w * dt) / w];
    [a, b, c, d] = [a * co + (D * b + d) * si, b * co - (D * a + c) * si, c * co + (b - D * d) * si, d * co - (a - D * c) * si];
    if ((i + 1) % (steps / points) === 0) out.push(a * a + b * b);
  }
  return out;
};

export const SP_GRAPHS = {
  'sp-tebak': {
    param: { label: T('λ', 'λ'), min: 0, max: 2, step: 0.25, value: 0.5 },
    make: (l) => { const x = span(0.25, 1.5, 200); const best = ground((q) => q * q / 2 + l * q ** 4);
      return [{ title: T('Energi', 'Energy'), x, xName: 'Δx', range: [0, 3], series: [{ name: T('tebakan Gauss', 'Gaussian guess'), y: x.map((s) => clip(1 / (8 * s * s) + (s * s) / 2 + 3 * l * s ** 4, 0, 3)) }, { name: T('tepat', 'exact'), y: x.map(() => best) }] }]; },
  },
  'sp-saring': {
    param: { label: T('Sudut akhir (°)', 'Final angle (°)'), min: 0, max: 180, step: 10, value: 180 },
    make: (b) => { const x = span(0, 180, 180); const direct = cos((b * DEG) / 2) ** 2;
      return [{ title: T('Bagian yang lolos', 'Fraction passed'), x, xName: '°', range: [0, 1], series: [{ name: T('dengan saringan tengah', 'with the middle filter'), y: x.map((a) => cos((a * DEG) / 2) ** 2 * cos(((b - a) * DEG) / 2) ** 2) }, { name: T('tanpa', 'without'), y: x.map(() => direct) }] }]; },
  },
  'sp-proyeksi': {
    param: { label: T('Derajat n', 'Degree n'), min: 1, max: 25, step: 2, value: 5 },
    make: (n) => { const x = span(-1, 1, 400); const at0 = legendre(n + 1, 0);
      // ∫ P_k over 0..1 = (P_{k−1}(0) − P_{k+1}(0)) / (2k + 1) for odd k.
      return [{ title: T('Undakan dan proyeksinya', 'The step and its projection'), x, xName: 'x', range: [-1.5, 1.5], series: [{ name: `n = ${n}`, y: x.map((t) => legendre(n, t).reduce((s, P, k) => s + (k % 2 ? (at0[k - 1] - at0[k + 1]) * P : 0), 0)) }, { name: 'sgn x', y: x.map((t) => (abs(t) < 1e-9 ? null : t < 0 ? -1 : 1)) }] }]; },
  },
  'sp-kuat': {
    param: { label: T('Keadaan awal k', 'Initial state k'), min: 1, max: 6, step: 1, value: 3 },
    make: (k) => { const x = span(1, 14, 13); let s = 0;
      return [{ title: T('Jumlah kumulatif f', 'Running sum of f'), x, xName: 'n', range: [-8, 2], series: [{ name: T('jumlah sampai n', 'sum up to n'), y: x.map((n) => { s += strength(n, k); return s; }) }, { name: '1', y: x.map(() => 1) }] }]; },
  },
  'sp-takpasti': {
    param: { label: T('θ (°)', 'θ (°)'), min: 0, max: 90, step: 5, value: 60 },
    make: (t) => { const x = span(0, 180, 180); const [c, s] = [cos(t * DEG), sin(t * DEG)];
      return [{ title: 'Δσx Δσy', x, xName: '°', range: [0, 1.1], series: [{ name: T('sebenarnya', 'actual'), y: x.map((f) => sqrt((1 - (s * cos(f * DEG)) ** 2) * (1 - (s * sin(f * DEG)) ** 2))) }, { name: T('batas Heisenberg', 'Heisenberg bound'), y: x.map(() => c) }] }]; },
  },
  'sp-susut': {
    param: { label: T('C', 'C'), min: 0, max: 3, step: 0.25, value: 1 },
    make: (C) => { const x = span(0, 4, 200); const w = (c) => x.map((t) => clip(sqrt(1 - 2 * c * t + (0.25 + c * c) * t * t), 0, 4));
      return [{ title: T('Lebar Δx', 'Width Δx'), x, xName: 't', range: [0, 4], series: [{ name: `C = ${C}`, y: w(C) }, { name: 'C = 0', y: w(0) }] }]; },
  },
  'sp-peras': {
    param: { label: T('Perasan (dB)', 'Squeezing (dB)'), min: 0, max: 15, step: 1, value: 10 },
    make: (dB) => { const x = span(0, 180, 180); const g = 10 ** (dB / 10); const v = (f) => cos(f * DEG) ** 2 / g + sin(f * DEG) ** 2 * g; const show = (y) => 10 * log10(y);
      return [{ title: T('Derau (dB)', 'Noise (dB)'), x, xName: '°', range: [-16, 16], series: [{ name: T('utuh', 'intact'), y: x.map((f) => show(v(f))) }, { name: T('10% hilang', '10% lost'), y: x.map((f) => show(0.9 * v(f) + 0.1)) }] }]; },
  },
  'sp-silang': {
    param: { label: T('Sambungan V', 'Coupling V'), min: 0, max: 1.5, step: 0.1, value: 0.4 },
    make: (V) => { const x = span(-3, 3, 200); const e = (v, s) => x.map((d) => s * sqrt(d * d + v * v));
      return [{ title: T('Energi', 'Energy'), x, xName: 'Δ', range: [-3.5, 3.5], series: [{ name: 'E₊', y: e(V, 1) }, { name: T('tanpa sambungan', 'uncoupled'), y: x }, { name: 'E₋', y: e(V, -1) }, { name: T('tanpa sambungan', 'uncoupled'), y: x.map((d) => -d) }] }]; },
  },
  'sp-lewat': {
    param: { label: T('Laju v', 'Speed v'), min: 1, max: 30, step: 1, value: 8 },
    make: (v) => { const x = span(-15, 15, 300); const end = exp((-2 * PI) / v);
      return [{ title: T('Peluang tetap jenisnya', 'Chance of keeping the character'), x, xName: 'Δ/V', range: [0, 1.05], series: [{ name: T('dihitung', 'computed'), y: sweep(v, 300) }, { name: 'Landau-Zener', y: x.map(() => end) }] }]; },
  },
  'sp-kembar': {
    param: { label: T('Tingkat n', 'Level n'), min: 2, max: 6, step: 1, value: 2 },
    make: (n) => { const x = span(0, 1, 100); const u = (k, q) => sqrt(2) * sin(k * PI * q);
      const p = (sign) => x.map((d) => { let s = 0; const m = 80; for (let i = 0; i < m; i++) { const q = ((i + 0.5) / m) * (1 - d); const [A, B] = [u(1, q) * u(n, q + d), u(n, q) * u(1, q + d)]; s += A * A + B * B + 2 * sign * A * B; } return (s * (1 - d)) / m; });
      return [{ title: T('Rapat peluang jarak', 'Probability density of the distance'), x, xName: 'd/a', range: [0, 5], series: [{ name: T('boson', 'bosons'), y: p(1) }, { name: T('fermion', 'fermions'), y: p(-1) }, { name: T('beda', 'different'), y: p(0) }] }]; },
  },
  'sp-wigner': {
    param: { label: T('Kemurnian v', 'Purity v'), min: 0.5, max: 1, step: 0.05, value: 1 },
    make: (v) => { const x = span(0, 90, 180); const p = (t) => (1 - v * cos(t * DEG)) / 4;
      return [{ title: T('Peluang', 'Probability'), x, xName: '°', range: [0, 0.55], series: [{ name: 'P(a+, b+)', y: x.map((t) => p(2 * t)) }, { name: 'P(a+, c+) + P(c+, b+)', y: x.map((t) => 2 * p(t)) }] }]; },
  },
  'sp-binomial': {
    param: { label: T('Spin j', 'Spin j'), min: 1, max: 60, step: 1, value: 5 },
    make: (j) => { const n = 2 * j; const x = span(-1, 1, n);
      return [{ title: T('Rapat peluang m/j', 'Probability density of m/j'), x, xName: 'm/j', range: [0, 5.5], series: [{ name: `j = ${j}`, y: x.map((_, up) => j * tilted(n, up, PI / 3)) }] }]; },
  },
  'sp-breit': {
    param: { label: T('A/h (MHz)', 'A/h (MHz)'), min: 200, max: 3000, step: 100, value: 1400 },
    make: (A) => { const x = span(0, 150, 150); const b = (mT) => 28.025 * mT; const s = (y) => clip(y / 1000, -4, 4);
      return [{ title: T('Energi/h (GHz)', 'Energy/h (GHz)'), x, xName: 'mT', range: [-4, 4], series: [{ name: '↑↑', y: x.map((m) => s(A / 4 + b(m) / 2)) }, { name: 'M = 0, +', y: x.map((m) => s(-A / 4 + hypot(A, b(m)) / 2)) }, { name: '↓↓', y: x.map((m) => s(A / 4 - b(m) / 2)) }, { name: 'M = 0, −', y: x.map((m) => s(-A / 4 - hypot(A, b(m)) / 2)) }] }]; },
  },
};

const stop = (x, y) => [x, y, 46, 26, T('stop')];
export const SP_DIAGRAMS = {
  'sp-d-urut': {
    w: 600, h: 190, alt: T('Tiga magnet Stern-Gerlach berurutan: z, x, lalu z; berkas terakhir terbagi 50:50', 'Three Stern-Gerlach magnets in a row: z, x, then z; the last beam splits 50:50'),
    boxes: [[90, 60, 80, 60, T('Magnet z', 'z magnet'), 'navy'], [250, 60, 80, 60, T('Magnet x', 'x magnet'), 'gold'], [410, 60, 80, 60, T('Magnet z', 'z magnet'), 'navy'], stop(190, 140), stop(350, 140)],
    arrows: [{ p: [[20, 90], [88, 90]], t: T('berkas', 'beam'), at: [52, 80] }, { p: [[170, 76], [248, 76]], t: '+z', at: [209, 66] }, { p: [[170, 104], [213, 104], [213, 138]], t: '−z', at: [226, 122] },
      { p: [[330, 76], [408, 76]], t: '+x', at: [369, 66] }, { p: [[330, 104], [373, 104], [373, 138]], t: '−x', at: [386, 122] },
      { p: [[490, 76], [550, 60]], t: '+z 50%', at: [560, 52] }, { p: [[490, 104], [550, 120]], t: '−z 50%', at: [560, 138] }],
  },
};
