// Practice problems with random numbers for the quantum engineering lessons, one per lesson; format in ../signals/problems.js.
// tests/qsystems.js works out every answer another way.
import { h2, majority } from './graphs-qs.js';

const { PI, abs, acos, cos, exp, floor, hypot, sin, sqrt } = Math;
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const deg = PI / 180;

export const QS_PROBLEMS = [
  {
    id: 'qs-l-suhu', level: 'qs-qubit', lesson: 'qs-ruang', title: T('Qubit yang kepanasan', 'A qubit that is too warm'),
    make(rng) {
      const F = int(rng, 30, 100) / 10; const mk = int(rng, 6, 24) * 5; const x = (47.99243 * F) / mk; const answer = 100 / (1 + exp(x));
      return {
        given: { F, mk }, unit: '%', answer,
        ask: T(`Qubit $${F}$ GHz berada di suhu $${mk}$ mK. Berapa peluang ia ada di $|1\\rangle$? ($\\frac h{k_B} = 47.99$ mK/GHz)`, `A $${F}$ GHz qubit sits at $${mk}$ mK. What is the chance that it is in $|1\\rangle$? ($\\frac h{k_B} = 47.99$ mK/GHz)`),
        steps: [`$\\frac{hf}{k_BT} = \\frac{47.99\\cdot${F}}{${mk}} = ${f(x)}$`, `$P_1 = \\frac1{1+e^{${f(x)}}} = ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'qs-l-panah', level: 'qs-qubit', lesson: 'qs-bloch', title: T('Dari amplitudo ke peluang', 'From amplitudes to a probability'),
    make(rng) {
      const [th, ph] = [int(rng, 2, 16) * 10, int(rng, 0, 11) * 30]; const axis = pick(rng, ['X', 'Y']);
      const r = sin(th * deg) * (axis === 'X' ? cos : sin)(ph * deg); const answer = (1 + r) / 2;
      return {
        given: { th, ph, axis }, unit: '', answer: abs(answer) < 1e-12 ? 0 : answer,
        ask: T(`$|\\psi\\rangle = \\cos${th / 2}^\\circ|0\\rangle + e^{i\\cdot${ph}^\\circ}\\sin${th / 2}^\\circ|1\\rangle$. Berapa peluang hasil $+1$ kalau $${axis}$ diukur?`, `$|\\psi\\rangle = \\cos${th / 2}^\\circ|0\\rangle + e^{i\\cdot${ph}^\\circ}\\sin${th / 2}^\\circ|1\\rangle$. What is the chance of $+1$ when $${axis}$ is measured?`),
        steps: [T(`Di bola Bloch: $\\theta = ${th}^\\circ$, $\\varphi = ${ph}^\\circ$.`, `On the Bloch sphere: $\\theta = ${th}^\\circ$, $\\varphi = ${ph}^\\circ$.`), `$r_{${axis.toLowerCase()}} = \\sin\\theta\\,\\${axis === 'X' ? 'cos' : 'sin'}\\varphi = ${f(r)}$`, `$P = \\frac{1 + ${f(r)}}2 = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qs-l-gabung', level: 'qs-qubit', lesson: 'qs-gerbang', title: T('Dua putaran jadi satu', 'Two rotations make one'),
    make(rng) {
      const [a, b] = [int(rng, 3, 17) * 10, int(rng, 3, 17) * 10]; const g = pick(rng, [45, 60, 90, 120]);
      const c = cos((a * deg) / 2) * cos((b * deg) / 2) - sin((a * deg) / 2) * sin((b * deg) / 2) * cos(g * deg); const answer = (2 * acos(abs(c))) / deg;
      return {
        given: { a, b, g }, unit: '°', answer,
        ask: T(`Qubit diputar $${a}^\\circ$ mengelilingi satu sumbu, lalu $${b}^\\circ$ mengelilingi sumbu lain yang bersudut $${g}^\\circ$ dengannya. Hasilnya satu putaran. Berapa sudutnya (antara 0 dan 180°)?`, `A qubit is turned $${a}^\\circ$ about one axis, then $${b}^\\circ$ about another axis at $${g}^\\circ$ to the first. Together they are one rotation. By what angle (between 0 and 180°)?`),
        steps: [`$\\cos\\frac\\Theta2 = \\cos${a / 2}^\\circ\\cos${b / 2}^\\circ - \\sin${a / 2}^\\circ\\sin${b / 2}^\\circ\\cos${g}^\\circ = ${f(c)}$`, ...(c < 0 ? [T('Negatif: sudutnya lebih dari 180°, jadi ambil putaran ke arah sebaliknya, dengan nilai mutlaknya.', 'Negative: the angle exceeds 180°, so take the turn the other way round, with the absolute value.')] : []), `$\\Theta = 2\\arccos${f(abs(c))} = ${f(answer)}^\\circ$`],
      };
    },
  },
  {
    id: 'qs-l-urut', level: 'qs-qubit', lesson: 'qs-aturan', title: T('Dua pengukuran berurutan', 'Two measurements in a row'),
    make(rng) {
      const [a, b] = [int(rng, 1, 17) * 10, int(rng, 1, 17) * 10]; const answer = (1 + cos(a * deg) * cos((b - a) * deg)) / 2;
      return {
        given: { a, b }, unit: '', answer,
        ask: T(`Qubit di $|0\\rangle$ diukur sepanjang sumbu yang miring $${a}^\\circ$ dari $z$ (hasilnya nggak dilihat), lalu sepanjang sumbu miring $${b}^\\circ$ di bidang yang sama. Berapa peluang hasil kedua $+1$?`, `A qubit in $|0\\rangle$ is measured along an axis tilted $${a}^\\circ$ from $z$ (nobody looks), then along an axis tilted $${b}^\\circ$ in the same plane. What is the chance that the second result is $+1$?`),
        steps: [T(`Pengukuran pertama menyisakan proyeksi panah: $\\cos${a}^\\circ = ${f(cos(a * deg))}$ di sumbu itu.`, `The first measurement leaves the projection of the arrow: $\\cos${a}^\\circ = ${f(cos(a * deg))}$ along that axis.`), `$P = \\frac{1 + \\cos${a}^\\circ\\cos(${b}^\\circ - ${a}^\\circ)}2 = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qs-l-belit', level: 'qs-qubit', lesson: 'qs-dua', title: T('Seberapa terbelit?', 'How entangled?'),
    make(rng) {
      let v; do v = Array.from({ length: 4 }, () => int(rng, -4, 4)); while (v[0] * v[3] === v[1] * v[2]);
      const n = v.reduce((s, x) => s + x * x, 0); const det = v[0] * v[3] - v[1] * v[2]; const answer = (2 * abs(det)) / n;
      const sum = v.map((x, i) => (x ? `${x < 0 ? '-' : '+'}${abs(x) === 1 ? '' : abs(x)}|${['00', '01', '10', '11'][i]}\\rangle` : '')).join('').replace(/^\+/, '');
      return {
        given: { v }, unit: '', answer,
        ask: T(`Hitung $C = 2|ad-bc|$ untuk keadaan $\\frac{${sum}}{\\sqrt{${n}}}$.`, `Find $C = 2|ad-bc|$ for the state $\\frac{${sum}}{\\sqrt{${n}}}$.`),
        steps: [T(`Dengan pembilangnya saja: $ad - bc = ${v[0] * v[3]} - (${v[1] * v[2]}) = ${det}$.`, `From the numerators alone: $ad - bc = ${v[0] * v[3]} - (${v[1] * v[2]}) = ${det}$.`), `$C = \\frac{2\\cdot${abs(det)}}{${n}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qs-l-transmon', level: 'qs-kendali', lesson: 'qs-lc', title: T('Merancang transmon', 'Designing a transmon'),
    make(rng) {
      const Ec = int(rng, 18, 32) / 100; const Ej = int(rng, 40, 90) * Ec; const wp = sqrt(8 * Ej * Ec); const answer = wp - 2 * Ec;
      return {
        given: { Ej, Ec }, unit: '', answer,
        ask: T(`Transmon punya $\\frac{E_J}h = ${f(Ej)}$ GHz dan $\\frac{E_C}h = ${Ec}$ GHz. Berapa **GHz** frekuensi lompatan $1\\to2$, pada orde pertama?`, `A transmon has $\\frac{E_J}h = ${f(Ej)}$ GHz and $\\frac{E_C}h = ${Ec}$ GHz. What is the frequency of the jump $1\\to2$ in **GHz**, to first order?`),
        steps: [`$\\sqrt{8E_JE_C} = ${f(wp)}$`, T(`Tiap anak tangga turun $E_C$: $f_{12} = ${f(wp)} - 2\\cdot${Ec} = ${f(answer)}$ GHz.`, `Each rung is lower by $E_C$: $f_{12} = ${f(wp)} - 2\\cdot${Ec} = ${f(answer)}$ GHz.`)],
      };
    },
  },
  {
    id: 'qs-l-tebak', level: 'qs-kendali', lesson: 'qs-ukur', title: T('Tebakan terbaik', 'The best guess'),
    make(rng) {
      const a = int(rng, 2, 17) * 10; const N = int(rng, 1, 3); const c = cos((a * deg) / 2) ** N; const answer = 50 * (1 - sqrt(1 - c * c));
      return {
        given: { a, N }, unit: '%', answer,
        ask: T(`Dua keadaan murni yang sama mungkin berjarak $${a}^\\circ$ di bola Bloch. Kamu diberi $${N}$ salinan. Berapa peluang salah terkecil?`, `Two equally likely pure states are $${a}^\\circ$ apart on the Bloch sphere. You are given $${N}$ ${N > 1 ? 'copies' : 'copy'}. What is the smallest chance of error?`),
        steps: [T(`Tumpang tindih satu salinan: $\\cos${a / 2}^\\circ = ${f(cos((a * deg) / 2))}$${N > 1 ? `, untuk ${N} salinan $c = ${f(c)}$` : ''}.`, `Overlap of one copy: $\\cos${a / 2}^\\circ = ${f(cos((a * deg) / 2))}$${N > 1 ? `, for ${N} copies $c = ${f(c)}$` : ''}.`), `$\\frac12\\left(1 - \\sqrt{1 - c^2}\\right) = ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'qs-l-pulsa', level: 'qs-kendali', lesson: 'qs-rabi', title: T('Pulsa yang meleset', 'A pulse off resonance'),
    make(rng) {
      const O = int(rng, 4, 12) * 5; const d = int(rng, 1, 10) * 4; const t = int(rng, 4, 30); const W = hypot(O, d); const answer = ((O / W) * sin(PI * W * t * 1e-3)) ** 2;
      return {
        given: { O, d, t }, unit: '', answer,
        ask: T(`Qubit di $|0\\rangle$ diberi pulsa ${t} ns dengan $\\frac\\Omega{2\\pi} = ${O}$ MHz, meleset ${d} MHz dari resonansi. Berapa $P_1$?`, `A qubit in $|0\\rangle$ gets a ${t} ns pulse with $\\frac\\Omega{2\\pi} = ${O}$ MHz, ${d} MHz off resonance. What is $P_1$?`),
        steps: [`$W = \\sqrt{${O}^2 + ${d}^2} = ${f(W)}\\ \\text{MHz},\\qquad\\frac{Wt}2\\to\\pi\\cdot${f(W)}\\cdot10^6\\cdot${t}\\cdot10^{-9} = ${f(PI * W * t * 1e-3)}\\ \\text{rad}$`, `$P_1 = \\left(\\frac{${O}}{${f(W)}}\\right)^2\\sin^2(${f(PI * W * t * 1e-3)}) = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qs-l-redam', level: 'qs-derau', lesson: 'qs-redam', title: T('Batas dari T₁ dan T₂', 'The limit set by T₁ and T₂'),
    make(rng) {
      const T1 = int(rng, 4, 30) * 10; const T2 = int(rng, 2, floor(T1 / 5)) * 10; const t = int(rng, 2, 40) * 10; const answer = 100 * (0.5 - (exp(-t / 1000 / T1) + 2 * exp(-t / 1000 / T2)) / 6);
      return {
        given: { T1, T2, t }, unit: '%', answer,
        ask: T(`$T_1 = ${T1}$ µs, $T_2 = ${T2}$ µs. Berapa galat rata-rata gerbang ${t} ns yang datang dari redaman saja?`, `$T_1 = ${T1}$ µs, $T_2 = ${T2}$ µs. What is the average error of a ${t} ns gate from decay alone?`),
        steps: [`$1-F = \\frac12 - \\frac16\\left(2e^{-t/T_2} + e^{-t/T_1}\\right)\\approx\\frac t6\\left(\\frac2{T_2}+\\frac1{T_1}\\right)$`, `$\\approx\\frac{${t / 1000}}6\\left(\\frac2{${T2}}+\\frac1{${T1}}\\right) = ${f(answer, 3)}\\%$`],
      };
    },
  },
  {
    id: 'qs-l-entropi', level: 'qs-derau', lesson: 'qs-belit', title: T('Entropi keterbelitan', 'Entropy of entanglement'),
    make(rng) {
      const a = int(rng, 5, 44); const p = cos(a * deg) ** 2; const answer = h2(p);
      return {
        given: { a }, unit: '', answer,
        ask: T(`Berapa **bit** entropi keterbelitan $\\cos${a}^\\circ|01\\rangle + \\sin${a}^\\circ|10\\rangle$?`, `What is the entropy of entanglement of $\\cos${a}^\\circ|01\\rangle + \\sin${a}^\\circ|10\\rangle$, in **bits**?`),
        steps: [`$\\lambda = \\cos^2${a}^\\circ = ${f(p)},\\quad1-\\lambda = ${f(1 - p)}$`, `$S = -${f(p)}\\log_2${f(p)} - ${f(1 - p)}\\log_2${f(1 - p)} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qs-l-patok', level: 'qs-derau', lesson: 'qs-patok', title: T('Galat dari kurva', 'The error from a curve'),
    make(rng) {
      const m = int(rng, 2, 10) * 50; const P1 = int(rng, 960, 995) / 1000; const P2 = int(rng, 600, 850) / 1000; const ratio = (P2 - 0.5) / (P1 - 0.5); const p = ratio ** (1 / m); const answer = 50 * (1 - p);
      return {
        given: { m, P1, P2 }, unit: '%', answer,
        ask: T(`Benchmarking acak: $P(1) = ${P1}$ dan $P(${m + 1}) = ${P2}$, dengan $A = 0.5$. Berapa galat per gerbang?`, `Randomised benchmarking: $P(1) = ${P1}$ and $P(${m + 1}) = ${P2}$, with $A = 0.5$. What is the error per gate?`),
        steps: [`$p^{${m}} = \\frac{${f(P2 - 0.5)}}{${f(P1 - 0.5)}} = ${f(ratio)}\\ \\Rightarrow\\ p = ${f(p, 6)}$`, `$r = \\frac{1-p}2 = ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'qs-l-kunci', level: 'qs-guna', lesson: 'qs-kunci', title: T('Laju kunci BB84', 'BB84 key rate'),
    make(rng) {
      const km = int(rng, 2, 18) * 10; const e = int(rng, 5, 40) / 10; const eta = 0.2 * 10 ** (-0.02 * km); const answer = 1e6 * 0.5 * eta * (1 - 2 * h2(e / 100));
      return {
        given: { km, e }, unit: '', answer,
        ask: T(`BB84 dengan $10^9$ foton per detik lewat serat ${km} km (0.2 dB/km), detektor 20%, dan $Q = ${e}\\%$. Abaikan hitungan gelap. Berapa laju kuncinya dalam **kbit/s**?`, `BB84 with $10^9$ photons per second through ${km} km of fibre (0.2 dB/km), 20% detectors, and $Q = ${e}\\%$. Ignore dark counts. What is the key rate in **kbit/s**?`),
        steps: [`$\\eta = 0.2\\cdot10^{-${f(0.02 * km)}} = ${f(eta)},\\quad h(Q) = ${f(h2(e / 100))}$`, `$R = 10^9\\cdot\\frac{${f(eta)}}2\\left(1 - 2\\cdot${f(h2(e / 100))}\\right) = ${f(answer)}\\ \\text{kbit/s}$`],
      };
    },
  },
  {
    id: 'qs-l-grover', level: 'qs-guna', lesson: 'qs-algoritma', title: T('Kapan berhenti mencari', 'When to stop searching'),
    make(rng) {
      const n = int(rng, 6, 16); const M = int(rng, 1, 5); const N = 2 ** n; const a = Math.asin(sqrt(M / N)); const best = PI / (4 * a) - 0.5; const answer = Math.round(best);
      return {
        given: { n, M }, unit: '', answer, tol: 0,
        ask: T(`Grover mencari di antara $2^{${n}}$ kemungkinan, dan ${M} di antaranya benar. Setelah berapa langkah peluang benarnya mencapai puncak pertama?`, `Grover searches $2^{${n}}$ possibilities, of which ${M} ${M > 1 ? 'are' : 'is'} right. After how many steps does the chance of success reach its first peak?`),
        steps: [`$\\vartheta = \\arcsin\\sqrt{\\frac{${M}}{${N}}} = ${f(a, 5)}\\ \\text{rad}$`, `$(2k+1)\\vartheta = \\frac\\pi2\\ \\Rightarrow\\ k = ${f(best, 5)}$`, T(`Bilangan bulat terdekat: ${answer}.`, `The nearest whole number: ${answer}.`)],
      };
    },
  },
  {
    id: 'qs-l-kode', level: 'qs-guna', lesson: 'qs-koreksi', title: T('Galat setelah koreksi', 'Error after correction'),
    make(rng) {
      const n = pick(rng, [3, 5, 7]); const e = int(rng, 1, 20); const answer = 100 * majority(n, e / 100); const need = (n + 1) / 2;
      return {
        given: { n, e }, unit: '%', answer,
        ask: T(`Kode pengulangan ${n} qubit, tiap qubit terbalik dengan peluang ${e}%. Sindromnya sempurna. Berapa peluang galat logisnya?`, `A repetition code on ${n} qubits, each flipping with probability ${e}%. The syndromes are perfect. What is the logical error probability?`),
        steps: [T(`Gagal kalau paling sedikit ${need} qubit terbalik.`, `It fails if at least ${need} qubits flip.`), `$p_L = \\sum_{j=${need}}^{${n}}\\binom{${n}}j(${e / 100})^j(${f(1 - e / 100)})^{${n}-j} = ${f(answer)}\\%$`],
      };
    },
  },
];
