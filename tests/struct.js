// Second calculations for the lessons on computation structures: closures of gate sets, covers and machines built and shrunk,
// schedules run millisecond by millisecond, every interleaving counted, and the message protocol played against a liar.
const { abs, ceil, floor, log2, max, min } = Math;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const bits = (x) => { let k = 0; for (; x; x &= x - 1) k++; return k; };
let seed = 5; const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };

/** All functions of n inputs, as truth-table numbers, that can be built from gates given as [arity, table]. */
const closure = (n, gates) => {
  const rows = 2 ** n; const found = new Set(range(n).map((i) => sum(range(rows).filter((x) => x >> i & 1).map((x) => 2 ** x)))); let size = 0;
  while (size !== found.size) {
    size = found.size; const have = [...found];
    for (const [arity, table] of gates) {
      const go = (args) => { if (args.length < arity) { for (const f of have) go([...args, f]); return; } let out = 0; for (let x = 0; x < rows; x++) { let k = 0; for (const f of args) k = k * 2 + (f >> x & 1); if (table >> k & 1) out += 2 ** x; } found.add(out); };
      go([]);
    }
  }
  return found.size;
};
/** Gates of three inputs complete by themselves: they build NOT and AND of two inputs. */
const alone = (arity) => range(2 ** 2 ** arity).filter((t) => closure(2, [[arity, t]]) === 16).length;

/** Primes by joining pairs that differ in one bit, as Quine and McCluskey do. */
const primes = (rows, n) => {
  let level = new Set(rows.map((x) => `${2 ** n - 1},${x}`)); const out = [];
  while (level.size) {
    const next = new Set(); const joined = new Set();
    for (const a of level) { const [care, v] = a.split(',').map(Number); for (let i = 0; i < n; i++) if (care >> i & 1) { const b = `${care},${v ^ (1 << i)}`; if (level.has(b)) { joined.add(a); next.add(`${care & ~(1 << i)},${v & ~(1 << i)}`); } } }
    out.push(...[...level].filter((a) => !joined.has(a)).map((a) => a.split(',').map(Number))); level = next;
  }
  return out;
};
/** Fewest sets that cover all targets, trying 1, 2, 3, ... of them. */
const fewest = (targets, sets) => { const all = 2 ** targets.length - 1; const masks = sets.map((s) => sum(targets.map((t, i) => (s(t) ? 2 ** i : 0)))); for (let k = 1; ; k++) { const go = (from, left, have) => { if (have === all) return true; if (!left) return false; for (let i = from; i < masks.length; i++) if (go(i + 1, left - 1, have | masks[i])) return true; return false; }; if (go(0, k, 0)) return k; } };
const holds = ([care, v]) => (x) => (x & care) === v;
const BOXES = [0, 2, 5, 7, 8, 10, 13, 14, 15];
/** A largest matching of sets of three that differ by a swap; perfect if every set finds a partner. */
const swaps = () => { const sets = range(64).filter((x) => bits(x) === 3); const go = (left) => { if (!left.length) return 0; const [a, ...rest] = left; for (const b of rest) if (bits(a ^ b) === 2) { const r = go(rest.filter((x) => x !== b)); if (r !== null) return r + 1; } return null; }; return go(sets); };

/** Fewest states: reachable part, then classes by words, not by splitting: signature of outputs over all words up to a length. */
const machine = (start, step, out, length) => {
  const states = new Map([[JSON.stringify(start), start]]); for (const s of states.values()) for (const x of [0, 1]) { const t = step(s, x); const k = JSON.stringify(t); if (!states.has(k)) states.set(k, t); }
  let sign = new Map([...states].map(([k, s]) => [k, out(s) ? '1' : '0'])); const ids = new Map();
  for (let i = 0; i < length; i++) sign = new Map([...states].map(([k, s]) => { const text = sign.get(k)[0] + [0, 1].map((x) => { const v = sign.get(JSON.stringify(step(s, x))); if (!ids.has(v)) ids.set(v, ids.size); return ids.get(v); }).join('.'); return [k, text]; }));
  return new Set(sign.values()).size;
};
const multiples = (m) => machine(0, (r, x) => (2 * r + x) % m, (r) => r === 0, 12);

/** Runs tasks for `span` ms; `quiet` forbids interrupting, `late` shifts first arrivals. Returns the worst response per task. */
const run = (tasks, span, { quiet, late = [] } = {}) => {
  const jobs = []; const worst = tasks.map(() => 0); let busy = null;
  for (let now = 0; now < span; now++) {
    tasks.forEach(([c, t], i) => { if (now >= (late[i] ?? 0) && (now - (late[i] ?? 0)) % t === 0) jobs.push({ i, at: now, left: c }); });
    if (!busy || !quiet) busy = jobs.reduce((a, b) => (!a || b.i < a.i || (b.i === a.i && b.at < a.at) ? b : a), null);
    if (!busy) continue;
    if (--busy.left === 0) { worst[busy.i] = max(worst[busy.i], now + 1 - busy.at); jobs.splice(jobs.indexOf(busy), 1); busy = null; }
  }
  return worst;
};
const FOUR = [[1, 5], [2, 9], [3, 14], [4, 30]];
const edfFits = (tasks, speed) => { const span = 630; const jobs = []; let ok = true; const dt = 0.01; for (let k = 0; k < span / dt; k++) { const now = k * dt; tasks.forEach(([c, t]) => { if (k % Math.round(t / dt) === 0) jobs.push({ due: now + t, left: c / speed }); }); let room = dt; while (room > 1e-12 && jobs.length) { const j = jobs.reduce((a, b) => (b.due < a.due ? b : a)); const d = min(room, j.left); j.left -= d; room -= d; if (j.left < 1e-9) { if (now > j.due + 1e-6) ok = false; jobs.splice(jobs.indexOf(j), 1); } } if (jobs.some((j) => j.due < now - 1e-6)) return false; } return ok; };

/** Legal states of n philosophers, by trying all 5^n. Steps: none, left, both, both, right. */
const table = (n) => { let count = 0; for (let m = 0; m < 5 ** n; m++) { const at = range(n).map((i) => floor(m / 5 ** i) % 5); if (at.every((a, i) => !([2, 3, 4].includes(a) && [1, 2, 3].includes(at[(i + 1) % n])))) count++; } return count; };
/** Holds units one by one until all are stuck; the most units that can be stuck. */
const stuck = (needs) => { let best = 0; const go = (i, held) => { if (i === needs.length) { best = max(best, held); return; } for (let h = 0; h < needs[i]; h++) go(i + 1, held + h); }; go(0, 0); return best; };
const orders = (a, b) => { const memo = {}; const go = (x, y) => (x && y ? (memo[`${x},${y}`] ??= go(x - 1, y) + go(x, y - 1)) : 1); return go(a, b); };
/** Share of time a buffer of n slots is not empty, from stepping its chain. */
const filled = (n) => { let row = range(n + 1).map((i) => (i ? 0 : 1)); for (let t = 0; t < 20000; t++) row = row.map((q, i) => 0.5 * (i ? row[i - 1] : row[0]) + 0.5 * (i < n ? row[i + 1] : row[n])); return 1 - row[0]; };

/** Adds up by playing the schedule: shares in sequence, then pairs. */
const adding = (n, p) => { let parts = range(p).map((i) => floor((n * (i + 1)) / p) - floor((n * i) / p)); let t = 0; while (parts.some((x) => x > 1)) { parts = parts.map((x) => max(1, x - 1)); t++; } while (parts.length > 1) { parts = range(ceil(parts.length / 2)).map(() => 1); t++; } return t; };
/** Batcher's network, iterative form. */
const batcher = (n) => { const net = []; for (let p = 1; p < n; p *= 2) for (let k = p; k >= 1; k = floor(k / 2)) for (let j = k % p; j <= n - 1 - k; j += 2 * k) for (let i = 0; i <= min(k - 1, n - j - k - 1); i++) if (floor((i + j) / (2 * p)) === floor((i + j + k) / (2 * p))) net.push([i + j, i + j + k]); return net; };
const rounds = (net) => { const at = {}; for (const [a, b] of net) at[a] = at[b] = max(at[a] ?? 0, at[b] ?? 0) + 1; return max(...Object.values(at)); };
/** Most rounds of neighbour comparisons that some input of zeros and ones needs. */
const neighbours = (n) => { let worst = 0; for (let m = 0; m < 2 ** n; m++) { const x = range(n).map((i) => m >> i & 1); let need = 0; for (let t = 0; t < 2 * n; t++) for (let i = t % 2; i + 1 < n; i += 2) if (x[i] > x[i + 1]) { [x[i], x[i + 1]] = [x[i + 1], x[i]]; need = t + 1; } worst = max(worst, need); } return worst; };

/** Counts parameter choices of a threshold tree that make the root 1, one by one. A node is 0, 1 or a list. */
const choices = (node) => { if (!Array.isArray(node)) return node ? [0, 1] : [1, 0]; let ways = [1]; for (const c of node.map(choices)) { const next = Array(ways.length + 1).fill(0); ways.forEach((w, k) => { next[k] += w * c[0]; next[k + 1] += w * c[1]; }); ways = next; } const out = [0, 0]; ways.forEach((w, k) => { for (let p = 1; p <= node.length; p++) out[k >= p ? 1 : 0] += w; }); return out; };
const TREE = (b, e, h, a) => [b, [h, ...e], a];
const binary = (leaves) => { while (leaves.length > 1) leaves = range(leaves.length / 2).map((i) => [leaves[2 * i], leaves[2 * i + 1]]); return leaves[0]; };
const pairs = (H, K) => { let c = 0; for (let a = 0; a < H * H; a++) for (let b = 0; b < a; b++) if (abs(floor(a / H) - floor(b / H)) + abs((a % H) - (b % H)) === K) c++; return c; };

/** Plays the pointer protocol: lying positions send random bits. Returns the packets needed, or NaN if the receiver fails. */
const message = (S) => {
  const lying = new Set(); while (lying.size < 15) lying.add(floor(rnd() * 31)); const honest = range(31).filter((i) => !lying.has(i));
  const text = range(S).map(() => (rnd() < 0.5 ? 1 : 0)); const queue = [...text, 1]; const packets = [];
  const gap = (i) => { let g = 1; while (lying.has((i + g) % 31)) g++; return g; };
  for (let t = 0; queue.length || t < 16; t++) packets.push(range(31).map((i) => (lying.has(i) ? (rnd() < 0.3 ? 1 : 0) : t < gap(i) ? (t === gap(i) - 1 ? 1 : 0) : queue.shift() ?? 0)));
  const first = range(31).map((i) => packets.findIndex((p) => p[i])); const next = first.map((g, i) => (g < 0 ? i : (i + g + 1) % 31));
  const loop = range(31).map((i) => { let [at, n] = [next[i], 1]; while (at !== i && n < 40) { at = next[at]; n++; } return n; });
  const found = range(31).filter((i) => loop[i] === 16); const got = packets.flatMap((p, t) => found.filter((i) => t > first[i]).map((i) => p[i]));
  while (got.length && !got.at(-1)) got.pop(); got.pop();
  return found.join() === honest.join() && got.join() === text.join() ? packets.length : NaN;
};
const lists = () => { let row = [1]; for (let i = 0; i < 31; i++) row = range(row.length + 1).map((k) => (row[k] ?? 0) + (row[k - 1] ?? 0)); return row[15]; };

export const STRUCT_SECOND = {
  'st-x-lengkap': [
    () => alone(2), () => alone(3), () => range(65536).filter((f) => range(8).every((i) => (f >> i & 1) !== (f >> (15 - i) & 1))).length,
    () => range(256).filter((f) => range(8).every((x) => range(8).every((y) => (x & y) !== x || (f >> x & 1) <= (f >> y & 1)))).length, () => closure(3, [[3, 0b11101000], [1, 0b01]]),
    () => { let s = 1; for (;; s++) { let l = log2(s); for (let i = 1; i <= s; i++) l += log2(16 * (s + 8) ** 2) - log2(i); if (l >= 256) return s; } },
  ],
  'st-x-pendek': [
    () => primes(BOXES, 4).length, () => fewest(BOXES, primes(BOXES, 4).map(holds)),
    () => { const edges = BOXES.flatMap((x) => BOXES.filter((y) => y > x && bits(x ^ y) === 1).map((y) => [x, y])); return fewest(edges, primes(BOXES, 4).map((p) => ([x, y]) => holds(p)(x) && holds(p)(y))); },
    () => primes(range(4096).filter((x) => bits(x) % 2), 12).length, () => primes(range(64).filter((x) => bits(x) >= 2 && bits(x) <= 4), 6).length, () => swaps(),
  ],
  'st-x-setara': [
    () => multiples(112), () => machine('', (s, x) => (s + x).slice(-5), (s) => s === '10110', 8), () => machine('000000', (s, x) => (s + x).slice(-6), (s) => s[0] === '1', 8),
    () => machine([0, 0], ([a, b], x) => (x ? [(a + 1) % 4, b] : [a, (b + 1) % 6]), ([a, b]) => !a && !b, 10),
    // Two counting machines that light up in their last state: 9 and 11 states placed side by side as one chain need every step.
    () => { const n = 20; let group = range(n).map((s) => (s === n - 1 ? 1 : 0)); let k = 0; for (;;) { const keys = range(n).map((s) => `${group[s]},${group[min(n - 1, s + 1)]}`); const names = [...new Set(keys)]; if (names.length === new Set(group).size) return k; group = keys.map((x) => names.indexOf(x)); k++; } },
    () => { let [t, row] = [0, [1, ...Array(23).fill(0)]]; const small = (n) => { let r = [1, ...Array(n - 1).fill(0)]; let e = 0; for (let i = 0; i < 4000; i++) { const s = sum(r); e += s; r = r.map((_, j) => (j ? r[j - 1] / 2 : s / 2)); } return e; }; t = small(7); for (let i = 7; i < 24; i++) t = 2 * t + small(2) - 2 * small(1); return row.length ? t / 1e8 : 0; },
  ],
  'st-x-jadwal': [
    () => { const span = 630; return (100 * sum(FOUR.map(([c, t]) => c * (span / t)))) / span; }, () => run(FOUR, 630)[2], () => run(FOUR, 630)[3],
    () => max(...range(20).map((c) => c + 1).filter((c) => { const w = run([...FOUR.slice(0, 3), [c, 30]], 30 * 21); return w[3] > 0 && w[3] <= 30; })),
    () => (edfFits(FOUR, 0.77) && !edfFits(FOUR, 0.76) ? 77 : NaN),
    // On a grid the motor can come one tick after the display starts, no sooner: add that tick. Two grids must agree.
    () => { const worst = (fine) => max(...range(5 * fine).map((a) => run(FOUR.map(([c, t]) => [c * fine, t * fine]), 630 * fine, { quiet: true, late: [a + 1, 9 * fine, 14 * fine, 0] })[0] + 1)) / fine; return worst(1) === worst(4) ? worst(1) : NaN; },
    () => { let u = 0; while (1.3 * 1.25 * (1 + u) <= 2) u += 1e-6; return 100 * u; },
  ],
  'st-x-semafor': [
    () => { let s = 4; let [p, v] = [0, 0]; while (p < 31 || v < 29) { if (p < 31 && s > 0) { s--; p++; } else { s++; v++; } } return s; },
    () => { let [free, items] = [16, 0]; range(10).forEach(() => { free--; items++; }); range(3).forEach(() => { free--; }); range(2).forEach(() => { items--; }); return free === 3 ? items : NaN; },
    () => { let [free, items, inside] = [16, 0, 0]; range(10).forEach(() => { free--; inside++; items++; }); range(3).forEach(() => { free--; inside++; }); range(2).forEach(() => { items--; }); return inside; },
    () => stuck([2, 3, 5, 7, 7]) + 1, () => orders(8, 8), () => table(8), () => { let n = 1; while (filled(n) < 0.95 - 1e-9) n++; return n; },
  ],
  'st-x-paralel': [
    () => adding(8192, 128), () => (100 * 8191) / adding(8192, 128) / 128, () => batcher(128).length, () => rounds(batcher(128)), () => { let [c, n] = [0, 479001600]; while (n > 1) { n /= 2; c++; } return c; },
    () => { const x = range(12).map((i) => 12 - i); let c = 0; for (let i = 0; i < 12; i++) for (let j = 0; j < 11; j++) if (x[j] > x[j + 1]) { [x[j], x[j + 1]] = [x[j + 1], x[j]]; c++; } return c; },
    () => { const [full, idle] = [(1e6 - 400) / 256, 400]; return full + idle; }, // busy clocks hold all work outside the chain; idle ones shorten the chain
  ],
  'st-x-ambang': [
    () => sum(choices(TREE([0, 0, 0, 0], [0, 0], [0, 0], 0))), () => choices(TREE([0, 0, 0, 0], [0, 0], [0, 0], 1))[1], () => choices(TREE([1, 1, 0, 1], [1, 0], [1, 0], 0))[1], () => choices(TREE([0, 0, 1, 0], [1, 0], [1, 0], 0))[1],
    () => choices(binary(range(32).map((i) => (i * 7 % 32 < 12 ? 1 : 0))))[1], () => { const c = choices([1, [0, 0, 0], [1, 0, 0], [1, 1, 0], [1, 1, 1]]); return (100 * c[1]) / (c[0] + c[1]); },
  ],
  'st-x-geser': [
    () => 10 * 100 + 100, () => 700 + (~345 & 1023), () => { const h = (700 + (~345 & 1023)) & 1024; const m = h - (h >> 10); return (700 ^ ((700 ^ 345) & m)) === 345 ? m : NaN; },
    () => { let [n, k] = [100, 0]; while (n > 1) { n = ceil(n / 2); k++; } return k; }, () => (range(8).every((i) => neighbours(i + 3) === i + 3) ? 100 : NaN), () => rounds(batcher(128)),
  ],
  'st-x-dua-titik': [
    () => pairs(8, 3), () => (100 * pairs(8, 3)) / ((64 * 63) / 2), () => { const s = new Set(); for (let r = 0; r < 200; r++) for (let c = 0; c < 200; c++) { s.add(`+${r + c}`); s.add(`-${r - c}`); } return s.size; },
    () => { let n = 0; for (let from = 0; from + 50 <= 398; from++) n++; return n; }, () => 1 ^ 1, () => { let n = 0; for (const K of [50, 49]) for (let dir = 0; dir < 2; dir++) for (let from = 0; from + K <= 398; from++) n++; return n; },
  ],
  'st-x-pesan': [
    () => 1024 * (range(16).every((k) => 16 + k > 15 - k) ? 1 : NaN), () => { let [sent, n] = [0, 0]; while (sent < 1024) { sent += 31 - 15; n++; } return n; }, () => { let [sent, n] = [0, 31]; while (sent < 1024) { sent += 16; n++; } return n; },
    () => { let k = 0; while (2 ** k < lists()) k++; return k; }, () => { const h = range(31).filter((i) => i % 2 === 0); return sum(h.map((x, i) => (h[(i + 1) % 16] - x + 31) % 31)); }, () => max(...range(30).map(() => message(1024))), () => max(...range(10).map(() => message(4096))),
  ],
};

export const STRUCT_AGAIN = {
  'st-l-lengkap': ({ v }) => {
    const g = (x) => v[x]; const xor = []; for (let m = 0; m < 16; m++) xor.push(range(8).map((x) => (bits(x & (m & 7)) + (m >> 3)) % 2).join());
    return +!g(0) + +(g(7) === 1) + +range(8).every((x) => range(8).every((y) => (x & y) !== x || g(x) <= g(y))) + +xor.includes(v.join()) + +range(8).every((x) => g(x) + g(7 ^ x) === 1);
  },
  'st-l-pendek': ({ rows }) => fewest(rows, primes(rows, 4).map(holds)),
  'st-l-setara': ({ m }) => multiples(m),
  'st-l-jadwal': ({ tasks }) => run(tasks, tasks[2][1])[2],
  'st-l-semafor': ({ needs }) => stuck(needs) + 1,
  'st-l-paralel': ({ n, p }) => (n - 1) / adding(n, p),
};
