// The signals track: lessons are complete, graphs and programs exist and run, and every exam and
// practice answer is worked out again by simulation, brute-force sums or numerical integration.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import katex from 'katex';
import { SIGNAL_LESSONS } from '../src/data/signals/lessons.js';
import { SIGNAL_PROBLEMS } from '../src/data/signals/problems.js';
import { SIGNAL_EXAM_TOPICS } from '../src/data/signals/exams.js';
import { GRAPHS } from '../src/data/signals/graphs.js';
import { DIAGRAMS } from '../src/data/signals/diagrams.js';
import { DIAGRAMS as CHIP_DIAGRAMS } from '../src/data/chips/diagrams.js';
import { EXAMS } from '../src/data/circuits/exams.js';
import { flatten } from '../src/data/blocks.js';
import { SIGNALS } from '../src/lib/levels.js';
import { checkAnswer, parseSI, showAnswer } from '../src/lib/si.js';
import en from '../src/lib/locales/en.js';

const DSP = new URL('../dsp/', import.meta.url).pathname;
const { PI, abs, cos, exp, hypot, max, sin, sqrt } = Math;
const EXAM_LIST = SIGNAL_EXAM_TOPICS.flatMap((g) => g.items);

function* strings(v) {
  if (typeof v === 'string') yield v;
  else if (v && typeof v === 'object') for (const x of Object.values(v)) yield* strings(x);
}
const tex = (s) => katex.renderToString(s, { throwOnError: true, strict: 'ignore' });
const checkText = (s, where) => {
  const text = s.replace(/‹[^›]*›/g, '');
  assert.doesNotMatch(text, /¦|\\`|[‹›]/, `${where}: ${s}`);
  assert.equal((text.match(/\$/g) || []).length % 2, 0, `${where}: odd $ in ${s}`);
  assert.equal((text.match(/\*\*/g) || []).length % 2, 0, `${where}: odd ** in ${s}`);
  for (const m of text.matchAll(/\$([^$]+)\$/g)) { try { tex(m[1]); } catch (e) { assert.fail(`${where}: ${m[1]}: ${e.message}`); } }
};
const pairs = function* walk(v) {
  if (v && typeof v === 'object') { if ('id' in v && 'en' in v) yield v; for (const x of Object.values(v)) yield* walk(x); }
};

test('signal lessons are complete and bilingual', () => {
  assert.equal(new Set(SIGNAL_LESSONS.map((l) => l.id)).size, SIGNAL_LESSONS.length);
  assert.deepEqual([...new Set(SIGNAL_LESSONS.map((l) => l.level))], SIGNALS);
  for (const l of SIGNAL_LESSONS) {
    const all = flatten(l.blocks);
    const count = (k) => l.blocks.filter((b) => b.kind === k).length;
    assert.ok(count('proof') >= 2 && count('example') >= 2 && count('challenge') >= 3, `${l.id}: ${count('proof')} proofs, ${count('example')} examples, ${count('challenge')} challenges`);
    assert.ok(l.blocks.filter((b) => b.type === 'h').length >= 2, `${l.id}: too few sections`);
    assert.ok(l.quiz.length >= 6, `${l.id}: too few questions`);
    assert.ok(EXAM_LIST.some((x) => x.lesson === l.id), `${l.id}: no exam problem`);
    assert.ok(SIGNAL_PROBLEMS.some((x) => x.lesson === l.id), `${l.id}: no practice`);
    for (const b of all) {
      if (b.type === 'code') { assert.ok(existsSync(DSP + b.file), b.file); continue; }
      if (b.type === 'run') { assert.ok(existsSync(`${DSP}out/${b.name}.txt`), b.name); continue; }
      if (b.type === 'snip') continue;
      if (b.type === 'math') { b.lines.forEach((x) => { try { tex(x); } catch (e) { assert.fail(`${l.id}: ${x}: ${e.message}`); } }); continue; }
      if (b.type === 'table') b.rows.forEach((r) => assert.equal(r.length, b.head.length, `${l.id}: ragged table: ${JSON.stringify(r)}`));
      if (b.type === 'graph') assert.ok(GRAPHS[b.name], `${l.id}: ${b.name}`);
      if (b.type === 'diagram') assert.ok(DIAGRAMS[b.name], `${l.id}: ${b.name}`);
      const { blocks, ...own } = b;
      for (const s of strings(own)) checkText(s, l.id);
      if (['p', 'note'].includes(b.type)) assert.ok(b.text.id !== b.text.en || !/[a-z]{4}/.test(b.text.en.replace(/\$[^$]*\$/g, '')), `${l.id}: not translated: ${b.text.en}`);
    }
    for (const q of l.quiz) {
      for (const s of strings(q)) checkText(s, l.id);
      assert.equal(new Set(q.options.map((o) => o.en ?? o)).size, 4, `${l.id}: ${q.q.en}`);
    }
  }
});

test('every graph and diagram is used, and every graph draws over its whole slider', () => {
  const used = new Set(SIGNAL_LESSONS.flatMap((l) => flatten(l.blocks)).filter((b) => b.name).map((b) => b.name));
  for (const k of [...Object.keys(GRAPHS), ...Object.keys(DIAGRAMS)]) assert.ok(used.has(k), k);
  for (const k of Object.keys(DIAGRAMS)) assert.ok(!CHIP_DIAGRAMS[k], k);
  for (const [k, g] of Object.entries(GRAPHS)) {
    for (let v = g.param.min; v <= g.param.max + 1e-9; v += g.param.step) {
      for (const p of g.make(Number(v.toFixed(6)))) for (const s of p.series) {
        assert.equal(s.y.length, p.x.length, k);
        assert.ok(s.y.every((y) => y === null || Number.isFinite(y)) && s.y.some((y) => y !== null), `${k} at ${v}`);
      }
    }
  }
});

test('the Python programs print what the lessons show', () => {
  for (const name of new Set(SIGNAL_LESSONS.flatMap((l) => flatten(l.blocks)).filter((b) => b.type === 'run').map((b) => b.name))) {
    const run = spawnSync('python3', [`${DSP}${name}.py`], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    assert.equal(run.stdout, readFileSync(`${DSP}out/${name}.txt`, 'utf8'), name);
  }
});

// Numerical tools. Complex numbers are [re, im].
const area = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
const dtft = (h, w) => h.reduce(([re, im], v, n) => [re + v * cos(w * n), im - v * sin(w * n)], [0, 0]);
const gain = (h, w) => hypot(...dtft(h, w));
/** Output of a difference equation, y[n] = Σ b x[n-k] − Σ a y[n-k], with past outputs y[-1], y[-2]... */
const filter = (b, a, x, past = []) => { const y = []; for (let n = 0; n < x.length; n++) y.push(b.reduce((s, v, k) => s + v * (x[n - k] ?? 0), 0) - a.reduce((s, v, k) => s + v * (y[n - 1 - k] ?? past[k - n] ?? 0), 0)); return y; };
const impulse = (n) => [1, ...Array(n - 1).fill(0)];
const ones = (n) => Array(n).fill(1);
const root = (f, a, b) => { const s = Math.sign(f(a)); for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(f(m)) === s) a = m; else b = m; } return a; };
/** Runge-Kutta for a state vector. */
const ode = (f, s, tEnd, n = 20000, see) => { const h = tEnd / n; const add = (a, b, k) => a.map((v, i) => v + k * b[i]); for (let i = 0; i < n; i++) { const t = i * h; const a = f(t, s); const b = f(t + h / 2, add(s, a, h / 2)); const c = f(t + h / 2, add(s, b, h / 2)); const d = f(t + h, add(s, c, h)); s = s.map((v, j) => v + (h / 6) * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); see?.(t + h, s); } return s; };
const peak = (f, a, b, n = 200000) => { let m = [-Infinity, 0]; for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n; const v = f(t); if (v > m[0]) m = [v, t]; } return m; };
/** Fourier transform of a finite pulse by integration. */
const ft = (x, w, a, b, n) => hypot(area((t) => x(t) * cos(w * t), a, b, n), area((t) => x(t) * sin(w * t), a, b, n));
const rk = (x) => (T) => ode((t, [y]) => [-2 * y + 8 * x(t)], [1], T, 20000)[0];

const e2 = (t) => (t > 0 ? 3 * exp(-2 * t) : 0);
const saw = (t) => area((v) => (v > 0 && v < 2 ? v : 0), t - 1, t, 2000);
const echo = (() => { const h = []; for (let k = 0; k < 200; k++) h.push(0.7 ** k); return h; })();
const rect10 = (t) => 10 * abs(sin(100 * PI * t));
const harmonic = (f, T, k) => 2 * hypot(area((t) => (f(t) * cos((2 * PI * k * t) / T)) / T, 0, T), area((t) => (f(t) * sin((2 * PI * k * t) / T)) / T, 0, T));
const rcRipple = (k) => { // RC low-pass driven by the rectifier, run until settled
  const out = []; const tau = 0.02; let v = 6.4; const n = 2000; const h = 0.01 / n;
  for (let c = 0; c < 60; c++) for (let i = 0; i < n; i++) { v += (h / tau) * (rect10((i + 0.5) * h) - v); if (c === 59) out.push(v); }
  return 2 * hypot(out.reduce((s, y, i) => s + (y * cos((2 * PI * k * i) / n)) / n, 0), out.reduce((s, y, i) => s + (y * sin((2 * PI * k * i) / n)) / n, 0));
};
const trap = (t) => max(0, Math.min(1, 2 - abs(t)));
const ideal = (t) => 5 * (0.5 + area((v) => (v === 0 ? 2000 : sin(2000 * PI * v) / (PI * v)), 0, t, 4000)); // f_c = 1 kHz
const tone = (f, N, fs, amp, ph = 0) => Array.from({ length: N }, (_, n) => amp * cos((2 * PI * f * n) / fs + ph));
const line = (x, f, fs) => { const [re, im] = x.reduce(([a, b], v, n) => [a + v * cos((2 * PI * f * n) / fs), b - v * sin((2 * PI * f * n) / fs)], [0, 0]); return (2 * hypot(re, im)) / x.length; };
const am = (t) => 10 * (1 + 0.8 * cos(4000 * PI * t)) * cos(2e5 * PI * t);
const held = (f) => { const [m, fs] = [200, 8000]; const N = 8 * 40; const x = tone(3000, N, fs, 1); return line(x.flatMap((v) => Array(m).fill(v)), f, fs * m); };
/** Lowest usable band-pass sampling rate: no copy of the band [lo, hi] may touch it or its mirror. */
const bandRate = (lo, hi) => { for (let fs = 2 * (hi - lo); ; fs += 1) { let ok = true; for (let k = 1; k <= 20 && ok; k++) ok = !(k * fs > 2 * lo + 1e-9 && k * fs < 2 * hi - 1e-9); if (ok) return fs; } };
const reson = filter([1], [-0.9, 0.81], impulse(600));
const butterDb = (N, f, fc) => { // |H|² as the product of distances to the poles
  let p = 1; for (let k = 1; k <= N; k++) { const a = (PI * (2 * k + N - 1)) / (2 * N); p *= cos(a) ** 2 + (f / fc - sin(a)) ** 2; } return 10 * Math.log10(p);
};
const orderFor = (loss1, f1, loss2, f2) => { for (let N = 1; ; N++) { const fc = root((c) => butterDb(N, f1, c) - loss1, f1 * 0.3, f1 * 50); if (butterDb(N, f2, fc) >= loss2) return [N, fc]; } };
const motor = (K, Kt = 0, r = () => 1, tEnd = 10) => { let top = 0; const s = ode((t, [y, v]) => [v, 10 * (K * (r(t) - y) - Kt * v) - 5 * v], [0, 0], tEnd, 20000, (t, [y]) => { top = max(top, y); }); return { y: s[0], top }; };
/** Position loop with a sensor delay: ratio of late to earlier swing, below 1 when stable. */
const delayed = (T) => { const h = 0.0005; const d = Math.round(T / h); const ys = [0]; let [y, v, early, late] = [0, 0, 0, 0]; const n = 160000; for (let i = 0; i < n; i++) { const m = ys[i - d] ?? 0; v += h * (12.5 * (1 - m) - 5 * v); y += h * v; ys.push(y); if (i > n * 0.4 && i < n * 0.5) early = max(early, abs(y - 1)); if (i > n * 0.9) late = max(late, abs(y - 1)); } return late / early; };
/** LC ladder of 400 sections driven at the front, matched by loss near the end; returns V_n. */
const lcLadder = (f) => {
  const [L, C, w] = [2e-3, 5e-9, 2 * PI * f]; const N = 400; const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c]; const inv = ([a, b]) => { const m = a * a + b * b; return [a / m, -b / m]; };
  // Impedance seen into the chain from the far end, with slowly growing series loss to absorb the wave.
  let Z = [sqrt(L / C), 0]; const ratio = [];
  for (let n = N; n > 0; n--) { const y = inv(Z); const zp = inv([y[0], y[1] + w * C]); const loss = n > 100 ? ((n - 100) / 300) ** 2 * 200 : 0; const total = [zp[0] + loss, zp[1] + w * L]; ratio[n] = mul(zp, inv(total)); Z = total; }
  let V = [1, 0]; const out = [V]; for (let n = 1; n <= N; n++) { V = mul(V, ratio[n]); out.push(V); } return out;
};
const phase = (f) => { const v = lcLadder(f); let s = 0; for (let n = 10; n < 60; n++) { const [a, b] = [v[n], v[n + 1]]; s += Math.atan2(b[0] * a[1] - b[1] * a[0], a[0] * b[0] + a[1] * b[1]); } return s / 50; };
const arm = (w) => { const h = [1e12 - w * w, 1e3 * w]; return { A: 1e12 / hypot(...h), phi: Math.atan2(h[1], h[0]) }; }; // relative to the static deflection
const lock = (Vi, phi) => area((t) => 2 * sin(2 * PI * t) * Vi * sin(2 * PI * t - phi), 0, 1);
const modes = (t) => { let s = 0; for (let k = -50; k <= 50; k++) s += cos(2 * PI * k * 1e8 * t); return s; }; // envelope

// Tools for digital signal processing.
const grid = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
/** Minimum of a convex function, as [value, place]. */
const low = (f, a, b, n = 70) => { const g = (sqrt(5) - 1) / 2; let [c, d] = [b - g * (b - a), a + g * (b - a)]; let [fc, fd] = [f(c), f(d)]; for (let i = 0; i < n; i++) { if (fc < fd) { b = d; [d, fd] = [c, fc]; c = b - g * (b - a); fc = f(c); } else { a = c; [c, fc] = [d, fd]; d = a + g * (b - a); fd = f(d); } } return [Math.min(fc, fd), (a + b) / 2]; };
/** Goertzel recursion: |X|² of x at frequency w. */
const goertzel = (x, w) => { let [a, b] = [0, 0]; for (const v of x) [a, b] = [v + 2 * cos(w) * a - b, a]; return a * a + b * b - 2 * cos(w) * a * b; };
/** Group delay in samples: numerical slope of the phase of h. */
const delayOf = (h, w) => { const [a, b] = [dtft(h, w - 1e-4), dtft(h, w + 1e-4)]; return Math.atan2(a[1] * b[0] - a[0] * b[1], a[0] * b[0] + a[1] * b[1]) / 2e-4; };
const round = (v, step) => step * Math.floor(v / step + 0.5);
const power = (x) => x.reduce((s, v) => s + v * v, 0) / x.length;
/** Measured SNR of a rounded sine of amplitude A (full scale 1). */
const quantSnr = (bits, A) => { const x = Array.from({ length: 40000 }, (_, n) => A * sin(2 * PI * 0.17459666924148 * n)); return 10 * Math.log10(power(x) / power(x.map((v) => v - round(v, 2 / 2 ** bits)))); };
/** Chebyshev polynomial by its recursion. */
const cheb = (n, x) => { let [a, b] = [1, x]; for (let i = 0; i < n; i++) [a, b] = [b, 2 * x * b - a]; return a; };
const chebOrder = (ap, as, ratio) => { let n = 1; while (10 * Math.log10(1 + (10 ** (ap / 10) - 1) * cheb(n, ratio) ** 2) < as) n++; return n; };
/** Butterflies of an N-point FFT, counted one by one: all, and those whose factor is not 1 or -j. */
const butterflyCount = (N) => { const c = { all: 0, real: 0 }; for (let half = 1; half < N; half *= 2) for (let k = 0; k < half; k++) for (let i = k; i < N; i += 2 * half) { c.all++; if (k > 0 && 2 * k !== half) c.real++; } return c; };

const lowpass = (wc, n) => Array.from({ length: n }, (_, i) => { const u = i - (n - 1) / 2; return u ? sin(wc * u) / (PI * u) : wc / PI; });
let seed = 5; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const gauss = () => sqrt(-2 * Math.log(rand())) * cos(2 * PI * rand());
/** The ADC of ss-adc, simulated sample by sample: SNR in dB. */
const measured = () => { let e = 0; const N = 2e5; for (let n = 0; n < N; n++) { const t = n / 1e7 + (n * 0.61803) / 1e6; const v = 0.5 * sin(2 * PI * 1e6 * (t + 2e-12 * gauss())) + 5e-5 * gauss(); e += (round(v, 2 ** -13) - 0.5 * sin(2 * PI * 1e6 * t)) ** 2 / N; } return 10 * Math.log10(0.125 / e); };
const tri = (n) => (n ? 0.2 * (sin(0.2 * PI * n) / (0.2 * PI * n)) ** 2 : 0.2); // the triangle spectrum, in time
const sumOver = (f) => { let s = f(0); for (let n = 1; n < 20000; n++) s += f(n) + f(-n); return s; };
const energy = (M) => sumOver((n) => tri(M * n) ** 2);
const equalised = filter([1, -2.1, 0.8].map((v) => v / 1.6), [-1.125, 0.3125], impulse(300));
/** Upper root of z² − a z + b, by Newton from above. */
const pole = (a, b) => { let [x, y] = [0.3, 1]; for (let i = 0; i < 200; i++) { const f = [x * x - y * y - a * x + b, 2 * x * y - a * y]; const d = [2 * x - a, 2 * y]; const m = d[0] ** 2 + d[1] ** 2; x -= (f[0] * d[0] + f[1] * d[1]) / m; y -= (f[1] * d[0] - f[0] * d[1]) / m; } return [x, abs(y)]; };
const tuned = filter([1], [-1.9 * cos(PI / 6), 0.9025], impulse(600));
const seven = lowpass(PI / 2, 7).map((v, n) => v * (0.54 - 0.46 * cos((PI * n) / 3)));
/** Smallest weighted maximum error of a polynomial in x = cos ω, by nested search: [error, a, c]. */
const minimax = (degree, weight) => {
  const xs = [...grid(0.5, 1, 16).map((x) => [x, 1, 1]), ...grid(-1, 0, 32).map((x) => [x, 0, weight])];
  const err = (a, b, c) => max(...xs.map(([x, d, k]) => k * abs(d - a - b * x - c * x * x)));
  const inA = (b, c) => low((a) => err(a, b, c), -2, 2, 36); const inB = (c) => low((b) => inA(b, c)[0], -3, 3, 36);
  const c = degree === 2 ? low((v) => inB(v)[0], -2, 2, 30)[1] : 0; const [e, b] = inB(c); return [e, inA(b, c)[1], c];
};
const eight = (() => { const X = [[12, 0], [1, -3], [0, -2], [2, 1], [4, 0], [2, -1], [0, 2], [1, 3]]; return X.map((_, n) => X.reduce((s, [a, b], k) => s + a * cos((PI * k * n) / 4) - b * sin((PI * k * n) / 4), 0) / 8); })();
const hill = [4, 3, 2, 1, 0, 1, 2, 3];
/** x and h multiplied through 5-point DFTs. */
const folded = [0, 1, 2, 3, 4].map((n) => { let s = 0; for (let k = 0; k < 5; k++) { const w = (2 * PI * k) / 5; const [a, b] = dtft([1, 2, 3, 4, 5], w); const [c, d] = dtft([1, -1, 2], w); s += ((a * c - b * d) * cos(w * n) - (a * d + b * c) * sin(w * n)) / 5; } return s; });
const leak = (win) => { const w = Array.from({ length: 950 }, (_, n) => win(n)); return gain(w, (2 * PI * 7) / 1000) / gain(w, 0); };
const cic = (() => { let h = ones(16); for (let i = 0; i < 2; i++) h = filter(ones(16), [], [...h, ...Array(15).fill(0)]); return h; })();

const SECOND = {
  'ss-energi': [() => area((t) => e2(t) ** 2, 0, 12), () => area((t) => ((e2(t) + e2(-t)) / 2) ** 2, -12, 12), () => area((t) => (2 * e2(5 - 3 * t)) ** 2, -8, 5 / 3), () => root((T) => area((t) => e2(t) ** 2, 0, T, 4000) - 0.99 * 2.25, 0, 5),
    () => area((t) => { let s = 0; for (let k = 0; k < 30; k++) s += e2(t + k); return s * s; }, 0, 1)],
  'ss-kotak-hitam': [() => rk(() => 0)(0.5), () => rk((t) => (t < 1 ? 1 : 0))(2), () => rk((t) => t)(2), () => rk(() => 3)(20)],
  'ss-gergaji': [() => saw(1), () => peak(saw, 0, 3, 300)[0], () => saw(2.5), () => area(saw, 0, 3, 1500), () => area((t) => saw(t) ** 2, 0, 3, 1500)],
  'ss-gema': [() => echo.reduce((s, v) => s + v), () => 0.05 * echo.findIndex((v) => v < 1e-3), () => { const inv = filter([1], echo.slice(1), impulse(50)); return inv.reduce((s, v) => s + abs(v), 0); }, () => filter([1, -0.65], [], echo).slice(1).reduce((s, v) => s + abs(v), 0), () => echo.reduce((s, v) => s + v * v, 0)],
  'ss-rekursi': [() => filter([1], [-1, 0.5], impulse(9))[4], () => filter([1], [-1, 0.5], ones(200))[199], () => 100 * (max(...filter([1], [-1, 0.5], ones(200))) / 2 - 1), () => filter([1], [-1, 0.5], Array(20).fill(0), [2, 0])[12],
    () => max(...filter([1], [-1, 0.5], tone(1, 4000, 8, 1)).slice(3000).map((v, i, y) => hypot(v, y[i + 2] ?? 0)))],
  'ss-penyearah': [() => 100 * area(rect10, 0, 0.01), () => harmonic(rect10, 0.01, 1), () => { const dc = 100 * area(rect10, 0, 0.01); return 100 * (1 - dc ** 2 / (100 * area((t) => rect10(t) ** 2, 0, 0.01))); }, () => rcRipple(1), () => rcRipple(2) / rcRipple(1)],
  'ss-lorentz': [() => root((w) => ft((t) => exp(-abs(t)), w, -30, 30) - 0.02, 5, 15), () => area((w) => 1 / (1 + w * w) ** 2, -200, 200, 200000), () => area((w) => cos(2 * w) / (1 + w * w) ** 2, -200, 200, 200000), () => area((t) => (2 * cos(1.5 * t)) / (1 + t * t), -2000, 2000, 2e6)],
  'ss-trapesium': [() => area(trap, -2, 2), () => root((f) => area((t) => trap(t) * cos(2 * PI * f * t), -2, 2, 4000), 0.1, 0.45), () => ft(trap, PI, -2, 2), () => { const X = (w) => ft(trap, w, -2, 2, 800); return 2 * area((w) => w * w * X(w) ** 2, 0, 250, 12000) + 2 * area((w) => 4 / (w * w), 250, 1e5, 1e5); }, () => ft((t) => trap(t) * cos(10 * PI * t), 10 * PI, -2, 2)],
  'ss-rata-rata': [() => { let w = 0.01; while (gain(ones(5), w) > 1e-3) w += 1e-4; return w; }, () => gain([0.2, 0.2, 0.2, 0.2, 0.2], PI), () => { const [a, b] = [dtft(ones(5), 0.3), dtft(ones(5), 0.301)]; return (Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])) / 0.001; }, () => gain(Array(5).fill(0.2), PI / 4), () => (3 / (2 * PI)) * area((w) => gain(Array(5).fill(0.2), w) ** 2, -PI, PI, 2000)],
  'ss-tangga-ideal': [() => peak(ideal, 0, 3e-3, 600)[0], () => peak(ideal, 0, 3e-3, 600)[1], () => ideal(-0.5e-3), () => area((f) => 1 / (1 + (f / 1000) ** 2), 0, 1e6, 1e6) + 1, () => area((f) => 1 / (1 + (f / 1000) ** 4), 0, 1e5, 1e5)],
  'ss-pemancar': [() => harmonic(am, 1e-3, 102), () => (1000 * area((t) => am(t) ** 2, 0, 1e-3)) / 50, () => 100 * (1 - 0.5 * harmonic(am, 1e-3, 100) ** 2 / (1000 * area((t) => am(t) ** 2, 0, 1e-3))), () => harmonic((t) => am(t) * 2 * cos(2e5 * PI * t + PI / 6), 1e-3, 2), () => root((t) => area((u) => 2 * cos(2 * PI * 1e5 * u) * cos(2 * PI * 100050 * u), t - 1e-5, t + 1e-5, 2000), 1e-3, 9e-3)],
  'ss-lipatan': [() => 2 * 13000, () => { const x = tone(13000, 1000, 10000, 1, PI / 3); return peak((k) => line(x, k * 100, 10000), 0, 49, 49)[1] * 100; }, () => { const x = tone(3000, 1000, 10000, 2).map((v, n) => v + tone(13000, 1000, 10000, 1, PI / 3)[n]); return line(x, 3000, 10000); }, () => { let v = [0, 0]; const w = 13 / 4; let top = 0; ode((t, [y]) => { v = [y]; return [cos(w * t) - y]; }, [0], 60, 40000, (t, [y]) => { if (t > 40) top = max(top, y); }); return 20 * Math.log10(top); }, () => bandRate(22000, 27000)],
  'ss-dac': [() => 20 * Math.log10(held(3000)), () => held(5000) / held(3000), () => area((w) => cos(w * 1.5) / (2 * PI), -PI, PI), () => (root((w) => gain([0.5, 0.5], w) - sqrt(0.5), 0.1, 3) / (2 * PI)) * 8000, () => { const x = (n) => sin((PI / 4) * n + 0.3); return ((x(1) - x(-1)) / 2) / ((PI / 4) * cos(0.3)); }],
  'ss-roc': [ // inverse Laplace integral along the right vertical line
    ...[[0.5, 1], [0.5, -1], [3, 1]].map(([c, t]) => () => { const h = (T) => area((w) => { const s = [c, w]; const den = [(s[0] + 1) * (s[0] - 2) - w * w, w * (s[0] - 2) + w * (s[0] + 1)]; const m = den[0] ** 2 + den[1] ** 2; const re = ((c + 4) * den[0] + w * den[1]) / m; const im = (w * den[0] - (c + 4) * den[1]) / m; return (exp(c * t) * (re * cos(w * t) - im * sin(w * t)) * (1 - (w / T) ** 2)) / (2 * PI); }, -T, T, 400000); return h(4000); }),
    () => area((t) => -exp(-t), 0, 40) + area((t) => -2 * exp(2 * t), -20, 0), () => hypot(area((t) => (t > 0 ? -exp(-t) : -2 * exp(2 * t)) * cos(2 * t), -20, 40, 60000), area((t) => (t > 0 ? -exp(-t) : -2 * exp(2 * t)) * sin(2 * t), -20, 40, 60000))],
  'ss-resonator': [() => reson[10], () => gain(reson, 0), () => gain(reson, PI / 3), () => reson.reduce((s, v) => s + v * v, 0), () => { let n = 0; while (0.9 ** n > exp(-1)) n += 0.001; return n / 8000; }],
  'ss-spesifikasi': [() => orderFor(0.5, 3000, 40, 12000)[0], () => orderFor(0.5, 3000, 40, 12000)[1], () => butterDb(5, 12000, orderFor(0.5, 3000, 40, 12000)[1]),
    () => { let p = [1]; for (const Q of [1 / (2 * cos(PI / 5)), 1.6180339887]) p.push(Q); const H = (w) => p.slice(1).reduce((s, Q) => s / hypot(1 - w * w, w / Q), 1 / hypot(1, w)); assert.ok(abs(H(0.7) - 10 ** (-butterDb(5, 0.7, 1) / 20)) < 1e-6); return p[2]; }, () => orderFor(0.5, Math.tan((3 * PI) / 32), 40, Math.tan((12 * PI) / 32))[0]],
  'ss-motor': [() => root((K) => { const disc = 25 - 40 * K; return 5 / 2 - sqrt(max(0, -disc)) / 2; }, 0.7, 5), () => 30 - motor(1.25, 0, (t) => t, 30).y, () => 100 * (motor(10).top - 1), () => { const over = exp(-PI); return root((Kt) => motor(10, Kt, () => 1, 3).top - 1 - over, 0.2, 1.05); }, () => root((T) => delayed(T) - 1, 0.45, 0.56)],
  'ss-kisi-lc': [() => (phase(50e3) * 180) / PI, () => root((f) => { const v = lcLadder(f); return hypot(...v[40]) / hypot(...v[10]) - 0.5; }, 9e4, 1.05e5), () => (2 * PI * 2000 * 0.01) / phase(2000), () => (0.01 * 2 * PI * 200) / (phase(50100) - phase(49900)), () => { const v = lcLadder(150e3); return 20 * Math.log10(hypot(...v[10]) / hypot(...v[11])); }],
  'ss-lock-in': [() => lock(0.05, (40 * PI) / 180), () => arm(1e6).A, () => lock(0.08, arm(1e6).phi - PI / 2), () => 1e6 * root((d) => { const w0 = 1e6; const phi = Math.atan2(1e3 * w0 / (1 + d), 1e12 / (1 + d) - w0 * w0); return phi - PI / 2 - PI / 1800; }, 0, 1e-4), () => { let T = 1e-4; while (abs(area((t) => sin(500 * PI * t + 1), 0, T, 400)) + abs(area((t) => cos(500 * PI * t + 1), 0, T, 400)) > 2e-6) T += 1e-6; return T; }],
  'ss-modus': [() => 3e8 / 3, () => modes(0) ** 2, () => peak(modes, 2e-9, 18e-9, 16000)[1], () => root(modes, 0, 1.2e-10), () => (1e8 * area((t) => modes(t) ** 2 / 2, 0, 1e-8, 20000)) / modes(0) ** 2],
  'ss-adc': [() => sqrt(power(Array.from({ length: 1e5 }, (_, n) => { const v = 0.5 * sin(1.0970 * n); return v - round(v, 2 ** -13); }))), () => measured(0), () => (measured(0) + 20 * Math.log10(2) - 1.7609) / 6.0206, () => root((f) => area((t) => (2 * PI * f * 0.5 * cos(2 * PI * t) * 2e-12) ** 2, 0, 1, 100) - (2 ** -26 / 12 + 2.5e-9), 1e6, 1e8), () => 10 * Math.log10(0.125 / ((2 ** -26 / 12 + 2.5e-9) * lowpass(0.02 * PI, 8001).reduce((s, v) => s + v * v, 0)))],
  'ss-segitiga': [() => { let M = 1; while (abs((M + 1) * energy(M + 1) - energy(1)) < 1e-4) M++; return M; }, () => sumOver((n) => (n % 2 ? -1 : 1) * tri(4 * n)), () => energy(4), () => 100 * ((4 * energy(4)) / energy(1) - 1), () => sumOver((n) => tri(n / 3) ** 2)],
  'ss-ekualiser': [() => exp(area((w) => Math.log(gain([1, -2.1, 0.8], w)), 0, PI, 4000) / PI), () => { const c = exp(area((w) => Math.log(gain([1, -2.1, 0.8], w)), 0, PI, 4000) / PI); return (100 * c * c) / filter([1, -2.1, 0.8], [], [1, 0, 0]).reduce((s, v) => s + v * v, 0); }, () => delayOf([1, -2.1, 0.8], PI), () => delayOf(equalised, 0), () => (100 * (equalised[0] ** 2 + equalised[1] ** 2)) / equalised.reduce((s, v) => s + v * v, 0)],
  'ss-pembulatan': [() => hypot(...pole(105 / 64, 58 / 64)), () => { const [a, b] = pole(105 / 64, 58 / 64); return (Math.atan2(b, a) * 180) / PI; }, () => { let best = 180; for (let k = 0; k < 128; k++) { const [a, b] = pole(k / 64, 58 / 64); if (b > 1e-6) best = Math.min(best, (Math.atan2(b, a) * 180) / PI); } return best; }, () => peak((w) => gain(tuned, w), 0.4, 0.65, 2000)[0], () => 10 * Math.log10(2 * tuned.reduce((s, v) => s + v * v, 0))],
  'ss-chebyshev': [() => Math.tan(0.2 * PI) * (1 + sqrt(2)), () => orderFor(0.5, 1, 40, Math.tan(0.2 * PI) * (1 + sqrt(2)))[0], () => chebOrder(0.5, 40, Math.tan(0.2 * PI) * (1 + sqrt(2))), () => 10 * Math.log10(1 + (10 ** 0.05 - 1) * cheb(6, Math.tan(0.2 * PI) * (1 + sqrt(2))) ** 2), () => root((d) => 10 * Math.log10(1 + (10 ** (d / 10) - 1) * cheb(6, Math.tan(0.2 * PI) * (1 + sqrt(2))) ** 2) - 40, 0.01, 1),
    () => { // Newton on 1 + ε²T₆(s/j)² = 0, with T₆² written out in u = (s/j)²
      const T = (z) => { let [a, b] = [[1, 0], z]; for (let i = 0; i < 6; i++) { const t = [2 * (z[0] * b[0] - z[1] * b[1]) - a[0], 2 * (z[0] * b[1] + z[1] * b[0]) - a[1]]; [a, b] = [b, t]; } return a; };
      const F = (x, y) => { const [a, b] = T([x, y]); const e = 10 ** 0.05 - 1; return [1 + e * (a * a - b * b), 2 * e * a * b]; };
      let [x, y] = [1, 0.1]; for (let i = 0; i < 60; i++) { const [u, v] = F(x, y); const h = 1e-6; const [du, dv] = F(x + h, y).map((q, k) => (q - [u, v][k]) / h); const m = du * du + dv * dv; x -= (u * du + v * dv) / m; y -= (v * du - u * dv) / m; }
      return hypot(x, y) / (2 * abs(y)); }],
  'ss-tujuh-koefisien': [() => seven[2], () => gain(seven, 0), () => 20 * Math.log10(gain(seven, PI)), () => delayOf(seven, 1) / 8000, () => { const h = lowpass(PI / 2, 7); return area((w) => { const A = h.reduce((s, v, n) => s + v * cos(w * (n - 3)), 0); return ((w < PI / 2 ? 1 : 0) - A) ** 2 / PI; }, 0, PI); }],
  'ss-optimal-tangan': [() => minimax(1, 1)[0], () => minimax(1, 1)[1], () => minimax(2, 1)[0], () => minimax(2, 1)[2] / 4, () => minimax(1, 10)[0] / 10],
  'ss-spektrum-sebagian': [() => eight[4], () => eight.reduce((s, v) => s + v * v, 0), () => eight.reduce((s, v, n) => s + v * eight[(n + 1) % 8], 0), () => gain(eight.map((v, n) => v * cos((PI * n) / 4)), PI / 4), () => dtft([...eight, ...Array(8).fill(0)], PI / 4)[0]],
  'ss-blok': [() => folded[0], () => folded.filter((v, i) => abs(v - filter([1, -1, 2], [], [1, 2, 3, 4, 5])[i]) < 1e-9).length, () => { let [out, blocks] = [0, 0]; while (out < 1e5 + 128) { out += 1024 - 128; blocks++; } return blocks; }, () => (2 * butterflyCount(1024).all + 1024) / (1024 - 128), () => (1024 - 128) / 48e3],
  'ss-hitung-kupu': [() => butterflyCount(4096).all, () => butterflyCount(4096).real, () => { let [n, r] = [1234, 0]; for (let i = 0; i < 12; i++) { r = 2 * r + (n % 2); n = Math.floor(n / 2); } return r; }, () => 1e8 / (butterflyCount(4096).all / 4096), () => { let n = 1; while ((n + 1) ** 2 <= butterflyCount(4096).all) n++; return n; }],
  'ss-segitiga-dif': [() => abs(hill[1] - hill[5]), () => dtft(hill, 0)[0], () => dtft(hill, PI / 4)[0], () => dtft(hill, (3 * PI) / 4)[0], () => dtft(hill.map((_, k) => dtft(hill, (PI * k) / 4)[0]), PI / 2)[0]],
  'ss-fft-nyata': [() => root((f) => dtft(ones(4096), (2 * PI * f) / 48000)[0], 6, 15), () => gain(tone(1000, 4096, 48000, 0.5, 0.4), (2 * PI * 85) / 4096), () => { let worst = 0; for (let f = 900; f < 903; f += 0.0005) { let best = 1e9; for (let k = 1220; k < 1240; k++) best = Math.min(best, abs((k * 48000) / 65536 - f)); worst = max(worst, best); } return worst; }, () => butterflyCount(2048).all + 2048, () => { let best = 1e9; for (let N = 2048; N <= 2 ** 18; N *= 2) best = Math.min(best, (2 * butterflyCount(N).all + N) / (N - 1999)); return best; }],
  'ss-tombol': [() => { const s = tone(770, 40, 8000, 1, 0.3); return (s[21] + s[19]) / s[20]; }, () => { let N = 1; while ((N * 73) / 8000 < 1) N++; return N; }, () => { const at = (f) => { let s = 0; for (let i = 0; i < 20; i++) s += goertzel(tone(f, 205, 8000, 1, (PI * i) / 10), (2 * PI * 1633) / 8000); return s; }; return 10 * Math.log10(at(1633 * 1.015) / at(1633)); },
    () => { let s = 0; for (let i = 0; i < 20; i++) s += goertzel(tone(1336, 205, 8000, 0.1, (PI * i) / 10), (2 * PI * 1336) / 8000) / 20; return 10 * Math.log10(s / (205 * 0.01)); }, () => { let n = 0; for (let i = 0; i < 8000; i++) for (let f = 0; f < 8; f++) n++; return n; }],
  'ss-nada-lemah': [() => { let N = 200; const h = (n) => gain(Array.from({ length: n }, (_, i) => 0.5 - 0.5 * cos((2 * PI * i) / n)), (2 * PI * 7) / 1000) / n; while (h(N) > h(N + 1)) N++; return N / 1000; }, () => 20 * Math.log10(leak(() => 1)), () => 20 * Math.log10(leak((n) => 0.5 - 0.5 * cos((2 * PI * n) / 950))),
    () => { const w = Array.from({ length: 950 }, (_, n) => 0.5 - 0.5 * cos((2 * PI * n) / 950)); const at = (f, k) => gain(w, 2 * PI * (k / 950 - f / 1000)); return root((f) => at(f, 48) / at(f, 47) - 0.8, 49.5, 50.5); }, () => { const w = Array.from({ length: 950 }, (_, n) => 0.5 - 0.5 * cos((2 * PI * n) / 950)); const floor = 1e-6 * w.reduce((s, v) => s + v * v, 0); return root((A) => gain(w.map((v, n) => v * A * cos((2 * PI * 100 * n) / 950)), (2 * PI * 100) / 950) ** 2 - 10 * floor, 1e-5, 1e-2); }],
  'ss-kelelawar': [() => { const x = (t) => exp(-t * t / 4); const X = (f) => area((t) => x(t) * cos(2 * PI * f * t), -14, 14, 800); const m = (p) => area((f) => f ** p * X(f) ** 2, -1.5, 1.5, 1200); return sqrt(m(2) / m(0)) / 1e-4; }, () => low((T) => 1 / T + 8e6 * T, 1e-5, 1e-2)[1], () => (1 / 2.048e-3 + 8e6 * 2.048e-3) / low((T) => 1 / T + 8e6 * T, 1e-5, 1e-2)[0], () => { let c = 0; for (let n = 0; n + 512 <= 250000; n += 128) c++; return c; }, () => { let s = 0; for (let m = 0; m < 4; m++) s += (0.5 - 0.5 * cos((2 * PI * (37 + 128 * m)) / 512)) ** 2; return s; }],
  'ss-sigma-delta': [() => { let b = 1; while (2 ** (b - 1) < 2 * cic.reduce((s, v) => s + v)) b++; return b; }, () => 20 * Math.log10(gain(cic, (2 * PI * 20) / 3072) / 4096), () => 20 * Math.log10(gain(cic, (2 * PI * 172) / 3072) / 4096), () => { let c = 0; for (let n = 0; n < 3072; n++) { c += 3; if (n % 16 === 0) c += 3; } return 1000 * c; }, () => { let c = 0; for (let n = 0; n < 192; n++) for (let k = 0; k < 240; k++) if (n % 4 === 0) c++; return 1000 * c; }],
};

test('exam problems are well formed', () => {
  const ids = EXAM_LIST.map((x) => x.id);
  assert.equal(new Set([...ids, ...EXAMS.map((x) => x.id)]).size, ids.length + EXAMS.length);
  for (const g of SIGNAL_EXAM_TOPICS) assert.ok(en.exam.topics[g.id], g.id);
  for (const x of EXAM_LIST) {
    assert.ok(SIGNAL_LESSONS.some((l) => l.id === x.lesson), x.id);
    assert.ok(x.parts.length >= 4 && x.parts.length <= 8, x.id);
    for (const v of pairs(x)) if (v !== x && v.id !== undefined && v.en !== undefined) { checkText(v.id, x.id); checkText(v.en, x.id); }
    for (const p of x.parts) assert.equal(checkAnswer(showAnswer(p.answer, p.unit), p.answer, p.tol), 'right', `${x.id}: ${showAnswer(p.answer, p.unit)}`);
  }
});

for (const x of EXAM_LIST) {
  test(`exam ${x.id}: every answer agrees with a second calculation`, () => {
    assert.equal(SECOND[x.id]?.length, x.parts.length, x.id);
    x.parts.forEach((p, i) => { const v = SECOND[x.id][i](); assert.ok(abs(v - p.answer) <= max(abs(p.answer) * 0.004, 1e-15), `${x.id} part ${i + 1}: ${p.answer}, second way ${v}`); });
  });
}

const AGAIN = {
  periode: ({ m1, n1, m2, n2 }) => { const x = (n) => cos((2 * PI * m1 * n) / n1) + sin((2 * PI * m2 * n) / n2); for (let N = 1; ; N++) { let ok = true; for (let n = 0; n < 240 && ok; n++) ok = abs(x(n + N) - x(n)) < 1e-9; if (ok) return N; } },
  superposisi: ({ h, a, b, n }) => filter(h, [], [a, a + b, b, 0, 0])[n],
  'konvolusi-barisan': ({ x, h, n }) => filter(h, [], [...x, 0, 0])[n],
  terburuk: ({ a, p, b }) => { const N = 2000; const h = Array.from({ length: N }, (_, n) => a * (-p) ** n); let y = 0; for (let k = 0; k < N; k++) y += h[k] * b * Math.sign(h[k]); return y; },
  'tangga-rekursi': ({ p, b, n }) => filter([b], [-p], ones(n + 1))[n],
  'daya-harmonik': ({ d, k }) => { const a = [area((t) => cos(2 * PI * k * t), 0, d, 4000), area((t) => sin(2 * PI * k * t), 0, d, 4000)]; return (200 * (a[0] ** 2 + a[1] ** 2)) / d; },
  'spektrum-eksponensial': ({ A, a, w }) => ft((t) => A * exp(-a * t), w, 0, 30 / a, 30000),
  'energi-pita': ({ a, w }) => (100 * 2 * a * area((v) => 1 / (a * a + v * v), -w, w)) / (2 * PI),
  'rata-rata-m': ({ m, w }) => gain(Array(m).fill(1 / m), w),
  'kaskade-rc': ({ n, fc, at }) => { let h = [1, 0]; const g = [1 / (1 + (at / fc) ** 2), -(at / fc) / (1 + (at / fc) ** 2)]; for (let i = 0; i < n; i++) h = [h[0] * g[0] - h[1] * g[1], h[0] * g[1] + h[1] * g[0]]; return 20 * Math.log10(hypot(...h)); },
  'efisiensi-am': ({ hi, lo }) => { const e = (t) => (hi + lo) / 2 + ((hi - lo) / 2) * cos(2 * PI * t); const mean = area(e, 0, 1, 2000); return 100 * (1 - mean ** 2 / area((t) => e(t) ** 2, 0, 1, 2000)); },
  alias: ({ fs, at }) => { const x = tone(at, 40 * fs, fs, 1, 0.7); return 1000 * peak((k) => line(x, k, fs), 0, Math.floor(fs / 2), Math.floor(fs / 2))[1]; },
  'hold-turun': ({ fs, at }) => 20 * Math.log10(ft(() => 1, (2 * PI * at) / fs, 0, 1)),
  'sistem-stabil': ({ a, b, K, t }) => { const pre = (u) => (u > 0 ? K * exp(-a * u) : 0); return -area((v) => pre(t - v) * exp(b * v), -40 / a, 0, 400000); }, // two one-pole systems in a row
  'balikan-z': ({ p, q, n }) => filter([1], [-q], filter([1], [-p], impulse(n + 1)))[n],
  'orde-butterworth': ({ ap, as, fp, fs }) => orderFor(ap, fp, as, fs)[0],
  'bandul-kritis': ({ L, K1 }) => root((K2) => { const [b, c] = [K2 / L, (K1 - 9.8) / L]; let low = 0; ode((t, [y, v]) => [v, -b * v - c * y], [0, 1], 200 / b, 8000, (t, [y]) => { low = Math.min(low, y); }); return low < -1e-25 ? -1 : 1; }, 0.1, 60),
  'snr-bit': ({ bits, down }) => quantSnr(bits, 10 ** (-down / 20)),
  'nada-desimasi': ({ M, at }) => { const x = tone(at, 48 * M, 48, 1, 0.7).filter((_, n) => n % M === 0); return 1000 * peak((k) => line(x, k, 48 / M), 0, 24 / M, 24 / M)[1]; },
  'tunda-allpass': ({ a, w }) => delayOf(filter([-a, 1], [-a], impulse(400)), w),
  'kutub-geser': ({ p, q, e }) => root((z) => (z - p) * (z - q) - e, p, 1.2) - p,
  'orde-chebyshev': ({ ap, as, fp, fs }) => chebOrder(ap, as, fs / fp),
  'koefisien-jendela': ({ M, n, wc }) => (sin((PI * n) / M) ** 2 * area((w) => cos(w * (n - M / 2)), -wc, wc)) / (2 * PI),
  'garis-minimax': ({ c, b, p, q }) => { const x = grid(p, q, 200); return low((m) => { const e = x.map((u) => c * u * u + b * u - m * u); return (max(...e) - Math.min(...e)) / 2; }, -60, 60)[0]; },
  'dft-bernol': ({ x, k }) => sqrt(goertzel([...x, 0, 0, 0, 0], (PI * k) / 4)),
  'lipat-melingkar': ({ x, h, N, n }) => { const y = filter(h, [], [...x, 0, 0]); return y.reduce((s, v, i) => s + (i % N === n ? v : 0), 0); },
  'posisi-bit': ({ bits, n }) => { const split = (xs) => (xs.length < 2 ? xs : [...split(xs.filter((_, i) => i % 2 === 0)), ...split(xs.filter((_, i) => i % 2))]); return split(Array.from({ length: 2 ** bits }, (_, i) => i)).indexOf(n); },
  'dif-genap': ({ x, k }) => gain(x, (PI * k) / 4),
  'biaya-blok': ({ b, P }) => (2 * butterflyCount(2 ** b).all + 2 ** b) / (2 ** b - (P - 1)),
  'goertzel-daya': ({ x, w }) => Math.round(gain(x, w) ** 2 * 1e6) / 1e6,
  'letak-nada': ({ hann, k, fs, N, ratio }) => { const win = Array.from({ length: N }, (_, n) => (hann ? 0.5 - 0.5 * cos((2 * PI * n) / N) : 1)); const at = (d, b) => gain(win, (2 * PI * (b - d)) / N); return ((k + root((d) => at(d, 1) / at(d, 0) - ratio, 0.01, 0.99)) * fs) / N; },
  'jendela-kicau': ({ from, to, time }) => low((T) => 1 / T + (to - from) * (T / time), 1e-4, 1)[1],
  'lebar-cic': ({ M, K, bits }) => { let h = [1]; for (let i = 0; i < K; i++) h = filter(ones(M), [], [...h, ...Array(M - 1).fill(0)]); const top = 2 ** (bits - 1) * h.reduce((s, v) => s + v); let b = 1; while (2 ** (b - 1) < top) b++; return b; }, // the most negative output
};

test('practice answers agree with a second calculation', () => {
  let seed = 11; const rng = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  assert.deepEqual(Object.keys(AGAIN).sort(), SIGNAL_PROBLEMS.map((g) => g.id).sort());
  for (const g of SIGNAL_PROBLEMS) {
    assert.equal(SIGNAL_LESSONS.find((l) => l.id === g.lesson)?.level, g.level, g.id);
    const loose = { 'bandul-kritis': 0.01, 'snr-bit': 0.006 }[g.id] ?? 0.003; // a real sine's rounding error is only nearly uniform
    for (let i = 0; i < 25; i++) {
      const p = g.make(rng);
      const v = AGAIN[g.id](p.given);
      assert.ok(abs(v - p.answer) <= max(abs(p.answer) * loose, 1e-9), `${g.id} ${JSON.stringify(p.given)}: ${p.answer}, second way ${v}`);
      assert.equal(checkAnswer(p.tol === 0 ? String(p.answer) : showAnswer(p.answer, p.unit), p.answer, p.tol), 'right', `${g.id}: ${showAnswer(p.answer, p.unit)}`);
      for (const s of strings([p.ask, p.steps])) checkText(s, g.id);
    }
  }
});

test('new units are read', () => {
  assert.equal(parseSI('9.95 rad/s'), 9.95);
  assert.equal(parseSI('3.2 km/s'), 3200);
  assert.equal(parseSI('3162 m/s'), 3162);
  assert.equal(parseSI('5 m'), 0.005);
});
