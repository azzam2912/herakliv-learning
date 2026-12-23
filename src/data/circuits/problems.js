// Practice problems with random values. Each generator returns the drawing, the question,
// the answer in base units, worked steps, and a netlist plus a probe so the tests
// can check the answer against the solver.

import { formatSI } from '../../lib/si.js';
import { abs } from '../../lib/mna.js';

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
];
