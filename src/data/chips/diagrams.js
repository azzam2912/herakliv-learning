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
};
