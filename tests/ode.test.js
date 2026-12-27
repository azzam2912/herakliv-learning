// The differential equations lessons of the mathematics track: every exam and practice answer is worked out again, mostly by stepping
// the original equation through time with RK4 (a hand-made one here, not the lesson's formula).
import test from 'node:test';
import assert from 'node:assert/strict';
import { ODE_EXAM_TOPICS } from '../src/data/math/exams-pd.js';
import { MATH_LESSONS } from '../src/data/math/lessons.js';
import { ODE_PROBLEMS } from '../src/data/math/problems-pd.js';
import { checkExams, checkProblems } from './track.js';

const { PI, abs, cbrt, cos, exp, hypot, log, max, min, round, sign, sin, sqrt } = Math;
const D = PI / 180;

const range = (n) => Array.from({ length: n }, (_, i) => i);
const total = (xs) => xs.reduce((a, b) => a + b, 0);
const area = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
const wide = (f, u = 40, n = 40000) => area((t) => f(exp(t)) * exp(t), -u, u, n); // 0 to infinity, with x = e^u
const root = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
const whole = (x, tol = 1e-6) => { assert.ok(abs(x - round(x)) < tol, `${x}`); return round(x); };
const step = (f, t, y, h) => { const plus = (k, c) => y.map((v, i) => v + c * k[i]); const a = f(t, y); const b = f(t + h / 2, plus(a, h / 2)); const c = f(t + h / 2, plus(b, h / 2)); const d = f(t + h, plus(c, h)); return y.map((v, i) => v + (h / 6) * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); };
/** State at time b of y' = f(t, y), y(a) = y0. Numbers or arrays. */
const solve = (f, y0, a, b, n = 4000) => { const one = !Array.isArray(y0); const g = one ? (t, [y]) => [f(t, y)] : f; let y = one ? [y0] : y0; const h = (b - a) / n; for (let i = 0; i < n; i++) y = step(g, a + i * h, y, h); return one ? y[0] : y; };
/** First time that until(t, state) turns true, to within a small step. */
const when = (f, y0, until, h = 1e-3, end = 1e6) => { let [t, y] = [0, [].concat(y0)]; while (!until(t, y)) { assert.ok(t < end); y = step(f, t, y, h); t += h; } return t - h / 2; };
const path = (f, y0, end, n = 20000) => { const h = end / n; let y = [].concat(y0); const all = [y]; for (let i = 0; i < n; i++) all.push((y = step(f, i * h, y, h))); return all; };
/** Steady amplitude of m x'' + c x' + k x = F cos wt, from the two real equations for A cos wt + B sin wt. */
const steady = (m, c, k, F, w) => { const [p, q] = [k - m * w * w, c * w]; const det = p * p + q * q; return [(F * p) / det, (F * q) / det]; };
const series = (term, n = 30) => total(range(n).map(term));
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
/** e^(At) by scaling, a Taylor series and squaring. */
const mul = (A, B) => A.map((r) => B[0].map((_, j) => total(r.map((v, k) => v * B[k][j]))));
const expm = (A, t) => { const n = A.length; const I = range(n).map((i) => range(n).map((j) => +(i === j))); const S = A.map((r) => r.map((v) => (v * t) / 1024)); let [E, P] = [I, I]; for (let k = 1; k < 12; k++) { P = mul(P, S).map((r) => r.map((v) => v / k)); E = E.map((r, i) => r.map((v, j) => v + P[i][j])); } for (let i = 0; i < 10; i++) E = mul(E, E); return E; };
const jacobian = (f, x, h = 1e-5) => { const cols = x.map((_, j) => { const at = (s) => f(x.map((v, i) => v + (i === j ? s * h : 0))); const [p, m] = [at(1), at(-1)]; return p.map((v, i) => (v - m[i]) / (2 * h)); }); return x.map((_, i) => cols.map((c) => c[i])); };
const square = (t) => (sin(t) >= 0 ? 1 : -1);
const lake = (h) => (t, [y]) => [0.8 * y * (1 - y / 500) - h];
const drain = (t, y) => 60 - (5 * y) / (200 - 2 * t);
const vdp = (m) => (t, [x, v]) => [v, m * (4 - x * x) * v - x];
const three = (t, [f, g, h]) => [2 * f * f * g * h + 1 / (g * h), f * g * g * h + 4 / (f * h), 3 * f * g * h * h + 1 / (f * g)];
const slow = (x, f) => (x * x - f * f) / (x * x * (f * f + 1));
/** Best T for the 2023 problem with n restarts, by trying shapes instead of trusting the corner argument. */
const restart = (n) => { let best = Infinity; const rest = (used) => sqrt(max(0, 4045 - used) / (n + 1)); const tries = n ? range(n).flatMap((k) => [1, 1.1, 1.5, 3, 8].map((s) => range(n).map((i) => (i === k ? s : 1)))) : [[]]; for (const s of tries) best = min(best, total(s) + rest(total(s.map((v, k) => (k + 1) * v * v)))); return best; };

const SECOND = {
  'pd-x-arah': [
    () => whole(solve((x, y) => y - x * x, 2, 0, 1)), () => solve((x, y) => y - x * x, 1, 0, 2), () => whole(root((c) => -solve((x, y) => 3 * cbrt(y) ** 2, 1e-12, c, 5, 40000) + 8, 2, 4), 2e-3),
    () => { let [x, u, h] = [0, 1, 1e-4]; while (u > 0) { u = step((s, [v]) => [-(1 + v * v)], x, [u], h)[0]; x += h; } return x - h / 2; }, () => 1e-4 * solve((t, y) => 3 * y, 1, 0, 2),
    () => { let p = [1]; for (let i = 0; i < 3; i++) p = [1, ...p.map((c, k) => c / (k + 1))]; return total(p); },
  ],
  'pd-x-numerik': [
    () => { let y = 1; for (const t of [0, 0.25]) y += 0.25 * -2 * t * y; return y; }, () => 1 + 0.5 * (-2 * 0.25 * (1 + 0.25 * 0)), () => abs(step((t, [y]) => [-2 * t * y], 0, [1], 0.5)[0] - solve((t, y) => -2 * t * y, 1, 0, 0.5)),
    () => root((h) => abs(step((t, [y]) => [-400 * y], 0, [1], h)[0]) - 1, 0.004, 0.02), () => { const err = (n) => abs(solve((t, y) => -y, 1, 0, 1, n) - exp(-1)); return round(log(err(10) / err(20)) / log(2)); },
    () => { const x = [1, 0.5]; while (x.length < 13) x.push(x.at(-1) - x.at(-2)); const turn = x.findIndex((v, i) => i > 1 && abs(v - 1) < 1e-9 && abs(x[i + 1] - 0.5) < 1e-9); return (2 * PI) / turn; },
  ],
  'pd-x-linear': [
    () => solve(drain, 0, 0, 50), () => root((t) => -drain(t, solve(drain, 0, 0, t, 2000)), 10, 90), () => whole(4 * solve((t, y) => 4 * t - (2 * y) / t, 2, 1, 2)) / 4,
    () => { const k = root((c) => -solve((t, y) => -c * (y - 21), 30, 0, 1, 200) + 28, 0.01, 2); return when((t, [y]) => [-k * (y - 21)], 37, (t, [y]) => y <= 30); }, () => whole(solve((t, y) => 2 * y - 10 * cos(t), 0, 20, 0, 20000)),
  ],
  'pd-x-fasor': [
    () => { let best = 0; for (let t = 0; t < 2 * PI; t += 1e-4) if (8 * cos(t) + 15 * sin(t) > 8 * cos(best) + 15 * sin(best)) best = t; return best; }, () => max(...path((t, [y]) => [13 * cos(2 * t) - 3 * y], 0, 20).slice(10000).map(([y]) => y)),
    () => area((t) => exp(-2 * t) * cos(3 * t), 0, 20, 100000), () => series((k) => 1 / fact(4 * k), 6), () => { const s = (t) => total(range(5).map((k) => cos(t - 30 * D * k))); return hypot(s(0), s(PI / 2)); },
  ],
  'pd-x-otonom': [
    () => whole(max(...range(501).map((y) => lake(0)(0, [y])[0]))), () => whole(solve((t, y) => lake(64)(t, [y])[0], 250, 0, 80)), () => when(lake(64), 250, (t, [y]) => y >= 370), () => when(lake(125), 500, (t, [y]) => y <= 0), () => when((t, [v]) => [9.8 * (1 - (v * v) / 25)], 50, (t, [v]) => v <= 6, 1e-4),
  ],
  'pd-x-homogen': [
    () => whole(root((c) => { const y = min(...path((t, [x, v]) => [v, -(30000 * x + c * v) / 300], [1, 0], 20, 4000).map(([x]) => x)); return y < -1e-9 ? -1 : 1; }, 3000, 9000) / 6000, 3e-2) * 6000, () => -min(...path((t, [x, v]) => [v, -(30000 * x + 3600 * v) / 300], [5, 0], 2).map(([x]) => x)),
    () => solve((t, [y, v]) => [v, -5 * v - 6 * y], [1, 0], 0, 1)[0], () => whole(2 * root((t) => -solve((s, [y, v]) => [v, -2 * v - y], [1, -3], 0, t, 400)[0], 0.1, 1)) / 2, () => whole(solve((t, [y, v]) => [v, (2 * t * v - 2 * y) / t ** 2], [1, 4], 1, 2)[0]),
  ],
  'pd-x-resonansi': [
    () => max(...path((t, [x, v]) => [v, 10 * cos(10 * t) - 2 * v - 100 * x], [0, 0], 20).slice(15000).map(([x]) => x)), () => { let [best, at] = [0, 0]; for (let w = 9; w < 11; w += 1e-4) { const a = hypot(...steady(2, 4, 200, 20, w)); if (a > best) [best, at] = [a, w]; } return at; },
    () => { const [A, B] = steady(2, 4, 200, 20, 12); let best = 0; for (let t = 0; t < 360; t += 0.01) if (A * cos(t * D) + B * sin(t * D) > A * cos(best * D) + B * sin(best * D)) best = t; return best; }, () => solve((t, [y, v]) => [v, cos(2 * t) - 4 * y], [0, 0], 0, (9 * PI) / 4)[0],
    () => { const k = root((s) => { const [a, b, c] = [900 + s - 2500, -s, s - 0.4 * 2500]; return c / (a * c - b * b); }, 900, 1100); return whole(k, 1e-4); }, // displacement of a 1 kg machine on 900 N/m vanishes
  ],
  'pd-x-deret': [
    () => { const x = (n) => abs((area((t) => square(t) * sin(n * t), 0, 2 * PI) / PI) / (24 - n * n)); return max(...range(20).map((n) => x(n + 1))); }, // direct integration of the square wave
    () => { const n = 40; let u = [0, ...Array(n - 1).fill(100), 0]; const dt = 1; let t = 0; while (u[n / 2] > 10) { u = u.map((v, i) => (i && i < n ? v + dt * 1e-4 * n * n * (u[i + 1] - 2 * v + u[i - 1]) : 0)); t += dt; } return t; },
    () => { const rate = (L) => -(sin(PI / 2 + 1e-3 / L) - 2 + sin(PI / 2 - 1e-3 / L)) * 1e6; return whole(rate(0.5) / rate(1), 1e-3); }, () => area((t) => abs(sin(t)) * cos(2 * t), -PI, PI) / PI, () => series((k) => (-1) ** k / (2 * k + 1) ** 3, 2000),
    () => { const b = (n) => abs(area((x) => (x < PI / 5 ? 4 * x : PI - x) * sin(n * x), 0, PI)); return range(10).map((n) => n + 1).find((n) => b(n) < 1e-6); },
  ],
  'pd-x-impuls': [
    () => whole(area((t) => 1e4 * (t * t + 3 * t), 1 - 0.5e-4, 1 + 0.5e-4, 100)), () => { const e = 1e-3; const s = solve((t, [x, v]) => [v, 2 / e - 25 * x], [0, 0], 0, e); return hypot(s[0], s[1] / 5); }, () => { let y = 0; for (let i = 0; i < 50; i++) y = solve((t, u) => -0.15 * u, y + 200, 0, 6, 60); return y; },
    () => { const peaks = []; let y = 0; for (let i = 0; i < 60; i++) { peaks.push((y += 200)); y *= exp(-0.9); } return peaks.findIndex((p) => p > 0.9 * peaks.at(-1)) + 1; }, () => hypot(...solve((t, [x, v]) => [v, 1 - x], [0, 0], 0, 1)),
    () => { const s = solve((t, [x, v]) => [v, -4 * x], [0, 1], 0, PI / 3); return hypot(s[0], (s[1] + 1) / 2); },
  ],
  'pd-x-konvolusi': [
    () => area((s) => (2 - s) ** 2 * s ** 3, 0, 2), () => { const p = path((t, [a, b]) => [-0.5 * a, 0.5 * a - 0.2 * b], [1, 0], 10); return p.reduce((m, [, b], i) => (b > p[m][1] ? i : m), 0) * 5e-4; }, () => max(...path((t, [a, b]) => [-0.5 * a, 0.5 * a - 0.2 * b], [1, 0], 10).map(([, b]) => b)),
    () => solve((t, [y, v]) => [v, sign(sin(2 * (PI - t))) - 4 * y], [0, 0], 0, PI, 20000)[0], () => 1 / area((v) => 2 * (1 - v * v) ** 1.5, 0, 1), // y = c t^(3/2) and s = 1 - v²
  ],
  'pd-x-laplace': [
    () => { const f = (t) => solve((s, [y, v]) => [v, -4 * v - 3 * y], [1, 3], 0, t, 400)[0]; for (const s of [1, 2]) assert.ok(abs(area((t) => f(t) * exp(-s * t), 0, 15, 1500) - (s + 7) / ((s + 1) * (s + 3))) < 1e-3); return f(0.5); }, // y(0) = 1, y'(0) = 3
    () => solve((t, y) => 6 - 2 * y, 0, 1, 2), () => { let y = (t) => t; const n = 200; let v = range(n + 1).map((i) => i / n); for (let k = 0; k < 12; k++) v = v.map((_, i) => i / n + total(range(i).map((j) => (((i - j) / n) * v[j] + ((i - j - 1) / n) * v[j + 1]) / 2 / n))); return y(v[n]); },
    () => wide((t) => (exp(-2 * t) - exp(-5 * t)) / t), () => area((t) => t * exp(-3 * t) * sin(t), 0, 20, 100000), () => solve((t, [y, v]) => [v, 4 - 2 * v - 8 * y], [0, 0], 0, 30)[0],
  ],
  'pd-x-matriks': [
    () => solve((t, [x, y]) => [-3 * x + y, x - 3 * y], [2, 0], 0, 0.5)[0], () => { const [[a, b], [c, d]] = expm([[-3, 1], [1, -3]], 0.5); return a * d - b * c; }, () => expm([[-1, 1], [0, -1]], 2)[0][1],
    () => { const pair = (t, [x, v, y, w]) => [v, -4 * x - 0.25 * (x - y), w, -4 * y - 0.25 * (y - x)]; const rate = (s) => PI / 2 / when(pair, [1, 0, s, 0], (t, [x]) => x <= 0, 1e-5); return PI / (rate(-1) - rate(1)); }, // both modes timed on their own
    () => max(...path((t, [x, y]) => [-2 * x + 30 * y, -3 * y], [0, 1], 3).map(([x]) => x)), () => whole(root((a) => log(hypot(...expm([[a, 2], [-3, -1]], 60).flat())) - log(hypot(...expm([[a, 2], [-3, -1]], 30).flat())), 0, 3), 0.05),
  ],
  'pd-x-nonlinear': [
    () => whole(solve((t, [x, y]) => [x * (4 - x - y), y * (x - 2)], [1, 1], 0, 40)[1]), () => { const [[a, b], [c, d]] = jacobian(([x, y]) => [x * (4 - x - y), y * (x - 2)], [2, 2]); return sqrt(a * d - b * c - ((a + d) / 2) ** 2); },
    () => { const f = (t, [x, y]) => [x * (0.5 - 0.02 * y), y * (-0.6 + 0.01 * x), x]; let [s, t, turns, at] = [[90, 25, 0], 0, 0, []]; while (turns < 2) { const n = step(f, t, s, 0.002); if (s[1] < 25 && n[1] >= 25) { turns++; at.push([t, n[2]]); } s = n; t += 0.002; } return (at[1][1] - at[0][1]) / (at[1][0] - at[0][0]); },
    () => (4 * when((t, [a, v]) => [v, -sin(a)], [120 * D, 0], (t, [a]) => a <= 0, 1e-4)) / (2 * PI), () => max(...path((t, [a, v]) => [v, -sin(a)], [0, 1.5], 10).map(([a]) => a)) / D,
    () => whole(max(...path(vdp(0.01), [3, 0], 200, 40000).slice(38000).map(([x]) => x)), 5e-3),
  ],
  'pd-o-tiga-fungsi': [
    () => { const [a, b, c] = three(0, [1, 1, 1]); return a + b + c; }, () => solve(three, [1, 1, 1], 0, PI / 72).reduce((p, v) => p * v, 1), () => { let [t, s] = [0, [1, 1, 1]]; while (s.reduce((p, v) => p * v, 1) < 1e6) { const h = 1e-3 / s.reduce((p, v) => p * v, 1); s = step(three, t, s, h); t += h; } return t; }, () => solve(three, [1, 1, 1], 0, PI / 72)[0],
  ],
  'pd-o-tumbuh': [
    () => slow(2, 1), () => { const fall = 10 - min(...range(400).map((i) => solve(slow, 10, 2, 2 + (i + 1) / 20, 400))); assert.ok(fall > 0.3 && fall < 0.5); return area((s) => 1, 0, 1 / 2, 10); },
    () => { let m = Infinity; for (let f = -3; f <= 3; f += 0.01) for (const x of [3 * sqrt(2), 6, 20]) m = min(m, slow(x, f)); return round(m * 1e6) / 1e6; },
    () => { const at = (x) => { let y = 1; let u = 0.01; const end = log(x); const n = 40000; const h = (end - u) / n; for (let i = 0; i < n; i++) y = step((s, [v]) => [exp(s) * slow(exp(s), v)], u + i * h, [y], h)[0]; return y ** 3 / x; }; return whole(at(1e12), 1e-2); },
  ],
  'pd-o-lima-nol': [
    () => { const p = (s) => 1 + 6 * s + 12 * s * s + 8 * s ** 3; return round(root(p, -3, 2) * 1e4) / 1e4; }, () => { const g = (x) => exp(x / 2) * sin(x); const h = 1e-2; const third = (g(2 * h) - 2 * g(h) + 2 * g(-h) - g(-2 * h)) / (2 * h ** 3); return whole((6 - 8) / third, 3e-3); }, // f = sin x at 0
    () => { const F = (x) => x * (x * x - 1) * (x * x - 4); const h = 1e-2; const [a, b, c] = [(F(h) - F(-h)) / (2 * h), (F(h) + F(-h)) / h ** 2, (F(2 * h) - 2 * F(h) + 2 * F(-h) - F(-2 * h)) / (2 * h ** 3)]; return whole(6 * a + 12 * b + 8 * c, 0.05); }, () => { let zeros = 9; for (let i = 0; i < 5; i++) zeros -= 1; return zeros; },
  ],
  'pd-o-mulai-lagi': [() => solve((t, [y, v]) => [v, 3], [0, 0], 0, 3)[0], () => 2 * (2023 - 0.5), () => restart(0), () => restart(1), () => whole(min(...range(30).map(restart)))],
  'pd-o-tolak': [
    () => solve((t, [x, v]) => [v, x / 4], [4, 0], 0, 3)[0], () => whole(root((v) => solve((t, [x, w]) => [w, x / 4], [-4, v], 0, 40)[0], 0, 5)), () => solve((t, [x, v]) => [v, x / 4], [4, 0], 0, 4)[0] - solve((t, [x, v]) => [v, x / 4], [0, 2], 0, 4)[0],
    () => when((t, [x, v]) => [v, x / 4], [4, 0], (t, [x]) => x >= 12), () => min(...path((t, [x, v]) => [v, x / 4], [4, -1.5], 6).map(([x]) => x)),
  ],
};
checkExams({ lessons: MATH_LESSONS, topics: ODE_EXAM_TOPICS, second: SECOND });

const AGAIN = {
  'pd-l-medan': ({ a, b, c, p }) => solve((x, y) => a * x - b * y, c, 0, p, 400),
  'pd-l-tengah': ({ a, b, c, h }) => { const R = 1 + a * h + (a * h) ** 2 / 2; const push = (t) => b * h * (t + h / 2 + (a * h * t) / 2); return R * (R * c + push(0)) + push(h); },
  'pd-l-tangki': ({ V0, c, inn, out, t }) => solve((s, y) => c * inn - (out * y) / (V0 + (inn - out) * s), 0, 0, t, 800),
  'pd-l-fasor': ({ k, w, A, B }) => { const y = (t0) => solve((t, u) => A * cos(w * t) + B * sin(w * t) - k * u, 0, 0, t0, 4000); return hypot(y(15), y(15 + PI / (2 * w))); },
  'pd-l-panen': ({ K, r, h, y0, t }) => solve((s, y) => r * y * (1 - y / K) - h, y0, 0, t, 400),
  'pd-l-redam': ({ a, b, y0, v0, t }) => solve((s, [y, v]) => [v, -2 * a * v - (a * a + b * b) * y], [y0, v0], 0, t, 400)[0],
  'pd-l-tunak': ({ m, c, k, F, w }) => hypot(...steady(m, c, k, F, w)),
  'pd-l-harmonik': ({ n, c, H, k }) => hypot(...steady(1, c, k, area((t) => H * square(t) * sin(n * t), 0, 2 * PI, 4000) / PI, n)),
  'pd-l-dosis': ({ D: dose, h, tau, n }) => { let y = 0; for (let i = 0; i < n; i++) y = y * exp((-log(2) * tau) / h) + dose; return y; },
  'pd-l-rantai': ({ a, b, c, t }) => solve((s, y) => c * exp(-a * s) - b * y, 0, 0, t, 400),
  'pd-l-tunda': ({ p, q, A, d, t }) => solve((s, [y, v]) => [v, A - (p + q) * v - p * q * y], [0, 0], d, t, 400)[0],
  'pd-l-matriks': ({ a, b, c, d, x0, y0, t }) => { const E = expm([[a, b], [c, d]], t); return E[0][0] * x0 + E[0][1] * y0; },
  'pd-l-dekat': ({ a, b, c, d, e, g, p, q }) => { const J = jacobian(([x, y]) => [x * (a - b * x - c * y), y * (d - e * x - g * y)], [p, q]); let v = [1, -0.7]; const E = expm(J, 1); let s = 0; for (let i = 0; i < 200; i++) { const w = [E[0][0] * v[0] + E[0][1] * v[1], E[1][0] * v[0] + E[1][1] * v[1]]; s = hypot(...w); v = w.map((x) => x / s); } return log(s); },
};
test('differential equations practice answers agree with a second calculation', () => checkProblems({ lessons: MATH_LESSONS, problems: ODE_PROBLEMS, again: AGAIN }));

test('numbers quoted in the differential equations lessons', () => {
  const close = (x, want, tol = 2e-3) => assert.ok(abs(x - want) <= tol * abs(want), `${x} ${want}`);
  { let [x, u, h] = [0, 1, 1e-4]; while (u > 0) { u = step((s, [v]) => [-(s * s * v * v + 1)], x, [u], h)[0]; x += h; } close(x, 0.97); } // y' = x² + y²
  { const e = (n) => { let y = 1; for (let i = 0; i < n; i++) y += (1 / n) * (y + y / (2 * n)); return y; }; close(e(4), 2.69486, 1e-5); close(e(8), 2.71184, 1e-5); close(e(16), 2.71659, 1e-5); }
  close(solve((t, y) => 40 - (2 * y) / (100 + 2 * t), 0, 0, 50), 1500); close(solve((t, y) => y ** 3 - y, 0.5, 0, 1), 1 / sqrt(1 + 3 * exp(2)));
  { const p = path((t, [y]) => [0.25 * (8 * cos((2 * PI * t) / 24) - y)], 0, 240, 24000).slice(21600).map(([y]) => y); const top = p.indexOf(max(...p)); close(p[top], 5.52); close(top / 100, 3.09, 5e-3); }
  close(solve((t, [y, v, w]) => [v, w, y], [1, 0, 0], 0, 1)[0], 1.16806, 1e-5); close(when((t, [y]) => [0.5 * y * (1 - y / 1000)], 100, (t, [y]) => y >= 500), 4.39);
  { const [x, v] = solve((t, [, v]) => [v, 9.8 * (1 - (v / 50) ** 2)], [0, 0], 0, 5); close(x, 106.8); close(v, 37.7); }
  close(solve((t, [y, v]) => [v, -4 * v - 13 * y], [1, 4], 0, 0.7)[0], sqrt(5) * exp(-1.4) * cos(2.1 - 1.107)); close(when((t, [y, v]) => [v, -(40 * v + 40 * y) / 10], [1, 0], (t, [y]) => y <= 0.05), 2.37);
  close(hypot(...steady(1, 2, 10, 1, 3)), 0.164, 3e-3); close(solve((t, [y, v]) => [v, cos(3 * t) - 9 * y], [0, 0], 0, 5)[0], (5 * sin(15)) / 6);
  close((400 / PI) * (exp(-1) - exp(-9) / 3), 46.8); { let y = 0; for (let i = 0; i < 60; i++) y = y * exp(-0.8) + 100; close(y, 181.6); }
  { const p = path((t, [a, b]) => [-0.3 * a, 0.3 * a - 0.1 * b], [1, 0], 12, 12000).map((s) => s[1]); close(max(...p), 0.577); close(p.indexOf(max(...p)) / 1000, 5.49); }
  { const s = solve((t, [y, v]) => [v, 1 - 4 * y], [0, 0], 0, PI); assert.ok(hypot(...s) < 1e-9); } close(solve((t, [y, v]) => [v, exp(-t) - 3 * v - 2 * y], [0, 0], 0, 1)[0], exp(-2));
  { const E = expm([[0, 1], [1, 0]], 1); close(E[0][0], 1.543); close(E[0][1], 1.175); } close(max(...path((t, [x, y]) => [-x + 20 * y, -2 * y], [0, 1], 3).map(([x]) => x)), 5);
  close((4 * when((t, [a, v]) => [v, -sin(a)], [PI / 2, 0], (t, [a]) => a <= 0)) / (2 * PI), 1.18); close(max(...path((t, [x, v]) => [v, 0.05 * (1 - x * x) * v - x], [3, 0], 200).slice(18000).map(([x]) => x)), 2, 5e-3);
  { const r = root((h) => abs(1 - h + h * h / 2 - h ** 3 / 6 + h ** 4 / 24) - 1, 2, 4); close(r, 2.785, 2e-4); assert.equal(Math.ceil(10000 / r), 3591); }
});
