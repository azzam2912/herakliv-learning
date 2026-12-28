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
};
