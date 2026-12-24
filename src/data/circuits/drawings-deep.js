// Drawings for the intermediate and advanced lessons. Same format as drawings.js, which merges them.
// `tol` loosens the check when printed values are rounded.
const w = (...pts) => pts.slice(1).map((b, i) => ({ k: 'W', a: pts[i], b }));
const dots = (...pts) => pts.map((at) => ({ k: 'dot', at }));

const NIC = [
  { k: 'gnd', at: [0.2, 0] }, { k: 'R', a: [0.2, 0], b: [2.4, 0], t: 'R_1', v: '1 kΩ' }, ...w([2.4, 0], [3, 0]), ...w([2.4, 0], [2.4, -1.1]),
  { k: 'R', a: [2.4, -1.1], b: [5.6, -1.1], t: 'R_2', v: '1 kΩ' }, ...w([5.6, -1.1], [5.6, 2.1]), { k: 'O', at: [3, 0] }, ...w([5, 0.5], [5.6, 0.5]),
  ...w([2.4, 1], [2.4, 2.1]), ...dots([2.4, 0], [2.4, 1], [5.6, 0.5]),
];

export const DEEP_DRAWINGS = {
  follower: {
    alt: { id: 'Pengikut emitor: Rb 1 kΩ, sumber dependen 99 ib, Re 100 Ω', en: 'Emitter follower: Rb 1 kΩ, dependent source 99 ib, Re 100 Ω' },
    els: [
      { k: 'term', at: [0, 0] }, { k: 'term', at: [0, 2] }, { k: 'i', at: [0.5, 0], dir: 'r', t: 'i_b' }, { k: 'R', a: [0.6, 0], b: [3, 0], t: 'R_b', v: '1 kΩ' }, ...w([0, 0], [0.6, 0]), ...w([3, 0], [5.2, 0]), ...w([0, 2], [5.2, 2]),
      { k: 'R', a: [3, 0], b: [3, 2], t: 'R_e', v: '100 Ω' }, { k: 'ID', a: [5.2, 2], b: [5.2, 0], t: 'βi_b' }, ...dots([3, 0], [3, 2]), { k: 'gnd', at: [1.5, 2] },
    ],
    netlist: 'I1 0 b 1m\nVs b c 0\nRb c e 1k\nF1 0 e Vs 99\nRe e 0 100',
    expect: { b: 11 },
  },
  negres: {
    alt: { id: 'Sumber 10 V, R1 2 Ω, dan sumber arus dependen g·va ke simpul a', en: '10 V source, R1 2 Ω and a dependent current source g·va into node a' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '10 V' }, { k: 'R', a: [0, 0], b: [2.6, 0], t: 'R_1', v: '2 Ω' }, { k: 'ID', a: [2.6, 2], b: [2.6, 0], t: 'gv_a', n: 'G1' },
      ...w([2.6, 0], [4.8, 0]), ...w([0, 2], [4.8, 2]), ...dots([2.6, 0], [2.6, 2]), { k: 'gnd', at: [1.3, 2] }, { k: 'term', at: [4.8, 0], t: 'a' }, { k: 'term', at: [4.8, 2], t: 'b' },
    ],
    netlist: 'V1 s 0 10\nR1 s a 2\nG1 0 a a 0 0.25',
    expect: { a: 20 },
  },
  nic: {
    alt: { id: 'Op-amp dengan umpan balik ke kedua masukan: R1, R2 ke input minus dan R3 ke input plus', en: 'Op-amp with feedback to both inputs: R1, R2 to the minus input and R3 to the plus input' },
    els: [...NIC, { k: 'R', a: [2.4, 2.1], b: [5.6, 2.1], t: 'R_3', v: '2 kΩ' }, ...w([0.9, 1], [3, 1]), { k: 'term', at: [0.9, 1] }, { k: 'i', at: [1.6, 1], dir: 'r', t: 'i_{in}' }, { k: 'term', at: [6.3, 0.5], t: 'v_{out}' }, ...w([5.6, 0.5], [6.3, 0.5])],
    netlist: 'V1 in 0 1\nR1 n 0 1k\nR2 n out 1k\nR3 out in 2k\nO1 out in n',
    expect: { out: 2, V1: 0.0005 },
  },
  howland: {
    alt: { id: 'Pompa arus Howland dengan empat resistor 1 kΩ dan beban RL', en: 'Howland current pump with four 1 kΩ resistors and load RL' },
    els: [...NIC, { k: 'R', a: [2.4, 2.1], b: [5.6, 2.1], t: 'R_3', v: '1 kΩ' }, { k: 'V', a: [-2, 1], b: [-2, 3], t: 'V_1', v: '1 V' }, { k: 'gnd', at: [-2, 3] }, { k: 'R', a: [-2, 1], b: [0.6, 1], t: 'R_4', v: '1 kΩ', side: -1 }, ...w([0.6, 1], [3, 1]),
      { k: 'R', a: [1.2, 1], b: [1.2, 3], t: 'R_L', v: '500 Ω', side: 1 }, { k: 'gnd', at: [1.2, 3] }, ...dots([1.2, 1])],
    netlist: 'V1 s 0 1\nR4 s p 1k\nRL p 0 500\nR1 n 0 1k\nR2 n out 1k\nR3 out p 1k\nO1 out p n',
    expect: { RL: 0.001, p: 0.5, out: 1 },
  },
  tee: {
    alt: { id: 'Sumber 10 V, R1 1 kΩ, R3 3 kΩ ke bawah, R2 2 kΩ ke hubung singkat', en: '10 V source, R1 1 kΩ, R3 3 kΩ in shunt, R2 2 kΩ into a short' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '10 V' }, { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: '1 kΩ' }, { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_3', v: '3 kΩ' }, { k: 'R', a: [2.4, 0], b: [4.8, 0], t: 'R_2', v: '2 kΩ' },
      ...w([4.8, 0], [4.8, 2], [0, 2]), { k: 'i', at: [4.8, 1], dir: 'd', t: 'I_2' }, ...dots([2.4, 0], [2.4, 2]), { k: 'gnd', at: [1.2, 2] },
    ],
    netlist: 'V1 a 0 10\nR1 a m 1k\nR3 m 0 3k\nR2 m 0 2k',
    expect: { R2: (10 / 2200) * 0.6 },
  },
  rlcStep: {
    alt: { id: 'RLC seri dengan saklar dan sumber 10 V', en: 'Series RLC with a switch and a 10 V source' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '10 V' }, { k: 'S', a: [0, 0], b: [1.5, 0], t: 't = 0' }, { k: 'R', a: [1.5, 0], b: [3.6, 0], t: 'R_1', v: '40 Ω' }, { k: 'L', a: [3.6, 0], b: [6, 0], t: 'L_1', v: '10 mH' }, { k: 'C', a: [6, 0], b: [6, 2], t: 'C_1', v: '1 µF' }, ...w([0, 2], [6, 2]), { k: 'gnd', at: [3, 2] },
    ],
    netlist: 'V1 s 0 10\nR1 s a 40\nL1 a out 10m\nC1 out 0 1u',
    expect: { out: 10 },
  },
  probe: {
    alt: { id: 'R1 9 MΩ paralel C1, lalu R2 1 MΩ paralel C2 20 pF', en: 'R1 9 MΩ parallel C1, then R2 1 MΩ parallel C2 20 pF' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '10 V' }, ...w([0, 0], [1, 0]), { k: 'R', a: [1, 0], b: [3.6, 0], t: 'R_1', v: '9 MΩ', side: -1 }, ...w([1, 0], [1, -1]), { k: 'C', a: [1, -1], b: [3.6, -1], t: 'C_1', v: '2.2222 pF' }, ...w([3.6, -1], [3.6, 0], [7.4, 0]),
      { k: 'R', a: [4.4, 0], b: [4.4, 2], t: 'R_2', v: '1 MΩ' }, { k: 'C', a: [6.4, 0], b: [6.4, 2], t: 'C_2', v: '20 pF' }, ...w([0, 2], [6.4, 2]), ...dots([1, 0], [3.6, 0], [4.4, 0], [6.4, 0], [4.4, 2]), { k: 'term', at: [7.4, 0], t: 'v_2' }, { k: 'gnd', at: [2.2, 2] },
    ],
    netlist: 'V1 s 0 10\nR1 s out 9M\nC1 s out 2.2222p\nR2 out 0 1M\nC2 out 0 20p',
    expect: { out: 1 },
  },
  lmatch: {
    alt: { id: 'Sumber 50 Ω, induktor seri, kapasitor paralel dengan beban 200 Ω', en: '50 Ω source, series inductor, capacitor across a 200 Ω load' },
    els: [
      { k: 'AC', a: [0, 0], b: [0, 2], t: 'V_1', v: '1 V' }, { k: 'R', a: [0, 0], b: [2.3, 0], t: 'R_1', v: '50 Ω' }, { k: 'L', a: [2.3, 0], b: [4.7, 0], t: 'L_1', v: '8.66 µH' }, { k: 'C', a: [4.7, 0], b: [4.7, 2], t: 'C_1', v: '866 pF' }, { k: 'R', a: [6.6, 0], b: [6.6, 2], t: 'R_L', v: '200 Ω' }, ...w([4.7, 0], [6.6, 0]), ...w([0, 2], [6.6, 2]), ...dots([4.7, 0], [4.7, 2]), { k: 'gnd', at: [2.3, 2] },
    ],
    netlist: 'V1 s 0 1\nR1 s a 50\nL1 a out 8.66u\nC1 out 0 866p\nRL out 0 200',
    omega: 1e7,
    expectAbs: { out: 1 },
    tol: 1e-3,
  },
  coupled: {
    alt: { id: 'Dua kumparan terkopel, L1 10 mH dan L2 40 mH, beban 30 Ω di sekunder', en: 'Two coupled coils, L1 10 mH and L2 40 mH, with 30 Ω on the secondary' },
    els: [
      { k: 'term', at: [0, 0] }, { k: 'term', at: [0, 2] }, ...w([0, 0], [2.6, 0]), ...w([0, 2], [2.6, 2]), { k: 'L', a: [2.6, 0], b: [2.6, 2], t: 'L_1', v: '10 mH', side: -1 }, { k: 'L', a: [3.8, 2], b: [3.8, 0], t: 'L_2', v: '40 mH', side: 1 },
      { k: 'pol', at: [2.85, 0.3] }, { k: 'pol', at: [3.55, 0.3] }, ...w([3.8, 0], [6.2, 0]), ...w([3.8, 2], [6.2, 2]), { k: 'R', a: [6.2, 0], b: [6.2, 2], t: 'R_L', v: '30 Ω' }, { k: 'i', at: [1, 0], dir: 'r', t: 'I_1' },
    ],
    netlist: 'I1 0 a 1\nL1 a 0 10m\nL2 b 0 40m\nK1 L1 L2 0.5\nRL b 0 30',
    omega: 1000,
    expectAbs: { a: Math.hypot(1.2, 8.4) },
  },
  tuned: {
    alt: { id: 'Dua rangkaian RLC seri yang terkopel lewat induktornya', en: 'Two series RLC circuits coupled through their inductors' },
    els: [
      { k: 'AC', a: [0, 0], b: [0, 2], t: 'V_1', v: '1 V' }, { k: 'R', a: [0, 0], b: [2, 0], t: 'R_1', v: '1 Ω' }, { k: 'C', a: [2, 0], b: [4, 0], t: 'C_1', v: '1 µF' }, { k: 'L', a: [4, 0], b: [4, 2], t: 'L_1', v: '1 mH', side: -1 }, ...w([0, 2], [4, 2]),
      { k: 'L', a: [5.2, 2], b: [5.2, 0], t: 'L_2', v: '1 mH', side: 1 }, { k: 'C', a: [5.2, 0], b: [7.4, 0], t: 'C_2', v: '1 µF' }, { k: 'R', a: [7.4, 0], b: [7.4, 2], t: 'R_2', v: '1 Ω' }, ...w([5.2, 2], [7.4, 2]), { k: 'pol', at: [4.25, 0.3] }, { k: 'pol', at: [4.95, 0.3] },
    ],
    netlist: 'V1 s 0 1\nR1 s a 1\nC1 a b 1u\nL1 b 0 1m\nL2 c 0 1m\nK1 L1 L2 0.2\nC2 c d 1u\nR2 d 0 1',
    omega: 28868,
    expectAbs: { d: 0.5 },
    tol: 2e-3,
  },
  rcLadder: {
    alt: { id: 'Tangga RC dua tingkat, R 1 kΩ dan C 1 µF', en: 'Two-stage RC ladder, R 1 kΩ and C 1 µF' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '1 V' }, { k: 'R', a: [0, 0], b: [2.2, 0], t: 'R_1', v: '1 kΩ' }, { k: 'C', a: [2.2, 0], b: [2.2, 2], t: 'C_1', v: '1 µF' }, { k: 'R', a: [2.2, 0], b: [4.6, 0], t: 'R_2', v: '1 kΩ' }, { k: 'C', a: [4.6, 0], b: [4.6, 2], t: 'C_2', v: '1 µF' }, ...w([4.6, 0], [6, 0]), ...w([0, 2], [4.6, 2]), ...dots([2.2, 0], [4.6, 0], [2.2, 2]), { k: 'term', at: [6, 0], t: 'v_o' }, { k: 'gnd', at: [1.1, 2] },
    ],
    netlist: 'V1 s 0 1\nR1 s a 1k\nC1 a 0 1u\nR2 a out 1k\nC2 out 0 1u',
    omega: 1000,
    expectAbs: { out: 1 / 3 },
  },
  allpass: {
    alt: { id: 'Op-amp all-pass: R1 dan R2 di input minus, R3 dan C1 di input plus', en: 'All-pass op-amp: R1 and R2 at the minus input, R3 and C1 at the plus input' },
    els: [
      { k: 'term', at: [-0.6, 0], t: 'V_i' }, ...w([-0.6, 0], [0, 0], [0, 1]), { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_1', v: '10 kΩ' }, { k: 'R', a: [0, 1], b: [2.4, 1], t: 'R_3', v: '1 kΩ', side: -1 }, ...w([2.4, 0], [3, 0]), ...w([2.4, 1], [3, 1]), ...w([2.4, 0], [2.4, -1.1]), { k: 'R', a: [2.4, -1.1], b: [5.6, -1.1], t: 'R_2', v: '10 kΩ' }, ...w([5.6, -1.1], [5.6, 0.5]), { k: 'O', at: [3, 0] }, ...w([5, 0.5], [6.3, 0.5]),
      { k: 'C', a: [2.4, 1], b: [2.4, 2.8], t: 'C_1', v: '1 µF' }, { k: 'gnd', at: [2.4, 2.8] }, ...dots([0, 0], [2.4, 0], [2.4, 1], [5.6, 0.5]), { k: 'term', at: [6.3, 0.5], t: 'V_o' },
    ],
    netlist: 'V1 in 0 1\nR1 in n 10k\nR2 n out 10k\nR3 in p 1k\nC1 p 0 1u\nO1 out p n',
    omega: 1000,
    expectAbs: { out: 1 },
  },
  sallenKey: {
    alt: { id: 'Low-pass Sallen-Key penguatan 1 dengan R1, R2 10 kΩ', en: 'Unity-gain Sallen-Key low-pass with R1, R2 10 kΩ' },
    els: [
      { k: 'term', at: [0, 0], t: 'v_i' }, { k: 'R', a: [0, 0], b: [2, 0], t: 'R_1', v: '10 kΩ' }, { k: 'R', a: [2, 0], b: [4.2, 0], t: 'R_2', v: '10 kΩ' }, ...w([4.2, 0], [5, 0]), { k: 'O', at: [5, 0], flip: true }, ...w([5, 1], [5, 2], [7.4, 2], [7.4, -1.2]), ...w([7, 0.5], [8, 0.5]),
      { k: 'C', a: [4.2, 0], b: [4.2, 2], t: 'C_2', v: '11.25 nF', side: -1 }, { k: 'gnd', at: [4.2, 2] }, ...w([2, 0], [2, -1.2]), { k: 'C', a: [2, -1.2], b: [7.4, -1.2], t: 'C_1', v: '22.51 nF' }, ...dots([2, 0], [4.2, 0], [7.4, 0.5]), { k: 'term', at: [8, 0.5], t: 'v_o' },
    ],
    netlist: 'V1 in 0 1\nR1 in x 10k\nR2 x p 10k\nC1 x out 22.51n\nC2 p 0 11.25n\nO1 out p out',
    omega: 6283.2,
    expectAbs: { out: Math.SQRT1_2 },
    tol: 1e-3,
  },
  twoport: {
    alt: { id: 'Kotak dua-port dengan v1, i1 di kiri dan v2, i2 di kanan', en: 'A two-port box with v1, i1 on the left and v2, i2 on the right' },
    els: [
      ...w([1.5, -0.5], [3.7, -0.5], [3.7, 2.1], [1.5, 2.1], [1.5, -0.5]), ...w([0, 0], [1.5, 0]), ...w([0, 1.6], [1.5, 1.6]), ...w([3.7, 0], [5.2, 0]), ...w([3.7, 1.6], [5.2, 1.6]), { k: 'term', at: [0, 0] }, { k: 'term', at: [0, 1.6] }, { k: 'term', at: [5.2, 0] }, { k: 'term', at: [5.2, 1.6] },
      { k: 'i', at: [0.8, 0], dir: 'r', t: 'i_1' }, { k: 'i', at: [4.4, 0], dir: 'l', t: 'i_2' }, { k: 'v', a: [0, 0.35], b: [0, 1.25], t: 'v_1' }, { k: 'v', a: [5.2, 0.35], b: [5.2, 1.25], t: 'v_2' },
    ],
  },
  pad: {
    alt: { id: 'Peredam T di antara sumber 50 Ω dan beban 50 Ω', en: 'T-pad between a 50 Ω source and a 50 Ω load' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '2 V' }, { k: 'R', a: [0, 0], b: [2, 0], t: 'R_S', v: '50 Ω' }, { k: 'R', a: [2, 0], b: [4.2, 0], t: 'R_1', v: '25.97 Ω' }, { k: 'R', a: [4.2, 0], b: [4.2, 2], t: 'R_2', v: '35.14 Ω' }, { k: 'R', a: [4.2, 0], b: [6.4, 0], t: 'R_3', v: '25.97 Ω' }, { k: 'R', a: [7.2, 0], b: [7.2, 2], t: 'R_L', v: '50 Ω' }, ...w([6.4, 0], [7.2, 0]), ...w([0, 2], [7.2, 2]), ...dots([4.2, 0], [4.2, 2]), { k: 'gnd', at: [2, 2] },
    ],
    netlist: 'V1 s 0 2\nRS s a 50\nR1 a m 25.97\nR2 m 0 35.14\nR3 m b 25.97\nRL b 0 50',
    expect: { a: 1, b: 1 / Math.sqrt(10) },
    tol: 1e-3,
  },
  diodeR: {
    alt: { id: 'Sumber 5 V, resistor 1 kΩ, dan dioda ke ground', en: '5 V source, 1 kΩ resistor and a diode to ground' },
    els: [{ k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '5 V' }, { k: 'R', a: [0, 0], b: [3, 0], t: 'R_1', v: '1 kΩ' }, { k: 'D', a: [3, 0], b: [3, 2], t: 'D_1' }, ...w([0, 2], [3, 2]), { k: 'gnd', at: [1.5, 2] }],
    netlist: 'V1 s 0 5\nR1 s a 1k\nD1 a 0 1e-14',
    expect: { a: 0.69249, D1: 0.0043075 },
    tol: 1e-5,
  },
  csAmp: {
    alt: { id: 'Penguat common-source dengan RD 10 kΩ dan RS 1 kΩ', en: 'Common-source amplifier with RD 10 kΩ and RS 1 kΩ' },
    els: [
      { k: 'term', at: [0.6, 1.2], t: 'v_i' }, ...w([0.6, 1.2], [2, 1.2]), { k: 'M', at: [2, 1.2] }, { k: 'R', a: [3, -1.6], b: [3, 0.2], t: 'R_D', v: '10 kΩ' }, { k: 'term', at: [3, -1.6], t: 'V_{DD}' }, { k: 'R', a: [3, 2.2], b: [3, 4], t: 'R_S', v: '1 kΩ' }, { k: 'gnd', at: [3, 4] }, ...w([3, 0.2], [4.6, 0.2]), ...dots([3, 0.2]), { k: 'term', at: [4.6, 0.2], t: 'v_o' },
    ],
  },
  csModel: {
    alt: { id: 'Model sinyal kecil: gm vgs paralel ro, RS di source, RD di drain', en: 'Small-signal model: gm vgs in parallel with ro, RS at the source, RD at the drain' },
    els: [
      { k: 'V', a: [0, 1.4], b: [0, 3.8], t: 'V_1', v: '1 V' }, { k: 'dot', at: [0, 1.4], t: 'g' }, { k: 'ID', a: [2.6, 0], b: [2.6, 2], t: 'g_mv_{gs}', n: 'G1' }, { k: 'R', a: [4.4, 0], b: [4.4, 2], t: 'r_o', v: '50 kΩ' }, { k: 'R', a: [6.6, 0], b: [6.6, 3.8], t: 'R_D', v: '10 kΩ' }, { k: 'R', a: [3.5, 2], b: [3.5, 3.8], t: 'R_S', v: '1 kΩ' },
      ...w([2.6, 0], [6.6, 0]), ...w([2.6, 2], [4.4, 2]), ...w([0, 3.8], [6.6, 3.8]), { k: 'dot', at: [4.4, 0], t: 'd' }, { k: 'dot', at: [3.5, 2] }, { k: 'dot', at: [3.5, 3.8] }, { k: 'gnd', at: [1.6, 3.8] },
    ],
    netlist: 'V1 g 0 1\nG1 d s g s 2m\nro d s 50k\nRD d 0 10k\nRS s 0 1k',
    expect: { d: -1e6 / 161e3 },
  },
};
