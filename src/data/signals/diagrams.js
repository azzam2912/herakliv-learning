// Block diagrams of the signal lessons; format as in chips/diagrams.js.
import { CONTROL_DIAGRAMS } from './control-graphs.js';
import { COMM_DIAGRAMS } from './graphs-kd.js';

const L = (id, en = id) => ({ id, en });

/** Eight-point FFT, decimation in time: shuffled input, three stages of butterflies. */
const butterflies = () => {
  const y = (i) => 40 + 44 * i; const x = (s) => 66 + 168 * s; const arrows = []; const boxes = [];
  [0, 4, 2, 6, 1, 5, 3, 7].forEach((n, i) => { boxes.push([8, y(i) - 14, 46, 28, `x[${n}]`], [588, y(i) - 14, 46, 28, `X[${i}]`, 'emerald']); arrows.push({ p: [[54, y(i)], [x(0), y(i)]], plain: true }, { p: [[x(3), y(i)], [586, y(i)]] }); });
  for (let s = 0; s < 3; s++) {
    const gap = 2 ** s;
    for (let i = 0; i < 8; i++) {
      if (i & gap) continue;
      const [a, b, m, e] = [y(i), y(i + gap), x(s) + 50, x(s + 1)];
      arrows.push({ p: [[x(s), a], [e, a]], plain: true }, { p: [[x(s), b], [m, b]], t: `W${'⁰¹²³'[((i % gap) * 4) / gap]}`, at: [x(s) + 24, b - 6] }, { p: [[m, b], [e, b]], t: '−1', at: [e - 16, b + 15], plain: true }, { p: [[m, a], [e, b]], plain: true }, { p: [[m, b], [e, a]], plain: true });
    }
  }
  return { boxes, arrows };
};

export const DIAGRAMS = {
  ...CONTROL_DIAGRAMS,
  ...COMM_DIAGRAMS,
  'bentuk-langsung': {
    w: 640, h: 330,
    alt: L('Bentuk langsung I dengan dua penunda, dan bentuk langsung II dengan satu penunda, untuk y[n] = −a·y[n−1] + b0·x[n] + b1·x[n−1]', 'Direct form I with two delays and direct form II with one delay, for y[n] = −a·y[n−1] + b0·x[n] + b1·x[n−1]'),
    boxes: [
      [10, 8, 620, 150, L('Bentuk langsung I', 'Direct form I'), 'area'],
      [120, 40, 50, 34, 'b₀'], [40, 105, 56, 34, 'D', 'emerald'], [120, 105, 50, 34, 'b₁'], [230, 40, 40, 34, '+'], [380, 40, 40, 34, '+'], [500, 105, 56, 34, 'D', 'emerald'], [420, 105, 50, 34, '−a'],
      [10, 172, 620, 150, L('Bentuk langsung II', 'Direct form II'), 'area'],
      [120, 204, 40, 34, '+'], [300, 269, 56, 34, 'D', 'emerald'], [205, 269, 50, 34, '−a'], [400, 204, 50, 34, 'b₀'], [400, 269, 50, 34, 'b₁'], [510, 204, 40, 34, '+'],
    ],
    arrows: [
      { p: [[26, 57], [118, 57]], t: 'x[n]', at: [80, 50] }, { p: [[68, 57], [68, 103]] }, { p: [[96, 122], [118, 122]] }, { p: [[170, 57], [228, 57]] }, { p: [[170, 122], [250, 122], [250, 76]] },
      { p: [[270, 57], [378, 57]] }, { p: [[420, 57], [612, 57]], t: 'y[n]', at: [575, 50] }, { p: [[528, 57], [528, 103]] }, { p: [[500, 122], [472, 122]] }, { p: [[420, 122], [400, 122], [400, 76]] },
      { p: [[26, 221], [118, 221]], t: 'x[n]', at: [80, 214] }, { p: [[160, 221], [398, 221]] }, { p: [[328, 221], [328, 267]] }, { p: [[300, 286], [257, 286]] }, { p: [[205, 286], [140, 286], [140, 240]] },
      { p: [[356, 286], [398, 286]] }, { p: [[450, 221], [508, 221]] }, { p: [[450, 286], [530, 286], [530, 240]] }, { p: [[550, 221], [612, 221]], t: 'y[n]', at: [585, 214] },
    ],
  },
  'am-sinkron': {
    w: 640, h: 130,
    alt: L('Modulasi, saluran, perkalian dengan pembawa yang sama, lalu low-pass', 'Modulation, channel, multiplication by the same carrier, then a low-pass'),
    boxes: [[90, 25, 50, 40, '×'], [200, 25, 100, 40, L('saluran', 'channel')], [360, 25, 50, 40, '×'], [470, 25, 110, 40, L('low-pass\npenguatan 2', 'low-pass\ngain 2'), 'emerald']],
    arrows: [{ p: [[20, 45], [88, 45]], t: 'x(t)', at: [50, 38] }, { p: [[140, 45], [198, 45]] }, { p: [[300, 45], [358, 45]] }, { p: [[410, 45], [468, 45]] }, { p: [[580, 45], [630, 45]], t: 'x(t)', at: [606, 38] }, { p: [[115, 105], [115, 67]], t: 'cos ωc·t', at: [115, 121] }, { p: [[385, 105], [385, 67]], t: 'cos ωc·t', at: [385, 121] }],
  },
  'olah-diskrit': {
    w: 640, h: 125,
    alt: L('Sinyal kontinu disampel, diolah secara diskrit, lalu direkonstruksi; ketiganya memakai T yang sama', 'A continuous signal is sampled, processed in discrete time, then reconstructed; all share the same T'),
    boxes: [[90, 25, 90, 44, L('C/D\nsampling')], [260, 25, 110, 44, L('H(e^jω)\nprogram'), 'emerald'], [450, 25, 90, 44, L('D/C\nsinc')]],
    arrows: [{ p: [[15, 47], [88, 47]], t: 'x(t)', at: [48, 39] }, { p: [[180, 47], [258, 47]], t: 'x[n]', at: [218, 39] }, { p: [[370, 47], [448, 47]], t: 'y[n]', at: [408, 39] }, { p: [[540, 47], [625, 47]], t: 'y(t)', at: [582, 39] }, { p: [[135, 105], [135, 71]], t: 'T', at: [135, 120] }, { p: [[495, 105], [495, 71]], t: 'T', at: [495, 120] }],
  },
  'umpan-balik': {
    w: 600, h: 160,
    alt: L('Masukan dikurangi keluaran sensor G, selisihnya masuk ke H, keluarannya diukur G', 'The output of sensor G is subtracted from the input, the difference drives H, whose output is measured by G'),
    boxes: [[110, 25, 44, 40, '+'], [250, 25, 110, 40, 'H(s)', 'emerald'], [250, 100, 110, 40, L('G(s)\nsensor')]],
    arrows: [{ p: [[20, 45], [108, 45]], t: 'x', at: [60, 38] }, { p: [[154, 45], [248, 45]], t: 'e', at: [200, 38] }, { p: [[360, 45], [580, 45]], t: 'y', at: [540, 38] }, { p: [[460, 45], [460, 120], [362, 120]] }, { p: [[250, 120], [132, 120], [132, 67]], t: '−', at: [120, 82] }],
  },
  'kupu-kupu': {
    w: 640, h: 380,
    alt: L('Diagram alir FFT 8 titik: masukan x[0], x[4], x[2], x[6], x[1], x[5], x[3], x[7], tiga tahap kupu-kupu berjarak 1, 2, dan 4, keluaran X[0] sampai X[7] urut', 'Flow graph of an 8-point FFT: inputs x[0], x[4], x[2], x[6], x[1], x[5], x[3], x[7], three stages of butterflies with spans 1, 2 and 4, outputs X[0] to X[7] in order'),
    ...butterflies(),
  },
  'cabang-polyphase': {
    w: 640, h: 230,
    alt: L('Sakelar membagikan x[n] bergiliran ke cabang e0, e1, dan e2, keluarannya dijumlahkan jadi y[r]', 'A commutator deals x[n] in turn to branches e0, e1 and e2, whose outputs are added into y[r]'),
    boxes: [[90, 80, 100, 50, L('sakelar\n1 dari 3', 'commutator\n1 of 3')], [290, 15, 130, 44, L('e₀: h[0], h[3], …'), 'emerald'], [290, 83, 130, 44, L('e₁: h[1], h[4], …'), 'emerald'], [290, 151, 130, 44, L('e₂: h[2], h[5], …'), 'emerald'], [500, 85, 40, 40, '+']],
    arrows: [
      { p: [[15, 105], [88, 105]], t: 'x[n]', at: [48, 97] }, { p: [[190, 95], [230, 95], [230, 37], [288, 37]], t: 'x[3r]', at: [262, 29] }, { p: [[190, 105], [288, 105]], t: 'x[3r−1]', at: [258, 97] }, { p: [[190, 115], [230, 115], [230, 173], [288, 173]], t: 'x[3r−2]', at: [258, 190] },
      { p: [[420, 37], [520, 37], [520, 83]] }, { p: [[420, 105], [498, 105]] }, { p: [[420, 173], [520, 173], [520, 127]] }, { p: [[540, 105], [625, 105]], t: 'y[r]', at: [585, 97] },
      { p: [[140, 215], [140, 132]], t: 'fₛ', at: [128, 212] }, { p: [[355, 218], [355, 197]], t: L('semua di fₛ/3', 'all at fₛ/3'), at: [420, 216] },
    ],
  },
};
