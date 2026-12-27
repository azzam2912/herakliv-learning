// Practice problems with random numbers for advanced computer architecture; format as in problems.js, which merges them in.
import { majority, randomThreads } from './graphs-al.js';

const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const { ceil, log2, max, min, sqrt } = Math;

export const MODERN_PROBLEMS = [
  problem('al-l-besi', 'al-eksekusi', 'al-besi', T('Satu besar atau banyak kecil?', 'One large or many small?'), (rng) => {
    const [n, p] = [pick(rng, [64, 128, 256, 512]), int(rng, 80, 98)]; const fr = p / 100; const answer = 0.5 * sqrt(n / (fr * (1 - fr)));
    return { given: { n, p }, unit: '', answer,
      ask: T(`Luas ${n}, inti sama besar, dan inti berukuran $r$ jalan $\\sqrt r$ kali lebih cepat. ${p}% pekerjaannya bisa dibagi rata. Percepatan tertinggi, kalau $r$ boleh pecahan?`, `Area ${n}, equal cores, and a core of size $r$ runs $\\sqrt r$ times faster. ${p}% of the work divides evenly. The highest speed-up, if $r$ may be a fraction?`),
      steps: [`$r^* = ${n}\\cdot\\frac{${f(1 - fr)}}{${fr}} = ${f((n * (1 - fr)) / fr)}$`, `$\\frac12\\sqrt{\\frac{${n}}{${fr}\\cdot${f(1 - fr)}}} = ${f(answer)}$`] };
  }),
  problem('al-l-mikro', 'al-eksekusi', 'al-mikro', T('Satu atau dua tingkat?', 'One level or two?'), (rng) => {
    const [L, w, D] = [10 * int(rng, 20, 120), int(rng, 30, 90), int(rng, 20, 180)]; const p = ceil(log2(D)); const answer = L * p + D * w;
    return { given: { L, w, D }, tol: 0, unit: '', answer,
      ask: T(`Mikroprogram ${L} baris selebar ${w} bit, ${D} di antaranya berbeda. Berapa bit seluruhnya dengan dua tingkat?`, `A microprogram of ${L} lines, ${w} bits wide, of which ${D} differ. How many bits in all with two levels?`),
      steps: [T(`Penunjuknya $\\lceil\\log_2${D}\\rceil = ${p}$ bit.`, `Pointers take $\\lceil\\log_2${D}\\rceil = ${p}$ bits.`), T(`$${L}\\cdot${p} + ${D}\\cdot${w} = ${answer}$, lawan $${L * w}$ dengan satu tingkat.`, `$${L}\\cdot${p} + ${D}\\cdot${w} = ${answer}$, against $${L * w}$ with one level.`)] };
  }),
  problem('al-l-tabel', 'al-eksekusi', 'al-tabel', T('Putaran serakah', 'The greedy cycle'), (rng) => {
    let [clocks, bad] = [[], new Set()];
    while (bad.size < 3) { clocks = [...new Set([0, int(rng, 1, 4), int(rng, 3, 7), int(rng, 5, 9)])].sort((a, b) => a - b); bad = new Set(clocks.flatMap((a) => clocks.filter((b) => b > a).map((b) => b - a))); }
    let state = [...bad]; const seen = {}; const waits = [];
    for (;;) { const key = state.sort((a, b) => a - b).join(); if (key in seen) { waits.splice(0, seen[key]); break; } seen[key] = waits.length; let d = 1; while (state.includes(d)) d++; waits.push(d); state = [...new Set([...state.filter((x) => x > d).map((x) => x - d), ...bad])]; }
    const answer = waits.reduce((a, b) => a + b, 0) / waits.length; const F = [...bad].sort((a, b) => a - b);
    return { given: { clocks }, unit: '', answer,
      ask: T(`Tiap operasi memakai sebuah unit di clock ${clocks.join(', ')} sesudah mulai. Operasi baru selalu mulai secepat mungkin. Berapa rata-rata jarak antar mulai dalam jangka panjang?`, `Each operation uses a unit in clocks ${clocks.join(', ')} after it starts. New operations always start as soon as possible. What is the mean distance between starts in the long run?`),
      steps: [`$F = \\{${F.join(', ')}\\}$`, T(`Telusuri himpunan jarak terlarang sampai kembali: putarannya ${waits.join(', ')}.`, `Follow the set of forbidden distances until it returns: the cycle is ${waits.join(', ')}.`), `$${f(answer)}$`] };
  }),
  problem('al-l-acak', 'al-eksekusi', 'al-acak', T('Rantai terpanjang', 'The longest chain'), (rng) => {
    const kinds = [['lw', 3], ['mul', 4], ['add', 1]]; const code = Array.from({ length: 7 }, (_, i) => ({ kind: i === 0 ? kinds[0] : pick(rng, kinds), from: i ? [...new Set([int(rng, 0, i - 1), int(rng, max(0, i - 3), i - 1)])] : [] }));
    const end = []; code.forEach((c, i) => end.push(max(0, ...c.from.map((k) => end[k])) + c.kind[1])); const answer = max(...end);
    return { given: { code: code.map((c) => ({ wait: c.kind[1], from: c.from })) }, tol: 0, unit: '', answer,
      ask: T(`Unit dan jendelanya tak terbatas, dan namanya sudah diganti. ‹lw› 3 clock, ‹mul› 4, ‹add› 1. Dalam kurung: hasil yang dibaca. ${code.map((c, i) => `‹${c.kind[0]} r${i}›${c.from.length ? ` (${c.from.map((k) => `r${k}`).join(', ')})` : ''}`).join('; ')}. Berapa clock sampai semuanya selesai?`, `Units and window are unlimited, and names have been replaced. ‹lw› takes 3 clocks, ‹mul› 4, ‹add› 1. In brackets: the results read. ${code.map((c, i) => `‹${c.kind[0]} r${i}›${c.from.length ? ` (${c.from.map((k) => `r${k}`).join(', ')})` : ''}`).join('; ')}. How many clocks until all are done?`),
      steps: [T('Tiap hasil selesai di (selesai paling lambat dari sumbernya) + latensinya.', 'Each result finishes at (the latest finish of its sources) + its latency.'), `$${end.join(',\\ ')}$`] };
  }),
  problem('al-l-spekulasi', 'al-eksekusi', 'al-spekulasi', T('Jendela yang berguna', 'The useful window'), (rng) => {
    const [d, a, k] = [int(rng, 4, 8), int(rng, 88, 99), int(rng, 10, 60)]; const q = a / 100; const answer = (d * (1 - q ** k)) / (1 - q);
    return { given: { d, a, k }, unit: '', answer,
      ask: T(`Tiap instruksi ke-${d} cabang, ditebak benar ${a}%, saling bebas. Jendelanya ${d * k} instruksi, jadi ${k} kelompok yang masing-masing berakhir dengan cabang. Rata-rata berapa instruksi di jendela yang ada di jalur yang benar?`, `Every ${d}th instruction is a branch, guessed right ${a}% of the time, independently. The window holds ${d * k} instructions, so ${k} groups each ending in a branch. On average how many instructions in the window are on the right path?`),
      steps: [T('Kelompok ke-$j$ (dari 0) berguna dengan peluang $q^j$.', 'Group $j$ (from 0) is useful with probability $q^j$.'), `$${d}\\cdot\\frac{1 - ${q}^{${k}}}{${f(1 - q)}} = ${f(answer)}$`] };
  }),
  problem('al-l-lebar', 'al-eksekusi', 'al-lebar', T('Meleset yang bertumpuk', 'Overlapping misses'), (rng) => {
    const [k, P, W, base] = [int(rng, 2, 20), 10 * int(rng, 15, 45), 16 * int(rng, 4, 38), int(rng, 20, 60) / 100]; const m = k / 1000; const answer = base + P / (W - 1 + 1 / m);
    return { given: { k, P, W, base }, unit: '', answer,
      ask: T(`CPI ${base} tanpa meleset. ${k} dari 1000 instruksi meleset, saling bebas, ${P} clock. Jendelanya ${W}. CPI seluruhnya menurut model tumpang-tindih?`, `CPI ${base} without misses. ${k} of 1000 instructions miss, independently, for ${P} clocks. The window is ${W}. The overall CPI by the overlap model?`),
      steps: [T(`Satu tunggu per $${W} - 1 + ${f(1 / m)}$ instruksi.`, `One wait per $${W} - 1 + ${f(1 / m)}$ instructions.`), `$${base} + \\frac{${P}}{${f(W - 1 + 1 / m)}} = ${f(answer)}$`] };
  }),
  problem('al-l-vliw', 'al-eksekusi', 'al-vliw', T('Batas bawah II', 'The lower bound on II'), (rng) => {
    const [mem, mul, add, pm, pa, lat, dist] = [int(rng, 2, 9), int(rng, 1, 5), int(rng, 2, 9), int(rng, 1, 2), int(rng, 1, 2), int(rng, 3, 16), int(rng, 1, 3)]; const answer = max(ceil(mem / pm), mul, ceil(add / pa), ceil(lat / dist));
    return { given: { mem, mul, add, pm, pa, lat, dist }, tol: 0, unit: '', answer,
      ask: T(`Satu putaran: ${mem} operasi memori (${pm} porta), ${mul} perkalian (1 unit), ${add} penjumlahan (${pa} unit). Satu lingkaran ketergantungan berlatensi total ${lat} dengan jarak ${dist} putaran. Batas bawah II?`, `One round: ${mem} memory operations (${pm} port${pm > 1 ? 's' : ''}), ${mul} multiplication${mul > 1 ? 's' : ''} (1 unit), ${add} additions (${pa} unit${pa > 1 ? 's' : ''}). One cycle of dependences has total latency ${lat} and distance ${dist}. The lower bound on II?`),
      steps: [T(`Unit: $\\max(${ceil(mem / pm)}, ${mul}, ${ceil(add / pa)})$.`, `Units: $\\max(${ceil(mem / pm)}, ${mul}, ${ceil(add / pa)})$.`), T(`Lingkaran: $\\lceil\\frac{${lat}}{${dist}}\\rceil = ${ceil(lat / dist)}$. Ambil yang terbesar: ${answer}.`, `Cycle: $\\lceil\\frac{${lat}}{${dist}}\\rceil = ${ceil(lat / dist)}$. Take the largest: ${answer}.`)] };
  }),
  problem('al-l-vektor', 'al-eksekusi', 'al-vektor', T('Utas dengan waktu acak', 'Threads with random times'), (rng) => {
    const [n, ratio] = [int(rng, 2, 6), int(rng, 2, 10)]; const answer = 100 * randomThreads(n, ratio);
    return { given: { n, ratio }, unit: '%', answer,
      ask: T(`${n} utas berbagi satu prosesor. Waktu kerja dan waktu tunggu acak eksponensial, dan tunggunya rata-rata ${ratio} kali lebih lama daripada kerjanya. Pindah utas gratis. Berapa persen clock yang berguna?`, `${n} threads share one processor. Run and wait times are random and exponential, and the wait is ${ratio} times as long as the run on average. Switching is free. What percentage of clocks is useful?`),
      steps: [`$\\frac1{\\pi_0} = \\sum_{k=0}^{${n}} \\frac{${n}!}{(${n}-k)!}\\left(\\frac1{${ratio}}\\right)^k = ${f(1 / (1 - answer / 100), 5)}$`, `$1 - \\pi_0 = ${f(answer)}\\%$`] };
  }),
  problem('al-l-teknologi', 'al-data', 'al-teknologi', T('Ukuran cache terbaik', 'The best cache size'), (rng) => {
    const [m1, P, tau, a] = [int(rng, 5, 15), 10 * int(rng, 5, 30), int(rng, 20, 60) / 100, pick(rng, [0.4, 0.5, 0.6])]; const answer = ((2 * a * (m1 / 100) * P) / tau) ** (1 / (a + 0.5));
    return { given: { m1, P, tau, a }, unit: '', answer,
      ask: T(`Waktu kena $${tau}\\sqrt C$ clock dengan $C$ dalam KiB, bagian meleset $${m1}\\%\\cdot C^{-${a}}$, harga meleset ${P} clock. Berapa KiB ukuran terbaiknya?`, `Hit time $${tau}\\sqrt C$ clocks with $C$ in KiB, miss rate $${m1}\\%\\cdot C^{-${a}}$, a miss costs ${P} clocks. What is the best size in KiB?`),
      steps: [T('Nolkan turunan waktu rata-ratanya.', 'Set the derivative of the mean time to zero.'), `$C^* = \\left(\\frac{2\\cdot${a}\\cdot${m1 / 100}\\cdot${P}}{${tau}}\\right)^{1/${a + 0.5}} = ${f(answer)}$`] };
  }),
  problem('al-l-cache', 'al-data', 'al-cache', T('Jarak tumpukan', 'Stack distances'), (rng) => {
    const seq = Array.from({ length: 12 }, () => 'abcde'[int(rng, 0, 4)]); const k = int(rng, 2, 4); const stack = []; const dist = seq.map((x) => { const at = stack.indexOf(x); if (at >= 0) stack.splice(at, 1); stack.unshift(x); return at < 0 ? Infinity : at + 1; }); const answer = dist.filter((d) => d > k).length;
    return { given: { seq, k }, tol: 0, unit: '', answer,
      ask: T(`Urutan akses: $${seq.join('\\,')}$. Berapa kali cache LRU dengan ${k} tempat meleset, mulai dari kosong?`, `The accesses: $${seq.join('\\,')}$. How often does an LRU cache of ${k} places miss, starting empty?`),
      steps: [T(`Jarak tumpukannya: $${dist.map((d) => (d === Infinity ? '\\infty' : d)).join(',\\ ')}$.`, `The stack distances: $${dist.map((d) => (d === Infinity ? '\\infty' : d)).join(',\\ ')}$.`), T(`${answer} di antaranya lebih dari ${k}.`, `${answer} of them exceed ${k}.`)] };
  }),
  problem('al-l-alamat', 'al-data', 'al-alamat', T('Terjemahan di mesin virtual', 'Translation in a virtual machine'), (rng) => {
    const [g, h, m, c] = [int(rng, 2, 5), int(rng, 2, 5), int(rng, 1, 30) / 10, 5 * int(rng, 2, 10)]; const answer = (m / 100) * c * ((g + 1) * (h + 1) - 1);
    return { given: { g, h, m, c }, unit: '', answer,
      ask: T(`Tabel tamu ${g} tingkat, tabel inang ${h} tingkat. ${m}% akses meleset di TLB, dan tiap bacaan tabel ${c} clock. Rata-rata berapa clock tambahan per akses?`, `Guest tables of ${g} levels, host tables of ${h}. ${m}% of accesses miss in the TLB, and each table read takes ${c} clocks. How many extra clocks per access on average?`),
      steps: [`$(${g}+1)(${h}+1) - 1 = ${(g + 1) * (h + 1) - 1}$`, `$${m / 100}\\cdot${(g + 1) * (h + 1) - 1}\\cdot${c} = ${f(answer)}$`] };
  }),
  problem('al-l-kunci', 'al-data', 'al-kunci', T('Batas dari sebuah kunci', 'The limit of a lock'), (rng) => {
    const [out, inside, move, N] = [100 * int(rng, 10, 60), 10 * int(rng, 5, 40), 10 * int(rng, 2, 20), int(rng, 4, 64)]; const answer = min(N, (out + inside) / (inside + move));
    return { given: { out, inside, move, N }, unit: '', answer,
      ask: T(`Tiap pekerjaan: ${out} clock di luar kunci dan ${inside} di dalam. Dengan beberapa inti, tiap serah terima kunci menambah ${move} clock ke bagian yang cuma boleh dimasuki satu inti. Batas atas percepatan ${N} inti dibanding satu inti (yang nggak membayar serah terima)?`, `Each job: ${out} clocks outside a lock and ${inside} inside. With several cores, each handover of the lock adds ${move} clocks to the part only one core may be in. The upper bound on the speed-up of ${N} cores over one core (which pays no handover)?`),
      steps: [T(`Kunci melayani satu pekerjaan per $${inside} + ${move} = ${inside + move}$ clock.`, `The lock serves one job per $${inside} + ${move} = ${inside + move}$ clocks.`), `$\\min\\left(${N},\\ \\frac{${out + inside}}{${inside + move}}\\right) = ${f(answer)}$`] };
  }),
  problem('al-l-intip', 'al-data', 'al-intip', T('Hitung pemakaian bus', 'Count the bus uses'), (rng) => {
    const ops = Array.from({ length: 8 }, () => [rng() < 0.45 ? 'W' : 'R', int(rng, 0, 2)]); const s = ['I', 'I', 'I'];
    const uses = ops.map(([op, c]) => { const others = [0, 1, 2].filter((i) => i !== c && s[i] !== 'I'); if (op === 'R') { if (s[c] !== 'I') return 0; others.forEach((i) => { s[i] = 'S'; }); s[c] = others.length ? 'S' : 'E'; return 1; } const quiet = 'ME'.includes(s[c]); s.fill('I'); s[c] = 'M'; return quiet ? 0 : 1; }); const answer = uses.reduce((a, b) => a + b, 0);
    return { given: { ops }, tol: 0, unit: '', answer,
      ask: T(`MESI, tiga cache di satu bus, satu baris yang belum ada di mana-mana. R$c$ berarti inti $c$ membaca, W$c$ menulis: ${ops.map(([o, c]) => o + c).join(', ')}. Berapa kali busnya dipakai (permintaan baris atau klaim)?`, `MESI, three caches on one bus, one line that nobody holds yet. R$c$ means core $c$ reads, W$c$ writes: ${ops.map(([o, c]) => o + c).join(', ')}. How many times is the bus used (a line request or a claim)?`),
      steps: [T('Bacaan memakai bus dari I. Tulisan memakai bus dari I atau S, nggak dari E atau M.', 'A read uses the bus from I. A write uses it from I or S, not from E or M.'), `$${uses.join(' + ')} = ${answer}$`] };
  }),
  problem('al-l-andal', 'al-data', 'al-andal', T('Lima yang memilih', 'Five that vote'), (rng) => {
    const [n, p] = [pick(rng, [3, 5, 7]), int(rng, 60, 95)]; const answer = majority(n, p / 100);
    return { given: { n, p }, unit: '', answer,
      ask: T(`${n} salinan sebuah modul memilih dengan mayoritas. Tiap modul bekerja dengan peluang ${p / 100}, saling bebas, dan pemilihnya sempurna. Berapa peluang hasilnya benar?`, `${n} copies of a module vote by majority. Each works with probability ${p / 100}, independently, and the voter is perfect. What is the probability of a right result?`),
      steps: [T(`Jumlahkan peluang binomial untuk paling sedikit ${(n + 1) / 2} yang bekerja.`, `Add the binomial probabilities of at least ${(n + 1) / 2} working.`), `$${f(answer, 5)}$`] };
  }),
  problem('al-l-saraf', 'al-data', 'al-saraf', T('Clock untuk satu perkalian matriks', 'Clocks for one matrix product'), (rng) => {
    const N = pick(rng, [8, 16, 32]); const [n, m, K] = [N * int(rng, 1, 8), N * int(rng, 1, 8), int(rng, 20, 400)]; const answer = ((n * m) / (N * N)) * (K + 2 * N - 2);
    return { given: { N, n, m, K }, tol: 0, unit: '', answer,
      ask: T(`Array ${N} × ${N} dengan hasil yang tetap di sel. $A$ berukuran ${n} × ${K} dan $B$ ${K} × ${m}. Petaknya dikerjakan satu per satu tanpa tumpang-tindih. Berapa clock?`, `A ${N} × ${N} array where results stay in the cells. $A$ is ${n} × ${K} and $B$ is ${K} × ${m}. Tiles run one after the other without overlap. How many clocks?`),
      steps: [T(`$${(n / N)}\\cdot${m / N} = ${(n * m) / (N * N)}$ petak.`, `$${(n / N)}\\cdot${m / N} = ${(n * m) / (N * N)}$ tiles.`), `$${(n * m) / (N * N)}\\cdot(${K} + ${2 * N} - 2) = ${answer}$`] };
  }),
];
