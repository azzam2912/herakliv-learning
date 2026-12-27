// Plots of the mathematics lessons; format in ../signals/graphs.js.
import { ODE_GRAPHS } from './graphs-pd.js';
import { COMPLEX_GRAPHS } from './graphs-vk.js';
import { PROB_GRAPHS } from './graphs-pr.js';
import { ALGO_GRAPHS } from './graphs-ag.js';

const { PI, abs, cos, floor, log, log10, min, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const DATA = [1, 2, 2, 4, 6]; // measured at t = 0, 1, 2, 3, 4

const clip = (y, m) => (abs(y) <= m ? y : null);

export const GRAPHS = {
  ...ODE_GRAPHS,
  ...COMPLEX_GRAPHS,
  ...PROB_GRAPHS,
  ...ALGO_GRAPHS,
  'ka-sekan': {
    param: { label: T('Jarak h', 'Distance h'), min: 0.05, max: 1.5, step: 0.05, value: 1.5 },
    make: (h) => {
      const x = span(0, 3, 300); const slope = (sin(1 + h) - sin(1)) / h;
      return [{ title: T(`Kemiringan garis potong ${slope.toFixed(3)}, garis singgung ${cos(1).toFixed(3)}`, `Slope of the secant ${slope.toFixed(3)}, of the tangent ${cos(1).toFixed(3)}`), x, xName: 'x', range: [0, 1.8], series: [
        { name: T('sin x'), y: x.map(sin) }, { name: T('garis potong', 'secant'), y: x.map((u) => { const y = sin(1) + slope * (u - 1); return y >= 0 && y <= 1.8 ? y : null; }) }, { name: T('garis singgung di 1', 'tangent at 1'), y: x.map((u) => sin(1) + cos(1) * (u - 1)) },
      ] }];
    },
  },
  'ka-newton': {
    param: { label: T('Tebakan awal x₀', 'Starting guess x₀'), min: -3, max: 3, step: 0.05, value: 0 },
    make: (k) => {
      const f = (u) => u ** 3 - 2 * u + 2; const slope = 3 * k * k - 2; const x = span(-3, 3, 300); const n = span(0, 24, 24); let u = k;
      return [
        { title: T('Kurva dan garis singgung pertama', 'The curve and the first tangent'), x, xName: 'x', range: [-10, 10], series: [{ name: T('f(x)'), y: x.map((v) => clip(f(v), 10)) }, { name: T('garis singgung di x₀', 'tangent at x₀'), y: x.map((v) => clip(f(k) + slope * (v - k), 10)) }] },
        { title: T('Iterasinya; akarnya −1.769', 'The iterations; the root is −1.769'), x: n, xName: 'n', range: [-5, 5], series: [{ name: T('xₙ'), y: n.map(() => { const now = u; u -= f(u) / (3 * u * u - 2); return clip(now, 5); }), stem: true }] },
      ];
    },
  },
  'ka-riemann': {
    param: { label: T('Banyak potongan n', 'Number of slices n'), min: 1, max: 40, step: 1, value: 4 },
    make: (n) => {
      const x = span(0, 2, 600); const at = (shift) => x.map((u) => ((2 * (min(floor((u * n) / 2 + 1e-9), n - 1) + shift)) / n) ** 2);
      const sum = (m, shift) => Array.from({ length: m }, (_, i) => (2 / m) * ((2 * (i + shift)) / m) ** 2).reduce((a, b) => a + b); const m = span(1, 40, 39);
      return [
        { title: T('Persegi panjang di bawah x²', 'Rectangles under x²'), x, xName: 'x', range: [0, 4.2], series: [{ name: T('x²'), y: x.map((u) => u * u) }, { name: T('kiri', 'left'), y: at(0) }, { name: T('kanan', 'right'), y: at(1) }, { name: T('tengah', 'midpoint'), y: at(0.5) }] },
        { title: T(`Jumlahnya: kiri ${sum(n, 0).toFixed(3)}, tengah ${sum(n, 0.5).toFixed(3)}, kanan ${sum(n, 1).toFixed(3)}; tepatnya 2.667`, `The sums: left ${sum(n, 0).toFixed(3)}, midpoint ${sum(n, 0.5).toFixed(3)}, right ${sum(n, 1).toFixed(3)}; exactly 2.667`), x: m, xName: 'n', range: [0, 8.2], series: [{ name: T('tepat', 'exact'), y: m.map(() => 8 / 3) }, { name: T('kiri', 'left'), y: m.map((v) => sum(v, 0)) }, { name: T('kanan', 'right'), y: m.map((v) => sum(v, 1)) }, { name: T('tengah', 'midpoint'), y: m.map((v) => sum(v, 0.5)) }] },
      ];
    },
  },
  'ka-polar': {
    param: { label: T('Nilai a', 'Value of a'), min: 0, max: 1.6, step: 0.05, value: 1 },
    make: (a) => {
      const t = span(0, 2 * PI, 360); const r = t.map((u) => 1 + a * cos(u));
      return [
        { title: T('Bentuk kurvanya (y terhadap x)', 'The shape of the curve (y against x)'), x: t.map((u, i) => r[i] * cos(u)), xName: 'x', range: [-2.1, 2.1], equal: 0.8, series: [{ name: T('r = 1 + a cos θ'), y: t.map((u, i) => r[i] * sin(u)) }] },
        { title: T('Jari-jarinya; r negatif membuat lingkaran kecil di dalam', 'The radius; negative r makes the small inner loop'), x: t.map((u) => (180 * u) / PI), xName: 'θ (°)', range: [-0.8, 2.8], series: [{ name: T('r(θ)'), y: r }] },
      ];
    },
  },
  'ka-taylor': {
    param: { label: T('Banyak suku', 'Number of terms'), min: 1, max: 10, step: 1, value: 3 },
    make: (n) => {
      const x = span(0, 12, 480); const v = span(-0.95, 2, 295);
      const wave = (u) => { let [s, c] = [0, u]; for (let k = 0; k < n; k++) { s += c; c *= (-u * u) / ((2 * k + 2) * (2 * k + 3)); } return s; };
      const ln = (u) => { let s = 0; for (let k = 1; k <= n; k++) s -= (-u) ** k / k; return s; };
      return [
        { title: T('sin x: tiap suku menambah jangkauannya', 'sin x: every term extends its reach'), x, xName: 'x', range: [-2, 2], series: [{ name: T('sin x'), y: x.map(sin) }, { name: T('polinom', 'polynomial'), y: x.map((u) => clip(wave(u), 2)) }] },
        { title: T('ln(1 + x): setelah x = 1 makin banyak suku makin buruk', 'ln(1 + x): past x = 1 more terms make it worse'), x: v, xName: 'x', range: [-3, 3], series: [{ name: T('ln(1 + x)'), y: v.map((u) => log(1 + u)) }, { name: T('polinom', 'polynomial'), y: v.map((u) => clip(ln(u), 3)) }] },
      ];
    },
  },
  'mv-trokoid': {
    param: { label: T('Jarak dari poros a', 'Distance from the axle a'), min: 0, max: 1.6, step: 0.05, value: 1 },
    make: (a) => {
      const t = span(0, 4 * PI, 400);
      return [{ title: T('Jejak titik itu (y terhadap x)', 'The path of the point (y against x)'), x: t.map((u) => u - a * sin(u)), xName: 'x', range: [-0.7, 2.7], equal: 2 * PI, series: [{ name: T('jejaknya', 'its path'), y: t.map((u) => 1 - a * cos(u)) }] }];
    },
  },
  'mv-hessian': {
    param: { label: 'a', min: 0, max: 4, step: 0.1, value: 1 },
    make: (a) => { const x = span(0, 360, 180); return [{ title: T('Nilai di lingkaran satuan', 'Value on the unit circle'), x, xName: 'θ (°)', range: [-1.1, 3.1], series: [{ name: T('x² + axy + y²'), y: x.map((d) => 1 + (a / 2) * sin((d * PI) / 90)) }] }]; },
  },
  'mv-lagrange': {
    param: { label: T('Tinggi kontur c', 'Contour level c'), min: 1, max: 12, step: 0.25, value: 4 },
    make: (c) => {
      const x = span(0, 10, 400);
      return [{ title: c < 8 ? T('Dua titik potong: masih bisa naik', 'Two crossings: it can still go up') : c > 8 ? T('Nggak bersentuhan: c terlalu tinggi', 'No contact: c is too high') : T('Bersinggungan di (4, 2)', 'Touching at (4, 2)'), x, xName: 'x', range: [0, 6], series: [
        { name: T('x + 2y = 8'), y: x.map((u) => (u <= 8 ? (8 - u) / 2 : null)) }, { name: T(`xy = ${c}`), y: x.map((u) => (c / u <= 6 ? c / u : null)) },
      ] }];
    },
  },
  'mv-pusaran': {
    param: { label: T('Pangkat p', 'Power p'), min: -2, max: 2, step: 0.25, value: -1 },
    make: (p) => {
      const r = span(0.3, 2, 170);
      return [{ title: T('Di jarak r dari pusat', 'At distance r from the centre'), x: r, xName: 'r', range: [-4, 8], series: [
        { name: T('laju air', 'speed of the water'), y: r.map((u) => clip(u ** p, 8)) }, { name: T('curl'), y: r.map((u) => { const v = (p + 1) * u ** (p - 1); return v < -4 || v > 8 ? null : v; }) },
      ] }];
    },
  },
  'la-garis': {
    param: { label: T('Kemiringan D', 'Slope D'), min: 0, max: 2.4, step: 0.1, value: 0.6 },
    make: (k) => {
      const x = span(-0.5, 4.5, 500); const at = (f) => x.map((u) => { const n = Math.round(u); return abs(u - n) < 1e-6 && n >= 0 && n <= 4 ? f(n) : null; });
      const line = (t) => 3 + k * (t - 2); // the best line of any slope passes through the mean point (2, 3)
      const loss = (d) => DATA.reduce((s, b, t) => s + (b - 3 - d * (t - 2)) ** 2, 0); const d = span(0, 2.4, 240);
      return [
        { title: T('Data dan garisnya', 'The data and the line'), x, series: [{ name: T('data'), y: at((t) => DATA[t]), stem: true }, { name: T('garis', 'line'), y: x.map(line) }] },
        { title: T('Galat tiap titik', 'Error at each point'), x, range: [-2.6, 2.6], series: [{ name: T('data − garis', 'data − line'), y: at((t) => DATA[t] - line(t)), stem: true }] },
        { title: T('Jumlah kuadrat galat', 'Sum of squared errors'), x: d, xName: 'D', range: [0, 17], series: [{ name: T('jumlah kuadrat', 'sum of squares'), y: d.map(loss) }, { name: T('garis sekarang', 'current line'), y: d.map((v) => (abs(v - k) < 0.004 ? loss(k) : null)), stem: true }] },
      ];
    },
  },
  'la-mesin': {
    param: { label: T('Peluang selesai diperbaiki per hari', 'Chance of repair per day'), min: 0.05, max: 1, step: 0.05, value: 0.5, show: (k) => `${Math.round(100 * k)}%` },
    make: (k) => {
      const x = span(0, 30, 30); let u = [1, 0, 0]; const days = x.map(() => { const now = u; const [g, d, b] = u; u = [0.9 * g + k * b, 0.1 * g + 0.7 * d, 0.3 * d + (1 - k) * b]; return now; });
      return [{ title: T('Peluang tiap keadaan', 'Probability of each state'), x, xName: 'k', range: [0, 1], series: [T('baik', 'good'), T('aus', 'worn'), T('rusak', 'broken')].map((name, i) => ({ name, y: days.map((v) => v[i]) })) }];
    },
  },
  'la-iterasi': {
    param: { label: T('Bilangan kondisi κ', 'Condition number κ'), min: 0.5, max: 4, step: 0.1, value: 2, show: (k) => String(Number((10 ** k).toPrecision(2))) },
    make: (e) => {
      const k = 10 ** e; const x = span(0, 200, 200);
      return [{ title: T('log₁₀ dari batas galat relatif', 'log₁₀ of the relative error bound'), x, xName: 'k', range: [-12, 0.5], series: [
        { name: T('turunan paling curam', 'steepest descent'), y: x.map((n) => { const v = n * log10((k - 1) / (k + 1)); return v < -12 ? null : v; }) },
        { name: T('gradien konjugat', 'conjugate gradients'), y: x.map((n) => { const v = log10(2) + n * log10((sqrt(k) - 1) / (sqrt(k) + 1)); return v < -12 ? null : v; }) },
      ] }];
    },
  },
  'py-urut': {
    param: { label: T('Banyaknya data sampai', 'Items up to'), min: 8, max: 200, step: 8, value: 24 },
    make: (N) => { const x = Array.from({ length: N }, (_, i) => i + 1); return [{ title: T('Perbandingan', 'Comparisons'), x, xName: 'n', series: [{ name: 'insertion', y: x.map((n) => (n * (n - 1)) / 4) }, { name: 'merge', y: x.map((n) => { const k = Math.ceil(Math.log2(n)); return n * k - 2 ** k + 1; }) }] }]; },
  },
  'py-euler': {
    param: { label: T('Langkah h/RC', 'Step h/RC'), min: 0.1, max: 2.2, step: 0.1, value: 1.5 },
    make: (h) => {
      const x = span(0, 8, 400); const path = (G) => x.map((t) => { const k = floor(t / h + 1e-9); const w = t / h - k; const y = G ** k * (1 - w + w * G); return clip(y, 2.2); });
      return [{ title: 'v / V₀', x, xName: 't/RC', range: [-2.2, 2.2], series: [{ name: T('sebenarnya', 'exact'), y: x.map((t) => Math.exp(-t)) }, { name: T('Euler maju', 'forward Euler'), y: path(1 - h) }, { name: T('Euler mundur', 'backward Euler'), y: path(1 / (1 + h)) }] }];
    },
  },
  'py-galat': {
    param: { label: 'x', min: 0.4, max: 1.4, step: 0.1, value: 1 },
    make: (a) => {
      const x = span(0.5, 15.5, 150); const size = (e) => log10(Math.max(abs(e), 1e-16));
      return [{ title: T('log₁₀ galat', 'log₁₀ of the error'), x, xName: '−log₁₀ h', range: [-16, 1], series: [{ name: T('maju', 'forward'), y: x.map((k) => { const h = 10 ** -k; return size((sin(a + h) - sin(a)) / h - cos(a)); }) }, { name: T('tengah', 'central'), y: x.map((k) => { const h = 10 ** -k; return size((sin(a + h) - sin(a - h)) / (2 * h) - cos(a)); }) }] }];
    },
  },
};

/** Front page: the unit circle under [[2.5, 0.75], [0.75, 1.1]], and each unit eigenvector with its image. */
const E = [[2.5, 0.75], [0.75, 1.1]];
const times = ([x, y]) => E.map(([a, b]) => a * x + b * y);
const lean = Math.atan2(2 * E[0][1], E[0][0] - E[1][1]) / 2;
export const ELLIPSE = {
  curve: span(0, 2 * PI, 120).map((a) => times([cos(a), sin(a)])),
  eigen: [lean, lean + PI / 2].map((a) => { const v = [cos(a), sin(a)]; return [v, times(v)]; }),
};
