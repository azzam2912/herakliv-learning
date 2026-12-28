// The quantum track: lessons are complete, graphs and programs exist and run, and every exam and practice
// answer is worked out again by integrating, by shooting, with matrices or from SI constants.
import test from 'node:test';
import assert from 'node:assert/strict';
import { QUANTUM_LESSONS } from '../src/data/quantum/lessons.js';
import { QUANTUM_PROBLEMS } from '../src/data/quantum/problems.js';
import { QUANTUM_EXAM_TOPICS } from '../src/data/quantum/exams.js';
import { GRAPHS, KU_DIAGRAMS, fence, levels, packet, passes } from '../src/data/quantum/graphs.js';
import { GRAPHS as MATH_GRAPHS } from '../src/data/math/graphs.js';
import { GRAPHS as SIGNAL_GRAPHS } from '../src/data/signals/graphs.js';
import { QUANTUM } from '../src/lib/levels.js';
import { PK_DIAGRAMS } from '../src/data/quantum/graphs-pk.js';
import { QC_DIAGRAMS } from '../src/data/quantum/graphs-qc.js';
import { QS_DIAGRAMS } from '../src/data/quantum/graphs-qs.js';
import { SP_DIAGRAMS } from '../src/data/quantum/graphs-sp.js';
import { exams as pkExams, practice as pkPractice } from './platforms.js';
import { exams as qcExams, practice as qcPractice } from './qcomputing.js';
import { exams as qsExams, practice as qsPractice } from './qsystems.js';
import { exams as spExams, practice as spPractice } from './spin.js';
import { checkExams, checkGraphs, checkLessons, checkPrograms, checkProblems } from './track.js';

const { PI, abs, atan2, cos, exp, floor, hypot, max, min, sin, sqrt } = Math;
const TRACK = { lessons: QUANTUM_LESSONS, problems: QUANTUM_PROBLEMS, exams: QUANTUM_EXAM_TOPICS.flatMap((g) => g.items), levels: QUANTUM, graphs: GRAPHS, diagrams: { ...KU_DIAGRAMS, ...QS_DIAGRAMS, ...SP_DIAGRAMS, ...QC_DIAGRAMS, ...PK_DIAGRAMS } };

test('quantum lessons are complete and bilingual', () => checkLessons(TRACK));
test('every graph is used, draws over its whole slider and has at most four lines', () => {
  checkGraphs(TRACK);
  for (const [k, g] of Object.entries(GRAPHS)) {
    assert.ok(!SIGNAL_GRAPHS[k] && !MATH_GRAPHS[k], k);
    for (const v of [g.param.min, g.param.max]) for (const p of g.make(v)) assert.ok(p.series.length <= 4, `${k} at ${v}`);
  }
});
test('the Python programs print what the lessons show', () => checkPrograms(QUANTUM_LESSONS));

// SI constants (CODATA). The data files work in eV, nm and fs instead.
const [h, c, e, me, kB, u, mn] = [6.62607015e-34, 299792458, 1.602176634e-19, 9.1093837e-31, 1.380649e-23, 1.66053907e-27, 1.67492750e-27];
const hbar = h / (2 * PI);
const K = (hbar * hbar) / (2 * me) / e * 1e18; // ħ²/2m, eV nm²
const area = (f, a, b, n = 20000) => { const d = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * d); return s * d; };
const zero = (f, a, b) => { const up = f(a) < 0; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if ((f(m) < 0) === up) a = m; else b = m; } return (a + b) / 2; };
/** Largest value of f on [a, b], on a grid and then by golden section. */
const peak = (f, a, b, n = 2000) => { let best = a; for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; if (f(x) > f(best)) best = x; } let [p, q] = [max(a, best - (b - a) / n), min(b, best + (b - a) / n)]; const g = (sqrt(5) - 1) / 2; for (let i = 0; i < 70; i++) { const [l, r] = [q - g * (q - p), p + g * (q - p)]; if (f(l) > f(r)) q = r; else p = l; } return (p + q) / 2; };
const slope = (f, x, d = 1e-4) => (f(x + d) - f(x - d)) / (2 * d);

/** RK4 for ψ'' = q(x) ψ from a to b, complex values given as [re, im, re', im']. */
const carry = (q, y, a, b, n = 4000) => {
  const d = (b - a) / n; const f = (x, v) => [v[2], v[3], q(x) * v[0], q(x) * v[1]]; const add = (v, w, s) => v.map((t, i) => t + s * w[i]);
  for (let i = 0; i < n; i++) { const x = a + i * d; const k1 = f(x + 1e-12 * d, y); const k2 = f(x + d / 2, add(y, k1, d / 2)); const k3 = f(x + d / 2, add(y, k2, d / 2)); const k4 = f(x + d - 1e-12 * d, add(y, k3, d)); y = y.map((v, j) => v + (d / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); }
  return y;
};
/** Transmission through V(x) on [0, a] in eV and nm, by integrating from the far side back. V = right on the right. */
const through = (E, V, a, right = 0) => {
  const [k, k2] = [sqrt(E / K), sqrt((E - right) / K)]; const y = carry((x) => (V(x) - E) / K, [1, 0, 0, k2], a, 0);
  const into = [(y[0] + y[3] / k) / 2, (y[1] - y[2] / k) / 2]; // amplitude of e^{ikx} on the left
  return k2 / k / (into[0] ** 2 + into[1] ** 2);
};
/** Energies of the bound states of V on [a, b] (walls at both ends) by counting nodes, like dsp/numerov.py. */
const bound = (V, a, b, top, unit = K, n = 6000) => {
  const nodes = (E) => { const d = (b - a) / n; let [p, q, count] = [0, 1e-6, 0]; for (let i = 1; i < n; i++) { const t = q * (2 + (d * d * (V(a + i * d) - E)) / unit) - p; if (t * q < 0) count++; p = q; q = t; if (abs(q) > 1e80) { p *= 1e-80; q *= 1e-80; } } return count; };
  return Array.from({ length: nodes(top) }, (_, j) => zero((E) => (nodes(E) > j ? 1 : -1), 0, top));
};
/** ψ(t) for i ψ' = Hψ with a real matrix, by RK4; returns [re, im]. */
const evolve = (H, start, t, n = 2000) => {
  const times = (v) => H.map((r) => r.reduce((s, x, i) => s + x * v[i], 0)); let y = [start, start.map(() => 0)]; const d = t / n;
  const f = ([a, b]) => [times(b), times(a).map((v) => -v)]; const add = (v, w, s) => v.map((r, i) => r.map((x, j) => x + s * w[i][j]));
  for (let i = 0; i < n; i++) { const k1 = f(y); const k2 = f(add(y, k1, d / 2)); const k3 = f(add(y, k2, d / 2)); const k4 = f(add(y, k3, d)); y = y.map((r, a) => r.map((v, j) => v + (d / 6) * (k1[a][j] + 2 * k2[a][j] + 2 * k3[a][j] + k4[a][j]))); }
  return y[0].map((v, i) => v * v + y[1][i] ** 2);
};
const pattern = (amps, phases) => { const [x, y] = [cos, sin].map((f) => amps.reduce((s, a, i) => s + a * f(phases[i]), 0)); return x * x + y * y; };
const contrast = (f) => { const [hi, lo] = [f(peak(f, 0, 2 * PI)), f(peak((x) => -f(x), 0, 2 * PI))]; return (hi - lo) / (hi + lo); };
const speed = (eV) => sqrt((2 * eV * e) / me);
/** Width after time t (s) of a free electron packet that starts with width s (m): spread of speeds plus the start. */
const width = (s, t) => hypot(s, (hbar / (2 * s) / me) * t);

test('the plots agree with direct calculations', () => {
  // The packet: total probability 1, and its spread follows √(1 + t²/4).
  for (const t of [0, 2, 5]) {
    const rho = (x) => packet(x, t)[1]; const m = area((x) => x * rho(x), -30, 80); const s = sqrt(area((x) => (x - m) ** 2 * rho(x), -30, 80));
    assert.ok(abs(area(rho, -30, 80) - 1) < 1e-6 && abs(m - 5 * t) < 1e-6 && abs(s - sqrt(1 + (t * t) / 4)) < 1e-6, `packet at ${t}`);
  }
  for (const z0 of [1, 2.5, 4.7]) { // well of half width 1, energies z² in units ħ²/2ma²
    const again = bound((x) => (abs(x) < 1 ? 0 : z0 * z0), -9, 9, z0 * z0 * 0.99999, 1, 18000);
    assert.equal(again.length, levels(z0).length); again.forEach((E, i) => assert.ok(abs(E - levels(z0)[i] ** 2) < 0.002 * E, `well ${z0}: ${E}`));
  }
  for (const [s, r] of [[2, 0.5], [4, 0.9], [4, 1.7]]) { const V = 2; const a = s / sqrt(V / K); assert.ok(abs(through(r * V, () => V, a) - passes(r, s)) < 1e-5, `wall ${s} ${r}`); }
  // The fence: the outside wave made from the inside one by the jump condition has size 1/A.
  for (const q of [1, 2.9, 7]) { const [A2, p] = fence(q, 10); const [y, d] = [sin(q), q * cos(q) + 10 * sin(q)]; assert.ok(abs(hypot(y, d / q) ** -2 - A2) < 1e-9 && abs(sin(p - atan2(y, d / q))) < 1e-9); }
});

const slits = (f) => [[1, 1, 1], [-f, 0, f]];
const half = { rho: (x) => x * x * exp(-x * x) };
const mean = (rho, f, a, b) => area((x) => f(x) * rho(x), a, b) / area(rho, a, b);
const tri = (x) => max(0, 1 - abs(x));
const triP = (g) => area((k) => g(k) * (3 / (4 * PI)) * (sin(k / 2) / (k / 2)) ** 4, -4000, 4000, 1600000);
const SITES = [[0, 1, 0], [1, 0, 1], [0, 1, 0]];
const box = (n, x) => sqrt(2) * sin(n * PI * x);
const boxAt = (x, t) => pattern([box(1, x) / sqrt(5), 2 * box(3, x) / sqrt(5)], [-t, -9 * t]); // time in ħ/E1
const WELL = bound((x) => (abs(x - 4) < 0.4 ? 0 : 3), 0, 8, 2.9999, K, 40000);
/** Two attractive deltas of binding energy 1 eV at distance d: how far the slope misses decaying on the right. */
const k0 = sqrt(1 / K);
const pair = (d) => (k) => { // start as e^{kx} on the left, jump, cross, jump: coefficient of e^{kx} on the right
  const s = k - 2 * k0; const y = (Math.cosh(k * d) + (s / k) * Math.sinh(k * d)); const v = k * Math.sinh(k * d) + s * Math.cosh(k * d); return (v - 2 * k0 * y + k * y) / k; };
const molecule = (d) => { const f = pair(d); const out = []; for (let i = 1; i < 4000; i++) { const [a, b] = [(i * 2.2 * k0) / 4000, ((i + 1) * 2.2 * k0) / 4000]; if (f(a) * f(b) < 0) out.push(zero(f, a, b)); } return out; };
const ladder = 40;
const rise = (v) => v.map((_, n) => (n ? sqrt(n) * v[n - 1] : 0));
const lower = (v) => v.map((_, n) => (n + 1 < v.length ? sqrt(n + 1) * v[n + 1] : 0));
const move = (v) => { const [a, b] = [rise(v), lower(v)]; return a.map((x, i) => (x + b[i]) / sqrt(2)); };
const ground = Array.from({ length: ladder }, (_, n) => (n ? 0 : 1));
/** Phase of the wave outside, counted continuously from high k down: well of strength z0 next to a wall, a = 1. */
const wellPhase = (z0) => (k) => { const q = hypot(k, z0); return atan2(k * sin(q), q * cos(q)); };
const swing = (z0) => { const f = wellPhase(z0); let last = f(400); let total = 400; for (let k = 400; k > 0.0005; k -= 0.0005) { let d = f(k) - last; d -= 2 * PI * Math.round(d / (2 * PI)); total += d; last = f(k); } const n = Math.round(total / PI); assert.ok(abs(total / PI - n) < 0.03); return n; };
const radial = (rho, f) => mean(rho, f, 0, 120);
const p2 = (r) => r ** 4 * exp(-r);
/** Action of a ball that bounces to height H, over one period. */
const action = (H) => 2 * area((z) => mn * sqrt(2 * 9.81 * (H - z)), 0, H, 200000);
const H1 = zero((x) => action(x * 1e-6) - h, 1, 100) * 1e-6;
/** Waves on a level side of length s at height dh compared with the lower one. */
const lag = (lam, A, phi) => { const s = 0.03; const p = h / lam; const p2 = sqrt(p * p - 2 * mn * mn * 9.8 * (A / s) * sin(phi)); return ((p - p2) * s) / h; };
const disc = (f) => { let s = 0; let n = 0; for (let i = 0; i < 800; i++) for (let j = 0; j < 800; j++) { const [x, y] = [(i + 0.5) / 400 - 1, (j + 0.5) / 400 - 1]; if (x * x + y * y < 1) { s += f(x, y); n++; } } return s / n; };
/** Smallest spread of angles when only the distance from the centre of the mirror is uncertain. */
const radialBound = (R, lam) => { const r = (x, y) => hypot(x, y); const spread = R * sqrt(disc((x, y) => r(x, y) ** 2) - disc(r) ** 2); return hbar / (2 * spread) / (h / lam); };
/** Pressure (in P0) of gas sharing its heat with a solid piston, at volume v (in V0): the energy balance in small steps. */
const squeeze = (v, n = 20000) => { let P = 1; const d = (v - 1) / n; for (let i = 0; i < n; i++) { const V = 1 + i * d; const T = P * V; P = (T - (P * d) / 4.5) / (V + d); } return P; };
/** Period of the piston from energy conservation: ½ẏ² + gy + 4.5 g(y T ratio) with a small push; height h0 at rest. */
const bounce = (h0) => { const g = 9.8; let [y, v, T, time] = [h0 * 1.001, 0, 1, 0]; T = squeeze(1.001) * 1.001; const E = 0.5 * v * v + g * y + 4.5 * g * h0 * T; const f = (x, w) => { const heatLeft = (E - g * x - 0.5 * w * w) / (4.5 * g * h0); return (g * h0 * heatLeft) / x - g; };
  const d = 1e-4; let ups = 0; let first = 0; while (ups < 2) { const v1 = v + (d / 2) * f(y, v); y += d * v1; const w = v1 + (d / 2) * f(y, v1); time += d; if (v < 0 && w >= 0) { ups++; if (ups === 1) first = time - (d * w) / (w - v); else return time - (d * w) / (w - v) - first; } v = w; } return 0; };
const quanta = (a, f = (n) => n) => { let [s, z] = [0, 0]; for (let n = 0; n < 4000; n++) { const w = exp(-n * a); s += f(n) * w; z += w; } return s / z; };
const heat = (a) => a * a * (quanta(a, (n) => n * n) - quanta(a) ** 2); // fluctuations of the energy
const fall = zero((z) => slope((x) => hbar ** 2 / (2 * mn * (x * 1e-6) ** 2) + mn * 9.81 * x * 1e-6, z), 1, 50) * 1e-6;

const SECOND = {
  ...qsExams,
  ...qcExams,
  ...pkExams,
  ...spExams,
  'ku-x-amplitudo': [() => { const f = (x) => pattern(...slits(x)); return f(peak(f, -1, 1)); }, () => (peak((x) => -pattern(...slits(x)), 0.1, 3) * 180) / PI,
    () => { const f = (70 * PI) / 180; const two = (d) => pattern([1, 1], [0, d]); return two(f) + two(f) + two(2 * f) - 3; }, () => Math.round(pattern([1, 1, 1], [0, PI, 0]) * 1e9) / 1e9, () => pattern([1, 1], [0, 0]) + 1,
    () => contrast((f) => pattern([1, 1], [-f, f]) + 1)],
  'ku-x-interferometer': (() => { const at = (f, s) => pattern([0.5, 0.5 * 0.6 * s], [0, f]); const zeno = (N) => { let p = 1; for (let i = 0; i < N; i++) p *= 1 - sin(PI / (2 * N)) ** 2; return p; };
    return [() => 1 - at(1.1, 1) - at(1.1, -1), () => at(0, 1), () => contrast((f) => at(f, 1)), () => zeno(10), () => { let n = 2; while (zeno(n) <= 0.95) n++; return n; }]; })(),
  'ku-x-foton': [() => ((h * c) / (2.14 * e)) * 1e9, () => sqrt((2 * ((h * c) / 350e-9 - 2.14 * e)) / me),
    // Compton from energy and momentum conservation, solved numerically for the scattered photon energy (in keV and mc²).
    () => { const mc = (me * c * c) / e; const E = (h * c) / 1e-10 / e; const out = zero((x) => E + mc - x - sqrt(mc * mc + E * E + x * x), 0.5 * E, E); return E - out; },
    () => { const mc = (me * c * c) / e; const E = (h * c) / 1e-10 / e; return (atan2(E / (1 + E / mc), E) * 180) / PI; },
    () => (Math.asin(h / sqrt(2 * me * 200 * e) / 0.4e-9) * 180) / PI, () => 1 / ((0.005 / ((h * c) / 633e-9)) * (3 / c))],
  'ku-x-schrodinger': (() => { const f = (x) => 1 / Math.cosh(x / 0.2); const V = (x) => (K * (f(x + 1e-4) + f(x - 1e-4) - 2 * f(x))) / 1e-8 / f(x); const E = -V(3); const turn = zero((x) => V(x), 0.01, 1); const all = area((x) => f(x) ** 2, -4, 4);
    return [() => E, () => V(0) + E, () => turn, () => 1 - area((x) => f(x) ** 2, -turn, turn) / all, () => (K * area((x) => slope(f, x) ** 2, -4, 4)) / all]; })(),
  'ku-x-peluang': [() => 1 / area(half.rho, 0, 12), () => mean(half.rho, (x) => x, 0, 12), () => sqrt(mean(half.rho, (x) => x * x, 0, 12) - mean(half.rho, (x) => x, 0, 12) ** 2),
    () => { const f = (x) => pattern([3, 1], [x, PI / 2 - x]); return f(peak(f, 0, 4)) / f(peak((x) => -f(x), 0, 4)); },
    () => { const re = (x) => 3 * cos(x) + sin(x); const im = (x) => 3 * sin(x) + cos(x); return Math.round((re(0.7) * slope(im, 0.7) - im(0.7) * slope(re, 0.7)) * 1e5) / 1e5; }, () => { const rate = (2e-6 * e) / hbar; return area((p) => 1 / (rate * p), 0.1, 1); }],
  'ku-x-paket': (() => { const v = speed(50); const t = 0.1 / v; return [() => t, () => width(5e-9, t) * 1e6, () => width(5e-9, t) / v, () => peak((s) => -width(s * 1e-6, t), 0.1, 10),
    () => width(5e-9, 0.1 / speed(200)) / speed(200) / (width(5e-9, t) / v), () => (50 * e) / hbar / sqrt((2 * me * 50 * e) / hbar ** 2)]; })(),
  'ku-x-momentum': [() => 1 / area((x) => tri(x) ** 2, -1, 1), () => (area(tri, -1, 1) ** 2 / area((x) => tri(x) ** 2, -1, 1)) / (2 * PI), () => sqrt(mean((x) => tri(x) ** 2, (x) => x * x, -1, 1)),
    () => sqrt(triP((k) => k * k) * mean((x) => tri(x) ** 2, (x) => x * x, -1, 1)), () => triP((k) => (k + 5) ** 2), () => sqrt(triP((k) => k * k))],
  'ku-x-hermitian': (() => { const site = (i) => (t) => evolve(SITES, [1, 0, 0], t)[i]; const first = peak(site(2), 0.5, 4, 200);
    return [() => { let v = [1, 0, 0]; for (let k = 0; k < 200; k++) { const w = SITES.map((r, i) => r.reduce((s, x, j) => s + x * v[j], 2 * v[i])); const n = hypot(...w); v = w.map((x) => x / n); } return v[0] ** 2; }, () => { const d = 1e-2; return sqrt(1 - evolve(SITES, [1, 0, 0], d)[0]) / d; },
      () => { // average of e^{-iHt} over a long time keeps only the zero-energy part of the state
        const P = area((t) => cos(sqrt(2) * t), 0, 2 * PI / sqrt(2)); assert.ok(abs(P) < 1e-6 && SITES.every((r) => r[0] - r[2] === 0)); const v = [1, 0, -1].map((x) => x / 2); return v[2] ** 2 / v.reduce((s, x) => s + x * x, 0); }, () => first, () => { const f = site(1); return f(peak(f, 0, 3, 200)); }, () => area((x) => sqrt(2) * sin(PI * x) * sqrt(2 / 3) * sin((PI * x) / 3), 0, 1) ** 2]; })(),
  'ku-x-ketidakpastian': [() => fall * 1e6, () => ((hbar ** 2 / (2 * mn * fall ** 2) + mn * 9.81 * fall) / e) * 1e12, () => { const at = (m) => zero((z) => slope((x) => 1 / (2 * m * x * x) + m * x, z), 0.005, 9); return at(1) / at(87); }, () => (hbar / 1.6e-9) / h,
    () => { const f = (x) => x * exp(-(x * x) / 4); const rho = (x) => f(x) ** 2; return sqrt(mean(rho, (x) => x * x, -20, 20) * (area((x) => slope(f, x) ** 2, -20, 20) / area(rho, -20, 20))); }, () => { const w0 = (2 * PI * c) / 800e-9; const L = (w) => (2 * PI * c) / w; return -slope(L, w0, 1e10) * (0.5 / 2e-15) * 1e9; }],
  'ku-x-stasioner': (() => { const E1 = h * h / (8 * me * 1e-18); const P = (t) => pattern([0.2, 0.8], [-t, -9 * t]); const spread = area((x) => (slope((y) => slope((z) => (box(1, z) + 2 * box(3, z)) / sqrt(5), y, 1e-3), x, 1e-3) / PI ** 2) ** 2, 0, 1);
    const E = area((x) => (slope((z) => (box(1, z) + 2 * box(3, z)) / sqrt(5), x) / PI) ** 2, 0, 1);
    return [() => E, () => sqrt(spread - E * E), () => { const f = (t) => boxAt(0.5, t); const a = peak((t) => -f(t), 0.4, 1.2); return (a * hbar) / E1; }, () => boxAt(0.5, 0), () => { const f = (t) => boxAt(0.5, t); return f(peak(f, 0, 0.8)); }, () => P(peak((t) => -P(t), 0, 0.8))]; })(),
  'ku-x-sumur': [() => WELL.length, () => WELL[0], () => WELL[2], () => ((h * c) / ((WELL[1] - WELL[0]) * e)) * 1e9, () => hbar / sqrt(2 * me * (3 - WELL[2]) * e) * 1e9, () => zero((w) => (bound((x) => (abs(x - 10) < w / 2 ? 0 : 3), 0, 20, 2.99999, K, 20000).length > 3 ? 1 : -1), 0.9, 1.3)],
  'ku-x-delta': (() => { const both = molecule(0.5).sort((a, b) => b - a); const two = both.map((k) => K * k * k); assert.equal(two.length, 2);
    return [() => { const w = 1e-3; return zero((V) => { const k = sqrt((V - 1) / K); return k * Math.tan((k * w) / 2) - sqrt(1 / K); }, 100, 1000) * w; }, () => area((x) => k0 * exp(-2 * k0 * abs(x)), -1 / k0, 1 / k0), () => two[0], () => two[1], () => h / (2 * (two[0] - two[1]) * e), () => zero((d) => (molecule(d).length > 1 ? 1 : -1), 0.1, 0.4)]; })(),
  'ku-x-osilator': (() => { const mu = 1 / (1 / 12 + 1 / 15.9949146) * u; const w = (0.2657 * e) / hbar; const k = mu * w * w; const f0 = 1 / (2 * PI * sqrt(20e-9 * 60e-15));
    return [() => ((2 * PI * 0.2657 * e) / h) ** 2 * mu, () => { const rho = (x) => exp((-sqrt(k * mu) * (x * 1e-12) ** 2) / hbar); return sqrt(mean(rho, (x) => x * x, -40, 40)); }, () => mean((x) => exp(-x * x), (x) => x ** 4, -10, 10), () => { let p = exp(-2.5); for (let n = 1; n <= 3; n++) p *= 2.5 / n; return p; }, () => (h * f0) / kB,
      () => { const v = move(ground); const flux = v.reduce((s, x) => s + x * x, 0); return sqrt((flux * h * f0) / 60e-15); }]; })(),
  'ku-x-terobos': [() => through(2, () => 5, 0.3), () => through(2, () => 5, 0.6), () => through(5, () => 5, 0.3), () => peak((E) => through(E, () => 5, 0.3), 6, 12, 60), () => 1 - through(6.25, (x) => 5, 0.01, 5), () => 1 - through(1.25, () => -5, 0.01, -5)],
  'ku-x-resonansi': [() => swing(5), () => { const f = wellPhase(5); return 1 - slope((k) => { const p = f(k); return p - PI * Math.round(p / PI); }, 0, 1e-5); }, () => { const q = PI / 2; const y = carry(() => -q * q, [0, 0, q, 0], 0, 1); return q * q / (q * q * y[0] ** 2 + (y[2] + 10 * y[0]) ** 2); },
    () => { const q = PI / 2; const y = carry(() => -q * q, [0, 0, q, 0], 0, 1); return ((atan2(q * y[0], y[2] + 10 * y[0]) - q) * 180) / PI; }, () => { const G = 0.5e-3 * e; return 2 * hbar * slope((x) => atan2(G / 2, -x * G) / G, 0); }, () => { const d = (x) => slope((y) => atan2(0.5, -y), x); return d(1) / d(0); }],
  'ku-x-hidrogen': [() => peak(p2, 0, 20), () => radial(p2, (r) => r), () => { let best = 180; for (let m = -2; m <= 2; m++) best = min(best, (Math.acos(m / sqrt(6)) * 180) / PI); return best; }, () => { const R = 13.605693 * e; return ((h * c) / (R / 100 ** 2 - R / 101 ** 2)) * 100; },
    () => { const a = 8.8541878e-12; const E = (n) => -((me / 2) * e ** 4) / (8 * a * a * h * h * n * n); return ((h * c) / (E(2) - E(1))) * 1e9; }, () => 1 - radial((r) => r * r * exp(-2 * r), (r) => (r < 2 ? 1 : 0))],
  'ku-x-neutron': [() => { const v = zero((x) => (x * x) / (2 * 9.81) - 60e-6, 0, 1); return v; }, () => 8 * 2 * area((z) => 1 / sqrt(2 * 9.81 * (60e-6 - z)), 0, 60e-6, 2000000) * 100, () => { const N = (H) => area((z) => 2 * sqrt(2 * 9.81 * (H - z)), 0, H); return N(60e-6) / N(20e-6); }, () => H1 * 1e6, () => floor(action(60e-6) / h), () => ((mn * 9.81 * H1) / e) * 1e12, () => ((8 * hbar) / (mn * 9.81 * H1)) * 1000],
  'ku-x-gravitasi': [() => ((0.5 * mn * (h / (mn * 1.5e-10)) ** 2) / e) * 1000, () => lag(1.5e-10, 1e-3, PI / 2), () => lag(1.5e-10, 1e-3, PI / 2) - lag(1.5e-10, 1e-3, -PI / 2), () => (zero((x) => lag(1.5e-10, 1e-3, x) - 0.5, 0, 1) * 180) / PI, () => zero((A) => lag(1.8e-10, A * 1e-4, PI / 2) - lag(1.8e-10, A * 1e-4, -PI / 2) - 25, 1, 40),
    () => { const [x, y] = [3.6, 3.6 * Math.tan((22.1 * PI) / 180)]; return 0.5 * 2 * x * 2 * y; }, // half the product of the diagonals
    () => { const q = (22.1 * PI) / 180; const s = 3.6 / cos(q); return s * sin(2 * q) * sin(PI / 6); }, () => zero((L) => lag(L * 1e-9, 2 * 0.036 ** 2 * Math.tan((22.1 * PI) / 180), PI / 2) - lag(L * 1e-9, 2 * 0.036 ** 2 * Math.tan((22.1 * PI) / 180), -PI / 2) - 19, 0.05, 0.5)],
  'ku-x-teleskop': [() => { const r = (x, y) => hypot(x, y); return sqrt(disc((x, y) => r(x, y) ** 2) - disc(r) ** 2); }, () => sqrt(disc((x) => x * x)), () => { const dx = 3.25 * sqrt(disc((x) => x * x)); return (hbar / (2 * dx) / (h / 2e-6)) * 1e6; }, () => ((1.22 / 2) * (h / hbar)), () => zero((R) => 7e8 / 4e16 - (hbar / R) / (h / 5e-7), 0.1, 100),
    () => radialBound(3.25, 2e-6) * 1e6, () => zero((R) => radialBound(R, 5e-7) - 1.75e-8, 1, 100)],
  'ku-x-einstein': [() => quanta(4.4), () => heat(4.4), () => 1320 / zero((a) => (a * a) / 12 - 0.1, 0, 3), () => heat(7 / 30), () => zero((a) => 0.5 - quanta(a), 0.5, 3), () => (heat(0.05) - 1) / 0.0025,
    () => { const d = 1e-4; return (squeeze(1 + d) - squeeze(1 - d)) / (2 * d); }, () => 2 * PI / bounce(0.5)],
};
checkExams({ lessons: QUANTUM_LESSONS, topics: QUANTUM_EXAM_TOPICS, second: SECOND });

const AGAIN = {
  ...qsPractice,
  ...qcPractice,
  ...pkPractice,
  ...spPractice,
  'kontras-celah': ({ p }) => contrast((f) => pattern([1, sqrt(p / 100)], [0, f])),
  'kaca-interferometer': ({ n, t, L }) => { const waves = ((n - 1) * t * 1e-6) / (L * 1e-9); return pattern([0.5, 0.5], [0, 2 * PI * (waves % 1)]); },
  'tegangan-henti': ({ W, L }) => ((h * c) / (L * 1e-9) - W * e) / e,
  'panjang-gelombang-lokal': ({ E, V }) => (h / (me * speed(E - V))) * 1e9,
  'peluang-daerah': ({ n, q }) => area((x) => x ** (2 * n), 0, q) / area((x) => x ** (2 * n), 0, 1),
  'lebar-paket': ({ s, t }) => width(s * 1e-9, t * 1e-15) * 1e9,
  'garis-atom': ({ A, d, t }) => { // first dark fringe on either side of the middle, from the path lengths of the matter waves
    const T = t * 1e-3; const m = A * u; const D = d * 1e-6; const phase = (x) => (m * ((x + D / 2) ** 2 - (x - D / 2) ** 2)) / (2 * hbar * T); return 2 * zero((x) => phase(x * 1e-6) - PI, 0, 1e4); },
  'rata-rata-ukur': ({ c: w, q }) => { const v = [[w[0], 0], [0, -w[1]], [w[2], 0]]; const n = v.reduce((s, [a, b]) => s + a * a + b * b, 0); return v.reduce((s, [a, b], i) => s + (q[i] * (a * a + b * b)) / n, 0); },
  'energi-kurungan': ({ d }) => { const f = (x) => exp((-x * x) / (4 * d * d)); return (K * area((x) => slope(f, x, 1e-5) ** 2, -8 * d, 8 * d)) / area((x) => f(x) ** 2, -8 * d, 8 * d); },
  'ayunan-kotak': ({ n, m, a }) => { const E = (j) => (h * j) ** 2 / (8 * me * (a * 1e-9) ** 2); return (h / (E(m) - E(n))) * 1e15; },
  'hitung-keadaan': ({ w, V }) => bound((x) => (abs(x - 15) < w / 2 ? 0 : V), 0, 30, V * 0.99999, K, 15000).length,
  'delta-ikat': ({ w, V }) => (me * (w * V * 1e-9 * e) ** 2) / (2 * hbar ** 2) / e,
  'getar-molekul': ({ a, b, k }) => { const [A, B] = [a * u, b * u]; const w2 = k / A + k / B; return ((hbar * sqrt(w2)) / e) * 1000; },
  'lewat-tembok': ({ V, E, a }) => through(E, () => V, a),
  'panjang-hamburan': ({ a, V }) => { const y = carry(() => -V / K, [0, 0, 1, 0], 0, a); return a - y[0] / y[2]; }, // where the straight line outside hits zero
  'garis-hidrogen': ({ Z, n, m }) => { const R = (me * e ** 4) / (8 * 8.8541878e-12 ** 2 * h ** 3 * c); return 1e9 / (R * Z * Z * (1 / n ** 2 - 1 / m ** 2)); },
};
test('quantum practice answers agree with a second calculation', () => checkProblems({ lessons: QUANTUM_LESSONS, problems: QUANTUM_PROBLEMS, again: AGAIN }));
