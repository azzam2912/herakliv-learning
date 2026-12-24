// Time-domain simulation and frequency sweeps on top of the MNA solver.
import { abs, assemble, deg, diodesOf, factor, newton, solve } from './mna.js';

/**
 * Transient from the zero state (empty capacitors, no inductor current at t = 0).
 * omega = 0: sources switch on as steps. omega > 0: they are value·cos(ωt + φ) from t = 0.
 *
 * MNA gives C x' + G x = b(t). It is integrated with BDF2 (Gear's second-order method), which
 * has no numerical ringing. Backward Euler takes the first two steps: values may jump at t = 0, and
 * BDF2 must not extrapolate across the jump. `sub` steps are taken per point.
 * Returns { t, nodes: { name: number[] } } or { error }.
 */
export function transient(elements, tEnd, { omega = 0, points = 400, sub = 5 } = {}) {
  if (!elements.length) return { error: 'empty' };
  if (!elements.some((e) => e.nodes.includes('0'))) return { error: 'ground' };
  const g = assemble(elements, 0);
  const n = g.size;
  const G = g.A.map((r) => r.map((z) => z.re));
  // A(ω) = G + jωC, so the imaginary part at ω = 1 is C. Phases only enter through b.
  const c = assemble(elements, 1);
  const C = c.A.map((r) => r.slice(0, n).map((z) => z.im));
  const cos = c.A.map((r) => r[n].re);
  const sin = c.A.map((r) => r[n].im);
  const b = (t) => (omega ? cos.map((u, i) => u * Math.cos(omega * t) - sin[i] * Math.sin(omega * t)) : G.map((r) => r[n]));
  const diodes = diodesOf(elements, g.idx);
  const h = tEnd / (points * sub);

  const system = (k) => G.map((r, i) => r.slice(0, n).map((u, j) => u + (k * C[i][j]) / h));
  const euler = system(1);
  const bdf = system(1.5);
  const luEuler = diodes.length ? null : factor(euler, n);
  const luBdf = diodes.length ? null : factor(bdf, n);
  if (!diodes.length && !(luEuler && luBdf)) return { error: 'singular' };

  let x = Array(n).fill(0);
  let prev = x;
  const t = [0];
  const track = [];
  for (let step = 1; step <= points * sub; step++) {
    const start = step <= 2;
    const past = start ? x : x.map((u, i) => 2 * u - 0.5 * prev[i]);
    const z = b(step * h).map((u, i) => {
      let q = u;
      for (let j = 0; j < n; j++) if (C[i][j]) q += (C[i][j] / h) * past[j];
      return q;
    });
    const next = diodes.length
      ? newton((start ? euler : bdf).map((r, i) => [...r, z[i]]), n, diodes, x)
      : (start ? luEuler : luBdf)(z);
    if (!next || next.some((u) => !Number.isFinite(u))) return { error: 'singular' };
    if (step === 1) track.push(next); // value just after t = 0
    prev = x;
    x = next;
    if (step % sub === 0) { t.push(step * h); track.push(x); }
  }
  return { t, nodes: Object.fromEntries(g.free.map((name, i) => [name, track.map((v) => v[i])])) };
}

/** Gain (dB, relative to the first voltage source) and unwrapped phase of v(node) over a log sweep. */
export function bode(elements, node, w1, w2, points = 240) {
  const src = elements.find((e) => e.kind === 'V');
  const ref = src ? Math.abs(src.value) || 1 : 1;
  const ref0 = src?.phase || 0;
  const w = [];
  const db = [];
  const phase = [];
  for (let i = 0; i < points; i++) {
    const omega = w1 * (w2 / w1) ** (i / (points - 1));
    const r = solve(elements, omega);
    if (r.error) return { error: r.error };
    if (!r.nodes[node]) return { error: 'node' };
    let ph = deg(r.nodes[node]) - ref0;
    if (i) while (ph - phase[i - 1] > 180) ph -= 360;
    if (i) while (ph - phase[i - 1] < -180) ph += 360;
    w.push(omega);
    db.push(20 * Math.log10(Math.max(abs(r.nodes[node]) / ref, 1e-12)));
    phase.push(ph);
  }
  return { w, db, phase };
}
