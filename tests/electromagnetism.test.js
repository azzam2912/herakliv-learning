// The electricity and magnetism lessons of the physics track: every exam and practice answer is worked out again
// from the basics: sums over small charges and pieces of wire, forces followed step by step, and field energies.
import test from 'node:test';
import assert from 'node:assert/strict';
import { PHYSICS_LESSONS } from '../src/data/physics/lessons.js';
import { EM_PROBLEMS } from '../src/data/physics/problems-em.js';
import { EM_EXAM_TOPICS } from '../src/data/physics/exams-em.js';
import { checkExams, checkProblems } from './track.js';

const { PI, abs, cos, exp, hypot, log, max, sin, sqrt } = Math;
const D = PI / 180;
const K = 8.988e9; const E0 = 8.854e-12; const M0 = 4e-7 * PI; const e = 1.602e-19; const u = 1.6605e-27; const g = 9.8; const c = 2.998e8;

const area = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
/** The same for ranges over many powers of ten: steps of equal ratio. */
const wide = (f, a, b, n = 20000) => area((t) => f(exp(t)) * exp(t), log(a), log(b), n);
const slope = (f, x, h = abs(x) * 1e-4 || 1e-6) => (f(x + h) - f(x - h)) / (2 * h);
const root = (f, a, b) => { const up = f(b) > 0; assert.ok(f(a) > 0 !== up); for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
/** Place of the largest value of a function with one hill between a and b. */
const top = (f, a, b) => { for (let i = 0; i < 200; i++) { const [p, q] = [a + (b - a) / 3, b - (b - a) / 3]; if (f(p) < f(q)) a = p; else b = q; } return (a + b) / 2; };
const whole = (x) => { assert.ok(abs(x - Math.round(x)) < 1e-3, String(x)); return Math.round(x); };
const cross = ([a, b, d], [p, q, r]) => [b * r - d * q, d * p - a * r, a * q - b * p];
const pairs = (list, f) => list.reduce((s, x, i) => s + list.slice(i + 1).reduce((t, y) => t + f(x, y), 0), 0);
/** Follows y' = f(t, y) with the classic fourth-order steps until stop(t, y). */
const follow = (f, y, stop, h) => {
  let t = 0; const add = (a, b, k) => a.map((x, i) => x + k * b[i]);
  while (!stop(t, y)) { const p = f(t, y); const q = f(t + h / 2, add(y, p, h / 2)); const r = f(t + h / 2, add(y, q, h / 2)); const s = f(t + h, add(y, r, h)); y = y.map((x, i) => x + (h * (p[i] + 2 * q[i] + 2 * r[i] + s[i])) / 6); t += h; }
  return [t, ...y];
};

/** Field at P of point charges [q, x, y, z], one by one. */
const coulomb = (charges, P) => charges.reduce((E, [q, ...r]) => { const d = P.map((x, i) => x - r[i]); const k = (K * q) / hypot(...d) ** 3; return E.map((x, i) => x + k * d[i]); }, [0, 0, 0]);
const beads = (Q, R, n = 72) => Array.from({ length: n }, (_, i) => [Q / n, R * cos((2 * PI * i) / n), R * sin((2 * PI * i) / n), 0]);
const ring = (Q, R) => { const list = beads(Q, R); return (z) => coulomb(list, [0, 0, z])[2]; };
/** Field on the axis of a disc of charge density s, ring by ring. */
const disc = (s, R) => (z) => wide((r) => (2 * PI * K * s * r * z) / (z * z + r * r) ** 1.5, 1e-6 * z, R);

/** Distance through a ball or cylinder of radius R, seen from distance r of its centre at angle a from the outward direction. */
const chord = (R, r, a) => { const h = R * R - (r * sin(a)) ** 2; if (h <= 0) return 0; const m = -r * cos(a); return max(0, m + sqrt(h)) - max(0, m - sqrt(h)); };
/** Field of an evenly charged ball: every direction adds the length of matter in it. */
const ball = (rho, R, r) => -K * rho * 2 * PI * area((a) => chord(R, r, a) * cos(a) * sin(a), 0, PI, 40000);
/** Field of an even current density J in a cylinder, thread by thread. */
const cylinder = (J, R, r) => (-M0 * J * area((a) => chord(R, r, a) * cos(a), 0, 2 * PI, 40000)) / (2 * PI);
const pipe = (I, a, b, r) => { const J = I / (PI * (b * b - a * a)); return cylinder(J, b, r) - cylinder(J, a, r); };

/** Biot–Savart, summed over the short pieces between the points of a wire. */
const biot = (I, points, P) => { let B = [0, 0, 0]; for (let i = 1; i < points.length; i++) { const [p, q] = [points[i - 1], points[i]]; const r = P.map((x, k) => x - (p[k] + q[k]) / 2); const w = cross(q.map((x, k) => x - p[k]), r); const s = hypot(...r) ** 3; B = B.map((x, k) => x + (M0 * I * w[k]) / (4 * PI * s)); } return B; };
const arc = (R, a, b, n = 400, z = 0) => Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return [R * cos(t), R * sin(t), z]; });
const loop = (I, R, z) => biot(I, arc(R, 0, 2 * PI), [0, 0, z])[2];
const line = (p, q, n = 4000) => Array.from({ length: n + 1 }, (_, i) => p.map((x, k) => x + ((q[k] - x) * i) / n));
/** Half a turn of a charge in a field: [time, distance between entry and exit]. */
const halfTurn = (qm, B, v) => { const h = 1 / (qm * B * 400); let last = [0, 0]; const [t, x, y] = follow((_, [, , p, q]) => [p, q, qm * B * q, -qm * B * p], [0, 0, 0, v], (s, [a, b]) => { if (s > 0 && b < 0) return true; last = [a, b]; return false; }, h); const k = last[1] / (last[1] - y); return [t - h + k * h, last[0] + k * (x - last[0])]; };
/** Rod on rails: [time, speed, distance]. */
const rod = ({ m, R, B, l, v }, stop, h) => follow((_, [w]) => [-(B * l * ((B * l * w) / R)) / m, w], [v, 0], stop, h);
/** Attraction between a charge and a sphere, from the potential of its induced charge term by term. */
const sphere = (q, R, d, from) => { let F = 0; for (let l = from; l < 4000; l++) F += ((l + 1) * (R / d) ** (2 * l + 1)) / d ** 2; return K * q * q * F; };
const averaged = (E, Z) => area((t) => (E * sin(t)) ** 2 / Z, 0, 2 * PI, 400) / (2 * PI);
const beams = (N, step) => { let [x, y] = [0, 0]; for (let i = 0; i < N; i++) { x += cos(i * step); y += sin(i * step); } return x * x + y * y; };
/** Extra distance from the second of two slits to a point far away. */
const extra = (d, a, L = 1e4) => { const [x, y] = [L * sin(a), L * cos(a)]; return (2 * x * d) / (hypot(x + d / 2, y) + hypot(x - d / 2, y)); };

/** Depth at which E'' = i k E falls by e: thin slabs, each passing on a fixed share q of the field. */
const skin = (k) => { const h = 1e-4; let [a, b] = [0, 0]; for (let i = 0; i < 5000; i++) { const [x, y] = [2 - a, k * h * h - b]; const n = x * x + y * y; [a, b] = [x / n, -y / n]; } return -h / log(hypot(a, b)); };

const tetra = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map((p) => p.map((x) => (x * 0.2) / sqrt(8)));
const flip = (V, rounds = 3000) => { // the disc between the plates, flight after flight: [speed after the lower plate, current], or nothing if it stops
  const [d, m] = [0.01, 1e-5]; const q = (E0 * PI * 1e-4 * V) / d; const up = (q * V) / d / m - g; const down = (q * V) / d / m + g; let v = 3; let T = 0;
  for (let i = 0; i < rounds; i++) { const a = v * v + 2 * up * d; if (a <= 0) return null; const s = sqrt(a); const w = 0.8 * s; const b = sqrt(w * w + 2 * down * d); T = (2 * d) / (v + s) + (2 * d) / (w + b); v = 0.8 * b; }
  return [v, (2 * q) / T];
};
const BUBBLE = 0.015; const AIR = 1.013e5;
const electric = (q, R) => -slope((r) => (K * q * q) / (2 * r), R) / (4 * PI * R * R);
const film = (R) => slope((r) => 2 * 0.025 * 4 * PI * r * r, R) / (4 * PI * R * R);
const grown = (q) => root((x) => { const R = BUBBLE + x; return (AIR + film(R) - electric(q, R)) * R ** 3 - (AIR + film(BUBBLE)) * BUBBLE ** 3; }, 0, 1e-3);
const DROP = root((r) => (4 / 3) * PI * r ** 3 * 1000 * g - PI * 1e-3 * 0.072, 1e-4, 1e-2);
const MOMENT = (1.2e6 * PI * 0.005 ** 3) / 6;
const between = (x) => (-M0 * 2 * MOMENT * MOMENT) / (4 * PI * x ** 3);
const DIRAC = 6.626e-34 / 1.602e-19;
/** Share of a monopole's flux through a loop of radius 5 cm at distance x, over the disc of the loop. */
const share = (x) => wide((s) => (s * x) / (2 * (s * s + x * x) ** 1.5), 1e-4 * x, 0.05, 4000);
const pull = (x) => slope(share, x, 1e-5);

checkExams({
  lessons: PHYSICS_LESSONS, topics: EM_EXAM_TOPICS,
  second: {
    'em-x-medan': [
      () => hypot(...coulomb([[2e-9, 0, 0, 0], [2e-9, 0.06, 0, 0]], [0.03, 0.06 * sin(60 * D), 0])) * 2e-9 * 1e6,
      () => { const E = ring(5e-9, 0.04); return E(top(E, 0.001, 0.2)); },
      () => { const E = ring(5e-9, 0.04); const [t] = follow((_, [z, v]) => [v, (-e * E(z)) / 9.109e-31], [1e-5, 0], (_, [z]) => z <= 0, 1e-11); return 1 / (4 * t) / 1e6; },
      () => { const E = disc(1, 0.1); return root((z) => E(z) - E(1e-5) / 2, 0.01, 0.3) * 100; },
      () => { const n = 1000; return hypot(...coulomb(Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) / n) * (PI / 2); return [(3e-9 * 0.05 * PI) / 2 / n, 0.05 * cos(a), 0.05 * sin(a), 0]; }), [0, 0, 0])); },
      () => { const d = 1e-12; const q = 6.2e-30 / d; return abs(coulomb([[q, d / 2, 0, 0], [-q, -d / 2, 0, 0]], [3e-10, 0, 0])[0]) * e * 1e9; },
    ],
    'em-x-potensial': [
      () => { const V = (x, y, z) => 2 * x * x * y - 3 * z; return hypot(slope((x) => V(x, 2, 1), 1), slope((y) => V(1, y, 1), 2), slope((z) => V(1, 2, z), 1)); },
      () => root((r) => 5.5 - wide((x) => (1.44 * 2 * 79) / x ** 2, r, 1e8), 5, 500),
      () => (1.44 / 2) * (area((r) => r ** 4 / 0.84 ** 6, 0, 0.84) + wide((r) => 1 / r ** 2, 0.84, 1e8)),
      () => pairs(tetra, (p, q) => (K * 9e-12) / hypot(...p.map((x, i) => x - q[i]))),
      () => { const s = tetra[0][0]; const W = wide((x) => coulomb(tetra.slice(1).map((p) => [3e-6, ...p]), [x, x, x])[0] * 3e-6 * 3, s, 1e6); return sqrt((2 * W) / 0.01); },
      () => { const V = (x) => 3 / abs(x) - 1 / abs(x - 8); return (root(V, 8.001, 100) - root(V, 0.1, 7.999)) / 2; },
    ],
    'em-x-gauss': [
      () => { const k = K * 4e-9; const face = (z, a, b) => area((x) => area((y) => z / (x * x + y * y + z * z) ** 1.5, a, b, 300), -0.5, 0.5, 300); return k * (face(1, -0.5, 0.5) + 4 * face(0.5, 0, 1)); },
      () => { const rho = (s) => (2e-6 * s) / 0.1; return K * area((s) => area((a) => (2 * PI * s * s * sin(a) * rho(s) * (0.05 - s * cos(a))) / (0.0025 + s * s - 0.1 * s * cos(a)) ** 1.5, 0, PI, 2000), 0, 0.1, 2000); },
      () => disc(3e-9, 1e4)(1) + disc(-1e-9, 1e4)(1.01),
      () => ((5e-6 / (2 * PI * E0)) * area((s) => s * area((a) => log(sqrt(9 + s * s - 6 * s * cos(a)) / s), 0, 2 * PI, 400), 0, 3, 2000)) / 1e4,
      () => K * 4e-6 * 2 * PI * area((a) => (chord(0.1, 0.02, PI - a) - 0.03) * cos(a) * sin(a), 0, PI),
      () => (1.44 * (1 - area((r) => 4 * r * r * exp(-2 * r), 0, 1))) / 0.0529 ** 2,
    ],
    'em-x-konduktor': [
      () => { const inner = -3; return 2 - inner; },
      () => { const q = root((x) => x / 0.02 - (8e-9 - x) / 0.06, 0, 8e-9); return (K * q) / 0.02 ** 2; },
      () => wide((s) => { const E = abs(coulomb([[2e-8, 0, 0, 0.05], [-2e-8, 0, 0, -0.05]], [s, 0, 0])[2]); return ((E0 * E * E) / 2) * 2 * PI * s; }, 1e-6, 1e3) * 1e6,
      () => area((s) => (E0 * abs(coulomb([[1, 0, 0, 0.05], [-1, 0, 0, -0.05]], [s, 0, 0])[2])) * 2 * PI * s, 0, 0.05),
      () => sphere(1e-8, 0.04, 0.1, 0) * 1e6, () => sphere(1e-8, 0.04, 0.1, 1) * 1e6,
    ],
    'em-x-kapasitor': [
      () => area((x) => (E0 * 0.1 * (x < 0.05 ? 4 : 1)) / 0.002, 0, 0.1) * 1e12,
      () => (E0 * 0.01 / area((z) => 1 / (z < 0.001 ? 4 : 1), 0, 0.002)) * 1e12,
      () => { const U = area((r) => (E0 * (K / r ** 2) ** 2 * 4 * PI * r * r) / 2, 0.05, 0.06); return 1e12 / (2 * U); },
      () => slope((x) => (E0 * 9e12 * 0.01 * x) / 2, 0.001), () => (1e-14 * area(() => 1, 0, 1.1)) / e / 1e3,
      () => area((x) => { const C = (10 + 40 * (1 - x)) * 1e-12; return ((5e-9) ** 2 * 40e-12) / (2 * C * C); }, 0, 1) * 1e6,
    ],
    'em-x-arus': [
      () => area((x) => 3.5e-5 / (PI * (0.001 + 0.01 * x) ** 2), 0, 0.1),
      () => root((l) => (8.5e28 * e * e * l * 1e-9) / (9.109e-31 * 1.57e6) - 5.96e7, 1, 200),
      () => wide((r) => 100 / (2 * PI * r * r), 0.5, 1e8),
      () => root((rho) => 2 * area((r) => (rho * 1e-3) / (2 * PI * r * 5e-4), 1, 2) - 4.4e-3, 1e-4, 1) * 1000,
      () => follow((_, [E]) => [-E / (1e12 * 6 * E0)], [1], (_, [E]) => E <= 0.5, 0.001)[0], () => area((r) => 100 / (2 * PI * r), 1, 5),
    ],
    'em-x-biot': [
      () => abs(biot(5, arc(0.02, 0, 1.5 * PI), [0, 0, 0])[2]) * 1e6,
      () => { const far = Array.from({ length: 6001 }, (_, i) => -0.02 * (exp(i / 500) - 1)); const wire = [...far.map((y) => [0.02, y, 0]).reverse(), ...arc(0.02, 0, PI), ...far.map((y) => [-0.02, y, 0])]; return abs(biot(5, wire, [0, 0, 0])[2]) * 1e6; },
      () => area((s) => loop(2e-6 * 1000 * s, s, 0), 0, 0.1, 100) * 1e12,
      () => root((z) => loop(1, 0.1, z) - loop(1, 0.1, 0) / 8, 0.05, 0.5) * 100,
      () => { let B = 0; for (let i = 0; i < 400; i++) B += loop(1.5, 0.05, ((i + 0.5) / 400 - 0.5) * 0.2); return B * 1000; },
      () => 62e-6 / loop(1 / (PI * 1e8), 1e4, 6.371e6) / 1e22,
    ],
    'em-x-ampere': [
      () => cylinder(30 / (PI * 4e-6), 0.002, 0.001) * 1000,
      () => { const J = 30 / (PI * 4e-6); return root((r) => cylinder(J, 0.002, 0.001) - cylinder(J, 0.002, r / 1000), 2.1, 20); },
      () => pipe(12, 0.001, 0.002, 0.0015) * 1000, () => area((r) => ((M0 * 400 * 3) / (2 * PI * r)) * 0.01, 0.05, 0.08) * 1e6,
      () => area((x) => 0.8 / (M0 * (x < 0.3 ? 3000 : 1)), 0, 0.302, 302000),
      () => { const F = 3 * PI; return -slope((r) => F * F / (2 * M0 * PI * r * r), 1) / (2 * PI) / 1e6; },
    ],
    'em-x-gaya': [
      () => halfTurn(e / 1.6726e-27, 50e-6, 4e5)[1] / 2, () => { const v = 1 / halfTurn(e / 1.6726e-27, 1.2, 1)[1]; return (1.6726e-27 * v * v) / 2 / e / 1e6; },
      () => 1 / (2 * halfTurn(e / 1.6726e-27, 1.2, 1e6)[0]) / 1e6,
      () => root((n) => 2.5e-3 / 0.001 - (5e-3 / (n * 1e22 * e * 0.001 * 1e-4)) * 0.3, 0.1, 100),
      () => { const x = (A) => halfTurn(e / (A * u), 0.1, sqrt((2 * e * 1000) / (A * u)))[1]; return (x(14) - x(12)) * 100; },
      () => root((I) => area(() => I * 0.4, 0, 0.25) - 0.02 * g, 0, 50),
    ],
    'em-x-faraday': [
      () => area((a) => (100 * 0.8 * 5e-4 * sin(a)) / 4, 0, PI) * 1000, () => area((r) => 0.6 * 40 * r, 0, 0.5),
      () => rod({ m: 0.1, R: 0.5, B: 0.8, l: 0.5, v: 4 }, (t) => t > 8, 0.001)[2], () => rod({ m: 0.1, R: 0.5, B: 0.8, l: 0.5, v: 4 }, (_, [v]) => v <= 2, 0.0001)[0],
      () => { const go = (T) => follow((_, [v, q]) => { const I = (0.4 * v - q / 0.25) / 0.02; return [(0.3 - 0.4 * I) / 0.1, I]; }, [0, 0], (t) => t >= T, 0.0005)[1]; return (go(2) - go(1)); },
      () => follow((_, [v]) => [g - (0.1 * ((0.1 * v) / 0.02)) / 0.01], [0], (t) => t > 1, 0.001)[1],
    ],
    'em-x-induktansi': [
      () => 2 * area((r) => (((M0 * 500) / (2 * PI * r)) ** 2 / (2 * M0)) * 2 * PI * r * 0.02, 0.04, 0.06) * 1000,
      () => { const B = 500 / area((x) => 1 / (M0 * (x < 0.314 ? 1000 : 1)), 0, 0.315, 315000); return 500 * B * 4e-4 * 1000; },
      () => { const n = 1.5 / (M0 * 100); return (area((I) => M0 * n * n * 0.3 * I, 0, 100)) / 1000; },
      () => area((r) => (M0 / (2 * PI)) * (1 / r + 1 / (0.01 - r)), 0.001, 0.009) * 1e6,
      () => area((z) => loop(1500, 0.02, z), -4, 4, 8000) * 40 * PI * 4e-4 * 1e6,
      () => { const M = root((x) => 9 - 2 * x - (3 + 2 * x), 0, 5); return M / sqrt(2 * (9 - 2 * M - 2)); },
    ],
    'em-x-maxwell': (() => {
      const w = 2e6 * PI; const E = (t) => (200 * sin(w * t)) / 0.002; const dot = slope(E, 0, 1e-12); const B = (r) => (M0 * E0 * area((s) => dot * 2 * PI * s, 0, r, 2000)) / (2 * PI * r);
      return [
        () => area((s) => E0 * dot * 2 * PI * s, 0, 0.06), () => B(0.06) * 1e6, () => B(0.02) * 1e6,
        () => (area((r) => (B(r) ** 2 / (2 * M0)) * 2 * PI * r, 0, 0.06, 500) / ((E0 * 1e10 * PI * 0.0036) / 2)) * 1e7,
        () => root((a) => 5 * sin(60 * D) * cos(a) - cos(60 * D) * sin(a), 0.1, PI / 2) / D,
        () => 0.01 / slope((t) => 10 * E0 * sin(w * t), 0, 1e-12),
      ];
    })(),
    'em-x-gelombang': [
      () => root((E) => averaged(E, 376.7) * 4 * PI * 9 - 0.1, 0, 10), () => root((E) => averaged(E, 376.7) * 1e-6 - 0.005, 0, 1e5),
      () => { const h = 6.626e-34; const f = c / 1.07e-6; return (1000 / (h * f)) * 2 * (h / 1.07e-6) * 1e6; },
      () => skin((100 * PI * M0) / 2.65e-8) * 1000,
      () => { const v = 1 / sqrt(4 / c ** 2); return ((v / 2.4e9) * 1000) / 4; },
      () => root((r) => (1361 / c) * PI * r * r * 1e-12 - (4 / 3) * PI * r ** 3 * 1e-18 * 2000 * 5.93e-3, 0.01, 10),
    ],
    'em-x-interferensi': [
      () => top((a) => beams(8, (2 * PI * 2000 * sin(a * D)) / 633), 37, 42),
      () => { let m = 0; while (extra(2e-6, 89.999 * D) > (m + 1) * 633e-9) m++; return m; },
      () => { const wave = (x) => area((s) => cos((2 * PI * s * (x / 1.5)) / 532e-9), -5e-5, 5e-5, 2000); return 2 * root(wave, 0.004, 0.012) * 1000; },
      () => { const [a, b] = [(1 - 1.45) / 2.45, (1.45 - 1.33) / 2.78]; const glow = (d) => { const f = (4 * PI * 1.45 * d) / 580; return (a + b * cos(f)) ** 2 + (b * sin(f)) ** 2; }; return top(glow, 1, 199); },
      () => beams(4, 60 * D) / 16, () => top((s) => beams(12, PI * sin(25 * D) - s * D), 66, 86),
    ],
    'em-o-pingpong': [
      () => slope((V) => area((E) => E0 * E, 0, V / 0.01) * PI * 1e-4 * 0.01, 3000) * 1e9,
      () => root((V) => area((E) => E0 * E, 0, V / 0.01) * PI * 1e-4 - 1e-5 * g, 100, 1e4) / 1000,
      () => flip(5000)[0], () => flip(5000)[1] * 1e6, () => { let [a, b] = [100, 3000]; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (flip(m)) b = m; else a = m; } return b; },
      () => (flip(1e6)[1] / 1e12) * 1e15,
      () => { const V = root((x) => { const A = (E0 * PI * 1e-4 * x * x) / 0.01 / 1e-5; return 0.64 * (A + 0.098) - (0.098 - A); }, 100, 2000); const q = (E0 * PI * 1e-4 * V) / 0.01; const a = (q * V) / 1e-7; // from the top, both ways
        const fall = follow((_, [, v]) => [v, a + g], [0, 0], (_, [z]) => z >= 0.01, 1e-6)[0]; const back = follow((_, [, v]) => [v, g - a], [0, 0], (_, [z]) => z >= 0.01, 1e-6)[0]; return ((2 * q) / (fall + back)) * 1e9; },
      () => -slope((d) => (E0 * PI * 0.01 * 9e6) / (2 * d), 0.01) * 1000,
    ],
    'em-o-gelembung': [
      () => film(BUBBLE), () => electric(4e-8, BUBBLE), () => root((q) => electric(q * 1e-9, BUBBLE) - film(BUBBLE), 1, 100), () => grown(4e-8) * 1e6,
      () => root((q) => 1.3 * (((BUBBLE + grown(q * 1e-9)) ** 3 - BUBBLE ** 3) / 3) - 1e-4 * BUBBLE ** 2, 100, 1000),
      () => { const q = root((x) => 1.3 * (((BUBBLE + grown(x * 1e-9)) ** 3 - BUBBLE ** 3) / 3) - 1e-4 * BUBBLE ** 2, 100, 1000); return (K * q * 1e-9) / BUBBLE ** 2 / 3e6; },
      () => root((T) => ((1.3 * 300) / T) * ((AIR + film(BUBBLE)) / AIR) * BUBBLE ** 3 + 3 * BUBBLE ** 2 * 1e-4 - 1.3 * BUBBLE ** 3, 250, 400),
      () => root((v) => 6 * PI * 1.8e-5 * BUBBLE * v - 4 * PI * BUBBLE ** 2 * 1e-4 * g, 0, 10),
    ],
    'em-o-kelvin': [
      () => DROP * 1000,
      () => root((V) => electric((V * 1000 * DROP) / K, DROP) - slope((r) => 0.072 * 4 * PI * r * r, DROP) / (4 * PI * DROP ** 2), 0.1, 100),
      () => ((2000 * DROP) / K) * 1e9,
      () => follow((_, [a, b]) => [(2 * DROP * b) / K / 2e-11, (2 * DROP * a) / K / 2e-11], [1, 1], (_, [a]) => a >= 1000, 0.05)[0],
      () => root((V) => ((V * 1000) ** 2 * DROP) / K - area(() => (4 / 3) * PI * DROP ** 3 * 1000 * g, 0, 0.3), 0.1, 100),
    ],
    'em-o-magnet': [
      () => area((z) => PI * (0.0025 ** 2 - z * z) * 1.2e6, -0.0025, 0.0025) * 1000, () => slope(between, 0.005),
      () => { let F = 0; for (let k = 1; k < 1000; k++) F += slope(between, 0.005 * k); return (F / (7500 * g * (PI / 6) * 0.005 ** 3)) * 0.005; },
      () => wide((x) => slope(between, 2 * x), 0.0025, 10) * 1000,
      () => { let B = 0; for (let k = 0; k < 200000; k++) B += (M0 * 2 * MOMENT) / (4 * PI * (0.1025 + 0.005 * k) ** 3); return B * 1e6; },
      () => { const m = area((z) => 1.2e6 * PI * 1e-4, 0, 0.002); return slope((x) => (-M0 * 2 * m * m) / (4 * PI * x ** 3), 0.2) * 1000; },
      () => ((M0 * 2400) / (2 * PI * 0.005)) * 2400 * (PI * 0.02),
      () => { const at = ([x, y], s) => { const d2 = x * x + y * y; return ((M0 * MOMENT * MOMENT * s) / (4 * PI * d2 ** 1.5)) * (1 - (3 * x * x) / d2); }; const a = 0.005; return -(at([a, 0], 1) + at([-a, 0], 1) + at([0, a], -1) + at([0, -a], -1)) * 1000; },
    ],
    'em-o-monopol': [
      () => whole(((2 * DIRAC) / (DIRAC / 2)) * (share(1e-6) - share(20))),
      () => (DIRAC * 1000 * (share(1e-5) - share(1e-3)) / (1e-3 - 1e-5)) * 1e12, () => ((DIRAC * 2 * (share(1e-6) - share(20))) / 2e-7) * 1e9,
      () => area(() => 1.68e-8 / (PI * 2.5e-7), 0, 2 * PI * 0.05) * 1000,
      () => ((2 * area((x) => (M0 * 100 * pull(x)) ** 2 / 6.72e-3, 2e-5, 1, 3000)) / 0.01) * 1000,
      () => sqrt(2 * g * 0.2) / ((2 * area((x) => (M0 * 100 * pull(x)) ** 2 / 6.72e-3, 2e-5, 1, 3000)) / 0.01),
    ],
  },
});

const AGAIN = {
  'medan-cincin': ({ Q, R, z }) => ring(Q * 1e-9, R / 100)(z / 100),
  'kerja-segitiga': ({ n, p, q, s }) => pairs([[p, 0, 0], [q, 3 * n, 0], [s, 0, 4 * n]], (a, b) => (K * a[0] * b[0] * 1e-12) / (hypot(a[1] - b[1], a[2] - b[2]) / 100)) * 1000,
  'bola-merata': ({ rho, R, s }) => ball(rho * 1e-6, R / 100, s / 100),
  'bayangan-bola': ({ q, R, d }) => sphere(q * 1e-9, R / 100, d / 100, 0) * 1e6,
  'kapasitor-lapis': ({ a, b, k, l, A }) => (E0 * A * 1e-4 / (area((z) => 1 / (z < a ? k : l), 0, a + b, Math.round((a + b) * 1000)) / 1000)) * 1e12,
  'kerucut-terpotong': ({ rho, a, b, L }) => area((x) => (rho * 1e-6 * L * 0.01) / (PI * ((a + (b - a) * x) * 1e-3) ** 2), 0, 1),
  'loop-persegi-panjang': ({ a, b, I }) => { const [x, y] = [a / 200, b / 200]; const k = [[x, -y, 0], [x, y, 0], [-x, y, 0], [-x, -y, 0]]; return biot(I, k.flatMap((p, i) => line(p, k[(i + 1) % 4], 1000)), [0, 0, 0])[2] * 1e6; },
  'pipa-berarus': ({ a, b, s, I }) => pipe(I, a / 1000, b / 1000, s / 1000) * 1e6,
  'jejak-ion': ({ M, V, B }) => halfTurn(e / (M * u), B, sqrt((2 * e * V) / (M * u)))[1] * 50,
  'batang-rel': ({ t, ...x }) => rod(x, (s) => s >= t - t / 4000, t / 2000)[1],
  'toroida-persegi': ({ N, a, b, h }) => 2 * area((r) => (((M0 * N) / (2 * PI * r)) ** 2 / (2 * M0)) * 2 * PI * r * h * 0.01, a / 100, b / 100) * 1e6,
  'celah-berubah': ({ R, I, s }) => cylinder(I / (PI * (R / 100) ** 2), R / 100, s / 100) * 1e6,
  'pemancar-jauh': ({ P, s }) => root((E) => averaged(E, 376.73) * 4 * PI * s * s - P, 0, 1e4) * 1000,
  'orde-kisi': ({ n, lam, m }) => root((a) => extra(1e-3 / n, a) - m * lam * 1e-9, 0, PI / 2) / D,
};
test('electricity and magnetism practice answers agree with a second calculation', () => checkProblems({ lessons: PHYSICS_LESSONS, problems: EM_PROBLEMS, again: AGAIN }));

test('the numbers in the worked examples', () => {
  const near = (x, y, tol = 0.01) => assert.ok(abs(x - y) <= abs(y) * tol, `${x} and ${y}`);
  near(hypot(...coulomb([[3e-9, 0, 0, 0], [-2e-9, 0.04, 0, 0]], [0, 0.03, 0])), 2.63e4);
  near(coulomb(Array.from({ length: 2000 }, (_, i) => [5e-12, ((i + 0.5) / 2000 - 0.5) * 0.2, 0, 0]), [0, 0.05, 0])[1], 1.61e4);
  near(pairs([[0, 0], [0.1, 0], [0, 0.1], [0.1, 0.1]], (p, q) => (K * 1e-12) / hypot(p[0] - q[0], p[1] - q[1])), 0.487);
  near((0.6 * 1.44 * 92 ** 2) / 7.4, 988); near((100 * 6.371e6 ** 2) / K, 4.5e5, 0.02);
  near(area((r) => (3e6 * 1e-3) / r, 1e-3, 5e-3), 4830);
  near(wide((x) => 1.44 / (4 * x * x), 1, 1e8), 0.36); near(((0.36 * e) / 1e-9) * 1e12, 57.7);
  near(E0 / ((1 / 3.9 + 3 / 22) * 1e-9), 0.0225); near((E0 * 4 * 0.1 * 1e6) / 0.002, 1.77e-3);
  near(1e7 / (8.5e28 * e), 7.3e-4); near(area((r) => 1e13 / (2 * PI * r * 100), 0.5, 2), 2.2e10);
  const side = 0.05; const square = [[side, -side, 0], [side, side, 0], [-side, side, 0], [-side, -side, 0]];
  near(biot(5, square.flatMap((p, i) => line(p, square[(i + 1) % 4], 1000)), [0, 0, 0])[2], 56.6e-6);
  near(2 * loop(100, 0.15, 0.075), 0.599e-3);
  near(cylinder(10 / (PI * 1e-6), 1e-3, 4.5e-3) - pipe(10, 4e-3, 5e-3, 4.5e-3), 0.235e-3); assert.ok(abs(cylinder(10 / (PI * 1e-6), 1e-3, 6e-3) - pipe(10, 4e-3, 5e-3, 6e-3)) < 1e-8);
  near((M0 * 1000) / (0.4 / 4000 + 0.001), 1.14); near(halfTurn(e / 9.109e-31, 0.005, 2.65e7)[1] / 2, 0.03, 0.02); near((1e-3 * 0.1) / (1e22 * e * 1e-5), 6.2e-3);
  near(200 * 0.5 * 0.01 * 100 * PI, 314); near((0.05 * g * 0.2) / 0.04, 2.45); near(((100 * PI) ** 2 * 0.35e-3 ** 2) / (24 * 4.7e-7), 1070);
  near((M0 * 1e6 * PI * 1e-4) / 0.2, 1.97e-3); near((M0 / (2 * PI)) * log(5), 0.322e-6); near((M0 / 0.4) * PI * 25e-6, 247e-12); near(1e-3 * 2 / (2 * M0), 796);
  near(cylinder(2 / (PI * 0.0025), 0.05, 0.03), 4.8e-6); near(4 / (2 * PI * 80 * E0), 0.9e9); near(sqrt(2 * 377 * 1361), 1013); near(1361 / c, 4.5e-6, 0.02);
});
