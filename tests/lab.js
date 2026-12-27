// Second calculations for the digital systems lab: simulation, counting or integration instead of the formula in the solution.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const ones = (x) => { let c = 0; for (let v = x; v; v >>>= 1) c += v & 1; return c; };
/** Smallest x in [lo, hi] with ok(x), for a condition that stays true. */
const first = (ok, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (ok(m)) hi = m; else lo = m; } return hi; };
const from = (n, ok) => { while (!ok(n)) n++; return n; };
/** Merge k signals into one until a single one is left. */
const merges = (n, k) => { let c = 0; while (n > 1) { n = Math.max(1, n - k + 1); c++; } return c; };

/** x·s modulo a polynomial given with its leading term. */
const times = (s, p, n) => { const t = s << 1; return t >> n ? t ^ p : t; };
const period = (p, n, start = 1) => { let s = start; let c = 0; do { s = times(s, p, n); c++; } while (s !== start); return c; };
const xor = (d) => { const rule = ones(d) > 4 || (ones(d) === 4 && !(d & 1)); const m = [d & 1]; for (let i = 1; i < 8; i++) m.push(m[i - 1] ^ ((d >> i) & 1) ^ (rule ? 1 : 0)); return m; };
const changes = (d) => { const m = xor(d); return range(7).filter((i) => m[i] !== m[i + 1]).length; };
const lamps = (n) => { const s = Array(n).fill(1); let c = 0; do { if (s[(c - 1 + n) % n]) s[c % n] ^= 1; c++; } while (s.includes(0)); return c; };

/** The IOI circuit, built gate by gate: { gates, inputs, answer(two pixels) }. */
const eye = (H, W, K) => {
  let [gates, inputs] = [0, 0]; const net = [];
  const gate = (op, xs) => { gates++; inputs += xs.length; net.push([op, xs]); return H * W + net.length - 1; };
  const within = (diagonals, k) => { const n = diagonals.length; const wins = range(n - k).map((i) => { const w = diagonals.slice(i, i + k + 1); return gate('and', [gate('or', w.map((d) => d[0])), gate('not', [gate('xor', w.map((d) => d[1]))])]); }); return gate('or', wins); };
  const lines = (f, n) => range(n).map((d) => { const xs = range(H * W).filter((i) => f(Math.floor(i / W), i % W) === d); return [gate('or', xs), gate('xor', xs)]; });
  const [u, v] = [lines((r, c) => r + c, H + W - 1), lines((r, c) => r - c + W - 1, H + W - 1)];
  const near = (k) => gate('and', [within(u, k), within(v, k)]);
  const a = near(K); const partial = gates; const out = gate('and', [a, gate('not', [near(K - 1)])]);
  const answer = (p, q) => { const val = new Uint8Array(H * W + net.length); val[p] = val[q] = 1; net.forEach(([op, xs], i) => { const s = xs.reduce((t, x) => t + val[x], 0); val[H * W + i] = op === 'or' ? +(s > 0) : op === 'and' ? +(s === xs.length) : op === 'not' ? 1 - s : s & 1; }); return val[out]; };
  return { gates, inputs, partial, answer };
};
const small = () => { const [H, W] = [5, 6]; for (const K of [1, 2, 3, 5]) { const c = eye(H, W, K); for (let p = 0; p < H * W; p++) for (let q = p + 1; q < H * W; q++) { const d = Math.abs(Math.floor(p / W) - Math.floor(q / W)) + Math.abs((p % W) - (q % W)); if (c.answer(p, q) !== +(d === K)) return false; } } return true; };
let big; const eye200 = () => { if (!big) big = small() ? eye(200, 200, 100) : { gates: NaN, inputs: NaN, partial: NaN }; return big; };

/** Average changes on nine wires (8 data and the flag), walking over all pairs of bus state and next word. */
const inversion = () => { let s = 0; for (let bus = 0; bus < 512; bus += 73) for (let d = 0; d < 256; d++) s += Math.min(ones(bus ^ d), ones(bus ^ (d ^ 511))); return s / 256 / Math.ceil(512 / 73); };
/** Requests one after another on the data wires. */
const queue = (hits, misses, burst, miss) => ((hits + misses) * burst) / (range(hits + misses).reduce((t, i) => t + (i < hits ? burst : miss), 0));
/** Fullest the FIFO gets while `n` pixels arrive at rate w and leave at rate r, in small time steps. */
const pile = (n, w, r) => { let [t, level, top, came] = [0, 0, 0, 0]; const dt = 1 / (w * 50); while (came < n) { came += w * dt; level = Math.max(0, level + (w - r) * dt); top = Math.max(top, level); t += dt; } return top; };
const spread = (w) => Math.sqrt(w.flatMap((a) => w.map((b) => (a * b) ** 2)).reduce((x, y) => x + y));
const BINOMIAL = [1, 4, 6, 4, 1].map((x) => x / 16);

export const LAB_SECOND = {
  'lb-x-papan': [
    () => merges(40, 6), () => from(1, (k) => 6 ** k >= 40),
    () => 1e9 / range(32).reduce((t) => t + 0.126, 0.54 + 1.2 + 0.45 + 0.6 + 0.47),
    () => range(64).filter((n) => 0.54 + 1.2 + 0.45 + 0.126 * n + 0.6 + 0.47 <= 5).at(-1),
    () => 1e9 / (0.54 + 1.2 + 0.45 + 16 * 0.126 + 0.6 + 0.45 + 1.2 + 0.47),
    () => { let cols = [63]; let c = 0; for (let i = 0; i < cols.length; i++) while (cols[i] > 1) { const used = cols[i] >= 3 ? 3 : 2; cols[i] -= used - 1; cols[i + 1] = (cols[i + 1] || 0) + 1; c++; } return c; },
    () => range(65536).filter((t) => range(4).every((i) => range(16).some((x) => ((t >> x) ^ (t >> (x ^ (1 << i)))) & 1))).length,
  ],
  'lb-x-bus': [
    () => 1e9 / first((T) => 4 + 1.5 + 10 + 1.5 + 2 <= T / 2, 1, 1000), () => 1 / (18 * 50e-9),
    () => [1, 9, 9, 1, 9, ...Array(6).fill(9), 1].reduce((a, b) => a + b) * 2.5e-6,
    () => range(50).filter((n) => { const tau = 2200 * (60 + 10 * n) * 1e-12; return -tau * Math.log(1 - 0.7) + tau * Math.log(1 - 0.3) <= 300e-9; }).at(-1),
    () => 0.4 * (3.3 / 2200) * 3.3,
    () => { let [s, n] = [0, 0]; for (let a = 0; a < 128; a++) for (let b = 0; b < 128; b++) if (a !== b) { s += Math.clz32(a ^ b) - 24; n++; } return s / n; },
  ],
  'lb-x-antre': [
    () => 100 * queue(300, 100, 4, 28), () => 100 * first((h) => 4 / (h * 4 + (1 - h) * 28) >= 0.8, 0, 1), () => from(1, (n) => n * 4 >= 46),
    () => { const t = [0]; while (t.length < 4000) t.push(Math.max(t.at(-1) + 4, t.length >= 4 ? t[t.length - 4] + 30 : 0)); return (t.length * 64) / t.at(-1); },
    () => from(1, (n) => 4 * n * 4 >= 30), () => from(1, (n) => (n * 64) / 80 >= 14),
  ],
  'lb-x-baterai': [
    () => 32 * 0.25 * 10e-12 * 1.8 ** 2 * 1e8, () => 4 * inversion() * 0.5 * 10e-12 * 1.8 ** 2 * 1e8,
    () => 4 * Math.max(...range(512).map((x) => Math.min(ones(x), 9 - ones(x)))),
    () => { const each = 12e-3 * 4e-3 + 3e-6 * 9.996; return ((0.225 * 3600 * 3) / each) * (10 / 31536000); },
    () => first((V) => 2e7 / ((300e6 * (V - 0.4)) / 0.8) <= 0.1, 0.41, 1.2),
    () => { const V = first((v) => 2e7 / ((300e6 * (v - 0.4)) / 0.8) <= 0.1, 0.41, 1.2); return 100 - (100 * V * V) / 1.44; },
  ],
  'lb-x-geser': [
    () => period(0b1001001, 6), () => { const p = 0b110001; return Math.max(...range(31).map((s) => period(p, 5, s + 1))); },
    () => range(256).filter((t) => (t & 1) && period(256 + t, 8) === 255).length,
    () => { let s = 1; for (let i = 0; i < 1000; i++) s = times(s, 0b10011, 4); return s; },
    () => 64 / 5, () => { let [n, left] = [0, 1]; while (left > 0.01) { left *= 1019 / 1024; n++; } return n; },
  ],
  'lb-x-layar': [
    () => 1 / (1056 * 25e-9 * 628), () => range(28).reduce((t) => t + 1056 * 25e-9, 0), () => changes(0b10110100), () => range(256).filter((d) => changes(d) === 3).length,
    () => (480000 / (1056 * 628 * 25e-9)) * 1e-6, () => from(1, (n) => (n * 120e6) / 48 >= 40e6),
  ],
  'lb-x-tepi': [
    () => { let n = 0; for (let i = 0; i < 6 * 1920 + 6; i++) n += 8; return n; }, () => 6 * from(1, (n) => n * 512 >= 1920), () => 12 * spread(BINOMIAL),
    () => { const y = range(4).map((n) => range(5).reduce((s, k) => s + BINOMIAL[k] * Math.cos((Math.PI / 2) * (n + k)), 0)); return Math.hypot(y[0], y[1]); },
    () => { const at = (r, c) => 3 * c + 4 * r; const S = [[1, 0, -1], [2, 0, -2], [1, 0, -1]]; let [x, y] = [0, 0]; S.forEach((row, i) => row.forEach((w, j) => { x += w * at(i, j); y += w * at(j, i); })); return Math.hypot(x, y); },
    () => from(1, (b) => 2 ** b - 1 >= 255 * 32 * 32),
  ],
  'lb-x-kamera': [
    () => 1 / (750 * 3300 / 48e6), () => pile(1280, 24, 21), () => 24 / (1650 / 1280), () => (2000 * 719) / (48e6 / 3300),
    () => { const T = (3300 * 750) / 48e6; const n = 60000; return n / Math.floor(n / 60 / T); },
    () => { const p = 1e-6; let [good, alive] = [0, 1]; const n = 720 * 2560; for (let i = 0; i < n; i++) { alive *= 1 - p; good += alive; } return 100 * (1 - good / n); },
  ],
  'lb-x-visi': [
    () => { let n = 0; for (let p = 0; p < 36; p++) for (let q = p + 1; q < 36; q++) n += +(Math.abs(Math.floor(p / 6) - Math.floor(q / 6)) + Math.abs((p % 6) - (q % 6)) === 3); return n; },
    () => range(40000).filter((i) => (Math.floor(i / 200) + (i % 200)) % 2).length, () => new Set(range(40000).map((i) => Math.floor(i / 200) + (i % 200))).size,
    () => eye200().partial, () => eye200().gates, () => eye200().inputs,
  ],
  'lb-x-lampu': [4, 8, 9, 7, 32].map((n) => () => lamps(n)),
};

export const LAB_AGAIN = {
  'lb-l-lut': ({ n, k }) => merges(n, k),
  'lb-l-spi': ({ out, board, chip, setup }) => 1e9 / first((T) => out + board + chip + board + setup <= T / 2, 1, 1000),
  'lb-l-dram': ({ h, burst, miss }) => 100 * queue(h, 100 - h, burst, miss),
  'lb-l-tidur': ({ mah, awake, asleep, ms, every }) => { const day = (86400 / every) * ((awake * ms) / 1000 + (asleep / 1000) * (every - ms / 1000)); return (mah * 3600) / day; },
  // multiply the polynomials first, reduce once at the end
  'lb-l-lfsr': ({ n, taps, start, steps }) => { let v = start << steps; for (let i = n + steps; i >= n; i--) if ((v >> i) & 1) v ^= ((1 << n) | taps) << (i - n); return v; },
  'lb-l-tmds': ({ d }) => changes(d),
  'lb-l-baris': ({ K, W, b }) => { const [r, c] = [20, 50]; return b * (r * W + c - ((r - K + 1) * W + c - K + 1)); },
  'lb-l-fifo': ({ W, w, r }) => pile(W, w, r),
};
