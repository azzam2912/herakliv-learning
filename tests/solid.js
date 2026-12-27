// Second calculations for the solid-state circuit exams and practice problems, used by electronics.test.js:
// circuits solved by node, equations by search, charge and settling stepped through time, distortion by Fourier integrals.
import { area, peak, root, slope, solve, until } from './devices.js';

const { PI, SQRT1_2, abs, atan2, cos, exp, hypot, log, log10, max, sqrt, tanh } = Math;
const VT = 0.02585; const KT = 1.380649e-23 * 300;
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const angle = ([re, im]) => (atan2(im, re) * 180) / PI;

/** EKV current for an overdrive, per unit of specific current; and the current that gives a gm at an inversion coefficient. */
const ekv = (v, n) => log(1 + exp(v / (2 * n * VT))) ** 2;
const overdrive = (IC, n) => root((v) => ekv(v, n) - IC, -1, 3);
const current = (gm, IC, n) => (gm * IC) / slope((v) => ekv(v, n), overdrive(IC, n), 1e-5);
/** Voltage at the top for 1 A pushed into a stack of transistors [{gm, ro, rp}], with R at the bottom: node by node. */
const stack = (R, list) => list.reduce((low, { gm, ro, rp = Infinity }) => solve([[1 / ro, -1 / ro - gm], [-1 / ro, 1 / ro + gm + 1 / rp + 1 / low]], [1, 0])[0], R);
/** Common emitter at a real s, [collector, base] for 1 V at the source. */
const ce = ({ Rs, rp, gm, Cp, Cm, RL, CL }) => (s) => solve([[1 / RL + s * (CL + Cm), gm - s * Cm], [-s * Cm, 1 / Rs + 1 / rp + s * (Cp + Cm)]], [0, 1 / Rs])[0];
/** Sum of time constants from the slope at s = 0, with the zero taken out. */
const sum = (c) => { const H = ce(c); const h = 1e-4 / (c.Rs * (c.Cp + c.Cm * (1 + c.gm * c.RL)) + c.RL * c.CL); return -slope(H, 0, h) / H(0) - c.Cm / c.gm; };
/** The same circuit on the jω axis, as four real equations. */
const size = (c) => (f) => { const { Rs, rp, gm, Cp, Cm, RL, CL } = c; const [a, b, d] = [2 * PI * f * (Cp + Cm), 2 * PI * f * Cm, 2 * PI * f * (CL + Cm)]; const g = 1 / Rs + 1 / rp; const x = solve([[g, -a, 0, b], [a, g, -b, 0], [gm, b, 1 / RL, -d], [-b, gm, d, 1 / RL]], [1 / Rs, 0, 0, 0]); return hypot(x[2], x[3]); };
const CE = { Rs: 600, rp: (120 * VT) / 2e-3, gm: 2e-3 / VT, Cp: 30e-12, Cm: 1.5e-12, RL: 2e3, CL: 8e-12 };
/** Least total capacitance and its parts for Σ1/(R C) = w, by search. */
const share = (R, w) => {
  const [r1, r2, r3] = R; const third = (a, b) => 1 / (r3 * (w - 1 / (r1 * a) - 1 / (r2 * b)));
  const best = (a) => { const lo = 1 / (r2 * (w - 1 / (r1 * a))); return peak((e) => { const b = lo * (1 + exp(e)); return -(a + b + third(a, b)); }, -12, 12); };
  const [e, v] = peak((x) => best((1 + exp(x)) / (r1 * w))[1], -10, 12); const a = (1 + exp(e)) / (r1 * w); const b = (1 + exp(best(a)[0])) / (r2 * (w - 1 / (r1 * a))); return [-v, a, b];
};
/** The amplifier of the capacitor exam, small signals: resistances seen at the input and the emitter, and the gain. */
const S = { gm: 0.5e-3 / VT, rp: (200 * VT) / 0.5e-3 };
const seenIn = () => 1 / solve([[1 / 30e3 + 1 / S.rp]], [1])[0]; const inside = () => 2e3 + 1 / seenIn();
const seenE = () => solve([[1 / 2e3 + 1 / 30e3 + 1 / S.rp, -1 / S.rp], [-1 / S.rp - S.gm, 1 / S.rp + S.gm + 1 / 2.2e3]], [0, 1])[1];
const audio = (RE) => { const [b, e] = solve([[1 / 2e3 + 1 / 30e3 + 1 / S.rp, -1 / S.rp], [-1 / S.rp - S.gm, 1 / S.rp + S.gm + 1 / RE]], [1 / 2e3, 0]); return (S.gm * (b - e)) / (1 / 10e3 + 1 / 20e3); };
/** Self-bias by comparing the two base-emitter voltages. */
const twin = (n, R, vt = VT, gain = 1) => root((i) => vt * log((i * gain) / 1e-16) - vt * log(i / (n * 1e-16)) - i * R, 1e-8, 1e-1);
/** MOS version: gate voltages of two square-law transistors, k and n·k. */
const beta = (n, R, k) => root((i) => sqrt((2 * i) / k) - sqrt((2 * i) / (n * k)) - i * R, 1e-7, 1e-2);
const widlar = (I, R) => root((x) => VT * log(I / x) - x * R, I * 1e-6, I);
const TAIL = () => widlar((10 - 1.4) / 39e3, 5e3);
/** Transconductance of the 741 input: four junctions in series, solved for a small input. */
const input741 = (I) => { const v = 1e-5; const d = root((x) => 2 * VT * log((I / 2 + x) / (I / 2 - x)) - v, 0, I / 4); return (2 * d) / v; };
/** Phase margin at ω of g/(sCc)·(1 + s·Cc(Rz − 1/gm2))/(1 + s·CL/gm2). */
const margin = (w, { gm2, CL, Cc, Rz = 0 }) => 180 + angle(mul(mul([0, -1], [1, w * Cc * (Rz - 1 / gm2)]), [1, (-w * CL) / gm2]));
const OP = { gm2: 4e-3, CL: 6e-12, Cc: 2e-12 };
/** Transimpedance / R_F from its node equations, op-amp ω_u/s. */
const tia = ({ RF, CF, CT, wu }) => (f) => { // unknown output [a, b]; v− = −jω v_o/ω_u
  const w = 2 * PI * f; const y = [1 / RF, w * CT]; const g = [1 / RF, w * CF]; const k = mul(y, [0, -w / wu]); return 1 / (RF * hypot(k[0] - g[0], k[1] - g[1]));
};
const EYE = { RF: 20e3, CT: 4e-12, wu: 2 * PI * 1e9 };
const edge = (c) => root((f) => tia(c)(f) - SQRT1_2, 1e3, c.wu);
/** Feedback capacitor for the flattest response: the largest one-sided bandwidth without a peak. */
const flat = (c) => root((CF) => max(...Array.from({ length: 400 }, (_, i) => tia({ ...c, CF })(((i + 1) / 400) * sqrt(c.wu / (c.RF * c.CT)) / (2 * PI)))) - 1 - 1e-9, 0, 5 / (c.RF * sqrt(c.wu / (c.RF * c.CT))));
const loop = (cw, f, lo, hi) => root((i) => cw.reduce((a, x) => a + VT * log(x), 0) - f(i).reduce((a, x) => a + VT * log(x), 0), lo, hi);
/** V_BE at a temperature from I_s ∝ T^η exp(−V_G0/V_t) and I_C ∝ T^x, fixed by its value at 300 K. */
const vbe = (V0, e) => (T) => { const vt = (VT * T) / 300; return vt * (V0 / VT + 1.205 / vt - 1.205 / VT - e * log(T / 300)); };
/** PTAT gain that makes V_BE + K·V_t flat at 300 K. */
const flatten = (V0, e) => root((K) => slope((T) => vbe(V0, e)(T) + (K * VT * T) / 300, 300, 0.01), 0, 100);
const ref = (V0, e) => (T) => vbe(V0, e)(T) + (flatten(V0, e) * VT * T) / 300;
/** Base charge / τ in mA against time in units of τ. */
const drain = (from, to, pull) => until((q) => -pull - q, from, to, 1e-4);
const fill = (drive, to) => until((q) => drive - q, 0, to, 1e-4);
/** Noise figure of a BJT: powers of the source, the collector shot noise seen at the base, and the base shot noise. */
const figure = ({ I, b, R }) => { const q = 1.602176634e-19; const gm = slope((v) => I * exp(v / VT), 0, 1e-6); const src = 4 * q * VT * R; return (src + (2 * q * I) / gm ** 2 + ((2 * q * I) / b) * R * R) / src; };
const quiet = (b, R) => { const [e, f] = peak((x) => -figure({ I: 10 ** x, b, R }), -6, 0); return [10 ** e, -f]; };
const third = (A) => { const h = (n) => area((t) => tanh((A * cos(t)) / (2 * VT)) * cos(n * t), 0, PI, 4000); return abs(h(3) / h(1)); };

export const exams = {
  'ss-x-model': [
    () => 1e6 * slope((v) => 20e-12 * 2 * PI * 40e3 * v, 0, 1), () => current(2 * PI * 40e3 * 20e-12, 0.1, 1.35), () => current(2 * PI * 40e3 * 20e-12, 0.1, 1.35) / 0.1 / (2 * 1.35 * 250e-6 * VT * VT), () => overdrive(0.1, 1.35),
    () => 5 * current(2 * PI * 40e3 * 20e-12, 0.1, 1.35), () => root((I) => slope((v) => I * exp(v / VT), 0, 1e-6) - 2 * PI * 40e3 * 20e-12, 0, 1e-5),
  ],
  'ss-x-kaskode': (() => {
    const q = { gm: 0.5e-3 / VT, ro: 120e3, rp: (120 * VT) / 0.5e-3 }; const m = { gm: 1e-3, ro: 40e3 };
    return [
      () => stack(1e3, [q]), () => stack(120e3, [q]),
      () => { const g = 1 / q.ro; const [vo] = solve([[g, -g - q.gm], [-g, 2 * g + q.gm + 1 / q.rp]], [0, -q.gm]); return abs(vo); },
      () => stack(40e3, [m, m]), () => solve([[1 / 40e3, -1 / 40e3 - 51e-3], [-1 / 40e3, 2 / 40e3 + 51e-3]], [1, 0])[0],
    ];
  })(),
  'ss-x-oct': [
    () => (sum(CE) - sum({ ...CE, Cm: 1e-18 })) / 1.5e-12, () => sum(CE), () => 1 / (2 * PI * sum(CE)), () => root((f) => size(CE)(f) - size(CE)(1) * SQRT1_2, 1e4, 1e8),
    () => { const { Rs, rp, gm } = CE; const H = (s) => solve([[1 / Rs + 1 / rp + s * 31.5e-12, -s * 1.5e-12, 0], [gm - s * 1.5e-12, gm + s * 31.5e-12, 0], [0, -gm, 1 / 2e3 + s * 9.5e-12]], [1 / Rs, 0, 0])[2]; return 1 / (2 * PI * (-slope(H, 0, 1e2) / H(0) - 1.5e-12 / gm)); },
  ],
  'ss-x-sct': (() => {
    const R = () => [inside(), seenE(), 30e3];
    return [() => R()[0], () => R()[1], () => share(R(), 2 * PI * 50)[0], () => share(R(), 2 * PI * 50)[2], () => audio(1e-6), () => audio(2.2e3)];
  })(),
  'ss-x-bias': [
    () => twin(10, 600), () => twin(10, 600 * 1.075, (VT * 350) / 300), () => slope((e) => twin(10, 600, VT, 1 + e), 0, 1e-4) / twin(10, 600) * 2,
    () => { const I = twin(10, 600); return slope((x) => root((y) => VT * log((10 * x) / y) - y * 600, 1e-7, 1e-2), I, I * 1e-4); },
    () => { const i = beta(9, 1500, 4e-3); return 1e3 * slope((v) => 2e-3 * (sqrt(i / 2e-3) + v) ** 2, 0, 1e-5); }, () => beta(9, 1500, 4e-3),
  ],
  'ss-x-741': [
    () => root((i) => 10 - 1.4 - i * 39e3, 0, 1), TAIL, () => root((f) => input741(TAIL()) / (2 * PI * f * 30e-12) - 1, 1e4, 1e8),
    () => root((A) => peak((t) => 30e-12 * A * 2 * PI * 20e3 * cos(2 * PI * 20e3 * t), -1e-5, 1e-5)[1] - TAIL(), 0, 100), () => root((C) => input741(TAIL()) / (2 * PI * 1e6 * C) - 1, 1e-13, 1e-9),
    () => 180 + angle(mul([0, -1], [1, -1 / 3])),
  ],
  'ss-x-kompensasi': (() => {
    const w = 2 * PI * 40e6;
    return [
      () => root((g) => (g * 1e-3) / (w * 2e-12) - 1, 0, 10), () => 1 / root((x) => 2 * PI * 2e-12 / x - 4e-3, 1e-10, 1e-8), () => margin(w, OP),
      () => root((R) => margin(w, { ...OP, Rz: R }) - (180 + angle(mul([0, -1], [1, -w * 1.5e-9]))), 0, 2000), () => root((R) => margin(w, { ...OP, Rz: R }) - 90, 0, 1e4), () => margin(w, { ...OP, CL: 9e-12, Rz: 1000 }),
    ];
  })(),
  'ss-x-rancang': (() => {
    const w = 2 * PI * 20e6; const g1 = root((g) => g / (w * 1.25e-12) - 1, 0, 1); const Vov = root((v) => (25e-6 / v) - g1, 0.01, 2); const g2 = root((g) => 180 + angle(mul([0, -1], [1, (-w * 5e-12) / g])) - 60, 1e-5, 1);
    return [() => g1 * 1e6, () => root((I) => until(() => I / 1.25e-12, 0, 1, 1e-11) - 50e-9, 1e-6, 1e-3), () => Vov, () => g2 * 1e3, () => 1.2 * (25e-6 + (g2 * Vov) / 2), () => 1e9 * sqrt([1, 1, 1, 1].reduce((a) => a + 4 * KT * (2 / 3) * g1, 0)) / g1];
  })(),
  'ss-x-tia': (() => {
    const CF = () => flat(EYE); const B = () => edge({ ...EYE, CF: CF() }); const noise = (th, e) => sqrt(area((f) => th * ((4 * KT) / 20e3) + e * (2e-9 * 2 * PI * f * 4e-12) ** 2, 0, B()));
    return [B, () => CF() * 1e15, () => { const f = sqrt(EYE.wu / (EYE.RF * EYE.CT)) / (2 * PI); return tia({ ...EYE, CF: 0 })(f); }, () => noise(1, 0), () => noise(1, 1), () => (10 * noise(1, 1)) / 0.5 * 1e6];
  })(),
  'ss-x-translinear': [
    () => loop([80e-6, 180e-6], (i) => [i, i / 2], 1e-6, 1e-3), () => loop([120e-6, 120e-6], (i) => [i + 50e-6, i - 50e-6], 51e-6, 1e-3), () => loop([2e-3, 2e-3], (i) => [i, i - 5e-3], 5.0001e-3, 1),
    () => { const i = root((x) => VT * log(x) - 0.8e-3, 0.5, 2); return (i - 1) * 100; },
    () => root((I) => { const tau = until((y) => (I * (1 - y)) / (5e-12 * VT), 0, 1 - exp(-1), 1e-10); return tau - 1 / (2 * PI * 1e6); }, 1e-7, 1e-5),
    () => { const y = root((u) => VT * log((1 + u) / (1 - u)) - 1.2 * VT, 0, 0.999); return (1 - y / 0.6) * 100; },
  ],
  'ss-x-bandgap': [
    () => ref(0.7, 2.6)(300), () => VT * (log(20e-6 / 1e-17) - log(20e-6 / 24e-17)) / 20e-6, () => root((x) => 0.7 + 2 * x * VT * log(24) - ref(0.7, 2.6)(300), 0, 20),
    () => { const x = (ref(0.7, 2.6)(300) - 0.7) / (VT * log(24)); return x * 0.5e-3; }, () => ref(0.7, 2.6)(358) - ref(0.7, 2.6)(300),
    () => { let n = 0; while (ref(0.7, 2.6)(300) / 2 ** (n + 1) / 2 > abs(ref(0.7, 2.6)(358) - ref(0.7, 2.6)(300))) n += 1; return n; },
  ],
  'ss-x-muatan': [
    () => 200e-9 * fill(2, 0.5), () => 200e-9 * drain(2, 0.5, 3), () => 200e-9 * drain(0.5, 0, 3), () => 200e-9 * drain(2, 0.5, 0),
    () => { let q = 0; for (let i = 0; i < 4000; i++) q += (2 - q) * (40 / 200 / 4000); return 80 * q * 1e-3; }, () => root((C) => C * 1e-12 * 2.2e3 - 200e-9, 0, 1e4),
  ],
  'ss-x-derau': [
    () => quiet(400, 40)[0], () => 10 * log10(quiet(400, 40)[1]), () => 10 * log10(quiet(400, 40)[1] + 10 / 40), () => { let n = 1; while (10 * log10(1.05 + 10 / n / 40) > 0.4) n += 1; return n; },
    () => 100 * third(5e-3), () => { const im = (A) => (A / (4 * VT)) ** 2 * A; const A = root((x) => im(x) - 2e-6, 0, 0.1); return 20 * log10(A / 2e-6); },
  ],
};

export const practice = {
  'ss-arus-ekv': ({ G, C, n, IC }) => current(2 * PI * G * 1e6 * C * 1e-12, IC, n),
  'ss-hambatan-degenerasi': ({ I, b, VA, R }) => stack(R * 1e3, [{ gm: (I * 1e-3) / VT, ro: (VA / I) * 1e3, rp: (b * VT) / (I * 1e-3) }]),
  'ss-taksiran-pita': ({ I, b, Rs, Cp, Cm, RL, CL }) => 1 / (2 * PI * sum({ Rs: Rs * 1e3, rp: (b * VT) / (I * 1e-3), gm: (I * 1e-3) / VT, Cp: Cp * 1e-12, Cm: Cm * 1e-12, RL: RL * 1e3, CL: CL * 1e-12 })),
  'ss-mikrofarad': ({ R, fL }) => share(R, 2 * PI * fL)[0],
  'ss-arus-ptat': ({ n, R, tc, Tk }) => twin(n, R * (1 + tc * 1e-6 * (Tk - 300)), (VT * Tk) / 300),
  'ss-ayunan-cepat': ({ It, R, fu, q }) => { // small-signal slope of the pair with its resistors, then the current that C_c needs
    const I = It * 1e-6; const v = 1e-5; const d = root((x) => VT * log((I / 2 + x) / (I / 2 - x)) + 2 * R * x - v, 0, I / 4); const C = (2 * d) / v / (2 * PI * fu * 1e6); return root((A) => C * A * ((2 * PI * fu * 1e6) / q) - I, 0, 1e3);
  },
  'ss-tahap-dua': ({ Cc, CL, fu, PM }) => root((g) => margin(2 * PI * fu * 1e6, { gm2: g * 1e-3, CL: CL * 1e-12, Cc: Cc * 1e-12 }) - PM, 1e-3, 1e4),
  'ss-resistor-tia': ({ B, CT, fu }) => root((R) => { const c = { RF: R, CT: CT * 1e-12, wu: 2 * PI * fu * 1e6 }; const w0 = sqrt(c.wu / (R * c.CT)); const CF = (Math.SQRT2 / w0 - 1 / c.wu) / R; return edge({ ...c, CF }) - B * 1e6; }, 10, 1e9),
  'ss-sisa-kelas-ab': ({ Id, n, L }) => 1e-6 * root((p) => VT * log(p) + VT * log(p + L) - 2 * VT * log(Id * n), 1e-9, 1e6),
  'ss-rasio-brokaw': ({ VB, e, n }) => flatten(VB, e) / (2 * log(n)),
  'ss-waktu-simpan': ({ tau, b, IC, B1, B2 }) => tau * 1e-9 * drain(B1, IC / b, B2),
  'ss-angka-derau': ({ b, R, I }) => 10 * log10(figure({ I: I * 1e-6, b, R })),
};
