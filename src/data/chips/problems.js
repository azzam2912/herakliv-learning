// Practice problems with random numbers for the chip track. `given` holds the raw values, so
// the tests can work out the answer another way. tol 0 means the exact whole number.
import { LAB_PROBLEMS } from './problems-lb.js';
import { HARD_PROBLEMS } from './problems-dh.js';
import { SOC_PROBLEMS } from './problems-sk.js';
import { FINAL_PROBLEMS } from './problems-pa.js';
import { ARCH_PROBLEMS } from './problems-ak.js';
import { MODERN_PROBLEMS } from './problems-al.js';
import { STRUCT_PROBLEMS } from './problems-st.js';
import { C_PROBLEMS } from './problems-ca.js';

const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const bin = (x, n) => x.toString(2).padStart(n, '0');
const hex = (x, n) => x.toString(16).toUpperCase().padStart(n, '0');
const signed = (x, n) => (x >= 2 ** (n - 1) ? x - 2 ** n : x);
const f = (x, d = 2) => String(Number(x.toFixed(d)));
const T = (id, en) => ({ id, en });

export const CHIP_PROBLEMS = [
  {
    id: 'twos', level: 'digital', lesson: 'bit-gerbang', title: T('Komplemen dua', 'Two\'s complement'),
    make(rng) {
      const n = pick(rng, [6, 8, 10]); const x = int(rng, 2 ** (n - 1), 2 ** n - 1);
      return {
        given: { n, x }, tol: 0, unit: '', answer: x - 2 ** n,
        ask: T(`Berapa nilai signed ${n} bit dari ‹${bin(x, n)}›? Jawab dalam desimal.`, `What is the signed ${n}-bit value of ‹${bin(x, n)}›? Answer in decimal.`),
        steps: [T(`Sebagai unsigned nilainya ${x}.`, `As an unsigned number it is ${x}.`), `$${x} - 2^{${n}} = ${x - 2 ** n}$`],
      };
    },
  },
  {
    id: 'wrap', level: 'digital', lesson: 'bit-gerbang', title: T('Overflow signed', 'Signed overflow'),
    make(rng) {
      const s = pick(rng, [1, -1]); const a = s * int(rng, 65, 120); const b = s * int(rng, 65, 120);
      const sum = a + b;
      return {
        given: { a, b }, tol: 0, unit: '', answer: sum - s * 256,
        ask: T(`Dua register signed 8 bit berisi ${a} dan ${b}. Jumlahnya disimpan lagi di 8 bit signed. Berapa yang terbaca?`, `Two signed 8-bit registers hold ${a} and ${b}. Their sum is stored in 8 signed bits. What value is read back?`),
        steps: [`$${a} + (${b}) = ${sum}$`, T('Di luar −128 sampai 127, jadi geser sebesar 256.', 'Outside −128 to 127, so shift by 256.'), `$${sum} ${s > 0 ? '-' : '+'} 256 = ${sum - s * 256}$`],
      };
    },
  },
  {
    id: 'fmax', level: 'digital', lesson: 'sekuensial', title: T('Frekuensi maksimum', 'Maximum frequency'),
    make(rng) {
      const [cq, su, logic, skew] = [int(rng, 5, 25) / 100, int(rng, 4, 20) / 100, int(rng, 60, 480) / 100, int(rng, -10, 10) / 100];
      const t = cq + logic + su - skew;
      return {
        given: { cq, su, logic, skew }, unit: 'Hz', answer: 1e9 / t,
        ask: T(`$t_{cq}=${cq}$ ns, logika terlama ${logic} ns, $t_{su}=${su}$ ns. Clock sampai di register tujuan ${Math.abs(skew)} ns lebih ${skew < 0 ? 'cepat' : 'lambat'}. Berapa frekuensi maksimumnya?`, `$t_{cq}=${cq}$ ns, slowest logic ${logic} ns, $t_{su}=${su}$ ns. The clock reaches the destination register ${Math.abs(skew)} ns ${skew < 0 ? 'earlier' : 'later'}. What is the maximum frequency?`),
        steps: [`$T_{min} = ${cq} + ${logic} + ${su} - (${skew}) = ${f(t)}\\ \\text{ns}$`, `$f_{max} = \\frac{1}{${f(t)}\\ \\text{ns}} = ${f(1000 / t, 1)}\\ \\text{MHz}$`],
      };
    },
  },
  {
    id: 'hold', level: 'digital', lesson: 'sekuensial', title: T('Slack hold', 'Hold slack'),
    make(rng) {
      let cq; let min; let h; let skew;
      do { [cq, min, h, skew] = [int(rng, 40, 120), int(rng, 0, 80), int(rng, 20, 90), int(rng, 0, 120)]; } while (cq + min === h + skew);
      const slack = cq + min - h - skew;
      return {
        given: { cq, min, h, skew }, unit: 's', answer: slack * 1e-12,
        ask: T(`$t_{cq}=${cq}$ ps, logika tercepat ${min} ps, $t_h=${h}$ ps, dan clock tujuan terlambat ${skew} ps. Berapa slack hold-nya? Pakai tanda minus kalau dilanggar, misalnya -20p.`, `$t_{cq}=${cq}$ ps, fastest logic ${min} ps, $t_h=${h}$ ps, and the destination clock is ${skew} ps late. What is the hold slack? Use a minus sign for a violation, such as -20p.`),
        steps: [`$(${cq} + ${min}) - (${h} + ${skew}) = ${slack}\\ \\text{ps}$`, slack < 0 ? T('Negatif: dilanggar, dan clock yang lebih lambat nggak menolong.', 'Negative: violated, and a slower clock does not help.') : T('Positif: aman.', 'Positive: safe.')],
      };
    },
  },
  {
    id: 'depth', level: 'digital', lesson: 'fifo-pipeline', title: T('Kedalaman FIFO', 'FIFO depth'),
    make(rng) {
      const fw = pick(rng, [80, 100, 120, 150, 200]); const fr = pick(rng, [30, 40, 50, 60, 75].filter((x) => x < fw)); const b = int(rng, 4, 40) * 10;
      const out = Math.floor((b * fr) / fw);
      return {
        given: { fw, fr, b }, tol: 0, unit: '', answer: b - out,
        ask: T(`Burst ${b} kata ditulis satu kata per siklus pada ${fw} MHz, dibaca satu kata per siklus pada ${fr} MHz. Berapa kedalaman FIFO minimum? Hitung hanya kata yang sudah utuh terbaca.`, `A burst of ${b} words is written one per cycle at ${fw} MHz and read one per cycle at ${fr} MHz. What is the minimum FIFO depth? Count only words read completely.`),
        steps: [T(`Selama burst terbaca $\\lfloor ${b} \\times ${fr}/${fw} \\rfloor = ${out}$ kata.`, `During the burst $\\lfloor ${b} \\times ${fr}/${fw} \\rfloor = ${out}$ words are read.`), `$${b} - ${out} = ${b - out}$`],
      };
    },
  },
  {
    id: 'avg', level: 'verilog', lesson: 'verilog-dasar', title: T('Jebakan lebar', 'The width trap'),
    make(rng) {
      const a = int(rng, 130, 250); const b = int(rng, 130, 250); const sum = (a + b) % 256;
      return {
        given: { a, b }, tol: 0, unit: '', answer: sum >> 1,
        ask: T(`‹wire [7:0] a = ${a}, b = ${b}; wire [7:0] y = (a + b) >> 1;› Berapa ‹y›?`, `‹wire [7:0] a = ${a}, b = ${b}; wire [7:0] y = (a + b) >> 1;› What is ‹y›?`),
        steps: [T('Semuanya 8 bit, jadi carry-nya hilang sebelum digeser.', 'Everything is 8 bits, so the carry is lost before the shift.'), `$${a} + ${b} = ${a + b} \\to ${sum}$`, `$\\lfloor ${sum} / 2 \\rfloor = ${sum >> 1}$`],
      };
    },
  },
  {
    id: 'gray', level: 'verilog', lesson: 'cdc', title: T('Kode Gray', 'Gray code'),
    make(rng) {
      const x = int(rng, 8, 63); const g = x ^ (x >> 1);
      return {
        given: { x }, tol: 0, unit: '', answer: g,
        ask: T(`Pointer biner 6 bit berisi ${x}. Berapa kode Gray-nya, ditulis sebagai angka desimal?`, `A 6-bit binary pointer holds ${x}. What is its Gray code, written as a decimal number?`),
        steps: [`‹${bin(x, 6)} ^ ${bin(x >> 1, 6)} = ${bin(g, 6)}›`, `‹${bin(g, 6)}› = ${g}`],
      };
    },
  },
  {
    id: 'implies', level: 'sv', lesson: 'randomisasi', title: T('Peluang dari constraint', 'Probability from constraints'),
    make(rng) {
      const n = int(rng, 2, 6); const k = int(rng, 1, 3); const all = 2 ** n + k;
      return {
        given: { n, k }, unit: '%', answer: (100 * k) / all,
        ask: T(`‹rand bit m; rand bit [${n - 1}:0] d; constraint c { m == 0 -> d < ${k}; }› Berapa persen peluang ‹m == 0›, tanpa ‹solve before›?`, `‹rand bit m; rand bit [${n - 1}:0] d; constraint c { m == 0 -> d < ${k}; }› What is the probability of ‹m == 0› in percent, without ‹solve before›?`),
        steps: [T(`Solusi dengan m = 0: ${k}. Dengan m = 1: ${2 ** n}.`, `Solutions with m = 0: ${k}. With m = 1: ${2 ** n}.`), `$${k} / ${all} = ${f((100 * k) / all)}\\,\\%$`],
      };
    },
  },
  {
    id: 'dist', level: 'sv', lesson: 'randomisasi', title: T('Bobot dist', 'Weights in dist'),
    make(rng) {
      const n = int(rng, 2, 8); const a = int(rng, 1, 5); const b = int(rng, 2, 12); const each = rng() < 0.5; const total = (each ? n * a : a) + b;
      return {
        given: { n, a, b, each }, unit: '%', answer: (100 * b) / total,
        ask: T(`‹x dist {[1:${n}] ${each ? ':=' : ':/'} ${a}, 20 := ${b}};› Berapa persen peluang ‹x == 20›?`, `‹x dist {[1:${n}] ${each ? ':=' : ':/'} ${a}, 20 := ${b}};› What is the probability of ‹x == 20› in percent?`),
        steps: [each ? T(`‹:=› memberi bobot ${a} ke tiap nilai: $${n} \\times ${a} = ${n * a}$.`, `‹:=› gives weight ${a} to each value: $${n} \\times ${a} = ${n * a}$.`) : T(`‹:/› membagi bobot ${a} ke seluruh rentang, jadi totalnya tetap ${a}.`, `‹:/› spreads weight ${a} over the range, so its total stays ${a}.`), `$${b} / ${total} = ${f((100 * b) / total)}\\,\\%$`],
      };
    },
  },
  {
    id: 'coupon', level: 'sv', lesson: 'coverage', title: T('Mengisi semua bin', 'Filling every bin'),
    make(rng) {
      const n = int(rng, 4, 60); let h = 0; for (let i = 1; i <= n; i++) h += 1 / i;
      return {
        given: { n }, unit: '', answer: n * h,
        ask: T(`${n} bin sama mungkinnya di tiap sampel. Rata-rata berapa sampel sampai semuanya terisi?`, `${n} bins are equally likely in each sample. How many samples on average until all are hit?`),
        steps: [`$E = N H_N,\\quad H_{${n}} = ${f(h, 3)}$`, `$${n} \\times ${f(h, 3)} = ${f(n * h, 1)}$`],
      };
    },
  },
  {
    id: 'cross', level: 'sv', lesson: 'coverage', title: T('Bin cross', 'Cross bins'),
    make(rng) {
      const [a, b, c] = [int(rng, 2, 6), int(rng, 3, 8), int(rng, 2, 4)];
      return {
        given: { a, b, c }, tol: 0, unit: '', answer: a * b * c - b,
        ask: T(`Cross dari tiga coverpoint dengan ${a}, ${b}, dan ${c} bin. Satu bin dari yang pertama mustahil bersama satu bin tertentu dari yang ketiga, jadi kombinasinya di-‹ignore›. Berapa bin tersisa?`, `A cross of three coverpoints with ${a}, ${b} and ${c} bins. One bin of the first cannot occur with one given bin of the third, so those combinations are ignored. How many bins remain?`),
        steps: [`$${a} \\times ${b} \\times ${c} = ${a * b * c}$`, T(`Pasangan mustahil itu muncul sekali untuk tiap bin kedua: ${b}.`, `That impossible pair occurs once for every bin of the second: ${b}.`), `$${a * b * c} - ${b} = ${a * b * c - b}$`],
      };
    },
  },
  {
    id: 'baud', level: 'project', lesson: 'fpga-uart', title: T('Pembagi baud', 'Baud divider'),
    make(rng) {
      const baud = pick(rng, [9600, 19200, 57600, 115200]); const clk = pick(rng, [12, 16, 24, 25, 48, 50, 100]); const q = (clk * 1e6) / baud;
      return {
        given: { clk, baud }, tol: 0, unit: '', answer: Math.round(q),
        ask: T(`Clock ${clk} MHz, UART ${baud} baud. Berapa siklus per bit, dibulatkan ke bilangan bulat terdekat?`, `A ${clk} MHz clock and a ${baud} baud UART. How many cycles per bit, rounded to the nearest whole number?`),
        steps: [`$${clk * 1e6} / ${baud} = ${f(q)}$`, T(`Dibulatkan jadi ${Math.round(q)}.`, `Rounded to ${Math.round(q)}.`)],
      };
    },
  },
  {
    id: 'imm', level: 'project', lesson: 'cpu-riscv', title: T('Baca instruksi RISC-V', 'Read a RISC-V instruction'),
    make(rng) {
      const imm = int(rng, 0, 4095); const rs1 = int(rng, 1, 31); const rd = int(rng, 1, 31);
      const word = imm * 2 ** 20 + rs1 * 2 ** 15 + rd * 2 ** 7 + 0x13;
      return {
        given: { word }, tol: 0, unit: '', answer: signed(imm, 12),
        ask: T(`Kata instruksi ‹0x${hex(word, 8)}› adalah ‹addi›. Berapa immediate-nya dalam desimal?`, `The instruction word ‹0x${hex(word, 8)}› is an ‹addi›. What is its immediate in decimal?`),
        steps: [T(`Immediate I-type ada di 12 bit teratas: ‹0x${hex(imm, 3)}› = ${imm}.`, `The I-type immediate is the top 12 bits: ‹0x${hex(imm, 3)}› = ${imm}.`), imm > 2047 ? `$${imm} - 4096 = ${imm - 4096}$` : T('Bit tandanya 0, jadi nilainya tetap.', 'The sign bit is 0, so the value stays.')],
      };
    },
  },
  {
    id: 'cpi', level: 'project', lesson: 'cpu-riscv', title: T('CPI dan percepatan', 'CPI and speed-up'),
    make(rng) {
      const [lu, br, p, f0, f1] = [int(rng, 5, 25), int(rng, 5, 20), int(rng, 1, 4), int(rng, 40, 80), int(rng, 120, 260)];
      const cpi = 1 + lu / 100 + (br / 100) * p;
      return {
        given: { lu, br, p, f0, f1 }, unit: '', answer: f1 / f0 / cpi,
        ask: T(`Prosesor satu siklus berjalan di ${f0} MHz. Versi pipeline-nya ${f1} MHz, dengan ${lu}% instruksi tertahan 1 siklus dan ${br}% cabang diambil dengan penalti ${p}. Berapa kali lebih cepat?`, `A single-cycle processor runs at ${f0} MHz. Its pipelined version runs at ${f1} MHz, with ${lu}% of instructions stalling 1 cycle and ${br}% taken branches with penalty ${p}. How many times faster is it?`),
        steps: [`$\\text{CPI} = 1 + ${lu / 100} + ${br / 100} \\times ${p} = ${f(cpi)}$`, `$\\frac{${f1}}{${f0}} \\times \\frac{1}{${f(cpi)}} = ${f(f1 / f0 / cpi)}$`],
      };
    },
  },
  ...LAB_PROBLEMS,
  ...HARD_PROBLEMS,
  ...SOC_PROBLEMS,
  ...FINAL_PROBLEMS,
  ...ARCH_PROBLEMS,
  ...MODERN_PROBLEMS,
  ...STRUCT_PROBLEMS,
  ...C_PROBLEMS,
];
