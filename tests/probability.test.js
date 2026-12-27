// The probability lessons of the mathematics track: every exam and practice answer is worked out again, by listing all cases,
// stepping a chain, integrating numerically, or drawing random points where nothing simpler exists.
import test from 'node:test';
import assert from 'node:assert/strict';
import { PROB_EXAM_TOPICS } from '../src/data/math/exams-pr.js';
import { PROB_DIAGRAMS } from '../src/data/math/graphs-pr.js';
import { MATH_LESSONS } from '../src/data/math/lessons.js';
import { PROB_PROBLEMS } from '../src/data/math/problems-pr.js';
import { checkExams, checkProblems } from './track.js';

const { PI, abs, asin, atan2, cos, exp, floor, hypot, log, max, min, sin, sqrt } = Math;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const mean = (xs) => sum(xs) / xs.length;
const from = (n, ok) => { while (!ok(n)) n++; return n; };
const area = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
const zero = (f, a, b) => { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; } return (a + b) / 2; };
const bell = (z) => exp((-z * z) / 2) / sqrt(2 * PI);
const above = (z) => area(bell, z, z + 9);
const pick = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i; return c; };
const perms = (xs) => (xs.length < 2 ? [xs] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])));
/** Share of the unit square where ok(x, y). */
const square = (ok, n = 1500) => { let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (ok((i + 0.5) / n, (j + 0.5) / n)) c++; return c / (n * n); };
/** Probability of a set of the 2^n outcomes of n independent trials. */
const trials = (n, p, ok) => sum(range(2 ** n).map((m) => { let k = 0; for (let x = m; x; x &= x - 1) k++; return ok(k, m) ? p ** k * (1 - p) ** (n - k) : 0; }));
/** Mean number of draws to go from `have` to `goal` of n kinds, from the probability of not being done yet. */
const collect = (n, have, goal) => { let row = Array(n + 1).fill(0); row[have] = 1; let t = 0; for (let i = 0; i < 6000; i++) { const open = sum(row.slice(0, goal)); if (open < 1e-13) break; t += open; row = row.map((q, k) => (k >= goal ? 0 : q * (k / n)) + (k && k <= goal ? row[k - 1] * ((n - k + 1) / n) : 0)); row[goal] = 0; } return t; };
/** Mean number of fair tosses until a pattern of H and T, by stepping the chain of matched beginnings. */
const waits = (w) => { const next = (k, c) => { const s = w.slice(0, k) + c; let m = min(s.length, w.length); while (!s.endsWith(w.slice(0, m))) m--; return m; }; let row = Array(w.length).fill(0); row[0] = 1; let t = 0; for (let i = 0; i < 4000; i++) { t += sum(row); const out = Array(w.length + 1).fill(0); row.forEach((q, k) => { for (const c of 'HT') out[next(k, c)] += q / 2; }); row = out.slice(0, -1); } return t; };
/** Numbers of marked objects among n draws from N with K marked. */
const draws = (N, K, n) => { let row = [1]; for (let i = 0; i < n; i++) { const out = Array(row.length + 1).fill(0); row.forEach((q, k) => { out[k + 1] += (q * (K - k)) / (N - i); out[k] += (q * (N - i - K + k)) / (N - i); }); row = out; } return row; };
const spread = (row) => { const m = sum(row.map((q, k) => q * k)); return sum(row.map((q, k) => q * (k - m) ** 2)); };
const dice = (n) => (n ? dice(n - 1).flatMap((d) => range(6).map((i) => [...d, i + 1])) : [[]]);
/** Density of the sum of n exponentials of rate 1. */
const erlang = (n) => (s) => { let v = exp(-s); for (let k = 1; k < n; k++) v *= s / k; return v; };
const poisson = (m, k) => { let v = exp(-m); for (let i = 1; i <= k; i++) v *= m / i; return v; };
const step = (P, row, n) => { for (let t = 0; t < n; t++) row = P[0].map((_, j) => sum(row.map((q, i) => q * P[i][j]))); return row; };
/** Solves h(i) = cost + p h(i+1) + (1-p) h(i-1) with h(0) = 0 and h(N) = end, by elimination. */
const walk = (N, p, cost, end) => { const [a, b] = [[0], [0]]; for (let i = 1; i < N; i++) { const d = 1 - (1 - p) * a[i - 1]; a[i] = p / d; b[i] = (cost + (1 - p) * b[i - 1]) / d; } const h = Array(N + 1).fill(0); h[N] = end; for (let i = N - 1; i > 0; i--) h[i] = a[i] * h[i + 1] + b[i]; return h; };
const peaks = (p) => p.filter((x, i) => (i === 0 || p[i - 1] < x) && (i === p.length - 1 || p[i + 1] < x)).length;
/** Longest zigzag subsequence, trying every last member. */
const zigzag = (p) => { const [up, down] = [p.map(() => 1), p.map(() => 1)]; p.forEach((x, i) => { for (let j = 0; j < i; j++) { if (p[j] < x) up[i] = max(up[i], down[j] + 1); else down[i] = max(down[i], up[j] + 1); } }); return max(...up, ...down); };
/** A mean over all orders that grows by the same amount with every number, carried on to n. */
const carry = (f, n) => { const [a, b] = [6, 7].map((m) => mean(perms(range(m)).map(f))); return b + (n - 7) * (b - a); };
/** Smallest P(X = 0) for given moments, over all distributions on 0 and three other values. */
const least = (m1, m2, m3) => { let best = 1; for (let a = 1; a < 10; a++) for (let b = a + 1; b < 11; b++) for (let c = b + 1; c < 12; c++) { const q = [[a, b, c], [b, a, c], [c, a, b]].map(([x, y, z]) => (m3 - (y + z) * m2 + y * z * m1) / (x * (x - y) * (x - z))); if (q.every((v) => v >= -1e-12) && sum(q) <= 1) best = min(best, 1 - sum(q)); } return best; };
/** For diameters at random angles and every choice of ends: how many angles of the polygon are acute, and whether all points share a half circle. */
const ends = (n) => {
  const turn = range(n).map((i) => ((i * 0.6180339887 + 0.1234) % 1) * PI);
  return range(2 ** n).map((m) => { const at = turn.map((a, i) => a + ((m >> i) & 1) * PI).sort((a, b) => a - b); const gap = at.map((a, i) => (at[(i + 1) % n] - a + 2 * PI) % (2 * PI)); return { acute: gap.filter((g, i) => g + gap[(i + n - 1) % n] > PI).length, half: max(...gap) > PI }; });
};
/** Densities of X_i on the event X_1 ≥ ... ≥ X_i, on a grid. */
const falling = (() => { const n = 4000; const x = range(n).map((i) => (i + 0.5) / n); let f = x.map(() => 1); const out = []; for (let i = 1; i < 16; i++) { out.push(f); let s = 0; const g = Array(n); for (let k = n - 1; k >= 0; k--) { g[k] = (s + f[k] / 2) / n; s += f[k]; } f = g; } return { x, f: out, mean: (i, h) => sum(out[i - 1].map((v, k) => v * h(x[k]))) / n }; })();
let seed = 77; const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
const dart = () => { const r = sqrt(rnd()); const a = 2 * PI * rnd(); return [r * cos(a), r * sin(a)]; };
const cross = ([ax, ay], [bx, by], [cx, cy]) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
const inside = (p, a, b, c) => { const s = [cross(a, b, p), cross(b, c, p), cross(c, a, p)]; return s.every((v) => v > 0) || s.every((v) => v < 0); };
const corners = (pts) => pts.filter((p, i) => { const o = pts.filter((_, j) => j !== i); for (let a = 0; a < o.length; a++) for (let b = a + 1; b < o.length; b++) for (let c = b + 1; c < o.length; c++) if (inside(p, o[a], o[b], o[c])) return false; return true; }).length;
const tries = (n, f) => { let s = 0; for (let i = 0; i < n; i++) s += f(); return s / n; };
const belief = (g) => area((p) => g(p) * p ** 7 * (1 - p) ** 3, 0, 1) / area((p) => p ** 7 * (1 - p) ** 3, 0, 1);
const cube = (x) => (3 / 4) * x * (2 - x);
const triangle = (s) => (s <= 0 ? 0 : s <= 1 ? (s * s) / 2 : s <= 2 ? 1 - (2 - s) ** 2 / 2 : 1); // P(U1 + U2 < s)
const largest = (N, k) => sum(range(N - k + 1).map((i) => { const m = i + k; return (m * pick(m - 1, k - 1)) / pick(N, k); }));

const SECOND = {
  'pr-x-aksioma': [() => square((x, y) => x + y < 0.6), () => square((x, y) => abs(x - y) < 0.2), () => square((x, y) => x * y < 0.2), () => square((x, y) => x * x > y), () => square((x, y) => Math.round(x / y) % 2 === 0)],
  'pr-x-bayes': [
    () => (2000 * 0.95 + 98000 * 0.03) / 100000, () => 1900 / (1900 + 2940), () => (1900 * 0.95) / (1900 * 0.95 + 2940 * 0.03), () => (100 * 100) / (100 + 95060), () => 100 * zero((p) => 0.95 * p - 0.03 * (1 - p), 0, 1),
    () => { let win = 0; for (let car = 0; car < 5; car++) { const goats = range(5).filter((d) => d && d !== car); for (const open of goats) for (const go of range(5).filter((d) => d && d !== open)) if (go === car) win += 1 / 5 / goats.length / 3; } return win; },
  ],
  'pr-x-bebas': [
    () => { let [good, all] = [0, 0]; const go = (v, left, ways, twos, ones) => { if (v === 13) { if (!left) { all += ways; if (twos === 1 && ones === 3) good += ways; } return; } for (let c = 0; c <= min(4, left); c++) go(v + 1, left - c, ways * pick(4, c), twos + (c === 2), ones + (c === 1)); }; go(0, 5, 1, 0, 0); return good / all; },
    () => trials(12, 0.3, (k) => k === 3), () => trials(5, 0.9, (k) => k > 2), () => { let row = [1, 0, 0, 0, 0, 0]; for (let i = 0; i < 5; i++) row = row.map((q, k) => (k ? row[k - 1] * ((13 - k) / 12) : 0)); return row[5]; },
    () => { let c = 0; for (let m = 0; m < 3 ** 9; m++) { const n = [0, 0, 0]; for (let i = 0, x = m; i < 9; i++, x = floor(x / 3)) n[x % 3]++; if (n[0] === 3 && n[1] === 3) c++; } return c / 3 ** 9; },
    () => sum(range(8).map((i) => { const m = i + 3; return (pick(m - 1, 2) / pick(10, 3)) * (pick(14 - m, 4) / pick(14, 4)); })),
  ],
  'pr-x-diskrit': [
    () => collect(10, 0, 10), () => { let row = [1, ...Array(10).fill(0)]; for (let i = 0; i < 20; i++) row = row.map((q, k) => q * (k / 10) + (k ? row[k - 1] * ((11 - k) / 10) : 0)); return sum(row.map((q, k) => q * k)); },
    () => Math.round(spread(range(600).map((k) => (k ? 0.8 ** (k - 1) * 0.2 : 0))) * 1e9) / 1e9, () => { const runs = (n) => mean(range(2 ** n).map((m) => 1 + range(n - 1).filter((i) => ((m >> i) & 1) !== ((m >> (i + 1)) & 1)).length)); return runs(10) + 40 * (runs(10) - runs(9)); },
    () => Math.round(waits('HHH') * 1e9) / 1e9, () => sum(range(100).map((i) => i / 1000)),
  ],
  'pr-x-gabungan': [
    () => sum(draws(50, 8, 10).map((q, k) => q * k)), () => spread(draws(50, 8, 10)), () => draws(50, 8, 10)[0], () => mean(dice(3).map((d) => max(...d))),
    () => { const d = dice(2); return mean(d.map(([a, b]) => a * (a + b))) - mean(d.map(([a]) => a)) * mean(d.map(([a, b]) => a + b)); },
    () => { let row = [1]; for (let k = 2; k <= 20; k++) { const out = Array(row.length + k - 1).fill(0); row.forEach((q, i) => { for (let j = 0; j < k; j++) out[i + j] += q / k; }); row = out; } return sqrt(spread(row)); },
  ],
  'pr-x-rapat': [
    () => 1 / area((x) => x * (2 - x), 0, 2), () => area((x) => x * x * cube(x), 0, 2) - area((x) => x * cube(x), 0, 2) ** 2, () => area(cube, 1.5, 2), () => area((t) => (1 / 3) * exp(-t / 3) * exp(-t / 2) * exp(-t / 6), 0, 60, 40000),
    () => 1 - area(bell, -2.5, 2.5), () => { const cdf = (x) => trials(3, x, (k) => k >= 2); return area((x) => min(cdf(x), 1 - cdf(x)), 0, 1); },
  ],
  'pr-x-buffon': [
    () => square((t, y) => 2 * y < (2.5 / 2) * sin(PI * t)), () => (2 / 4) * area((t) => abs(sin(t)) + abs(cos(t)), 0, PI) / PI, () => area((t) => min(1, (8 / 4) * sin(t)), 0, PI) / PI, () => area((r) => r * exp((-r * r) / 2), 2.5, 12), () => area((r) => r * r * exp((-r * r) / 2), 0, 12),
    () => { let [s, c] = [0, 0]; for (let i = 0; i < 600; i++) for (let j = 0; j < 600; j++) { const d = hypot(i + 0.5, j + 0.5) / 200; if (d < 3) { s += d; c++; } } return s / c; },
  ],
  'pr-x-konvolusi': [
    () => area((u) => triangle(1 - u), 0, 1), () => area((u) => triangle(1.2 - u), 0, 1), () => area(erlang(3), 5, 45, 20000), () => area(bell, 4.8, 12, 20000), () => 2 * area((a) => 1, atan2(2, 1), PI / 2) / PI,
    () => { let [m, h] = [1, 1 / 100000]; for (let i = 0; i < 100000; i++) m += h * m * (1 + h / 2); return m; }, // m(x) = 1 + ∫ m: numbers still needed when x is missing
  ],
  'pr-x-tingkat': [
    () => { const w = range(200).map((n) => poisson(50, n)); const e = (f) => sum(w.map((q, n) => q * f(n))); return sqrt(e((n) => 9 * n + 16 * n * n) - e((n) => 4 * n) ** 2); },
    () => 0.3 * (1 + 4) + 0.7 * (4 + 25) - (0.3 * 2 + 0.7 * 5) ** 2, () => { const g = (y) => exp(-(4 - 2 * 0.6 * 2 * y + y * y) / (2 * 0.64)); return 70 + (10 * area((y) => y * g(y), -9, 11)) / area(g, -9, 11); },
    () => area((x) => bell(x) * area(bell, -0.75 * x, 9, 400), 0, 9, 400), () => { let [m, v] = [1, 0]; for (let i = 0; i < 5; i++) [m, v] = [m * 1.5, m * 1 + 2.25 * v]; return v; },
    () => { const e = (k) => area((u) => u ** k, 0, 1) ** 3; return e(2) - e(1) ** 2; },
  ],
  'pr-x-poisson': [
    () => area(erlang(1), 2, 42, 20000), () => area(erlang(3), 0, 2), () => (1 - 1.5 / 1e6) ** 1e6, () => (poisson(4, 2) * poisson(8, 3)) / poisson(12, 5), () => area((t) => (t * t) / 2, 4, 16) / area((t) => t, 4, 16),
    () => zero((r) => r - 2e6 * (1 - r * 100e-9), 0, 1e7),
  ],
  'pr-x-markov': [
    () => step([[0.8, 0.2], [0.05, 0.95]], [1, 0], 400)[0], () => step([[0.8, 0.2], [0.05, 0.95]], [1, 0], 4)[0], () => walk(200, 0.49, 0, 1)[100], () => walk(30, 0.5, 1, 0)[10], () => waits('HTHT'),
    () => { let all = 0; for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && x + a >= 0 && x + a < 8 && y + b >= 0 && y + b < 8) all++; return all / 3; },
  ],
  'pr-x-besar': [
    () => from(1, (n) => 0.25 / (n * 0.05 ** 2) <= 0.1 + 1e-12), () => from(1, (n) => 2 * exp(-2 * n * 0.05 ** 2) <= 0.1), () => zero((p) => 0.01 - (1 - p) ** 5000, 0, 0.1),
    () => zero((p) => 4 * p + (2 * p) ** 2 / (1 - p) - 1, 0, 0.9), // the worst case: only two values, one of them at 2σ
    () => { const p = square((x, y) => x * x + y * y < 1); return 4 * sqrt((p - p * p) / 1e6); }, () => { let q = 10; for (let i = 0; i < 100; i++) q *= 0.9; return q; },
  ],
  'pr-x-pusat': [
    () => area(bell, 1.45, 10), () => sqrt(75 * (area((x) => (x * x) / 2, 0, 2) - 1)), () => 0.5 - area(bell, 0, 1.4), () => from(300, (n) => 2 * above(0.1 * sqrt(n)) <= 0.05), () => { const f = (x) => erlang(3)(x / 2) / 2; return area((x) => x * x * f(x), 0, 90, 20000) - area((x) => x * f(x), 0, 90, 20000) ** 2; },
    () => area((z) => exp(sqrt(0.5) * z) * bell(z), -10, 10),
  ],
  'pr-x-inferensi': [
    () => belief((p) => p), () => sqrt(belief((p) => p * p) - belief((p) => p) ** 2), () => 100 * zero((z) => 0.025 - above(z), 0, 5) * sqrt(0.24 / 600), () => 92 + (75 - largest(92, 4)) / (largest(93, 4) - largest(92, 4)),
    () => { const c = zero((z) => 0.05 - above(z), 0, 5); return above(c - 3); }, () => sum(range(7).map((j) => { const i = 4 + j; let q = 1 / 10; for (let k = 4; k < i; k++) q *= 1 - 1 / k; return q; })),
  ],
  'pr-x-lingkaran': [
    () => mean(ends(6).map((e) => +e.half)), () => mean(ends(6).map((e) => e.acute)) / 6, () => mean(ends(6).map((e) => e.acute)), () => mean(ends(6).map((e) => +(e.acute > 0))), () => mean(ends(6).map((e) => +(e.acute === 2))), () => mean(ends(3).map((e) => +!e.half)),
  ],
  'pr-x-turun': [
    () => falling.mean(4, () => 1), () => sum(range(15).map((i) => falling.mean(i + 1, () => 1))), () => sum(range(15).map((i) => falling.mean(i + 1, (x) => x) / 2 ** (i + 1))), () => sum(range(15).map((i) => falling.mean(i + 1, (x) => x) / 3 ** (i + 1))),
    () => sum(range(15).map((i) => falling.mean(i + 1, (x) => x * (1 - x)))),
  ],
  'pr-x-momen': [
    () => least(1, 2, 5), () => least(1, 2, 4.5), () => carry(peaks, 20), () => carry(zigzag, 20),
    () => sum(range(3 ** 6).map((m) => { const [a, b, c, d, e, f] = range(6).map((i) => (floor(m / 3 ** i) % 3) - 1); const w = [a, b, c, d, e, f].reduce((q, v) => q * (v ? 0.25 : 0.5), 1); return w * (a * f - b * e + c * d) ** 2; })), // the determinant is the square of the Pfaffian
  ],
  'pr-x-cakram': [
    () => area((s) => 1 - s ** 3, 0, 1), () => area((t) => sin(t) ** 8, 0, PI), () => tries(400000, () => abs(cross([1, 0], dart(), dart())) / 2), () => tries(400000, () => abs(cross(dart(), dart(), dart())) / 2),
    () => tries(300000, () => +(corners([dart(), dart(), dart(), dart()]) === 4)), () => tries(100000, () => corners(range(5).map(dart))),
  ],
};
checkExams({ lessons: MATH_LESSONS, topics: PROB_EXAM_TOPICS, second: SECOND });

const AGAIN = {
  'pr-l-temu': ({ W, a, b }) => area((x) => min(W, x + a) - max(0, x - b), 0, W) / (W * W),
  'pr-l-pabrik': ({ share, bad }) => { const n = share.map((s, i) => s * 100 * (bad[i] / 100)); return n[2] / sum(n); },
  'pr-l-cukup': ({ n, p, k }) => trials(n, p / 100, (up) => up >= k),
  'pr-l-kupon': ({ n, have, left }) => collect(n, have, n - left),
  'pr-l-tabel': ({ w }) => { const cells = w.flatMap((r, x) => r.map((v, y) => [x, y, v])); const all = sum(w.flat()); return sum(cells.flatMap(([x, y, v]) => cells.map(([a, b, u]) => v * u * (x - a) * (y - b)))) / 2 / all ** 2; },
  'pr-l-rapat': ({ n, b, c, d }) => area((x) => x ** n, c, b) / area((x) => x ** n, d, b),
  'pr-l-kali': ({ a, b, c }) => area((x) => min(b, c / x), 0, a, 20000) / (a * b),
  'pr-l-tahap': ({ n, m, t }) => area(erlang(n), t / m, t / m + 50, 40000),
  'pr-l-beban': ({ n, p, mu, s }) => sqrt(n * (p * (s * s + mu * mu) - (p * mu) ** 2)),
  'pr-l-saring': ({ rate, p, t, k }) => sum(range(200).map((N) => (N < k ? 0 : poisson(rate * t, N) * pick(N, k) * p ** k * (1 - p) ** (N - k)))),
  'pr-l-tunak': ({ a, b, c, d }) => step([[1 - a, a, 0], [b, 1 - b - c, c], [0, d, 1 - d]], [1, 0, 0], 2000)[2],
  'pr-l-sampel': ({ e, d, w }) => Math.ceil(zero((n) => d / 100 - 2 * exp((-2 * n * e * e) / (w * w)), 0, 1e7)),
  'pr-l-total': ({ n, mu, s, limit }) => above((limit - n * mu) / (s * sqrt(n))),
  'pr-l-gabung': ({ m, t, s, n, x }) => { const f = (v) => exp(-((v - m) ** 2) / (2 * t * t) - (n * (v - x) ** 2) / (2 * s * s)); const [lo, hi] = [min(m, x) - 1, max(m, x) + 1]; const top = zero((v) => (v - m) / (t * t) - (n * (x - v)) / (s * s), lo, hi); const g = (v) => f(v) / f(top); const w = 8 * min(t, s / sqrt(n)); return area((v) => v * g(v), top - w, top + w) / area(g, top - w, top + w); },
};
test('probability practice answers agree with a second calculation', () => checkProblems({ lessons: MATH_LESSONS, problems: PROB_PROBLEMS, again: AGAIN }));

test('the medical tree adds up', () => {
  const leaves = PROB_DIAGRAMS['pr-pohon'].boxes.slice(3).map((b) => Number(b[4].en.split(': ')[1]));
  assert.ok(abs(sum(leaves) - 1) < 1e-9); assert.ok(abs(leaves[0] / (leaves[0] + leaves[2]) - 0.1992) < 1e-4);
});

test('numbers quoted in the probability lessons', () => {
  const close = (x, want, tol = 6e-3) => assert.ok(abs(x - want) <= tol * abs(want), `${x} ${want}`);
  close(square((x, y) => abs(x - y) < 0.25), 0.4375); close(square((x, y) => { const [a, b] = [min(x, y), max(x, y)]; return a < 0.5 && b > 0.5 && b - a < 0.5; }), 0.25);
  close(area((t) => (sin(t) + cos(t) - 1) ** 2, 0, PI / 2) * (2 / PI), 0.0901); close(perms(range(5)).filter((p) => p.every((x, i) => x !== i)).length / 120, 0.3667);
  close((3 * 4200) / 59049, 0.2134); close(collect(6, 0, 6), 14.7); close(collect(52, 0, 52), 236); close(range(23).reduce((q, i) => q * (1 - i / 365), 1), 0.4927); close(range(22).reduce((q, i) => q * (1 - i / 365), 1), 1 - 0.4757);
  assert.deepEqual(['HH', 'HT', 'HTH', 'HHT'].map((w) => Math.round(waits(w) * 1e6) / 1e6), [6, 4, 10, 8]);
  close(1 - trials(15, 0.01, (k) => k < 2), 0.0096); close(1 - 0.99 ** 11, 0.105); close((1 - 2 * above(3)) ** 64, 0.841); close(5 * log(2), 3.47); close(mean(dice(2).map((d) => max(...d))), 4.472);
  close(above(6), 9.866e-10, 1e-3); close(0.3634 / 0.6366e-4, 5708); close(area((l) => l * exp(-2 * l), 0, 1) / area((l) => exp(-2 * l), 0, 1), 0.343);
  close(1 - (4 * 35) / (48 * PI * PI), 0.7045); close(square((x, y) => x * y < 0.25), 0.597); close(area(erlang(2), 0, 1), 0.264); close(2 * sqrt(Math.E) - 3, 0.2974);
  close((128e6 / 200e6) * 100, 64); close(area((t) => t * t, 0, 1) * (1 / 12) + 1 / 48, 7 / 144); close(1 - exp(-0.3), 0.259); close(poisson(0.3, 2), 0.0333); close(poisson(2, 2), 0.271);
  close(walk(100, 18 / 38, 0, 1)[50], 0.0051, 6e-3); close(trials(5, 2 / 3, (k) => k > 2), 0.79); close(above(1.9), 0.0287); close(above(2), 0.0228);
  let row = [1]; for (let i = 0; i < 100; i++) row = range(i + 2).map((k) => ((row[k] || 0) + (row[k - 1] || 0)) / 2); close(sum(row.slice(60)), 0.0284);
  close(1.96 * sqrt(1e6 / 12), 566); close(exp(2.2), 9.03); close(1 - above(sqrt(0.4) / 2), 0.62, 0.01); close(from(26000, (n) => 2 * exp(-2 * n * 1e-4) <= 0.01), 26492, 1e-9);
  { let moves = 0; for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) for (const [a, b] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) if (x + a >= 0 && x + a < 8 && y + b >= 0 && y + b < 8) moves++; assert.equal(moves / 2, 168); }
  close(0.25 + asin(0.6) / (2 * PI), 0.3524); assert.equal(max(...range(3).map((i) => falling.f[i][3999])) <= 1, true);
});
