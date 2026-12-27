// The mathematics track: lessons are complete, graphs and programs exist and run, and every exam and
// practice answer is worked out again with elimination, iteration, enumeration or integration.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MATH_LESSONS } from '../src/data/math/lessons.js';
import { MATH_PROBLEMS } from '../src/data/math/problems.js';
import { MATH_EXAM_TOPICS } from '../src/data/math/exams.js';
import { GRAPHS } from '../src/data/math/graphs.js';
import { ALGO_DIAGRAMS } from '../src/data/math/graphs-ag.js';
import { PROB_DIAGRAMS } from '../src/data/math/graphs-pr.js';
import { GRAPHS as SIGNAL_GRAPHS } from '../src/data/signals/graphs.js';
import { MATH } from '../src/lib/levels.js';
import { checkExams, checkGraphs, checkLessons, checkPrograms, checkProblems } from './track.js';

const { PI, abs, cos, exp, hypot, max, min, sin, sqrt } = Math;
const TRACK = { lessons: MATH_LESSONS, problems: MATH_PROBLEMS, exams: MATH_EXAM_TOPICS.flatMap((g) => g.items), levels: MATH, graphs: GRAPHS, diagrams: { ...PROB_DIAGRAMS, ...ALGO_DIAGRAMS } };

test('mathematics lessons are complete and bilingual', () => checkLessons(TRACK));
test('every graph is used and draws over its whole slider', () => {
  checkGraphs(TRACK);
  for (const k of Object.keys(GRAPHS)) assert.ok(!SIGNAL_GRAPHS[k], k);
});
test('the Python programs print what the lessons show', () => checkPrograms(MATH_LESSONS));

// Small matrix tools. None of the generators or exam answers use them.
const make = (m, n, f) => Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => f(i + 1, j + 1)));
const eye = (n) => make(n, n, (i, j) => (i === j ? 1 : 0));
const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const tr = (A) => A[0].map((_, j) => A.map((r) => r[j]));
const plus = (A, B, k = 1) => A.map((r, i) => r.map((v, j) => v + k * B[i][j]));
const scale = (A, k) => A.map((r) => r.map((v) => k * v));
const apply = (A, x) => A.map((r) => r.reduce((s, v, k) => s + v * x[k], 0));
const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const len = (v) => sqrt(dot(v, v));
const power = (A, n) => { let P = eye(A.length); for (let i = 0; i < n; i++) P = mul(P, A); return P; };
const trace = (A) => A.reduce((s, r, i) => s + r[i], 0);
/** Gauss-Jordan with the largest pivot: reduced matrix, pivot columns, determinant (square part). */
const reduce = (A) => { const M = A.map((r) => [...r]); const pivots = []; let d = 1; let i = 0; for (let j = 0; j < M[0].length && i < M.length; j++) { let p = i; for (let k = i; k < M.length; k++) if (abs(M[k][j]) > abs(M[p][j])) p = k; if (abs(M[p][j]) < 1e-9) continue; if (p !== i) { [M[p], M[i]] = [M[i], M[p]]; d = -d; } d *= M[i][j]; M[i] = M[i].map((v) => v / M[i][j]); for (let k = 0; k < M.length; k++) if (k !== i) { const m = M[k][j]; M[k] = M[k].map((v, l) => v - m * M[i][l]); } pivots.push(j); i++; } return { M, pivots, d }; };
const rank = (A) => reduce(A).pivots.length;
const det = (A) => { const { pivots, d } = reduce(A); return pivots.length < A.length ? 0 : d; };
const solve = (A, b) => { const { M, pivots } = reduce(A.map((r, i) => [...r, b[i]])); assert.equal(pivots.length, A.length); return M.map((r) => r[A.length]); };
const inverse = (A) => tr(eye(A.length).map((e) => solve(A, e)));
/** Leibniz: all permutations. */
const leibniz = (A) => { const go = (rows, sign) => (rows.length === 0 ? sign : rows.reduce((s, r, k) => { const v = A[A.length - rows.length][r]; return v ? s + v * go(rows.filter((x) => x !== r), k % 2 ? -sign : sign) : s; }, 0)); return go(A.map((_, i) => i), 1); };
/** Shortest least-squares solution, by gradient descent from zero (stays in the row space). */
const shortest = (A, b) => { const L = A.flat().reduce((s, v) => s + v * v, 0); let x = A[0].map(() => 0); for (let k = 0; k < 60000; k++) { const e = apply(A, x).map((v, i) => v - b[i]); x = x.map((v, j) => v - dot(tr(A)[j], e) / L); } return x; };
/** Eigenvalues of a symmetric matrix by Jacobi rotations, falling. */
const eigs = (S) => { let A = S.map((r) => [...r]); const n = A.length; for (let sweep = 0; sweep < 60; sweep++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { if (abs(A[p][q]) < 1e-14) continue; const t = 0.5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]); const G = eye(n); G[p][p] = cos(t); G[q][q] = cos(t); G[p][q] = sin(t); G[q][p] = -sin(t); A = mul(tr(G), mul(A, G)); } return A.map((r, i) => r[i]).sort((a, b) => b - a); };
const sigmas = (A) => eigs(mul(tr(A), A)).map((v) => sqrt(max(v, 0)));
/** e^A by scaling and repeated squaring of (I + A/2^30). */
const expm = (A) => { let P = eye(A.length); let T = eye(A.length); const S = scale(A, 1 / 1024); for (let k = 1; k < 20; k++) { T = scale(mul(T, S), 1 / k); P = plus(P, T); } for (let i = 0; i < 10; i++) P = mul(P, P); return P; };
const tri = (n, d, o) => make(n, n, (i, j) => (i === j ? d : abs(i - j) === 1 ? o : 0));
const low = (f, a, b, n = 80) => { const g = (sqrt(5) - 1) / 2; for (let i = 0; i < n; i++) { const [c, d] = [b - g * (b - a), a + g * (b - a)]; if (f(c) < f(d)) b = d; else a = c; } return f((a + b) / 2); };
const area = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
const vander = (t, d) => t.map((v) => Array.from({ length: d + 1 }, (_, k) => v ** k));
const fit = (t, y, d) => { const A = vander(t, d); return solve(mul(tr(A), A), apply(tr(A), y)); };
const at = (c, t) => c.reduce((s, v, k) => s + v * t ** k, 0);
/** Best polynomial on [-1, 1] through the normal equations with integrals. */
const fitTo = (f, d) => solve(make(d + 1, d + 1, (i, j) => area((t) => t ** (i + j - 2), -1, 1)), Array.from({ length: d + 1 }, (_, k) => area((t) => f(t) * t ** k, -1, 1)));
/** Dimension of the space where all conditions (rows) vanish. */
const free = (rows) => rows[0].length - rank(rows);
const grid = (cells) => make(1, 9, (_, j) => cells.filter(([r, c]) => 3 * r + c === j - 1).length)[0];
const lines = [0, 1, 2].flatMap((k) => [grid([0, 1, 2].map((i) => [k, i])), grid([0, 1, 2].map((i) => [i, k]))]);
const diagonals = [grid([0, 1, 2].map((i) => [i, i])), grid([0, 1, 2].map((i) => [i, 2 - i]))];
const equal = (rows) => rows.slice(1).map((r) => r.map((v, i) => v - rows[0][i]));

const PLANES = (k) => [[1, 2, -1], [2, 3, 1], [1, 4, k]];
const FLAT = [[1, 3, 0, 2], [2, 6, 1, 7], [3, 9, 1, 9]];
const CUBE = (() => { const E = []; for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) if (!(a & bit)) E.push([a, a | bit]); return E.map(([a, b]) => Array.from({ length: 8 }, (_, i) => (i === a ? 1 : i === b ? -1 : 0))); })();
const grounded = (() => { const L = mul(tr(CUBE), CUBE); return L.slice(0, 7).map((r) => r.slice(0, 7)); })(); // corner 7 is ground
const [T5, Y5] = [[0, 1, 2, 3, 4], [1, 2, 2, 4, 6]];
const MACHINE = [[0.8, 0, 0.4], [0.2, 0.75, 0], [0, 0.25, 0.6]];
const run = (A, u, n) => { for (let i = 0; i < n; i++) u = apply(A, u); return u; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const words = (n) => { let c = 0; for (let w = 0; w < 2 ** n; w++) if (!(w & (w >> 1) & (w >> 2))) c++; return c; };
const ring = (n, c0, c1) => make(n, n, (i, j) => (i === j ? c0 : [1, n - 1].includes(abs(i - j)) ? c1 : 0));
/** A complex Hermitian 2 × 2 matrix as a real 4 × 4 one: [[Re, -Im], [Im, Re]]. */
const REAL = [[0, 0, 0, -3], [0, 8, 3, 0], [0, 3, 0, 0], [-3, 0, 0, 8]];
/** Probability of state 2 after time t, from u' = -iHu integrated as a real system. */
const hop = (t) => { const J = [[0, 0, 1, 0], [0, 0, 0, 1], [-1, 0, 0, 0], [0, -1, 0, 0]]; const u = tr(expm(scale(mul(J, REAL), t)))[0]; return u[1] ** 2 + u[3] ** 2; };
const NEAR = [[1, 2], [2, 4.001]];
const H4 = make(4, 4, (i, j) => (i === j ? -1 : 1));
const kron = (A, B) => A.flatMap((r) => B.map((s) => r.flatMap((v) => s.map((w) => v * w))));
const H16 = kron(H4, H4);
const MIRROR = (() => { const c = cos(PI / 6); const Q = [[c, -0.5, 0, 0], [0.5, c, 0, 0], [0, 0, 0, -1], [0, 0, 1, 0]]; const u = [sqrt(0.5), 0, sqrt(0.5), 0]; return { Q, PQ: mul(make(4, 4, (i, j) => (i === j ? 1 : 0) - 2 * u[i - 1] * u[j - 1]), Q) }; })();
const cosines = (n, f = cos) => make(n, n, (i, j) => f((i - 1) * n + j));
const steps = (rate, goal) => { let k = 0; for (let e = 1; e >= goal; k++) e *= rate; return k; };

const SECOND = {
  'la-x-eliminasi': [() => { const d = (k) => det(PLANES(k)); return -d(0) / (d(1) - d(0)); }, () => { for (let c = -9; c < 9; c++) if (rank(PLANES(-7).map((r, i) => [...r, [1, 4, c][i]])) === 2) return c; return NaN; },
    () => solve([[1, 2], [2, 3]], [1 + 2, 4 - 2])[0], () => len(shortest(PLANES(-7), [1, 4, -3])), () => solve(PLANES(-6), [1, 4, 0])[0]],
  'la-x-lu': [() => det(tri(4, 2, -1)) / det(tri(3, 2, -1)), () => -det(tri(2, 2, -1)) / det(tri(3, 2, -1)), () => solve(tri(4, 2, -1), [1, 0, 0, 0])[0],
    () => { const lu = (n) => { let c = 0; for (let k = 1; k < n; k++) c += (n - k) * (n - k + 1); return c; }; return (8 * 4000 ** 2) / lu(4000); }, () => { const lu = (n) => { let c = 0; for (let k = 1; k < n; k++) c += (n - k) * (n - k + 1); return c; }; return (8 * lu(8000)) / lu(4000); }],
  'la-x-nullspace': [() => 4 - rank(FLAT), () => { for (let c = 0; c < 20; c++) if (rank(FLAT.map((r, i) => [...r, [2, 3, c][i]])) === 2) return c; return NaN; }, () => solve([[1, 0], [2, 1]], [2 - 3 + 2, 3 - 6 + 7])[1], () => len(shortest(FLAT, [2, 3, 5])),
    () => { const x = shortest(FLAT, [2, 3, 8]); return len(apply(FLAT, x).map((v, i) => v - [2, 3, 8][i])); }],
  'la-x-basis': [
    () => { const rows = []; for (let i = 0; i < 4; i++) for (let j = 0; j < i; j++) rows.push(make(1, 16, (_, k) => (k - 1 === 4 * i + j ? 1 : k - 1 === 4 * j + i ? -1 : 0))[0]); rows.push(make(1, 16, (_, k) => ((k - 1) % 5 === 0 ? 1 : 0))[0]); return free(rows); },
    () => free([0, 1, 2].map((r) => Array.from({ length: 7 }, (_, k) => [1, k, (-1) ** k][r]))), () => free(equal(lines)), () => free(equal([...lines, ...diagonals])),
    () => { const d = [1, 1, 2]; return free(make(9, 9, (i, j) => (i === j ? d[Math.floor((i - 1) / 3)] - d[(i - 1) % 3] : 0))); }],
  'la-x-subruang': [() => rank(CUBE), () => 12 - rank(CUBE), () => solve(grounded, [1, 0, 0, 0, 0, 0, 0])[0], () => solve(grounded, [0, 0, 0, 1, 0, 0, 0])[3], () => Math.round(leibniz(grounded))],
  'la-x-proyeksi': [() => fit([0, 1, 3, 4], [1, 2, 4, 6], 1)[0], () => fit(T5, Y5, 2)[2], () => { const c = fit(T5, Y5, 2); return T5.reduce((s, t, i) => s + (Y5[i] - at(c, t)) ** 2, 0); }, () => fit(T5, [2, 2, 2, 4, 6], 1)[0] - fit(T5, Y5, 1)[0],
    () => 0.5 * len(T5.map((_, k) => fit(T5, T5.map((__, i) => (i === k ? 1 : 0)), 1)[1]))],
  'la-x-qr': [() => hypot(1 * 0 - 2 * 3, 2 * 3 - 2 * 0, 2 * 3 - 1 * 3) / 3, () => { const c = fitTo(abs, 1); return area((t) => (abs(t) - at(c, t)) ** 2, -1, 1); }, () => fitTo(abs, 2)[2], () => { const c = fitTo(abs, 2); return area((t) => (abs(t) - at(c, t)) ** 2, -1, 1); }, () => fitTo(abs, 2)[0]],
  'la-x-determinan': [() => leibniz(make(5, 5, (i, j) => max(i, j))), () => leibniz(make(4, 4, (i, j) => 1 / max(i, j))), () => leibniz(make(6, 6, gcd)), () => leibniz(tri(6, 3, 1)), () => { for (let x = -9; x < 0; x++) if (leibniz(make(5, 5, (i, j) => (i === j ? x : 1))) === 0) return x; return NaN; }],
  'la-x-eigen': [() => power([[1, 2], [4, 3]], 6)[0][0], () => trace(power([[1, 2], [4, 3]], 3)), () => { let v = [1, 0]; let k = 0; while (abs(Math.atan2(v[1], v[0]) - Math.atan(2)) > PI / 1800) { v = apply([[1, 2], [4, 3]], v); k++; } return k; }, () => words(12), () => Math.log2(words(20) / words(19))],
  'la-x-markov': [() => 100 * run(MACHINE, [1, 0, 0], 500)[2], () => { let u = [1, 0]; let days = 0; for (let k = 0; k < 2000; k++) { days += u[0] + u[1]; u = [0.8 * u[0], 0.2 * u[0] + 0.75 * u[1]]; } return days; }, () => { const c = [trace(MACHINE) - 1, det(MACHINE)]; const s = [2, c[0]]; for (let n = 2; n <= 400; n++) s.push(c[0] * s[n - 1] - c[1] * s[n - 2]); let top = 0; for (let n = 200; n <= 400; n++) top = max(top, abs(s[n] / 2) ** (1 / n)); return top; }, () => steps(sqrt(det(MACHINE)), 0.01), () => apply(expm([[-3, 1], [1, -3]]), [4, 0])[0]],
  'la-x-simetris': [() => { let c = 0.8; while (eigs([[1, 0.8, c], [0.8, 1, 0.8], [c, 0.8, 1]])[2] > 1e-9) c -= 1e-4; return c; }, () => area((a) => 2 / (3 + 2 * cos(a) * sin(a)), 0, 2 * PI), () => sqrt(100 * eigs(tri(5, 2, -1))[4]), () => { const x = [5, 8, 9, 8, 5]; return sqrt((100 * dot(x, apply(tri(5, 2, -1), x))) / dot(x, x)); }, () => { const x = shortest(tri(3, 2, -1), [0, 1, 0]); return dot(x, apply(tri(3, 2, -1), x)) / 2 - x[1]; }],
  'la-x-hermitian': [() => eigs(ring(7, 2, -1))[0], () => leibniz(ring(8, 3, -1)), () => Math.round(eigs(REAL)[0] * 1e9) / 1e9, () => -low((t) => -hop(t), 0.1, 0.5), () => { let best = [0, 0]; for (let t = 0.1; t < 0.5; t += 0.0005) { const v = hop(t); if (v > best[0]) best = [v, t]; } return best[1]; }],
  'la-x-svd': [() => sigmas([[4, 0], [3, 5]])[0], () => { let best = Infinity; for (let a = 0; a < PI; a += 1e-4) best = min(best, hypot(4 * cos(a), 3 * cos(a) + 5 * sin(a))); return best; }, () => { const I = inverse([[4, 0], [3, 5]]); let best = 0; for (let a = 0; a < PI; a += 1e-4) best = max(best, len(apply(I, [cos(a), sin(a)]))); return best; }, () => (100 * (50 * 1000 + 50 + 50 * 800)) / (1000 * 800), () => { let tail = 0; let all = 0; for (let k = 2e6; k >= 1; k--) { all += 1 / (k * k); if (k > 10) tail += 1 / (k * k); } return sqrt(tail / all); }],
  'la-x-ganti-basis': [() => power([[5, 1], [-1, 3]], 5)[0][0], () => expm([[5, 1], [-1, 3]])[0][1],
    // T in the basis 1, 1 + x, (1 + x)², ... instead of the monomials: x·k(1+x)^(k-1) = k(1+x)^k − k(1+x)^(k-1).
    () => trace(make(5, 5, (i, j) => (i === j ? j - 1 : i === j - 1 ? -(j - 1) : 0))), () => leibniz(make(5, 5, (i, j) => (i === j ? j : i === j - 1 ? -(j - 1) : 0))),
    () => { const B = [[0, 1, 2], [0, 0, 3], [0, 0, 0]]; const B2 = mul(B, B); const cell = (p) => { const X = make(3, 3, (i, j) => (3 * (i - 1) + j - 1 === p ? 1 : 0)); return plus(plus(X, mul(B, X)), mul(X, B2)).flat(); }; return solve(tr(Array.from({ length: 9 }, (_, p) => cell(p))), B.flat())[2]; }],
  'la-x-numerik': [() => { const f = (A) => { let v = [1, 0.3]; let l = 0; for (let i = 0; i < 200; i++) { v = apply(A, v); l = len(v); v = v.map((x) => x / l); } return l; }; return f(NEAR) * f(inverse(NEAR)); }, () => solve(NEAR, [3, 6.002])[0], () => { const x = solve(NEAR, [3, 6.002]); return (hypot(x[0] - 1, x[1] - 1) / sqrt(2)) / (0.001 / hypot(3, 6.001)); }, () => steps(1 - eigs(tri(20, 2, -1))[19] / 2, 1e-6), () => { const e = eigs(tri(20, 2, -1)); return e[0] / e[19]; }],
  'la-x-hadamard': [() => { assert.deepEqual(mul(H16, tr(H16)), scale(eye(16), 16)); let best = 0; for (let a = 0; a < 16; a++) for (let b = 0; b < a; b++) for (let c = 0; c < b; c++) for (let d = 0; d < c; d++) best = max(best, H16[0].filter((_, j) => [a, b, c, d].every((r) => H16[r][j] === 1)).length); return best; }, () => abs(leibniz(H4)), () => H16.flat().reduce((s, v) => s + v), () => max(...solve(scale(H16, 0.25), eye(16)[0]).map(abs))],
  'la-x-cermin': [() => det(plus(eye(4), MIRROR.Q, -1)), () => Math.round(leibniz(MIRROR.PQ) * 1e9) / 1e9, () => trace(MIRROR.PQ), () => { assert.ok(abs(det(plus(eye(4), MIRROR.PQ, -1))) < 1e-9); const p = (c) => { const S = plus(MIRROR.PQ, tr(MIRROR.PQ)); return det(plus(S, eye(4), -2 * c)); }; let a = 60; while (abs(p(cos((a * PI) / 180))) > 1e-7 && a < 70) a += 1e-4; return a; }],
  'la-x-kosinus': [() => leibniz(cosines(2)), () => rank(cosines(8)), () => rank(cosines(8, (x) => cos(x) ** 2)), () => rank(make(20, 20, (i, j) => 2 * cos(0.3 * (i + j)) + cos(1.1 * (i + j)) + 5))],
};
// The calculus answers are checked in calculus.test.js.
checkExams({ lessons: MATH_LESSONS, topics: MATH_EXAM_TOPICS.filter((g) => !/^(ka|mv|pd|vk|pr|py|ag)-/.test(g.id)), second: SECOND });

const AGAIN = {
  'sistem-tiga': ({ A, b }) => solve(A, b)[0],
  'pivot-ketiga': ({ A }) => leibniz(A) / (A[0][0] * A[1][1] - A[0][1] * A[1][0]),
  'vektor-nullspace': ({ A, y, z }) => { const C = A.map((r) => r.slice(0, 2)); return solve(mul(tr(C), C), apply(tr(C), A.map((r) => -y * r[2] - z * r[3])))[0]; },
  'rank-tersembunyi': ({ A }) => 5 - rank(A),
  'hambatan-jembatan': ({ ac, ad, bc, bd, cd }) => { let v = [1, 0.5, 0.5, 0]; for (let k = 0; k < 4000; k++) { v[1] = (ac + cd * v[2]) / (ac + bc + cd); v[2] = (ad + cd * v[1]) / (ad + bd + cd); } return 1 / (ac * (1 - v[1]) + ad * (1 - v[2])); }, // relax the node voltages at 1 V, read the current
  'garis-terbaik': ({ t, y, at: x }) => at(fit(t, y, 1), x),
  'sisa-gram': ({ a, b }) => hypot(a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]) / len(a),
  'determinan-empat': ({ A }) => leibniz(A),
  'rekursi-eigen': ({ a, b, x0, x1, n }) => { let [u, v] = [x0, x1]; for (let i = 1; i < n; i++) [u, v] = [v, a * v + b * u]; return v; },
  'keadaan-tunak': ({ a, b, c }) => 100 * run([[1 - a / 100, 0, c / 100], [a / 100, 1 - b / 100, 0], [0, b / 100, 1 - c / 100]], [1, 0, 0], 5000)[2],
  'dasar-mangkuk': ({ a, b, c, p, q }) => { const x = shortest([[a, b], [b, c]], [p, q]); return (a * x[0] ** 2 + 2 * b * x[0] * x[1] + c * x[1] ** 2) / 2 - p * x[0] - q * x[1]; },
  'cincin-sirkulan': ({ n, c0, c1 }) => eigs(ring(n, c0, c1))[n - 1],
  'regang-terbesar': ({ a, b, c, d }) => { let best = 0; for (let k = 0; k < 6000; k++) { const t = (k * PI) / 6000; best = max(best, hypot(a * cos(t) + b * sin(t), c * cos(t) + d * sin(t))); } return best; },
  'pangkat-jordan': ({ A, n }) => power(A, n)[0][0],
  'laju-jacobi': ({ a, b, c, d, digits }) => { const M = [[0, -b / a], [-c / d, 0]]; return steps(sqrt(mul(M, M)[0][0]), 10 ** -digits); },
};
test('practice answers agree with a second calculation', () => checkProblems({ ...TRACK, problems: MATH_PROBLEMS.filter((g) => !/^(ka|mv|pd|vk|pr|py|ag)-/.test(g.level)), again: AGAIN }));

test('numbers in the worked examples', () => {
  const close = (a, b, tol = 0.006) => assert.ok(abs(a - b) <= abs(b) * tol, `${a} is not ${b}`);
  assert.deepEqual(solve([[1, 2, 1], [2, 5, 0], [-1, 1, 4]], [3, 1, 4]).map((v) => Math.round(v * 1e9) / 1e9), [3, -1, 2]);
  assert.deepEqual(inverse([[3, 1], [1, 3]]).flat().map((v) => Math.round(v * 1e9) / 1e9), [0.375, -0.125, -0.125, 0.375]);
  const loop = [[0.9, 0, 0.5], [0.1, 0.7, 0], [0, 0.3, 0.5]];
  close(run(loop, [1, 0, 0], 300)[2], 0.13); close(sqrt(det(loop)), 0.574); assert.equal(steps(sqrt(det(loop)), 0.01), 9);
  assert.deepEqual(apply(expm([[-2, 1], [1, -2]]), [2, 0]).map((v) => v.toFixed(3)), ['0.418', '0.318']);
  close(solve([[0.1, 0], [-0.1, 0.3]], [1, 0]).reduce((s, v) => s + v), 13.3);
  close(sigmas([[3, 0], [4, 5]])[0], 6.71); close(sigmas([[3, 0], [4, 5]])[1], 2.24);
  { // Water-filling by trying every split of the power 5 on a grid.
    let best = [0]; for (let a = 0; a <= 5; a += 0.01) for (let b = 0; a + b <= 5; b += 0.01) { const c = 5 - a - b; const v = Math.log2((1 + 9 * a) * (1 + 4 * b) * (1 + c)); if (v > best[0]) best = [v, a, b, c]; }
    close(best[0], 8.42); [2.009, 1.87, 1.12].forEach((v, i) => close(best[i + 1], v, 0.02));
  }
  assert.deepEqual(power([[3, 1], [-1, 1]], 10), [[6144, 5120], [-5120, -4096]]);
  { const [t, e] = [0.7, expm(scale([[3, 1], [-1, 1]], 0.7))]; close(e[0][0], exp(2 * t) * (1 + t)); close(e[1][0], -t * exp(2 * t)); }
  { // X + AX + XA² = A for a nilpotent A.
    const A = [[0, 1, 2], [0, 0, 3], [0, 0, 0]]; const X = plus(A, mul(A, A), -1); assert.deepEqual(plus(plus(X, mul(A, X)), mul(X, mul(A, A))), A);
  }
  close(sigmas([[1, 1], [1, 1.0001]]).reduce((a, b) => a / b), 40002, 0.001); close(sigmas([[1e-20, 1], [1, 1]]).reduce((a, b) => a / b), 2.6, 0.02);
  close((1 / hypot(1, 1)) * hypot(1, 1) / (1e-4 / hypot(2, 2.0001)), 28284, 0.001);
  { const w = (n) => { let c = 0; for (let v = 0; v < 2 ** n; v++) { const s = v.toString(2).padStart(n, '0'); if (!s.includes('11') && !s.includes('000')) c++; } return c; }; close(w(18) / w(17), 1.3247, 0.01); }
});
