// Practice problems with random numbers for the electronics track, one per lesson; format in ../signals/problems.js.
// tests/electronics.test.js works out every answer another way.
import { formatSI } from '../../lib/si.js';
import { ANALOG_PROBLEMS } from './problems-an.js';
import { DEVICE_PROBLEMS } from './problems-dv.js';
import { FAB_PROBLEMS } from './problems-fb.js';
import { IC_PROBLEMS } from './problems-ic.js';
import { MS_PROBLEMS } from './problems-ms.js';
import { NANO_PROBLEMS } from './problems-na.js';
import { SOLID_PROBLEMS } from './problems-ss.js';

const { log, min, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const s = (x, u) => formatSI(x, u, 4);
const T = (id, en = id) => ({ id, en });

export const ELECTRONIC_PROBLEMS = [
  {
    id: 'margin-derau', level: 'el-digital', lesson: 'el-abstraksi', title: T('Margin dari kurva', 'Margins from a curve'),
    make(rng) {
      const V = pick(rng, [1.2, 1.8, 2.5, 3.3, 5]); const [a, b, c, d] = [int(rng, 25, 45), int(rng, 50, 65), int(rng, 85, 100), int(rng, 2, 14)].map((p) => Number(((p * V) / 100).toFixed(3)));
      const [low, high] = [a - d, c - b]; const answer = min(low, high); const sigma = Number((answer / (int(rng, 40, 80) / 10)).toFixed(4));
      return {
        given: { a, b, c, d, sigma }, unit: '', answer: answer / sigma,
        ask: T(`Keluaran sebuah inverter ${c} V untuk masukan sampai ${a} V, lalu turun lurus ke ${d} V di masukan ${b} V, dan tetap di situ. Derau di kabel ${s(sigma, 'V')} RMS. Margin terkecilnya berapa kali derau RMS itu?`, `An inverter's output is ${c} V for inputs up to ${a} V, falls in a straight line to ${d} V at an input of ${b} V, and stays there. The noise on the wire is ${s(sigma, 'V')} RMS. How many times that RMS noise is the smaller margin?`),
        steps: [`$V_{IL}=${a},\\quad V_{IH}=${b},\\quad V_{OH}=${c},\\quad V_{OL}=${d}$`, `$NM_L=${a}-${d}=${f(low)}\\ \\text{V},\\quad NM_H=${c}-${b}=${f(high)}\\ \\text{V}$`, `$\\frac{${f(answer)}}{${sigma}}=${f(answer / sigma)}$`],
      };
    },
  },
  {
    id: 'beban-gerbang', level: 'el-digital', lesson: 'el-gerbang', title: T('Daya gerbang NMOS', 'Power of an NMOS gate'),
    make(rng) {
      const V = pick(rng, [3.3, 5]); const n = int(rng, 2, 4); const R = pick(rng, [0.5, 1, 1.5, 2, 3]) * 1e3; const VOL = int(rng, 2, 6) / 10; const nand = rng() < 0.5; const on = nand ? n * R : R; const RL = (on * (V - VOL)) / VOL; const Rmin = nand ? n * R : R / n; const answer = V ** 2 / (RL + Rmin); const name = nand ? 'NAND' : 'NOR';
      return {
        given: { V, n, R, VOL, nand }, unit: 'W', answer,
        ask: T(`${name} ${n} masukan dibuat dari NMOS dengan $R_{on}=${s(R, 'Ω').replace('Ω', '\\Omega')}$ dan beban resistor, $V_{DD}=${V}$ V. Pilih beban terkecil yang menjamin $V_{OL}\\le${VOL}$ V. Berapa daya terbesar yang diambil gerbang itu saat diam?`, `A ${n}-input ${name} is built from NMOS with $R_{on}=${s(R, 'Ω').replace('Ω', '\\Omega')}$ and a resistor load, $V_{DD}=${V}$ V. Choose the smallest load that guarantees $V_{OL}\\le${VOL}$ V. What is the largest power the gate draws at rest?`),
        steps: [nand ? T(`Seri: ${n} transistor, $${n}R_{on}=${f(on)}\\ \\Omega$.`, `In series: ${n} transistors, $${n}R_{on}=${f(on)}\\ \\Omega$.`) : T('Paralel: kasus terburuk untuk $V_{OL}$ hanya satu yang menyala.', 'In parallel: the worst case for $V_{OL}$ is a single one on.'), `$R_L=${f(on)}\\cdot\\frac{${V}-${VOL}}{${VOL}}=${f(RL)}\\ \\Omega$`, T(`Daya terbesar saat hambatan ke ground paling kecil, $${f(Rmin)}\\ \\Omega$: $\\frac{${V}^2}{${f(RL + Rmin)}}=${f(answer)}$ W.`, `The power is largest when the resistance to ground is smallest, $${f(Rmin)}\\ \\Omega$: $\\frac{${V}^2}{${f(RL + Rmin)}}=${f(answer)}$ W.`)],
      };
    },
  },
  {
    id: 'waktu-sinkroniser', level: 'el-digital', lesson: 'el-memori', title: T('Berapa lama harus menunggu', 'How long to wait'),
    make(rng) {
      const tau = int(rng, 8, 60) * 1e-12; const T0 = int(rng, 10, 100) * 1e-12; const fc = pick(rng, [100, 200, 500, 800, 1000, 2000]) * 1e6; const fd = pick(rng, [1, 5, 10, 50]) * 1e6; const years = pick(rng, [10, 100, 1000, 10000]); const rate = T0 * fc * fd; const M = years * 3.156e7; const answer = tau * log(M * rate);
      return {
        given: { tau, T0, fc, fd, years }, unit: 's', answer,
        ask: T(`Flip-flop dengan $\\tau=${f(tau * 1e12)}$ ps dan $T_0=${f(T0 * 1e12)}$ ps mengambil data yang berubah ${f(fd / 1e6)} juta kali per detik dengan clock ${s(fc, 'Hz')}. Berapa waktu tunggu supaya rata-rata gagal sekali dalam ${years} tahun ($3.156\\cdot10^7$ s per tahun)?`, `A flip-flop with $\\tau=${f(tau * 1e12)}$ ps and $T_0=${f(T0 * 1e12)}$ ps samples data that changes ${f(fd / 1e6)} million times a second with a clock of ${s(fc, 'Hz')}. How long must it wait to fail once in ${years} years on average ($3.156\\cdot10^7$ s per year)?`),
        steps: [`$T_0f_cf_d=${f(rate)}\\ \\text{/s}$`, `$t=\\tau\\ln(\\text{MTBF}\\cdot T_0f_cf_d)=${f(tau * 1e12)}\\cdot\\ln(${f(M * rate)})=${f(answer * 1e12)}\\ \\text{ps}$`],
      };
    },
  },
  {
    id: 'tegangan-hemat', level: 'el-digital', lesson: 'el-daya', title: T('Pelan dan hemat', 'Slower and cheaper'),
    make(rng) {
      const VT = int(rng, 20, 40) / 100; const V = Number((VT + int(rng, 40, 80) / 100).toFixed(2)); const P = int(rng, 2, 60); const share = int(rng, 30, 80) / 100; const g = (share * (V - VT) ** 2) / V; const b = 2 * VT + g; const v = (b + sqrt(b * b - 4 * VT * VT)) / 2; const answer = P * share * (v / V) ** 2;
      return {
        given: { VT, V, P, share }, unit: 'W', answer,
        ask: T(`Prosesor memakai daya dinamis ${P} W di ${V} V, dan frekuensi tertingginya $\\propto\\frac{(V-V_T)^2}V$ dengan $V_T=${VT}$ V. Frekuensinya cukup ${f(share * 100)}% dari sekarang, dan tegangannya ikut diturunkan sampai pas. Berapa daya dinamisnya sekarang?`, `A processor uses ${P} W of dynamic power at ${V} V, and its highest frequency is $\\propto\\frac{(V-V_T)^2}V$ with $V_T=${VT}$ V. ${f(share * 100)}% of the present frequency is enough, and the voltage is lowered to match. What is the dynamic power now?`),
        steps: [`$\\frac{(V'-${VT})^2}{V'}=${share}\\cdot\\frac{(${V}-${VT})^2}{${V}}=${f(g)}$`, T(`Persamaan kuadrat, ambil akar di atas $V_T$: $V'=${f(v)}$ V.`, `A quadratic; take the root above $V_T$: $V'=${f(v)}$ V.`), `$P'=${P}\\cdot${share}\\cdot\\left(\\frac{${f(v)}}{${V}}\\right)^2=${f(answer)}\\ \\text{W}$`],
      };
    },
  },
  ...DEVICE_PROBLEMS,
  ...ANALOG_PROBLEMS,
  ...SOLID_PROBLEMS,
  ...NANO_PROBLEMS,
  ...FAB_PROBLEMS,
  ...IC_PROBLEMS,
  ...MS_PROBLEMS,
];
