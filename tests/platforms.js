// Second calculations for the quantum platform exams and practice problems: photon numbers summed one by one,
// matrices diagonalised, polynomials multiplied out, fields added up piece by piece.
const { PI, abs, atan2, cos, exp, floor, log2, max, sin, sqrt } = Math;
const [hbar, kB, e, c, eps, u] = [1.0545718e-34, 1.380649e-23, 1.60217663e-19, 299792458, 8.8541878e-12, 1.66053907e-27];
const deg = PI / 180;

const range = (n) => Array.from({ length: n }, (_, i) => i);
const sum = (n, g) => { let s = 0; for (let i = 0; i < n; i++) s += g(i); return s; };
const choose = (n, k) => (k ? (choose(n - 1, k - 1) * n) / k : 1);
const fact = (n) => (n > 1 ? n * fact(n - 1) : 1);
/** Where a rising or falling g crosses zero between a and b. */
const solve = (g, a, b) => { const up = g(b) > 0; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (g(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
/** Eigenvalues of a real symmetric matrix (Jacobi rotations), sorted. */
const eigen = (M) => {
  const A = M.map((r) => [...r]); const n = A.length;
  for (let sweep = 0; sweep < 60; sweep++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
    if (abs(A[p][q]) < 1e-13) continue; const t = 0.5 * atan2(2 * A[p][q], A[q][q] - A[p][p]); const [C, S] = [cos(t), sin(t)];
    for (let k = 0; k < n; k++) { const [x, y] = [A[k][p], A[k][q]]; A[k][p] = C * x - S * y; A[k][q] = S * x + C * y; }
    for (let k = 0; k < n; k++) { const [x, y] = [A[p][k], A[q][k]]; A[p][k] = C * x - S * y; A[q][k] = S * x + C * y; }
  }
  return A.map((r, i) => r[i]).sort((x, y) => x - y);
};
const entropy = (p) => -p * log2(p) - (1 - p) * log2(1 - p);

/** Photons (a list of counts per wire) through a real 2×2 beam splitter, by multiplying out the polynomial. */
const split = (m, n) => { // amplitudes of |k, m+n-k⟩ after a†→(c+d)/√2, b†→(c−d)/√2
  let poly = [1]; const mult = (s) => { const out = Array(poly.length + 1).fill(0); poly.forEach((v, k) => { out[k + 1] += v / sqrt(2); out[k] += (s * v) / sqrt(2); }); poly = out; };
  for (let i = 0; i < m; i++) mult(1); for (let i = 0; i < n; i++) mult(-1);
  return poly.map((v, k) => (v * sqrt(fact(k) * fact(m + n - k))) / sqrt(fact(m) * fact(n)));
};
/** Chance that both of two click detectors fire, for photon number chances P(n), each photon seen with chance s on each side. */
const bothClick = (P, s) => sum(80, (n) => (P(n) ? P(n) * sum(n + 1, (i) => sum(n - i + 1, (j) => (i && j ? choose(n, i) * choose(n - i, j) * s ** (i + j) * (1 - 2 * s) ** (n - i - j) : 0))) : 0));
/** Levels of an NV centre from the 3×3 matrix; the field lies in the x-z plane. */
const nvLines = (gb, th) => { const s = (gb * sin(th)) / sqrt(2); const l = eigen([[2870 + gb * cos(th), s, 0], [s, 0, s], [0, s, 2870 - gb * cos(th)]]); return [l[1] - l[0], l[2] - l[0]]; };
/** The field (mT) and angle (degrees) whose lines are f1, f2: their distance fixes the field at each angle, their sum the angle. */
const nvField = (f1, f2) => {
  const field = (a) => solve((B) => { const [x, y] = nvLines(28.03 * B, a * deg); return y - x - (f2 - f1); }, 0, 60);
  const angle = solve((a) => { const [x, y] = nvLines(28.03 * field(a), a * deg); return x + y - (f1 + f2); }, 0, 89.9); return [field(angle), angle];
};
/** Thermal photons by summing over levels; hot modes with the integral instead. */
const thermal = (f, T) => { const x = (2 * PI * hbar * f) / (kB * T); const n = Math.min(4e6, floor(45 / x) + 2); let [z, m, p] = [0, 0, 1]; const q = exp(-x); for (let i = 0; i < n; i++) { z += p; m += i * p; p *= q; } return m / z; };
/** Attenuator chain written as separate contributions, each reduced by everything after it. */
const noise = (f, stages) => { const after = (i) => stages.slice(i).reduce((s, [dB]) => s + dB, 0); return thermal(f, 300) * 10 ** (-after(0) / 10) + stages.reduce((s, [dB, T], i) => s + thermal(f, T) * (10 ** (-after(i + 1) / 10) - 10 ** (-after(i) / 10)), 0); };
/** Energy of the level that is mostly |11⟩. */
const pushed = (g, d, al) => { // energies measured from |11⟩ in MHz; |20⟩ and |02⟩ sit at ±d − al
  const M = [[0, sqrt(2) * g, sqrt(2) * g], [sqrt(2) * g, d - al, 0], [sqrt(2) * g, 0, -d - al]]; return eigen(M).reduce((x, y) => (abs(y) < abs(x) ? y : x), 1e9);
};
/** Shift per photon of a resonator, from the exact levels of a three-level atom beside it (energies relative to one resonator quantum). */
const dispersive = (g, d, al) => {
  const near = (M, x) => eigen(M).reduce((p, y) => (abs(y - x) < abs(p - x) ? y : p), 1e9); const s = g / 400; // weak coupling, scaled back at the end
  const E = (q, n) => { const N = q + n; const lev = range(Math.min(3, N + 1)); const M = lev.map((i) => lev.map((j) => (i === j ? i * d + (i === 2 ? al : 0) : abs(i - j) === 1 ? s * sqrt(max(i, j)) * sqrt(N - Math.min(i, j)) : 0))); return near(M, q * d + (q === 2 ? al : 0)); };
  return ((E(1, 1) - E(1, 0)) - (E(0, 1) - E(0, 0))) / 2 * 400 ** 2;
};
/** Positions of n ions in a harmonic trap (units of ell), by letting them slide downhill, and their mode frequencies. */
const crystal = (n) => {
  let x = range(n).map((i) => i - (n - 1) / 2); const force = (y) => y.map((a, i) => -a + y.reduce((s, b, j) => (i === j ? s : s + (a > b ? 1 : -1) / (a - b) ** 2), 0));
  for (let i = 0; i < 4000; i++) { const F = force(x); x = x.map((a, k) => a + 0.05 * F[k]); }
  const M = x.map((_, i) => x.map((__, j) => { const h = 1e-4; const [p, q] = [1, -1].map((s) => force(x.map((a, k) => a + (k === j ? s * h : 0)))[i]); return -(p - q) / (2 * h); }));
  return { x, modes: eigen(M.map((r, i) => r.map((v, j) => (v + M[j][i]) / 2))).map(sqrt) };
};
const decoy = (mu, nu, Qm, Qn, d) => { // the smallest Y1 that fits, when only Y1 and Y2 can be nonzero beyond Y0
  const [A, B] = [Qm * exp(mu) - d, Qn * exp(nu) - d]; const det = mu * (nu * nu) / 2 - (mu * mu) / 2 * nu; return (A * (nu * nu) / 2 - (mu * mu) / 2 * B) / det;
};
/** Value at 0 of the polynomial through some points, by solving for its coefficients. */
const atZero = (xs, ys) => { const A = xs.map((x, i) => [...xs.map((_, k) => x ** k), ys[i]]); const n = xs.length; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { const m = A[j][i] / A[i][i]; A[j] = A[j].map((v, k) => v - m * A[i][k]); } return A[0][n] / A[0][0]; };

const dot = { g: 150 / 4800 };
const fibre = () => { const t = 0.0015; const Q = (mu) => 2e-6 + sum(40, (n) => exp(-mu) * mu ** n / fact(n) * (1 - (1 - t) ** n)); return { Qm: Q(0.5), Qn: Q(0.1), bad: 1e-6 + 0.015 * (Q(0.5) - 2e-6) }; };
const reach = (Y0) => solve((km) => { const t = 0.15 * 10 ** (-0.02 * km); return (Y0 / 2 + 0.015 * t) / (Y0 + t) - 0.11; }, 0, 600);
const yb = { m: 170.936 * u, W: 2 * PI * 40e6 }; const ybV = () => ((2 * sqrt(2) * 3) / 40) * yb.m * 4e-8 * yb.W ** 2 / (2 * e);
const ca = { m: 39.9626 * u, l: 1.5e-10, R: 1e-3 };
/** Field on the axis of the ring, adding up its pieces; r is a sideways offset. */
const ringField = (r, z) => { const n = 4000; let [x, up] = [0, 0]; for (let i = 0; i < n; i++) { const a = (2 * PI * i) / n; const [dx, dy] = [r - ca.R * cos(a), -ca.R * sin(a)]; const d = sqrt(dx * dx + dy * dy + z * z); const q = (ca.l * ca.R * 2 * PI) / n / (4 * PI * eps * d ** 3); x += q * dx; up += q * z; } return [x, up]; };
const kZ = () => sqrt((e * ringField(0, 1e-6)[1]) / 1e-6 / ca.m); const rb = { m: 86.9092 * u, k: (2 * PI) / 780.24e-9, G: 2 * PI * 6.07e6 };
/** Temperature where friction and random kicks balance, with the slope of the scattering rate taken numerically. */
const balance = (d) => { const R = (x) => 1 / (1 + 4 * x * x); const slope = (R(d + 1e-5) - R(d - 1e-5)) / 2e-5; return (hbar * rb.G * R(d)) / slope / kB; };
const erfc = (x) => { let s = 0; const h = 1e-4; for (let t = x + h / 2; t < x + 6; t += h) s += exp(-t * t) * h; return (2 / sqrt(PI)) * s; };
const readout = (gainFirst) => { const hemt = (kB * 3) / (2 * PI * hbar * 7e9); // noise and signal power followed through every stage
  let [s, n] = [1, 0.5]; const lose = (t) => { s *= t; n = n * t + (1 - t) * 0.5; }; const amp = (g, add) => { s *= g; n = g * (n + add); };
  if (gainFirst) { amp(100, 0.5); lose(0.7); } else { lose(0.7); amp(100, 0.5); } return (0.5 * s) / (n + hemt); };

export const exams = {
  'pk-x-hitung': [
    () => { let p = 0; for (let m = 0; m < 16; m++) { const k = m.toString(2).split('1').length - 1; if (k === 2) p += 0.7 ** 2 * 0.3 ** 2; } return p; },
    () => { const P = range(5).map((k) => choose(4, k) * 0.7 ** k * 0.3 ** (4 - k)); return Number((P.reduce((s, p, k) => s + k * (k - 1) * p, 0) / P.reduce((s, p, k) => s + k * p, 0) ** 2).toFixed(12)); },
    () => Number(sum(300, (n) => ((2 / 3) ** n / 3) * 0.5 ** n).toFixed(12)),
    () => bothClick((n) => exp(-4) * 4 ** n / fact(n), 0.35), () => bothClick((n) => (n === 4 ? 1 : 0), 0.35),
    () => solve((nm) => (PI * PI * hbar * c) / 240 / (nm * 1e-9) ** 4 - 1.013e5, 1, 100),
  ],
  'pk-x-lengan': (() => { const w = (2 * PI * c) / 1064e-9; const N = (2e5 * 0.01) / (hbar * w); const k = w / c; const read = (n) => 1 / (2 * k * sqrt(n)); const kicked = (n) => (2 * hbar * k * sqrt(n) * 0.01) / 40; return [
    () => N / 1e21, () => read(N) * 1e18, () => read(N) / 4e3 * 1e22,
    () => { const V = (sqrt(0.92) * sqrt(0.1)) ** 2 + sqrt(1 - 0.92) ** 2; return -10 * Math.log10(V); }, () => solve((x) => 1 / sqrt(x) - sqrt(0.172), 1, 20),
    () => solve((mw) => { const n = (mw * 1e6 * 0.01) / (hbar * w); return kicked(n) - read(n); }, 0.01, 100)]; })(),
  'pk-x-titik': [
    () => dot.g, () => solve((b) => (2 * b * (1 - b) + b * b) - dot.g, 0, 0.5) * 100, () => (dot.g * 0.2 ** 2) / 2 * 1e4,
    () => sum(30, (n) => (n > 1 ? exp(-0.2) * 0.2 ** n / fact(n) : 0)) / ((dot.g * 0.04) / 2),
    () => { let [x, t] = [0, 0]; const h = 1e-5; while (x < 1 / 6) { x += h * (0.625 * (1 - x) - 1.25 * x); t += h; } return t * 1000; },
    () => 1000 / (0.8 + 1.6),
  ],
  'pk-x-kembar': [
    () => solve((l) => c / 1530 + c / l - c / 775, 1000, 3000), () => solve((v) => 0.5 * (1 - v) * 2400 - 84, 0, 1),
    () => { const s = (2 * PI * c * 8e-9) / 1550e-9 ** 2 / 2.35482; const v = (t) => { let [re, all] = [0, 0]; for (let x = -6; x <= 6; x += 0.01) { const p = exp((-x * x) / 2); re += p * cos(x * s * t); all += p; } return (re / all) ** 2; }; return 2 * solve((um) => v((um * 1e-6) / c) - 0.5, 1, 500); },
    () => Number((split(2, 0)[1] ** 2).toFixed(12)), () => { const p = split(2, 1); return Number((p[0] ** 2 + p[3] ** 2).toFixed(12)); },
    () => { const inner = split(1, 1); const [re, im] = [0, 1].map((part) => sum(3, (k) => { const ph = 30 * deg * k; return inner[k] * (part ? sin(ph) : cos(ph)) * split(k, 2 - k)[1]; })); return Number((re * re + im * im).toFixed(12)); },
  ],
  'pk-x-serat': [
    () => Number((15 * 10 ** (-(0.2 * 100) / 10)).toFixed(12)), () => { const { Qm, bad } = fibre(); return (bad / Qm) * 100; },
    () => { const { Qm, Qn } = fibre(); return decoy(0.5, 0.1, Qm, Qn, 2e-6) * 1e3; },
    () => { const { Qm, Qn, bad } = fibre(); const Q1 = decoy(0.5, 0.1, Qm, Qn, 2e-6) * 0.5 * exp(-0.5); return 0.5 * (Q1 * (1 - entropy(0.016)) - 1.16 * Qm * entropy(bad / Qm)) * 1e6; },
    () => reach(2e-6), () => Number((reach(2e-8) - reach(2e-6)).toFixed(8)),
  ],
  'pk-x-kompas': (() => { const [a, b] = nvLines(28.03 * 6, 40 * deg).map((x) => Number(x.toFixed(2))); return [
    () => nvField(a, b)[0], () => nvField(a, b)[1],
    () => { let [top, t] = [Infinity, 0]; for (let x = 0.01; x < 3; x += 0.0001) { const y = exp(x / 0.6) / sqrt(x); if (y < top) { top = y; t = x; } } return t; },
    () => { const n = 0.02 * 1e17 * 1e-9 / 4; const [T, tau] = [1, 0.3e-6]; const slope = n * 0.02 * exp(-0.5) * 2 * PI * 28.03e9 * tau; return sqrt(n) / slope / sqrt(T / tau) * 1e9; },
    () => { const m = 1.41e-26; const I = m / (PI * 1e-24); return ((4e-7 * PI * I * 1e-24) / 2 / (1e-24 + 1e-16) ** 1.5) * 1e9; },
    () => solve((T) => 2.82 / (10 / sqrt(T)) - 3, 1, 1e4)]; })(),
  'pk-x-transmon': (() => { const EJ = solve((x) => sqrt(8 * x * 0.2) - 0.2 - 4.8, 1, 100); const Ic = (4 * PI * e * EJ * 1e9 * 2 * PI * hbar) / (2 * PI * hbar); return [
    () => EJ, () => (PI * 180e-6) / 2 / Ic / 1000, () => solve((x) => sqrt(8 * EJ * abs(cos(PI * x)) * 0.2) - 0.2 - 4.4, 0, 0.49),
    () => abs(dispersive(80, -1700, -200)) * 1000, () => solve((n) => 2 * 0.08 * sqrt(n) - 1.7, 1, 1000), () => abs(pushed(0.03, 80, -200)) * 1e4 * 1000]; })(),
  'pk-x-perangkap': (() => { const w = 2 * PI * 3e6; const three = crystal(3); const ell = (e * e / (4 * PI * eps * yb.m * (2 * PI * 5e5) ** 2)) ** (1 / 3); return [
    () => sqrt(8) * w / yb.W, () => solve((V) => (sqrt(2) * e * V) / (2 * yb.m * 4e-8 * yb.W) - w, 1, 5000), () => (e * 50) / (yb.m * w * w) * 1e9,
    () => { const V = ybV(); const X = (e * 50) / (yb.m * w * w); return ((e * V) / (yb.m * 4e-8)) * X / yb.W ** 2 * 1e9; }, // the oscillating force at X over mΩ²
    () => sqrt(((2 * PI * hbar) / 369.5e-9) ** 2 / (2 * yb.m) / (hbar * w)), () => (three.x[2] - three.x[1]) * ell * 1e6, () => three.modes[2] / 2]; })(),
  'pk-x-kulkas': [
    () => noise(7e9, [[10, 4], [20, 0.1], [30, 0.01]]) * 1e3, () => noise(7e9, [[10, 4], [20, 0.1], [30, 0.06]]) * 1e3, () => solve((mK) => thermal(7e9, mK / 1000) - 1e-3, 20, 200),
    () => readout(false) * 100, () => solve((n) => 1e-4 - erfc(sqrt(2 * readout(false) * n)) / 2, 1, 40), () => readout(true) * 100,
  ],
  'pk-x-awan': [
    () => { const s = [0, 1].map((a) => sum(4, (m) => { const w = [m & 1, m >> 1].reduce((p, x) => p * (x ? 0.03 : 0.97), 1); return w * ((m & 1) ^ (m >> 1) ^ a ? -1 : 1); })); return 0.62 / s[0]; },
    () => { const p = 0.81; return (2 * sqrt((p * (1 - p)) / 1e4)) / (1 - 4 * 0.03 * 0.97); }, () => Number(atZero([1, 3, 5], [1, 0, 0]).toFixed(12)),
    () => { const k = [0, 1, 2].map((j) => atZero([1, 3, 5], [0, 1, 2].map((i) => (i === j ? 1 : 0)))); let top = Infinity; for (let a = 1; a < 280; a++) for (let b = 1; a + b < 280; b++) { const v = 280 * (k[0] ** 2 / a + k[1] ** 2 / b + k[2] ** 2 / (280 - a - b)); if (v < top) top = v; } return Number(top.toFixed(9)); },
    () => (0.8 - atZero([1, 3, 5], [1, 3, 5].map((l) => 0.8 * exp(-0.1 * l)))) * 1e4, () => { const p = 0.005; const w = [(4 - p) / 4, p / 4, p / 4, p / 4].map((x) => x / (1 - p)); let v = 1; for (let i = 0; i < 120; i++) v *= w.reduce((s, x) => s + x, 0) ** 2; return v; },
  ],
  'ku-x-cincin': [
    () => ringField(0, 1e-5)[1], () => sqrt((-e * ringField(1e-6, 0)[0]) / 1e-6 / ca.m) / (2 * PI) / 1000,
    () => { const k = kZ(); let [z, v, t] = [1, k, 0]; const h = 1e-12; while (z < Math.E) { v += h * k * k * z; z += h * v; t += h; } return t * 1e9; },
    () => solve((MHz) => 0.05 ** 2 * (2 * PI * MHz * 1e6) ** 2 / 2 - kZ() ** 2, 1, 200),
    () => solve((r) => { const W = 2 * PI * 12e6; const a = (kZ() ** 2 * r) / W ** 2; return (a * W) ** 2 / 2 - kZ() ** 2 - (2 * PI * 6e5) ** 2; }, 1, 200),
    () => { const T = hbar / (2 * 7.1e-9) / kB; return sqrt((kB * T) / ca.m) / (2 * PI * 6e5) * 1e9; },
    () => { const k = (2 * PI) / 397e-9; let [v, t] = [1, 0]; const h = 1e-9; while (v > 1 / Math.E) { v += (h * hbar * k * ((1e8 - k * v) - (1e8 + k * v))) / ca.m; t += h; } return t * 1e6; }, // the two beams, one step at a time
    () => solve((uK) => { const k = (2 * PI) / 397e-9; const v2 = (kB * uK * 1e-6) / ca.m; const lost = hbar * k * 2 * 4 * k * v2; const gained = [0, 2].reduce((s, n) => s + (n * hbar * k) ** 2 / (2 * ca.m) / 2, 0) / 7.1e-9; return lost - gained; }, 1, 5000),
  ],
  'ku-x-molase': [
    () => solve((v) => rb.k * v - 2 * PI * 1e8, 0, 1000), () => (hbar * rb.k) / rb.m * 1000, () => 300 / ((hbar * rb.k) / rb.m) / 1000,
    () => { const a = ((hbar * rb.k) / rb.m) * (rb.G / 2); const h = 1e-7; let [v, x] = [300, 0]; while (v > 0) { x += h * (v - (a * h) / 2); v -= a * h; } return x * 100; },
    () => { const R = (v) => 1 / (1 + 4 * ((rb.k * v - 2 * PI * 1e8) / rb.G) ** 2); return (100 * R(60)) / R(78.024); },
    () => { let [v, t] = [1, 0]; const h = 0.001; while (v * v > 1e-3) { v *= 1 - h / 40; t += h; } return t; }, () => balance(-1) * 1e6,
    () => { const v = 1e8 * 780.24e-9; const p = rb.m * v; const E = (x) => (x * x) / (2 * rb.m); const recoil = (hbar * rb.k) ** 2 / (2 * rb.m); // mean energy after both emissions, without the second-order recoil
      return ((E(p) - (E(p - 2 * hbar * rb.k) + E(p)) / 2 + 2 * recoil) / e) * 1e6; },
  ],
};

export const practice = {
  'pk-l-varians': ({ n, M, pc }) => { const m = (n * pc) / 100 / M; const q = m / (1 + m); let [a, b, p] = [0, 0, 1 - q]; for (let k = 0; k < 4000; k++) { a += k * p; b += k * k * p; p *= q; } return M * (b - a * a); },
  'pk-l-noon': ({ pc, K }) => { let top = Infinity; for (let N = 1; N < 60; N++) top = Math.min(top, 1 / (N * sqrt(((K * 1e6) / N) * (pc / 100) ** N))); return top * 1000; },
  'pk-l-bersama': ({ a, b, t, w, c: joint }) => { const slots = 1e9 / w; const p = ((a * 1e5) / slots) * ((b * 1e5) / slots); return joint / (p * slots * t); },
  'pk-l-hom': ({ nm, lam, um }) => { const w = (2 * PI * c * nm * 1e-9) / (lam * 1e-9) ** 2; const t = (um * 1e-6) / c; let [re, all] = [0, 0]; for (let x = -4; x <= 4; x += 0.005) { const p = 2 ** (-4 * x * x); re += p * cos(x * w * t); all += p; } return (1 - (re / all) ** 2) / 2; },
  'pk-l-umpan': ({ mu, nu, Qm, Qn, d }) => decoy(mu, nu, Qm, Qn, d) * 100,
  'pk-l-odmr': ({ f1, f2 }) => nvField(f1, f2)[0],
  'pk-l-geser': ({ g, d, al }) => abs(dispersive(g, -d, -al)) * 1000,
  'pk-l-paul': ({ u: mass, r, F, w }) => solve((V) => { const [k, W] = [(e * V) / (mass * u * (r * 1e-6) ** 2), 2 * PI * F * 1e6]; return k / (sqrt(2) * W) - 2 * PI * w * 1e6; }, 0, 1e5),
  'pk-l-redam': ({ G, a, b, c: last }) => noise(G * 1e9, [[a, 4], [b, 0.1], [last, 0.01]]) * 1000,
  'pk-l-nol': ({ s, E }) => atZero(s, E),
};
