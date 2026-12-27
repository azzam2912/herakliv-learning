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
  anCatu: {
    alt: { id: 'Empat dioda jembatan, kapasitor penghalus, dan beban', en: 'Four bridge diodes, a smoothing capacitor and a load' },
    els: [
      { k: 'AC', a: [1, 2], b: [4, 2], t: 'v_s' }, { k: 'D', a: [1, 2], b: [1, 0], side: -1, t: 'D_1' }, { k: 'D', a: [4, 2], b: [4, 0], t: 'D_2' }, { k: 'D', a: [1, 4], b: [1, 2], side: -1, t: 'D_3' }, { k: 'D', a: [4, 4], b: [4, 2], t: 'D_4' },
      ...w([1, 0], [7.8, 0]), ...w([1, 4], [7.8, 4]), { k: 'C', a: [6, 0], b: [6, 4], t: 'C' }, { k: 'R', a: [7.8, 0], b: [7.8, 4], t: 'R_L' }, { k: 'gnd', at: [6, 4] }, ...dots([1, 2], [4, 2], [4, 0], [4, 4], [6, 0], [6, 4]),
    ],
  },
  anBias: {
    alt: { id: 'Bias pembagi tegangan dengan resistor emitor', en: 'Voltage divider bias with an emitter resistor' },
    els: [
      { k: 'R', a: [1, -2.6], b: [1, 0], t: 'R_1' }, { k: 'R', a: [1, 0], b: [1, 2.6], t: 'R_2' }, ...w([1, 0], [2, 0]), { k: 'Q', at: [2, 0] }, { k: 'R', a: [3, -2.6], b: [3, -1], t: 'R_C' }, { k: 'R', a: [3, 1], b: [3, 2.6], t: 'R_E' },
      ...w([1, -2.6], [3, -2.6]), ...w([1, 2.6], [3, 2.6]), { k: 'dot', at: [2, -2.6], t: 'V_{CC}' }, { k: 'gnd', at: [2, 2.6] }, ...dots([1, 0], [2, 2.6]),
    ],
  },
  anDorongTarik: {
    alt: { id: 'Tahap keluaran dorong-tarik dari NPN dan PNP', en: 'Push-pull output stage of an NPN and a PNP' },
    els: [
      ...w([0.2, 1], [1.2, 1]), { k: 'term', at: [0.2, 1], t: 'v_i' }, ...w([2, 0], [1.2, 0], [1.2, 2], [2, 2]), { k: 'Q', at: [2, 0], t: 'Q_1' }, { k: 'Q', at: [2, 2], t: 'Q_2', pnp: true }, { k: 'term', at: [3, -1], t: '+V' }, { k: 'term', at: [3, 3], t: '−V' },
      ...w([3, 1], [6.2, 1]), { k: 'R', a: [5, 1], b: [5, 3], t: 'R_L' }, { k: 'gnd', at: [5, 3] }, { k: 'term', at: [6.2, 1], t: 'v_o' }, ...dots([1.2, 1], [3, 1], [5, 1]),
    ],
  },
  anCermin: {
    alt: { id: 'Cermin arus dua transistor', en: 'Two-transistor current mirror' },
    els: [
      { k: 'Q', at: [3, 0], t: 'Q_1', flip: true }, { k: 'Q', at: [3.8, 0], t: 'Q_2' }, ...w([3, 0], [3.8, 0]), ...w([3.4, 0], [3.4, -1], [2, -1]), { k: 'R', a: [2, -3], b: [2, -1], t: 'R' }, { k: 'dot', at: [2, -3], t: 'V_{CC}' },
      ...w([4.8, -1], [4.8, -2.6]), { k: 'term', at: [4.8, -2.6], t: 'v_o' }, { k: 'i', at: [4.8, -1.7], dir: 'd', t: 'I_o' }, { k: 'gnd', at: [2, 1] }, { k: 'gnd', at: [4.8, 1] }, ...dots([2, -1], [3.4, 0]),
    ],
  },
  anSampel: {
    alt: { id: 'Sample and hold: saklar, kapasitor, dan pengikut', en: 'Sample and hold: a switch, a capacitor and a follower' },
    els: [
      ...w([0.2, 0], [1, 0]), { k: 'term', at: [0.2, 0], t: 'v_i' }, { k: 'S', a: [1, 0], b: [3, 0], t: 'φ' }, { k: 'C', a: [3, 0], b: [3, 2], t: 'C_H' }, { k: 'gnd', at: [3, 2] }, ...w([3, 0], [4.4, 0]), { k: 'O', at: [4.4, 0], flip: true },
      ...w([4.4, 1], [4.4, 2], [6.8, 2], [6.8, 0.5]), ...w([6.4, 0.5], [7.8, 0.5]), { k: 'term', at: [7.8, 0.5], t: 'v_o' }, ...dots([3, 0], [6.8, 0.5]),
    ],
  },
  anPresisi: {
    alt: { id: 'Penyearah setengah gelombang presisi', en: 'Precision half-wave rectifier' },
    els: [
      ...w([0.4, 0], [1.4, 0]), { k: 'term', at: [0.4, 0], t: 'v_i' }, { k: 'O', at: [1.4, 0], flip: true }, { k: 'D', a: [3.4, 0.5], b: [5.2, 0.5], t: 'D' }, ...w([1.4, 1], [1.4, 2], [5.2, 2], [5.2, 0.5]), ...w([5.2, 0.5], [7.6, 0.5]),
      { k: 'R', a: [6.4, 0.5], b: [6.4, 2.5], t: 'R_L' }, { k: 'gnd', at: [6.4, 2.5] }, { k: 'term', at: [7.6, 0.5], t: 'v_o' }, ...dots([5.2, 0.5], [6.4, 0.5]),
    ],
  },
  anSchmitt: {
    alt: { id: 'Schmitt trigger membalik', en: 'Inverting Schmitt trigger' },
    els: [
      ...w([0.4, 0], [2, 0]), { k: 'term', at: [0.4, 0], t: 'v_i' }, { k: 'O', at: [2, 0] }, ...w([2, 1], [1.4, 1], [1.4, 2.2]), { k: 'R', a: [1.4, 2.2], b: [4.6, 2.2], t: 'R_2' }, ...w([4.6, 2.2], [4.6, 0.5]), ...w([4, 0.5], [5.6, 0.5]),
      { k: 'R', a: [1.4, 2.2], b: [1.4, 4.2], t: 'R_1' }, { k: 'gnd', at: [1.4, 4.2] }, { k: 'term', at: [5.6, 0.5], t: 'v_o' }, ...dots([1.4, 2.2], [4.6, 0.5]),
    ],
  },
  anWien: {
    alt: { id: 'Osilator jembatan Wien', en: 'Wien bridge oscillator' },
    els: [
      { k: 'O', at: [3.4, 0], flip: true }, ...w([5.4, 0.5], [7.4, 0.5]), { k: 'term', at: [7.4, 0.5], t: 'v_o' }, ...w([6.4, 0.5], [6.4, -1.6]), { k: 'R', a: [4.9, -1.6], b: [6.4, -1.6], t: 'R' }, { k: 'C', a: [3.4, -1.6], b: [4.9, -1.6], t: 'C' }, ...w([3.4, -1.6], [3.4, 0], [0.4, 0]),
      { k: 'C', a: [0.4, 0], b: [0.4, 2], t: 'C' }, { k: 'R', a: [1.9, 0], b: [1.9, 2], t: 'R' }, ...w([0.4, 2], [1.9, 2]), { k: 'gnd', at: [1.15, 2] }, ...w([3.4, 1], [3.4, 2.4]), { k: 'R', a: [3.4, 2.4], b: [6.4, 2.4], t: 'R_f' }, ...w([6.4, 2.4], [6.4, 0.5]),
      { k: 'R', a: [3.4, 2.4], b: [3.4, 4.4], t: 'R_1' }, { k: 'gnd', at: [3.4, 4.4] }, ...dots([3.4, 0], [1.9, 0], [6.4, 0.5], [3.4, 2.4]),
    ],
  },
  anRegulator: {
    alt: { id: 'Regulator linear dengan penguat galat dan transistor seri', en: 'Linear regulator with an error amplifier and a pass transistor' },
    els: [
      ...w([2, -0.5], [3, -0.5]), { k: 'term', at: [2, -0.5], t: 'V_{ref}' }, { k: 'O', at: [3, -0.5], flip: true }, { k: 'Q', at: [5, 0] }, { k: 'term', at: [6, -1], t: 'V_i' }, ...w([3, 0.5], [3, 3], [6, 3]), { k: 'R', a: [6, 1], b: [6, 3], t: 'R_1' }, { k: 'R', a: [6, 3], b: [6, 5], t: 'R_2' }, { k: 'gnd', at: [6, 5] },
      ...w([6, 1], [9, 1]), { k: 'C', a: [7.8, 1], b: [7.8, 3], t: 'C' }, { k: 'gnd', at: [7.8, 3] }, { k: 'term', at: [9, 1], t: 'V_o' }, ...dots([6, 1], [6, 3], [7.8, 1]),
    ],
  },
  anInstrumen: {
    alt: { id: 'Penguat instrumentasi tiga op-amp', en: 'Three op-amp instrumentation amplifier' },
    els: [
      ...w([0.2, 0], [1, 0]), { k: 'term', at: [0.2, 0], t: 'v_1' }, ...w([0.2, 5], [1, 5]), { k: 'term', at: [0.2, 5], t: 'v_2' }, { k: 'O', at: [1, 0], flip: true }, { k: 'O', at: [1, 4] }, ...w([3, 0.5], [3.4, 0.5]), ...w([3, 4.5], [3.4, 4.5]),
      { k: 'R', a: [3.4, 0.5], b: [3.4, 1.8], t: 'R' }, { k: 'R', a: [3.4, 1.8], b: [3.4, 3.2], t: 'R_G' }, { k: 'R', a: [3.4, 3.2], b: [3.4, 4.5], t: 'R' }, ...w([1, 1], [1, 1.8], [3.4, 1.8]), ...w([1, 4], [1, 3.2], [3.4, 3.2]),
      { k: 'R', a: [3.4, 0.5], b: [5.6, 0.5], t: 'R_1' }, { k: 'R', a: [3.4, 4.5], b: [5.6, 4.5], t: 'R_3', side: -1 }, ...w([5.6, 0.5], [5.6, 2], [6.2, 2]), ...w([5.6, 4.5], [5.6, 3], [6.2, 3]), { k: 'O', at: [6.2, 2] },
      { k: 'R', a: [5.6, 0.5], b: [8.8, 0.5], t: 'R_2' }, ...w([8.8, 0.5], [8.8, 2.5]), ...w([8.2, 2.5], [9.8, 2.5]), { k: 'term', at: [9.8, 2.5], t: 'v_o' }, { k: 'R', a: [5.6, 4.5], b: [8.8, 4.5], t: 'R_4', side: -1 }, { k: 'gnd', at: [8.8, 4.5] },
      ...dots([3.4, 0.5], [3.4, 1.8], [3.4, 3.2], [3.4, 4.5], [5.6, 0.5], [5.6, 4.5], [8.8, 2.5]),
    ],
  },
  ssKaskode: {
    alt: { id: 'Kaskode: Q1 di bawah, Q2 di atasnya dengan basis tetap, beban sumber arus', en: 'Cascode: Q1 below, Q2 above it with a fixed base, a current source load' },
    els: [
      ...w([0.8, 3], [2, 3]), { k: 'term', at: [0.8, 3], t: 'v_i' }, { k: 'Q', at: [2, 3], t: 'Q_1' }, ...w([0.8, 1], [2, 1]), { k: 'term', at: [0.8, 1], t: 'V_B' }, { k: 'Q', at: [2, 1], t: 'Q_2' },
      { k: 'I', a: [3, -2], b: [3, 0], t: 'I' }, { k: 'dot', at: [3, -2], t: 'V_{CC}' }, { k: 'gnd', at: [3, 4] }, ...w([3, 0], [4.6, 0]), ...dots([3, 0]), { k: 'term', at: [4.6, 0], t: 'v_o' },
    ],
  },
  ssEkor: {
    alt: { id: 'Q1 terhubung dioda dan Q2 dengan resistor emitor, dialiri dua arus yang sama', en: 'Diode-connected Q1 and Q2 with an emitter resistor, fed by two equal currents' },
    els: [
      { k: 'I', a: [2, -1.2], b: [2, 0.8], t: 'I', side: -1 }, { k: 'I', a: [4.8, -1.2], b: [4.8, 0.8], t: 'I' }, ...w([2, -1.2], [4.8, -1.2]), { k: 'dot', at: [3.4, -1.2], t: 'V_{CC}' }, ...w([2, 0.8], [2, 1]), ...w([4.8, 0.8], [4.8, 1]),
      { k: 'Q', at: [3, 2], t: 'Q_1', flip: true }, { k: 'Q', at: [3.8, 2], t: 'Q_2' }, ...w([3, 2], [3.8, 2]), ...w([2, 0.9], [3.4, 0.9], [3.4, 2]), ...dots([2, 0.9], [3.4, 2]), { k: 'gnd', at: [2, 3] }, { k: 'R', a: [4.8, 3], b: [4.8, 4.8], t: 'R' }, { k: 'gnd', at: [4.8, 4.8] },
    ],
  },
  ssTia: {
    alt: { id: 'Penguat transimpedansi: dioda foto, kapasitansi masukan, op-amp dengan RF dan CF sejajar', en: 'Transimpedance amplifier: photodiode, input capacitance, op-amp with RF and CF in parallel' },
    els: [
      { k: 'D', a: [0.6, 3], b: [0.6, 1], t: 'i' }, { k: 'gnd', at: [0.6, 3] }, { k: 'C', a: [2, 1], b: [2, 3], t: 'C_T' }, { k: 'gnd', at: [2, 3] }, ...w([0.6, 1], [3.6, 1]), { k: 'O', at: [3.6, 1] }, ...w([3.6, 2], [3.6, 3]), { k: 'gnd', at: [3.6, 3] },
      ...w([3, 1], [3, -1.6]), { k: 'R', a: [3, -0.4], b: [6, -0.4], t: 'R_F' }, { k: 'C', a: [3, -1.6], b: [6, -1.6], t: 'C_F' }, ...w([6, -1.6], [6, 1.5]), ...w([5.6, 1.5], [7, 1.5]), { k: 'term', at: [7, 1.5], t: 'v_o' }, ...dots([2, 1], [3, 1], [3, -0.4], [6, -0.4], [6, 1.5]),
    ],
  },
  ssBrokaw: {
    alt: { id: 'Sel Brokaw: dua transistor berbasis sama, op-amp menyamakan arusnya', en: 'Brokaw cell: two transistors with a common base, an op-amp makes their currents equal' },
    els: [
      { k: 'R', a: [2, -2.4], b: [2, -0.6], t: 'R', side: -1 }, { k: 'R', a: [4.8, -2.4], b: [4.8, -0.6], t: 'R' }, ...w([2, -2.4], [4.8, -2.4]), { k: 'dot', at: [3.4, -2.4], t: 'V_{CC}' }, ...w([2, -0.6], [2, 1]), ...w([4.8, -0.6], [4.8, 1]),
      { k: 'Q', at: [3, 2], t: 'Q_2', flip: true }, { k: 'Q', at: [3.8, 2], t: 'Q_1' }, ...w([3, 2], [3.8, 2]), ...w([2, 0], [6.6, 0]), ...w([4.8, 1], [6.6, 1]), { k: 'O', at: [6.6, 0] }, ...w([8.6, 0.5], [8.6, 3.6]), ...w([3.4, 2], [3.4, 3.6], [9.4, 3.6]), { k: 'term', at: [9.4, 3.6], t: 'V_{ref}' },
      { k: 'R', a: [2, 3], b: [2, 4.8], t: 'R_1', side: -1 }, ...w([2, 4.8], [4.8, 4.8]), ...w([4.8, 3], [4.8, 4.8]), { k: 'R', a: [4.8, 4.8], b: [4.8, 6.6], t: 'R_2' }, { k: 'gnd', at: [4.8, 6.6] }, ...dots([2, 0], [4.8, 1], [3.4, 2], [8.6, 3.6], [4.8, 4.8]),
    ],
  },
};
