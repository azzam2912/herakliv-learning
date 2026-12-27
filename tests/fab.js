// Second calculations for the chip fabrication exams and practice problems, used by electronics.test.js: growth, pumping and
// diffusion stepped in time, distributions summed, rays added up, optima and balances found by search.
import { area, peak, root, slope, until } from './devices.js';

const { PI, acos, asin, cos, exp, floor, hypot, log, max, sqrt, tan } = Math;
const KB = 8.617333e-5; const K = 1.380649e-23; const U = 1.66054e-27; const Q = 1.602177e-19;
const hot = (E, C) => exp(-E / (KB * (C + 273.15)));

/** Chance of exactly k events when m are expected, from many small independent chances. */
const chance = (k, m) => { let p = exp(-m); for (let i = 1; i <= k; i++) p *= m / i; return p; };
/** Yield averaged over wafers whose defect density follows a gamma distribution of shape a. */
const clustered = (m, a) => { const w = (u) => exp(2 * a * log(u) - a * u * u) / u; return (area((u) => w(u) * exp(-m * u * u), 1e-9, 12, 20000) / area(w, 1e-9, 12, 20000)); };
/** Hours for oxide to grow from a to b µm, stepping dx/dt = B/(A + 2x). */
const grow = (A, B, a, b) => until((x) => B / (A + 2 * x), a, b, 1e-4);
/** Oxide after some hours. */
const oxide = (A, B, a, hours) => { let x = a; const n = 20000; const h = hours / n; for (let i = 0; i < n; i++) x += (h * B) / (A + 2 * (x + (h * B) / (2 * (A + 2 * x)))); return x; };

/** Diffusion in cells until Dt = 1, sealed surface: a unit dose at the surface, or a surface held at 1. Values at cell centres. */
const STEP = 0.05;
const march = (held) => {
  let c = new Float64Array(240); if (!held) c[0] = 1 / STEP; const n = 1000; const g = 1 / (n * STEP * STEP);
  for (let k = 0; k < n; k++) { const d = new Float64Array(c.length); for (let i = 0; i < c.length - 1; i++) { const left = i ? c[i - 1] - c[i] : held ? 2 * (1 - c[0]) : 0; d[i] = c[i] + g * (left + c[i + 1] - c[i]); } c = d; }
  return c;
};
const [SEALED, HELD] = [march(false), march(true)];
const logAt = (u) => { const p = max(0, u / STEP - 0.5); const i = floor(p); const [a, b, c] = [0, 1, 2].map((j) => log(SEALED[i + j])); const v = p - i; return a + v * (b - a) + (v * (v - 1) * (c - 2 * b + a)) / 2; };
/** Depth in µm where a dose Q spread over √(Dt) = d cm falls to N. */
const junction = (dose, d, N) => 1e4 * d * root((u) => logAt(u) - log((N * d) / dose), 0.05, 11);
const absorbed = (d, cs) => cs * d * HELD.reduce((a, b) => a + b, 0) * STEP;

/** An implant of width w smeared by a random walk of width d; at depth x from its centre, per nm. */
const smear = (w, d) => (x) => area((y) => exp((-y * y) / (2 * w * w) - (x - y) ** 2 / (2 * d * d)), -8 * w, 8 * w, 1500) / area((y) => exp((-y * y) / (2 * w * w)), -8 * w, 8 * w, 1500) / area((y) => exp((-y * y) / (2 * d * d)), -8 * d, 8 * d, 1500);
/** Share of a Gaussian beyond z. */
const beyond = (z) => area((x) => exp((-x * x) / 2), z, z + 12) / area((x) => exp((-x * x) / 2), -12, 12, 8000);

/** Final pressure and pumping time through a pipe, from the pressure between pipe and pump. */
const series = (S, C) => { const middle = root((p) => S * p - C * (1 - p), 0, 1); return S * middle; };
const pump = (V, S, q, from, to) => { let [u, t] = [log(from), 0]; const h = (log(from) - log(to)) / 40000; while (u > log(to) + h / 2) { const v = u - h / 2; t += h / ((S * exp(v) - q) / exp(v) / V); u -= h; } return t; };
/** Molecules per m² and second at 1 Pa: density times the mean speed towards the wall. */
const arrive = (M, T) => { const v = sqrt((K * T) / (M * U)); return (1 / (K * T)) * v * (area((x) => x * exp((-x * x) / 2), 0, 12) / area((x) => exp((-x * x) / 2), -12, 12)); };
/** Surface concentration at which gas transport and reaction carry the same flux; the flux for Cg = 1. */
const flux = (ks, h) => { const c = root((x) => ks * x - h * (1 - x), 0, 1); return ks * c; };
/** Coverage at the bottom of a trench relative to its mouth: c'' = a²c, flat at the bottom. */
const trench = (a) => { const n = 20000; const h = 1 / n; let [c, d] = [1, 0]; for (let i = 0; i < n; i++) { const m = c + (h / 2) * d; d += h * a * a * m; c = m + (h / 2) * d; } return 1 / c; };
/** Film from a source at height h under a point r from the centre: area seen, over distance squared. */
const film = (r, h, flat) => { const d = [r, h]; const far = hypot(...d); const lean = d[1] / far; return (lean * (flat ? lean : 1)) / far ** 2; };
/** Cosine flux inside a long gap of width w at depth H, over the angles that see the opening. */
const gap = (ratio) => { const a = Math.atan(0.5 / ratio); return area(cos, -a, a) / area(cos, -PI / 2, PI / 2); };
/** Best share of energy passed on in a head-on collision of masses a and b. */
const pass = (a, b) => { const c = a / (a + b); const v = 2 * c; return (b * v * v) / a; };
const photons = (mJ, nm) => (mJ * 1e-3 * 1e-14) / ((6.62607e-34 * 2.997925e8) / (nm * 1e-9));
/** Film removed beyond the end by the fastest corner before the slowest is clear. */
const waste = (d, a, b) => { let [last, most] = [0, 0]; for (const i of [-a, a]) for (const j of [-b, b]) last = max(last, (d * (1 + i)) / (1 + j)); for (const i of [-a, a]) for (const j of [-b, b]) most = max(most, (last - (d * (1 + i)) / (1 + j)) * (1 + j)); return most; };
/** Least delay per µm (in ps, with r in Ω/µm, c in fF/µm) over length and size of the sections; also the best length. */
const lag = (L, x, r, c, tau) => (0.69 * (2 * tau + (tau * c * L) / x + 1e-3 * r * L * x) + 0.38e-3 * r * c * L * L) / L; // x = size times C0 in fF
export const repeat = (r, c, tau) => { const size = (L) => peak((x) => -lag(L, x, r, c, tau), 1e-4, 1e3)[0]; const L = peak((l) => -lag(l, size(l), r, c, tau), 0.5, 3000)[0]; return [L, lag(L, size(L), r, c, tau)]; };
/** Delay of a bare wire: 0.38 comes from the 50% point of the diffusion equation, stepped in pieces. */
const share = () => { const n = 60; let v = new Float64Array(n + 1); v[0] = 1; const h = 0.2 / (n * n); let t = 0; while (v[n] < 0.5) { const u = Float64Array.from(v); for (let i = 1; i <= n; i++) v[i] = u[i] + h * n * n * (u[i - 1] - u[i] + (i < n ? u[i + 1] : u[i - 1]) - u[i]); t += h; } return t; };
const dies = (R, A) => floor(area((x) => 2 * PI * x, 0, R) / A - (2 * PI * R) / hypot(sqrt(A), sqrt(A)));

export const exams = {
  'fb-x-alur': [
    () => 100 * chance(0, 0.18), () => dies(15, 1.5), () => 17000 / (dies(15, 1.5) * chance(0, 0.18)), () => 100 * clustered(0.18, 2),
    () => peak((a) => -exp(0.12 * (a + 0.15)) * (a + 0.15) / a, 0.1, 5)[0], () => [0, 1, 2, 3].reduce((a, k) => a + 100 * chance(k, 2), 0),
  ],
  'fb-x-oksida': (() => {
    const dry = () => oxide(0.165, 0.0117, 0, 2.37); const later = () => oxide(0.226, 0.287, 0.4, 1); const open = () => oxide(0.226, 0.287, 0, 1);
    return [() => 1e3 * dry(), () => 60 * grow(0.226, 0.287, dry(), 0.4), () => (400 * 2.2) / 5, () => 1e3 * open(), () => 1e3 * later(), () => 440 * (0.4 + open() - later())];
  })(),
  'fb-x-difusi': (() => {
    const a = sqrt(hot(3.5, 975) * 1200); const b = sqrt(hot(3.5, 1150) * 5400); const c = sqrt(b * b + hot(3.5, 1050) * 1800); const dose = absorbed(a, 2e20);
    return [() => 1e7 * a, () => dose / 1e14, () => (dose * exp(logAt(0))) / b / 1e18, () => junction(dose, b, 5e15), () => 1 / (55 * Q * dose * SEALED.reduce((x, y) => x + y, 0) * STEP), () => 100 * (junction(dose, c, 5e15) / junction(dose, b, 5e15) - 1)];
  })(),
  'fb-x-implan': (() => {
    const d = 1e7 * sqrt(2 * 1.4e-14 * 1200); const top = smear(50, d)(0); const share1 = area((x) => exp((-x * x) / 5000), -400, 400);
    return [() => 5e12 / (share1 * 1e-7) / 1e17, () => 160 + root((x) => (5e12 / (share1 * 1e-7)) * exp((-x * x) / 5000) - 1e16, 0, 300), () => (5e12 * area((r) => 2 * PI * r, 0, 15) * Q) / 2e-3,
      () => { const p = smear(50, d); return sqrt(area((x) => x * x * p(x), -500, 500, 300) / area(p, -500, 500, 300)); }, () => (5e12 * 1e7 * top) / 1e17, () => 160 + 50 * root((z) => beyond(z) - 1e-6, 3, 6)];
  })(),
  'fb-x-vakum': (() => {
    const free = () => 1 / (sqrt(2) * area((r) => 2 * PI * r, 0, 0.36e-9) * (0.4 / (K * 300))); const S = series(800, 300);
    return [() => 1e3 * free(), () => { let left = 1; for (let i = 0; i < 20000; i++) left *= 1 - 0.05 / 20000 / free(); return 100 * left; }, () => S, () => pump(250, S, 0, 100, 0.01), () => 1e6 * root((p) => S * p - 0.002, 0, 1), () => 1e19 / (1e-5 * arrive(18, 300))];
  })(),
  'fb-x-cvd': (() => {
    const ks = (C) => 2e6 * hot(1.6, C); const rate = (C) => (flux(ks(C), 2) * 5e16) / 5e22 * 6e8;
    return [() => root((C) => ks(C) - 2, 500, 2000), () => rate(650), () => 100 * slope((C) => log(ks(C)), 650, 0.01), () => root((C) => ks(C) - 2 * ks(650), 600, 800) - 650, () => 100 * trench(2 / 3), () => { let n = 0; while (2 * 0.11 * n < 8) n++; return n; }];
  })(),
  'fb-x-tabur': [
    () => 100 * (1 - film(10, 45, true) / film(0, 45, true)), () => 100 * (1 - film(10, 45, false) / film(0, 45, false)), () => root((h) => film(10, h, true) / film(0, h, true) - 0.97, 10, 500), () => 100 * gap(3),
    () => { const [E, t, d] = [130e9 / 0.72, 775e-6, 0.3e-6]; const moment = area((z) => E * (z / 80) * z, -t / 2, t / 2); return moment / (d * (t / 2)) / 1e6; }, () => 100 * pass(40, 63.5),
  ],
  'fb-x-lito': [
    () => root((p) => 193 / (2 * p) - 0.93, 10, 200) / 2, () => 65 / (193 / 0.93), () => root((z) => z * (1 - cos(asin(0.93))) - 193 / 4, 1, 500) * 2, () => 0.3 / (0.55 / 13.5),
    () => 100 / sqrt(photons(40, 13.5) * 0.2 * area((r) => 2 * PI * r, 0, 6)), () => root((z) => cos((PI * 13.5 * z) / 36 ** 2), 1, 90),
  ],
  'fb-x-etsa': (() => {
    const lean = acos(1 / sqrt(3));
    return [() => 150 * tan(lean), () => 1000 + (2 * 300) / tan(lean), () => waste(150, 0.04, 0.06), () => root((s) => waste(150, 0.04, 0.06) / s - 1.5, 1, 100), () => { const time = (w) => area((H) => 1 + H / (2 * w), 0, 800); return time(40) / time(80); },
      () => { const line = (x) => 1 / 450 + ((x - 0.2) / 0.2) * (1 / 360 - 1 / 450); return 1 / line(0.6); }];
  })(),
  'fb-x-cmos': [
    () => 3 * hypot(2, 2, 1.2), () => { let gap = 54; for (const x of [18, 8, 8]) gap -= x; return gap; }, () => { const C = (3.9 * 8.8541878e-14) / 3e-7; return root((n) => (Q * n * 1e12) / C - 0.15, 0, 10); },
    () => { const time = (r) => until(() => -250 / r, 400, 0, 1e-4); return 60 * (time(0.75) - time(0.3)); }, () => { let [n, t] = [0, 0]; while (t < 2.5) { n += 800; t = +(t + 0.01).toFixed(6); } return n; },
  ],
  'fb-x-finfet': [
    () => (45 + 45 + 6) / 30, () => { let n = 0; while ((n * 70) / 48 < 96 / 30) n++; return n; }, () => { const L = (3 * 5.5 * 0.9) / 4; return root((x) => x * x - L, 0, 10); },
    () => { const l = sqrt((11.7 / 3.9) * 5.5 * 0.9 / 4); return root((L) => exp(-L / (2 * l)) - 0.05, 0, 40); }, () => area(() => 8e-6 / (13 * 6e-9 * 80e-9), 0, 45e-9), () => { const si = 5.431; const ge = si * 1.042; return 100 * ((0.65 * si + 0.35 * ge) / si - 1); },
  ],
  'fb-x-kawat': (() => {
    const r = (6e-8 * 1e-6) / (30e-9 * 60e-9);
    return [() => r, () => share() * r * 200 * 0.19e-15 * 200 * 1e12, () => repeat(r, 0.19, 0.4)[0], () => 1000 * repeat(r, 0.19, 0.4)[1],
      () => (60 * 3 * 3 * hot(0.85, 325)) / hot(0.85, 110) / 8766, () => { const m = root((x) => exp(-x) - 0.7, 0, 5); return 1e6 * (1 - chance(0, 0.02 * m)); }];
  })(),
};

export const practice = {
  'fb-hasil-gerombol': ({ A, D, a }) => 100 * clustered(A * D, a),
  'fb-lama-oksidasi': ({ A, B, x0, x1 }) => 60 * grow(A, B, x0 / 1e3, x1 / 1e3),
  'fb-dalam-sambungan': ({ C, t, Q: dose, N }) => junction(dose * 1e14, sqrt(hot(3.5, C) * t * 60), N * 1e15),
  'fb-implan-panas': ({ R, w, Q: dose, d, N }) => { const p = smear(w, d); return R + root((x) => dose * 1e19 * p(x) - N * 1e16, 0, 8 * w); },
  'fb-pompa-bocor': ({ V, S, C, q, m }) => { const s = series(S, C); return pump(V, s, q, 100, (m * q) / s); },
  'fb-laju-cvd': ({ C, E, h, G }) => (flux(1e7 * hot(E, C), h) * G * 6e8) / 5e6,
  'fb-tepi-wafer': ({ R, h, flat }) => (100 * film(R, h, flat)) / film(0, h, flat),
  'fb-derau-foton': ({ l, w, J, a }) => 100 / sqrt((photons(J, l) * a * area((r) => 2 * PI * r, 0, w / 2)) / 100),
  'fb-pilih-selektif': ({ d, a, b, m }) => waste(d, a / 100, b / 100) / m,
  'fb-beda-poles': ({ h, K: k, lo, hi }) => { let [a, b] = [h, h]; const step = 1e-5 * (h / k); while (a > 0) { a -= (step * k) / lo; b -= (step * k) / hi; } return b; },
  'fb-ganti-lembaran': ({ H, t, P, w, u, F }) => { let n = 0; while (n * 2 * (w + u) * P < (2 * H + t) * F) n++; return n; },
  'fb-jarak-penguat': ({ w, h, rho, c, tau }) => repeat((rho * 1e4) / (w * h), c, tau)[0],
};
