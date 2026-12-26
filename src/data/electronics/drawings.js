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
};
