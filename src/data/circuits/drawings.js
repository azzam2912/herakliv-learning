// Circuit drawings, in grid units (x right, y down). See components/Schematic.jsx for the kinds.
// `netlist` lets the lab open the circuit; `expect` is checked against the solver in the tests
// ({ node: value } and { element: current }), so worked examples can't drift from the drawing.

import { DEEP_DRAWINGS } from './drawings-deep.js';
import { SYMBOL_DRAWINGS } from './drawings-symbols.js';
import { ELECTRONIC_DRAWINGS } from '../electronics/drawings.js';

const w = (...pts) => pts.slice(1).map((b, i) => ({ k: 'W', a: pts[i], b }));

export const DRAWINGS = {
  ...SYMBOL_DRAWINGS,
  ...DEEP_DRAWINGS,
  ...ELECTRONIC_DRAWINGS,
  ohm: {
    alt: { id: 'Sumber 12 V dihubungkan ke resistor 4 Ω', en: 'A 12 V source connected to a 4 Ω resistor' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '12 V' },
      ...w([0, 0], [3, 0]), ...w([0, 2], [3, 2]),
      { k: 'R', a: [3, 0], b: [3, 2], t: 'R_1', v: '4 Ω' },
      { k: 'i', at: [1.5, 0], dir: 'r', t: 'I' },
      { k: 'gnd', at: [1.5, 2] },
    ],
    netlist: 'V1 a 0 12\nR1 a 0 4',
    expect: { a: 12, R1: 3 },
  },
  passive: {
    alt: { id: 'Elemen dengan arus masuk di terminal positif', en: 'An element with current entering its positive terminal' },
    els: [
      { k: 'box', a: [0, 0], b: [3, 0] },
      { k: 'i', at: [0.5, 0], dir: 'r', t: 'i' },
      { k: 'v', a: [0.6, 0.8], b: [2.4, 0.8], t: 'v' },
      { k: 'term', at: [0, 0] }, { k: 'term', at: [3, 0] },
    ],
  },
  seriesParallel: {
    alt: { id: 'R1 4 Ω seri dengan R2 12 Ω paralel R3 6 Ω, sumber 24 V', en: 'R1 4 Ω in series with R2 12 Ω parallel R3 6 Ω, 24 V source' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '24 V' },
      { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: '4 Ω' },
      ...w([2.4, 0], [4.8, 0]), ...w([0, 2], [4.8, 2]),
      { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_2', v: '12 Ω' },
      { k: 'R', a: [4.8, 0], b: [4.8, 2], t: 'R_3', v: '6 Ω' },
      { k: 'dot', at: [2.4, 0], t: 'b' }, { k: 'dot', at: [2.4, 2] }, { k: 'gnd', at: [1.2, 2] },
    ],
    netlist: 'V1 a 0 24\nR1 a b 4\nR2 b 0 12\nR3 b 0 6',
    expect: { b: 12, R1: 3, R2: 1, R3: 2 },
  },
  kcl: {
    alt: { id: 'Satu simpul: 5 A masuk, 2 A dan arus i keluar', en: 'One node: 5 A in, 2 A and current i out' },
    els: [
      ...w([0, 1], [4, 1]), ...w([2, 1], [2, 2.4]),
      { k: 'i', at: [1, 1], dir: 'r', t: '5 A' },
      { k: 'i', at: [3, 1], dir: 'r', t: '2 A' },
      { k: 'i', at: [2, 1.8], dir: 'd', t: 'i' },
      { k: 'dot', at: [2, 1] },
    ],
  },
  kvl: {
    alt: { id: 'Satu loop dengan sumber 12 V, R1 2 Ω, sumber 4 V, R2 2 Ω', en: 'One loop with a 12 V source, R1 2 Ω, a 4 V source, R2 2 Ω' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2.2], t: 'V_1', v: '12 V' },
      { k: 'R', a: [0, 0], b: [3.4, 0], t: 'R_1', v: '2 Ω' },
      { k: 'V', a: [3.4, 0], b: [3.4, 2.2], t: 'V_2', v: '4 V' },
      { k: 'R', a: [3.4, 2.2], b: [0, 2.2], t: 'R_2', v: '2 Ω', side: -1 },
      { k: 'loop', at: [1.9, 1.1], t: 'I' },
    ],
    netlist: 'V1 a 0 12\nR1 a b 2\nV2 b c 4\nR2 c 0 2',
    expect: { b: 8, c: 4, R1: 2, R2: 2 },
  },
  divider: {
    alt: { id: 'Pembagi tegangan: 12 V, R1 1 kΩ, R2 2 kΩ, keluaran di R2', en: 'Voltage divider: 12 V, R1 1 kΩ, R2 2 kΩ, output across R2' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '12 V' },
      { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: '1 kΩ' },
      { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_2', v: '2 kΩ' },
      ...w([2.4, 0], [4.6, 0]), ...w([0, 2], [4.6, 2]),
      { k: 'dot', at: [2.4, 0] }, { k: 'dot', at: [2.4, 2] }, { k: 'gnd', at: [1.2, 2] },
      { k: 'term', at: [4.6, 0] }, { k: 'term', at: [4.6, 2] },
      { k: 'v', a: [4.6, 0.4], b: [4.6, 1.6], t: 'V_{out}' },
    ],
    netlist: 'V1 in 0 12\nR1 in out 1k\nR2 out 0 2k',
    expect: { out: 8 },
  },
  currentDivider: {
    alt: { id: 'Pembagi arus: 6 mA terbagi ke R1 1 kΩ dan R2 2 kΩ', en: 'Current divider: 6 mA split between R1 1 kΩ and R2 2 kΩ' },
    els: [
      { k: 'I', a: [0, 2], b: [0, 0], t: 'I_1', v: '6 mA' },
      ...w([0, 0], [4.8, 0]), ...w([0, 2], [4.8, 2]),
      { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_1', v: '1 kΩ' },
      { k: 'R', a: [4.8, 0], b: [4.8, 2], t: 'R_2', v: '2 kΩ' },
      { k: 'dot', at: [2.4, 0] }, { k: 'dot', at: [2.4, 2] }, { k: 'gnd', at: [1.2, 2] },
    ],
    netlist: 'I1 0 a 6m\nR1 a 0 1k\nR2 a 0 2k',
    expect: { a: 4, R1: 0.004, R2: 0.002 },
  },
  nodal: {
    alt: { id: 'Dua simpul A dan B dengan sumber 12 V dan sumber arus 1,5 A', en: 'Two nodes A and B with a 12 V source and a 1.5 A current source' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '12 V' },
      { k: 'R', a: [0, 0], b: [2.2, 0], t: 'R_1', v: '2 Ω' },
      { k: 'R', a: [2.2, 0], b: [2.2, 2], t: 'R_2', v: '4 Ω' },
      { k: 'R', a: [2.2, 0], b: [4.6, 0], t: 'R_3', v: '2 Ω' },
      { k: 'R', a: [4.6, 0], b: [4.6, 2], t: 'R_4', v: '1 Ω' },
      ...w([4.6, 0], [6.6, 0]), ...w([0, 2], [6.6, 2]),
      { k: 'I', a: [6.6, 2], b: [6.6, 0], t: 'I_1', v: '1.5 A' },
      { k: 'dot', at: [2.2, 0], t: 'A' }, { k: 'dot', at: [4.6, 0], t: 'B' },
      { k: 'dot', at: [2.2, 2] }, { k: 'dot', at: [4.6, 2] }, { k: 'gnd', at: [3.4, 2] },
    ],
    netlist: 'V1 s 0 12\nR1 s A 2\nR2 A 0 4\nR3 A B 2\nR4 B 0 1\nI1 0 B 1.5',
    expect: { A: 6, B: 3 },
  },
  mesh: {
    alt: { id: 'Dua mesh berbagi R3, sumber 14 V dan 4 V', en: 'Two meshes sharing R3, with 14 V and 4 V sources' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2.4], t: 'V_1', v: '14 V' },
      { k: 'R', a: [0, 0], b: [2.8, 0], t: 'R_1', v: '2 Ω' },
      { k: 'R', a: [2.8, 0], b: [2.8, 2.4], t: 'R_3', v: '4 Ω' },
      { k: 'R', a: [2.8, 0], b: [5.8, 0], t: 'R_2', v: '4 Ω' },
      { k: 'V', a: [5.8, 0], b: [5.8, 2.4], t: 'V_2', v: '4 V' },
      ...w([0, 2.4], [5.8, 2.4]),
      { k: 'loop', at: [1.75, 1.2], t: 'I_1' }, { k: 'loop', at: [4.75, 1.2], t: 'I_2' },
      { k: 'dot', at: [2.8, 0] }, { k: 'dot', at: [2.8, 2.4] }, { k: 'gnd', at: [1.4, 2.4] },
    ],
    netlist: 'V1 a 0 14\nR1 a b 2\nR3 b 0 4\nR2 b c 4\nV2 c 0 4',
    expect: { R1: 3, R2: 1, R3: 2 },
  },
  superposition: {
    alt: { id: 'Sumber 12 V dan sumber arus 3 A bersama-sama mencatu R2', en: 'A 12 V source and a 3 A current source both feeding R2' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '12 V' },
      { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: '6 Ω' },
      { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_2', v: '3 Ω' },
      ...w([2.4, 0], [4.8, 0]), ...w([0, 2], [4.8, 2]),
      { k: 'I', a: [4.8, 2], b: [4.8, 0], t: 'I_1', v: '3 A' },
      { k: 'dot', at: [2.4, 0], t: 'A' }, { k: 'dot', at: [2.4, 2] }, { k: 'gnd', at: [1.2, 2] },
    ],
    netlist: 'V1 s 0 12\nR1 s A 6\nR2 A 0 3\nI1 0 A 3',
    expect: { A: 10 },
  },
  thevenin: {
    alt: { id: 'Rangkaian 24 V, R1 6 Ω, R2 3 Ω, R3 2 Ω dengan terminal a dan b', en: 'Circuit with 24 V, R1 6 Ω, R2 3 Ω, R3 2 Ω and terminals a and b' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '24 V' },
      { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: '6 Ω' },
      { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_2', v: '3 Ω' },
      { k: 'R', a: [2.4, 0], b: [4.8, 0], t: 'R_3', v: '2 Ω' },
      ...w([0, 2], [4.8, 2]),
      { k: 'dot', at: [2.4, 0] }, { k: 'dot', at: [2.4, 2] }, { k: 'gnd', at: [1.2, 2] },
      { k: 'term', at: [4.8, 0], t: 'a' }, { k: 'term', at: [4.8, 2], t: 'b' },
    ],
    netlist: 'V1 s 0 24\nR1 s m 6\nR2 m 0 3\nR3 m a 2\nRL a 0 4',
    expect: { a: 4, RL: 1 },
  },
  theveninEq: {
    alt: { id: 'Rangkaian ekuivalen Thévenin dengan beban RL', en: 'Thévenin equivalent circuit with load RL' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_{th}', v: '8 V' },
      { k: 'R', a: [0, 0], b: [3, 0], t: 'R_{th}', v: '4 Ω' },
      { k: 'R', a: [3, 0], b: [3, 2], t: 'R_L' },
      ...w([0, 2], [3, 2]),
      { k: 'term', at: [3, 0], t: 'a' }, { k: 'term', at: [3, 2], t: 'b' },
    ],
  },
  rc: {
    alt: { id: 'Sumber 10 V, saklar, R 10 kΩ, dan C 100 µF', en: '10 V source, switch, R 10 kΩ and C 100 µF' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '10 V' },
      { k: 'S', a: [0, 0], b: [1.6, 0], t: 't = 0' },
      { k: 'R', a: [1.6, 0], b: [4, 0], t: 'R', v: '10 kΩ' },
      { k: 'C', a: [4, 0], b: [4, 2], t: 'C', v: '100 µF' },
      ...w([0, 2], [4, 2]), { k: 'gnd', at: [2, 2] },
    ],
  },
  rlc: {
    alt: { id: 'Sumber AC 10 V, R 30 Ω, L 80 mH, C 25 µF seri', en: 'AC source 10 V with R 30 Ω, L 80 mH, C 25 µF in series' },
    els: [
      { k: 'AC', a: [0, 0], b: [0, 2], t: 'V_1', v: '10 V' },
      { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: '30 Ω' },
      { k: 'L', a: [2.4, 0], b: [4.9, 0], t: 'L_1', v: '80 mH' },
      { k: 'C', a: [4.9, 0], b: [4.9, 2], t: 'C_1', v: '25 µF' },
      ...w([0, 2], [4.9, 2]), { k: 'gnd', at: [2.4, 2] },
    ],
    netlist: 'V1 a 0 10\nR1 a b 30\nL1 b c 80m\nC1 c 0 25u',
    omega: 1000,
    expectAbs: { R1: 0.2 },
  },
  opampInv: {
    alt: { id: 'Penguat inverting dengan R1 1 kΩ dan Rf 10 kΩ', en: 'Inverting amplifier with R1 1 kΩ and Rf 10 kΩ' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 1.8], t: 'V_1', v: '0.5 V' }, { k: 'gnd', at: [0, 1.8] },
      { k: 'R', a: [0, 0], b: [2.2, 0], t: 'R_1', v: '1 kΩ' },
      ...w([2.2, 0], [2.8, 0]), ...w([2.2, 0], [2.2, -1.1]),
      { k: 'R', a: [2.2, -1.1], b: [5.2, -1.1], t: 'R_f', v: '10 kΩ' },
      ...w([5.2, -1.1], [5.2, 0.5], [6, 0.5]),
      { k: 'O', at: [2.8, 0] },
      ...w([4.8, 0.5], [5.2, 0.5]), ...w([2.8, 1], [2.8, 1.5]), { k: 'gnd', at: [2.8, 1.5] },
      { k: 'dot', at: [2.2, 0] }, { k: 'dot', at: [5.2, 0.5] }, { k: 'term', at: [6, 0.5], t: 'V_{out}' },
    ],
    netlist: 'V1 in 0 0.5\nR1 in n 1k\nRf n out 10k\nO1 out 0 n',
    expect: { n: 0, out: -5 },
  },
  bridge: {
    alt: { id: 'Jembatan Wheatstone dengan sumber 10 V', en: 'Wheatstone bridge with a 10 V source' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 4], t: 'V_1', v: '10 V' },
      ...w([0, 0], [4.8, 0]), ...w([0, 4], [4.8, 4]),
      { k: 'R', a: [2, 0], b: [2, 2], t: 'R_1', v: '1 kΩ' }, { k: 'R', a: [2, 2], b: [2, 4], t: 'R_2', v: '2 kΩ' },
      { k: 'R', a: [4.8, 0], b: [4.8, 2], t: 'R_3', v: '2 kΩ' }, { k: 'R', a: [4.8, 2], b: [4.8, 4], t: 'R_4', v: '2 kΩ' },
      { k: 'R', a: [2, 2], b: [4.8, 2], t: 'R_5', v: '5 kΩ' },
      { k: 'dot', at: [2, 0] }, { k: 'dot', at: [2, 4] }, { k: 'dot', at: [2, 2] }, { k: 'dot', at: [4.8, 2] }, { k: 'gnd', at: [1, 4] },
    ],
    netlist: 'V1 s 0 10\nR1 s a 1k\nR2 a 0 2k\nR3 s b 2k\nR4 b 0 2k\nR5 a b 5k',
  },
  lowpass: {
    alt: { id: 'Filter low-pass RC', en: 'RC low-pass filter' },
    els: [
      { k: 'AC', a: [0, 0], b: [0, 2], t: 'V_1', v: '1 V' },
      { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: '1 kΩ' },
      { k: 'C', a: [2.4, 0], b: [2.4, 2], t: 'C_1', v: '1 µF' },
      ...w([2.4, 0], [4.4, 0]), ...w([0, 2], [2.4, 2]),
      { k: 'dot', at: [2.4, 0] }, { k: 'term', at: [4.4, 0], t: 'out' }, { k: 'gnd', at: [1.2, 2] },
    ],
    netlist: 'V1 in 0 1\nR1 in out 1k\nC1 out 0 1u',
    omega: 1000,
    expectAbs: { out: Math.SQRT1_2 },
  },
};

// Circuits offered as starting points in the lab, in order.
export const LAB_PRESETS = [
  ['divider', { id: 'Pembagi tegangan', en: 'Voltage divider' }],
  ['nodal', { id: 'Dua simpul', en: 'Two nodes' }],
  ['mesh', { id: 'Dua mesh', en: 'Two meshes' }],
  ['bridge', { id: 'Jembatan Wheatstone', en: 'Wheatstone bridge' }],
  ['opampInv', { id: 'Penguat inverting', en: 'Inverting amplifier' }],
  ['lowpass', { id: 'Low-pass RC (AC)', en: 'RC low-pass (AC)' }],
  ['rlc', { id: 'RLC seri (AC)', en: 'Series RLC (AC)' }],
  ['rlcStep', { id: 'RLC teredam', en: 'Damped RLC' }],
  ['tuned', { id: 'Resonator terkopel', en: 'Coupled resonators' }],
  ['sallenKey', { id: 'Sallen-Key', en: 'Sallen-Key' }],
  ['csModel', { id: 'Penguat MOSFET', en: 'MOSFET amplifier' }],
  ['diodeR', { id: 'Dioda', en: 'Diode' }],
  ['howland', { id: 'Pompa Howland', en: 'Howland pump' }],
];
