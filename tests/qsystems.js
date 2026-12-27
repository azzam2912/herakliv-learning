// Second calculations for the quantum engineering exams and practice problems: state vectors and density matrices
// multiplied out, equations of motion integrated step by step, patterns counted one by one, optima searched.
import { area, peak, root } from './devices.js';

const { PI, abs, atan2, cos, exp, hypot, log, max, sin, sqrt } = Math;
const deg = PI / 180;
/** Where f is largest on [a, b]: on a grid, then closer. */
const best = (f, a, b, n = 60) => { const d = (b - a) / n; let x = a; for (let i = 0; i <= n; i++) if (f(a + i * d) > f(x)) x = a + i * d; return peak(f, x - d, x + d)[0]; };
const [H, KB, E0] = [6.62607015e-34, 1.380649e-23, 1.602176634e-19];

// Complex numbers are [re, im]; matrices are arrays of rows.
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const c = (re, im = 0) => [re, im];
const real = (m) => m.map((row) => row.map((x) => c(x)));
const times = (A, B) => A.map((row) => B[0].map((_, j) => row.reduce((s, x, k) => add(s, mul(x, B[k][j])), c(0))));
const dagger = (A) => A[0].map((_, j) => A.map((row) => c(row[j][0], -row[j][1])));
const kron = (A, B) => A.flatMap((ra) => B.map((rb) => ra.flatMap((x) => rb.map((y) => mul(x, y)))));
const size2 = (x) => x[0] ** 2 + x[1] ** 2;
const scale = (A, k) => A.map((row) => row.map((x) => c(x[0] * k, x[1] * k)));
const plus = (A, B) => A.map((row, i) => row.map((x, j) => add(x, B[i][j])));
const trace = (A) => A.reduce((s, row, i) => add(s, row[i]), c(0));
const one = real([[1, 0], [0, 1]]); const X = real([[0, 1], [1, 0]]); const Y = [[c(0), c(0, -1)], [c(0, 1), c(0)]]; const Z = real([[1, 0], [0, -1]]);
const HAD = real([[sqrt(0.5), sqrt(0.5)], [sqrt(0.5), -sqrt(0.5)]]);
/** exp(−i a n·σ/2) from its power series. */
const spin = (n, a) => { const G = scale(plus(plus(scale(X, n[0]), scale(Y, n[1])), scale(Z, n[2])), a / 2).map((row) => row.map((x) => mul(x, c(0, -1)))); let [sum, term] = [one, one]; for (let k = 1; k < 40; k++) { term = scale(times(term, G), 1 / k); sum = plus(sum, term); } return sum; };
/** Rotation angle of a one-qubit gate, 0 to 180°. */
const angle = (U) => (2 * Math.acos(Math.min(1, hypot(...trace(U)) / 2))) / deg;
const ket = (...v) => v.map((x) => [Array.isArray(x) ? x : c(x)]);
const chance = (U, from = ket(1, 0), to = 1) => size2(times(U, from)[to][0]);
const rho = (v) => times(v, dagger(v));
const mean = (A, R) => trace(times(A, R))[0];
const axis = (t) => plus(scale(Z, cos(t)), scale(X, sin(t)));
const CNOT = real([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]]);
const ry = (d) => spin([0, 1, 0], d * deg);
/** Trace out the second (keep = 0) or the first qubit of a pair. */
const part = (R, keep) => [0, 1].map((i) => [0, 1].map((j) => [0, 1].reduce((s, k) => add(s, keep ? R[2 * k + i][2 * k + j] : R[2 * i + k][2 * j + k]), c(0))));
const purity = (R) => mean(R, R);
/** Concurrence of a pure pair, from how mixed one half is. */
const tangled = (v) => sqrt(max(0, 2 * (1 - purity(part(rho(v), 0)))));
/** Chance of + at the last axis after measuring along each in turn, adding up every branch. */
const branches = (angles, all) => { const go = (from, i) => (i === angles.length ? 1 : [0, 180].filter((s) => (i < angles.length - 1 && !all) || !s).reduce((sum, s) => sum + cos(((angles[i] + s - from) * deg) / 2) ** 2 * go(angles[i] + s, i + 1), 0)); return go(0, 0); };
/** Entropy in bits from −d/dq Σ λ^q at q = 1. */
const entropy = (...l) => { const s = (q) => l.reduce((t, x) => t + x ** q, 0); return (s(1 - 1e-5) - s(1 + 1e-5)) / 2e-5 / Math.LN2; };
const gauss = (x) => area((u) => exp(-u * u / 2), x, x + 12, 4000) / sqrt(2 * PI);
/** Arrow after time t (µs) of relaxation with T1 and T2, by RK4 on the Bloch equations. */
const relax = (start, t, T1, T2, n = 4000) => { const d = t / n; const g = ([x, y, z]) => [-x / T2, -y / T2, (1 - z) / T1]; let v = start; for (let i = 0; i < n; i++) { const at = (k, s) => v.map((q, j) => q + s * k[j]); const k1 = g(v); const k2 = g(at(k1, d / 2)); const k3 = g(at(k2, d / 2)); const k4 = g(at(k3, d)); v = v.map((q, j) => q + (d / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); } return v; };
/** Error averaged over the six states along the axes (they average like the whole sphere). */
const spoiled = (t, T1, T2) => [[1, 0, 0], [0, 1, 0], [0, 0, 1]].flatMap((v) => [v, v.map((x) => -x)]).reduce((s, v) => { const w = relax(v, t, T1, T2, 200); return s + (1 - (w[0] * v[0] + w[1] * v[1] + w[2] * v[2])) / 2; }, 0) / 6;
/** Bloch arrow driven at (Ω, δ) in MHz for t ns, by RK4 on dr/dt = n × r. */
const driven = (O, d, t, from = [0, 0, 1], phase = 0) => { const n = 2000; const w = [O * cos(phase), O * sin(phase), d].map((x) => 2 * PI * x * 1e-3); const g = (r) => [w[1] * r[2] - w[2] * r[1], w[2] * r[0] - w[0] * r[2], w[0] * r[1] - w[1] * r[0]]; const h = t / n; let v = from; for (let i = 0; i < n; i++) { const at = (k, s) => v.map((q, j) => q + s * k[j]); const k1 = g(v); const k2 = g(at(k1, h / 2)); const k3 = g(at(k2, h / 2)); const k4 = g(at(k3, h)); v = v.map((q, j) => q + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); } return v; };
/** Smallest error in telling two pure qubit states apart, over every measurement direction in their plane. */
const guess = (a) => { const f = (t) => 0.5 + 0.25 * (cos(t) - cos(t - a)); return 1 - f(best(f, 0, 2 * PI)); };
/** Lowest n levels of an oscillator (spacing wp) with −E_C/12 (a + a†)⁴ kept to first order, by multiplying matrices. */
const rung = (wp, Ec, n) => { const N = 12; const q = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => (abs(i - j) === 1 ? sqrt(max(i, j)) : 0))); const m = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0))); const q2 = m(q, q); const q4 = m(q2, q2); return wp * n - (Ec / 12) * q4[n][n]; };
/** Chance that a random pattern of n flips fails a majority vote (or, with odd, has an odd number). */
const patterns = (n, p, odd = false) => { let s = 0; for (let k = 0; k < 2 ** n; k++) { const w = k.toString(2).replaceAll('0', '').length; if (odd ? w % 2 : 2 * w > n) s += p ** w * (1 - p) ** (n - w); } return s; };
/** Grover by its two amplitudes (each right entry, each wrong one). */
const grover = (N, M, k) => { let [g, b] = [1 / sqrt(N), 1 / sqrt(N)]; for (let i = 0; i < k; i++) { const m = (-g * M + b * (N - M)) / N; [g, b] = [2 * m + g, 2 * m - b]; } return M * g * g; };
const firstPeak = (N, M) => { let k = 0; while (grover(N, M, k + 1) > grover(N, M, k)) k++; return k; };
/** Secure key per pulse: sift, then take away the entropy of bit and of phase errors. */
const key = (km, dark = 1e-6, wrong = 0.01) => { const hit = 0.2 * exp((-km * 0.2 * log(10)) / 10); const all = hit + dark; const q = (wrong * hit + dark / 2) / all; return [all * 0.5 * (1 - 2 * entropy(q, 1 - q)), q, hit]; };
const PHI = rho(ket(sqrt(0.5), 0, 0, sqrt(0.5)));
const werner = (v) => plus(scale(PHI, v), scale(kron(one, one), (1 - v) / 4));
const bell = (R, a, a2, b, b2) => { const e = (s, t) => mean(kron(axis(s * deg), axis(t * deg)), R); return e(a, b) + e(a, b2) + e(a2, b) - e(a2, b2); };
/** Join pairs 12 and 34 by finding 23 in |Φ⟩: the state of 14. */
const join = (R, S) => { const out = [0, 1, 2, 3].map(() => [0, 1, 2, 3].map(() => c(0))); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (const m of [0, 1]) for (const n of [0, 1]) out[i][j] = add(out[i][j], mul(R[2 * (i >> 1) + m][2 * (j >> 1) + n], S[2 * m + (i & 1)][2 * n + (j & 1)])); return scale(out, 1 / trace(out)[0]); };
const halves = (y) => (y - 0.5);
const perGate = (first, last) => root((r) => halves(first) * (1 - 2 * r) ** 100 - halves(last), 0, 0.1);
const tomography = [2908, 1204, 2960].map((n) => (n - (4000 - n)) / 4000);

export const exams = {
  'qs-x-ruang': (() => { const cold = 1 / (1 + exp((H * 5e9) / (KB * 0.06))); return [() => { let n = 0; while (8 * 2 ** (n + 1) <= 1e15) n++; return n; }, () => (8 * 2 ** 46) / 1e16 + (8 * 2 ** 46) / 1e16, () => 920 * 2 ** 50 / 1e16,
    () => 46 * cold, () => 100 * exp(46 * log(1 - cold)), () => { let s = 0; for (let m = 0; m < 20; m++) s += m < 8 ? 1 : 0; return s / 20; }]; })(),
  'qs-x-bloch': (() => { const [x, y, z] = tomography; const R = scale(plus(plus(plus(one, scale(X, x)), scale(Y, y)), scale(Z, z)), 0.5);
    return [() => x, () => sqrt(2 * purity(R) - 1), () => atan2(hypot(x, y), z) / deg, () => { const det = R[0][0][0] * R[1][1][0] - size2(R[0][1]); return (1 + sqrt(1 - 4 * det)) / 2; }, () => { const p = 2908 / 4000; return 2 * sqrt((p * (1 - p)) / 4000); }, () => { const U = ry(90); return times(times(U, R), dagger(U))[0][0][0]; }]; })(),
  'qs-x-gerbang': (() => { const phase = (d) => [[c(1), c(0)], [c(0), c(cos(d * deg), sin(d * deg))]]; const unit = (U) => { const [a, b, x, y] = U.flat(); const D = add(mul(a, y), mul(b, x).map((v) => -v)); const t = -atan2(D[1], D[0]) / 2; return U.map((r) => r.map((v) => mul(v, c(cos(t), sin(t))))); }; const sx = spin([1, 0, 0], PI / 2);
    return [() => angle(unit(times(phase(45), HAD))), () => { const U = times(phase(90), HAD); let [V, n] = [U, 1]; while (hypot(...trace(V)) < 2 - 1e-9) { V = times(U, V); n++; } return n; }, () => chance(times(sx, times(phase(50), sx))),
      () => (2 * atan2(0.8, 0.6)) / deg, () => exp(1000 * log(1 - 3e-4)), () => { const U = unit(times(times(phase(45), HAD), times(phase(45), HAD))); let V = one; for (let i = 0; i < 23; i++) V = times(U, V); return angle(V); }]; })(),
  'qs-x-aturan': [() => branches([40, 80, 120], true), () => branches([40, 80, 120], false), () => { let n = 1; while (branches(Array.from({ length: n }, (_, i) => ((i + 1) * 180) / n), true) < 0.9) n++; return n; }, () => 100 * sqrt((315 * 585) / 900 ** 3), () => { const v = [0.36, 0.48, sqrt(0.81 - 0.36 ** 2 - 0.48 ** 2)]; return v.reduce((s, x) => s + 1 - x * x, 0); }, () => root((k) => area((u) => (1 + k * u * u + k * (1 - u * u)) / 2, 0, 1, 100) - 5 / 6, 0, 1)],
  'qs-x-dua': (() => { const v = times(kron(one, ry(50)), times(CNOT, times(kron(ry(70), one), ket(1, 0, 0, 0)))); const p = v.map((x) => size2(x[0])); const w = times(kron(ry(60), ry(60)), ket(1, 0, 0, 0)); w[3] = [c(-w[3][0][0])];
    return [() => tangled(v), () => p[3], () => part(rho(v), 1)[1][1][0], () => p[3] / (p[1] + p[3]), () => tangled(w), () => { let s = 1; for (let i = 0; i < 5 * 3; i++) s *= 0.993; return s; }]; })(),
  'qs-x-lc': (() => { const wp = 4.8 + 0.22; const Ej = root((x) => rung(sqrt(8 * x * 0.22), 0.22, 1) - rung(sqrt(8 * x * 0.22), 0.22, 0) - 4.8, 5, 40); const C = root((x) => E0 ** 2 / (2 * x * 1e-15) / H - 0.22e9, 20, 400) * 1e-15;
    return [() => Ej, () => C, () => 1 / ((2 * PI * wp * 1e9) ** 2 * C), () => rung(wp, 0.22, 2) - rung(wp, 0.22, 1), () => { const Q = sqrt((H / (2 * PI)) / (2 * 50)); return Q * 2 * PI * 7e9 * 50; }, () => { let t = exp(-5); for (let i = 1; i <= 5; i++) t *= 5 / i; return t; }]; })(),
  'qs-x-ukur': (() => { const err = (t) => gauss(sqrt(t / 80)) + t / 80000; const shift = (() => { const [a, g] = [1600, 80]; return (sqrt(a * a / 4 + g * g) - a / 2); })();
    return [() => shift * 1e6, () => { const G = (d) => atan2(d, 2.5) * 2; return (G(4) - G(-4)) / deg; }, () => 100 * gauss(sqrt(7.5)), () => 100 * err(600), () => best((t) => -err(t), 300, 1500) * 1e-9,
      () => { let s = 0; let term = exp(-0.36); for (let n = 0; n < 40; n++) { s += (n % 2 ? -1 : 1) * term; term *= 0.36 / (n + 1); } return 100 * guess(2 * Math.acos(s)); }]; })(),
  'qs-x-rabi': (() => { const O = 1000 / 64; const d = root((x) => driven(O, x, 24)[1], 5, 30); const flip = (list) => { let v = [0, 0, 1]; for (const [ph, t] of list) v = driven(O * 1.03, 0, t, v, ph); return (1 + v[2]) / 2; };
    return [() => root((t) => driven(O, 0, t)[1], 20, 45) * 1e-9, () => d * 1e6, () => (1 - driven(O, d, 24)[2]) / 2, () => 100 * flip([[0, 32]]), () => 1e6 * flip([[0, 16], [PI / 2, 32], [0, 16]]),
      () => { const f = (x) => { let v = driven(500, 0, 0.5); v = driven(0, x, 12000, v); v = driven(500, 0, 0.5, v); return (1 - v[2]) / 2 - 0.8; }; return root(f, 0, 0.04) * 1e6; }]; })(),
  'qs-x-redam': (() => { const T1 = root((x) => relax([0, 0, -1], 45, x, 50)[2], 20, 200); const Tf = root((x) => { const v = relax([1, 0, 0], 10, T1, 2 * T1)[0] * relax([1, 0, 0], 10, 1e9, x)[0]; return v - exp(-10 / 50); }, 10, 1000); const len = (t) => hypot(...relax([1, 0, 0], t, T1, 50, 400));
    return [() => T1 * 1e-6, () => Tf * 1e-6, () => len(30), () => best((t) => -len(t), 10, 100) * 1e-6, () => 100 * root((p) => { const R = rho(ket(sqrt(0.5), sqrt(0.5))); return 2 * plus(scale(R, 1 - p), scale(times(times(Z, R), Z), p))[0][1][0] - relax([1, 0, 0], 1, 1e9, Tf)[0]; }, 0, 0.4), () => root((T) => 1 / (1 + exp((H * 5e9) / (KB * T * 1e-3))) - 0.015, 10, 300)]; })(),
  'qs-x-belit': [() => { const f = (b) => bell(werner(0.9), 0, 90, b, -b); return f(best(f, 1, 89)); }, () => bell(werner(0.9), 0, 90, 30, -30), () => { // teleport the six axis states: the input joined with the pair
      const R = werner(0.9); let s = 0; for (const v of [ket(1, 0), ket(0, 1), ket(sqrt(0.5), sqrt(0.5)), ket(sqrt(0.5), -sqrt(0.5)), ket(sqrt(0.5), c(0, sqrt(0.5))), ket(sqrt(0.5), c(0, -sqrt(0.5)))]) { const I = rho(v); const out = [0, 1].map((i) => [0, 1].map((j) => { let t = c(0); for (const m of [0, 1]) for (const n of [0, 1]) t = add(t, mul(I[m][n], R[2 * m + i][2 * n + j])); return t; })); s += mean(I, out) / trace(out)[0] / 6; } return s; },
    () => bell(join(werner(0.9), werner(0.9)), 0, 90, 45, -45), () => { let [R, n] = [werner(0.9), 1]; for (;;) { R = join(R, werner(0.9)); if (bell(R, 0, 90, 45, -45) <= 2) return n; n++; } }, () => entropy(0.5, 0.3, 0.2)],
  'qs-x-patok': (() => { const ref = perGate(0.972, 0.79); const both = perGate(0.972, 0.74); const x = root((r) => (1 - 2 * r) * (1 - 2 * ref) - (1 - 2 * both), 0, 0.05); const fade = spoiled(0.03, 100, 80);
    const eps = root((d) => { const U = spin([1, 0, 0], d * deg); return [Z, X, Y].reduce((s, P) => s + (1 - mean(P, times(times(U, P), dagger(U))) / 2) / 6, 0) - (x - fade); }, 0.1, 20);
    return [() => 100 * ref, () => 100 * x, () => 100 * fade, () => eps, () => (100 * eps) / 180, () => { let n = 0; let p = 0; const U = spin([1, 0, 0], eps * deg); let V = one; while (p < 0.1) { V = times(U, V); n++; p = chance(V); } return n; }]; })(),
  'qs-x-kunci': [() => key(80)[2], () => 100 * key(80)[1], () => 1000 * key(80)[0], () => 100 * root((g) => 0.01 + g * 0.5 * 0.5 - 0.035, 0, 1), () => 100 * (1 - 2 * entropy(0.035, 0.965)), () => { let [n, p] = [0, 1]; while (p >= 1e-9) { p *= 0.75; n++; } return n; }, () => root((L) => key(L)[0], 100, 300)],
  'qs-x-algoritma': (() => { const N = 2 ** 20; return [() => firstPeak(N, 1), () => grover(N, 1, 400), () => { const p = grover(N, 1, 400); let [s, left] = [0, 1]; for (let i = 0; i < 200; i++) { s += 400 * left; left *= 1 - p; } return s; }, () => 1e6 * grover(N, 4, 804), () => root((x) => 1e5 * (PI / 4) * sqrt(x) - x / 2, 1e9, 1e12), () => { let same = 0; for (let k = 0; k < 4096; k++) if (k === 0 || k === 4095) same++; return (1e6 * same) / 4096; }]; })(),
  'qs-x-koreksi': [() => 1e6 * patterns(5, 0.02), () => 100 * patterns(5, 0.003, true), () => 100 * chance(ry(6)), () => { let d = 3; while (0.1 * 0.15 ** ((d + 1) / 2) > 1e-10) d += 2; return d; }, () => { let s = 0; for (let i = 0; i < 100; i++) s += 21 * 21 + 20 * 22; return s; }, () => { let [d, p] = [7, 0.00143]; while (p > 1e-6) { p /= 2.14; d += 2; } return d; }],
};

export const practice = {
  'qs-l-suhu': ({ F, mk }) => { const w = exp((-H * F * 1e9) / (KB * mk * 1e-3)); return (100 * w) / (1 + w); },
  'qs-l-panah': ({ th, ph, axis: a }) => { const v = ket(cos((th * deg) / 2), c(cos(ph * deg) * sin((th * deg) / 2), sin(ph * deg) * sin((th * deg) / 2))); return (1 + mean(a === 'X' ? X : Y, rho(v))) / 2; },
  'qs-l-gabung': ({ a, b, g }) => angle(times(spin([sin(g * deg), 0, cos(g * deg)], b * deg), spin([0, 0, 1], a * deg))),
  'qs-l-urut': ({ a, b }) => branches([a, b], false),
  'qs-l-belit': ({ v }) => { const n = hypot(...v); return tangled(ket(...v.map((x) => x / n))); },
  'qs-l-transmon': ({ Ej, Ec }) => rung(sqrt(8 * Ej * Ec), Ec, 2) - rung(sqrt(8 * Ej * Ec), Ec, 1),
  'qs-l-tebak': ({ a, N }) => 100 * guess(2 * Math.acos(cos((a * deg) / 2) ** N)),
  'qs-l-pulsa': ({ O, d, t }) => { const W = plus(scale(X, O), scale(Z, d)); let v = ket(1, 0); const n = 400; const step = 2 * PI * 1e-3 * (t / n) / 2; const g = (u) => times(W, u).map((x) => [mul(x[0], c(0, -step))]); for (let i = 0; i < n; i++) { const k1 = g(v); const k2 = g(plus(v, scale(k1, 0.5))); const k3 = g(plus(v, scale(k2, 0.5))); const k4 = g(plus(v, k3)); v = plus(v, scale(plus(plus(k1, k4), scale(plus(k2, k3), 2)), 1 / 6)); } return size2(v[1][0]); },
  'qs-l-redam': ({ T1, T2, t }) => 100 * spoiled(t / 1000, T1, T2),
  'qs-l-entropi': ({ a }) => { const R = part(rho(ket(0, cos(a * deg), sin(a * deg), 0)), 0); return entropy(R[0][0][0], R[1][1][0]); },
  'qs-l-patok': ({ m, P1, P2 }) => 100 * root((r) => (P1 - 0.5) * (1 - 2 * r) ** m - (P2 - 0.5), 0, 0.2),
  'qs-l-kunci': ({ km, e }) => 1e6 * 0.5 * 0.2 * exp(-km * 0.02 * log(10)) * (1 - 2 * entropy(e / 100, 1 - e / 100)),
  'qs-l-grover': ({ n, M }) => firstPeak(2 ** n, M),
  'qs-l-kode': ({ n, e }) => 100 * patterns(n, e / 100),
};
