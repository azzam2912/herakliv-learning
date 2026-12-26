// Block diagrams of the signal lessons; format as in chips/diagrams.js.
const L = (id, en = id) => ({ id, en });

export const DIAGRAMS = {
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
};
