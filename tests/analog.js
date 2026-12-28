// Second calculations for the analogue electronics exams and practice problems, used by electronics.test.js:
// circuits solved by node or stepped through time, best values searched instead of derived.
import { area, peak, root, slope, solve, until } from './devices.js';

const { PI, SQRT2, abs, asin, exp, hypot, log10, max, sin, sqrt } = Math;
const VT = 0.02585;

/** Size of the impedance of a series R, L, C, as voltage for 1 A found from energy: reactances from slopes in time. */
const series = (f, C, L, r) => { const w = 2 * PI * f; const v = (t) => r * Math.cos(w * t) - w * L * sin(w * t) + sin(w * t) / (w * C); return peak(v, -0.5 / f, 0.5 / f)[1]; };
const cap = (f) => series(f, 47e-9, 0.8e-9, 0.03);
/** Bipolar transistor with divider bias, solved for the base voltage. Returns [I_C, V_CE]. */
const bias = (V, R1, R2, RC, RE, b, VBE = 0.7) => { const vb = root((v) => (V - v) / R1 - v / R2 - (v - VBE) / RE / (b + 1), VBE, V); const ie = (vb - VBE) / RE; const ic = (ie * b) / (b + 1); return [ic, V - ic * RC - ie * RE]; };
const B3 = (RC, b = 150, VBE = 0.7) => bias(12, 68e3, 15e3, RC, 1500, b, VBE);
/** Common emitter [base, collector] by nodes, 1 V from the source. */
const emitter = (I, b, VA, RC, RL, Rs, RB) => { const gm = I / VT; const [vb, vc] = solve([[1 / Rs + 1 / RB + gm / b, 0], [gm, 1 / RC + 1 / RL + I / VA]], [1 / Rs, 0]); return [vb, -vc]; };
/** Class B: powers averaged over a cycle, [out, supply]. */
const classB = (V, R, A) => [area((t) => (A * sin(t)) ** 2 / R, 0, 2 * PI, 2000) / (2 * PI), area((t) => (V * abs(A * sin(t))) / R, 0, 2 * PI, 2000) / (2 * PI)];
const dead = (t) => { const v = 5 * sin(t); return Math.sign(v) * max(0, abs(v) - 0.7); };
const widlar = (I, R) => root((x) => VT * Math.log(I / x) - x * R, I * 1e-6, I);
const REF = 11.3 / 22e3;
/** Voltage at an op-amp's output from its two node equations: [v−, v_o]; Vos, Ib and gain A included. */
const inverting = ({ R1, R2, A = 1e12, Vos = 0, Ip = 0, In = 0, R3 = 0, vi = 0 }) => solve([[1 / R1 + 1 / R2, -1 / R2], [A, 1]], [vi / R1 - In, A * (Vos - Ip * R3)])[1];
const OP = { R1: 2e3, R2: 1e5 };
/** Period of an RC chasing a square output between two thresholds. */
const relax = (Vp, Vm, b, RC) => until((v) => (Vp - v) / RC, -b * Vm, b * Vp, RC / 4000) + until((v) => (-Vm - v) / RC, b * Vp, -b * Vm, RC / 4000);
/** Transfer of a network at a frequency: complex [re, im] helpers for ladders. */
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; const div = (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }; const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const wien = (w, R, C) => { const zs = [R, -1 / (w * C)]; const zp = div([1, 0], [1 / R, w * C]); return div(zp, add(zs, zp)); };
/** Three RC low-pass sections, walked back from the end: input for an output of 1. */
const ladder = (w, R, C) => { let [v, i] = [[1, 0], [0, 0]]; for (let k = 0; k < 3; k++) { i = add(i, mul(v, [0, w * C])); v = add(v, mul(i, [R, 0])); } return v; };
const bridge = (V, a, b, c, d) => V * (b / (a + b) - d / (c + d));
/** Difference amplifier: output for the inputs, with ideal op-amp. */
const difference = (v1, v2, R1, R2, R3, R4) => { const p = (v2 * R4) / (R3 + R4); return p + ((p - v1) * R2) / R1; };
const top = () => peak((t) => 12 * SQRT2 * sin(2 * PI * 50 * t) - 1.8, 0, 0.01)[1];
/** Where the falling straight line of the ripple estimate starts recharging, in radians before the peak. */
const early = () => root((x) => Math.cos(x) - (top() - 1.5) / top(), PI / 2, 0);
const logOut = (vi) => root((v) => 2e-15 * exp(v / VT) - vi / 1e4, 0, 1);
const box = (G) => { const [, o] = solve([[1 / 9e3 + 1 / 1e3, -1 / 9e3], [G, 1]], [0, G]); return o; };

export const exams = {
  'an-x-komponen': [
    () => 1e6 * peak((f) => -cap(f * 1e6), 5, 100)[0], () => cap(2e8), () => { let n = 1; while (cap(2e8) / n > 0.1) n += 1; return n; },
    () => { const f0 = 25.955e6; const w = (s) => root((f) => cap(f) - 0.03 * SQRT2, f0, s); return f0 / (w(6e7) - w(5e6)); },
    () => 100 * (peak((a) => 1 / (1 + (9 * (1 - a)) / (1 + a)), 0, 0.01)[1] * 10 - 1), () => root((C) => 2 * PI * 18e6 * 22e-6 - 1 / (2 * PI * 18e6 * C), 1e-13, 1e-10),
  ],
  'an-x-catu': [
    top, () => root((C) => 1.5 - (0.8 * 0.01) / C, 1e-4, 0.1), () => (100 * early()) / PI, () => slope((t) => -(0.8 / 150) * top() * Math.cos(2 * PI * 50 * t), early() / (100 * PI), 1e-7),
    () => area((u) => (top() - 1.5 * u - 9) * 0.8, 0, 1), () => { let R = 1; while ((11 - 6.2) / (R + 0.01) >= 0.04) R += 0.01; return (6.2 * (15 - 6.2)) / R; },
  ],
  'an-x-bias': [() => B3(4700)[0], () => B3(4700)[1], () => 100 * (1 - B3(4700, 75)[0] / B3(4700)[0]), () => 100 * (B3(4700, 150, 0.62)[0] / B3(4700)[0] - 1), () => root((R) => B3(R)[1] - 0.2, 1e3, 1e5)],
  'an-x-emitor': (() => {
    const e = () => emitter(0.6e-3, 180, 100, 6800, 1e4, 2e3, 25e3);
    return [() => 1 / slope((v) => (0.6e-3 / 180) * exp(v / VT), 0, 1e-5), () => e()[1] / e()[0], () => e()[1],
      () => root((f) => { const Ri = (2e3 * e()[0]) / (1 - e()[0]); return hypot(1, 1 / (2 * PI * f * 1e-6 * (2e3 + Ri))) - SQRT2; }, 1, 1e3),
      () => root((v) => { const h = (n) => area((t) => exp((v * Math.cos(t)) / VT) * Math.cos(n * t), 0, 2 * PI, 200); return h(2) / h(1) - 0.02; }, 1e-4, 1e-2),
      () => { // push 1 A into the emitter with the source off
        const gm = 0.6e-3 / VT; const Rb = 1 / (1 / 2e3 + 1 / 25e3); const [ve] = solve([[1 / 1500 + gm + gm / 180, -gm - gm / 180], [-gm / 180, gm / 180 + 1 / Rb]], [1, 0]); return 1 / (2 * PI * 50 * ve);
      }];
  })(),
  'an-x-keluaran': (() => {
    const heat = (A) => { const [o, p] = classB(24, 4, A); return p - o; }; const wave = (n) => area((t) => dead(t) * sin(n * t), 0, 2 * PI, 40000) / PI;
    return [() => classB(24, 4, 20)[0], () => { const [o, p] = classB(24, 4, 20); return (100 * o) / p; }, () => peak(heat, 1, 24)[1], () => { let n = 0; for (let i = 0; i < 4e5; i++) if (dead(((i + 0.5) * PI) / 2e5) === 0) n += 1; return n / 4e3; },
      () => { let s = 0; for (let n = 3; n < 400; n += 2) s += wave2(n) ** 2; return (100 * sqrt(s)) / wave(1); }, () => 48 * root((I) => (I * I * 4) / 2 - 50, 0, 100)];
  })(),
  'an-x-cermin': (() => {
    const IS = 1e-16; const mirror = (V, VA) => { const v = root((x) => IS * exp(x / VT) * ((1 + 0.7 / VA) + 2 / 80) - REF, 0.4, 0.9); return IS * exp(v / VT) * (1 + V / VA); };
    return [() => root((I) => 12 - I * 22e3 - 0.7, 0, 1), () => mirror(0, 1e12), () => mirrorEarly(), () => root((R) => widlar(REF, R) - 25e-6, 1, 1e6),
      () => { const gm = 25e-6 / VT; const R = 3125.4; const ro = 75 / 25e-6; return ro + gm * R * ro; }, () => 100 * (exp((0.7 + 1.5e-3) / VT) / exp(0.7 / VT) - 1)];
  })(),
  'an-x-saklar': [
    () => until((v) => (4 - v) / 16e-9, 0, 4 - 2 / 2 ** 14, 4e-12), () => until(() => -2e-9 / 200e-12, 0, -2 / 2 ** 14, 1e-9),
    () => { const w = 1 / (80 * 200e-12); return sqrt(area((u) => (4 * 1.381e-23 * 300 * 80 * w) / (2 * PI) / Math.cos(u) ** 2 / (1 + Math.tan(u) ** 2), 0, PI / 2)); }, // noise density over all frequencies
    () => peak((q) => -loss(q), 1, 300)[0], () => -peak((q) => -loss(q), 1, 300)[1],
    () => 2e5 * 2 * area((t) => 24 * (t / 12e-9) * 6, 0, 12e-9),
  ],
  'an-x-opamp': [
    () => abs(inverting({ ...OP, Vos: 0.8e-3 })), () => abs(inverting({ ...OP, In: 60e-9, Ip: 60e-9 })), () => root((R3) => inverting({ ...OP, In: 60e-9, Ip: 60e-9, R3 }), 1, 1e5),
    () => 100 * (1 - inverting({ ...OP, A: 2e4, vi: 1 }) / -50), () => root((f) => hypot(1, (51 * f) / 1.2e6) - SQRT2, 1, 1e6), () => root((A) => A * slope((t) => sin(2 * PI * (1.2e6 / 51) * t), 0, 1e-9) - 5e5, 0, 100),
  ],
  'an-x-nonlinear': [
    () => root((v) => (10 - v) / 47e3 - v / 4.7e3, 0, 10), () => { const th = root((v) => (10 - v) / 47e3 - v / 4.7e3, 0, 10); return until(() => 4 / 2.5e-3, 0, th, 1e-7); }, () => logOut(2), () => logOut(2) - logOut(5e-3),
    () => root((vi) => 2e4 * vi - 0.65, 0, 1), () => until(() => 2e6, -11, 0.65, 1e-9),
  ],
  'an-x-osilator': [
    () => root((f) => wien(2 * PI * f, 6800, 22e-9)[1], 100, 1e4),
    () => { // step the bridge itself: v across the parallel C, u across the series C
      const [R, C, K, h] = [6800, 22e-9, 3.05, 2e-8]; let [v, u, t, last] = [1e-3, 0, 0, 0]; const tops = []; while (t < 0.05) { const d = (a, b) => { const i = (K * a - b - a) / R; return [(i - a / R) / C, i / C]; }; const [a1, b1] = d(v, u); const [a2, b2] = d(v + h * a1, u + h * b1); const n = v + (h * (a1 + a2)) / 2; u += (h * (b1 + b2)) / 2; const sl = n - v; if (last > 0 && sl <= 0) tops.push([t, n]); last = sl; v = n; t += h; }
      const [a, b] = [tops[3], tops.at(-1)]; return ((b[0] - a[0]) * Math.log(1000)) / Math.log(b[1] / a[1]);
    },
    () => 1 / relax(1, 1, 10 / 32, 33e3 * 4.7e-9), () => 1 / (until((v) => (1 - v) / (17.2e3 * 47e-9), 1 / 3, 2 / 3, 1e-7) + until((v) => -v / (15e3 * 47e-9), 2 / 3, 1 / 3, 1e-7)),
    () => { const [a, b] = [until((v) => (1 - v) / (17.2e3 * 47e-9), 1 / 3, 2 / 3, 1e-7), until((v) => -v / (15e3 * 47e-9), 2 / 3, 1 / 3, 1e-7)]; return (100 * a) / (a + b); },
    () => root((f) => ladder(2 * PI * f, 6800, 22e-9)[1], 500, 2e4),
  ],
  'an-x-regulator': [
    () => 9 * 0.6 - 3.3 * 0.6, () => root((th) => 45 + 5.7 * 0.6 * (3.5 + th) - 125, 0, 100), () => { const [v] = solve([[1, -1], [0.5 * 2000 , 1]], [2, 0]); return v; },
    () => { const V = (T, K) => 0.65 - 2e-3 * (T - 300) + K * (0.02585 * T / 300) * Math.log(10); return root((K) => slope((T) => V(T, K), 300, 1), 0, 100); },
    () => { const D = root((d) => d * (9 - 3.3) - (1 - d) * 3.3, 0, 1); return area(() => (9 - 3.3) / 1e-5, 0, D * 1e-6, 10); }, () => (3.3 * 0.6) / 9,
  ],
  'an-x-papan': [
    () => bridge(5, 350, 350 * 1.0016, 350, 350), () => bridge(5, 350 * 0.9984, 350 * 1.0016, 350 * 1.0016, 350 * 0.9984), () => -difference(...instrument(1e-3, 0, 2e4, 200), 1e4, 2e4, 1e4, 2e4) / 1e-3,
    () => { const c = abs(difference(1, 1, 1e4 * 1.001, 2e4 * 0.999, 1e4 * 0.999, 2e4 * 1.001)); return 20 * log10(402 / c); },
    () => { let [v, t] = [0, 0]; const h = 1e-12; while (t < 50e-9) { v += h * (8e8 - v / (350 * 0.5e-12)); t += h; } return v; }, () => (3 * 0.015) / bridge(5, 350 * 0.9984, 350 * 1.0016, 350 * 1.0016, 350 * 0.9984),
  ],
  'an-o-opamp': [
    () => box(1000), () => root((G) => box(G) - 9.99, 10, 1e6), () => { const va = 5.1 / 2; return root((o) => (2.3 - va) + (o - va), -10, 10); }, () => 50e-9 * slope((t) => 3e3 * t, 0, 1e-6) * 20e3, () => root((f) => 20e3 * 2 * PI * f * 50e-9 - 1, 1, 1e5),
    () => root((o) => (o - 1) / 8200 - 1 / 560, 1, 100),
  ],
};
/** Fourier sine coefficient of the dead-zone wave from the closed integral over one quarter. */
function wave2(n) { const a = asin(0.14); const F = (t) => 5 * (sin((n - 1) * t) / (2 * (n - 1)) - sin((n + 1) * t) / (2 * (n + 1))) + (0.7 * Math.cos(n * t)) / n; return (4 / PI) * (F(PI / 2) - F(a)); }
/** Conduction and gate loss of the 24 V switch for a gate charge in nC. */
function loss(q) { return 36 * (60e-3 / q) + q * 1e-9 * 12 * 2e5; }
/** Mirror output at 8 V: the ratio of the two transistors' currents at one shared V_BE. */
function mirrorEarly() { return (REF / (1 + 2 / 80)) * ((75 + 8) / (75 + 0.7)); }
/** First stage of the instrumentation amplifier by nodes: outputs for the two inputs. */
function instrument(v1, v2, R, RG) { const i = (v1 - v2) / RG; return [v1 + i * R, v2 - i * R]; }

export const practice = {
  'an-anti-resonansi': ({ L1, L2, C }) => root((f) => { const w = 2 * PI * f; return w * L1 * 1e-9 + w * L2 * 1e-9 - 1 / (w * C * 1e-9); }, 1e5, 1e9),
  'an-riak-catu': ({ Vr, VD, I, C, fr }) => { const p = peak((t) => Vr * SQRT2 * sin(2 * PI * fr * t), 0, 0.5 / fr)[1] - 2 * VD; let v = p; const h = 0.5 / fr / 1000; for (let i = 0; i < 1000; i++) v -= (h * I) / (C * 1e-6); return v; },
  'an-titik-kerja': ({ V, R1, R2, RE, RC, b }) => bias(V, R1 * 1e3, R2 * 1e3, RC * 1e3, RE * 1e3, b)[1],
  'an-penguatan-emitor': ({ I, b, VA, RC, RL, Rs, RB }) => emitter(I * 1e-3, b, VA, RC * 1e3, RL * 1e3, Rs * 1e3, RB * 1e3)[1],
  'an-panas-kelas-b': ({ V, R, A }) => area((t) => ((V - A * sin(t)) * A * sin(t)) / R, 0, PI, 2000) / (2 * PI),
  'an-cermin-widlar': ({ I, R }) => widlar(I * 1e-6, R * 1e3),
  'an-waktu-sampel': ({ n, Rs, Ron, C }) => { const tau = (Rs + Ron) * C * 1e-12; return 1 / until((v) => (1 - v) / tau, 0, 1 - 0.5 / 2 ** n, tau / 2000); },
  'an-offset-total': ({ R1, G, Vos, IB }) => { const a = { R1: R1 * 1e3, R2: R1 * G * 1e3 }; return max(...[1, -1].map((k) => abs(inverting({ ...a, Vos: k * Vos * 1e-3, In: -IB * 1e-9 })))); },
  'an-ambang-schmitt': ({ V, Ra, Rb, Rf }) => root((v) => (V - v) / Ra + (V - v) / Rf - v / Rb, 0, V),
  'an-astabil-asimetris': ({ Vp, Vm, b, R, C }) => relax(Vp, Vm, b, R * C * 1e-6),
  'an-suhu-mosfet': ({ R0, al, th, Ta, I }) => { let T = Ta; for (let i = 0; i < 400; i++) T = Ta + th * I * I * R0 * 1e-3 * (1 + (al / 100) * (T - Ta)); return T; },
  'an-jembatan-regangan': ({ V, e, n, R, RG }) => { const x = 2 * e * 1e-6; const v = n === 1 ? bridge(V, 1, 1 + x, 1, 1) : n === 2 ? bridge(V, 1 - x, 1 + x, 1, 1) : bridge(V, 1 - x, 1 + x, 1 + x, 1 - x); const [a, b] = instrument(v, 0, R * 1e3, RG); return a - b; },
};
