// The algorithm lessons of the mathematics track: every exam and practice answer is worked out again, by running the process
// step by step, listing all cases, or a different algorithm.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ALGO_EXAM_TOPICS } from '../src/data/math/exams-ag.js';
import { cells, copies, fewest } from '../src/data/math/graphs-ag.js';
import { MATH_LESSONS } from '../src/data/math/lessons.js';
import { ALGO_PROBLEMS } from '../src/data/math/problems-ag.js';
import { checkExams, checkProblems } from './track.js';

const { abs, ceil, exp, floor, log, log2, max, min } = Math;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const perms = (xs) => (xs.length < 2 ? [xs] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])));
const memo = (f) => { const seen = new Map(); return (...a) => { const k = a.join(); if (!seen.has(k)) seen.set(k, f(...a)); return seen.get(k); }; };
/** The first n, stepping down from a start, for which ok fails; and the reverse. */
const first = (n, ok) => { while (!ok(n)) n++; return n; };
const last = (n, ok) => { while (ok(n + 1)) n++; return n; };

/** Appends n items one at a time and counts the copies. */
const append = (n, cap, grow) => { let [size, all] = [0, 0]; for (let i = 0; i < n; i++) { if (size === cap) { all += size; cap = grow(cap); } size++; } return all; };
/** Digit changes while counting from 0 to n in base b. */
const flips = (n, b) => { const d = [0]; let c = 0; for (let i = 0; i < n; i++) { let k = 0; while (d[k] === b - 1) { d[k++] = 0; c++; } d[k] = (d[k] || 0) + 1; c++; } return c; };
/** Worst case comparisons of merge sort. */
const merge = memo((n) => (n < 2 ? 0 : merge(floor(n / 2)) + merge(ceil(n / 2)) + n - 1));
/** Probabilities of the number of occupied places, and of a place's load, by adding keys one at a time. */
const load = (n, p) => { let row = [1]; for (let i = 0; i < n; i++) row = range(row.length + 1).map((k) => (row[k] || 0) * (1 - p) + (row[k - 1] || 0) * p); return row; };
/** Shapes of balanced trees as nested lists, for every number of nodes. */
const shapes = memo((n) => (n === 0 ? [{ h: 0 }] : range(n).flatMap((l) => shapes(l).flatMap((a) => shapes(n - 1 - l).filter((b) => abs(a.h - b.h) < 2).map((b) => ({ h: max(a.h, b.h) + 1 }))))));
/** Fewest nodes of a tree of height h, trying every allowed pair of heights. */
const small = memo((h, k) => (h === 0 ? 0 : 1 + min(...range(h).filter((j) => j >= h - 1 - k).map((j) => small(h - 1, k) + small(j, k)))));
/** Swaps when a full heap with d children is built from falling numbers. */
const build = (n, d) => { const a = range(n).map((i) => n - i); let s = 0; for (let i = n - 1; i >= 0; i--) { let k = i; for (;;) { let m = k; for (let c = d * k + 1; c <= d * k + d && c < n; c++) if (a[c] < a[m]) m = c; if (m === k) break; [a[k], a[m]] = [a[m], a[k]]; k = m; s++; } } return s; };
const HEAPS = perms(range(7)).filter((p) => p.every((x, i) => i === 0 || p[(i - 1) >> 1] < x));
/** Orders of a tree's nodes that keep parents first: remove an available node at a time. */
const orders = (n, before) => { const go = memo((m) => (m === 2 ** n - 1 ? 1 : sum(range(n).filter((i) => !((m >> i) & 1) && before(i).every((j) => (m >> j) & 1)).map((i) => go(m | (1 << i)))))); return go(0); };
/** Breadth first search over states written as arrays. */
const walk = (start, next, goal) => { const dist = new Map([[`${start}`, 0]]); const todo = [start]; for (const s of todo) { const d = dist.get(`${s}`); if (goal && goal(s)) return d; for (const t of next(s)) if (!dist.has(`${t}`)) { dist.set(`${t}`, d + 1); todo.push(t); } } return goal ? null : dist; };
const pour = (a, b) => ([x, y]) => { const [r, l] = [min(x, b - y), min(y, a - x)]; return [[a, y], [x, b], [0, y], [x, 0], [x - r, y + r], [x + l, y - l]]; };
/** Two jugs by hand: always fill one jug and pour it into the other. */
const oneWay = (a, b, g) => { let [x, y, n] = [0, 0, 0]; while (n < 1000) { if (x === 0) x = a; else if (y === b) y = 0; else { const r = min(x, b - y); x -= r; y += r; } n++; if (x === g || y === g) return n; } return Infinity; };

/** All path lengths from S to T. */
const paths = (w, at = 'S') => (at === 'T' ? [0] : Object.entries(w).filter(([k]) => k[0] === at).flatMap(([k, v]) => paths(w, k[1]).map((x) => x + v)));
const NET = { SA: 4, SB: 2, BA: 1, AC: 5, BC: 8, BD: 10, CD: 2, CT: 6, DT: 3 };

/** Clock arrival times for a period, or null: repeated relaxing. Paths are [from, to, slow, fast]. */
const arrive = (paths3, T, n = 3) => { const s = Array(n).fill(0); for (let k = 0; k < 60; k++) { let moved = false; for (const [u, v, slow, fast] of paths3) { if (s[u] > s[v] + T - slow + 1e-9) { s[u] = s[v] + T - slow; moved = true; } if (s[v] > s[u] + fast + 1e-9) { s[v] = s[u] + fast; moved = true; } } if (!moved) return s; } return null; };
const period = (p) => { let [a, b] = [0, 3000]; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (arrive(p, m)) b = m; else a = m; } return b; };
const REGS = [[0, 1, 800, 200], [1, 2, 500, 100], [2, 0, 650, 300], [0, 2, 900, 400]];
const fits = (s) => REGS.every(([u, v, slow, fast]) => s[u] + slow <= s[v] + 775 && s[u] + fast >= s[v]);
const settings = range(801).flatMap((b) => range(161).map((c) => [0, b - 400, 5 * c - 400])).filter(fits);

const edits = memo((a, b) => (!a || !b ? a.length + b.length : min(edits(a.slice(1), b.slice(1)) + (a[0] !== b[0]), edits(a.slice(1), b) + 1, edits(a, b.slice(1)) + 1)));
const chain = (p) => (p.length < 3 ? 0 : min(...range(p.length - 2).map((i) => p[i] * p[i + 1] * p[i + 2] + chain([...p.slice(0, i + 1), ...p.slice(i + 2)])))); // multiply neighbours in every order
const sack = (items, W) => max(...range(2 ** items.length).map((m) => { const S = items.filter((_, i) => (m >> i) & 1); return sum(S.map((x) => x[1])) <= W ? sum(S.map((x) => x[0])) : 0; }));
const SACK = [[60, 10], [100, 20], [120, 30], [70, 15], [90, 25]];
/** Domino tilings: fill the first empty cell. */
const tilings = (rows, cols) => { const full = 2n ** BigInt(rows * cols) - 1n; const go = memo((m) => { const b = BigInt(m); if (b === full) return 1; let i = 0; while ((b >> BigInt(i)) & 1n) i++; let c = 0; const at = (k) => 1n << BigInt(k); if (i % rows < rows - 1 && !(b & at(i + 1))) c += go(b | at(i) | at(i + 1)); if (i + rows < rows * cols) c += go(b | at(i) | at(i + rows)); return c; }); return go(0n); };

/** The guard's game, solved backwards in time: with t days left, can you still get out? */
const escape = (edges, exits, from, closed = 1) => { const n = 1 + max(...edges.flat().slice(0), 0); const near = (u) => edges.filter(([a, b]) => a === u || b === u).map(([a, b, w]) => [a === u ? b : a, w]); const win = memo((u, t) => (exits.includes(u) ? 1 : +(near(u).filter(([v, w]) => w <= t && win(v, t - w)).length > closed))); void n; for (let t = 0; t < 200; t++) if (win(from, t)) return t; return Infinity; };
const MAP = [[0, 1, 3], [0, 2, 5], [0, 3, 4], [1, 2, 2], [1, 4, 6], [1, 6, 4], [2, 4, 1], [2, 5, 7], [2, 7, 9], [3, 5, 3], [3, 6, 8], [4, 6, 5], [4, 7, 2]];
const OUT = [5, 6, 7];

/** Sums of distances through the blocks; `dir` 0 counts row steps only, 1 column steps only. */
const city = (blocks, dir) => { const has = new Set(blocks.map(String)); let s = 0; for (const b of blocks) { const at = new Map([[`${b}`, [0, 0]]]); const todo = [b]; for (const [x, y] of todo) { const d = at.get(`${x},${y}`); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const t = [x + i, y + j]; if (has.has(`${t}`) && !at.has(`${t}`)) { at.set(`${t}`, [d[0] + abs(i), d[1] + abs(j)]); todo.push(t); } } } s += sum([...at.values()].map((d) => (dir === undefined ? d[0] + d[1] : d[dir]))); } return s / 2; };
const IDEAL = [[2, 5], [2, 6], [3, 3], [3, 6], [4, 3], [4, 4], [4, 5], [4, 6], [5, 3], [5, 4], [5, 6]];
/** All connected cities of n blocks. */
const cities = (n) => { let now = new Map([['0,0', [[0, 0]]]]); for (let k = 1; k < n; k++) { const out = new Map(); for (const c of now.values()) for (const [x, y] of c) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const t = [x + i, y + j]; if (c.some((b) => b[0] === t[0] && b[1] === t[1])) continue; const all = [...c, t]; const [a, b] = [min(...all.map((q) => q[0])), min(...all.map((q) => q[1]))]; const norm = all.map((q) => [q[0] - a, q[1] - b]).sort((p, q) => p[0] - q[0] || p[1] - q[1]); out.set(norm.join(';'), norm); } now = out; } return [...now.values()]; };

const TRAILS = [[0, 8, 4], [8, 2, 2], [2, 7, 4], [5, 11, 3], [5, 1, 7], [1, 3, 1], [1, 9, 5], [10, 6, 3]];
const floyd = (n, edges) => { const D = range(n).map((i) => range(n).map((j) => (i === j ? 0 : 1e9))); edges.forEach(([a, b, w]) => { D[a][b] = D[b][a] = min(w, D[a][b]); }); for (const k of range(n)) for (const i of range(n)) for (const j of range(n)) D[i][j] = min(D[i][j], D[i][k] + D[k][j]); return D; };
const PONDS = floyd(12, TRAILS);
/** Joins the pieces in every possible way: which piece next, and through which two ponds. */
const joined = memo((L) => {
  const pieces = [[0, 8, 2, 7], [5, 11, 1, 3, 9], [10, 6], [4]]; let best = Infinity;
  const add = (D, inside, rest) => { const far = max(...inside.flatMap((i) => inside.map((j) => D[i][j]))); if (far >= best) return; if (!rest.length) { best = far; return; }
    rest.forEach((p, k) => { for (const a of inside) for (const b of p) { const E = D.map((r) => [...r]); for (const i of inside) for (const j of p) E[i][j] = E[j][i] = D[i][a] + L + D[b][j]; add(E, [...inside, ...p], rest.filter((_, m) => m !== k)); } }); };
  add(PONDS, pieces[0], pieces.slice(1)); return best;
});

const SECOND = {
  'ag-x-larik': [() => append(1000, 1, (c) => 2 * c), () => append(100, 4, (c) => ceil(1.5 * c)), () => flips(1000, 2), () => flips(3 ** 10, 3),
    () => { let [a, b] = [1.1, 3]; for (let i = 0; i < 60; i++) { const g = (a + b) / 2; if (sum(range(400).map((k) => g ** -k)) > 2.5) a = g; else b = g; } return b; }, // copies per item just after a move: 1 + 1/g + 1/g² + ...
    () => first(1, (r) => { let left = 1024; for (let size = 1024; size < 2048; size++) left -= r; return left <= 0; })],
  'ag-x-urut': [() => { let n = 1; let k = 0; while (n < 479001600) { n *= 2; k++; } return k; }, () => merge(1000), () => { const m = [5, 6, 7].map((n) => { const all = perms(range(n)); return sum(all.map((p) => sum(p.map((x, i) => p.slice(i).filter((y) => y < x).length)))) / all.length; }); const [a, b, c] = m; const k = 35; return a + k * (b - a) + ((k * (k - 1)) / 2) * (c - 2 * b + a); },
    () => min(...range(63).map((p) => p + 2).map((p) => p * (1e6 + 2 ** ceil(64 / p)))),
    () => { let [n, games, rounds] = [1000, 0, 0]; while (n > 1) { games += floor(n / 2); n = ceil(n / 2); rounds++; } return games + rounds - 1; },
    () => { const T = memo((n) => (n < 1e-30 ? 0 : T(Number((n / 5).toPrecision(12))) + T(Number((0.7 * n).toPrecision(12))) + n)); return T(1); }],
  'ag-x-hash': [() => 500 * sum(load(499, 0.001).map((q, k) => q * k)) / 2, () => load(500, 0.001)[0], () => 1000 * sum(load(500, 0.001).slice(2)), () => 500 * sum(load(500, 1 / 500).map((q, k) => q * k * k)),
    () => { const n = 20000; const off = (1 - 1 / (10 * n)) ** (7 * n); return 100 * (1 - off) ** 7; }, () => { let [a, b] = [0, 1e9]; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if ((m * (m - 1)) / 2 / 2 ** 64 < 1e-6) a = m; else b = m; } return b / 1e6; }],
  'ag-x-avl': [() => small(10, 1), () => shapes(7).length, () => small(10, 2), () => { const [a, b] = [40, 400]; return (b - a) / log2(small(b, 2) / small(a, 2)); },
    () => { let all = 0; for (let n = 1, s = 0; n <= 1000; n++) { const c = n + (2 / n) * s; s += c; all = c; } return all / 1000; }],
  'ag-x-tumpuk': [() => build(255, 2), () => HEAPS.length, () => { const size = (i, n) => (i >= n ? 0 : 1 + size(2 * i + 1, n) + size(2 * i + 2, n)); let v = 1; for (let i = 1; i <= 15; i++) v *= i / size(i - 1, 15); return Math.round(v); }, () => HEAPS.filter((p) => p[1] === 2 || p[2] === 2).length / HEAPS.length,
    () => range(60).map((i) => i + 2).reduce((a, d) => ((d + 16) / log(d) < (a + 16) / log(a) ? d : a))],
  'ag-x-graf': [() => min(oneWay(7, 5, 6), oneWay(5, 7, 6)), () => orders(8, (i) => [...(i % 4 ? [i - 1] : []), ...(i > 3 ? [i - 4] : [])]), () => walk([0, 0, 0], ([a, b, c]) => [[(a + 1) % 4, (b + 1) % 5, (c + 1) % 6]]).size,
    () => walk([0, 0], ([x, y]) => [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].map(([a, b]) => [x + a, y + b]).filter((p) => p.every((v) => v >= 0 && v < 8)), ([x, y]) => x === 7 && y === 7),
    () => max(...range(16).map((a) => a * (15 - a))), () => range(3 ** 7).filter((m) => { const c = range(7).map((i) => floor(m / 3 ** i) % 3); return c.every((x, i) => x !== c[(i + 1) % 7]); }).length],
  'ag-x-jalur': [() => min(...paths(NET)), () => max(...paths(NET)), () => paths(NET).length, () => last(0, (d) => max(...paths({ ...NET, AC: 5 + d })) === 16),
    () => last(0, (h) => h <= NET.CT + 0 && h <= NET.CD + 3), () => min(...paths({ ...NET, BA: -4 }))],
  'ag-x-selisih': [() => first(1, (T) => REGS.every((p) => p[2] <= T)), () => period([[0, 1, 800, 1e6], [1, 2, 500, 1e6], [2, 0, 650, 1e6]]), () => period(REGS), () => { const c = new Set(settings.map((s) => s[2])); assert.equal(c.size, 1); return [...c][0]; },
    () => min(...settings.map((s) => s[1])), () => max(...settings.map((s) => s[1])) - min(...settings.map((s) => s[1]))].map((f) => () => f() * 1e-12),
  'ag-x-dp': [() => edits('resistor', 'transistor'), () => { const go = (i, j) => (i < 0 || j < 0 ? 0 : i + j === 0 ? 1 : go(i - 1, j - 1) + go(i - 1, j) + go(i, j - 1)); return go(4, 4); }, () => chain([10, 30, 5, 60, 8]), () => sack(SACK, 55),
    () => { let [room, v] = [55, 0]; for (const [a, w] of [...SACK].sort((p, q) => q[0] / q[1] - p[0] / p[1])) if (w <= room) { room -= w; v += a; } return (100 * v) / sack(SACK, 55); }, () => tilings(3, 10)],
  'ag-x-sulit': [
    () => 1 + 15 * range(8).filter((m) => ((m & 1) ^ ((m >> 1) & 1)) !== ((m >> 2) & 1)).length, () => range(2 ** 16).filter((m) => { let p = 0; for (let x = m; x; x &= x - 1) p ^= 1; return !p; }).length,
    () => min(...range(2 ** 9).filter((m) => range(9).every((i) => (m >> i) & 1 ? !((m >> (i + 1)) & 1) : ((m >> (i - 1 < 0 ? 30 : i - 1)) & 1) || ((m >> (i + 1)) & 1))).map((m) => 2 * range(9).filter((i) => (m >> i) & 1).length)),
    () => last(0, (k) => (2 ** k * 1e6) / 1e9 <= 86400), () => 400 * (range(8).filter((m) => m).length / 8), () => { let [v, m] = [2 ** 100, 0]; while (v >= 1) { v *= 7 / 8; m++; } return m; }],
  'ag-o-buaya': [() => escape([[0, 1, 2], [0, 2, 3], [2, 3, 1], [2, 4, 4]], [1, 3, 4], 0), () => escape(MAP, OUT, 0, 0), () => escape(MAP, OUT, 4), () => escape(MAP, OUT, 1), () => escape(MAP, OUT, 0),
    () => escape([[0, 2, 4], [0, 3, 3], [3, 2, 2], [2, 1, 10], [0, 1, 100], [0, 4, 7], [3, 4, 9]], [1, 3], 0), () => range(5).filter((u) => escape(MAP, OUT, u, 2) === Infinity).length],
  'ag-o-kota': [() => city(IDEAL, 0), () => city(IDEAL, 1), () => city(IDEAL), () => city(range(40).map((i) => [i % 5, floor(i / 5)])), () => max(...cities(7).map((c) => city(c))), () => { let s = 0n; for (let k = 1n; k < 100000n; k++) s += k * (100000n - k); return s.toString(2).length; }],
  'ag-o-kolam': [() => { const P = [5, 11, 1, 3, 9]; return max(...P.flatMap((i) => P.map((j) => PONDS[i][j]))); }, () => { const P = [5, 11, 1, 3, 9]; return min(...P.map((i) => max(...P.map((j) => PONDS[i][j])))); }, () => joined(2), () => joined(10),
    () => first(0, (L) => joined(L + 1) - joined(L) === 2 && joined(L + 2) - joined(L + 1) === 2), () => 3 * min(...[5, 6, 7].map((n) => { let best = 99; for (let m = 0; m < n ** (n - 2); m++) { const code = range(n - 2).map((i) => floor(m / n ** i) % n); const deg = range(n).map((i) => 1 + code.filter((c) => c === i).length); const e = []; for (const c of code) { const leaf = deg.indexOf(1); e.push([leaf, c, 1]); deg[leaf] = 0; deg[c]--; } e.push([...range(n).filter((i) => deg[i] === 1), 1]); if (n < 7 || m % 97 === 0) best = min(best, max(...floyd(n, e).flat())); } return best; }))],
};
checkExams({ lessons: MATH_LESSONS, topics: ALGO_EXAM_TOPICS, second: SECOND });

const AGAIN = {
  'ag-l-larik': ({ c, g, n }) => append(n, c, (k) => k * g),
  'ag-l-urut': ({ e, w }) => min(...range(w).map((p) => (p + 1) * (2 ** e + 2 ** ceil(w / (p + 1))))),
  'ag-l-hash': ({ n, p }) => { const ok = (c) => min(...range(4000).map((i) => { const k = (i + 1) / 200; return k * log(1 - exp(-k / c)); })) <= log(p / 100); let [a, b] = [1, 40]; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (ok(m)) b = m; else a = m; } return n * b; },
  'ag-l-avl': ({ n, k }) => last(0, (h) => small(h, k) <= n),
  'ag-l-tumpuk': ({ d, H }) => build((d ** H - 1) / (d - 1), d),
  'ag-l-graf': ({ a, b, g }) => min(oneWay(a, b, g), oneWay(b, a, g)),
  'ag-l-jalur': ({ w, long }) => (long ? max : min)(...paths(w)),
  'ag-l-selisih': ({ D, d }) => 1e-12 * period(D.map((x, i) => [i, (i + 1) % 3, x, d[i]])),
  'ag-l-dp': ({ items, W }) => sack(items, W),
  'ag-l-sulit': ({ n, k }) => { let v = n * log(2); let m = 0; while (v >= 0) { v += Math.log1p(-1 / 2 ** k); m++; } return m; },
};
test('algorithm practice answers agree with a second calculation', () => checkProblems({ lessons: MATH_LESSONS, problems: ALGO_PROBLEMS, again: AGAIN }));

test('numbers quoted in the algorithm lessons', () => {
  const close = (x, want, tol = 6e-3) => assert.ok(abs(x - want) <= tol * abs(want), `${x} ${want}`);
  close(copies(1e6, 1.5) / 1e6, 2.1); close(copies(1e6, 2) / 1e6, 1.05); assert.equal(copies(5000, 2), append(5000, 1, (c) => 2 * c)); assert.equal(fewest(28), 832039); assert.equal(fewest(29), 1346268);
  assert.equal(build(1023, 2), 1013); assert.equal(build(4095, 2), 4083); close(log2(100), 6.64); close(log2(100) / log(2), 9.59); close(0.5 ** log(2), 0.6185, 1e-3);
  close(range(40).reduce((p, i) => p * (1 - i / 200), 1), 0.015, 0.02); assert.equal(shapes(3).length, 1); assert.equal(shapes(4).length, 4); assert.deepEqual([1, 2, 3, 4, 5, 6].map((h) => small(h, 1)), [1, 2, 4, 7, 12, 20]);
  const catalan = memo((n) => (n ? sum(range(n).map((k) => catalan(k) * catalan(n - 1 - k))) : 1)); assert.equal(catalan(10), 16796);
  assert.equal(walk([0, 0], pour(9, 4), ([x, y]) => x === 6 || y === 6), 8); assert.equal(orders(5, (i) => [[], [], [0], [0], [1, 3]][i]), 11); // p, g, sum, t, cout
  assert.equal(orders(4, () => []), 24); close(0.9 * 160 * 0.007, 1.008); close(range(14).reduce((c, i) => (i < 7 ? (c * (14 - i)) / (i + 1) : c), 1), 3432);
  close(8e9 / (16e6 * log2(2000)), 45.6); assert.equal(range(151 * 151).filter((m) => abs((m % 151) - floor(m / 151)) < 9).length, 2495); assert.equal(chain([10, 100, 5, 50]), 7500);
  assert.equal(edits('jalan', 'jalur'), 2); { const x = [3, 1, 4, 1, 5, 9, 2, 6]; assert.equal(max(...range(256).map((m) => x.filter((_, i) => (m >> i) & 1)).filter((s) => s.every((v, i) => !i || s[i - 1] < v)).map((s) => s.length)), 4); }
  close(2 ** 65 / 1e9 / 3.156e7, 1170); close(range(20).reduce((c, i) => (c * (1e6 - i)) / (i + 1), 1), 4.1e101, 0.01); assert.equal(cells(48, 0, 1), 49); assert.equal(cells(4, 4, 1), 25);
  close(1 / log2((1 + 5 ** 0.5) / 2), 1.4405, 1e-4); assert.equal(period([[0, 1, 900, 300], [1, 0, 600, 250]]).toFixed(3), '750.000');
});
