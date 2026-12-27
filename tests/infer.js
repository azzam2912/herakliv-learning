// Second calculations for the inference exams and practice problems, used by signals.test.js: signals are listed or
// run, normal equations solved, recursions iterated, spectra summed and densities integrated.
const { PI, abs, cos, exp, hypot, log, log10, log2, max, min, sin, sqrt } = Math;
const area = (g, a, b, n = 4000) => { const h = (b - a) / n; let s = g(a) + g(b); for (let i = 1; i < n; i++) s += g(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
const cross = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 90; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
const best = (f, a, b) => { for (let i = 0; i < 90; i++) { const [u, v] = [a + (b - a) * 0.382, a + (b - a) * 0.618]; if (f(u) < f(v)) b = v; else a = u; } return (a + b) / 2; };
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const dB = (x) => 10 * log10(x);
/** Solve M x = v by elimination with pivoting. */
const solve = (M, v) => { const A = M.map((row, i) => [...row, v[i]]); const n = v.length; for (let i = 0; i < n; i++) { let p = i; for (let j = i; j < n; j++) if (abs(A[j][i]) > abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; for (let j = 0; j < n; j++) if (j !== i) { const k = A[j][i] / A[i][i]; A[j] = A[j].map((x, c) => x - k * A[i][c]); } } return A.map((row, i) => row[n] / row[i]); };
/** Error of the best linear guess of Y: covariance C of the readings, c with Y. */
const guess = (C, c, power) => { const a = solve(C, c); return { a, mse: power - dot(a, c) }; };
const grid = (n, g) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => g(i, j)));
const auto = (x, m) => x.reduce((s, v, n) => s + v * (x[n + m] ?? 0), 0);
/** Output of y[n] = Σ b x[n-k] + Σ a y[n-1-k] to an impulse. */
const impulse = (b, a, n = 400) => { const y = []; for (let i = 0; i < n; i++) y.push((b[i] ?? 0) + a.reduce((s, v, k) => s + v * (y[i - 1 - k] ?? 0), 0)); return y; };
const share = (g, w) => area(g, 0, w) / area(g, 0, PI);
const signs = (n) => Array.from({ length: 2 ** n }, (_, s) => Array.from({ length: n }, (_, i) => ((s >> i) & 1 ? 1 : -1)));
const around = (x, k) => x.reduce((s, _, i) => { let p = 1; for (let j = 0; j < k; j++) p *= x[(i + j) % x.length]; return s + p; }, 0);
const steady = (a, q, r) => { let p = 5; for (let i = 0; i < 3000; i++) p = a * a * ((p * r) / (p + r)) + q; return p; };
const sensors = (v) => grid(v.length, (i, j) => 4 + (i === j ? v[i] : 0));
const tail = (m, x) => area((t) => exp(-t / m) / m, x, 60 * m, 20000);
/** Chance that the sum of two waiting times of mean m exceeds t. */
const twice = (m, t) => area((u) => (u / m) * exp(-u / m) / m, t, 60 * m, 20000);
const reach = (F, a, b) => cross(F, a, b);
const ar = (rho) => (i, j) => rho ** abs(i - j);
/** Echo pulse and its delayed copy, added sample by sample. */
const ECHO = (() => { const p = [1, 1, 1, -1, 1]; return Array.from({ length: 8 }, (_, n) => (p[n] ?? 0) + 0.5 * (p[n - 3] ?? 0)); })();
const A3 = [[1, 0.3], [0.3, 1]];
const step = (M, x) => M.map((row) => dot(row, x));
const largest = (M) => { let x = [1, 0.4]; let k = 0; for (let i = 0; i < 3000; i++) { x = step(M, x); k = hypot(...x); x = x.map((v) => v / k); } return k; };
/** Small whole-number triples with the same autocorrelation as [6, 5, 1], up to sign. */
const TWINS = (() => { const out = []; for (let a = -8; a <= 8; a++) for (let b = -8; b <= 8; b++) for (let c = -8; c <= 8; c++) if (a > 0 && a * a + b * b + c * c === 62 && a * b + b * c === 35 && a * c === 6) out.push([a, b, c]); return out; })();
const LP = [1, 0.9, 0.7, 0.5];
const order = (p) => guess(grid(p, (i, j) => LP[abs(i - j)]), LP.slice(1, p + 1), 1);
const det = (M) => (M.length === 1 ? M[0][0] : M[0].reduce((s, v, j) => s + (-1) ** j * v * det(M.slice(1).map((r) => r.filter((_, k) => k !== j))), 0));
const allowed = (R) => det(grid(R.length, (i, j) => R[abs(i - j)]));
const SX = (w) => (1.25 + cos(w)) / (1.25 - cos(w));
/** Two-sided Wiener filter with 2k+1 taps, from the normal equations. */
const twoSided = (a, r, k = 60) => { const n = 2 * k + 1; return guess(grid(n, (i, j) => a ** abs(i - j) + (i === j ? r : 0)), Array.from({ length: n }, (_, i) => a ** abs(i - k)), 1); };
const oneSided = (a, r, n = 80) => guess(grid(n, (i, j) => a ** abs(i - j) + (i === j ? r : 0)), Array.from({ length: n }, (_, i) => a ** i), 1);
const above = (x) => area((u) => exp(-(u * u) / 2) / sqrt(2 * PI), x, max(x, 0) + 14, 8000);
const flicker = (pf, pd) => cross((s) => exp(log(pf) / (1 + s)) - pd, 0, 1e5);

export const INFER_SECOND = {
  'in-x-gema': [() => auto([1, 1, 1, -1, 1], 2), () => auto(ECHO, 0), () => auto(ECHO, 3), () => TWINS.length, () => TWINS.find((t) => t[1] !== 5)[1],
    () => 100 * share((w) => 1 / (1.36 - 1.2 * cos(w)), PI / 2)],
  'in-x-bom': [() => largest(A3), () => { let x = [0, 0]; for (let i = 0; i < 40; i++) { x = step(A3, x).map((v, k) => v + (k ? -1 : 1)); const d = (x[0] - x[1]) / 2; x = [d, -d]; } return x[0]; },
    () => { let x = [0.001, 0.001]; let n = 0; while (x[0] <= 1) { x = step(A3, x); n++; } return n; }, () => largest([[0.5, 0.3], [0.3, 1]]),
    () => { // rest after two steps from e1 and e2: solve for g by asking that the second state vanish
      const g2 = cross((g) => { const M = [[-1, 0.3 - g], [0.3, 1]]; return step(M, step(M, [0, 1]))[1]; }, -10, 10); const M = [[-1, 0.3 - g2], [0.3, 1]]; return hypot(...step(M, step(M, [1, 0])), ...step(M, step(M, [0, 1]))) < 1e-9 ? g2 : NaN; },
    () => cross((T) => sin(2 * PI * 50 * T), 0.005, 0.015)],
  'in-x-potong': [() => area(() => 1, 0.2, 1) / area((y) => 1 / y, 0.2, 1),
    () => { const e = (g) => area((y) => area((x) => g(x, y) / y, 0, y, 60), 1e-9, 1, 2000); return (e((x, y) => x * y) - e((x) => x) * 0.5) / (e((x) => x * x) - e((x) => x) ** 2); },
    () => { const a = 6 / 7; const b = 0.5 - a / 4; return area((y) => area((x) => (y - a * x - b) ** 2 / y, 0, y, 60), 1e-9, 1, 2000); },
    () => area((u) => { const x = exp(-u); return x * area((y) => (y - (1 - x) / u) ** 2 / y, x, 1, 200); }, 1e-6, 30, 6000), () => cross((m) => area((y) => 1 / y, 0.2, m) - area((y) => 1 / y, m, 1), 0.2, 1)],
  'in-x-sensor': [() => guess(sensors([1, 2, 4]), [4, 4, 4], 4).mse, () => guess(sensors([1, 2, 4]), [4, 4, 4], 4).a[2], () => guess(sensors([2, 4]), [4, 4], 4).mse,
    () => guess([[5, 4 + sqrt(0.5)], [4 + sqrt(0.5), 6]], [4, 4], 4).mse, () => cross((r) => guess([[5, 4 + r * sqrt(2)], [4 + r * sqrt(2), 6]], [4, 4], 4).a[1], 0, 0.95), () => dot(guess(sensors([1, 4]), [4, 4], 4).a, [3, 5])],
  'in-x-suhu': [() => { let d = 4; for (let i = 0; i < 10; i++) d *= 0.95; return 20 + d; }, () => grid(24, ar(0.95)).flat().reduce((s, v) => s + 4 * v, 0) / 576, () => 576 / grid(24, ar(0.95)).flat().reduce((s, v) => s + v, 0),
    () => cross((N) => 0.01 - (4 / N) * (1 + 2 * (0.95 / 0.05 - (0.95 / 0.05 ** 2) / N)), 1000, 1e5) / 24, () => cross((v) => allowed([1, 0.9, v]), 0, 0.8),
    () => { let [p, s] = [exp(-0.3), 0]; for (let k = 0; k < 40; k++) { s += (-1) ** k * p; p *= 0.3 / (k + 1); } return s; }],
  'in-x-lewat': [() => 3 * auto(impulse([1, 1], [0.5]), 0), () => 3 * auto(impulse([1, 1], [0.5]), 1), () => { let y = 0; for (let i = 0; i < 200; i++) y = 0.5 * y + 4; return y; },
    () => sqrt((1 + auto(impulse([1, 1], [0.5]).slice(1), 0)) / 1e4), () => solve([[2, 1], [1, 2]], [1, -0.5])[1], () => guess([[2, 1], [1, 2]], [1, -0.5], 2).mse],
  'in-x-warna': [() => impulse([1, 0.5], [0.5]).reduce((s, v) => s + v, 0) ** 2, () => area(SX, 0, PI) / PI, () => 100 * share(SX, PI / 2), () => exp(area((w) => log(2.5 - 2 * cos(w)), 0, PI) / PI),
    () => 0.5 * log2(1 / 32 / (area((w) => (1 - cos(w)) ** 2 + sin(w) ** 2, 0, PI / 32) / PI))],
  'in-x-wiener': [() => guess([[2]], [1], 1).mse, () => oneSided(0.9, 1).mse, () => { const { a } = oneSided(0.9, 1); return a[5] / a[4]; }, () => twoSided(0.9, 1).mse,
    () => area((w) => { const S = 0.19 / (1.81 - 1.8 * cos(w)); return S ** 2 / (S + 1); }, 0, PI) / PI, () => best((h) => 4 * (1 - 0.1 * h) ** 2 + 0.01 * h * h, 0, 20)],
  'in-x-kalman': [() => guess([[11]], [10], 10).a[0] * 4, () => dot(guess([[11, 12], [12, 14.4 + 0.5 + 1]], [12, 14.9], 14.9).a, [4, 5]), () => steady(1.2, 0.5, 1), () => { const p = steady(1.2, 0.5, 1); return 1.2 * (1 - p / (p + 1)); },
    () => steady(1.2, 0, 1), () => 100 * cross((p) => 1 - 1.44 * (1 - p), 0, 1)],
  'in-x-lpc': [() => order(2).a[1], () => order(2).a[0], () => order(3).mse, () => 0.5 * log2(1 / order(3).mse), () => cross((v) => -allowed([1, 0.9, 0.7, v]), 0.46, 1) - cross((v) => allowed([1, 0.9, 0.7, v]), -0.5, 0.47),
    () => solve([[1, cos(PI / 5)], [cos(PI / 5), 1]], [cos(PI / 5), cos((2 * PI) / 5)])[0]],
  'in-x-spektrum': [() => 100 / sqrt((30 * 48000) / (48000 / 10)),
    () => { const w = Array.from({ length: 4800 }, (_, i) => 0.5 - 0.5 * cos((2 * PI * i) / 4800)); const c = (auto(w, 2400) / auto(w, 0)) ** 2; const M = 599; return 100 * sqrt((M + 2 * (M - 1) * c) / M ** 2); },
    () => 100 * area((z) => exp(-z), 0, 0.1), () => -log(1 - 0.999 ** (1 / 2048)),
    () => cross((A) => { let [re, im] = [0, 0]; for (let n = 0; n < 4096; n++) { const v = A * cos((2 * PI * 300 * n) / 4096); re += v * cos((2 * PI * 300 * n) / 4096); im += v * sin((2 * PI * 300 * n) / 4096); } return (re * re + im * im) / 4096 + log(1 - 0.999 ** (1 / 2048)); }, 0, 1),
    () => grid(16, (i, j) => 0.9 ** abs(i - j) * (-1) ** (i + j)).flat().reduce((s, v) => s + v, 0) / 16 / Array.from({ length: 801 }, (_, i) => i - 400).reduce((s, m) => s + 0.9 ** abs(m) * (-1) ** m, 0)],
  'in-x-uji': [() => reach((x) => tail(1, x) - 0.05, 0.1, 9), () => 100 * tail(3, reach((x) => tail(1, x) - 0.05, 0.1, 9)), () => area((x) => (exp(-x / 3) / 3) * (1 - exp(-x)), 0, 120, 20000),
    () => 100 * twice(3, reach((t) => twice(1, t) - 0.05, 0.1, 12)), () => area((x) => min(exp(-x), exp(-x / 3) / 3), 0, 120, 60000), () => { const [a, b] = [0.1 * (exp(-4 / 3) / 3), 0.9 * exp(-4)]; return (100 * a) / (a + b); }],
  'in-x-radar': [() => dB(flicker(1e-8, 0.8)), () => dB(flicker(1e-8, 0.8)) - 20 * log10(16) + dB(16), () => cross((r) => 1 / 200 ** 4 - 2 / r ** 4, 100, 400),
    () => cross((a) => log(area((z) => exp(-a * z + 24 * log(24) + 23 * log(z) - 24 * z - Array.from({ length: 23 }, (_, i) => log(i + 1)).reduce((s, v) => s + v, 0)), 1e-6, 6, 4000)) - log(1e-8), 1, 80),
    () => dot([1, -2, 1], solve(grid(3, ar(0.8)), [1, -2, 1])), () => cross((v) => sin((4 * PI * v * 5e-4) / 0.1), 30, 70)],
  'in-x-melingkar': [() => { let n = 4; while (!signs(n).some((x) => around(x, 4) === 0)) n++; return n; }, () => signs(8).filter((x) => around(x, 2) === 0).length, () => signs(12).filter((x) => around(x, 2) === 0).length,
    () => signs(4).filter((x) => [1, 2, 3].every((m) => x.reduce((s, v, i) => s + v * x[(i + m) % 4], 0) === 0)).length, () => { let c = 0; for (let n = 1; n * n < 200; n++) if ((n * n) % 4 === 0) c++; return c; }],
};

export const INFER_AGAIN = {
  'in-l-geser': ({ x, m }) => { const N = 16; let s = 0; for (let k = 0; k < N; k++) { const w = (2 * PI * k) / N; const re = x.reduce((t, v, n) => t + v * cos(w * n), 0); const im = x.reduce((t, v, n) => t + v * sin(w * n), 0); s += (re * re + im * im) * cos(w * m); } return s / N; },
  'in-l-sembunyi': ({ p, q, s }) => solve([[1 - p, -q], [-q, 1 - p]], [1, s])[0],
  'in-l-garis': ({ m, v, g, n, x }) => best((y) => (y - m) ** 2 / v + (x - g * y) ** 2 / n, -100, 200),
  'in-l-gabung': ({ s }) => { const w = solve([...s.map((v, i) => [...s.map((_, j) => (i === j ? v * v : 0)), 1]), [1, 1, 1, 0]], [0, 0, 0, 1]).slice(0, 3); return hypot(...w.map((v, i) => v * s[i])); },
  'in-l-rata': ({ N, a, v }) => grid(N, (i, j) => (v * a ** abs(i - j)) / (N * N)).flat().reduce((s, x) => s + x, 0),
  'in-l-lewat': ({ h, s, m }) => { const H2 = (w) => h.reduce((t, v, n) => t + v * cos(w * n), 0) ** 2 + h.reduce((t, v, n) => t + v * sin(w * n), 0) ** 2; return (s * area((w) => H2(w) * cos(w * m), 0, PI)) / PI; },
  'in-l-warna': ({ a, v, k }) => { let s = v; for (let m = 1; m < 900; m++) s += 2 * v * a ** m * cos((PI * m) / k); return s; },
  'in-l-wiener': ({ a, n }) => twoSided(a, n).mse,
  'in-l-kalman': ({ a, q, n, P, y0, y1 }) => dot(guess([[P + n, a * P], [a * P, a * a * P + q + n]], [a * P, a * a * P + q], 1).a, [y0, y1]),
  'in-l-levinson': ({ u, R2 }) => guess([[1, u], [u, 1]], [u, R2], 1).mse,
  'in-l-rekam': ({ fs, df, e }) => ((fs / df) * (1 / (e / 100) ** 2)) / fs,
  'in-l-uji': ({ pf, s, n, mu }) => { const sd = s / sqrt(n); const t = cross((x) => above(x / sd) - pf / 100, 0, 6 * sd); return 100 * above((t - mu) / sd); },
  'in-l-radar': ({ k, pd }) => dB(flicker(10 ** -k, pd / 100)),
};
