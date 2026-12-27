// Practice problems with random numbers for the algorithm lessons, one per lesson; format in ../signals/problems.js.
// tests/algorithms.test.js works out every answer another way.
import { fewest } from './graphs-ag.js';

const { ceil, floor, log, log2, max, min } = Math;
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

/** Fewest pours to get `goal` litres in one of two jugs, by breadth first search. */
const pours = (a, b, goal) => {
  const dist = new Map([['0,0', 0]]); const todo = [[0, 0]];
  for (const [x, y] of todo) {
    const d = dist.get(`${x},${y}`); if (x === goal || y === goal) return d;
    const [r, l] = [min(x, b - y), min(y, a - x)];
    for (const s of [[a, y], [x, b], [0, y], [x, 0], [x - r, y + r], [x + l, y - l]]) if (!dist.has(`${s}`)) { dist.set(`${s}`, d + 1); todo.push(s); }
  }
  return null;
};
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export const ALGO_PROBLEMS = [
  problem('ag-l-larik', 'ag-data', 'ag-larik', T('Hitung semua salinannya', 'Count all the copies'), (rng) => {
    const [c, g, n] = [pick(rng, [4, 5, 8, 10, 16]), pick(rng, [2, 3]), int(rng, 200, 9000)]; const caps = []; for (let k = c; k < n; k *= g) caps.push(k); const answer = sum(caps);
    return { given: { c, g, n }, unit: '', answer,
      ask: T(`Sebuah larik mulai kosong dengan kapasitas ${c}. Tiap kali data baru nggak muat, kapasitasnya dikali ${g} dan semua isinya disalin. Berapa data yang disalin seluruhnya selama ${n} penambahan?`, `An array starts empty with capacity ${c}. Whenever a new item does not fit, the capacity is multiplied by ${g} and all contents are copied. How many items are copied in all during ${n} additions?`),
      steps: [T('Ia pindah dari tiap kapasitas yang lebih kecil dari banyaknya data, dalam keadaan penuh.', 'It moves out of every capacity below the number of items, each time full.'), `$${caps.join(' + ')} = ${answer}$`] };
  }),
  problem('ag-l-urut', 'ag-data', 'ag-urut', T('Digit yang paling murah', 'The cheapest digit'), (rng) => {
    const [e, w] = [int(rng, 8, 22), pick(rng, [24, 32, 40, 48, 64])]; const n = 2 ** e; const cost = (d) => ceil(w / d) * (n + 2 ** d); let best = 1; for (let d = 2; d <= w; d++) if (cost(d) < cost(best)) best = d; const answer = cost(best);
    return { given: { e, w }, unit: '', tol: 0.001, answer,
      ask: T(`Radix sort atas $2^{${e}}$ bilangan ${w} bit butuh $\\lceil ${w}/d\\rceil(n+2^d)$ langkah dengan $d$ bit per digit. Berapa langkah untuk $d$ yang terbaik?`, `Radix sort of $2^{${e}}$ numbers of ${w} bits takes $\\lceil ${w}/d\\rceil(n+2^d)$ steps with $d$ bits per digit. How many steps for the best $d$?`),
      steps: [T(`Yang terbaik sedikit di bawah $\\log_2n = ${e}$, dan cuma $d$ yang mengurangi banyaknya putaran yang layak dicoba.`, `The best lies a little below $\\log_2n = ${e}$, and only a $d$ that saves a pass is worth trying.`), `$d = ${best}:\\ ${ceil(w / best)}\\,(${n} + ${2 ** best}) = ${answer}$`] };
  }),
  problem('ag-l-hash', 'ag-data', 'ag-hash', T('Berapa besar filternya?', 'How big is the filter?'), (rng) => {
    const [n, p] = [int(rng, 1, 40), pick(rng, [0.1, 0.2, 0.5, 1, 2, 5])]; const c = log(100 / p) / log(2) ** 2; const answer = n * c;
    return { given: { n, p }, unit: '', answer,
      ask: T(`Filter Bloom untuk ${n} juta kunci harus salah paling banyak ${p}%. Dengan banyaknya fungsi yang terbaik (boleh pecahan), berapa **juta bit** yang dibutuhkan?`, `A Bloom filter for ${n} million keys may err at most ${p}%. With the best number of functions (fractions allowed), how many **million bits** does it need?`),
      steps: [T(`$2^{-k} = ${p / 100}$ memberi $k = ${f(log2(100 / p))}$.`, `$2^{-k} = ${p / 100}$ gives $k = ${f(log2(100 / p))}$.`), `$\\frac mn = \\frac k{\\ln2} = ${f(c)},\\quad m = ${f(answer)}$`] };
  }),
  problem('ag-l-avl', 'ag-data', 'ag-avl', T('Setinggi apa paling buruk?', 'How high at worst?'), (rng) => {
    const [n, k] = [int(rng, 50, 60000), int(rng, 1, 3)]; let h = 0; while (fewest(h + 1, k) <= n) h++;
    return { given: { n, k }, unit: '', tol: 0, answer: h,
      ask: T(`Di sebuah pohon pencarian, tinggi kedua anak tiap simpul boleh berbeda paling banyak ${k}. Paling tinggi berapa pohon dengan ${n} simpul? (Satu simpul: tinggi 1.)`, `In a search tree the heights of the two children of every node may differ by at most ${k}. How high can a tree of ${n} nodes be? (A single node: height 1.)`),
      steps: [T(`Simpul paling sedikit: $N_h = N_{h-1} + N_{h-${k + 1}} + 1$.`, `The fewest nodes: $N_h = N_{h-1} + N_{h-${k + 1}} + 1$.`), `$N_{${h}} = ${fewest(h, k)} \\le ${n} < N_{${h + 1}} = ${fewest(h + 1, k)}$`] };
  }),
  problem('ag-l-tumpuk', 'ag-data', 'ag-tumpuk', T('Membangun heap dengan banyak anak', 'Building a heap with many children'), (rng) => {
    const d = int(rng, 2, 6); const H = int(rng, 3, d < 4 ? 8 : 6); const terms = []; for (let k = 1; k < H; k++) terms.push(k * d ** (H - 1 - k)); const answer = sum(terms); const n = (d ** H - 1) / (d - 1);
    return { given: { d, H }, unit: '', answer,
      ask: T(`Sebuah heap yang tiap simpulnya punya ${d} anak penuh sampai tingkat ${H}, jadi ada ${n} data. Paling banyak berapa pertukaran untuk membangunnya dari bawah ke atas?`, `A heap in which each node has ${d} children is full down to level ${H}, so it holds ${n} items. At most how many swaps does building it from the bottom up take?`),
      steps: [T('Simpul yang $k$ tingkat di atas dasar turun paling banyak $k$ kali.', 'A node $k$ levels above the bottom sinks at most $k$ times.'), `$\\sum_{k=1}^{${H - 1}}k\\cdot${d}^{${H - 1}-k} = ${answer}$`] };
  }),
  problem('ag-l-graf', 'ag-jaringan', 'ag-graf', T('Dua teko', 'Two jugs'), (rng) => {
    let a; let b; let g; do { a = int(rng, 5, 17); b = int(rng, 3, a - 1); g = int(rng, 1, a - 1); } while (gcd(a, b) > 1 || g === b); const answer = pours(a, b, g);
    return { given: { a, b, g }, unit: '', tol: 0, answer,
      ask: T(`Ada teko ${a} liter dan ${b} liter, dua-duanya kosong, dan keran. Satu langkah: mengisi penuh, mengosongkan, atau menuang sampai yang satu kosong atau yang lain penuh. Paling sedikit berapa langkah sampai salah satu teko berisi tepat ${g} liter?`, `There are jugs of ${a} and ${b} litres, both empty, and a tap. One step: fill one up, empty one, or pour until one is empty or the other full. The fewest steps until one jug holds exactly ${g} litres?`),
      steps: [T('Titiknya keadaan $(x,y)$. BFS dari $(0,0)$. Dengan tangan: coba selalu mengisi teko besar dan menuang ke yang kecil, lalu sebaliknya, dan ambil yang lebih pendek.', 'The nodes are states $(x,y)$. BFS from $(0,0)$. By hand: always fill the big jug and pour into the small one, then the reverse, and take the shorter.'), T(`Lapis pertama yang memuat ${g}: langkah ke-${answer}.`, `The first layer containing ${g}: step ${answer}.`)] };
  }),
  problem('ag-l-jalur', 'ag-jaringan', 'ag-jalur', T('Dari kiri ke kanan', 'From left to right'), (rng) => {
    const w = Object.fromEntries(['SA', 'SB', 'AB', 'AC', 'BC', 'BD', 'CD', 'CT', 'DT'].map((k) => [k, int(rng, k === 'SB' || k === 'BD' || k === 'CT' ? 5 : 1, k === 'SB' || k === 'BD' || k === 'CT' ? 20 : 12)])); const long = rng() < 0.5; const m = long ? max : min;
    const A = w.SA; const B = m(w.SB, A + w.AB); const C = m(A + w.AC, B + w.BC); const D = m(B + w.BD, C + w.CD); const answer = m(C + w.CT, D + w.DT); const list = Object.entries(w).map(([k, v]) => `${k[0]}→${k[1]} ${v}`).join(', ');
    return { given: { w, long }, unit: '', tol: 0, answer,
      ask: T(`Tunda tiap sisi (ps): ${list}. Berapa panjang jalur ${long ? 'terpanjang' : 'terpendek'} dari S ke T?`, `Delay of each edge (ps): ${list}. How long is the ${long ? 'longest' : 'shortest'} path from S to T?`),
      steps: [T('Nggak ada lingkaran, jadi satu putaran menurut urutan S, A, B, C, D, T cukup.', 'There are no loops, so one round in the order S, A, B, C, D, T is enough.'), `$A = ${A},\\ B = ${B},\\ C = ${C},\\ D = ${D},\\ T = ${answer}$`] };
  }),
  problem('ag-l-selisih', 'ag-jaringan', 'ag-selisih', T('Periode dengan skew bebas', 'The period with free skew'), (rng) => {
    const D = [0, 1, 2].map(() => 10 * int(rng, 40, 100)); const d = D.map((x) => 10 * int(rng, 5, floor(x / 10) - 5)); const loop = sum(D) / 3; const own = D.map((x, i) => x - d[i]); const answer = max(loop, ...own);
    return { given: { D, d }, unit: 's', answer: answer * 1e-12,
      ask: T(`Tiga register dalam lingkaran, A → B → C → A. Tunda terlama (dengan setup): ${D.join(', ')} ps. Tersingkat (dikurangi hold): ${d.join(', ')} ps. Berapa periode terpendek kalau skew boleh dipilih bebas?`, `Three registers in a loop, A → B → C → A. Longest delays (with setup): ${D.join(', ')} ps. Shortest (less hold): ${d.join(', ')} ps. What is the shortest period if the skew can be chosen freely?`),
      steps: [T(`Lingkaran setup: rata-rata $${f(loop)}$ ps.`, `The setup loop: an average of $${f(loop)}$ ps.`), T(`Setup dan hold di jalur yang sama: $T\\ge D-d$, yaitu ${own.join(', ')} ps.`, `Setup and hold on the same path: $T\\ge D-d$, which is ${own.join(', ')} ps.`), T(`Yang terbesar: $${f(answer)}$ ps.`, `The largest: $${f(answer)}$ ps.`)] };
  }),
  problem('ag-l-dp', 'ag-jaringan', 'ag-dp', T('Ransel kecil', 'A small knapsack'), (rng) => {
    const items = [...Array(6)].map(() => [int(rng, 10, 60), int(rng, 3, 14)]); const W = floor(sum(items.map(([, w]) => w)) * 0.55); const best = Array(W + 1).fill(0); items.forEach(([v, w]) => { for (let r = W; r >= w; r--) best[r] = max(best[r], best[r - w] + v); }); const answer = best[W];
    const used = []; { const K = [Array(W + 1).fill(0)]; items.forEach(([v, w]) => { const p = K[K.length - 1]; K.push(p.map((x, r) => (r >= w ? max(x, p[r - w] + v) : x))); }); let r = W; for (let i = items.length; i > 0; i--) if (K[i][r] !== K[i - 1][r]) { used.push(i); r -= items[i - 1][1]; } }
    return { given: { items, W }, unit: '', tol: 0, answer,
      ask: T(`Enam blok bisa dipasang di chip, dengan (nilai, luas): ${items.map((i) => `(${i.join(', ')})`).join(', ')}. Luas yang tersisa ${W}. Nilai terbesar?`, `Six blocks could go on a chip, with (value, area): ${items.map((i) => `(${i.join(', ')})`).join(', ')}. The area left is ${W}. The largest value?`),
      steps: ['$K(i,r) = \\max(K(i-1,r),\\ K(i-1,r-w_i)+v_i)$', T(`Jalan mundurnya memakai blok ${used.reverse().join(', ')}: nilai ${answer}.`, `The way back uses blocks ${used.join(', ')}: value ${answer}.`)] };
  }),
  problem('ag-l-sulit', 'ag-jaringan', 'ag-sulit', T('Terlalu banyak klausa', 'Too many clauses'), (rng) => {
    const [n, k] = [int(rng, 20, 200), int(rng, 2, 5)]; const each = 1 - 0.5 ** k; const answer = floor((-n * log(2)) / log(each)) + 1;
    return { given: { n, k }, unit: '', tol: 0, answer,
      ask: T(`Klausa acak masing-masing berisi ${k} peubah berbeda dari ${n}, dengan tanda acak. Mulai dari berapa klausa **rata-rata** banyaknya jawaban kurang dari 1? (Di atas itu hampir semua rumus seperti ini mustahil dipenuhi.)`, `Random clauses each contain ${k} different variables out of ${n}, with random signs. From how many clauses on is the **mean** number of solutions below 1? (Beyond that, more and more such formulas cannot be satisfied.)`),
      steps: [T(`Nilai mana pun memenuhi satu klausa dengan peluang $1-2^{-${k}} = ${each}$.`, `Any fixed values satisfy one clause with probability $1-2^{-${k}} = ${each}$.`), `$2^{${n}}\\cdot${each}^m < 1 \\iff m > \\frac{${n}\\ln2}{-\\ln ${each}} = ${f((-n * log(2)) / log(each), 6)}$`, `$m = ${answer}$`] };
  }),
];
