// Second calculations for constructive computer architecture: simulation, search or counting instead of the formula in the solution.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const { exp, max, min, round } = Math;
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const from = (n, ok) => { while (!ok(n)) n++; return n; };
const perms = (xs) => (xs.length ? xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])) : [[]]);
/** Booth digits as differences of the signed values of the low bits. */
const digits = (b, bits, s) => { const low = (n) => (n ? Number(BigInt.asIntN(n, BigInt(b))) : 0); return range(bits / s).map((j) => (low(s * (j + 1)) - low(s * j)) / 2 ** (s * j)); };
/** Orders of rules that keep every arrow i -> j. */
const orders = (n, arrows) => perms(range(n)).filter((p) => arrows.every(([i, j]) => p.indexOf(i) < p.indexOf(j))).length;
const acyclic = (nodes, arrows) => perms(nodes).some((p) => arrows.every(([i, j]) => !p.includes(i) || !p.includes(j) || p.indexOf(i) < p.indexOf(j)));
/** Ways to shuffle programs of the given lengths, counted step by step. */
const shuffles = (left, seen = {}) => { const key = left.join(); return (seen[key] ??= left.every((n) => !n) ? 1 : sum(left.map((n, i) => (n ? shuffles(left.map((m, j) => m - (i === j)), seen) : 0)))); };
/** Items per clock past one point of a ring of one-place FIFOs where an item moves only into a place that was empty. */
const ring = (n, k) => { let s = range(n).map((i) => i < k); let passed = 0; const clocks = 6000; for (let t = 0; t < clocks; t++) { const go = s.map((full, i) => full && !s[(i + 1) % n]); if (go[0]) passed++; s = s.map((full, i) => (full && !go[i]) || go[(i + n - 1) % n]); } return round((passed / clocks) * 1000) / 1000; };
/** Runs code clock by clock: in each clock the next instruction leaves if all its sources are ready. */
const issue = (code) => { const ready = []; let [t, i, last] = [0, 0, 0]; while (i < code.length) { if (code[i].from.every((k) => ready[k] <= t)) { ready[i] = t + code[i].wait; last = t; i++; } t++; } return last; };
const CHAIN = (load, alu) => [[load, []], [load, []], [alu, [0, 1]], [load, [2]], [alu, [3, 2]], [alu, [4]]].map(([wait, f]) => ({ wait, from: f }));
/** Clocks per round of a loop, from many rounds. Sources are distances back in the stream. */
const loop = (body) => { const code = range(200).flatMap((k) => body.map(([wait, back], i) => ({ wait, from: back.map((d) => k * body.length + i - d).filter((x) => x >= 0) }))); return round((issue(code) - issue(code.slice(0, 100 * body.length))) / 100); };
/** Accuracy of an n-bit counter by stepping its probabilities. */
const counter = (n, p) => { const S = 2 ** n; let v = Array(S).fill(1 / S); for (let t = 0; t < 20000; t++) { const w = Array(S).fill(0); v.forEach((x, i) => { w[min(S - 1, i + 1)] += p * x; w[max(0, i - 1)] += (1 - p) * x; }); v = w; } return sum(v.map((x, i) => x * (i >= S / 2 ? p : 1 - p))); };
/** Accuracy in percent on a sequence, skipping the first half. `key` picks the table entry from the past. */
const predictor = (seq, key) => { const table = {}; let right = 0; const half = seq.length / 2; seq.forEach((taken, i) => { const k = key(seq, i); const c = (table[k] ??= 2); if (i >= half) right += (c >= 2) === !!taken; table[k] = taken ? min(3, c + 1) : max(0, c - 1); }); return (100 * right) / half; };
const rounds = (n, count) => range(n * count).map((i) => +(i % n !== n - 1));
/** Misses of an LRU cache on a list of line numbers. */
const lru = (sets, ways, lines) => { const held = range(sets).map(() => []); let misses = 0; for (const x of lines) { const s = held[x % sets]; const at = s.indexOf(x); if (at < 0) misses++; else s.splice(at, 1); s.push(x); if (s.length > ways) s.shift(); } return misses; };
const least = (f, a, b) => { for (let i = 0; i < 200; i++) { const [m, n] = [a + (b - a) / 3, b - (b - a) / 3]; if (f(m) < f(n)) b = n; else a = m; } return (a + b) / 2; };
/** Messages of a directory protocol, counted per cache that has to act. */
const messages = (ops) => { let owner = null; let readers = new Set(); let n = 0; for (const [op, c] of ops) { if (owner === c || (op === 'R' && readers.has(c))) continue; n += 2; if (op === 'R') { if (owner !== null) { n += 2; readers = new Set([owner]); owner = null; } readers.add(c); } else { for (const x of [...readers, owner]) if (x !== null && x !== c) n += 2; readers = new Set(); owner = c; } } return n; };
/** All results of programs of ['w', place] and ['r', place] under SC, or with store queues. */
const results = (programs, queues) => {
  const out = new Set(); const seen = new Set();
  const go = (mem, at, wait, got) => {
    const key = JSON.stringify([mem, at, wait, got]); if (seen.has(key)) return; seen.add(key);
    let moved = false;
    programs.forEach((p, t) => {
      if (wait[t].length) { moved = true; go({ ...mem, [wait[t][0]]: 1 }, at, wait.map((q, i) => (i === t ? q.slice(1) : q)), got); }
      if (at[t] === p.length) return;
      moved = true; const [op, place] = p[at[t]]; const next = at.map((a, i) => a + (i === t));
      if (op === 'r') go(mem, next, wait, { ...got, [t]: wait[t].includes(place) ? 1 : mem[place] ?? 0 });
      else if (queues) go(mem, next, wait.map((q, i) => (i === t ? [...q, place] : q)), got);
      else go({ ...mem, [place]: 1 }, next, wait, got);
    });
    if (!moved) out.add(programs.map((_, t) => got[t]).join());
  };
  go({}, programs.map(() => 0), programs.map(() => []), {});
  return out.size;
};
const SB = [[['w', 'x'], ['r', 'y']], [['w', 'y'], ['r', 'x']]];
/** Smallest final value of an unprotected counter, over all interleavings. */
const lost = (cores, times) => { let best = Infinity; const seen = new Set(); const todo = [[0, ...Array(cores).fill(0), ...Array(cores).fill(-1)]]; while (todo.length) { const s = todo.pop(); const key = s.join(); if (seen.has(key)) continue; seen.add(key); let moved = false; for (let i = 0; i < cores; i++) { const [done, held] = [s[1 + i], s[1 + cores + i]]; if (done === times) continue; moved = true; const t = [...s]; if (held < 0) t[1 + cores + i] = s[0]; else { t[0] = held + 1; t[1 + i]++; t[1 + cores + i] = -1; } todo.push(t); } if (!moved) best = min(best, s[0]); } return best; };
/** Pages of tables: the root, and one per touched group of 1024 pages. */
const tables = (regions) => 1 + new Set(regions.flatMap(([start, n]) => range(n).map((i) => (start + i) >> 10))).size;
/** Table reads to translate one address: every guest table address needs a host walk first. */
const nested = (guest, host) => { let n = 0; const walk = () => { n += host; }; for (let i = 0; i < guest; i++) { walk(); n++; } walk(); return n; };
const tau = (L, o, g) => (n) => (L / n + o) * (1 + g * n);
const split = (blocks, k) => (k === 1 ? sum(blocks) : min(...range(blocks.length - k + 1).map((i) => max(sum(blocks.slice(0, i + 1)), split(blocks.slice(i + 1), k - 1)))));

export const ARCH_SECOND = {
  'ak-x-tumbuh': [
    () => { const tree = (n) => (n === 1 ? 0 : 1 + tree(Math.ceil(n / 2)) + tree(Math.floor(n / 2))); return tree(200); }, () => { const deep = (n) => (n === 1 ? 0 : 1 + max(deep(Math.ceil(n / 2)), deep(Math.floor(n / 2)))); return deep(200); },
    () => digits(-75, 8, 1).filter(Boolean).length, () => digits(-75, 8, 2)[3], () => { let [clocks, bits] = [1, 64]; while (bits) { bits -= 2; clocks++; } return 1e9 / (clocks * 2); },
    () => { const A = 2 ** 15; let [h, top] = [0, 0]; for (let i = 0; i < 60; i++) { top = max(top, h + 2 * A); h = (h + 2 * A) / 4; } return from(2, (n) => 2 ** (n - 1) - 1 >= top); },
  ],
  'ak-x-aturan': [
    () => orders(4, [[0, 1], [1, 3], [2, 0]]), () => { let [x, y, z, w] = [1, 2, 3, 0]; w = x; x = y + 1; y = z; z += 1; return x + y + z + w; }, // one at a time: C, A, B, D
    () => { const arrows = [[0, 1], [1, 3], [2, 0], [1, 4], [4, 2]]; return max(...range(32).map((m) => { const on = range(5).filter((i) => (m >> i) & 1); return acyclic(on, arrows) ? on.length : 0; })); },
    () => shuffles([3, 4]), () => ring(6, 5), () => ring(6, 3),
  ],
  'ak-x-satu': [
    () => (5 + 2 + 4 + 5 + 1) * 1e-9, () => sum([...Array(25).fill(5), ...Array(10).fill(4), ...Array(20).fill(3), ...Array(45).fill(4)]) / 100,
    () => (sum([...Array(25).fill(7), ...Array(10).fill(6), ...Array(20).fill(4), ...Array(45).fill(5)]) / 100) * 4e-9, () => -3 & 0xfff,
    () => { const i = -8; return (((i >> 1) & 15) << 1) | ((i >> 11) & 1); }, () => { let [n, miss] = [0, 1]; const p = 0.35 / 32 / 32; while (miss > 1e-6) { miss *= exp(-p); n++; } return n; },
  ],
  'ak-x-epoch': [
    () => 100 * 0.2 * 0.65 + 5, () => { let c = 0; for (let i = 0; i < 100; i++) c += 1 + (i < 13 ? 3 : i < 18 ? 3 : 0); return c / 100; }, () => { let c = 0; for (let i = 0; i < 100; i++) c += 1 + (i < 13 ? 3 : i < 18 ? 1 : 0); return c / 100; }, () => { let c = 0; for (let i = 0; i < 100; i++) c += 1 + (i < 7 ? 3 : 0); return c / 100; },
    () => ['decode', 'execute', 'commit'].length, () => (46.9e6 * 1000) / (1000 + 263 + 2 * 118),
  ],
  'ak-x-bypass': [() => issue(CHAIN(3, 1)), () => issue(CHAIN(4, 4)), () => issue(CHAIN(2, 1)), () => issue(CHAIN(3, 1)) + 1 - 6, () => { let n = 0; for (let i = 0; i < 4; i++) for (let src = 0; src < 2; src++) for (let stage = 0; stage < 5; stage++) for (let j = 0; j < 4; j++) n++; return n; },
    () => 100 * (loop([[3, [2]], [1, [1, 4]], [1, [4]], [1, [1]]]) / loop([[3, [3]], [1, [4]], [1, [2, 4]], [1, [2]]]) - 1)],
  'ak-x-dalam': [
    () => least(tau(1800, 60, 0.084), 2, 80), () => range(60).map((i) => i + 1).reduce((a, b) => (tau(1800, 60, 0.084)(b) < tau(1800, 60, 0.084)(a) ? b : a)), () => tau(1800, 60, 0.084)(10) * 1e-12,
    () => tau(1800, 60, 0.12 * 0.7)(10) / tau(1800, 60, 0.03 * 0.7)(10), () => 1e12 / (520 + 60), () => (split([300, 250, 400, 150, 350, 200], 3) + 60) * 1e-12,
  ],
  'ak-x-tebak': [
    () => 100 * counter(1, 0.85), () => 100 * counter(2, 0.85), () => predictor(rounds(12, 400), () => 0), () => from(1, (h) => predictor(rounds(12, 400), (s, i) => s.slice(max(0, i - h), i).join('')) === 100), () => { let n = 0; for (let i = 0; i < 1000; i++) if (i % 50 < 9) n += 0.06; return n; },
    () => { const guess = (first) => 1 - first; return 100 * (0.5 * 0.5 + 0.5 * ((guess(0) === 1) && (guess(1) === 0) ? 1 : 0.5)); },
  ],
  'ak-x-cache': [
    () => 65536 / 64 / 4, () => { let bits = 48; for (let n = 64 * 256; n > 1; n /= 2) bits--; return bits; }, () => { let t = 0; for (let i = 0; i < 100; i++) t += 3 + (i < 4 ? 14 : 0) + (i < 1 ? 200 : 0); return t / 100; }, () => new Set(range(512).map((r) => ((r * 4096) >> 6) % 256)).size,
    () => { const ok = (r) => { const col = (c) => range(r).map((i) => (i * 4096 + 8 * c) >> 6); return lru(256, 4, [...col(0), ...col(1)]) === r; }; return from(1, (r) => !ok(r + 1)); }, () => lru(256, 4, range(512).flatMap((c) => range(512).map((r) => (r * 4096 + 8 * c) >> 6))),
  ],
  'ak-x-trap': [
    () => 2 * ['decode', 'a', 'b', 'c', 'd'].length, () => sum(Array(60).fill(1.3)) + 10, () => (98 * 1.3 + 2 * 88) / 100, () => (98 * 1.3 + 2 * 88) / (98 * 1.3 + 2 * 17), () => (100 * 1000 * 400) / 100e6, () => (120 + 6) / 100e6,
  ],
  'ak-x-halaman': [
    () => tables([[0, 1536], [0x40000, 768], [0x100000 - 256, 256]]), () => ((1000 - 992) * 2 * 40) / 1000, () => { const one = lru(1, 64, range(3).flatMap((c) => range(1024).map((r) => (r * 4096 + 4 * c) >> 12))); return (one / 3) * 1024; },
    () => lru(1, 64, range(1024 * 1024 / 64).map((i) => (i * 256) >> 12)), () => from(1, (w) => 48 / w <= 4), () => nested(3, 2),
  ],
  'ak-x-koheren': [
    () => messages([['R', 0], ['R', 1], ['W', 2], ['R', 2], ['R', 3], ['W', 3]]), () => { const before = [['R', 0], ['R', 1], ['W', 2], ['R', 2], ['R', 3]]; return (messages([...before, ['W', 0]]) - messages(before) - 2) / 2; }, // a stranger's write must reach every holder
    () => 1000 * (messages([['R', 0], ['W', 0]]) - messages([['W', 0], ['W', 0]])), () => (100 * (128 + 2)) / (64 * 8), () => (100 * (128 / 4 + 2)) / (64 * 8), () => { const clocks = 4800; return (8 * clocks / 4) / (clocks / 120) / 1; },
  ],
  'ak-x-urutan': [
    () => shuffles([4, 4]), () => { const all = perms([0, 1, 2, 3]).filter((p) => p.indexOf(0) < p.indexOf(1) && p.indexOf(2) < p.indexOf(3)); return (100 * all.filter((p) => p.indexOf(2) < p.indexOf(1) && p.indexOf(0) < p.indexOf(3)).length) / all.length; }, () => results(SB, true),
    () => results([[['w', 'x'], ['r', 'y']], [['w', 'y'], ['r', 'z']], [['w', 'z'], ['r', 'x']]], false), () => shuffles([2, 2, 2]), () => lost(3, 4),
  ],
};

export const ARCH_AGAIN = {
  'ak-l-tumbuh': ({ b, j }) => digits(b, 8, 2)[j],
  'ak-l-aturan': ({ chains }) => shuffles(chains),
  'ak-l-satu': ({ mem, reg, alu, load, store, branch }) => { let steps = 0; for (let i = 0; i < 100; i++) steps += i < load ? 5 : i < load + store ? 4 : i < load + store + branch ? 3 : 4; return ((steps / 100) * max(mem, reg, alu)) / (mem + reg + alu + mem + 1); },
  'ak-l-epoch': ({ b, taken, j, s }) => { let clocks = 0; for (let i = 0; i < 10000; i++) clocks += 1 + (i < b * taken ? s - 1 : i < b * taken + 100 * j ? 1 : 0); return clocks / 10000; },
  'ak-l-bypass': ({ lambda, code }) => issue(code.map((c) => ({ wait: c.load ? lambda : 1, from: c.from }))),
  'ak-l-dalam': ({ L, o, c, share }) => { const f = tau(L, o, (c * share) / 1e4); return f(least(f, 0.5, 500)) * 1e-12; },
  'ak-l-tebak': ({ n, p }) => 100 * counter(n, p),
  'ak-l-cache': ({ S, k, N, rounds: r }) => lru(S, k, range(r).flatMap(() => range(N))),
  'ak-l-trap': ({ m, H, hw, cpi, s }) => { const run = (mul) => { let t = 0; for (let i = 0; i < 1000; i++) t += i < 10 * m ? mul : cpi; return t; }; return run(2 * (s - 2) + H * cpi) / run(hw); },
  'ak-l-halaman': ({ regions }) => tables(regions),
  'ak-l-koheren': ({ ops }) => messages(ops),
  'ak-l-urutan': ({ m, n }) => 100 / shuffles([m, n]),
};
