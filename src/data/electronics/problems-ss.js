// Practice problems of the solid-state circuit lessons, one per lesson; format in ../signals/problems.js.
// tests/solid.js works out every answer another way. V_t = 25.85 mV.
import { formatSI } from '../../lib/si.js';

const { PI, exp, log, log10, sqrt, tan } = Math;
const VT = 0.02585;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const s = (x, u) => formatSI(x, u, 4);
const T = (id, en = id) => ({ id, en });
const par = (a, b) => (a * b) / (a + b);

export const SOLID_PROBLEMS = [
  {
    id: 'ss-arus-ekv', level: 'ss-inti', lesson: 'ss-model', title: T('Arus untuk sebuah GBW', 'The current for a GBW'),
    make(rng) {
      const G = pick(rng, [0.1, 0.5, 1, 5, 10, 20, 50, 100]); const C = int(rng, 1, 20); const n = pick(rng, [1.2, 1.25, 1.3, 1.4, 1.5]); const IC = pick(rng, [0.1, 0.3, 0.5, 1, 2, 5, 10, 25]); const gm = 2 * PI * G * 1e6 * C * 1e-12; const rate = (1 - exp(-sqrt(IC))) / sqrt(IC) / (n * VT); const answer = gm / rate;
      return {
        given: { G, C, n, IC }, unit: 'A', answer,
        ask: T(`Penguat satu tahap harus punya GBW ${G} MHz dengan beban ${C} pF. Transistornya bekerja di koefisien inversi $IC=${IC}$, dengan $n=${n}$. Berapa arusnya?`, `A single-stage amplifier needs a GBW of ${G} MHz with a load of ${C} pF. Its transistor works at an inversion coefficient $IC=${IC}$, with $n=${n}$. What is its current?`),
        steps: [`$g_m=2\\pi\\cdot${G}\\ \\text{M}\\cdot${C}\\ \\text{p}=${f(gm * 1e3)}\\ \\text{mS}$`, `$\\frac{g_m}{I}=\\frac{1}{${n}\\cdot0.02585}\\cdot\\frac{1-e^{-\\sqrt{${IC}}}}{\\sqrt{${IC}}}=${f(rate)}\\ \\text{/V}$`, `$I=${f(answer * 1e6)}\\ \\mu\\text{A}$`],
      };
    },
  },
  {
    id: 'ss-hambatan-degenerasi', level: 'ss-inti', lesson: 'ss-kaskode', title: T('Hambatan keluaran sumber arus', 'Output resistance of a current source'),
    make(rng) {
      const I = pick(rng, [0.1, 0.2, 0.5, 1, 2]); const b = int(rng, 8, 30) * 10; const VA = int(rng, 4, 12) * 10; const V = pick(rng, [0.1, 0.25, 0.5, 1, 2]); const R = Number((V / I).toPrecision(2)); const gm = I / VT; const ro = VA / I; const rp = b / gm; const e = par(R, rp); const answer = (ro + (1 + gm * ro) * e) * 1e3;
      return {
        given: { I, b, VA, R }, unit: 'Ω', answer,
        ask: T(`Sumber arus BJT ${I} mA dengan $\\beta=${b}$, $V_A=${VA}$ V, dan resistor emitor ${R} kΩ. Basisnya di tegangan tetap. Berapa hambatan keluarannya?`, `A ${I} mA BJT current source has $\\beta=${b}$, $V_A=${VA}$ V and an emitter resistor of ${R} kΩ. Its base is at a fixed voltage. What is its output resistance?`),
        steps: [`$g_m=${f(gm)}\\ \\text{mS},\\quad r_o=${f(ro)}\\ \\text{k}\\Omega,\\quad r_\\pi=${f(rp)}\\ \\text{k}\\Omega$`, `$${R}\\parallel${f(rp)}=${f(e)}\\ \\text{k}\\Omega$`, `$R_{out}=r_o+(1+g_mr_o)\\cdot${f(e)}\\ \\text{k}\\Omega=${f(answer / 1e6)}\\ \\text{M}\\Omega$`],
      };
    },
  },
  {
    id: 'ss-taksiran-pita', level: 'ss-inti', lesson: 'ss-oct', title: T('Lebar pita dari penjumlahan', 'Bandwidth by addition'),
    make(rng) {
      const I = pick(rng, [0.5, 1, 2, 4]); const b = int(rng, 8, 25) * 10; const Rs = pick(rng, [0.2, 0.5, 1, 2, 5]); const Cp = int(rng, 8, 60); const Cm = int(rng, 5, 40) / 10; const RL = Number((pick(rng, [1, 2, 3, 4]) / I).toPrecision(2)); const CL = int(rng, 1, 20); const gm = I / VT; const rp = b / gm; const R0 = par(Rs, rp); const Rm = R0 + RL + gm * R0 * RL; const tau = [R0 * Cp, Rm * Cm, RL * CL]; const sum = tau[0] + tau[1] + tau[2]; const answer = 1e9 / (2 * PI * sum);
      return {
        given: { I, b, Rs, Cp, Cm, RL, CL }, unit: 'Hz', answer,
        ask: T(`Emitor bersama ${I} mA, $\\beta=${b}$: sumber ${Rs} kΩ, $C_\\pi=${Cp}$ pF, $C_\\mu=${Cm}$ pF, $R_L=${RL}$ kΩ, $C_L=${CL}$ pF. Taksir lebar pitanya dengan konstanta waktu rangkaian terbuka.`, `A common emitter at ${I} mA, $\\beta=${b}$: source ${Rs} kΩ, $C_\\pi=${Cp}$ pF, $C_\\mu=${Cm}$ pF, $R_L=${RL}$ kΩ, $C_L=${CL}$ pF. Estimate its bandwidth with open-circuit time constants.`),
        steps: [`$R_\\pi=${Rs}\\parallel${f(rp)}=${f(R0)}\\ \\text{k}\\Omega,\\quad R_\\pi C_\\pi=${f(tau[0])}\\ \\text{ns}$`, `$R_\\mu=R_\\pi+R_L+g_mR_\\pi R_L=${f(Rm)}\\ \\text{k}\\Omega,\\quad R_\\mu C_\\mu=${f(tau[1])}\\ \\text{ns}$`, `$R_LC_L=${f(tau[2])}\\ \\text{ns}$`, `$f\\approx\\frac{1}{2\\pi\\cdot${f(sum)}\\ \\text{ns}}=${f(answer / 1e6)}\\ \\text{MHz}$`],
      };
    },
  },
  {
    id: 'ss-mikrofarad', level: 'ss-inti', lesson: 'ss-sct', title: T('Mikrofarad paling hemat', 'The fewest microfarads'),
    make(rng) {
      const R = [int(rng, 5, 60) * 10, int(rng, 8, 90), int(rng, 10, 200) * 100]; const fL = pick(rng, [10, 20, 50, 100, 200]); const sum = R.reduce((a, r) => a + 1 / sqrt(r), 0); const answer = (sum * sum) / (2 * PI * fL);
      return {
        given: { R, fL }, unit: 'F', answer,
        ask: T(`Tiga kapasitor kopling melihat hambatan (yang lain dihubung singkat) ${R.map((r) => `${r} Ω`).join(', ')}. Frekuensi potong bawahnya harus ${fL} Hz. Berapa jumlah kapasitansi **terkecil**?`, `Three coupling capacitors see resistances (with the others shorted) of ${R.map((r) => `${r} Ω`).join(', ')}. The lower cut-off must be ${fL} Hz. What is the **smallest** total capacitance?`),
        steps: [`$\\sum\\frac1{\\sqrt{R_i}}=${f(sum)}$`, `$C=\\frac{${f(sum)}^2}{2\\pi\\cdot${fL}}=${f(answer * 1e6)}\\ \\mu\\text{F}$`, T(`Bagiannya sebanding $\\frac1{\\sqrt{R_i}}$: ${R.map((r) => f((answer * 1e6) / sqrt(r) / sum, 3)).join(', ')} µF.`, `Shared in proportion to $\\frac1{\\sqrt{R_i}}$: ${R.map((r) => f((answer * 1e6) / sqrt(r) / sum, 3)).join(', ')} µF.`)],
      };
    },
  },
  {
    id: 'ss-arus-ptat', level: 'ss-opamp', lesson: 'ss-bias', title: T('Bias sendiri saat panas', 'Self-bias when hot'),
    make(rng) {
      const n = pick(rng, [4, 6, 8, 10, 16, 24]); const R = int(rng, 4, 60) * 100; const tc = int(rng, -10, 30) * 100; const C = pick(rng, [-40, 0, 50, 85, 100, 125]); const Tk = C + 273; const v = 0.02585 * (Tk / 300) * log(n); const Rt = R * (1 + tc * 1e-6 * (Tk - 300)); const answer = v / Rt;
      return {
        given: { n, R, tc, Tk }, unit: 'A', answer,
        ask: T(`Rangkaian bias sendiri: luas emitor 1 dan ${n}, $R=${R}$ Ω di 300 K dengan koefisien suhu ${tc} ppm/K. Berapa arusnya di ${Tk} K?`, `A self-biased circuit: emitter areas 1 and ${n}, $R=${R}$ Ω at 300 K with a temperature coefficient of ${tc} ppm/K. What is its current at ${Tk} K?`),
        steps: [`$\\Delta V_{BE}=25.85\\cdot\\frac{${Tk}}{300}\\cdot\\ln${n}=${f(v * 1e3)}\\ \\text{mV}$`, `$R=${f(Rt)}\\ \\Omega$`, `$I=${f(answer * 1e6)}\\ \\mu\\text{A}$`],
      };
    },
  },
  {
    id: 'ss-ayunan-cepat', level: 'ss-opamp', lesson: 'ss-741', title: T('Ayunan terbesar tanpa slewing', 'The largest swing without slewing'),
    make(rng) {
      const It = pick(rng, [10, 20, 50, 100, 200]); const RE = pick(rng, [0, 0.5, 1, 2, 4]); const fu = pick(rng, [1, 2, 3, 5, 10]); const q = pick(rng, [5, 10, 20, 50]); const gm = It / 2 / 25.85; const R = Number(((RE / gm) * 1e3).toPrecision(2)); const Gm = gm / (1 + (gm * R) / 1e3); const C = Gm / (2 * PI * fu) * 1e3; const SR = It / C; const answer = (It / Gm) * q * 1e-3;
      return {
        given: { It, R, fu, q }, unit: 'V', answer,
        ask: T(`Op-amp dengan pasangan masukan BJT, arus ekor ${It} µA${R ? `, dan ${R} Ω di tiap emitor` : ''}. $C_c$ dipilih supaya $f_u=${fu}$ MHz. Berapa amplitudo keluaran sinus terbesar di ${f((fu * 1e3) / q)} kHz sebelum slewing?`, `An op-amp with a BJT input pair and a tail current of ${It} µA${R ? `, and ${R} Ω in each emitter` : ''}. $C_c$ is chosen for $f_u=${fu}$ MHz. What is the largest sine amplitude at the output at ${f((fu * 1e3) / q)} kHz before slewing?`),
        steps: [`$g_m=\\frac{${It / 2}\\ \\mu\\text{A}}{25.85\\ \\text{mV}}=${f(gm)}\\ \\text{mS},\\quad G_m=${f(Gm)}\\ \\text{mS}$`, `$C_c=\\frac{G_m}{\\omega_u}=${f(C)}\\ \\text{pF},\\quad SR=${f(SR)}\\ \\text{V}/\\mu\\text{s}$`, `$A=\\frac{SR}{\\omega}=${f(answer)}\\ \\text{V}$`],
      };
    },
  },
  {
    id: 'ss-tahap-dua', level: 'ss-opamp', lesson: 'ss-kompensasi', title: T('Tahap kedua yang cukup kuat', 'A second stage that is strong enough'),
    make(rng) {
      const Cc = pick(rng, [0.5, 1, 1.5, 2, 3]); const CL = Number((Cc * pick(rng, [1, 1.5, 2, 3, 4])).toFixed(2)); const fu = pick(rng, [5, 10, 20, 50, 100, 200]); const PM = int(rng, 45, 72); const c = CL / Cc; const t = tan(((90 - PM) * PI) / 180); const b = 1 + 1 / c; const r = (b + sqrt(b * b + (4 * t * t) / c)) / (2 * t); const answer = r * 2 * PI * fu * CL * 1e-3;
      return {
        given: { Cc, CL, fu, PM }, unit: '', answer,
        ask: T(`Op-amp dua tahap: $C_c=${Cc}$ pF, $C_L=${CL}$ pF, $f_u=${fu}$ MHz, **tanpa** resistor penghapus zero. Berapa $g_{m2}$ dalam mS supaya margin fasenya ${PM}°? Pakai $p_2=\\frac{g_{m2}}{C_L}$, $z=\\frac{g_{m2}}{C_c}$.`, `A two-stage op-amp: $C_c=${Cc}$ pF, $C_L=${CL}$ pF, $f_u=${fu}$ MHz, with **no** resistor to remove the zero. Which $g_{m2}$ in mS gives a phase margin of ${PM}°? Use $p_2=\\frac{g_{m2}}{C_L}$, $z=\\frac{g_{m2}}{C_c}$.`),
        steps: [`$r=\\frac{p_2}{\\omega_u}:\\quad \\arctan\\frac1r+\\arctan\\frac{1}{${f(c)}r}=${90 - PM}^\\circ$`, `$${f(t)}\\left(r^2-\\frac1{${f(c)}}\\right)=${f(b)}\\,r\\ \\Rightarrow\\ r=${f(r)}$`, `$g_{m2}=r\\,\\omega_uC_L=${f(answer)}\\ \\text{mS}$`],
      };
    },
  },
  {
    id: 'ss-resistor-tia', level: 'ss-opamp', lesson: 'ss-tia', title: T('Resistor terbesar yang masih cukup cepat', 'The largest resistor that is still fast enough'),
    make(rng) {
      const B = pick(rng, [0.5, 1, 2, 5, 10, 20]); const CT = int(rng, 2, 30); const fu = B * pick(rng, [20, 50, 100, 200]); const answer = (fu * 1e6) / (2 * PI * CT * 1e-12 * (B * 1e6) ** 2); const CF = (Math.SQRT2 / (2 * PI * B * 1e6) - 1 / (2 * PI * fu * 1e6)) / answer;
      return {
        given: { B, CT, fu }, unit: 'Ω', answer,
        ask: T(`Penguat transimpedansi dengan op-amp $f_u$ = ${s(fu * 1e6, 'Hz')} dan kapasitansi masukan total ${CT} pF harus punya pita ${B} MHz dengan respons paling datar. Berapa $R_F$ terbesar?`, `A transimpedance amplifier with an op-amp of $f_u$ = ${s(fu * 1e6, 'Hz')} and a total input capacitance of ${CT} pF must have a bandwidth of ${B} MHz with the flattest response. What is the largest $R_F$?`),
        steps: [T('Untuk $Q=\\frac1{\\sqrt2}$ pitanya sama dengan $f_0=\\sqrt{\\frac{f_u}{2\\pi R_FC_T}}$.', 'For $Q=\\frac1{\\sqrt2}$ the bandwidth equals $f_0=\\sqrt{\\frac{f_u}{2\\pi R_FC_T}}$.'), `$R_F=\\frac{f_u}{2\\pi C_Tf_0^2}=${f(answer / 1e3)}\\ \\text{k}\\Omega$`, `$C_F=\\frac{1}{R_F}\\left(\\frac{\\sqrt2}{\\omega_0}-\\frac1{\\omega_u}\\right)=${f(CF * 1e15)}\\ \\text{fF}$`],
      };
    },
  },
  {
    id: 'ss-sisa-kelas-ab', level: 'ss-khusus', lesson: 'ss-translinear', title: T('Transistor yang hampir mati', 'The transistor that is almost off'),
    make(rng) {
      const Id = pick(rng, [50, 100, 200, 500, 1000]); const n = int(rng, 2, 10); const Q = Id * n; const L = Number((Q * int(rng, 5, 200) / 10).toPrecision(3)); const IN = L / 2 + sqrt((L * L) / 4 + Q * Q); const answer = (Q * Q / IN) * 1e-6;
      return {
        given: { Id, n, L }, unit: 'A', answer,
        ask: T(`Tahap keluaran kelas AB dibias dua dioda berarus ${Id} µA. Transistor keluarannya ${n} kali lebih luas dari dioda itu. Beban menarik ${s(L * 1e-6, 'A')} dari transistor atas. Berapa arus transistor **bawah**?`, `A class AB output stage is biased by two diodes carrying ${Id} µA. Its output transistors have ${n} times the area of those diodes. The load draws ${s(L * 1e-6, 'A')} from the upper transistor. What is the current of the **lower** transistor?`),
        steps: [`$I_NI_P=(${n}\\cdot${Id}\\ \\mu\\text{A})^2,\\quad I_N-I_P=${f(L)}\\ \\mu\\text{A}$`, `$I_N=\\frac{I_L}2+\\sqrt{\\frac{I_L^2}4+I_Q^2}=${f(IN)}\\ \\mu\\text{A}$`, `$I_P=\\frac{I_Q^2}{I_N}=${f(answer * 1e6)}\\ \\mu\\text{A}$`],
      };
    },
  },
  {
    id: 'ss-rasio-brokaw', level: 'ss-khusus', lesson: 'ss-bandgap', title: T('Rasio resistor sel Brokaw', 'The resistor ratio of a Brokaw cell'),
    make(rng) {
      const VB = int(rng, 58, 74) / 100; const e = int(rng, 20, 35) / 10; const n = pick(rng, [4, 6, 8, 10, 16, 24]); const Vref = 1.205 + e * VT; const K = (Vref - VB) / VT; const answer = K / 2 / log(n);
      return {
        given: { VB, e, n }, unit: '', answer,
        ask: T(`Sel Brokaw di 300 K: $V_{BE1}=${VB}$ V, $V_{G0}=1.205$ V, $\\eta-x=${e}$, luas emitor 1 dan ${n}. Berapa $\\frac{R_2}{R_1}$ supaya $V_{ref}$ datar di 300 K?`, `A Brokaw cell at 300 K: $V_{BE1}=${VB}$ V, $V_{G0}=1.205$ V, $\\eta-x=${e}$, emitter areas 1 and ${n}. Which $\\frac{R_2}{R_1}$ makes $V_{ref}$ flat at 300 K?`),
        steps: [`$V_{ref}=1.205+${e}\\cdot0.02585=${f(Vref)}\\ \\text{V}$`, `$K=\\frac{${f(Vref)}-${VB}}{0.02585}=${f(K)}$`, `$\\frac{R_2}{R_1}=\\frac{K}{2\\ln${n}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'ss-waktu-simpan', level: 'ss-khusus', lesson: 'ss-muatan', title: T('Berapa lama ia menolak mati', 'How long it refuses to switch off'),
    make(rng) {
      const tau = int(rng, 5, 100) * 10; const b = int(rng, 3, 15) * 10; const IC = int(rng, 5, 50); const m = int(rng, 15, 80) / 10; const B1 = Number(((m * IC) / b).toPrecision(2)); const B2 = Number((B1 * pick(rng, [0, 0.5, 1, 2, 3])).toPrecision(3)); const answer = tau * 1e-9 * log((B1 + B2) / (IC / b + B2));
      return {
        given: { tau, b, IC, B1, B2 }, unit: 's', answer,
        ask: T(`BJT dengan $\\tau=${tau}$ ns, $\\beta=${b}$ jenuh di ${IC} mA dengan arus basis ${B1} mA. ${B2 ? `Lalu basisnya ditarik $-${B2}$ mA.` : 'Lalu basisnya dilepas.'} Berapa waktu simpannya?`, `A BJT with $\\tau=${tau}$ ns, $\\beta=${b}$ is saturated at ${IC} mA with a base current of ${B1} mA. ${B2 ? `Then its base is pulled with $-${B2}$ mA.` : 'Then its base is left open.'} What is the storage time?`),
        steps: [`$\\frac{I_{C,sat}}\\beta=${f(IC / b)}\\ \\text{mA}$`, `$t_s=${tau}\\ln\\frac{${f(B1 + B2)}}{${f(IC / b + B2)}}=${f(answer * 1e9)}\\ \\text{ns}$`],
      };
    },
  },
  {
    id: 'ss-angka-derau', level: 'ss-khusus', lesson: 'ss-derau', title: T('Arus yang salah, berapa ruginya?', 'The wrong current: what does it cost?'),
    make(rng) {
      const b = int(rng, 4, 40) * 25; const R = pick(rng, [50, 200, 600, 1000, 2000, 5000, 10000]); const best = (VT * sqrt(b)) / R; const I = Number((best * 1e6 * pick(rng, [0.1, 0.2, 0.5, 2, 5, 10])).toPrecision(2)); const m = (best * 1e6) / I; const F = 1 + (m + 1 / m) / (2 * sqrt(b)); const answer = 10 * log10(F);
      return {
        given: { b, R, I }, unit: 'dB', answer,
        ask: T(`Penguat BJT ($\\beta=${b}$, hambatan basis diabaikan) dengan sumber ${s(R, 'Ω')} bekerja di ${s(I * 1e-6, 'A')}. Berapa angka deraunya dalam dB?`, `A BJT amplifier ($\\beta=${b}$, base resistance ignored) with a ${s(R, 'Ω')} source runs at ${s(I * 1e-6, 'A')}. What is its noise figure in dB?`),
        steps: [`$I_{opt}=\\frac{V_t\\sqrt\\beta}{R_s}=${f(best * 1e6)}\\ \\mu\\text{A}$`, `$F=1+\\frac{1}{2\\sqrt\\beta}\\left(\\frac{I_{opt}}{I}+\\frac{I}{I_{opt}}\\right)=${f(F)}$`, `$${f(answer)}\\ \\text{dB}$`],
      };
    },
  },
];
