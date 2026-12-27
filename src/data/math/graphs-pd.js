// Plots of the differential equations lessons; format in ../signals/graphs.js. `equal` gives both axes the same scale, for curves in the plane.
const { PI, abs, cos, exp, log10, max, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const clip = (y, lo, hi) => (y >= lo && y <= hi ? y : null);
/** RK4 for a state vector: all states at the times x, with `sub` steps in between. */
const run = (f, s, x, sub = 4) => {
  const all = [s]; let t = x[0]; let y = s; const h = (x[1] - x[0]) / sub; const plus = (a, k, c) => a.map((v, i) => v + c * k[i]);
  for (let i = 1; i < x.length; i++) {
    for (let j = 0; j < sub; j++) { const k1 = f(t, y); const k2 = f(t + h / 2, plus(y, k1, h / 2)); const k3 = f(t + h / 2, plus(y, k2, h / 2)); const k4 = f(t + h, plus(y, k3, h)); y = y.map((v, n) => v + (h / 6) * (k1[n] + 2 * k2[n] + 2 * k3[n] + k4[n])); t += h; }
    all.push(y);
  }
  return all;
};
const odd = (n) => Array.from({ length: n }, (_, i) => 2 * i + 1);

export const ODE_GRAPHS = {
  'pd-medan': {
    param: { label: 'y(0)', min: -4, max: 4, step: 0.25, value: 2 },
    make: (c) => { const x = span(0, 5, 200); const y = (y0) => x.map((u) => clip(u - 1 + (y0 + 1) * exp(-u), -4, 4)); return [{ title: "y' = x − y", x, xName: 'x', range: [-4, 4], series: [{ name: `y(0) = ${c}`, y: y(c) }, { name: 'y(0) = 0', y: y(0) }, { name: 'y(0) = −3', y: y(-3) }, { name: 'y = x − 1', y: y(-1) }] }]; },
  },
  'pd-orde': {
    param: { label: 'k', min: 0.5, max: 6, step: 0.5, value: 1 },
    make: (k) => { const x = span(0, 3, 30); const err = (R) => x.map((d) => { const n = Math.round(10 ** d); return clip(log10(max(abs(R(-k / n) ** n - exp(-k)), 1e-14)), -14, 2); }); return [{ title: T('log₁₀ galat di t = 1', 'log₁₀ of the error at t = 1'), x, xName: 'log₁₀ N', range: [-14, 2], series: [{ name: 'Euler', y: err((z) => 1 + z) }, { name: T('titik tengah', 'midpoint'), y: err((z) => 1 + z + (z * z) / 2) }, { name: 'RK4', y: err((z) => 1 + z + (z * z) / 2 + z ** 3 / 6 + z ** 4 / 24) }] }]; },
  },
  'pd-tunak': {
    param: { label: 'ω', min: 0.5, max: 6, step: 0.5, value: 2 },
    make: (w) => { const x = span(0, 10, 300); const p = (t) => (cos(w * t) + w * sin(w * t)) / (1 + w * w); const y = (y0) => x.map((t) => p(t) + (y0 - p(0)) * exp(-t)); return [{ title: "y' + y = cos ωt", x, xName: 't', range: [-2, 2], series: [{ name: 'y(0) = 2', y: y(2) }, { name: 'y(0) = 0', y: y(0) }, { name: 'y(0) = −2', y: y(-2) }] }]; },
  },
  'pd-jumlah': {
    param: { label: 'b', min: -3, max: 3, step: 0.25, value: 1.5 },
    make: (b) => { const x = span(0, 4 * PI, 300); return [{ title: `cos t + (${b}) sin t`, x, xName: 't', range: [-3.5, 3.5], series: [{ name: T('jumlahnya', 'the sum'), y: x.map((t) => cos(t) + b * sin(t)) }, { name: 'cos t', y: x.map(cos) }, { name: 'b sin t', y: x.map((t) => b * sin(t)) }] }]; },
  },
  'pd-panen': {
    param: { label: 'h', min: 0, max: 0.35, step: 0.01, value: 0.16 },
    make: (h) => { const x = span(0, 20, 200); const y = (y0) => run((t, [u]) => [u <= 0 ? 0 : u * (1 - u) - h], [y0], x).map(([u]) => max(u, 0)); return [{ title: T('Populasi y/K', 'Population y/K'), x, xName: 't', range: [0, 1.2], series: [{ name: 'y(0) = 1.2', y: y(1.2) }, { name: 'y(0) = 0.5', y: y(0.5) }, { name: 'y(0) = 0.25', y: y(0.25) }, { name: 'y(0) = 0.15', y: y(0.15) }] }]; },
  },
  'pd-redam': {
    param: { label: 'ζ', min: 0, max: 3, step: 0.1, value: 0.3 },
    make: (z) => { const x = span(0, 20, 400); const y = x.map((t) => { if (abs(z - 1) < 1e-9) return (1 + t) * exp(-t); if (z < 1) { const w = sqrt(1 - z * z); return exp(-z * t) * (cos(w * t) + (z / w) * sin(w * t)); } const w = sqrt(z * z - 1); return ((w + z) * exp((w - z) * t) + (w - z) * exp(-(w + z) * t)) / (2 * w); }); return [{ title: T('y(t)'), x, xName: 't', range: [-1, 1], series: [{ name: `ζ = ${z}`, y }, { name: T('kritis, ζ = 1', 'critical, ζ = 1'), y: x.map((t) => (1 + t) * exp(-t)) }] }]; },
  },
  'pd-layang': {
    param: { label: 'ω', min: 0.7, max: 1.3, step: 0.02, value: 0.9 },
    make: (w) => { const x = span(0, 100, 1000); const e = 1 - w * w; const near = abs(e) < 1e-6; const env = (t) => (near ? t / 2 : abs((2 / e) * sin(((1 - w) * t) / 2))); return [{ title: T('y(t)'), x, xName: 't', range: [-50, 50], series: [{ name: 'y', y: x.map((t) => (near ? (t / 2) * sin(t) : (cos(w * t) - cos(t)) / e)) }, { name: T('selubung', 'envelope'), y: x.map(env) }, { name: T('−selubung', '−envelope'), y: x.map((t) => -env(t)) }] }]; },
  },
  'pd-saring': {
    param: { label: 'ω₀', min: 0.5, max: 6, step: 0.1, value: 3 },
    make: (w) => { const x = span(0, 4 * PI, 400); const y = x.map((t) => odd(40).reduce((s, n) => { const [a, b] = [w * w - n * n, 0.1 * n]; return s + ((4 / (PI * n)) * w * w * (a * sin(n * t) - b * cos(n * t))) / (a * a + b * b); }, 0)); const top = max(1.5, ...y.map(abs)); return [{ title: T('Masukan dan keluaran', 'Input and output'), x, xName: 't', range: [-top, top], series: [{ name: T('keluaran', 'output'), y }, { name: T('masukan', 'input'), y: x.map((t) => (sin(t) >= 0 ? 1 : -1)) }] }]; },
  },
  'pd-pulsa': {
    param: { label: 'ε', min: 0.1, max: 4, step: 0.1, value: 1 },
    make: (e) => { const x = span(0, 12, 480); const w = sqrt(3.96); const step = (t) => (t <= 0 ? 0 : (1 - exp(-0.2 * t) * (cos(w * t) + (0.2 / w) * sin(w * t))) / 4); return [{ title: T('y(t)'), x, xName: 't', range: [-0.5, 0.5], series: [{ name: T(`pulsa selebar ${e}`, `pulse of width ${e}`), y: x.map((t) => (step(t) - step(t - e)) / e) }, { name: T('delta'), y: x.map((t) => (exp(-0.2 * t) * sin(w * t)) / w) }] }]; },
  },
  'pd-tumpuk': {
    param: { label: 'N', min: 1, max: 20, step: 1, value: 3 },
    make: (N) => { const x = span(0, 12, 480); const b = sqrt(4 - 0.0625); const w = (t) => (t <= 0 ? 0 : (exp(-0.25 * t) * sin(b * t)) / b); const f = (s) => sin((PI * s) / 4) ** 2; const sum = (n) => x.map((t) => { let y = 0; for (let k = 0; k < n; k++) { const s = (4 * (k + 0.5)) / n; y += (4 / n) * f(s) * w(t - s); } return y; }); return [{ title: T('y(t)'), x, xName: 't', range: [-1.2, 1.2], series: [{ name: T(`${N} pukulan`, `${N} blows`), y: sum(N) }, { name: T('tepat', 'exact'), y: sum(400) }] }]; },
  },
  'pd-kutub': {
    param: { label: 'σ', min: -1.5, max: 0.5, step: 0.1, value: -0.5 },
    make: (s) => { const x = span(0, 6, 400); return [{ title: T('y(t)'), x, xName: 't', range: [-3, 3], series: [{ name: `σ = ${s}`, y: x.map((t) => clip(exp(s * t) * sin(4 * t), -3, 3)) }, { name: T('selubung', 'envelope'), y: x.map((t) => clip(exp(s * t), -3, 3)) }] }]; },
  },
  'pd-normal': {
    param: { label: 'κ', min: 0.02, max: 0.5, step: 0.02, value: 0.1 },
    make: (k) => { const x = span(0, 100, 1000); const w = sqrt(1 + 2 * k); return [{ title: T('Simpangan', 'Displacement'), x, xName: 't', range: [-1, 1], series: [{ name: T('massa 1', 'mass 1'), y: x.map((t) => (cos(t) + cos(w * t)) / 2) }, { name: T('massa 2', 'mass 2'), y: x.map((t) => (cos(t) - cos(w * t)) / 2) }] }]; },
  },
  'pd-vdp': {
    param: { label: 'μ', min: 0, max: 2, step: 0.1, value: 0.5 },
    make: (m) => { const t = span(0, 40, 1200); const a = run((_, [x, v]) => [v, m * (1 - x * x) * v - x], [0.3, 0], t, 3); const b = run((_, [x, v]) => [v, m * (1 - x * x) * v - x], [3.5, 0], t, 3); return [{ title: T("x' terhadap x", "x' against x"), equal: 0, range: [-4, 4], xName: 'x', x: [...a, ...b].map((p) => p[0]), series: [{ name: T('dari 0.3', 'from 0.3'), y: [...a.map((p) => p[1]), ...b.map(() => null)] }, { name: T('dari 3.5', 'from 3.5'), y: [...a.map(() => null), ...b.map((p) => p[1])] }] }]; },
  },
};
