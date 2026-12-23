// Small circuit solver: modified nodal analysis with complex numbers.
// DC is the case omega = 0 (capacitor open, inductor shorted).
//
// Netlist, one element per line (node 0 or gnd is ground, * starts a comment):
//   R1 a b 2.2k      resistor (also C and L)
//   V1 a b 10 [30]   voltage source, + at a; optional phase in degrees for AC
//   I1 a b 2m [0]    current source, current flows through it from a to b
//   E1 a b c d 5     voltage-controlled voltage source: v(a,b) = 5 v(c,d)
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

const NODES = { R: 2, C: 2, L: 2, V: 2, I: 2, E: 4, O: 3 };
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
    if (!n) return fail('kind');
    if (tok.length < 1 + n + (kind === 'O' ? 0 : 1)) return fail('short');
    if (seen.has(name.toUpperCase())) return fail('duplicate');
    const nodes = tok.slice(1, 1 + n).map((x) => (isGround(x) ? '0' : x));
    const el = { name, kind, nodes };
    if (kind !== 'O') {
      el.value = parseSI(tok[1 + n]);
      if (Number.isNaN(el.value)) return fail('value');
      if ('RCL'.includes(kind) && el.value <= 0) return fail('positive');
    }
    if (kind === 'V' || kind === 'I') {
      el.phase = tok[2 + n] === undefined ? 0 : Number(tok[2 + n].replace(',', '.'));
      if (Number.isNaN(el.phase)) return fail('value');
    }
    seen.add(name.toUpperCase());
    elements.push(el);
  });
  return { elements, errors };
}

const phasor = (el, omega) => {
  if (!omega) return cx(el.value);
  const r = ((el.phase || 0) * Math.PI) / 180;
  return cx(el.value * Math.cos(r), el.value * Math.sin(r));
};

/**
 * Solve for node voltages and branch currents (measured from the first node, through
 * the element, to the second). Returns { nodes, currents, voltages, power } or { error }.
 * AC sources are amplitudes, so average power is ½ Re(V I*).
 */
export function solve(elements, omega = 0) {
  if (!elements.length) return { error: 'empty' };
  const names = [...new Set(elements.flatMap((e) => e.nodes))];
  if (!names.includes('0')) return { error: 'ground' };
  const free = names.filter((n) => n !== '0');
  const idx = Object.fromEntries(free.map((n, i) => [n, i]));
  const branches = elements.filter((e) => 'VELO'.includes(e.kind));
  const row = Object.fromEntries(branches.map((e, i) => [e.name, free.length + i]));
  const size = free.length + branches.length;
  const A = Array.from({ length: size }, () => Array.from({ length: size + 1 }, () => cx(0)));
  const put = (r, c, v) => { if (r !== undefined && c !== undefined) A[r][c] = add(A[r][c], v); };
  const one = cx(1);
  const neg = cx(-1);

  for (const e of elements) {
    const [a, b, c, d] = e.nodes.map((n) => idx[n]);
    if (e.kind === 'R' || e.kind === 'C') {
      const y = e.kind === 'R' ? cx(1 / e.value) : cx(0, omega * e.value);
      put(a, a, y); put(b, b, y);
      put(a, b, mul(neg, y)); put(b, a, mul(neg, y));
    } else if (e.kind === 'I') {
      const i = phasor(e, omega);
      put(a, size, mul(neg, i)); put(b, size, i);
    } else if (e.kind === 'O') {
      // out carries an unknown current; the constraint is v(plus) = v(minus).
      const k = row[e.name];
      put(a, k, one);
      put(k, b, one); put(k, c, neg);
    } else {
      const k = row[e.name];
      put(a, k, one); put(b, k, neg);
      put(k, a, one); put(k, b, neg);
      if (e.kind === 'V') put(k, size, phasor(e, omega));
      if (e.kind === 'L') put(k, k, cx(0, -omega * e.value));
      if (e.kind === 'E') { put(k, c, cx(-e.value)); put(k, d, cx(e.value)); }
    }
  }

  const x = gauss(A, size);
  if (!x) return { error: 'singular' };

  const v = (n) => (n === '0' ? cx(0) : x[idx[n]]);
  const currents = {};
  const voltages = {};
  const power = {};
  for (const e of elements) {
    const vab = e.kind === 'O' ? v(e.nodes[0]) : sub(v(e.nodes[0]), v(e.nodes[1]));
    let i;
    if (e.kind === 'R') i = div(vab, cx(e.value));
    else if (e.kind === 'C') i = mul(vab, cx(0, omega * e.value));
    else if (e.kind === 'I') i = phasor(e, omega);
    else i = x[row[e.name]];
    currents[e.name] = i;
    voltages[e.name] = vab;
    power[e.name] = (vab.re * i.re + vab.im * i.im) * (omega ? 0.5 : 1);
  }
  return { nodes: Object.fromEntries(free.map((n) => [n, v(n)])), currents, voltages, power };
}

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
  elements.map((e) => `${e.name.toUpperCase()} ${e.nodes.join(' ')}`).sort().join('|');
