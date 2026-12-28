// Second calculations for the semiconductor device exams and practice problems, used by electronics.test.js:
// neutrality and carrier equations solved by search, charge integrated numerically, circuits stepped or solved by node.

const { PI, abs, atan2, cos, exp, log, log10, max, min, sin, sqrt } = Math;
const [VT, Q, NI, EPS, OX] = [0.02585, 1.602e-19, 1e10, 1.036e-12, 3.453e-13];

export const root = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 120; i++) { const m = (a + b) / 2; if ((f(m) > 0) === up) b = m; else a = m; } return (a + b) / 2; };
export const area = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
export const until = (slope, a, b, h) => { let [v, t] = [a, 0]; const up = b > a; while (up ? v < b : v > b) { const k = slope(v); v += (h / 2) * (k + slope(v + h * k)); t += h; } return t; };
/** Highest value of a function with one peak, and where it is. */
export const peak = (f, a, b) => { for (let i = 0; i < 200; i++) { const [p, q] = [a + (b - a) / 3, b - (b - a) / 3]; if (f(p) < f(q)) a = p; else b = q; } return [(a + b) / 2, f((a + b) / 2)]; };
export const slope = (f, x, h) => (f(x + h) - f(x - h)) / (2 * h);
/** Solves a small system of linear equations. */
export const solve = (A, b) => { const M = A.map((r, i) => [...r, b[i]]); const n = b.length; for (let i = 0; i < n; i++) { let p = i; for (let k = i; k < n; k++) if (abs(M[k][i]) > abs(M[p][i])) p = k; [M[i], M[p]] = [M[p], M[i]]; for (let k = 0; k < n; k++) if (k !== i) { const g = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= g * M[i][j]; } } return M.map((r, i) => r[n] / r[i]); };

/** Potential of silicon at which its charge cancels the net doping (n-type positive). */
const level = (N, vt = VT, ni = NI) => root((u) => ni * (exp(u / vt) - exp(-u / vt)) - N, -1.2, 1.2);
/** Depletion widths [p side, n side] in cm that hold back a voltage, from equal charges and the integral of the field. */
const widths = (Na, Nd, V) => { const xp = root((x) => (Q / EPS) * (Na * x * x / 2 + ((Na * x) ** 2) / Nd / 2) - V, 0, 1e-2); return [xp, (Na * xp) / Nd]; };
/** Long-channel current by adding up the charge along the channel. */
const channel = (k, ov, VDS) => area((v) => max(0, k * (ov - v)), 0, VDS, 2000);
/** Mean of a flow over one crossing of a slab: hole current out of a bar with a contact at W. */
const bar = (D, tau, P, W) => { const L2 = D * tau; const n = 20000; const h = W / n; let [p, g] = [0, 1]; for (let i = 0; i < n; i++) { const m = p + (h / 2) * g; const gm = g + ((h / 2) * p) / L2; p += h * gm; g += (h * m) / L2; } return (Q * D * P * g) / p; };
/** Common source stage with source resistor, gain by nodes [drain, source]. */
const stage = (gm, ro, RD, RS, load = Infinity) => { const g = 1 / ro; const gd = 1 / RD + 1 / load; if (RS === 0) return gm / (g + gd); const [vd] = solve([[g + gd, -g - gm], [-g, g + gm + 1 / RS]], [-gm, gm]); return -vd; };
/** Gain of the common source stage with its capacitances, solved with complex node voltages written as real ones. */
const miller = (Rs, Cgs, Cgd, gm, RL, CL) => (w) => { const [a, b, c] = [w * (Cgs + Cgd), w * Cgd, w * (CL + Cgd)]; const x = solve([[1 / Rs, -a, 0, b], [a, 1 / Rs, -b, 0], [gm, b, 1 / RL, -c], [-b, gm, c, 1 / RL]], [1 / Rs, 0, 0, 0]); return [x[2], x[3]]; };
/** Sum of time constants of a stage, from the slope of its phase near zero (without the zero's part). */
const slowness = (Rs, Cgs, Cgd, gm, RL, CL) => { const w = 1e-3 / (Rs * Cgs + Rs * Cgd * (2 + gm * RL) + RL * (CL + Cgd)); const [re, im] = miller(Rs, Cgs, Cgd, gm, RL, CL)(w); return atan2(im, -re) / w - Cgd / gm; };
const pull = (k, ov, C) => (v) => -(v >= ov ? (k * ov * ov) / 2 : k * (ov * v - (v * v) / 2)) / C;
/** Currents of a MOS pair by searching for the tail voltage. */
const pair = (I, k, v) => { const i = (u) => (k / 2) * max(0, u) ** 2; const u = root((x) => i(x + v / 2) + i(x - v / 2) - I, -v, 5); return i(u + v / 2); };
const LOG10 = log(10);

const junction = () => level(2e16) + level(4e17);
const bjt = { E: 1e19, B: 2e17, WE: 0.2e-4, WB: 0.15e-4, Dn: 18, Dp: 3 };
const collector = (V) => Q * 4e-8 * bjt.Dn * ((1e20 / bjt.B) * exp(V / VT)) / bjt.WB;
const backwards = (V) => Q * 4e-8 * bjt.Dp * ((1e20 / bjt.E) * exp(V / VT)) / bjt.WE;
const cell = (V) => 40 - 5e-10 * (exp(V / VT) - 1);
const best = () => peak((V) => V * cell(V), 0, 0.65);
const mosDepth = (V) => root((x) => (Q * 3e17 * x * x) / (2 * EPS) - V, 0, 1e-4);
const cox5 = OX / 5e-7;
const mosVt = (VSB = 0) => { const p = level(3e17); return -0.55 + p + (Q * 3e17 * mosDepth(2 * p + VSB)) / cox5; };
const K9 = 400 * 690.6e-9 * 8;
/** Velocity-saturated current: the largest value the channel can carry over all drain voltages. */
const short = () => peak((V) => (channel(K9, 1.2, V)) / (1 + (V * 400) / (1e7 * 0.25e-4)), 0.01, 1.2);
const off = (Vth, S0) => 200e-9 * exp(-Vth / S0);
const NVT = VT * (1 + 250 / 1000);
const card = (v) => 0.5 * 350 * 700e-9 * 40 * v * v;
const inv = { VM: () => root((v) => 2 * (v - 0.35) ** 2 - 0.8 * (0.85 - v) ** 2, 0.35, 0.85) };
const gap = { eps: 2.656e-13, mu: 1e-3, d: 1e-5 };
/** Space-charge current for a voltage: E² grows linearly from a contact with no field. */
const drift = (V) => root((J) => area((u) => 2 * u * sqrt((2 * J * u * u) / (gap.eps * gap.mu)), 0, sqrt(gap.d)) - V, 1e-6, 1e4);
/** Same with diffusion only: the density falls to 0 at the far plate, the voltage is its double integral. */
const diffuse = (V, kT = VT) => { const D = gap.mu * kT; const per = area((x) => (gap.d - x) * (x / D), 0, gap.d) / gap.eps; return V / per; };
const rect = (t) => max(0, abs(12 * sin(2 * PI * 50 * t)) - 1.6);

export const exams = {
  'dv-x-doping': [
    () => 1e20 / (NI * exp(level(4e16) / VT)), () => 1 / (Q * 1000 * NI * exp(level(4e16) / VT)), () => level(4e16),
    () => 100 * (root((n) => n - 0.47 ** 2 / n - 1, 0.5, 2) - 1),
    () => { let [P, m, v] = [exp(-6.25), 0, 0]; for (let k = 0; k < 60; k++) { m += k * P; v += k * k * P; P *= 6.25 / (k + 1); } return (100 * sqrt(v - m * m)) / m; },
  ],
  'dv-x-gerak': [
    () => 400 * VT, () => root((L) => (400 * VT * 4e-6) / L - L, 1e-6, 1) * 1e4, () => bar(10.34, 4e-6, 1e14, 0.08) * 1e3,
    () => { const L = sqrt(10.34 * 4e-6); return 100 * area((x) => exp(-x / L) / L, 1e-2, 1e-2 + 15 * L); }, () => bar(10.34, 4e-6, 1e14, 20e-4) * 1e3,
    () => root((E) => Q * 400 * 1e14 * E - bar(10.34, 4e-6, 1e14, 0.08), 0, 100),
  ],
  'dv-x-lima': [
    () => level(3e19) - level(3e16), () => level(3e16) + level(2e18), () => (level(3e19) - level(3e16)) / 0.2e-4 / 1e3,
    () => { // meet where the light side's field and the heavy side's field are equal: E² ∝ N(e^u − u − 1) seen from each side
      const R = log(1000); const u = root((x) => (exp(x) - x - 1) - 1000 * (exp(x - R) - (x - R) - 1), 1e-6, R); return (100 * u) / R;
    },
    () => { // small bump in Poisson's equation: how far until it has fallen by e
      const c = (Q * 3e16) / (EPS * VT); return 1e7 / sqrt(c);
    },
    () => until((q) => -q / (5 * EPS), 1, 1 / Math.E, 1e-16),
  ],
  'dv-x-sambungan': [
    junction, () => { const [a, b] = widths(4e17, 2e16, junction()); return (a + b) * 1e4; }, () => widths(4e17, 2e16, junction())[0] * 1e7,
    () => { const q = (V) => Q * 4e17 * widths(4e17, 2e16, junction() + V)[0]; return slope(q, 3, 1e-3) * 1e9; },
    () => root((V) => (Q * 4e17 * widths(4e17, 2e16, junction() + V)[0]) / EPS - 4e5, 0, 100),
  ],
  'dv-x-dioda': (() => {
    const [n, p] = [(V) => (Q * 4e-6 * 15 * (1e20 / 2e17) * exp(V / VT)) / 1e-4, (V) => (Q * 4e-6 * 8 * (1e20 / 5e16) * exp(V / VT)) / 0.8e-4]; const I = (V) => n(V) + p(V);
    return [() => I(0), () => (100 * p(0.5)) / I(0.5), () => I(0.65) - I(0), () => area((x) => x / 8, 0, 0.8e-4), () => root((V) => 2000 * exp(V / VT) - 5e15, 0, 1), () => root((V) => I(V) - 20 * I(0.6), 0.5, 1) - 0.6];
  })(),
  'dv-x-bjt': (() => {
    const early = () => { const k = 30e-9 / (Q * 2e17); return 1 / (k / bjt.WB); };
    return [() => collector(0.7) / backwards(0.7), () => root((V) => collector(V) - 50e-6, 0, 1), () => area((x) => x / bjt.Dn, 0, bjt.WB), () => { const store = area((x) => Q * 4e-8 * (1e20 / 2e17) * exp(0.7 / VT) * (1 - x / bjt.WB), 0, bjt.WB); return collector(0.7) / (backwards(0.7) + store / 1e-9); }, early, () => (slope(collector, 0.7, 1e-5) * early()) / collector(0.7)];
  })(),
  'dv-x-surya': [
    () => root((V) => -cell(V), 0.1, 1), () => best()[0], () => best()[1], () => (100 * best()[1]) / (40 * root((V) => -cell(V), 0.1, 1)), () => { let n = 1; while (n * best()[0] <= 36) n += 1; return n; },
    () => { const V = (J0) => root((v) => J0 * (exp(v / VT) - 1) - 0.04, 0, 2); return V(1e-20) - V(1e-16); },
  ],
  'dv-x-moscap': [
    () => { const C = root((c) => 5e-7 / OX - 1 / c, 1e-8, 1e-5); return C * 1e9; }, () => mosDepth(2 * level(3e17)) * 1e7, mosVt, () => ((1 - mosVt()) * cox5) / Q / 1e12, () => 1e9 / (1 / cox5 + mosDepth(2 * level(3e17)) / EPS), () => mosVt(1) - mosVt(0),
  ],
  'dv-x-mosfet': [
    () => 1e-6 / channel(K9, 1.2, 1e-6), () => channel(K9, 1.2, 0.4), () => channel(K9, 1.2, 2),
    () => { // speed of the charge at x from I = Q(x) v(x), added up along the channel (x = L(1 − u³) removes the end point)
      const L = 2e-4; return area((u) => { const y = u ** 3; const left = 1.2 * sqrt(y); return ((2 * L * L * left) / (400 * 1.44)) * 3 * u * u; }, 0, 1);
    },
    () => short()[0], () => short()[1],
  ],
  'dv-x-ambang': (() => {
    const S = (t = 1) => slope((V) => log(1e9 * exp(V / (NVT * t))) / LOG10, 0.1, 1e-4);
    return [() => 1e3 / S(), () => off(0.3, NVT), () => { let P = 0; for (let i = 0; i < 5; i++) P += 1e9 * off(0.3, NVT) * 0.75; return P; }, () => off(0.242, NVT * (358 / 300)), () => root((V) => 1 - 5e9 * 0.75 * off(V, NVT), 0, 1), () => slope((V) => exp(V / NVT), 0, 1e-5)];
  })(),
  'dv-x-model': [
    () => channel(350 * 700e-9 * 40, 0.25, 1), () => slope(card, 0.25, 1e-4) * 1e3,
    () => { const [Qc, W] = [(v) => area((u) => 10e-4 * 0.25e-4 * 700e-9 * v * sqrt(u), 0, 1, 20000), 1e-4]; return slope(Qc, 0.25, W); },
    () => { const [gm, C] = [slope(card, 0.25, 1e-4), slope((v) => area((u) => 1.75e-14 * v * sqrt(u), 0, 1, 20000), 0.25, 1e-4) + 3e-15]; return root((f) => 2 * PI * f * C - gm, 1e6, 1e12); },
    () => { const I = (g, d) => card(g) * (1 + 0.08 * d); return slope((g) => I(g, 0), 0.25, 1e-4) / slope((d) => I(0.25, d), 0, 1e-4); },
    () => { const h = (n) => area((x) => card(0.25 + 0.008 * cos(x)) * cos(n * x), 0, 2 * PI, 400); return (100 * h(2)) / h(1); },
  ],
  'dv-x-inverter': [
    inv.VM, () => peak((v) => min(2e-3 * max(0, v - 0.35) ** 2, 0.8e-3 * max(0, 0.85 - v) ** 2) / 2, 0.35, 0.85)[1], () => until(pull(2e-3, 0.85, 80e-15), 1.2, 0.6, 1e-14), () => until(pull(0.8e-3, 0.85, 80e-15), 1.2, 0.6, 2e-14),
    () => area(() => 80e-15 * 1.2, 0, 1.2, 10) * 2e9, () => { const f = root((x) => x ** 5 - 500, 1, 500); let t = 0; for (let i = 0; i < 5; i++) t += f; return 500 / t; },
  ],
  'dv-x-tahap': [
    () => root((R) => stage(4e-3, 25e3, R, 0) - 15, 10, 1e5), () => 2.5 - 0.4e-3 * root((R) => stage(4e-3, 25e3, R, 0) - 15, 10, 1e5), () => stage(4e-3, 25e3, 4411.76, 0, 200),
    () => { const v = root((x) => x / 200 - 25e-3 * (15 - x), 0, 15); return v; }, () => stage(4e-3, 25e3, 4411.76, 500),
  ],
  'dv-x-diferensial': (() => {
    const k = 3.2e-3; const gm = () => slope((v) => 2 * pair(200e-6, k, v), 0, 1e-4) ; const one = () => gm() / (2 * 100e-6 * 0.05);
    return [one, () => 20 * log10(one() * ((2 * 400e-6) / 0.25 / (2 * 400e-6 * 0.05))), () => root((v) => pair(200e-6, k, v) - 200e-6 * (1 - 1e-9), 0, 1), () => pair(200e-6, k, 0.1), () => root((f) => 2 * PI * f * 2e-12 - gm(), 1e5, 1e10), () => 1e-6 / until(() => 200e-6 / 2e-12, 0, 1, 1e-12)];
  })(),
  'dv-x-frekuensi': (() => {
    const c = [2e3, 200e-15, 30e-15, 5e-3, 4e3, 150e-15]; const size = (f) => Math.hypot(...miller(...c)(2 * PI * f));
    return [
      () => (slowness(...c) - 4e3 * 180e-15) / 2e3, () => slowness(...c) - slowness(2e3, 200e-15, 1e-24, 5e-3, 4e3, 150e-15), () => 1 / (2 * PI * slowness(...c)), () => root((f) => 20 / sqrt(2) - size(f), 1e7, 1e9) / 1e6,
      () => 1 / (2 * PI * (slowness(2e3, 260e-15, 1e-24, 5e-3, 4e3, 180e-15))), () => root((f) => 2 * PI * f * 30e-15 - 5e-3, 1e9, 1e12),
    ];
  })(),
  'dv-o-muatan-ruang': [
    () => log(area((u) => 2 * u * u, 0, 1) / area((u) => 2 * u * u, 0, sqrt(0.5))) / log(2), () => drift(5),
    () => { const J = drift(5); return area((u) => (2 * u) / (gap.mu * sqrt((2 * J) / (gap.eps * gap.mu)) * u), 0, sqrt(gap.d)); }, () => (sqrt((2 * drift(5) * gap.d) / (gap.eps * gap.mu)) * gap.d) / 5,
    () => { const V = (x) => area((y) => (x - y) * y, 0, x); return Math.round(log(V(1) / V(0.5)) / log(2)); }, () => root((V) => drift(V) - diffuse(V), 0.01, 1),
  ],
  'dv-o-penyearah': [
    () => peak(rect, 0, 0.01)[1], () => { let n = 0; for (let i = 0; i < 1e5; i++) if (rect((i + 0.5) * 1e-7) > 0) n += 1; return n / 1e3; }, () => area(rect, 0, 0.01) / 0.01,
    () => { let [v, lo, hi] = [10, 99, 0]; const h = 1e-6; for (let i = 0; i < 1e5; i++) { v = max(rect(i * h), v - (h * v) / (20 * 47e-3)); if (i > 8e4) { lo = min(lo, v); hi = max(hi, v); } } return hi - lo; },
    () => peak((t) => 12 * sin(2 * PI * 50 * t) - 0.8, 0, 0.01)[1], () => { const i = rect(0.005) / 20; return (100 * 2 * 0.8 * i) / (12 * i); },
    () => { const I = (v) => exp(-0.8 / 0.02585) * (exp(v / 0.02585) - 1); return 1e3 * root((x) => I(0.8 + x) / I(0.8) - 1000, 0, 1); },
  ],
};

export const practice = {
  'dv-campuran': ({ Na, Nd, ni }) => root((n) => n + Na - Nd - (ni * ni) / n, 1e-3, 1e3),
  'dv-batang': ({ mu, tau, P, x }) => { const L = sqrt(mu * VT * tau * 1e-6); return 1e3 * area((y) => (Q * P * 1e14 * exp(-y / L)) / (tau * 1e-6), x * 1e-4, x * 1e-4 + 15 * L); },
  'dv-potensial': ({ Na, Nd }) => level(Nd) + level(Na),
  'dv-lebar': ({ Na, Nd, VR }) => { const [a, b] = widths(Na, Nd, level(Na) + level(Nd) + VR); return (a + b) * 1e4; },
  'dv-arus-dioda': ({ Na, Nd, Wp, Wn, Dn, Dp, A, I }) => root((V) => { const up = exp(V / VT) - 1; return Q * A * 1e-8 * ((Dn * (1e20 / Na) * up) / (Wp * 1e-4) + (Dp * (1e20 / Nd) * up) / (Wn * 1e-4)) - I; }, 0, 1.2),
  'dv-beta': ({ NE, NB, WE, WB, Dn, Dp, tau }) => { const n0 = 1e20 / NB; const Ic = (Dn * n0) / (WB * 1e-4); const back = (Dp * (1e20 / NE)) / (WE * 1e-4); const lost = area((x) => n0 * (1 - x / WB), 0, WB) * 1e-4 / (tau * 1e-9); return Ic / (back + lost); },
  'dv-sel-surya': ({ JL, J0 }) => peak((V) => V * (JL - J0 * 1e3 * (exp(V / VT) - 1)), 0, VT * log((JL * 1e-3) / J0))[1],
  'dv-vt': ({ Na, t, VSB }) => { const p = level(Na); const x = root((y) => area((z) => (Q * Na * z) / EPS, 0, y, 200) - 2 * p - VSB, 0, 1e-3); return -0.55 + p + (Q * Na * x * t * 1e-7) / OX; },
  'dv-arus-mos': ({ k, Vth, VGS, VDS }) => channel(k * 1e-3, VGS - Vth, VDS),
  'dv-bocor': ({ n, Vth, I0, C, V, TK }) => { const slopeV = (n * 1.380649e-23 * TK) / 1.602177e-19; return C * V * I0 * exp(-Vth / (slopeV * (0.02585 / 0.0258520))); },
  'dv-ft': ({ mu, L, W, ov, Cox, cov }) => { const I = (v) => (mu * Cox * 1e-9 * W * v * v) / (2 * L); const q = (v) => area((u) => W * L * 1e-8 * Cox * 1e-9 * v * sqrt(1 - u), 0, 1, 20000); return slope(I, ov, 1e-4) / (2 * PI * (slope(q, ov, 1e-4) + cov * W * 1e-15)); },
  'dv-tunda': ({ k, V, Vth, C }) => { const run = pull(k * 1e-3, V - Vth, C * 1e-15); const h = (C * 1e-15 * V) / (k * 1e-3 * (V - Vth) ** 2) / 4000; return until(run, V, V / 2, h); },
  'dv-pengikut': ({ g1, RD, ro, g2, RL, RS }) => { const v = stage(g1 * 1e-3, ro * 1e3, RD * 1e3, RS); return root((x) => x / RL - g2 * 1e-3 * (v - x), 0, v); },
  'dv-pasangan-mos': ({ I, k, v }) => pair(I * 1e-6, k * 1e-3, v),
  'dv-lebar-pita': ({ Rs, RL, gm, Cgs, Cgd, CL }) => 1 / (2 * PI * slowness(Rs * 1e3, Cgs * 1e-15, Cgd * 1e-15, gm * 1e-3, RL * 1e3, CL * 1e-15)),
};
