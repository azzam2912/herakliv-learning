// The electronics track: lessons are complete, plots draw, and every exam and practice answer is worked out again by
// stepping the circuit through time, integrating the noise, or searching.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ELECTRONIC_LESSONS } from '../src/data/electronics/lessons.js';
import { ELECTRONIC_PROBLEMS } from '../src/data/electronics/problems.js';
import { ELECTRONIC_EXAM_TOPICS } from '../src/data/electronics/exams.js';
import { ELECTRONIC_DRAWINGS } from '../src/data/electronics/drawings.js';
import { DIAGRAMS } from '../src/data/electronics/diagrams.js';
import { GRAPHS } from '../src/data/electronics/graphs.js';
import { flatten } from '../src/data/blocks.js';
import { ELECTRONICS } from '../src/lib/levels.js';
import { exams as deviceExams, practice as devicePractice } from './devices.js';
import { exams as analogExams, practice as analogPractice } from './analog.js';
import { exams as fabExams, practice as fabPractice } from './fab.js';
import { exams as icExams, practice as icPractice } from './icd.js';
import { exams as msExams, practice as msPractice } from './mixed.js';
import { exams as nanoExams, practice as nanoPractice } from './nano.js';
import { exams as solidExams, practice as solidPractice } from './solid.js';
import { checkExams, checkGraphs, checkLessons, checkPrograms, checkProblems } from './track.js';

const { PI, abs, exp, max, min, sqrt } = Math;
const TRACK = { lessons: ELECTRONIC_LESSONS, problems: ELECTRONIC_PROBLEMS, exams: ELECTRONIC_EXAM_TOPICS.flatMap((g) => g.items), levels: ELECTRONICS, graphs: GRAPHS, diagrams: DIAGRAMS };

test('electronics lessons are complete and bilingual', () => checkLessons(TRACK));
test('every graph is used and draws over its whole slider', () => checkGraphs(TRACK));
test('the Python programs print what the lessons show', () => checkPrograms(ELECTRONIC_LESSONS));
test('every electronics drawing is used', () => {
  const used = new Set(ELECTRONIC_LESSONS.flatMap((l) => flatten(l.blocks)).filter((b) => b.type === 'drawing').map((b) => b.name));
  for (const k of Object.keys(ELECTRONIC_DRAWINGS)) assert.ok(used.has(k), k);
});

/** Root of an increasing or decreasing function by bisection. */
const root = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((f(m) > 0) === up) b = m; else a = m; } return (a + b) / 2; };
/** Midpoint rule. */
const area = (f, a, b, n = 40000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
const tail = (x) => area((u) => exp((-u * u) / 2), x, x + 10) / sqrt(2 * PI);
/** Time until a voltage that follows dv/dt = slope(v) gets from a to b (Heun). */
const until = (slope, a, b, h) => { let [v, t] = [a, 0]; const up = b > a; while (up ? v < b : v > b) { const k = slope(v); v += (h / 2) * (k + slope(v + h * k)); t += h; } return t; };
const speed = (V, VT) => (V - VT) ** 2 / V;

checkExams({
  lessons: ELECTRONIC_LESSONS, topics: ELECTRONIC_EXAM_TOPICS,
  second: { ...deviceExams, ...analogExams, ...solidExams, ...nanoExams, ...fabExams, ...icExams, ...msExams, ...(() => {
    const curve = (v) => max(0.3, min(3.2, 3.2 - (v - 1) * (2.9 / 0.6)));
    const nand = 34500; const amp = (d) => (5 * d) / 100e-12; const V2 = () => root((v) => speed(v, 0.3) / speed(0.9, 0.3) - 2 / 3, 0.31, 0.9);
    return {
      'el-x-abstraksi': [
        () => (curve(1.2) - curve(1.4)) / 0.2, () => curve(1) - 1.6, () => 1 - curve(1.6), () => 1 / (tail(7) * 1e9), () => 0.7 / root((x) => tail(x) * 1e9 * 3.156e7 - 1, 6, 10),
        () => { let v = 0; for (let i = 0; i < 100; i++) v += 0.01; return sqrt(v); },
      ],
      'el-x-gerbang': [
        () => root((R) => (5 * 1e3) / (1e3 + R) - 0.4, 1e3, 1e6), () => root((R) => (5 * 3e3) / (3e3 + R) - 0.4, 1e3, 1e6), () => { const i = 5 / (3e3 + nand); return i * i * (3e3 + nand); },
        () => until((v) => (5 - v) / nand / 1e-12, 0.4, 2.5, 1e-12), () => until((v) => ((5 - v) / nand - v / 3e3) / 1e-12, 5, 2.5, 1e-13),
        () => { // every input that can change the output needs one NMOS and one PMOS
          const Y = (x) => !(((x & 1) || (x & 2)) && (x & 4)) && !(x & 8); let n = 0; for (let b = 1; b < 16; b *= 2) for (let x = 0; x < 16; x++) if (Y(x) !== Y(x ^ b)) { n += 2; break; } return n;
        },
      ],
      'el-x-memori': [
        () => { let [v, t] = [1.2, 0]; while (v > 0.9) { v -= (0.15e-12 / 30e-15) * 1e-5; t += 1e-5; } return t; },
        () => { let [a, b] = [1.2, 0.6]; for (let i = 0; i < 4000; i++) { const q = (a - b) * 0.1; a -= q / 30; b += q / 270; } return b - 0.6; },
        () => until(amp, 0.001, 0.001 * Math.E, 2e-15), () => until(amp, 0.06, 0.9, 1e-14),
        () => { const slow = until(amp, 0.001, 0.001 * exp(4), 2e-15); return exp((4 * 0.8e-9) / slow) / (50e-12 * 500e6 * 2e7) / 3.156e10; }, () => until(amp, 1e-6, 1, 1e-14),
      ],
      'el-x-daya': [
        () => 0.1 * 3e9 * area((q) => q / 40e-9, 0, 36e-9) * 2, V2, () => (0.1 * 40e-9 * V2() ** 2) * 2e9, () => { const perOp = (V, f) => (4e-9 * V * V * f) / f; return 100 * (1 - perOp(V2(), 2e9) / perOp(0.9, 3e9)); },
        () => { let heat = 0; let v = 0; for (let n = 1; n <= 4; n++) for (let i = 0; i < 4000; i++) { const d = n / 4 - v; const dv = d * 0.005; heat += 1e-11 * dv * (d - dv / 2); v += dv; } return heat; },
        () => { let [v, heat] = [0, 0]; const h = 1e-12; for (let i = 0; i < 40000; i++) { const u = min(1, ((i + 0.5) * h) / 20e-9); const c = (u - v) / 1e3; v += (h * c) / 1e-12; heat += c * c * 1e3 * h; } return heat; },
      ],
    };
  })() },
});

test('practice answers agree with a second calculation', () => checkProblems({
  lessons: ELECTRONIC_LESSONS, problems: ELECTRONIC_PROBLEMS,
  again: {
    ...devicePractice,
    ...analogPractice,
    ...solidPractice,
    ...nanoPractice,
    ...fabPractice,
    ...icPractice,
    ...msPractice,
    'margin-derau': ({ a, b, c, d, sigma }) => { // largest noise that both levels survive, by search
      const f = (v) => max(d, min(c, c - ((v - a) * (c - d)) / (b - a))); const safe = (n) => f(d + n) >= c - 1e-9 && f(c - n) <= d + 1e-9; return root((n) => (safe(n) ? -1 : 1), 0, 5) / sigma;
    },
    'beban-gerbang': ({ V, n, R, VOL, nand }) => { const low = (k) => (nand ? (k === n ? n * R : Infinity) : R / k); const RL = root((x) => max(...Array.from({ length: n }, (_, i) => low(i + 1)).filter(Number.isFinite).map((g) => (V * g) / (g + x))) - VOL, 1, 1e7); return max(...Array.from({ length: n }, (_, i) => V ** 2 / (RL + low(i + 1)))); },
    'waktu-sinkroniser': ({ tau, T0, fc, fd, years }) => root((t) => exp(t / tau) / (T0 * fc * fd) / 3.156e7 - years, 0, 100 * tau),
    'tegangan-hemat': ({ VT, V, P, share }) => { const v = root((x) => speed(x, VT) - share * speed(V, VT), VT, V); return (P / (V * V)) * v * v * share; },
  },
}));
