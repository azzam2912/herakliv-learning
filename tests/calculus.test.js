// The calculus lessons of the mathematics track: every exam and practice answer is worked out again by brute
// force: small steps, fine sums, scans and simulation. tests/math.test.js checks the track as a whole.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MATH_LESSONS } from '../src/data/math/lessons.js';
import { CALCULUS_PROBLEMS } from '../src/data/math/problems-calc.js';
import { CALCULUS_EXAM_TOPICS } from '../src/data/math/exams-calc.js';
import { checkExams, checkProblems } from './track.js';

const { PI, abs, acos, atan, cos, exp, hypot, log, max, min, sin, sqrt, tan } = Math;

const area = (f, a, b, n = 200000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
const slope = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const root = (f, a, b) => { const up = f(b) > 0; assert.ok(f(a) > 0 !== up); for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
/** Largest value on a grid, refined around the best point. */
const most = (f, a, b) => { for (let k = 0; k < 12; k++) { let best = a; const h = (b - a) / 400; for (let i = 0; i <= 400; i++) if (f(a + i * h) > f(best)) best = a + i * h; [a, b] = [max(a, best - 2 * h), min(b, best + 2 * h)]; } return f((a + b) / 2); };
/** Follow u' = f(u, t) with Runge-Kutta until done(u, t); returns [u, t]. */
const follow = (f, u, dt, done) => { let t = 0; while (!done(u, t)) { const a = f(u, t); const b = f(u + (dt * a) / 2, t + dt / 2); const c = f(u + (dt * b) / 2, t + dt / 2); const d = f(u + dt * c, t + dt); u += (dt * (a + 2 * b + 2 * c + d)) / 6; t += dt; } return [u, t]; };
const length = (x, y, a, b, n = 100000) => { let s = 0; for (let i = 0; i < n; i++) { const [t, v] = [a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n]; s += hypot(x(v) - x(t), y(v) - y(t)); } return s; };
/** Shoelace area of a closed curve. */
const inside = (x, y, a, b, n = 100000) => { let s = 0; for (let i = 0; i < n; i++) { const [t, v] = [a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n]; s += x(t) * y(v) - x(v) * y(t); } return abs(s) / 2; };
const signs = (f, a, b, n = 60000) => { let c = 0; let last = f(a); for (let i = 1; i <= n; i++) { const v = f(a + ((b - a) * i) / n); if (v * last < 0) c++; if (v) last = v; } return c; };
const sum = (f, a, b) => { let s = 0; for (let k = b; k >= a; k--) s += f(k); return s; };
/** Coefficients of a power series product and of e^(c x^m), up to degree n. */
const times = (p, q) => p.map((_, k) => p.slice(0, k + 1).reduce((s, v, i) => s + v * q[k - i], 0));
const power = (c, m, n) => { const p = Array(n + 1).fill(0); let v = 1; for (let k = 0; k * m <= n; k++) { p[k * m] = v; v *= c / (k + 1); } return p; };
const factorial = (n) => (n < 2 ? 1 : n * factorial(n - 1));
const whole = (x) => { assert.ok(abs(x - Math.round(x)) < 1e-4, String(x)); return Math.round(x); };

// The lemniscate near (3, 1): y as a function of x by bisection.
const lemni = (x) => root((y) => 2 * (x * x + y * y) ** 2 - 25 * (x * x - y * y), 0.6, 1.4);
const quartic = (c) => (x) => 3 * x ** 4 - 8 * x ** 3 - 6 * x * x + 24 * x + c;
const half = (th) => 3 * sin(th) > 1 + sin(th);
const cone = (h) => (h * h * (2 - h)) / 4; // volume over that of the unit ball
const spin = (rhs) => (x) => { const g = (u) => 1 - 1 / u; const [a, b, c] = [rhs(x), rhs(g(x)), rhs(g(g(x)))]; /* f(x) + f(gx) = a, f(gx) + f(ggx) = b, f(ggx) + f(x) = c */ let v = [0, 0, 0]; for (let i = 0; i < 4000; i++) v = [v[0] + 0.3 * (a - v[0] - v[1] + c - v[2] - v[0]) , v[1] + 0.3 * (a - v[0] - v[1] + b - v[1] - v[2]), v[2] + 0.3 * (b - v[1] - v[2] + c - v[2] - v[0])]; return v[0]; };
const third = spin(atan);
const telescope = (n, from = 1) => sum((k) => sin(((2 * k - 1) * PI) / (2 * n)) / (cos(((k - 1) * PI) / (2 * n)) * cos((k * PI) / (2 * n))) ** 2, from, n - 1);
/** Best f with values ±1 on a grid of cells, integral fixed: greedy by weight. */
const greedy = (w, a, b, total, n = 40000) => { const h = (b - a) / n; const cells = Array.from({ length: n }, (_, i) => w(a + (i + 0.5) * h)).sort((p, q) => q - p); const plus = Math.round((n + total / h) / 2); return cells.reduce((s, v, i) => s + (i < plus ? v : -v) * h, 0); };
const curve = (f, h = 1e-4) => (f(h) - 2 * f(0) + f(-h)) / (h * h);
const product = (freqs) => (x) => freqs.reduce((s, k) => s * cos(k * x), 1);
const upto = (n, step = 1) => Array.from({ length: n }, (_, i) => 1 + step * i);
const first = (test) => { for (let n = 1; n < 1000; n++) if (test(n)) return n; return NaN; };
const simpson = (y, h) => { // integrate the parabola through every three points
  let s = 0; for (let i = 0; i + 2 < y.length; i += 2) { const [a, b, c] = y.slice(i, i + 3); s += area((u) => b + ((c - a) / 2) * u + ((a - 2 * b + c) / 2) * u * u, -1, 1, 2000) * h; } return s; };
const trapezoid = (f, a, b, n) => { let s = 0; for (let i = 0; i < n; i++) s += ((f(a + ((b - a) * i) / n) + f(a + ((b - a) * (i + 1)) / n)) * (b - a)) / (2 * n); return s; };

const SECOND = {
  'ka-x-limit': [() => { let d = 0; while (abs((2 + d) ** 3 - 8) < 0.1 && abs((2 - d) ** 3 - 8) < 0.1) d += 1e-6; return d; }, () => (tan(0.001) - sin(0.001)) / 1e-9, () => (1 - cos(0.004)) / (0.001 * sin(0.003)), () => sqrt(4e10 + 5e5) - 2e5,
    () => whole(root((a) => (sqrt(1 + a * 1e-7) - 1) / 1e-7 - 3, 1, 20))],
  'ka-x-lemniskat': [() => slope(lemni, 3), () => 3 - 1 / slope(lemni, 3), () => (lemni(3.001) - 2 * lemni(3) + lemni(2.999)) / 1e-6, () => most((t) => { const r2 = 12.5 * cos(2 * t); return r2 > 0 ? sqrt(r2) * sin(t) : 0; }, 0, PI / 4),
    () => whole(factorial(8) * times(power(2, 1, 8), [0, 0, 0, 1, 0, 0, 0, 0, 0])[8])],
  'ka-x-diferensial': [() => { const pair = (v) => 0.002 * ((exp(v / 0.0259) - 1) / (exp(v / 0.0259) + 1)); return slope(pair, 0); }, () => root((v) => (exp(v / 0.0259) - 1) / (exp(v / 0.0259) + 1) - 0.9, 0, 1),
    () => ((1e6 + 3) / (1e6 - 1)) ** 1e6, () => most((x) => x ** (1 / x), 1, 9), () => { const g = (y) => root((x) => x + exp(x) - y, -5, 5); return (g(1.001) - 2 * g(1) + g(0.999)) / 1e-6; }],
  'ka-x-bandul': [() => 86400 - 86400 / sqrt(1.0002), () => (most((x) => (x ** -1.5) / 4, 100, 104) * 16) / 2, () => { const x = 1e-3; return Math.round((exp(2 * x) - 1 - 2 * log(1 + x)) / x ** 2 * 10) / 10; }, () => { const par = (r) => (r * 300) / (r + 300); return (100 * slope(par, 100) * 4) / par(100); },
    () => root((t) => cos(t) - 1 + (t * t) / 2 - 0.001, 0.1, 1)],
  'ka-x-ekstrem': [() => { const p = (R) => { const q = (R * 6) / (R + 6); return ((12 * q) / (q + 3)) ** 2 / R; }; let best = 0.1; for (let R = 0.1; R < 20; R += 0.001) if (p(R) > p(best)) best = R; return best; }, () => most((R) => { const q = (R * 6) / (R + 6); return ((12 * q) / (q + 3)) ** 2 / R; }, 0.1, 20),
    () => most(cone, 0, 2), () => -slope((t) => acos((3 + 0.4 * t) / 5), 0), () => curve((t) => sqrt(25 - (3 + 0.4 * t) ** 2), 1e-3)],
  'ka-x-newton': [() => 3 - 7 / slope((x) => x ** 3, 3), () => { const f = (x) => x ** 3 - 20; let x = 3; for (let i = 0; i < 2; i++) x -= f(x) / slope(f, x, 1e-4); return x - root(f, 2, 3); }, () => { let x = 1; for (let i = 0; i < 101; i++) x = Math.round((2 * x ** 3) / (3 * x * x - 5)); return x; },
    () => { const f = (x) => 1 / (x * x) - 16; return 0.3 - f(0.3) / slope(f, 0.3); }, () => { let [x, n] = [20, 0]; for (; abs(x - root((v) => exp(v) - 1000, 0, 20)) >= 1e-6; n++) x -= (exp(x) - 1000) / exp(x); return n; }],
  'ka-x-rata': [() => root((c) => slope((x) => x ** 3, c) - 9, 0, 3), () => signs(quartic(-10), -5.03, 5), () => { let n = 0; for (let c = -20; c < 20; c += 0.05) if (signs(quartic(c + 0.025), -5.03, 5, 4000) === 4) n++; return whole(n * 0.05); },
    () => { const reach = (A) => { let best = 0; for (let t = 0; t <= 60; t += 0.01) { if (abs(A * t - 2 * A * (60 - t)) < 0.03 * A) best = (A * t * t) / 2 + A * (60 - t) ** 2; } return best; }; return root((A) => reach(A) - 1200, 0.1, 5); }, () => most((x) => log(x) / sqrt(x), 1, 60)],
  'ka-x-terpisah': [() => { const k = root((v) => follow((u) => -v * (u - 25), 90, 0.01, (_, t) => t >= 5 - 1e-9)[0] * -1 + 70, 0.001, 1); return follow((u) => -k * (u - 25), 90, 0.001, (u) => u <= 50)[1]; }, () => follow((v) => -5 / (0.001 * v), 12, 1e-6, (v) => v <= 8)[1],
    () => follow((v) => -0.01 * v * v, 20, 1e-4, (v) => v <= 10)[1], () => { let [v, s] = [20, 0]; while (v > 10) { s += v * 1e-4; v -= 0.01 * v * v * 1e-4; } return s; }, () => follow((y) => 1 + y * y, 1, 1e-5, (y) => y > 1e4)[1]],
  'ka-x-integral': [() => sum((k) => 1e5 / (1e10 + k * k), 1, 1e5), () => area((x) => 1 / (1 + sqrt(x)), 0, 4), () => slope((x) => area(log, x, x * x, 20000), 2, 1e-3), () => area((x) => x * sin(x) ** 2, 0, PI), () => { let m = 0; for (let i = 0; i < 60; i++) m = area((x) => x * x + m / 2, 0, 1, 2000); return 1 + m / 2; }],
  'ka-x-pakai': [() => area((x) => PI * ((2 * x) ** 2 - x ** 4), 0, 2), () => area((y) => PI * (y - (y / 2) ** 2), 0, 4), () => sqrt(area((t) => max(0, 10 * sin(t)) ** 2, 0, 2 * PI) / (2 * PI)), () => sqrt(area((t) => (t < 0.3 ? 2 + 10 * t : 5 - ((t - 0.3) * 3) / 0.7) ** 2, 0, 1)),
    () => { let [w, y] = [0, 0]; for (; y < 10 - 1e-9; y += 0.001) w += 9.8 * (20 - 0.8 * y + 2 * (10 - y)) * 0.001; return w; }],
  'ka-x-numerik': [() => simpson([0, 3, 5, 4, 2], 2), () => sum((k) => [0, 3, 5, 4, 2][k] + [0, 3, 5, 4, 2][k + 1], 0, 3), () => trapezoid((x) => x * x, 0, 1, 5) - area((x) => x * x, 0, 1), () => first((n) => (most((x) => 1 / x ** 2, 1, 3) * 8) / (12 * n * n) <= 1e-4), () => simpson([0, 1 / 16, 1], 0.5) - area((x) => x ** 4, 0, 1)],
  'ka-x-teknik': [() => area((x) => x * x * exp(-x), 0, 1), () => area((x) => 1 / ((x + 1) * (x * x + 1)), 0, 1), () => area((x) => sin(x) ** 4 * cos(x) ** 2, 0, PI / 2), () => area((x) => log(x) ** 2, 1, Math.E), () => area((x) => x * x * sqrt(4 - x * x), 0, 2)],
  'ka-x-polar': [() => length((t) => cos(t) ** 3, (t) => sin(t) ** 3, 0, 2 * PI), () => inside((t) => cos(t) ** 3, (t) => sin(t) ** 3, 0, 2 * PI), () => { let n = 0; const h = 0.004; for (let x = -3 + h / 2; x < 3; x += h) for (let y = -0.5 + h / 2; y < 3.5; y += h) { const [r, th] = [hypot(x, y), Math.atan2(y, x)]; if (half(th) && r < 3 * sin(th) && r > 1 + sin(th)) n++; } return n * h * h; },
    () => length((t) => exp(t / 2) * cos(t), (t) => exp(t / 2) * sin(t), 0, 2 * PI), () => { const r = (t) => 1 + cos(t); const all = inside((t) => r(t) * cos(t), (t) => r(t) * sin(t), 0, 2 * PI); return (100 * inside((t) => r(t) * cos(t), (t) => r(t) * sin(t), -PI / 2, PI / 2)) / all; }],
  'ka-x-takwajar': [() => cos(0.001) ** 1e6, () => area((x) => x * x * exp(-2 * x), 0, 30), () => area((u) => { const x = u / (1 - u); return 1 / (x * x + 4 * x + 8) / (1 - u) ** 2; }, 0, 1), () => area((t) => (10 * exp(-t / 0.002)) ** 2 / 50, 0, 0.04), () => root((B) => area((u) => u, 0, 1 / B, 2000) - 1e-4, 1000, 1)],
  'ka-x-deret': [() => sum((k) => 1 / (k * (k + 2)), 1, 1e5), () => sum((k) => (k + 1) / 4 ** k, 0, 60), () => whole(720 * power(-1, 2, 6)[6]), () => { const a = (k) => { let v = 1; for (let i = 1; i <= k; i++) v *= (i * i) / ((2 * i - 1) * 2 * i); return v; }; return a(400) / a(401); }, () => area((x) => sin(x) / x, 0, 1)],
  'ka-x-log-lingkaran': [() => area((x) => log(1 + x) / (1 + x * x), 0, 1), () => area((x) => atan(x) / (1 + x), 0, 1), () => area((x) => log(1 + sqrt(3) * x) / (1 + x * x), 0, sqrt(3)), () => area((x) => log(sin(x)), 0, PI / 2)],
  'ka-x-bangbang': [() => greedy((x) => 1 / x, 1, 3, 0), () => greedy((x) => 1 / x, 1, 5, 0), () => greedy((x) => 1 / x, 1, 3, 1), () => greedy((x) => x, 1, 3, 0)],
  'ka-x-tiga-putaran': [() => third(2), () => third(-1), () => area(third, 0, 1, 400), () => spin((x) => 1 + x)(2)],
  'ka-x-teleskop': [() => telescope(2), () => telescope(10), () => telescope(2000) / 2000 ** 3, () => (100 * telescope(2000, 1999)) / telescope(2000)],
  'ka-x-kosinus-kali': [() => whole(curve(product(upto(3)))), () => first((n) => curve(product(upto(n)), 1e-5) < -2023), () => first((n) => curve(product(upto(n, 2)), 1e-5) < -2023), () => product(upto(18))(0.01)],
  'ka-x-kebalikan': [() => area((x) => exp(x - 0.5), 0, 1), () => { const f = (x) => (1 + x) / (2 - x); assert.ok(abs(f(0.3) * f(0.7) - 1) < 1e-12); return area(f, 0, 1); }, () => area((x) => (x < 0.5 ? 4 : 1 / 4), 0, 1), () => -most((u) => -(u + 9 / u) / 2, 0.1, 20)],
};
checkExams({ lessons: MATH_LESSONS, topics: CALCULUS_EXAM_TOPICS, second: SECOND });

const AGAIN = {
  'limit-trigono': ({ a, b, c }) => (1 - cos(a * 1e-3)) / (c * 1e-3 * sin(b * 1e-3)),
  'kemiringan-implisit': ({ a, b, c, x, y }) => { const F = (u, v) => a * u * u + b * u * v + c * v * v - (a * x * x + b * x * y + c * y * y); const near = (u) => { let v = y; for (let i = 0; i < 50; i++) v -= F(u, v) / slope((w) => F(u, w), v); return v; }; return (near(x + 1e-4) - near(x - 1e-4)) / 2e-4; },
  'pangkat-bergerak': ({ a, b, x }) => slope((u) => u ** (a * u + b), x),
  'orde-dua': ({ a, b }) => { const g = (x) => (exp(a * x) - 1 - a * log(1 + x)) / (1 - cos(b * x)); return (g(1e-3) + g(-1e-3)) / 2; },
  'kotak-terbuka': ({ a, b }) => most((x) => x * (a - 2 * x) * (b - 2 * x), 0, a / 2),
  'dua-langkah-newton': ({ p, q, x0 }) => { const f = (x) => x ** 3 + p * x - q; let x = x0; for (let i = 0; i < 2; i++) x -= f(x) / slope(f, x, 1e-4); return x; },
  'selang-tiga-akar': ({ u, v }) => { const g = (x) => 2 * x ** 3 - 3 * (u + v) * x * x + 6 * u * v * x; return whole(most(g, u - 0.4, u + 0.4) + most((x) => -g(x), v - 0.4, v + 0.4)); },
  pendinginan: ({ air, hot, mid, end, min: m }) => { const k = root((v) => mid - follow((T) => -v * (T - air), hot, m / 100, (_, t) => t >= m - 1e-9)[0], 1e-4, 5); return follow((T) => -k * (T - air), hot, 0.002, (T) => T <= end)[1]; },
  'substitusi-akar': ({ a, b, c }) => area((x) => x * sqrt(a + c * x * x), 0, b, 5000),
  'rms-trapesium': ({ a, b, d }) => sqrt(area((t) => (t < d / 100 ? a + ((b - a) * t * 100) / d : 0) ** 2, 0, 1, 20000)),
  'simpson-data': ({ h, y }) => simpson(y, h),
  'pecahan-parsial': ({ p, q, a, b, lo, hi }) => area((x) => (p * x + q) / (x * x + (b - a) * x - a * b), lo, hi, 5000),
  'luas-polar': ({ a, b, n }) => inside((t) => (a + b * cos(n * t)) * cos(t), (t) => (a + b * cos(n * t)) * sin(t), 0, 2 * PI, 20000),
  'ekor-teredam': ({ a, w, A, B }) => area((t) => exp(-a * t) * (A * cos(w * t) + B * sin(w * t)), 0, 40, 100000),
  'deret-berbobot': ({ p, q, m }) => sum((k) => (p * k + q) / m ** k, 1, 80),
};
test('calculus practice answers agree with a second calculation', () => checkProblems({ lessons: MATH_LESSONS, problems: CALCULUS_PROBLEMS, again: AGAIN }));

test('numbers in the calculus worked examples', () => {
  const close = (a, b, tol = 0.006) => assert.ok(abs(a - b) <= abs(b) * tol, `${a} is not ${b}`);
  close((1 - cos(0.003)) / (0.001 * tan(0.002)), 9 / 4); close(most((x) => -(x ** x), 0.01, 1), -0.692);
  close(-most((t) => -(3 / sin(t) + 2 / cos(t)), 0.1, 1.4), 7.02); close(-most((r) => -(2 * PI * r * r + 2000 / r), 1, 20), 554);
  close(follow((h) => -sqrt(19.6 * max(h, 0)) / 1000, 1, 0.01, (h) => h <= 1e-6)[1], 452); // the tank empties
  close(follow((v) => 9.8 * (1 - (v / 55) ** 2), 0, 1e-3, (v) => v >= 49.5)[1], 8.3); // the skydiver
  close(root((v) => 1e-14 * (exp(v / 0.0259) - 1) - (5 - v) / 1000, 0.5, 0.9), 0.69382, 1e-5); // the diode
  close(area((x) => (x * sin(x)) / (1 + cos(x) ** 2), 0, PI), PI ** 2 / 4); close(area((x) => (5 * x + 1) / (x * x + x - 2), 2, 3), 2.056);
  close(area((x) => (x ** 4 * (1 - x) ** 4) / (1 + x * x), 0, 1), 22 / 7 - PI); close(area((x) => sin(x) ** 5, 0, PI / 2), 8 / 15);
  const roll = [(t) => t - sin(t), (t) => 1 - cos(t)]; close(length(...roll, 0, 2 * PI), 8); close(area((t) => roll[1](t) ** 2, 0, 2 * PI), 3 * PI);
  const heart = (t) => 1 + cos(t); close(length((t) => heart(t) * cos(t), (t) => heart(t) * sin(t), 0, 2 * PI), 8);
  close(area((t) => exp(-0.3 * t) * sin(2 * t), 0, 80), 2 / 4.09); close(area((x) => exp(-x * x), 0, 1), 0.7468, 1e-4);
  close(exp(-2) * 3, (1 - 2 / 1e6) ** 1e6 * 3); close(sum((k) => k * k / 2 ** k, 1, 80), 6); close(sum((k) => 1 / (1e5 + k), 1, 1e5), log(2));
  { let [s, up, down] = [0, 1, 2]; for (let i = 0; i < 1e5; i++) { s += 1 / up - 1 / down - 1 / (down + 2); up += 2; down += 4; } close(s, log(2) / 2); } // the reordered series
});
