// Practice problems with random numbers for the mathematics track, one per lesson (calculus in problems-calc.js and problems-multi.js); format in ../signals/problems.js.
// tests/math.test.js works out every answer another way.
import { CALCULUS_PROBLEMS } from './problems-calc.js';
import { MULTI_PROBLEMS } from './problems-multi.js';
import { ODE_PROBLEMS } from './problems-pd.js';
import { COMPLEX_PROBLEMS } from './problems-vk.js';
import { PROB_PROBLEMS } from './problems-pr.js';
import { PYTHON_PROBLEMS } from './problems-py.js';
import { ALGO_PROBLEMS } from './problems-ag.js';

const { PI, abs, ceil, cos, log10, min, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const nonzero = (rng, m) => pick(rng, [-1, 1]) * int(rng, 1, m);
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const M = (A) => `\\begin{bmatrix}${A.map((r) => r.join('&')).join('\\\\')}\\end{bmatrix}`;
const col = (v) => M(v.map((x) => [x]));
const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const paren = (x) => (x < 0 ? `(${x})` : `${x}`);
/** Unit lower triangular n × r and upper triangular r × m with whole numbers. */
const lower = (rng, n, r, k = 2) => Array.from({ length: n }, (_, i) => Array.from({ length: r }, (_, j) => (i === j ? 1 : i > j ? int(rng, -k, k) : 0)));
const upper = (rng, r, m, d = 3) => Array.from({ length: r }, (_, i) => Array.from({ length: m }, (_, j) => (i === j ? nonzero(rng, d) : i < j ? int(rng, -3, 3) : 0)));
const linear = (terms) => terms.filter(([c]) => c).map(([c, x], i) => `${c < 0 ? '-' : i ? '+' : ''}${abs(c) === 1 ? '' : abs(c)}${x}`).join('') || '0';

export const MATH_PROBLEMS = [
  ...CALCULUS_PROBLEMS,
  ...MULTI_PROBLEMS,
  {
    id: 'sistem-tiga', level: 'la-ruang', lesson: 'la-eliminasi', title: T('Tiga persamaan', 'Three equations'),
    make(rng) {
      const L = lower(rng, 3, 3); L[1][0] = nonzero(rng, 3); const U = upper(rng, 3, 3); const A = mul(L, U);
      const x = [nonzero(rng, 5), int(rng, -5, 5), int(rng, -5, 5)]; const b = mul(A, x.map((v) => [v])).flat(); const c = mul(U, x.map((v) => [v])).flat();
      const names = ['x', 'y', 'z'];
      return {
        given: { A, b }, tol: 0, unit: '', answer: x[0],
        ask: T(`Selesaikan $${M(A)}${M([['x'], ['y'], ['z']])} = ${col(b)}$. Berapa $x$?`, `Solve $${M(A)}${M([['x'], ['y'], ['z']])} = ${col(b)}$. What is $x$?`),
        steps: [T(`Pengalinya $\\ell_{21} = ${L[1][0]}$, $\\ell_{31} = ${L[2][0]}$, $\\ell_{32} = ${L[2][1]}$. Hasil eliminasi:`, `The multipliers are $\\ell_{21} = ${L[1][0]}$, $\\ell_{31} = ${L[2][0]}$, $\\ell_{32} = ${L[2][1]}$. After elimination:`), `$${U.map((r, i) => `${linear(r.map((v, j) => [v, names[j]]))} = ${c[i]}`).join(',\\quad ')}$`, T(`Dari bawah: $z = ${x[2]}$, $y = ${x[1]}$, $x = ${x[0]}$.`, `From the bottom up: $z = ${x[2]}$, $y = ${x[1]}$, $x = ${x[0]}$.`)],
      };
    },
  },
  {
    id: 'pivot-ketiga', level: 'la-ruang', lesson: 'la-lu', title: T('Pivot ketiga', 'The third pivot'),
    make(rng) {
      const L = lower(rng, 3, 3, 3); const U = upper(rng, 3, 3, 4); const A = mul(L, U);
      return {
        given: { A }, tol: 0, unit: '', answer: U[2][2],
        ask: T(`Faktorkan $A = ${M(A)}$ jadi $LU$ tanpa menukar baris. Berapa pivot ketiganya, $u_{33}$?`, `Factor $A = ${M(A)}$ into $LU$ without row swaps. What is the third pivot, $u_{33}$?`),
        steps: [`$L = ${M(L)},\\quad U = ${M(U)}$`, T(`Cek: $\\det A = ${U[0][0] * U[1][1] * U[2][2]}$ dan determinan kiri atas $2\\times2$ adalah ${U[0][0] * U[1][1]}. Hasil baginya $u_{33} = ${U[2][2]}$.`, `Check: $\\det A = ${U[0][0] * U[1][1] * U[2][2]}$ and the top left $2\\times2$ determinant is ${U[0][0] * U[1][1]}. Their ratio is $u_{33} = ${U[2][2]}$.`)],
      };
    },
  },
  {
    id: 'vektor-nullspace', level: 'la-ruang', lesson: 'la-nullspace', title: T('Vektor di nullspace', 'A vector in the nullspace'),
    make(rng) {
      let a; let b; do { [a, b] = [0, 1].map(() => [nonzero(rng, 3), int(rng, -3, 3), int(rng, -3, 3)]); } while (a[0] * b[1] === a[1] * b[0]);
      const [p, q, r, s] = [nonzero(rng, 3), nonzero(rng, 3), nonzero(rng, 3), nonzero(rng, 3)]; const [y, z] = [nonzero(rng, 4), nonzero(rng, 4)];
      const A = a.map((v, i) => [v, b[i], p * v + q * b[i], r * v + s * b[i]]); const answer = 0 - p * y - r * z;
      return {
        given: { A, y, z }, tol: 0, unit: '', answer,
        ask: T(`$A = ${M(A)}$ punya rank 2. Vektor $x$ di nullspace-nya punya $x_3 = ${y}$ dan $x_4 = ${z}$. Berapa $x_1$?`, `$A = ${M(A)}$ has rank 2. A vector $x$ in its nullspace has $x_3 = ${y}$ and $x_4 = ${z}$. What is $x_1$?`),
        steps: [`$R = ${M([[1, 0, p, r], [0, 1, q, s], [0, 0, 0, 0]])}$`, T(`Solusi istimewanya $(${-p}, ${-q}, 1, 0)$ dan $(${-r}, ${-s}, 0, 1)$.`, `The special solutions are $(${-p}, ${-q}, 1, 0)$ and $(${-r}, ${-s}, 0, 1)$.`), `$x_1 = ${paren(y)}(${-p}) + ${paren(z)}(${-r}) = ${answer}$`],
      };
    },
  },
  {
    id: 'rank-tersembunyi', level: 'la-ruang', lesson: 'la-basis', title: T('Rank yang tersembunyi', 'A hidden rank'),
    make(rng) {
      const r = int(rng, 1, 4); const L = lower(rng, 4, r); const U = upper(rng, r, 5, 2); const A = mul(L, U);
      const shift = int(rng, 0, 3); const B = A.map((_, i) => A[(i + shift) % 4]);
      return {
        given: { A: B }, tol: 0, unit: '', answer: 5 - r,
        ask: T(`Berapa dimensi nullspace dari $A = ${M(B)}$?`, `What is the dimension of the nullspace of $A = ${M(B)}$?`),
        steps: [T(`Eliminasi (setelah menukar urutan baris) menyisakan ${r} baris yang bukan nol: $${M(U)}$`, `Elimination (after reordering the rows) leaves ${r} nonzero ${r > 1 ? 'rows' : 'row'}: $${M(U)}$`), T(`Rank-nya ${r}, jadi dimensinya $5 - ${r} = ${5 - r}$.`, `The rank is ${r}, so the dimension is $5 - ${r} = ${5 - r}$.`)],
      };
    },
  },
  {
    id: 'hambatan-jembatan', level: 'la-ruang', lesson: 'la-subruang', title: T('Hambatan dari matriks', 'Resistance from a matrix'),
    make(rng) {
      const [ac, ad, bc, bd, cd] = Array.from({ length: 5 }, () => int(rng, 1, 6)); // conductances in siemens
      const L = [[ac + ad, -ac, -ad], [-ac, ac + bc + cd, -cd], [-ad, -cd, ad + bd + cd]]; // nodes A, C, D with B grounded
      const minor = L[1][1] * L[2][2] - cd * cd; const det = L[0][0] * minor - ac * (ac * L[2][2] + ad * cd) - ad * (ac * cd + ad * L[1][1]);
      return {
        given: { ac, ad, bc, bd, cd }, unit: 'Ω', answer: minor / det,
        ask: T(`Konduktansi antar simpul: A–C ${ac} S, A–D ${ad} S, B–C ${bc} S, B–D ${bd} S, C–D ${cd} S. Berapa hambatan antara A dan B?`, `Conductances between nodes: A–C ${ac} S, A–D ${ad} S, B–C ${bc} S, B–D ${bd} S, C–D ${cd} S. What is the resistance between A and B?`),
        steps: [T(`Tanahkan B. Matriks simpul untuk A, C, D: $${M(L)}$`, `Ground B. The node matrix for A, C, D: $${M(L)}$`), T('Alirkan 1 A ke A. Tegangan A adalah isi pojok kiri atas inversnya:', 'Push 1 A into A. The voltage of A is the top left entry of the inverse:'), `$R = \\frac{\\det${M([[L[1][1], -cd], [-cd, L[2][2]]])}}{\\det} = \\frac{${minor}}{${det}} = ${f(minor / det)}\\ \\Omega$`],
      };
    },
  },
  {
    id: 'garis-terbaik', level: 'la-ortogonal', lesson: 'la-proyeksi', title: T('Garis terbaik', 'Best line'),
    make(rng) {
      const step = int(rng, 1, 3); const from = int(rng, -2, 3); const t = [0, 1, 2, 3, 4].map((k) => from + k * step); const y = t.map(() => int(rng, -4, 9)); if (y.every((v) => v === y[0])) y[4] += 3;
      const [mt, my] = [t, y].map((v) => v.reduce((s, x) => s + x) / 5); const top = t.reduce((s, v, i) => s + (v - mt) * (y[i] - my), 0); const low = t.reduce((s, v) => s + (v - mt) ** 2, 0);
      const D = top / low; const answer = my - D * mt; const at = from + 6 * step;
      return {
        given: { t, y, at }, unit: '', answer: answer + D * at,
        ask: T(`Cocokkan garis kuadrat terkecil ke $(t, y) = ${t.map((v, i) => `(${v}, ${y[i]})`).join(', ')}$. Berapa ramalannya di $t = ${at}$?`, `Fit the least-squares line to $(t, y) = ${t.map((v, i) => `(${v}, ${y[i]})`).join(', ')}$. What does it predict at $t = ${at}$?`),
        steps: [`$\\bar t = ${f(mt)},\\quad \\bar y = ${f(my)}$`, `$D = \\frac{\\sum(t-\\bar t)(y-\\bar y)}{\\sum(t-\\bar t)^2} = \\frac{${f(top)}}{${low}} = ${f(D)}$`, `$\\bar y + D(${at} - ${paren(mt)}) = ${f(answer + D * at)}$`],
      };
    },
  },
  {
    id: 'sisa-gram', level: 'la-ortogonal', lesson: 'la-qr', title: T('Satu langkah Gram-Schmidt', 'One Gram-Schmidt step'),
    make(rng) {
      let a; let b; let gram; do { [a, b] = [0, 1].map(() => [int(rng, -4, 4), int(rng, -4, 4), nonzero(rng, 4)]); const d = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0); gram = [d(a, a), d(a, b), d(b, b)]; } while (gram[0] * gram[2] === gram[1] ** 2);
      const [aa, ab, bb] = gram; const answer = sqrt(bb - (ab * ab) / aa);
      return {
        given: { a, b }, unit: '', answer,
        ask: T(`Kolom $A$ adalah $a = (${a.join(', ')})$ dan $b = (${b.join(', ')})$. Di $A = QR$, berapa $r_{22}$ (positif)?`, `The columns of $A$ are $a = (${a.join(', ')})$ and $b = (${b.join(', ')})$. In $A = QR$, what is $r_{22}$ (positive)?`),
        steps: [`$r_{11} = \\lVert a\\rVert = \\sqrt{${aa}},\\quad r_{12} = \\frac{a^Tb}{\\lVert a\\rVert} = \\frac{${ab}}{\\sqrt{${aa}}}$`, `$r_{22} = \\lVert b - r_{12}q_1\\rVert = \\sqrt{\\lVert b\\rVert^2 - r_{12}^2} = \\sqrt{${bb} - \\frac{${ab * ab}}{${aa}}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'determinan-empat', level: 'la-ortogonal', lesson: 'la-determinan', title: T('Determinan 4 × 4', 'A 4 × 4 determinant'),
    make(rng) {
      const L = lower(rng, 4, 4, 1); const U = upper(rng, 4, 4, 3); const A = mul(L, U); const swap = rng() < 0.5; if (swap) [A[0], A[2]] = [A[2], A[0]];
      const product = U.reduce((s, r, i) => s * r[i], 1); const answer = swap ? -product : product;
      return {
        given: { A }, tol: 0, unit: '', answer,
        ask: T(`Hitung $\\det${M(A)}$.`, `Compute $\\det${M(A)}$.`),
        steps: [T(`${swap ? 'Tukar baris 1 dan 3 (tandanya berbalik), lalu eliminasi' : 'Eliminasi'} sampai segitiga atas: $${M(U)}$`, `${swap ? 'Swap rows 1 and 3 (the sign flips), then eliminate' : 'Eliminate'} to upper triangular form: $${M(U)}$`), `$\\det A = ${swap ? '-' : ''}${U.map((r, i) => `(${r[i]})`).join('')} = ${answer}$`],
      };
    },
  },
  {
    id: 'rekursi-eigen', level: 'la-nilai-eigen', lesson: 'la-eigen', title: T('Rekursi lewat nilai eigen', 'A recursion by eigenvalues'),
    make(rng) {
      const p = pick(rng, [2, 3, -2, -3]); let q; do { q = pick(rng, [-3, -2, -1, 1, 2, 3]); } while (q === p); const [c, d] = [nonzero(rng, 3), nonzero(rng, 3)]; const n = int(rng, 6, 9);
      const [a, b] = [p + q, -p * q]; const x = (k) => c * p ** k + d * q ** k; const answer = x(n);
      return {
        given: { a, b, x0: x(0), x1: x(1), n }, tol: 0, unit: '', answer,
        ask: T(`$x_{n+1} = ${linear([[a, 'x_n'], [b, 'x_{n-1}']])}$ dengan $x_0 = ${x(0)}$, $x_1 = ${x(1)}$. Berapa $x_{${n}}$?`, `$x_{n+1} = ${linear([[a, 'x_n'], [b, 'x_{n-1}']])}$ with $x_0 = ${x(0)}$, $x_1 = ${x(1)}$. What is $x_{${n}}$?`),
        steps: [T(`Nilai eigen $${M([[a, b], [1, 0]])}$ memenuhi $\\lambda^2 = ${linear([[a, '\\lambda']])}${b < 0 ? '' : '+'}${b}$: $\\lambda = ${p}$ dan $${q}$.`, `The eigenvalues of $${M([[a, b], [1, 0]])}$ satisfy $\\lambda^2 = ${linear([[a, '\\lambda']])}${b < 0 ? '' : '+'}${b}$: $\\lambda = ${p}$ and $${q}$.`), T(`Dari dua nilai awal: $x_n = ${c}(${p})^n + (${d})(${q})^n$.`, `From the two starting values: $x_n = ${c}(${p})^n + (${d})(${q})^n$.`), `$x_{${n}} = ${answer}$`],
      };
    },
  },
  {
    id: 'keadaan-tunak', level: 'la-nilai-eigen', lesson: 'la-markov', title: T('Keadaan tunak', 'Steady state'),
    make(rng) {
      const [a, b, c] = Array.from({ length: 3 }, () => int(rng, 1, 18) * 5); const total = 1 / a + 1 / b + 1 / c; const answer = 100 / c / total;
      return {
        given: { a, b, c }, unit: '%', answer,
        ask: T(`Sebuah server tiap jam pindah dari *siap* ke *sibuk* dengan peluang ${a}%, dari *sibuk* ke *macet* ${b}%, dan dari *macet* ke *siap* ${c}%. Berapa persen waktu ia macet dalam jangka panjang?`, `Each hour a server moves from *ready* to *busy* with probability ${a}%, from *busy* to *stuck* ${b}%, and from *stuck* to *ready* ${c}%. In the long run, what percentage of the time is it stuck?`),
        steps: [T('Di keadaan tunak arus keliling seimbang, jadi tiap bagian sebanding dengan satu per peluang keluarnya.', 'In the steady state the flow around the loop balances, so each share is proportional to one over its chance of leaving.'), `$\\frac{1/${c}}{1/${a} + 1/${b} + 1/${c}} = ${f(answer / 100)}$`],
      };
    },
  },
  {
    id: 'dasar-mangkuk', level: 'la-nilai-eigen', lesson: 'la-simetris', title: T('Dasar mangkuk', 'Bottom of the bowl'),
    make(rng) {
      let a; let b; let c; do { [a, b, c] = [int(rng, 1, 7), nonzero(rng, 4), int(rng, 1, 7)]; } while (a * c <= b * b); const [p, q] = [nonzero(rng, 5), nonzero(rng, 5)];
      const det = a * c - b * b; const [x, y] = [(c * p - b * q) / det, (a * q - b * p) / det]; const answer = -(p * x + q * y) / 2;
      return {
        given: { a, b, c, p, q }, unit: '', answer,
        ask: T(`Berapa nilai terkecil $f(x) = \\frac12x^T${M([[a, b], [b, c]])}x - ${M([[p, q]])}x$?`, `What is the smallest value of $f(x) = \\frac12x^T${M([[a, b], [b, c]])}x - ${M([[p, q]])}x$?`),
        steps: [T(`Definit positif: ${a} > 0 dan $\\det = ${det} > 0$. Jadi ada satu dasar, di $Ax = b$.`, `Positive definite: ${a} > 0 and $\\det = ${det} > 0$. So there is one bottom, where $Ax = b$.`), `$x = (${f(x)},\\ ${f(y)}),\\quad f = -\\tfrac12b^Tx = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'cincin-sirkulan', level: 'la-nilai-eigen', lesson: 'la-hermitian', title: T('Cincin yang tergandeng', 'A coupled ring'),
    make(rng) {
      const n = int(rng, 5, 9); const c0 = int(rng, -4, 6); const c1 = nonzero(rng, 5); const values = Array.from({ length: n }, (_, k) => c0 + 2 * c1 * cos((2 * PI * k) / n)); const answer = min(...values); const k = values.indexOf(answer);
      return {
        given: { n, c0, c1 }, unit: '', answer,
        ask: T(`Matriks sirkulan $${n}\\times${n}$ punya ${c0} di diagonal dan ${c1} di antara tetangga (melingkar). Berapa nilai eigen terkecilnya?`, `A $${n}\\times${n}$ circulant matrix has ${c0} on the diagonal and ${c1} between neighbours (going round). What is its smallest eigenvalue?`),
        steps: [`$\\lambda_k = ${c0} + 2(${c1})\\cos\\frac{2\\pi k}{${n}}$`, T(`Terkecil di $k = ${k}$: $${f(answer)}$.`, `Smallest at $k = ${k}$: $${f(answer)}$.`)],
      };
    },
  },
  {
    id: 'regang-terbesar', level: 'la-lanjut', lesson: 'la-svd', title: T('Regangan terbesar', 'Largest stretch'),
    make(rng) {
      const [a, b, c, d] = Array.from({ length: 4 }, () => nonzero(rng, 6)); const s = a * a + b * b + c * c + d * d; const det = a * d - b * c; const answer = sqrt((s + sqrt(s * s - 4 * det * det)) / 2);
      return {
        given: { a, b, c, d }, unit: '', answer,
        ask: T(`Vektor $x$ punya panjang 1. Sepanjang apa $Ax$ paling besar, untuk $A = ${M([[a, b], [c, d]])}$?`, `The vector $x$ has length 1. How long can $Ax$ be at most, for $A = ${M([[a, b], [c, d]])}$?`),
        steps: [T(`Itu $\\sigma_1$. $\\sigma_1^2+\\sigma_2^2 = \\sum a_{ij}^2 = ${s}$ dan $\\sigma_1\\sigma_2 = |\\det A| = ${abs(det)}$.`, `That is $\\sigma_1$. $\\sigma_1^2+\\sigma_2^2 = \\sum a_{ij}^2 = ${s}$ and $\\sigma_1\\sigma_2 = |\\det A| = ${abs(det)}$.`), `$\\sigma_1 = \\sqrt{\\frac{${s} + \\sqrt{${s}^2 - 4\\cdot${det * det}}}{2}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'pangkat-jordan', level: 'la-lanjut', lesson: 'la-ganti-basis', title: T('Pangkat tanpa diagonalisasi', 'Powers without diagonalising'),
    make(rng) {
      const l = pick(rng, [-3, -2, -1, 1, 2, 3]); const [p, q, s] = [nonzero(rng, 2), nonzero(rng, 2), nonzero(rng, 2)]; const n = int(rng, 4, 8);
      const N = [[s * p * q, -s * p * p], [s * q * q, -s * p * q]]; const A = [[l + N[0][0], N[0][1]], [N[1][0], l + N[1][1]]]; const answer = l ** n + n * l ** (n - 1) * N[0][0];
      return {
        given: { A, n }, tol: 0, unit: '', answer,
        ask: T(`$A = ${M(A)}$. Berapa isi kiri atas $A^{${n}}$?`, `$A = ${M(A)}$. What is the top left entry of $A^{${n}}$?`),
        steps: [T(`Trace ${2 * l}, determinan ${l * l}: $\\lambda = ${l}$ dua kali. $N = A - (${l})I = ${M(N)}$ memenuhi $N^2 = 0$.`, `Trace ${2 * l}, determinant ${l * l}: $\\lambda = ${l}$ twice. $N = A - (${l})I = ${M(N)}$ satisfies $N^2 = 0$.`), `$A^{${n}} = (${l})^{${n}}I + ${n}(${l})^{${n - 1}}N$`, `$${l ** n} + ${paren(n * l ** (n - 1))}\\cdot${paren(N[0][0])} = ${answer}$`],
      };
    },
  },
  {
    id: 'laju-jacobi', level: 'la-lanjut', lesson: 'la-numerik', title: T('Berapa langkah Jacobi', 'How many Jacobi steps'),
    make(rng) {
      const [a, d] = [int(rng, 5, 12), int(rng, 5, 12)]; const [b, c] = [int(rng, 1, a - 1), int(rng, 1, d - 1)]; const digits = int(rng, 4, 10); const rho = sqrt((b * c) / (a * d)); const answer = ceil(digits / -log10(rho));
      return {
        given: { a, b, c, d, digits }, tol: 0, unit: '', answer,
        ask: T(`Jacobi dipakai untuk $${M([[a, b], [c, d]])}x = b$. Galatnya menyusut dengan faktor $\\rho$ (nilai eigen terbesar matriks iterasinya) tiap langkah. Berapa langkah paling sedikit supaya $\\rho^k < 10^{-${digits}}$?`, `Jacobi is used on $${M([[a, b], [c, d]])}x = b$. The error shrinks by a factor $\\rho$ (the largest eigenvalue of the iteration matrix) per step. What is the fewest steps for $\\rho^k < 10^{-${digits}}$?`),
        steps: [`$M = ${M([[0, `-\\frac{${b}}{${a}}`], [`-\\frac{${c}}{${d}}`, 0]])},\\quad \\rho = \\sqrt{\\frac{${b}\\cdot${c}}{${a}\\cdot${d}}} = ${f(rho)}$`, `$k > \\frac{${digits}}{-\\log_{10}${f(rho)}} = ${f(digits / -log10(rho), 5)}$, $k = ${answer}$`],
      };
    },
  },
  ...ODE_PROBLEMS,
  ...COMPLEX_PROBLEMS,
  ...PROB_PROBLEMS,
  ...PYTHON_PROBLEMS,
  ...ALGO_PROBLEMS,
];
