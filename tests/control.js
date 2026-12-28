// Second calculations for the control exams and practice problems, used by signals.test.js: loops are simulated
// step by step, limits are searched where the closed-loop roots cross, never taken from the formula in the answer.
const { PI, abs, asin, atan2, cos, exp, hypot, log, log10, max, min, sin, sqrt } = Math;
const deg = 180 / PI;

const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const div = (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const at = (p, s) => p.reduce((v, c) => add(mul(v, s), [c, 0]), [0, 0]);
const times = (...ps) => ps.reduce((a, b) => { const o = Array(a.length + b.length - 1).fill(0); a.forEach((u, i) => b.forEach((v, j) => { o[i + j] += u * v; })); return o; });
const plus = (a, b) => { const n = max(a.length, b.length); const pad = (p) => [...Array(n - p.length).fill(0), ...p]; const [x, y] = [pad(a), pad(b)]; return x.map((v, i) => v + y[i]); };
/** All roots of a polynomial (Durand-Kerner). */
const roots = (p) => {
  const q = p.map((v) => v / p[0]); const n = p.length - 1; const size = max(...q.map((v, k) => (k ? abs(v) ** (1 / k) : 0)));
  let z = Array.from({ length: n }, (_, i) => [size * cos(0.7 + (2 * PI * i) / n), size * sin(0.7 + (2 * PI * i) / n)]);
  for (let k = 0; k < 500; k++) z = z.map((s, i) => { let d = [1, 0]; z.forEach((w, j) => { if (j !== i) d = mul(d, [s[0] - w[0], s[1] - w[1]]); }); const e = div(at(q, s), d); return [s[0] - e[0], s[1] - e[1]]; });
  return z;
};
/** Where f changes sign between a and b. */
const cross = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
const right = (p) => max(...roots(p).map((z) => z[0]));
/** The gain K at which den + K num gets a root on the line Re s = edge. */
const limit = (num, den, a, b, edge = 0) => cross((K) => right(plus(den, num.map((v) => v * K))) - edge, a, b);
const swing = (p) => max(...roots(p).map((z) => abs(z[1])));
const L = (num, den, w) => div(at(num, [0, w]), at(den, [0, w]));
const crossover = (num, den, a = 1e-3, b = 1e4) => cross((w) => -log(hypot(...L(num, den, w))), a, b);
const margin = (num, den) => { const w = crossover(num, den); const z = L(num, den, w); return [w, (((atan2(z[1], z[0]) * deg + 180) % 360) + 360) % 360]; };

/** One Runge-Kutta step; run(f, x, T, n, see) goes from 0 to T and calls see(x, t) after each step. */
const rk = (f, x, t, h) => { const go = (k, s) => x.map((v, i) => v + s * k[i]); const a = f(x, t); const b = f(go(a, h / 2), t + h / 2); const c = f(go(b, h / 2), t + h / 2); const d = f(go(c, h), t + h); return x.map((v, i) => v + (h / 6) * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); };
const run = (f, x, T, n = 4000, see = () => {}) => { const h = T / n; for (let i = 0; i < n; i++) { x = rk(f, x, i * h, h); see(x, (i + 1) * h); } return x; };
/** Highest value of the first state and its time. */
const top = (f, x, T, n, pick = (s) => s[0]) => { let best = [-Infinity, 0]; run(f, x, T, n, (s, t) => { if (pick(s) > best[0]) best = [pick(s), t]; }); return best; };
/** Seconds until test(x) turns true, in small steps with the last one interpolated by halving. */
const until = (f, x, test, h) => { let t = 0; while (!test(x)) { const y = rk(f, x, t, h); if (test(y)) { let [a, b] = [0, h]; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (test(rk(f, x, t, m))) b = m; else a = m; } return t + b; } x = y; t += h; if (t > 1e7 * h) throw new Error('never'); } return t; };
const area = (g, a, b, n = 4000) => { const h = (b - a) / n; let s = g(a) + g(b); for (let i = 1; i < n; i++) s += g(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
const slope = (g, x, h = 1e-4 * (abs(x) || 1)) => (g(x + h) - g(x - h)) / (2 * h);
/** Gain of the first harmonic of f for a sine of amplitude A. */
const harmonic = (f, A) => area((q) => f(A * sin(q)) * sin(q), 0, 2 * PI, 20000) / PI / A;
/** Lowest point of g on [a, b] (golden section). */
const lowest = (g, a, b) => { const k = (sqrt(5) - 1) / 2; for (let i = 0; i < 100; i++) { const [c, d] = [b - k * (b - a), a + k * (b - a)]; if (g(c) < g(d)) b = d; else a = c; } return (a + b) / 2; };
/** Steps of a sampled loop: 1/(s(s+a)) held for T, u = −K y; growth of the state per step at the worst eigenvalue. */
const growth = (a, T, K) => {
  const f = (u) => ([, v]) => [v, -a * v + u]; const go = (y, v) => run(f(-K * y), [y, v], T, 200); const [p, q] = [go(1, 0), go(0, 1)];
  const [tr, det] = [p[0] + q[1], p[0] * q[1] - q[0] * p[1]]; const d = tr * tr / 4 - det; return d < 0 ? sqrt(det) : abs(tr / 2) + sqrt(d);
};

const second = ([K, a]) => (x) => [x[1], K * (1 - x[0]) - a * x[1]];
/** Closed loop of the reading exam, K and a from the recording. */
const RECORDING = (() => {
  const seen = (z, w) => { const [y, t] = top((x) => [x[1], w * w * (1 - x[0]) - 2 * z * w * x[1]], [0, 0], 0.4, 1500); return [y - 1, t]; };
  const z = cross((k) => 0.3 - seen(k, 22)[0], 0.1, 0.9); const w = cross((k) => 0.15 - seen(z, k)[1], 10, 40); return { z, w, a: 2 * z * w };
})();
const softer = () => cross((k) => seenOver(RECORDING.w ** 2 * k, RECORDING.a) - 0.05, 0.05, 1);
const seenOver = (K, a) => top(second([K, a]), [0, 0], 1.2, 3000)[0] - 1;
const drone = (K, start = 1) => { let [a, b] = [start, start]; const out = [a]; for (let n = 0; n < 4000; n++) { [a, b] = [a - 0.02 * K * b, a]; out.push(a); } return out; };
const antenna = (Ki, r, d) => (x, t) => { const e = r(t) - x[0]; return [x[1], 2 * (8 * e + Ki * x[2] + d - x[1]), e]; };
const PID = times([1, 50], [1, 60, 1800]); // the asked poles
const three = times([1, 1], [1, 2], [1, 4]);
const locus = times([1, 0], [1, 4], [1, 6]);
const act = times([1, -2], [1, 10], [1, 50]);
const MARGIN = [[4], times([1, 0], [1, 1], [0.1, 1])];
/** Lead with phase 50° on top at 10 rad/s, found by search. */
const LEAD = (() => { const top50 = (al) => { const w = lowest((u) => Math.atan(u) - Math.atan(al * u), 1e-3, 10); return (Math.atan(al * w) - Math.atan(w)) * deg; }; const al = cross((k) => top50(k) - 50, 2, 30); const T = lowest((u) => Math.atan(10 * u) - Math.atan(10 * al * u), 1e-4, 1); return { al, T, K: 100 / hypot(1, 10 * al * T) * hypot(1, 10 * T) }; })();
const free = ([a, b]) => [b, -5 * a - 6 * b];
/** Cost of dx = 2x + u, u = −Kx, from x = 1. */
const cost = (K, q, a = 2, b = 1, r = 1) => { const p = b * K - a; return area((t) => (q + r * K * K) * exp(-2 * p * t), 0, 20 / p); };
const best = (q) => lowest((K) => cost(K, q), 2.05, 30);
/** Observer error with unknown acceleration w. */
const watch = (w) => ([p, v]) => [-35 * p + v, -225 * p - 5 * v + w];
/** Relay loop with 2/(s(s+1)(s+4)): [period, amplitude] after it settles; third harmonic share. */
const G = (w) => hypot(...L([2], times([1, 0], [1, 1], [1, 4]), w));
const flip = cross((w) => at(times([1, 0], [1, 1], [1, 4]), [0, w])[1], 1, 5);
const clip = (x) => max(-5, min(5, x));
const spiker = (R, target, tau, from, to) => until(([u]) => [(target - u) / tau], [from], ([u]) => (to > from ? u >= to : u <= to), tau / 500);
const coil = (R, from, to) => until(([i]) => [(sqrt(12) - i * R) / 0.2], [from], ([i]) => (to > from ? i >= to : i <= to), 0.2 / R / 500);
const off = (w, T) => { const z = mul(L([1], [1, 10, 0], w), [cos(w * T), -sin(w * T)]); return z; };

export const CONTROL_SECOND = {
  'ko-x-oven': [
    () => 100 - run(([x]) => [(0.5 * 40 * (100 - x) - x) / 200], [0], 300)[0],
    () => until(([x]) => [(20 * (1 - x) - x) / 200], [0], ([x]) => x >= (20 / 21) * (1 - exp(-1)), 0.01),
    () => { const y = (d) => run(([x]) => [(0.5 * (40 * (100 - x) + d) - x) / 200], [0], 300)[0]; return y(0) - y(-50); },
    () => { const y = (k) => run(([x]) => [(k * 40 * (100 - x) - x) / 200], [0], 300)[0]; return y(0.5) - y(0.425); },
    () => cross((r) => 40 * r - 1000, 1, 100),
    () => { let m = 0; run(([x], t) => [(-20 * (x + 0.1 * sin(0.5 * t)) - x) / 200], [0], 200, 40000, ([x], t) => { if (t > 150) m = max(m, 40 * abs(x + 0.1 * sin(0.5 * t))); }); return m; },
  ],
  'ko-x-tangki': [
    () => run(([h]) => [(0.06 - 0.04 * sqrt(h)) / 2], [1], 4000)[0],
    () => -1 / slope((h) => (0.06 - 0.04 * sqrt(h)) / 2, 2.25),
    () => { const h = run(([x]) => [(0.066 - 0.04 * sqrt(x)) / 2], [2.25], 6000)[0]; return h - (2.25 + 0.006 / slope((x) => 0.04 * sqrt(x), 2.25)); },
    () => until(([h]) => [-0.02 * sqrt(max(h, 0))], [2.25], ([h]) => h <= 1e-6, 0.01),
    () => -1 / slope((h) => (0.06 - 0.05 * (h - 2.25) - 0.04 * sqrt(h)) / 2, 2.25),
  ],
  'ko-x-drone': [
    () => cross((K) => { const e = drone(K).map(abs); return max(...e.slice(600, 700)) - max(...e.slice(200, 300)); }, 30, 60),
    () => cross((K) => abs(roots([1, -1, 0.02 * K])[0][1]) - 1e-6, 5, 20),
    () => drone(12.5).findIndex((e) => abs(e) < 0.01),
    () => { let [a, b] = [0, 0]; for (let n = 0; n < 500; n++) [a, b] = [a - 0.02 * 12.5 * b + 0.02 * 0.3, a]; return a; },
    () => { const e = drone(20); const s = []; for (let n = 1; n < 150; n++) if (e[n - 1] > 0 && e[n] <= 0) s.push(n); return ((s.at(-1) - s[0]) / (s.length - 1)) * 0.02; },
  ],
  'ko-x-lonjakan': [() => RECORDING.z, () => RECORDING.w, () => RECORDING.a, softer, () => log(50) / -right([1, RECORDING.a, RECORDING.w ** 2 * softer()])],
  'ko-x-antena': [
    () => { const T = 20; const x = run(antenna(0, (t) => 2 * t, 0), [0, 0, 0], T); return 2 * T - x[0]; },
    () => run(antenna(0, () => 0, 0.4), [0, 0, 0], 20)[0],
    () => limit([1], [0.5, 1, 8, 0], 1, 40),
    () => { const T = 40; const x = run(antenna(4, (t) => 0.25 * t * t, 0), [0, 0, 0], T, 8000); return 0.25 * T * T - x[0]; },
    () => abs(run(antenna(4, () => 0, 0.4), [0, 0, 0], 40)[2]),
  ],
  'ko-x-pid': [
    () => (PID[1] - 5) / 500, () => PID[2] / 500, () => PID[3] / 500,
    () => limit([500], [1, 110, 4800, 0], 100, 3000),
    () => 0.21 * slope((t) => 0.001 * sin(1000 * t), 0, 1e-6),
    () => run(() => [180 * 0.5], [0], 0.04)[0],
  ],
  'ko-x-routh': [
    () => limit([1], three, 10, 200), () => swing(plus(three, [90])), () => limit([1], three, 5, 200, -0.5),
    () => limit([1], plus(times(three, [1, 0]), [10, 0]), 1, 100), () => roots(plus(three, [200])).filter((z) => z[0] > 0).length,
  ],
  'ko-x-lintasan': [
    () => { const K = 1e9; const z = roots(plus(locus, [K])); const far = 1000; return z.reduce((s, r) => s + r[0], 0) / 3 + 0 / far; },
    () => lowest((s) => s * (s + 4) * (s + 6), -4, 0),
    () => cross((K) => swing(plus(locus, [K])) - 1e-3, 1, 100),
    () => cross((K) => { const z = roots(plus(locus, [K])).find((r) => r[1] > 0.1); return z ? 0.5 - -z[0] / hypot(...z) : -1; }, 17, 200),
    () => roots(plus(locus, [43.776])).find((z) => abs(z[1]) < 1e-6)[0],
    () => limit([1], locus, 100, 500),
  ],
  'ko-x-nyquist': [
    () => limit([10], times([1, -2], [1, 10]), 10, 0),
    () => { let turn = 0; let last = null; for (let i = -20000; i <= 20000; i++) { const z = add(L([100], times([1, -2], [1, 10]), Math.sinh(i / 1700)), [1, 0]); const a = atan2(z[1], z[0]); if (last !== null) { let d = a - last; if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; turn += d; } last = a; } return Math.round(turn / 2 / PI); },
    () => limit([500], act, 5, 200), () => swing(plus(act, [500 * 46.08])), () => 20 * log10(limit([500], act, 5, 200) / 10),
    () => run(([x, v, i]) => [v, -8 * v + 20 * x + 2 * i, 50 * (50 * (1 - x) - i) ], [0, 0, 0], 20, 20000)[0],
  ],
  'ko-x-margin': [
    () => cross((w) => -L(...MARGIN, w)[1], 1, 10), () => 20 * log10(limit([4], MARGIN[1], 0.5, 10)),
    () => margin(...MARGIN)[0], () => margin(...MARGIN)[1], () => margin(...MARGIN)[1] / deg / margin(...MARGIN)[0],
  ],
  'ko-x-lead': [() => LEAD.al, () => LEAD.T, () => LEAD.K, () => LEAD.K * LEAD.al, () => { const [w, p] = margin([LEAD.K * LEAD.al * LEAD.T, LEAD.K], [LEAD.T, 1, 0, 0]); return p / deg / w; },
    () => run(([x, v, z]) => { const u = LEAD.K * (LEAD.al * (0 - x) + (1 - LEAD.al) * z); return [v, u + 1, (-x - z) / LEAD.T]; }, [0, 0, 0], 10, 20000)[0]],
  'ko-x-keadaan': [
    () => run(free, [1, 0], 0.5)[0], () => top(free, [1, 0], 2, 8000, (s) => -s[1])[1], () => -top(free, [1, 0], 2, 8000, (s) => -s[1])[0],
    () => run((x) => { const [a, b] = free(x); return [a, b + 1]; }, [0, 0], 30)[0], () => run(free, [0, 1], 0.1)[0], () => cross((k) => swing([1, 6, 5 + k]) - 1e-5, 0, 10),
  ],
  'ko-x-wahana': [
    () => 9 + times([1, 3], [1, 3])[2] + 9, () => -roots([1, 6, 18]).reduce((s, z) => s + z[0], 0),
    () => cross((x) => run(([p, v]) => [v, 9 * p - 2], [x, 0], 3)[0] - 0.2222, 0.01, 1),
    () => { // u = c0 + c1 (t − 1) fixed by the two end conditions, energy by integration
      const [x0, v0] = run(([, v]) => [v, 1], [0, 0], 2); const [x1, v1] = run(([, v], t) => [v, t - 1], [0, 0], 2); const D = x0 * v1 - x1 * v0; const [a, b] = [v1 / D, -v0 / D]; return area((t) => (a + b * (t - 1)) ** 2, 0, 2);
    },
    () => abs(1 / run(([, v], t) => [v, t - 1], [0, 0], 2)[0]),
    () => 1 / run(([, v], t) => [v, t < 1 ? 1 : -1], [0, 0], 2, 4000)[0],
  ],
  'ko-x-lqr': [() => best(12), () => 2 - best(12), () => cost(5, 12), () => cross((g) => 6 * g - 2, 0, 1), () => best(1e-7), () => cross((q) => best(q) - 12, 10, 300)],
  'ko-x-pengamat': [
    () => 40 - 5, () => { const g = (l) => right([1, 40, 175 + l]); return lowest(g, 0, 225.5); },
    () => top(watch(0), [0, 1], 0.5)[0], () => run(watch(10), [0, 0], 3)[0], () => run(watch(10), [0, 0], 3)[1],
  ],
  'ko-x-relay': [
    () => (2 * PI) / flip, () => cross((A) => 1 - harmonic((x) => 5 * Math.sign(x), A) * G(flip), 0.1, 3), () => 1 / G(flip),
    () => { const part = (k) => abs(area((q) => Math.sign(sin(q)) * sin(k * q), 0, 2 * PI, 20000)) * G(k * flip); return (100 * part(3)) / part(1); },
    () => limit([2 * 25], times([1, 0], [1, 1], [1, 4]), 0.01, 2), () => cross((A) => harmonic(clip, A) * 25 * G(flip) - 1, 5.1, 60),
  ],
  'ko-x-digital': [
    () => { const T = 0.05; return 5 * (T + area((t) => t, 0, T) / T) * deg; },
    () => 1 / cross((T) => 5 * (T + T / 2) * deg - 10, 0.001, 0.2), () => run(([v]) => [-10 * v], [1], 0.05)[0],
    () => cross((K) => growth(10, 0.05, K) - 1, 100, 1000), () => { const w = cross((u) => -off(u, 0.025)[1], 5, 40); return 1 / hypot(...off(w, 0.025)); },
  ],
  'ko-o-neuristor': [
    () => cross((u) => (16 - u) / 4 - (6 - u / 2), 4.5, 9.5), () => cross((R) => 0.5 - 1 / R, 0.5, 10),
    () => spiker(4, 160 / 14, (40 / 14) * 1e-6, 4, 10), () => spiker(4, 3.2, 0.8e-6, 10, 4), () => (16 - 10) / 4 - (16 - 10) / 4 + 10 / 1,
    () => cross((E) => run(([u]) => [(E - u) / 4 - u / 10], [4], 200)[0] - 10, 5, 30),
    () => until(([u]) => [((16 - u) / 4 - u / 10) / 1e-6], [run(([u]) => [(12 - u) / 4 - u / 10], [4], 200)[0]], ([u]) => u >= 10, 1e-9), // the push, from rest at 12 V
    () => (3e8 / 4) * (spiker(4, 160 / 14, (40 / 14) * 1e-6, 4, 10) + spiker(4, 3.2, 0.8e-6, 10, 4)),
  ],
  'ko-o-panas': [
    () => cross((i) => i * i * 4 - 0.02 * 50, 0, 2), () => cross((V) => (V / 36) ** 2 * 36 - 1, 1, 20),
    () => 20 + (0.5 ** 2 * 36) / 0.02, () => 20 + ((1 / 6) ** 2 * 4) / 0.02, () => coil(4, 1 / 6, 0.5), () => coil(4, 1 / 6, 0.5) + coil(36, 0.5, 1 / 6),
    () => cross((V) => 4 * (V / 4) ** 2 - 0.02 * 50, 0.5, 5),
  ],
};

export const CONTROL_AGAIN = {
  'ko-tau-loop': ({ k, tau, C }) => until(([x]) => [(k * C * (1 - x) - x) / tau], [0], ([x]) => x >= ((k * C) / (1 + k * C)) * (1 - exp(-1)), tau / 1e4),
  'ko-tangki': ({ A, c, h }) => -1 / slope((x) => -(c * sqrt(x)) / A, h),
  'ko-langkah': ({ K, Ts, p }) => { let e = 1; let n = 0; while (abs(e) >= p / 100) { e -= (K * Ts * e) / 1000; n++; } return n; },
  'ko-lonjakan': ({ a, K }) => 100 * (top(second([K, a]), [0, 0], (2 * PI) / sqrt(K - (a * a) / 4), 4000)[0] - 1),
  'ko-ramp-galat': ({ a, b, K, v }) => { const slow = -right(plus(times([1, 0], [1, a], [1, b]), [K])); const T = 15 / slow; const x = run(([y, u, w], t) => [u, w, K * (v * t - y) - a * b * u - (a + b) * w], [0, 0, 0], T, 20000); return v * T - x[0]; },
  'ko-pid-kutub': ({ b, c, z, w }) => { const p = (s) => (s + c) * (s * s + 2 * z * w * s + w * w); return slope(p, 0, 1e-3) / b; },
  'ko-routh-batas': ({ a, b, c }) => Math.round(1e3 * limit([1], times([1, a], [1, b], [1, c]), 0, 5000)) / 1e3,
  'ko-pisah': ({ a, b }) => lowest((s) => s * (s + a) * (s + b), -a, 0),
  'ko-nyquist-atas': ({ p, q, c, b }) => limit([b * c], times([1, -p], [1, q], [1, c]), (2 * p * q) / b > 0 ? (1.01 * p * q) / b : 0, 1e5),
  'ko-margin-tunda': ({ K, tau }) => { const [w, p] = margin([K], [tau, 1, 0]); return p / deg / w; },
  'ko-lead-rancang': ({ m, w, M }) => { const peak = (al) => { const u = 1 / sqrt(al); return max(...[0.98, 1, 1.02].map((g) => Math.atan(al * u * g) - Math.atan(u * g))) * deg; }; const al = cross((k) => peak(k) - m, 1.1, 200); const u = 1 / sqrt(al); return ((M * w * w) / (hypot(1, al * u) / hypot(1, u))) * al; },
  'ko-eksponensial': ({ a, b, t, v }) => run(([x, y]) => [y, -a * b * x - (a + b) * y], [0, v], t)[0],
  'ko-penempatan': ({ g, d, w, z, x, v }) => { const acc = -w * w * x - 2 * z * w * v; return acc - g * x + d * v; }, // the acceleration the asked poles need, minus what the plant does itself
  'ko-lqr-skalar': ({ a, b, q, r }) => { const lo = max(a, 0) / b; return lowest((K) => cost(K, q, a, b, r), lo + 1e-3, lo + 60); },
  'ko-pengamat-l': ({ d, p }) => { const l1 = 2 * p - d; return Math.round(-(-p + l1) * (-p + d)) ; },
  'ko-termostat': ({ tau, room, hot, lo, hi }) => until(([x]) => [(hot - x) / tau], [lo], ([x]) => x >= hi, tau / 2000) + until(([x]) => [(room - x) / tau], [hi], ([x]) => x <= lo, tau / 2000),
  'ko-tersampel-batas': ({ a, Ts }) => cross((K) => growth(a, Ts, K) - 1, a * a * 0.3, a * a * 60),
};
