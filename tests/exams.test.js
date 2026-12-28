// Every exam answer is checked a second way: the circuit solver, a simulation, or brute-force numerics,
// never the formula the answer was computed from.
import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { EXAMS } from '../src/data/circuits/exams.js';
import { CIRCUIT_LESSONS } from '../src/data/circuits/lessons.js';
import { abs, cx, parseNetlist, solve, VT } from '../src/lib/mna.js';
import { transient } from '../src/lib/sim.js';
import { checkAnswer, showAnswer } from '../src/lib/si.js';
import en from '../src/lib/locales/en.js';

const byId = Object.fromEntries(EXAMS.map((x) => [x.id, x]));
const run = (net, omega = 0) => {
  const { elements, errors } = parseNetlist(net);
  assert.deepEqual(errors, []);
  const s = solve(elements, omega);
  assert.equal(s.error, undefined);
  return s;
};
const swap = (net, from, to) => { assert.ok(net.includes(from), from); return net.replace(from, to); };
const { PI } = Math;
const W = 2 * PI;
const mul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a, b) => { const d = b.re ** 2 + b.im ** 2; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const plus = (a, b) => cx(a.re + b.re, a.im + b.im);
/** Simulated waveform with linear interpolation. */
const wave = (net, tEnd, node, opt) => {
  const { elements, errors } = parseNetlist(net);
  assert.deepEqual(errors, []);
  const s = transient(elements, tEnd, { points: 4000, ...opt });
  assert.equal(s.error, undefined);
  const v = s.nodes[node];
  return { ...s, v, at: (t) => { const k = (t / tEnd) * (v.length - 1); const i = Math.min(Math.floor(k), v.length - 2); return v[i] + (k - i) * (v[i + 1] - v[i]); } };
};
const cross = (f, a, b) => { const s = Math.sign(f(a)); for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (Math.sign(f(m)) === s) a = m; else b = m; } return a; };
const peakAt = (f, a, b, n = 4000) => { let best = a; for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; if (f(x) > f(best)) best = x; } return best; };

const cube = byId.kubus.netlist;
const between = (net, to) => {
  // Move ground to the second terminal by renaming nodes.
  const m = net.split('\n').map((l) => { const [n, a, b, v] = l.split(' '); const f = (x) => (x === '0' ? 'G' : x === to ? '0' : x); return n === 'I1' ? `I1 0 A ${v}` : `${n} ${f(a)} ${f(b)} ${v}`; });
  return run(m.join('\n')).nodes.A.re;
};
const grid = (m, n) => {
  const N = 1200; let s = 0;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const [x, y] = [-PI + (W * (i + 0.5)) / N, -PI + (W * (j + 0.5)) / N];
    s += (1 - Math.cos(m * x + n * y)) / (2 - Math.cos(x) - Math.cos(y));
  }
  return (1000 * s) / N ** 2;
};
const ladder = (cut) => {
  let net = 'V1 n0 0 16';
  for (let i = 1; i <= 30; i++) net += `\nRa${i} n${i - 1} n${i} 1k${i === cut ? '' : `\nRb${i} n${i} 0 2k`}`;
  return run(net);
};
const twoDep = byId['dua-dependen'].netlist;
const sts = 'V1 s 0 12\nR1 s a 4\nL1 a b 2\nI1 a b 3\nL2 b c 1\nR2 c 0 8\nRp b 0 1e5';
const rlc = 'R2 a 0 2\nL1 a b 1m\nI1 a b 3\nR3 b 0 2\nC1 b x 250u\nV2 x 0 6';
const chop = (() => {
  let v = 0; const dt = 1e-6; let out;
  for (let k = 0; k < 40; k++) {
    let sum = 0; let q = 0; let hi = v;
    for (let i = 0; i < 14000; i++) {
      const i1 = i < 8000 ? (12 - v) / 1000 : 0;
      v += (dt / 1e-5) * (i < 8000 ? i1 : -v / 500);
      q += i1 * dt; sum += v; hi = Math.max(hi, v);
    }
    out = [hi, v, (12 * q) / 14e-3, sum / 14000];
  }
  return out;
})();
const fault = byId['arus-gangguan'].netlist;
const coupled = (k, w) => abs(run(swap(byId['kopling-kritis'].netlist, 'K1 L1 L2 0.01', `K1 L1 L2 ${k}`), w).currents.R2);
const tripler = (n) => abs(run(swap(byId['pengali-frekuensi'].netlist, '4.24413', String(40 / (n * PI))), n * 1e4).nodes.out);
const seq = () => run(byId['urutan-fase'].netlist, 100 * PI);
const target = (w) => ((1 - w * w) * (9 - w * w)) / (w * (4 - w * w)); // Z(jw) = -j·this
const gyr = (w) => run(byId['induktor-tiruan'].netlist, w).nodes.in;
const twin = (f, k = 0) => abs(run(`${swap(swap(byId['twin-t'].netlist, 'C3 a 0', 'C3 a g'), 'R3 b 0', 'R3 b g')}\nE1 g 0 out 0 ${k}`, W * f).nodes.out);
const width = (k) => cross((f) => twin(f, k) - Math.SQRT1_2, 1591.55, 1e5) - cross((f) => twin(f, k) - Math.SQRT1_2, 1, 1591.55);
const wien = (w) => run('V1 o 0 1\nR1 o m 10k\nC1 m p 10n\nR2 p 0 20k\nC2 p 0 10n', w).nodes.p;
const tia = (cf, w) => {
  // Loop gain: drive the output, read the inverting input, times the op-amp's own gain.
  const b = run(`V1 o 0 1\nR1 o n 1meg\nC1 o n ${cf || 1e-20}\nC2 n 0 10p`, w).nodes.n;
  return mul(b, cx(0, -(W * 1e7) / w));
};
const tiaCross = (cf) => cross((w) => abs(tia(cf, w)) - 1, 1e5, 1e8);
const margin = (z) => 180 + (Math.atan2(z.im, z.re) * 180) / PI;
const poles = (w, f1 = 1e5) => {
  const c = 1 / (W * f1 * 1e3);
  return run(swap(byId['tiga-kutub'].netlist, '1.591549n', String(c)), w).nodes.e;
};
const relax = (() => {
  let v = 0; let o = 12; const dt = 1e-8; const rises = []; let sum = 0; let high = 0; let n = 0;
  for (let i = 0; rises.length < 4; i++) {
    v += ((o - v) / 1e-3) * dt;
    if (o > 0 && v > o / 3) o = -6;
    else if (o < 0 && v < o / 3) { o = 12; rises.push(i * dt); }
    if (rises.length >= 1) { sum += v; high += o > 0 ? 1 : 0; n++; }
  }
  return [3 / (rises[3] - rises[0]), (100 * high) / n, sum / n];
})();
const widlar = (iref) => run(swap(byId.widlar.netlist, 'I1 0 x 1m', `I1 0 x ${iref}`)).currents.RE.re;
const ce = run('V1 vcc 0 12\nR1 vcc b 47k\nR2 b 0 10k\nVb b e 0.7\nF1 c e Vb 100\nRC vcc c 4.7k\nRE e 0 1k');
const ceAc = run(`V1 s 0 1\nRs s x 1k\nVi x b 0\nR1 b 0 47k\nR2 b 0 10k\nRpi b q ${(100 * VT) / ce.currents.F1.re}\nVb q e 0\nF1 c e Vb 100\nRE e 0 100\nRC c 0 4.7k\nRL c 0 10k`);
/** Poles from the simulated response: fit 1 + a1 s + a2 s² at one frequency. */
const csPoles = () => {
  const w = 1e9; const h = run(byId.miller.netlist, w).nodes.d;
  const d = div(cx(-20, (20 * w * 20e-15) / 4e-3), h);
  const [a1, a2] = [d.im / w, (1 - d.re) / w ** 2];
  const q = Math.sqrt(a1 * a1 - 4 * a2);
  return [(a1 - q) / (2 * a2) / W, (a1 + q) / (2 * a2) / W];
};
const pad = byId['minimum-loss'].netlist;
/** Bounce by bounce along the line, tracking waves only. */
const bounce = (() => {
  const src = []; const load = []; let fwd = 0; let back = 0;
  // f(n): wave launched at even times 2nT; reflected at the load at (2n+1)T.
  let fwdNew = 10 * 50 / 75;
  for (let n = 0; n < 12; n++) {
    fwd += fwdNew; src.push(fwd + back);
    const r = fwdNew * 0.5; back += r; load.push(fwd + back);
    fwdNew = -r / 3;
  }
  return { src, load };
})();
const line = (z, bl) => { const t = cx(0, Math.tan(bl)); return div(plus(z, t), plus(cx(1), mul(z, t))); };
const stub = (d, l, k = 1) => {
  const y = plus(div(cx(1), line(cx(2, 1), W * d * k)), div(cx(1), cx(0, Math.tan(W * l * k))));
  return abs(div(plus(cx(1), cx(-y.re, -y.im)), plus(cx(1), y)));
};
const kT = 4 * 1.380649e-23 * 300;
/** Output noise density: push each source through the solver on its own. */
const noise = (rs) => {
  const net = (v, ip, im, rf, rg) => abs(run(`V1 s 0 ${v}\nRs s p ${rs}\nI1 0 p ${ip}\nI2 0 n ${im}\nRg n g 100\nVg g 0 ${rg}\nRf n f 10k\nVf o f ${rf}\nO1 o p n`).nodes.o);
  return Math.hypot(net(4e-9, 0, 0, 0, 0), net(0, 2e-12, 0, 0, 0), net(0, 0, 2e-12, 0, 0), net(Math.sqrt(kT * rs), 0, 0, 0, 0), net(0, 0, 0, Math.sqrt(kT * 1e4), 0), net(0, 0, 0, 0, Math.sqrt(kT * 100)));
};
const nf = (rs) => 10 * Math.log10((noise(rs) / 101) ** 2 / (kT * rs));

// Olympiad problems.
const integral = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
/** Euler midpoint steps of a state until stop(t, s). */
const step = (f, s, h, stop) => { let t = 0; while (!stop(t, s)) { const k = f(t, s); const m = f(t + h / 2, s.map((v, i) => v + (h / 2) * k[i])); s = s.map((v, i) => v + h * m[i]); t += h; } return [t, s]; };
const [EPS, MU] = [8.8541878e-12, 4e-7 * PI];
const rungs = (n, k = 1, end = 'R0 n0 0 1e12', leg = 40) => { let net = `V1 n0 0 1\n${end}`; for (let i = 1; i <= n; i++) net += `\nRa${i} n${i - 1} n${i} ${10 * k ** (i - 1)}\nRb${i} n${i} 0 ${leg * k ** (i - 1)}`; return run(net); };
const rIn = (s) => -1 / s.currents.V1.re;
const meter = (x) => run(byId['ol-norton'].netlist.replace('100meg', x)).voltages.R6.re;
const shell = (() => { const h = 1e-5; let [q, heat, half] = [0, 0, 0]; const vol = integral((r) => 1 / r ** 2, 0.02, 0.03) / (4 * PI); const pts = []; for (let i = 0; i < 2e5; i++) { const I = (2e-9 - q) / (EPS * 1e10); heat += I * I * 1e10 * vol * h; q += I * h * (1 - h / (2 * EPS * 1e10)); pts.push([q, heat]); } half = pts.findIndex((p) => p[1] > heat / 2) * h; return { heat, half, tau: pts.findIndex((p) => p[0] > 2e-9 * (1 - Math.exp(-1))) * h, vol: 1e10 * vol }; })();
const plates = (t, r) => { const E = (1e-2 * t) / (EPS * PI * 0.0025); return { V: E * 0.002, W: integral((x) => (EPS * E * E * 2 * PI * x) / 2, 0, r, 2000) * 0.002 }; };
const coil = (I) => integral((x) => ((MU * 2500 * I) ** 2 * 2 * PI * x) / (2 * MU), 0, 0.02, 2000) * 0.2;
const spheres = 'I1 0 a 1\nC1 a 0 1.1126500p\nL1 a b 2.5m\nR1 b 0 40';
const rlcQ = (Q, f0) => `V1 s 0 1\nR1 s a ${(W * f0 * 0.01) / Q}\nL1 a b 10m\nC1 b 0 ${1 / ((W * f0) ** 2 * 0.01)}`;
const cap = (Q, f0, f) => abs(run(rlcQ(Q, f0), W * f).nodes.b);
const cable = (load, v = 275e3) => { const s = run(`V1 a 0 ${v}\n${load}`, 100 * PI); return abs(s.currents.V1) ** 2 * ((2.8e-8 * 2e5) / (PI * 0.015 ** 2)); };
const four = (f, net = byId['ol-filter-empat'].netlist) => run(net, W * f).nodes.out;
const split = (() => { // before and after the switch: q on 2C, q on C, currents in L and 2L
  const h = 1e-9; const peak = step((t, [a, b, i]) => [-i, i, (a / 2e-6 - b / 1e-6) / 6e-3], [6e-6, 0, 0], h, (t, [a, b]) => a / 2e-6 <= b / 1e-6)[1];
  let s = [peak[0], peak[1], peak[2], peak[2]]; const top = [0, 0]; const seen = () => { top[0] = Math.max(top[0], Math.abs(s[2])); top[1] = Math.max(top[1], Math.abs(s[2] - s[3])); };
  step((t, [a, b, i, j]) => [-i, j, a / 2e-6 / 2e-3, -b / 1e-6 / 4e-3], s, h * 10, (t, x) => { s = x; seen(); return t > 5e-4; });
  return { U: peak[0] / 2e-6, I0: peak[2], top, part: (100 * (s[0] ** 2 / 4e-6 + 1e-3 * s[2] ** 2)) / (6e-6 ** 2 / 4e-6) };
})();
const magnet = (() => { const s = wave(byId['ol-magnet'].netlist, 60, 'a', { points: 60000 }); const iL = (k) => (3 - s.v[k]) / 6 - s.v[k] / 4; return { start: (3 - s.v[0]) / 6, t95: s.v.findIndex((_, k) => iL(k) > 0.475) * 1e-3, heat: s.v.reduce((a, v) => a + v * v / 4, 0) * 1e-3 }; })();
const thermal = (V) => { // switch by temperature, with current through the coil; returns the last full cycle
  let [i, hot, t] = [0, false, 0]; const h = 1e-6; const ups = []; let [top, warm, bottom] = [0, 0, 1e9];
  for (; t < 0.4 && ups.length < 4; t += h) { const T = (R) => (i * i * R) / 0.01; if (!hot && T(2) > 10) { hot = true; ups.push(t); warm = ups.length < 4 ? 0 : warm; } else if (hot && T(32) < 10) hot = false; const R = hot ? 32 : 2; top = Math.max(top, T(R)); if (ups.length) bottom = Math.min(bottom, T(R)); if (hot) warm += h; i += (h * (V - i * R)) / 0.04; }
  return { runs: ups.length >= 4, period: ups[3] - ups[2], top, warm, bottom };
};
const hotTime = (V) => { let i = Math.sqrt(0.05); let t = 0; while (i * i * 32 > 0.1) { i += (1e-7 * (V - 32 * i)) / 0.04; t += 1e-7; } return t; };
const spike = (E, from = 0) => { const h = 2e-10; let [u, on, t] = [from, false, 0]; const ups = []; const lows = []; let heat = 0; for (; t < 1e-4 && lows.length < 3; t += h) { if (!on && u >= 10) { on = true; ups.push(t); heat = 0; } else if (on && u <= 4) { on = false; lows.push(t); } if (on) heat += u * u * h; u += (h * ((E - u) / 4 - u / (on ? 1 : 10))) / 1e-6; } return { ups, lows, heat }; };
const bridge = (C) => { let v = 0; const h = 1e-7; let [lo, hi, top] = [99, 0, 0]; for (let k = 0; k < 6e5; k++) { const s = Math.abs(12 * Math.sin(100 * PI * k * h)) - 1.4; const next = v - (h * v) / (100 * C); const i = s > next ? (C * (s - next)) / h : 0; v = Math.max(s, next); if (k > 5e5) { lo = Math.min(lo, v); hi = Math.max(hi, v); top = Math.max(top, i); } } return [hi - lo, top]; };
const gammaOf = (net) => { const z = run(`I1 0 in 1\n${net}`, W * 150e6).nodes.in; return div(plus(z, cx(-50)), plus(z, cx(50))); };
const gap = (a, b) => abs(plus(a, cx(-b.re, -b.im)));
const reader = (R) => `L1 in a 2.2515819u\nC1 a 0 0.5p\nR1 a 0 ${R}`;

const charles = (() => { // the exact formula: 1/V² is a parabola in f², read off at three points by elimination
  const [a, b, c] = [[4900, 2.333], [5000, 5.072], [5100, 2.537]].map(([f, v]) => [f * f, 1 / (v * v)]);
  const k = ((c[1] - a[1]) / (c[0] - a[0]) - (b[1] - a[1]) / (b[0] - a[0])) / (c[0] - b[0]);
  const m = (b[1] - a[1]) / (b[0] - a[0]) - k * (a[0] + b[0]);
  const n = a[1] - k * a[0] ** 2 - m * a[0]; // n = 1/V0², k = n / f0⁴, m = n (1/Q² - 2) / f0²
  const f0 = (n / k) ** 0.25;
  return { f0, Q: 1 / Math.sqrt((m * f0 * f0) / n + 2) };
})();

const CHECK = {
  'ol-tangga': [() => rIn(rungs(40, 1, undefined, 10)), () => rIn(rungs(40)), () => { const s = rungs(40); let n = 1; while (s.nodes[`n${n}`].re > 0.01) n++; return n; }, () => { const far = rIn(rungs(40)); let n = 1; while (rIn(rungs(n)) > 1.01 * far) n++; return n; }, () => rIn(rungs(30, 2))],
  'ol-norton': [() => -meter('1e12'), () => -meter('1e-3') / 1e-3, () => cross((r) => meter(String(r)) - meter('1e12') / 2, 1e3, 1e5), () => -meter('81k'), () => { const p = (r) => meter(String(r)) ** 2 / r; return p(peakAt(p, 1e3, 3e4)); }],
  'ol-cangkang': [() => shell.tau, () => step((t, [q]) => [(2e-9 - q) / (EPS * 1e10)], [0], 1e-5, (t) => t >= 0.1)[1][0] * 1e9, () => { const s = step((t, [q]) => [(2e-9 - q) / (EPS * 1e10)], [0], 1e-6, (t) => t > 5e-5); return s[1][0] / s[0]; }, () => shell.vol, () => shell.heat, () => shell.half],
  'ol-poynting': [() => { const B = (MU * integral((x) => 5e-6 * 20 * 2 * PI * x, 0, 0.01)) / (2 * PI * 0.01); return ((1e5 * B) / MU) * 2 * PI * 0.01; }, () => plates(1e-6, 0.05).V, () => (plates(1.001e-6, 0.025).W - plates(0.999e-6, 0.025).W) / 2e-9, () => (coil(2.001) - coil(1.999)) / (0.002 / 50), () => integral((x) => MU * 2500 * 50 * 2 * PI * x, 0, 0.02), () => cross((d) => { const r = d / 2000; return (4 * 1e-7) / (PI * r * r) - 2 * PI * r * 5.670374e-8 * 600 ** 4; }, 0.01, 2)],
  'ol-bola-solenoida': [() => 1 / (2 * integral((u) => 1 / (4 * PI * EPS), 0, 1 / 0.02)), () => { const n = 100 / (2 * PI * 0.01) / 0.4; return 2 * integral((x) => ((MU * n) ** 2 * 2 * PI * x) / (2 * MU), 0, 0.01) * 0.4; }, () => peakAt((f) => abs(run('I1 0 a 1\nC1 a 0 1.11265p\nL1 a b 2.5m\nR1 b 0 400', W * f).nodes.a), 2.9e6, 3.1e6, 20000),
    () => { const c = 2 * PI * EPS * 0.02; const s = step((t, [q, i]) => [-i, q / c / 2.5e-3], [2000 * c, 0], 1e-11, (t, [q]) => q <= 0); return s[1][1]; }, () => { // half-power width of the resonance gives the decay
      const g = (f) => abs(run(spheres, W * f).nodes.a); const f0 = peakAt(g, 3.0155e6, 3.0205e6, 5000); const m = g(f0) / Math.SQRT2; const wide = cross((f) => g(f) - m, f0, f0 + 5e3) - cross((f) => g(f) - m, f0 - 5e3, f0); return ((f0 / wide) * Math.log(2)) / W; }],
  'ol-mengukur-q': [() => cross((q) => cap(q, 1000, 1000) - 80, 10, 500),
    () => cross((f0) => cap(80, f0, 2000) - 1, 1200, 1700),
    () => { const C = 1 / ((W * 1414.27) ** 2 * 0.01); return cross((r) => abs(run(`V1 s 0 1\nR1 s a ${r}\nL1 a b 10m\nC1 b 0 ${C}`, W * 1414.27).nodes.b) - 80, 0.1, 10); },
    () => { const w0 = W * 1414.27; let far = 0; step((t, [v, i]) => [i, -w0 * w0 * v - (w0 / 80) * i], [1, 0], 1e-8, (t, [v, i]) => { far = -v; return t > 1e-5 && i >= 0; }); return 100 * (1 - far); },
    () => charles.f0,
    () => charles.Q,
    () => { const g = (f) => cap(80, 1414.27, f); const m = g(1414.27) / Math.SQRT2; return cross((f) => g(f) - m, 1414.27, 1440) - cross((f) => g(f) - m, 1390, 1414.27); },
    () => { const v = (f) => abs(run(rlcQ(80, 1414.27), W * f).voltages.R1); return v(1414.27 * 1.01) / v(1414.27); }],
  'ol-jaringan': [() => abs(run(`V1 a 0 275k\nR1 a 0 ${275e3 ** 2 / 3e8}`, 100 * PI).currents.V1), () => cable(`R1 a 0 ${275e3 ** 2 / 3e8}`), () => cable(`R1 a 0 ${275e3 ** 2 / 3e8}\nL1 a 0 0.6`), () => peakAt((c) => -cable(`R1 a 0 ${275e3 ** 2 / 3e8}\nL1 a 0 0.6\nC1 a 0 ${c}`), 1e-6, 4e-5), () => 230 / (100 * PI * integral((y) => (MU * (3e8 / 275e3) * 50) / (2 * PI * y), 26, 30)), () => cable(`R1 a 0 ${500e3 ** 2 / 3e8}`, 500e3)],
  'ol-filter-empat': [() => peakAt((f) => -abs(four(f)), 1000, 2500), () => Math.min(...Array.from({ length: 3000 }, (_, i) => abs(four(1000 + i / 2)))), () => { const p = (f) => (Math.atan2(four(f).im, four(f).re) * 180) / PI; return p(peakAt(p, 1600, 9000)); }, () => peakAt((f) => Math.atan2(four(f).im, four(f).re), 1600, 9000, 8000), () => peakAt((f) => -abs(four(f, 'V1 in 0 1\nR1 in out 10k\nL1 in out 160m\nR2 out m 10k\nL2 m 0 160m')), 5000, 15000)],
  'ol-opamp': [() => run('V1 p 0 1\nE1 o 0 p n 1000\nR1 o n 15k\nR2 n 0 1k').nodes.o.re, ...['1k', '1.05k'].map((x) => () => run(`V1 a 0 2\nV2 b 0 3.5\nR1 a n 1k\nR2 n o 1k\nR3 b p 1k\nR4 p 0 ${x}\nO1 o p n`).nodes.o.re),
    () => { let s = 0; for (let k = 1; k < 4000; k += 2) s += (16 / (PI * k) ** 2) * Math.sin((k * PI) / 2) * abs(run('V1 a 0 1\nC1 a n 100n\nR1 n o 10k\nO1 o 0 n', W * 100 * k).nodes.o) * Math.sin((k * PI) / 2) * Math.sin((k * PI) / 2); return s; }, // Fourier series of the triangle, term by term
    () => cross((f) => abs(run('V1 a 0 1\nC1 a n 100n\nR1 n o 10k\nE1 o 0 0 n 1000', W * f).nodes.o) / (W * f * 1e-3) - Math.SQRT1_2, 1e4, 1e6), () => wave('V1 a 0 1\nR1 a n 10k\nC1 n o 100n\nO1 o 0 n', 4e-3, 'o').at(2e-3)],
  'ol-saklar-lc': [() => split.U, () => split.I0, () => split.top[0], () => split.top[1], () => split.part],
  'ol-magnet': [() => magnet.start, () => magnet.t95, () => magnet.heat, () => step((t, [i]) => [-(4 * 0.5) / 8], [20], 0.01, (t, [i]) => i <= 0)[0], () => step(() => [(4 * 0.5) / 8], [20], 0.01, (t, [i]) => i >= 30)[0], () => step((t, [i]) => [(-i * 1e-10) / 8], [1], 1e4, (t, [i]) => i <= 0.999)[0]],
  'ol-osilasi-termal': [() => cross((v) => (thermal(v).runs ? 1 : -1), 0.4, 0.7), () => cross((v) => (thermal(v).runs ? 1 : -1), 1.2, 2), () => thermal(0.8944272).top, () => thermal(0.8944272).period, () => { const s = thermal(0.8944272); return (100 * hotTime(0.8944272)) / s.period; }],
  'ol-neuristor': [() => cross((i) => 18 - 4 * i - (10 + ((i - 1) * (4 - 10)) / (4 - 1)), 1, 4), () => cross((e) => (spike(e).ups.length > 1 ? 1 : -1), 12, 18), () => { const s = spike(18); return s.lows[1] - s.ups[1]; }, () => { const s = spike(18); return 1 / (s.ups[2] - s.ups[1]); }, () => { const s = spike(18); return s.heat / (s.ups[2] - s.ups[1]); }, () => { const s = spike(18); return (3e8 * (s.ups[2] - s.ups[1])) / 4; }, () => spike(18, 120 / 14).ups[0]],
  'ol-penyearah': [() => { let n = 0; for (let i = 0; i < 1e5; i++) if (12 * Math.sin((PI * (i + 0.5)) / 1e5) > 1.4) n++; return n / 1e3; }, () => integral((x) => Math.max(0, 12 * Math.sin(PI * x) - 1.4), 0, 1), () => bridge(1e-3)[0], () => bridge(1e-3)[1]],
  'ol-reflektometri': [() => 299792458 / Math.sqrt(2.25), () => { const n = 400; const c = (q) => { let s = 0; for (let i = 0; i < n; i++) s += Math.log(q) / n; return (2 * PI * EPS * 2.25) / s; }; return cross((q) => Math.sqrt((MU * EPS * 2.25) / c(q) ** 2) - 50, 1.1, 20); }, () => 1 / ((299792458 / 1.5) * 50), () => gap(gammaOf('R1 in 0 200k'), gammaOf('R1 in 0 1e14')), () => cross((l) => run(`I1 0 in 1\nL1 in a ${l}\nC1 a 0 0.5p`, W * 150e6).nodes.in.im, 1e-7, 1e-5), () => run(`I1 0 in 1\n${reader('200k')}`, W * 150e6).nodes.in.re, () => gap(gammaOf(reader('200k')), gammaOf(reader('1e14')))],
  kubus: [() => run(cube).nodes.A.re, () => between(cube, 'C'), () => between(cube, 'B'), () => between(swap(cube, 'R1 A B 12', 'R1 A B 1e9'), 'B')],
  kisi: [() => grid(1, 0), () => 1 / (1 / grid(1, 0) - 1 / 1000), () => grid(1, 1), () => grid(2, 0)],
  tangga: [() => -16 / ladder().currents.V1.re, () => ladder().nodes.n3.re, () => ladder(3).nodes.n3.re, () => -16 / ladder(3).currents.V1.re],
  'dua-dependen': [() => run(twoDep).nodes.o.re, () => run(twoDep).nodes.o.re / run(`${twoDep}\nVs o 0 0`).currents.Vs.re, () => run(`${twoDep}\nRL o 0 18`).power.RL, () => -run(`${twoDep}\nRL o 0 18`).power.G1],
  'kotak-hitam': [
    () => { // the π network really gives the three measurements
      const n = 'R12 a b 5\nR10 a 0 5\nR20 b 0 5\nV1 a 0 10';
      assert.ok(Math.abs(run(`${n}\nVs b 0 0`).currents.V1.re + 4) < 1e-9 && Math.abs(run(`${n}\nVs b 0 0`).currents.Vs.re - 2) < 1e-9 && Math.abs(run(n).currents.V1.re + 3) < 1e-9);
      return -run('R12 a b 5\nR10 a 0 5\nR20 b 0 5\nVa a 0 0\nVb b 0 1').currents.Vb.re;
    }, () => run(byId['kotak-hitam'].netlist).power.RL, () => -20 / run(byId['kotak-hitam'].netlist).currents.V2.re],
  'dua-induktor': [() => wave(sts, 0.02, 'c').at(1e-3) / 8, () => { const s = wave(sts, 2e-3, 'b', { points: 20000 }); return s.v.reduce((a, v, i) => a + (v - s.nodes.c[i]), 0) * 1e-7; },
    () => { const s = wave(sts, 1e-4, 'b', { points: 20000 }); return (s.v.reduce((a, v) => a + (v * v) / 1e5, 0) - s.v[0] ** 2 / 2e5) * 5e-9; }, () => wave(sts, 0.5, 'c').at(0.25) / 8],
  'saklar-rlc': [() => { const s = wave(rlc, 1e-6, 'b'); return (s.nodes.a[0] - s.v[0]) / 1e-3; }, () => { const s = wave(rlc, 1.5e-3, 'b'); return cross(s.at, 1e-4, 1.5e-3); },
    () => Math.min(...wave(rlc, 3e-3, 'b').v), () => wave(rlc, 8e-3, 'b').v.reduce((a, v) => a + (v * v) / 2, 0) * 2e-6],
  periodik: chop.map((_, i) => () => [chop[0], chop[1], chop[2], chop[3]][i]),
  'arus-gangguan': [
    () => abs(run(fault, 100 * PI).currents.R1),
    () => { // the angle with the smallest offset: compare peaks of the first two half cycles
      const off = (a) => { const s = wave(fault.replace('-95.71', String(a - 90)), 0.02, 'a', { omega: 100 * PI }); const v = wave(fault.replace('-95.71', String(a - 90)), 0.02, 's', { omega: 100 * PI }).v; const i = v.map((x, k) => (x - s.v[k]) / 0.1); return Math.max(...i) + Math.min(...i); };
      return cross(off, 60, 120);
    },
    () => { const s = wave(fault, 0.02, 'a', { omega: 100 * PI }); return (wave(fault, 0.02, 's', { omega: 100 * PI }).at(0.01) - s.at(0.01)) / 0.1; },
    () => { const s = wave('I1 0 a 1\nR1 a 0 0.1\nL1 a 0 3.1831m', 0.2, 'a'); return cross((t) => s.at(t) / 0.1 - 0.05, 1e-3, 0.19); }],
  'urutan-fase': [() => abs(seq().nodes.n), () => abs(seq().voltages.R1), () => abs(seq().voltages.R2), () => seq().power.R1 / seq().power.R2],
  'kopling-kritis': [() => peakAt((k) => coupled(k, 1e7), 0.002, 0.05, 480), () => coupled(0.01, 1e7) ** 2 * 5, () => coupled(0.03, 1e7),
    () => (peakAt((w) => coupled(0.03, w), 1.0005e7, 1.03e7, 1500) - peakAt((w) => coupled(0.03, w), 0.97e7, 0.9995e7, 1500)) / W],
  'pengali-frekuensi': [() => tripler(3), () => tripler(1), () => tripler(5), () => (100 * Math.hypot(tripler(1), tripler(5))) / tripler(3)],
  'sintesis-lc': [
    () => { for (const w of [0.5, 1.7, 5]) assert.ok(Math.abs(run('I1 0 in 1\nL1 in a 1\nC1 a b 0.4444444\nL2 b 0 0.9375\nC2 b 0 0.2666667', w).nodes.in.im + target(w)) < 1e-4); return 0.9375; },
    () => { for (const w of [0.5, 1.7, 5]) assert.ok(Math.abs(run(byId['sintesis-lc'].netlist, w).nodes.in.im + target(w)) < 1e-4); return 0.1666667; },
    () => 0.2777778,
    () => { const z = (l) => run(`I1 0 in 1\nL1 in a ${600 / 1e5}\nC2 a 0 ${1 / 6 / 6e7}\nL3 a b ${l}\nC4 b 0 ${1 / 3.6 / 6e7}`, 0.5e5).nodes.in.im; return cross((l) => z(l) + 600 * target(0.5), 1e-3, 3e-2); }],
  'induktor-tiruan': [() => gyr(1).im, () => peakAt((f) => gyr(W * f).im / gyr(W * f).re, 300, 800) , () => { const z = gyr(3162.28); return z.im / z.re; }, () => 1 / (3162.28 * gyr(3162.28).im)],
  'twin-t': [() => peakAt((f) => -twin(f), 1000, 2000, 10000), () => twin(2e4 / W), () => width(0), () => 100 * cross((q) => width(1 - q) - 100, 0.002, 0.1)],
  wien: [() => 1 / wien(cross((w) => wien(w).im, 1e3, 1e5)).re, () => cross((w) => wien(w).im, 1e3, 1e5) / W,
    () => { // start the loop with a short current kick and fit the growth of the peaks
      const s = wave('E1 o 0 p 0 2.6\nR1 o m 10k\nC1 m p 10n\nR2 p 0 20k\nC2 p 0 10n\nI1 0 p 1u', 0.012, 'p', { points: 12000 });
      const slope = s.v.map((v, i) => v - s.v[Math.max(0, i - 1)]); // removes the constant offset
      const peaks = slope.map((v, i) => [i, v]).filter(([i, v]) => i > 3000 && v > 0 && v > slope[i - 1] && v >= slope[i + 1]);
      const [[i1, v1], [i2, v2]] = [peaks[0], peaks[peaks.length - 1]];
      return (Math.log(2) * (i2 - i1) * 1e-6) / Math.log(v2 / v1);
    }],
  cmrr: [() => run(byId.cmrr.netlist.replace('4.9975', '5').replace('5.0025', '5')).nodes.out.re,
    () => { const g = (a, b) => run(byId.cmrr.netlist.replace('4.9975', a).replace('5.0025', b)).nodes.out.re; return 20 * Math.log10(Math.abs(g('-0.5', '0.5') / g('1', '1'))); }, () => run(byId.cmrr.netlist).nodes.out.re],
  fotodioda: [() => tiaCross(0) / W, () => margin(tia(0, tiaCross(0))), () => cross((c) => (180 / PI) * Math.atan(tiaCross(0) * 1e6 * c) - 45, 1e-14, 1e-11), () => margin(tia(byId.fotodioda.parts[2].answer, tiaCross(byId.fotodioda.parts[2].answer)))],
  'tiga-kutub': [() => cross((w) => (poles(w).im > 0 ? 1 : -1), W * 1e6, W * 9e6) / W, () => -1 / (1e4 * poles(W * Math.sqrt(11.1) * 1e6).re),
    () => cross((f) => { const T = (w) => { const z = poles(w, f); return cx(1000 * z.re, 1000 * z.im); }; return margin(T(cross((w) => abs(T(w)) - 1, 1e3, 1e8))) - 45; }, 100, 1e4)],
  relaksasi: [0, 1, 2].map((i) => () => relax[i]),
  widlar: [() => cross((r) => run(swap(byId.widlar.netlist, '11.9044k', String(r))).currents.RE.re - 1e-5, 1e3, 1e5), () => widlar(2e-3), () => (Math.log(widlar(1.01e-3) / widlar(0.99e-3)) / Math.log(1.01 / 0.99)),
    () => run(`I1 0 c 1\nR1 c e 10meg\nG1 c e 0 e ${1e-5 / VT}\nRE e 0 11.9044k`).nodes.c.re],
  'common-emitter': [() => ce.currents.F1.re, () => ce.nodes.c.re - ce.nodes.e.re, () => ceAc.nodes.b.re / ceAc.currents.Vi.re, () => ceAc.nodes.c.re],
  miller: [() => csPoles()[0], () => csPoles()[1], () => { const f = (w) => run(swap(byId.miller.netlist, 'G1 d 0 g 0 4m', 'G1 d 0 g 0 0'), w).nodes; const w = 1e9; const n = f(w); return (4e-3 / (abs(run(byId.miller.netlist.replace('Cgd g d 20f', 'Cgd g d 20f\nVx d 0 0').replace('CL d 0 100f\n', '').replace('G1 d 0 g 0 4m', 'G1 d 0 g 0 0'), w).currents.Cgd) / abs(run(byId.miller.netlist.replace('Cgd g d 20f', 'Cgd g d 20f\nVx d 0 0'), w).nodes.g)) * w) / W + 0 * n.d.re; }],
  'minimum-loss': [() => cross((r1) => { const r2 = 1 / (1 / 50 - 1 / (r1 + 75)); return r1 + 1 / (1 / r2 + 1 / 50) - 75; }, 1, 74), () => { const s = run(pad); assert.ok(Math.abs(s.nodes.a.re / s.currents.R1.re - 75) < 1e-3); return 1 / (1 / 50 - 1 / (s.voltages.R1.re / s.currents.R1.re + 75)); },
    () => { const s = run(pad); return 10 * Math.log10((s.nodes.a.re * s.currents.R1.re) / s.power.RL); },
    () => { const z = run('I1 0 b 1\nR1 a b 43.3013\nR2 b 0 86.6025\nRx a 0 1e12').nodes.b.re; return -20 * Math.log10((z - 50) / (z + 50)); }],
  pantulan: [() => bounce.load[1], () => bounce.src[1], () => 1 + 2 * bounce.load.findIndex((_, i) => bounce.load.slice(i).every((v) => Math.abs(v / (1500 / 175) - 1) < 0.01)), () => wave('V1 s 0 10\nR1 s a 50\nC1 a 0 100p', 2e-8, 'a').at(5e-9)],
  stub: [() => { let [hi, lo] = [0, 9]; for (let i = 0; i < 5000; i++) { const y = plus(cx(1), div(cx(100, 50), cx(50))); const g = div(plus(div(cx(100, 50), cx(50)), cx(-1)), y); const a = (4 * PI * i) / 5000; const v = abs(plus(cx(1), mul(g, cx(Math.cos(a), Math.sin(a))))); hi = Math.max(hi, v); lo = Math.min(lo, v); } return hi / lo; },
    () => { assert.ok(stub(byId.stub.parts[1].answer, 0.125) < 1e-9); return cross((d) => div(cx(1), line(cx(2, 1), W * d)).re - 1, 0.1, 0.24); }, () => peakAt((l) => -stub(byId.stub.parts[1].answer, l), 0.01, 0.24, 2300), () => stub(byId.stub.parts[1].answer, 0.125, 1.1)],
  'derau-penguat': [() => noise(1e3) / 101, () => { let s = 0; for (let f = 50; f < 5e7; f += 100) s += 100 / (1 + (f / 1e5) ** 2); return noise(1e3) * Math.sqrt(s); }, () => nf(1e3), () => peakAt((x) => -nf(x), 500, 5000, 900)],
};

test('exam answers agree with an independent computation', () => {
  assert.deepEqual(Object.keys(CHECK).sort(), Object.keys(byId).sort());
  const bad = [];
  for (const x of EXAMS) {
    assert.equal(CHECK[x.id].length, x.parts.length, x.id);
    x.parts.forEach((q, i) => {
      let v;
      try { v = CHECK[x.id][i](); } catch (e) { v = e.message; }
      if (!(Math.abs(v - q.answer) <= Math.abs(q.answer) * 0.01)) bad.push(`${x.id} ${i + 1}: ${q.answer} vs ${v}`);
    });
  }
  assert.deepEqual(bad, []);
});

test('exam problems are complete, bilingual and renderable', () => {
  const lessons = new Set(CIRCUIT_LESSONS.map((l) => l.id));
  assert.equal(Object.keys(byId).length, EXAMS.length);
  for (const x of EXAMS) {
    assert.ok(lessons.has(x.lesson), x.id);
    assert.ok(en.exam.topics[x.topic], x.topic);
    assert.ok(x.parts.length >= 3, x.id);
    if (x.netlist) run(x.netlist, x.omega);
    for (const t of [x.title, x.ask, x.hint, ...x.parts.flatMap((q) => [q.q, q.sol])]) {
      for (const s of [t.id, t.en]) {
        assert.ok(s, x.id);
        assert.equal((s.match(/\$/g) || []).length % 2, 0, s);
        for (const m of s.matchAll(/\$([^$]+)\$/g)) katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' });
      }
    }
    // What the page shows as the answer must itself be accepted.
    for (const q of x.parts) assert.equal(checkAnswer(showAnswer(q.answer, q.unit), q.answer, q.tol), 'right', `${x.id}: ${showAnswer(q.answer, q.unit)}`);
  }
});
