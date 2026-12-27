// Practice problems of the analogue and mixed-signal lessons, one per lesson; format in ../signals/problems.js.
// tests/mixed.js works out every answer another way.
const { PI, atan, ceil, floor, log, sqrt } = Math;
const KT = 1.380649e-23 * 300;
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
/** Thue-Morse, plain and broken patterns for the layout problem. */
const PATTERNS = ['AABB', 'ABAB', 'ABBB', 'AAAB', 'ABBAAB', 'AABABB', 'ABAABB'];

export const MS_PROBLEMS = [
  {
    id: 'ms-ukur-transistor', level: 'ms-rancang', lesson: 'ms-gmid', title: T('Dari kecepatan ke lebar', 'From speed to width'),
    make(rng) {
      const row = pick(rng, [[5, 18.36], [10, 4.068], [15, 1.288], [20, 0.3813]]); const fu = int(rng, 1, 40) * 10; const C = int(rng, 1, 20) / 2; const L = pick(rng, [0.2, 0.3, 0.5]); const gm = 2 * PI * fu * 1e6 * C * 1e-12; const I = (1e6 * gm) / row[0]; const answer = (I / row[1]) * L;
      return {
        given: { g: row[0], fu, C, L }, unit: '', answer, tol: 0.02,
        ask: T(`Satu transistor harus memberi $f_u=${fu}$ MHz dengan beban ${C} pF di $\\frac{g_m}I=${row[0]}$ /V. Tabelnya bilang $\\frac I{W/L}=${row[1]}$ µA. $L=${L}$ µm. Berapa **µm** lebarnya?`, `One transistor must give $f_u=${fu}$ MHz into ${C} pF at $\\frac{g_m}I=${row[0]}$ /V. The table says $\\frac I{W/L}=${row[1]}$ µA. $L=${L}$ µm. How many **µm** wide is it?`),
        steps: [`$g_m=2\\pi f_uC=${f(gm * 1e3)}\\ \\text{mS}$`, `$I=\\frac{g_m}{${row[0]}}=${f(I)}\\ \\text{µA}$`, `$W=\\frac{${f(I)}}{${row[1]}}\\cdot${L}=${f(answer)}\\ \\text{µm}$`],
      };
    },
  },
  {
    id: 'ms-waktu-mapan', level: 'ms-rancang', lesson: 'ms-dua-tahap', title: T('Lurus dulu, lalu eksponensial', 'Straight, then exponential'),
    make(rng) {
      const fu = int(rng, 4, 20) * 10; const sr = int(rng, 2, 10) * 10; const V = int(rng, 10, 20) / 10; const e = pick(rng, [1, 0.5, 0.2]); const w = 2 * PI * fu * 1e-3; const s = sr * 1e-3; const answer = V / s + (log(s / w / (e * 1e-3)) - 1) / w;
      return {
        given: { fu, sr, V, e }, unit: '', answer,
        ask: T(`Pengikut dengan $f_u=${fu}$ MHz dan slew ${sr} V/µs menerima langkah ${V} V. Setelah berapa **ns** galatnya ${e} mV (satu pole)?`, `A follower with $f_u=${fu}$ MHz and a slew rate of ${sr} V/µs gets a ${V} V step. After how many **ns** is its error ${e} mV (one pole)?`),
        steps: [T(`Slew sampai galatnya $\\frac{SR}{\\omega_u}=${f((s / w) * 1e3)}$ mV: ${f(V / s - 1 / w)} ns`, `Slewing until the error is $\\frac{SR}{\\omega_u}=${f((s / w) * 1e3)}$ mV: ${f(V / s - 1 / w)} ns`), `$\\frac1{\\omega_u}\\ln\\frac{${f((s / w) * 1e3)}}{${e}}=${f(log(s / w / (e * 1e-3)) / w)}\\ \\text{ns}$`, T(`Jumlahnya ${f(answer)} ns`, `Together ${f(answer)} ns`)],
      };
    },
  },
  {
    id: 'ms-hambatan-kaskode', level: 'ms-rancang', lesson: 'ms-teleskop', title: T('Kaskode dengan pembantu', 'A cascode with a helper'),
    make(rng) {
      const gm = int(rng, 2, 30) / 10; const r1 = int(rng, 10, 80); const r2 = int(rng, 10, 80); const A = pick(rng, [0, 10, 20, 50, 100]); const answer = (r1 + r2 + (A + 1) * gm * r1 * r2) / 1e3;
      return {
        given: { gm, r1, r2, A }, unit: '', answer,
        ask: T(`Kaskode dengan $r_{o1}=${r1}$ kΩ, $r_{o2}=${r2}$ kΩ, $g_{m2}=${gm}$ mS, dan ${A ? `penguat pembantu $A=${A}$` : 'gerbang tetap (tanpa pembantu)'}. Berapa **MΩ** hambatan keluarannya?`, `A cascode with $r_{o1}=${r1}$ kΩ, $r_{o2}=${r2}$ kΩ, $g_{m2}=${gm}$ mS and ${A ? `a helper amplifier of $A=${A}$` : 'a fixed gate (no helper)'}. How many **MΩ** is its output resistance?`),
        steps: [`$R=r_{o1}+r_{o2}+(A+1)g_{m2}r_{o1}r_{o2}$`, `$${r1}+${r2}+${A + 1}\\cdot${gm}\\cdot${r1}\\cdot${r2}=${f(answer * 1e3)}\\ \\text{kΩ}$`],
      };
    },
  },
  {
    id: 'ms-siklus-cmfb', level: 'ms-rancang', lesson: 'ms-diferensial', title: T('CMFB yang mengejar pelan-pelan', 'A CMFB that catches up slowly'),
    make(rng) {
      const c1 = int(rng, 2, 20) / 2; const c2 = int(rng, 1, 8) / 4; const start = int(rng, 100, 500); const end = pick(rng, [0.1, 0.2, 0.5, 1, 2]); const q = c1 / (c1 + c2); const answer = ceil(log(end / start) / log(q));
      return {
        given: { c1, c2, start, end }, unit: '', answer, tol: 0,
        ask: T(`CMFB kapasitor tersaklar: $C_1=${c1}$ pF tetap, $C_2=${c2}$ pF disambungkan tiap siklus. Galat awalnya ${start} mV. Setelah berapa siklus galatnya di bawah ${end} mV?`, `Switched-capacitor CMFB: a fixed $C_1=${c1}$ pF, and $C_2=${c2}$ pF connected every cycle. The initial error is ${start} mV. After how many cycles is it below ${end} mV?`),
        steps: [T(`Tiap siklus galatnya dikali $\\frac{${c1}}{${f(c1 + c2)}}=${f(q)}$`, `Each cycle multiplies the error by $\\frac{${c1}}{${f(c1 + c2)}}=${f(q)}$`), `$\\frac{\\ln(${end}/${start})}{\\ln${f(q)}}=${f(log(end / start) / log(q))}$`, T(`Dibulatkan ke atas: ${answer}`, `Rounded up: ${answer}`)],
      };
    },
  },
  {
    id: 'ms-derau-loop', level: 'ms-teliti', lesson: 'ms-derau', title: T('Derau total sebuah penguat', 'The total noise of an amplifier'),
    make(rng) {
      const C = int(rng, 1, 40) / 4; const b = int(rng, 2, 10) / 10; const q = int(rng, 1, 10) / 10; const g = pick(rng, [2 / 3, 1]); const k = ((2 * g) / b) * (1 + q); const answer = 1e6 * sqrt((k * KT) / (C * 1e-12));
      return {
        given: { C, b, q, g }, unit: '', answer,
        ask: T(`Op-amp satu tahap dengan beban total ${C} pF, faktor umpan balik ${b}, $\\frac{g_{m3}}{g_{m1}}=${q}$, dan $\\gamma=${g === 1 ? 1 : '\\frac23'}$. Berapa **µV** rms derau termal keluarannya di 300 K?`, `A single-stage op-amp with a total load of ${C} pF, a feedback factor of ${b}, $\\frac{g_{m3}}{g_{m1}}=${q}$ and $\\gamma=${g === 1 ? 1 : '\\frac23'}$. How many **µV** rms is its thermal output noise at 300 K?`),
        steps: [`$\\sqrt{\\frac{kT}C}=${f(1e6 * sqrt(KT / (C * 1e-12)))}\\ \\text{µV}$`, `$\\frac{2\\gamma}\\beta\\left(1+${q}\\right)=${f(k)}$`, `$${f(1e6 * sqrt(KT / (C * 1e-12)))}\\cdot\\sqrt{${f(k)}}=${f(answer)}\\ \\text{µV}$`],
      };
    },
  },
  {
    id: 'ms-offset-pasangan', level: 'ms-teliti', lesson: 'ms-cocok', title: T('Offset pasangan dan cerminnya', 'The offset of a pair and its mirror'),
    make(rng) {
      const a1 = int(rng, 10, 60) / 10; const a3 = int(rng, 10, 60) / 10; const s1 = int(rng, 2, 60); const s3 = int(rng, 2, 60); const q = int(rng, 2, 10) / 10; const x = a1 / sqrt(s1); const y = (q * a3) / sqrt(s3); const answer = sqrt(x * x + y * y);
      return {
        given: { a1, a3, s1, s3, q }, unit: '', answer,
        ask: T(`Pasangan masukan $WL=${s1}$ µm² ($A_{VT}=${a1}$ mV·µm), cermin $WL=${s3}$ µm² ($A_{VT}=${a3}$ mV·µm), $\\frac{g_{m3}}{g_{m1}}=${q}$. Berapa **mV** simpangan baku offset-nya?`, `An input pair of $WL=${s1}$ µm² ($A_{VT}=${a1}$ mV·µm), a mirror of $WL=${s3}$ µm² ($A_{VT}=${a3}$ mV·µm), $\\frac{g_{m3}}{g_{m1}}=${q}$. How many **mV** is the standard deviation of the offset?`),
        steps: [`$\\frac{${a1}}{\\sqrt{${s1}}}=${f(x)}\\ \\text{mV}$`, `$${q}\\cdot\\frac{${a3}}{\\sqrt{${s3}}}=${f(y)}\\ \\text{mV}$`, `$\\sqrt{${f(x)}^2+${f(y)}^2}=${f(answer)}\\ \\text{mV}$`],
      };
    },
  },
  {
    id: 'ms-integrator-bocor', level: 'ms-teliti', lesson: 'ms-kapasitor', title: T('Integrator yang bocor', 'A leaky integrator'),
    make(rng) {
      const A = int(rng, 2, 40) * 10; const q = pick(rng, [0.05, 0.1, 0.2, 0.25, 0.5]); const n = int(rng, 10, 100); const p = (1 + 1 / A) / (1 + (1 + q) / A); const answer = A * (1 - p ** n);
      return {
        given: { A, q, n }, unit: '', answer,
        ask: T(`Integrator kapasitor tersaklar dengan $\\frac{C_s}{C_i}=${q}$ dan op-amp berpenguatan ${A}, mulai dari nol, menerima masukan tetap 1 mV. Berapa **mV** keluarannya setelah ${n} siklus?`, `A switched-capacitor integrator with $\\frac{C_s}{C_i}=${q}$ and an op-amp of gain ${A} starts at zero and gets a constant 1 mV. How many **mV** is its output after ${n} cycles?`),
        steps: [T(`Pole-nya $\\frac{1+1/A}{1+(1+C_s/C_i)/A}=${f(p, 6)}$, nilai akhirnya $A=${A}$ mV`, `Its pole is $\\frac{1+1/A}{1+(1+C_s/C_i)/A}=${f(p, 6)}$, its final value $A=${A}$ mV`), `$${A}(1-${f(p, 6)}^{${n}})=${f(answer)}\\ \\text{mV}$`, T(`Integrator ideal: ${f(q * n)} mV`, `An ideal integrator: ${f(q * n)} mV`)],
      };
    },
  },
  {
    id: 'ms-latch-ragu', level: 'ms-ubah', lesson: 'ms-pembanding', title: T('Latch yang ragu-ragu', 'An undecided latch'),
    make(rng) {
      const tau = int(rng, 5, 40); const V = int(rng, 6, 12) / 10; const N = int(rng, 4, 10); const e = int(rng, 6, 15); const lsb = 1 / 2 ** N; const answer = tau * log((2 * V * 10 ** e) / lsb);
      return {
        given: { tau, V, N, e }, unit: '', answer,
        ask: T(`Pembanding dengan $\\tau=${tau}$ ps harus mencapai $\\pm${V}$ V. Masukannya tersebar rata di dalam satu LSB dari ${N} bit dengan rentang 1 V. Berapa **ps** supaya peluang ragu-ragunya $10^{-${e}}$?`, `A comparator with $\\tau=${tau}$ ps must reach $\\pm${V}$ V. Its input is spread evenly over one LSB of ${N} bits with a 1 V range. How many **ps** make its chance of indecision $10^{-${e}}$?`),
        steps: [`$\\Delta=2^{-${N}}\\ \\text{V}=${f(lsb * 1e3)}\\ \\text{mV}$`, `$t=\\tau\\ln\\frac{2V_o}{\\Delta P}=${tau}\\ln\\left(${f((2 * V) / lsb)}\\cdot10^{${e}}\\right)=${f(answer)}\\ \\text{ps}$`],
      };
    },
  },
  {
    id: 'ms-sisa-pipeline', level: 'ms-ubah', lesson: 'ms-nyquist', title: T('Sisa di sebuah pipeline', 'The remainder in a pipeline'),
    make(rng) {
      const x = int(rng, -950, 950) / 1000; const n = int(rng, 3, 6); let r = x; const ds = []; const path = [f(x)]; for (let i = 0; i < n; i++) { const d = r > 0.25 ? 1 : r < -0.25 ? -1 : 0; ds.push(d); r = 2 * r - d; path.push(f(r)); } const answer = ds.reduce((a, d, i) => a + d * 2 ** (n - 1 - i), 0);
      return {
        given: { x, n }, unit: '', answer, tol: 0,
        ask: T(`Pipeline 1.5 bit per tahap (ambang $\\pm\\frac14$, $r'=2r-d$) menerima $r=${x}$. Setelah ${n} tahap, berapa $\\sum d_i2^{${n}-i}$, bilangan bulat keluarannya?`, `A pipeline with 1.5 bits per stage (thresholds $\\pm\\frac14$, $r'=2r-d$) gets $r=${x}$. After ${n} stages, what is $\\sum d_i2^{${n}-i}$, its integer output?`),
        steps: [T(`Sisa berturut-turut: ${path.join(', ')}`, `The remainders in turn: ${path.join(', ')}`), `$d=${ds.join(',\\ ')}$`, T(`Jumlah berbobot: ${answer}. Cek: $${x}\\cdot${2 ** n}=${f(x * 2 ** n)}$, beda kurang dari 1.`, `The weighted sum: ${answer}. Check: $${x}\\cdot${2 ** n}=${f(x * 2 ** n)}$, less than 1 away.`)],
      };
    },
  },
  {
    id: 'ms-sampel-berlebih', level: 'ms-ubah', lesson: 'ms-sigma-delta', title: T('Seberapa cepat harus mengambil sampel?', 'How fast must it sample?'),
    make(rng) {
      const L = int(rng, 1, 4); const bits = int(rng, 1, 4); const snr = int(rng, 70, 110); const answer = 10 ** ((snr - 6.0206 * bits - 1.7609 + 10 * Math.log10(PI ** (2 * L) / (2 * L + 1))) / (10 * (2 * L + 1)));
      return {
        given: { L, bits, snr }, unit: '', answer,
        ask: T(`Modulator orde ${L} dengan pembulat ${bits} bit dan pembentuk $(1-z^{-1})^{${L}}$. Berapa kali sampel berlebih $M$ untuk SNR ${snr} dB dengan sinus penuh, menurut model derau putih?`, `An order ${L} modulator with a ${bits}-bit quantiser and shaper $(1-z^{-1})^{${L}}$. Which oversampling ratio $M$ gives an SNR of ${snr} dB with a full-scale sine, by the white-noise model?`),
        steps: [`$SNR=6.02\\cdot${bits}+1.76-10\\log\\frac{\\pi^{${2 * L}}}{${2 * L + 1}}+${2 * L + 1}\\cdot10\\log M$`, `$10\\log M=${f((10 * Math.log10(answer)))}$`, `$M=${f(answer)}$`],
      };
    },
  },
  {
    id: 'ms-filter-pll', level: 'ms-ubah', lesson: 'ms-pll', title: T('Filter sebuah PLL', 'The filter of a PLL'),
    make(rng) {
      const N = int(rng, 4, 30) * 10; const Ip = int(rng, 2, 40) * 10; const K = int(rng, 2, 20) * 10; const fc = int(rng, 5, 50) * 10; const b = pick(rng, [4, 9, 16, 25]); const answer = (1e12 * sqrt(b) * Ip * 1e-6 * K * 1e6) / (N * (2 * PI * fc * 1e3) ** 2); const pm = (atan((b - 1) / (2 * sqrt(b))) * 180) / PI;
      return {
        given: { N, Ip, K, fc, b }, unit: '', answer,
        ask: T(`PLL dengan $I_p=${Ip}$ µA, osilator ${K} MHz/V, $N=${N}$, penyilangan di ${fc} kHz yang tepat di $\\sqrt{zp}$, dan $\\frac pz=${b}$. Berapa **pF** $C_1+C_2$?`, `A PLL with $I_p=${Ip}$ µA, an oscillator of ${K} MHz/V, $N=${N}$, crossing at ${fc} kHz exactly at $\\sqrt{zp}$, and $\\frac pz=${b}$. How many **pF** is $C_1+C_2$?`),
        steps: [T(`Di $\\omega_c$: $\\left|\\frac{1+j\\sqrt b}{1+j/\\sqrt b}\\right|=\\sqrt b=${sqrt(b)}$, margin fasenya ${f(pm, 3)}°`, `At $\\omega_c$: $\\left|\\frac{1+j\\sqrt b}{1+j/\\sqrt b}\\right|=\\sqrt b=${sqrt(b)}$, a phase margin of ${f(pm, 3)}°`), `$C_1+C_2=\\frac{\\sqrt b\\,I_pK_v}{2\\pi N\\omega_c^2}=${f(answer)}\\ \\text{pF}$`],
      };
    },
  },
  {
    id: 'ms-pola-gradien', level: 'ms-ubah', lesson: 'ms-letak', title: T('Offset dari sebuah pola', 'The offset of a pattern'),
    make(rng) {
      const p = pick(rng, PATTERNS); const d = int(rng, 4, 40); const g = int(rng, 2, 20) / 2; const mean = (c) => { const at = [...p].flatMap((x, i) => (x === c ? [i] : [])); return at.reduce((a, i) => a + i, 0) / at.length; }; const [a, b] = [mean('A'), mean('B')]; const answer = Math.abs(a - b) * d * g;
      return {
        given: { p, d, g }, unit: '', answer,
        ask: T(`Potongan ${p} berjajar dengan jarak ${d} µm, dan $V_T$ miring ${g} µV/µm sepanjang baris. Berapa **µV** beda (nilai mutlak) antara rata-rata $V_T$ A dan B?`, `Pieces ${p} stand in a row ${d} µm apart, and $V_T$ slopes by ${g} µV/µm along it. How many **µV** is the difference (absolute value) between the mean $V_T$ of A and of B?`),
        steps: [T(`Titik berat, dihitung dari potongan pertama: A di ${f(a)}, B di ${f(b)} jarak`, `Centres counted from the first piece: A at ${f(a)}, B at ${f(b)} spacings`), `$${f(Math.abs(a - b))}\\cdot${d}\\cdot${g}=${f(answer)}\\ \\text{µV}$`],
      };
    },
  },
];
