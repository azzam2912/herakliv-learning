// Practice problems with random numbers for quantum computing, one per lesson; format in ../signals/problems.js.
// tests/qcomputing.js works out every answer another way.
import { bb84, reads } from './graphs-qc.js';

const { PI, abs, asin, ceil, floor, log, log2, round, sin, sqrt } = Math;
const cos = (d) => Math.cos((d * PI) / 180);
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const pw = (x, d = 3) => { const [m, e] = x.toExponential(d - 1).split('e'); return `${m}\\times10^{${Number(e)}}`; };
const bits = (x, n) => x.toString(2).padStart(n, '0');
const ones = (x) => bits(x, 1).split('1').length - 1;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const order = (a, N) => { let [r, x] = [1, a % N]; while (x !== 1) { x = (x * a) % N; r += 1; } return r; };
/** The checks of the five-qubit code; a Pauli error is a string of letters such as '1XZ11'. */
const CHECKS = ['XZZX1', '1XZZX', 'X1XZZ', 'ZX1XZ'];
const clash = (a, b) => [...a].filter((c, i) => c !== '1' && b[i] !== '1' && c !== b[i]).length % 2;
/** Continued fraction digits of a/b. */
const digits = (a, b) => (b ? [floor(a / b), ...digits(b, a % b)] : []);

export const QC_PROBLEMS = [
  {
    id: 'qc-l-bennett', level: 'qc-dasar', lesson: 'qc-klasik', title: T('Panas dari bit sampah', 'Heat from garbage bits'),
    make(rng) {
      const [G, r, K] = [int(rng, 2, 90) * 1000, int(rng, 1, 9), pick(rng, [77, 300, 350])]; const answer = G * r * 1e9 * 1.380649e-23 * K * log(2) * 1e9;
      return {
        given: { G, r, K }, unit: '', answer,
        ask: T(`Sebuah rangkaian menghapus $${G}$ bit tiap hitungan dan bekerja $${r}\\times10^9$ kali per detik di ${K} K. Berapa daya minimum menurut Landauer, dalam nW?`, `A circuit erases $${G}$ bits per computation and runs $${r}\\times10^9$ times a second at ${K} K. What is the least power by Landauer's principle, in nW?`),
        steps: [`$k_BT\\ln2 = ${pw(1.380649e-23 * K * log(2))}$ J`, `$P = ${G}\\cdot${r}\\times10^9\\cdot${pw(1.380649e-23 * K * log(2))} = ${f(answer)}$ nW`, T('Dengan cara Bennett sampahnya dibatalkan, jadi batas ini hilang.', "Bennett's method uncomputes the garbage, so this limit goes away.")],
      };
    },
  },
  {
    id: 'qc-l-tukar', level: 'qc-dasar', lesson: 'qc-daftar', title: T('Swap test berulang', 'Repeated swap tests'),
    make(rng) {
      const [a, K] = [int(rng, 2, 17) * 5, int(rng, 1, 6)]; const p = (1 + cos(a) ** 2) / 2; const answer = 1 - p ** K;
      return {
        given: { a, K }, unit: '', answer,
        ask: T(`$|a\\rangle = |0\\rangle$ dan $|b\\rangle = \\cos${a}^\\circ|0\\rangle + \\sin${a}^\\circ|1\\rangle$. Berapa peluang swap test memberi 1 minimal sekali dalam ${K} percobaan?`, `$|a\\rangle = |0\\rangle$ and $|b\\rangle = \\cos${a}^\\circ|0\\rangle + \\sin${a}^\\circ|1\\rangle$. What is the chance that a swap test gives 1 at least once in ${K} tries?`),
        steps: [`$P(0) = \\frac{1 + \\cos^2${a}^\\circ}2 = ${f(p)}$`, `$1 - ${f(p)}^{${K}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qc-l-gerbangt', level: 'qc-dasar', lesson: 'qc-universal', title: T('Anggaran gerbang T', 'A budget of T gates'),
    make(rng) {
      const [m, e, E] = [int(rng, 1, 9), int(rng, 3, 9), pick(rng, [1, 2, 5])]; const R = m * 10 ** e; const eps = E / 100 / R; const each = 3 * log2(1 / eps); const answer = (R * each) / 1e6;
      return {
        given: { m, e, E }, unit: '', answer,
        ask: T(`Sebuah algoritma punya $${m}\\times10^{${e}}$ putaran dan boleh meleset total ${E}%. Tiap putaran seteliti $\\varepsilon$ butuh $3\\log_2\\frac1\\varepsilon$ gerbang $T$. Berapa **juta** gerbang $T$ seluruhnya?`, `An algorithm has $${m}\\times10^{${e}}$ rotations and may be off by ${E}% in total. A rotation of precision $\\varepsilon$ takes $3\\log_2\\frac1\\varepsilon$ gates $T$. How many **million** $T$ gates in all?`),
        steps: [T('Galat dijumlahkan, jadi tiap putaran dapat jatah yang sama.', 'Errors add, so every rotation gets an equal share.'), `$\\varepsilon = ${pw(eps)},\\quad 3\\log_2\\frac1\\varepsilon = ${f(each)}$`, T(`$${m}\\times10^{${e}}\\cdot${f(each)} = ${f(answer)}$ juta`, `$${m}\\times10^{${e}}\\cdot${f(each)} = ${f(answer)}$ million`)],
      };
    },
  },
  {
    id: 'qc-l-spektrum', level: 'qc-dasar', lesson: 'qc-orakel', title: T('Spektrum dari tabel', 'A spectrum from a table'),
    make(rng) {
      const table = bits(int(rng, 1, 254), 8); let z = int(rng, 0, 7); const at = (y) => [...table].reduce((s, b, x) => s + 1 - 2 * ((Number(b) + ones(x & y)) % 2), 0);
      if (rng() < 0.8) while (!at(z)) z = (z + 1) % 8; // mostly outcomes that can happen
      const sum = at(z); const answer = (sum / 8) ** 2;
      return {
        given: { table, z }, unit: '', answer,
        ask: T(`Nilai $f$ untuk $x = 000, 001, \\ldots, 111$ berturut-turut adalah ${table}. Hadamard, satu panggilan fase, Hadamard, ukur. Berapa peluang hasilnya ${bits(z, 3)}?`, `The values of $f$ for $x = 000, 001, \\ldots, 111$ are ${table} in order. Hadamards, one phase call, Hadamards, measure. What is the chance of the outcome ${bits(z, 3)}?`),
        steps: [T(`Hitung masukan dengan $f(x) = x\\cdot z$: ada ${4 + sum / 2} dari 8.`, `Count the inputs with $f(x) = x\\cdot z$: ${4 + sum / 2} of 8.`), `$\\hat f(z) = \\frac{${4 + sum / 2} - ${4 - sum / 2}}8 = ${f(sum / 8)}$`, `$P = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qc-l-geser', level: 'qc-periode', lesson: 'qc-simon', title: T('Rahasia dari persamaan', 'A secret from equations'),
    make(rng) {
      const s = int(rng, 1, 31); const ys = []; const seen = new Set([0]); // collect independent y with y·s = 0
      while (ys.length < 4) { const y = int(rng, 1, 31); if (ones(y & s) % 2 || seen.has(y)) continue; ys.push(y); [...seen].forEach((v) => seen.add(v ^ y)); }
      return {
        given: { ys }, unit: '', answer: s,
        ask: T(`Rangkaian Simon pada 5 bit memberi ${ys.map((y) => bits(y, 5)).join(', ')}. Berapa $s$, dibaca sebagai bilangan biner dan ditulis desimal?`, `Simon's circuit on 5 bits gives ${ys.map((y) => bits(y, 5)).join(', ')}. What is $s$, read as a binary number and written in decimal?`),
        steps: [T('Tiap hasil memberi $y\\cdot s = 0$ mod 2. Kurangi baris satu sama lain sampai tiap persamaan tinggal pendek.', 'Each outcome says $y\\cdot s = 0$ mod 2. Subtract rows from each other until each equation is short.'), T(`Satu-satunya yang bukan nol: $s = ${bits(s, 5)} = ${s}$.`, `The only nonzero solution: $s = ${bits(s, 5)} = ${s}$.`), ...ys.slice(0, 1).map((y) => T(`Cek yang pertama: ${bits(y, 5)} dan ${bits(s, 5)} punya ${ones(y & s)} angka 1 bersama, genap.`, `Check the first: ${bits(y, 5)} and ${bits(s, 5)} share ${ones(y & s)} ones, an even number.`))],
      };
    },
  },
  {
    id: 'qc-l-sisir', level: 'qc-periode', lesson: 'qc-fourier', title: T('Puncak dari sisir', 'Peaks from a comb'),
    make(rng) {
      const n = int(rng, 4, 6); const N = 2 ** n; const r = pick(rng, [3, 5, 7]); const x0 = int(rng, 0, r - 1); const A = ceil((N - x0) / r); const k = round((int(rng, 1, r - 1) * N) / r); const answer = (sin((PI * A * r * k) / N) / sin((PI * r * k) / N)) ** 2 / (N * A);
      return {
        given: { N, r, x0, k }, unit: '', answer,
        ask: T(`Keadaannya superposisi rata dari $x = ${x0}, ${x0 + r}, ${x0 + 2 * r}, \\ldots$ (di bawah ${N}). Setelah transformasi Fourier dengan $N = ${N}$, berapa peluang terbaca $${k}$?`, `The state is an even superposition of $x = ${x0}, ${x0 + r}, ${x0 + 2 * r}, \\ldots$ (below ${N}). After the Fourier transform with $N = ${N}$, what is the chance of reading $${k}$?`),
        steps: [T(`Ada $A = ${A}$ suku. Awalnya, $${x0}$, cuma memberi fase.`, `There are $A = ${A}$ terms. The start, $${x0}$, only gives a phase.`), `$P = \\frac1{NA}\\left(\\frac{\\sin(\\pi A\\cdot${r}\\cdot${k}/${N})}{\\sin(\\pi\\cdot${r}\\cdot${k}/${N})}\\right)^2 = ${f(answer)}$`, T(`Bandingkan dengan $\\frac1r = ${f(1 / r)}$ kalau periodenya pas.`, `Compare with $\\frac1r = ${f(1 / r)}$ if the period had fitted.`)],
      };
    },
  },
  {
    id: 'qc-l-fase', level: 'qc-periode', lesson: 'qc-fase', title: T('Peluang bacaan fase', 'The chance of a phase reading'),
    make(rng) {
      const [t, c] = [int(rng, 3, 7), int(rng, 5, 95)]; const phi = c / 100; const N = 2 ** t; const near = floor(phi * N) + int(rng, 0, 1); const k = near % N; const d = N * phi - near; const answer = reads(phi, t, k);
      return {
        given: { phi, t, k }, unit: '', answer,
        ask: T(`Fase $\\varphi = ${phi}$ ditaksir dengan ${t} qubit pencacah. Berapa peluang terbaca $k = ${k}$?`, `The phase $\\varphi = ${phi}$ is estimated with ${t} counting qubits. What is the chance of reading $k = ${k}$?`),
        steps: [`$\\delta = ${N}\\cdot${phi} - ${near} = ${f(d)}$`, abs(d) < 1e-9 ? T('Pas, jadi pasti.', 'An exact fit, so it is certain.') : `$P = \\frac{\\sin^2(\\pi\\delta)}{4^{${t}}\\sin^2(\\pi\\delta/${N})} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qc-l-orde', level: 'qc-periode', lesson: 'qc-shor', title: T('Dari bacaan ke orde', 'From a reading to an order'),
    make(rng) {
      const N = pick(rng, [21, 33, 35, 39, 51, 55, 57, 65]); let [a, r] = [0, 0]; do { a = int(rng, 2, N - 2); r = gcd(a, N) === 1 ? order(a, N) : 0; } while (r < 3);
      const t = ceil(log2(N * N)); let s = int(rng, 1, r - 1); while (gcd(s, r) !== 1) s = (s % (r - 1)) + 1; const k = round((s * 2 ** t) / r); const cf = digits(k, 2 ** t);
      return {
        given: { N, a, t, k }, unit: '', answer: r,
        ask: T(`Algoritma Shor dengan $N = ${N}$, $a = ${a}$, dan ${t} qubit pencacah membaca $k = ${k}$. Berapa orde $r$ dari $a$ modulo $N$?`, `Shor's algorithm with $N = ${N}$, $a = ${a}$ and ${t} counting qubits reads $k = ${k}$. What is the order $r$ of $a$ modulo $N$?`),
        steps: [`$\\frac{${k}}{${2 ** t}} = [${cf[0]};${cf.slice(1).join(',')}]$`, T(`Hampiran terakhir dengan penyebut di bawah ${N} dan selisih di bawah $\\frac1{2N^2}$: $\\frac{${s}}{${r}}$.`, `The last convergent with a denominator below ${N} and a distance below $\\frac1{2N^2}$: $\\frac{${s}}{${r}}$.`), T(`Cek: $${a}^{${r}}$ mod $${N}$ $= 1$ ✓.`, `Check: $${a}^{${r}}$ mod $${N}$ $= 1$ ✓.`)],
      };
    },
  },
  {
    id: 'qc-l-perkuat', level: 'qc-cari', lesson: 'qc-grover', title: T('Memperkuat peluang', 'Amplifying a chance'),
    make(rng) {
      const pc = int(rng, 1, 30); const th = asin(sqrt(pc / 100)); const k = int(rng, 1, Math.max(1, round(PI / (4 * th) - 0.5))); const answer = sin((2 * k + 1) * th) ** 2;
      return {
        given: { pc, k }, unit: '', answer,
        ask: T(`Sebuah rangkaian berhasil dengan peluang ${pc}%. Setelah ${k} putaran penguatan amplitudo, berapa peluang berhasilnya?`, `A circuit succeeds with probability ${pc}%. After ${k} rounds of amplitude amplification, what is its chance of success?`),
        steps: [`$\\vartheta = \\arcsin\\sqrt{${pc / 100}} = ${f((th * 180) / PI)}^\\circ$`, `$\\sin^2(${2 * k + 1}\\cdot${f((th * 180) / PI)}^\\circ) = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qc-l-cacah', level: 'qc-cari', lesson: 'qc-hitung', title: T('Membaca jumlah jawaban', 'Reading the number of answers'),
    make(rng) {
      const [n, t] = [int(rng, 8, 16), int(rng, 5, 9)]; const [N, P] = [2 ** n, 2 ** t]; let k = int(rng, 1, floor(P / 4)); const other = rng() < 0.4; const answer = N * sin((PI * k) / P) ** 2; if (other) k = P - k;
      return {
        given: { N, P, k }, unit: '', answer,
        ask: T(`Penghitungan kuantum di antara $N = ${N}$ kemungkinan dengan ${t} qubit pencacah membaca $k = ${k}$. Berapa taksiran banyaknya jawaban?`, `Quantum counting over $N = ${N}$ possibilities with ${t} counting qubits reads $k = ${k}$. What is the estimated number of answers?`),
        steps: [other ? T(`Bacaan di atas $\\frac P2$ datang dari fase $-2\\vartheta$: sama dengan ${P - k}.`, `A reading above $\\frac P2$ comes from the phase $-2\\vartheta$: the same as ${P - k}.`) : `$2\\vartheta = 2\\pi\\frac{${k}}{${P}}$`, `$\\tilde M = N\\sin^2\\frac{${k}\\pi}{${P}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qc-l-ruas', level: 'qc-cari', lesson: 'qc-teleport', title: T('Teleportasi lewat banyak ruas', 'Teleporting over many links'),
    make(rng) {
      const [Fp, n] = [int(rng, 86, 99), int(rng, 2, 10)]; const w = (4 * Fp / 100 - 1) / 3; const F = (3 * w ** n + 1) / 4; const answer = (2 * F + 1) / 3;
      return {
        given: { Fp, n }, unit: '', answer,
        ask: T(`${n} pasangan Bell berkemiripan ${Fp / 100} (tiga galatnya sama besar) disambung jadi satu, lalu dipakai untuk teleportasi. Berapa kemiripan rata-ratanya?`, `${n} Bell pairs of fidelity ${Fp / 100} (with three equal errors) are joined into one and used for teleportation. What is the mean fidelity?`),
        steps: [`$w = \\frac{4F - 1}3 = ${f(w)},\\quad w^{${n}} = ${f(w ** n)}$`, `$F_{${n}} = \\frac{3w^{${n}} + 1}4 = ${f(F)}$`, T(`$\\frac{2F_{${n}} + 1}3 = ${f(answer)}$ (tanpa keterikatan paling tinggi $\\frac23$)`, `$\\frac{2F_{${n}} + 1}3 = ${f(answer)}$ (at most $\\frac23$ without entanglement)`)],
      };
    },
  },
  {
    id: 'qc-l-celah', level: 'qc-cari', lesson: 'qc-model', title: T('Celah di tengah jalan', 'The gap along the way'),
    make(rng) {
      const [n, sp] = [int(rng, 1, 8), int(rng, 5, 95)]; const N = 2 ** n; const s = sp / 100; const answer = sqrt(1 - 4 * (1 - 1 / N) * s * (1 - s));
      return {
        given: { N, s }, unit: '', answer,
        ask: T(`Pencarian adiabatik di antara $N = ${N}$ kemungkinan: $H = (1-s)(1 - |v\\rangle\\langle v|) + s(1 - |w\\rangle\\langle w|)$. Berapa celah antara dua tingkat terendah di $s = ${s}$?`, `Adiabatic search over $N = ${N}$ possibilities: $H = (1-s)(1 - |v\\rangle\\langle v|) + s(1 - |w\\rangle\\langle w|)$. What is the gap between the two lowest levels at $s = ${s}$?`),
        steps: [T('Cuma bidang $|v\\rangle$, $|w\\rangle$ yang ikut, dengan $\\langle v|w\\rangle^2 = \\frac1N$.', 'Only the plane of $|v\\rangle$ and $|w\\rangle$ matters, with $\\langle v|w\\rangle^2 = \\frac1N$.'), `$g = \\sqrt{1 - 4\\cdot${f(1 - 1 / N)}\\cdot${s}\\cdot${f(1 - s)}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qc-l-campur', level: 'qc-kode', lesson: 'qc-kanal', title: T('Keterikatan yang tersisa', 'How much entanglement'),
    make(rng) {
      const [pc, a] = [int(rng, 1, 9) * 5, int(rng, 1, 6) * 15]; const p = pc / 100; const det = p * (1 - p) * (1 - cos(a) ** 2); const l = 0.5 + sqrt(0.25 - det); const answer = -l * log2(l) - (1 - l) * log2(1 - l);
      return {
        given: { p, a }, unit: '', answer,
        ask: T(`$|\\psi\\rangle = \\sqrt{${f(1 - p)}}\\,|0\\rangle|0\\rangle + \\sqrt{${p}}\\,|1\\rangle|b\\rangle$ dengan $|b\\rangle = \\cos${a}^\\circ|0\\rangle + \\sin${a}^\\circ|1\\rangle$. Berapa bit entropi keterikatannya?`, `$|\\psi\\rangle = \\sqrt{${f(1 - p)}}\\,|0\\rangle|0\\rangle + \\sqrt{${p}}\\,|1\\rangle|b\\rangle$ with $|b\\rangle = \\cos${a}^\\circ|0\\rangle + \\sin${a}^\\circ|1\\rangle$. How many bits of entanglement entropy does it have?`),
        steps: [`$\\det\\rho_A = ${f(1 - p)}\\cdot${p}\\cdot\\sin^2${a}^\\circ = ${f(det)}$`, `$\\lambda = \\frac12 + \\sqrt{\\frac14 - ${f(det)}} = ${f(l)}$`, `$h(\\lambda) = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qc-l-hilang', level: 'qc-kode', lesson: 'qc-syarat', title: T('Selamat dari kehilangan', 'Surviving losses'),
    make(rng) {
      const [n, k, d] = pick(rng, [[4, 2, 2], [5, 1, 3], [7, 1, 3], [6, 4, 2], [8, 3, 3], [11, 1, 5]]); const pc = int(rng, 2, 25); const p = pc / 100; let [answer, c] = [0, 1]; for (let j = 0; j < d; j++) { answer += c * p ** j * (1 - p) ** (n - j); c = (c * (n - j)) / (j + 1); }
      return {
        given: { n, d, p }, unit: '', answer,
        ask: T(`Tiap qubit dari kode $[[${n},${k},${d}]]$ hilang dengan peluang ${pc}%, dan letaknya diketahui. Berapa peluang yang hilang masih sedikit sehingga isinya **pasti** bisa dipulihkan?`, `Each qubit of a code $[[${n},${k},${d}]]$ is lost with probability ${pc}%, at a known place. What is the chance that so few are lost that the content can **surely** be recovered?`),
        steps: [T(`Jarak ${d} memulihkan sampai ${d - 1} yang hilang.`, `Distance ${d} recovers up to ${d - 1} losses.`), `$\\sum_{j=0}^{${d - 1}}\\binom{${n}}j${p}^j\\cdot${f(1 - p)}^{${n}-j} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'qc-l-sindrom', level: 'qc-kode', lesson: 'qc-stabil', title: T('Sindrom kode lima qubit', 'Syndromes of the five-qubit code'),
    make(rng) {
      const e = Array(5).fill('1'); const i = int(rng, 0, 4); e[i] = pick(rng, ['X', 'Y', 'Z']); if (rng() < 0.6) e[(i + int(rng, 1, 4)) % 5] = pick(rng, ['X', 'Y', 'Z']); const error = e.join(''); const syn = CHECKS.map((c) => clash(c, error)); const answer = parseInt(syn.join(''), 2);
      return {
        given: { error }, unit: '', answer,
        ask: T(`Kode lima qubit punya pemeriksaan $XZZX1$, $1XZZX$, $X1XZZ$, $ZX1XZ$. Terjadi galat $${error}$. Tulis sindromnya sebagai 4 bit (1 kalau hasilnya $-1$, pemeriksaan pertama paling kiri), lalu ubah ke desimal.`, `The five-qubit code has the checks $XZZX1$, $1XZZX$, $X1XZZ$, $ZX1XZ$. The error $${error}$ occurs. Write its syndrome as 4 bits (1 where the result is $-1$, first check on the left) and convert it to decimal.`),
        steps: [T('Di tiap pemeriksaan, hitung tempat yang hurufnya sama-sama bukan 1 dan berbeda. Ganjil berarti $-1$.', 'For each check, count the places where both letters are not 1 and differ. An odd number means $-1$.'), CHECKS.map((c, j) => `$${c}: ${syn[j]}$`).join(', '), `$${syn.join('')}_2 = ${answer}$`],
      };
    },
  },
  {
    id: 'qc-l-permukaan', level: 'qc-kode', lesson: 'qc-toleran', title: T('Ukuran kode permukaan', 'The size of a surface code'),
    make(rng) {
      const [p, g, m] = [int(rng, 5, 40) / 10, int(rng, 6, 14), int(rng, 1, 40) * 50]; let d = 3; while (0.1 * (p / 10) ** ((d + 1) / 2) > 10 ** -g * (1 + 1e-9)) d += 2; const answer = (m * (2 * d * d - 1)) / 1e6; const need = (1 - g) / Math.log10(p / 10);
      return {
        given: { p, g, m }, unit: '', answer,
        ask: T(`Gerbang fisik gagal dengan peluang $${p}\\times10^{-3}$, dan $p_L = 0.1\\left(\\frac p{0.01}\\right)^{(d+1)/2}$. Mesin dengan ${m} qubit logis butuh $p_L\\le10^{-${g}}$. Dengan $d$ ganjil terkecil dan $2d^2 - 1$ qubit per qubit logis, berapa **juta** qubit fisik?`, `Physical gates fail with probability $${p}\\times10^{-3}$, and $p_L = 0.1\\left(\\frac p{0.01}\\right)^{(d+1)/2}$. A machine with ${m} logical qubits needs $p_L\\le10^{-${g}}$. With the smallest odd $d$ and $2d^2 - 1$ qubits per logical qubit, how many **million** physical qubits?`),
        steps: [`$\\frac{d+1}2 \\ge \\frac{${g - 1}}{-\\log_{10}${f(p / 10)}} = ${f(need)},\\quad d = ${d}$`, T(`$${m}\\cdot${2 * d * d - 1} = ${f(answer)}$ juta`, `$${m}\\cdot${2 * d * d - 1} = ${f(answer)}$ million`)],
      };
    },
  },
  {
    id: 'qc-l-kunci', level: 'qc-kode', lesson: 'qc-kunci', title: T('Panjang kunci BB84', 'The length of a BB84 key'),
    make(rng) {
      const [n, q, w] = [int(rng, 1, 50), int(rng, 5, 80) / 10, int(rng, 0, 4) * 5]; const h = -(q / 100) * log2(q / 100) - (1 - q / 100) * log2(1 - q / 100); const rate = bb84(q / 100, 1 + w / 100); const answer = n * rate;
      return {
        given: { n, q, w }, unit: '', answer,
        ask: T(`Setelah basisnya dicocokkan ada ${n} juta bit dengan galat ${q}% di kedua basis. Koreksi galatnya membuka ${w}% lebih banyak dari batas Shannon. Berapa **juta** bit kunci yang tersisa?`, `After matching bases there are ${n} million bits with an error rate of ${q}% in both bases. Error correction reveals ${w}% more than Shannon's limit. How many **million** key bits remain?`),
        steps: [`$h(${f(q / 100)}) = ${f(h)}$`, T(`Dibuka: $${1 + w / 100}\\cdot${f(h)}$. Diperas karena Eve: $${f(h)}$.`, `Revealed: $${1 + w / 100}\\cdot${f(h)}$. Compressed because of Eve: $${f(h)}$.`), T(`$${n}\\cdot(1 - ${f(1 - rate)}) = ${f(answer)}$ juta bit`, `$${n}\\cdot(1 - ${f(1 - rate)}) = ${f(answer)}$ million bits`)],
      };
    },
  },
];
