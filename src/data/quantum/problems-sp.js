// Practice problems with random numbers for quantum physics 2, one per lesson; format in ../signals/problems.js.
// tests/spin.js works out every answer another way.
import { strength, tilted } from './graphs-sp.js';

const { PI, abs, cos, exp, floor, sin, sqrt } = Math;
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const deg = PI / 180;
/** A half-integer as LaTeX: 3 → \frac32, 4 → 2. */
const half = (n) => (n % 2 ? `${n < 0 ? '-' : ''}\\frac{${abs(n)}}2` : String(n / 2));
const complex = ([a, b]) => (b === 0 ? `${a}` : a === 0 ? `${b === 1 ? '' : b === -1 ? '-' : b}i` : `${a}${b < 0 ? '-' : '+'}${abs(b) === 1 ? '' : abs(b)}i`);

export const SP_PROBLEMS = [
  {
    id: 'sp-l-tebak', level: 'sp-keadaan', lesson: 'sp-variasi', title: T('Lebar tebakan terbaik', 'The best width of a guess'),
    make(rng) {
      const [A, B, k] = [int(rng, 1, 9), int(rng, 1, 9), pick(rng, [1, 2, 4, 6])]; const s = ((2 * A) / (k * B)) ** (1 / (k + 2)); const answer = A / s ** 2 + B * s ** k;
      return {
        given: { A, B, k }, unit: '', answer,
        ask: T(`Sebuah tebakan selebar $s$ memberi $E(s) = \\frac{${A}}{s^2} + ${B}s^{${k}}$ (dalam meV, $s$ dalam nm). Berapa batas atas terbaik untuk energi dasarnya, dalam meV?`, `A guess of width $s$ gives $E(s) = \\frac{${A}}{s^2} + ${B}s^{${k}}$ (in meV, $s$ in nm). What is the best upper bound on the ground energy, in meV?`),
        steps: [`$E' = 0:\\ s^{${k + 2}} = \\frac{2\\cdot${A}}{${k}\\cdot${B}},\\quad s = ${f(s)}$`, T(`$E = ${f(A / s ** 2)} + ${f(B * s ** k)} = ${f(answer)}$ meV. Cek virial: $2\\langle T\\rangle = ${k}\\langle V\\rangle$.`, `$E = ${f(A / s ** 2)} + ${f(B * s ** k)} = ${f(answer)}$ meV. Virial check: $2\\langle T\\rangle = ${k}\\langle V\\rangle$.`)],
      };
    },
  },
  {
    id: 'sp-l-magnet', level: 'sp-keadaan', lesson: 'sp-stern', title: T('Tiga magnet', 'Three magnets'),
    make(rng) {
      const [a, b] = [int(rng, 2, 16) * 10, int(rng, 2, 18) * 10]; const answer = cos((a * deg) / 2) ** 2 * cos(((b - a) * deg) / 2) ** 2;
      return {
        given: { a, b }, unit: '', answer: answer < 1e-12 ? 0 : answer,
        ask: T(`Spin $\\frac12$ yang pasti $+z$ masuk magnet bersudut $${a}^\\circ$ dari $z$. Yang $+$ masuk magnet bersudut $${b}^\\circ$ dari $z$ (bidang yang sama). Peluang $+$ di keduanya?`, `A spin $\\frac12$ that is surely $+z$ enters a magnet at $${a}^\\circ$ from $z$. The $+$ part enters a magnet at $${b}^\\circ$ from $z$ (same plane). The chance of $+$ at both?`),
        steps: [`$P_1 = \\cos^2${a / 2}^\\circ = ${f(cos((a * deg) / 2) ** 2)}$`, `$P_2 = \\cos^2\\frac{${b}^\\circ - ${a}^\\circ}2 = ${f(cos(((b - a) * deg) / 2) ** 2)}$`, `$P_1P_2 = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'sp-l-kemiripan', level: 'sp-keadaan', lesson: 'sp-vektor', title: T('Kemiripan dua vektor kompleks', 'The overlap of two complex vectors'),
    make(rng) {
      const z = () => { let v; do v = [int(rng, -3, 3), int(rng, -3, 3)]; while (!v[0] && !v[1]); return v; };
      const [u, v] = [[z(), z()], [z(), z()]]; let [re, im] = [0, 0]; u.forEach(([a, b], i) => { const [c, d] = v[i]; re += a * c + b * d; im += a * d - b * c; });
      const n = (w) => w.flat().reduce((s, x) => s + x * x, 0); const answer = (re * re + im * im) / (n(u) * n(v));
      return {
        given: { u, v }, unit: '', answer,
        ask: T(`$u = (${u.map(complex).join(',\\ ')})$ dan $v = (${v.map(complex).join(',\\ ')})$, belum dinormalkan. Kalau sistemnya di keadaan $u$, berapa peluang ditemukan di $v$?`, `$u = (${u.map(complex).join(',\\ ')})$ and $v = (${v.map(complex).join(',\\ ')})$, not normalised. If the system is in state $u$, what is the chance of finding it in $v$?`),
        steps: [T(`$\\langle v,u\\rangle$ dan $\\langle u,v\\rangle$ punya besar yang sama: $\\langle u,v\\rangle = ${complex([re, im])}$`, `$\\langle v,u\\rangle$ and $\\langle u,v\\rangle$ have the same size: $\\langle u,v\\rangle = ${complex([re, im])}$`), `$\\lVert u\\rVert^2 = ${n(u)},\\quad\\lVert v\\rVert^2 = ${n(v)}$`, `$P = \\frac{${re * re + im * im}}{${n(u)}\\cdot${n(v)}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'sp-l-fungsi', level: 'sp-keadaan', lesson: 'sp-spektral', title: T('Fungsi dari matriks', 'A function of a matrix'),
    make(rng) {
      const q = int(rng, 1, 5); const p = q + 2 * int(rng, 1, 3); const kind = pick(rng, ['sqrt', 'inv', 'exp']); const [a, b] = [(p * p + q * q) / 2, (p * p - q * q) / 2];
      const g = { sqrt: (x) => sqrt(x), inv: (x) => 1 / sqrt(x), exp: (x) => exp(-x / 20) }[kind]; const name = { sqrt: '\\sqrt H', inv: 'H^{-1/2}', exp: 'e^{-H/20}' }[kind];
      const answer = (g(p * p) + g(q * q)) / 2;
      return {
        given: { a, b, kind }, unit: '', answer,
        ask: T(`$H = \\begin{bmatrix}${a}&${b}\\\\${b}&${a}\\end{bmatrix}$. Berapa isi kiri atas $${name}$?`, `$H = \\begin{bmatrix}${a}&${b}\\\\${b}&${a}\\end{bmatrix}$. What is the top left entry of $${name}$?`),
        steps: [T(`Nilai eigennya $${a}\\pm${b}$: $${p * p}$ dan $${q * q}$, dengan proyektor $\\frac12\\begin{bmatrix}1&\\pm1\\\\\\pm1&1\\end{bmatrix}$.`, `The eigenvalues are $${a}\\pm${b}$: $${p * p}$ and $${q * q}$, with projectors $\\frac12\\begin{bmatrix}1&\\pm1\\\\\\pm1&1\\end{bmatrix}$.`), T(`Kiri atasnya rata-rata kedua nilai fungsi: $\\frac{${f(g(p * p))} + ${f(g(q * q))}}2 = ${f(answer)}$`, `The top left entry is the mean of the two function values: $\\frac{${f(g(p * p))} + ${f(g(q * q))}}2 = ${f(answer)}$`)],
      };
    },
  },
  {
    id: 'sp-l-kuat', level: 'sp-gerak', lesson: 'sp-dirac', title: T('Kekuatan garis yang tersisa', 'The strength that is left'),
    make(rng) {
      const k = int(rng, 1, 5); const n = k + pick(rng, [1, 3]); let below = 0; for (let j = 1; j < k; j++) below += strength(j, k); const answer = 1 - below - strength(n, k);
      return {
        given: { k, n }, unit: '', answer,
        ask: T(`Elektron di kotak berada di tingkat $${k}$. Berapa jumlah kekuatan osilator $f$ untuk semua transisi **naik** selain ke $n = ${n}$? ($f_{nk} = \\frac{64n^2k^2}{\\pi^2(n^2-k^2)^3}$ kalau $n-k$ ganjil, selain itu 0.)`, `An electron in a box is in level $${k}$. What is the sum of the oscillator strengths $f$ over all **upward** transitions except to $n = ${n}$? ($f_{nk} = \\frac{64n^2k^2}{\\pi^2(n^2-k^2)^3}$ for odd $n-k$, otherwise 0.)`),
        steps: [T(`Transisi turun: $${f(below)}$. Total semuanya 1, jadi yang naik $${f(1 - below)}$.`, `Downward transitions: $${f(below)}$. Everything adds up to 1, so upward ones give $${f(1 - below)}$.`), `$f_{${n},${k}} = ${f(strength(n, k))}$`, `$${f(1 - below)} - ${f(strength(n, k))} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'sp-l-takpasti', level: 'sp-gerak', lesson: 'sp-cocok', title: T('Dua sebaran sekaligus', 'Two spreads at once'),
    make(rng) {
      const [t, p] = [int(rng, 1, 17) * 10, int(rng, 0, 23) * 15]; const [x, y] = [sin(t * deg) * cos(p * deg), sin(t * deg) * sin(p * deg)]; const answer = sqrt((1 - x * x) * (1 - y * y));
      return {
        given: { t, p }, unit: '', answer: answer < 1e-7 ? 0 : answer,
        ask: T(`Spin $\\frac12$ murni, panah Bloch di $\\theta = ${t}^\\circ$, $\\varphi = ${p}^\\circ$. Berapa $\\Delta\\sigma_x\\,\\Delta\\sigma_y$?`, `A pure spin $\\frac12$ with its Bloch arrow at $\\theta = ${t}^\\circ$, $\\varphi = ${p}^\\circ$. What is $\\Delta\\sigma_x\\,\\Delta\\sigma_y$?`),
        steps: [`$x = \\sin\\theta\\cos\\varphi = ${f(x)},\\quad y = \\sin\\theta\\sin\\varphi = ${f(y)}$`, `$\\sqrt{(1-x^2)(1-y^2)} = ${f(answer)}$`, T(`Batas Heisenberg: $|\\cos\\theta| = ${f(abs(cos(t * deg)))}$.`, `Heisenberg's bound: $|\\cos\\theta| = ${f(abs(cos(t * deg)))}$.`)],
      };
    },
  },
  {
    id: 'sp-l-landau', level: 'sp-gerak', lesson: 'sp-waktu', title: T('Energi tingkat Landau', 'The energy of a Landau level'),
    make(rng) {
      const [B, m, n] = [int(rng, 2, 15), pick(rng, [0.014, 0.023, 0.067, 0.19]), int(rng, 2, 12)]; const gap = (0.1157676 * B) / m; const answer = gap * (n + 0.5);
      return {
        given: { B, m, n }, unit: '', answer,
        ask: T(`Elektron dengan massa efektif $${m}\\,m_e$ di medan $${B}$ T. Berapa energi tingkat Landau $n = ${n}$, dalam meV? ($\\frac{\\hbar e}{m_e} = 0.11577$ meV/T)`, `Electrons of effective mass $${m}\\,m_e$ in a field of $${B}$ T. What is the energy of the Landau level $n = ${n}$, in meV? ($\\frac{\\hbar e}{m_e} = 0.11577$ meV/T)`),
        steps: [`$\\hbar\\omega_c = \\frac{0.11577\\cdot${B}}{${m}} = ${f(gap)}$ meV`, `$E = \\hbar\\omega_c\\left(${n} + \\frac12\\right) = ${f(answer)}$ meV`],
      };
    },
  },
  {
    id: 'sp-l-geser', level: 'sp-gerak', lesson: 'sp-koheren', title: T('Jebakan yang melompat', 'A trap that jumps'),
    make(rng) {
      const [w, d, n] = [int(rng, 5, 15), int(rng, 5, 30), int(rng, 0, 3)]; const m = (d / (2 * w)) ** 2; const fact = [1, 1, 2, 6][n]; const answer = (exp(-m) * m ** n) / fact;
      return {
        given: { w, d, n }, unit: '', answer,
        ask: T(`Ion di keadaan dasar jebakan dengan $\\Delta x = ${w}$ nm. Pusat jebakannya tiba-tiba bergeser $${d}$ nm. Berapa peluang ia punya tepat $${n}$ kuantum getaran?`, `An ion is in the ground state of a trap with $\\Delta x = ${w}$ nm. The centre of the trap suddenly shifts by $${d}$ nm. What is the chance that it holds exactly $${n}$ quanta of vibration?`),
        steps: [`$|\\alpha|^2 = \\left(\\frac{${d}}{2\\cdot${w}}\\right)^2 = ${f(m)}$`, `$P(${n}) = e^{-|\\alpha|^2}\\frac{|\\alpha|^{${2 * n}}}{${n}!} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'sp-l-lewat', level: 'sp-gerak', lesson: 'sp-amonia', title: T('Menyapu melewati celah', 'Sweeping through a gap'),
    make(rng) {
      const [g, v] = [int(rng, 5, 30) / 10, int(rng, 2, 40) * 5]; const x = (PI * PI * g * g) / v; const answer = 100 * exp(-x);
      return {
        given: { g, v }, unit: '%', answer,
        ask: T(`Jarak terkecil dua tingkat $${g}$ MHz ($\\frac{2V}h$). Beda frekuensinya disapu dengan laju $${v}$ MHz/µs. Berapa peluang sistem **melompati** celahnya (tetap jenisnya)?`, `The smallest gap of two levels is $${g}$ MHz ($\\frac{2V}h$). Their frequency difference is swept at $${v}$ MHz/µs. What is the chance that the system **jumps** the gap (keeps its character)?`),
        steps: [`$\\frac{2\\pi V^2}{\\hbar v} = \\frac{\\pi^2\\cdot${g}^2}{${v}} = ${f(x)}$`, `$P = e^{-${f(x)}} = ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'sp-l-jarak', level: 'sp-gabung', lesson: 'sp-tensor', title: T('Jarak dua partikel kembar', 'The distance of two identical particles'),
    make(rng) {
      const n = int(rng, 1, 3); const k = n + int(rng, 1, 3); const a = int(rng, 4, 20); const kind = pick(rng, [1, -1]); const sq = (j) => 1 / 3 - 1 / (2 * PI * PI * j * j);
      const x = (k - n) % 2 ? (8 * n * k) / (PI * PI * (k * k - n * n) ** 2) : 0; const answer = a * sqrt(sq(n) + sq(k) - 0.5 - 2 * kind * x * x); const [id, en] = kind > 0 ? ['boson', 'bosons'] : ['fermion (spin searah)', 'fermions (aligned spins)'];
      return {
        given: { n, k, a, kind }, unit: '', answer,
        ask: T(`Dua ${id} identik di kotak selebar $${a}$ nm, di tingkat $${n}$ dan $${k}$. Berapa akar rata-rata kuadrat jaraknya, dalam nm?`, `Two identical ${en} in a box $${a}$ nm wide, in levels $${n}$ and $${k}$. What is their root mean square distance, in nm?`),
        steps: [`$\\frac{\\langle x^2\\rangle_{${n}} + \\langle x^2\\rangle_{${k}}}{a^2} - \\frac12 = ${f(sq(n) + sq(k) - 0.5)}$`, x ? `$\\frac{|\\langle${n}|x|${k}\\rangle|}a = \\frac{8\\cdot${n}\\cdot${k}}{\\pi^2(${k * k}-${n * n})^2} = ${f(x)}$` : T(`Paritasnya sama, jadi $\\langle${n}|x|${k}\\rangle = 0$.`, `Equal parity, so $\\langle${n}|x|${k}\\rangle = 0$.`), `$${a}\\sqrt{${f(sq(n) + sq(k) - 0.5)} ${kind > 0 ? '-' : '+'} 2\\cdot${f(x * x)}} = ${f(answer)}$ nm`],
      };
    },
  },
  {
    id: 'sp-l-detektor', level: 'sp-gabung', lesson: 'sp-bell', title: T('Uji Bell yang nggak sempurna', 'An imperfect Bell test'),
    make(rng) {
      const [v, e] = [int(rng, 80, 100) / 100, int(rng, 75, 99) / 100]; const answer = 2 * sqrt(2) * v * e * e + 2 * (1 - e) ** 2;
      return {
        given: { v, e }, unit: '', answer,
        ask: T(`Pasangan Bell berkemurnian $${v}$ diukur dengan detektor berefisiensi $${Math.round(100 * e)}\\%$; yang hilang dicatat $+1$. Berapa $S$ di sudut CHSH terbaik?`, `Bell pairs of purity $${v}$ are measured with detectors of efficiency $${Math.round(100 * e)}\\%$; misses are recorded as $+1$. What is $S$ at the best CHSH angles?`),
        steps: [T('Keduanya tertangkap: $2\\sqrt2\\,v$. Keduanya hilang: 2. Satu saja: 0.', 'Both caught: $2\\sqrt2\\,v$. Both missed: 2. Only one: 0.'), `$S = ${f(e * e)}\\cdot${f(2 * sqrt(2) * v)} + 2\\cdot${f((1 - e) ** 2)} = ${f(answer)}$`, answer > 2 ? T('Di atas 2: lokalitas gagal.', 'Above 2: locality fails.') : T('Nggak di atas 2: penjelasan klasik masih mungkin.', 'Not above 2: a classical explanation is still possible.')],
      };
    },
  },
  {
    id: 'sp-l-miring', level: 'sp-gabung', lesson: 'sp-sudut', title: T('Spin besar yang miring', 'A large spin at an angle'),
    make(rng) {
      const j2 = int(rng, 2, 7); const up = int(rng, 0, j2); const th = int(rng, 2, 10) * 15; const answer = tilted(j2, up, th * deg); const m2 = 2 * up - j2; let c = 1; for (let i = 0; i < up; i++) c = (c * (j2 - i)) / (i + 1);
      return {
        given: { j2, m2, th }, unit: '', answer,
        ask: T(`Spin $j = ${half(j2)}$ menunjuk $${th}^\\circ$ dari $z$ (pasti $m = j$ di arah itu). Berapa peluang $m = ${half(m2)}$ di $z$?`, `A spin $j = ${half(j2)}$ points $${th}^\\circ$ from $z$ (surely $m = j$ along that direction). What is the chance of $m = ${half(m2)}$ along $z$?`),
        steps: [T(`Sama dengan $${j2}$ spin $\\frac12$ searah, $${up}$ di antaranya $\\uparrow$.`, `The same as $${j2}$ aligned spins $\\frac12$, of which $${up}$ give $\\uparrow$.`), `$P = ${Math.round(c)}\\cdot\\cos^{${2 * up}}${th / 2}^\\circ\\sin^{${2 * (j2 - up)}}${th / 2}^\\circ = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'sp-l-gabung', level: 'sp-gabung', lesson: 'sp-jumlah', title: T('Energi dua panah', 'The energy of two arrows'),
    make(rng) {
      const [a, b] = [int(rng, 1, 6), int(rng, 1, 4)]; const low = abs(a - b); const J = low + 2 * int(rng, 0, Math.min(a, b)); const A = int(rng, 2, 40) * 5; const c = (x) => (x / 2) * (x / 2 + 1); const dot = (c(J) - c(a) - c(b)) / 2; const answer = A * dot;
      return {
        given: { a, b, J, A }, unit: '', answer,
        ask: T(`$H = \\frac A{\\hbar^2}\\mathbf J_1\\cdot\\mathbf J_2$ dengan $j_1 = ${half(a)}$, $j_2 = ${half(b)}$, $A = ${A}$ µeV. Berapa energi tingkat $J = ${half(J)}$, dalam µeV?`, `$H = \\frac A{\\hbar^2}\\mathbf J_1\\cdot\\mathbf J_2$ with $j_1 = ${half(a)}$, $j_2 = ${half(b)}$, $A = ${A}$ µeV. What is the energy of the level $J = ${half(J)}$, in µeV?`),
        steps: [`$\\mathbf J_1\\cdot\\mathbf J_2 = \\frac{\\hbar^2}2\\left(${c(J)} - ${c(a)} - ${c(b)}\\right) = ${f(dot)}\\,\\hbar^2$`, `$E = ${A}\\cdot(${f(dot)}) = ${f(answer)}$ µeV`],
      };
    },
  },
];
