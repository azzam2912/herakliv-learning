// The electromagnetics lessons: every practice and exam answer worked out a second way, mostly from the fields or a ladder of small steps.
import test from 'node:test';
import assert from 'node:assert/strict';
import { PHYSICS_LESSONS } from '../src/data/physics/lessons.js';
import { EG_PROBLEMS } from '../src/data/physics/problems-eg.js';
import { EG_EXAM_TOPICS } from '../src/data/physics/exams-eg.js';
import { checkExams, checkProblems } from './track.js';

const { PI, SQRT2, abs, acos, atan2, cos, cosh, exp, expm1, hypot, log, log10, log1p, max, sin, sqrt } = Math;
const D = PI / 180;
const C = 2.998e8; const E0 = 8.854e-12; const U0 = 4e-7 * PI; const N0 = 376.7;
const e = 1.602e-19; const me = 9.109e-31; const h = 6.626e-34;

const area = (f, a, b, n = 4000) => { const d = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * d); return s * d; };
const root = (f, a, b) => { const up = f(a) < 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if ((f(m) < 0) === up) a = m; else b = m; } return (a + b) / 2; };
const slope = (f, x, d) => (f(x + d) - f(x - d)) / (2 * d);
/** Largest value of f on [a, b], and where. */
const top = (f, a, b, n = 2000) => { let k = a; for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; if (f(x) > f(k)) k = x; } let [p, q] = [k - (b - a) / n, k + (b - a) / n]; for (let i = 0; i < 80; i++) { const [u, v] = [p + (q - p) / 3, q - (q - p) / 3]; if (f(u) < f(v)) p = u; else q = v; } return [f((p + q) / 2), (p + q) / 2]; };
const solve = (A, b) => { const m = A.map((r, i) => [...r, b[i]]); const n = b.length; for (let i = 0; i < n; i++) { const p = m.slice(i).reduce((k, r, j) => (abs(r[i]) > abs(m[k][i]) ? i + j : k), i); [m[i], m[p]] = [m[p], m[i]]; for (let j = 0; j < n; j++) if (j !== i) { const f = m[j][i] / m[i][i]; m[j] = m[j].map((x, k) => x - f * m[i][k]); } } return m.map((r, i) => r[n] / r[i]); };

// Complex numbers as [re, im].
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const div = (a, b) => { const n = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; };
const root2 = (a) => { const r = sqrt(hypot(...a)); const t = atan2(a[1], a[0]) / 2; return [r * cos(t), r * sin(t)]; };
const size = (a) => hypot(...a);
const mirror = (z, z0) => div(sub(z, [z0, 0]), add(z, [z0, 0]));
const db = (x) => 10 * log10(x);

/** Two leaky layers followed in time until steady: [E1, E2, charge] in V/m and C/m². */
const layers = ({ d1, d2, k1, k2, s1, s2, V }, time) => {
  const split = (q) => solve([[d1, d2], [-k1 * E0, k2 * E0]], [V, q]); // voltages add up, D jumps by q
  const tau = (E0 * (d1 * k2 + d2 * k1)) / (d1 * s2 + d2 * s1); let q = 0; const n = 20000; const dt = (time ?? 25 * tau) / n;
  const rate = (x) => { const [a, b] = split(x); return s1 * a - s2 * b; };
  for (let i = 0; i < n; i++) q += dt * rate(q + (dt / 2) * rate(q));
  return [...split(q), q];
};
/** Voltage in a box a wide and b high with only the lid live, from a series along the height instead of the width. */
const lid = (a, b, V, x, y) => { let s = (V * y) / b; for (let n = 1; n < 400; n++) s += ((2 * V * (n % 2 ? -1 : 1)) / (n * PI)) * sin((n * PI * y) / b) * (cosh((n * PI * (x - a / 2)) / b) / cosh((n * PI * a) / (2 * b)) || exp((-n * PI * (a / 2 - abs(x - a / 2))) / b)); return s; };
/** Power through a layer of impedance z, propagation constant g and thickness t between two media of impedance N0. */
const through = (z, g, t) => { const grow = (s) => { const r = exp(s * g[0] * t); return [r * cos(s * g[1] * t), r * sin(s * g[1] * t)]; }; const [p, m] = [grow(1), grow(-1)]; const ch = mul([0.5, 0], add(p, m)); const sh = mul([0.5, 0], sub(p, m)); const n = [N0, 0]; return size(div([2, 0], add(mul([2, 0], ch), mul(sh, add(div(z, n), div(n, z)))))) ** 2; };
/** Share of power reflected from the matched fields E and H at a boundary; `s` or `p` polarisation. */
const reflect = (n, q, kind) => { const c = cos(q); const k = sqrt(1 - (sin(q) / n) ** 2); const [a, b] = kind === 's' ? [[[1, -1], [c, n * k]], [-1, c]] : [[[1, -n], [c, k]], [-1, c]]; return solve(a, b)[0] ** 2; };
/** Load voltage after time t (in delays) from the two characteristics of the line, step after step. */
const characteristic = ({ V, Rs, Z, RL }, t) => { // forward a = v + Zi, backward b = v - Zi
  let [a, b] = [0, 0]; let v = 0;
  for (let k = 0; k <= t; k++) { const source = (V * Z + Rs * b) / (Z + Rs); const next = 2 * source - b; const load = (a * RL) / (RL + Z); const back = 2 * load - a; v = load; [a, b] = [next, back]; }
  return v;
};
/** Impedance seen through a line of l wavelengths, as 4000 small LC cells. */
const ladder = (load, Z, l) => { const n = 4000; const x = (2 * PI * l) / n; let z = load; for (let i = 0; i < n; i++) { z = add(z, [0, (Z * x) / 2]); z = div([1, 0], add(div([1, 0], z), [0, x / Z])); z = add(z, [0, (Z * x) / 2]); } return z; };
const wire = (s, F) => { const d = sqrt(1 / (PI * F * U0 * s)); const n = 20000; const dx = (20 * d) / n; let [heat, re, im] = [0, 0, 0]; for (let i = 0; i < n; i++) { const u = ((i + 0.5) * dx) / d; heat += (exp(-2 * u) * dx) / s; re += exp(-u) * cos(u) * dx; im += exp(-u) * sin(u) * dx; } return heat / (re * re + im * im); }; // resistance of a unit-wide strip
/** Q of the TE101 mode of a cube from sums over its fields. */
const cavity = (a, s) => {
  const k = PI / a; const w = SQRT2 * k * C; const H = 1 / (w * U0); const Rs = 1 / (s * sqrt(1 / (PI * (w / 2 / PI) * U0 * s))); // E = sin kx sin kz along y
  const half = area((x) => sin(k * x) ** 2, 0, a, 200); const other = area((x) => cos(k * x) ** 2, 0, a, 200);
  const W = (E0 / 2) * half * half * a; const face = (k * H) ** 2;
  const loss = (Rs / 2) * face * (2 * half * a + 2 * half * a + 2 * (half * other + other * half)); return (w * W) / loss;
};
const cubeF = (a) => root((f) => ((2 * PI * f) / C) ** 2 - 2 * (PI / a) ** 2, 1e8, 1e11);
/** Transmission through a waveguide: k along it from the wave equation. */
const along = (a, f) => sqrt(((2 * PI * f) / C) ** 2 - (PI / a) ** 2);
/** Q0 for a measured loaded Q and reflection r on the right side of critical coupling. */
const unload = (QL, r, over) => root((q) => { const qe = 1 / (1 / QL - 1 / q); return (over ? 1 : -1) * ((q - qe) / (q + qe)) - r; }, over ? 2 * QL * 1.000001 : QL * 1.0000001, over ? 1e4 * QL : 2 * QL);
/** Watts radiated by a short dipole: the far field squared over a sphere. */
const sphere = (I, l, k) => area((q) => (((N0 * k * I * l * sin(q)) / (4 * PI)) ** 2 / (2 * N0)) * 2 * PI * sin(q), 0, PI);
/** TE modes of a slab: sign changes of the even and odd conditions, away from the poles. */
const slab = (n1, n2, d, lam) => { const V = ((PI * d) / lam) * sqrt(n1 * n1 - n2 * n2); let n = 0; for (const f of [(u) => u * sin(u) - sqrt(V * V - u * u) * cos(u), (u) => u * cos(u) + sqrt(V * V - u * u) * sin(u)]) { let last = f(1e-6 * V); for (let i = 1; i <= 40000; i++) { const v = f((V * i) / 40001); if (v * last < 0) n++; last = v; } } return n; };

const AGAIN = {
  'silinder-bermuatan': ({ n, a, rho, k }) => { const R = a / 100; return area((x) => rho * 1e-6 * (x / R) ** n * 2 * PI * x, 0, R) / (2 * PI * R * k * E0) / 1000; },
  'muatan-antar-lapis': (x) => layers({ ...x, d1: x.d1 / 1000, d2: x.d2 / 1000, s1: x.s1 * 1e-13, s2: x.s2 * 1e-13 })[2] * 1e6,
  'sumbu-elips': ({ a, b, p }) => top((t) => hypot(a * cos(t), b * cos(t + p * D)), 0, PI)[0],
  // The same reactance as a coil and a capacitor in series that hold these energies.
  'reaktansi-energi': ({ I, F, m, e: el }) => { const w = 2 * PI * F * 1e6; const i = I / 1000; const L = (4 * m * 1e-9) / i ** 2; const Cap = i ** 2 / (4 * w * w * el * 1e-9); return w * L - 1 / (w * Cap); },
  'elektromagnet-angkat': ({ N, I, g, A, l, mu }) => { const L = (x) => (N * N * U0 * A * 1e-4) / (2 * x + (l * 0.01) / mu); return -0.5 * I * I * slope(L, g * 1e-3, 1e-7); },
  'pusat-kotak': ({ a, b, V }) => lid(a, b, V, a / 2, b / 2),
  'perisai-logam': ({ s, F, t }) => { const w = 2 * PI * F * 1e6; const g = root2(mul([0, w * U0], [s * 1e7, w * E0])); return -db(through(div([0, w * U0], g), g, t * 1e-6)); },
  'pantulan-miring': ({ n, q }) => 50 * (reflect(n, q * D, 's') + reflect(n, q * D, 'p')),
  'pantulan-kedua': (x) => characteristic(x, 4),
  'impedansi-masuk': ({ Z, l, R, X }) => size(ladder([R, X], Z, l)),
  'q-dari-pantulan': ({ F, w, r, over }) => unload((F * 1000) / w, r, over),
  'pulsa-di-pandu': ({ a, L, F }) => (L * slope((w) => along(a * 1e-3, w / (2 * PI)), 2 * PI * F * 1e9, 1e6)) * 1e9,
  'q-kubus': ({ a, s }) => cavity(a * 1e-3, s * 1e7),
  'efisiensi-antena-pendek': ({ l, F, R }) => { const P = sphere(1, l / 100, (2 * PI * F * 1e6) / C); return (100 * P) / (P + R / 2); },
  'anggaran-radio': ({ P, a, b, r, F }) => { const S = (P * 10 ** (a / 10)) / (4 * PI * (r * 1000) ** 2); const lam = C / (F * 1e9); return db((S * 10 ** (b / 10) * lam * lam) / (4 * PI) / 1e-3); },
  // The mean of the reflected phases over a bell curve of errors.
  'piringan-kasar': ({ d, F, e: err }) => { const lam = C / (F * 1e9); const mean = area((x) => (exp((-x * x) / 2) / sqrt(2 * PI)) * cos((4 * PI * x * err * 1e-3) / lam), -9, 9); return db(((4 * PI * PI * d * d) / 4 / lam ** 2) * mean * mean); },
  'mode-lembaran': ({ n1, n2, lam, d }) => slab(n1, n2, d, lam),
};
test('electromagnetics practice answers agree with a second calculation', () => checkProblems({ lessons: PHYSICS_LESSONS, problems: EG_PROBLEMS, again: AGAIN }));

const two = { d1: 0.5e-3, d2: 1.5e-3, k1: 3, k2: 5, s1: 2e-13, s2: 1e-13, V: 600 };
const tip = (t) => [3 * cos(t), 2 * cos(t + 60 * D)];
const longest = top((t) => hypot(...tip(t)), -PI / 2, PI / 2);
const coax = (V) => { const cap = (2 * PI * 2.2 * E0) / log(3.5); return (V * V * cap * C) / sqrt(2.2) / 2; }; // stored energy per metre moving at its speed
const glare = ['s', 'p'].map((k) => 100 * reflect(1.33, 75 * D, k));
/** Pull from the field energy of the MEMS plate: the first resting point of the total. */
const rest = (V) => { let [x, v] = [0, 0]; for (let i = 0; i < 200000; i++) { const F = (E0 * 4e-8 * V * V) / (2 * (3e-6 - x) ** 2) - 4 * x; v = 0.999 * v + F * 1e-3; x += v * 1e-3; } return x; };
/** Sphere with ε_r = 6 in 500 kV/m: the field A inside and the strength B of the dipole field outside, from matching φ and D. */
const ball = solve([[1, 1], [6, -2]], [500, 500]);
const antenna = (d) => ladder([30, -45], 75, d);
const voltage = (d) => { const g = mirror(antenna(d), 75); return size(add([1, 0], g)); };
const dip = top((d) => -voltage(d), 0.001, 0.4, 60)[1];
const box = (m, n, p) => (C / 2) * sqrt((m / 0.04) ** 2 + (n / 0.02) ** 2 + (p / 0.05) ** 2);
/** Stored energy of the second resonator: fill it step by step from an incoming 2 W. */
const fill = () => { const w = 2 * PI * 6e9; const [g0, ge] = [w / (20000 / 3) / 2, w / (20000 / 7) / 2]; let a = 0; const dt = 1e-10; for (let i = 0; i < 200000; i++) { const f = (x) => -(g0 + ge) * x + sqrt(2 * ge) * sqrt(2); a += dt * f(a + (dt / 2) * f(a)); } return a * a; };
const airy = (df) => { const r = 0.98; const p = (2 * PI * df * 0.1) / C; return (1 - r) ** 2 / size([1 - r * cos(p), r * sin(p)]) ** 2; };
const [wa, wb] = [10.668e-3, 4.318e-3];
/** Free electron circling at 3 T: energy lost turn by turn. */
const cool = () => { const w = (e * 3) / me; let E = 1; let t = 0; const T = 1e-5; while (E > 1 / Math.E) { const v2 = (2 * E) / me; const P = (e * e * w * w * v2) / (6 * PI * E0 * C ** 3); E -= P * T; t += T; } return t; };
const array = (q) => { let s = [0, 0]; for (let n = 0; n < 16; n++) { const p = n * PI * (sin(q) - sin(45 * D)); s = add(s, [cos(p), sin(p)]); } return size(s); };
const bessel = (x) => area((t) => cos(t - x * sin(t)), 0, PI, 400) / PI; // J1
const bessel0 = (x) => area((t) => cos(x * sin(t)), 0, PI, 400) / PI;
const tent = (x) => 1 - 2 * abs(x);
const beam = (z) => { const lam = 532e-9; const q = [0, PI / lam]; const back = div([1, 0], add([z, 0], q)); return sqrt(-lam / (PI * back[1])); }; // complex beam parameter
const w0 = 2 * PI * 2e8;
const dot = (R, L) => { const y = add([1 / R, 0], [0, w0 * 0.5e-12]); return add([0, w0 * L], div([1, 0], y)); };
const pipe = (w) => { const tau = (U0 * 3.5e7 * 1e-4 * 0.03) / 2; return div([0, w * 5e-3], [1, w * tau]); }; // coil around a one-turn secondary that shares all its flux
const quality = (w, R) => { const z = pipe(w); return z[1] / (z[0] + R); };
/** Phase per cell of the LC chain, from the eigenvalue of one cell's chain matrix. */
const phase = (f) => { const w = 2 * PI * f; const [zl, yc] = [w * 1e-4, w * 1e-9]; return acos((1 + (1 - zl * yc)) / 2); };

checkExams({
  lessons: PHYSICS_LESSONS, topics: EG_EXAM_TOPICS,
  second: {
    'eg-x-maxwell': [
      () => area((x) => 30e-6 * cos((PI * x) / 0.04), 0, 0.02) / (3 * E0) / 1000,
      () => root((f) => 2 * PI * f * 15 * E0 - 0.01, 1e5, 1e9) / 1e6,
      () => top((t) => slope((u) => -2e-6 * cos(2 * PI * 1e8 * u), t, 1e-13), 0, 1e-8)[0],
      () => (area((x) => (2 * PI * 1e7 * 1e5 * 2 * PI * x) / C ** 2, 0, 0.05) / (2 * PI * 0.05)) * 1e6,
      () => { const pole = (z) => area((x) => (800 * x * z) / (2 * (x * x + z * z) ** 1.5), 0, 0.01, 20000); return -2 * pole(0.5e-3); }, // magnetic charge on both faces
    ],
    'eg-x-batas': [
      () => { const [n, t] = [2.2 * cos(40 * D) / 10, sin(40 * D)]; return atan2(t, n) / D; },
      () => sqrt(sin(40 * D) ** 2 + ((2.2 * cos(40 * D)) / 10) ** 2),
      () => { const [n, t] = [cos(89 * D), sin(89 * D) / 2000]; return atan2(t, n) / D; },
      () => layers(two, 1e-3)[0] / 1000,
      () => layers(two)[0] / 1000,
      () => { const end = layers(two)[2]; return root((t) => layers(two, t)[2] / end - (1 - exp(-1)), 10, 2000); },
      () => layers(two)[2] * 1e6,
    ],
    'eg-x-bidang': [
      () => root((f) => ((2 * PI * f) / (C / 2)) ** 2 - PI * PI * (4 + 4 + 1), 1e6, 1e9) / 1e6,
      () => (C / 2) * 4 * E0 * area((t) => (20 * cos(2 * PI * t)) ** 2, 0, 1),
      () => longest[0],
      () => { const [x, y] = tip(longest[1]); return atan2(y, x) / D; },
      () => { const best = (s) => { const re = area((t) => tip(t)[0] * cos(t) + s * tip(t)[1] * sin(t), 0, 2 * PI); const im = area((t) => tip(t)[0] * sin(t) - s * tip(t)[1] * cos(t), 0, 2 * PI); return (re * re + im * im) / (2 * PI * PI); }; return (100 * max(best(1), best(-1))) / 13; },
      () => { let v = [cos(0), sin(0)]; for (let i = 1; i < 6; i++) { const u = [cos(18 * i * D), sin(18 * i * D)]; const p = v[0] * u[0] + v[1] * u[1]; v = [p * u[0], p * u[1]]; } return 50 * (v[0] ** 2 + v[1] ** 2); },
    ],
    'eg-x-poynting': [
      () => coax(50),
      () => { const S = (x) => { const E = 50 / (x * log(3.5)); return (E * E * 2.2 * E0 * C) / sqrt(2.2) / 2; }; return top((x) => S(x), 0.5e-3 + 1e-9, 1.75e-3, 4000)[0] / 1e6; },
      () => { const w = 2 * PI * 1e8; return w * ((4 * 2e-9) / 0.0025) - (4 * w * 5e-9) / 0.0025; },
      () => root((c) => 1 / (2 * PI * 1e8 * c) - 3015.93, 1e-14, 1e-11),
      () => { const photon = (h * C) / 500e-9; return (((1361 * 400) / photon) * ((2 * h) / 500e-9) / 10) * 1000; },
      () => { const p = 1 / C; const into = [p * sin(60 * D), p * cos(60 * D)]; const out = [into[0], -into[1]]; return hypot(into[0] - out[0], into[1] - out[1]) * 1e9; },
    ],
    'eg-x-gaya': [
      () => sqrt(top((x) => (2 * 4 * x * (3e-6 - x) ** 2) / (E0 * 4e-8), 0, 2.9e-6)[0]),
      () => rest(8) * 1e6,
      () => -0.5 * 0.25 * slope((x) => (250000 * U0 * 5e-4) / (2 * x + 1e-4), 0.5e-3, 1e-7),
      () => -0.5 * 0.64 * slope((x) => 0.04 / (1 + x / 1e-3), 0.5e-3, 1e-7),
      () => 2 * area((x) => 0.32 * (0.04 / 1e-3) / (1 + x / 1e-3) ** 2, 0, 0.5e-3) * 1000, // twice the work done
      () => { const n = 12 / U0; return area((s) => n * 12 * (1 - s), 0, 1) / 1e6; }, // the field falls linearly through the winding
    ],
    'eg-x-laplace': [
      () => lid(1, 1, 80, 0.5, 0.5) + lid(1, 1, 40, 0.5, 0.5),
      () => lid(2, 1, 100, 1, 0.5),
      () => root((y) => { let s = 0; for (let n = 1; n < 40; n += 2) s += (4 / (n * PI)) * sin((n * PI) / 2) * exp(-n * PI * y); return s - 0.01; }, 0.5, 5),
      () => ball[0],
      () => 500 + 2 * ball[1],
      () => E0 * 5 * ball[0] * 1000 * ((4 / 3) * PI * 8e-9) * 1e12,
    ],
    'eg-x-rugi': [
      () => 1e6 / root2([0, 2 * PI * 2.4e9 * U0 * 5.8e7])[0],
      () => wire(5.8e7, 2.4e9) / (PI * 0.5e-3),
      () => { const w = 2 * PI * 9e8; return 100 / root2(mul([0, w * U0], [0.94, w * 55 * E0]))[0]; },
      () => root((n) => sqrt((n * 1e18 * e * e) / (me * E0)) - 2 * PI * 1e10, 0.1, 10),
      () => { const [L, n] = [9.26e19, 1e4]; const late = (f) => { const x = (4 * 40.3 * n) / (2 * f * f); return (L / C) * expm1(-0.5 * log1p(-x)); }; return late(4e8) - late(1.4e9); }, // L/v_g - L/c
    ],
    'eg-x-fresnel': [
      () => glare[0], () => glare[1], () => (100 * glare[0]) / (glare[0] + glare[1]),
      () => root((q) => 3.48 * sin(q) - 1.44, 0, PI / 2) / D,
      () => { const k = (2 * PI) / 1550; return 1 / sqrt((3.48 * k * sin(60 * D)) ** 2 - (1.44 * k) ** 2); },
      () => { const [a, b] = [(1 - 1.9) / 2.9, (1.9 - 3.48) / 5.38]; let r = a; let w = (1 - a * a) * b * -1; for (let i = 0; i < 60; i++) { r += w; w *= -a * b * -1; } return 100 * r * r; }, // bounce after bounce
    ],
    'eg-x-tl-waktu': [
      () => { const [v] = solve([[1, 15], [1, -60]], [1.8, 0]); return v; },
      () => characteristic({ V: 1.8, Rs: 15, Z: 60, RL: 240 }, 1.5),
      () => characteristic({ V: 1.8, Rs: 15, Z: 60, RL: 240 }, 3.5),
      () => { const v = characteristic({ V: 1.8, Rs: 15, Z: 60, RL: 240 }, 200); return ((1.8 * v) / 240) * 1000; },
      () => { let [v, t] = [0, 0]; while (v < 0.9) { v += ((1.8 - v) / (60 * 5e-12)) * 1e-15; t += 1e-15; } return t * 1e9; },
      () => root((d) => (2 * d * sqrt(2.3)) / C - 37e-9, 0, 100),
    ],
    'eg-x-tl-frekuensi': [
      () => size(mirror([30, -45], 75)),
      () => voltage(dip + 0.25) / voltage(dip),
      () => { const I = div([2, 0], add([30, -45], [75, 0])); return (100 * (size(I) ** 2 * 30)) / (4 / (4 * 75)); }, // source 2 V behind 75 Ω
      () => dip,
      () => antenna(dip)[0],
      () => root((z) => ladder(antenna(dip), z, 0.25)[0] - 75, 10, 74),
    ],
    'eg-x-resonator': [
      () => { const k = (2 * PI * 3e9 * sqrt(2.1)) / C; const loss = 1 - 10 ** (-0.5 / 1e4); return (k * 1e-3) / loss; }, // share of energy lost per millimetre
      () => unload(2000, 0.4, true),
      () => 1 / (1 / 2000 - 1 / unload(2000, 0.4, true)),
      () => fill() * 1e6,
      () => root((t) => exp((-2 * PI * 6e9 * t) / 2000) - 0.01, 0, 1e-5) * 1e6,
      () => (2 * root((d) => airy(d) - 0.5, 0, 1e9)) / 1e6,
    ],
    'eg-x-pandu': [
      () => root((f) => ((2 * PI * f) / C) ** 2 - (PI / wa) ** 2, 1e9, 1e11) / 1e9,
      () => [[2, 0], [0, 1], [1, 1], [3, 0]].map(([m, n]) => (C / 2) * hypot(m / wa, n / wb)).sort((a, b) => a - b)[0] / 1e9,
      () => ((2 * PI) / along(wa, 20e9)) * 1000,
      () => 3 * slope((w) => along(wa, w / (2 * PI)), 2 * PI * 20e9, 1e6) * 1e9,
      () => { const k2 = (PI / wa) ** 2 - ((2 * PI * 1e10) / C) ** 2; let y = 1; const n = 20000; for (let i = 0; i < n; i++) y /= 1 + (sqrt(k2) * 0.02) / n; return -20 * log10(y); },
      () => area((x) => ((3e6 * sin((PI * x) / wa)) ** 2 * along(wa, 20e9)) / (2 * 2 * PI * 20e9 * U0), 0, wa) * wb / 1000,
    ],
    'eg-x-rongga': [
      () => root((f) => ((2 * f) / C) ** 2 - 625 - 400, 1e9, 1e11) / 1e9,
      () => { const all = []; for (let m = 0; m < 5; m++) for (let n = 0; n < 5; n++) for (let p = 0; p < 5; p++) if ([m, n, p].filter(Boolean).length > 1) all.push(box(m, n, p)); return all.sort((a, b) => a - b)[1] / 1e9; },
      // TE needs p >= 1 and one of m, n; TM needs m, n >= 1.
      () => { let s = 0; for (let m = 0; m < 6; m++) for (let n = 0; n < 6; n++) for (let p = 0; p < 6; p++) if (box(m, n, p) < 12e9) { if (p && (m || n)) s++; if (m && n) s++; } return s; },
      () => { const R = (2 * 12e9) / C; return 2 * area((k) => (4 * PI * k * k) / 8, 0, R) * 4e-5; },
      () => cavity(0.05, 6.1e7),
      () => { const W = 2 * (E0 / 4) * area((x) => sin((PI * x) / 0.05) ** 2, 0, 0.05) ** 2 * 0.05; const p = 3 * E0 * 2e-9 * (9 / 12); return ((p / 4 / W) * cubeF(0.05)) / 1000; },
    ],
    'eg-x-dipol': [
      () => 2 * sphere(1, 3, (2 * PI * 1e7) / C),
      () => sphere(1.5, 3, (2 * PI * 1e7) / C),
      () => sqrt((2 * N0 * 1.5 * sphere(1.5, 3, (2 * PI * 1e7) / C)) / (4 * PI * 25e6)) * 1000,
      () => 2 / area((q) => cos((PI / 2) * cos(q)) ** 2 / sin(q), 0, PI),
      cool,
      () => 700 ** 4 / 400 ** 4,
    ],
    'eg-x-antena': [
      () => db((4 * PI * 0.65 * PI * 0.09) / (C / 12e9) ** 2),
      () => db(((60 * 10 ** 3.3) / (4 * PI * 3.75e7 ** 2)) * 0.65 * PI * 0.09 * 1000),
      () => { const lam = 0.025; return (360 * ((lam / 2) * sin(45 * D))) / lam; },
      () => { let q = 45; while (array((q + 0.001) * D) < array(q * D)) q += 0.001; return q - 45; },
      () => root((d) => sin(60 * D) - 1 / d + 1, 0.3, 1),
      () => root((x) => { const S = (1e5 * 10 ** 3.5) / (4 * PI * x * x); const back = (S * 2) / (4 * PI * x * x); return ((back * 10 ** 3.5 * 9e-4) / (4 * PI)) * 1e13 - 1; }, 1e3, 1e6) / 1000,
    ],
    'eg-x-difraksi': [
      () => ((root(bessel, 3, 4.5) * 2e-6) / (PI * 6.5) / D) * 3600,
      () => db((4 * PI * PI * 17 * 17) / (C / 32e9) ** 2),
      () => { const lam = C / 32e9; const m = area((x) => (exp((-x * x) / 2) / sqrt(2 * PI)) * cos((4 * PI * x * 0.3e-3) / lam), -9, 9); return -db(m * m); },
      () => root((z) => ((2 * PI * 32e9) / C) * (hypot(z, 17) - z) - PI / 8, 1e4, 1e7) / 1000,
      () => (100 * area(tent, -0.5, 0.5) ** 2) / area((x) => tent(x) ** 2, -0.5, 0.5),
      () => beam(3.84e8),
    ],
    'eg-x-serat': [
      () => root((q) => { const inside = Math.asin(sin(q) / 1.46); return 1.46 * sin(PI / 2 - inside) - 1.455; }, 0, 0.5) / D,
      () => (2 * PI * 3.5 * sqrt(1.46 ** 2 - 1.455 ** 2)) / root(bessel0, 2, 3),
      () => slab(2, 1.44, 800, 1550),
      () => root((g) => 0.32 * 0.9 * exp(2 * (g - 12) * 0.05) - 1, 12, 100),
      () => { const g = root((x) => 0.32 * 0.9 * exp(2 * (x - 12) * 0.05) - 1, 12, 100); return ((h * C) / 1.31e-6 / e) * (1 - 12 / g); },
      () => { const n = (2 * 3.7 * 500e3) / 1310; return (3.7 * 1e6) / (n - 0.5) - (3.7 * 1e6) / (n + 0.5); },
    ],
    'eg-o-elektron': [
      () => root((x) => { const [c, l] = [(2 * PI * 2.9 * E0) / log(x), (U0 / (2 * PI)) * log(x)]; return sqrt(l / c) - 50; }, 1.1, 50),
      () => (area((q) => q / 2e-18, 0, e) / e) * 1000,
      () => area((q) => q / 2e-18, 0, e) / 1.381e-23,
      () => size(sub([1, 0], mirror([4e4, 0], 50))),
      () => root((L) => dot(1e15, L)[1], 1e-7, 1e-5) * 1e6,
      () => dot(4e4, 1.26651e-6)[0],
      () => size(sub(mirror(dot(4e4, 1.26651e-6), 50), mirror(dot(1e15, 1.26651e-6), 50))),
      () => { const V = area((x) => 1 / x + 1 / (200 - x), 1, 100) / (2 * PI); return (V * sqrt(U0 / E0)) / sqrt(11.7); }, // voltage and flux of the wire with its image, unit charge and current
    ],
    'eg-o-silinder': [
      () => quality(100 * PI, 0), () => pipe(100 * PI)[0] * 1000, () => quality(100 * PI, 0.2),
      () => top((w) => quality(w, 0.2), 100, 5000)[1] / (2 * PI), () => top((w) => quality(w, 0.2), 100, 5000)[0],
      () => (PI * 5e-3) / area((t) => 0.2 * cos(600 * PI * t) ** 2, 0, 1 / 300),
      () => { const w = 600 * PI; const l = 1; const n2 = 5e-3 / (U0 * PI * 9e-4); const wall = (t) => (((U0 * sqrt(n2) * PI * 9e-4 * w * sin(w * t)) ** 2) * 3.5e7 * 1e-4 * l) / (2 * PI * 0.03); return (PI * 5e-3) / area((t) => 0.2 * cos(w * t) ** 2 + wall(t), 0, 1 / 300); }, // heat in one period, 1 m of pipe
    ],
    'eg-o-kisi': [
      () => phase(5e5) / D, () => (2 * PI * 5e5 * 0.01) / phase(5e5) / 1000, () => (2 * PI * 1e3 * 0.01) / phase(1e3) / 1000,
      () => 0.01 / slope((f) => phase(f) / (2 * PI), 5e5, 10) / 1000, () => root((f) => (2 * PI * f) ** 2 * 1e-13 - 4, 1e5, 1e7) / 1e6,
      () => root((f) => (2 * PI * f * 0.01) / phase(f) - 0.99 * 0.01 / sqrt(1e-13), 5e4, 9e5) / 1000,
      () => { let x = Array.from({ length: 40 }, (_, i) => (i % 2 ? -1 : 1) * 1e-3); let v = x.map(() => 0); let t = 0; const h = 1e-6; while (x[0] > 0) { v = v.map((q, i) => q + (h * 100 * (x[(i + 39) % 40] - 2 * x[i] + x[(i + 1) % 40])) / 0.01); x = x.map((q, i) => q + h * v[i]); t += h; } return 1 / (4 * t); }, // neighbours swinging oppositely, for a quarter of a swing
    ],
  },
});

test('the numbers in the electromagnetics lessons', () => {
  const near = (x, y, tol = 0.01) => assert.ok(abs(x - y) <= abs(y) * tol, `${x} and ${y}`);
  near(2 * sphere(1, 1, (2 * PI) / 50), 0.316); near(60 * area((q) => cos((PI / 2) * cos(q)) ** 2 / sin(q), 0, PI), 73.1);
  near(area((x) => (3 * x * x) / (4 * 2.818e-15 ** 2 * C), 0, 5.292e-11), 1.6e-11, 0.03);
  near(db(23000) + 48 + 74 - 20 * log10((4 * PI * 2.4e13 * 8.4e9) / C), -152.9);
  near(area((x) => cos(PI * x), -0.5, 0.5) ** 2 / area((x) => cos(PI * x) ** 2, -0.5, 0.5), 8 / PI ** 2);
  near((1.22 * 550e-9 * 3.84e8) / 2.4, 107); near((2 * 9 * 12e9) / C, 720);
  near(slab(3.48, 1.44, 220, 1550), 1); near(root((g) => 0.32 ** 2 * exp(2 * (g - 10) * 0.03) - 1, 10, 100), 48);
  near(((1.48 * 1000) / C) * (1.48 / 1.465 - 1) * 1e9, 50.6);
});
