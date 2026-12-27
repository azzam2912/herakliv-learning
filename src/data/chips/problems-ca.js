// Practice problems with random numbers for C and assembly; format as in problems.js, which merges them in.
import { structSize } from './graphs-ca.js';

const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const range = (n) => Array.from({ length: n }, (_, i) => i);
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });
const { ceil, floor, log2, max } = Math;
const hex = (x, n) => `‹0x${x.toString(16).toUpperCase().padStart(n, '0')}›`;
const ones = (n) => [...n.toString(2)].filter((b) => b === '1').length;

export const C_PROBLEMS = [
  problem('ca-l-bit', 'ca-bahasa', 'ca-bit', T('Selisih yang membungkus', 'A difference that wraps'), (rng) => {
    const [a, b] = [int(rng, 0, 4095), int(rng, 0, 4095)]; const u = (a - b + 4096) % 4096; const s = u >= 2048 ? u - 4096 : u;
    return { given: { a, b }, tol: 0, unit: '', answer: floor(s / 4),
      ask: T(`Register 12 bit berisi $a$ = ${hex(a, 3)} dan $b$ = ${hex(b, 3)}. Prosesor menghitung $a-b$ (12 bit), lalu menggeser hasilnya ke kanan 2 secara aritmetik. Berapa hasilnya, dibaca bertanda?`, `12-bit registers hold $a$ = ${hex(a, 3)} and $b$ = ${hex(b, 3)}. The processor computes $a-b$ (12 bits), then shifts it right by 2 arithmetically. What is the result, read as signed?`),
      steps: [`$a-b \\equiv ${a} - ${b} \\equiv ${u} \\pmod{4096}$`, u >= 2048 ? T(`Bit teratasnya 1: $${u} - 4096 = ${s}$.`, `Its top bit is 1: $${u} - 4096 = ${s}$.`) : T(`Bit teratasnya 0, jadi nilainya $${s}$.`, `Its top bit is 0, so the value is $${s}$.`), `$\\left\\lfloor\\frac{${s}}4\\right\\rfloor = ${floor(s / 4)}$`] };
  }),
  problem('ca-l-kontrol', 'ca-bahasa', 'ca-kontrol', T('Perkalian untuk sebuah pangkat', 'Products for a power'), (rng) => {
    const n = int(rng, 50, 9999); const k = floor(log2(n)); const answer = k + ones(n);
    return { given: { n }, tol: 0, unit: '', answer,
      ask: T(`Berapa perkalian yang dipakai ‹power(b, ${n})›? (Pengkuadratan ikut dihitung, dan perkalian pertama dengan 1 juga.)`, `How many multiplications does ‹power(b, ${n})› use? (Squarings count, and so does the first product with 1.)`),
      steps: [`$${n} = ${n.toString(2)}_2$`, T(`$${k}$ pengkuadratan, dan satu perkalian untuk tiap angka 1: $${k} + ${ones(n)} = ${answer}$.`, `$${k}$ squarings, and one product for each one bit: $${k} + ${ones(n)} = ${answer}$.`)] };
  }),
  problem('ca-l-penunjuk', 'ca-bahasa', 'ca-penunjuk', T('Alamat di tiga dimensi', 'An address in three dimensions'), (rng) => {
    const [type, s] = pick(rng, [['int16_t', 2], ['int32_t', 4], ['double', 8]]); const [A, B, C] = [int(rng, 4, 20), int(rng, 5, 60), int(rng, 5, 60)];
    const [i, j, k] = [int(rng, 1, A - 1), int(rng, 1, B - 1), int(rng, 1, C - 1)]; const at = (i * B + j) * C + k;
    return { given: { s, A, B, C, i, j, k }, tol: 0, unit: '', answer: at * s,
      ask: T(`‹${type} t[${A}][${B}][${C}]›. Berapa **byte** jarak dari ‹t[0][0][0]› ke ‹t[${i}][${j}][${k}]›?`, `‹${type} t[${A}][${B}][${C}]›. How many **bytes** from ‹t[0][0][0]› to ‹t[${i}][${j}][${k}]›?`),
      steps: [`$(${i}\\cdot${B} + ${j})\\cdot${C} + ${k} = ${at}$`, T(`Kali ukuran elemennya: $${at}\\cdot${s} = ${at * s}$.`, `Times the element size: $${at}\\cdot${s} = ${at * s}$.`)] };
  }),
  problem('ca-l-struktur', 'ca-bahasa', 'ca-struktur', T('Lubang yang bisa dihapus', 'Holes that can be removed'), (rng) => {
    const NAMES = { 1: 'uint8_t', 2: 'uint16_t', 4: 'uint32_t', 8: 'uint64_t' }; let f; let best;
    do { f = range(int(rng, 4, 7)).map(() => pick(rng, [1, 1, 2, 4, 8])); best = [...f].sort((a, b) => b - a); } while (structSize(f) === structSize(best));
    let at = 0; const offsets = f.map((a) => { const o = ceil(at / a) * a; at = o + a; return o; });
    return { given: { f }, tol: 0, unit: '', answer: structSize(f) - structSize(best),
      ask: T(`Sebuah ‹struct› punya medan bertipe ${f.map((a) => `‹${NAMES[a]}›`).join(', ')}, dalam urutan itu. Berapa byte lebih kecil ia kalau urutannya yang terbaik?`, `A ‹struct› has fields of types ${f.map((a) => `‹${NAMES[a]}›`).join(', ')}, in that order. How many bytes smaller is it in the best order?`),
      steps: [T(`Offset sekarang: $${offsets.join(',\\,')}$, dan ukurannya $${structSize(f)}$.`, `Offsets now: $${offsets.join(',\\,')}$, and the size is $${structSize(f)}$.`), T(`Dari besar ke kecil: isinya ${f.reduce((a, b) => a + b)} byte, dibulatkan ke kelipatan ${best[0]}: $${structSize(best)}$.`, `From large to small: ${f.reduce((a, b) => a + b)} bytes of contents, rounded up to a multiple of ${best[0]}: $${structSize(best)}$.`), `$${structSize(f)} - ${structSize(best)} = ${structSize(f) - structSize(best)}$`] };
  }),
  problem('ca-l-tumpukan', 'ca-bahasa', 'ca-tumpukan', T('Stack yang cukup', 'Enough stack'), (rng) => {
    const N = ['main', 'read', 'parse', 'solve', 'log', 'write']; const frame = N.map(() => 16 * int(rng, 1, 12));
    const calls = N.map((_, i) => range(N.length).filter((j) => j > i && (j === i + 1 ? i === 0 || rng() < 0.6 : rng() < 0.45)));
    const deep = Array(N.length).fill(0); for (let i = N.length - 1; i >= 0; i--) deep[i] = frame[i] + max(0, ...calls[i].map((j) => deep[j]));
    const path = [0]; for (;;) { const i = path.at(-1); if (!calls[i].length) break; path.push(calls[i].reduce((a, b) => (deep[b] > deep[a] ? b : a))); }
    const irq = 16 * int(rng, 4, 12);
    const list = (none) => N.map((n, i) => `‹${n}› (${frame[i]}) → ${calls[i].length ? calls[i].map((j) => `‹${N[j]}›`).join(', ') : none}`).join('; ');
    return { given: { frame, calls, irq }, tol: 0, unit: '', answer: deep[0] + irq,
      ask: T(`Bingkai tiap fungsi (byte), dan siapa yang ia panggil: ${list('nggak ada')}. Satu interupsi butuh ${irq} byte dan bisa datang kapan saja. Berapa byte stack yang dijamin cukup?`, `Each function's frame (bytes), and whom it calls: ${list('nobody')}. One interrupt takes ${irq} bytes and may come at any time. How many bytes of stack are sure to be enough?`),
      steps: [T('Dari belakang: tiap fungsi butuh bingkainya ditambah yang terdalam di antara yang ia panggil.', 'From the back: each function needs its own frame plus the deepest among those it calls.'), T(`Jalan terdalam: ${path.map((i) => `‹${N[i]}›`).join(' → ')}, yaitu $${path.map((i) => frame[i]).join(' + ')} = ${deep[0]}$.`, `The deepest path: ${path.map((i) => `‹${N[i]}›`).join(' → ')}, which is $${path.map((i) => frame[i]).join(' + ')} = ${deep[0]}$.`), `$${deep[0]} + ${irq} = ${deep[0] + irq}$`] };
  }),
  problem('ca-l-instruksi', 'ca-mesin', 'ca-instruksi', T('Ke mana cabang ini?', 'Where does this branch go?'), (rng) => {
    let d = 0; while (Math.abs(d) < 8) d = 4 * int(rng, -500, 500); const [rs1, rs2, f3] = [int(rng, 1, 31), int(rng, 0, 31), pick(rng, [0, 1, 4, 5, 6, 7])];
    const v = d & 0x1FFF; const bit = (h, l) => (v >> l) & (2 ** (h - l + 1) - 1);
    const w = (((bit(12, 12) << 31) | (bit(10, 5) << 25) | (rs2 << 20) | (rs1 << 15) | (f3 << 12) | (bit(4, 1) << 8) | (bit(11, 11) << 7) | 0x63) >>> 0);
    const b = w.toString(2).padStart(32, '0');
    return { given: { w }, tol: 0, unit: '', answer: d,
      ask: T(`${hex(w, 8)} adalah sebuah cabang. Berapa offsetnya dalam byte (negatif kalau mundur)?`, `${hex(w, 8)} is a branch. What is its offset in bytes (negative if backwards)?`),
      steps: [T(`Bit 31:25 = ${b.slice(0, 7)}, bit 11:7 = ${b.slice(20, 25)}.`, `Bits 31:25 = ${b.slice(0, 7)}, bits 11:7 = ${b.slice(20, 25)}.`), T(`Susun ulang $i_{12}\\,i_{11}\\,i_{10:5}\\,i_{4:1}\\,0$: ${b[0]} ${b[24]} ${b.slice(1, 7)} ${b.slice(20, 24)} 0.`, `Rearrange as $i_{12}\\,i_{11}\\,i_{10:5}\\,i_{4:1}\\,0$: ${b[0]} ${b[24]} ${b.slice(1, 7)} ${b.slice(20, 24)} 0.`), d < 0 ? `$${v} - 8192 = ${d}$` : `$${d}$`] };
  }),
  problem('ca-l-panggil', 'ca-mesin', 'ca-panggil', T('Instruksi dalam rekursi', 'Instructions in a recursion'), (rng) => {
    const [k, own, leaf] = [int(rng, 2, 4), int(rng, 12, 40), int(rng, 2, 4)]; const n = int(rng, 3, k === 2 ? 10 : 6); const parts = (k ** n - 1) / (k - 1); const answer = own * parts + leaf * k ** n;
    return { given: { k, own, leaf, n }, tol: 0, unit: '', answer,
      ask: T(`‹f(n)› memanggil ‹f(n - 1)› sebanyak ${k} kali. Selain yang dijalankan di dalam panggilan itu, ia menjalankan ${own} instruksi sendiri. ‹f(0)› cuma ${leaf} instruksi. Berapa instruksi untuk ‹f(${n})›?`, `‹f(n)› calls ‹f(n - 1)› ${k} times. Apart from what runs inside those calls, it executes ${own} instructions of its own. ‹f(0)› takes just ${leaf} instructions. How many instructions for ‹f(${n})›?`),
      steps: [T(`Panggilan dengan $n\\ge1$: $1 + ${k} + \\dots + ${k}^{${n - 1}} = ${parts}$. Panggilan dengan $n=0$: $${k}^{${n}} = ${k ** n}$.`, `Calls with $n\\ge1$: $1 + ${k} + \\dots + ${k}^{${n - 1}} = ${parts}$. Calls with $n=0$: $${k}^{${n}} = ${k ** n}$.`), `$${own}\\cdot${parts} + ${leaf}\\cdot${k ** n} = ${answer}$`] };
  }),
  problem('ca-l-kompilasi', 'ca-mesin', 'ca-kompilasi', T('Membagi tanpa div', 'Dividing without div'), (rng) => {
    const d = 2 * int(rng, 1, 60) + 1; const [M, over] = [(k) => ceil(2 ** (16 + k) / d), (k) => ceil(2 ** (16 + k) / d) * d - 2 ** (16 + k)]; let k = 0; while (over(k) > 2 ** k) k++;
    return { given: { d }, tol: 0, unit: '', answer: k,
      ask: T(`Untuk tiap $0\\le x<2^{16}$ kita mau $\\left\\lfloor\\frac x{${d}}\\right\\rfloor = \\left\\lfloor\\frac{xM}{2^{16+k}}\\right\\rfloor$ dengan $M = \\left\\lceil\\frac{2^{16+k}}{${d}}\\right\\rceil$. Berapa $k\\ge0$ terkecil yang selalu benar?`, `For every $0\\le x<2^{16}$ we want $\\left\\lfloor\\frac x{${d}}\\right\\rfloor = \\left\\lfloor\\frac{xM}{2^{16+k}}\\right\\rfloor$ with $M = \\left\\lceil\\frac{2^{16+k}}{${d}}\\right\\rceil$. What is the smallest $k\\ge0$ that is always right?`),
      steps: [T(`Syaratnya $${d}M - 2^{16+k} \\le 2^k$.`, `The condition is $${d}M - 2^{16+k} \\le 2^k$.`), ...(k ? [T(`$k=${k - 1}$: selisihnya $${over(k - 1)} > ${2 ** (k - 1)}$, belum cukup.`, `$k=${k - 1}$: the difference is $${over(k - 1)} > ${2 ** (k - 1)}$, not enough.`)] : []), T(`$k=${k}$: $M=${M(k)}$, selisihnya $${over(k)} \\le ${2 ** k}$ ✓.`, `$k=${k}$: $M=${M(k)}$, the difference is $${over(k)} \\le ${2 ** k}$ ✓.`)] };
  }),
];
