// The complex variables lessons of the mathematics track: every exam and practice answer is worked out again, mostly by adding
// up f(z) dz over small steps, by walking round a curve and counting turns, or by finding all roots of a polynomial numerically.
import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPLEX_EXAM_TOPICS } from '../src/data/math/exams-vk.js';
import { MATH_LESSONS } from '../src/data/math/lessons.js';
import { COMPLEX_PROBLEMS } from '../src/data/math/problems-vk.js';
import { checkExams, checkProblems } from './track.js';

const { PI, abs, atan2, cos, exp, hypot, log, max, min, round, sin, sqrt } = Math;
const D = PI / 180;

// Complex numbers as [re, im].
const add = (...zs) => zs.reduce(([a, b], [c, d]) => [a + c, b + d]);
const sub = ([a, b], [c, d]) => [a - c, b - d];
const mul = (...zs) => zs.reduce(([a, b], [c, d]) => [a * c - b * d, a * d + b * c]);
const div = ([a, b], [c, d]) => { const m = c * c + d * d; return [(a * c + b * d) / m, (b * c - a * d) / m]; };
const times = (k, [a, b]) => [k * a, k * b];
const ex = ([a, b]) => [exp(a) * cos(b), exp(a) * sin(b)];
const pow = (z, n) => { let w = [1, 0]; for (let i = 0; i < n; i++) w = mul(w, z); return w; };
const turn = (t, r = 1) => [r * cos(t), r * sin(t)];
const poly = (z, c) => c.reduceRight((s, a) => add(mul(s, z), typeof a === 'number' ? [a, 0] : a), [0, 0]); // c[0] + c[1] z + ...

const range = (n) => Array.from({ length: n }, (_, i) => i);
const total = (xs) => xs.reduce((a, b) => a + b, 0);
const area = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
const mean = (f, n = 720) => total(range(n).map((i) => f((2 * PI * (i + 0.5)) / n))) / n;
/** (1/2πi) ∮ f dz over the circle |z - c| = r. */
const loop = (f, r, c = [0, 0], n = 4000) => { let s = [0, 0]; for (let i = 0; i < n; i++) { const e = turn((2 * PI * (i + 0.5)) / n, r); s = add(s, mul(f(add(c, e)), e)); } return times(1 / n, s)[0]; };
/** How often a closed curve w(t), 0 to 1, goes round 0. */
const turns = (w, n = 20000) => { let s = 0; let old = w(0); for (let i = 1; i <= n; i++) { const now = w(i / n); const q = div(now, old); s += atan2(q[1], q[0]); old = now; } return round(s / (2 * PI)); };
const inside = (c, r) => turns((t) => poly(turn(2 * PI * t, r), c));
/** All roots of c[0] + c[1] z + ... by Durand-Kerner. */
const roots = (c) => {
  const n = c.length - 1; const lead = c[n]; const p = c.map((a) => div(typeof a === 'number' ? [a, 0] : a, typeof lead === 'number' ? [lead, 0] : lead)); let z = range(n).map((i) => pow([0.4, 0.9], i));
  for (let k = 0; k < 2000; k++) z = z.map((a, i) => sub(a, div(poly(a, p), z.reduce((s, b, j) => (i === j ? s : mul(s, sub(a, b))), [1, 0]))));
  return z;
};
const degree = ([a, b]) => atan2(b, a) / D;
const root = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
const near = (x, want) => { assert.ok(abs(x - want) < 1e-6, `${x} ${want}`); return want; };
const whole = (x) => near(x, round(x));
/** Potential in the unit disc from edge values, through its Fourier coefficients. */
const disc = (edge, r, at, terms = 200) => { const n = 7200; const e = range(n).map((i) => edge((2 * PI * (i + 0.5)) / n)); let s = total(e) / n; for (let k = 1; k <= terms; k++) { let [a, b] = [0, 0]; e.forEach((v, i) => { const t = (2 * PI * (i + 0.5) * k) / n; a += v * cos(t); b += v * sin(t); }); const part = (2 / n) * r ** k * (a * cos(k * at) + b * sin(k * at)); s += part; if (r ** k < 1e-9) break; } return s; };
const arc = (t) => (t < PI / 4 || t > (7 * PI) / 4 ? 10 : 0);
/** Conductors in the plane: line charges ±q at height ±c, potential difference between two points of the imaginary axis. */
const charge = (a, h) => { const c = root((u) => (h + a - u) / (h + a + u) - (u - h + a) / (u + h - a), 1e-9, h); const V = area((y) => 1 / (c - y) + 1 / (c + y), 0, h - a, 20000); return (2 * PI * 8.854e-12) / V; };
/** Taylor coefficients of 1/(c0 + c1 z + z²). */
const inverse = (c0, c1, n) => { const a = [1 / c0]; for (let k = 1; k <= n; k++) a.push((-c1 * a[k - 1] - (a[k - 2] ?? 0)) / c0); return a; };
/** Radius from three neighbours: a_n² - a_(n-1) a_(n+1) shrinks by exactly R² per step for a pair of poles. */
const radius = (a, n = 12) => { const w = (k) => a[k] ** 2 - a[k - 1] * a[k + 1]; return sqrt(w(n) / w(n + 1)); };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/** Half line integral of f with x = e^u, for algebraic singularities at both ends. */
const wide = (f, u = 60, n = 60000) => area((t) => f(exp(t)) * exp(t), -u, u, n);
/** Slowly swinging integrals: average of the partial integrals over half periods (Euler's trick). */
const swing = (f, half, count = 40) => { const at = typeof half === 'function' ? half : (k) => k * half; let s = 0; let sums = range(count).map((k) => (s += area(f, at(k), at(k + 1), 2000))); while (sums.length > 1) sums = sums.slice(1).map((v, i) => (v + sums[i]) / 2); return sums[0]; };
const P7 = [2, 0, 0, -9, 0, 0, 0, 1]; const Q4 = [5, 8, 3, 2, 1];
const two = (z) => div(add(times(2, z), [5, 0]), poly(z, [-2, 1, 1]));
const fn = (n) => range(n).map((k) => n - k);
const critical = (p) => { const n = p.length - 1; return roots(p.map((a, k) => (typeof a === 'number' ? a * (2 * k - n) : times(2 * k - n, a)))); }; // zeros of 2z p' - n p
const upper = (zs) => Math.min(...zs.map(degree).filter((d) => d > 1e-3 && d < 179.9));
/** Forward transform of f at s, to check an inverse. */
const forward = (f, s) => area((t) => f(t) * exp(-s * t), 0, 40, 100000);

const SECOND = {
  'vk-x-bidang': [
    () => whole(range(11).reduce((q, k) => q * hypot(...sub([1, 0], turn(((k + 1) * PI) / 6))), 1)), () => whole(total(range(11).map((k) => hypot(...sub([1, 0], turn(((k + 1) * PI) / 6))) ** 2))),
    () => pow([sqrt(3), 1], 7)[0], () => hypot(...ex(mul([0, 1], [log(hypot(1, 1)), atan2(1, 1)]))), () => range(6).reduce((q, k) => q * sin(((k + 1) * PI) / 7), 1),
    () => { let [s, old] = [0, 2.9]; for (const now of [-3, -2.6]) { s += atan2(sin(now - old), cos(now - old)); old = now; } return s; },
  ],
  'vk-x-turunan': [
    () => whole(root((a) => { const u = (x, y) => exp(a * x) * cos(3 * y); const h = 3e-4; return u(h, 0) + u(-h, 0) + u(0, h) + u(0, -h) - 4; }, 1, 5)),
    () => area((y) => 3 * exp(3) * cos(3 * y), 0, PI / 6), () => { const h = 1e-5; const f = (x, y) => ex([3 * x, 3 * y]); const c = log(2) / 3; const [a, b, o] = [f(c + h, 0), f(c, h), f(c, 0)]; const [p, q] = [sub(a, o), sub(b, o)]; return (p[0] * q[1] - p[1] * q[0]) / h ** 2; },
    () => whole(root((c) => { const u = (x, y) => 6 * x * x * y + c * y ** 3; return u(1.5, 1) + u(-0.5, 1) + u(0.5, 2) + u(0.5, 0) - 4 * u(0.5, 1); }, -9, 9)),
    () => whole(area((x) => -6 * x * x, 0, 1) + area((y) => 12 * y, 0, 2)),
  ],
  'vk-x-cauchy': [
    () => { let s = 0; const n = 4000; for (let i = 0; i < n; i++) { const t = (2 * PI * (i + 0.5)) / n; s += (mul([3 * cos(t), -2 * sin(t)], [-3 * sin(t), 2 * cos(t)])[1] * 2 * PI) / n; } return s; },
    () => whole(loop(two, 3)), () => loop(two, 1, [1, 0]), () => swing((x) => cos(3 * x * x), (k) => sqrt((k * PI) / 3)),
    () => area((x) => exp(-x * x) * cos(3 * x), -12, 12), () => 6 * PI * max(...range(1801).map((i) => 1 / hypot(...add(pow(turn((i * PI) / 1800, 6), 2), [4, 0])))),
  ],
  'vk-x-rumus': [
    () => loop((z) => div(ex(z), pow(sub(z, [1, 0]), 2)), 2), () => mean((t) => log(hypot(3 * cos(t) - 5, 3 * sin(t)))), () => mean((t) => exp(2 * cos(t))), () => { const c = 20 / 4 ** 3; return total([c, c, c, c, c, c]); },
    () => range(60).find((n) => n && abs(total(range(n).map((k) => div([1, 0], sub([1, 0], turn((2 * PI * k) / n, 0.5)))[0])) / n - 1) < 1e-6), () => whole(max(...range(7201).map((i) => hypot(...poly(turn((i * PI) / 3600), [1, 3, 1]))))),
  ],
  'vk-x-harmonik': [
    () => wide((s) => (60 * 6) / (PI * ((8 + s) ** 2 + 36))), () => { const u = (x, y) => (120 / PI) * atan2(y, x); const h = 1e-5; return hypot(u(3 + h, 1) - u(3 - h, 1), u(3, 1 + h) - u(3, 1 - h)) / (2 * h); },
    () => disc(arc, 0, 0), () => disc(arc, 0.5, 0), () => disc(arc, 0.5, PI), () => { const spike = (t) => (t < 0.002 || t > 2 * PI - 0.002 ? 1 : 0); return whole(round((2 * disc(spike, 0.5, 0, 60)) / disc(spike, 0, 0) * 1e3) / 1e3); },
  ],
  'vk-x-deret': [
    () => radius(inverse(18, 6, 14)), () => { const t = [1]; for (let n = 1; n < 40; n++) { let s = 0; for (let k = 0; k < n; k++) s += t[k] * t[n - 1 - k]; t.push(-s / (2 * n + 1)); } return sqrt(abs(t[30] / t[31])); },
    () => whole(loop((z) => mul(pow(z, 3), div([1, 0], poly(z, [3, -4, 1]))), 5)), () => loop((z) => div([1, 0], mul(pow(z, 3), poly(z, [3, -4, 1]))), 2),
    () => loop((z) => mul(pow(z, 3), ex(div([2, 0], z))), 1), () => { const size = (e) => hypot(...div(sub(sub(ex([0, e]), [1, 0]), [0, e]), pow([0, e], 7))); return round(log(size(0.01) / size(0.02)) / log(2)); },
  ],
  'vk-x-residu': [
    () => 2 * PI * mean((t) => 1 / (13 + 5 * cos(t))), () => 2 * wide((x) => 1 / (x * x + 4) ** 2), () => wide((x) => 1 / (1 + x ** 6)), () => 2 * wide((x) => (x * x) / ((x * x + 1) * (x * x + 9))),
    () => loop((z) => { const s = times(0.5, mul([0, -1], sub(ex(mul([0, 1], z)), ex(mul([0, -1], z))))); return div([1, 0], mul(z, z, s)); }, 1), () => mean((t) => cos(t) ** 8),
  ],
  'vk-x-jordan': [
    () => 2 * swing((x) => cos(2 * x) / (x * x + 9), PI / 2), () => 2 * swing((x) => (x * sin(x)) / (x * x + 4), PI),
    () => { const X = 300 * PI; return 2 * (area((x) => (sin(3 * x) / x) ** 2, 0, X, 400000) + 1 / (2 * X)); }, () => wide((x) => 1 / (x ** (1 / 3) * (1 + x))),
    () => { const g = (t) => (t < 0 ? exp(3 * t) / 5 : exp(-2 * t) / 5); for (const w of [0, 0.7, 3]) { const H = div([1, 0], mul([2, w], [3, -w])); const re = area((t) => g(t) * cos(w * t), -15, 0, 60000) + area((t) => g(t) * cos(w * t), 0, 20, 60000); assert.ok(abs(re - H[0]) < 1e-5); } return g(-0.5); },
    () => { const e = (x) => cos(x) / (1 - x * x); const pair = area((d) => e(1 - d) + e(1 + d), 0, 1); return 2 * (pair + swing((x) => e(x + 2), PI)); },
  ],
  'vk-x-konformal': [
    () => charge(2, 6), () => { const c = sqrt(32); return (PI * 8.854e-12) / log((c + 4) / (c - 4)); }, () => { const E = (d) => { const u = (x, y) => { const t = atan2(y, x); return hypot(x, y) ** 1.5 * sin(1.5 * t); }; const h = d * 1e-4; const [x, y] = turn(PI / 3, d); return hypot(u(x + h, y) - u(x - h, y), u(x, y + h) - u(x, y - h)) / (2 * h); }; return E(0.25) / E(1); },
    () => { const w = (t) => add(turn(t, 3), div([1, 0], turn(t, 3))); let s = 0; const n = 20000; for (let i = 0; i < n; i++) { const [a, b] = [w((2 * PI * i) / n), w((2 * PI * (i + 1)) / n)]; s += (a[0] * b[1] - a[1] * b[0]) / 2; } return s; },
    () => area((x) => (100 * 2) / (PI * (x * x + 4)), -1, 1), () => { const z = turn(2 * PI * 9 / 48); return div(sub(z, [1, 0]), add(z, [1, 0]))[1]; },
  ],
  'vk-x-argumen': [
    () => inside(P7, 1), () => roots(P7).filter((z) => hypot(...z) > 1 && hypot(...z) < 2).length, () => roots(Q4).filter((z) => z[0] > 0).length,
    () => { const R = 1 + max(...Q4.slice(0, 4)); assert.equal(inside(Q4, R), 4); return R; },
    () => { const f = (t) => (2 * t - 1) * exp(-t) + exp(-2 * t); for (const s of [0.5, 1, 3]) assert.ok(abs(forward(f, s) - (s + 3) / ((s + 1) ** 2 * (s + 2))) < 1e-5); return f(1); },
    () => { const k = 1 / wide((t) => exp(-t) / sqrt(t)); for (const s of [0.5, 4]) assert.ok(abs(wide((t) => (k * exp(-s * t)) / sqrt(t)) - 1 / sqrt(s)) < 1e-5); return k / sqrt(0.25); },
  ],
  'vk-o-cakram': [
    () => whole(hypot(...roots(fn(2))[0])), () => hypot(...roots(fn(3))[0]), () => { const re = (z) => 6 - total(range(6).map((k) => pow(z, k + 1)[0])); return whole(min(...range(101).flatMap((i) => range(360).map((k) => re(turn(k * D, i / 100)))))); },
    () => 49 - inside(fn(50), 1.0000001), () => min(...roots(fn(4)).map((z) => hypot(...z))),
  ],
  'vk-o-hasil-kali': [
    () => whole(range(7).reduce((q, b) => mul(q, add([1, 0], turn((2 * PI * (b + 1)) / 7))), [1, 0])[0]), () => whole(range(15).reduce((q, b) => mul(q, add([1, 0], turn((2 * PI * 6 * (b + 1)) / 15))), [1, 0])[0]), () => total(range(15).map((a) => gcd(a + 1, 15))),
    () => { let s = 0; const size = range(2015).map((k) => log(hypot(1 + cos((2 * PI * k) / 2015), sin((2 * PI * k) / 2015))) / log(2)); for (let a = 1; a <= 2015; a++) for (let b = 1; b <= 2015; b++) s += size[(a * b) % 2015]; return whole(s); },
    () => whole(range(8).reduce((q, b) => mul(q, add([1, 0], turn((2 * PI * (b + 1)) / 8))), [1, 0])[0]), () => whole(range(7).reduce((q, b) => mul(q, add([2, 0], turn((2 * PI * (b + 1)) / 7))), [1, 0])[0]),
  ],
  'vk-o-lingkaran': [
    () => min(...range(3600).map((k) => { const z = turn(k * D / 10, 2); return div(z, sub(z, [1, 0]))[0]; })), () => whole(upper(critical([-1, 0, 0, 0, 1]))), () => whole(upper(critical([[0, 1], [-1, -1], 1]))), () => upper(critical([1, -1, -1, 1])),
    () => { const p = range(9).reduce((c, k) => { const a = turn(0.3 + k * 0.6 + 0.1 * sin(k)); return range(c.length + 1).map((i) => sub(c[i - 1] ?? [0, 0], mul(a, c[i] ?? [0, 0]))); }, [[1, 0]]); return critical(p).filter((z) => abs(hypot(...z) - 1) < 1e-6).length; },
  ],
};
checkExams({ lessons: MATH_LESSONS, topics: COMPLEX_EXAM_TOPICS, second: SECOND });

const AGAIN = {
  'vk-l-pangkat': ({ a, b, n }) => pow([a, b], n)[0],
  'vk-l-pasangan': ({ a, b, c, p, q }) => { const [ux, uy] = [(x, y) => 2 * a * x + b * y + c, (x, y) => -2 * a * y + b * x]; return round(1e6 * (area((s) => -uy(s, 0), 0, p, 400) + area((s) => ux(p, s), 0, q, 400))) / 1e6; },
  'vk-l-kontur': ({ A, B, p, q }) => loop((z) => div(add(times(A, z), [B, 0]), mul(sub(z, [p, 0]), sub(z, [q, 0]))), 4, [0, 0], 1000),
  'vk-l-orde': ({ k, n }) => loop((z) => div(ex(times(k, z)), pow(z, n)), 1, [0, 0], 400),
  'vk-l-cakram': ({ a, b, c, m, r }) => mean((t) => ((a + b * cos(t) + c * cos(m * t)) * (1 - r * r)) / (1 - 2 * r * cos(t) + r * r)),
  'vk-l-jari': ({ p, q, c }) => radius(inverse((c - p) ** 2 + q * q, 2 * (c - p), 6), 3),
  'vk-l-putaran': ({ a, b }) => 2 * PI * mean((t) => 1 / (a + b * cos(t))),
  'vk-l-fourier': ({ w, b }) => 2 * swing((x) => cos(w * x) / (x * x + b * b), PI / w, 30),
  'vk-l-kawat': ({ a, h }) => charge(a, h),
  'vk-l-hitung': ({ n, m, a, b }) => { const c = Array(n + 1).fill(0); c[0] = b; c[m] = -a; c[n] = 1; return inside(c, 1); },
};
test('complex variables practice answers agree with a second calculation', () => checkProblems({ lessons: MATH_LESSONS, problems: COMPLEX_PROBLEMS, again: AGAIN }));

test('numbers quoted in the complex variables lessons', () => {
  const close = (x, want, tol = 2e-3) => assert.ok(abs(x - want) <= tol * abs(want), `${x} ${want}`);
  close(hypot(...ex(times(PI / 2, [-1, 0]))), 0.2079); close(swing((x) => cos(x * x), (k) => sqrt(k * PI)), 0.6267); // i^i, Fresnel
  close((100 / PI) * atan2(4, 3), 29.5, 3e-3); close(disc((t) => (t < PI ? 1 : 0), 0.5, PI / 2), 0.795); // plates, half a disc
  close(wide((x) => 1 / (1 + x ** 4)) * 2, 2.221); close(sqrt(mean((t) => cos(t) ** 4)), 0.612); close(2 * PI * mean((t) => 1 / (5 + 4 * cos(t))), (2 * PI) / 3);
  close(2 * swing((x) => (x ? sin(x) / x : 1), PI), PI); close(2 * swing((x) => cos(3 * x) / (x * x + 4), PI / 6), PI / (2 * exp(6)), 1e-3);
  close(charge(1, 10) * 1e12, 18.6); assert.equal(roots([8, 2, 1, 1]).filter((z) => z[0] > 0).length, 2);
  assert.deepEqual([inside([2, 6, 0, 0, 0, 1], 1), inside([2, 6, 0, 0, 0, 1], 2), inside([1, -5, 0, 0, 1], 1)], [1, 5, 1]);
  close(hypot(...roots([1, -1, -1]).sort((a, b) => hypot(...a) - hypot(...b))[0]), 0.618); close(radius(inverse(25, -6, 14)), 5);
});
