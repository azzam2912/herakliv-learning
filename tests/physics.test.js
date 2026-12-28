// The physics track: lessons are complete, graphs and programs exist and run, and every exam and practice
// answer is worked out again by integrating the motion in time, by searching, or from another law.
import test from 'node:test';
import assert from 'node:assert/strict';
import { PHYSICS_LESSONS } from '../src/data/physics/lessons.js';
import { PHYSICS_PROBLEMS } from '../src/data/physics/problems.js';
import { PHYSICS_EXAM_TOPICS } from '../src/data/physics/exams.js';
import { GRAPHS } from '../src/data/physics/graphs.js';
import { GRAPHS as MATH_GRAPHS } from '../src/data/math/graphs.js';
import { GRAPHS as QUANTUM_GRAPHS } from '../src/data/quantum/graphs.js';
import { GRAPHS as SIGNAL_GRAPHS } from '../src/data/signals/graphs.js';
import { PHYSICS } from '../src/lib/levels.js';
import { checkExams, checkGraphs, checkLessons, checkPrograms, checkProblems } from './track.js';

const { PI, abs, atan, cos, hypot, max, min, sin, sqrt, tan } = Math;
const D = PI / 180;
const g = 9.8;
const TRACK = { lessons: PHYSICS_LESSONS, problems: PHYSICS_PROBLEMS, exams: PHYSICS_EXAM_TOPICS.flatMap((x) => x.items), levels: PHYSICS, graphs: GRAPHS };

test('physics lessons are complete and bilingual', () => checkLessons(TRACK));
test('every graph is used, draws over its whole slider and has at most four lines', () => {
  checkGraphs(TRACK);
  for (const [k, x] of Object.entries(GRAPHS)) {
    assert.ok(!SIGNAL_GRAPHS[k] && !MATH_GRAPHS[k] && !QUANTUM_GRAPHS[k], k);
    for (const v of [x.param.min, x.param.max]) for (const p of x.make(v)) assert.ok(p.series.length <= 4, `${k} at ${v}`);
  }
});
test('the Python programs print what the lessons show', () => checkPrograms(PHYSICS_LESSONS));

const area = (f, a, b, n = 20000) => { const d = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * d); return s * d; };
const zero = (f, a, b) => { const up = f(a) < 0; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if ((f(m) < 0) === up) a = m; else b = m; } return (a + b) / 2; };
/** Where f is largest on [a, b]: a grid, then thirds. */
const best = (f, a, b, n = 400) => { let k = a; for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; if (f(x) > f(k)) k = x; } let [p, q] = [max(a, k - (b - a) / n), min(b, k + (b - a) / n)]; for (let i = 0; i < 80; i++) { const [u, v] = [p + (q - p) / 3, q - (q - p) / 3]; if (f(u) < f(v)) p = u; else q = v; } return (p + q) / 2; };
/** RK4 for y' = f(t, y) from y until stop(t, y) turns true; the last step is cut by bisection. Returns [t, ...y]. */
const follow = (f, y, stop, d = 0.001, most = 1e6) => {
  const add = (v, w, s) => v.map((x, i) => x + s * w[i]);
  const step = (t, v, h) => { const a = f(t, v); const b = f(t + h / 2, add(v, a, h / 2)); const c = f(t + h / 2, add(v, b, h / 2)); const e = f(t + h, add(v, c, h)); return v.map((x, i) => x + (h / 6) * (a[i] + 2 * b[i] + 2 * c[i] + e[i])); };
  let t = 0;
  for (let i = 0; i < most; i++) {
    const next = step(t, y, d);
    if (stop(t + d, next)) { let [p, q] = [0, d]; for (let k = 0; k < 50; k++) { const m = (p + q) / 2; if (stop(t + m, step(t, y, m))) q = m; else p = m; } return [t + q, ...step(t, y, q)]; }
    y = next; t += d;
  }
  throw new Error('never stops');
};
/** Solves a small linear system by elimination. */
const solve = (A, b) => { const m = A.map((r, i) => [...r, b[i]]); const n = b.length; for (let i = 0; i < n; i++) { const p = m.slice(i).reduce((k, r, j) => (abs(r[i]) > abs(m[k][i]) ? i + j : k), i); [m[i], m[p]] = [m[p], m[i]]; for (let j = 0; j < n; j++) if (j !== i) { const s = m[j][i] / m[i][i]; m[j] = m[j].map((x, k) => x - s * m[i][k]); } } return m.map((r, i) => r[n] / r[i]); };
/** Time for a swing of tiny amplitude: accel(θ), a quarter period times four. */
const swing = (accel) => 4 * follow((t, [x, v]) => [v, accel(x)], [1e-3, 0], (t, [x]) => x <= 0)[0];
/** Velocities after a collision on a line with restitution e. */
const hit = (m, v, M, w, e = 1) => solve([[m, M], [-1, 1]], [m * v + M * w, e * (v - w)]);
const heat = (m, v, M, w, e) => { const [a, b] = hit(m, v, M, w, e); return (m * v * v + M * w * w - m * a * a - M * b * b) / 2; };

test('practice answers agree with a second calculation', () => checkProblems({
  ...TRACK, problems: PHYSICS_PROBLEMS.filter((x) => !/^(em|eg)-/.test(x.level)),
  again: {
    'lempar-tebing': ({ v, a, h }) => follow((t, [x, y, p, q]) => [p, q, 0, -g], [0, h, v * cos(a * D), v * sin(a * D)], (t, [, y]) => y <= 0, 0.01)[1],
    'meja-katrol': ({ m, mu, M }) => solve([[m, -1], [M, 1]], [-mu * m * g, M * g])[1],
    // The steepest contact force leans atan(μ) from the normal.
    'tikungan-miring': ({ R, a, mu }) => sqrt(g * R * tan(a * D + atan(mu))),
    'jatuh-udara': ({ u, h }) => follow((t, [y, v]) => [v, g * (1 - (v * v) / (u * u))], [0, 0], (t, [y]) => y >= h, 0.01)[2],
    // The centre of mass lands where the whole shell would have.
    'peluru-pecah': ({ v, a, p, q }) => { const R = follow((t, [x, y, w, z]) => [w, z, 0, -g], [0, 0, v * cos(a * D), v * sin(a * D)], (t, [, y]) => y <= 0, 0.01)[1]; return ((p + q) * R - p * (R / 2)) / q; },
    'roket-tegak': ({ u, m, part, t: T }) => { const rate = (m * part) / 100 / T; return area((t) => (u * rate) / (m - rate * t) - g, 0, T); },
    'pegas-lereng': ({ m, k, x, a, mu }) => follow((t, [s, v]) => [v, (k * max(0, x - s)) / m - g * (sin(a * D) + mu * cos(a * D))], [0, 0], (t, [s, v]) => v <= 0 && t > 0.0002, 0.0001)[1],
    'lembah-potensial': ({ a, b, m }) => { const U = (x) => a / (x * x) - b / x; const x = best((s) => -U(s), a / b, (6 * a) / b); const d = x * 1e-3; return sqrt((U(x + d) - 2 * U(x) + U(x - d)) / (d * d) / m); },
    'panas-tumbukan': ({ m, M, v, w, e }) => heat(m, v, M, w, e),
    'bandul-fisis': ({ L, M, m }) => { let [I, torque] = [m * L * L, m * g * L]; const n = 2000; for (let i = 0; i < n; i++) { const r = ((i + 0.5) * L) / n; I += (M / n) * r * r; torque += (M / n) * g * r; } return swing((x) => (-torque * sin(x)) / I); },
    'tarik-tali': ({ m, v, r, s }) => area((x) => (m * (v * r) ** 2) / x ** 3, s, r),
    'amplitudo-paksa': ({ m, k, b, F, w }) => 100 * hypot(...solve([[k - m * w * w, b * w], [-b * w, k - m * w * w]], [F, 0])),
  },
}));

const up = 25; // m/s, fi-x-lempar
/** Distance along a slope of angle s for launch angle a. */
const onSlope = (a, s) => (2 * up * up * cos(a) * sin(a - s)) / (g * cos(s) ** 2);
const range = (a) => { const v = up * sin(a); return (up * cos(a) * (v + sqrt(v * v + 40 * g))) / g; };
/** Two-body wedge: unknowns A (wedge, to the left), a (block along the slope), N, floor force. */
const wedge = () => { const [s, c] = [sin(35 * D), cos(35 * D)]; return solve([[5, 0, -s, 0], [-2, 2 * c, -s, 0], [0, 2 * s, c, 0], [0, 0, -c, 1]], [0, 0, 2 * g, 5 * g]); };
/** Whether the block slides up a wedge pushed with force F, friction 0.3: solve with friction at its limit pointing down. */
const pushed = (mu) => zero((F) => { const a = F / 7; const N = 2 * (g * cos(35 * D) + a * sin(35 * D)); return 2 * (a * cos(35 * D) - g * sin(35 * D)) - mu * N; }, 0, 300);
const fall = (vt, v0, stop) => follow((t, [y, v]) => [v, g * (1 - (v * abs(v)) / (vt * vt))], [0, v0], stop, 0.0005);
const rocket = () => follow((t, [y, v]) => [v, (2800 * 1200) / (3e5 - 1200 * t) - g], [0, 0], (t) => t >= 200, 0.05);
const U = (x) => x ** 3 - 6 * x * x + 9 * x;
const ball = (v0) => zero((q) => v0 * v0 + 2 * g * 2 * (1 - cos(q)) - g * 2 * cos(q), 0, 1.5) / D;
/** Heavy puck after an elastic hit with centre-of-mass angle q: [deflection, speed]. */
const puck = (q) => { const [x, y] = [3 + cos(q), sin(q)]; return [Math.atan2(y, x), hypot(x, y)]; };
const chain = (m) => { const v = hit(1, 10, m, 0)[1]; return hit(m, v, 16, 0)[1]; };
/** Moment of a rod about a point at distance p from one end, as a sum. */
const rod = (M, L, p) => area((x) => (M / L) * (x - p) ** 2, 0, L);
const driven = (w) => 100 * hypot(...solve([[80 - 0.2 * w * w, 0.4 * w], [-0.4 * w, 80 - 0.2 * w * w]], [1, 0]));
/** The jerking box with stretch e and speed v, from the moment it starts to move until it stops. */
const jerk = (watch) => follow((t, [x, v]) => [v, 25 * (0.196 + 0.1 * t - x) - 0.3 * g], [0, 0], watch, 0.0002);
const stopped = (t, [, v]) => t > 0.01 && v <= 0;
const slide = (() => { // puck in the rolling cylinder, Lagrange's equations in the angle q from the lowest point
  const [m, M, R] = [0.1, 0.5, 0.2];
  return (rolls, stop) => follow((t, [q, w, X, V]) => { const mass = m + M * rolls; const [a, A] = solve([[R, cos(q)], [m * R * cos(q), mass]], [-g * sin(q), m * R * w * w * sin(q)]); return [w, a, V, A]; }, [-PI / 2, 0, 0, 0], stop, 0.0002);
})();
const low = (t, [q]) => q >= 0;
const at = slide(2, low); const smooth = slide(1, low);
const domino = () => { const h = hypot(0.05, 0.008); return { h, rise: (h - 0.05) / 2, I: 0.01 * h * h / 3 }; };
const slinky = (() => { // 3000 coils, each stretched by the weight below it
  const n = 3000; const [M, L, k] = [0.2, 0.06, 1]; let [y, cm, spring, closed] = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) { const F = (M * g * (i + 0.5)) / n; const s = max(1, F / (k * L)); if (s === 1) closed++; const d = (L / n) * s; cm += (y + d / 2) / n; y += d; spring += ((k * L * (s * s - 1)) / 2) * (L / n); }
  const t = sqrt((2 * (cm - L / 2)) / g); return { alpha: closed / n, y, t, v: (g * t) / (1 - closed / n), spring };
})();

checkExams({
  lessons: PHYSICS_LESSONS, topics: PHYSICS_EXAM_TOPICS.filter((x) => !/^(em|eg)-/.test(x.id)),
  second: {
    'fi-x-lempar': [
      () => onSlope(best((a) => onSlope(a, PI / 6), PI / 6, PI / 2), PI / 6), () => best((a) => onSlope(a, PI / 6), PI / 6, PI / 2) / D,
      () => { const need = (a) => sqrt((g * 400) / (2 * cos(a) ** 2 * (20 * tan(a) - 12))); return need(best((a) => -need(a), 0.6, 1.5)); },
      () => range(best(range, 0.1, 1.4)),
      () => zero((a) => { let least = 1; for (let t = 0.01; t < 6; t += 0.002) { const [x, y] = [up * cos(a) * t, up * sin(a) * t - (g * t * t) / 2]; least = min(least, x * up * cos(a) + y * (up * sin(a) - g * t)); } return -least; }, 1, 1.5) / D,
    ],
    'fi-x-baji': [() => wedge()[0], () => wedge()[2], () => pushed(0), () => pushed(0.3), () => wedge()[3]],
    'fi-x-putaran': [
      () => sqrt((g * 60 * (sin(15 * D) + 0.4 * cos(15 * D))) / (cos(15 * D) - 0.4 * sin(15 * D))),
      () => zero((v) => (v * v / 60) * cos(15 * D) - g * sin(15 * D), 1, 60),
      () => best((q) => 0.5 * 16 * (1.2 * sin(q)) ** 2 + g * 1.2 * cos(q), 0, PI / 2) / D,
      () => { let T = 0.1; const n = 200000; for (let i = 0; i < n; i++) T *= 1 + (0.25 * 6 * PI) / n; return T; },
      () => zero((r) => 2 * PI * sqrt((r * 1e6) ** 3 / (g * 6.371e6 ** 2)) - 43200, 7, 60),
    ],
    'fi-x-parasut': [
      () => zero((k) => k * 55 * 55 - 80 * g, 0, 2), () => fall(55, 0, (t) => t >= 10)[2], () => fall(55, 0, (t) => t >= 10)[1],
      () => fall(6, 55, (t, [, v]) => v <= 7)[0], () => fall(55, -55, (t, [, v]) => v >= 0)[0],
      () => zero((r) => (4 / 3) * PI * (r * 1e-6) ** 3 * 900 * g - 6 * PI * 1.8e-5 * r * 1e-6 * 1e-4, 0.1, 5),
    ],
    'fi-x-pusat': [
      () => { const before = (50 * 0 + 70 * 6 + 120 * 3) / 240; const after = (50 * 6 + 70 * 0 + 120 * 3) / 240; return before - after; },
      () => { let [n, s] = [0, 0]; for (let i = -300; i < 300; i++) for (let j = -300; j < 300; j++) { const [x, y] = [(i + 0.5) / 10, (j + 0.5) / 10]; if (x * x + y * y < 900 && (x - 15) ** 2 + y * y > 100) { n++; s += x; } } return -s / n; },
      () => area(() => 10 * 0.01 * 800, 0, 1),
      () => zero((h) => area((z) => z * (5 * (1 - z / h)) ** 2, 0, h, 2000) - area((z) => z * (25 - z * z), 0, 5, 2000), 1, 30),
      () => { const [vx, vy] = [50, 100 * sin(60 * D)]; const T = vy / g; const heavy = (4 * vx + vx) / 3; return vx * T + heavy * T; },
    ],
    'fi-x-roket': [
      () => { const d = 1e-6; return (2800 * Math.log(3e5 / (3e5 - 1200 * d))) / d - g; }, () => { const d = 1e-5; return (2800 * Math.log((60000 + 1200 * d) / 60000)) / d - g; },
      () => rocket()[2], () => rocket()[1] / 1000, () => { let m = 1; const n = 200000; for (let i = 0; i < n; i++) m *= 1 + 3 / n; return m; },
    ],
    'fi-x-daya': [
      () => area((v) => 200 + 1.2 * v * v, 0, 30), () => zero((v) => 200 * v + 0.4 * v ** 3 - 80000, 1, 200),
      () => follow((t, [y, v]) => [v, (400 * max(0, 0.1 - y)) / 0.1 - g], [0, 0], (t, [, v]) => t > 0.001 && v <= 0, 0.0001)[1],
      () => { const slope = (x) => (8 / 30) + 0.5 * sin((2 * PI * x) / 30); return area((x) => { const q = atan(slope(x)); return (20 * g * (sin(q) + 0.25 * cos(q))) / cos(q); }, 0, 30); },
      () => 3 * g * (1 / 4) * 0.25, () => follow((t, [x, v]) => [v, (g * x) / 2], [0.5, 0], (t, [x]) => x >= 2)[2],
    ],
    'fi-x-lembah': [
      () => Math.round(best((x) => -U(x), 1.5, 5) * 1e6) / 1e6, () => (2 * PI) / (4 * follow((t, [x, v]) => [v, -(3 * x * x - 12 * x + 9) / 0.5], [3.0005, 0], (t, [x]) => x <= 3)[0]),
      () => sqrt((2 * (U(best(U, 0, 2)) - U(3))) / 0.5), () => zero((x) => U(x) - U(3) - 0.25 * 16, 3, 6),
      () => ball(2), () => zero((v) => (v * v) / 2 - g, 0, 20),
    ],
    'fi-x-tumbuk': [
      () => puck(best((q) => puck(q)[0], 0, PI))[0] / D, () => puck(best((q) => puck(q)[0], 0, PI))[1],
      () => follow((t, [x, v]) => [v, -0.3 * g], [0, (0.008 * (500 - 200)) / 1.5], (t, [, v]) => v <= 0)[1],
      () => best(chain, 0.5, 30), () => chain(4), () => zero((e) => { let h = 2; for (let i = 0; i < 3; i++) h = (e * sqrt(2 * g * h)) ** 2 / (2 * g); return h - 0.5; }, 0, 1),
    ],
    'fi-x-gelinding': [
      () => { const I = rod(1.5, 0.8, 0) + 0.5 * 0.64; return swing((q) => (-g * (1.5 * 0.4 + 0.5 * 0.8) * sin(q)) / I); },
      () => { const [a] = solve([[1, 1], [0.4, -1]], [g * 0.5, 0]); return follow((t, [x, v]) => [v, a], [0, 0], (t, [x]) => x >= 3)[2]; },
      () => { const [, f] = solve([[1, 1], [0.4, -1]], [g * 0.5, 0]); return f / (g * cos(30 * D)); },
      () => solve([[1, 1], [0.5, -1]], [g, 0])[0],
      () => follow((t, [q, w]) => [w, (g * 0.5 * sin(q)) / rod(1, 1, 0)], [1e-6, 0], (t, [q]) => q >= PI / 2, 0.001)[2],
      () => { const a = (2 * g * 0.5) / rod(2, 1, 0); return 2 * g - 2 * a * 0.5; },
    ],
    'fi-x-tanah-liat': [
      () => (0.2 * 10) / (0.2 + rod(1.2, 1, 0)), () => { const w = 2 / (0.2 + rod(1.2, 1, 0)); return 1 - (0.5 * (0.2 + rod(1.2, 1, 0)) * w * w) / 10; },
      () => follow((t, [q, w]) => [w, (-g * (0.2 + 0.6) * sin(q)) / 0.6], [0, 10 / 3], (t, [, w]) => w <= 0)[1] / D,
      // About the rod's middle: unknown velocity V of the middle and angular speed w.
      () => solve([[1.4, 0.2 * 0.5], [0.2 * 0.5, rod(1.2, 1, 0.5) + 0.2 * 0.25]], [2, 1])[1],
      () => { const L = (7e8 ** 2 * 2 * PI) / (25 * 86400); return (2 * PI) / (L / 1e4 ** 2); }, () => { const [m, L] = [3, 3 * 0.09 * 40]; return (m * g * 0.2) / L; },
    ],
    'fi-x-osilator': [
      // Free decay: the energy lost per radian is 1/Q.
      () => sqrt(0.2 * 80) / 0.4,
      () => { const E = (t) => { const [, x, v] = follow((s, [p, q]) => [q, -400 * p - 2 * q], [1, 0], (s) => s >= t, 0.002); return 40 * x * x + 0.1 * v * v; }; const T = (2 * PI) / sqrt(399); const [a, b] = [E(T), E(11 * T)]; return (Math.log(100) * 10 * T) / Math.log(a / b); },
      () => driven(20), () => driven(22), () => area((t) => { const v = cos(20 * t) / 0.4; return cos(20 * t) * v; }, 0, PI / 10) / (PI / 10),
      () => zero((w) => (102.5 - 0.2 * w * w) ** 2 - 22.5 ** 2, 23, 60),
    ],
    'fi-o-lereng': [
      () => 6 * cos(60 * D),
      () => { let [u, n] = [6 * 0.5, 6 * cos(30 * D)]; const d = n / 10000; for (; n > d / 2; n -= d) u -= 0.2 * d; return u; },
      () => zero((mu) => mu * cos(30 * D) - sin(30 * D), 0, 2), () => solve([[1, 1], [0.4, -1]], [3, 0])[0],
      () => solve([[1, 1], [0.4, -1]], [3, 0])[1] / (6 * cos(30 * D)),
      () => { let [w, n] = [0, 6 * cos(30 * D)]; const d = n / 10000; for (; n > d / 2; n -= d) w += (0.1 * d * 0.05) / (0.4 * 0.05 ** 2); return w; },
    ],
    'fi-o-sentak': [
      () => 100 * zero((e) => 50 * e - 0.5 * 2 * g, 0, 1), () => 100 * jerk((t) => t >= 0.3)[1], () => jerk(stopped)[0], () => 100 * jerk(stopped)[1],
      () => { const a = jerk((t, [x]) => t > 0.01 && 25 * (0.196 + 0.1 * t - x) - 0.3 * g <= 0); return a[2]; },
      () => { const a = jerk((t, [, v]) => t > 0.3 && v <= 0.1); return 100 * (0.196 + 0.1 * a[0] - a[1]); },
      // The smallest r for which the simulated stretch never falls below zero.
      () => zero((r) => { const [t, x] = follow((t, [x, v]) => [v, 25 * (0.196 * (1 - r) + 0.1 * t - x)], [0, 0], (t, [, v]) => t > 0.3 && v <= 0.1); return 0.196 + 0.1 * t - x; }, 0.3, 0.9),
      () => { const [t, x] = jerk(stopped); return (0.196 - (0.196 + 0.1 * t - x)) / 0.1; },
    ],
    'fi-o-domino': [
      () => best((q) => 0.05 * cos(q) + 0.008 * sin(q), 0, 1) / D,
      () => { const { rise, I } = domino(); return (1000 * sqrt(2 * I * 0.01 * g * rise)) / 0.05; },
      () => { const p = (s) => { const h = hypot(0.05 * s, 0.008 * s); return sqrt((2 * 0.01 * s ** 3 * h * h * 0.01 * s ** 3 * g * (h - 0.05 * s)) / 6) / (0.05 * s); }; return p(2) / p(1); },
      () => { const { h } = domino(); const q0 = 1e-7; return follow((t, [q, w]) => [w, (1.5 * g * sin(q)) / h], [q0, 0], (t, [q]) => q >= PI / 2 - atan(0.16), 0.0005)[2] * h; },
      () => { const [v] = hit(1, 1, 1, 0, 0); return 1 - 2 * v * v; },
      // True geometry of two very thin dominoes: U = h cos q + t sin q, and the corner of the first rests on the back of the second.
      () => {
        const t = 1e-3; const U = (q) => cos(q) + t * sin(q) - 1; const top = hypot(1, t) - 1;
        const spare = (x) => {
          const l = x * t; const first = (q2) => zero((q) => sin(q) * cos(q2) - (l + t) * cos(q2) - cos(q) * sin(q2) + t, 0, 0.1);
          const q1 = first(0); const peak = best((q) => U(first(q)) + U(q), 0, 3 * t); return (top - U(q1)) / 2 + U(q1) - U(first(peak)) - U(peak);
        };
        return 8 * zero(spare, 1.1, 2);
      },
      // The time a scaled domino takes to fall must double when it is twice as large.
      () => { const time = (h, a) => follow((t, [q, w]) => [w, (1.5 * a * sin(q)) / h], [0.01, 0], (t, [q]) => q >= 1)[0]; return zero((a) => 2 * time(0.05, g) - time(0.1, a), 1, 9.8); },
    ],
    'fi-o-silinder': [
      () => -(at[4] + 0.2 * at[2]) / at[4], () => at[4] + 0.2 * at[2], () => 0.1 * g + 0.1 * 0.2 * at[2] ** 2,
      () => -100 * slide(2, (t, [q, w]) => q > 0 && w <= 0)[3], () => smooth[4] + 0.2 * smooth[2],
    ],
    'fi-o-slinky': [
      // Six closed pieces of 1 cm share the stretched length F/k.
      () => (100 * 0.5) / 6, () => 0.06 / (0.2 * g), () => slinky.y, () => slinky.t,
      () => { const a = 0.06 / 1.96; return sqrt(2 * g * area((l) => (1 - l / 0.06) * (l / (a * 0.06) - 1), 0.03, 0.06)) / 0.5; },
      () => slinky.v, () => slinky.t * g, () => slinky.spring,
    ],
  },
});
