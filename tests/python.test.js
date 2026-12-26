// The Python lessons of the mathematics track: every exam and practice answer is found again by doing the work:
// running the loops, counting the calls and trying all choices.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MATH_LESSONS } from '../src/data/math/lessons.js';
import { PYTHON_PROBLEMS } from '../src/data/math/problems-py.js';
import { PY_EXAM_TOPICS } from '../src/data/math/exams-py.js';
import { checkExams, checkProblems } from './track.js';

const { PI, abs, cos, exp, floor, max, min } = Math;
const halvings = (width, tol) => { let n = 0; while (width / 2 > tol) { width /= 2; n++; } return n; };
const grown = (stable, a, b) => { for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (stable(m)) a = m; else b = m; } return a; };
/** Most comparisons a binary search over n items can take, over both answers at every step. */
const search = (n) => { const seen = new Map([[0, 0]]); const go = (m) => { if (!seen.has(m)) { const k = floor(m / 2); seen.set(m, 1 + max(go(k), go(m - k - 1))); } return seen.get(m); }; return go(n); };
const power = (n) => { let [r, x, count] = [null, 1, 0]; while (n) { if (n % 2) { if (r === null) r = x; else { r += x; count++; } } n = floor(n / 2); if (n) { x *= 2; count++; } } return [r, count]; };
const steps = (f, y, n) => { for (let i = 0; i < n; i++) y = f(y); return y; };
const address = (shape, at) => { let k = 0; for (let i = 0; i < shape[0]; i++) for (let j = 0; j < shape[1]; j++) for (let l = 0; l < shape[2]; l++) { if (i === at[0] && j === at[1] && l === at[2]) return k; k++; } return NaN; };

const FIELDS = [3, 7, 8, 15, 16, 18, 24, 30, 31, 33, 47, 60];
/** Cheapest cost of serving n of these fields: every barn place, the n nearest fields. */
const serve = (fields, n) => { let best = Infinity; for (let hub = 0; hub <= 60; hub++) best = min(best, fields.map((x) => abs(x - hub)).sort((a, b) => a - b).slice(0, n).reduce((s, x) => s + x, 0)); return best; };

checkExams({
  lessons: MATH_LESSONS, topics: PY_EXAM_TOPICS,
  second: {
    'py-x-fungsi': [
      () => halvings(5, 1e-6), () => { let n = 0; const go = (k) => { n++; return k < 3 ? 1 : go(k - 1) + go(k - 3); }; go(15); return n; },
      () => { let [a, b, n] = [10946, 6765, 1]; while (b) { [a, b] = [b, a % b]; n++; } return n; },
      () => { const [n, count] = power(1000); assert.equal(n, 1000); return count; },
      () => { let d = 0; while (1e16 + d === 1e16) d += 0.5; return 1e16 + d - 1e16; },
      () => { const h = (n) => (n ? 2 * h(n - 1) + 1 : 0); return h(64) / 1e6 / 3600 / 24 / 365.25 / 1000; },
    ],
    'py-x-cari': [
      () => search(1e9), () => { let orders = 1; for (let i = 2; i <= 10; i++) orders *= i; let k = 0; while (2 ** k < orders) k++; return k; },
      () => { let t = 0.8; const r = (6.4 / 0.8) ** (Math.log(5) / Math.log(2)); t *= r; return t; },
      () => { let [size, used, copied] = [1, 0, 0]; for (let i = 0; i < 1000; i++) { if (used === size) { copied += used; size *= 2; } used++; } return copied; },
      () => { let n = 11; while (100 * n * Math.log2(n) >= n * n) n++; return n; },
      () => { let c = 0; for (let i = 0; i < 50; i++) for (let j = 0; j < i; j++) for (let k = 0; k < j; k++) c++; return c; },
    ],
    'py-x-array': [
      () => address([5, 6, 7], [2, 3, 4]) * 8, () => [[8, 1, 6], [1, 7, 1]].reduce((a, b) => a.map((x, i) => max(x, b[i]))).reduce((a, b) => a * b),
      () => (8 * 20000 ** 2) / 1e9, () => { const cost = (a, b, c) => a * b * c; return (cost(2000, 30, 2000) + cost(2000, 2000, 1)) / (cost(30, 2000, 1) + cost(2000, 30, 1)); },
      () => { let n = 3; while (cos(PI / n) < 0.999) n++; return n; }, () => { const windows = 1e5 - 50 + 1; return (windows * 49) / (1e5 - 1 + windows); },
    ],
    'py-x-simulasi': [
      () => (1 - steps((y) => y - 0.05 * y, 1, 40) / exp(-2)) * 100, () => (steps((y) => y / 1.05, 1, 40) / exp(-2) - 1) * 100,
      () => 5000 / grown((h) => abs(steps((y) => y - (h / 2) * y, 1, 2000)) <= 1.0001, 0.1, 50),
      () => { let [x, v] = [1, 0]; const h = (2 * PI) / 200; for (let i = 0; i < 2000; i++) [x, v] = [x + h * v, v - h * x]; return x * x + v * v; },
      () => { const w = 2 * PI * 0.05; return grown((h) => { let [x, v] = [1, 0]; for (let i = 0; i < 5000; i++) { v -= h * w * w * x; x += h * v; if (abs(x) > 1e4) return false; } return true; }, 0.1, 50); },
      () => { let best = [Infinity]; for (let h = 1; h < 10; h += 0.001) { const e = (h * 1e-8) / 2 + (2 * 2.2e-16) / (h * 1e-8); if (e < best[0]) best = [e, h]; } return best[1]; },
    ],
    'py-o-lumbung': [
      () => serve(FIELDS.slice(0, 5), 5), () => serve(FIELDS, 12), () => { let n = 0; while (serve(FIELDS, n + 1) <= 50) n++; return n; }, () => serve(FIELDS, 9),
      () => search(1e5), () => (5e13).toString(2).length,
    ],
  },
});

test('Python practice answers agree with a second calculation', () => checkProblems({
  lessons: MATH_LESSONS, problems: PYTHON_PROBLEMS,
  again: {
    'langkah-bagi-dua': ({ L, k }) => halvings(L, 10 ** -k),
    'ramal-waktu': ({ n, r, a, b, m }) => a * exp((Math.log(b / a) / Math.log(r)) * Math.log(m / n)),
    'alamat-array': ({ s, at, size }) => address(s, at) * size,
    'rc-euler': ({ V, R, C, h, n }) => steps((v) => v - (h * 1e-3 * v) / (R * 1e3 * C * 1e-6), V, n),
  },
}));
