// Second calculations for the nanoelectronics exams and practice problems, used by electronics.test.js: Schrödinger's equation
// and motion stepped point by point, states counted, averages integrated, balances found by search.
import { area, peak, root, slope, solve } from './devices.js';

const { PI, abs, cos, exp, hypot, log, log2, max, min, sin, sqrt } = Math;
const A = 0.0381; const HBAR = 0.6582; const H = 2 * PI * HBAR; const KB = 8.61733e-5; const VT = 0.02585;
const Q = 1.602177e-19; const M0 = 9.10938e-31; const RQ = 12906.4; const EPS = 8.8541878e-12;
const fermi = (x) => 1 / (1 + exp(min(x, 700)));

/** Wave number at an energy for a band E(k), and the group velocity there in nm/fs. */
const at = (band, E) => root((k) => band(k) - E, 0, 100);
const speed = (band, E) => slope(band, at(band, E), 1e-5) / HBAR;
const parabola = (m) => (k) => (A * k * k) / m;
const kane = (m, a) => (k) => { const e = (A * k * k) / m; return (2 * e) / (1 + sqrt(1 + 4 * a * e)); };
/** Standard deviation of a packet after time t, from the wave itself summed over k. */
const spread = (m, s, t) => {
  const far = 6 * s * (1 + (A * t) / (HBAR * m * s * s)); const n = 160; const ks = Array.from({ length: n + 1 }, (_, i) => ((i - n / 2) * 8) / n / (2 * s)); let [p, q] = [0, 0];
  for (let i = -100; i <= 100; i++) { const x = (far * i) / 100; let [re, im] = [0, 0]; for (const k of ks) { const w = exp(-((k * s) ** 2)); const f = k * x - (A * k * k * t) / (m * HBAR); re += w * cos(f); im += w * sin(f); } p += re * re + im * im; q += x * x * (re * re + im * im); }
  return sqrt(q / p);
};
/** Integrates ψ'' = c·ψ over a length from [ψ, ψ']. */
const wave = (c, [y, d], length, n = 2000, each = () => {}) => {
  const h = length / n; let [u, v] = [y, d];
  for (let i = 0; i < n; i++) { const um = u + (h / 2) * v; const vm = v + (h / 2) * c * u; const um2 = u + (h / 2) * vm; const vm2 = v + (h / 2) * c * um; const ue = u + h * vm2; const ve = v + h * c * um2; const nu = u + (h / 6) * (v + 2 * vm + 2 * vm2 + ve); v += (h / 6) * c * (u + 2 * um + 2 * um2 + ue); each(u, nu, h); u = nu; }
  return [u, v];
};
/** Wells: from the decaying tail at the left wall to the centre. Even states arrive flat, odd ones at zero. */
const centre = (w, V, m) => (E) => wave((-m * E) / A, [1, sqrt((m * (V - E)) / A)], w / 2, 400);
const levels = (w, V, m) => { const c = centre(w, V, m); const out = []; for (const i of [1, 0]) { let e = 1e-6; let last = c(e)[i]; for (let j = 1; j <= 400; j++) { const E = V * min(1 - 1e-9, j / 400); const now = c(E)[i]; if (now * last < 0) out.push(root((x) => c(x)[i], e, E)); [e, last] = [E, now]; } } return out.sort((a, b) => a - b); };
/** Infinite well: energy at which the wave from one wall vanishes at the other for the n-th time. */
const box = (n, w, m) => { const E = (g) => wave((-m * g) / A, [0, 1], w, 800)[0]; let [g, last, seen] = [1e-5, 1, 0]; for (;;) { const next = g * 1.03; const now = E(next); if (now * last < 0 && ++seen === n) return root(E, g, next); [g, last] = [next, now]; } };
/** Transmission: back from an outgoing wave of size 1. */
const through = (V, E, d, m) => { const k = sqrt((m * E) / A); const c = (m * (V - E)) / A; const re = wave(c, [1, 0], -d); const im = wave(c, [0, k], -d); return 4 / ((re[0] + im[1] / k) ** 2 + (im[0] - re[1] / k) ** 2); };
/** States per nm² and eV in two dimensions (two spins), by counting points in k space. */
const count2 = (radius, side = 2500) => { const R = (radius * side) / (2 * PI); let n = 0; for (let i = -Math.floor(R); i <= R; i++) n += 2 * Math.floor(sqrt(R * R - i * i)) + 1; return (2 * n) / (side * side); };
const flat = (m) => count2(at(parabola(m), 0.4)) / 0.4;
/** Chemical potential that gives n carriers in one subband. */
const fill = (n, D, kT) => root((u) => D * area((e) => fermi((e - u) / kT), 0, max(0, u) + 40 * kT, 8000) - n, -20 * kT, n / D + kT);

/** One level between two contacts: occupation from iterating the balance, then the current in A. γ in meV. */
const level = (a, b, f1, f2) => { let N = 0; for (let i = 0; i < 4000; i++) N += 0.01 * ((a * (2 * f1 - N) + b * (2 * f2 - N)) / (a + b)); return [N, (Q * a * 1e-3 * (2 * f1 - N)) / (HBAR * 1e-15)]; };
/** Transmission on resonance from the amplitude of the level driven through contact 1. */
const resonant = (a, b) => { const [re, im] = solve([[0, -(a + b) / 2], [(a + b) / 2, 0]], [sqrt(a), 0]); return b * (re * re + im * im); };
/** Ways across a junction: filled states facing empty ones. Energies in eV, rate per second. */
const hops = (dE, R, kT) => area((e) => fermi(e / kT) * (1 - fermi((e + dE) / kT)), -dE - 40 * kT, 40 * kT, 20000) / (Q * R);
/** Paths of a hard-walled opening. */
const paths = (n, W) => { const top = root((k) => (2 * PI * k * k) / (4 * PI * PI) - n, 0, 10); let M = 0; while (((M + 1) * PI) / W <= top) M++; return M; };
/** Two sections in a row, all the round trips summed. */
const join = (a, b) => { let [out, back] = [0, a]; for (let i = 0; i < 4000 && back > 1e-15; i++) { out += back * b; back *= (1 - b) * (1 - a); } return out; };
/** Mean speed in one direction of a Maxwell gas, m/s. */
const oneWay = (m) => { const s = sqrt((VT * Q) / (m * M0)); return area((v) => v * exp((-v * v) / 2), 0, 12) / area((v) => exp((-v * v) / 2), 0, 12) * s; };
/** Free path in nm from the diffusion of a layer that absorbs at its far side. */
const freePath = (mu, m) => { const D = VT * mu * 1e-4; const [flux, L] = [1, 1e-3]; const near = (2 * flux) / oneWay(m); return ((D * near) / L / flux) * L * 1e9; }; // share that gets through, times the length
/** Top of the barrier: fluxes that hold the charge the gate asks for; back = what returns by scattering. A/m. */
const fet = (Qs, v, V, back = 0) => { const drain = exp(-V / VT); const plus = root((n) => n + back * n + (1 - back) * n * drain - Qs, 0, 2 * Qs); return (plus - back * plus - (1 - back) * plus * drain) * v; };
const h2 = (p) => -p * log2(p) - (1 - p) * log2(1 - p);
/** Heat in a resistor that charges C from a ramp of length T, per CV², stepped in time (all in units of RC). */
const ramp = (T) => { let [v, heat] = [0, 0]; const h = 1e-3 * min(1, T); for (let t = 0; t < T + 20; t += h) { const u = min(1, (t + h / 2) / T); const i = (u - v) / (1 + h / 2); heat += i * i * h; v += i * h; } return heat; };
/** Least energy of a rolled-up cone over all waves that fit around the tube. */
const tube = (n, m) => { const d = (0.246 / PI) * sqrt(n * n + n * m + m * m); let least = Infinity; for (let j = -60; j <= 60; j++) least = min(least, abs(2 * PI * j - (2 * PI * (n - m)) / 3) / (PI * d)); return least < 1e-9 ? 0 : 2 * 0.575 * least; };
/** Superlattice electron under a constant force: position after time t in nm, stepped; energies in eV, fs. */
const swing = (F, t, each = () => {}) => { const n = 20000; const h = t / n; let [x, k] = [0, 0]; for (let i = 0; i < n; i++) { k += (F * h) / HBAR / 2; const v = (0.03 * 10 * sin(k * 10)) / HBAR; x += v * h; k += (F * h) / HBAR / 2; each(x, v, k, (i + 1) * h); } return x; };
/** Charge-limited film: field and potential for a current density J, stepped from the emitting plate. */
const FILM = { e: 3 * EPS, mu: 1e-8, d: 1e-7 };
const film = (J, to = FILM.d, n = 20000) => { let [V, time, E] = [0, 0, 0]; const h = to / n; for (let i = 0; i < n; i++) { const next = sqrt(E * E + (2 * J * h) / (FILM.e * FILM.mu)); V += ((E + next) / 2) * h; time += (2 * h) / (FILM.mu * (E + next)); E = next; } return { V, E, time }; };
const filmJ = (V) => root((J) => film(J, FILM.d, 4000).V - V, 0, 1e6);

const WELL = [8, 0.5, 0.042]; const wellE = (n) => levels(...WELL)[n - 1];
const pump = (c, kT) => root((x) => (Q * 1e18) / c - 10 * x, 0, 1);
const LEAK = 2e8;

export const exams = {
  'na-x-paket': [
    () => speed(parabola(0.023), 0.15) * 1e6, () => 30 / speed(parabola(0.023), 0.15), () => spread(0.023, 6, 30 / speed(parabola(0.023), 0.15)),
    () => peak((s) => -spread(0.023, s, 30 / speed(parabola(0.023), 0.15)), 3, 15)[0], () => speed(kane(0.023, 2.5), 0.15) * 1e6, () => speed(kane(0.023, 2.5), 20) * 1e6,
  ],
  'na-x-sumur': [
    () => levels(...WELL).length, () => 1e3 * box(1, 8, 0.042), () => 1e3 * wellE(1), () => 1e3 * wellE(2), () => 1.23984 / (wellE(2) - wellE(1)),
    () => { const [w, V, m] = WELL; const E = wellE(1); const k = sqrt((m * (V - E)) / A); let s = 0; wave((-m * E) / A, [1, k], w, 4000, (a, b, h) => { s += ((a * a + b * b) / 2) * h; }); const out = 2 * area((x) => exp(-2 * k * x), 0, 20 / k); return (100 * out) / (out + s); },
    () => root((w) => wave((-0.042 * 0.5) / A, [1, 0], w / 2, 800)[1], 6, 11),
  ],
  'na-x-terobos': [
    () => root((k) => (A * k * k) / 0.42 - 3.2, 0, 50), () => exp(2 * area(() => at(parabola(0.42), 3.2), 0, 0.15, 10)), () => 2 * area((x) => at(parabola(0.42), 3.2 - 1.1 * x), 0, 3.2 / 1.1),
    () => { const g = (F) => 2 * area((x) => at(parabola(0.42), 3.2 - F * x), 0, 3.2 / F); return exp(g(1.1) - g(1.155)); }, () => 1e6 * through(3.2, 0.5, 1, 0.42),
    () => { const [a, b] = [0.01, 0.003]; const rr = sqrt((1 - a) * (1 - b)); return peak((th) => (a * b) / hypot(1 - rr * cos(th), rr * sin(th)) ** 2, -1, 1.3)[1]; },
  ],
  'na-x-fermi': [
    () => { const k = root((q) => area((x) => (x * x) / (PI * PI), 0, q, 400) - 59, 0, 50); return A * k * k; }, () => speed(parabola(1), 5.52637) * 1e6, () => 1e3 * fill(0.005, flat(0.067), KB * 77),
    () => { const kT = KB * 77e3; const g = (e) => -slope((x) => fermi(x / kT), e, 1e-3); return 2 * root((e) => g(e) - g(0) / 2, 0, 60); }, () => root((x) => fermi(x) - 0.01, 0, 10),
    () => { let [z, n] = [0, 0]; for (const up of [0, 1]) for (const down of [0, 1]) { const w = exp(-(-up - down + 4 * up * down)); z += w; n += w * (up + down); } return n / z; },
  ],
  'na-x-keadaan': [
    () => flat(0.023), () => 1e3 * root((e) => flat(0.023) * e - 0.01, 0, 1), () => 100 * flat(0.023) * (box(2, 8, 0.023) - box(1, 8, 0.023)), () => slope((e) => flat(0.023) * e, 0.1, 0.01) * Q * 1e20,
    () => { const c = flat(0.023) * Q * 1e20; const q = root((x) => x / 3 + x / c - 1, 0, 5); return q; }, () => 1e3 * 0.575 * root((k) => 2 * count2(k) - 0.03, 0.1, 1),
  ],
  'na-x-dua': [
    () => level(0.3, 0.2, 1, 0)[1], () => level(0.3, 0.2, 1, 0)[0], () => level(0.3, 0.2, fermi(0.05 / VT), fermi(0.25 / VT))[1], () => resonant(0.3, 0.2), () => (1e6 * resonant(0.3, 0.2)) / RQ,
    () => { const [a, b] = [0.3, 0.2]; const wait = (t) => (a * b * (exp(-b * t) - exp(-a * t))) / (a - b); const m = area((t) => t * wait(t), 0, 200, 20000); return area((t) => t * t * wait(t), 0, 200, 20000) / m ** 2 - 1; },
  ],
  'na-x-coulomb': [
    () => { const V = area((u) => Q / (4 * PI * 3.9 * EPS), 0, 1 / 2e-9, 10); return (Q / V) * 1e18; }, () => area(() => Q / (4 * PI * 3.9 * EPS), 0, 1 / 2e-9, 10), () => pump(0.867867) / KB,
    () => { const at2 = (N) => root((g) => (N * Q - 0.4e-18 * g) ** 2 - ((N + 1) * Q - 0.4e-18 * g) ** 2, -1, 5); return at2(2) - at2(1); }, () => hops(0.05, 1e6, KB * 77) / 1e9, () => { let q = 0; for (let i = 0; i < 500; i++) q += 2 * Q; return (q / 1e-6) * 1e12; },
  ],
  'na-x-landauer': (() => {
    const [k, h] = [1.380649e-23, 6.62607e-34]; const [left, right] = [(1 + 0.2) / 2, 0.8 / 2];
    return [
      () => paths(0.0025, 130), () => RQ / paths(0.0025, 130), () => 1 / ((paths(0.0025, 130) * 0.8) / RQ), () => ((left - right) * RQ) / (5 * 0.8), () => 1 - left,
      () => { const J = (T) => ((2 * 0.8 * 5) / h) * area((x) => x * fermi(x / (k * T)), 0, 40 * k * T, 4000) * 2; return slope(J, 1, 0.01) * 1e12; },
    ];
  })(),
  'na-x-ohm': (() => {
    const tubeFree = () => root((l) => RQ / 2 / (l / (l + 200)) - 10100, 10, 5000);
    return [
      tubeFree, () => { let t = 1; const cell = tubeFree() / (tubeFree() + 20); for (let i = 0; i < 50; i++) t = join(t, cell); return RQ / 2 / t; }, () => oneWay(0.023), () => freePath(1e4, 0.023),
      () => { const l = freePath(1e4, 0.023); const ohm = 30 / l; return 1e4 * (ohm / (1 / (l / (l + 30)))); }, // Ohm's law alone against the whole resistance
      () => { let t = 1; for (let i = 0; i < 30; i++) t = join(t, 0.9); const mean = -area((th) => log((1 - 0.1 * cos(th)) ** 2 + (0.1 * sin(th)) ** 2), 0, 2 * PI, 2000) / (2 * PI); return t / exp(30 * log(0.9) + 29 * mean); },
    ];
  })(),
  'na-x-fet': (() => {
    const v = () => oneWay(0.045); const charge = 2.2e-2 * 0.4;
    return [
      v, () => fet(charge, v(), 5) / 1e3, () => fet(charge, v(), 0.05) / 1e3, () => (1e-5 / fet(charge, v(), 1e-5)) * 1e6, () => fet(charge, v(), 5, 1 - join(1, freePath(4000, 0.045) / (freePath(4000, 0.045) + 15))) / 1e3,
      () => root((L) => 2 * area(() => at(parabola(0.045), 0.35), 0, L, 4) - 0.35 / VT, 0, 50),
    ];
  })(),
  'na-x-skala': (() => {
    const decay = (ts) => { const c = (2 * 3.9) / 1.2 / (11.7 * ts); return root((L) => wave(c, [1, sqrt(c)], L, 200)[0] - Math.E, 0.5, 20); };
    const scale = (volts) => { let [C, V, f, size] = [1, 1, 1, 1]; for (let i = 0; i < 4; i++) { C /= 1.3; if (volts) V /= 1.3; f *= 1.3; size /= 1.69; } return { energy: C * V * V, density: (C * V * V * f) / size }; };
    return [
      () => 1 / scale(true).energy, () => scale(false).density, () => decay(6), () => 100 * exp(-7 / decay(6)), () => root((t) => exp(-7 / decay(t)) - 0.05, 0.5, 6),
      () => { const mean = 18 * 18 * 8 * 2.5e-3; let [p, s, q] = [exp(-mean), 0, 0]; for (let n = 0; n < 60; n++) { s += n * p; q += n * n * p; p *= mean / (n + 1); } return (0.35 * sqrt(q - s * s)) / mean; },
      () => peak((V) => -V * V * (1 + 1000 * exp(-V / (1.2 * VT))), 0.12, 1)[0],
    ];
  })(),
  'na-x-termo': (() => {
    const kT = KB * 350; const squeeze = (p) => kT * (log(2) + (p ? p * log(p) + (1 - p) * log(1 - p) : 0));
    return [
      () => 1e3 * area((v) => kT / v, 0.5, 1), () => (0.05e-15 * 0.36) / Q / area((v) => kT / v, 0.5, 1), () => 1e3 * (squeeze(0) - squeeze(0.1)), () => 0.5 / ramp(5e-9 / 4e-11),
      () => peak((t) => -((4e-11 / t) + area((u) => (u / t) ** 2, 0, t, 400) / (LEAK * 2e-15)), 1e-10, 1e-7)[0] * 1e9, () => root((e) => 1e12 * 3.156e7 * exp(-e / kT) - 1, 0, 5),
    ];
  })(),
  'na-x-pita': [
    () => { const E = (k) => -1.6 * cos(0.4 * k); const h = 1e-2; return (2 * A) / ((E(h) - 2 * E(0) + E(-h)) / (h * h)); }, () => (peak((k) => slope((q) => -1.6 * cos(0.4 * q), k, 1e-4), 0, 7)[1] / HBAR) * 1e6,
    () => -2 * peak((k) => -hypot(1 + 0.7 * cos(k), 0.7 * sin(k)), 0.5, 5.5)[1], () => tube(10, 5), () => Array.from({ length: 18 }, (_, i) => tube(8 + i, 0)).filter((g) => g === 0).length,
    () => { let [k, t] = [0, 0]; while (k < (2 * PI) / 8) { k += (0.015 * 1e-3) / HBAR; t += 1e-3; } return t; },
  ],
  'na-o-bloch': (() => {
    const F = 5e-4; const drift = (f) => swing(f, 200) / 200;
    return [
      () => { const E = (k) => 0.03 * (1 - cos(10 * k)); const h = 1e-4; return (2 * A) / ((E(h) - 2 * E(0) + E(-h)) / (h * h)); },
      () => { let top = 0; swing(F, 2000, (x, v) => { top = max(top, v); }); return top * 1e6; }, () => { let far = 0; swing(F, 2000, (x) => { far = max(far, x); }); return far; },
      () => { let [turn, last] = [0, 1]; swing(F, 1000, (x, v, k, t) => { if (!turn && last < 0 && v >= 0) turn = t; last = v; }); return 1e15 / turn; },
      () => drift(F) * 1e6, () => peak(drift, 2e-4, 1.4e-3)[0] * 1e4,
      () => { const E = (k) => 0.03 * (1 - cos(10 * k)); const [h, p] = [1e-4, PI / 10]; return (2 * A) / ((E(p + h) - 2 * E(p) + E(p - h)) / (h * h)); },
    ];
  })(),
  'na-o-film': (() => {
    const slow = (V) => { const g = root((s) => area((x) => ((s * x * x) / 2 / FILM.e), 0, FILM.d) - V, 0, 1e13 * 1e6); return FILM.mu * VT * g; };
    return [
      () => film(filmJ(5), FILM.d / 4).V, () => film(filmJ(5)).E / 1e6, () => filmJ(5), () => film(filmJ(5)).time, () => slow(0.01), () => root((V) => filmJ(V) - slow(V), 0.01, 1),
    ];
  })(),
};

export const practice = {
  'na-lebar-paket': ({ m, E, L, s }) => spread(m, s, L / speed(parabola(m), E)),
  'na-serapan-sumur': ({ m, w, a, b }) => 1.23984 / (box(b, w, m) - box(a, w, m)),
  'na-tebal-oksida': ({ phi, m, d }) => { const k = at(parabola(m), phi); return wave(k * k, [1, k], 2 * d)[0]; },
  'na-isi-lapisan': ({ m, K, n }) => 1e3 * fill(n / 100, m / (2 * PI * A), KB * K),
  'na-dua-subpita': ({ m, w, n }) => { const [a, b] = [box(1, w, m), box(2, w, m)]; const D = m / (2 * PI * A); return 1e3 * root((e) => D * (max(0, e - a) + max(0, e - b)) - n / 100, 0, 5); },
  'na-arus-tingkat': ({ a, b, e, V, K }) => level(a, b, fermi((e - V / 2) / (KB * K)), fermi((e + V / 2) / (KB * K)))[1] * 1e9,
  'na-laju-orthodoks': ({ C, V, R, K }) => hops((Q / (C * 1e-18)) * (V + 0.05), R * 1e6, KB * K) / 1e9,
  'na-celah-titik': ({ n, W, t }) => RQ / (paths(n / 1000, W) * t),
  'na-mobilitas-semu': ({ m, mu, L }) => { const l = freePath(mu, m); return (mu * L) / (L + l); },
  'na-arus-balistik': ({ m, C, V, D }) => fet(C * 1e-2 * V, oneWay(m), D) / 1e3,
  'na-gerbang-terpendek': ({ ts, tox, L, gates }) => { const c = (gates * 3.9) / tox / (11.7 * ts); return 100 / wave(c, [1, sqrt(c)], L / 2)[0]; },
  'na-tanjakan': ({ R, C, leak }) => { const rc = R * C * 1e-3; const lost = (t) => rc / t + area((u) => (u / t) ** 2, 0, t, 400) / (leak * C); return -100 * peak((e) => -lost(exp(e)), log(rc), log(rc * 1e5))[1]; },
  'na-celah-tabung': ({ n, m }) => tube(n, m),
};
