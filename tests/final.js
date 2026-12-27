// Second calculations for the final project: simulation, search or summation instead of the formula in the solution.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const { cos, exp, hypot, log2, log10, PI, sin } = Math;
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const from = (n, ok) => { while (!ok(n)) n++; return n; };

/** Size of bin k for a tone of amplitude A at that bin, with a Hann window, by summing. */
const tone = (A, N, k) => { let [re, im] = [0, 0]; for (let n = 0; n < N; n++) { const a = (2 * PI * n) / N; const x = ((A * cos(k * a)) * (1 - cos(a))) / 2; re += x * cos(k * a); im -= x * sin(k * a); } return hypot(re, im) / N; };
/** Rounding noise per bin after the stages, in LSB squared. */
const rounding = (stages) => { let v = 0; for (let s = 0; s < stages; s++) v = (v + v) / 4 + 1 / 12; return 2 * v; };
const hann = (N) => sum(range(N).map((n) => ((1 - cos((2 * PI * n) / N)) / 2) ** 2)) / N;
const slots = (N) => { let n = N; for (let half = 1; half < N; half *= 2) n += N / 2; return n + N / 2; };
/** Places used by slot j of stage s, by listing all numbers whose bit s is 0. */
const place = (N, s, j) => { const p = range(N).filter((i) => !((i >> s) & 1))[j]; return [p, p + 2 ** s]; };
const missed = (p, n) => { let q = 1; for (let i = 0; i < n; i++) q *= 1 - p; return q; };

export const FINAL_SECOND = {
  'pa-x-spek': [
    () => { let s = 0; for (let i = 0; i < 2048; i++) s += 20e-6; return 1 / s; }, () => (100 * range(2048).filter((n) => n >= 512).length) / 2048,
    () => Math.floor(4 * log2(tone(2 ** 17, 2048, 100) ** 2) + 1e-6), () => 10 * log10(tone(2 ** 17, 2048, 100) ** 2 / rounding(30)),
    () => 10 * log10(2) * range(200000).reduce((top, i) => Math.max(top, log2(1 + i / 200000) - Math.floor(i / 50000) / 4), 0),
    () => ((500 ** 2 / 3) * hann(2048)) / 2048 + rounding(30),
  ],
  'pa-x-mesin': [
    () => 4 * slots(2048), () => (100 * 4 * slots(2048)) / (512 * (40e6 / 50000)), () => from(1, (n) => (n + 1) * 4 * slots(2048) > 512 * 800), () => sum(range(2048).map(() => 18 + 18)),
    () => { let far = 0; for (let k = 1; k < 9; k++) if ([4 * k, 4 * k + 2].some((read) => read <= 10)) far = k; return far; },
    () => range(9).map((i) => i + 1).filter((s) => { const wrote = [...place(2048, s, 1023), ...place(2048, s, 1022)]; return [...place(2048, s + 1, 0), ...place(2048, s + 1, 1)].some((x) => wrote.includes(x)); }).length,
  ],
  'pa-x-uji': [
    () => from(1, (n) => missed(0.008, n) <= 0.01), () => { let s = 0; const d = 0.001; for (let x = 64 + d / 2; x < 128; x += d) s += (exp(-x / 20) / 20) * d; return 100 * s; },
    () => { let best = 1; const g = (m) => exp(-64 / m) - exp(-128 / m); for (let m = 1; m < 300; m += 0.01) if (g(m) > g(best)) best = m; return best; },
    () => { let [a, b] = [0, 0.01]; for (let i = 0; i < 60; i++) { const p = (a + b) / 2; if (missed(p, 2000) > 0.05) a = p; else b = p; } return 100 * a; },
    () => (18 - 9) * (14 - 9) / 9, () => { const t = [[1, 2, 3], [3, 4], [1, 4], [2, 5], [4, 5]]; return Math.min(...range(32).filter((m) => new Set(t.filter((_, i) => (m >> i) & 1).flat()).size === 5).map((m) => m.toString(2).replaceAll('0', '').length)); },
  ],
  'pa-x-chip': [
    () => { let [a, b] = [1, 100]; for (let i = 0; i < 80; i++) { const t = (a + b) / 2; if (-0.4 + t - 12 < 0) a = t; else b = t; } return 1e9 / a; },
    () => 1e-9 * from(0, (n) => 12 + 0.65 - 0.25 - n / 100 <= -0.4 + 1e-9) / 100, () => sum(range(2048).map(() => 32 * 21.27)) * 1e-6,
    () => sum(range(2048).map(() => 32 * 21.27)) / (20000 + sum(range(2048).map(() => 32 * 4))), () => from(1, (n) => 20000 + 4 * n < 21.27 * n),
    () => { let e = 0; const clocks = 40000; for (let i = 0; i < clocks; i++) e += 0.6e-3 / 80e6 + (i % 4 === 0 ? 1.3e-3 / 80e6 : 0); return e / (clocks / 40e6); },
  ],
};

export const FINAL_AGAIN = {
  'pa-l-spek': ({ bits, down }) => 10 * log10(tone(2 ** (bits - 1) * 10 ** (-down / 20), 256, 20) ** 2 / rounding(40)),
  'pa-l-mesin': ({ m, mhz, khz, share }) => (4 * slots(2 ** m)) / (mhz * 1e6) / (2 ** m / share / (khz * 1000)) * 100,
  'pa-l-uji': ({ p, sure }) => from(1, (n) => (1 - p / 100) ** n <= 1 - sure / 100 + 1e-15),
  'pa-l-chip': ({ period, slack }) => { let [a, b] = [1, 100]; for (let i = 0; i < 80; i++) { const t = (a + b) / 2; if (slack + t - period < 0) a = t; else b = t; } return 1e9 / a; },
};
