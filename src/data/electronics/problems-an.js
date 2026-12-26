// Practice problems with random numbers on analogue electronics, one per lesson; format in ../signals/problems.js.
// tests/analog.js works out every answer another way.
import { formatSI } from '../../lib/si.js';

const { PI, SQRT2, floor, log, sqrt } = Math;
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const s = (x, u) => formatSI(x, u, 4);
const T = (id, en = id) => ({ id, en });
const VT = 0.02585;

export const ANALOG_PROBLEMS = [
  {
    id: 'an-anti-resonansi', level: 'an-dasar', lesson: 'an-komponen', title: T('Dua kapasitor paralel', 'Two capacitors in parallel'),
    make(rng) {
      const L1 = int(rng, 10, 40) / 10; const L2 = int(rng, 2, 9) / 10; const C = pick(rng, [10, 22, 47, 100, 220]); const answer = 1 / (2 * PI * sqrt((L1 + L2) * C * 1e-18));
      return {
        given: { L1, L2, C }, unit: 'Hz', answer,
        ask: T(`Kapasitor 100 µF (ESL ${L1} nH) dipasang paralel dengan ${C} nF (ESL ${L2} nH). Di frekuensi berapa keduanya beranti-resonansi? Reaktansi 100 µF boleh diabaikan di sana.`, `A 100 µF capacitor (ESL ${L1} nH) is in parallel with ${C} nF (ESL ${L2} nH). At which frequency do they anti-resonate? The reactance of the 100 µF may be neglected there.`),
        steps: [`$L=${L1}+${L2}=${f(L1 + L2)}\\ \\text{nH}$`, `$f=\\frac1{2\\pi\\sqrt{LC}}=${f(answer / 1e6)}\\ \\text{MHz}$`],
      };
    },
  },
  {
    id: 'an-riak-catu', level: 'an-dasar', lesson: 'an-catu', title: T('Tegangan terendah catu daya', 'Lowest voltage of a supply'),
    make(rng) {
      const Vr = int(rng, 6, 24); const VD = int(rng, 7, 11) / 10; const I = int(rng, 2, 30) / 10; const C = pick(rng, [2200, 3300, 4700, 6800, 10000]); const fr = pick(rng, [50, 60]); const top = Vr * SQRT2 - 2 * VD; const dv = I / (2 * fr * C * 1e-6); const answer = top - dv;
      return {
        given: { Vr, VD, I, C, fr }, unit: 'V', answer,
        ask: T(`Trafo ${Vr} V RMS, ${fr} Hz, jembatan dengan dioda ${VD} V, kapasitor ${C} µF, beban tetap ${I} A. Berapa tegangan **terendah** di kapasitor, dengan taksiran riak $\\frac I{2fC}$?`, `A ${Vr} V RMS, ${fr} Hz transformer, a bridge of ${VD} V diodes, a ${C} µF capacitor, a constant ${I} A load. What is the **lowest** capacitor voltage, using the ripple estimate $\\frac I{2fC}$?`),
        steps: [`$V_p=${Vr}\\sqrt2-2\\cdot${VD}=${f(top)}\\ \\text{V}$`, `$\\Delta V=\\frac{${I}}{2\\cdot${fr}\\cdot${C}\\ \\mu}=${f(dv)}\\ \\text{V}$`, `$${f(top)}-${f(dv)}=${f(answer)}\\ \\text{V}$`],
      };
    },
  },
  {
    id: 'an-titik-kerja', level: 'an-dasar', lesson: 'an-bias', title: T('Mencari titik kerja', 'Finding the operating point'),
    make(rng) {
      const V = pick(rng, [9, 12, 15]); const R2 = int(rng, 8, 20); const R1 = R2 * int(rng, 3, 5); const RE = int(rng, 8, 25) / 10; const b = int(rng, 6, 30) * 10; const RC = Number((RE * int(rng, 8, 16) / 10).toFixed(2)); const VB = (V * R2) / (R1 + R2); const RB = (R1 * R2) / (R1 + R2); const IB = (VB - 0.7) / (RB + (b + 1) * RE); const answer = V - b * IB * RC - (b + 1) * IB * RE;
      return {
        given: { V, R1, R2, RE, RC, b }, unit: 'V', answer,
        ask: T(`Bias pembagi: $V_{CC}=${V}$ V, $R_1=${R1}$ kΩ, $R_2=${R2}$ kΩ, $R_C=${RC}$ kΩ, $R_E=${RE}$ kΩ, $\\beta=${b}$, $V_{BE}=0.7$ V. Berapa $V_{CE}$?`, `Divider bias: $V_{CC}=${V}$ V, $R_1=${R1}$ kΩ, $R_2=${R2}$ kΩ, $R_C=${RC}$ kΩ, $R_E=${RE}$ kΩ, $\\beta=${b}$, $V_{BE}=0.7$ V. What is $V_{CE}$?`),
        steps: [`$V_{BB}=${f(VB)}\\ \\text{V},\\quad R_B=${f(RB)}\\ \\text{k}\\Omega$`, `$I_B=\\frac{${f(VB)}-0.7}{${f(RB)}+${b + 1}\\cdot${RE}}=${f(IB * 1e3)}\\ \\mu\\text{A},\\quad I_C=${f(b * IB)}\\ \\text{mA}$`, `$V_{CE}=${V}-${f(b * IB * RC)}-${f((b + 1) * IB * RE)}=${f(answer)}\\ \\text{V}$`],
      };
    },
  },
  {
    id: 'an-penguatan-emitor', level: 'an-dasar', lesson: 'an-emitor', title: T('Penguatan dari sumber ke beban', 'Gain from source to load'),
    make(rng) {
      const I = int(rng, 2, 30) / 10; const b = int(rng, 8, 30) * 10; const VA = int(rng, 5, 15) * 10; const RC = int(rng, 10, 68) / 10; const RL = int(rng, 2, 50); const Rs = int(rng, 1, 30) / 10; const RB = int(rng, 5, 40); const gm = I / VT; const rp = (b * 1e3) / gm / 1e3; const Rin = 1 / (1 / RB + 1 / rp); const out = 1 / (1 / RC + 1 / RL + I / VA); const answer = gm * out * (Rin / (Rin + Rs));
      return {
        given: { I, b, VA, RC, RL, Rs, RB }, unit: '', answer,
        ask: T(`Emitor bersama: $I_C=${I}$ mA, $\\beta=${b}$, $V_A=${VA}$ V, $R_C=${RC}$ kΩ, beban ${RL} kΩ, $R_1\\parallel R_2=${RB}$ kΩ, sumber ${Rs} kΩ. $V_t=25.85$ mV. Berapa besar penguatan dari sumber ke beban?`, `A common-emitter stage: $I_C=${I}$ mA, $\\beta=${b}$, $V_A=${VA}$ V, $R_C=${RC}$ kΩ, load ${RL} kΩ, $R_1\\parallel R_2=${RB}$ kΩ, source ${Rs} kΩ. $V_t=25.85$ mV. What is the size of the gain from source to load?`),
        steps: [`$g_m=${f(gm)}\\ \\text{mS},\\quad r_\\pi=${f(rp)}\\ \\text{k}\\Omega,\\quad r_o=${f(VA / I)}\\ \\text{k}\\Omega$`, `$R_{in}=${f(Rin)}\\ \\text{k}\\Omega,\\quad R_C\\parallel R_L\\parallel r_o=${f(out)}\\ \\text{k}\\Omega$`, `$${f(gm)}\\cdot${f(out)}\\cdot\\frac{${f(Rin)}}{${f(Rin + Rs)}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'an-panas-kelas-b', level: 'an-tahap', lesson: 'an-keluaran', title: T('Panas penguat kelas B', 'Heat in a class B amplifier'),
    make(rng) {
      const V = int(rng, 10, 50); const R = pick(rng, [4, 6, 8, 16]); const A = Number(((V * int(rng, 10, 98)) / 100).toFixed(1)); const Ps = (2 * V * A) / (PI * R); const Po = (A * A) / (2 * R); const answer = (Ps - Po) / 2;
      return {
        given: { V, R, A }, unit: 'W', answer,
        ask: T(`Tahap kelas B dengan catu $\\pm${V}$ V menggerakkan ${R} Ω dengan sinus beramplitudo ${A} V. Berapa panas di **tiap** transistor?`, `A class B stage on $\\pm${V}$ V drives ${R} Ω with a sine of amplitude ${A} V. How much heat is there in **each** transistor?`),
        steps: [`$P_s=\\frac{2\\cdot${V}\\cdot${A}}{\\pi\\cdot${R}}=${f(Ps)}\\ \\text{W}$`, `$P_o=\\frac{${A}^2}{2\\cdot${R}}=${f(Po)}\\ \\text{W}$`, `$\\frac{${f(Ps)}-${f(Po)}}2=${f(answer)}\\ \\text{W}$`],
      };
    },
  },
  {
    id: 'an-cermin-widlar', level: 'an-tahap', lesson: 'an-cermin', title: T('Keluaran cermin Widlar', 'Output of a Widlar mirror'),
    make(rng) {
      const I = int(rng, 2, 40) * 50; const R = int(rng, 5, 100) / 10; let u = 2; for (let i = 0; i < 80; i++) u -= (u * VT * 1e3 / R - I * Math.exp(-u)) / ((VT * 1e3) / R + I * Math.exp(-u)); const answer = I * Math.exp(-u) * 1e-6;
      return {
        given: { I, R }, unit: 'A', answer,
        ask: T(`Cermin Widlar dari transistor identik, $\\beta$ besar: acuan ${I} µA, resistor emitor ${R} kΩ di sisi keluaran, $V_t=25.85$ mV. Berapa arus keluarannya?`, `A Widlar mirror of identical transistors with large $\\beta$: reference ${I} µA, emitter resistor ${R} kΩ on the output side, $V_t=25.85$ mV. What is its output current?`),
        steps: [`$I_oR_E=V_t\\ln\\frac{I_{ref}}{I_o}$`, T(`Nggak ada bentuk tertutup sederhana. Ulangi $I_o=\\frac{V_t}{R_E}\\ln\\frac{I_{ref}}{I_o}$, atau pakai Newton: $\\ln\\frac{I_{ref}}{I_o}=${f(u)}$.`, `There is no simple closed form. Repeat $I_o=\\frac{V_t}{R_E}\\ln\\frac{I_{ref}}{I_o}$, or use Newton: $\\ln\\frac{I_{ref}}{I_o}=${f(u)}$.`), `$I_o=\\frac{25.85\\ \\text{mV}\\cdot${f(u)}}{${R}\\ \\text{k}\\Omega}=${f(answer * 1e6)}\\ \\mu\\text{A}$`],
      };
    },
  },
  {
    id: 'an-waktu-sampel', level: 'an-tahap', lesson: 'an-saklar', title: T('Berapa cepat multiplekser ini?', 'How fast is this multiplexer?'),
    make(rng) {
      const n = int(rng, 8, 18); const Rs = int(rng, 1, 40) * 50; const Ron = int(rng, 2, 40) * 10; const C = int(rng, 10, 200); const answer = 1 / ((n + 1) * log(2) * (Rs + Ron) * C * 1e-12);
      return {
        given: { n, Rs, Ron, C }, unit: 'Hz', answer,
        ask: T(`Multiplekser dengan $R_{on}=${Ron}$ Ω menghubungkan sumber ${s(Rs, 'Ω')} ke kapasitor ${C} pF. Tiap kanal harus mengendap sampai setengah LSB untuk ${n} bit. Berapa kali per detik ia bisa pindah kanal?`, `A multiplexer with $R_{on}=${Ron}$ Ω connects sources of ${s(Rs, 'Ω')} to a ${C} pF capacitor. Every channel must settle to half an LSB at ${n} bits. How many channel changes per second are possible?`),
        steps: [`$\\tau=(${Rs}+${Ron})\\cdot${C}\\ \\text{p}=${f((Rs + Ron) * C * 1e-3)}\\ \\text{ns}$`, `$t=${n + 1}\\ln2\\,\\tau=${f(1e9 / answer)}\\ \\text{ns}$`, `$\\frac1t=${f(answer / 1e6)}\\ \\text{MHz}$`],
      };
    },
  },
  {
    id: 'an-offset-total', level: 'an-tahap', lesson: 'an-opamp', title: T('Offset terburuk', 'Worst-case offset'),
    make(rng) {
      const R1 = int(rng, 1, 20); const G = int(rng, 5, 100); const Vos = int(rng, 1, 30) / 10; const IB = int(rng, 5, 200); const answer = (Vos * 1e-3) * (1 + G) + IB * 1e-9 * R1 * G * 1e3;
      return {
        given: { R1, G, Vos, IB }, unit: 'V', answer,
        ask: T(`Penguat membalik dengan $R_1=${R1}$ kΩ dan $R_2=${R1 * G}$ kΩ, masukan $+$ langsung ke ground. $V_{OS}=${Vos}$ mV dan $I_B=${IB}$ nA. Berapa besar offset keluaran terburuknya?`, `An inverting amplifier with $R_1=${R1}$ kΩ and $R_2=${R1 * G}$ kΩ, its $+$ input tied to ground. $V_{OS}=${Vos}$ mV and $I_B=${IB}$ nA. What is the worst size of its output offset?`),
        steps: [T(`$V_{OS}$ dikalikan penguatan derau $1+${G}$: ${f(Vos * (1 + G))} mV.`, `$V_{OS}$ times the noise gain $1+${G}$: ${f(Vos * (1 + G))} mV.`), T(`$I_BR_2=${f(IB * R1 * G * 1e-3)}$ mV, tanda terburuknya sama.`, `$I_BR_2=${f(IB * R1 * G * 1e-3)}$ mV, at worst with the same sign.`), `$${f(answer * 1e3)}\\ \\text{mV}$`],
      };
    },
  },
  {
    id: 'an-ambang-schmitt', level: 'an-sistem', lesson: 'an-nonlinear', title: T('Schmitt dari catu tunggal', 'A Schmitt trigger from one supply'),
    make(rng) {
      const V = pick(rng, [3.3, 5, 12]); const [Ra, Rb, Rf] = [int(rng, 5, 40), int(rng, 5, 40), int(rng, 20, 200)]; const G = 1 / Ra + 1 / Rb + 1 / Rf; const lo = V / Ra / G; const answer = (V / Ra + V / Rf) / G;
      return {
        given: { V, Ra, Rb, Rf }, unit: 'V', answer,
        ask: T(`Schmitt trigger membalik dari catu ${V} V, keluaran 0 atau ${V} V. Ke masukan $+$ tersambung ${Ra} kΩ dari catu, ${Rb} kΩ dari ground, dan ${Rf} kΩ dari keluaran. Berapa ambang **atasnya**?`, `An inverting Schmitt trigger on a ${V} V supply, output 0 or ${V} V. The $+$ input has ${Ra} kΩ to the supply, ${Rb} kΩ to ground and ${Rf} kΩ to the output. What is its **upper** threshold?`),
        steps: [T(`Ambang atas berlaku saat keluarannya ${V} V: ${Ra} kΩ dan ${Rf} kΩ sejajar ke catu.`, `The upper threshold holds while the output is ${V} V: ${Ra} kΩ and ${Rf} kΩ in parallel to the supply.`), `$V_+=${V}\\cdot\\frac{\\frac1{${Ra}}+\\frac1{${Rf}}}{\\frac1{${Ra}}+\\frac1{${Rb}}+\\frac1{${Rf}}}=${f(answer)}\\ \\text{V}$`, T(`Ambang bawahnya ${f(lo)} V.`, `The lower threshold is ${f(lo)} V.`)],
      };
    },
  },
  {
    id: 'an-astabil-asimetris', level: 'an-sistem', lesson: 'an-osilator', title: T('Multivibrator yang nggak simetris', 'A lopsided multivibrator'),
    make(rng) {
      const [Vp, Vm] = [int(rng, 5, 14), int(rng, 5, 14)]; const b = int(rng, 20, 70) / 100; const R = int(rng, 5, 100); const C = pick(rng, [1, 2.2, 4.7, 10, 22]); const up = log((Vp + b * Vm) / (Vp * (1 - b))); const down = log((Vm + b * Vp) / (Vm * (1 - b))); const answer = R * C * 1e-6 * (up + down);
      return {
        given: { Vp, Vm, b, R, C }, unit: 's', answer,
        ask: T(`Keluaran sebuah multivibrator $+${Vp}$ V atau $-${Vm}$ V, pembaginya $\\beta=${b}$, $R=${R}$ kΩ, $C=${C}$ nF. Berapa periodenya?`, `A multivibrator's output is $+${Vp}$ V or $-${Vm}$ V, its divider $\\beta=${b}$, $R=${R}$ kΩ, $C=${C}$ nF. What is its period?`),
        steps: [T(`Naik dari $-${f(b * Vm)}$ ke $${f(b * Vp)}$ V menuju ${Vp} V: $\\ln\\frac{${f(Vp + b * Vm)}}{${f(Vp * (1 - b))}}=${f(up)}$.`, `Rising from $-${f(b * Vm)}$ to $${f(b * Vp)}$ V towards ${Vp} V: $\\ln\\frac{${f(Vp + b * Vm)}}{${f(Vp * (1 - b))}}=${f(up)}$.`), T(`Turun menuju $-${Vm}$ V: $\\ln\\frac{${f(Vm + b * Vp)}}{${f(Vm * (1 - b))}}=${f(down)}$.`, `Falling towards $-${Vm}$ V: $\\ln\\frac{${f(Vm + b * Vp)}}{${f(Vm * (1 - b))}}=${f(down)}$.`), `$T=${f(R * C)}\\ \\mu\\text{s}\\cdot${f(up + down)}=${f(answer * 1e6)}\\ \\mu\\text{s}$`],
      };
    },
  },
  {
    id: 'an-suhu-mosfet', level: 'an-sistem', lesson: 'an-regulator', title: T('Suhu yang memanaskan dirinya', 'Heat that feeds itself'),
    make(rng) {
      const R0 = int(rng, 2, 40); const al = int(rng, 4, 9) / 10; const th = int(rng, 5, 50); const Ta = int(rng, 20, 60); const want = int(rng, 5, 60) / 100; const I = Math.max(1, Math.round(sqrt(want / ((al / 100) * th * R0 * 1e-3)) * 10) / 10); const cold = th * I * I * R0 * 1e-3; const loop = (al / 100) * cold; const answer = Ta + cold / (1 - loop);
      return {
        given: { R0, al, th, Ta, I }, unit: '', answer,
        ask: T(`MOSFET dialiri ${I} A tetap. $R_{on}=${R0}$ mΩ di suhu udara ${Ta} °C dan naik ${al}% (dari nilai itu) per kelvin. Hambatan panasnya ke udara ${th} K/W. Berapa suhu akhirnya, dalam °C?`, `A MOSFET carries a constant ${I} A. $R_{on}=${R0}$ mΩ at the air temperature of ${Ta} °C and rises ${al}% (of that value) per kelvin. Its thermal resistance to air is ${th} K/W. What is its final temperature, in °C?`),
        steps: [T(`Tanpa umpan balik: $${th}\\cdot${I}^2\\cdot${R0}\\ \\text{m}=${f(cold)}$ K.`, `Without feedback: $${th}\\cdot${I}^2\\cdot${R0}\\ \\text{m}=${f(cold)}$ K.`), T(`Penguatan loopnya $${f(al / 100)}\\cdot${f(cold)}=${f(loop)}$, di bawah 1, jadi stabil.`, `The loop gain is $${f(al / 100)}\\cdot${f(cold)}=${f(loop)}$, below 1, so it is stable.`), `$T=${Ta}+\\frac{${f(cold)}}{1-${f(loop)}}=${f(answer)}\\ ^\\circ\\text{C}$`],
      };
    },
  },
  {
    id: 'an-jembatan-regangan', level: 'an-sistem', lesson: 'an-papan', title: T('Dari regangan ke volt', 'From strain to volts'),
    make(rng) {
      const V = pick(rng, [2.5, 3.3, 5, 10]); const e = int(rng, 2, 30) * 100; const n = pick(rng, [1, 2, 4]); const R = int(rng, 5, 50); const RG = int(rng, 10, 100) * 10; const x = 2 * e * 1e-6; const v = n === 1 ? (V * x) / (4 + 2 * x) : (V * x * n) / 4; const G = 1 + (2 * R * 1e3) / RG; const answer = v * G;
      return {
        given: { V, e, n, R, RG }, unit: 'V', answer,
        ask: T(`Jembatan strain gauge (faktor gauge 2) dengan catu ${V} V dan ${n} gauge aktif${n === 2 ? ' di satu cabang (satu memanjang, satu memendek)' : ''}, regangan ${e} µε. Penguat instrumentasinya punya $R=${R}$ kΩ dan $R_G=${RG}$ Ω. Berapa keluarannya?`, `A strain gauge bridge (gauge factor 2) with a ${V} V supply and ${n} active gauge${n > 1 ? 's' : ''}${n === 2 ? ' in one branch (one stretched, one compressed)' : ''}, strain ${e} µε. The instrumentation amplifier has $R=${R}$ kΩ and $R_G=${RG}$ Ω. What is its output?`),
        steps: [`$\\frac{\\Delta R}R=2\\cdot${e}\\ \\mu=${f(x)}$`, n === 1 ? `$v=${V}\\cdot\\frac{x}{4+2x}=${f(v * 1e3)}\\ \\text{mV}$` : `$v=${V}\\cdot\\frac{${n}x}4=${f(v * 1e3)}\\ \\text{mV}$`, `$\\left(1+\\frac{2\\cdot${R}\\ \\text{k}}{${RG}}\\right)\\cdot${f(v * 1e3)}\\ \\text{mV}=${f(answer)}\\ \\text{V}$`],
      };
    },
  },
];
