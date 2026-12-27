// Second calculations for signal processing in hardware: simulation, search or integration instead of the formula in the solution.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const { PI, atan, cos, hypot, log10, sin, sqrt } = Math;
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const from = (n, ok) => { while (!ok(n)) n++; return n; };
/** Signed bits that hold every value from lo to hi. */
const width = (lo, hi) => from(1, (b) => lo >= -(2 ** (b - 1)) && hi <= 2 ** (b - 1) - 1);
/** Mean and variance of the error when the low d bits go, over all remainders; `add` before cutting. */
const drop = (d, add) => { const e = range(2 ** d).map((r) => Math.floor((r + add) / 2 ** d) - r / 2 ** d); const mean = sum(e) / e.length; return [mean, sum(e.map((x) => (x - mean) ** 2)) / e.length]; };

const HALF = [-3, -9, -11, 4, 45, 105, 164, 201];
const TAPS = [...HALF, ...[...HALF].reverse()];
/** Fewest terms ±2^i that add up to n: search by the number of terms. */
const terms = (n) => { let seen = new Set([0]); for (let k = 0; ; k++) { if (seen.has(n)) return k; const next = new Set(); for (const v of seen) for (let i = 0; i < 11; i++) { next.add(v + 2 ** i); next.add(v - 2 ** i); } seen = next; } };

/** Shortest clock over all ways to place `regs` registers on a ring of blocks. */
const ring = (delays, regs, own) => { let best = Infinity; const n = delays.length; const place = (i, left, at) => { if (i === n) { if (left) return; let worst = 0; const first = at.findIndex((x) => x); let path = 0; for (let k = 0; k < n; k++) { const e = (first + k) % n; if (at[e]) path = 0; path += delays[e]; worst = Math.max(worst, path); } best = Math.min(best, worst + own); return; } for (let k = 0; k <= left; k++) place(i + 1, left - k, [...at, k]); }; place(0, regs, []); return best; };
/** Fewest multipliers so that jobs arriving at `rate` do not pile up at `clock`. */
const workers = (jobs, clock) => from(1, (k) => { let queue = 0; for (let i = 0; i < 1000; i++) queue = Math.max(0, queue + jobs / clock - k); return queue < 1e-6; });

const cordic = (x, y, n) => { for (let i = 0; i < n; i++) { const d = y > 0 ? 1 : -1; [x, y] = [x + (d * y) / 2 ** i, y - (d * x) / 2 ** i]; } return [x, y]; };
const settle = (m, y) => { for (let i = 0; i < 5000; i++) y = Math.round((m * y) / 100); return y; };
const impulse = (a, n = 4000) => { const h = [1]; while (h.length < n) h.push(a * h.at(-1)); return h; };

/** Noise variance of one component after L halving stages. */
const stages = (L) => { let v = 0; for (let i = 0; i < L; i++) v = (v + v) / 4 + 1 / 12; return v; };
const reverse = (k, L) => parseInt(k.toString(2).padStart(L, '0').split('').reverse().join(''), 2);
/** All butterflies of a stage in order: pairs [p, q]. */
const pairs = (L, s) => range(2 ** L).filter((p) => !((p >> s) & 1)).map((p) => [p, p + 2 ** s]);
/** Response of n moving sums of length R at frequency f, in dB, summed term by term. */
const cic = (f, n, R) => 20 * n * log10(hypot(sum(range(R).map((k) => cos(2 * PI * f * k))), sum(range(R).map((k) => sin(2 * PI * f * k)))) / R);
/** Power of the image over power of the tone, from one turn of the badly balanced mixer. */
const image = (gain, phase) => { const n = 360; const part = (s) => { let [re, im] = [0, 0]; for (let k = 0; k < n; k++) { const t = (2 * PI * k) / n; const [i, q] = [cos(t), (1 + gain) * sin(t + phase)]; const [c, d] = [cos(t), -s * sin(t)]; re += i * c - q * d; im += i * d + q * c; } return re * re + im * im; }; return part(-1) / part(1); };
/** P(|t| > z) for a standard normal t, by Simpson. */
const tails = (z) => { const n = 20000; const h = 10 / n; let s = 0; for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * Math.exp(-((z + i * h) ** 2) / 2); return (2 * s * h) / 3 / sqrt(2 * PI); };

const oddEven = (a, rounds) => { a = [...a]; let compared = 0; for (let t = 0; t < rounds; t++) for (let i = t % 2; i + 1 < a.length; i += 2) { compared++; if (a[i] > a[i + 1]) [a[i], a[i + 1]] = [a[i + 1], a[i]]; } return { a, compared, sorted: a.every((v, i) => !i || a[i - 1] <= v) }; };
/** Rounds of a bitonic sorter, counted while it really sorts. */
const bitonic = (n) => { const a = range(n).map((i) => (i * 37 + 11) % n); let rounds = 0; for (let k = 2; k <= n; k *= 2) for (let j = k / 2; j >= 1; j /= 2) { rounds++; for (let i = 0; i < n; i++) if (!(i & j) && (a[i] > a[i + j]) === !(i & k)) [a[i], a[i + j]] = [a[i + j], a[i]]; } return a.every((v, i) => v === i) ? rounds : NaN; };

export const HARD_SECOND = {
  'dh-x-tetap': [
    () => width(-100 * 2048 * 511, 100 * 2048 * 512), () => drop(6, 0)[0], () => { const [m, v] = drop(6, 0); return hypot(m, sqrt(v)); },
    () => { const [m, v] = drop(6, 32); return Math.round(v / m ** 2); },
    () => { const n = 200003; let [s, e] = [0, 0]; for (let k = 0; k < n; k++) { const x = 32768 * sin((2 * PI * 7919 * k) / n + 0.3); s += x * x; e += (Math.round(x) - x) ** 2; } return 10 * log10(s / e); },
  ],
  'dh-x-blok': [
    () => 1e9 / (range(31).reduce((t) => t + 1.2, 3) + 0.5), () => { let [n, t] = [32, 3]; while (n > 1) { n = Math.ceil(n / 2); t += 1.2; } return 1e9 / (t + 0.5); },
    () => 1e9 / (3 + 1.2 + 0.5), () => 1e9 / ring([3, 1.2, 1.2], 2, 0.5), () => workers(48 * 12, 240), () => workers((160 * 96) / 8, 240),
  ],
  'dh-x-fir': [
    () => { let y = 0; for (const h of TAPS) y += h; return 20 * log10(y / 1024); }, () => sum(TAPS.map((h) => Math.min(h * -2048, h * 2047))),
    () => { let worst = 0; for (let k = 0; k <= 200; k++) { const w = (PI * k) / 200; worst = Math.max(worst, sum(range(16).map((i) => Math.abs(cos(w * (i - 7.5))) / 2048))); } return 20 * log10(worst); },
    () => terms(45) - 1, () => sum(HALF.map((h) => terms(h) - 1)) + 8 + 7,
  ],
  'dh-x-iir': [
    () => settle(93, 100), () => sqrt(sum(impulse(0.93).map((h) => h * h)) / 12), () => from(0, (b) => sqrt(sum(impulse(0.93).map((h) => h * h)) / 12) / 2 ** b < 0.05),
    () => { let e = 0; for (let i = 0; i < 2000; i++) e = 0.93 * e - 0.5; return e; }, () => impulse(0.93)[4],
    () => { let y = 0; for (let i = 0; i < 3000; i++) y = 0.93 * y - 2048; return width(y, -y); },
  ],
  'dh-x-cordic': [
    () => hypot(...cordic(3, 4, 12)) / 5, () => sum(range(12).map((i) => Math.asin(1 / sqrt(1 + 4 ** i)))) * (180 / PI),
    () => from(1, (n) => (atan(2 ** -(n - 1)) * 180) / PI < 0.001), () => cordic(300, 400, 12)[0],
    () => from(1, (m) => range(40).slice(m).reduce((p, i) => p * sqrt(1 + 4 ** -i), 1) - 1 < 2 ** -16),
  ],
  'dh-x-kupu': [
    () => { let n = 0; for (let s = 0; s < 10; s++) for (let j = 0; j < 512; j++) { const k = (j % 2 ** s) * 2 ** (9 - s); if (k % 256) n++; } return n; }, () => stages(10),
    () => 10 * log10((2 * 15000 ** 2) / 3 / 1024 / (2 * stages(10))), () => 10 * log10((2 * 15000 ** 2) / 3 / 1024 ** 2 / (1 / 6)), () => 20 * log10(15000) - 10 * log10(2 * stages(10)),
    () => { let top = 0; for (let k = 0; k < 7200; k++) { const t = (2 * PI * k) / 7200; for (const [x, y] of [[1, 1], [1, 0.5], [1, 0]]) top = Math.max(top, (15000 * (1 + x * cos(t) - y * sin(t))) / 2); } return top; },
  ],
  'dh-x-memori': [
    () => sum(range(12).map((s) => pairs(12, s).length)) / 250e6, () => sum(range(12).map((s) => pairs(12, s).length + 9)), () => from(1, (b) => (sum(range(12).map((s) => pairs(12, s).length)) / b) * 4 <= (4096 / 100) * 1000),
    () => pairs(12, 5)[100][1], () => { const [p] = pairs(12, 5)[100]; return (p % 32) * (4096 / 64); }, () => range(4096).filter((k) => reverse(k, 12) > k).length,
  ],
  'dh-x-pipa': [
    () => sum(range(12).map((s) => 2048 / 2 ** s + 1)), () => range(12).filter((s) => { const n = 4096 / 2 ** s; return range(n / 2).some((i) => (4 * i) % n); }).length,
    () => { let [count, n] = [0, 4096]; while (n > 1) { n /= 4; if (n > 1) count++; } return count; },
    () => Math.max(...range(4096).map((k) => reverse(k, 12) - k)),
    () => { let bits = 0; let w = 12; for (let D = 2048; D >= 1; D /= 2) { w++; bits += 2 * w * D; } return bits; }, () => (4096 / (4096 / 4)) * 50e6,
  ],
  'dh-x-radio': [
    () => { const lo = -(2 ** 13) * 32 ** 4; return width(lo, -lo - 1); }, () => { const want = 10.7e6; let [a, b] = [0, 2 ** 32]; while (b - a > 1) { const m = (a + b) / 2; if ((m * 61.44e6) / 2 ** 32 <= want) a = Math.floor(m); else b = Math.ceil(m); } return want - (a * 61.44e6) / 2 ** 32 < (b * 61.44e6) / 2 ** 32 - want ? a : b; },
    () => cic(0.1 / 61.44, 4, 32), () => cic(1.82 / 61.44, 4, 32), () => from(1, (b) => 6.02 * b >= 96), () => 10 * log10(image(0.005, PI / 360)),
  ],
  'dh-x-uji': [
    () => { let e = 0; for (let n = 1024; n > 1; n /= 2) { e += sqrt(0.5); if (n > 4) e += sqrt(0.5); } return e; }, () => 0.05 / sqrt(0.4 ** 2 / 4096),
    () => from(39000, (n) => 0.01 / (0.4 / sqrt(n)) >= 5), () => { const [[m, v], [a, b]] = [drop(12, 0), drop(12, 2048)]; return 10 * log10((v + m * m) / (b + a * a)); },
    () => 64000 * tails(4), () => { let [n, miss] = [0, 1]; const step = (1 - 1e-6) ** 1000; while (miss > 0.01) { miss *= step; n += 1000; } return n; },
  ],
  'dh-x-register': [
    () => { let [used, n] = [0, 0]; while (used + 11 <= 2000) { used += 11; n++; } return n; }, () => 700 + (300 ^ 1023), () => { let [n, r] = [100, 0]; while (n > 1) { n = Math.ceil(n / 2); r++; } return r; },
    () => { const x = oddEven(range(100).reverse(), 100); return x.sorted ? x.compared : NaN; },
    () => from(1, (r) => range(256).every((m) => oddEven(range(8).map((i) => (m >> i) & 1), r).sorted)), () => range(100).filter((k) => 60 + 100 * k <= 4000).at(-1), () => bitonic(128),
  ],
};

export const HARD_AGAIN = {
  'dh-l-tetap': ({ b, sum: s }) => width(-(2 ** (b - 1)) * s, 2 ** (b - 1) * s),
  'dh-l-blok': ({ taps, rate, clock }) => workers((taps / 2) * rate, clock),
  'dh-l-fir': ({ c }) => terms(c) - 1,
  'dh-l-iir': ({ m, start }) => settle(m, start),
  'dh-l-cordic': ({ x, y, n }) => hypot(...cordic(x, y, n)),
  'dh-l-kupu': ({ L, top }) => 10 * log10((2 * top * top) / 3 / 2 ** L / (2 * stages(L))),
  'dh-l-memori': ({ L, s, j }) => pairs(L, s)[j][1],
  'dh-l-pipa': ({ L, regs, k }) => sum(range(L).map((s) => 2 ** s + regs)) + reverse(k, L),
  'dh-l-radio': ({ n, R, m }) => cic(m / 100 / R, n, R),
  'dh-l-uji': ({ sigma, bias, t }) => { let [lo, hi] = [0, 1e7]; for (let i = 0; i < 80; i++) { const n = (lo + hi) / 2; if (bias / (sigma / sqrt(n)) < t) lo = n; else hi = n; } return hi; },
};
