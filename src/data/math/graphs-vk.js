// Plots of the complex variables lessons; format in ../signals/graphs.js. `equal` gives both axes the same scale, for curves in the plane.
const { PI, abs, atan, atan2, cos, exp, hypot, log10, sin } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const TURN = span(0, 2 * PI, 360);
/** Several curves in the plane as one plot: each is a list of points. */
const curves = (...list) => ({
  x: list.flatMap(([, pts]) => pts.map((p) => p[0])),
  series: list.map(([name], i) => ({ name, y: list.flatMap(([, pts], j) => pts.map((p) => (i === j ? p[1] : null))) })),
});
const inverse = ([x, y]) => { const m = x * x + y * y; return [x / m, -y / m]; };
const times = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const ROOTS = [[0.5, 0], [-1, 0], [0, 1.5]];

export const COMPLEX_GRAPHS = {
  'vk-segi': {
    param: { label: 'n', min: 3, max: 16, step: 1, value: 8 },
    make: (n) => { const k = Array.from({ length: n + 1 }, (_, i) => i); const at = (m) => k.map((i) => [cos((2 * PI * m * i) / n), sin((2 * PI * m * i) / n)]); return [{ title: T('Dihubungkan berurutan', 'Joined in order'), equal: 0, range: [-1.2, 1.2], xName: 'Re', ...curves([T('akar kesatuan', 'roots of unity'), at(1)], [T('kuadratnya', 'their squares'), at(2)]) }]; },
  },
  'vk-kisi': {
    param: { label: 'c', min: 0.2, max: 1.4, step: 0.1, value: 0.8 },
    make: (c) => { const t = span(-1.8, 1.8, 120); return [{ title: 'w = z²', equal: 0, range: [-3, 3], xName: 'Re w', ...curves([T(`garis x = ${c}`, `line x = ${c}`), t.map((y) => [c * c - y * y, 2 * c * y])], [T(`garis y = ${c}`, `line y = ${c}`), t.map((x) => [x * x - c * c, 2 * x * c])]) }].map((p) => ({ ...p, series: p.series.map((s) => ({ ...s, y: s.y.map((v) => (v === null || abs(v) > 3 ? null : v)) })) })); },
  },
  'vk-jumlah': {
    param: { label: T('pusat lingkaran', 'centre of the circle'), min: 0.05, max: 1.95, step: 0.1, value: 0.45 },
    make: (d) => { let sum = 0; let old = 0; const y = TURN.map((t) => { const a = atan2(sin(t), d + cos(t)); let step = a - old; if (step > PI) step -= 2 * PI; if (step < -PI) step += 2 * PI; old = a; sum += step; return sum; }); return [{ title: T('Bagian imajiner jumlahnya', 'Imaginary part of the sum'), x: TURN, xName: 't', range: [-2, 7], series: [{ name: 'Σ dz/z', y }] }]; },
  },
  'vk-rata': {
    param: { label: 'r', min: 0.1, max: 0.9, step: 0.1, value: 0.5 },
    make: (r) => { const x = span(1, 40, 39); return [{ title: T('log₁₀ galat', 'log₁₀ of the error'), x, xName: 'N', range: [-16, 1], series: [{ name: T('rata-rata N titik', 'mean of N points'), y: x.map((n) => { const v = log10(r ** n / (1 - r ** n)); return v < -16 ? null : v; }) }] }]; },
  },
  'vk-poisson': {
    param: { label: 'r', min: 0, max: 0.95, step: 0.05, value: 0.5 },
    make: (r) => { const x = span(0, 360, 360); return [{ title: T('Potensial (V)', 'Potential (V)'), x, xName: 'θ (°)', range: [0, 1], series: [{ name: T(`di jari-jari ${r}`, `at radius ${r}`), y: x.map((d) => 0.5 + atan((2 * r * sin((d * PI) / 180)) / (1 - r * r)) / PI) }, { name: T('di pinggir', 'at the edge'), y: x.map((d) => (d < 180 ? 1 : 0)) }] }]; },
  },
  'vk-deret': {
    param: { label: T('Banyaknya suku N', 'Number of terms N'), min: 1, max: 20, step: 1, value: 6 },
    make: (N) => { const x = span(-1.6, 1.6, 320); return [{ title: '1/(1+x²)', x, xName: 'x', range: [-1, 2], series: [{ name: T('fungsinya', 'the function'), y: x.map((u) => 1 / (1 + u * u)) }, { name: T('deretnya', 'the series'), y: x.map((u) => { let s = 0; for (let k = 0; k < N; k++) s += (-u * u) ** k; return s < -1 || s > 2 ? null : s; }) }] }]; },
  },
  'vk-busur': {
    param: { label: T('R sampai', 'R up to'), min: 4, max: 40, step: 4, value: 12 },
    make: (top) => { const x = span(1.05, top, 200); return [{ title: T('Sumbangan', 'Contribution'), x, xName: 'R', range: [0, 4], series: [{ name: T('garis', 'line'), y: x.map((R) => 2 * atan(R)) }, { name: T('busur', 'arc'), y: x.map((R) => PI - 2 * atan(R)) }, { name: T('batas ML busur', 'ML bound of the arc'), y: x.map((R) => { const y = (PI * R) / (R * R - 1); return y > 4 ? null : y; }) }] }]; },
  },
  'vk-sinc': {
    param: { label: 'ε', min: 0, max: 1, step: 0.05, value: 0 },
    make: (e) => { const n = 1200; const x = span(0, 60, n); const h = 60 / n; const f = (u) => (u ? sin(u) / u : 1) * exp(-e * u); let s = 0; const y = x.map((u, i) => { if (i) s += (h * (f(u - h) + 4 * f(u - h / 2) + f(u))) / 6; return s; }); const end = atan2(1, e); return [{ title: T('Integral sampai R', 'Integral up to R'), x, xName: 'R', range: [0, 2], series: [{ name: T('integral', 'integral'), y }, { name: 'arctan(1/ε)', y: x.map(() => end) }] }]; },
  },
  'vk-joukowski': {
    param: { label: T('geseran pusat', 'shift of the centre'), min: 0, max: 0.3, step: 0.02, value: 0.12 },
    make: (s) => { const z = TURN.map((t) => [-s + (1 + s) * cos(t), (1 + s) * sin(t)]); return [{ title: 'z, w = z + 1/z', equal: 0, range: [-1.5, 1.5], xName: 'Re', ...curves([T('lingkaran', 'circle'), z], [T('gambarnya', 'its image'), z.map((p) => { const q = inverse(p); return [p[0] + q[0], p[1] + q[1]]; })]) }]; },
  },
  'vk-lilit': {
    param: { label: 'r', min: 0.15, max: 2.45, step: 0.1, value: 0.75 },
    make: (r) => { const pts = TURN.map((t) => { const f = ROOTS.reduce((p, [a, b]) => times(p, [r * cos(t) - a, r * sin(t) - b]), [1, 0]); const m = 1 + hypot(...f); return [f[0] / m, f[1] / m]; }); const inside = ROOTS.filter((p) => hypot(...p) < r).length; return [{ title: T(`Akar di dalam: ${inside}`, `Roots inside: ${inside}`), equal: 0, range: [-1, 1], xName: 'Re', ...curves([T('gambar lingkarannya', 'image of the circle'), pts]) }]; },
  },
};
