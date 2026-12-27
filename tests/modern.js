// Second calculations for advanced computer architecture: simulation, search or counting instead of the formula in the solution.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const { ceil, exp, log, max, min, sqrt } = Math;
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const from = (n, ok) => { while (!ok(n)) n++; return n; };
/** The last n for which ok holds, counting up from a value where it does. */
const last = (n, ok) => from(n, (x) => !ok(x + 1));
/** Smallest value of a function with one valley. */
const least = (f, a, b) => { for (let i = 0; i < 200; i++) { const [m, n] = [a + (b - a) / 3, b - (b - a) / 3]; if (f(m) < f(n)) b = n; else a = m; } return (a + b) / 2; };
/** Where a growing function passes zero. */
const zero = (f, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; } return (a + b) / 2; };
const bits = (n) => { let b = 0; while (2 ** b < n) b++; return b; };
/** Speed-up of area n in equal cores of size r, from the time of the two parts. */
const cores = (n, f) => (r) => 1 / ((1 - f) / sqrt(r) + f / ((n / r) * sqrt(r)));
const twoLevel = (lines, width, kinds) => sum(range(lines).map(() => bits(kinds))) + kinds * width;
/** Mean distance between starts when each operation starts at the first clock where its units are free. `uses` lists [unit, clock]. */
const starts = (uses) => { const busy = new Set(); const at = []; for (let t = 0; at.length < 1261; t++) if (uses.every(([u, c]) => !busy.has(`${u}/${t + c}`))) { at.push(t); uses.forEach(([u, c]) => busy.add(`${u}/${t + c}`)); } return at[1260] / 1260; };
/** Least total delay so that steps, kept in order, never meet when an operation starts every `gap` clocks. */
const delay = (uses, gap) => {
  let best = Infinity;
  const go = (i, shift, taken) => { if (shift >= best) return; if (i === uses.length) { best = shift; return; } for (let d = shift; d < shift + gap; d++) { const key = `${uses[i][0]}/${(uses[i][1] + d) % gap}`; if (!taken.includes(key)) go(i + 1, d, [...taken, key]); } };
  go(0, 0, []);
  return best;
};
/** Clocks until all results are there, with unlimited units: sweep until nothing changes. */
const dataflow = (code) => { let end = code.map((c) => c.wait); for (;;) { const next = code.map((c) => c.wait + max(0, ...c.from.map((k) => end[k]))); if (next.join() === end.join()) return max(...end); end = next; } };
/** Mean distance to the next of random events with probability p. */
const gap = (p, f = (g) => g) => { let [total, left] = [0, 1]; for (let g = 1; left > 1e-13; g++) { total += f(g) * left * p; left *= 1 - p; } return total; };
/** Added clocks per instruction when misses within a window share one wait. */
const overlap = (m, P, W) => P / (W - 1 + gap(m));
const greedyLimit = (work, chain, m) => (work - chain) / m + chain; // clocks with all units busy, and clocks that shorten the longest chain
const useful = (d, q, k) => { let [all, right] = [0, 1]; for (let j = 0; j < k; j++) { all += d * right; right *= q; } return all; };
/** Smallest II where every kind of unit has slots enough and every cycle of dependences has time enough. */
const interval = (units, cycles) => from(1, (ii) => units.every(([ops, n]) => ops <= n * ii) && cycles.every(([wait, dist]) => wait <= dist * ii));
/** Clocks per number from banks that stay busy after each access. */
const banks = (count, busy, stride) => { const free = Array(count).fill(0); let t = 0; const n = 6400; for (let i = 0; i < n; i++) { const b = (i * stride) % count; t = max(t + 1, free[b]); free[b] = t + busy; } return t / n; };
/** Useful share of a processor that switches between threads with fixed times. */
const threads = (n, run, wait, swap) => { const ready = Array(n).fill(0); let [t, done] = [0, 0]; while (t < 1e6) { const i = ready.indexOf(min(...ready)); t = max(t, ready[i]) + run; done += run; ready[i] = t + swap + wait; t += swap; } return done / t; };
/** The same with random exponential times, by stepping the probabilities of how many threads are ready. */
const random = (n, ratio) => { let p = [1, ...Array(n).fill(0)]; const h = 0.5 / (1 + n); for (let i = 0; i < 6000; i++) p = p.map((x, k) => x * (1 - h * ((n - k) / ratio + (k > 0))) + (k ? p[k - 1] * h * ((n - k + 1) / ratio) : 0) + (k < n ? p[k + 1] * h : 0)); return 1 - p[0]; };
const cacheTime = (m1, P, tau, a) => (C) => tau * sqrt(C) + m1 * C ** -a * P;
const lru = (k, seq) => { const held = []; let misses = 0; for (const x of seq) { const at = held.indexOf(x); if (at < 0) misses++; else held.splice(at, 1); held.push(x); if (held.length > k) held.shift(); } return misses; };
/** Fewest misses of any strategy, by trying every choice. */
const fewest = (k, seq, held = '', seen = {}) => { if (!seq.length) return 0; const key = `${seq.length}/${held}`; const [x, ...rest] = seq; const put = (h) => fewest(k, rest, [...h].sort().join(''), seen); return (seen[key] ??= held.includes(x) ? put(held) : 1 + (held.length < k ? put(held + x) : min(...[...held].map((y) => put(held.replace(y, x)))))); };
/** Table reads to translate one address in a virtual machine. */
const nested = (guest, host) => { let n = 0; for (let i = 0; i < guest; i++) n += host + 1; return n + host; };
/** Bus uses and lines moved to or from memory by a snooping protocol, for one line. */
const snoop = (kind, count, ops) => {
  const s = Array(count).fill('I'); let [bus, memory] = [0, 0];
  for (const [op, c] of ops) {
    const others = range(count).filter((i) => i !== c && s[i] !== 'I'); const dirty = others.find((i) => 'MO'.includes(s[i]));
    if (op === 'R' && s[c] !== 'I') continue;
    if (op === 'W' && 'ME'.includes(s[c])) { s[c] = 'M'; continue; }
    bus++;
    if (s[c] === 'I') { if (dirty === undefined) memory++; else if (kind !== 'MOESI' && op === 'R') memory++; }
    if (op === 'W') { others.forEach((i) => { s[i] = 'I'; }); s[c] = 'M'; } else { others.forEach((i) => { s[i] = i === dirty && kind === 'MOESI' ? 'O' : 'S'; }); s[c] = others.length || kind === 'MSI' ? 'S' : 'E'; }
  }
  return { bus, memory };
};
const SEVEN = [['R', 0], ['W', 0], ['R', 1], ['W', 1], ['R', 2], ['R', 0], ['W', 0]];
/** Jobs per clock of n cores that work alone for `out` clocks and then hold one shared place for `inside`. */
const shared = (n, out, inside) => { const ready = Array(n).fill(out); let [t, jobs] = [0, 0]; while (jobs < 20000) { const i = ready.indexOf(min(...ready)); t = max(t, ready[i]) + inside; ready[i] = t + out; jobs++; } return jobs / t; };
/** Probability that a majority of n modules works, over all patterns. */
const vote = (n, p) => sum(range(2 ** n).map((m) => { const up = range(n).filter((i) => (m >> i) & 1).length; return 2 * up > n ? p ** up * (1 - p) ** (n - up) : 0; }));
/** Clocks of one tile: the product of A(i,k) and B(k,j) meets in cell (i, j) in clock i + j + k. */
const tile = (R, C, K) => { let end = 0; for (const i of [0, R - 1]) for (const j of [0, C - 1]) for (const k of [0, K - 1]) end = max(end, i + j + k + 1); return end; };
const reads = (R, C, n, K) => { let all = 0; for (let i = 0; i < n; i += R) for (let j = 0; j < n; j += C) all += R * K + C * K + R * C; return all / (n * n * K); };
const CHAIN = [[3, []], [3, []], [4, [0, 1]], [1, [2, 0]], [3, [3]], [4, [4, 2]], [1, [5, 4]], [1, [6]]].map(([wait, f]) => ({ wait, from: f }));
const UNITS = [['A', 0], ['B', 1], ['B', 2], ['C', 3], ['A', 4], ['C', 6]];
const ACCESSES = [...'abcabdaebcad'];
const refresh = (ops) => { let t = 0; for (let i = 0; i < ops; i++) t += 410e-9; return t; };

export const MODERN_SECOND = {
  'al-x-besi': [
    () => (3e9 * (40 * 1 + 35 * 2 + 25 * 4)) / 100 / 3.5e9, () => (40 + 35 * 2 + 25 * 4) / ((20 + 15 * 2 + 25 * 4 + 20 * 2) * 1.04), () => exp(sum([2, 0.8, 1.5, 0.6].map(log)) / 4),
    () => { let power = 1; for (let g = 0; g < 4; g++) power *= (1 / 0.7 ** 2) * 0.7 * (1 / 0.7); return 100 / power; }, // more gates, less charge each, a faster clock
    () => least((r) => -cores(128, 0.95)(r), 1, 128), () => cores(128, 0.95)(least((r) => -cores(128, 0.95)(r), 1, 128)),
  ],
  'al-x-mikro': [
    () => sum(range(300).map(() => 48)), () => twoLevel(300, 48, 90), () => max(...range(301).filter((d) => d && twoLevel(300, 48, d) < 14400)),
    () => sum(range(2 ** 6 * 2 ** 5).map(() => 48 + 6)), () => sum([12, 7, 5, 9].map(bits)),
    () => 9 + (4 * sum(range(256).map((n) => sum(range(8).map((i) => 3 + ((n >> i) & 1)))))) / 256,
  ],
  'al-x-tabel': [
    () => range(9).filter((d) => d && UNITS.some(([u, c]) => UNITS.some(([v, e]) => u === v && e - c === d))).length, () => starts(UNITS), () => delay(UNITS, 2),
    () => { const [ready, wants] = [9 + 1, 3 + 5]; return ready - wants; }, // fetched in clock 3, so in stage 6 in clock 8; the value is there from clock 10
    () => gap(0.05, (g) => max(g, 12)) / gap(0.05), () => { let [t, free] = [0, 0]; for (let i = 0; i < 2000; i++) { t++; if (i % 20 === 0) { t = max(t, free); free = t + 12; } } return t / 2000; },
  ],
  'al-x-acak': [
    () => dataflow(CHAIN), () => dataflow(CHAIN.map((c, i) => (i === 4 ? { ...c, from: [] } : c))), () => greedyLimit(600, 40, 8), () => from(1, (m) => greedyLimit(600, 40, m) <= 60),
    () => new Set([...range(32).map((i) => `old${i}`), ...range(160).map((i) => `new${i}`)]).size, () => range(6).filter((i) => i > 0).length,
  ],
  'al-x-spekulasi': [
    () => (1000 * 0.25 + 200 * 0.04 * 18) / 1000, () => useful(5, 0.96, 48), () => 100 * zero((a) => 0.3 - (0.25 + 0.2 * (1 - a) * 18), 0, 1), () => sum(range(24 * 32).map(() => bits(256))),
    () => 100 * zero((q) => 20 * q - 3, 0, 1), () => { let [left, t] = [45, 0]; while (left > 0) { left -= 6; t++; } return t; },
  ],
  'al-x-lebar': [
    () => 2 * sum(range(8)), () => { let n = 0; for (let t = 0; t < 90 * 4; t++) n += 4.5; return n; }, () => overlap(0.006, 360, 300), () => (0.3 + overlap(0.006, 360, 300)) / (0.3 + overlap(0.006, 360, 600)),
    () => (1000 * 18) / dataflow(range(1000).map((i) => ({ wait: 5, from: i ? [i - 1] : [] }))), () => least((w) => (250 + 2 * w * w) / sqrt(w), 1, 30),
  ],
  'al-x-vliw': [
    () => interval([[5, 2], [4, 2], [7, 2]], []), () => interval([[5, 2], [4, 2], [7, 2]], [[11, 2]]), () => max(...range(200).map((k) => 6 * k + 25)),
    () => interval([[10, 2], [8, 2], [14, 2]], [[11, 1]]) / 2, () => max(...range(60).map((t) => range(20).filter((k) => 6 * k <= t && t < 6 * k + 20).length)), () => interval([[5, 2], [4, 2], [7, 2]], [[11, 6]]),
  ],
  'al-x-vektor': [
    () => { let [left, t] = [1000, 0]; while (left > 0) { t += 40 + min(left, 128); left -= 128; } return t; }, () => from(1, (n) => (n * 10) / (40 + n) >= 9), () => banks(64, 12, 40),
    () => from(1, (n) => threads(n, 30, 165, 5) > 30 / 35 - 1e-4), () => 100 * threads(6, 30, 165, 5), () => 100 * random(4, 4),
  ],
  'al-x-teknologi': [
    () => least(cacheTime(0.12, 150, 0.4, 0.5), 1, 2000), () => { const f = cacheTime(0.12, 150, 0.4, 0.5); return f(least(f, 1, 2000)); }, () => least(cacheTime(0.12, 150, 0.4, 0.4), 1, 2000),
    () => 100 * zero((h) => 18 + 14 - (h * 14 + (1 - h) * (14 + 18 + 14)), 0, 1), () => (sum([...Array(65).fill(14), ...Array(35).fill(46)]) / 100) * 1e-9, () => (100 * refresh(8192)) / 32e-3,
  ],
  'al-x-cache': [
    () => lru(3, ACCESSES), () => fewest(3, ACCESSES), () => max(...[8, 16, 32, 64, 128].filter((b) => 3 * b * b <= 4096)),
    () => { const seq = []; for (let i = 0; i < 32; i++) for (let j = 0; j < 32; j++) for (let k = 0; k < 32; k++) seq.push(`A${i},${k}`, `B${k},${j}`, `C${i},${j}`); return (lru(4, seq) * 32 * 32) / 8; }, // whole blocks, four of which fit
    () => { const M = 4096; const each = (2 * M) ** 1.5; return (1024 ** 3 / each - 1) * M; }, // each stretch of M moves sees at most 2M numbers of A, of B and of C
    () => { const [k, h] = [4096, 3072]; const fresh = k - h + 1; return (fresh + (h - 1)) / fresh; },
  ],
  'al-x-alamat': [
    () => new Set(range(64).map((page) => (page * 4096) % (65536 / 4))).size, () => from(1, (ways) => 65536 / ways <= 4096), () => (100 * range(16).filter((x) => x % 4 !== x >> 2).length) / 16,
    () => nested(4, 3), () => 0.005 * nested(4, 3) * 25, () => range(24).map((i) => 2 ** i).reduce((a, p) => { const waste = (s) => s / 2 + (2 ** 24 / s) * 8; return waste(p) < waste(a) ? p : a; }),
  ],
  'al-x-kunci': [
    () => { let [n, waiting] = [0, 48]; while (waiting) { waiting--; n += waiting; } return n; }, () => sum(range(48)) / sum(range(48).map(() => 2)), () => 2500 * shared(60, 2350, 230),
    () => range(48).length, () => last(1, (n) => new Set(range(n).map((i) => (50 + i) % 64)).size === n),
    () => { const out = new Set(); for (const order of range(16)) { const mem = [0, 0]; const got = []; const at = [0, 0]; for (let i = 0; i < 4; i++) { let t = (order >> i) & 1; if (at[t] === 2) t = 1 - t; if (at[t]++ === 0) mem[t] = 1; else got[t] = mem[1 - t]; } out.add(got.join()); } return out.size; },
  ],
  'al-x-intip': [
    () => snoop('MSI', 3, SEVEN).bus, () => snoop('MESI', 3, SEVEN).bus, () => snoop('MESI', 3, SEVEN).memory, () => snoop('MOESI', 3, SEVEN).memory,
    () => shared(40, 0.8 / 0.012, 8) * (0.8 / 0.012), () => last(1, (w) => sum(range(w).map(() => 1)) < 1 + 4 + 4 + 4),
  ],
  'al-x-andal': [
    () => 1e9 / sum(range(8 * 18).map(() => 25)), () => vote(3, exp(-0.2)), () => zero((t) => exp(-t) - vote(3, exp(-t)), 0.1, 5),
    () => from(3, (r) => range(2 ** r).filter((x) => { const ones = range(r).filter((i) => (x >> i) & 1).length; return ones % 2 && ones > 1; }).length >= 128),
    () => (100 * (128 + 9)) / range(512).filter((x) => range(9).filter((i) => (x >> i) & 1).length % 2).length, () => { const [l, m] = [1 / 1.2e6, 1 / 15]; return (1 / (2 * l) + 1 / (l + m)) / (l / (l + m)); },
  ],
  'al-x-saraf': [
    () => { let t = 0; for (let i = 0; i < 512; i += 32) for (let j = 0; j < 512; j += 32) t += tile(32, 32, 512); return t; }, () => (100 * 512 ** 3) / (256 * tile(32, 32, 512) * 1024), () => reads(32, 32, 512, 512), () => reads(16, 64, 512, 512) / reads(32, 32, 512, 512),
    () => from(8, (b) => 2 ** (b - 1) - 1 >= 512 * 128 * 128), () => zero((M) => 4e11 * 2 * sqrt(2 * M) - 2e14, 1, 1e6),
  ],
};

export const MODERN_AGAIN = {
  'al-l-besi': (g) => { const s = cores(g.n, g.p / 100); return s(least((r) => -s(r), 1e-3, g.n * 2)); },
  'al-l-mikro': (g) => twoLevel(g.L, g.w, g.D),
  'al-l-tabel': (g) => starts(g.clocks.map((c) => ['A', c])),
  'al-l-acak': (g) => dataflow(g.code),
  'al-l-spekulasi': (g) => useful(g.d, g.a / 100, g.k),
  'al-l-lebar': (g) => g.base + overlap(g.k / 1000, g.P, g.W),
  'al-l-vliw': (g) => interval([[g.mem, g.pm], [g.mul, 1], [g.add, g.pa]], [[g.lat, g.dist]]),
  'al-l-vektor': (g) => 100 * random(g.n, g.ratio),
  'al-l-teknologi': (g) => least(cacheTime(g.m1 / 100, g.P, g.tau, g.a), 0.1, 1e5),
  'al-l-cache': (g) => lru(g.k, g.seq),
  'al-l-alamat': (g) => (g.m / 100) * nested(g.g, g.h) * g.c,
  'al-l-kunci': (g) => min(g.N, (g.out + g.inside) * shared(400, g.out, g.inside + g.move)),
  'al-l-intip': (g) => snoop('MESI', 3, g.ops).bus,
  'al-l-andal': (g) => vote(g.n, g.p / 100),
  'al-l-saraf': (g) => { let t = 0; for (let i = 0; i < g.n; i += g.N) for (let j = 0; j < g.m; j += g.N) t += tile(g.N, g.N, g.K); return t; },
};
