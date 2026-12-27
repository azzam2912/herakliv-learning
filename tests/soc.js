// Second calculations for complex digital systems: simulation, search or integration instead of the formula in the solution.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const { exp, hypot, log, sqrt } = Math;
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const from = (n, ok) => { while (!ok(n)) n++; return n; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/** Integral by Simpson. */
const integral = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return (s * h) / 3; };
const above = (z) => integral((x) => exp((-x * x) / 2), z, z + 12) / sqrt(2 * Math.PI);

/** Clocks of a state machine that keeps gcd(x, z), or NaN if it ends with the wrong answer. */
const machine = (step) => (a, b) => { let [x, z, twos, n] = [a, b, 1, 0]; for (;;) { n++; const r = step(x, z); if (r === null) return Math.max(x === z ? x : x + z, 0) * twos === gcd(a, b) ? n : NaN; if (r[2]) twos *= 2; [x, z] = r; } };
const subtract = machine((x, z) => (z === 0 ? null : x < z ? [z, x] : [x - z, z]));
const halve = machine((x, z) => (!x || !z || x === z ? null : !(x & 1) && !(z & 1) ? [x >> 1, z >> 1, true] : !(x & 1) ? [x >> 1, z] : !(z & 1) ? [x, z >> 1] : x > z ? [(x - z) >> 1, z] : [x, (z - x) >> 1]));
/** Fewest servers so that jobs of a fixed length do not pile up. */
const servers = (busy, every) => from(1, (k) => { const free = Array(k).fill(0); let wait = 0; for (let i = 0; i < 4000; i++) { const s = free.indexOf(Math.min(...free)); const start = Math.max(i * every, free[s]); wait = start - i * every; free[s] = start + busy; } return wait < 2 * busy; });

/** Items per clock when each of `places` is held for `hold` clocks and at most one item starts per clock. */
const pipe = (places, hold) => { const T = 20000; const back = Array(T + hold + 1).fill(0); let [left, sent] = [places, 0]; for (let t = 0; t < T; t++) { left += back[t]; if (left > 0) { left--; sent++; back[t + hold]++; } } return sent / T; };

/** Settling times of a carry-skip adder: the longest path, and the truth over all inputs (each gate waits only for what decides it). */
const skip = (n, m) => {
  const gates = []; const wire = {}; let count = 0; const input = (name) => { wire[name] = count++; }; const add = (kind, d, ...ins) => { gates.push([kind, d, ins]); return count++; };
  input('c'); for (let i = 0; i < n; i++) { input(`a${i}`); input(`b${i}`); }
  const inputs = count; const outs = []; let c = wire.c;
  for (let b = 0; b < n; b += m) { const start = c; let all = null; for (let i = b; i < b + m; i++) { const p = add('xor', 2, wire[`a${i}`], wire[`b${i}`]); const g = add('and', 1, wire[`a${i}`], wire[`b${i}`]); outs.push(add('xor', 2, p, c)); c = add('or', 1, g, add('and', 1, p, c)); all = all === null ? p : add('and', 1, all, p); } c = add('mux', 2, all, c, start); }
  const late = Array(inputs).fill(0); for (const [, d, ins] of gates) late.push(d + Math.max(...ins.map((i) => late[i])));
  let real = 0; const v = new Uint8Array(count); const t = new Float64Array(count);
  for (let x = 0; x < 2 ** inputs; x++) {
    for (let i = 0; i < inputs; i++) v[i] = (x >> i) & 1;
    gates.forEach(([kind, d, [p, q, r]], k) => {
      const o = inputs + k;
      if (kind === 'xor') { v[o] = v[p] ^ v[q]; t[o] = d + Math.max(t[p], t[q]); }
      else if (kind === 'mux') { v[o] = v[p] ? v[r] : v[q]; const chosen = Math.max(t[p], v[p] ? t[r] : t[q]); t[o] = d + (v[q] === v[r] ? Math.min(chosen, Math.max(t[q], t[r])) : chosen); }
      else { const stop = kind === 'and' ? 0 : 1; v[o] = kind === 'and' ? v[p] & v[q] : v[p] | v[q]; const early = [p, q].filter((i) => v[i] === stop).map((i) => t[i]); t[o] = d + (early.length ? Math.min(...early) : Math.max(t[p], t[q])); }
    });
    for (const o of outs) real = Math.max(real, t[o]);
  }
  return [Math.max(...outs.map((o) => late[o])), real];
};
let memo = {}; const skipped = (n, m) => (memo[`${n},${m}`] ??= skip(n, m));

/** Share of clocks in which a group of m registers sees at least one change, summed over the number of changes. */
const awake = (m, p) => { let [s, c] = [0, 1]; for (let k = 1; k <= m; k++) { c = (c * (m - k + 1)) / k; s += c * p ** k * (1 - p) ** (m - k); } return s; };
const orders = (...left) => (left.every((x) => !x) ? 1 : sum(left.map((x, i) => (x ? orders(...left.map((y, j) => (i === j ? y - 1 : y))) : 0))));

const pairs = (points) => points.flatMap((p) => points.map((q) => [p, q]));
const grid = (a, b = a) => range(a * b).map((i) => [i % a, Math.floor(i / a)]);
const mean = (xs) => sum(xs) / xs.length;
/** Load at which the busiest link of a mesh is full, by following every pair along its XY route. */
const meshLimit = (k) => { const use = {}; for (const [[x, y], [u, v]] of pairs(grid(k))) { let [a, b] = [x, y]; while (a !== u || b !== v) { const d = a !== u ? [Math.sign(u - a), 0] : [0, Math.sign(v - b)]; const e = `${a},${b},${d}`; use[e] = (use[e] || 0) + 1 / (k * k); a += d[0]; b += d[1]; } } return 1 / Math.max(...Object.values(use)); };
const wrap = (d, k) => Math.min(Math.abs(d), k - Math.abs(d));
/** Length of a minimum spanning tree with right-angled distances, over the pins and any extra crossing points that help. */
const steiner = (pins) => {
  const tree = (ps) => { const left = ps.slice(1); let s = 0; const inside = [ps[0]]; while (left.length) { let best = [Infinity, 0]; left.forEach((p, i) => inside.forEach((q) => { const d = Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]); if (d < best[0]) best = [d, i]; })); s += best[0]; inside.push(...left.splice(best[1], 1)); } return s; };
  const cross = pins.flatMap((p) => pins.map((q) => [p[0], q[1]])); let best = tree(pins); for (const a of cross) { best = Math.min(best, tree([...pins, a])); for (const b of cross) best = Math.min(best, tree([...pins, a, b])); } return best;
};
/** Bursts needed to move bytes one word at a time under both limits. */
const bursts = (start, bytes, word, most) => { let [n, room] = [0, 0]; for (let a = start; a < start + bytes; a += word) { if (!room || a % 4096 === 0) { n++; room = most; } room--; } return n; };

export const SOC_SECOND = {
  'sk-x-spek': [
    () => subtract(200, 60), () => halve(200, 60), () => { let top = 0; for (let n = 1, z = 1; n <= 65535 * 65535; n *= 2) top = ++z; return top - 1; },
    () => servers(10.79, 3), () => { let [x, z, n] = [1, 0, 0]; while (x + z <= 65535) { [x, z] = [x + z, x]; n++; } let k = 0; while (z) { [x, z] = [z, x % z]; k++; } return k; },
    () => pipe(12, 40) * 500e6,
  ],
  'sk-x-kabel': [
    () => { let mm = 0; while ((mm + 0.001) * 80 + 120 <= 400) mm += 0.001; return mm; }, () => { let n = 0; for (let x = 0; x < 1200; x++) for (let y = 0; y < 1200; y++) if (Math.abs((x + 0.5) / 100 - 6) + Math.abs((y + 0.5) / 100 - 6) <= 3.5) n++; return (100 * n) / 1200 ** 2; },
    () => { let [left, n] = [24 * 80, 0]; while (left > 0) { left -= 280; n++; } return n; }, () => pipe(10, 14),
    () => { let s = 0; for (let k = 1; k < 400; k++) s += (1 + k) * 0.6 * 0.4 ** (k - 1); return 1 / s; }, () => { const leaving = (g) => 4 * exp(0.65 * log(g)); return leaving(2e6) - leaving(4e6) / 2; },
  ],
  'sk-x-petakan': [
    () => Math.min(2 + 2 + 2, 4 + 1), () => Math.min(1.4 + 1.4, 2.1 + 1), () => Math.min(2 + 2 + 2, 4 + 1 + 2), () => { let d = 65.6; for (let i = 32; i < 64; i++) d += (65.6 - 33.6) / 16; return d; },
    () => { let [n, c] = [100, 0]; while (n > 1) { n -= Math.min(5, n - 1); c++; } return c; }, () => { let [n, c] = [64, 0]; while (n > 1) { n = Math.ceil(n / 4); c += n; } return c; },
  ],
  'sk-x-sta': [
    () => (1250 - (70 + 1010 + 45)) * 1e-12, () => from(0, (d) => 70 + 30 < 50 + d + 1) * 1e-12, () => skipped(8, 2)[0], () => skipped(8, 2)[1], () => skipped(8, 4)[1],
    () => { let ways = 1; for (let i = 0; i < 20; i++) ways = ways + ways; return ways; },
  ],
  'sk-x-gerbang': [
    () => range(200).slice(1).reduce((b, m) => (awake(m, 0.02) + 4 / m < awake(b, 0.02) + 4 / b ? m : b), 1), () => 100 * (awake(17, 0.02) + 4 / 17), () => (100 * (4 + 0.02 * 32)) / 32,
    () => 5000 * 2 * 0.5 * 1.5e-15 * 0.8 ** 2 * 2e9, () => (800 - 110 - 180) * 1e-12, () => sum(range(17).map((k) => { let c = 1; for (let i = 0; i < k; i++) c = (c * (16 - i)) / (i + 1); return c * 0.4 ** k * 0.6 ** (16 - k) * (0.97 * 4 + 0.03 * (4 + 64 + 8 * k)); })),
  ],
  'sk-x-transaksi': [
    () => from(0, (x) => pipe(4 + x, 17) > 0.999), () => pipe(6, 17), () => { let t = 17; for (let i = 2; i <= 1000; i++) t++; return t; }, () => orders(3, 4), () => orders(2, 2, 2), () => pipe(3, 8),
  ],
  'sk-x-axi': [
    () => 100 * 8 * pipe(1, 80), () => from(1, (n) => 8 * pipe(n, 80) > 0.999), () => 8 * pipe(4, 80) * 16 * 0.4, () => bursts(3968, 9000, 16, 8), () => from(0, (b) => 2 ** b >= 10),
    () => { let t = 0; for (let i = 0; i < 200; i++) t += 80 * 2.5e-9; return t; },
  ],
  'sk-x-jaringan': [
    () => mean(pairs(grid(10)).map(([p, q]) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]))), () => Math.max(...pairs(grid(10)).map(([p, q]) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]))), () => meshLimit(10), () => 1 / 100,
    () => mean(pairs(grid(10)).map(([p, q]) => wrap(p[0] - q[0], 10) + wrap(p[1] - q[1], 10))), () => { const use = Array(16).fill(0); for (let i = 0; i < 16; i++) for (let d = 1; d < 16; d++) for (let h = 0; h < d; h++) use[(i + h) % 16] += 1 / 15; return 1 / Math.max(...use); },
  ],
  'sk-x-letak': [
    () => { const p = [[0, 0], [4, 1], [2, 6], [5, 3]]; return sum([0, 1].map((k) => { const v = p.map((q) => q[k]).sort((a, b) => a - b); return v.at(-1) - v[0]; })); }, () => steiner([[0, 0], [4, 0], [0, 4], [4, 4]]),
    () => Math.min(...range(2300).map((i) => sum([1, 3, 3, 8, 15, 22].map((x) => Math.abs(x - i / 100))))), () => { let [a, b] = [0, 0]; for (let i = 0; i < 200; i++) { a = (0 + 0 + b) / 3; b = (a + 12) / 2; } return a; },
    () => { let p = [1, 0, 0]; const C = [10, 12, 15]; for (let i = 0; i < 5000; i++) p = p.map((_, j) => sum(p.map((x, k) => (j === k ? x * (1 - sum(C.map((c, l) => (l === k ? 0 : 0.5 * Math.min(1, exp((C[k] - c) / 2))))))  : x * 0.5 * Math.min(1, exp((C[k] - C[j]) / 2)))))); return p[0]; },
    () => { const ends = []; for (const [l, r] of [[1, 4], [2, 7], [3, 5], [5, 9], [6, 8], [8, 11]]) { const k = ends.findIndex((e) => e < l); if (k < 0) ends.push(r); else ends[k] = r; } return ends.length; },
  ],
  'sk-x-akhir': [
    () => 100 * hypot(0.04, ...Array(30).fill(0.09 / 30)), () => 1 + 3 * 0.04 + 3 * hypot(...Array(30).fill(0.09 / 30)), () => 1 + 3 * hypot(0.04, 0.09), () => Math.min(...range(2000).slice(1).map((i) => log(1000) / (i / 200) + i / 400)),
    () => { const n = 2000; let [v, i] = [0, 1]; for (let k = 0; k < n / 2; k++) { i -= 2 / n / 2; v += i * (0.04 / n); i -= 2 / n / 2; } return v; }, () => 100 * (1 - (1 - above(5)) ** 1e5),
  ],
};

export const SOC_AGAIN = {
  'sk-l-spek': ({ a, b }) => subtract(a, b),
  'sk-l-kabel': ({ mm, tau, period, reg }) => from(1, (n) => n * (period - reg) >= mm * tau),
  'sk-l-petakan': ({ k, n }) => { let [left, d] = [n, 0]; while (left > 1) { left = Math.ceil(left / k); d++; } return d; },
  'sk-l-sta': ({ ghz, cq, su, gates, each }) => { let t = cq; for (let i = 0; i < gates; i++) t += each; return 1e-9 / ghz - (t + su) * 1e-12; },
  'sk-l-gerbang': ({ p, m, c }) => 100 * (awake(m, p / 100) + c / m),
  'sk-l-transaksi': ({ slow, fast, extra }) => pipe(fast + extra, slow),
  'sk-l-axi': ({ gbs, ns, bytes }) => from(1, (n) => (n * bytes) / ns >= gbs - 1e-9),
  'sk-l-jaringan': ({ a, b }) => mean(pairs(grid(a, b)).map(([p, q]) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]))),
  'sk-l-letak': ({ pins }) => steiner(pins),
  'sk-l-akhir': ({ g, l, n }) => hypot(g, ...Array(n).fill(l / n)),
};
