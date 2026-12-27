// Practice problems with random numbers for computation structures; format as in problems.js, which merges them in.
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const range = (n) => Array.from({ length: n }, (_, i) => i);
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const { ceil, log2 } = Math;

/** The products of literals that fit inside a truth table and cannot grow, as [care, value] bit pairs. */
const primes = (on, n) => {
  const fits = (care, value) => range(2 ** n).every((x) => (x & care) !== value || on.has(x));
  return range(2 ** n).flatMap((care) => range(2 ** n).filter((v) => (v & ~care) === 0 && fits(care, v)).map((v) => [care, v]))
    .filter(([care, v]) => range(n).every((i) => !(care >> i & 1) || !fits(care & ~(1 << i), v & ~(1 << i))));
};
const term = ([care, v], names) => names.map((x, i) => { const b = names.length - 1 - i; return care >> b & 1 ? (v >> b & 1 ? x : `\\overline ${x}`) : ''; }).join('\\,').replace(/^(\\,)+|(\\,)+$/g, '').replace(/(\\,)+/g, '\\,') || '1';

export const STRUCT_PROBLEMS = [
  problem('st-l-lengkap', 'st-logika', 'st-lengkap', T('Hitung jebakannya', 'Count the traps'), (rng) => {
    const v = range(8).map(() => int(rng, 0, 1)); const ones = (i) => (i & 1) + (i >> 1 & 1) + (i >> 2 & 1);
    const poly = [...v]; for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) if (i >> j & 1) poly[i] ^= poly[i ^ (1 << j)];
    const traps = { T0: !v[0], T1: !!v[7], monotone: range(8).every((i) => range(3).every((j) => v[i] <= v[i | 1 << j])), affine: range(8).every((i) => ones(i) < 2 || !poly[i]), dual: range(8).every((i) => v[i] !== v[7 - i]) };
    const answer = Object.values(traps).filter(Boolean).length; const say = (b) => (b ? T('ya', 'yes') : T('nggak', 'no')); const list = (l) => Object.entries({ T0: '$T_0$', T1: '$T_1$', monotone: T('monoton', 'monotone'), affine: T('afin', 'affine'), dual: T('dual diri', 'self-dual') }).map(([k, n]) => `${n[l] ?? n} ${say(traps[k])[l]}`).join(', ');
    return { given: { v }, tol: 0, unit: '', answer,
      ask: T(`Gerbang $g(a,b,c)$ punya keluaran $${v.join('\\,')}$ untuk $abc = 000, 001, \\dots, 111$. Berapa dari lima jebakan Post yang menahannya? (0 berarti ia lengkap sendirian.)`, `A gate $g(a,b,c)$ outputs $${v.join('\\,')}$ for $abc = 000, 001, \\dots, 111$. How many of Post's five traps hold it? (0 means it is complete by itself.)`),
      steps: [T(`${list('id')}.`, `${list('en')}.`), T('Afin: tulis sebagai XOR dari hasil kali, dan lihat apakah ada hasil kali berisi dua huruf atau lebih. Dual diri: baris $i$ harus berlawanan dengan baris $7-i$.', 'Affine: write it as an XOR of products and see whether any product has two letters or more. Self-dual: row $i$ must be the opposite of row $7-i$.'), `$${answer}$`] };
  }),
  problem('st-l-pendek', 'st-logika', 'st-pendek', T('Suku paling sedikit', 'The fewest terms'), (rng) => {
    const on = new Set(); while (on.size < 7 + int(rng, 0, 2)) on.add(int(rng, 0, 15));
    const rows = [...on].sort((a, b) => a - b); const all = primes(on, 4); let best = null;
    const cover = (left, chosen) => { if (best && chosen.length >= best.length) return; if (!left.length) { best = chosen; return; } for (const p of all.filter(([care, v]) => (left[0] & care) === v)) cover(left.filter((x) => (x & p[0]) !== p[1]), [...chosen, p]); };
    cover(rows, []); const names = ['a', 'b', 'c', 'd'];
    return { given: { rows }, tol: 0, unit: '', answer: best.length,
      ask: T(`$f(a,b,c,d)$ bernilai 1 di baris ${rows.join(', ')} ($a$ bit tertinggi). Paling sedikit berapa suku kalau ditulis sebagai OR dari hasil kali?`, `$f(a,b,c,d)$ is 1 in rows ${rows.join(', ')} ($a$ is the highest bit). At least how many terms does it take as an OR of products?`),
      steps: [T(`Ada ${all.length} prime implicant: $${all.map((p) => term(p, names)).join(',\\ ')}$.`, `There are ${all.length} prime implicants: $${all.map((p) => term(p, names)).join(',\\ ')}$.`), T('Pilih sesedikit mungkin yang menutup semua baris, misalnya', 'Choose as few as possible that cover all rows, for example'), `$f = ${best.map((p) => term(p, names)).join(' + ')}$`] };
  }),
  problem('st-l-setara', 'st-logika', 'st-setara', T('Mesin kelipatan', 'A machine for multiples'), (rng) => {
    const [q, k] = [2 * int(rng, 1, 12) + 1, int(rng, 1, 5)]; const m = q * 2 ** k; const answer = q + k;
    return { given: { m }, tol: 0, unit: '', answer,
      ask: T(`Sebuah bilangan masuk bit demi bit, tertinggi dulu. Lampu menyala kalau bilangan sejauh ini habis dibagi ${m} (yang kosong dihitung 0). Berapa state paling sedikit?`, `A number comes in bit by bit, highest first. A lamp is on if the number so far is divisible by ${m} (the empty one counts as 0). What is the least number of states?`),
      steps: [`$${m} = 2^{${k}}\\cdot${q}$`, T(`Sisa yang bukan kelipatan ${q}: ${q - 1} kelompok. Kelipatan ${q}: ${k + 1} kelompok. Jumlahnya $${answer}$.`, `Remainders that are not multiples of ${q}: ${q - 1} groups. Multiples of ${q}: ${k + 1} groups. In all $${answer}$.`)] };
  }),
  problem('st-l-jadwal', 'st-sistem', 'st-jadwal', T('Waktu tanggap terburuk', 'The worst response time'), (rng) => {
    for (;;) {
      const tasks = [[int(rng, 1, 3), int(rng, 5, 9)], [int(rng, 1, 4), int(rng, 10, 17)], [int(rng, 3, 9), int(rng, 24, 40)]]; const need = (t) => tasks[2][0] + ceil(t / tasks[0][1]) * tasks[0][0] + ceil(t / tasks[1][1]) * tasks[1][0];
      const tried = [tasks[2][0]]; while (need(tried.at(-1)) !== tried.at(-1) && tried.at(-1) <= tasks[2][1]) tried.push(need(tried.at(-1)));
      const answer = tried.at(-1); if (answer > tasks[2][1] || tried.length < 3) continue;
      return { given: { tasks }, tol: 0, unit: '', answer,
        ask: T(`Tiga tugas $(C, T)$ dalam ms: ${tasks.map((t) => `$(${t.join(',\\,')})$`).join(', ')}. Yang lebih sering boleh menyela. Waktu tanggap terburuk tugas ketiga, dalam ms?`, `Three tasks $(C, T)$ in ms: ${tasks.map((t) => `$(${t.join(',\\,')})$`).join(', ')}. The more frequent may interrupt. The worst response time of the third, in ms?`),
        steps: [`$R = ${tasks[2][0]} + \\lceil\\frac{R}{${tasks[0][1]}}\\rceil\\cdot${tasks[0][0]} + \\lceil\\frac{R}{${tasks[1][1]}}\\rceil\\cdot${tasks[1][0]}$`, `$${tried.join('\\to')}$`] };
    }
  }),
  problem('st-l-semafor', 'st-sistem', 'st-semafor', T('Cukup supaya nggak macet', 'Enough to avoid deadlock'), (rng) => {
    const needs = range(int(rng, 3, 5)).map(() => int(rng, 1, 6)); const answer = needs.reduce((a, m) => a + m - 1, 1);
    return { given: { needs }, tol: 0, unit: '', answer,
      ask: T(`${needs.length} program masing-masing butuh paling banyak ${needs.join(', ')} halaman, diminta satu per satu dan dilepas semuanya di akhir. Paling sedikit berapa halaman supaya macet mustahil?`, `${needs.length} programs need at most ${needs.join(', ')} pages, asked for one at a time and all released at the end. At least how many pages make deadlock impossible?`),
      steps: [T('Kasus terburuk: tiap program memegang satu kurang dari kebutuhannya. Satu halaman lagi pasti menolong seseorang.', 'The worst case: every program holds one less than it needs. One more page surely helps someone.'), `$${needs.map((m) => m - 1).join(' + ')} + 1 = ${answer}$`] };
  }),
  problem('st-l-paralel', 'st-sistem', 'st-paralel', T('Percepatan menjumlah', 'Speed-up in adding'), (rng) => {
    const p = 2 ** int(rng, 3, 9); const n = p * int(rng, 2, 60); const steps = n / p - 1 + log2(p); const answer = (n - 1) / steps;
    return { given: { n, p }, unit: '', answer,
      ask: T(`${n} bilangan dijumlah oleh ${p} prosesor: tiap prosesor menjumlah bagiannya, lalu hasilnya digabung dalam pohon. Satu penjumlahan satu langkah. Berapa kali lebih cepat dari satu prosesor?`, `${p} processors add ${n} numbers: each adds its share, then the results are joined in a tree. One addition takes one step. How many times faster than one processor?`),
      steps: [`$\\frac{${n}}{${p}} - 1 + \\log_2${p} = ${steps}$`, `$\\frac{${n - 1}}{${steps}} = ${f(answer)}$`, T(`Efisiensinya ${f((100 * answer) / p, 3)}%.`, `The efficiency is ${f((100 * answer) / p, 3)}%.`)] };
  }),
];
