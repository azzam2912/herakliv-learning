// Practice problems with random values. Each generator returns the drawing, the question,
// the answer in base units, worked steps, and a netlist plus a probe so the tests
// can check the answer against the solver.

import { formatSI } from '../../lib/si.js';
import { abs, VT } from '../../lib/mna.js';

const w = (...pts) => pts.slice(1).map((b, i) => ({ k: 'W', a: pts[i], b }));
const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
const par = (a, b) => (a * b) / (a + b);
const s = (x, u) => formatSI(x, u, 4);
/** Number with unit, for use inside $...$. */
const m = (x, u) => {
  const [, n, unit] = /^(\S+)\s*(.*)$/.exec(s(x, u));
  return `${n.replace('−', '-')}\\ ${unit.startsWith('µ') ? '\\mu' : ''}\\text{${unit.replace('µ', '')}}`;
};

const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const small = (rng) => int(rng, 1, 12) * 2; // ohms
const kilo = (rng) => Math.round(pick(rng, E12) * 1000);

const source = (v, name = 'V_1') => ({ k: 'V', a: [0, 0], b: [0, 2], t: name, v: s(v, 'V') });

export const PROBLEMS = [
  {
    id: 'req',
    level: 'basic',
    lesson: 'ohm-seri-paralel',
    title: { id: 'Hambatan ekuivalen', en: 'Equivalent resistance' },
    make(rng) {
      const [r1, r2, r3] = [small(rng), small(rng), small(rng)];
      const p = par(r2, r3);
      return {
        ask: { id: 'Hitung $R_{eq}$ dari terminal a dan b.', en: 'Find $R_{eq}$ seen from terminals a and b.' },
        els: [
          { k: 'term', at: [0, 0], t: 'a' }, { k: 'term', at: [0, 2], t: 'b' },
          { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: s(r1, 'Ω') }, ...w([2.4, 0], [4.8, 0]), ...w([0, 2], [4.8, 2]),
          { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_2', v: s(r2, 'Ω') }, { k: 'R', a: [4.8, 0], b: [4.8, 2], t: 'R_3', v: s(r3, 'Ω') },
          { k: 'dot', at: [2.4, 0] }, { k: 'dot', at: [2.4, 2] },
        ],
        unit: 'Ω',
        answer: r1 + p,
        steps: [`$R_2 \\parallel R_3 = \\frac{${r2} \\times ${r3}}{${r2} + ${r3}} = ${m(p, 'Ω')}$`, `$R_{eq} = ${r1} + ${m(p, 'Ω')} = ${m(r1 + p, 'Ω')}$`],
        netlist: `I1 0 a 1\nR1 a m ${r1}\nR2 m 0 ${r2}\nR3 m 0 ${r3}`,
        probe: (r) => r.nodes.a.re,
      };
    },
  },
  {
    id: 'divider',
    level: 'basic',
    lesson: 'pembagi',
    title: { id: 'Pembagi tegangan', en: 'Voltage divider' },
    make(rng) {
      const v = int(rng, 5, 24); const [r1, r2] = [kilo(rng), kilo(rng)];
      const out = (v * r2) / (r1 + r2);
      return {
        ask: { id: 'Berapa tegangan di $R_2$?', en: 'What is the voltage across $R_2$?' },
        els: [source(v), { k: 'R', a: [0, 0], b: [2.8, 0], t: 'R_1', v: s(r1, 'Ω') }, { k: 'R', a: [2.8, 0], b: [2.8, 2], t: 'R_2', v: s(r2, 'Ω') }, ...w([0, 2], [2.8, 2]), { k: 'gnd', at: [1.4, 2] }],
        unit: 'V',
        answer: out,
        steps: ['$V_2 = V_1\\,\\frac{R_2}{R_1 + R_2}$', `$V_2 = ${v} \\times \\frac{${r2}}{${r1 + r2}} = ${m(out, 'V')}$`],
        netlist: `V1 a 0 ${v}\nR1 a b ${r1}\nR2 b 0 ${r2}`,
        probe: (r) => r.nodes.b.re,
      };
    },
  },
  {
    id: 'current-divider',
    level: 'basic',
    lesson: 'pembagi',
    title: { id: 'Pembagi arus', en: 'Current divider' },
    make(rng) {
      const i = int(rng, 2, 20) / 1000; const [r1, r2] = [kilo(rng), kilo(rng)];
      const i2 = (i * r1) / (r1 + r2);
      return {
        ask: { id: 'Berapa arus di $R_2$?', en: 'What is the current in $R_2$?' },
        els: [
          { k: 'I', a: [0, 2], b: [0, 0], t: 'I_1', v: s(i, 'A') }, ...w([0, 0], [4.8, 0]), ...w([0, 2], [4.8, 2]),
          { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_1', v: s(r1, 'Ω') }, { k: 'R', a: [4.8, 0], b: [4.8, 2], t: 'R_2', v: s(r2, 'Ω') },
          { k: 'dot', at: [2.4, 0] }, { k: 'dot', at: [2.4, 2] },
        ],
        unit: 'A',
        answer: i2,
        steps: ['$I_2 = I_1\\,\\frac{R_1}{R_1 + R_2}$', `$I_2 = ${m(i, 'A')} \\times \\frac{${r1}}{${r1 + r2}} = ${m(i2, 'A')}$`],
        netlist: `I1 0 a ${i}\nR1 a 0 ${r1}\nR2 a 0 ${r2}`,
        probe: (r) => r.currents.R2.re,
      };
    },
  },
  {
    id: 'kvl',
    level: 'basic',
    lesson: 'kirchhoff',
    title: { id: 'Satu loop, dua sumber', en: 'One loop, two sources' },
    make(rng) {
      const v1 = int(rng, 4, 24); let v2 = int(rng, 2, 24);
      if (v2 === v1) v2 += 3;
      const [r1, r2] = [small(rng), small(rng)];
      const i = (v1 - v2) / (r1 + r2);
      return {
        ask: { id: 'Hitung $I$ (searah jarum jam positif).', en: 'Find $I$ (clockwise is positive).' },
        els: [
          source(v1), { k: 'R', a: [0, 0], b: [3.4, 0], t: 'R_1', v: s(r1, 'Ω') }, { k: 'V', a: [3.4, 0], b: [3.4, 2], t: 'V_2', v: s(v2, 'V') },
          { k: 'R', a: [3.4, 2], b: [0, 2], t: 'R_2', v: s(r2, 'Ω'), side: -1 }, { k: 'loop', at: [1.9, 1], t: 'I' },
        ],
        unit: 'A',
        answer: i,
        steps: [`$-${v1} + ${r1}I + ${v2} + ${r2}I = 0$`, `$I = \\frac{${v1} - ${v2}}{${r1} + ${r2}} = ${m(i, 'A')}$`],
        netlist: `V1 a 0 ${v1}\nR1 a b ${r1}\nV2 b c ${v2}\nR2 c 0 ${r2}`,
        probe: (r) => r.currents.R1.re,
      };
    },
  },
  {
    id: 'nodal',
    level: 'basic',
    lesson: 'analisis-simpul',
    title: { id: 'Tegangan simpul', en: 'Node voltage' },
    make(rng) {
      const v = int(rng, 5, 24); const i = int(rng, 1, 6); const [r1, r2] = [small(rng), small(rng)];
      const va = (v / r1 + i) / (1 / r1 + 1 / r2);
      return {
        ask: { id: 'Hitung $V_A$ terhadap ground.', en: 'Find $V_A$ relative to ground.' },
        els: [
          source(v), { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: s(r1, 'Ω') }, { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_2', v: s(r2, 'Ω') },
          ...w([2.4, 0], [4.8, 0]), ...w([0, 2], [4.8, 2]), { k: 'I', a: [4.8, 2], b: [4.8, 0], t: 'I_1', v: s(i, 'A') },
          { k: 'dot', at: [2.4, 0], t: 'A' }, { k: 'dot', at: [2.4, 2] }, { k: 'gnd', at: [1.2, 2] },
        ],
        unit: 'V',
        answer: va,
        steps: [`$\\frac{V_A - ${v}}{${r1}} + \\frac{V_A}{${r2}} = ${i}$`, `$V_A = \\dfrac{\\frac{${v}}{${r1}} + ${i}}{\\frac{1}{${r1}} + \\frac{1}{${r2}}} = ${m(va, 'V')}$`],
        netlist: `V1 s 0 ${v}\nR1 s A ${r1}\nR2 A 0 ${r2}\nI1 0 A ${i}`,
        probe: (r) => r.nodes.A.re,
      };
    },
  },
  {
    id: 'mesh',
    level: 'basic',
    lesson: 'analisis-mesh',
    title: { id: 'Dua mesh', en: 'Two meshes' },
    make(rng) {
      const [v1, v2] = [int(rng, 6, 30), int(rng, 2, 20)]; const [r1, r2, r3] = [small(rng), small(rng), small(rng)];
      const d = (r1 + r3) * (r2 + r3) - r3 * r3;
      const i1 = (v1 * (r2 + r3) - v2 * r3) / d;
      return {
        ask: { id: 'Hitung arus mesh $I_1$.', en: 'Find the mesh current $I_1$.' },
        els: [
          { k: 'V', a: [0, 0], b: [0, 2.4], t: 'V_1', v: s(v1, 'V') }, { k: 'R', a: [0, 0], b: [2.8, 0], t: 'R_1', v: s(r1, 'Ω') },
          { k: 'R', a: [2.8, 0], b: [2.8, 2.4], t: 'R_3', v: s(r3, 'Ω') }, { k: 'R', a: [2.8, 0], b: [5.8, 0], t: 'R_2', v: s(r2, 'Ω') },
          { k: 'V', a: [5.8, 0], b: [5.8, 2.4], t: 'V_2', v: s(v2, 'V') }, ...w([0, 2.4], [5.8, 2.4]),
          { k: 'loop', at: [1.75, 1.2], t: 'I_1' }, { k: 'loop', at: [4.85, 1.2], t: 'I_2' }, { k: 'dot', at: [2.8, 0] }, { k: 'dot', at: [2.8, 2.4] },
        ],
        unit: 'A',
        answer: i1,
        steps: [`$${r1 + r3}I_1 - ${r3}I_2 = ${v1}$`, `$-${r3}I_1 + ${r2 + r3}I_2 = -${v2}$`, `$I_1 = \\frac{${v1} \\times ${r2 + r3} - ${v2} \\times ${r3}}{${r1 + r3} \\times ${r2 + r3} - ${r3}^2} = ${m(i1, 'A')}$`],
        netlist: `V1 a 0 ${v1}\nR1 a b ${r1}\nR3 b 0 ${r3}\nR2 b c ${r2}\nV2 c 0 ${v2}`,
        probe: (r) => r.currents.R1.re,
      };
    },
  },
  {
    id: 'max-power',
    level: 'basic',
    lesson: 'thevenin-norton',
    title: { id: 'Thévenin dan daya maksimum', en: 'Thévenin and maximum power' },
    make(rng) {
      const v = int(rng, 6, 30); const [r1, r2, r3] = [small(rng), small(rng), small(rng)];
      const vth = (v * r2) / (r1 + r2); const rth = r3 + par(r1, r2); const p = vth ** 2 / (4 * rth);
      return {
        ask: { id: 'Berapa daya maksimum yang bisa diberikan ke beban di a dan b?', en: 'What is the most power this circuit can deliver to a load at a and b?' },
        els: [
          source(v), { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: s(r1, 'Ω') }, { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_2', v: s(r2, 'Ω') },
          { k: 'R', a: [2.4, 0], b: [4.8, 0], t: 'R_3', v: s(r3, 'Ω') }, ...w([0, 2], [4.8, 2]), { k: 'dot', at: [2.4, 0] }, { k: 'dot', at: [2.4, 2] },
          { k: 'term', at: [4.8, 0], t: 'a' }, { k: 'term', at: [4.8, 2], t: 'b' },
        ],
        unit: 'W',
        answer: p,
        steps: [`$V_{th} = ${v} \\times \\frac{${r2}}{${r1 + r2}} = ${m(vth, 'V')}$`, `$R_{th} = ${r3} + (${r1} \\parallel ${r2}) = ${m(rth, 'Ω')}$`, `$P_{max} = \\frac{V_{th}^2}{4R_{th}} = ${m(p, 'W')}$`],
        netlist: `V1 s 0 ${v}\nR1 s m ${r1}\nR2 m 0 ${r2}\nR3 m a ${r3}\nRL a 0 ${rth}`,
        probe: (r) => r.power.RL,
      };
    },
  },
  {
    id: 'rc',
    level: 'basic',
    lesson: 'transien',
    title: { id: 'Pengisian kapasitor', en: 'Charging a capacitor' },
    make(rng) {
      const v = int(rng, 5, 24); const r = kilo(rng); const c = pick(rng, [1, 2.2, 4.7, 10, 22, 47]) * 1e-6;
      const tau = r * c; const t = Number((tau * pick(rng, [0.5, 1, 1.5, 2])).toPrecision(2));
      const out = v * (1 - Math.exp(-t / tau));
      return {
        ask: { id: `Kapasitor awalnya kosong, saklar ditutup di $t = 0$. Berapa $v_C$ saat $t = ${m(t, 's')}$?`, en: `The capacitor starts empty and the switch closes at $t = 0$. What is $v_C$ at $t = ${m(t, 's')}$?` },
        els: [source(v), { k: 'S', a: [0, 0], b: [1.6, 0], t: 't = 0' }, { k: 'R', a: [1.6, 0], b: [4.2, 0], t: 'R', v: s(r, 'Ω') }, { k: 'C', a: [4.2, 0], b: [4.2, 2], t: 'C', v: s(c, 'F') }, ...w([0, 2], [4.2, 2])],
        unit: 'V',
        answer: out,
        steps: [`$\\tau = RC = ${m(tau, 's')}$`, `$v_C = ${v}\\,(1 - e^{-t/\\tau}) = ${v}\\,(1 - e^{-${(t / tau).toFixed(3)}}) = ${m(out, 'V')}$`],
        // No transient solver: the tests integrate dv/dt = (V - v) / RC instead.
        transient: { v, r, c, t },
      };
    },
  },
  {
    id: 'impedance',
    level: 'basic',
    lesson: 'fasor',
    title: { id: 'Impedansi RLC', en: 'RLC impedance' },
    make(rng) {
      const omega = pick(rng, [100, 500, 1000, 2000]);
      const r = int(rng, 1, 10) * 10; const xl = int(rng, 1, 12) * 10; let xc = int(rng, 1, 12) * 10;
      if (xc === xl) xc += 20;
      const l = xl / omega; const c = Number((1 / (omega * xc)).toPrecision(3));
      const x = omega * l - 1 / (omega * c); const z = Math.hypot(r, x);
      return {
        ask: { id: `Hitung $|Z|$ antara a dan b di $\\omega = ${omega}$ rad/s.`, en: `Find $|Z|$ between a and b at $\\omega = ${omega}$ rad/s.` },
        els: [
          { k: 'term', at: [0, 0], t: 'a' }, { k: 'term', at: [0, 2], t: 'b' }, { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R', v: s(r, 'Ω') },
          { k: 'L', a: [2.4, 0], b: [5, 0], t: 'L', v: s(l, 'H') }, { k: 'C', a: [5, 0], b: [5, 2], t: 'C', v: s(c, 'F') }, ...w([0, 2], [5, 2]),
        ],
        unit: 'Ω',
        answer: z,
        steps: [`$X_L = \\omega L = ${m(xl, 'Ω')}$`, `$X_C = \\frac{1}{\\omega C} = ${m(1 / (omega * c), 'Ω')}$`, `$|Z| = \\sqrt{R^2 + (X_L - X_C)^2} = ${m(z, 'Ω')}$`],
        netlist: `I1 0 a 1\nR1 a m ${r}\nL1 m n ${l}\nC1 n 0 ${c}`,
        omega,
        probe: (res) => abs(res.nodes.a),
      };
    },
  },
  {
    id: 'op-amp',
    level: 'basic',
    lesson: 'op-amp',
    title: { id: 'Penguat inverting', en: 'Inverting amplifier' },
    make(rng) {
      const vin = int(rng, 1, 10) / 10; const r1 = pick(rng, [1, 1.5, 2.2, 3.3, 4.7]) * 1000; const rf = pick(rng, [4.7, 6.8, 10, 15, 22]) * 1000;
      const out = (-rf / r1) * vin;
      return {
        ask: { id: 'Op-amp ideal dan nggak jenuh. Berapa $V_{out}$?', en: 'The op-amp is ideal and not saturated. What is $V_{out}$?' },
        els: [
          { k: 'V', a: [0, 0], b: [0, 1.8], t: 'V_1', v: s(vin, 'V') }, { k: 'gnd', at: [0, 1.8] }, { k: 'R', a: [0, 0], b: [2.2, 0], t: 'R_1', v: s(r1, 'Ω') },
          ...w([2.2, 0], [2.8, 0]), ...w([2.2, 0], [2.2, -1.1]), { k: 'R', a: [2.2, -1.1], b: [5.2, -1.1], t: 'R_f', v: s(rf, 'Ω') },
          ...w([5.2, -1.1], [5.2, 0.5], [6, 0.5]), { k: 'O', at: [2.8, 0] }, ...w([4.8, 0.5], [5.2, 0.5]), ...w([2.8, 1], [2.8, 1.5]), { k: 'gnd', at: [2.8, 1.5] },
          { k: 'dot', at: [2.2, 0] }, { k: 'dot', at: [5.2, 0.5] }, { k: 'term', at: [6, 0.5], t: 'V_{out}' },
        ],
        unit: 'V',
        answer: out,
        steps: ['$V_{out} = -\\frac{R_f}{R_1}V_1$', `$V_{out} = -\\frac{${rf}}{${r1}} \\times ${vin} = ${m(out, 'V')}$`],
        netlist: `V1 in 0 ${vin}\nR1 in n ${r1}\nRf n out ${rf}\nO1 out 0 n`,
        probe: (r) => r.nodes.out.re,
      };
    },
  },
  {
    id: 'dependent',
    level: 'deep',
    lesson: 'sumber-dependen',
    title: { id: 'Rth dengan sumber dependen', en: 'Rth with a dependent source' },
    make(rng) {
      const v = int(rng, 4, 20); const [r1, r2] = [small(rng), small(rng)];
      // Pick g so the answer is sometimes negative but never near the singular point.
      const f = pick(rng, [0.25, 0.4, 0.6, 1.5, 2]); const g = Number((f * (1 / r1 + 1 / r2)).toPrecision(2));
      const y = 1 / r1 + 1 / r2 - g;
      return {
        ask: { id: 'Hitung $R_{th}$ dari terminal a dan b. Hasilnya boleh negatif.', en: 'Find $R_{th}$ at terminals a and b. It may be negative.' },
        els: [
          source(v), { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: s(r1, 'Ω') }, { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_2', v: s(r2, 'Ω') }, ...w([2.4, 0], [6.4, 0]), ...w([0, 2], [6.4, 2]),
          { k: 'ID', a: [4.4, 2], b: [4.4, 0], t: 'gv_a', v: s(g, 'S') }, ...[[2.4, 0], [2.4, 2], [4.4, 0], [4.4, 2]].map((at) => ({ k: 'dot', at })), { k: 'term', at: [6.4, 0], t: 'a' }, { k: 'term', at: [6.4, 2], t: 'b' },
        ],
        unit: 'Ω',
        answer: 1 / y,
        steps: ['$i = \\frac{v}{R_1} + \\frac{v}{R_2} - g v$ ($V_1 = 0$)', `$\\frac{1}{R_{th}} = \\frac{1}{${r1}} + \\frac{1}{${r2}} - ${g} = ${y.toPrecision(4)}\\ \\text{S}$`, `$R_{th} = ${m(1 / y, 'Ω')}$`],
        netlist: `I1 0 a 1\nR1 a 0 ${r1}\nR2 a 0 ${r2}\nG1 0 a a 0 ${g}`,
        probe: (r) => r.nodes.a.re,
      };
    },
  },
  {
    id: 'overshoot',
    level: 'deep',
    lesson: 'orde-dua',
    title: { id: 'Puncak RLC', en: 'RLC peak' },
    make(rng) {
      const v = int(rng, 5, 24); const l = pick(rng, [1, 2.2, 4.7, 10]) * 1e-3; const c = pick(rng, [0.1, 0.22, 0.47, 1]) * 1e-6;
      const r = Number((2 * pick(rng, [0.15, 0.25, 0.35, 0.5]) * Math.sqrt(l / c)).toPrecision(2));
      const z = (r / 2) * Math.sqrt(c / l); const w0 = 1 / Math.sqrt(l * c);
      const over = Math.exp((-Math.PI * z) / Math.sqrt(1 - z * z)); const tp = Math.PI / (w0 * Math.sqrt(1 - z * z));
      return {
        ask: { id: 'Semuanya kosong, saklar ditutup di $t = 0$. Berapa tegangan **puncak** kapasitor?', en: 'Everything starts at rest and the switch closes at $t = 0$. What is the **peak** capacitor voltage?' },
        els: [source(v), { k: 'S', a: [0, 0], b: [1.5, 0], t: 't = 0' }, { k: 'R', a: [1.5, 0], b: [3.6, 0], t: 'R', v: s(r, 'Ω') }, { k: 'L', a: [3.6, 0], b: [6, 0], t: 'L', v: s(l, 'H') }, { k: 'C', a: [6, 0], b: [6, 2], t: 'C', v: s(c, 'F') }, ...w([0, 2], [6, 2])],
        unit: 'V',
        answer: v * (1 + over),
        steps: [`$\\zeta = \\frac{R}{2}\\sqrt{\\frac{C}{L}} = ${z.toFixed(4)}$`, `$M_p = e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}} = ${over.toFixed(4)}$`, `$v_{max} = ${v}\\,(1 + ${over.toFixed(4)}) = ${m(v * (1 + over), 'V')}$`],
        netlist: `V1 s 0 ${v}\nR1 s a ${r}\nL1 a c ${l}\nC1 c 0 ${c}`,
        // Checked against the transient simulator.
        sim: { node: 'c', tEnd: 1.5 * tp, tol: 3e-3 },
      };
    },
  },
  {
    id: 'power-factor',
    level: 'deep',
    lesson: 'daya-kompleks',
    title: { id: 'Koreksi faktor daya', en: 'Power factor correction' },
    make(rng) {
      const kw = int(rng, 2, 15); const pf = pick(rng, [0.6, 0.65, 0.7, 0.75, 0.8]); const V = 230; const om = 2 * Math.PI * 50;
      const P = kw * 1000; const q = P * Math.tan(Math.acos(pf)); const c = q / (om * V * V);
      const z = (V * V) / Math.hypot(P, q); const r = z * pf; const l = (z * Math.sin(Math.acos(pf))) / om;
      return {
        ask: { id: `Beban ${kw} kW, faktor daya ${pf} tertinggal, di 230 V RMS 50 Hz. Kapasitor paralel berapa yang membuat faktor dayanya tepat 1?`, en: `A ${kw} kW load with power factor ${pf} lagging, at 230 V RMS 50 Hz. What parallel capacitor makes the power factor exactly 1?` },
        els: [{ k: 'AC', a: [0, 0], b: [0, 2], t: 'V_1', v: '230 V' }, ...w([0, 0], [5, 0]), ...w([0, 2], [5, 2]), { k: 'C', a: [2.5, 0], b: [2.5, 2], t: 'C' }, { k: 'box', a: [5, 0], b: [5, 2], t: `${kw} kW` }, { k: 'dot', at: [2.5, 0] }, { k: 'dot', at: [2.5, 2] }],
        unit: 'F',
        answer: c,
        steps: [`$Q = P\\tan(\\cos^{-1}${pf}) = ${m(q, 'var')}$`, `$C = \\frac{Q}{\\omega V^2} = \\frac{${q.toFixed(0)}}{314.16 \\times 230^2} = ${m(c, 'F')}$`],
        // At unity power factor the source current is in phase, so its reactive part is zero.
        netlist: `V1 a 0 ${V * Math.SQRT2}\nR1 a b ${r}\nL1 b 0 ${l}\nC1 a 0 ${c}`,
        omega: om,
        probe: (res) => (Math.abs(res.currents.V1.im) < 1e-6 * Math.abs(res.currents.V1.re) ? c : NaN),
      };
    },
  },
  {
    id: 'reflected',
    level: 'deep',
    lesson: 'kopling-magnet',
    title: { id: 'Impedansi pantulan', en: 'Reflected impedance' },
    make(rng) {
      const om = pick(rng, [500, 1000, 2000]); const [x1, x2] = [int(rng, 2, 10) * 10, int(rng, 2, 10) * 10]; const k = pick(rng, [0.3, 0.5, 0.6, 0.8]); const r = int(rng, 1, 10) * 10;
      const xm2 = k * k * x1 * x2; const d = r * r + x2 * x2;
      const [re, im] = [(xm2 * r) / d, x1 - (xm2 * x2) / d];
      return {
        ask: { id: `Hitung $|Z_{in}|$ di a-b. $\\omega = ${om}$ rad/s, $k = ${k}$.`, en: `Find $|Z_{in}|$ at a-b. $\\omega = ${om}$ rad/s, $k = ${k}$.` },
        els: [
          { k: 'term', at: [0, 0], t: 'a' }, { k: 'term', at: [0, 2], t: 'b' }, ...w([0, 0], [2.6, 0]), ...w([0, 2], [2.6, 2]), { k: 'L', a: [2.6, 0], b: [2.6, 2], t: 'L_1', v: s(x1 / om, 'H'), side: -1 }, { k: 'L', a: [3.8, 2], b: [3.8, 0], t: 'L_2', v: s(x2 / om, 'H'), side: 1 },
          { k: 'pol', at: [2.85, 0.3] }, { k: 'pol', at: [3.55, 0.3] }, ...w([3.8, 0], [6.4, 0]), ...w([3.8, 2], [6.4, 2]), { k: 'R', a: [6.4, 0], b: [6.4, 2], t: 'R_L', v: s(r, 'Ω') },
        ],
        unit: 'Ω',
        answer: Math.hypot(re, im),
        steps: [`$\\omega M = k\\sqrt{X_1X_2} = ${m(Math.sqrt(xm2), 'Ω')}$`, `$Z_{in} = j${x1} + \\frac{${Number(xm2.toPrecision(5))}}{${r} + j${x2}} = ${re.toPrecision(4)} + j${im.toPrecision(4)}\\ \\Omega$`, `$|Z_{in}| = ${m(Math.hypot(re, im), 'Ω')}$`],
        netlist: `I1 0 a 1\nL1 a 0 ${x1 / om}\nL2 b 0 ${x2 / om}\nK1 L1 L2 ${k}\nRL b 0 ${r}`,
        omega: om,
        probe: (res) => abs(res.nodes.a),
      };
    },
  },
  {
    id: 'sallen-key',
    level: 'advanced',
    lesson: 'filter-aktif',
    title: { id: 'Q filter Sallen-Key', en: 'Sallen-Key Q' },
    make(rng) {
      const [r1, r2] = [kilo(rng), kilo(rng)]; const c2 = pick(rng, [1, 2.2, 4.7]) * 1e-9; const c1 = c2 * pick(rng, [2, 4, 10]);
      const om = 1 / Math.sqrt(r1 * r2 * c1 * c2); const q = 1 / (om * c2 * (r1 + r2));
      return {
        ask: { id: 'Berapa $Q$ filter ini? (tanpa satuan)', en: 'What is the $Q$ of this filter? (no unit)' },
        els: [
          { k: 'term', at: [0, 0], t: 'v_i' }, { k: 'R', a: [0, 0], b: [2, 0], t: 'R_1', v: s(r1, 'Ω') }, { k: 'R', a: [2, 0], b: [4.2, 0], t: 'R_2', v: s(r2, 'Ω') }, ...w([4.2, 0], [5, 0]), { k: 'O', at: [5, 0], flip: true }, ...w([5, 1], [5, 2], [7.4, 2], [7.4, -1.2]), ...w([7, 0.5], [8, 0.5]),
          { k: 'C', a: [4.2, 0], b: [4.2, 2], t: 'C_2', v: s(c2, 'F'), side: -1 }, { k: 'gnd', at: [4.2, 2] }, ...w([2, 0], [2, -1.2]), { k: 'C', a: [2, -1.2], b: [7.4, -1.2], t: 'C_1', v: s(c1, 'F') },
          ...[[2, 0], [4.2, 0], [7.4, 0.5]].map((at) => ({ k: 'dot', at })), { k: 'term', at: [8, 0.5], t: 'v_o' },
        ],
        unit: '',
        answer: q,
        steps: [`$\\omega_0 = \\frac{1}{\\sqrt{R_1R_2C_1C_2}} = ${m(om, 'rad/s')}$`, `$Q = \\frac{1}{\\omega_0C_2(R_1+R_2)} = ${q.toPrecision(4)}$`],
        netlist: `V1 in 0 1\nR1 in x ${r1}\nR2 x p ${r2}\nC1 x out ${c1}\nC2 p 0 ${c2}\nO1 out p out`,
        omega: om,
        probe: (res) => abs(res.nodes.out), // |H(jω0)| = Q for a unity-gain low-pass
      };
    },
  },
  {
    id: 'gbw',
    level: 'advanced',
    lesson: 'umpan-balik',
    title: { id: 'Lebar pita loop tertutup', en: 'Closed-loop bandwidth' },
    make(rng) {
      const ft = pick(rng, [1, 3, 5, 10]) * 1e6; const r1 = pick(rng, [1, 2, 5]) * 1000; const n = pick(rng, [1, 2, 4, 9, 10, 20]); const rf = n * r1; const f = ft / (1 + n);
      return {
        ask: { id: `Op-amp dengan $f_t = ${m(ft, 'Hz')}$ dan $A_0$ sangat besar. Berapa lebar pita $-3$ dB penguat ini?`, en: `The op-amp has $f_t = ${m(ft, 'Hz')}$ and a very large $A_0$. What is the $-3$ dB bandwidth?` },
        els: [
          { k: 'term', at: [0, 0], t: 'v_i' }, { k: 'R', a: [0, 0], b: [2.2, 0], t: 'R_1', v: s(r1, 'Ω') }, ...w([2.2, 0], [2.8, 0]), ...w([2.2, 0], [2.2, -1.1]), { k: 'R', a: [2.2, -1.1], b: [5.2, -1.1], t: 'R_f', v: s(rf, 'Ω') },
          ...w([5.2, -1.1], [5.2, 0.5], [6, 0.5]), { k: 'O', at: [2.8, 0] }, ...w([4.8, 0.5], [5.2, 0.5]), ...w([2.8, 1], [2.8, 1.5]), { k: 'gnd', at: [2.8, 1.5] }, { k: 'dot', at: [2.2, 0] }, { k: 'dot', at: [5.2, 0.5] }, { k: 'term', at: [6, 0.5], t: 'v_o' },
        ],
        unit: 'Hz',
        answer: f,
        steps: [`$\\frac{1}{\\beta} = 1 + \\frac{R_f}{R_1} = ${1 + n}$`, `$f_{3dB} = \\beta f_t = \\frac{${m(ft, 'Hz')}}{${1 + n}} = ${m(f, 'Hz')}$`],
        // A pure integrator as the op-amp; the gain at f must be the DC gain over root 2.
        netlist: `V1 in 0 1\nR1 in n ${r1}\nRf n out ${rf}\nG1 0 x 0 n 1m\nC1 x 0 ${1e-3 / (2 * Math.PI * ft)}\nE1 out 0 x 0 1`,
        omega: 2 * Math.PI * f,
        probe: (res) => (abs(res.nodes.out) * Math.SQRT2 * f) / n,
      };
    },
  },
  {
    id: 'diode',
    level: 'advanced',
    lesson: 'nonlinear',
    title: { id: 'Titik kerja dioda', en: 'Diode operating point' },
    make(rng) {
      const v = int(rng, 2, 15); const r = kilo(rng); const is = pick(rng, [1e-15, 1e-14, 1e-12]);
      let u = 0.7; for (let i = 0; i < 100; i++) u = VT * Math.log((v - u) / (r * is) + 1);
      const guess = VT * Math.log((v - 0.7) / (r * is));
      return {
        ask: { id: `Hitung tegangan dioda. $I_s = 10^{${Math.log10(is)}}$ A, $V_T = 25.85$ mV.`, en: `Find the diode voltage. $I_s = 10^{${Math.log10(is)}}$ A, $V_T = 25.85$ mV.` },
        els: [source(v), { k: 'R', a: [0, 0], b: [3, 0], t: 'R_1', v: s(r, 'Ω') }, { k: 'D', a: [3, 0], b: [3, 2], t: 'D_1' }, ...w([0, 2], [3, 2])],
        unit: 'V',
        tol: 0.005,
        answer: u,
        steps: ['$v_{k+1} = V_T\\ln\\left(\\frac{V_1 - v_k}{R_1I_s} + 1\\right),\\quad v_0 = 0.7$', `$v_1 = ${guess.toFixed(5)}\\ \\text{V}$`, `$v_\\infty = ${u.toFixed(5)}\\ \\text{V}$`],
        netlist: `V1 s 0 ${v}\nR1 s a ${r}\nD1 a 0 ${is}`,
        probe: (res) => res.nodes.a.re,
      };
    },
  },
  {
    id: 'mosfet',
    level: 'advanced',
    lesson: 'transistor',
    title: { id: 'Common-source', en: 'Common source' },
    make(rng) {
      const gm = pick(rng, [0.5, 1, 2, 4, 5]) * 1e-3; const ro = pick(rng, [20, 50, 100]) * 1000; const rd = kilo(rng) * 2; const rs = pick(rng, [100, 220, 470, 1000]);
      const den = ro * (1 + gm * rs) + rs + rd; const a = (-gm * ro * rd) / den;
      return {
        ask: { id: `Hitung penguatan $v_o/v_i$. $g_m = ${m(gm, 'S')}$, $r_o = ${m(ro, 'Ω')}$.`, en: `Find the gain $v_o/v_i$. $g_m = ${m(gm, 'S')}$, $r_o = ${m(ro, 'Ω')}$.` },
        els: [
          { k: 'term', at: [0.6, 1.2], t: 'v_i' }, ...w([0.6, 1.2], [2, 1.2]), { k: 'M', at: [2, 1.2] }, { k: 'R', a: [3, -1.6], b: [3, 0.2], t: 'R_D', v: s(rd, 'Ω') }, { k: 'term', at: [3, -1.6], t: 'V_{DD}' }, { k: 'R', a: [3, 2.2], b: [3, 4], t: 'R_S', v: s(rs, 'Ω') }, { k: 'gnd', at: [3, 4] }, ...w([3, 0.2], [4.6, 0.2]), { k: 'dot', at: [3, 0.2] }, { k: 'term', at: [4.6, 0.2], t: 'v_o' },
        ],
        unit: '',
        answer: a,
        steps: ['$A_v = \\frac{-g_mr_oR_D}{r_o(1+g_mR_S) + R_S + R_D}$', `$A_v = \\frac{-${Number((gm * ro).toPrecision(4))} \\times ${rd}}{${Number(den.toPrecision(6))}} = ${a.toPrecision(4)}$`],
        netlist: `V1 g 0 1\nG1 d s g s ${gm}\nRo d s ${ro}\nRD d 0 ${rd}\nRS s 0 ${rs}`,
        probe: (res) => res.nodes.d.re,
      };
    },
  },
];
