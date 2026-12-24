import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNetlist, solve, abs } from '../src/lib/mna.js';
import { bode, transient } from '../src/lib/sim.js';

const near = (a, b, tol, msg = '') => assert.ok(Math.abs(a - b) <= tol, `${msg} ${a} vs ${b}`);
const net = (t) => { const p = parseNetlist(t); assert.deepEqual(p.errors, []); return p.elements; };
/** Worst difference between a simulated node and its formula. */
const worst = (r, node, f) => Math.max(...r.t.slice(1).map((t, i) => Math.abs(r.nodes[node][i + 1] - f(t))));

test('transient matches closed forms', () => {
  const rc = transient(net('V1 a 0 10\nR1 a b 10k\nC1 b 0 100u'), 5);
  assert.ok(worst(rc, 'b', (t) => 10 * (1 - Math.exp(-t))) < 1e-3);
  const rl = transient(net('V1 a 0 10\nR1 a b 5\nL1 b 0 10m'), 10e-3);
  assert.ok(worst(rl, 'b', (t) => 10 * Math.exp(-500 * t)) < 1e-2);
  const [al, wd] = [2000, Math.sqrt(1e8 - 4e6)];
  const rlc = transient(net('V1 a 0 10\nR1 a b 40\nL1 b c 10m\nC1 c 0 1u'), 2.5e-3, { sub: 10 });
  assert.ok(worst(rlc, 'c', (t) => 10 - 10 * Math.exp(-al * t) * (Math.cos(wd * t) + (al / wd) * Math.sin(wd * t))) < 0.02);
  const sine = transient(net('V1 a 0 1\nR1 a b 1k\nC1 b 0 1u'), 20e-3, { omega: 1000 });
  assert.ok(worst(sine, 'b', (t) => 0.5 * (Math.cos(1000 * t) + Math.sin(1000 * t) - Math.exp(-1000 * t))) < 1e-3);
});

test('a sine transient settles on the phasor answer, source phase included', () => {
  const n = net('V1 a 0 2 30\nR1 a b 100\nL1 b c 20m\nC1 c 0 5u');
  const w = 3000; const T = 40e-3;
  const z = solve(n, w).nodes.c;
  const r = transient(n, T, { omega: w, sub: 20 });
  near(r.nodes.c.at(-1), z.re * Math.cos(w * T) - z.im * Math.sin(w * T), 5e-3);
});

test('controlled sources', () => {
  // Same amplifier three ways: v(o) = -10 with 1 mA (= 1 V / 1k) or 1 V as control.
  near(solve(net('V1 a 0 1\nR1 a 0 1k\nG1 o 0 a 0 10m\nR2 o 0 1k')).nodes.o.re, -10, 1e-9);
  near(solve(net('V1 a 0 1\nVs a b 0\nR1 b 0 1k\nF1 o 0 Vs 10\nR2 o 0 1k')).nodes.o.re, -10, 1e-9);
  near(solve(net('V1 a 0 1\nVs a b 0\nR1 b 0 1k\nH1 o 0 Vs 5k\nR2 o 0 1k')).nodes.o.re, 5, 1e-9);
  assert.equal(parseNetlist('R1 a 0 1\nF1 a 0 R1 2').errors[0].code, 'control');
  assert.equal(parseNetlist('L1 a 0 1\nL2 b 0 1\nK1 L1 L2 1.5').errors[0].code, 'coupling');
});

test('coupled inductors: input impedance and dot convention', () => {
  const r = solve(net('I1 0 a 1\nL1 a 0 10m\nL2 b 0 40m\nK1 L1 L2 0.5\nRL b 0 30'), 1000);
  near(r.nodes.a.re, 1.2, 1e-9); near(r.nodes.a.im, 8.4, 1e-9);
  const t = solve(net('V1 a 0 1\nL1 a 0 1\nL2 b 0 4\nK1 L1 L2 1\nRL b 0 1k'), 1000);
  near(t.nodes.b.re, 2, 1e-6);
});

test('diode: DC point satisfies both equations, hard starts converge', () => {
  for (const [v, r, is] of [[5, 1000, 1e-14], [0.3, 100, 1e-14], [100, 1, 1e-14], [-5, 1000, 1e-14], [5, 1e6, 1e-9]]) {
    const s = solve(net(`V1 a 0 ${v}\nR1 a b ${r}\nD1 b 0 ${is}`));
    const vd = s.nodes.b.re;
    near((v - vd) / r, is * (Math.exp(vd / 0.02585) - 1), 1e-6 * Math.max(1e-3, Math.abs(v / r)), `${v} V`);
  }
  assert.equal(solve(net('V1 a 0 1\nD1 a 0'), 10).error, 'nonlinear');
  // Series string and a bridge.
  const s = solve(net('V1 a 0 5\nR1 a b 1k\nD1 b c\nD2 c 0'));
  near(s.nodes.b.re, 2 * s.nodes.c.re, 1e-6);
  const b = solve(net('V1 a b 10\nD1 a p\nD2 b p\nD3 0 a\nD4 0 b\nRL p 0 1k'));
  assert.ok(b.nodes.p.re > 8.4 && b.nodes.p.re < 8.8, `bridge ${b.nodes.p.re}`);
});

test('peak rectifier holds its charge', () => {
  const r = transient(net('V1 in 0 10\nD1 in out\nR1 out 0 10k\nC1 out 0 10u'), 0.1, { omega: 314.159 });
  const tail = r.nodes.out.slice(-160);
  assert.ok(Math.max(...tail) < 9.6 && Math.max(...tail) > 9.1);
  const ripple = Math.max(...tail) - Math.min(...tail);
  assert.ok(ripple > 1.2 && ripple < 1.95, `ripple ${ripple}`); // I/(fC) ≈ 1.87 is an upper bound
});

test('bode: slope, corner, unwrapped phase', () => {
  const r = bode(net('V1 in 0 5\nR1 in a 1k\nC1 a 0 1u\nR2 a b 100k\nC2 b 0 10n'), 'b', 1, 1e6);
  assert.ok(Math.abs(r.db[0]) < 0.01);
  near(r.phase.at(-1), -180, 1);
  near(r.db.at(-1), -20 * Math.log10(1e6), 0.3);
  assert.equal(bode(net('V1 a 0 1\nR1 a 0 1'), 'zz', 1, 10).error, 'node');
  assert.ok(abs({ re: 3, im: 4 }) === 5);
});

test('numbers quoted in the lessons', () => {
  const at = (text, node, w) => solve(net(text), w).nodes[node].re;
  const edges = []; // cube of 1 Ω, corners as bit masks
  for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) edges.push(`R${edges.length} ${a} ${a | b} 1`);
  near(at(`I1 0 7 1\n${edges.join('\n')}`, '7'), 5 / 6, 1e-12);
  near(at('I1 0 e 1\nVs 0 c 0\nR1 c e 1k\nF1 0 e Vs 99\nR2 e 0 100', 'e'), 100 / 11, 1e-9);
  near(at('I1 0 d 1\nG1 d x 0 x 2m\nR1 d x 50k\nR2 x 0 50k', 'd'), 5.1e6, 1e-3);
  const h = (r2) => at(`V1 a 0 12\nR1 a b 1k\nR2 b 0 ${r2}`, 'b');
  near((h(2001) - h(1999)) / 2, 1.3333e-3, 1e-7);
  const ps = solve(net('V1 a 0 1\nR1 a b 1\nC1 b 0 1\nR2 b c 1\nC2 c 0 1\nR3 c d 1\nC3 d 0 1'), Math.sqrt(6)).nodes.d;
  near(ps.re, -1 / 29, 1e-12); near(ps.im, 0, 1e-12);
});

test('a jump at t = 0 does not overshoot', () => {
  const r = transient(net('V1 in 0 10\nD1 in out\nR1 out 0 1k\nC1 out 0 100u'), 0.08, { omega: 314.159 });
  assert.ok(Math.max(...r.nodes.out) < 9.6, `peak ${Math.max(...r.nodes.out)}`);
  const c = transient(net('V1 a 0 10\nR1 a b 9k\nC1 a b 2n\nR2 b 0 1k\nC2 b 0 2n'), 1e-6); // capacitive divider: 5 V at once
  near(c.nodes.b[0], 5, 0.02); near(Math.max(...c.nodes.b), 5, 0.02);
});
