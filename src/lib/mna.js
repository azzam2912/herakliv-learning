// Small circuit solver: modified nodal analysis with complex numbers.
// DC is the case omega = 0 (capacitor open, inductor shorted).
//
// Netlist, one element per line (node 0 or gnd is ground, * starts a comment):
//   R1 a b 2.2k      resistor (also C and L)
//   V1 a b 10 [30]   voltage source, + at a; optional phase in degrees for AC
//   I1 a b 2m [0]    current source, current flows through it from a to b
//   E1 a b c d 5     voltage-controlled voltage source: v(a,b) = 5 v(c,d)
//   G1 a b c d 5m    voltage-controlled current source: 5m v(c,d) flows from a to b
//   F1 a b V1 100    current-controlled current source: 100 i(V1) flows from a to b
//   H1 a b V1 50     current-controlled voltage source: v(a,b) = 50 i(V1)
//   K1 L1 L2 0.9     coupling factor between two inductors (dots at their first nodes)
//   D1 a k [1e-14]   diode, anode a, cathode k, optional saturation current
//   O1 out plus minus   ideal op-amp (needs negative feedback)

import { parseSI } from './si.js';

export const cx = (re, im = 0) => ({ re, im });
const add = (a, b) => cx(a.re + b.re, a.im + b.im);
const sub = (a, b) => cx(a.re - b.re, a.im - b.im);
const mul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a, b) => {
  const d = b.re * b.re + b.im * b.im;
  return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
export const abs = (a) => Math.hypot(a.re, a.im);
export const deg = (a) => (abs(a) < 1e-13 ? 0 : (Math.atan2(a.im, a.re) * 180) / Math.PI);

const NODES = { R: 2, C: 2, L: 2, V: 2, I: 2, E: 4, G: 4, F: 2, H: 2, K: 0, D: 2, O: 3 };
const REFS = { F: 1, H: 1, K: 2 }; // how many element names follow the nodes
const HAS_CURRENT = 'VELOH'; // elements whose current is an unknown of the system
export const VT = 0.02585; // thermal voltage at 300 K
const isGround = (n) => n === '0' || n.toLowerCase() === 'gnd';

/** Returns { elements, errors: [{ line, code, text }] }. */
export function parseNetlist(text) {
  const elements = [];
  const errors = [];
  const seen = new Set();
  text.split('\n').forEach((raw, i) => {
    const line = raw.replace(/[*;#].*$/, '').trim();
    if (!line) return;
    const fail = (code) => errors.push({ line: i + 1, code, text: line });
    const tok = line.split(/\s+/);
    const name = tok[0];
    const kind = name[0].toUpperCase();
    const n = NODES[kind];
    if (n === undefined) return fail('kind');
    const refs = REFS[kind] || 0;
    if (tok.length < 1 + n + refs + ('OD'.includes(kind) ? 0 : 1)) return fail('short');
    if (seen.has(name.toUpperCase())) return fail('duplicate');
    const nodes = tok.slice(1, 1 + n).map((x) => (isGround(x) ? '0' : x));
    const el = { name, kind, nodes };
    if (refs) el.refs = tok.slice(1 + n, 1 + n + refs).map((x) => x.toUpperCase());
    if (kind !== 'O') {
      el.value = kind === 'D' && tok.length < 4 ? 1e-14 : parseSI(tok[1 + n + refs]);
      if (Number.isNaN(el.value)) return fail('value');
      if ('RCLD'.includes(kind) && el.value <= 0) return fail('positive');
      if (kind === 'K' && Math.abs(el.value) > 1) return fail('coupling');
    }
    if (kind === 'V' || kind === 'I') {
      el.phase = tok[2 + n] === undefined ? 0 : Number(tok[2 + n].replace(',', '.'));
      if (Number.isNaN(el.phase)) return fail('value');
    }
    seen.add(name.toUpperCase());
    el.line = i + 1;
    elements.push(el);
  });
  // Named controls must exist and carry a current unknown (a 0 V source works as an ammeter).
  for (const el of elements.filter((e) => e.refs)) {
    const ok = el.refs.every((x) => elements.some((e) => e.name.toUpperCase() === x && (el.kind === 'K' ? 'L' : 'VELOH').includes(e.kind)));
    if (!ok) errors.push({ line: el.line, code: 'control', text: el.name });
  }
  return { elements, errors };
}

const phasor = (el, omega) => {
  if (!omega) return cx(el.value);
  const r = ((el.phase || 0) * Math.PI) / 180;
  return cx(el.value * Math.cos(r), el.value * Math.sin(r));
};

/**
 * The linear system A x = z as rows [A | z]. A is G + jωC, which is how sim.js gets the two
 * real matrices of the time-domain equations. Diodes are left out (see newton below).
 */
export function assemble(elements, omega = 0) {
  const names = [...new Set(elements.flatMap((e) => e.nodes))];
  const free = names.filter((n) => n !== '0');
  const idx = Object.fromEntries(free.map((n, i) => [n, i]));
  const branches = elements.filter((e) => HAS_CURRENT.includes(e.kind));
  const row = Object.fromEntries(branches.map((e, i) => [e.name.toUpperCase(), free.length + i]));
  const size = free.length + branches.length;
  const A = Array.from({ length: size }, () => Array.from({ length: size + 1 }, () => cx(0)));
  const put = (r, c, v) => { if (r !== undefined && c !== undefined) A[r][c] = add(A[r][c], v); };
  const one = cx(1);
  const neg = cx(-1);

  for (const e of elements) {
    const [a, b, c, d] = e.nodes.map((n) => idx[n]);
    const k = row[e.name.toUpperCase()];
    if (e.kind === 'R' || e.kind === 'C') {
      const y = e.kind === 'R' ? cx(1 / e.value) : cx(0, omega * e.value);
      put(a, a, y); put(b, b, y);
      put(a, b, mul(neg, y)); put(b, a, mul(neg, y));
    } else if (e.kind === 'I') {
      const i = phasor(e, omega);
      put(a, size, mul(neg, i)); put(b, size, i);
    } else if (e.kind === 'G') {
      put(a, c, cx(e.value)); put(a, d, cx(-e.value));
      put(b, c, cx(-e.value)); put(b, d, cx(e.value));
    } else if (e.kind === 'F') {
      put(a, row[e.refs[0]], cx(e.value)); put(b, row[e.refs[0]], cx(-e.value));
    } else if (e.kind === 'K') {
      const [l1, l2] = e.refs.map((x) => elements.find((y) => y.name.toUpperCase() === x));
      const m = cx(0, -omega * e.value * Math.sqrt(l1.value * l2.value));
      put(row[e.refs[0]], row[e.refs[1]], m); put(row[e.refs[1]], row[e.refs[0]], m);
    } else if (e.kind === 'O') {
      // out carries an unknown current; the constraint is v(plus) = v(minus).
      put(a, k, one);
      put(k, b, one); put(k, c, neg);
    } else if (k !== undefined) {
      put(a, k, one); put(b, k, neg);
      put(k, a, one); put(k, b, neg);
      if (e.kind === 'V') put(k, size, phasor(e, omega));
      if (e.kind === 'L') put(k, k, cx(0, -omega * e.value));
      if (e.kind === 'E') { put(k, c, cx(-e.value)); put(k, d, cx(e.value)); }
      if (e.kind === 'H') put(k, row[e.refs[0]], cx(-e.value));
    }
  }
  return { A, size, free, idx, row };
}

/** Diode current and slope. The exponential is continued as a straight line above 40 VT·n. */
export function diode(v, is) {
  const u = v / VT;
  const lim = Math.log(1e4 / is); // 10 kA: far outside anything meaningful
  if (u > lim) return { i: 1e4 * (1 + u - lim), g: 1e4 / VT };
  const x = Math.exp(u);
  return { i: is * (x - 1), g: (is * x) / VT + 1e-12 };
}

/**
 * Newton's method for A x + (diode currents) = z, with real rows [A | z].
 * Each step replaces a diode by its tangent, with SPICE's junction voltage limiting.
 * Returns x, or null when it is singular or does not settle.
 */
export function newton(rows, size, diodes, start) {
  const junction = (x, d) => (d.a === undefined ? 0 : x[d.a]) - (d.k === undefined ? 0 : x[d.k]);
  let v = diodes.map((d) => (start ? junction(start, d) : 0.6));
  for (let iter = 0; iter < 200; iter++) {
    const M = rows.map((r) => r.slice());
    diodes.forEach((d, n) => {
      const { i, g } = diode(v[n], d.is);
      const ieq = i - g * v[n];
      if (d.a !== undefined) { M[d.a][d.a] += g; M[d.a][size] -= ieq; if (d.k !== undefined) M[d.a][d.k] -= g; }
      if (d.k !== undefined) { M[d.k][d.k] += g; M[d.k][size] += ieq; if (d.a !== undefined) M[d.k][d.a] -= g; }
    });
    const x = gaussReal(M, size);
    if (!x) return null;
    let settled = true;
    v = diodes.map((d, n) => {
      const next = junction(x, d);
      if (Math.abs(next - v[n]) > 1e-9 + 1e-9 * Math.abs(next)) settled = false;
      const crit = VT * Math.log(VT / (Math.SQRT2 * d.is));
      if (next > crit && Math.abs(next - v[n]) > 2 * VT) {
        if (v[n] <= 0) return VT * Math.log(next / VT);
        const arg = 1 + (next - v[n]) / VT;
        return arg > 0 ? v[n] + VT * Math.log(arg) : crit;
      }
      return next;
    });
    if (settled) return x;
  }
  return null;
}

export const diodesOf = (elements, idx) => elements.filter((e) => e.kind === 'D')
  .map((e) => ({ a: idx[e.nodes[0]], k: idx[e.nodes[1]], is: e.value }));

/**
 * Solve for node voltages and branch currents (measured from the first node, through
 * the element, to the second). Returns { nodes, currents, voltages, power } or { error }.
 * AC sources are amplitudes, so average power is ½ Re(V I*).
 */
export function solve(elements, omega = 0) {
  if (!elements.length) return { error: 'empty' };
  if (!elements.some((e) => e.nodes.includes('0'))) return { error: 'ground' };
  const { A, size, free, idx, row } = assemble(elements, omega);
  const diodes = diodesOf(elements, idx);
  if (diodes.length && omega) return { error: 'nonlinear' };
  let x;
  if (diodes.length) {
    x = newton(A.map((r) => r.map((z) => z.re)), size, diodes)?.map((re) => cx(re));
    if (!x) return { error: 'singular' };
  } else {
    x = gauss(A, size);
    if (!x) return { error: 'singular' };
  }

  const v = (n) => (n === '0' ? cx(0) : x[idx[n]]);
  const currents = {};
  const voltages = {};
  const power = {};
  for (const e of elements) {
    if (e.kind === 'K') continue;
    const vab = e.kind === 'O' ? v(e.nodes[0]) : sub(v(e.nodes[0]), v(e.nodes[1]));
    let i;
    if (e.kind === 'R') i = div(vab, cx(e.value));
    else if (e.kind === 'C') i = mul(vab, cx(0, omega * e.value));
    else if (e.kind === 'I') i = phasor(e, omega);
    else if (e.kind === 'G') i = mul(cx(e.value), sub(v(e.nodes[2]), v(e.nodes[3])));
    else if (e.kind === 'F') i = mul(cx(e.value), x[row[e.refs[0]]]);
    else if (e.kind === 'D') i = cx(diode(vab.re, e.value).i);
    else i = x[row[e.name.toUpperCase()]];
    currents[e.name] = i;
    voltages[e.name] = vab;
    power[e.name] = (vab.re * i.re + vab.im * i.im) * (omega ? 0.5 : 1);
  }
  return { nodes: Object.fromEntries(free.map((n) => [n, v(n)])), currents, voltages, power };
}

/** LU factors of a real matrix (row scaling, partial pivoting), or null when singular. */
export function factor(rows, n) {
  const M = rows.map((r) => Float64Array.from(r.slice(0, n)));
  const scale = M.map((r) => 1 / Math.max(...r.map(Math.abs)));
  if (scale.some((s) => !Number.isFinite(s))) return null;
  const perm = M.map((_, i) => i);
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) * scale[i] > Math.abs(M[p][k]) * scale[p]) p = i;
    if (Math.abs(M[p][k]) * scale[p] < 1e-14) return null;
    for (const arr of [M, scale, perm]) [arr[k], arr[p]] = [arr[p], arr[k]];
    for (let i = k + 1; i < n; i++) {
      const f = (M[i][k] /= M[k][k]);
      if (f) for (let j = k + 1; j < n; j++) M[i][j] -= f * M[k][j];
    }
  }
  return (b) => {
    const x = perm.map((i) => b[i]);
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) x[i] -= M[i][j] * x[j];
    for (let i = n - 1; i >= 0; i--) {
      for (let j = i + 1; j < n; j++) x[i] -= M[i][j] * x[j];
      x[i] /= M[i][i];
    }
    return x;
  };
}
const gaussReal = (rows, n) => factor(rows, n)?.(rows.map((r) => r[n]));

// Gaussian elimination with row scaling and partial pivoting; null when singular.
function gauss(A, n) {
  for (const r of A) {
    const m = Math.max(...r.slice(0, n).map(abs));
    if (m === 0) return null;
    for (let j = 0; j <= n; j++) r[j] = cx(r[j].re / m, r[j].im / m);
  }
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (abs(A[i][k]) > abs(A[p][k])) p = i;
    if (abs(A[p][k]) < 1e-14) return null;
    [A[k], A[p]] = [A[p], A[k]];
    for (let i = k + 1; i < n; i++) {
      const f = div(A[i][k], A[k][k]);
      if (f.re === 0 && f.im === 0) continue;
      for (let j = k; j <= n; j++) A[i][j] = sub(A[i][j], mul(f, A[k][j]));
    }
  }
  const x = Array(n);
  for (let i = n - 1; i >= 0; i--) {
    let s = A[i][n];
    for (let j = i + 1; j < n; j++) s = sub(s, mul(A[i][j], x[j]));
    x[i] = div(s, A[i][i]);
  }
  return x;
}

/** Two circuits are "the same drawing" when only their values differ. */
export const topology = (elements) =>
  elements.map((e) => [e.name.toUpperCase(), ...e.nodes, ...(e.refs || [])].join(' ')).sort().join('|');
