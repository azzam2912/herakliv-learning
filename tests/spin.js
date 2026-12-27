// Second calculations for the quantum physics 2 exams and practice problems: matrices built from ladders and
// exponentiated, wave functions integrated on a grid, equations stepped in time, cases counted one by one.
import { area, root } from './devices.js';

const { PI, abs, atan2, cos, exp, floor, hypot, log10, max, min, sin, sqrt } = Math;
const deg = PI / 180;
const [H, HB, E0, KB, ME, U, MUB, MN] = [6.62607015e-34, 1.054571817e-34, 1.602176634e-19, 1.380649e-23, 9.1093837e-31, 1.66053907e-27, 9.2740101e-24, 1.67492750e-27];

// Real symmetric and complex Hermitian matrices. A complex n × n matrix is [real part, imaginary part].
const zeros = (n) => Array.from({ length: n }, () => Array(n).fill(0));
const times = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
const plus = (A, B, k = 1) => A.map((r, i) => r.map((x, j) => x + k * B[i][j]));
const cmul = ([a, b], [c, d]) => [plus(times(a, c), times(b, d), -1), plus(times(a, d), times(b, c))];
/** exp(−i t (R + iI)) from halving the time ten times and a short power series. */
const evolve = (R, I, t) => { const h = t / 1024; const one = R.map((r, i) => r.map((_, j) => +(i === j))); const G = [I.map((r) => r.map((x) => x * h)), R.map((r) => r.map((x) => -x * h))]; let [sum, term] = [[one, zeros(R.length)], [one, zeros(R.length)]];
  for (let k = 1; k < 14; k++) { term = cmul(term, G).map((M) => M.map((r) => r.map((x) => x / k))); sum = [plus(sum[0], term[0]), plus(sum[1], term[1])]; } for (let k = 0; k < 10; k++) sum = cmul(sum, sum); return sum; };
/** Eigenvalues of a real symmetric matrix by Jacobi turns, smallest first. */
const levels = (M) => { const A = M.map((r) => [...r]); const n = A.length; for (let s = 0; s < 40; s++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { if (abs(A[p][q]) < 1e-14) continue; const a = 0.5 * atan2(2 * A[p][q], A[p][p] - A[q][q]); const [c, d] = [cos(a), sin(a)];
  for (let k = 0; k < n; k++) [A[k][p], A[k][q]] = [c * A[k][p] + d * A[k][q], c * A[k][q] - d * A[k][p]]; for (let k = 0; k < n; k++) [A[p][k], A[q][k]] = [c * A[p][k] + d * A[q][k], c * A[q][k] - d * A[p][k]]; } return A.map((r, i) => r[i]).sort((x, y) => x - y); };
const kron = (A, B) => A.flatMap((ra) => B.map((rb) => ra.flatMap((x) => rb.map((y) => x * y))));
/** J_z, J_+ and J_x of a spin j2/2, from m = j down. */
const spin = (j2) => { const n = j2 + 1; const m = Array.from({ length: n }, (_, i) => j2 / 2 - i); const j = j2 / 2; const up = zeros(n); for (let i = 1; i < n; i++) up[i - 1][i] = sqrt(j * (j + 1) - m[i] * (m[i] + 1)); const down = up[0].map((_, i) => up.map((r) => r[i])); return { z: zeros(n).map((r, i) => r.map((_, k) => (i === k ? m[i] : 0))), up, down, x: plus(up, down).map((r) => r.map((v) => v / 2)), one: zeros(n).map((r, i) => r.map((_, k) => +(i === k))) }; };
/** J1 · J2 as a matrix on both spins. */
const dot = (a, b) => { const [A, B] = [spin(a), spin(b)]; return plus(kron(A.z, B.z), plus(kron(A.up, B.down), kron(A.down, B.up)), 0.5); };
/** exp(−i a J_y) is real: turned state of a spin j that started at m = j. */
const turned = (j2, a, from = 0) => { const s = spin(j2); const G = plus(s.up, s.down, -1).map((r) => r.map((v) => (-v / 2) * (a / 4096))); let R = s.one; let t = s.one; for (let k = 1; k < 10; k++) { t = times(t, G).map((r) => r.map((v) => v / k)); R = plus(R, t); } for (let k = 0; k < 12; k++) R = times(R, R); return R.map((r) => r[from]); };
const lowest = (f, a, b) => { for (let i = 0; i < 200; i++) { const [p, q] = [a + (b - a) / 3, b - (b - a) / 3]; if (f(p) > f(q)) a = p; else b = q; } return (a + b) / 2; };

/** Energy of a shape ψ(x) in −½ψ'' + V, by integration. */
const energy = (psi, V, a, b, n = 6000) => { const d = 1e-4; return area((x) => ((psi(x + d) - psi(x - d)) / (2 * d)) ** 2 / 2 + V(x) * psi(x) ** 2, a, b, n) / area((x) => psi(x) ** 2, a, b, n); };
const L = (HB ** 2 / (MN * MN * 9.8)) ** (1 / 3); const EU = MN * 9.8 * L; // natural units of the bouncing neutron
const wall = (a) => energy((z) => z * exp(-z / a), (z) => z, 0, 25 * a);
const bell = (s) => energy((z) => z * exp(-z * z / 4 / s / s), (z) => z, 0, 12 * s);
/** Lowest energy above the mirror: step the equation outwards and look for a node-free solution that dies away. */
const bounce = () => root((E) => { let [y, v] = [0, 1]; const h = 1e-3; for (let z = 0; z < 6; z += h) { const k1 = 2 * (z - E) * y; const ym = y + (h / 2) * v; const vm = v + (h / 2) * k1; const k2 = 2 * (z + h / 2 - E) * ym; y += h * vm; v += h * k2; } return -y; }, 1.2, 2.5);

/** Flight through a magnet and to a screen, stepped. */
const flight = (far) => { const a = (MUB * 1500) / (38.964 * U); let [x, z, v] = [0, 0, 0]; const h = 1e-8; while (x < 0.05 + far - 1e-9) { if (x < 0.05 - 1e-9) { z += h * v + (h * h * a) / 2; v += a * h; } else z += h * v; x += 800 * h; } return 2 * z * 1000; };
const spot = (from, to) => { const v = turned(1, (to - from) * deg); return v[0] ** 2; };

const leg = [(x) => 1, (x) => (3 * x * x - 1) / 2, (x) => (35 * x ** 4 - 30 * x * x + 3) / 8];
const coef = (k) => area((x) => x * leg[k](x), 0, 1) / area((x) => leg[k](x) ** 2, 0, 1);
const miss = (n) => 2 * area((x) => { let s = x; for (let k = 0; k < n; k++) s -= coefs[k] * leg[k](x); return s * s; }, 0, 1);
const coefs = [0, 1, 2].map(coef);

const [HR, HI] = [[[2, 1], [1, 3]], [[0, -1], [1, 0]]];
const reach = (t) => { const [a, b] = evolve(HR, HI, t); return a[1][0] ** 2 + b[1][0] ** 2; };
const heat = () => { const real = [[2, 1, 0, 1], [1, 3, -1, 0], [0, -1, 2, 1], [1, 0, 1, 3]]; return levels(real).reduce((s, l) => s + exp(-l), 0) / 2; }; // every level appears twice
const rootOf = () => { let X = [[1, 0], [0, 1]]; let Y = [[0, 0], [0, 0]]; for (let k = 0; k < 60; k++) { const d = [X[0][0] * X[1][1] - X[0][1] * X[1][0] + Y[0][1] * Y[1][0], 0]; const inv = [[[X[1][1] / d[0], -X[0][1] / d[0]], [-X[1][0] / d[0], X[0][0] / d[0]]], [[0, -Y[0][1] / d[0]], [-Y[1][0] / d[0], 0]]]; const Q = cmul(inv, [HR, HI]); X = plus(X, Q[0]).map((r) => r.map((v) => v / 2)); Y = plus(Y, Q[1]).map((r) => r.map((v) => v / 2)); } return X[0][0]; }; // Newton: X → (X + X⁻¹H)/2

const box = (n, x) => sqrt(2) * sin(n * PI * x);
/** Oscillator strength in a box, with the matrix element integrated. */
const line = (n, k) => PI * PI * (n * n - k * k) * area((x) => box(n, x) * x * box(k, x), 0, 1, 2000) ** 2;
const upward = (k, not = 0) => { let s = 0; for (let n = k + 1; n < k + 120; n++) if (n !== not) s += (64 * n * n * k * k * ((n - k) % 2)) / (PI * PI * (n * n - k * k) ** 3); return s; };
/** Bound state of two deltas (one alone binds at 2 eV): the kink at one well, integrated outside and inside. */
const twin = (sign) => { const k0 = sqrt(2 / 0.0380998); const kink = (k) => { const c = sign > 0 ? [Math.cosh, Math.sinh] : [Math.sinh, Math.cosh]; return k + (k * c[1](k * 0.15)) / c[0](k * 0.15) - 2 * k0; }; const k = root(kink, 0.05 * k0, 3 * k0); return 0.0380998 * k * k; };
const twinGone = () => root((d) => { const k0 = sqrt(2 / 0.0380998); const k = 1e-5; return 2 * k0 - k - k / Math.tanh((k * d) / 2); }, 0.01, 1);

const tilt = () => { const [t, p] = [50 * deg, 30 * deg]; return [[cos(t / 2), 0], [sin(t / 2) * cos(p), sin(t / 2) * sin(p)]]; };
const mean = (kind, [[a, b], [c, d]]) => (kind === 'x' ? 2 * (a * c + b * d) : kind === 'y' ? 2 * (a * d - b * c) : a * a + b * b - c * c - d * d);
const spread = (s) => sqrt(1 - mean('x', s) ** 2) * sqrt(1 - mean('y', s) ** 2);
/** Chance of + along the first axis and then + along the second, by projecting amplitudes. */
const chain = (s, first, second) => { const e = { x: [[1, 0], [1, 0]], y: [[1, 0], [0, 1]] }; const amp = (u, v) => { let [re, im] = [0, 0]; u.forEach(([a, b], i) => { re += a * v[i][0] + b * v[i][1]; im += a * v[i][1] - b * v[i][0]; }); return (re * re + im * im) / 2; }; return amp(e[first], s) * (amp(e[second], e[first]) / 2); };
const squares = () => { const n = 9; const X = zeros(n); for (let k = 1; k < n; k++) X[k][k - 1] = X[k - 1][k] = sqrt(k); const S = times(X, X); let c = 0; for (let i = 0; i < 6; i++) for (let k = 0; k < 6; k++) c += abs(S[i][k]) > 1e-9; return c; };

/** Overlap of a shifted or re-scaled ground state with level n of an oscillator with x0 = 1/√2 (ħ = m = ω = 1). */
const osc = (n, x) => { let [a, b] = [0, PI ** -0.25 * exp((-x * x) / 2)]; for (let k = 0; k < n; k++) [a, b] = [b, sqrt(2 / (k + 1)) * x * b - sqrt(k / (k + 1)) * a]; return b; };
const shifted = (d, n) => area((x) => osc(0, x - d) * osc(n, x), -14, 14, 3000) ** 2; // d in units of √2 Δx
const softer = (ratio, n) => area((x) => (1 / (ratio * PI)) ** 0.25 * exp((-x * x) / 2 / ratio) * osc(n, x), -20, 20, 4000) ** 2;
const width9 = () => sqrt(H / (8 * PI * PI * 9.0122 * U * 2e6)) * 1e9;

/** Sweep of two levels, stepped; frequencies in MHz, time in µs. Starts in the lower level; the chance to end in the upper one. */
const sweep = (g, rate) => { const far = 10 * g + 10 * sqrt(rate); const T = far / rate; const n = 60000; const dt = (2 * T) / n; let [s, m] = [0, 0]; const V = PI * g; const far0 = hypot(PI * far, V); let [a, b, c, d] = [sqrt((1 + (PI * far) / far0) / 2), 0, -sqrt((1 - (PI * far) / far0) / 2), 0];
  for (let i = 0; i < n; i++) { const D = PI * rate * (-T + (i + 0.5) * dt); const w = hypot(D, V); const [co, si] = [cos(w * dt), sin(w * dt) / w]; [a, b, c, d] = [a * co + (D * b + V * d) * si, b * co - (D * a + V * c) * si, c * co + (V * b - D * d) * si, d * co - (V * a - D * c) * si];
    if (i > n * 0.99) { const h = hypot(D, V); const [u, v] = [sqrt((1 + D / h) / 2), sqrt((1 - D / h) / 2)]; s += (u * a + v * c) ** 2 + (u * b + v * d) ** 2; m++; } } return s / m; };
const ring = (n) => { const A = zeros(n); for (let i = 0; i < n; i++) { A[i][(i + 1) % n] -= 1; A[(i + 1) % n][i] -= 1; } return levels(A); };

/** Mean square distance of two particles in a box, on a grid. kind: 1 bosons, −1 fermions, 0 different. */
const apart = (n, k, kind) => { const m = 160; let [s, w] = [0, 0]; const u = Array.from({ length: m }, (_, i) => [box(n, (i + 0.5) / m), box(k, (i + 0.5) / m)]); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { const [A, B] = [u[i][0] * u[j][1], u[i][1] * u[j][0]]; const p = A * A + kind * A * B; w += p; s += p * ((i - j) / m) ** 2; } return sqrt(s / w); };
const both = (t) => { const s = [0, sqrt(0.5), -sqrt(0.5), 0]; const u = [cos((t * deg) / 2), sin((t * deg) / 2)]; return (s[0] * u[0] + s[1] * u[1]) ** 2; }; // singlet, + along z and + at angle t
const mixed = (t, v) => v * both(t) + (1 - v) / 4;
const game = () => { let top = 0; for (let c = 0; c < 64; c++) { const s = (k) => (c >> k) & 1 ? -1 : 1; const [x1, x2, x3, y1, y2, y3] = [0, 1, 2, 3, 4, 5].map(s); top = max(top, +(x1 * x2 * x3 === -1) + +(x1 * y2 * y3 === 1) + +(y1 * x2 * y3 === 1) + +(y1 * y2 * x3 === 1)); } return 25 * top; };
const links = (n) => { let top = 0; for (let c = 0; c < 2 ** (2 * n); c++) { const s = (k) => ((c >> k) & 1 ? -1 : 1); let t = -s(0) * s(2 * n - 1); for (let k = 0; k < 2 * n - 1; k++) t += s(k) * s(k + 1); top = max(top, t); } return top; };
const noisy = (v, e) => { const E = (t) => { const same = (1 + v * cos(t * deg)) / 2; let s = 0; for (const [a, pa] of [[1, e], [0, 1 - e]]) for (const [b, pb] of [[1, e], [0, 1 - e]]) s += pa * pb * (a && b ? 2 * same - 1 : a || b ? 0 : 1); return s; }; return 3 * E(45) - E(135); };

const reduced = 1 / (1 / 1.007825 + 1 / 34.968853) * U;
const crowd = () => { let top = 0; const p = (J) => (2 * J + 1) * exp((-H * 313e9 * J * (J + 1)) / KB / 300); for (let J = 0; J < 20; J++) if (p(J) > p(top)) top = J; return top; };
const wobble = (j2, i) => { const { x } = spin(j2); return sqrt(times(x, x)[i][i]); };
/** Hyperfine levels of a spin i2/2 with an electron in a field b (same units as A), smallest first. */
const split = (i2, A, b = 0) => levels(plus(dot(i2, 1).map((r) => r.map((v) => v * A)), kron(spin(i2).one, spin(1).z), b));
const clock = (mT) => { const E = split(1, 1420.4058, 28.02495 * mT); return max(...E.filter((e) => abs(e - (1420.4058 / 4 + (28.02495 * mT) / 2)) > 1e-6 && abs(e - (1420.4058 / 4 - (28.02495 * mT) / 2)) > 1e-6)) - E[0]; };
/** Expectation of S_z in |J, M⟩ made by lowering from the top (J = l + ½) or orthogonal to it. */
const upShare = (l2, M2, high) => { const A = spin(l2); const B = spin(1); const low = plus(kron(A.down, B.one), kron(A.one, B.down)); let v = Array((l2 + 1) * 2).fill(0); v[0] = 1; for (let M = l2 + 1; M > M2; M -= 2) { v = low.map((r) => r.reduce((s, x, k) => s + x * v[k], 0)); const n = hypot(...v); v = v.map((x) => x / n); } let up = 0; v.forEach((x, k) => { if (k % 2 === 0) up += x * x; }); return high ? up : 1 - up; };
const singlets = (n) => { let [a, b] = [0, 0]; for (let c = 0; c < 2 ** n; c++) { let s = 0; for (let k = 0; k < n; k++) s += (c >> k) & 1; a += s === n / 2; b += s === n / 2 + 1; } return a - b; };

export const exams = {
  'sp-x-variasi': [() => lowest(wall, 0.3, 2) * L * 1e6, () => (wall(lowest(wall, 0.3, 2)) * EU) / E0 * 1e12, () => 100 * (wall(lowest(wall, 0.3, 2)) / bounce() - 1),
    () => { const a = lowest(wall, 0.3, 2); const p = (z) => (z * exp(-z / a)) ** 2; return (100 * area((z) => z * p(z), 0, 25 * a)) / area(p, 0, 25 * a) / wall(a); }, () => 100 * (bell(lowest(bell, 0.3, 2)) / (2.33810741 / 2 ** (1 / 3)) - 1), () => 100 * (energy((x) => x * (1 - x), () => 0, 0, 1) / (PI * PI / 2) - 1)],
  'sp-x-stern': [() => flight(0), () => flight(0.3), () => spot(0, 40) * (1 - spot(40, 0)), () => 0, () => { let p = 1; for (let a = 0; a < 90; a += 15) p *= spot(a, a + 15); return p; }, () => turned(2, 60 * deg, 1)[1] ** 2],
  'sp-x-vektor': [() => coefs[1], () => coefs[0] - coefs[1] / 2, () => miss(2), () => coefs[2], () => (100 * miss(3)) / miss(2), () => { const re = 1 * 3 + 0 + (0 * 1 + 2 * -1); const im = 0 + (0 * -1 - 2 * 1); return (re * re + im * im) / (5 * 11); }],
  'sp-x-spektral': [rootOf, heat, () => { let top = 0; for (let t = 0; t < 2.2; t += 0.004) top = max(top, reach(t)); return top; }, () => lowest((t) => -reach(t), 0.5, 1.5),
    () => { const K = (a, b) => [2 * a + b, 5 * a + 2 * b]; const a = root((x) => K(x, -2 * x)[1] - 1, -5, 5); return Math.round(max(a * 1 - 2 * a, a * 4 - 2 * a) * 1e9) / 1e9; }, () => { let n = 1; while (n * (2.83 / (2 * n * n)) > 0.01) n++; return n; }],
  'sp-x-dirac': [() => 100 * upward(1, 2), () => upward(2), () => twin(1), () => twin(-1), twinGone, () => ((0.5 * ME * (1e6) ** 2) * 1e-12) / HB],
  'sp-x-cocok': [() => spread(tilt()), () => 100 * (spread(tilt()) / mean('z', tilt()) - 1), () => chain(tilt(), 'x', 'y'), () => chain(tilt(), 'y', 'x'), squares, () => { let c = 0; for (let l = 0; l < 4; l++) for (let m = -l; m <= l; m++) for (const s of [0.5, -0.5]) c += l === 2 && m === 1 && abs(s) > 0; return c; }],
  'sp-x-waktu': [() => (5 * 0.057883818 * 2) / 0.014, () => (5 * 0.057883818 * 2) / 0.014 / 10 / 0.08617333, () => 3e15 * 2 * PI * (HB / (E0 * 5)), () => { return sqrt(2) * sqrt(HB * 1e-3 / 1e-3 / 2) * 1e18; },
    () => { const w = (t) => 1 - 4 * t + 4.25 * t * t; return 10 * sqrt(w(lowest(w, 0, 2))); }, () => { const w = (t) => 1 - 4 * t + 4.25 * t * t; return (lowest(w, 0, 2) * ME * 1e-16) / HB * 1e15; }],
  'sp-x-koheren': [width9, () => { let s = 0; const d = 15 / width9() / sqrt(2); for (let n = 1; n < 12; n++) s += n * shifted(d, n); return s; }, () => shifted(15 / width9() / sqrt(2), 1), () => softer(3, 0), () => { let s = 0; for (let n = 1; n < 40; n++) s += n * softer(3, n); return s; }, () => -10 * log10(1 - 0.8 * (1 - 1 / 3))],
  'sp-x-amonia': [() => { const E = levels([[1, 0.6], [0.6, -1]]); return E[1] - E[0]; }, () => sweep(1.2, 40), () => root((v) => exp(-(4 * PI * PI * 0.36) / v) - 0.01, 0.5, 20), () => { const p = 1 - sweep(1.2, 40); let s = 0; for (let k = 0; k < 100; k++) { const f = (2 * PI * k) / 100; s += p * (1 - p) * hypot(1 + cos(f), sin(f)) ** 2; } return s / 100; },
    () => { const m = (2.5e-3 * (295e3 / (HB * 299792458))) / (2 * 0.9e9) * E0; return (1 + cos(m)) / 2; }, () => { const E = ring(5); return -2 * (E[0] + E[1] + E[2]); }],
  'sp-x-tensor': [() => 10 * apart(1, 2, 1), () => 10 * apart(1, 3, -1), () => { const [a, b] = [sqrt(0.92), sqrt(0.08)]; return 100 * (((1 * a - 1 * a) / 2) ** 2 + 2 * (b / 2) ** 2); }, () => { const M = dot(1, 1).map((r) => r.map((v) => 4 * v * 25e-6 * E0 / HB)); return lowest((t) => { const [a, b] = evolve(M, zeros(4), t * 1e-12); return -(a[2][1] ** 2 + b[2][1] ** 2); }, 10, 30); },
    () => { const [p, q] = [1, 3]; const x2 = (1 / p + 1 / q) / 4; const p2 = (p + q) / 4; return 0.5 / sqrt(x2 * p2); }, () => { let c = 0; for (let a = 0; a < 6; a++) for (let b = a; b < 6; b++) for (let d = b; d < 6; d++) c++; return c; }],
  'sp-x-bell': [() => both(90) - 2 * both(45), () => { let v = 0; for (v = 0.5; v < 1; v += 0.0005) { let ok = false; for (let t = 1; t < 90; t++) if (mixed(2 * t, v) > 2 * mixed(t, v)) ok = true; if (ok) break; } return v; }, () => noisy(1, 0.9), () => links(4) / (7 * cos(PI / 8) - cos((7 * PI) / 8)), game, () => { const y = lowest((q) => -(q * (1 - q) ** 2) / (1 + q) ** 2, 0, 1); const p = (y * (1 - y) ** 2) / (1 + y) ** 2; let [n, q] = [0, 1]; while (q > 0.01) { q *= 1 - p; n++; } return n; }],
  'sp-x-sudut': [() => root((r) => (HB * HB) / (reduced * (r * 1e-12) ** 2) / H - 626e9 < 0 ? 1 : -1, 50, 300), () => (313 * (4 * 5 - 3 * 4)) / 1000, crowd, () => wobble(6, 2), () => turned(3, 60 * deg)[0] ** 2, () => root((j) => 0.01 - sqrt(2 * j * 0.25) / j, 10, 1e5)],
  'sp-x-jumlah': [() => { const E = split(7, 1); return 9192.63177 / (E.at(-1) - E[0]); }, () => { const E = split(7, 1); return (9192.63177 / (E.at(-1) - E[0])) * E.at(-1); }, () => 1000 * (clock(0.1) - 1420.4058), () => root((B) => clock(B) - 2 * 1420.4058, 20, 300), () => upShare(4, 3, true),
    () => { const up = upShare(2 * 2, 3, false); return (1.5 + (up - 0.5)) / 1.5; }, () => singlets(6)],
};

export const practice = {
  'sp-l-tebak': ({ A, B, k }) => { let top = Infinity; for (let s = 0.05; s < 6; s *= 1.002) top = min(top, A / s ** 2 + B * s ** k); return top; },
  'sp-l-magnet': ({ a, b }) => { const p = spot(0, a) * spot(a, b); return p < 1e-12 ? 0 : p; },
  'sp-l-kemiripan': ({ u, v }) => { // the share of u along v, from |u|² less what is left after removing v
    const n = v.flat().reduce((s, x) => s + x * x, 0); let [re, im] = [0, 0]; v.forEach(([a, b], i) => { re += (a * u[i][0] + b * u[i][1]) / n; im += (a * u[i][1] - b * u[i][0]) / n; }); const rest = u.map(([a, b], i) => [a - re * v[i][0] + im * v[i][1], b - re * v[i][1] - im * v[i][0]]); const m = (w) => w.flat().reduce((s, x) => s + x * x, 0); return abs(1 - m(rest) / m(u)); },
  'sp-l-fungsi': ({ a, b, kind }) => { if (kind === 'exp') { let [t, s] = [[[1, 0], [0, 1]], [[1, 0], [0, 1]]]; const G = [[-a / 20480, -b / 20480], [-b / 20480, -a / 20480]]; for (let k = 1; k < 10; k++) { t = times(t, G).map((r) => r.map((x) => x / k)); s = plus(s, t); } for (let k = 0; k < 10; k++) s = times(s, s); return s[0][0]; } const x = root((q) => q * q + (b / (2 * q)) ** 2 - a, sqrt(b / 2), sqrt(a) + 1); const y = b / (2 * x); return kind === 'sqrt' ? x : x / (x * x - y * y); },
  'sp-l-kuat': ({ k, n }) => { let s = 0; for (let j = k + 1; j < k + 14; j++) if (j !== n) s += line(j, k); for (let j = k + 14; j < 400; j++) s += ((j - k) % 2 ? 64 * j * j * k * k : 0) / (PI * PI * (j * j - k * k) ** 3); return s; },
  'sp-l-takpasti': ({ t, p }) => { const s = [[cos((t * deg) / 2), 0], [sin((t * deg) / 2) * cos(p * deg), sin((t * deg) / 2) * sin(p * deg)]]; const v = spread(s); return v < 1e-7 ? 0 : v; },
  'sp-l-landau': ({ B, m, n }) => (((H / (2 * PI)) * E0 * B) / (m * ME) / E0) * 1000 * (n + 0.5),
  'sp-l-geser': ({ w, d, n }) => shifted(d / w / sqrt(2), n),
  'sp-l-lewat': ({ g, v }) => 100 * sweep(g, v),
  'sp-l-jarak': ({ n, k, a, kind }) => a * apart(n, k, kind),
  'sp-l-detektor': ({ v, e }) => noisy(v, e),
  'sp-l-miring': ({ j2, m2, th }) => turned(j2, th * deg)[(j2 - m2) / 2] ** 2,
  'sp-l-gabung': ({ a, b, J, A }) => { const E = levels(dot(a, b)); let k = 0; for (let j = abs(a - b); j < J; j += 2) k += j + 1; return A * E[k + floor(J / 2)]; },
};
