// Practice problems with random numbers on semiconductor devices, one per lesson; format in ../signals/problems.js.
// tests/devices.js works out every answer another way.
import { formatSI } from '../../lib/si.js';

const { PI, exp, floor, log, log10, sqrt } = Math;
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const s = (x, u) => formatSI(x, u, 4);
const T = (id, en = id) => ({ id, en });
/** A power of ten in LaTeX: 3e16 → 3\cdot10^{16}. */
const e = (x) => { let k = floor(log10(x) + 1e-9); let m = Number((x / 10 ** k).toPrecision(4)); if (m >= 10) { m /= 10; k += 1; } return m === 1 ? `10^{${k}}` : `${m}\\cdot10^{${k}}`; };

const [VT, Q, NI, EPS, OX] = [0.02585, 1.602e-19, 1e10, 1.036e-12, 3.453e-13];
const USE = '$V_t=25.85$ mV, $n_i=10^{10}$ cm⁻³';
const SI = '$\\epsilon_s=1.036$ pF/cm';

export const DEVICE_PROBLEMS = [
  {
    id: 'dv-campuran', level: 'dv-fisika', lesson: 'dv-doping', title: T('Doping campuran di suhu tinggi', 'Mixed doping when hot'),
    make(rng) {
      const Na = int(rng, 1, 9); const N = int(rng, 1, 12); const Nd = Na + N; const ni = int(rng, 3, 30) / 10 * N; const answer = N / 2 + sqrt((N * N) / 4 + ni * ni);
      return {
        given: { Na, Nd, ni }, unit: '', answer,
        ask: T(`Silikon panas punya $n_i=${e(ni * 1e15)}$ cm⁻³. Dopingnya $N_d=${e(Nd * 1e15)}$ dan $N_a=${e(Na * 1e15)}$ cm⁻³, semuanya terionisasi. Berapa konsentrasi elektronnya, dalam $10^{15}$ cm⁻³?`, `Hot silicon has $n_i=${e(ni * 1e15)}$ cm⁻³. Its doping is $N_d=${e(Nd * 1e15)}$ and $N_a=${e(Na * 1e15)}$ cm⁻³, all ionised. What is the electron concentration, in units of $10^{15}$ cm⁻³?`),
        steps: [T(`Netral: $n-p=N_d-N_a=${N}$ (dalam $10^{15}$), dan $np=n_i^2$.`, `Neutral: $n-p=N_d-N_a=${N}$ (in $10^{15}$), and $np=n_i^2$.`), `$n=\\frac{${N}}2+\\sqrt{\\frac{${N}^2}4+${f(ni)}^2}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'dv-batang', level: 'dv-fisika', lesson: 'dv-gerak', title: T('Arus difusi di dalam batang', 'Diffusion current inside a bar'),
    make(rng) {
      const mu = int(rng, 20, 45) * 10; const tau = pick(rng, [0.5, 1, 2, 5, 10]); const P = int(rng, 1, 9); const D = mu * VT; const L = sqrt(D * tau * 1e-6); const x = Number((L * 1e4 * int(rng, 5, 20) / 10).toPrecision(2)); const J0 = (Q * D * P * 1e14) / L; const answer = J0 * exp(-x / (L * 1e4)) * 1e3;
      return {
        given: { mu, tau, P, x }, unit: '', answer,
        ask: T(`Cahaya menjaga $\\Delta p=${e(P * 1e14)}$ cm⁻³ di ujung batang tipe n yang sangat panjang. $\\mu_p=${mu}$ cm²/Vs, $\\tau=${tau}$ µs, $V_t=25.85$ mV. Berapa rapat arus difusi hole di kedalaman ${x} µm, dalam mA/cm²?`, `Light holds $\\Delta p=${e(P * 1e14)}$ cm⁻³ at the end of a very long n-type bar. $\\mu_p=${mu}$ cm²/Vs, $\\tau=${tau}$ µs, $V_t=25.85$ mV. What is the hole diffusion current density at a depth of ${x} µm, in mA/cm²?`),
        steps: [`$D=\\mu V_t=${f(D)}\\ \\text{cm}^2/\\text{s},\\quad L=\\sqrt{D\\tau}=${f(L * 1e4)}\\ \\mu\\text{m}$`, `$J(0)=\\frac{qD\\Delta p}{L}=${f(J0 * 1e3)}\\ \\text{mA/cm}^2$`, `$J=${f(J0 * 1e3)}\\cdot e^{-${x}/${f(L * 1e4)}}=${f(answer)}\\ \\text{mA/cm}^2$`],
      };
    },
  },
  {
    id: 'dv-potensial', level: 'dv-fisika', lesson: 'dv-lima', title: T('Tegangan bawaan dan medannya', 'Built-in voltage and its field'),
    make(rng) {
      const [a, b] = [int(rng, 1, 9), int(rng, 1, 9)]; const [Na, Nd] = [a * 10 ** int(rng, 15, 18), b * 10 ** int(rng, 15, 19)]; const answer = VT * log((Na / NI) * (Nd / NI));
      return {
        given: { Na, Nd }, unit: 'V', answer,
        ask: T(`Silikon dalam kesetimbangan punya daerah p dengan $N_a=${e(Na)}$ dan daerah n dengan $N_d=${e(Nd)}$ cm⁻³. ${USE}. Berapa volt potensial daerah n di atas daerah p?`, `Silicon in equilibrium has a p region with $N_a=${e(Na)}$ and an n region with $N_d=${e(Nd)}$ cm⁻³. ${USE}. How many volts is the n region's potential above the p region's?`),
        steps: [T(`Elektron: $${e(Nd)}$ di sisi n, $\\frac{10^{20}}{${e(Na)}}=${e(1e20 / Na)}$ di sisi p.`, `Electrons: $${e(Nd)}$ on the n side, $\\frac{10^{20}}{${e(Na)}}=${e(1e20 / Na)}$ on the p side.`), `$V_t\\ln\\frac{${e(Nd)}}{${e(1e20 / Na)}}=${f(answer)}\\ \\text{V}$`],
      };
    },
  },
  {
    id: 'dv-lebar', level: 'dv-fisika', lesson: 'dv-sambungan', title: T('Lebar deplesi', 'The depletion width'),
    make(rng) {
      const [Na, Nd] = [int(rng, 1, 9) * pick(rng, [1e16, 1e17]), int(rng, 1, 9) * pick(rng, [1e15, 1e16])]; const VR = int(rng, 0, 12); const phi = VT * log((Na / NI) * (Nd / NI)); const answer = sqrt(((2 * EPS * (phi + VR)) / Q) * (1 / Na + 1 / Nd)) * 1e4;
      return {
        given: { Na, Nd, VR }, unit: '', answer,
        ask: T(`Sambungan tajam: $N_a=${e(Na)}$, $N_d=${e(Nd)}$ cm⁻³, tegangan mundur ${VR} V. ${USE}, ${SI}. Berapa lebar deplesinya, dalam µm?`, `An abrupt junction: $N_a=${e(Na)}$, $N_d=${e(Nd)}$ cm⁻³, ${VR} V of reverse voltage. ${USE}, ${SI}. What is its depletion width, in µm?`),
        steps: [`$\\phi_B=${f(phi)}\\ \\text{V},\\quad\\phi_B+V_R=${f(phi + VR)}\\ \\text{V}$`, `$W=\\sqrt{\\frac{2\\epsilon_s(\\phi_B+V_R)}{q}\\left(\\frac1{N_a}+\\frac1{N_d}\\right)}=${f(answer)}\\ \\mu\\text{m}$`],
      };
    },
  },
  {
    id: 'dv-arus-dioda', level: 'dv-fisika', lesson: 'dv-dioda', title: T('Tegangan dari doping', 'A voltage from the doping'),
    make(rng) {
      const [Na, Nd] = [int(rng, 1, 9) * 1e17, int(rng, 2, 9) * 1e16]; const [Wp, Wn] = [int(rng, 4, 20) / 10, int(rng, 4, 20) / 10]; const [Dn, Dp] = [int(rng, 12, 25), int(rng, 4, 10)]; const A = int(rng, 1, 20) * 100; const Is = Q * 1e20 * A * 1e-8 * (Dn / (Na * Wp * 1e-4) + Dp / (Nd * Wn * 1e-4)); const I = int(rng, 1, 50) * 1e-6; const answer = VT * log(1 + I / Is);
      return {
        given: { Na, Nd, Wp, Wn, Dn, Dp, A, I }, unit: 'V', answer,
        ask: T(`Dioda pendek: $N_a=${e(Na)}$, $N_d=${e(Nd)}$ cm⁻³, $W_p=${Wp}$, $W_n=${Wn}$ µm, $D_n=${Dn}$, $D_p=${Dp}$ cm²/s, luas ${A} µm². ${USE}. Berapa tegangannya di arus ${s(I, 'A')}?`, `A short diode: $N_a=${e(Na)}$, $N_d=${e(Nd)}$ cm⁻³, $W_p=${Wp}$, $W_n=${Wn}$ µm, $D_n=${Dn}$, $D_p=${Dp}$ cm²/s, area ${A} µm². ${USE}. What is its voltage at ${s(I, 'A')}?`),
        steps: [`$I_s=qn_i^2A\\left(\\frac{D_n}{N_aW_p}+\\frac{D_p}{N_dW_n}\\right)=${e(Is)}\\ \\text{A}$`, `$V=V_t\\ln\\left(1+\\frac{I}{I_s}\\right)=${f(answer)}\\ \\text{V}$`],
      };
    },
  },
  {
    id: 'dv-beta', level: 'dv-piranti', lesson: 'dv-bjt', title: T('Dua kebocoran di basis', 'Two leaks in the base'),
    make(rng) {
      const NE = int(rng, 5, 30) * 1e18; const NB = int(rng, 1, 9) * 1e17; const [WE, WB] = [int(rng, 10, 40) / 100, int(rng, 8, 30) / 100]; const [Dn, Dp] = [int(rng, 12, 25), int(rng, 2, 5)]; const tau = int(rng, 1, 30); const inject = (Dp * NB * WB) / (Dn * NE * WE); const transit = (WB * WB * 1e-8) / (2 * Dn); const answer = 1 / (inject + transit / (tau * 1e-9));
      return {
        given: { NE, NB, WE, WB, Dn, Dp, tau }, unit: '', answer,
        ask: T(`BJT npn: $N_E=${e(NE)}$, $N_B=${e(NB)}$ cm⁻³, $W_E=${WE}$, $W_B=${WB}$ µm, $D_n=${Dn}$, $D_p=${Dp}$ cm²/s. Umur elektron di basis ${tau} ns. Berapa $\\beta$, dengan injeksi balik dan rekombinasi?`, `An npn BJT: $N_E=${e(NE)}$, $N_B=${e(NB)}$ cm⁻³, $W_E=${WE}$, $W_B=${WB}$ µm, $D_n=${Dn}$, $D_p=${Dp}$ cm²/s. Electrons live ${tau} ns in the base. What is $\\beta$, with back injection and recombination?`),
        steps: [T(`Injeksi balik: $\\frac{D_pN_BW_B}{D_nN_EW_E}=${f(inject)}$.`, `Back injection: $\\frac{D_pN_BW_B}{D_nN_EW_E}=${f(inject)}$.`), T(`Rekombinasi: $\\frac{W_B^2}{2D_n\\tau}=\\frac{${f(transit * 1e12)}\\ \\text{ps}}{${tau}\\ \\text{ns}}=${f(transit / (tau * 1e-9))}$.`, `Recombination: $\\frac{W_B^2}{2D_n\\tau}=\\frac{${f(transit * 1e12)}\\ \\text{ps}}{${tau}\\ \\text{ns}}=${f(transit / (tau * 1e-9))}$.`), `$\\beta=\\frac1{${f(inject)}+${f(transit / (tau * 1e-9))}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'dv-sel-surya', level: 'dv-piranti', lesson: 'dv-surya', title: T('Daya maksimum sel surya', 'Maximum power of a solar cell'),
    make(rng) {
      const JL = int(rng, 20, 44); const J0 = int(rng, 1, 9) * 10 ** -int(rng, 11, 14); const C = log((JL * 1e-3) / J0 + 1) + 1; let u = C - log(C); for (let i = 0; i < 60; i++) u = C - log(u); const V = VT * (u - 1); const J = JL - J0 * 1e3 * (exp(u - 1) - 1); const answer = V * J;
      return {
        given: { JL, J0 }, unit: '', answer,
        ask: T(`Sel surya ideal punya $J_L=${JL}$ mA/cm² dan $J_0=${e(J0)}$ A/cm², $V_t=25.85$ mV. Berapa daya terbesarnya, dalam mW/cm²?`, `An ideal solar cell has $J_L=${JL}$ mA/cm² and $J_0=${e(J0)}$ A/cm², $V_t=25.85$ mV. What is its largest power, in mW/cm²?`),
        steps: [T(`$\\frac{d(JV)}{dV}=0$ memberi $(1+v)e^v=1+\\frac{J_L}{J_0}$ dengan $v=\\frac V{V_t}$.`, `$\\frac{d(JV)}{dV}=0$ gives $(1+v)e^v=1+\\frac{J_L}{J_0}$ with $v=\\frac V{V_t}$.`), T(`Ulangi $v=${f(C - 1)}-\\ln(1+v)$ sampai diam: $v=${f(u - 1)}$, jadi $V=${f(V)}$ V.`, `Repeat $v=${f(C - 1)}-\\ln(1+v)$ until it settles: $v=${f(u - 1)}$, so $V=${f(V)}$ V.`), `$J=${f(J)}\\ \\text{mA/cm}^2,\\quad P=${f(answer)}\\ \\text{mW/cm}^2$`],
      };
    },
  },
  {
    id: 'dv-vt', level: 'dv-piranti', lesson: 'dv-moscap', title: T('Tegangan ambang', 'Threshold voltage'),
    make(rng) {
      const Na = int(rng, 10, 90) * 1e16; const t = int(rng, 3, 12); const VSB = int(rng, 0, 4) / 2; const phi = VT * log(Na / NI); const Cox = OX / (t * 1e-7); const QB = sqrt(2 * Q * EPS * Na * (2 * phi + VSB)); const answer = -0.55 + phi + QB / Cox;
      return {
        given: { Na, t, VSB }, unit: 'V', answer,
        ask: T(`NMOS dengan gerbang $n^+$ (0.55 V di atas silikon murni), $N_a=${e(Na)}$ cm⁻³, oksida ${t} nm, $V_{SB}=${VSB}$ V. ${USE}, ${SI}, $\\epsilon_{ox}=0.3453$ pF/cm. Berapa $V_T$ terhadap source?`, `An NMOS with an $n^+$ gate (0.55 V above pure silicon), $N_a=${e(Na)}$ cm⁻³, ${t} nm of oxide, $V_{SB}=${VSB}$ V. ${USE}, ${SI}, $\\epsilon_{ox}=0.3453$ pF/cm. What is $V_T$ relative to the source?`),
        steps: [`$\\phi_F=${f(phi)}\\ \\text{V},\\quad V_{FB}=-0.55-${f(phi)}=${f(-0.55 - phi)}\\ \\text{V}$`, `$C_{ox}=${f(Cox * 1e9)}\\ \\text{nF/cm}^2,\\quad Q_B=\\sqrt{2q\\epsilon_sN_a(2\\phi_F+V_{SB})}=${f(QB * 1e9)}\\ \\text{nC/cm}^2$`, `$V_T=V_{FB}+2\\phi_F+\\frac{Q_B}{C_{ox}}=${f(answer)}\\ \\text{V}$`],
      };
    },
  },
  {
    id: 'dv-arus-mos', level: 'dv-piranti', lesson: 'dv-mosfet', title: T('Triode atau jenuh?', 'Triode or saturated?'),
    make(rng) {
      const k = int(rng, 10, 60) / 10; const Vth = int(rng, 3, 7) / 10; const ov = int(rng, 3, 15) / 10; const VGS = Number((Vth + ov).toFixed(1)); const VDS = int(rng, 1, 25) / 10; const sat = VDS >= ov; const v = sat ? ov : VDS; const answer = k * 1e-3 * (ov * v - (v * v) / 2);
      return {
        given: { k, Vth, VGS, VDS }, unit: 'A', answer,
        ask: T(`NMOS kanal panjang: $\\mu C_{ox}\\frac WL=${k}$ mA/V², $V_T=${Vth}$ V, $\\lambda=0$. Berapa $I_D$ di $V_{GS}=${VGS}$ V dan $V_{DS}=${VDS}$ V?`, `A long-channel NMOS: $\\mu C_{ox}\\frac WL=${k}$ mA/V², $V_T=${Vth}$ V, $\\lambda=0$. What is $I_D$ at $V_{GS}=${VGS}$ V and $V_{DS}=${VDS}$ V?`),
        steps: [sat ? T(`$V_{ov}=${ov}$ V $\\le V_{DS}$: jenuh.`, `$V_{ov}=${ov}$ V $\\le V_{DS}$: saturated.`) : T(`$V_{ov}=${ov}$ V $>V_{DS}$: triode.`, `$V_{ov}=${ov}$ V $>V_{DS}$: triode.`), sat ? `$I_D=\\frac12\\cdot${k}\\cdot${ov}^2=${f(answer * 1e3)}\\ \\text{mA}$` : `$I_D=${k}\\left(${ov}\\cdot${VDS}-\\frac{${VDS}^2}2\\right)=${f(answer * 1e3)}\\ \\text{mA}$`],
      };
    },
  },
  {
    id: 'dv-bocor', level: 'dv-piranti', lesson: 'dv-ambang', title: T('Daya chip yang diam', 'Power of an idle chip'),
    make(rng) {
      const n = int(rng, 11, 16) / 10; const Vth = int(rng, 20, 42) / 100; const I0 = int(rng, 5, 40) * 10; const C = int(rng, 1, 40); const V = pick(rng, [0.7, 0.8, 0.9, 1]); const TK = pick(rng, [300, 330, 360, 390]); const S = n * VT * (TK / 300) * log(10); const off = I0 * 1e-9 * 10 ** (-Vth / S); const answer = C * 1e9 * off * V;
      return {
        given: { n, Vth, I0, C, V, TK }, unit: 'W', answer,
        ask: T(`Chip dengan ${C} miliar transistor mati, catu ${V} V, suhu ${TK} K. Tiap transistor punya $n=${n}$, $V_T=${Vth}$ V di suhu itu, dan ${I0} nA mengalir di $V_{GS}=V_T$. $V_t=25.85$ mV di 300 K. Berapa daya bocornya?`, `A chip with ${C} billion transistors that are off, a ${V} V supply, at ${TK} K. Each transistor has $n=${n}$, $V_T=${Vth}$ V at that temperature, and ${I0} nA flow at $V_{GS}=V_T$. $V_t=25.85$ mV at 300 K. What is the leakage power?`),
        steps: [`$S=${n}\\cdot25.85\\cdot\\frac{${TK}}{300}\\cdot2.303=${f(S * 1e3)}\\ \\text{mV/dec}$`, `$I_{off}=${I0}\\ \\text{nA}\\cdot10^{-${f(Vth * 1e3)}/${f(S * 1e3)}}=${e(off)}\\ \\text{A}$`, `$P=${e(C * 1e9)}\\cdot${V}\\cdot I_{off}=${f(answer)}\\ \\text{W}$`],
      };
    },
  },
  {
    id: 'dv-ft', level: 'dv-rangkaian', lesson: 'dv-model', title: T('Seberapa cepat transistor ini?', 'How fast is this transistor?'),
    make(rng) {
      const mu = int(rng, 25, 45) * 10; const L = pick(rng, [0.13, 0.18, 0.25, 0.35, 0.5]); const W = int(rng, 4, 60); const ov = int(rng, 10, 40) / 100; const Cox = int(rng, 4, 12) * 100; const cov = int(rng, 2, 5) / 10; const gm = mu * Cox * 1e-9 * (W / L) * ov; const Cgs = (2 / 3) * W * L * Cox * 1e-2 * 1e-15; const Cg = Cgs + cov * W * 1e-15; const answer = gm / (2 * PI * Cg);
      return {
        given: { mu, L, W, ov, Cox, cov }, unit: 'Hz', answer,
        ask: T(`NMOS jenuh: $\\mu=${mu}$ cm²/Vs, $C_{ox}=${Cox}$ nF/cm², $L=${L}$ µm, $W=${W}$ µm, $V_{ov}=${ov}$ V. Kapasitansi tumpang tindih di drain ${cov} fF per µm lebar. Berapa $f_T$?`, `A saturated NMOS: $\\mu=${mu}$ cm²/Vs, $C_{ox}=${Cox}$ nF/cm², $L=${L}$ µm, $W=${W}$ µm, $V_{ov}=${ov}$ V. The overlap capacitance at the drain is ${cov} fF per µm of width. What is $f_T$?`),
        steps: [`$g_m=\\mu C_{ox}\\frac WLV_{ov}=${f(gm * 1e3)}\\ \\text{mS}$`, `$C_{gs}=\\frac23WLC_{ox}=${f(Cgs * 1e15)}\\ \\text{fF},\\quad C_{gd}=${f(cov * W)}\\ \\text{fF}$`, `$f_T=\\frac{g_m}{2\\pi(C_{gs}+C_{gd})}=${f(answer / 1e9)}\\ \\text{GHz}$`],
      };
    },
  },
  {
    id: 'dv-tunda', level: 'dv-rangkaian', lesson: 'dv-inverter', title: T('Tunda sebuah inverter', 'Delay of an inverter'),
    make(rng) {
      const k = int(rng, 5, 60) / 10; const V = pick(rng, [1.2, 1.5, 1.8, 2.5]); const Vth = int(rng, 25, 50) / 100; const C = int(rng, 10, 200); const ov = V - Vth; const first = Vth / (ov / 2); const second = log((4 * ov) / V - 1); const tau = (C * 1e-15) / (k * 1e-3 * ov); const answer = tau * (first + second);
      return {
        given: { k, V, Vth, C }, unit: 's', answer,
        ask: T(`Masukan inverter melompat ke $V_{DD}=${V}$ V. NMOS-nya punya $k_n=${k}$ mA/V², $V_T=${Vth}$ V, $\\lambda=0$, dan bebannya ${C} fF. Berapa lama keluarannya turun dari $V_{DD}$ ke $\\frac{V_{DD}}2$?`, `The input of an inverter jumps to $V_{DD}=${V}$ V. Its NMOS has $k_n=${k}$ mA/V², $V_T=${Vth}$ V, $\\lambda=0$, and the load is ${C} fF. How long does the output take to fall from $V_{DD}$ to $\\frac{V_{DD}}2$?`),
        steps: [T(`Jenuh sampai $V_{DD}-V_T=${f(ov)}$ V: $t_1=\\frac{CV_T}{\\frac12k_nV_{ov}^2}=${f(tau * first * 1e12)}$ ps.`, `Saturated down to $V_{DD}-V_T=${f(ov)}$ V: $t_1=\\frac{CV_T}{\\frac12k_nV_{ov}^2}=${f(tau * first * 1e12)}$ ps.`), `$t_2=\\frac{C}{k_nV_{ov}}\\ln\\left(\\frac{4V_{ov}}{V_{DD}}-1\\right)=${f(tau * second * 1e12)}\\ \\text{ps}$`, `$t=${f(answer * 1e12)}\\ \\text{ps}$`],
      };
    },
  },
  {
    id: 'dv-pengikut', level: 'dv-rangkaian', lesson: 'dv-tahap', title: T('Dua tahap ke beban berat', 'Two stages into a heavy load'),
    make(rng) {
      const g1 = int(rng, 10, 60) / 10; const RD = int(rng, 10, 80) / 10; const ro = int(rng, 10, 60); const g2 = int(rng, 5, 40); const RL = int(rng, 5, 100) * 10; const RS = pick(rng, [0, 100, 200, 500]); const a1 = (g1 * 1e-3 * ro * 1e3 * RD * 1e3) / (ro * 1e3 * (1 + g1 * 1e-3 * RS) + RS + RD * 1e3); const a2 = (g2 * 1e-3 * RL) / (1 + g2 * 1e-3 * RL); const answer = a1 * a2;
      return {
        given: { g1, RD, ro, g2, RL, RS }, unit: '', answer,
        ask: T(`Tahap common-source ($g_m=${g1}$ mS, $r_o=${ro}$ kΩ, $R_D=${RD}$ kΩ, $R_S=${RS}$ Ω) menggerakkan pengikut source ($g_m=${g2}$ mS, $r_o\\to\\infty$) yang resistor source-nya beban ${RL} Ω. Bulk tersambung ke source. Berapa besar penguatan totalnya?`, `A common-source stage ($g_m=${g1}$ mS, $r_o=${ro}$ kΩ, $R_D=${RD}$ kΩ, $R_S=${RS}$ Ω) drives a source follower ($g_m=${g2}$ mS, $r_o\\to\\infty$) whose source resistor is the ${RL} Ω load. Each bulk is tied to its source. What is the size of the total gain?`),
        steps: [`$|A_1|=\\frac{g_mr_oR_D}{r_o(1+g_mR_S)+R_S+R_D}=${f(a1)}$`, `$A_2=\\frac{g_mR_L}{1+g_mR_L}=${f(a2)}$`, `$${f(a1)}\\cdot${f(a2)}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'dv-pasangan-mos', level: 'dv-rangkaian', lesson: 'dv-diferensial', title: T('Pembagian arus ekor', 'Sharing the tail current'),
    make(rng) {
      const I = int(rng, 5, 60) * 10; const k = int(rng, 10, 80) / 10; const top = sqrt((2 * I * 1e-6) / (k * 1e-3)); const v = Number(((top * int(rng, 10, 85)) / 100).toFixed(3)); const d = 0.5 * k * 1e-3 * v * sqrt((4 * I * 1e-6) / (k * 1e-3) - v * v); const answer = (I * 1e-6 + d) / 2;
      return {
        given: { I, k, v }, unit: 'A', answer,
        ask: T(`Pasangan MOS kanal panjang: $I_{SS}=${I}$ µA dan $\\mu C_{ox}\\frac WL=${k}$ mA/V² tiap transistor. Selisih masukannya ${f(v * 1e3)} mV. Berapa arus di transistor yang lebih kuat?`, `A long-channel MOS pair: $I_{SS}=${I}$ µA and $\\mu C_{ox}\\frac WL=${k}$ mA/V² for each transistor. The input difference is ${f(v * 1e3)} mV. What is the current in the stronger transistor?`),
        steps: [T(`Belum pindah semua: $\\sqrt{\\frac{2I_{SS}}k}=${f(top * 1e3)}$ mV.`, `Not fully switched yet: $\\sqrt{\\frac{2I_{SS}}k}=${f(top * 1e3)}$ mV.`), `$\\Delta I=\\frac12kv\\sqrt{\\frac{4I_{SS}}k-v^2}=${f(d * 1e6)}\\ \\mu\\text{A}$`, `$\\frac{I_{SS}+\\Delta I}2=${f(answer * 1e6)}\\ \\mu\\text{A}$`],
      };
    },
  },
  {
    id: 'dv-lebar-pita', level: 'dv-rangkaian', lesson: 'dv-frekuensi', title: T('Taksiran lebar pita', 'Estimating a bandwidth'),
    make(rng) {
      const Rs = pick(rng, [0.5, 1, 2, 5, 10]); const RL = int(rng, 1, 10); const gm = int(rng, 10, 80) / 10; const [Cgs, Cgd, CL] = [int(rng, 5, 50) * 10, int(rng, 1, 10) * 5, int(rng, 0, 40) * 10]; const [a, b, c] = [Rs * Cgs, Cgd * (Rs + RL + gm * Rs * RL), RL * CL]; const answer = 1 / (2 * PI * (a + b + c) * 1e-12);
      return {
        given: { Rs, RL, gm, Cgs, Cgd, CL }, unit: 'Hz', answer,
        ask: T(`Common-source digerakkan sumber ${Rs} kΩ: $C_{gs}=${Cgs}$ fF, $C_{gd}=${Cgd}$ fF, $g_m=${gm}$ mS, $R_L=${RL}$ kΩ, $C_L=${CL}$ fF. Berapa lebar pitanya menurut jumlah konstanta waktu rangkaian terbuka?`, `A common-source stage is driven from ${Rs} kΩ: $C_{gs}=${Cgs}$ fF, $C_{gd}=${Cgd}$ fF, $g_m=${gm}$ mS, $R_L=${RL}$ kΩ, $C_L=${CL}$ fF. What is its bandwidth by the sum of open-circuit time constants?`),
        steps: [`$C_{gd}:\\ R=R_s+R_L+g_mR_sR_L=${f(Rs + RL + gm * Rs * RL)}\\ \\text{k}\\Omega$`, `$\\sum\\tau=${f(a)}+${f(b)}+${f(c)}=${f(a + b + c)}\\ \\text{ps}$`, `$\\frac1{2\\pi\\sum\\tau}=${f(answer / 1e6)}\\ \\text{MHz}$`],
      };
    },
  },
];
