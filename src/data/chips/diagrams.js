// Block diagrams of the chip lessons, in pixels. A box is [x, y, width, height, label, tone];
// the label may have a small second line. Arrows follow the points in `p`.
const L = (id, en = id) => ({ id, en });

export const DIAGRAMS = {
  chain: {
    w: 660, h: 210,
    alt: L('Rantai industri: desain, fabrikasi, perakitan dan pengujian, lalu produk', 'The industry chain: design, fabrication, assembly and test, then the product'),
    boxes: [
      [10, 60, 140, 60, L('Desain\nfabless, IDM', 'Design\nfabless, IDM'), 'gold'], [180, 60, 140, 60, L('Fabrikasi\nfoundry, IDM', 'Fabrication\nfoundry, IDM')],
      [350, 60, 140, 60, L('Rakit dan uji\nOSAT, IDM', 'Assembly and test\nOSAT, IDM')], [520, 60, 130, 60, L('Produk\nHP, mobil, server', 'Product\nphones, cars, servers')],
      [10, 155, 140, 45, L('EDA dan IP\nalat dan blok jadi', 'EDA and IP\ntools, ready blocks')], [180, 155, 310, 45, L('Mesin dan bahan\nlitografi, etsa, wafer, gas', 'Equipment and materials\nlithography, etch, wafers, gases')],
    ],
    arrows: [{ p: [[150, 90], [178, 90]], t: 'GDSII', at: [164, 48] }, { p: [[320, 90], [348, 90]], t: 'wafer', at: [334, 48] }, { p: [[490, 90], [518, 90]], t: 'chip', at: [504, 48] }, { p: [[80, 155], [80, 123]] }, { p: [[250, 155], [250, 123]] }, { p: [[420, 155], [420, 123]] }],
  },
  flow: {
    w: 660, h: 150,
    alt: L('Alur desain: spesifikasi, RTL, sintesis, tata letak, tape-out, dengan verifikasi di sepanjang jalan', 'Design flow: specification, RTL, synthesis, layout, tape-out, with verification along the way'),
    boxes: [
      [10, 15, 110, 46, L('Spesifikasi', 'Specification')], [145, 15, 110, 46, L('RTL\nVerilog, SV')], [280, 15, 110, 46, L('Sintesis\nnetlist gerbang', 'Synthesis\ngate netlist')],
      [415, 15, 110, 46, L('Tata letak\nplace and route', 'Layout\nplace and route')], [550, 15, 100, 46, 'Tape-out'],
      [10, 95, 515, 42, L('Verifikasi: apakah ini sesuai spesifikasi?\nsimulasi, formal, emulasi, gate-level', 'Verification: does it match the specification?\nsimulation, formal, emulation, gate level'), 'gold'],
    ],
    arrows: [120, 255, 390, 525].map((x) => ({ p: [[x, 38], [x + 23, 38]] })).concat([200, 335, 470].map((x) => ({ p: [[x, 95], [x, 64]], both: true }))),
  },
  reg: {
    w: 560, h: 130,
    alt: L('Dua register dengan logika kombinasional di antaranya, satu clock', 'Two registers with combinational logic between them on one clock'),
    boxes: [[20, 25, 80, 56, L('FF 1\nclk→Q')], [200, 25, 150, 56, L('Logika\nkombinasional', 'Combinational\nlogic'), 'gold'], [450, 25, 80, 56, L('FF 2\nsetup, hold')]],
    arrows: [{ p: [[100, 53], [198, 53]], t: 'Q', at: [150, 45] }, { p: [[350, 53], [448, 53]], t: 'D', at: [400, 45] }, { p: [[20, 112], [60, 112], [60, 84]], t: 'clk', at: [14, 108], anchor: 'start' }, { p: [[60, 112], [490, 112], [490, 84]] }],
  },
  fsm1011: {
    w: 600, h: 190,
    alt: L('Diagram state pendeteksi 1011 dengan empat state', 'State diagram of the 1011 detector with four states'),
    boxes: [[20, 70, 76, 46, 'S0\n-'], [180, 70, 76, 46, 'S1\n1'], [340, 70, 76, 46, 'S10\n10'], [500, 70, 76, 46, 'S101\n101']],
    arrows: [{ p: [[96, 86], [178, 86]], t: '1', at: [137, 79] }, { p: [[256, 86], [338, 86]], t: '0', at: [297, 79] }, { p: [[416, 86], [498, 86]], t: '1', at: [457, 79] },
      { d: 'M378 116C378 160 58 160 58 119', t: '0', at: [218, 163] }, { d: 'M530 70C520 10 230 10 220 67', t: L('1 (ketemu!)', '1 (found!)'), at: [375, 20] },
      { d: 'M545 116C540 172 400 172 390 119', t: '0', at: [468, 174] }, { d: 'M40 70C30 35 75 35 66 67', t: '0', at: [52, 36] }, { d: 'M196 70C176 38 222 34 210 67', t: '1', at: [184, 42] }],
  },
  sync: {
    w: 560, h: 150,
    alt: L('Sinkronisator dua flip-flop antara dua domain clock', 'A two flip-flop synchroniser between two clock domains'),
    boxes: [[10, 10, 160, 130, L('domain clk A', 'clk A domain'), 'area'], [210, 10, 340, 130, L('domain clk B', 'clk B domain'), 'area'], [50, 55, 80, 48, 'FF A'], [240, 55, 100, 48, L('FF 1\nbisa metastabil', 'FF 1\nmay go metastable'), 'gold'], [400, 55, 80, 48, L('FF 2\naman dipakai', 'FF 2\nsafe to use')]],
    arrows: [{ p: [[130, 79], [238, 79]] }, { p: [[340, 79], [398, 79]] }, { p: [[480, 79], [540, 79]] }],
  },
  uvm: {
    w: 640, h: 330,
    alt: L('Susunan testbench UVM: test berisi env, env berisi agent dan scoreboard, agent berisi sequencer, driver, dan monitor', 'UVM testbench structure: the test holds the env, the env holds the agent and scoreboard, the agent holds sequencer, driver and monitor'),
    boxes: [
      [10, 10, 620, 230, 'uvm_test', 'area'], [150, 35, 465, 195, 'uvm_env', 'area'], [165, 62, 285, 158, 'uvm_agent', 'area'],
      [25, 95, 105, 46, L('sequence\nskenario', 'sequence\nscenario'), 'gold'], [180, 95, 105, 46, L('sequencer\nantrean', 'sequencer\nqueue')], [330, 95, 105, 46, L('driver\nitem → pin')],
      [330, 165, 105, 46, L('monitor\npin → item')], [490, 165, 110, 46, L('scoreboard\nmodel acuan', 'scoreboard\nreference model'), 'gold'], [490, 95, 110, 46, L('coverage')],
      [300, 275, 165, 44, L('DUT\nlewat virtual interface', 'DUT\nvia virtual interface'), 'navy'],
    ],
    arrows: [{ p: [[130, 118], [178, 118]] }, { p: [[285, 118], [328, 118]], both: true }, { p: [[435, 125], [443, 125], [443, 273]] }, { p: [[350, 273], [350, 214]] }, { p: [[435, 188], [488, 188]] }, { p: [[465, 188], [465, 118], [488, 118]] }],
  },
  cpu: {
    w: 660, h: 200,
    alt: L('Jalur data prosesor satu siklus: PC, memori instruksi, dekoder dan register, ALU, memori data, tulis balik', 'Single-cycle datapath: PC, instruction memory, decoder and registers, ALU, data memory, write back'),
    boxes: [[10, 60, 60, 50, 'PC', 'navy'], [105, 50, 95, 70, L('Memori\ninstruksi', 'Instruction\nmemory')], [235, 50, 115, 70, L('Dekoder\nregister x0..x31', 'Decoder\nregisters x0..x31'), 'gold'], [385, 50, 85, 70, 'ALU', 'gold'], [510, 50, 95, 70, L('Memori\ndata', 'Data\nmemory')]],
    arrows: [{ p: [[70, 85], [103, 85]] }, { p: [[200, 85], [233, 85]] }, { p: [[350, 85], [383, 85]], t: 'rs1, rs2', at: [367, 42] }, { p: [[470, 85], [508, 85]] }, { p: [[605, 85], [635, 85], [635, 165], [292, 165], [292, 123]], t: L('tulis balik ke rd', 'write back to rd'), at: [460, 158] }, { p: [[427, 50], [427, 22], [40, 22], [40, 57]], t: L('alamat berikutnya: pc+4, cabang, atau lompat', 'next address: pc+4, branch or jump'), at: [230, 15] }],
  },
  fpga: {
    w: 660, h: 90,
    alt: L('Alur FPGA dari SystemVerilog sampai bitstream', 'The FPGA flow from SystemVerilog to bitstream'),
    boxes: [[10, 20, 110, 50, '.sv + .pcf'], [145, 20, 110, 50, L('yosys\nsintesis', 'yosys\nsynthesis'), 'gold'], [280, 20, 120, 50, L('nextpnr\nplace and route'), 'gold'], [425, 20, 100, 50, 'icepack\nbitstream', 'gold'], [550, 20, 100, 50, L('iceprog\npapan FPGA', 'iceprog\nFPGA board'), 'navy']],
    arrows: [120, 255, 400, 525].map((x) => ({ p: [[x, 45], [x + 23, 45]] })),
  },
  'lb-jendela': {
    w: 600, h: 210,
    alt: L('Dua penyangga baris memberi makan jendela tiga kali tiga', 'Two row buffers feeding a three by three window'),
    boxes: [
      [90, 75, 200, 42, L('Penyangga baris\nW piksel', 'Row buffer\nW pixels'), 'gold'], [90, 145, 200, 42, L('Penyangga baris\nW piksel', 'Row buffer\nW pixels'), 'gold'],
      ...[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => [340 + 46 * c, 5 + 70 * r, 40, 42, 'FF', 'plain'])),
      [510, 75, 80, 42, L('Jumlah\nberbobot', 'Weighted\nsum'), 'emerald'],
    ],
    arrows: [
      { p: [[10, 26], [338, 26]], t: L('piksel', 'pixels'), at: [8, 18], anchor: 'start' }, { p: [[50, 26], [50, 96], [88, 96]] }, { p: [[290, 96], [338, 96]] },
      { p: [[312, 96], [312, 131], [50, 131], [50, 166], [88, 166]] }, { p: [[290, 166], [338, 166]] },
      ...[26, 166].map((y) => ({ p: [[472, y], [550, y], [550, y < 96 ? 73 : 119]] })), { p: [[472, 96], [508, 96]] },
    ],
  },
  'lb-tiga': {
    w: 600, h: 190,
    alt: L('Tiga penyangga gambar: satu ditulis kamera, satu berisi gambar utuh terbaru, satu dibaca layar', 'Three picture buffers: one written by the camera, one holding the newest whole picture, one read by the screen'),
    boxes: [
      [10, 75, 90, 46, L('Kamera\n30.01 Hz', 'Camera\n30.01 Hz'), 'navy'], [500, 75, 90, 46, L('Layar\n60 Hz', 'Screen\n60 Hz'), 'navy'],
      [180, 5, 240, 46, L('Penyangga A\nsedang ditulis', 'Buffer A\nbeing written')], [180, 72, 240, 46, L('Penyangga B\ngambar utuh terbaru', 'Buffer B\nthe newest whole picture'), 'gold'], [180, 139, 240, 46, L('Penyangga C\nsedang dibaca', 'Buffer C\nbeing read')],
    ],
    arrows: [{ p: [[100, 88], [140, 88], [140, 28], [178, 28]] }, { p: [[420, 162], [460, 162], [460, 98], [498, 98]] }, { p: [[270, 70], [270, 53]], both: true, t: L('tukar', 'swap'), at: [298, 66] }, { p: [[330, 137], [330, 120]], both: true, t: L('tukar', 'swap'), at: [358, 133] }],
  },
  'dh-geser': {
    w: 640, h: 250,
    alt: L('Rangkaian yang sama sebelum dan sesudah registernya digeser', 'The same circuit before and after moving its registers'),
    boxes: [
      [10, 5, 620, 105, L('24 ns di antara dua register', '24 ns between two registers'), 'area'], [10, 135, 620, 105, L('Tiap blok di antara dua register', 'Each block between two registers'), 'area'],
      [30, 45, 70, 42, 'FF', 'plain'], [150, 45, 100, 42, L('Pengali', 'Multiplier'), 'gold'], [290, 45, 80, 42, '+', 'gold'], [410, 45, 80, 42, '+', 'gold'], [540, 45, 70, 42, 'FF', 'plain'],
      [25, 175, 50, 42, 'FF', 'plain'], [105, 175, 100, 42, L('Pengali', 'Multiplier'), 'gold'], [235, 175, 50, 42, 'FF', 'plain'], [315, 175, 60, 42, '+', 'gold'], [405, 175, 50, 42, 'FF', 'plain'], [485, 175, 50, 42, '+', 'gold'], [565, 175, 50, 42, 'FF', 'plain'],
    ],
    arrows: [...[[100, 148], [250, 288], [370, 408], [490, 538]].map(([a, b]) => ({ p: [[a, 66], [b, 66]] })), ...[[75, 103], [205, 233], [285, 313], [375, 403], [455, 483], [535, 563]].map(([a, b]) => ({ p: [[a, 196], [b, 196]] }))],
  },
  'dh-sdf': {
    w: 660, h: 130,
    alt: L('Enam tahap FFT berantai, masing-masing dengan garis tunda yang separuh lebih pendek', 'Six FFT stages in a chain, each with a delay line half as long as the one before'),
    boxes: [32, 16, 8, 4, 2, 1].flatMap((d, i) => [[42 + 100 * i, 10, 70, 36, L(`tunda ${d}`, `delay ${d}`), 'plain'], [42 + 100 * i, 75, 70, 42, i < 4 ? '± · w' : i < 5 ? '± · (−j)' : '±', 'gold']]),
    arrows: [{ p: [[5, 96], [40, 96]] }, ...[0, 1, 2, 3, 4].map((i) => ({ p: [[112 + 100 * i, 96], [140 + 100 * i, 96]] })), { p: [[612, 96], [650, 96]] }, ...[0, 1, 2, 3, 4, 5].flatMap((i) => [{ p: [[60 + 100 * i, 75], [60 + 100 * i, 48]] }, { p: [[94 + 100 * i, 46], [94 + 100 * i, 73]] }])],
  },
  'dh-penerima': {
    w: 660, h: 210,
    alt: L('Masukan dikalikan kosinus dan sinus dari osilator, lalu masing-masing masuk ke filter CIC', 'The input is multiplied by a cosine and a sine from the oscillator, then each product enters a CIC filter'),
    boxes: [[10, 84, 70, 42, 'ADC', 'navy'], [180, 10, 60, 42, '×', 'gold'], [180, 158, 60, 42, '×', 'gold'], [150, 84, 120, 42, L('Osilator\nfasa + tabel', 'Oscillator\nphase + table')], [350, 10, 130, 42, L('CIC\njumlah, ↓R, selisih', 'CIC\nsums, ↓R, differences'), 'emerald'], [350, 158, 130, 42, L('CIC\njumlah, ↓R, selisih', 'CIC\nsums, ↓R, differences'), 'emerald']],
    arrows: [{ p: [[80, 98], [115, 98], [115, 31], [178, 31]] }, { p: [[80, 112], [115, 112], [115, 179], [178, 179]] }, { p: [[210, 84], [210, 54]], t: 'cos', at: [235, 73] }, { p: [[210, 126], [210, 156]], t: '−sin', at: [238, 146] }, { p: [[240, 31], [348, 31]] }, { p: [[240, 179], [348, 179]] }, { p: [[480, 31], [600, 31]], t: 'I', at: [615, 35] }, { p: [[480, 179], [600, 179]], t: 'Q', at: [615, 183] }],
  },
  'sk-skid': {
    w: 640, h: 200,
    alt: L('Tahap dengan register keluaran dan register cadangan', 'A stage with an output register and a spare register'),
    boxes: [[150, 10, 330, 180, L('Tahap', 'Stage'), 'area'], [20, 95, 90, 46, L('Pengirim', 'Sender'), 'navy'], [180, 45, 110, 42, L('Cadangan', 'Spare'), 'gold'], [340, 95, 110, 46, L('Register\nkeluaran', 'Output\nregister'), 'gold'], [530, 95, 90, 46, L('Penerima', 'Receiver'), 'navy']],
    arrows: [{ p: [[110, 118], [338, 118]], t: 'data', at: [312, 111] }, { p: [[165, 118], [165, 66], [178, 66]] }, { p: [[290, 66], [370, 66], [370, 93]], t: L('kalau penuh', 'if full'), at: [418, 60] }, { p: [[450, 118], [528, 118]] }, { p: [[575, 141], [575, 170], [395, 170], [395, 143]], t: 'ready', at: [515, 163] }, { p: [[235, 87], [235, 170], [65, 170], [65, 143]], t: L('ready = cadangan kosong', 'ready = spare empty'), at: [315, 184] }],
  },
  'sk-lompat': {
    w: 660, h: 170,
    alt: L('Tiga blok penjumlah, masing-masing dengan mux yang memilih rantai carry atau carry masuk', 'Three adder blocks, each with a mux that picks the carry chain or the incoming carry'),
    boxes: [0, 1, 2].flatMap((i) => [[50 + 200 * i, 85, 100, 46, L('Rantai\n3 bit', 'Chain\n3 bits'), 'gold'], [175 + 200 * i, 72, 42, 72, 'mux', 'navy']]),
    arrows: [0, 1, 2].flatMap((i) => [{ p: [[(i ? 17 : 10) + 200 * i, 108], [48 + 200 * i, 108]] }, { p: [[150 + 200 * i, 118], [173 + 200 * i, 118]] }, { p: [[30 + 200 * i, 108], [30 + 200 * i, 40], [160 + 200 * i, 40], [160 + 200 * i, 90], [173 + 200 * i, 90]], t: L('lompat', 'skip'), at: [95 + 200 * i, 32] }]).concat([{ p: [[617, 108], [650, 108]] }]),
  },
  'sk-gate': {
    w: 560, h: 150,
    alt: L('Enable masuk ke latch, keluarannya di-AND dengan clock', 'The enable enters a latch whose output is ANDed with the clock'),
    boxes: [[130, 15, 120, 50, L('Latch\ntembus saat clk 0', 'Latch\nopen while clk is 0'), 'gold'], [320, 45, 70, 50, 'AND', 'gold'], [450, 45, 95, 50, L('Register', 'Registers'), 'navy']],
    arrows: [{ p: [[30, 40], [128, 40]], t: 'en', at: [18, 44] }, { p: [[250, 40], [290, 40], [290, 60], [318, 60]] }, { p: [[30, 115], [280, 115], [280, 82], [318, 82]], t: 'clk', at: [16, 119] }, { p: [[190, 115], [190, 67]] }, { p: [[390, 70], [448, 70]] }],
  },
  'sk-cabang': {
    w: 640, h: 170,
    alt: L('Aliran bercabang ke pengali enam tahap dan ke FIFO, lalu bertemu lagi', 'A stream forks into a six-stage multiplier and a FIFO, then joins again'),
    boxes: [[70, 62, 80, 46, 'fork', 'navy'], [220, 10, 230, 46, L('Pengali, 6 tahap', 'Multiplier, 6 stages'), 'gold'], [220, 114, 80, 46, 'FF', 'plain'], [340, 114, 110, 46, L('FIFO\n5 tempat', 'FIFO\n5 places'), 'emerald'], [510, 62, 80, 46, 'join', 'navy']],
    arrows: [{ p: [[15, 85], [68, 85]] }, { p: [[110, 62], [110, 33], [218, 33]] }, { p: [[110, 108], [110, 137], [218, 137]] }, { p: [[300, 137], [338, 137]] }, { p: [[450, 33], [550, 33], [550, 60]] }, { p: [[450, 137], [550, 137], [550, 110]] }, { p: [[590, 85], [630, 85]] }],
  },
  'sk-mesh': {
    w: 460, h: 250,
    alt: L('Sembilan perute dalam kisi, dengan rute mendatar lalu tegak', 'Nine routers in a grid, with a route across and then down'),
    boxes: [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => [30 + 150 * c, 10 + 90 * r, 90, 46, `(${c}, ${2 - r})`, r === 0 || c === 2 ? 'gold' : 'plain'])),
    arrows: [0, 1, 2].flatMap((r) => [0, 1].map((c) => ({ p: [[120 + 150 * c, 33 + 90 * r], [178 + 150 * c, 33 + 90 * r]], ...(r === 0 ? {} : { both: true, dash: true }) }))).concat([0, 1, 2].flatMap((c) => [0, 1].map((r) => ({ p: [[75 + 150 * c, 56 + 90 * r], [75 + 150 * c, 98 + 90 * r]], ...(c === 2 ? {} : { both: true, dash: true }) })))),
  },
  'st-konsensus': {
    w: 560, h: 240,
    alt: L('Mux dari dua AND dan satu OR, ditambah AND ketiga untuk ab', 'A mux of two ANDs and one OR, plus a third AND for ab'),
    boxes: [[10, 20, 70, 34, 's', 'navy'], [10, 100, 70, 34, 'a, b', 'navy'], [120, 90, 80, 34, L('NOT\nterlambat', 'NOT\nlate'), 'gold'], [260, 15, 90, 44, 's · a'], [260, 95, 90, 44, 's̅ · b'], [260, 180, 90, 44, L('a · b\ntambahan', 'a · b\nextra'), 'emerald'], [450, 95, 90, 44, 'OR']],
    arrows: [
      { p: [[80, 37], [258, 37]] }, { p: [[160, 37], [160, 88]] }, { p: [[200, 107], [258, 107]] },
      { p: [[45, 134], [45, 210], [258, 210]] }, { p: [[230, 210], [230, 128], [258, 128]] }, { p: [[230, 128], [230, 50], [258, 50]] },
      { p: [[350, 37], [400, 37], [400, 108], [448, 108]] }, { p: [[350, 117], [448, 117]] }, { p: [[350, 202], [400, 202], [400, 127], [448, 127]] },
    ],
  },
  'al-reservasi': {
    w: 560, h: 210,
    alt: L('Tabel reservasi: unit A di clock 0 dan 5, B di 1 dan 3, C di 2, D di 4', 'Reservation table: unit A in clocks 0 and 5, B in 1 and 3, C in 2, D in 4'),
    boxes: [
      ...[0, 1, 2, 3, 4, 5].map((c) => [90 + 75 * c, 10, 70, 28, c === 0 ? 'clock 0' : String(c)]),
      ...['A', 'B', 'C', 'D'].map((u, r) => [10, 45 + 40 * r, 70, 34, u, 'navy']),
      ...[[0, 1, 1, 1, 1, 0], [1, 0, 1, 0, 1, 1], [1, 1, 0, 1, 1, 1], [1, 1, 1, 1, 0, 1]].flatMap((row, r) => row.map((free, c) => (free ? [90 + 75 * c, 45 + 40 * r, 70, 34, ''] : [90 + 75 * c, 45 + 40 * r, 70, 34, '×', 'gold']))),
    ],
    arrows: [],
  },
  'al-mesin': {
    w: 660, h: 200,
    alt: L('Ambil dan tebak, namai ulang, jendela, unit hitung, lalu reorder buffer yang mengeluarkan berurutan', 'Fetch and guess, rename, window, units, then a reorder buffer that retires in order'),
    boxes: [[10, 75, 95, 50, L('Ambil\ntebak', 'Fetch\nguess'), 'navy'], [140, 75, 95, 50, L('Namai ulang\nberurutan', 'Rename\nin order'), 'navy'], [270, 75, 95, 50, L('Jendela\nmenunggu', 'Window\nwaiting')], [400, 75, 95, 50, L('Unit\nyang siap', 'Units\nwhat is ready'), 'gold'], [545, 75, 105, 50, L('Keluar\nberurutan', 'Retire\nin order'), 'emerald']],
    arrows: [...[105, 235, 365].map((x) => ({ p: [[x, 100], [x + 33, 100]] })), { p: [[495, 100], [543, 100]] }, { p: [[447, 125], [447, 158], [317, 158], [317, 127]], t: L('hasil dan namanya', 'results and their names'), at: [382, 174] }, { p: [[430, 75], [430, 40], [57, 40], [57, 73]], t: L('tebakan salah: buang yang lebih muda', 'wrong guess: drop what is younger'), at: [240, 30] }],
  },
  'al-mesi': {
    w: 660, h: 220,
    alt: L('Keadaan I, S, E, M dengan perpindahan karena inti sendiri di atas dan karena inti lain di bawah', 'States I, S, E, M with moves caused by the own core above and by other cores below'),
    boxes: [[10, 85, 110, 44, L('I\nnggak ada', 'I\nabsent')], [185, 85, 110, 44, L('S\ndibagi', 'S\nshared'), 'navy'], [360, 85, 110, 44, L('E\nsendirian', 'E\nalone'), 'emerald'], [535, 85, 110, 44, L('M\ndiubah', 'M\nmodified'), 'gold']],
    arrows: [
      { p: [[120, 107], [183, 107]], t: L('baca', 'read'), at: [150, 98] }, { p: [[470, 107], [533, 107]], t: L('tulis', 'write'), at: [500, 98] },
      { p: [[70, 85], [70, 45], [400, 45], [400, 83]], t: L('baca, nggak ada yang lain', 'read, nobody else has it'), at: [180, 37] }, { p: [[40, 85], [40, 16], [620, 16], [620, 83]], t: L('tulis', 'write'), at: [330, 10] },
      { p: [[240, 85], [240, 66], [570, 66], [570, 83]], t: L('tulis: klaim', 'write: claim'), at: [500, 58] },
      { p: [[570, 129], [570, 158], [260, 158], [260, 131]], t: L('inti lain membaca', 'another core reads'), at: [490, 172] }, { p: [[415, 129], [415, 158]] },
      { p: [[620, 129], [620, 192], [60, 192], [60, 131]], t: L('inti lain menulis', 'another core writes'), at: [330, 208] }, { p: [[215, 129], [215, 192]] }, { p: [[440, 129], [440, 192]] },
    ],
  },
  'al-sistolik': {
    w: 560, h: 330,
    alt: L('Sembilan sel; baris A masuk dari kiri dan kolom B dari atas, tiap baris dan kolom terlambat satu clock', 'Nine cells; rows of A enter from the left and columns of B from the top, each row and column one clock later'),
    boxes: [
      ...[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => [230 + 110 * j, 100 + 75 * i, 70, 44, `Σ ${i}${j}`, 'emerald'])),
      ...[0, 1, 2].map((i) => [10, 100 + 75 * i, 170, 44, L(`${i ? `${i} clock lagi: ` : ''}a${i}0, a${i}1, a${i}2`, `${i ? `${i} later: ` : ''}a${i}0, a${i}1, a${i}2`), 'navy']),
      ...[0, 1, 2].map((j) => [215 + 110 * j, 10, 100, 54, `b0${j}, b1${j}\nb2${j} (+${j})`, 'gold']),
    ],
    arrows: [0, 1, 2].flatMap((i) => [{ p: [[180, 122 + 75 * i], [228, 122 + 75 * i]] }, ...[0, 1].map((j) => ({ p: [[300 + 110 * j, 122 + 75 * i], [338 + 110 * j, 122 + 75 * i]] })), { p: [[265 + 110 * i, 64], [265 + 110 * i, 98]] }, ...[0, 1].map((r) => ({ p: [[265 + 110 * i, 144 + 75 * r], [265 + 110 * i, 173 + 75 * r]] }))]),
  },
  'ak-pipa': {
    w: 660, h: 190,
    alt: L('Lima tahap pipeline dengan bypass ke dekode dan alamat yang kembali ke tahap ambil', 'Five pipeline stages with bypasses to decode and an address returning to fetch'),
    boxes: [[10, 70, 100, 50, L('Ambil\nalamat, tebakan', 'Fetch\naddress, guess'), 'navy'], [145, 70, 100, 50, L('Dekode\nbaca register', 'Decode\nread registers')], [280, 70, 100, 50, L('Hitung\nALU, cabang', 'Execute\nALU, branch'), 'gold'], [415, 70, 100, 50, L('Memori', 'Memory')], [550, 70, 100, 50, L('Tulis\ncommit, trap', 'Write back\ncommit, trap'), 'emerald']],
    arrows: [...[110, 245, 380, 515].map((x) => ({ p: [[x, 95], [x + 33, 95]] })), { p: [[330, 70], [330, 28], [60, 28], [60, 68]], t: L('alamat yang benar', 'the right address'), at: [150, 20] }, { p: [[600, 70], [600, 10], [40, 10], [40, 68]], t: 'trap', at: [470, 24] }, { p: [[330, 120], [330, 150], [195, 150], [195, 122]] }, { p: [[465, 120], [465, 165], [185, 165], [185, 122]] }, { p: [[600, 120], [600, 180], [175, 180], [175, 122]], t: 'bypass', at: [395, 144] }],
  },
  'ak-kendali': {
    w: 600, h: 200,
    alt: L('Mesin keadaan cache: mencari, menunggu, memulangkan baris kotor, mengisi', 'The cache state machine: look, wait, write the dirty line back, fill'),
    boxes: [[20, 75, 120, 50, L('LOOK\nkena: jawab', 'LOOK\nhit: answer'), 'emerald'], [240, 10, 120, 50, L('WAIT\nmemori bersiap', 'WAIT\nmemory gets ready')], [450, 75, 130, 50, L('BACK\nkorban ke memori', 'BACK\nvictim to memory'), 'gold'], [240, 140, 120, 50, L('FILL\nambil 4 kata', 'FILL\nfetch 4 words'), 'gold']],
    arrows: [{ p: [[80, 75], [80, 35], [238, 35]], t: L('meleset', 'miss'), at: [150, 27] }, { p: [[360, 35], [515, 35], [515, 73]], t: L('korban kotor', 'dirty victim'), at: [440, 27] }, { p: [[300, 60], [300, 138]], t: L('bersih', 'clean'), at: [328, 103] }, { p: [[515, 125], [515, 165], [362, 165]] }, { p: [[240, 165], [80, 165], [80, 127]], t: L('coba lagi', 'try again'), at: [150, 183] }],
  },
  'ak-sv32': {
    w: 660, h: 200,
    alt: L('Alamat virtual dipecah menjadi 10, 10, dan 12 bit; dua tabel dibaca lalu nomor halaman digabung dengan letaknya', 'A virtual address split into 10, 10 and 12 bits; two tables are read, then the page number is joined with the offset'),
    boxes: [[30, 10, 150, 40, L('Indeks 1\n10 bit', 'Index 1\n10 bits'), 'navy'], [180, 10, 150, 40, L('Indeks 0\n10 bit', 'Index 0\n10 bits'), 'navy'], [330, 10, 180, 40, L('Letak\n12 bit', 'Offset\n12 bits'), 'emerald'], [50, 105, 110, 50, L('Tabel akar\n1024 entri', 'Root table\n1024 entries'), 'gold'], [200, 105, 110, 50, L('Tabel kedua\n1024 entri', 'Second table\n1024 entries'), 'gold'], [370, 110, 120, 40, L('Halaman fisik', 'Physical page')], [490, 110, 140, 40, L('Letak', 'Offset'), 'emerald']],
    arrows: [{ p: [[105, 50], [105, 103]] }, { p: [[255, 50], [255, 103]] }, { p: [[420, 50], [420, 80], [560, 80], [560, 108]], t: L('nggak diterjemahkan', 'not translated'), at: [600, 72] }, { p: [[160, 130], [198, 130]] }, { p: [[310, 130], [368, 130]] }, { p: [[10, 180], [30, 180], [30, 130], [48, 130]], t: 'satp', at: [58, 184] }],
  },
  'ak-direktori': {
    w: 640, h: 230,
    alt: L('Inti 1 meminta ke direktori, direktori menyuruh inti 0 dan 2 melepas, menunggu jawaban, lalu memberi izin', 'Core 1 asks the directory, which orders cores 0 and 2 to let go, waits for the answers, then grants'),
    boxes: [[20, 20, 130, 50, L('Inti 0\nS → I', 'Core 0\nS → I')], [255, 20, 130, 50, L('Inti 1\nI → M', 'Core 1\nI → M'), 'gold'], [490, 20, 130, 50, L('Inti 2\nS → I', 'Core 2\nS → I')], [215, 165, 210, 50, L('Direktori\npemegang: 0, 2', 'Directory\nholders: 0, 2'), 'navy']],
    arrows: [{ p: [[290, 70], [290, 163]], t: L('1 minta', '1 ask'), at: [260, 95] }, { p: [[350, 163], [350, 72]], t: L('4 izin, data', '4 grant, data'), at: [396, 95] }, { p: [[215, 180], [65, 180], [65, 72]], t: L('2 lepaskan', '2 let go'), at: [130, 197] }, { p: [[110, 70], [110, 150], [235, 150], [235, 163]], t: L('3 sudah', '3 done'), at: [155, 142] }, { p: [[425, 180], [575, 180], [575, 72]], t: L('2 lepaskan', '2 let go'), at: [510, 197] }, { p: [[530, 70], [530, 150], [405, 150], [405, 163]], t: L('3 sudah', '3 done'), at: [485, 142] }],
  },
  'pa-blok': {
    w: 660, h: 190,
    alt: L('Mikrofon, filter CIC, cincin sampel, mesin spektrum dengan memorinya, memori batang, lalu layar', 'Microphone, CIC filter, sample ring, spectrum engine with its memory, bar memory, then the screen'),
    boxes: [[10, 40, 80, 46, L('Mikrofon\n1 bit', 'Microphone\n1 bit'), 'navy'], [140, 40, 80, 46, L('CIC\n1 dari 64', 'CIC\n1 in 64'), 'gold'], [270, 40, 80, 46, L('Cincin\n1024 × 16', 'Ring\n1024 × 16'), 'emerald'], [400, 40, 110, 46, L('Mesin\nsatu pengali', 'Engine\none multiplier'), 'gold'], [410, 130, 90, 46, L('Memori\n1024 × 32', 'Memory\n1024 × 32'), 'emerald'], [270, 130, 90, 46, L('Kosinus\n256 × 16', 'Cosine\n256 × 16'), 'emerald'], [560, 40, 90, 46, L('Batang\n512 × 8', 'Bars\n512 × 8'), 'emerald'], [560, 130, 90, 46, L('Layar\n640 × 480', 'Screen\n640 × 480'), 'navy']],
    arrows: [{ p: [[90, 63], [138, 63]], t: '3.125 MHz', at: [114, 30] }, { p: [[220, 63], [268, 63]], t: '48.8 kHz', at: [244, 30] }, { p: [[350, 63], [398, 63]] }, { p: [[455, 86], [455, 128]], both: true }, { p: [[360, 153], [385, 153], [385, 75], [398, 75]] }, { p: [[510, 63], [558, 63]], t: L('95 kali/s', '95 a second'), at: [535, 30] }, { p: [[605, 86], [605, 128]], t: '25 MHz', at: [632, 111] }],
  },
  'pa-alur': {
    w: 660, h: 150,
    alt: L('Dari kode ke tata letak: sintesis, rancangan lantai, penempatan, pohon clock, perutean, lalu pemeriksaan', 'From code to layout: synthesis, floor plan, placement, clock tree, routing, then checks'),
    boxes: [[10, 15, 90, 46, L('Sintesis\nYosys', 'Synthesis\nYosys'), 'gold'], [122, 15, 90, 46, L('Lantai\nbaris, daya', 'Floor plan\nrows, power')], [234, 15, 90, 46, L('Penempatan', 'Placement')], [346, 15, 90, 46, L('Pohon clock', 'Clock tree')], [458, 15, 90, 46, L('Perutean', 'Routing')], [570, 15, 80, 46, L('Tata letak\nDEF', 'Layout\nDEF'), 'navy'], [122, 95, 426, 42, L('Setelah kawatnya jadi\naturan geometri, timing tiga sudut, daya, gerbang = kode?', 'Once the wires exist\ngeometry rules, timing in three corners, power, gates = code?'), 'emerald']],
    arrows: [100, 212, 324, 436, 548].map((x) => ({ p: [[x, 38], [x + 20, 38]] })).concat([{ p: [[503, 61], [503, 93]] }]),
  },
};
