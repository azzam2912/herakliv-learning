// Practice problems with random numbers for constructive computer architecture; format as in problems.js, which merges them in.
import { counterAccuracy } from './graphs-ak.js';

const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));

export const ARCH_PROBLEMS = [
  problem('ak-l-tumbuh', 'ak-prosesor', 'ak-tumbuh', T('Digit Booth', 'A Booth digit'), (rng) => {
    const [b, j] = [int(rng, -128, 127), int(rng, 0, 3)]; const bit = (i) => (i < 0 ? 0 : (b >> i) & 1); const answer = bit(2 * j - 1) + bit(2 * j) - 2 * bit(2 * j + 1);
    return { given: { b, j }, tol: 0, unit: '', answer,
      ask: T(`Tulis $${b}$ dalam 8 bit komplemen dua dan ubah jadi empat digit Booth dua bit, $\\sum_j d_j4^j$. Berapa $d_${j}$?`, `Write $${b}$ in 8-bit two's complement and recode it into four two-bit Booth digits, $\\sum_j d_j4^j$. What is $d_${j}$?`),
      steps: [T(`$${b}$ adalah ${(b & 255).toString(2).padStart(8, '0')}.`, `$${b}$ is ${(b & 255).toString(2).padStart(8, '0')}.`), `$b_{${2 * j - 1}} + b_{${2 * j}} - 2b_{${2 * j + 1}} = ${bit(2 * j - 1)} + ${bit(2 * j)} - 2\\cdot${bit(2 * j + 1)} = ${answer}$`] };
  }),
  problem('ak-l-aturan', 'ak-prosesor', 'ak-aturan', T('Berapa urutan serial?', 'How many serial orders?'), (rng) => {
    const chains = [int(rng, 1, 4), int(rng, 1, 4), int(rng, 1, 3)]; const n = chains[0] + chains[1] + chains[2]; const answer = fact(n) / chains.reduce((a, c) => a * fact(c), 1);
    return { given: { chains }, tol: 0, unit: '', answer,
      ask: T(`${n} aturan jalan di clock yang sama. Panah "membaca yang ditulis" membagi mereka jadi tiga rantai terpisah sepanjang ${chains.join(', ')}. Berapa urutan satu per satu yang pasti memberi hasil yang sama?`, `${n} rules fire in the same clock. The arrows "reads what is written by" split them into three separate chains of length ${chains.join(', ')}. How many one-at-a-time orders are sure to give the same result?`),
      steps: [T('Tiap rantai urutannya tetap. Yang bebas cuma cara menyelang-nyelingnya.', 'Each chain has a fixed order. Only the interleaving is free.'), `$\\frac{${n}!}{${chains.map((c) => `${c}!`).join('\\,')}} = ${answer}$`] };
  }),
  problem('ak-l-satu', 'ak-prosesor', 'ak-satu', T('Satu siklus atau bertahap?', 'One cycle or step by step?'), (rng) => {
    const [mem, reg, alu, load, store, branch] = [int(rng, 3, 9), int(rng, 1, 3), int(rng, 2, 6), 5 * int(rng, 3, 7), 5 * int(rng, 1, 3), 5 * int(rng, 2, 5)]; const rest = 100 - load - store - branch;
    const cpi = (5 * load + 4 * store + 3 * branch + 4 * rest) / 100; const T0 = Math.max(mem, reg, alu); const one = 2 * mem + reg + alu + 1; const answer = (cpi * T0) / one;
    return { given: { mem, reg, alu, load, store, branch }, unit: '', answer,
      ask: T(`Memori ${mem} ns, dekode ${reg} ns, ALU ${alu} ns, tulis 1 ns. Bertahap: load 5 tahap, store 4, cabang 3, lainnya 4, periode = tahap terpanjang. Campuran: ${load}% load, ${store}% store, ${branch}% cabang. Waktu per instruksi mesin bertahap dibagi mesin satu siklus?`, `Memory ${mem} ns, decode ${reg} ns, ALU ${alu} ns, write 1 ns. Step by step: loads take 5 steps, stores 4, branches 3, others 4, period = longest step. The mix: ${load}% loads, ${store}% stores, ${branch}% branches. The time per instruction of the step-by-step machine divided by that of the one-cycle machine?`),
      steps: [T(`Satu siklus: $2\\cdot${mem}+${reg}+${alu}+1 = ${one}$ ns.`, `One cycle: $2\\cdot${mem}+${reg}+${alu}+1 = ${one}$ ns.`), T(`Bertahap: CPI $${f(cpi)}$, periode ${T0} ns: ${f(cpi * T0)} ns.`, `Step by step: CPI $${f(cpi)}$, period ${T0} ns: ${f(cpi * T0)} ns.`), `$\\frac{${f(cpi * T0)}}{${one}} = ${f(answer)}$`] };
  }),
  problem('ak-l-epoch', 'ak-prosesor', 'ak-epoch', T('CPI dengan dua tempat koreksi', 'CPI with two places of correction'), (rng) => {
    const [b, taken, j, s] = [int(rng, 10, 25), 5 * int(rng, 8, 15), int(rng, 1, 8), int(rng, 3, 9)]; const answer = 1 + (b / 100) * (taken / 100) * (s - 1) + j / 100;
    return { given: { b, taken, j, s }, unit: '', answer,
      ask: T(`Tahap ambil selalu menebak $pc+4$. ${b}% instruksi cabang, ${taken}% di antaranya diambil dan dikoreksi di tahap ke-${s}. ${j}% instruksi ‹jal›, dikoreksi di tahap ke-2. Koreksi di tahap ke-$s$ membuang $s-1$ clock. CPI kalau nggak ada tunggu lain?`, `Fetch always guesses $pc+4$. ${b}% of instructions are branches, ${taken}% of those are taken and corrected in stage ${s}. ${j}% of instructions are ‹jal›, corrected in stage 2. A correction in stage $s$ loses $s-1$ clocks. The CPI if nothing else waits?`),
      steps: [`$1 + ${b / 100}\\cdot${taken / 100}\\cdot${s - 1} + ${j / 100}\\cdot1 = ${f(answer, 5)}$`] };
  }),
  problem('ak-l-bypass', 'ak-prosesor', 'ak-bypass', T('Jadwalkan enam instruksi', 'Schedule six instructions'), (rng) => {
    const lambda = int(rng, 2, 5); const code = Array.from({ length: 6 }, (_, i) => ({ load: rng() < 0.45, from: i ? [...new Set([int(rng, 0, i - 1), int(rng, Math.max(0, i - 2), i - 1)])] : [] }));
    const t = []; code.forEach((c, i) => t.push(Math.max(i ? t[i - 1] + 1 : 0, ...c.from.map((k) => t[k] + (code[k].load ? lambda : 1))))); const answer = t[5];
    const show = code.map((c, i) => `‹${c.load ? 'lw' : 'add'} r${i}›${c.from.length ? ` (${c.from.map((k) => `r${k}`).join(', ')})` : ''}`).join('; ');
    return { given: { lambda, code }, tol: 0, unit: '', answer,
      ask: T(`Satu instruksi per clock, berurutan. Hasil ‹add› bisa dipakai 1 clock kemudian, hasil ‹lw› ${lambda} clock kemudian. Dalam kurung: register yang dibaca. ${show}. Yang pertama dikeluarkan di clock 0. Kapan yang terakhir?`, `One instruction per clock, in order. An ‹add› result can be used 1 clock later, an ‹lw› result ${lambda} clocks later. In brackets: the registers read. ${show}. The first issues in clock 0. When does the last?`),
      steps: [T('$t_i$ = yang terbesar dari $t_{i-1}+1$ dan $t_j+\\lambda_j$ untuk tiap sumber.', '$t_i$ = the largest of $t_{i-1}+1$ and $t_j+\\lambda_j$ over the sources.'), `$t = ${t.join(',\\ ')}$`] };
  }),
  problem('ak-l-dalam', 'ak-prosesor', 'ak-dalam', T('Kedalaman terbaik', 'The best depth'), (rng) => {
    const [L, o, c, share] = [100 * int(rng, 12, 40), 5 * int(rng, 5, 16), int(rng, 3, 20), 10 * int(rng, 4, 9)]; const g = (c / 100) * (share / 100); const answer = (Math.sqrt(o) + Math.sqrt(g * L)) ** 2 * 1e-12;
    return { given: { L, o, c, share }, unit: 's', answer,
      ask: T(`Logika ${L} ps, register ${o} ps. ${c}% instruksi memicu koreksi yang membuang ${share}% dari kedalaman. Waktu per instruksi di kedalaman terbaik (boleh pecahan)?`, `Logic ${L} ps, registers ${o} ps. ${c}% of instructions cause a correction that loses ${share}% of the depth. The time per instruction at the best depth (fractions allowed)?`),
      steps: [`$\\gamma = ${f(g)},\\quad n^* = \\sqrt{\\frac{${L}}{${f(g)}\\cdot${o}}} = ${f(Math.sqrt(L / (g * o)))}$`, `$\\left(\\sqrt{${o}} + \\sqrt{${f(g * L)}}\\right)^2 = ${f(answer * 1e12)}\\text{ ps}$`] };
  }),
  problem('ak-l-tebak', 'ak-prosesor', 'ak-tebak', T('Penghitung di cabang acak', 'A counter on a random branch'), (rng) => {
    const [n, p] = [int(rng, 1, 3), int(rng, 11, 19) / 20]; const r = p / (1 - p); const answer = 100 * counterAccuracy(n, p);
    return { given: { n, p }, unit: '%', answer,
      ask: T(`Sebuah cabang diambil dengan peluang ${p}, saling bebas. Berapa persen tebakan penghitung ${n} bit yang benar, setelah lama berjalan?`, `A branch is taken with probability ${p}, independently. What percentage of the guesses of a ${n}-bit counter is right in the long run?`),
      steps: [`$r = \\frac{${p}}{${f(1 - p)}} = ${f(r)},\\quad \\pi_i \\propto r^i,\\ i = 0..${2 ** n - 1}$`, T('Tebakan "diambil" kalau isinya di separuh atas. Jumlahkan kedua cara benar.', 'It guesses "taken" in the upper half. Add the two ways of being right.'), `$${f(answer)}\\%$`] };
  }),
  problem('ak-l-cache', 'ak-memori', 'ak-cache', T('Loop di cache LRU', 'A loop in an LRU cache'), (rng) => {
    const [S, k] = [pick(rng, [8, 16, 32]), pick(rng, [1, 2, 4])]; const [N, rounds] = [int(rng, S, S * k * 2), int(rng, 5, 50)]; const [c, more] = [Math.floor(N / S), N % S];
    const set = (m) => (m <= k ? m : m * rounds); const answer = more * set(c + 1) + (S - more) * set(c);
    return { given: { S, k, N, rounds }, tol: 0, unit: '', answer,
      ask: T(`Cache ${S} set, ${k} way, LRU, awalnya kosong. Sebuah loop membaca ${N} baris berurutan, satu kali per baris, dan diulang ${rounds} kali. Berapa kali meleset?`, `A cache of ${S} sets and ${k} way${k > 1 ? 's' : ''} with LRU starts empty. A loop reads ${N} consecutive lines, once each, and is repeated ${rounds} times. How many misses?`),
      steps: [T(`${more} set menerima ${c + 1} baris, ${S - more} set menerima ${c}.`, `${more} sets receive ${c + 1} lines, ${S - more} sets receive ${c}.`), T(`Set dengan paling banyak ${k} baris meleset sekali per baris. Yang lebih, setiap kali.`, `Sets with at most ${k} line${k > 1 ? 's' : ''} miss once per line. Those with more miss every time.`), `$${more}\\cdot${set(c + 1)} + ${S - more}\\cdot${set(c)} = ${answer}$`] };
  }),
  problem('ak-l-trap', 'ak-memori', 'ak-trap', T('Dengan atau tanpa pengali', 'With or without a multiplier'), (rng) => {
    const [m, H, hw, cpi, s] = [int(rng, 5, 50) / 10, int(rng, 30, 200), int(rng, 3, 34), int(rng, 11, 18) / 10, int(rng, 5, 12)]; const trap = 2 * (s - 2) + H * cpi; const soft = (1 - m / 100) * cpi + (m / 100) * trap; const hard = (1 - m / 100) * cpi + (m / 100) * hw; const answer = soft / hard;
    return { given: { m, H, hw, cpi, s }, unit: '', answer,
      ask: T(`${m}% instruksi adalah ‹mul›, sisanya rata-rata ${cpi} clock. Emulasi: trap di tahap terakhir dari ${s} tahap membuang $${s}-2$ clock saat masuk dan saat keluar, dan handlernya ${H} instruksi dengan CPI ${cpi}. Pengali perangkat keras: ${hw} clock per ‹mul›. Berapa kali lebih lambat emulasinya?`, `${m}% of instructions are ‹mul›, the others take ${cpi} clocks on average. Emulation: a trap in the last of ${s} stages loses $${s}-2$ clocks on entry and on exit, and the handler has ${H} instructions with CPI ${cpi}. A hardware multiplier: ${hw} clocks per ‹mul›. How many times slower is the emulation?`),
      steps: [T(`Satu emulasi: $2\\cdot${s - 2} + ${H}\\cdot${cpi} = ${f(trap)}$ clock.`, `One emulation: $2\\cdot${s - 2} + ${H}\\cdot${cpi} = ${f(trap)}$ clocks.`), `$\\frac{${f(soft)}}{${f(hard)}} = ${f(answer)}$`] };
  }),
  problem('ak-l-halaman', 'ak-memori', 'ak-halaman', T('Berapa halaman tabel?', 'How many table pages?'), (rng) => {
    const regions = [[0, int(rng, 1, 40) * 256], [int(rng, 64, 200) * 1024 + int(rng, 0, 7) * 128, int(rng, 1, 24) * 256]]; const groups = regions.map(([start, n]) => Math.floor((start + n - 1) / 1024) - Math.floor(start / 1024) + 1); const answer = 1 + groups[0] + groups[1];
    const hex = (page) => `0x${(page * 4096).toString(16).padStart(8, '0')}`;
    return { given: { regions }, tol: 0, unit: '', answer,
      ask: T(`Sv32: 32 bit, halaman 4 KiB, entri 4 byte, dua tingkat. Sebuah program memakai ${regions[0][1] / 256} MiB mulai ‹${hex(0)}› dan ${regions[1][1] / 256} MiB mulai ‹${hex(regions[1][0])}›. Berapa halaman yang dipakai tabelnya?`, `Sv32: 32 bits, 4 KiB pages, 4-byte entries, two levels. A program uses ${regions[0][1] / 256} MiB from ‹${hex(0)}› and ${regions[1][1] / 256} MiB from ‹${hex(regions[1][0])}›. How many pages do its tables take?`),
      steps: [T('Satu tabel tingkat dua menutup 4 MiB yang mulai di kelipatan 4 MiB.', 'One second-level table covers 4 MiB starting at a multiple of 4 MiB.'), T(`Kelompok yang disentuh: ${groups[0]} dan ${groups[1]}. Ditambah akar: ${answer}.`, `Groups touched: ${groups[0]} and ${groups[1]}. Plus the root: ${answer}.`)] };
  }),
  problem('ak-l-koheren', 'ak-memori', 'ak-koheren', T('Hitung pesannya', 'Count the messages'), (rng) => {
    const ops = Array.from({ length: 6 }, () => [rng() < 0.45 ? 'W' : 'R', int(rng, 0, 3)]); const state = ['I', 'I', 'I', 'I']; const cost = [];
    for (const [op, c] of ops) {
      const others = state.filter((s, i) => i !== c && s !== 'I').length;
      if (op === 'R' ? state[c] !== 'I' : state[c] === 'M') { cost.push(0); continue; }
      if (op === 'R') { const owner = state.indexOf('M'); cost.push(owner >= 0 ? 4 : 2); if (owner >= 0) state[owner] = 'S'; state[c] = 'S'; } else { cost.push(2 + 2 * others); state.fill('I'); state[c] = 'M'; }
    }
    const answer = cost.reduce((a, b) => a + b, 0);
    return { given: { ops }, tol: 0, unit: '', answer,
      ask: T(`MSI dengan direktori, satu baris, empat inti, semuanya mulai di I. Permintaan dan izin masing-masing satu pesan, dan tiap pemegang yang harus melepas atau turun ke S butuh perintah dan jawaban. R$c$ berarti inti $c$ membaca, W$c$ menulis: ${ops.map(([o, c]) => o + c).join(', ')}. Berapa pesan seluruhnya?`, `MSI with a directory, one line, four cores, all starting in I. A request and a grant are one message each, and each holder that must let go or drop to S takes an order and an answer. R$c$ means core $c$ reads, W$c$ writes: ${ops.map(([o, c]) => o + c).join(', ')}. How many messages in all?`),
      steps: [T(`Per langkah: ${ops.map(([o, c], i) => `${o}${c}: ${cost[i]}`).join(', ')}.`, `Per step: ${ops.map(([o, c], i) => `${o}${c}: ${cost[i]}`).join(', ')}.`), T(`Jumlahnya ${answer}.`, `The sum is ${answer}.`)] };
  }),
  problem('ak-l-urutan', 'ak-memori', 'ak-urutan', T('Peluang urutan yang langka', 'The chance of a rare order'), (rng) => {
    const [m, n] = [int(rng, 2, 7), int(rng, 2, 7)]; const all = fact(m + n) / fact(m) / fact(n); const answer = 100 / all;
    return { given: { m, n }, unit: '%', answer,
      ask: T(`Dua inti menjalankan ${m} dan ${n} instruksi. Sebuah bug muncul cuma kalau seluruh program inti 1 jalan tepat di antara instruksi pertama dan kedua inti 0. Kalau semua selang-seling SC sama mungkin, berapa persen peluangnya?`, `Two cores run ${m} and ${n} instructions. A bug shows only if the whole program of core 1 runs exactly between the first and second instruction of core 0. If all SC interleavings are equally likely, what is its chance in percent?`),
      steps: [`$\\binom{${m + n}}{${m}} = ${all}$`, T(`Cuma satu yang cocok: $\\frac{100}{${all}} = ${f(answer)}\\%$.`, `Just one fits: $\\frac{100}{${all}} = ${f(answer)}\\%$.`)] };
  }),
];
