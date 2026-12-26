// The multivariable calculus lessons of the mathematics track: every exam and practice answer is worked out again
// from the definitions: scans, small steps along curves, and fine grids over areas, surfaces and solids.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MATH_LESSONS } from '../src/data/math/lessons.js';
import { MULTI_PROBLEMS } from '../src/data/math/problems-multi.js';
import { MULTI_EXAM_TOPICS } from '../src/data/math/exams-multi.js';
import { checkExams, checkProblems } from './track.js';

const { PI, abs, atan2, cos, exp, hypot, log, log2, max, min, sin, sqrt } = Math;
const D = PI / 180;

const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const minus = (a, b) => a.map((x, i) => x - b[i]);
const dist = (a, b) => hypot(...minus(a, b));
const cross = ([a, b, c], [p, q, r]) => [b * r - c * q, c * p - a * r, a * q - b * p];
const angle = (a, b) => atan2(hypot(...cross(a, b)), dot(a, b)) / D;
const whole = (x) => { assert.ok(abs(x - Math.round(x)) < 1e-3, String(x)); return Math.round(x); };

const area = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
/** Double integral of f(x, y) for y between lo(x) and hi(x). */
const over = (f, a, b, lo, hi, n = 800) => area((x) => area((y) => f(x, y), lo(x), hi(x), n), a, b, n);
const slope = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
const root = (f, a, b) => { const up = f(b) > 0; assert.ok(f(a) > 0 !== up); for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
/** Largest value of f over a box, by a grid that closes in on the best point. */
const most = (f, ...box) => {
  let best = -Infinity; let at = box.map(([a, b]) => (a + b) / 2); let size = box.map(([a, b]) => (b - a) / 2); const n = box.length > 2 ? 6 : 12;
  for (let round = 0; round < 40; round++) {
    let top = at; const go = (p) => { if (p.length === box.length) { const v = f(...p); if (v > best) { best = v; top = p; } return; } const i = p.length; for (let k = -n; k <= n; k++) go([...p, min(box[i][1], max(box[i][0], at[i] + (size[i] * k) / n))]); };
    go([]); at = top; size = size.map((s) => s * 0.6);
  }
  return best;
};
const least = (f, ...box) => -most((...p) => -f(...p), ...box);
const gradient = (f, p, h = 1e-4) => p.map((_, i) => slope((t) => f(...p.map((x, j) => (i === j ? t : x))), p[i], h));
const mixed = (f, x, y, h = 1e-3) => (f(x + h, y + h) - f(x + h, y - h) - f(x - h, y + h) + f(x - h, y - h)) / (4 * h * h);
const second = (f, x, h = 1e-3) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);

/** Sum of F · dr over short straight steps of a curve r(t). */
const along = (F, r, a, b, n = 100000) => { let s = 0; let p = r(a); for (let i = 1; i <= n; i++) { const q = r(a + ((b - a) * i) / n); const m = F(...p.map((x, k) => (x + q[k]) / 2)); s += dot(m, minus(q, p)); p = q; } return s; };
const round = (F, corners) => corners.reduce((s, p, i) => { const q = corners[(i + 1) % corners.length]; return s + along(F, (t) => p.map((x, k) => x + t * (q[k] - x)), 0, 1, 4000); }, 0);
const circle = (R) => (t) => [R * cos(t), R * sin(t)];
/** Flux of F through the surface S(u, v), its normal along S_u × S_v, patch by patch. */
const through = (F, S, [a, b], [c, d], n = 300) => {
  let s = 0; const [h, k] = [(b - a) / n, (d - c) / n];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const [u, v] = [a + (i + 0.5) * h, c + (j + 0.5) * k]; const du = minus(S(u + h / 2, v), S(u - h / 2, v)); const dv = minus(S(u, v + k / 2), S(u, v - k / 2)); const N = cross(du, dv); const f = F(...S(u, v)); s += Array.isArray(f) ? dot(f, N) : f * hypot(...N);
  }
  return s;
};
const ball = (R, c = [0, 0, 0]) => (u, v) => [c[0] + R * sin(u) * cos(v), c[1] + R * sin(u) * sin(v), c[2] + R * cos(u)];
const TURN = [0, 2 * PI];
/** Six faces of the box [0,p] × [0,q] × [0,s], outward. */
const box = (F, p, q, s) => through(F, (u, v) => [p, u, v], [0, q], [0, s]) + through(F, (u, v) => [0, v, u], [0, s], [0, q]) + through(F, (u, v) => [v, q, u], [0, s], [0, p]) + through(F, (u, v) => [u, 0, v], [0, p], [0, s]) + through(F, (u, v) => [u, v, s], [0, p], [0, q]) + through(F, (u, v) => [v, u, 0], [0, q], [0, p]);
/** The circular field at distance r from the middle of a cylinder of radius R filled with curl 1, added up filament by filament. */
const swirl = (R, r) => abs(area((a) => { const h = R * R - (r * sin(a)) ** 2; if (h <= 0) return 0; const far = -r * cos(a) + sqrt(h); const near = max(0, -r * cos(a) - sqrt(h)); return max(0, far - near) * cos(a); }, 0, 2 * PI, 400000)) / (2 * PI);
/** Best line through points by scanning the sum of squares. */
const line = (x, y) => { let best = [Infinity]; let [m, c, s] = [0, 0, 20]; for (let k = 0; k < 60; k++) { for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) { const [a, b] = [m + (s * i) / 10, c + (s * j) / 10]; const e = x.reduce((t, v, n) => t + (y[n] - a * v - b) ** 2, 0); if (e < best[0]) best = [e, a, b]; } [, m, c] = best; s *= 0.7; } return [m, c]; };
/** Radius of the circle through three close points of a curve. */
const bend = (r, t, h = 1e-3) => { const [P, Q, S] = [r(t - h), r(t), r(t + h)]; return (dist(P, Q) * dist(Q, S) * dist(P, S)) / (2 * hypot(...cross(minus(Q, P), minus(S, P)))); };
const heron = (P, Q, S) => { const [a, b, c] = [dist(P, Q), dist(Q, S), dist(P, S)]; const s = (a + b + c) / 2; return sqrt(s * (s - a) * (s - b) * (s - c)); };
const mix = (A, B, C, s, t) => A.map((x, i) => x + s * (B[i] - x) + t * (C[i] - x));

const [A, B, C, E] = [[1, 0, 2], [3, 1, 0], [0, 2, 1], [2, 3, 4]];
const W = [-20, 20];
const high = () => least((s, t) => dist(E, mix(A, B, C, s, t)), W, W);
const halley = () => { // an orbit from 0.59 to 35.1 units, followed step by step to its far end
  const e = (35.1 - 0.59) / (35.1 + 0.59); const h = 0.59 * 54.5; const GM = (h * h) / (0.59 * (1 + e)); let [x, y, u, v] = [0.59, 0, 0, 54.5];
  while (y >= 0) { const r = hypot(x, y); const dt = 2e-5 * r ** 1.5; x += (dt * u) / 2; y += (dt * v) / 2; const k = (GM * dt) / hypot(x, y) ** 3; u -= k * x; v -= k * y; x += (dt * u) / 2; y += (dt * v) / 2; }
  return hypot(u, v);
};
const heat = (x, y) => 100 * exp(-(x * x + 2 * y * y) / 10);
const valley = (x, y) => x ** 3 + 8 * y ** 3 - 12 * x * y;
const cost = (P) => least((q) => 0.02 * q * q + 10 * q + 0.05 * (P - q) ** 2 + 8 * (P - q), [0, P]);
const vortex = (x, y) => { const s = x * x + y * y; return [-y / s, x / s]; };
const inverse = (...p) => { const r = hypot(...p); return p.map((x) => x / r ** 3); };
const PENTAGON = [[0, 0, 0], [5, 1, 0], [6, 4, 0], [2, 6, 0], [-1, 3, 0]];
/** Volume integral of f(r, z) turned round the z axis over the solid of the first olympiad problem. */
const torus = (f, R = 4.2) => area((r) => area((z) => ((r * r + z * z + 8) ** 2 <= 36 * r * r ? 2 * PI * r * f(r) : 0), 0, 1.2, 1200) * 2, 0, R, 2400);
const MIXED = (x, y) => (x * y * log(x * y) - x * y) / 2; // one f that satisfies both equations
const corners = (s) => MIXED(s + 1, s + 1) - MIXED(s + 1, s) - MIXED(s, s + 1) + MIXED(s, s);
const first = (x, y) => (1 + 2 * x * x) / (1 + x ** 4 + 6 * x * x * y * y + y ** 4);
const other = (x, y) => (1 + y * y) / (2 + x ** 4 + y ** 4);
const ring = (f, a, b, n = 3000) => area((r) => r * area((t) => f(r * cos(t), r * sin(t)), 0, 2 * PI, 400), a, b, n);
const sphere = (f, c = [0, 0, 0], n = 300) => through((x, y, z) => f(x, y, z), ball(1, c), [0, PI], TURN, n);

const SECOND = {
  'mv-x-tetrahedron': [
    () => { const [a, b, c] = [dist(B, C), dist(A, C), dist(A, B)]; return angle([b * b + c * c - a * a, 0, 0], [b * b + c * c - a * a, sqrt(4 * b * b * c * c - (b * b + c * c - a * a) ** 2), 0]); },
    () => heron(A, B, C), () => (heron(A, B, C) * high()) / 3, high,
    () => least((s, t) => dist(A.map((x, i) => x + s * (B[i] - x)), C.map((x, i) => x + t * (E[i] - x))), W, W),
  ],
  'mv-x-bidang': [
    () => angle([1, 2, 2], [3, 0, 4]), () => least((z) => { const x = (10 - 4 * z) / 3; return hypot(x, (6 - x - 2 * z) / 2, z); }, W),
    () => { let best = [Infinity]; let [y, z, s] = [0, 0, 4]; for (let k = 0; k < 60; k++) { for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) { const [v, w] = [y + (s * i) / 10, z + (s * j) / 10]; const d = dist([1, 1, 1], [6 - 2 * v - 2 * w, v, w]); if (d < best[0]) best = [d, v, w]; } [, y, z] = best; s *= 0.7; } return 2 * z - 1; },
    () => whole(root((a) => dot([1, 1, 1], cross([2, 1, 3], [1, 3, a])), -50, 50)),
    () => { const bs = [0, 1, -3].map((z) => { const x = 3 - 3 * z - (2 - z); return x + 3 * (2 - z - x) - z; }); assert.ok(bs.every((b) => b === bs[0])); return bs[0]; },
  ],
  'mv-x-kurva': [
    () => { const r = (t) => [exp(t) * cos(t), exp(t) * sin(t)]; let s = 0; for (let i = 0; i < 20000; i++) s += dist(r((PI * i) / 20000), r((PI * (i + 1)) / 20000)); return s; },
    () => { const r = (t) => [exp(t) * cos(t), exp(t) * sin(t), 0]; const a = [0, 1, 2.5].map((t) => angle(r(t), minus(r(t + 1e-6), r(t - 1e-6)))); assert.ok(max(...a) - min(...a) < 1e-3); return a[0]; },
    () => 1 / bend((t) => [t, t * t, t ** 3], 1), halley,
    () => { const [R, g, top] = [0.25, 9.8, 2.5]; return 4 * area((u) => { const q = top * sin(u); return (2 * R * cos(q / 2) * top * cos(u)) / sqrt(2 * g * R * (cos(q) - cos(top))); }, 0, PI / 2); },
  ],
  'mv-x-parsial': (() => {
    const f = (x, y) => sqrt(x * x + y ** 3); const [fx, fy] = gradient(f, [1, 2]);
    return [
      () => fy, () => f(1, 2) + 0.04 * fx - 0.02 * fy,
      () => slope((d) => sqrt(89 - 80 * cos(d * D)), 60),
      () => { const g = (L, t) => (4 * PI * PI * L) / t ** 2; const [a, b] = gradient(g, [1, 2.006]); return (100 * (abs(a) * 0.002 + abs(b) * 0.005)) / g(1, 2.006); },
      () => mixed((x, y) => log(x * x + y * y), 1, 2),
      () => whole((-2 * second((x) => sin(3 * x), 0.4)) / sin(1.2)),
    ];
  })(),
  'mv-x-ekstrem': [
    () => { const g = (y) => 3 * (2 * y * y) ** 2 - 12 * y; let c = 0; for (let i = -3000; i < 3000; i++) if (g((i + 0.5) / 1000) * g((i + 1.5) / 1000) < 0) c++; return c; },
    () => whole(second((x) => valley(x, 1), 2) * second((y) => valley(2, y), 1) - mixed(valley, 2, 1) ** 2),
    () => whole(least(valley, [1, 3], [0.5, 1.5])),
    () => most((r, t) => r * r * (1 + sin(t) ** 2) - r * cos(t), [0, 1], TURN),
    () => line([1, 2, 4, 5], [2, 3, 4, 7])[0],
    () => { const e = (R) => (2.1 - R) ** 2 + (3.9 - 2 * R) ** 2 + (6.3 - 3 * R) ** 2; return root((R) => slope(e, R), 1, 3); },
  ],
  'mv-x-gradien': [
    () => most((a) => slope((s) => heat(1 + s * cos(a), 2 + s * sin(a)), 0), TURN), () => slope((s) => heat(1 - s / sqrt(5), 2 - (2 * s) / sqrt(5)), 0), () => slope((t) => heat(1 + t, 2 - t / 2), 0),
    () => { const n = gradient((x, y, z) => x * y * z, [1, 2, 3]); return least((s, t) => { const x = 1 + s; const y = 2 + t; return hypot(x, y, 3 - (n[0] * s + n[1] * t) / n[2]); }, W, W); },
    () => { const f = (x, y) => hypot(x, y) ** 5; return whole(second((x) => f(x, 1.6), 1.2) + second((y) => f(1.2, y), 1.6)); },
    () => least((s) => { let [x, y, before] = [10, 1]; for (let i = 0; i < 400; i++) { before = hypot(x, y); x -= s * x; y -= s * 10 * y; } return hypot(x, y) / before; }, [0.05, 0.25]),
  ],
  'mv-x-lagrange': [
    () => most((x, y) => 8 * x * y * sqrt(max(0, 1 - x * x / 9 - y * y / 4)), [0, 3], [0, 2]),
    () => most((a, b) => 4 * sin(a) * cos(b) + 6 * sin(a) * sin(b) + 12 * cos(a), [0, PI], TURN),
    () => least((x) => x * x + (5 - 2 * x) ** 2 + (1 + x) ** 2, W),
    () => most((p, q) => (p + q > 10 ? -1 : log2(1 + p) + log2(1 + q / 3) + log2(1 + (10 - p - q) / 8)), [0, 10], [0, 10]),
    () => slope(cost, 100, 0.5), () => least((y, z) => hypot(32 / (y * y * z), y, z), [0.5, 10], [0.5, 10]),
  ],
  'mv-x-lipat': [
    () => over((y, x) => 1 / (1 + x ** 3), 0, 4, sqrt, () => 2), () => over(hypot, 0, 2, (x) => -sqrt(1 - (x - 1) ** 2), (x) => sqrt(1 - (x - 1) ** 2)),
    () => over((x, y) => (x + y) ** 2 * exp(x - y), -1, 1, (x) => abs(x) - 1, (x) => 1 - abs(x)),
    () => over((x, y) => exp(-(x * x + y * y) / 2) / (2 * PI), -1, 1, (x) => -sqrt(1 - x * x), (x) => sqrt(1 - x * x)),
    () => { const top = (x) => sqrt(1 - x * x); return over((x) => x, 0, 1, () => 0, top) / over(() => 1, 0, 1, () => 0, top); }, () => area((x) => x * x * exp(-x * x), 0, 12),
  ],
  'mv-x-garis': (() => {
    const F = (x, y) => [6 * x * y + y ** 3, 3 * x * x + 3 * x * y * y];
    return [
      () => along((x, y) => [y * y, x], (t) => [t, t * t], 0, 2),
      () => whole(root((a) => slope((x) => 3 * x * x + 3 * x * 4, 1.5) - slope((y) => a * 1.5 * y + y ** 3, 2), -20, 20)),
      () => { const [p, q] = [along(F, (t) => [t, 2 * t], 0, 1), along(F, (t) => [sin((PI * t) / 2), 2 * t ** 3], 0, 1)]; assert.ok(abs(p - q) < 1e-3); return whole(p); },
      () => along(vortex, (t) => [(1 + t / (1.5 * PI)) * cos(t), (1 + t / (1.5 * PI)) * sin(t)], 0, 1.5 * PI),
      () => along(inverse, (t) => [2 * t, 2 * t * t, 1 + sin(PI * t)], 0, 1),
    ];
  })(),
  'mv-x-green': [
    () => round((x, y) => [x * x - y, 3 * x + exp(y)], [[0, 0], [4, 0], [0, 3]]), () => whole(heron(...PENTAGON.slice(0, 3)) + heron(PENTAGON[0], PENTAGON[2], PENTAGON[3]) + heron(PENTAGON[0], PENTAGON[3], PENTAGON[4])),
    () => along((x, y) => [-(y ** 3), x ** 3], circle(2), 0, 2 * PI), () => along((H, b) => [0, H], (t) => [100 * cos(t), 1.2 * cos(t - 20 * D)], 0, 2 * PI),
    () => along((x, y) => { const v = vortex(x, y); return [v[0] - y, v[1] + x]; }, circle(2), 0, 2 * PI), () => along((x, y) => [-y, 0], (t) => [3 * cos(t) - cos(3 * t), 3 * sin(t) - sin(3 * t)], 0, 2 * PI),
  ],
  'mv-x-lipat-tiga': [
    () => area((z) => PI * (z < 1 ? z * z : 2 - z), 0, 2),
    () => over((s, z) => 6000 * (1 - hypot(s, z) / 0.1) * 2 * PI * s, 0, 0.1, (s) => -sqrt(0.01 - s * s), (s) => sqrt(0.01 - s * s)),
    () => { const slab = (R, k) => (z) => (abs(z) < R ? (R * R - z * z) ** k : 0); const m = area((z) => PI * (slab(2, 1)(z) - slab(1, 1)(z)), -2, 2); return ((3 / m) * PI * area((z) => slab(2, 2)(z) - slab(1, 2)(z), -2, 2)) / 2; },
    () => over((s, z) => hypot(s, z) * 2 * PI * s, 0, 1, (s) => -sqrt(1 - s * s), (s) => sqrt(1 - s * s)) / (4 * PI / 3),
    () => over((s, z) => (exp(-2 * hypot(s, z)) / PI) * 2 * PI * s, 0, 2, (s) => -sqrt(4 - s * s), (s) => sqrt(4 - s * s)),
    () => { const at = (h) => area((z) => { const d = abs(h - z); return hypot(d, sqrt(1 - z * z)) - d; }, -1, 1); return at(0) / at(1); }, // the ball as a pile of discs
  ],
  'mv-x-divergensi': [
    () => whole(box((x, y, z) => [x * x, y * y, z * z], 1, 2, 3)), () => through((x, y, z) => [x * z, y * z, z * z], ball(1, [0, 0, 3]), [0, PI], TURN),
    () => through((x, y) => [x, y, 3], (r, t) => [r * cos(t), r * sin(t), 4 - r * r], [0, 2], TURN),
    () => (3 * 5e-9 * through(inverse, (u, v) => [1, u, v], [0, 1], [0, 1])) / (4 * PI * 8.854e-12),
    () => through(inverse, (r, t) => [r * cos(t), r * sin(t), 4], [0, 3], TURN),
  ],
  'mv-x-stokes': [
    () => round((x, y, z) => [z, x, y], [[2, 0, 0], [0, 2, 0], [0, 0, 2]]), () => through((x, y, z) => [0, y, 3 - z], ball(2), [0, PI / 2], TURN),
    () => (1000 * 4e-7 * PI * 10 * swirl(1e-3, 0.5e-3)) / (PI * 1e-6), () => 20 * swirl(0.05, 0.02), () => 20 * swirl(0.05, 0.1),
    () => 2 * PI * 0.15 * swirl(0.05, 0.15) * 8.854e-12 * 1e12,
  ],
  'mv-o-torus': [
    () => whole(root((r) => (r * r + 8) ** 2 - 36 * r * r, 3, 9)), () => torus(() => 1),
    () => through(() => 1, (u, v) => [(3 + cos(u)) * cos(v), (3 + cos(u)) * sin(v), sin(u)], TURN, TURN), () => torus((r) => r * r), () => torus(() => 1, 3),
  ],
  'mv-o-campuran': [
    () => { const [x, y] = [1.7, 2.3]; const [a, b] = gradient(MIXED, [x, y]); assert.ok(abs(x * a + y * b - x * y * log(x * y)) < 1e-5 && abs(x * x * second((u) => MIXED(u, y), x) + y * y * second((u) => MIXED(x, u), y) - x * y) < 1e-4); return mixed(MIXED, 1, 1); },
    () => mixed(MIXED, 2, 3), () => corners(1), () => corners(4),
  ],
  'mv-o-cakram': [
    () => whole(4 * sqrt(0.5) ** 4 * 2), () => area((t) => 1 / (1 + sin(2 * t) ** 2), 0, 2 * PI),
    () => ring(first, 60, 120), () => ring((x, y) => first(x, y) - other(x, y), 0, 60, 6000),
  ],
  'mv-o-bola': [
    () => sphere((x) => x * x), () => sphere((x) => x ** 4), () => sphere((x) => cos(2 * x)),
    () => { const zero = (c) => root((k) => sphere((x) => cos(k * x), [c, 0, 0], 60) / cos(k * c), 2, 4); const k = zero(0.1); assert.ok(abs(k - zero(0.2)) < 1e-3); return k; },
  ],
};

checkExams({ lessons: MATH_LESSONS, topics: MULTI_EXAM_TOPICS, second: SECOND });

const disc = (R) => (F) => over((s, z) => F(hypot(s, z)) * 2 * PI * s, 0, R, (s) => -sqrt(R * R - s * s), (s) => sqrt(R * R - s * s), 250);
const AGAIN = {
  'jarak-ke-bidang': ({ A: a, B: b, C: c, P }) => (3 * abs(dot(minus(P, a), cross(minus(b, a), minus(c, a))) / 6)) / heron(a, b, c),
  'garis-potong': ({ n, m, d, e }) => { const u = cross(n, m); const p = cross(minus(m.map((x) => x * d), n.map((x) => x * e)), u).map((x) => x / dot(u, u)); assert.ok(abs(dot(p, n) - d) + abs(dot(p, m) - e) < 1e-9); const [x, k] = [hypot(...p), hypot(...u)]; return sqrt(min(...Array.from({ length: 401 }, (_, i) => x * x + ((i - 200) * k * 0.05) ** 2))); },
  'kelengkungan-kurva': ({ a, b, t }) => bend((u) => [u, a * u * u, b * u ** 3], t, 1e-4),
  'toleransi-pembagi': ({ R, S, p, q }) => { const f = (a, b) => b / (a + b); const e = 1e-4; return max(...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, j]) => (100 * abs(f(R * (1 + (e * i * p) / 100), S * (1 + (e * j * q) / 100)) / f(R, S) - 1)) / e)); },
  'garis-regresi': ({ y }) => { const [m, c] = line([0, 1, 2, 3, 4], y); return 6 * m + c; },
  'turunan-berarah': ({ a, b, c, x, y, p, q }) => { const f = (u, v) => a * u * u + b * u * v + c * v * v; const h = hypot(p, q); return slope((s) => f(x + (s * p) / h, y + (s * q) / h), 0); },
  'maks-di-elips': ({ a, b, p, q }) => most((t) => a * p * cos(t) + b * q * sin(t), [0, PI / 2]),
  'daerah-hiperbola': ({ p, q, m, n }) => { const g = 1200; const [X, Y] = [sqrt(q / m), sqrt(q * n)]; let s = 0; for (let i = 0; i < g; i++) { const x = ((i + 0.5) * X) / g; const [lo, hi] = [max(p / x, m * x), min(q / x, n * x)]; if (hi > lo) s += (x * (hi * hi - lo * lo)) / 2; } assert.ok(Y > 0); return (s * X) / g; },
  'cari-potensial': ({ a, b, c, x, y }) => whole(along((u, v) => [2 * a * u * v + b, a * u * u + 3 * c * v * v], (t) => [x * t, y * t * t], 0, 1, 4000)),
  'keliling-persegi': ({ a, b, c, p, q }) => { const F = (x, y) => [a * y + c * x * y + cos(x), b * x]; return round(F, [[0, 0], [p, 0], [p, q], [0, q]]); }, // e^(y²) dy cancels between the two sides
  'muatan-bola': ({ a, R, n }) => disc(R)((r) => a * r ** n),
  'fluks-balok': ({ a, b, c, p, q, s }) => { const f = (x, y, z) => [a * x * x + y * z, b * y * y + x * z, c * z + x * y]; return whole(box(f, p, q, s)); },
  'sirkulasi-segitiga': ({ a, b, c, p, q, s }) => round((x, y, z) => [a * y, b * z, c * x], [[p, 0, 0], [0, q, 0], [0, 0, s]]),
};
test('multivariable practice answers agree with a second calculation', () => checkProblems({ lessons: MATH_LESSONS, problems: MULTI_PROBLEMS, again: AGAIN }));

test('numbers in the multivariable worked examples', () => {
  const close = (a, b, tol = 0.004) => assert.ok(abs(a - b) <= abs(b) * tol, `${a} is not ${b}`);
  close(angle([1, 1, 1], [1, 0, 0]), 54.7); close(angle([1, 1, 1], [1, 1, -1]), 70.5); close(angle([1, 1, 1], [1, -1, 2]), 61.9);
  close(least((s, t) => dist([1, 1, 1], mix([1, 0, 0], [0, 2, 0], [0, 0, 3], s, t)), W, W), 5 / 7); close(least((s, t) => dist([t, 0, 0], [0, s, s + 2]), W, W), sqrt(2));
  close(bend((t) => [3 * cos(t), 3 * sin(t), 4 * t], 0.7), 25 / 3);
  { let [x, y, c] = [0, 0, 0]; const h = 1e-3; for (let i = 0; i < 20000; i++) { const d = hypot(1 - x, c - y); x += (h * (1 - x)) / d; y += (h * (c - y)) / d; c += h; } close(hypot(1 - x, c - y), 0.5); } // the dog and the cat
  { const R = (a, b) => (a * b) / (a + b); const [a, b] = gradient(R, [100, 300]); close(a + 15 * b, 1.5); close(hypot(a, 15 * b), 1.09); }
  close(1.02 ** 2 * 1.97 + 1.97 ** 3, 9.695, 1e-3); close(line([0, 1, 2, 3], [1, 3, 4, 4])[1], 1.5); close(Math.atan(sqrt(5)) / D, 65.9);
  close(most((x, y) => (x * y > 12 ? 0 : (x * y * (12 - x * y)) / (2 * (x + y))), [0.1, 6], [0.1, 6]), 4); // the open box
  close(over((x, y) => exp(y * y), 0, 1, (x) => x, () => 1), 0.859); close(over((x, y) => 1 / (1 - x * y), 0, 1, () => 0, () => 1, 2000), PI ** 2 / 6);
  close(area((x) => 4 * (1 - x * x), -1, 1), 16 / 3); close(area((t) => 1.5 * (sin(t) * cos(t)) ** 2, 0, 2 * PI), (3 * PI) / 8);
  close(along((x, y) => [y ** 3 - y, -2 * x ** 3], (t) => [cos(t) / sqrt(6), sin(t) / sqrt(3)], 0, 2 * PI), 0.37); close(along((x, y) => [2 * x * y + 3, x * x + 4 * y], (t) => [t, 2 * t * t], 0, 1), 13);
  close(through((x, y, z) => [x ** 3, y ** 3, z ** 3], ball(2), [0, PI], TURN), 241); close(through((x, y, z) => [z * z, x * z, z + 3], ball(1), [0, PI / 2], TURN), (11 * PI) / 3);
  close(along((x, y) => [-(y ** 3), x ** 3], circle(1), 0, 2 * PI), 1.5 * PI); close(1 / sqrt(4e-7 * PI * 8.854e-12), 2.998e8, 1e-3);
  { const dome = (x, y) => (1 - x * x - y * y) * (2 + sin(5 * x)); close(through((x, y, z) => [0, y * 0 - z * exp(x * z), -2], (r, t) => [r * cos(t), r * sin(t), dome(r * cos(t), r * sin(t))], [0, 1], TURN), -2 * PI); } // curl (0, -z e^(xz), -2)
  let V = [1, 2]; for (let n = 2; n <= 12; n++) V.push((2 * PI * V[n - 2]) / n); close(max(...V), 5.26); assert.equal(V.indexOf(max(...V)), 5);
});
