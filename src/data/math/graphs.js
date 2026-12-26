// Plots of the mathematics lessons; format in ../signals/graphs.js.
const { PI, abs, cos, log10, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const DATA = [1, 2, 2, 4, 6]; // measured at t = 0, 1, 2, 3, 4

export const GRAPHS = {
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
};

/** Front page: the unit circle under [[2.5, 0.75], [0.75, 1.1]], and each unit eigenvector with its image. */
const E = [[2.5, 0.75], [0.75, 1.1]];
const times = ([x, y]) => E.map(([a, b]) => a * x + b * y);
const lean = Math.atan2(2 * E[0][1], E[0][0] - E[1][1]) / 2;
export const ELLIPSE = {
  curve: span(0, 2 * PI, 120).map((a) => times([cos(a), sin(a)])),
  eigen: [lean, lean + PI / 2].map((a) => { const v = [cos(a), sin(a)]; return [v, times(v)]; }),
};
