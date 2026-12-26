// Circuit drawings of the electronics lessons; format as in ../circuits/drawings.js, which merges them.
const w = (...pts) => pts.slice(1).map((b, i) => ({ k: 'W', a: pts[i], b }));
const dots = (...pts) => pts.map((at) => ({ k: 'dot', at }));

export const ELECTRONIC_DRAWINGS = {
  elInverterR: {
    alt: { id: 'Inverter NMOS dengan beban resistor', en: 'NMOS inverter with a resistor load' },
    els: [{ k: 'term', at: [0.6, 1.2], t: 'v_i' }, ...w([0.6, 1.2], [2, 1.2]), { k: 'M', at: [2, 1.2] }, { k: 'R', a: [3, -1.8], b: [3, 0.2], t: 'R_L' }, { k: 'term', at: [3, -1.8], t: 'V_{DD}' }, { k: 'gnd', at: [3, 2.2] }, ...w([3, 0.2], [4.6, 0.2]), ...dots([3, 0.2]), { k: 'term', at: [4.6, 0.2], t: 'v_o' }],
  },
  elCmos: {
    alt: { id: 'Inverter CMOS: PMOS di atas, NMOS di bawah', en: 'CMOS inverter: PMOS above, NMOS below' },
    els: [{ k: 'P', at: [2, 0] }, { k: 'M', at: [2, 2] }, ...w([2, 0], [2, 2]), ...w([0.8, 1], [2, 1]), { k: 'term', at: [0.8, 1], t: 'v_i' }, { k: 'term', at: [3, -1], t: 'V_{DD}' }, { k: 'gnd', at: [3, 3] }, ...w([3, 1], [4.4, 1]), ...dots([2, 1], [3, 1]), { k: 'term', at: [4.4, 1], t: 'v_o' }],
  },
  elNand: {
    alt: { id: 'NAND CMOS dua masukan', en: 'Two-input CMOS NAND' },
    els: [
      { k: 'P', at: [2, 0] }, { k: 'P', at: [4.6, 0] }, { k: 'M', at: [2, 2] }, { k: 'M', at: [2, 4] }, ...w([1.2, 0], [2, 0]), ...w([3.9, 0], [4.6, 0]), ...w([1.2, 2], [2, 2]), ...w([1.2, 4], [2, 4]),
      { k: 'dot', at: [1.2, 0], t: 'A' }, { k: 'dot', at: [3.9, 0], t: 'B' }, { k: 'dot', at: [1.2, 2], t: 'A' }, { k: 'dot', at: [1.2, 4], t: 'B' },
      ...w([3, -1], [5.6, -1]), { k: 'dot', at: [4.3, -1], t: 'V_{DD}' }, ...w([3, 1], [6.8, 1]), ...dots([3, 1], [5.6, 1]), { k: 'term', at: [6.8, 1], t: 'Y' }, { k: 'gnd', at: [3, 5] },
    ],
  },
  elDram: {
    alt: { id: 'Sel DRAM: transistor akses dan kapasitor sel', en: 'DRAM cell: access transistor and cell capacitor' },
    els: [{ k: 'M', at: [2, 1] }, ...w([0.8, 1], [2, 1]), { k: 'term', at: [0.8, 1], t: 'word' }, ...w([3, 0], [3, -0.4], [4.6, -0.4]), { k: 'term', at: [4.6, -0.4], t: 'bit' }, { k: 'C', a: [3, 2], b: [3, 3.8], t: 'C_s' }, { k: 'gnd', at: [3, 3.8] }],
  },
  dvTiga: {
    alt: { id: 'Tiga konfigurasi: common-source, common-gate, common-drain', en: 'Three configurations: common-source, common-gate, common-drain' },
    els: [
      ...w([0.2, 1.2], [1.2, 1.2]), { k: 'term', at: [0.2, 1.2], t: 'v_i' }, { k: 'M', at: [1.2, 1.2] }, { k: 'R', a: [2.2, -1.6], b: [2.2, 0.2], t: 'R_D' }, { k: 'gnd', at: [2.2, 2.2] }, ...w([2.2, 0.2], [3, 0.2]), { k: 'term', at: [3, 0.2], t: 'v_o' },
      ...w([4.8, 1.2], [5.6, 1.2]), { k: 'gnd', at: [4.8, 1.2] }, { k: 'M', at: [5.6, 1.2] }, { k: 'R', a: [6.6, -1.6], b: [6.6, 0.2], t: 'R_D' }, ...w([6.6, 0.2], [7.4, 0.2]), { k: 'term', at: [7.4, 0.2], t: 'v_o' }, ...w([6.6, 2.2], [6.6, 2.8], [7.4, 2.8]), { k: 'term', at: [7.4, 2.8], t: 'v_i' },
      ...w([9.4, 1.2], [10, 1.2]), { k: 'term', at: [9.4, 1.2], t: 'v_i', left: true }, { k: 'M', at: [10, 1.2] }, ...w([11, 0.2], [11, -1.6]), { k: 'R', a: [11, 2.2], b: [11, 4], t: 'R_S' }, { k: 'gnd', at: [11, 4] }, ...w([11, 2.2], [11.9, 2.2]), { k: 'term', at: [11.9, 2.2], t: 'v_o' },
      ...w([2.2, -1.6], [11, -1.6]), { k: 'dot', at: [6.6, -1.6], t: 'V_{DD}' }, ...dots([2.2, 0.2], [6.6, 0.2], [11, 2.2]),
    ],
  },
  dvPasangan: {
    alt: { id: 'Pasangan diferensial dengan dua resistor beban dan sumber arus ekor', en: 'Differential pair with two load resistors and a tail current source' },
    els: [
      ...w([0.6, 1.2], [1.4, 1.2]), { k: 'term', at: [0.6, 1.2], t: 'v_1' }, { k: 'M', at: [1.4, 1.2] }, { k: 'M', at: [5.8, 1.2], flip: true },
      ...w([5.8, 1.2], [6.6, 1.2]), { k: 'term', at: [6.6, 1.2], t: 'v_2' }, { k: 'R', a: [2.4, -1.6], b: [2.4, 0.2], t: 'R_{D1}' }, { k: 'R', a: [4.8, -1.6], b: [4.8, 0.2], t: 'R_{D2}' }, ...w([2.4, -1.6], [4.8, -1.6]), { k: 'dot', at: [3.6, -1.6], t: 'V_{DD}' },
      ...w([2.4, 2.2], [4.8, 2.2]), { k: 'I', a: [3.6, 2.2], b: [3.6, 4], t: 'I_{SS}' }, { k: 'gnd', at: [3.6, 4] }, ...dots([3.6, 2.2]),
    ],
  },
  dvMiller: {
    alt: { id: 'Model sinyal kecil common-source dengan Cgs, Cgd, dan beban kapasitif', en: 'Small-signal common-source model with Cgs, Cgd and a capacitive load' },
    els: [
      { k: 'V', a: [0, 0], b: [0, 2.2], t: 'V_1', v: '1 V' }, { k: 'R', a: [0, 0], b: [2.4, 0], t: 'R_s', v: '5 kΩ' }, { k: 'C', a: [2.4, 0], b: [2.4, 2.2], t: 'C_{gs}', v: '100 fF' }, { k: 'C', a: [2.4, 0], b: [5.2, 0], t: 'C_{gd}', v: '20 fF' },
      { k: 'ID', a: [5.2, 0], b: [5.2, 2.2], t: 'g_mv_{gs}', n: 'G1' }, { k: 'R', a: [7.4, 0], b: [7.4, 2.2], t: 'R_L', v: '10 kΩ' }, { k: 'C', a: [9.4, 0], b: [9.4, 2.2], t: 'C_L', v: '100 fF' },
      ...w([5.2, 0], [9.4, 0]), ...w([0, 2.2], [9.4, 2.2]), { k: 'gnd', at: [1.2, 2.2] }, ...dots([2.4, 0], [2.4, 2.2], [5.2, 0], [5.2, 2.2], [7.4, 0], [7.4, 2.2]),
    ],
    netlist: 'V1 s 0 1\nRs s g 5k\nCgs g 0 100f\nCgd g d 20f\nG1 d 0 g 0 2m\nRL d 0 10k\nCL d 0 100f',
    omega: 2 * Math.PI * 44.011e6, expectAbs: { d: 20 / Math.SQRT2 }, tol: 1e-4,
  },
};
