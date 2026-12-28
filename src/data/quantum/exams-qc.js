// Exam problems of quantum computing; format in ../circuits/exam.js. Numbers inside the solutions are computed
// here too. tests/qcomputing.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';
import { bb84, blockFails, reads, shorReads, sixState } from './graphs-qc.js';

const { PI, abs, acos, asin, ceil, cos, floor, log, log2, round, sin, sqrt } = Math;
const deg = PI / 180;
const f = (x, d = 3) => String(Number(x.toPrecision(d)));
/** A number as LaTeX with a power of ten. */
const pw = (x, d = 3) => { const [m, e] = x.toExponential(d - 1).split('e'); return `${m}\\times10^{${Number(e)}}`; };

// 1: gates and heat
const heat = 6000 * 1.380649e-23 * 300 * log(2) * 1e9;
// 2: comparing two states
const keep = (1 + cos(35 * deg) ** 2) / 2; const over = 2 * sin(500 * 0.05 * deg); const wander = (1 - cos(0.2 * deg) ** 500) / 2;
// 3: the angle of HTHT, in degrees, and when it first returns
const turn = (2 * acos(cos(PI / 8) ** 2)) / deg; let back = 1; while (abs((((back * turn) % 360) + 540) % 360 - 180) > 1) back += 1;
// 5: Simon
const birthday = 1 - Math.exp(-1e12 / 2 / 2 ** 40);
// 6: a period that does not fit
const third = 1 / (64 * 22) * (sin((PI * 22 * 63) / 64) / sin((PI * 63) / 64)) ** 2;
// 9: Grover with a wrong guess
const a4 = asin(1 / 32); const kBest = round(PI / (4 * a4) - 0.5); const twice = sin((2 * kBest + 1) * asin(1 / 16)) ** 2;
let cheap = Infinity; let kCheap = 0; for (let k = 1; k < 60; k++) { const c = k / sin((2 * k + 1) * a4) ** 2; if (c < cheap) { cheap = c; kCheap = k; } }
const years = ((PI / 4) * 2 ** 64) / 1e3 * 1e-6 / 31557600;
// 10: counting
const cAngle = asin(1 / 8); const cSpread = (2 * PI * sqrt(63)) / 64; const seen = reads(cAngle / PI, 7, 5) + reads(-cAngle / PI, 7, 5);
const root = (a, b, c) => (-b + sqrt(b * b - 4 * a * c)) / (2 * a); const uses = 1 / root(PI ** 2, cSpread, -1 / 4096);
// 11: Bell pairs
const F = 0.92; const e = (1 - F) / 3; const w = (4 * F - 1) / 3; const pass = (F + e) ** 2 + (2 * e) ** 2; const cleaned = (F ** 2 + e ** 2) / pass; const dirt = -F * log2(F) - 3 * e * log2(e);
// 12: a rotation cut into pieces
const [sA, cA] = [sin(0.1), cos(0.1)]; const al = acos(cA ** 2); const mis = 2 * sin(acos(cos(10 * al) * cos(sqrt(2)) + (sin(10 * al) * sin(sqrt(2)) * sqrt(2) * sA * cA) / sin(al)) / 2);
// 13: a density matrix
const big = 0.5 + sqrt(0.17); const h2 = (p) => -p * log2(p) - (1 - p) * log2(1 - p);
// 14: codes for losses
const lost4 = 0.9 ** 4 + 4 * 0.1 * 0.9 ** 3; const lost5 = 0.9 ** 5 + 5 * 0.1 * 0.9 ** 4 + 10 * 0.01 * 0.9 ** 3; const twoOf4 = (1 - 0.95 ** 4 - 4 * 0.05 * 0.95 ** 3) / 2;
// 15: errors that pass the checks of [[4,2,2]]
const q = 0.02 / 3; const quiet = 0.98 ** 4 + 3 * q ** 4; const harm = 18 * q ** 2 * 0.98 ** 2 + 24 * q ** 3 * 0.98 + 18 * q ** 4;
// 16: thresholds
const pth = 1 / 1770; const majority = 10 * 0.02 ** 3 * 0.98 ** 2 + 5 * 0.02 ** 4 * 0.98 + 0.02 ** 5;
// 17: a key
const sifted = 1e8 * 0.1 * 0.5 * 0.9; const key = sifted * (1 - 1.15 * h2(0.03) - h2(0.03));

export const QC_BASE_EXAMS = [
  exam('qc-x-klasik', 'qc-klasik', 35, ['Sirkuit yang bisa dibalik', 'Circuits that can be undone'],
    [r`Sebuah gerbang disebut **bisa dibalik** kalau masukannya selalu bisa dihitung kembali dari keluarannya. Gerbang NAND tidak bisa dibalik: dua bit masuk dan satu bit keluar. Soal ini membandingkan ongkos sirkuit biasa dengan ongkos sirkuit yang bisa dibalik, lalu menghitung berapa banyak gerbang kecil yang bisa dibalik.

**Sirkuitnya.** Sebuah pengali 32 bit memakai 6000 gerbang NAND dan punya 64 bit keluaran. Setiap NAND meninggalkan satu bit yang tidak diperlukan lagi, dan bit itu dihapus. Menurut batas Landauer, menghapus satu bit pada suhu $T$ melepaskan panas paling sedikit $k_BT\ln2$, dengan $k_B=1.381\times10^{-23}$ J/K. Chipnya bekerja pada 300 K.

**Gerbang yang dipakai.** Semuanya bisa dibalik. NOT membalik satu bit. CNOT membalik bit sasaran kalau bit kendalinya 1. Toffoli membalik bit sasaran kalau kedua bit kendalinya 1. Untuk membuat NAND yang bisa dibalik cukup satu Toffoli dengan sasaran yang mulai dari 1.

**Cara Bennett.** Hitung semuanya sambil menyimpan bit perantaranya, salin keluarannya dengan CNOT ke tempat yang kosong, lalu kerjakan semua Toffoli dalam urutan terbalik supaya bit perantaranya kembali ke keadaan awal.`,
      r`A gate is called **reversible** if its input can always be calculated back from its output. A NAND gate is not reversible: two bits go in and one bit comes out. This problem compares the cost of an ordinary circuit with that of a reversible one, and then counts how many small reversible gates there are.

**The circuit.** A 32-bit multiplier uses 6000 NAND gates and has 64 output bits. Every NAND leaves one bit that is no longer needed, and this bit is erased. By Landauer's bound, erasing one bit at the temperature $T$ releases a heat of at least $k_BT\ln2$, with $k_B=1.381\times10^{-23}$ J/K. The chip works at 300 K.

**The gates used.** All of them are reversible. NOT flips one bit. CNOT flips its target bit if its control bit is 1. Toffoli flips its target bit if both its control bits are 1. One Toffoli whose target starts at 1 is enough to make a reversible NAND.

**Bennett's method.** Compute everything while keeping the intermediate bits, copy the output with CNOTs to an empty place, then do all Toffolis in reverse order so that the intermediate bits return to their initial state.`], {},
    [r`Untuk (c) sampai (e): gerbang yang bisa dibalik pada 3 bit adalah permutasi dari 8 keadaan. NOT dan CNOT hanya membuat gerbang yang **linear**, yaitu yang berbentuk $x\to Mx\oplus c$, dengan $M$ matriks biner yang punya invers dan $c$ vektor biner.`, r`For (c) to (e): a reversible gate on 3 bits is a permutation of 8 states. NOT and CNOT only make **linear** gates, those of the form $x\to Mx\oplus c$, where $M$ is a binary matrix with an inverse and $c$ a binary vector.`],
    part([r`Sirkuit NAND yang biasa mengerjakan $10^9$ perkalian per detik. Berapa daya panas terkecil menurut batas Landauer (dalam **nW**)?`, r`The ordinary NAND circuit does $10^9$ multiplications per second. What is the smallest heat power allowed by Landauer's bound (in **nW**)?`], '', heat * 1e9, [r`Satu perkalian menghapus 6000 bit, jadi melepaskan paling sedikit $6000\,k_BT\ln2$. Dikalikan dengan banyaknya perkalian per detik:

$$6000\cdot10^9\cdot1.381\times10^{-23}\cdot300\cdot\ln2=${pw(heat)}\text{ W}=${f(heat * 1e9)}\text{ nW}$$

Chip yang sebenarnya memerlukan puluhan ribu kali lebih banyak, jadi batas ini belum menjadi kendala dalam praktik.`, r`One multiplication erases 6000 bits, so it releases at least $6000\,k_BT\ln2$. Times the number of multiplications per second:

$$6000\cdot10^9\cdot1.381\times10^{-23}\cdot300\cdot\ln2=${pw(heat)}\text{ W}=${f(heat * 1e9)}\text{ nW}$$

Real chips need tens of thousands of times more, so this bound is not yet a constraint in practice.`]),
    part([r`Pengali yang sama dibuat dengan cara Bennett. Berapa jumlah Toffoli dan CNOT seluruhnya? Gerbang NOT tidak dihitung.`, r`The same multiplier is made with Bennett's method. What is the total number of Toffolis and CNOTs? NOT gates are not counted.`], '', 12064, [r`Menghitung memerlukan 6000 Toffoli, satu untuk setiap NAND. Menyalin 64 bit keluaran memerlukan 64 CNOT. Membatalkan perhitungannya memerlukan 6000 Toffoli lagi. Jumlahnya $6000+64+6000=12\,064$, kira-kira dua kali sirkuit biasa.`, r`The computation takes 6000 Toffolis, one for each NAND. Copying the 64 output bits takes 64 CNOTs. Undoing the computation takes another 6000 Toffolis. The sum is $6000+64+6000=12\,064$, about twice the ordinary circuit.`], 0),
    part([r`Berapa banyak gerbang pada 3 bit yang bisa dibalik?`, r`How many reversible gates on 3 bits are there?`], '', 40320, [r`Tiga bit punya $2^3=8$ keadaan. Gerbang yang bisa dibalik mengirim setiap keadaan ke keadaan yang berbeda, jadi ia sebuah permutasi dari 8 benda. Banyaknya

$$8!=40\,320$$

NOT, CNOT, dan Toffoli bersama-sama membuat semuanya. Pada 3 bit sebuah Toffoli hanya menukar dua keadaan, jadi permutasi ganjil juga bisa dicapai.`, r`Three bits have $2^3=8$ states. A reversible gate sends every state to a different state, so it is a permutation of 8 objects. Their number is

$$8!=40\,320$$

NOT, CNOT and Toffoli together make all of them. On 3 bits a Toffoli only swaps two states, so odd permutations can be reached as well.`], 0),
    part([r`Berapa di antara gerbang di (c) yang bisa dibuat dari NOT dan CNOT saja?`, r`How many of the gates of (c) can be made from NOT and CNOT alone?`], '', 1344, [r`Gerbang seperti itu berbentuk $x\to Mx\oplus c$. Kita hitung pilihannya.

**Matriks $M$.** Kolom-kolomnya harus bebas linear. Kolom pertama boleh apa saja kecuali nol: 7 pilihan. Kolom kedua tidak boleh nol atau sama dengan yang pertama: 6 pilihan. Kolom ketiga tidak boleh salah satu dari 4 kombinasi kedua kolom itu: 4 pilihan. Jadi $7\cdot6\cdot4=168$.

**Vektor $c$.** Ada 8 pilihan.

Seluruhnya $168\cdot8=1344$, hanya $\frac1{30}$ dari semua gerbang yang bisa dibalik.`, r`Such a gate has the form $x\to Mx\oplus c$. We count the choices.

**The matrix $M$.** Its columns must be linearly independent. The first column may be anything but zero: 7 choices. The second may not be zero or equal to the first: 6 choices. The third may not be one of the 4 combinations of those two: 4 choices. So $7\cdot6\cdot4=168$.

**The vector $c$.** There are 8 choices.

In all $168\cdot8=1344$, only $\frac1{30}$ of all reversible gates.`], 0),
    part([r`Gerbang **Fredkin** menukar bit $y$ dan $z$ kalau $x=1$, dan tidak melakukan apa-apa kalau $x=0$. Berapa jumlah gerbang NOT, CNOT, dan Toffoli paling sedikit untuk membuatnya?`, r`A **Fredkin** gate swaps the bits $y$ and $z$ if $x=1$, and does nothing if $x=0$. What is the smallest number of NOT, CNOT and Toffoli gates that make it?`], '', 3, [r`**Tiga cukup.** Kerjakan CNOT dari $z$ ke $y$, lalu Toffoli dengan kendali $x,y$ dan sasaran $z$, lalu CNOT dari $z$ ke $y$ lagi. Kalau $x=0$ kedua CNOT saling menghapus. Kalau $x=1$ ketiganya menjadi tiga CNOT yang berselang-seling, dan itu menukar $y$ dan $z$.

**Dua tidak cukup.** Fredkin menukar tepat dua keadaan, $101$ dan $110$, jadi ia permutasi ganjil dan tidak linear. Karena itu paling sedikit satu gerbangnya Toffoli.

Kalau kedua gerbangnya Toffoli, hasilnya permutasi genap, jadi bukan Fredkin. Kalau yang satu Toffoli dan yang lain $L$, sebuah NOT atau CNOT, maka $L$ sama dengan hasil kali Toffoli dan Fredkin. Hasil kali itu menggerakkan paling banyak 4 keadaan, jadi $L$ bukan NOT, yang menggerakkan 8. CNOT menukar dua pasang keadaan, dan kedua anggota setiap pasangnya berbeda **satu** bit. Tetapi $101$ dan $110$ berbeda dua bit. Jadi $L$ juga bukan CNOT.

Satu gerbang saja jelas tidak cukup, karena Fredkin bukan Toffoli. Jadi jawabannya 3.`, r`**Three are enough.** Apply a CNOT from $z$ to $y$, then a Toffoli with the controls $x,y$ and the target $z$, then a CNOT from $z$ to $y$ again. If $x=0$ the two CNOTs cancel. If $x=1$ the three become three alternating CNOTs, and these swap $y$ and $z$.

**Two are not enough.** Fredkin swaps exactly two states, $101$ and $110$, so it is an odd permutation and not linear. So at least one of its gates is a Toffoli.

If both gates are Toffolis, the result is an even permutation, so it is not Fredkin. If one is a Toffoli and the other is $L$, a NOT or a CNOT, then $L$ equals the product of a Toffoli and Fredkin. This product moves at most 4 states, so $L$ is not a NOT, which moves 8. A CNOT swaps two pairs of states, and the two members of each pair differ in **one** bit. But $101$ and $110$ differ in two bits. So $L$ is not a CNOT either.

A single gate is clearly not enough, because Fredkin is not a Toffoli. So the answer is 3.`], 0),
    part([r`Cara Bennett memerlukan banyak tempat, karena setiap langkah disimpan. Ada cara lain yang hemat tempat untuk sebuah rantai $T$ langkah. Hitung dahulu sampai tengah, hitung paruh kedua dari situ, lalu batalkan paruh pertama. Setiap paruh dikerjakan dengan cara yang sama, jadi jumlah langkahnya $W(T)=3W\left(\frac T2\right)$ dengan $W(1)=1$. Berapa langkah seluruhnya untuk $T=1024$?`, r`Bennett's method needs much space, because every step is stored. There is another method that saves space for a chain of $T$ steps. First compute up to the middle, compute the second half from there, then undo the first half. Each half is done in the same way, so the number of steps is $W(T)=3W\left(\frac T2\right)$ with $W(1)=1$. How many steps does $T=1024$ take in all?`], '', 3 ** 10, [r`$1024=2^{10}$, jadi rumusnya dipakai 10 kali: $W=3^{10}=59\,049$ langkah.

Sebagai gantinya hanya diperlukan sekitar 11 tempat simpan, satu untuk setiap tingkat dan satu untuk hasilnya. Cara Bennett memerlukan $2\cdot1024=2048$ langkah, tetapi 1024 tempat.`, r`$1024=2^{10}$, so the formula is applied 10 times: $W=3^{10}=59\,049$ steps.

In return only about 11 places of storage are needed, one for each level and one for the result. Bennett's method takes $2\cdot1024=2048$ steps, but 1024 places.`], 0)),

  exam('qc-x-daftar', 'qc-daftar', 35, ['Membandingkan dua keadaan yang mirip', 'Comparing two states that are alike'],
    [r`Soal ini membahas dua hal: bagaimana dua keadaan kuantum yang tidak dikenal bisa dibandingkan, dan bagaimana galat kecil menumpuk di rangkaian yang panjang.

**Kedua keadaannya.** Keadaan yang dibandingkan adalah $|a\rangle=|0\rangle$ dan $|b\rangle=\cos35^\circ|0\rangle+\sin35^\circ|1\rangle$.

**Swap test.** Kita siapkan sebuah qubit bantu di $|0\rangle$, dan satu salinan dari masing-masing keadaan. Kerjakan Hadamard pada qubit bantu, lalu tukar kedua register kalau qubit bantunya 1, lalu kerjakan Hadamard lagi dan ukur qubit bantu itu. Sesaat sebelum pengukuran keadaannya

$$|0\rangle\frac{|ab\rangle+|ba\rangle}2+|1\rangle\frac{|ab\rangle-|ba\rangle}2$$

**Galat sebuah rangkaian.** Galat antara rangkaian ideal $U$ dan rangkaian yang sebenarnya $V$ adalah $E(U,V)=\max_\psi\lVert(U-V)\psi\rVert$. Kalau $V$ berbeda dari $U$ sebesar putaran dengan sudut $\theta$, galatnya $2\left\lvert\sin\frac\theta4\right\rvert$.`,
      r`This problem treats two things: how two unknown quantum states can be compared, and how small errors pile up in a long circuit.

**The two states.** The states compared are $|a\rangle=|0\rangle$ and $|b\rangle=\cos35^\circ|0\rangle+\sin35^\circ|1\rangle$.

**The swap test.** We prepare a helper qubit in $|0\rangle$, and one copy of each state. Apply a Hadamard to the helper, then swap the two registers if the helper is 1, then apply a Hadamard again and measure the helper. Just before the measurement the state is

$$|0\rangle\frac{|ab\rangle+|ba\rangle}2+|1\rangle\frac{|ab\rangle-|ba\rangle}2$$

**The error of a circuit.** The error between the ideal circuit $U$ and the actual circuit $V$ is $E(U,V)=\max_\psi\lVert(U-V)\psi\rVert$. If $V$ differs from $U$ by a rotation through the angle $\theta$, the error is $2\left\lvert\sin\frac\theta4\right\rvert$.`], {},
    [r`Peluang hasil 0 adalah kuadrat panjang dari $\frac{|ab\rangle+|ba\rangle}2$. Di dalamnya muncul $\langle ab|ba\rangle=\left\lvert\langle a|b\rangle\right\rvert^2$. Untuk (f), rata-rata cosinus dari sebuah jumlah sudut acak yang simetris adalah hasil kali rata-rata cosinusnya.`, r`The probability of the outcome 0 is the squared length of $\frac{|ab\rangle+|ba\rangle}2$. In it appears $\langle ab|ba\rangle=\left\lvert\langle a|b\rangle\right\rvert^2$. For (f), the mean cosine of a sum of symmetric random angles is the product of their mean cosines.`],
    part([r`Sebelum memakai perangkat keras, rangkaian dengan 34 qubit disimulasikan di komputer biasa, yang menyimpan setiap amplitudo dalam 8 byte. Berapa memori yang diperlukan (dalam **GB**, yaitu $10^9$ byte)?`, r`Before using hardware, a circuit with 34 qubits is simulated on an ordinary computer, which stores every amplitude in 8 bytes. How much memory is needed (in **GB**, that is, $10^9$ bytes)?`], '', (2 ** 34 * 8) / 1e9, [r`34 qubit punya $2^{34}=1.718\times10^{10}$ amplitudo. Dikalikan 8 byte itu $${f((2 ** 34 * 8) / 1e9, 4)}\times10^9$ byte, atau ${f((2 ** 34 * 8) / 1e9, 4)} GB.`, r`34 qubits have $2^{34}=1.718\times10^{10}$ amplitudes. Times 8 bytes this is $${f((2 ** 34 * 8) / 1e9, 4)}\times10^9$ bytes, or ${f((2 ** 34 * 8) / 1e9, 4)} GB.`]),
    part([r`Berapa peluang swap test untuk $|a\rangle$ dan $|b\rangle$ memberi hasil 0?`, r`What is the probability that the swap test of $|a\rangle$ and $|b\rangle$ gives the outcome 0?`], '', keep, [r`Peluangnya kuadrat panjang dari bagian yang menempel pada $|0\rangle$:

$$P_0=\frac14\left(\langle ab|+\langle ba|\right)\left(|ab\rangle+|ba\rangle\right)=\frac{2+2\left\lvert\langle a|b\rangle\right\rvert^2}4=\frac{1+\left\lvert\langle a|b\rangle\right\rvert^2}2$$

Di sini $\langle a|b\rangle=\cos35^\circ$, jadi $P_0=\frac{1+\cos^235^\circ}2=${f(keep, 4)}$. Untuk dua keadaan yang sama nilainya 1.`, r`The probability is the squared length of the part attached to $|0\rangle$:

$$P_0=\frac14\left(\langle ab|+\langle ba|\right)\left(|ab\rangle+|ba\rangle\right)=\frac{2+2\left\lvert\langle a|b\rangle\right\rvert^2}4=\frac{1+\left\lvert\langle a|b\rangle\right\rvert^2}2$$

Here $\langle a|b\rangle=\cos35^\circ$, so $P_0=\frac{1+\cos^235^\circ}2=${f(keep, 4)}$. For two equal states it is 1.`]),
    part([r`Hasil tesnya 0. Sesudah itu kedua register diukur di basis $|0\rangle,|1\rangle$. Berapa peluang bahwa keduanya terbaca 0?`, r`The outcome of the test was 0. After that both registers are measured in the basis $|0\rangle,|1\rangle$. What is the probability that both read 0?`], '', cos(35 * deg) ** 2 / keep, [r`Setelah hasil 0 yang tersisa hanya bagian yang simetris:

$$\frac{|ab\rangle+|ba\rangle}2=\cos35^\circ|00\rangle+\sin35^\circ\frac{|01\rangle+|10\rangle}2$$

Panjang kuadratnya $P_0=${f(keep, 4)}$ dari (b), jadi keadaan itu harus dinormalkan. Peluang 00 menjadi

$$\frac{\cos^235^\circ}{${f(keep, 4)}}=${f(cos(35 * deg) ** 2 / keep, 4)}$$

Tanpa tes peluangnya $\cos^235^\circ=${f(cos(35 * deg) ** 2)}$. Jadi tes itu sendiri mengubah kedua keadaan yang dibandingkannya.`, r`After the outcome 0 only the symmetric part is left:

$$\frac{|ab\rangle+|ba\rangle}2=\cos35^\circ|00\rangle+\sin35^\circ\frac{|01\rangle+|10\rangle}2$$

Its squared length is $P_0=${f(keep, 4)}$ from (b), so the state must be normalised. The probability of 00 becomes

$$\frac{\cos^235^\circ}{${f(keep, 4)}}=${f(cos(35 * deg) ** 2 / keep, 4)}$$

Without the test the probability would be $\cos^235^\circ=${f(cos(35 * deg) ** 2)}$. So the test itself changes the two states it compares.`]),
    part([r`Hasil 1 membuktikan bahwa kedua keadaan berbeda, sedangkan hasil 0 tidak membuktikan apa-apa. Berapa kali tes itu harus diulang, setiap kali dengan salinan yang baru, supaya perbedaannya terbukti dengan peluang paling sedikit 99%?`, r`The outcome 1 proves that the two states differ, while the outcome 0 proves nothing. How many times must the test be repeated, each time with fresh copies, so that the difference is proved with a probability of at least 99%?`], '', ceil(log(0.01) / log(keep)), [r`Perbedaannya tidak terbukti hanya kalau semua $K$ tes memberi 0. Peluangnya $P_0^K$, dan kita mau $${f(keep, 4)}^K\le0.01$. Jadi

$$K\ge\frac{\ln0.01}{\ln${f(keep, 4)}}=${f(log(0.01) / log(keep), 4)}$$

Yang terkecil adalah ${ceil(log(0.01) / log(keep))}.`, r`The difference stays unproved only if all $K$ tests give 0. The probability of this is $P_0^K$, and we want $${f(keep, 4)}^K\le0.01$. So

$$K\ge\frac{\ln0.01}{\ln${f(keep, 4)}}=${f(log(0.01) / log(keep), 4)}$$

The smallest is ${ceil(log(0.01) / log(keep))}.`], 0),
    part([r`Sebuah rangkaian lain berisi 500 gerbang yang semuanya putaran di sekeliling sumbu yang **sama**. Setiap gerbang berputar $0.2^\circ$ terlalu jauh. Berapa galat $E(U,V)$ seluruh rangkaian itu?`, r`Another circuit contains 500 gates that are all rotations about the **same** axis. Every gate turns $0.2^\circ$ too far. What is the error $E(U,V)$ of the whole circuit?`], '', over, [r`Putaran di sekeliling sumbu yang sama bisa dijumlahkan sudutnya. Kelebihannya $500\cdot0.2^\circ=100^\circ$, jadi

$$E=2\sin\frac{100^\circ}4=2\sin25^\circ=${f(over, 4)}$$

Bandingkan dengan batas umum, yaitu jumlah galat setiap gerbang: $500\cdot2\sin0.05^\circ=${f(1000 * sin(0.05 * deg), 4)}$. Jadi batas itu di sini hampir tercapai.`, r`The angles of rotations about the same axis can be added. The excess is $500\cdot0.2^\circ=100^\circ$, so

$$E=2\sin\frac{100^\circ}4=2\sin25^\circ=${f(over, 4)}$$

Compare with the general bound, the sum of the errors of all gates: $500\cdot2\sin0.05^\circ=${f(1000 * sin(0.05 * deg), 4)}$. So here this bound is almost reached.`]),
    part([r`Sekarang kelebihan setiap gerbang adalah $+0.2^\circ$ atau $-0.2^\circ$, masing-masing dengan peluang $\frac12$ dan saling bebas. Sumbu putarnya $x$, dan rangkaian idealnya tidak mengubah apa pun. Rangkaian itu dikerjakan pada $|0\rangle$. Berapa **persen** peluang rata-rata bahwa hasilnya terbaca 1?`, r`Now the excess of each gate is $+0.2^\circ$ or $-0.2^\circ$, each with probability $\frac12$ and independently. The axis is $x$, and the ideal circuit changes nothing. The circuit is applied to $|0\rangle$. What is the average probability, in **percent**, that the result reads 1?`], '%', 100 * wander, [r`Putaran sejauh $\Theta$ di sekeliling sumbu $x$ mengubah $|0\rangle$ sehingga terbaca 1 dengan peluang $\sin^2\frac\Theta2=\frac{1-\cos\Theta}2$.

Di sini $\Theta$ adalah jumlah 500 sudut acak. Rata-rata $e^{i\Theta}$ adalah hasil kali rata-rata setiap $e^{\pm i\,0.2^\circ}$, dan masing-masing sama dengan $\cos0.2^\circ$. Jadi rata-rata $\cos\Theta$ adalah $\cos^{500}0.2^\circ$, dan

$$\bar P=\frac{1-\cos^{500}0.2^\circ}2=${f(100 * wander)}\%$$

Kalau semua kelebihannya searah, seperti di (e), peluangnya $\sin^250^\circ=59\%$. Inilah keuntungan dari mengacak galat.`, r`A rotation by $\Theta$ about the $x$ axis changes $|0\rangle$ so that it reads 1 with the probability $\sin^2\frac\Theta2=\frac{1-\cos\Theta}2$.

Here $\Theta$ is the sum of 500 random angles. The mean of $e^{i\Theta}$ is the product of the means of all $e^{\pm i\,0.2^\circ}$, each of which equals $\cos0.2^\circ$. So the mean of $\cos\Theta$ is $\cos^{500}0.2^\circ$, and

$$\bar P=\frac{1-\cos^{500}0.2^\circ}2=${f(100 * wander)}\%$$

If all excesses had the same direction, as in (e), the probability would be $\sin^250^\circ=59\%$. This is the benefit of randomising errors.`])),

  exam('qc-x-universal', 'qc-universal', 40, ['Menghitung gerbang T', 'Counting T gates'],
    [r`Gerbang $H$, $S$, dan $T$ bersama-sama bisa mendekati semua gerbang satu qubit dengan ketelitian berapa pun. Di komputer kuantum yang memakai koreksi galat, gerbang $T$ jauh lebih mahal daripada yang lain. Karena itu kita ingin tahu berapa banyak $T$ yang diperlukan.

**Gerbangnya.** $T=\begin{bmatrix}1&0\\0&e^{i\pi/4}\end{bmatrix}$, dan $S=T^2$. Fase bersama diabaikan, jadi dua gerbang yang hanya berbeda fase bersama dianggap sama.

**Clifford.** $H$ dan $S$ saja hanya bisa membuat 24 operasi yang berbeda. Semuanya disebut operasi Clifford.

**Teorema Matsumoto dan Amano.** Setiap operasi yang bisa dibuat dari $H$, $S$, dan $T$ punya **tepat satu** tulisan dengan bentuk berikut: mula-mula boleh ada satu $T$ atau tidak, lalu nol atau lebih potongan yang masing-masing $HT$ atau $SHT$, lalu satu operasi Clifford. Banyaknya $T$ di dalam tulisan itu adalah jumlah terkecil yang mungkin.`,
      r`The gates $H$, $S$ and $T$ together can approach every one-qubit gate to any precision. In a quantum computer with error correction the gate $T$ is far more expensive than the others. So we want to know how many $T$ gates are needed.

**The gates.** $T=\begin{bmatrix}1&0\\0&e^{i\pi/4}\end{bmatrix}$, and $S=T^2$. Overall phases are ignored, so two gates that differ only in an overall phase count as equal.

**Clifford.** $H$ and $S$ alone can only make 24 different operations. All of them are called Clifford operations.

**The theorem of Matsumoto and Amano.** Every operation that can be made from $H$, $S$ and $T$ is written in **exactly one** way in the following form: first a single $T$ or none, then zero or more pieces, each $HT$ or $SHT$, then one Clifford operation. The number of $T$ gates in this form is the smallest possible.`], {},
    [r`Untuk (a), setiap matriks dua tingkat menghapus satu elemen di bawah diagonal. Untuk (b), pakai hasil dari bab ini: hampir semua uniter pada $n$ qubit memerlukan paling sedikit $\frac{4^n-3n-1}4$ CNOT.`, r`For (a), every two-level matrix removes one element below the diagonal. For (b), use the result of this chapter: almost all unitaries on $n$ qubits need at least $\frac{4^n-3n-1}4$ CNOTs.`],
    part([r`Sebuah matriks uniter pada 3 qubit ditulis sebagai hasil kali matriks **dua tingkat**, yaitu matriks yang hanya mencampur dua keadaan basis. Paling banyak berapa matriks yang diperlukan menurut cara eliminasi?`, r`A unitary matrix on 3 qubits is written as a product of **two-level** matrices, that is, matrices that mix only two basis states. At most how many matrices does the elimination method need?`], '', 28, [r`Tiga qubit memberi matriks $8\times8$. Seperti pada eliminasi Gauss, satu matriks dua tingkat membuat satu elemen di bawah diagonal menjadi nol. Banyaknya elemen itu $\frac{8\cdot7}2=28$.`, r`Three qubits give an $8\times8$ matrix. As in Gaussian elimination, one two-level matrix makes one element below the diagonal zero. The number of these elements is $\frac{8\cdot7}2=28$.`], 0),
    part([r`Paling sedikit berapa CNOT yang diperlukan oleh hampir semua uniter pada 4 qubit, kalau gerbang satu qubit boleh dipakai sesukanya?`, r`At least how many CNOTs do almost all unitaries on 4 qubits need, if one-qubit gates may be used freely?`], '', 61, [r`Sebuah uniter pada $n$ qubit punya $4^n-1$ parameter. Gerbang satu qubit di ujung rangkaian memberi $3n$ parameter, dan setiap CNOT hanya menambah 4. Jadi

$$\frac{4^4-3\cdot4-1}4=\frac{243}4=60.75$$

dan jumlah yang bulat paling sedikit 61.`, r`A unitary on $n$ qubits has $4^n-1$ parameters. The one-qubit gates at the end of the circuit give $3n$ parameters, and every CNOT adds only 4. So

$$\frac{4^4-3\cdot4-1}4=\frac{243}4=60.75$$

and the whole number must be at least 61.`], 0),
    part([r`Berapa banyak operasi satu qubit yang memerlukan **tepat** satu $T$, dan tidak bisa dibuat tanpa $T$?`, r`How many one-qubit operations need **exactly** one $T$, and cannot be made without $T$?`], '', 72, [r`Tulisan dengan satu $T$ hanya bisa berbentuk $T\,C$, $HT\,C$, atau $SHT\,C$, dengan $C$ salah satu dari 24 operasi Clifford. Karena setiap operasi punya tepat satu tulisan, semuanya berbeda. Jadi $3\cdot24=72$.`, r`A form with one $T$ can only be $T\,C$, $HT\,C$ or $SHT\,C$, where $C$ is one of the 24 Clifford operations. As every operation has exactly one form, all of these differ. So $3\cdot24=72$.`], 0),
    part([r`Berapa banyak operasi satu qubit yang bisa dibuat dengan **paling banyak** tiga $T$?`, r`How many one-qubit operations can be made with **at most** three $T$ gates?`], '', 528, [r`Hitung dahulu yang memakai tepat $m\ge1$ gerbang $T$. Kalau tidak ada $T$ di depan, ada $m$ potongan yang masing-masing punya dua pilihan: $2^m$. Kalau ada $T$ di depan, tinggal $m-1$ potongan: $2^{m-1}$. Jadi banyaknya

$$24\left(2^m+2^{m-1}\right)=24\cdot3\cdot2^{m-1}$$

Untuk $m=0,1,2,3$ itu 24, 72, 144, dan 288. Jumlahnya 528.

**Artinya.** Banyaknya operasi berlipat dua untuk setiap $T$. Untuk mendekati semua gerbang sampai jarak $\varepsilon$ diperlukan sekitar $\frac1{\varepsilon^3}$ operasi yang berbeda, karena ruang putarannya berdimensi tiga. Jadi diperlukan sekitar $3\log_2\frac1\varepsilon$ gerbang $T$.`, r`First count those with exactly $m\ge1$ gates $T$. Without a leading $T$ there are $m$ pieces with two choices each: $2^m$. With a leading $T$ only $m-1$ pieces are left: $2^{m-1}$. So the number is

$$24\left(2^m+2^{m-1}\right)=24\cdot3\cdot2^{m-1}$$

For $m=0,1,2,3$ this is 24, 72, 144 and 288. The sum is 528.

**What it means.** The number of operations doubles with every $T$. To approach all gates to within a distance $\varepsilon$ we need about $\frac1{\varepsilon^3}$ different operations, because the space of rotations has three dimensions. So about $3\log_2\frac1\varepsilon$ gates $T$ are needed.`], 0),
    part([r`$HTHT$ adalah sebuah putaran panah Bloch dengan sudut $\vartheta$, yang memenuhi $\cos\frac\vartheta2=\cos^2\frac\pi8$. Berapa $\vartheta$ dalam derajat?`, r`$HTHT$ is a rotation of the Bloch arrow through the angle $\vartheta$, which satisfies $\cos\frac\vartheta2=\cos^2\frac\pi8$. What is $\vartheta$ in degrees?`], '°', turn, [r`$\cos^2\frac\pi8=\frac{1+\cos45^\circ}2=0.8536$, jadi $\vartheta=2\arccos0.8536=${f(turn, 5)}^\circ$. Bisa dibuktikan bahwa sudut ini bukan pecahan dari satu putaran penuh, jadi pengulangannya tidak pernah kembali tepat ke awal.`, r`$\cos^2\frac\pi8=\frac{1+\cos45^\circ}2=0.8536$, so $\vartheta=2\arccos0.8536=${f(turn, 5)}^\circ$. It can be proved that this angle is not a fraction of a full turn, so repeating it never returns exactly to the start.`]),
    part([r`$HTHT$ diulang terus. Setelah berapa kali putaran totalnya untuk pertama kali berjarak kurang dari $1^\circ$ dari kelipatan $360^\circ$?`, r`$HTHT$ is repeated again and again. After how many repetitions is the total rotation for the first time less than $1^\circ$ away from a multiple of $360^\circ$?`], '', back, [r`Hitung $n\vartheta$ untuk $n=1,2,3,\ldots$ dan lihat sisanya terhadap $360^\circ$. Yang pertama memenuhi syarat adalah $n=${back}$:

$$${back}\cdot${f(turn, 6)}^\circ=${f(back * turn, 7)}^\circ$$

Itu berbeda ${f(back * turn - 360 * round((back * turn) / 360), 2)}° dari kelipatan 360°.

Menurut prinsip kandang merpati hal ini pasti terjadi paling lambat pada $n=360$. Putaran kecil yang didapat bisa diulang untuk mendekati sudut mana pun. Itulah inti bukti bahwa $H$ dan $T$ universal.`, r`Calculate $n\vartheta$ for $n=1,2,3,\ldots$ and look at the remainder modulo $360^\circ$. The first that satisfies the condition is $n=${back}$:

$$${back}\cdot${f(turn, 6)}^\circ=${f(back * turn, 7)}^\circ$$

This differs by ${f(back * turn - 360 * round((back * turn) / 360), 2)}° from a multiple of 360°.

By the pigeonhole principle this must happen by $n=360$ at the latest. The small rotation obtained can be repeated to approach any angle. This is the core of the proof that $H$ and $T$ are universal.`], 0)),

  exam('qc-x-orakel', 'qc-orakel', 35, ['Spektrum suara terbanyak', 'The spectrum of a majority vote'],
    [r`Lima orang memberi suara 0 atau 1. Fungsi $f(x_1,\ldots,x_5)$ bernilai 1 kalau suara terbanyak adalah 1, dan 0 kalau suara terbanyak adalah 0. Sebuah **orakel fase** mengubah $|x\rangle$ menjadi $(-1)^{f(x)}|x\rangle$.

**Rangkaiannya.** Mulai dari $|00000\rangle$, kerjakan $H$ pada kelima qubit, panggil orakelnya satu kali, kerjakan $H$ pada kelima qubit lagi, lalu ukur. Hasilnya untaian bit $z$ dengan amplitudo

$$\hat f(z)=\frac1{32}\sum_x(-1)^{f(x)+z\cdot x}$$

dan peluang $\hat f(z)^2$. Bilangan $\hat f(z)$ disebut **spektrum Walsh** dari $f$. Ia mengukur seberapa mirip $f$ dengan fungsi linear $z\cdot x$, yaitu jumlah modulo 2 dari bit yang dipilih oleh $z$.

Bagian (e) dan (f) membahas orakel lain.`,
      r`Five people vote 0 or 1. The function $f(x_1,\ldots,x_5)$ is 1 if the majority vote is 1, and 0 if the majority vote is 0. A **phase oracle** turns $|x\rangle$ into $(-1)^{f(x)}|x\rangle$.

**The circuit.** Start from $|00000\rangle$, apply $H$ to all five qubits, call the oracle once, apply $H$ to all five qubits again, then measure. The result is a bit string $z$ with the amplitude

$$\hat f(z)=\frac1{32}\sum_x(-1)^{f(x)+z\cdot x}$$

and the probability $\hat f(z)^2$. The number $\hat f(z)$ is called the **Walsh spectrum** of $f$. It measures how much $f$ resembles the linear function $z\cdot x$, the sum modulo 2 of the bits selected by $z$.

Parts (e) and (f) treat other oracles.`], {},
    [r`Ganti setiap suara $x_i$ dengan $\chi_i=(-1)^{x_i}=\pm1$. Kalau $z_1=1$, kelompokkan jumlahnya menurut suara keempat orang yang lain. Suara orang pertama hanya menentukan hasilnya kalau keempat orang itu seri.`, r`Replace every vote $x_i$ by $\chi_i=(-1)^{x_i}=\pm1$. If $z_1=1$, group the sum by the votes of the other four people. The vote of the first person decides the result only if those four are tied.`],
    part([r`Berapa peluang hasil $z=00000$?`, r`What is the probability of the outcome $z=00000$?`], '', 0, [r`Untuk $z=0$ jumlahnya hanya $\sum_x(-1)^{f(x)}$. Karena jumlah pemilihnya ganjil tidak pernah seri, dan menukar semua suara menukar pemenangnya. Jadi 16 masukan memberi $f=1$ dan 16 memberi $f=0$. Jumlahnya nol, dan peluangnya 0.`, r`For $z=0$ the sum is just $\sum_x(-1)^{f(x)}$. As the number of voters is odd there is never a tie, and exchanging all votes exchanges the winner. So 16 inputs give $f=1$ and 16 give $f=0$. The sum is zero, and the probability is 0.`], 0),
    part([r`Berapa peluang hasil $z=10000$?`, r`What is the probability of the outcome $z=10000$?`], '', 9 / 64, [r`Tulis $F=(-1)^f$, yang sama dengan tanda dari $\chi_1+\cdots+\chi_5$. Maka $\hat f(10000)$ adalah rata-rata dari $F\chi_1$.

Rata-ratakan dahulu atas $\chi_1=\pm1$ dengan keempat suara lain tetap. Kalau keempat suara itu tidak seri, $F$ tidak bergantung pada $\chi_1$, dan rata-ratanya nol. Kalau seri, $F=\chi_1$ dan $F\chi_1=1$. Jadi

$$\hat f(10000)=P(\text{seri})=\frac{\binom42}{2^4}=\frac38$$

Peluangnya $\frac9{64}=${f(9 / 64)}$.`, r`Write $F=(-1)^f$, which equals the sign of $\chi_1+\cdots+\chi_5$. Then $\hat f(10000)$ is the mean of $F\chi_1$.

First average over $\chi_1=\pm1$ with the other four votes fixed. If those four votes are not tied, $F$ does not depend on $\chi_1$, and the mean is zero. If they are tied, $F=\chi_1$ and $F\chi_1=1$. So

$$\hat f(10000)=P(\text{tie})=\frac{\binom42}{2^4}=\frac38$$

The probability is $\frac9{64}=${f(9 / 64)}$.`]),
    part([r`Berapa peluang bahwa $z$ yang terbaca punya tepat **tiga** angka 1?`, r`What is the probability that the $z$ that is read has exactly **three** ones?`], '', 10 / 64, [r`Ambil $z=11100$. Seperti di (b), hanya keadaan seri di antara $\chi_2,\ldots,\chi_5$ yang menyumbang, dan sumbangannya $\chi_2\chi_3$. Dari 6 susunan yang seri, $\chi_2=\chi_3$ pada 2 susunan dan $\chi_2=-\chi_3$ pada 4 susunan. Jadi

$$\hat f(11100)=\frac{2-4}{16}=-\frac18$$

Ada $\binom53=10$ untaian seperti itu, masing-masing dengan peluang $\frac1{64}$. Jumlahnya $\frac{10}{64}=${f(10 / 64)}$.`, r`Take $z=11100$. As in (b), only ties among $\chi_2,\ldots,\chi_5$ contribute, and their contribution is $\chi_2\chi_3$. Of the 6 tied arrangements, $\chi_2=\chi_3$ in 2 and $\chi_2=-\chi_3$ in 4. So

$$\hat f(11100)=\frac{2-4}{16}=-\frac18$$

There are $\binom53=10$ such strings, each with the probability $\frac1{64}$. The sum is $\frac{10}{64}=${f(10 / 64)}$.`]),
    part([r`Berapa peluang hasil $z=11111$? Pakai kenyataan bahwa semua peluang berjumlah 1.`, r`What is the probability of the outcome $z=11111$? Use the fact that all probabilities add up to 1.`], '', 9 / 64, [r`Kalau banyaknya angka 1 di $z$ genap, amplitudonya nol. Sebabnya: menukar semua suara membalik $F$, tetapi tidak mengubah $z\cdot x$ modulo 2, jadi suku-sukunya saling menghapus. Yang tersisa hanya bobot 1, 3, dan 5:

$$1-5\cdot\frac9{64}-\frac{10}{64}=\frac9{64}$$

Cara di (c) memberi hasil yang sama: untuk setiap keadaan seri $\chi_2\chi_3\chi_4\chi_5=1$, jadi $\hat f=\frac6{16}=\frac38$. ✓`, r`If the number of ones in $z$ is even, the amplitude is zero. The reason: exchanging all votes flips $F$, but does not change $z\cdot x$ modulo 2, so the terms cancel. Only the weights 1, 3 and 5 are left:

$$1-5\cdot\frac9{64}-\frac{10}{64}=\frac9{64}$$

The method of (c) gives the same: for every tie $\chi_2\chi_3\chi_4\chi_5=1$, so $\hat f=\frac6{16}=\frac38$. ✓`]),
    part([r`Orakel lain seharusnya menghitung $s\cdot x$ untuk sebuah untaian rahasia $s$, tetapi memberi jawaban yang salah untuk 10% dari semua masukan. Rangkaian yang sama, yang di sini disebut algoritma Bernstein-Vazirani, dikerjakan satu kali. Berapa peluang ia tetap memberi $s$?`, r`Another oracle should calculate $s\cdot x$ for a secret string $s$, but gives a wrong answer for 10% of all inputs. The same circuit, here called the Bernstein-Vazirani algorithm, is run once. What is the probability that it still gives $s$?`], '', 0.64, [r`Suku ke-$x$ dari $\hat f(s)$ bernilai $+1$ kalau jawabannya benar dan $-1$ kalau salah. Jadi $\hat f(s)=0.9-0.1=0.8$, dan peluangnya $0.8^2=0.64$. Hasil ini tidak bergantung pada masukan mana yang salah.`, r`The term number $x$ of $\hat f(s)$ is $+1$ if the answer is right and $-1$ if it is wrong. So $\hat f(s)=0.9-0.1=0.8$, and the probability is $0.8^2=0.64$. This result does not depend on which inputs are wrong.`]),
    part([r`Orakel ketiga berisi 64 bit, $x_1$ sampai $x_{64}$, dan setiap panggilan membaca satu bit di dalam superposisi. Kita ingin tahu AND dari semuanya, dan jawabannya harus **pasti** benar. Paling sedikit berapa panggilan yang diperlukan menurut metode polinomial?`, r`A third oracle holds 64 bits, $x_1$ to $x_{64}$, and every call reads one bit in superposition. We want to know the AND of all of them, and the answer must be right with **certainty**. At least how many calls are needed by the polynomial method?`], '', 32, [r`Setelah $T$ panggilan, setiap amplitudo adalah polinomial berderajat paling besar $T$ di dalam $x_1,\ldots,x_{64}$. Jadi peluang menjawab 1 berderajat paling besar $2T$.

Kalau jawabannya selalu benar, peluang itu harus sama dengan AND, yaitu $x_1x_2\cdots x_{64}$. Derajatnya 64. Jadi $2T\ge64$, dan $T\ge32$.`, r`After $T$ calls every amplitude is a polynomial of degree at most $T$ in $x_1,\ldots,x_{64}$. So the probability of answering 1 has a degree of at most $2T$.

If the answer is always right, this probability must equal the AND, which is $x_1x_2\cdots x_{64}$. Its degree is 64. So $2T\ge64$, and $T\ge32$.`], 0)),
];

const mean = (d) => Array.from({ length: d }, (_, i) => 1 / (1 - 2 ** -(i + 1))).reduce((s, x) => s + x, 0);
export const QC_PERIOD_EXAMS = [
  exam('qc-x-simon', 'qc-simon', 35, ['Menemukan geseran rahasia', 'Finding a secret shift'],
    [r`Sebuah fungsi $f$ menerima $n$ bit. Diketahui bahwa ada geseran rahasia $s\ne0$ dengan sifat berikut: $f(x)=f(y)$ kalau dan hanya kalau $y=x$ atau $y=x\oplus s$. Tanda $\oplus$ berarti penjumlahan modulo 2 untuk setiap bit. Tugasnya menemukan $s$.

**Rangkaian Simon.** Setiap putaran memanggil $f$ satu kali di dalam superposisi, dan memberi sebuah untaian bit $y$. Untaian itu acak merata di antara semua $y$ yang memenuhi

$$y\cdot s=y_1s_1+y_2s_2+\cdots+y_ns_n=0\pmod2$$

Jadi setiap putaran memberi satu persamaan linear untuk $s$. Kita berhenti setelah mendapat $n-1$ persamaan yang bebas linear, karena waktu itu hanya satu $s\ne0$ yang tersisa.

Di bagian (a) sampai (c) dan di (e) $n=5$.`,
      r`A function $f$ takes $n$ bits. We know that there is a secret shift $s\ne0$ with the following property: $f(x)=f(y)$ if and only if $y=x$ or $y=x\oplus s$. The sign $\oplus$ means addition modulo 2 for each bit. The task is to find $s$.

**Simon's circuit.** Every run calls $f$ once in superposition, and gives a bit string $y$. This string is uniformly random among all $y$ that satisfy

$$y\cdot s=y_1s_1+y_2s_2+\cdots+y_ns_n=0\pmod2$$

So every run gives one linear equation for $s$. We stop once we have $n-1$ linearly independent equations, because then only a single $s\ne0$ is left.

In parts (a) to (c) and in (e) $n=5$.`], {},
    [r`Semua $y$ yang mungkin membentuk ruang berdimensi $d=n-1$. Kalau sudah ada $i$ persamaan yang bebas, $2^i$ dari $2^d$ untaian tidak memberi hal baru. Jadi putaran berikutnya berguna dengan peluang $1-2^{i-d}$.`, r`All possible $y$ form a space of dimension $d=n-1$. If we already have $i$ independent equations, $2^i$ of the $2^d$ strings give nothing new. So the next run is useful with the probability $1-2^{i-d}$.`],
    part([r`Empat putaran memberi $y=11101$, $00110$, $01001$, dan $01110$. Cari $s$. Tulis jawabannya sebagai bilangan desimal, dengan $s_1$ sebagai bit yang nilainya terbesar.`, r`Four runs give $y=11101$, $00110$, $01001$ and $01110$. Find $s$. Write your answer as a decimal number, with $s_1$ as the bit of the largest value.`], '', 22, [r`Tulis keempat persamaannya, modulo 2:

$$s_1+s_2+s_3+s_5=0,\quad s_3+s_4=0,\quad s_2+s_5=0,\quad s_2+s_3+s_4=0$$

Persamaan kedua dan keempat bersama memberi $s_2=0$. Persamaan ketiga lalu memberi $s_5=0$. Yang pertama menjadi $s_1=s_3$, dan yang kedua $s_3=s_4$. Karena $s\ne0$, ketiganya 1. Jadi $s=10110$, yaitu $16+4+2=22$.`, r`Write down the four equations, modulo 2:

$$s_1+s_2+s_3+s_5=0,\quad s_3+s_4=0,\quad s_2+s_5=0,\quad s_2+s_3+s_4=0$$

The second and the fourth together give $s_2=0$. The third then gives $s_5=0$. The first becomes $s_1=s_3$, and the second $s_3=s_4$. As $s\ne0$, all three are 1. So $s=10110$, that is, $16+4+2=22$.`], 0),
    part([r`Berapa peluang bahwa empat putaran pertama langsung memberi empat persamaan yang bebas?`, r`What is the probability that the first four runs already give four independent equations?`], '', 315 / 1024, [r`Di sini $d=4$. Keempat putaran harus semuanya berguna, jadi kalikan peluangnya untuk $i=0,1,2,3$:

$$\frac{15}{16}\cdot\frac78\cdot\frac34\cdot\frac12=\frac{315}{1024}=${f(315 / 1024)}$$`, r`Here $d=4$. All four runs must be useful, so multiply the probabilities for $i=0,1,2,3$:

$$\frac{15}{16}\cdot\frac78\cdot\frac34\cdot\frac12=\frac{315}{1024}=${f(315 / 1024)}$$`]),
    part([r`Berapa putaran yang diperlukan rata-rata sampai ada empat persamaan yang bebas?`, r`How many runs are needed on average until there are four independent equations?`], '', mean(4), [r`Kalau sebuah percobaan berhasil dengan peluang $p$, rata-rata diperlukan $\frac1p$ percobaan. Jumlahkan untuk keempat tahap:

$$\frac{16}{15}+\frac87+\frac43+2=${f(mean(4), 4)}$$

Tahap yang terakhir paling lama, karena separuh untaian sudah tidak memberi hal baru.`, r`If an attempt succeeds with the probability $p$, it takes $\frac1p$ attempts on average. Add this up for the four stages:

$$\frac{16}{15}+\frac87+\frac43+2=${f(mean(4), 4)}$$

The last stage is the longest, because half of the strings no longer give anything new.`]),
    part([r`Sekarang $n=40$. Sebuah komputer biasa memanggil $f$ pada sejuta masukan acak yang berbeda, dan berharap menemukan dua yang nilainya sama, karena selisihnya adalah $s$. Berapa peluang ia berhasil?`, r`Now $n=40$. An ordinary computer calls $f$ on a million different random inputs, hoping to find two with the same value, because their difference is $s$. What is the probability that it succeeds?`], '', birthday, [r`Sejuta masukan membentuk sekitar $\frac{(10^6)^2}2=5\times10^{11}$ pasangan. Sebuah pasangan cocok kalau selisihnya tepat $s$, dengan peluang sekitar $2^{-40}$. Jadi rata-rata jumlah pasangan yang cocok $5\times10^{11}\cdot2^{-40}=${f(1e12 / 2 / 2 ** 40)}$, dan peluang paling sedikit satu

$$1-e^{-${f(1e12 / 2 / 2 ** 40)}}=${f(birthday)}$$

Rangkaian Simon selesai setelah rata-rata sekitar 41 putaran.`, r`A million inputs form about $\frac{(10^6)^2}2=5\times10^{11}$ pairs. A pair matches if its difference is exactly $s$, with a probability of about $2^{-40}$. So the mean number of matching pairs is $5\times10^{11}\cdot2^{-40}=${f(1e12 / 2 / 2 ** 40)}$, and the probability of at least one is

$$1-e^{-${f(1e12 / 2 / 2 ** 40)}}=${f(birthday)}$$

Simon's circuit is done after about 41 runs on average.`]),
    part([r`Kembali ke $n=5$. Sekarang $f$ punya **tiga** geseran, $s$, $s'$, dan $s\oplus s'$, yang bersama dengan nol membentuk ruang berdimensi 2. Rangkaiannya memberi $y$ acak yang tegak lurus terhadap semuanya. Berapa putaran yang diperlukan rata-rata untuk menemukan ruang geseran itu?`, r`Back to $n=5$. Now $f$ has **three** shifts, $s$, $s'$ and $s\oplus s'$, which together with zero form a space of dimension 2. The circuit gives a random $y$ that is orthogonal to all of them. How many runs are needed on average to find this space of shifts?`], '', mean(3), [r`Semua $y$ yang tegak lurus terhadap sebuah ruang berdimensi 2 membentuk ruang berdimensi $d=5-2=3$. Jadi cukup tiga persamaan yang bebas:

$$\frac87+\frac43+2=${f(mean(3), 4)}$$`, r`All $y$ orthogonal to a space of dimension 2 form a space of dimension $d=5-2=3$. So three independent equations are enough:

$$\frac87+\frac43+2=${f(mean(3), 4)}$$`]),
    part([r`Sandi **Even-Mansour** mengubah pesan $x$ menjadi $E(x)=\Pi(x\oplus k_1)\oplus k_2$, dengan permutasi $\Pi$ yang diketahui umum dan dua kunci rahasia. Setiap pesan panjangnya 128 bit. Fungsi $g(x)=E(x)\oplus\Pi(x)$ memenuhi $g(x\oplus k_1)=g(x)$. Kalau penyerang boleh memanggil $E$ di dalam superposisi, berapa putaran yang diperlukan rata-rata sampai $k_1$ ditemukan?`, r`The **Even-Mansour** cipher turns a message $x$ into $E(x)=\Pi(x\oplus k_1)\oplus k_2$, with a publicly known permutation $\Pi$ and two secret keys. Every message has 128 bits. The function $g(x)=E(x)\oplus\Pi(x)$ satisfies $g(x\oplus k_1)=g(x)$. If an attacker may call $E$ in superposition, how many runs are needed on average until $k_1$ is found?`], '', mean(127), [r`Ini soal Simon dengan $n=128$ dan $s=k_1$, jadi $d=127$. Rata-ratanya

$$\sum_{i=1}^{127}\frac1{1-2^{-i}}=127+\sum_{i=1}^{127}\frac1{2^i-1}=127+1.607=${f(mean(127), 5)}$$

Penyerang tanpa superposisi memerlukan sekitar $2^{64}$ langkah. Dalam praktik serangan ini hanya mungkin kalau alat penyandinya sendiri mau menerima masukan yang berupa superposisi.`, r`This is Simon's problem with $n=128$ and $s=k_1$, so $d=127$. The mean is

$$\sum_{i=1}^{127}\frac1{1-2^{-i}}=127+\sum_{i=1}^{127}\frac1{2^i-1}=127+1.607=${f(mean(127), 5)}$$

An attacker without superposition needs about $2^{64}$ steps. In practice this attack is possible only if the encrypting device itself accepts inputs in superposition.`])),

  exam('qc-x-fourier', 'qc-fourier', 35, ['Periode yang tidak pas', 'A period that does not fit'],
    [r`**Transformasi Fourier kuantum** pada $n$ qubit bekerja pada bilangan $x=0,1,\ldots,N-1$ dengan $N=2^n$:

$$F|x\rangle=\frac1{\sqrt N}\sum_{k=0}^{N-1}e^{2\pi ixk/N}|k\rangle$$

**Rangkaiannya** memakai satu Hadamard untuk setiap qubit. Selain itu, setiap pasangan qubit dihubungkan oleh satu gerbang fase terkendali $R_j$, yang memberi fase $e^{2\pi i/2^j}$ kalau kedua qubitnya 1. Dua qubit yang berjarak $m$ tempat dihubungkan oleh $R_{m+1}$. Pembalikan urutan qubit di akhir tidak kita hitung.

Bagian (a) dan (b) membahas ongkosnya. Bagian (d) dan (e) membahas superposisi yang periodenya **tidak membagi** $N$. Di situ puncak spektrumnya tidak jatuh tepat pada bilangan bulat.`,
      r`The **quantum Fourier transform** on $n$ qubits acts on the numbers $x=0,1,\ldots,N-1$ with $N=2^n$:

$$F|x\rangle=\frac1{\sqrt N}\sum_{k=0}^{N-1}e^{2\pi ixk/N}|k\rangle$$

**Its circuit** uses one Hadamard for each qubit. In addition every pair of qubits is joined by one controlled phase gate $R_j$, which gives the phase $e^{2\pi i/2^j}$ if both qubits are 1. Two qubits that are $m$ places apart are joined by $R_{m+1}$. We do not count the reversal of the order of the qubits at the end.

Parts (a) and (b) treat the cost. Parts (d) and (e) treat a superposition whose period does **not divide** $N$. There the peaks of the spectrum do not fall exactly on whole numbers.`], {},
    [r`Untuk (d) dan (e) pakai jumlah deret geometri, dengan $A$ banyaknya suku: $\left\lvert\sum_{j=0}^{A-1}e^{ij\theta}\right\rvert=\left\lvert\frac{\sin(A\theta/2)}{\sin(\theta/2)}\right\rvert$.`, r`For (d) and (e) use the sum of a geometric series, with $A$ the number of terms: $\left\lvert\sum_{j=0}^{A-1}e^{ij\theta}\right\rvert=\left\lvert\frac{\sin(A\theta/2)}{\sin(\theta/2)}\right\rvert$.`],
    part([r`Berapa gerbang yang dipakai rangkaian itu untuk $n=32$?`, r`How many gates does the circuit use for $n=32$?`], '', 528, [r`Ada 32 Hadamard, dan satu gerbang fase untuk setiap pasangan qubit, yaitu $\frac{32\cdot31}2=496$. Jumlahnya $32+496=528$.`, r`There are 32 Hadamards, and one phase gate for every pair of qubits, that is, $\frac{32\cdot31}2=496$. The sum is $32+496=528$.`], 0),
    part([r`Gerbang $R_j$ dengan $j$ yang besar hampir tidak mengubah apa-apa. Kalau semua $R_j$ dengan $j>8$ dibuang dari rangkaian di (a), berapa gerbang yang tersisa?`, r`A gate $R_j$ with a large $j$ changes almost nothing. If every $R_j$ with $j>8$ is removed from the circuit of (a), how many gates are left?`], '', 228, [r`$R_j$ menghubungkan qubit yang berjarak $j-1$, dan ada $32-(j-1)=33-j$ pasangan seperti itu. Jadi yang tersisa

$$\sum_{j=2}^8(33-j)=31+30+29+28+27+26+25=196$$

Ditambah 32 Hadamard: 228.`, r`$R_j$ joins qubits that are $j-1$ apart, and there are $32-(j-1)=33-j$ such pairs. So what is left is

$$\sum_{j=2}^8(33-j)=31+30+29+28+27+26+25=196$$

Plus 32 Hadamards: 228.`], 0),
    part([r`Untuk $N=8$ masukannya $|5\rangle$. Berapa sudut fase dari amplitudo $|3\rangle$ di keluaran, antara $0^\circ$ dan $360^\circ$?`, r`For $N=8$ the input is $|5\rangle$. What is the phase angle of the amplitude of $|3\rangle$ in the output, between $0^\circ$ and $360^\circ$?`], '°', 315, [r`Fasenya $2\pi\cdot\frac{5\cdot3}8$, jadi $\frac{15}8=1\frac78$ putaran. Satu putaran penuh tidak berarti apa-apa, jadi yang tersisa $\frac78\cdot360^\circ=315^\circ$.`, r`The phase is $2\pi\cdot\frac{5\cdot3}8$, so $\frac{15}8=1\frac78$ turns. A full turn means nothing, so what is left is $\frac78\cdot360^\circ=315^\circ$.`]),
    part([r`Sekarang $N=64$, dan keadaannya superposisi rata dari $|0\rangle,|3\rangle,|6\rangle,\ldots,|63\rangle$. Itu 22 suku dengan periode 3. Kerjakan $F$, lalu ukur. Berapa peluang membaca $k=21$?`, r`Now $N=64$, and the state is an even superposition of $|0\rangle,|3\rangle,|6\rangle,\ldots,|63\rangle$. These are 22 terms with period 3. Apply $F$, then measure. What is the probability of reading $k=21$?`], '', third, [r`Amplitudo $|k\rangle$ adalah

$$\frac1{\sqrt{64\cdot22}}\sum_{j=0}^{21}e^{2\pi i\cdot3jk/64}$$

Itu deret geometri dengan $\theta=\frac{2\pi\cdot3k}{64}$. Untuk $k=21$ $3k=63$, jadi

$$P(21)=\frac1{64\cdot22}\left(\frac{\sin(22\cdot63\pi/64)}{\sin(63\pi/64)}\right)^2=${f(third, 4)}$$

Puncak yang sebenarnya ada di $\frac{64}3=21.33$, yang bukan bilangan bulat. Karena itu peluangnya kurang dari $\frac13$.`, r`The amplitude of $|k\rangle$ is

$$\frac1{\sqrt{64\cdot22}}\sum_{j=0}^{21}e^{2\pi i\cdot3jk/64}$$

This is a geometric series with $\theta=\frac{2\pi\cdot3k}{64}$. For $k=21$, $3k=63$, so

$$P(21)=\frac1{64\cdot22}\left(\frac{\sin(22\cdot63\pi/64)}{\sin(63\pi/64)}\right)^2=${f(third, 4)}$$

The true peak is at $\frac{64}3=21.33$, which is not a whole number. So the probability is less than $\frac13$.`]),
    part([r`Untuk keadaan yang sama, berapa peluang membaca salah satu dari $k=0$, $21$, atau $43$, yaitu bilangan yang terdekat dengan ketiga puncaknya?`, r`For the same state, what is the probability of reading one of $k=0$, $21$ or $43$, the numbers closest to the three peaks?`], '', 22 / 64 + 2 * third, [r`Untuk $k=0$ semua suku bernilai 1, jadi $P(0)=\frac{22^2}{64\cdot22}=\frac{22}{64}=${f(22 / 64)}$.

Untuk $k=43=64-21$ setiap suku adalah konjugat dari suku untuk $k=21$, jadi peluangnya sama. Jumlahnya

$$${f(22 / 64)}+2\cdot${f(third, 4)}=${f(22 / 64 + 2 * third, 4)}$$

Sisanya tersebar di bilangan-bilangan di sekitar kedua puncak yang tidak bulat.`, r`For $k=0$ all terms are 1, so $P(0)=\frac{22^2}{64\cdot22}=\frac{22}{64}=${f(22 / 64)}$.

For $k=43=64-21$ every term is the conjugate of the term for $k=21$, so the probability is the same. The sum is

$$${f(22 / 64)}+2\cdot${f(third, 4)}=${f(22 / 64 + 2 * third, 4)}$$

The rest is spread over the numbers around the two peaks that are not whole.`]),
    part([r`$F$ dikerjakan **dua kali** pada $|20\rangle$ dengan $N=64$, lalu keadaannya diukur. Bilangan apa yang terbaca?`, r`$F$ is applied **twice** to $|20\rangle$ with $N=64$, and then the state is measured. Which number is read?`], '', 44, [r`Amplitudo $|m\rangle$ setelah dua transformasi adalah $\frac1N\sum_ke^{2\pi ik(x+m)/N}$. Jumlah itu $N$ kalau $x+m$ kelipatan $N$, dan nol kalau bukan. Jadi $F^2|x\rangle=|-x\bmod N\rangle$, dan yang terbaca pasti $64-20=44$.`, r`The amplitude of $|m\rangle$ after two transforms is $\frac1N\sum_ke^{2\pi ik(x+m)/N}$. This sum is $N$ if $x+m$ is a multiple of $N$, and zero otherwise. So $F^2|x\rangle=|-x\bmod N\rangle$, and the number read is certainly $64-20=44$.`], 0)),

  exam('qc-x-fase', 'qc-fase', 35, ['Menaksir fase satu per tiga', 'Estimating a phase of one third'],
    [r`Sebuah gerbang $U$ punya keadaan eigen $|u\rangle$ dengan $U|u\rangle=e^{2\pi i\varphi}|u\rangle$. Bilangan $\varphi$, antara 0 dan 1, tidak diketahui. **Penaksiran fase** mencarinya.

**Caranya.** Siapkan $t$ qubit pencacah di superposisi rata. Qubit pencacah ke-$j$ mengendalikan $U^{2^j}$, untuk $j=0,1,\ldots,t-1$. Kerjakan transformasi Fourier terbalik pada pencacahnya, lalu ukur. Hasilnya sebuah bilangan bulat $k$ antara 0 dan $2^t-1$, dan taksirannya $\varphi\approx\frac k{2^t}$.

**Peluangnya.** Tulis $\delta=2^t\varphi-k$, yaitu jarak antara fase yang benar dan hasil itu. Maka

$$P(k)=\frac{\sin^2(\pi\delta)}{4^t\sin^2(\pi\delta/2^t)}$$

Kedua hasil yang terdekat dengan $2^t\varphi$ bersama-sama punya peluang paling sedikit $\frac8{\pi^2}=0.81$.`,
      r`A gate $U$ has the eigenstate $|u\rangle$ with $U|u\rangle=e^{2\pi i\varphi}|u\rangle$. The number $\varphi$, between 0 and 1, is unknown. **Phase estimation** finds it.

**The method.** Prepare $t$ counting qubits in an even superposition. Counting qubit number $j$ controls $U^{2^j}$, for $j=0,1,\ldots,t-1$. Apply the inverse Fourier transform to the counting qubits, then measure. The result is a whole number $k$ between 0 and $2^t-1$, and the estimate is $\varphi\approx\frac k{2^t}$.

**The probability.** Write $\delta=2^t\varphi-k$, the distance between the true phase and this result. Then

$$P(k)=\frac{\sin^2(\pi\delta)}{4^t\sin^2(\pi\delta/2^t)}$$

The two results closest to $2^t\varphi$ together have a probability of at least $\frac8{\pi^2}=0.81$.`], {},
    [r`Untuk (c) pakai rumus dari bab ini: supaya $m$ bit pertama benar dengan peluang $1-\varepsilon$ diperlukan $t=m+\left\lceil\log_2\left(2+\frac1{2\varepsilon}\right)\right\rceil$ qubit pencacah. Tanda $\lceil\ \rceil$ berarti dibulatkan ke atas.`, r`For (c) use the formula of this chapter: to have the first $m$ bits right with the probability $1-\varepsilon$ takes $t=m+\left\lceil\log_2\left(2+\frac1{2\varepsilon}\right)\right\rceil$ counting qubits. The sign $\lceil\ \rceil$ means rounding up.`],
    part([r`Fase yang benar $\varphi=\frac13$, dan dipakai $t=4$ qubit pencacah. Berapa peluang hasil yang terbaik, $k=5$?`, r`The true phase is $\varphi=\frac13$, and $t=4$ counting qubits are used. What is the probability of the best result, $k=5$?`], '', reads(1 / 3, 4, 5), [r`$2^t\varphi=\frac{16}3=5.33$, jadi $\delta=\frac13$. Masukkan ke rumusnya:

$$P(5)=\frac{\sin^260^\circ}{256\,\sin^23.75^\circ}=${f(reads(1 / 3, 4, 5), 4)}$$`, r`$2^t\varphi=\frac{16}3=5.33$, so $\delta=\frac13$. Insert this into the formula:

$$P(5)=\frac{\sin^260^\circ}{256\,\sin^23.75^\circ}=${f(reads(1 / 3, 4, 5), 4)}$$`]),
    part([r`Berapa peluang hasilnya 5 **atau** 6?`, r`What is the probability that the result is 5 **or** 6?`], '', reads(1 / 3, 4, 5) + reads(1 / 3, 4, 6), [r`Untuk $k=6$ jaraknya $\delta=-\frac23$, dan $P(6)=\frac{\sin^2120^\circ}{256\,\sin^27.5^\circ}=${f(reads(1 / 3, 4, 6), 4)}$. Jumlahnya ${f(reads(1 / 3, 4, 5) + reads(1 / 3, 4, 6), 4)}, sedikit di atas batas 0.81.`, r`For $k=6$ the distance is $\delta=-\frac23$, and $P(6)=\frac{\sin^2120^\circ}{256\,\sin^27.5^\circ}=${f(reads(1 / 3, 4, 6), 4)}$. The sum is ${f(reads(1 / 3, 4, 5) + reads(1 / 3, 4, 6), 4)}, slightly above the bound 0.81.`]),
    part([r`Kita ingin 8 bit pertama dari $\varphi$ benar dengan peluang 98%. Berapa qubit pencacah yang diperlukan menurut rumus di petunjuk?`, r`We want the first 8 bits of $\varphi$ to be right with the probability 98%. How many counting qubits does the formula in the hint ask for?`], '', 13, [r`$\varepsilon=0.02$, jadi $2+\frac1{2\varepsilon}=27$ dan $\log_227=4.75$. Dibulatkan ke atas menjadi 5, dan $t=8+5=13$.`, r`$\varepsilon=0.02$, so $2+\frac1{2\varepsilon}=27$ and $\log_227=4.75$. Rounded up this is 5, and $t=8+5=13$.`], 0),
    part([r`Dengan jumlah qubit dari (c), berapa kali $U$ yang terkendali dipakai seluruhnya, kalau $U^{2^j}$ dibuat dengan mengulang $U$?`, r`With the number of qubits of (c), how many times is the controlled $U$ used in all, if $U^{2^j}$ is made by repeating $U$?`], '', 8191, [r`$1+2+4+\cdots+2^{12}=2^{13}-1=8191$. Setiap bit tambahan menggandakan pekerjaannya.`, r`$1+2+4+\cdots+2^{12}=2^{13}-1=8191$. Every additional bit doubles the work.`], 0),
    part([r`Kitaev memakai cara lain, dengan hanya **satu** qubit pencacah yang dipakai berulang-ulang. Bit $\varphi$ dibaca mulai dari yang terakhir. Sebelum setiap pembacaan, bagian fase yang sudah diketahui dibuang dengan sebuah putaran. Misalkan $\varphi=0.1011$ dalam biner, dan ketiga bit terakhir sudah terbaca. Berapa derajat putaran koreksi sebelum membaca bit **pertama**?`, r`Kitaev uses another method, with only **one** counting qubit that is used again and again. The bits of $\varphi$ are read starting from the last. Before each reading, the part of the phase that is already known is removed by a rotation. Let $\varphi=0.1011$ in binary, with the last three bits already read. What is the angle of the correcting rotation, in degrees, before the **first** bit is read?`], '°', 67.5, [r`Untuk bit pertama dipakai $U$ sendiri, jadi fasenya $360^\circ\cdot\varphi$. Bagian yang sudah diketahui adalah $0.0011$ dalam biner, yaitu $\frac18+\frac1{16}=\frac3{16}$. Koreksinya $\frac3{16}\cdot360^\circ=67.5^\circ$.

Setelah koreksi fasenya $360^\circ\cdot0.1000_2=180^\circ$. Pada umumnya yang tersisa $0^\circ$ atau $180^\circ$, dan sebuah Hadamard membedakan keduanya dengan pasti.`, r`For the first bit $U$ itself is used, so the phase is $360^\circ\cdot\varphi$. The part already known is $0.0011$ in binary, that is, $\frac18+\frac1{16}=\frac3{16}$. The correction is $\frac3{16}\cdot360^\circ=67.5^\circ$.

After the correction the phase is $360^\circ\cdot0.1000_2=180^\circ$. In general $0^\circ$ or $180^\circ$ is left, and a Hadamard tells these two apart with certainty.`]),
    part([r`Setiap penaksiran memberi salah satu dari dua hasil yang terdekat dengan peluang paling sedikit 0.81. Kita ulangi lima kali dan mengambil **median**, yaitu nilai yang di tengah setelah kelima hasilnya diurutkan. Berapa peluang terkecil bahwa median itu salah satu dari kedua hasil terdekat?`, r`Every estimation gives one of the two closest results with a probability of at least 0.81. We repeat it five times and take the **median**, the value in the middle after the five results are sorted. What is the smallest probability that this median is one of the two closest results?`], '', [3, 4, 5].reduce((s, k) => s + [10, 5, 1][k - 3] * 0.81 ** k * 0.19 ** (5 - k), 0), [r`Kalau paling sedikit 3 dari 5 hasil berada di dalam rentang yang benar, paling banyak 2 berada di luar. Jadi nilai yang di tengah pasti di dalam rentang itu. Peluangnya

$$\sum_{k=3}^5\binom5k0.81^k\,0.19^{5-k}=${f([3, 4, 5].reduce((s, k) => s + [10, 5, 1][k - 3] * 0.81 ** k * 0.19 ** (5 - k), 0), 4)}$$

Rata-rata biasa tidak sebaik ini, karena satu hasil yang jauh meleset sudah merusaknya.`, r`If at least 3 of the 5 results lie in the right range, at most 2 lie outside. So the value in the middle certainly lies in the range. The probability is

$$\sum_{k=3}^5\binom5k0.81^k\,0.19^{5-k}=${f([3, 4, 5].reduce((s, k) => s + [10, 5, 1][k - 3] * 0.81 ** k * 0.19 ** (5 - k), 0), 4)}$$

An ordinary mean is not as good, because a single result that is far off already spoils it.`])),

  exam('qc-x-shor', 'qc-shor', 40, ['Memfaktorkan 55', 'Factoring 55'],
    [r`Kita memfaktorkan $N=55$ dengan algoritma Shor, dan memilih $a=3$, yang tidak punya faktor bersama dengan 55.

**Langkah 1.** Cari **orde** $r$ dari $a$ modulo $N$, yaitu bilangan bulat positif terkecil dengan $a^r\equiv1$ modulo $N$. Komputer kuantum diperlukan hanya untuk langkah ini.

**Langkah 2.** Kalau $r$ genap dan $a^{r/2}\not\equiv-1$ modulo $N$, maka $\gcd\left(a^{r/2}-1,N\right)$ dan $\gcd\left(a^{r/2}+1,N\right)$ adalah faktor yang sebenarnya. Kalau tidak, pilih $a$ yang lain. $\gcd$ berarti faktor persekutuan terbesar.

**Bagian kuantumnya.** Penaksiran fase dengan $t$ qubit pencacah memberi sebuah bilangan $k$. Pecahan $\frac k{2^t}$ dekat dengan $\frac sr$, dengan $s$ acak merata di antara $0,1,\ldots,r-1$. Untuk $s$ tertentu peluang membaca $k$ yang berjarak $\delta=2^t\frac sr-k$ adalah hampir tepat $\left(\frac{\sin\pi\delta}{\pi\delta}\right)^2$.

**Pecahan berlanjut.** Kalau $\left\lvert\frac k{2^t}-\frac sr\right\rvert<\frac1{2N^2}$, $\frac sr$ dalam bentuk paling sederhana adalah salah satu hampiran dari pecahan berlanjut $\frac k{2^t}$. Kita ambil hampiran terakhir yang penyebutnya kurang dari $N$.`,
      r`We factor $N=55$ with Shor's algorithm, and choose $a=3$, which has no factor in common with 55.

**Step 1.** Find the **order** $r$ of $a$ modulo $N$, the smallest positive whole number with $a^r\equiv1$ modulo $N$. A quantum computer is needed only for this step.

**Step 2.** If $r$ is even and $a^{r/2}\not\equiv-1$ modulo $N$, then $\gcd\left(a^{r/2}-1,N\right)$ and $\gcd\left(a^{r/2}+1,N\right)$ are true factors. If not, choose another $a$. $\gcd$ means the greatest common divisor.

**The quantum part.** Phase estimation with $t$ counting qubits gives a number $k$. The fraction $\frac k{2^t}$ is close to $\frac sr$, with $s$ uniformly random among $0,1,\ldots,r-1$. For a given $s$ the probability of reading a $k$ at the distance $\delta=2^t\frac sr-k$ is almost exactly $\left(\frac{\sin\pi\delta}{\pi\delta}\right)^2$.

**Continued fractions.** If $\left\lvert\frac k{2^t}-\frac sr\right\rvert<\frac1{2N^2}$, $\frac sr$ in lowest terms is one of the convergents of the continued fraction of $\frac k{2^t}$. We take the last convergent whose denominator is less than $N$.`], {},
    [r`$55=5\cdot11$. Menurut teorema sisa Tiongkok, orde modulo 55 adalah kelipatan persekutuan terkecil dari orde modulo 5 dan orde modulo 11. Untuk (c), langkah 2 gagal tepat kalau kedua orde itu berisi faktor 2 yang sama banyaknya.`, r`$55=5\cdot11$. By the Chinese remainder theorem, the order modulo 55 is the least common multiple of the order modulo 5 and the order modulo 11. For (c), step 2 fails exactly if these two orders contain the same number of factors 2.`],
    part([r`Berapa orde $r$ dari 3 modulo 55?`, r`What is the order $r$ of 3 modulo 55?`], '', 20, [r`**Modulo 5.** Pangkat dari 3 adalah $3,4,2,1$, jadi ordenya 4.

**Modulo 11.** $3^5=243=22\cdot11+1$, jadi ordenya membagi 5. Karena $3\ne1$, ordenya 5.

Kelipatan persekutuan terkecilnya $r=20$.`, r`**Modulo 5.** The powers of 3 are $3,4,2,1$, so the order is 4.

**Modulo 11.** $3^5=243=22\cdot11+1$, so the order divides 5. As $3\ne1$, the order is 5.

The least common multiple is $r=20$.`], 0),
    part([r`Berapa $3^{r/2}$ modulo 55? Faktor apa yang keluar dari langkah 2?`, r`What is $3^{r/2}$ modulo 55? Which factors come out of step 2?`], '', 34, [r`$r/2=10$. $3^5=243=4\cdot55+23$, jadi $3^{10}\equiv23^2=529=9\cdot55+34$, yaitu 34.

Langkah 2 memberi $\gcd(33,55)=11$ dan $\gcd(35,55)=5$. Benar: $5\cdot11=55$. ✓`, r`$r/2=10$. $3^5=243=4\cdot55+23$, so $3^{10}\equiv23^2=529=9\cdot55+34$, that is, 34.

Step 2 gives $\gcd(33,55)=11$ and $\gcd(35,55)=5$. Right: $5\cdot11=55$. ✓`], 0),
    part([r`Ada 40 bilangan $a$ antara 1 dan 54 yang relatif prima dengan 55. Untuk berapa di antaranya langkah 2 berhasil?`, r`There are 40 numbers $a$ between 1 and 54 that are coprime to 55. For how many of them does step 2 succeed?`], '', 30, [r`Memilih $a$ sama dengan memilih sisanya modulo 5 dan modulo 11 secara bebas.

**Modulo 5** ada 4 sisa, dengan orde 1, 2, 4, dan 4. **Modulo 11** ada 10 sisa. Lima di antaranya punya orde ganjil (1 atau 5), dan lima punya orde 2 atau 10, yang berisi tepat satu faktor 2.

Langkah 2 gagal kalau kedua ordenya ganjil, dengan peluang $\frac14\cdot\frac12$, atau kalau keduanya berisi tepat satu faktor 2, juga dengan peluang $\frac14\cdot\frac12$. Jumlahnya $\frac14$. Jadi yang berhasil $\frac34\cdot40=30$.`, r`Choosing $a$ is the same as choosing its remainders modulo 5 and modulo 11 independently.

**Modulo 5** there are 4 remainders, with the orders 1, 2, 4 and 4. **Modulo 11** there are 10 remainders. Five of them have an odd order (1 or 5), and five have the order 2 or 10, which contains exactly one factor 2.

Step 2 fails if both orders are odd, with the probability $\frac14\cdot\frac12$, or if both contain exactly one factor 2, also with the probability $\frac14\cdot\frac12$. The sum is $\frac14$. So $\frac34\cdot40=30$ succeed.`], 0),
    part([r`Supaya pecahan berlanjutnya bisa dipercaya kita meminta $2^t\ge N^2$. Berapa qubit pencacah paling sedikit?`, r`For the continued fractions to be reliable we ask for $2^t\ge N^2$. What is the smallest number of counting qubits?`], '', 12, [r`$55^2=3025$. $2^{11}=2048$ terlalu kecil, dan $2^{12}=4096$ cukup.`, r`$55^2=3025$. $2^{11}=2048$ is too small, and $2^{12}=4096$ is enough.`], 0),
    part([r`Dengan jumlah qubit dari (d) terbaca $k=1434$. Berapa penyebut kurang dari 55 yang diberikan oleh pecahan berlanjut?`, r`With the number of qubits of (d), $k=1434$ is read. Which denominator less than 55 do the continued fractions give?`], '', 20, [r`Bagi berulang-ulang, seperti pada algoritma Euklides: $4096=2\cdot1434+1228$, $1434=1\cdot1228+206$, $1228=5\cdot206+198$, $206=1\cdot198+8$, dan $198=24\cdot8+6$. Jadi

$$\frac{1434}{4096}=\cfrac1{2+\cfrac1{1+\cfrac1{5+\cfrac1{1+\cfrac1{24+\cdots}}}}}$$

Hampirannya berturut-turut $\frac12,\frac13,\frac6{17},\frac7{20},\frac{174}{497}$. Yang terakhir dengan penyebut di bawah 55 adalah $\frac7{20}$.

**Periksa.** $\left\lvert\frac{1434}{4096}-\frac7{20}\right\rvert=9.8\times10^{-5}$, lebih kecil dari $\frac1{2\cdot55^2}=1.65\times10^{-4}$. ✓ Jadi $r=20$, sama dengan (a).`, r`Divide repeatedly, as in Euclid's algorithm: $4096=2\cdot1434+1228$, $1434=1\cdot1228+206$, $1228=5\cdot206+198$, $206=1\cdot198+8$, and $198=24\cdot8+6$. So

$$\frac{1434}{4096}=\cfrac1{2+\cfrac1{1+\cfrac1{5+\cfrac1{1+\cfrac1{24+\cdots}}}}}$$

The convergents are, in order, $\frac12,\frac13,\frac6{17},\frac7{20},\frac{174}{497}$. The last with a denominator below 55 is $\frac7{20}$.

**Check.** $\left\lvert\frac{1434}{4096}-\frac7{20}\right\rvert=9.8\times10^{-5}$, less than $\frac1{2\cdot55^2}=1.65\times10^{-4}$. ✓ So $r=20$, the same as in (a).`], 0),
    part([r`Berapa peluang bahwa tepat $k=1434$ yang terbaca?`, r`What is the probability of reading exactly $k=1434$?`], '', shorReads(20, 12, 1434), [r`Fase $\frac7{20}$ muncul dengan peluang $\frac1{20}$. Jaraknya $\delta=4096\cdot\frac7{20}-1434=1433.6-1434=-0.4$. Jadi

$$P=\frac1{20}\left(\frac{\sin0.4\pi}{0.4\pi}\right)^2=${f(shorReads(20, 12, 1434))}$$

Fase yang lain jauh dari $k$ ini, jadi sumbangannya bisa diabaikan.`, r`The phase $\frac7{20}$ occurs with the probability $\frac1{20}$. The distance is $\delta=4096\cdot\frac7{20}-1434=1433.6-1434=-0.4$. So

$$P=\frac1{20}\left(\frac{\sin0.4\pi}{0.4\pi}\right)^2=${f(shorReads(20, 12, 1434))}$$

The other phases are far from this $k$, so their contribution is negligible.`]),
    part([r`Anggap pembacaannya sempurna, jadi kita langsung tahu $\frac s{20}$ dalam bentuk paling sederhana, dengan $s$ acak. Berapa peluang bahwa penyebutnya 20, sehingga ordenya langsung ketahuan?`, r`Assume that the reading is perfect, so we directly learn $\frac s{20}$ in lowest terms, with a random $s$. What is the probability that the denominator is 20, so that the order is known at once?`], '', 0.4, [r`Pecahannya tidak bisa disederhanakan hanya kalau $s$ relatif prima dengan 20. Itu berlaku untuk $s=1,3,7,9,11,13,17,19$, jadi 8 dari 20: peluangnya 0.4.

Kalau tidak, misalnya $\frac4{20}=\frac15$, yang didapat hanya sebuah pembagi dari $r$. Dua bacaan bersama biasanya sudah cukup, karena $r$ adalah kelipatan persekutuan terkecil dari penyebutnya.`, r`The fraction cannot be reduced only if $s$ is coprime to 20. This holds for $s=1,3,7,9,11,13,17,19$, so for 8 of 20: the probability is 0.4.

Otherwise, for example for $\frac4{20}=\frac15$, we only get a divisor of $r$. Two readings together are usually enough, because $r$ is the least common multiple of their denominators.`])),
];

export const QC_SEARCH_EXAMS = [
  exam('qc-x-grover', 'qc-grover', 35, ['Salah menebak banyaknya jawaban', 'Guessing the number of answers wrongly'],
    [r`Kamu mencari di antara $N=4096$ kemungkinan dengan algoritma Grover. $M$ di antaranya adalah jawaban yang benar, dan sebuah orakel bisa mengenalinya.

**Algoritmanya.** Mulai dari superposisi rata semua kemungkinan. Setiap **langkah Grover** memanggil orakelnya satu kali dan memutar keadaannya sejauh $2\vartheta$ menuju superposisi dari semua jawaban, dengan $\sin\vartheta=\sqrt{\frac MN}$. Setelah $k$ langkah sebuah pengukuran memberi jawaban yang benar dengan peluang

$$P_k=\sin^2\left((2k+1)\vartheta\right)$$

Hasil pengukuran bisa langsung diperiksa. Kalau salah, algoritmanya diulang dari awal.

Kamu mengira bahwa $M=4$. Bagian (b) menanyakan apa yang terjadi kalau dugaan itu salah. Bagian (d) dan (e) membahas soal lain.`,
      r`You search among $N=4096$ possibilities with Grover's algorithm. $M$ of them are right answers, and an oracle can recognise them.

**The algorithm.** Start from the even superposition of all possibilities. Every **Grover step** calls the oracle once and turns the state by $2\vartheta$ towards the superposition of all answers, with $\sin\vartheta=\sqrt{\frac MN}$. After $k$ steps a measurement gives a right answer with the probability

$$P_k=\sin^2\left((2k+1)\vartheta\right)$$

The result of the measurement can be checked at once. If it is wrong, the algorithm is repeated from the start.

You believe that $M=4$. Part (b) asks what happens if this belief is wrong. Parts (d) and (e) treat other questions.`], {},
    [r`Peluangnya terbesar kalau $(2k+1)\vartheta$ paling dekat dengan $90^\circ$. Untuk (c), rata-rata jumlah langkah adalah $\frac k{P_k}$, karena rata-rata diperlukan $\frac1{P_k}$ percobaan.`, r`The probability is largest if $(2k+1)\vartheta$ is as close as possible to $90^\circ$. For (c), the mean number of steps is $\frac k{P_k}$, because $\frac1{P_k}$ attempts are needed on average.`],
    part([r`Berapa langkah Grover yang memberi peluang terbesar kalau $M=4$?`, r`How many Grover steps give the largest probability if $M=4$?`], '', kBest, [r`$\sin\vartheta=\sqrt{\frac4{4096}}=\frac1{32}$. Dari $(2k+1)\vartheta=\frac\pi2$ didapat

$$k=\frac\pi{4\vartheta}-\frac12=${f(PI / (4 * a4) - 0.5, 4)}$$

Bilangan bulat yang terdekat adalah ${kBest}.`, r`$\sin\vartheta=\sqrt{\frac4{4096}}=\frac1{32}$. From $(2k+1)\vartheta=\frac\pi2$ we get

$$k=\frac\pi{4\vartheta}-\frac12=${f(PI / (4 * a4) - 0.5, 4)}$$

The closest whole number is ${kBest}.`], 0),
    part([r`Ternyata jawabannya ada 16. Kamu tetap mengerjakan jumlah langkah dari (a). Berapa **persen** peluang berhasilnya?`, r`It turns out that there are 16 answers. You still do the number of steps of (a). What is the probability of success in **percent**?`], '%', 100 * twice, [r`Sekarang $\sin\vartheta=\frac1{16}$, jadi sudut setiap langkah kira-kira dua kali lebih besar. Setelah ${kBest} langkah sudutnya

$$(2\cdot${kBest}+1)\arcsin\frac1{16}=${f(((2 * kBest + 1) * asin(1 / 16)) / deg, 4)}^\circ$$

Itu hampir setengah putaran, jadi $P=${f(100 * twice)}\%$. Keadaannya berputar melewati jawaban dan hampir kembali ke arah yang salah. Jadi lebih banyak jawaban bisa membuat hasilnya lebih buruk, kalau banyaknya tidak diketahui.`, r`Now $\sin\vartheta=\frac1{16}$, so the angle of each step is about twice as large. After ${kBest} steps the angle is

$$(2\cdot${kBest}+1)\arcsin\frac1{16}=${f(((2 * kBest + 1) * asin(1 / 16)) / deg, 4)}^\circ$$

This is almost half a turn, so $P=${f(100 * twice)}\%$. The state turns past the answers and almost returns to the wrong direction. So more answers can make the result worse, if their number is not known.`]),
    part([r`Kembali ke $M=4$. Kamu boleh berhenti lebih awal, mengukur, dan mengulang dari awal kalau gagal. Pilih $k$ yang membuat **rata-rata** jumlah langkah seluruhnya paling kecil. Berapa rata-rata itu?`, r`Back to $M=4$. You may stop earlier, measure, and start again if it fails. Choose the $k$ that makes the **mean** total number of steps smallest. What is this mean?`], '', cheap, [r`Rata-ratanya $\frac k{\sin^2\left((2k+1)\vartheta\right)}$. Hitung untuk $k=1,2,3,\ldots$. Yang terkecil didapat pada $k=${kCheap}$, yaitu ${f(cheap, 4)} langkah.

Itu sekitar 14% lebih sedikit dari $k=${kBest}$. Sebabnya: di dekat puncak peluangnya hampir tidak naik lagi, jadi langkah-langkah terakhir tidak sepadan dengan ongkosnya.`, r`The mean is $\frac k{\sin^2\left((2k+1)\vartheta\right)}$. Calculate it for $k=1,2,3,\ldots$. The smallest value is found at $k=${kCheap}$, namely ${f(cheap, 4)} steps.

This is about 14% less than for $k=${kBest}$. The reason: near the peak the probability hardly rises any more, so the last steps are not worth their cost.`]),
    part([r`Sebuah rangkaian $A$ gagal dengan peluang $\varepsilon=0.3$. Dengan **cara fase $\frac\pi3$**, tiga pemakaian ($A$, lalu $A^\dagger$, lalu $A$ lagi) dengan dua pembalik fase di antaranya memberi rangkaian yang gagal dengan peluang $\varepsilon^3$. Cara itu bisa ditumpuk: setiap tingkat memakai rangkaian dari tingkat sebelumnya tiga kali. Berapa pemakaian $A$ atau $A^\dagger$ supaya peluang gagalnya di bawah $10^{-12}$?`, r`A circuit $A$ fails with the probability $\varepsilon=0.3$. In the **$\frac\pi3$ phase method**, three uses ($A$, then $A^\dagger$, then $A$ again) with two phase shifts in between give a circuit that fails with the probability $\varepsilon^3$. The method can be nested: every level uses the circuit of the previous level three times. How many uses of $A$ or $A^\dagger$ bring the probability of failure below $10^{-12}$?`], '', 27, [r`Setelah $j$ tingkat dipakai $3^j$ rangkaian, dan peluang gagalnya $0.3^{3^j}$.

Untuk $j=2$ itu $0.3^9=2\times10^{-5}$, belum cukup. Untuk $j=3$ itu $0.3^{27}=8\times10^{-15}$. Jadi diperlukan $3^3=27$ pemakaian. Berbeda dengan Grover, cara ini tidak pernah melewati jawabannya.`, r`After $j$ levels $3^j$ circuits are used, and the probability of failure is $0.3^{3^j}$.

For $j=2$ this is $0.3^9=2\times10^{-5}$, not enough. For $j=3$ it is $0.3^{27}=8\times10^{-15}$. So $3^3=27$ uses are needed. Unlike Grover, this method never turns past the answer.`], 0),
    part([r`Sebuah kunci AES panjangnya 128 bit, dan hanya satu yang benar. Sejuta komputer kuantum membagi semua kunci sama rata, dan masing-masing mencari di bagiannya dengan Grover. Satu langkah memakan 1 µs. Berapa **tahun** pencarian itu? Satu tahun $3.156\times10^7$ s.`, r`An AES key has 128 bits, and only one is right. A million quantum computers divide all keys evenly, and each searches its share with Grover. One step takes 1 µs. How many **years** does the search take? One year is $3.156\times10^7$ s.`], '', years, [r`Setiap komputer mencari di antara $\frac{2^{128}}{10^6}$ kunci. Jumlah langkahnya $\frac\pi4$ kali akar dari itu:

$$\frac\pi4\cdot\frac{2^{64}}{10^3}=${pw((PI / 4) * 2 ** 64 / 1e3)}$$

Dikalikan 1 µs dan dibagi dengan satu tahun: ${f(years)} tahun. Karena ada akar, sejuta komputer hanya mempercepat pencariannya seribu kali.`, r`Each computer searches among $\frac{2^{128}}{10^6}$ keys. The number of steps is $\frac\pi4$ times the root of this:

$$\frac\pi4\cdot\frac{2^{64}}{10^3}=${pw((PI / 4) * 2 ** 64 / 1e3)}$$

Times 1 µs and divided by one year: ${f(years)} years. Because of the root, a million computers only speed up the search a thousand times.`])),

  exam('qc-x-hitung', 'qc-hitung', 35, ['Menghitung tanpa melihat satu per satu', 'Counting without looking one by one'],
    [r`Dari $N=4096$ masukan, $M$ memenuhi sebuah syarat. Kita ingin tahu $M$ tanpa memeriksa semua masukan. Nilai yang benar, yang tidak kita ketahui, adalah $M=64$.

**Caranya.** Satu langkah Grover adalah sebuah putaran, dengan nilai eigen $e^{\pm2i\vartheta}$ dan $\sin\vartheta=\sqrt{\frac MN}$. Penaksiran fase dengan $t=7$ qubit pencacah memberi sebuah bilangan $k$ antara 0 dan $P-1$, dengan $P=2^7=128$. Fase $+2\vartheta$ memberi $k$ di dekat $\frac{P\vartheta}\pi$. Fase $-2\vartheta$ memberi $k$ di dekat $P-\frac{P\vartheta}\pi$. Dari keduanya didapat taksiran yang sama,

$$\tilde M=N\sin^2\frac{\pi k}P$$

**Ketelitiannya.** Dengan peluang paling sedikit $\frac8{\pi^2}=0.81$ galat dari taksiran $\frac{\tilde M}N$ paling besar

$$\frac{2\pi\sqrt{p(1-p)}}P+\frac{\pi^2}{P^2},\qquad p=\frac MN$$

Setiap taksiran memerlukan sekitar $P$ panggilan orakel.`,
      r`Of $N=4096$ inputs, $M$ satisfy a condition. We want to know $M$ without checking all inputs. The true value, which we do not know, is $M=64$.

**The method.** One Grover step is a rotation, with the eigenvalues $e^{\pm2i\vartheta}$ and $\sin\vartheta=\sqrt{\frac MN}$. Phase estimation with $t=7$ counting qubits gives a number $k$ between 0 and $P-1$, with $P=2^7=128$. The phase $+2\vartheta$ gives a $k$ near $\frac{P\vartheta}\pi$. The phase $-2\vartheta$ gives a $k$ near $P-\frac{P\vartheta}\pi$. Both lead to the same estimate,

$$\tilde M=N\sin^2\frac{\pi k}P$$

**The precision.** With a probability of at least $\frac8{\pi^2}=0.81$ the error of the estimate $\frac{\tilde M}N$ is at most

$$\frac{2\pi\sqrt{p(1-p)}}P+\frac{\pi^2}{P^2},\qquad p=\frac MN$$

Each estimate needs about $P$ calls of the oracle.`], {},
    [r`Untuk (c), peluang membaca $k$ pada jarak $\delta$ dari nilai yang tepat adalah $\frac{\sin^2(\pi\delta)}{P^2\sin^2(\pi\delta/P)}$. Untuk (f), sebuah tabel berisi $L$ nilai fungsi membuat $L$ masukan lain menjadi jawaban bagi pencarian Grover.`, r`For (c), the probability of reading $k$ at the distance $\delta$ from the exact value is $\frac{\sin^2(\pi\delta)}{P^2\sin^2(\pi\delta/P)}$. For (f), a table of $L$ values of the function turns $L$ other inputs into answers for a Grover search.`],
    part([r`Bilangan $k$ berapa yang paling mungkin terbaca, di antara yang lebih kecil dari 64?`, r`Which number $k$ is most likely to be read, among those less than 64?`], '', 5, [r`$\sin\vartheta=\sqrt{\frac{64}{4096}}=\frac18$, jadi $\vartheta=0.1253$ rad. $\frac{P\vartheta}\pi=${f((128 * cAngle) / PI, 4)}$, dan bilangan bulat yang terdekat adalah 5.`, r`$\sin\vartheta=\sqrt{\frac{64}{4096}}=\frac18$, so $\vartheta=0.1253$ rad. $\frac{P\vartheta}\pi=${f((128 * cAngle) / PI, 4)}$, and the closest whole number is 5.`], 0),
    part([r`Berapa taksiran $\tilde M$ yang didapat dari bacaan itu?`, r`Which estimate $\tilde M$ does this reading give?`], '', 4096 * sin((5 * PI) / 128) ** 2, [r`$\tilde M=4096\sin^2\frac{5\pi}{128}=${f(4096 * sin((5 * PI) / 128) ** 2, 4)}$. Nilai yang benar 64, jadi galatnya sekitar 4%.`, r`$\tilde M=4096\sin^2\frac{5\pi}{128}=${f(4096 * sin((5 * PI) / 128) ** 2, 4)}$. The true value is 64, so the error is about 4%.`]),
    part([r`Berapa peluang bahwa yang terbaca adalah 5 atau 123, yang keduanya memberi taksiran itu?`, r`What is the probability that the reading is 5 or 123, which both give this estimate?`], '', seen, [r`Kedua fase masing-masing muncul dengan peluang $\frac12$. Fase yang pertama berjarak $\delta=${f((128 * cAngle) / PI - 5)}$ dari 5, dan yang kedua berjarak sama dari $128-5=123$. Jadi peluang keseluruhannya

$$\frac{\sin^2(\pi\delta)}{128^2\sin^2(\pi\delta/128)}\approx${f(seen, 4)}$$

Nilai ini di atas batas umum 0.81, karena sudutnya kebetulan hampir tepat sebuah bilangan bulat.`, r`The two phases each occur with the probability $\frac12$. The first is at the distance $\delta=${f((128 * cAngle) / PI - 5)}$ from 5, and the second at the same distance from $128-5=123$. So the total probability is

$$\frac{\sin^2(\pi\delta)}{128^2\sin^2(\pi\delta/128)}\approx${f(seen, 4)}$$

This is above the general bound 0.81, because the angle happens to be close to a whole number.`]),
    part([r`Berapa galat terbesar pada **banyaknya** masukan, $\left\lvert\tilde M-M\right\rvert$, yang dijamin oleh rumus ketelitian di atas?`, r`What is the largest error of the **number** of inputs, $\left\lvert\tilde M-M\right\rvert$, that the precision formula above guarantees?`], '', 4096 * (cSpread / 128 + (PI / 128) ** 2), [r`$p=\frac1{64}$, jadi $\sqrt{p(1-p)}=\frac{\sqrt{63}}{64}=0.1240$. Kalikan rumusnya dengan $N$:

$$4096\left(\frac{2\pi\cdot0.1240}{128}+\frac{\pi^2}{128^2}\right)=${f(4096 * (cSpread / 128 + (PI / 128) ** 2))}$$

Jaminan ini jauh lebih longgar daripada galat yang sebenarnya di (b).`, r`$p=\frac1{64}$, so $\sqrt{p(1-p)}=\frac{\sqrt{63}}{64}=0.1240$. Multiply the formula by $N$:

$$4096\left(\frac{2\pi\cdot0.1240}{128}+\frac{\pi^2}{128^2}\right)=${f(4096 * (cSpread / 128 + (PI / 128) ** 2))}$$

This guarantee is much looser than the actual error in (b).`]),
    part([r`Berapa $P$ yang diperlukan supaya galat yang dijamin itu tepat 1? Anggap $P$ boleh bilangan real.`, r`Which $P$ is needed for this guaranteed error to be exactly 1? Assume that $P$ may be any real number.`], '', uses, [r`Tulis $u=\frac1P$. Syaratnya persamaan kuadrat

$$\pi^2u^2+${f(cSpread, 4)}\,u-\frac1{4096}=0$$

Akar yang positif memberi $P=\frac1u=${f(uses, 4)}$.

Jadi diperlukan hampir sebanyak panggilan seperti kalau semua 4096 masukan diperiksa satu per satu. Menaksir banyaknya itu murah, tetapi menghitungnya dengan **tepat** mahal.`, r`Write $u=\frac1P$. The condition is the quadratic equation

$$\pi^2u^2+${f(cSpread, 4)}\,u-\frac1{4096}=0$$

The positive root gives $P=\frac1u=${f(uses, 4)}$.

So we need almost as many calls as when all 4096 inputs are checked one by one. Estimating the number is cheap, but counting it **exactly** is expensive.`]),
    part([r`Soal lain: sebuah fungsi pada $N=2^{40}$ masukan bersifat **dua ke satu**, artinya setiap nilai muncul tepat dua kali. Kita mencari sepasang masukan dengan nilai yang sama. Simpan nilai dari 1000 masukan di sebuah tabel, lalu cari dengan Grover sebuah masukan lain yang nilainya ada di tabel itu. Berapa panggilan seluruhnya, kalau Grover memerlukan $\frac\pi4\sqrt{\frac NM}$ langkah?`, r`Another question: a function on $N=2^{40}$ inputs is **two-to-one**, meaning that every value appears exactly twice. We look for a pair of inputs with the same value. Store the values of 1000 inputs in a table, then use Grover to search for another input whose value is in this table. How many calls are needed in all, if Grover needs $\frac\pi4\sqrt{\frac NM}$ steps?`], '', 1000 + (PI / 4) * sqrt(2 ** 40 / 1000), [r`Setiap masukan di tabel punya tepat satu pasangan di luar tabel (hampir pasti), jadi $M=1000$. Jumlahnya

$$1000+\frac\pi4\sqrt{\frac{2^{40}}{1000}}=${f(1000 + (PI / 4) * sqrt(2 ** 40 / 1000), 4)}$$

Tabel yang lebih besar menolong. Yang terbaik kira-kira 5500 isian, dengan sekitar 16 600 panggilan. Cara biasa memerlukan sekitar $\sqrt N\approx10^6$ panggilan.`, r`Every input in the table has exactly one partner outside the table (almost certainly), so $M=1000$. The total is

$$1000+\frac\pi4\sqrt{\frac{2^{40}}{1000}}=${f(1000 + (PI / 4) * sqrt(2 ** 40 / 1000), 4)}$$

A larger table helps. The best has about 5500 entries, with about 16 600 calls. The ordinary method needs about $\sqrt N\approx10^6$ calls.`])),

  exam('qc-x-teleport', 'qc-teleport', 35, ['Pasangan Bell yang tidak sempurna', 'Imperfect Bell pairs'],
    [r`Teleportasi, penyambungan jarak jauh, dan pengodean rapat semuanya memerlukan pasangan Bell. Pasangan yang sampai lewat kabel tidak pernah sempurna. Soal ini menghitung akibatnya.

**Pasangannya.** Ada empat keadaan Bell: $|\Phi^+\rangle$ yang kita inginkan, dan tiga yang lain, yang didapat kalau salah satu qubitnya terkena $X$, $Z$, atau $Y$. Pasangan yang sampai adalah campuran: $|\Phi^+\rangle$ dengan peluang $F=0.92$, dan masing-masing dari ketiga yang lain dengan peluang $e=\frac{1-F}3$. Bilangan $F$ disebut **kemiripan**.

**Cara lain menulisnya.** Campuran itu sama dengan pasangan sempurna dengan bobot $w$ dan derau yang rata dengan bobot $1-w$, dengan $F=\frac{3w+1}4$.

**Penyambungan.** Kalau Alice dan Charlie punya sebuah pasangan, dan Charlie dan Bob juga, Charlie bisa mengukur kedua qubitnya di basis Bell. Setelah itu Alice dan Bob punya pasangan, dengan bobot $w$ yang merupakan **hasil kali** bobot kedua pasangan tadi.`,
      r`Teleportation, links over long distances and dense coding all need Bell pairs. Pairs that arrive through a cable are never perfect. This problem works out the consequences.

**The pairs.** There are four Bell states: $|\Phi^+\rangle$, which we want, and three others, obtained if one of the qubits is hit by $X$, $Z$ or $Y$. The pair that arrives is a mixture: $|\Phi^+\rangle$ with the probability $F=0.92$, and each of the three others with the probability $e=\frac{1-F}3$. The number $F$ is called the **fidelity**.

**Another way to write it.** This mixture equals a perfect pair with the weight $w$ and even noise with the weight $1-w$, where $F=\frac{3w+1}4$.

**Joining.** If Alice and Charlie have a pair, and Charlie and Bob as well, Charlie can measure his two qubits in the Bell basis. After that Alice and Bob have a pair whose weight $w$ is the **product** of the weights of those two pairs.`], {},
    [r`Untuk (a), galat $X$, $Y$, atau $Z$ pada keadaan yang arahnya acak memberi kemiripan rata-rata $\frac13$. Untuk (d), tulis setiap keadaan Bell dengan dua bit: apakah ada galat bit, dan apakah ada galat fase.`, r`For (a), an error $X$, $Y$ or $Z$ on a state of random direction gives a mean fidelity of $\frac13$. For (d), write every Bell state with two bits: whether there is a bit error, and whether there is a phase error.`],
    part([r`Sebuah qubit dengan keadaan acak diteleportasi memakai satu pasangan seperti itu. Berapa kemiripan rata-rata antara keadaan yang sampai dan keadaan semula?`, r`A qubit in a random state is teleported with one such pair. What is the mean fidelity between the state that arrives and the original state?`], '', (2 * F + 1) / 3, [r`Dengan peluang $F$ teleportasinya sempurna. Kalau pasangannya salah satu dari ketiga yang lain, qubit yang sampai terkena $X$, $Y$, atau $Z$. Galat seperti itu, dirata-ratakan atas semua arah panah Bloch, memberi kemiripan $\frac13$. Jadi

$$F+\frac{1-F}3=\frac{2F+1}3=${f((2 * F + 1) / 3, 4)}$$

Tanpa keterbelitan yang terbaik hanya $\frac23$.`, r`With the probability $F$ the teleportation is perfect. If the pair is one of the three others, the qubit that arrives is hit by $X$, $Y$ or $Z$. Such an error, averaged over all directions of the Bloch arrow, gives the fidelity $\frac13$. So

$$F+\frac{1-F}3=\frac{2F+1}3=${f((2 * F + 1) / 3, 4)}$$

Without entanglement the best is only $\frac23$.`]),
    part([r`Lima ruas, masing-masing dengan sebuah pasangan berkemiripan 0.92, disambung menjadi satu. Berapa kemiripan pasangan di antara kedua ujungnya?`, r`Five links, each with a pair of fidelity 0.92, are joined into one. What is the fidelity of the pair between the two ends?`], '', (3 * w ** 5 + 1) / 4, [r`$w=\frac{4F-1}3=${f(w, 4)}$. Setelah lima ruas bobotnya $w^5=${f(w ** 5, 4)}$, jadi

$$F_5=\frac{3w^5+1}4=${f((3 * w ** 5 + 1) / 4, 4)}$$`, r`$w=\frac{4F-1}3=${f(w, 4)}$. After five links the weight is $w^5=${f(w ** 5, 4)}$, so

$$F_5=\frac{3w^5+1}4=${f((3 * w ** 5 + 1) / 4, 4)}$$`]),
    part([r`Campuran seperti ini hanya terbelit kalau $F>\frac12$. Paling banyak berapa ruas yang bisa disambung supaya pasangan di ujungnya masih terbelit?`, r`A mixture of this kind is entangled only if $F>\frac12$. At most how many links can be joined for the pair at the ends to be still entangled?`], '', floor(log(1 / 3) / log(w)), [r`$F>\frac12$ berarti $w^n>\frac13$. Jadi

$$n<\frac{\ln\frac13}{\ln${f(w, 4)}}=${f(log(1 / 3) / log(w), 4)}$$

dan yang terbanyak ${floor(log(1 / 3) / log(w))}. Untuk jarak yang lebih jauh pasangannya harus dimurnikan di tengah jalan.`, r`$F>\frac12$ means $w^n>\frac13$. So

$$n<\frac{\ln\frac13}{\ln${f(w, 4)}}=${f(log(1 / 3) / log(w), 4)}$$

and the most is ${floor(log(1 / 3) / log(w))}. For longer distances the pairs must be purified on the way.`], 0),
    part([r`**Pemurnian.** Alice dan Bob mengambil dua pasangan. Masing-masing mengerjakan CNOT dari qubitnya di pasangan pertama ke qubitnya di pasangan kedua, lalu mengukur qubit di pasangan kedua dan membandingkan hasilnya. Kalau sama, pasangan pertama disimpan. Kalau berbeda, dibuang. Berapa kemiripan pasangan yang disimpan?`, r`**Purification.** Alice and Bob take two pairs. Each applies a CNOT from their qubit of the first pair to their qubit of the second pair, then measures the qubit of the second pair, and they compare the results. If they agree, the first pair is kept. If they differ, it is discarded. What is the fidelity of the pair that is kept?`], '', cleaned, [r`Beri setiap pasangan dua bit: galat bit $b$ dan galat fase $c$. $|\Phi^+\rangle$ adalah $(0,0)$ dengan peluang $F$. Yang lain, $(1,0)$, $(0,1)$, dan $(1,1)$, masing-masing berpeluang $e=${f(e, 4)}$.

**Kapan lolos.** CNOT menyalin galat bit ke pasangan kedua. Hasil ukurnya sama kalau $b_1=b_2$. Peluang $b=0$ adalah $F+e$, dan peluang $b=1$ adalah $2e$. Jadi yang lolos $(F+e)^2+(2e)^2=${f(pass, 4)}$.

**Kapan hasilnya benar.** CNOT menyalin galat fase ke arah sebaliknya, jadi pasangan pertama berakhir dengan fase $c_1\oplus c_2$. Ia benar kalau $b_1=b_2=0$ dan $c_1=c_2$, dengan peluang $F^2+e^2$. Jadi

$$F'=\frac{F^2+e^2}{${f(pass, 4)}}=${f(cleaned, 4)}$$`, r`Give every pair two bits: the bit error $b$ and the phase error $c$. $|\Phi^+\rangle$ is $(0,0)$ with the probability $F$. The others, $(1,0)$, $(0,1)$ and $(1,1)$, each have the probability $e=${f(e, 4)}$.

**When it passes.** The CNOTs copy the bit error to the second pair. The results agree if $b_1=b_2$. The probability of $b=0$ is $F+e$, and that of $b=1$ is $2e$. So the fraction that passes is $(F+e)^2+(2e)^2=${f(pass, 4)}$.

**When the result is right.** The CNOTs copy phase errors in the other direction, so the first pair ends with the phase $c_1\oplus c_2$. It is right if $b_1=b_2=0$ and $c_1=c_2$, with the probability $F^2+e^2$. So

$$F'=\frac{F^2+e^2}{${f(pass, 4)}}=${f(cleaned, 4)}$$`]),
    part([r`Berapa pasangan mentah yang habis, rata-rata, untuk setiap pasangan yang sudah dimurnikan satu kali?`, r`How many raw pairs are used up, on average, for each pair purified once?`], '', 2 / pass, [r`Setiap percobaan memakai dua pasangan dan berhasil dengan peluang ${f(pass, 4)}. Jadi rata-rata $\frac2{${f(pass, 4)}}=${f(2 / pass, 4)}$ pasangan.`, r`Each attempt uses two pairs and succeeds with the probability ${f(pass, 4)}. So on average $\frac2{${f(pass, 4)}}=${f(2 / pass, 4)}$ pairs.`]),
    part([r`Pasangan mentah itu dipakai untuk **pengodean rapat**, yaitu mengirim dua bit biasa dengan satu qubit. Berapa bit per qubit yang bisa sampai dengan benar, kalau dipakai kode koreksi galat yang terbaik?`, r`The raw pairs are used for **dense coding**, that is, sending two ordinary bits with one qubit. How many bits per qubit can arrive correctly, if the best error-correcting code is used?`], '', 2 - dirt, [r`Dengan pasangan sempurna penerima membaca salah satu dari empat keadaan Bell, jadi 2 bit. Di sini hasilnya digeser secara acak: benar dengan peluang $F$, dan salah satu dari tiga yang lain dengan peluang $e$ masing-masing. Menurut Shannon yang hilang adalah entropi dari geseran itu:

$$H=-F\log_2F-3e\log_2e=${f(dirt, 4)}$$

Yang tersisa $2-${f(dirt, 4)}=${f(2 - dirt, 4)}$ bit. Itu masih di atas 1, yaitu batas untuk satu qubit tanpa keterbelitan.`, r`With perfect pairs the receiver reads one of the four Bell states, so 2 bits. Here the result is shifted at random: right with the probability $F$, and one of the three others with the probability $e$ each. By Shannon the loss is the entropy of this shift:

$$H=-F\log_2F-3e\log_2e=${f(dirt, 4)}$$

What is left is $2-${f(dirt, 4)}=${f(2 - dirt, 4)}$ bits. This is still above 1, the limit for one qubit without entanglement.`])),

  exam('qc-x-model', 'qc-model', 40, ['Menghitung tanpa gerbang', 'Computing without gates'],
    [r`Komputer kuantum tidak harus dibuat dari gerbang. Soal ini membahas beberapa cara lain, dan cara menirunya dengan gerbang. Energi dan waktu diberikan dalam satuan dengan $\hbar=1$.

**Komputasi adiabatik.** Sistem mulai di keadaan dasar dari Hamiltonian $H_0$ yang sederhana. Lalu Hamiltoniannya diubah perlahan, $H(s)=(1-s)H_0+sH_1$ dengan $s$ dari 0 sampai 1. Keadaan dasar $H_1$ adalah jawaban soalnya. Kalau perubahannya cukup lambat, sistem tetap di keadaan dasar. Seberapa lambat ditentukan oleh **celah** $g(s)$, yaitu selisih energi antara keadaan dasar dan keadaan berikutnya.

**Pencarian adiabatik** di antara $N$ kemungkinan punya celah

$$g(s)=\sqrt{1-4\left(1-\frac1N\right)s(1-s)}$$

**Rumus Trotter.** Rangkaian tidak bisa langsung mengerjakan $e^{-i(A+B)t}$, tetapi bisa menirunya dengan $\left(e^{-iAt/n}e^{-iBt/n}\right)^n$. Galatnya paling besar $\frac{t^2}{2n}\lVert[A,B]\rVert$.`,
      r`A quantum computer need not be made of gates. This problem treats some other ways, and a way to imitate them with gates. Energies and times are given in units with $\hbar=1$.

**Adiabatic computing.** The system starts in the ground state of a simple Hamiltonian $H_0$. Then the Hamiltonian is changed slowly, $H(s)=(1-s)H_0+sH_1$ with $s$ from 0 to 1. The ground state of $H_1$ is the answer to the problem. If the change is slow enough, the system stays in the ground state. How slow is decided by the **gap** $g(s)$, the energy difference between the ground state and the next state.

**Adiabatic search** among $N$ possibilities has the gap

$$g(s)=\sqrt{1-4\left(1-\frac1N\right)s(1-s)}$$

**Trotter's formula.** A circuit cannot directly do $e^{-i(A+B)t}$, but it can imitate it by $\left(e^{-iAt/n}e^{-iBt/n}\right)^n$. The error is at most $\frac{t^2}{2n}\lVert[A,B]\rVert$.`], {},
    [r`Untuk (c), tulis $s(1-s)=\frac14-\left(s-\frac12\right)^2$. Untuk (e), hasil kali dua putaran adalah sebuah putaran lagi. $e^{-i\alpha\,\hat n\cdot\vec\sigma}=\cos\alpha-i\sin\alpha\,\hat n\cdot\vec\sigma$, dan $XZ=-iY$.`, r`For (c), write $s(1-s)=\frac14-\left(s-\frac12\right)^2$. For (e), the product of two rotations is a rotation again. $e^{-i\alpha\,\hat n\cdot\vec\sigma}=\cos\alpha-i\sin\alpha\,\hat n\cdot\vec\sigma$, and $XZ=-iY$.`],
    part([r`Lima titik membentuk sebuah cincin. Setiap titik diberi nilai $+1$ atau $-1$. Energinya $H_1=\sum z_iz_{i+1}$, dijumlahkan atas kelima sisinya, jadi energi paling rendah kalau sebanyak mungkin sisi menghubungkan nilai yang berbeda. Berapa banyak keadaan dasar yang berbeda?`, r`Five points form a ring. Every point is given the value $+1$ or $-1$. The energy is $H_1=\sum z_iz_{i+1}$, summed over the five edges, so the energy is lowest if as many edges as possible join different values. How many different ground states are there?`], '', 10, [r`Kalau kita berjalan mengelilingi cincin dan kembali ke awal, nilainya berganti tanda sebanyak bilangan genap. Karena ada 5 sisi, paling banyak 4 yang menghubungkan nilai yang berbeda, dan tepat satu sisi gagal.

Sisi yang gagal bisa dipilih dengan 5 cara. Setelah itu nilai satu titik menentukan semuanya, dan ada 2 pilihan. Jadi $5\cdot2=10$ keadaan.`, r`If we walk around the ring and return to the start, the value changes its sign an even number of times. As there are 5 edges, at most 4 join different values, and exactly one edge fails.

The failing edge can be chosen in 5 ways. After that the value of one point determines everything, and there are 2 choices. So $5\cdot2=10$ states.`], 0),
    part([r`Berapa celah terkecil pada pencarian adiabatik dengan $N=4096$?`, r`What is the smallest gap in adiabatic search with $N=4096$?`], '', 1 / 64, [r`$s(1-s)$ paling besar di $s=\frac12$, dengan nilai $\frac14$. Di situ $g=\sqrt{1-\left(1-\frac1N\right)}=\frac1{\sqrt N}=\frac1{64}=${f(1 / 64)}$.`, r`$s(1-s)$ is largest at $s=\frac12$, with the value $\frac14$. There $g=\sqrt{1-\left(1-\frac1N\right)}=\frac1{\sqrt N}=\frac1{64}=${f(1 / 64)}$.`]),
    part([r`Berapa lebar selang $s$ di mana celahnya kurang dari **dua kali** celah terkecil?`, r`How wide is the interval of $s$ in which the gap is less than **twice** the smallest gap?`], '', sqrt(3 / 4095), [r`Dengan petunjuk tadi $g^2=\frac1N+4\left(1-\frac1N\right)\left(s-\frac12\right)^2$. Batas selangnya ada di $g^2=\frac4N$:

$$\left(s-\frac12\right)^2=\frac{3/N}{4(1-1/N)}=\frac3{4(N-1)}$$

Lebarnya dua kali akarnya, $\sqrt{\frac3{N-1}}=${f(sqrt(3 / 4095))}$. Jadi sistem hanya perlu diubah dengan sangat lambat di selang yang sempit ini.`, r`With the hint, $g^2=\frac1N+4\left(1-\frac1N\right)\left(s-\frac12\right)^2$. The ends of the interval are where $g^2=\frac4N$:

$$\left(s-\frac12\right)^2=\frac{3/N}{4(1-1/N)}=\frac3{4(N-1)}$$

The width is twice the root, $\sqrt{\frac3{N-1}}=${f(sqrt(3 / 4095))}$. So the system has to be changed very slowly only in this narrow interval.`]),
    part([r`Kalau $s$ diubah dengan laju tetap, waktunya sekitar $\frac N\varepsilon$, dengan $\varepsilon$ galat yang diizinkan. Kalau lajunya disesuaikan dengan celah di setiap saat, waktunya $\frac{\pi\sqrt N}{2\varepsilon}$. Berapa kali lebih cepat cara kedua, untuk $N=4096$?`, r`If $s$ is changed at a constant rate, the time is about $\frac N\varepsilon$, where $\varepsilon$ is the error allowed. If the rate is adapted to the gap at every moment, the time is $\frac{\pi\sqrt N}{2\varepsilon}$. How many times faster is the second way, for $N=4096$?`], '', 128 / PI, [r`Bagi kedua waktunya:

$$\frac{N/\varepsilon}{\pi\sqrt N/2\varepsilon}=\frac{2\sqrt N}\pi=\frac{128}\pi=${f(128 / PI)}$$

Hanya dengan laju yang disesuaikan pencarian adiabatik secepat algoritma Grover, yang juga memerlukan sekitar $\sqrt N$ langkah.`, r`Divide the two times:

$$\frac{N/\varepsilon}{\pi\sqrt N/2\varepsilon}=\frac{2\sqrt N}\pi=\frac{128}\pi=${f(128 / PI)}$$

Only with the adapted rate is adiabatic search as fast as Grover's algorithm, which also needs about $\sqrt N$ steps.`]),
    part([r`$U=e^{-i(X+Z)}$ ditiru dengan $V=\left(e^{-iX/10}e^{-iZ/10}\right)^{10}$. Berapa galat yang **sebenarnya**, $\max_\psi\lVert(U-V)\psi\rVert$?`, r`$U=e^{-i(X+Z)}$ is imitated by $V=\left(e^{-iX/10}e^{-iZ/10}\right)^{10}$. What is the **actual** error, $\max_\psi\lVert(U-V)\psi\rVert$?`], '', mis, [r`**Satu potongan.** Tulis $a=\sin0.1$ dan $b=\cos0.1$. Maka

$$(b-iaX)(b-iaZ)=b^2-i\left(ab\,X-a^2\,Y+ab\,Z\right)$$

Itu putaran $\cos\alpha-i\sin\alpha\,\hat n\cdot\vec\sigma$ dengan $\cos\alpha=b^2$, jadi $\alpha=${f(al, 5)}$, dan $\hat n=\frac{(ab,\,-a^2,\,ab)}{\sin\alpha}$. Sepuluh potongan memberi sudut $10\alpha$ di sekeliling sumbu yang sama.

**Yang ideal.** $U$ berputar sejauh $\sqrt2$ di sekeliling $\hat m=\frac{(1,0,1)}{\sqrt2}$, dan $\hat n\cdot\hat m=\frac{\sqrt2\,ab}{\sin\alpha}$.

**Selisihnya.** $U^\dagger V$ adalah putaran dengan sudut $\gamma$ yang memenuhi

$$\cos\gamma=\cos10\alpha\cos\sqrt2+\sin10\alpha\sin\sqrt2\,(\hat n\cdot\hat m)$$

Nilai eigennya $e^{\pm i\gamma}$, jadi galatnya $\left\lvert1-e^{i\gamma}\right\rvert=2\sin\frac\gamma2=${f(mis)}$.

**Bandingkan dengan batasnya.** $[X,Z]=-2iY$ punya norma 2, jadi batasnya $\frac1{20}\cdot2=0.1$. ✓`, r`**One piece.** Write $a=\sin0.1$ and $b=\cos0.1$. Then

$$(b-iaX)(b-iaZ)=b^2-i\left(ab\,X-a^2\,Y+ab\,Z\right)$$

This is a rotation $\cos\alpha-i\sin\alpha\,\hat n\cdot\vec\sigma$ with $\cos\alpha=b^2$, so $\alpha=${f(al, 5)}$, and $\hat n=\frac{(ab,\,-a^2,\,ab)}{\sin\alpha}$. Ten pieces give the angle $10\alpha$ about the same axis.

**The ideal.** $U$ turns by $\sqrt2$ about $\hat m=\frac{(1,0,1)}{\sqrt2}$, and $\hat n\cdot\hat m=\frac{\sqrt2\,ab}{\sin\alpha}$.

**The difference.** $U^\dagger V$ is a rotation with an angle $\gamma$ that satisfies

$$\cos\gamma=\cos10\alpha\cos\sqrt2+\sin10\alpha\sin\sqrt2\,(\hat n\cdot\hat m)$$

Its eigenvalues are $e^{\pm i\gamma}$, so the error is $\left\lvert1-e^{i\gamma}\right\rvert=2\sin\frac\gamma2=${f(mis)}$.

**Compare with the bound.** $[X,Z]=-2iY$ has the norm 2, so the bound is $\frac1{20}\cdot2=0.1$. ✓`]),
    part([r`Feynman mengubah sebuah rangkaian dengan $T$ gerbang menjadi satu Hamiltonian, dengan sebuah **jam** yang punya $T+1$ kedudukan. Keadaan dasarnya memuat seluruh perhitungan, dan celahnya $1-\cos\frac\pi{T+1}$. Berapa celah itu untuk rangkaian dengan 20 gerbang?`, r`Feynman turned a circuit of $T$ gates into a single Hamiltonian, with a **clock** that has $T+1$ positions. Its ground state contains the whole computation, and its gap is $1-\cos\frac\pi{T+1}$. What is this gap for a circuit of 20 gates?`], '', 1 - cos(PI / 21), [r`$1-\cos\frac\pi{21}=${f(1 - cos(PI / 21))}$.

Untuk $T$ yang besar celahnya sekitar $\frac{\pi^2}{2T^2}$. Jadi ia hanya turun seperti pangkat dari $T$, tidak eksponensial. Karena itu komputasi adiabatik bisa meniru rangkaian apa pun dengan ongkos tambahan yang wajar.`, r`$1-\cos\frac\pi{21}=${f(1 - cos(PI / 21))}$.

For large $T$ the gap is about $\frac{\pi^2}{2T^2}$. So it falls only like a power of $T$, not exponentially. This is why adiabatic computing can imitate any circuit at a reasonable extra cost.`])),
];

export const QC_CODE_EXAMS = [
  exam('qc-x-kanal', 'qc-kanal', 35, ['Setengah dari sebuah pasangan, dan saluran yang berderau', 'Half of a pair, and noisy channels'],
    [r`Kalau kita hanya memegang satu dari dua qubit yang terbelit, keadaan qubit itu tidak bisa ditulis sebagai $\alpha|0\rangle+\beta|1\rangle$. Ia ditulis dengan **matriks densitas** $\rho$. Derau juga mengubah keadaan menjadi matriks densitas.

**Bagian (a) dan (b).** Dua qubit, $A$ di depan dan $B$ di belakang, berada di keadaan

$$|\psi\rangle=\sqrt{0.8}\,|0\rangle|0\rangle+\sqrt{0.2}\,|1\rangle|{+}\rangle,\qquad|{+}\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}$$

**Bagian (c) dan (d).** Saluran **depolarisasi** mengganti qubitnya dengan derau yang rata, dengan peluang $p$: $\rho\to(1-p)\rho+p\frac I2$. Panah Bloch adalah vektor $\vec r$ di $\rho=\frac{I+\vec r\cdot\vec\sigma}2$, dan saluran ini memendekkannya.

**Bagian (e).** **Peredaman amplitudo** membuat $|1\rangle$ jatuh ke $|0\rangle$ dengan peluang $\gamma$. Panah Bloch $(x,y,z)$ menjadi $\left(\sqrt{1-\gamma}\,x,\sqrt{1-\gamma}\,y,\gamma+(1-\gamma)z\right)$, dengan $|0\rangle$ di $z=1$.

**Bagian (f).** **Transpos sebagian** dari sebuah matriks dua qubit mentransposkan hanya bagian milik $B$. Kalau hasilnya punya nilai eigen negatif, kedua qubit itu terbelit.`,
      r`If we hold only one of two entangled qubits, the state of this qubit cannot be written as $\alpha|0\rangle+\beta|1\rangle$. It is written with a **density matrix** $\rho$. Noise also turns states into density matrices.

**Parts (a) and (b).** Two qubits, $A$ first and $B$ second, are in the state

$$|\psi\rangle=\sqrt{0.8}\,|0\rangle|0\rangle+\sqrt{0.2}\,|1\rangle|{+}\rangle,\qquad|{+}\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}$$

**Parts (c) and (d).** The **depolarising** channel replaces the qubit by even noise with the probability $p$: $\rho\to(1-p)\rho+p\frac I2$. The Bloch arrow is the vector $\vec r$ in $\rho=\frac{I+\vec r\cdot\vec\sigma}2$, and this channel shortens it.

**Part (e).** **Amplitude damping** makes $|1\rangle$ fall to $|0\rangle$ with the probability $\gamma$. The Bloch arrow $(x,y,z)$ becomes $\left(\sqrt{1-\gamma}\,x,\sqrt{1-\gamma}\,y,\gamma+(1-\gamma)z\right)$, with $|0\rangle$ at $z=1$.

**Part (f).** The **partial transpose** of a two-qubit matrix transposes only the part that belongs to $B$. If the result has a negative eigenvalue, the two qubits are entangled.`], {},
    [r`Untuk (a), elemen $\rho_A$ di luar diagonal adalah hasil kali kedua amplitudo, dikalikan $\langle{+}|0\rangle=\frac1{\sqrt2}$. Matriks $2\times2$ dengan trace 1 punya nilai eigen $\frac12\pm\sqrt{\frac14-\det\rho}$.`, r`For (a), the element of $\rho_A$ off the diagonal is the product of the two amplitudes, times $\langle{+}|0\rangle=\frac1{\sqrt2}$. A $2\times2$ matrix with trace 1 has the eigenvalues $\frac12\pm\sqrt{\frac14-\det\rho}$.`],
    part([r`Berapa nilai eigen terbesar dari $\rho_A$?`, r`What is the largest eigenvalue of $\rho_A$?`], '', big, [r`Jumlahkan atas keadaan $B$ (trace sebagian):

$$\rho_A=\begin{bmatrix}0.8&\sqrt{0.16}/\sqrt2\\\sqrt{0.16}/\sqrt2&0.2\end{bmatrix}$$

Determinannya $0.16-0.08=0.08$. Jadi nilai eigennya $\frac12\pm\sqrt{0.25-0.08}$, dan yang terbesar $\frac12+\sqrt{0.17}=${f(big, 4)}$.`, r`Sum over the states of $B$ (the partial trace):

$$\rho_A=\begin{bmatrix}0.8&\sqrt{0.16}/\sqrt2\\\sqrt{0.16}/\sqrt2&0.2\end{bmatrix}$$

Its determinant is $0.16-0.08=0.08$. So the eigenvalues are $\frac12\pm\sqrt{0.25-0.08}$, and the largest is $\frac12+\sqrt{0.17}=${f(big, 4)}$.`]),
    part([r`Keterbelitan sebuah keadaan murni diukur dengan entropi salah satu bagiannya, $S=-\sum\lambda\log_2\lambda$ atas nilai eigen $\rho_A$. Berapa bit keterbelitan $|\psi\rangle$?`, r`The entanglement of a pure state is measured by the entropy of one of its parts, $S=-\sum\lambda\log_2\lambda$ over the eigenvalues of $\rho_A$. How many bits of entanglement does $|\psi\rangle$ have?`], '', h2(big), [r`Kedua nilai eigennya ${f(big, 4)} dan ${f(1 - big, 4)}. Jadi

$$S=-${f(big, 4)}\log_2${f(big, 4)}-${f(1 - big, 4)}\log_2${f(1 - big, 4)}=${f(h2(big))}$$

Pasangan Bell punya 1 bit.`, r`The two eigenvalues are ${f(big, 4)} and ${f(1 - big, 4)}. So

$$S=-${f(big, 4)}\log_2${f(big, 4)}-${f(1 - big, 4)}\log_2${f(1 - big, 4)}=${f(h2(big))}$$

A Bell pair has 1 bit.`]),
    part([r`Sebuah qubit melewati saluran depolarisasi dengan $p=5\%$ sebanyak 20 kali berturut-turut. Panjang panah Bloch mula-mula 1. Berapa panjangnya di akhir?`, r`A qubit passes the depolarising channel with $p=5\%$ 20 times in a row. The Bloch arrow has the length 1 at first. How long is it at the end?`], '', 0.95 ** 20, [r`Setiap kali $\vec r$ dikalikan $1-p=0.95$, karena $\frac I2$ tidak punya panah. Setelah 20 kali panjangnya $0.95^{20}=${f(0.95 ** 20)}$.`, r`Each time $\vec r$ is multiplied by $1-p=0.95$, because $\frac I2$ has no arrow. After 20 times the length is $0.95^{20}=${f(0.95 ** 20)}$.`]),
    part([r`Ke-20 saluran di (c) bersama-sama setara dengan satu saluran yang mengerjakan $X$, $Y$, atau $Z$, masing-masing dengan peluang $q$, dan tidak melakukan apa-apa dengan peluang $1-3q$. Berapa $q$?`, r`The 20 channels of (c) together are equivalent to one channel that applies $X$, $Y$ or $Z$, each with the probability $q$, and does nothing with the probability $1-3q$. What is $q$?`], '', (1 - 0.95 ** 20) / 4, [r`Bersama-sama mereka satu saluran depolarisasi dengan $1-p_{tot}=0.95^{20}$, jadi $p_{tot}=${f(1 - 0.95 ** 20)}$.

Derau yang rata bisa ditulis sebagai $\frac I2=\frac{\rho+X\rho X+Y\rho Y+Z\rho Z}4$. Jadi setiap matriks Pauli mendapat seperempat dari $p_{tot}$: $q=${f((1 - 0.95 ** 20) / 4)}$.`, r`Together they are one depolarising channel with $1-p_{tot}=0.95^{20}$, so $p_{tot}=${f(1 - 0.95 ** 20)}$.

Even noise can be written as $\frac I2=\frac{\rho+X\rho X+Y\rho Y+Z\rho Z}4$. So every Pauli matrix gets a quarter of $p_{tot}$: $q=${f((1 - 0.95 ** 20) / 4)}$.`]),
    part([r`Keadaan $|{+}\rangle$ melewati peredaman amplitudo dengan $\gamma=0.3$. Berapa **kemurniannya**, $\operatorname{Tr}\rho^2$, setelah itu?`, r`The state $|{+}\rangle$ passes amplitude damping with $\gamma=0.3$. What is its **purity**, $\operatorname{Tr}\rho^2$, afterwards?`], '', 0.895, [r`Panah $|{+}\rangle$ adalah $(1,0,0)$, dan setelah peredaman menjadi $\left(\sqrt{0.7},0,0.3\right)$. Kuadrat panjangnya $0.7+0.09=0.79$.

Kemurnian adalah $\frac{1+\lvert\vec r\rvert^2}2=\frac{1.79}2=0.895$.`, r`The arrow of $|{+}\rangle$ is $(1,0,0)$, and after the damping it is $\left(\sqrt{0.7},0,0.3\right)$. Its squared length is $0.7+0.09=0.79$.

The purity is $\frac{1+\lvert\vec r\rvert^2}2=\frac{1.79}2=0.895$.`]),
    part([r`Sebuah pasangan adalah $|\Phi^+\rangle$ dengan peluang $F=0.7$, dan masing-masing dari ketiga keadaan Bell yang lain dengan peluang 0.1. Matriksnya ditranspos sebagian. Berapa nilai eigen terkecilnya?`, r`A pair is $|\Phi^+\rangle$ with the probability $F=0.7$, and each of the three other Bell states with the probability 0.1. Its matrix is partly transposed. What is the smallest eigenvalue?`], '', -0.2, [r`Tulis pasangan itu sebagai $w\,|\Phi^+\rangle\langle\Phi^+|+(1-w)\frac I4$, dengan $w=\frac{4F-1}3=0.6$. Transpos sebagian tidak mengubah $I$. Sedangkan $|\Phi^+\rangle\langle\Phi^+|$ berubah menjadi setengah dari gerbang yang menukar kedua qubit, dengan nilai eigen $\frac12,\frac12,\frac12,-\frac12$. Jadi yang terkecil

$$-\frac w2+\frac{1-w}4=\frac{1-2F}2=-0.2$$

Nilainya negatif, jadi pasangan ini terbelit. Tandanya berganti di $F=\frac12$.`, r`Write the pair as $w\,|\Phi^+\rangle\langle\Phi^+|+(1-w)\frac I4$, with $w=\frac{4F-1}3=0.6$. The partial transpose does not change $I$. But $|\Phi^+\rangle\langle\Phi^+|$ becomes half of the gate that swaps the two qubits, with the eigenvalues $\frac12,\frac12,\frac12,-\frac12$. So the smallest is

$$-\frac w2+\frac{1-w}4=\frac{1-2F}2=-0.2$$

It is negative, so this pair is entangled. The sign changes at $F=\frac12$.`])),

  exam('qc-x-syarat', 'qc-syarat', 35, ['Kode untuk foton yang hilang', 'Codes for lost photons'],
    [r`Qubit yang dikirim sebagai foton sering hilang. Kabar baiknya, biasanya kita tahu **foton mana** yang hilang, karena detektornya tidak berbunyi. Galat yang letaknya diketahui seperti ini disebut **penghapusan**.

**Kode.** Tulisan $[[n,k,d]]$ berarti: $k$ qubit logis disimpan di $n$ qubit fisik, dengan jarak $d$. Kode berjarak $d$ memulihkan isinya kalau paling banyak $d-1$ qubit hilang di tempat yang diketahui. Kalau letaknya tidak diketahui, ia hanya memperbaiki $\left\lfloor\frac{d-1}2\right\rfloor$ galat.

**Dua batas untuk galat yang letaknya tidak diketahui.** Kode yang memperbaiki $t$ galat sembarang memerlukan $n\ge4t+1$. Itu akibat dari larangan menyalin keadaan kuantum. Kalau kodenya tidak merosot (setiap galat punya sindrom sendiri), berlaku juga batas Hamming, yaitu untuk $t=1$: $2^k(1+3n)\le2^n$.

**Peredaman**, di bagian (e) dan (f), adalah galat yang lebih halus: $|1\rangle$ jatuh ke $|0\rangle$ dengan peluang $\gamma=0.05$, dan $|0\rangle$ tidak berubah. Kode empat qubit untuk galat ini memakai

$$|0_L\rangle=\frac{|0000\rangle+|1111\rangle}{\sqrt2},\qquad|1_L\rangle=\frac{|0011\rangle+|1100\rangle}{\sqrt2}$$`,
      r`Qubits sent as photons are often lost. The good news is that we usually know **which** photon was lost, because its detector does not click. An error whose place is known in this way is called an **erasure**.

**Codes.** The notation $[[n,k,d]]$ means: $k$ logical qubits are stored in $n$ physical qubits, with the distance $d$. A code of distance $d$ restores its content if at most $d-1$ qubits are lost at known places. If the places are unknown, it only corrects $\left\lfloor\frac{d-1}2\right\rfloor$ errors.

**Two bounds for errors at unknown places.** A code that corrects $t$ arbitrary errors needs $n\ge4t+1$. This follows from the ban on copying quantum states. If the code is not degenerate (every error has its own syndrome), the Hamming bound holds as well, which for $t=1$ is $2^k(1+3n)\le2^n$.

**Damping**, in parts (e) and (f), is a subtler error: $|1\rangle$ falls to $|0\rangle$ with the probability $\gamma=0.05$, and $|0\rangle$ does not change. The four-qubit code for this error uses

$$|0_L\rangle=\frac{|0000\rangle+|1111\rangle}{\sqrt2},\qquad|1_L\rangle=\frac{|0011\rangle+|1100\rangle}{\sqrt2}$$`], {},
    [r`Banyaknya qubit yang hilang mengikuti sebaran binomial. Untuk (e) dan (f), hanya qubit yang berada di $|1\rangle$ yang bisa jatuh, jadi hitung $|0000\rangle$ dan $|1111\rangle$ terpisah.`, r`The number of qubits lost follows a binomial distribution. For (e) and (f), only qubits in $|1\rangle$ can fall, so treat $|0000\rangle$ and $|1111\rangle$ separately.`],
    part([r`Setiap foton hilang dengan peluang 10%, saling bebas. Dipakai kode $[[4,2,2]]$. Berapa peluang isinya bisa dipulihkan?`, r`Every photon is lost with the probability 10%, independently. The code $[[4,2,2]]$ is used. What is the probability that its content can be restored?`], '', lost4, [r`Jaraknya 2, jadi paling banyak satu foton boleh hilang:

$$0.9^4+4\cdot0.1\cdot0.9^3=${f(lost4, 4)}$$

Dua qubit tanpa kode selamat dengan peluang $0.9^2=0.81$.`, r`The distance is 2, so at most one photon may be lost:

$$0.9^4+4\cdot0.1\cdot0.9^3=${f(lost4, 4)}$$

Two qubits without a code survive with the probability $0.9^2=0.81$.`]),
    part([r`Sekarang dipakai kode lima qubit, $[[5,1,3]]$. Berapa peluang isinya **tidak** bisa dipulihkan?`, r`Now the five-qubit code, $[[5,1,3]]$, is used. What is the probability that its content can **not** be restored?`], '', 1 - lost5, [r`Kode ini gagal kalau 3 foton atau lebih hilang. Peluang 0, 1, atau 2 hilang adalah

$$0.9^5+5\cdot0.1\cdot0.9^4+10\cdot0.1^2\cdot0.9^3=${f(lost5, 5)}$$

Jadi peluang gagalnya $1-${f(lost5, 5)}=${f(1 - lost5)}$, dibandingkan dengan 0.1 untuk satu foton tanpa kode.`, r`This code fails if 3 or more photons are lost. The probability that 0, 1 or 2 are lost is

$$0.9^5+5\cdot0.1\cdot0.9^4+10\cdot0.1^2\cdot0.9^3=${f(lost5, 5)}$$

So the probability of failure is $1-${f(lost5, 5)}=${f(1 - lost5)}$, compared with 0.1 for one photon without a code.`]),
    part([r`Sebuah kode harus memperbaiki galat sembarang pada **2** qubit di tempat yang tidak diketahui. Paling sedikit berapa qubit fisik menurut larangan menyalin?`, r`A code must correct arbitrary errors on **2** qubits at unknown places. At least how many physical qubits does the ban on copying demand?`], '', 9, [r`$n\ge4t+1=9$ untuk $t=2$. Alasannya: kode yang memperbaiki $t$ galat di tempat yang tidak diketahui juga memulihkan $2t$ qubit yang hilang. Kalau $n\le4t$, isinya bisa dibagi menjadi dua kelompok yang masing-masing berisi paling banyak $2t$ qubit. Setiap kelompok bisa memulihkan isinya sendiri, jadi kita akan punya dua salinan. Itu dilarang.

Batas Hamming, untuk kode yang tidak merosot, meminta 10.`, r`$n\ge4t+1=9$ for $t=2$. The reason: a code that corrects $t$ errors at unknown places also restores $2t$ lost qubits. If $n\le4t$, the qubits could be divided into two groups of at most $2t$ each. Each group could restore the content by itself, so we would have two copies. That is forbidden.

The Hamming bound, for codes that are not degenerate, asks for 10.`], 0),
    part([r`Kita ingin menyimpan **2** qubit logis dan memperbaiki satu galat sembarang, dengan kode yang tidak merosot. Paling sedikit berapa qubit fisik menurut batas Hamming?`, r`We want to store **2** logical qubits and correct one arbitrary error, with a code that is not degenerate. At least how many physical qubits does the Hamming bound demand?`], '', 7, [r`Setiap galat, dan juga "tidak ada galat", memerlukan ruang sendiri yang berdimensi $2^k$. Ada $1+3n$ kemungkinan. Untuk $k=2$:

$n=6$ memberi $4\cdot19=76>64$, jadi tidak muat. $n=7$ memberi $4\cdot22=88\le128$, jadi muat.

Batas ini perlu, tetapi belum tentu cukup. Kode terkecil yang sungguh ada memerlukan 8 qubit.`, r`Every error, and also "no error", needs its own space of dimension $2^k$. There are $1+3n$ possibilities. For $k=2$:

$n=6$ gives $4\cdot19=76>64$, so they do not fit. $n=7$ gives $4\cdot22=88\le128$, so they fit.

This bound is necessary, but not always sufficient. The smallest code that really exists needs 8 qubits.`], 0),
    part([r`Kode empat qubit untuk peredaman berada di $|0_L\rangle$. Berapa peluang bahwa **dua** qubit atau lebih jatuh, sehingga kodenya gagal?`, r`The four-qubit code for damping is in $|0_L\rangle$. What is the probability that **two** or more qubits fall, so that the code fails?`], '', twoOf4, [r`Bagian $|0000\rangle$ tidak bisa jatuh. Bagian $|1111\rangle$, yang berpeluang $\frac12$, punya empat qubit yang masing-masing jatuh dengan peluang 0.05. Jadi

$$\frac12\left[1-0.95^4-4\cdot0.05\cdot0.95^3\right]=${f(twoOf4)}$$

Satu qubit tanpa kode di $|1\rangle$ jatuh dengan peluang 0.05.`, r`The part $|0000\rangle$ cannot fall. The part $|1111\rangle$, with the probability $\frac12$, has four qubits that each fall with the probability 0.05. So

$$\frac12\left[1-0.95^4-4\cdot0.05\cdot0.95^3\right]=${f(twoOf4)}$$

One qubit without a code in $|1\rangle$ falls with the probability 0.05.`]),
    part([r`Syarat Knill dan Laflamme meminta bahwa setiap galat punya peluang yang **sama** untuk $|0_L\rangle$ dan $|1_L\rangle$. Periksa "galat" yang berupa tidak ada qubit yang jatuh. Berapa selisih kedua peluangnya?`, r`The condition of Knill and Laflamme asks that every error has the **same** probability for $|0_L\rangle$ and $|1_L\rangle$. Check the "error" in which no qubit falls. By how much do the two probabilities differ?`], '', 0.0975 ** 2 / 2, [r`**Untuk $|0_L\rangle$:** $\frac12\cdot1+\frac12(1-\gamma)^4$. **Untuk $|1_L\rangle$** kedua bagiannya punya dua qubit di $|1\rangle$, jadi $(1-\gamma)^2$. Selisihnya

$$\frac{1+(1-\gamma)^4}2-(1-\gamma)^2=\frac{\left(1-(1-\gamma)^2\right)^2}2=\frac{0.0975^2}2=${f(0.0975 ** 2 / 2)}$$

Itu sekitar $2\gamma^2$. Jadi syaratnya hanya dipenuhi sampai orde pertama di dalam $\gamma$. Itu cukup, karena kode ini juga hanya menjanjikan perbaikan sampai orde pertama.`, r`**For $|0_L\rangle$:** $\frac12\cdot1+\frac12(1-\gamma)^4$. **For $|1_L\rangle$** both parts have two qubits in $|1\rangle$, so $(1-\gamma)^2$. The difference is

$$\frac{1+(1-\gamma)^4}2-(1-\gamma)^2=\frac{\left(1-(1-\gamma)^2\right)^2}2=\frac{0.0975^2}2=${f(0.0975 ** 2 / 2)}$$

This is about $2\gamma^2$. So the condition is satisfied only to first order in $\gamma$. That is enough, because this code only promises correction to first order as well.`])),

  exam('qc-x-stabil', 'qc-stabil', 40, ['Galat yang lolos pemeriksaan', 'Errors that slip through'],
    [r`Kode $[[4,2,2]]$ menyimpan 2 qubit logis di 4 qubit fisik, dan hanya punya dua pemeriksa: $XXXX$ dan $ZZZZ$. Jaraknya 2, jadi ia tidak bisa memperbaiki galat. Ia hanya bisa **mendeteksi**: kalau salah satu pemeriksanya memberi $-1$, percobaan itu dibuang.

**Galatnya.** Setiap qubit terkena $X$, $Y$, atau $Z$ dengan peluang $\frac p3$ masing-masing, dan tidak terkena apa-apa dengan peluang $1-p$. Di sini $p=2\%$, dan keempat qubit saling bebas. Jadi ada $4^4=256$ pola galat, termasuk pola "tidak ada galat".

**Kapan sebuah galat lolos.** Pola yang komut dengan kedua pemeriksanya tidak ketahuan. Di antara yang lolos, pola yang sama dengan hasil kali pemeriksa ($1111$, $XXXX$, $YYYY$, $ZZZZ$) tidak berbahaya. Yang lain merusak isi kode.

Bagian (e) membandingkan dengan kode lima qubit, dan bagian (f) membahas kode torus.`,
      r`The code $[[4,2,2]]$ stores 2 logical qubits in 4 physical qubits, and has only two checks: $XXXX$ and $ZZZZ$. Its distance is 2, so it cannot correct errors. It can only **detect** them: if one of the checks gives $-1$, that run is discarded.

**The errors.** Every qubit is hit by $X$, $Y$ or $Z$ with the probability $\frac p3$ each, and by nothing with the probability $1-p$. Here $p=2\%$, and the four qubits are independent. So there are $4^4=256$ error patterns, including the pattern "no error".

**When an error passes.** A pattern that commutes with both checks is not noticed. Among those that pass, patterns equal to a product of checks ($1111$, $XXXX$, $YYYY$, $ZZZZ$) do no harm. The others damage the content of the code.

Part (e) compares with the five-qubit code, and part (f) treats the toric code.`], {},
    [r`Sebuah pola komut dengan $ZZZZ$ kalau jumlah huruf $X$ dan $Y$ di dalamnya genap. Ia komut dengan $XXXX$ kalau jumlah huruf $Z$ dan $Y$ genap.`, r`A pattern commutes with $ZZZZ$ if the number of letters $X$ and $Y$ in it is even. It commutes with $XXXX$ if the number of letters $Z$ and $Y$ is even.`],
    part([r`Berapa dari 256 pola itu yang lolos kedua pemeriksaan?`, r`How many of the 256 patterns pass both checks?`], '', 64, [r`Setiap syarat genap dipenuhi oleh tepat setengah dari semua pola, dan kedua syaratnya saling bebas. Jadi $\frac{256}4=64$. Itu sesuai dengan rumus umum $2^{n+k}=2^{4+2}$.`, r`Each parity condition is satisfied by exactly half of all patterns, and the two conditions are independent. So $\frac{256}4=64$. This agrees with the general formula $2^{n+k}=2^{4+2}$.`], 0),
    part([r`Berapa pola dengan galat di tepat **dua** qubit yang lolos?`, r`How many patterns with errors on exactly **two** qubits pass?`], '', 18, [r`Supaya kedua jumlahnya genap, kedua hurufnya harus sama: $XX$, $YY$, atau $ZZ$. Ada $\binom42=6$ pasangan qubit, jadi $6\cdot3=18$ dari 54 pola. Semuanya merusak isi kode, karena tidak satu pun hasil kali pemeriksa.`, r`For both numbers to be even the two letters must be equal: $XX$, $YY$ or $ZZ$. There are $\binom42=6$ pairs of qubits, so $6\cdot3=18$ of 54 patterns. All of them damage the content, because none is a product of checks.`], 0),
    part([r`Berapa **persen** percobaan yang dibuang?`, r`What **percentage** of the runs is discarded?`], '%', 100 * (1 - quiet - harm), [r`Ke-64 pola yang lolos terbagi menurut jumlah qubit yang terkena: 1 pola dengan 0, 18 pola dengan 2, 24 pola dengan 3, dan 21 pola dengan 4. Dengan $q=\frac p3$ peluang lolosnya

$$(1-p)^4+18q^2(1-p)^2+24q^3(1-p)+21q^4=${f(quiet + harm, 5)}$$

Jadi ${f(100 * (1 - quiet - harm))}% dibuang.`, r`The 64 patterns that pass are divided by the number of qubits hit: 1 pattern with 0, 18 with 2, 24 with 3, and 21 with 4. With $q=\frac p3$ the probability of passing is

$$(1-p)^4+18q^2(1-p)^2+24q^3(1-p)+21q^4=${f(quiet + harm, 5)}$$

So ${f(100 * (1 - quiet - harm))}% are discarded.`]),
    part([r`Di antara percobaan yang **tidak** dibuang, berapa **persen** yang isinya rusak?`, r`Among the runs that are **not** discarded, what **percentage** has damaged content?`], '%', (100 * harm) / (quiet + harm), [r`Yang tidak berbahaya adalah pola tanpa galat dan ketiga pola $XXXX$, $YYYY$, $ZZZZ$. Yang merusak sisanya: 18, 24, dan $21-3=18$ pola. Jadi

$$\frac{18q^2(1-p)^2+24q^3(1-p)+18q^4}{${f(quiet + harm, 4)}}=${f((100 * harm) / (quiet + harm))}\%$$

Dua qubit tanpa kode rusak dengan peluang $1-0.98^2=3.96\%$. Jadi membuang sekitar 8% percobaan membuat sisanya puluhan kali lebih bersih.`, r`Harmless are the pattern without errors and the three patterns $XXXX$, $YYYY$, $ZZZZ$. The rest does damage: 18, 24 and $21-3=18$ patterns. So

$$\frac{18q^2(1-p)^2+24q^3(1-p)+18q^4}{${f(quiet + harm, 4)}}=${f((100 * harm) / (quiet + harm))}\%$$

Two qubits without a code are damaged with the probability $1-0.98^2=3.96\%$. So discarding about 8% of the runs makes the rest dozens of times cleaner.`]),
    part([r`Kode lima qubit, $[[5,1,3]]$, bisa memperbaiki satu galat sembarang. Dengan galat yang sama, $p=2\%$ pada setiap qubit, berapa **persen** peluang isinya rusak setelah koreksi?`, r`The five-qubit code, $[[5,1,3]]$, can correct one arbitrary error. With the same errors, $p=2\%$ on each qubit, what is the probability in **percent** that its content is damaged after the correction?`], '%', 100 * blockFails('five', 0.02), [r`Ke-15 sindromnya semua dipakai oleh galat tunggal. Jadi setiap pola dengan dua galat dikira galat tunggal, dan diperbaiki dengan salah. Banyaknya $\binom52\cdot9=90$, dan semuanya merusak.

Untuk pola dengan 3, 4, dan 5 galat yang merusak ada 210, 270, dan 198. Bilangan ini didapat dengan memeriksa semua $4^5=1024$ pola. Jadi

$$90q^2(1-p)^3+210q^3(1-p)^2+270q^4(1-p)+198q^5=${f(100 * blockFails('five', 0.02))}\%$$

Suku pertama hampir menentukan seluruhnya, dan besarnya kira-kira $10p^2$.`, r`All 15 syndromes are taken by single errors. So every pattern with two errors is mistaken for a single error, and repaired wrongly. There are $\binom52\cdot9=90$ of them, and all do damage.

Among patterns with 3, 4 and 5 errors, 210, 270 and 198 do damage. These numbers are found by checking all $4^5=1024$ patterns. So

$$90q^2(1-p)^3+210q^3(1-p)^2+270q^4(1-p)+198q^5=${f(100 * blockFails('five', 0.02))}\%$$

The first term gives almost everything, and it is about $10p^2$.`]),
    part([r`**Kode torus** dengan $L=4$ punya satu qubit di setiap sisi sebuah kisi $4\times4$ yang tepi-tepinya disambung. Ada satu pemeriksa $X$ untuk setiap titik, dan satu pemeriksa $Z$ untuk setiap petak. Berapa pemeriksa yang saling bebas?`, r`The **toric code** with $L=4$ has one qubit on every edge of a $4\times4$ grid whose borders are joined. There is one $X$ check for every vertex, and one $Z$ check for every face. How many of the checks are independent?`], '', 30, [r`Ada 16 titik dan 16 petak, jadi 32 pemeriksa. Setiap sisi menyentuh tepat dua titik, jadi di hasil kali semua pemeriksa titik setiap $X$ muncul dua kali, dan hasilnya $1$. Begitu juga untuk semua petak. Jadi satu pemeriksa dari setiap jenis bisa dihitung dari yang lain, dan yang bebas $32-2=30$.

Jumlah qubitnya $2\cdot4^2=32$, jadi kode ini menyimpan $32-30=2$ qubit logis.`, r`There are 16 vertices and 16 faces, so 32 checks. Every edge touches exactly two vertices, so in the product of all vertex checks every $X$ appears twice, and the result is $1$. The same holds for all faces. So one check of each kind can be calculated from the others, and $32-2=30$ are independent.

The number of qubits is $2\cdot4^2=32$, so this code stores $32-30=2$ logical qubits.`], 0)),

  exam('qc-x-toleran', 'qc-toleran', 35, ['Merancang mesin yang tahan galat', 'Designing a fault-tolerant machine'],
    [r`Kamu merancang komputer kuantum yang setiap gerbang fisiknya gagal dengan peluang $p$. Ada dua cara untuk menurunkan galat gerbang **logis**.

**Kode yang dibungkus.** Satu gerbang logis dikerjakan oleh sebuah rangkaian dengan $L$ tempat yang bisa gagal. Hasilnya hanya salah kalau paling sedikit dua tempat gagal, jadi galatnya paling besar $\binom L2p^2$. Ambangnya $p_{th}=1/\binom L2$. Kalau kode itu dibungkus di dalam dirinya sendiri sampai $k$ tingkat, galatnya

$$p_k=p_{th}\left(\frac p{p_{th}}\right)^{2^k}$$

dan satu qubit logis memerlukan $7^k$ qubit fisik.

**Kode permukaan.** Untuk jarak $d$ yang ganjil galat logis setiap gerbang kira-kira $p_L=0.1\left(\frac p{0.01}\right)^{(d+1)/2}$, dan satu qubit logis memerlukan $2d^2-1$ qubit fisik.

**Keadaan ajaib** diperlukan untuk gerbang $T$. Penyulingan mengubah 15 keadaan dengan galat $p$ menjadi satu keadaan dengan galat $35p^3$.`,
      r`You design a quantum computer whose physical gates each fail with the probability $p$. There are two ways to lower the error of the **logical** gates.

**Nested codes.** One logical gate is done by a circuit with $L$ places that can fail. The result is wrong only if at least two places fail, so the error is at most $\binom L2p^2$. The threshold is $p_{th}=1/\binom L2$. If the code is nested in itself up to $k$ levels, the error is

$$p_k=p_{th}\left(\frac p{p_{th}}\right)^{2^k}$$

and one logical qubit needs $7^k$ physical qubits.

**The surface code.** For an odd distance $d$ the logical error of each gate is about $p_L=0.1\left(\frac p{0.01}\right)^{(d+1)/2}$, and one logical qubit needs $2d^2-1$ physical qubits.

**Magic states** are needed for the gate $T$. Distillation turns 15 states with the error $p$ into one state with the error $35p^3$.`], {},
    [r`Untuk (c), ambil logaritma dan ingat bahwa $\frac{d+1}2$ harus bilangan bulat. Untuk (f), mayoritas dari 5 bacaan salah kalau 3, 4, atau 5 di antaranya salah.`, r`For (c), take logarithms and remember that $\frac{d+1}2$ must be a whole number. For (f), the majority of 5 readings is wrong if 3, 4 or 5 of them are wrong.`],
    part([r`Rangkaian untuk satu gerbang logis punya $L=60$ tempat yang bisa gagal. Berapa ambangnya, dalam **persen**?`, r`The circuit for one logical gate has $L=60$ places that can fail. What is the threshold, in **percent**?`], '%', 100 * pth, [r`$\binom{60}2=\frac{60\cdot59}2=1770$, jadi $p_{th}=\frac1{1770}=${f(100 * pth)}\%$.`, r`$\binom{60}2=\frac{60\cdot59}2=1770$, so $p_{th}=\frac1{1770}=${f(100 * pth)}\%$.`]),
    part([r`Gerbang fisiknya gagal dengan $p=10^{-4}$. Berapa tingkat pembungkusan yang diperlukan supaya galat logisnya di bawah $10^{-12}$?`, r`The physical gates fail with $p=10^{-4}$. How many levels of nesting are needed for a logical error below $10^{-12}$?`], '', 4, [r`$\frac p{p_{th}}=10^{-4}\cdot1770=0.177$. Dengan rumusnya:

$k=3$ memberi ${`$${pw(pth * (1e-4 / pth) ** 8)}$`}, belum cukup. $k=4$ memberi ${`$${pw(pth * (1e-4 / pth) ** 16)}$`}.

Jadi diperlukan 4 tingkat, dan $7^4=2401$ qubit fisik untuk setiap qubit logis.`, r`$\frac p{p_{th}}=10^{-4}\cdot1770=0.177$. With the formula:

$k=3$ gives ${`$${pw(pth * (1e-4 / pth) ** 8)}$`}, not enough. $k=4$ gives ${`$${pw(pth * (1e-4 / pth) ** 16)}$`}.

So 4 levels are needed, and $7^4=2401$ physical qubits for each logical qubit.`], 0),
    part([r`Sekarang dipakai kode permukaan, dengan $p=5\times10^{-4}$. Berapa jarak ganjil $d$ yang terkecil supaya $p_L\le10^{-10}$?`, r`Now the surface code is used, with $p=5\times10^{-4}$. What is the smallest odd distance $d$ for $p_L\le10^{-10}$?`], '', 13, [r`$\frac p{0.01}=0.05$. Syaratnya $0.05^{(d+1)/2}\le10^{-9}$, jadi

$$\frac{d+1}2\ge\frac9{\log_{10}20}=6.92$$

Bilangan bulat terkecil adalah 7, jadi $d=13$. Setiap qubit logis memerlukan $2\cdot13^2-1=337$ qubit fisik.`, r`$\frac p{0.01}=0.05$. The condition is $0.05^{(d+1)/2}\le10^{-9}$, so

$$\frac{d+1}2\ge\frac9{\log_{10}20}=6.92$$

The smallest whole number is 7, so $d=13$. Every logical qubit needs $2\cdot13^2-1=337$ physical qubits.`], 0),
    part([r`Pada kode permukaan satu gerbang logis berlangsung selama $d$ putaran pembacaan sindrom, dan satu putaran memakan 1 µs. Dengan $d$ dari (c), berapa **menit** untuk $10^8$ gerbang logis yang berurutan?`, r`In the surface code one logical gate lasts for $d$ rounds of reading the syndrome, and one round takes 1 µs. With the $d$ of (c), how many **minutes** do $10^8$ logical gates in a row take?`], '', 1300 / 60, [r`Satu gerbang memakan 13 µs. $10^8\cdot13$ µs $=1300$ s $=${f(1300 / 60)}$ menit.`, r`One gate takes 13 µs. $10^8\cdot13$ µs $=1300$ s $=${f(1300 / 60)}$ minutes.`]),
    part([r`Keadaan ajaib yang mentah punya galat 0.5%. Berapa keadaan mentah yang terpakai untuk satu keadaan dengan galat di bawah $10^{-15}$? Anggap tidak ada penyulingan yang gagal.`, r`Raw magic states have an error of 0.5%. How many raw states are used for one state with an error below $10^{-15}$? Assume that no distillation fails.`], '', 3375, [r`Putaran pertama memberi $35\cdot(5\times10^{-3})^3=4.4\times10^{-6}$. Yang kedua $35\cdot(4.4\times10^{-6})^3=2.9\times10^{-15}$, belum cukup. Yang ketiga $9\times10^{-43}$.

Jadi diperlukan tiga putaran, dan $15^3=3375$ keadaan mentah. Dua putaran, dengan 225 keadaan, hampir cukup. Dalam kasus seperti ini orang menggabungkan beberapa cara penyulingan yang berbeda.`, r`The first round gives $35\cdot(5\times10^{-3})^3=4.4\times10^{-6}$. The second gives $35\cdot(4.4\times10^{-6})^3=2.9\times10^{-15}$, not enough. The third gives $9\times10^{-43}$.

So three rounds are needed, and $15^3=3375$ raw states. Two rounds, with 225 states, are almost enough. In cases like this people combine different methods of distillation.`], 0),
    part([r`Sebuah bit sindrom terbaca salah dengan peluang 2%. Bit itu dibaca 5 kali, dan kita memakai suara terbanyak. Berapa peluang suara terbanyaknya salah?`, r`A syndrome bit is misread with the probability 2%. This bit is read 5 times, and we use the majority. What is the probability that the majority is wrong?`], '', majority, [r`Jumlahkan peluang untuk 3, 4, dan 5 bacaan yang salah:

$$10\cdot0.02^3\cdot0.98^2+5\cdot0.02^4\cdot0.98+0.02^5=${pw(majority)}$$`, r`Add the probabilities of 3, 4 and 5 wrong readings:

$$10\cdot0.02^3\cdot0.98^2+5\cdot0.02^4\cdot0.98+0.02^5=${pw(majority)}$$`])),

  exam('qc-x-kunci', 'qc-kunci', 35, ['Dari seratus juta foton ke satu kunci', 'From a hundred million photons to one key'],
    [r`Alice dan Bob membuat kunci rahasia dengan protokol **BB84**. Alice mengirim foton yang masing-masing membawa satu bit acak, di basis $Z$ atau $X$ yang juga dipilih acak. Bob mengukur setiap foton di basis yang ia pilih acak.

**Datanya.** Alice mengirim $10^8$ foton tunggal. Hanya 10% yang sampai dan terdeteksi. Setelah itu keduanya mengumumkan basisnya, dan menyimpan bit yang basisnya sama, yaitu setengahnya. Dari bit yang disimpan, 10% dibuka untuk menaksir bagian yang salah. Hasilnya $Q=3\%$ di kedua basis. Bit yang sudah dibuka tidak dipakai lagi.

**Yang harus dikurangi.** Untuk mengoreksi galatnya Alice mengumumkan sejumlah bit. Batas Shannon untuk itu $h(Q)$ per bit, dengan $h(x)=-x\log_2x-(1-x)\log_2(1-x)$. Cara yang dipakai di sini memerlukan 15% lebih banyak, jadi $1.15\,h(Q)$. Lalu pemerasan kunci membuang $h(Q)$ bit lagi, yaitu yang paling banyak diketahui oleh penyadap, Eve.`,
      r`Alice and Bob make a secret key with the **BB84** protocol. Alice sends photons that each carry one random bit, in the $Z$ or $X$ basis, also chosen at random. Bob measures every photon in a basis that he chooses at random.

**The data.** Alice sends $10^8$ single photons. Only 10% arrive and are detected. After that both announce their bases, and keep the bits with equal bases, which is half of them. Of the bits kept, 10% are revealed to estimate the fraction that is wrong. The result is $Q=3\%$ in both bases. Bits that were revealed are not used any more.

**What must be subtracted.** To correct the errors Alice announces a number of bits. Shannon's limit for this is $h(Q)$ per bit, with $h(x)=-x\log_2x-(1-x)\log_2(1-x)$. The method used here needs 15% more, so $1.15\,h(Q)$. Then privacy amplification discards another $h(Q)$ bits, the most that the eavesdropper, Eve, can know.`], {},
    [r`$h(0.03)=0.1944$. Untuk (e), taksiran dari $n$ bit punya simpangan baku $\sqrt{\frac{Q(1-Q)}n}$. Untuk (f), kelebihan tebakan Eve untuk XOR dari $k$ bit adalah $b^k$, kalau setiap bit ditebak benar dengan peluang $\frac{1+b}2$.`, r`$h(0.03)=0.1944$. For (e), an estimate from $n$ bits has the standard deviation $\sqrt{\frac{Q(1-Q)}n}$. For (f), Eve's advantage in guessing the XOR of $k$ bits is $b^k$, if every bit is guessed correctly with the probability $\frac{1+b}2$.`],
    part([r`Kalau koreksi galatnya sempurna (tepat di batas Shannon), berapa bit kunci yang didapat dari setiap bit yang disimpan?`, r`If the error correction were perfect (exactly at Shannon's limit), how many key bits would each kept bit give?`], '', bb84(0.03), [r`Koreksi dan pemerasan masing-masing mengambil $h(Q)$, jadi yang tersisa $1-2h(0.03)=1-2\cdot0.1944=${f(bb84(0.03), 4)}$.`, r`Correction and amplification each take $h(Q)$, so what is left is $1-2h(0.03)=1-2\cdot0.1944=${f(bb84(0.03), 4)}$.`]),
    part([r`Dengan koreksi galat yang sebenarnya, berapa panjang kuncinya (dalam **juta bit**)?`, r`With the actual error correction, how long is the key (in **millions of bits**)?`], '', key / 1e6, [r`**Bit yang tersedia.** $10^8\cdot0.1\cdot0.5\cdot0.9=4.5\times10^6$. Faktor terakhir membuang 10% yang dibuka.

**Yang tersisa per bit.** $1-1.15\,h(0.03)-h(0.03)=1-2.15\cdot0.1944=${f(1 - 2.15 * h2(0.03), 4)}$.

**Kuncinya.** $4.5\times10^6\cdot${f(1 - 2.15 * h2(0.03), 4)}=${f(key / 1e6)}\times10^6$ bit.`, r`**Bits available.** $10^8\cdot0.1\cdot0.5\cdot0.9=4.5\times10^6$. The last factor removes the 10% that were revealed.

**What is left per bit.** $1-1.15\,h(0.03)-h(0.03)=1-2.15\cdot0.1944=${f(1 - 2.15 * h2(0.03), 4)}$.

**The key.** $4.5\times10^6\cdot${f(1 - 2.15 * h2(0.03), 4)}=${f(key / 1e6)}\times10^6$ bits.`]),
    part([r`Misalkan semua galat itu berasal dari Eve. Ia menahan sebagian foton, mengukurnya di basis $Z$ atau $X$ yang dipilih acak, dan mengirim foton baru yang sesuai dengan hasilnya. Berapa **persen** foton yang ia tahan?`, r`Suppose that all these errors come from Eve. She stops some of the photons, measures them in the $Z$ or $X$ basis chosen at random, and sends a new photon that matches her result. What **percentage** of the photons does she stop?`], '%', 12, [r`Dengan peluang $\frac12$ Eve memilih basis yang salah. Lalu foton barunya memberi Bob hasil yang acak, dan setengahnya salah. Jadi setiap foton yang ditahan salah dengan peluang $\frac14$.

Dari $\frac14x=3\%$ didapat $x=12\%$.`, r`With the probability $\frac12$ Eve chooses the wrong basis. Then her new photon gives Bob a random result, and half of these are wrong. So every photon she stops is wrong with the probability $\frac14$.

From $\frac14x=3\%$ we get $x=12\%$.`]),
    part([r`**Protokol enam keadaan** memakai tiga basis, dan mengukur bahwa $X$, $Y$, dan $Z$ masing-masing terjadi dengan peluang $\frac Q2$. Laju kuncinya, dengan koreksi galat yang sempurna, adalah 1 dikurangi entropi dari sebaran $\left(1-\frac{3Q}2,\frac Q2,\frac Q2,\frac Q2\right)$. Berapa untuk $Q=3\%$?`, r`The **six-state protocol** uses three bases, and measures that $X$, $Y$ and $Z$ each occur with the probability $\frac Q2$. Its key rate, with perfect error correction, is 1 minus the entropy of the distribution $\left(1-\frac{3Q}2,\frac Q2,\frac Q2,\frac Q2\right)$. What is it for $Q=3\%$?`], '', sixState(0.03), [r`Sebarannya $(0.955,0.015,0.015,0.015)$, dengan entropi

$$-0.955\log_20.955-3\cdot0.015\log_20.015=${f(1 - sixState(0.03), 4)}$$

Jadi lajunya ${f(sixState(0.03), 4)}. Itu lebih tinggi dari (a), karena basis ketiga menunjukkan seberapa sering galat bit dan galat fase terjadi bersama. BB84 harus menganggap yang terburuk.`, r`The distribution is $(0.955,0.015,0.015,0.015)$, with the entropy

$$-0.955\log_20.955-3\cdot0.015\log_20.015=${f(1 - sixState(0.03), 4)}$$

So the rate is ${f(sixState(0.03), 4)}. This is higher than in (a), because the third basis shows how often bit errors and phase errors occur together. BB84 must assume the worst.`]),
    part([r`Berapa bit yang harus dibuka supaya simpangan baku dari taksiran $Q$ hanya 0.1%?`, r`How many bits must be revealed for the standard deviation of the estimate of $Q$ to be only 0.1%?`], '', 29100, [r`Dari $\sqrt{\frac{Q(1-Q)}n}=0.001$ didapat

$$n=\frac{0.03\cdot0.97}{0.001^2}=29\,100$$

Di sini dibuka 500 000 bit, jadi simpangan bakunya hanya 0.024%.`, r`From $\sqrt{\frac{Q(1-Q)}n}=0.001$ we get

$$n=\frac{0.03\cdot0.97}{0.001^2}=29\,100$$

Here 500 000 bits are revealed, so the standard deviation is only 0.024%.`]),
    part([r`Sebuah cara pemerasan yang sederhana membuat setiap bit kunci sebagai XOR dari $k$ bit. Eve menebak setiap bit benar dengan peluang $\frac{1+0.2}2=0.6$, saling bebas. Berapa $k$ terkecil supaya kelebihannya, $b^k$, di bawah $10^{-9}$?`, r`A simple method of amplification makes every key bit as the XOR of $k$ bits. Eve guesses every bit correctly with the probability $\frac{1+0.2}2=0.6$, independently. What is the smallest $k$ for which her advantage, $b^k$, is below $10^{-9}$?`], '', 13, [r`$0.2^k<10^{-9}$ berarti

$$k>\frac{9\ln10}{\ln5}=${f((9 * log(10)) / log(5), 4)}$$

jadi 13 bit.`, r`$0.2^k<10^{-9}$ means

$$k>\frac{9\ln10}{\ln5}=${f((9 * log(10)) / log(5), 4)}$$

so 13 bits.`], 0)),
];
