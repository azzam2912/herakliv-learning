// Second calculations for the digital IC design exams and practice problems, used by electronics.test.js: currents balanced and
// stepped, sizes relaxed until nothing improves, circuits enumerated, clock schedules found by relaxation.
import { area, peak, root, slope, until } from './devices.js';
import { repeat } from './fab.js';

const { PI, abs, ceil, exp, floor, log, max, min, sqrt } = Math;
const YEAR = 3.156e7;

/** Square-law current of a transistor of strength k. */
const mos = (k, u, v) => (u <= 0 ? 0 : v < u ? k * (u * v - (v * v) / 2) : (k * u * u) / 2);
/** Output of an inverter for an input, from the balance of currents (a hair of output conductance keeps it unique). */
const inverter = (V, vt, kn, kp) => (vi) => root((o) => mos(kn, vi - vt, o) * (1 + 1e-9 * o) - mos(kp, V - vi - vt, V - o) * (1 + 1e-9 * (V - o)), 0, V);
const threshold = (V, vt, q) => root((v) => mos(1, v - vt, v) - mos(q, V - v - vt, V - v), vt, V - vt);
const knee = (V, vt) => { const f = inverter(V, vt, 1, 1); return root((v) => -slope(f, v, 1e-5) - 1, vt + 1e-3, V / 2 - 1e-3); };
/** Least total delay of stages with efforts g and own delays p between a fixed input and a fixed load, by relaxing each size. */
const path = (gates, load, branch = 1) => {
  const c = gates.map((_, i) => load ** (i / gates.length)); c.push(load); const b = gates.map((_, i) => (i === 0 ? branch : 1));
  for (let k = 0; k < 4000; k++) for (let i = 1; i < gates.length; i++) c[i] = sqrt((gates[i][0] * b[i] * c[i + 1] * c[i - 1]) / (gates[i - 1][0] * b[i - 1]));
  return { sizes: c, delay: gates.reduce((a, [g, p], i) => a + (g * b[i] * c[i + 1]) / c[i] + p, 0) };
};
const chain = (N, F, p = 1) => path(Array.from({ length: N }, () => [1, p]), F).delay;
const bits = (n) => Array.from({ length: 2 ** n }, (_, v) => Array.from({ length: n }, (_, i) => (v >> i) & 1));
/** Chance that a gate's output goes from 0 to 1 between two independent random inputs. */
const activity = (f, n, a) => { let [zero, one] = [0, 0]; for (const x of bits(n)) { const w = x.reduce((s, b) => s * (b ? a : 1 - a), 1); if (f(x)) one += w; else zero += w; } return zero * one; };
/** Area under a ladder's discharge from the far end, stepped implicitly; r per section, c per node, starting full. */
const ladder = (r, c) => {
  const n = c.length; let v = c.map(() => 1); let sum = 0; const h = 0.05 * r.reduce((a, b) => a + b, 0) * c.reduce((a, b) => a + b, 0);
  for (let k = 0; k < 3000; k++) {
    const [p, q] = [[], []];
    for (let i = 0; i < n; i++) { const down = 1 / r[i]; const upward = i < n - 1 ? 1 / r[i + 1] : 0; const d = c[i] / h + down + upward - (i ? p[i - 1] * down : 0); p.push(upward / d); q.push(((c[i] / h) * v[i] + (i ? q[i - 1] * down : 0)) / d); }
    v = [...q]; for (let i = n - 2; i >= 0; i--) v[i] += p[i] * v[i + 1]; sum += v[n - 1] * h;
  }
  return sum;
};
const nand = (n, load) => ladder(Array.from({ length: n }, () => 1 / n), Array.from({ length: n }, (_, i) => (i < n - 1 ? n : 3 * n + load)));
/** Drop of a charged node that shares with an empty one through an NMOS, moved in small packets of charge. */
const share = (cl, ca, V, vt) => { let [a, b] = [V, 0]; const q = 1e-5 * min(cl, ca) * V; while (b < V - vt && a > b) { a -= q / cl; b += q / ca; } return V - a; };
/** Energy per operation below threshold per NCV², from the time and the leakage of a path of L gates. */
const energy = (a, L, nU) => (V) => { const I = (v) => exp(v / nU); const time = (L * V) / I(V); return a * V * V + V * I(0) * time; };
const best = (f, a, b) => peak((x) => -f(x), a, b)[0];

const kogge = (n) => { let c = 0; for (let d = 1; d < n; d *= 2) for (let i = d; i < n; i++) c++; return c; };
const brent = (n) => { let [c, levels] = [0, 0]; let d = 1; for (; d < n; d *= 2) { levels++; for (let i = 2 * d - 1; i < n; i += 2 * d) c++; } for (d /= 2; d >= 1; d /= 2) { let row = 0; for (let i = 3 * d - 1; i < n; i += 2 * d) row++; if (row) levels++; c += row; } return [c, levels]; };
/** Levels of full adders until two rows are left. */
const reduce = (rows) => { let k = 0; while (rows > 2) { let left = rows; let made = 0; while (left >= 3) { left -= 3; made += 2; } rows = made + left; k++; } return k; };
const doublings = (n) => { let k = 0; for (let w = 1; w < n; w *= 2) k++; return k; };

/** Least period of a ring of two-phase latches: arrivals are followed for many laps, and must stay in the open half. */
const borrow = (d, su) => root((P) => { let a = 0; for (let k = 0; k < 400; k++) { a = max(a, 0) + d[k % d.length] - P / 2; if (a > P / 2 - su + 1e-9) return -1; } return 1; }, 1, 1e4);
/** Least period with free clock offsets: Bellman-Ford must settle. */
const schedule = (edges, n) => {
  const settle = (P) => { const x = Array(n).fill(0); for (let k = 0; k < 400; k++) { let moved = false; for (const [i, j, d] of edges) if (x[i] + d - P > x[j] + 1e-9) { x[j] = x[i] + d - P; moved = true; } if (!moved) return x; } return null; };
  const P = root((p) => (settle(p) ? 1 : -1), 1, 1e4); return [P, settle(P + 1e-6)];
};
/** Seconds between failures: chance of an undecided loop, from the arrival times that end below the level after the wait. */
const mtbf = (tau, T0, fc, fd, wait) => { let window = T0 / 2; const n = 2000; for (let i = 0; i < n; i++) window *= (1 - wait / tau / n / 2) / (1 + wait / tau / n / 2); return 1 / (2 * window * fc * fd); };
const flop = (t0, s0, tau) => (s) => t0 - tau * log(1 - exp(-(s - s0) / tau));
/** Node that holds a 0 while its cell is read, and the 1 while it is written. */
const read = (u, b) => root((v) => mos(b, u, v) - mos(1, u - v, 9), 0, u);
const write = (u, g) => root((v) => mos(1, u, v) - mos(g, u, 9), 0, u);
const tail = (z) => area((x) => exp((-x * x) / 2), z, z + 10, 40000) / sqrt(2 * PI);
const slower = (N, V, vt, a) => root((v) => (N * V) / (V - vt) ** a - v / (v - vt) ** a, vt + 1e-4, V);
/** Fewest vectors that catch all stuck-at faults of ab + cd, and how many catch one of them. */
const sop = (() => {
  const run = (x, w, s) => { const [a, b, c, d] = x.map((v, i) => (w === i ? s : v)); const p = w === 4 ? s : a & b; const q = w === 5 ? s : c & d; return w === 6 ? s : p | q; };
  const faults = [0, 1, 2, 3, 4, 5, 6].flatMap((w) => [[w, 0], [w, 1]]); const all = bits(4); const caught = all.map((x) => faults.reduce((m, [w, s], i) => m | (run(x, w, s) !== run(x) ? 1 << i : 0), 0));
  const full = (1 << faults.length) - 1; const pickMore = (k, from, mask) => mask === full || (k > 0 && caught.some((m, i) => i >= from && pickMore(k - 1, i + 1, mask | m)));
  let least = 1; while (!pickMore(least, 0, 0)) least++; return { least, first: caught.filter((m) => m & 1).length };
})();
const uncaught = (p, n) => { let left = 1; for (let i = 0; i < n; i++) left -= left * p; return left; };

export const exams = {
  'ic-x-inverter': [
    () => threshold(1.2, 0.35, 1 / 3), () => root((q) => threshold(1.2, 0.35, q) - 0.65, 0.1, 20), () => knee(1.2, 0.35),
    () => { const v = knee(1.2, 0.35); return v - inverter(1.2, 0.35, 1, 1)(1.2 - v); }, () => { const f = inverter(1.2, 0.35, 300, 300); return peak((v) => mos(300, v - 0.35, f(v)), 0.4, 0.8)[1]; },
    () => { const U = 25.85; const out = (V) => (vi) => root((o) => vi / (1.3 * U) + log(1 - exp(-o / U)) - (V - vi) / (1.3 * U) - log(1 - exp(-(V - o) / U)), 1e-6, V - 1e-6); return root((V) => -slope(out(V), V / 2, 1e-3) - 3, 20, 300); },
  ],
  'ic-x-tunda': [
    () => { let n = 1; while (chain(n + 1, 2000) < chain(n, 2000)) n++; return n; }, () => 4 * chain(6, 2000), () => 4 * chain(4, 2000),
    () => { const sum = (n) => path(Array.from({ length: n }, () => [1, 1]), 2000).sizes.slice(0, n).reduce((a, b) => a + b, 0); return sum(6) / sum(4); },
    () => { let [t, edges, level] = [0, 0, 0]; for (let i = 0; edges < 2; i = (i + 1) % 31) { t += 4 * 2; level ^= 1; if (i === 30) edges++; } return 1e3 / t; }, () => until(() => (0.75 - 0.32) ** 1.3, 0, 0.75, 1e-4),
  ],
  'ic-x-daya': (() => {
    const f = energy(0.08, 40, 0.03619); const V = () => best(f, 0.12, 0.6);
    return [() => { let e = 0; for (let g = 0; g < 50000; g++) e += 0.08 * 2e-15 * 0.9 * 0.9; return e * 5e8 * 1e3; }, () => 1e3 * V(), () => 100 * (1 - (0.08 * V() ** 2) / f(V())), () => 50000 * 2e-15 * f(V()) * 1e12,
      () => activity((x) => !x.some(Boolean), 3, 0.3), () => { const g = inverter(1.1, 0.3, 150e-6, 150e-6); return 2 * 1.1 * 1e15 * area((t) => { const v = (1.1 * t) / 80e-12; return mos(150e-6, v - 0.3, g(v)); }, 0, 80e-12, 2000); }];
  })(),
  'ic-x-statis': [
    () => 1.2 * nand(5, 0), () => 1.2 * nand(5, 18), () => 1.2 * ladder([1 / 3, 1 / 3, 1 / 3], [6, 6, 9]),
    () => { let [a, b, c, sum] = [1, 1, 1, 0]; const h = 0.002; for (let t = 0; t < 400; t += h) { const [ib, ic] = [(b - a) / 1, (c - a) / 4]; sum += c * h; a += (h * (ib + ic - a / 2)) / 3; b -= (h * ib) / 5; c -= (h * ic) / 2; } return sum; },
    () => 1e3 * root((v) => mos(5, 0.8, v) - mos(1, 0.8, 1.1 - v), 0, 0.8), () => root((q) => mos(q, 0.8, 0.05) - mos(1, 0.8, 1.05), 1, 50),
  ],
  'ic-x-pass': (() => {
    const run = (n, m) => { let t = 0; for (let i = 1; i <= n; i++) t += 1.5 * (((i - 1) % m) + 1) + (m < n && i % m === 0 ? 18 : 0); return t; };
    return [() => run(32, 32), () => best((m) => (32 / m) * ((m * (m + 1) * 1.5) / 2 + 18), 1, 20), () => run(32, 4), () => until((v) => (250e-6 / 2 / 12e-15) * (0.6 - v) ** 2, 0, 0.5, 1e-14) * 1e12,
      () => { let v = 0; for (let i = 0; i < 200; i++) v = 0.9 - 0.3 - 0.25 * (sqrt(0.85 + v) - sqrt(0.85)); return v; }, () => { const tree = (n) => (n === 0 ? 0 : 1 + 2 * tree(n - 1)); return tree(6); }];
  })(),
  'ic-x-dinamis': [
    () => 1e3 * share(12, 4, 0.9, 0.3), () => 1e3 * share(12, 9, 0.9, 0.3), () => root((c) => share(12, c, 0.9, 0.3) - 0.4, 5, 20), () => until(() => 40e-9 / 12e-15, 0, 0.4, 1e-11) * 1e9,
    () => { const stay = activity(() => 0, 6, 0.5) + bits(6).filter((x) => x.some(Boolean)).length / 64; return stay / activity((x) => x.some(Boolean), 6, 0.5); }, () => root((v) => 12 * v - 1.5 * (900 - v), 0, 900),
  ],
  'ic-x-usaha': (() => {
    const gates = [[5 / 3, 3], [1, 1], [5 / 3, 2], [1, 1]]; const p = () => path(gates, 90, 3);
    return [() => { const { sizes: c } = p(); return gates.reduce((a, [g], i) => (a * g * c[i + 1] * (i ? 1 : 3)) / c[i], 1); }, () => p().delay, () => p().sizes[3], () => p().sizes[2], () => path([...gates, [1, 1], [1, 1]], 90, 3).delay,
      () => best((w) => ((1 + w) * (1 + 2.5 / w)) / 2, 0.2, 8)];
  })(),
  'ic-x-jumlah': [
    () => doublings(128) * 14 + 24, () => brent(128)[1] * 14 + 24, () => kogge(128) - brent(128)[0],
    () => { let worst = 0; for (let born = 0; born < 128; born++) for (const dies of [127]) { const [a, b] = [floor(born / 8), floor(dies / 8)]; worst = max(worst, a === b ? dies - born + 1 : 8 - (born % 8) + (b - a - 1) + (dies % 8) + 1); } return worst * 12 + 24; },
    () => { let hit = 0; for (const x of bits(12)) if (x[0] & x[1]) { let ok = 1; for (let i = 1; i < 6; i++) ok &= x[2 * i] ^ x[2 * i + 1]; hit += ok; } return hit / 4096; },
    () => { let s = 0; for (let k = 1; k < 200; k++) s += min(1, 128 * 0.25 * 0.5 ** (k - 1)); return s; },
  ],
  'ic-x-kali': (() => {
    const cut = (k) => max(30 + 25 * k, 25 * (7 - k) + 130) + 45;
    return [() => reduce(48) * 25 + 130, () => 30 + reduce(24) * 25 + 130, () => { let n = 48 * 48; let c = 0; while (n > 4 * 48) { n--; c++; } return c; },
      () => { const y = 0b10110110 - 256; let v = y; let d; for (let i = 0; i <= 2; i++) { const m = ((v % 4) + 4) % 4; d = m === 3 ? -1 : m; const low = ((y >> (2 * i - 1)) & 1) * (i ? 1 : 0); d = ((y >> (2 * i)) & 1) + low - 2 * ((y >> (2 * i + 1)) & 1); v = floor(v / 4); } return d; },
      () => cut(7), () => min(...[0, 1, 2, 3, 4, 5, 6, 7].map(cut))];
  })(),
  'ic-x-register': (() => {
    const f = flop(35, 6, 9); const s = () => best((x) => x + f(x), 6.01, 60); const dq = () => s() + f(s());
    return [s, dq, () => root((x) => f(x) - 38.5, 6.01, 60), () => max(420, 260) + dq(), () => borrow([235, 235, 155, 155], 15), () => root((b) => 22 + 6 + b - 12 - 35, 0, 100)];
  })(),
  'ic-x-meta': (() => {
    const m = (tau, wait, fs = 1e-12) => mtbf(tau * fs, 25e-12, 2.5e9, 1e8, wait * fs);
    return [() => m(12, 340) / 86400, () => m(12, 680) / YEAR / 1e3, () => m(12, 340) / m(12, 280), () => { const gm = (V) => slope((v) => mos(1, v - 0.32, V), V / 2, 1e-6); return (12 * gm(1.1)) / gm(0.8); }, () => 1e3 * m(34.5, 340),
      () => { const g = (n) => n ^ (n >> 1); let d = g(15) ^ g(0); let c = 0; while (d) { c += d & 1; d >>= 1; } return c; }];
  })(),
  'ic-x-kawat': (() => {
    const lag = (l, s) => (1.38 * 450) / l + 0.38 * 0.33 * l + 0.69 * ((450 * 0.22) / s + 1.5 * s); // fs per µm, s = size times C0 in fF
    const L = () => best((l) => lag(l, 8), 5, 500); const S = () => best((s) => lag(70, s), 0.5, 100);
    return [() => 0.38 * 2 * area((x) => 1.5 * x * 0.22e-15, 0, 8000) * 1e9, () => repeat(1.5, 0.22, 0.45)[0], () => repeat(1.5, 0.22, 0.45)[1] * 8000, () => 8 * (0.22 + (2 * S()) / L()), () => { const c = (d) => 0.06 + 0.08 * d.reduce((a, v) => a + abs(1 - v), 0); return c([-1, -1]) / c([1, 1]); },
      () => 100 * (lag(1.4 * L(), 0.6 * S()) / lag(L(), S()) - 1)];
  })(),
  'ic-x-clock': (() => {
    const ring = [[0, 1, 340], [1, 2, 250], [2, 0, 280]];
    return [() => max(...ring.map((e) => e[2] + 16)), () => schedule(ring.map(([i, j, d]) => [i, j, d + 16]), 3)[0], () => { const x = schedule(ring, 3)[1]; return x[1] - x[0]; }, () => { let v = 0; for (let i = 0; i < 6; i++) v += 2 * 2.5 * 2.5; return sqrt(v); },
      () => [[0.4, 1], [0.6, 0.3]].reduce((a, [part, on]) => a + 1.4 * part * on * 0.85 * 0.85 * 3.2, 0), () => root((l) => 2 * PI * 3.2e9 * l * 1e-12 - 1 / (2 * PI * 3.2e9 * 1.4e-9), 0, 100)];
  })(),
  'ic-x-memori': [
    () => 1e3 * read(0.58, 1.8), () => root((b) => 0.15 - read(0.58, b), 0.1, 20), () => 1e3 * write(0.58, 0.5), () => tail(5.5) * 67108864, () => until(() => 16e-6 / 80e-15, 0, 0.12, 1e-13) * 1e12,
    () => { let r = 0; while (2 ** r < 128 + r + 1) r++; return r + 1; },
  ],
  'ic-x-hemat': (() => {
    const e = (s) => (30 + 80 * s ** 3) / s; const V = () => slower(2, 0.9, 0.3, 1.4);
    return [V, () => 2 * 1.12 * 80 * 0.5 * (V() / 0.9) ** 2, () => best(e, 0.05, 1), () => (100 * e(best(e, 0.05, 1))) / e(1), () => root((t) => 30e-3 * t * 1e-9 - 9e-9, 0, 1e4), () => { const w = root((x) => x + 0.5 * (1 - x) - 0.7, 0, 1); return 100 * ((w + (1 - w) * 0.125) / 0.7 ** 3 - 1); }];
  })(),
  'ic-x-uji': [
    () => { let t = 0; for (let v = 0; v < 8000; v++) t += 600000 / 400 / 80e6; return 1e3 * t; }, () => sop.first, () => sop.least, () => 100 * uncaught(1 / 2000, 8000),
    () => { const m = root((x) => exp(-x) - 0.8, 0, 3); return 1e6 * (1 - exp(-0.03 * m)); }, () => 1e6 * uncaught(0.5, 16),
  ],
};
exams['ic-x-tunda'][5] = () => { const time = (V) => V / (V - 0.32) ** 1.3; return time(0.75) / time(1); };

export const practice = {
  'ic-cari-ambang': ({ V, vt, q }) => 1e3 * threshold(V, vt, q),
  'ic-rantai-beban': ({ F, N, tau, p }) => tau * chain(N, F, p),
  'ic-hitung-aktivitas': ({ kind, n, a }) => activity({ NAND: (x) => !x.every(Boolean), NOR: (x) => !x.some(Boolean), XOR: (x) => x.reduce((s, b) => s ^ b, 0) }[kind], n, a),
  'ic-elmore-nand': ({ n, h, rc }) => rc * nand(n, 3 * h),
  'ic-rantai-transmisi': ({ m, k, rc, tb }) => { let t = 0; for (let g = 0; g < k; g++) { for (let i = 1; i <= m; i++) t += i * rc; t += tb; } return t; },
  'ic-muatan-hilang': ({ V, vt, cl, ca }) => 1e3 * share(cl, ca, V, vt),
  'ic-ukur-jalur': ({ gates, B, H }) => path(gates, H, B).delay,
  'ic-hitung-sel': ({ n, kogge: fast, cost }) => cost * (fast ? kogge(n) : brent(n)[0]),
  'ic-tunda-kali': ({ r, n, fa, cell, enc }) => enc + reduce(r) * fa + doublings(2 * n) * cell,
  'ic-periode-latch': ({ d, su }) => borrow(d, su),
  'ic-waktu-tunggu': ({ tau, T0, fc, fd, years, N }) => root((t) => log(mtbf(tau, T0 * 1e-12, fc * 1e9, fd * 1e6 * N, t) / (years * YEAR)), 0, 80 * tau),
  'ic-seberang-chip': ({ r, c, tau, L }) => 1e3 * L * repeat(r, c, tau)[1],
  'ic-dua-putaran': ({ ab, ba, bc, ca }) => schedule([[0, 1, ab], [1, 0, ba], [1, 2, bc], [2, 0, ca]], 3)[0],
  'ic-angkat-nol': ({ V, vt, b }) => 1e3 * read(V - vt, b),
  'ic-banyak-inti': ({ N, V, vt, o }) => (100 + o) * (slower(N, V, vt, 2) / V) ** 2,
  'ic-vektor-acak': ({ n, c }) => { let [left, k] = [1, 0]; while (left > 1 - c / 100) { left -= left * 2 ** -n; k++; } return k; },
};
