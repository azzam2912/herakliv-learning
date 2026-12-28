// One small drawing per circuit symbol, for the chapter that explains them. Same format as drawings.js.
const w = (...pts) => pts.slice(1).map((b, i) => ({ k: 'W', a: pts[i], b }));
const dots = (...pts) => pts.map((at) => ({ k: 'dot', at }));
const ends = (...pts) => pts.map((at) => ({ k: 'term', at }));
const pair = (k, t, x, more) => [{ k, a: [x, 0], b: [x + 2, 0], t, ...more }, ...ends([x, 0], [x + 2, 0])];

export const SYMBOL_DRAWINGS = {
  symWires: {
    alt: { id: 'Kiri: dua kawat bersilangan tanpa titik. Kanan: dua kawat bersilangan dengan titik.', en: 'Left: two wires crossing without a dot. Right: two wires crossing with a dot.' },
    els: [...w([0, 1], [2, 1]), ...w([1, 0], [1, 2]), ...w([3.4, 1], [5.4, 1]), ...w([4.4, 0], [4.4, 2]), ...dots([4.4, 1])],
  },
  symNodes: {
    alt: { id: 'Sumber dan dua resistor. Garis atas satu simpul bernama A, garis bawah satu simpul yang diberi ground.', en: 'A source and two resistors. The top line is one node called A, the bottom line one node with the ground symbol.' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '6 V' }, { k: 'R', a: [2.4, 0], b: [2.4, 2], t: 'R_1', v: '3 Ω' }, { k: 'R', a: [4.8, 0], b: [4.8, 2], t: 'R_2', v: '6 Ω' },
      ...w([0, 0], [4.8, 0]), ...w([0, 2], [4.8, 2]), { k: 'dot', at: [2.4, 0], t: 'A' }, ...dots([2.4, 2]), { k: 'gnd', at: [1.2, 2] },
    ],
    netlist: 'V1 A 0 6\nR1 A 0 3\nR2 A 0 6',
    expect: { A: 6, R1: 2, R2: 1 },
  },
  symGround: {
    alt: { id: 'Dua gambar rangkaian yang sama: sekali dengan kawat balik, sekali dengan dua simbol ground', en: 'Two drawings of the same circuit: once with a return wire, once with two ground symbols' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '9 V' }, ...w([0, 0], [2, 0]), { k: 'R', a: [2, 0], b: [2, 2], t: 'R_1', v: '3 Ω' }, ...w([0, 2], [2, 2]),
      { k: 'V', a: [4.6, 0], b: [4.6, 2], t: 'V_1', v: '9 V', side: -1 }, ...w([4.6, 0], [6.6, 0]), { k: 'R', a: [6.6, 0], b: [6.6, 2], t: 'R_1', v: '3 Ω' }, { k: 'gnd', at: [4.6, 2] }, { k: 'gnd', at: [6.6, 2] },
    ],
  },
  symRCL: {
    alt: { id: 'Simbol resistor R, kapasitor C, dan induktor L', en: 'The symbols of a resistor R, a capacitor C and an inductor L' },
    els: [...pair('R', 'R', 0), ...pair('C', 'C', 3), ...pair('L', 'L', 6)],
  },
  symSources: {
    alt: { id: 'Simbol sumber tegangan tetap V, sumber tegangan bolak-balik v, dan sumber arus I', en: 'The symbols of a constant voltage source V, an alternating voltage source v and a current source I' },
    els: [...pair('V', 'V', 0), ...pair('AC', 'v(t)', 3), ...pair('I', 'I', 6)],
  },
  symDependent: {
    alt: { id: 'Simbol sumber tegangan dependen dan sumber arus dependen, keduanya belah ketupat', en: 'The symbols of a dependent voltage source and a dependent current source, both diamonds' },
    els: [...pair('VD', 'Av_x', 0), ...pair('ID', 'βi_x', 3.2)],
  },
  symSwitch: {
    alt: { id: 'Simbol saklar yang terbuka dan simbol elemen umum berupa kotak', en: 'The symbol of an open switch and the box for a general element' },
    els: [...pair('S', 'S', 0), ...pair('box', 'X', 3)],
  },
  symDiode: {
    alt: { id: 'Simbol dioda dengan arus mengalir dari anoda ke katoda', en: 'The symbol of a diode with current flowing from anode to cathode' },
    els: [{ k: 'D', a: [0, 0], b: [2.4, 0], t: 'D' }, { k: 'i', at: [0.35, 0], dir: 'r', t: 'i' }, { k: 'term', at: [0, 0], t: 'A' }, { k: 'term', at: [2.4, 0], t: 'K' }],
  },
  symTransistors: {
    alt: { id: 'Simbol transistor NPN dengan kaki B, C, E; NMOS dan PMOS dengan kaki G, D, S', en: 'The symbols of an NPN transistor with legs B, C, E, and of NMOS and PMOS with legs G, D, S' },
    els: [
      { k: 'Q', at: [0, 1], t: 'NPN' }, { k: 'term', at: [0, 1], t: 'B' }, { k: 'term', at: [1, 0], t: 'C' }, { k: 'term', at: [1, 2], t: 'E' },
      { k: 'M', at: [3.6, 1], t: 'NMOS' }, { k: 'term', at: [3.6, 1], t: 'G', left: true }, { k: 'term', at: [4.6, 0], t: 'D' }, { k: 'term', at: [4.6, 2], t: 'S' },
      { k: 'P', at: [7.4, 1], t: 'PMOS' }, { k: 'term', at: [7.4, 1], t: 'G', left: true }, { k: 'term', at: [8.4, 0], t: 'S' }, { k: 'term', at: [8.4, 2], t: 'D' },
    ],
  },
  symOpamp: {
    alt: { id: 'Simbol op-amp: segitiga dengan dua masukan dan satu keluaran', en: 'The symbol of an op-amp: a triangle with two inputs and one output' },
    els: [{ k: 'O', at: [0, 0] }, { k: 'term', at: [0, 0], t: 'v_−' }, { k: 'term', at: [0, 1], t: 'v_+' }, { k: 'term', at: [2, 0.5], t: 'v_o' }],
  },
  symMarks: {
    alt: { id: 'Resistor dengan panah arus i masuk dari kiri dan tanda tegangan + di kiri, − di kanan', en: 'A resistor with a current arrow i entering from the left and voltage marks + on the left, − on the right' },
    els: [{ k: 'R', a: [0, 0], b: [3, 0], t: 'R' }, { k: 'i', at: [0.45, 0], dir: 'r', t: 'i' }, { k: 'v', a: [0.6, 0.7], b: [2.4, 0.7], t: 'v' }, ...ends([0, 0], [3, 0])],
  },
  // The worked examples of the basic chapters that drawings.js does not have yet.
  supernode: {
    alt: { id: 'Sumber arus 3 A ke simpul A, R1 2 Ω dari A ke ground, sumber 3 V dari A ke B, R2 4 Ω dari B ke ground', en: 'A 3 A current source into node A, R1 2 Ω from A to ground, a 3 V source from A to B, R2 4 Ω from B to ground' },
    els: [
      { k: 'I', a: [0, 2], b: [0, 0], t: 'I_1', v: '3 A' }, ...w([0, 0], [2, 0]), { k: 'R', a: [2, 0], b: [2, 2], t: 'R_1', v: '2 Ω' }, { k: 'V', a: [2, 0], b: [4.6, 0], t: 'V_1', v: '3 V' },
      { k: 'R', a: [4.6, 0], b: [4.6, 2], t: 'R_2', v: '4 Ω' }, ...w([0, 2], [4.6, 2]), { k: 'dot', at: [2, 0], t: 'A' }, { k: 'dot', at: [4.6, 0], t: 'B' }, ...dots([2, 2]), { k: 'gnd', at: [3.3, 2] },
    ],
    netlist: 'I1 0 A 3\nR1 A 0 2\nV1 A B 3\nR2 B 0 4',
    expect: { A: 5, B: 2, R2: 0.5 },
  },
  supermesh: {
    alt: { id: 'Dua mesh dengan sumber arus 2 A di perbatasannya: V1 14 V, R1 2 Ω, R2 3 Ω, R3 1 Ω', en: 'Two meshes with a 2 A current source on their border: V1 14 V, R1 2 Ω, R2 3 Ω, R3 1 Ω' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2.4], t: 'V_1', v: '14 V' }, { k: 'R', a: [0, 0], b: [2.8, 0], t: 'R_1', v: '2 Ω' }, { k: 'I', a: [2.8, 2.4], b: [2.8, 0], t: 'I_S', v: '2 A' },
      { k: 'R', a: [2.8, 0], b: [6, 0], t: 'R_2', v: '3 Ω' }, { k: 'R', a: [6, 0], b: [6, 2.4], t: 'R_3', v: '1 Ω' }, ...w([0, 2.4], [6, 2.4]),
      { k: 'loop', at: [1.5, 1.2], t: 'I_1' }, { k: 'loop', at: [4.9, 1.2], t: 'I_2' }, ...dots([2.8, 0], [2.8, 2.4]), { k: 'gnd', at: [1.4, 2.4] },
    ],
    netlist: 'V1 a 0 14\nR1 a b 2\nIS 0 b 2\nR2 b c 3\nR3 c 0 1',
    expect: { b: 12, R1: 1, R2: 3 },
  },
  nonInverting: {
    alt: { id: 'Penguat tak membalik: V1 0,5 V di masukan +, Rf 9 kΩ dari keluaran ke masukan −, Rg 1 kΩ dari masukan − ke ground', en: 'Non-inverting amplifier: V1 0.5 V at the + input, Rf 9 kΩ from the output to the − input, Rg 1 kΩ from the − input to ground' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2], t: 'V_1', v: '0.5 V' }, { k: 'gnd', at: [0, 2] }, ...w([0, 0], [2.2, 0]), { k: 'O', at: [2.2, 0], flip: true },
      ...w([2.2, 1], [1.7, 1], [1.7, 2.3]), { k: 'R', a: [1.7, 2.3], b: [4.8, 2.3], t: 'R_f', v: '9 kΩ', side: -1 }, ...w([4.8, 2.3], [4.8, 0.5]), ...w([4.2, 0.5], [5.6, 0.5]),
      { k: 'R', a: [1.7, 2.3], b: [1.7, 4], t: 'R_g', v: '1 kΩ' }, { k: 'gnd', at: [1.7, 4] }, ...dots([1.7, 2.3], [4.8, 0.5]), { k: 'term', at: [5.6, 0.5], t: 'V_{out}' },
    ],
    netlist: 'V1 in 0 0.5\nRg n 0 1k\nRf n out 9k\nO1 out in n',
    expect: { n: 0.5, out: 5 },
  },
};
