// Quantum computing, lessons 1 to 4: reversible computing, registers, universal gates, oracles.
import { lesson } from '../notation.js';

export const QC_BASE = [
lesson('qc-klasik', 'qc-dasar', 'Komputasi yang bisa diputar balik ¦ Computing that can be undone', 'Gerbang kuantum harus bisa dibalik, sedangkan AND nggak bisa. Ternyata itu cuma soal sedikit memori tambahan. ¦ Quantum gates must be reversible, and AND is not. It turns out to cost only a little extra memory.', String.raw`
. Sebelum mencari yang bisa dilakukan komputer kuantum lebih cepat, kita pastikan dulu ia bisa melakukan semua yang bisa dilakukan komputer biasa. Itu nggak jelas dari awal: evolusi kuantum selalu bisa dibalik, sedangkan $0=x\wedge y$ nggak menceritakan isi $x$ dan $y$. ¦ Before asking what a quantum computer does faster, we should make sure it can do everything an ordinary one can. That is not obvious: quantum evolution can always be undone, while $0=x\wedge y$ does not tell you what $x$ and $y$ were.
# Rangkaian biasa dan ongkosnya ¦ Ordinary circuits and what they cost
. Setiap fungsi $f:\{0,1\}^n\to\{0,1\}$ bisa disusun dari NAND ([ingat materi chip](#/chips/lessons/kombinasional)). **Ongkos** sebuah fungsi adalah jumlah gerbang paling sedikit. Fungsi yang kita pakai sehari-hari murah: menjumlahkan dua bilangan $n$ bit butuh sekitar $9n$ NAND. Tapi yang murah itu langka. ¦ Every function $f:\{0,1\}^n\to\{0,1\}$ can be built from NANDs ([recall the chip lessons](#/chips/lessons/kombinasional)). The **cost** of a function is the smallest number of gates. The functions we use every day are cheap: adding two $n$-bit numbers takes about $9n$ NANDs. But cheap ones are rare.
{! (Shannon) Hampir semua fungsi $n$ bit butuh sekitar $\frac{2^n}{2n}$ gerbang atau lebih. Untuk $n=30$: lebih dari 17 juta gerbang untuk satu bit keluaran. ¦ (Shannon) Almost every function of $n$ bits needs about $\frac{2^n}{2n}$ gates or more. For $n=30$: over 17 million gates for a single output bit.
. **Asumsi:** gerbangnya NAND dua masukan. Gerbang dua masukan lain cuma mengubah angka kecil di depan. ¦ **Assumption:** two-input NAND gates. Other two-input gates change only a small factor.
. Kita hitung saja. Rangkaian dengan $T$ gerbang ditentukan oleh asal kedua masukan tiap gerbang: paling banyak $n+T+2$ pilihan (masukan, keluaran gerbang lain, 0, 1). Jadi ada paling banyak $(n+T+2)^{2T}$ rangkaian. ¦ We simply count. A circuit with $T$ gates is fixed by where the two inputs of every gate come from: at most $n+T+2$ choices (inputs, outputs of other gates, 0, 1). So there are at most $(n+T+2)^{2T}$ circuits.
. Fungsi ada $2^{2^n}$. Supaya separuhnya saja tercapai: $2T\log_2(n+T+2)\ge2^n-1$. Kalau $T=\frac{2^n}{2n}$, maka $n+T+2\le2^n$ untuk $n\ge3$, jadi ruas kiri paling besar $2T\cdot n=2^n$. Di bawah nilai $T$ itu, yang tercapai segera tinggal sebagian kecil. $\blacksquare$ ¦ There are $2^{2^n}$ functions. To reach even half of them: $2T\log_2(n+T+2)\ge2^n-1$. If $T=\frac{2^n}{2n}$ then $n+T+2\le2^n$ for $n\ge3$, so the left side is at most $2T\cdot n=2^n$. Below that $T$, the share that is reached quickly becomes tiny. $\blacksquare$
. **Batas berlakunya:** buktinya nggak menunjuk satu pun fungsi yang mahal. Sampai sekarang nggak ada yang bisa membuktikan satu fungsi wajar tertentu butuh lebih dari beberapa kali $n$ gerbang. ¦ **Where it stops:** the proof does not point at a single expensive function. To this day nobody can prove that some particular natural function needs more than a few times $n$ gates.
}
# Gerbang yang bisa dibalik ¦ Gates that can be undone
. Tiga gerbang: NOT ($x\to\bar x$), CNOT ($x,y\to x,y\oplus x$), dan **Toffoli** ($x,y,z\to x,y,z\oplus xy$). Masing-masing kebalikannya sendiri. Dengan $z=0$, Toffoli menghitung AND tanpa membuang masukannya. ¦ Three gates: NOT ($x\to\bar x$), CNOT ($x,y\to x,y\oplus x$) and **Toffoli** ($x,y,z\to x,y,z\oplus xy$). Each is its own inverse. With $z=0$, Toffoli computes AND without throwing the inputs away.
{! (Bennett) Kalau $f$ dihitung oleh $T$ gerbang NAND, ada rangkaian terbalikkan dengan $2T$ Toffoli, $m$ CNOT ($m$ = jumlah bit keluaran), dan sejumlah NOT yang mengerjakan $(x,y,0)\to(x,y\oplus f(x),0)$: memori bantunya kembali **nol**. ¦ (Bennett) If $f$ takes $T$ NAND gates, there is a reversible circuit with $2T$ Toffolis, $m$ CNOTs ($m$ = number of output bits) and some NOTs that does $(x,y,0)\to(x,y\oplus f(x),0)$: the helper memory comes back as **zero**.
. **Asumsi:** tersedia $T$ bit bantu yang mulai di 0. ¦ **Assumption:** $T$ helper bits are available, starting at 0.
. **Maju.** Ganti NAND ke-$j$ dengan Toffoli yang menulis ke bit bantu ke-$j$, lalu NOT di sana: $0\to1\oplus uv$. Setelah $T$ langkah, semua nilai antara $g_1,\ldots,g_T$ ada di memori bantu, dan $f(x)$ termasuk di dalamnya. ¦ **Forward.** Replace NAND number $j$ by a Toffoli that writes into helper bit $j$, then a NOT there: $0\to1\oplus uv$. After $T$ steps all intermediate values $g_1,\ldots,g_T$ sit in the helpers, $f(x)$ among them.
. **Salin.** $m$ CNOT menambahkan $f(x)$ ke $y$. ¦ **Copy.** $m$ CNOTs add $f(x)$ to $y$.
. **Mundur.** Jalankan bagian pertama dari belakang. Karena $x$ dan bit bantunya nggak disentuh oleh salinan itu, semuanya kembali ke 0. $\blacksquare$ ¦ **Backward.** Run the first part in reverse. The copying touched neither $x$ nor the helpers, so everything returns to 0. $\blacksquare$
. Kenapa harus bersih? Di komputer kuantum, sampah $g(x)$ yang tertinggal **terbelit** dengan $x$. Itu sama saja dengan lingkungan yang mengukur $x$, dan interferensinya hilang. ¦ Why does it have to be clean? In a quantum computer, garbage $g(x)$ left behind is **entangled** with $x$. That is as good as an environment measuring $x$, and the interference is gone.
. **Batas berlakunya:** memorinya sebanyak $T$. Bisa dihemat dengan menghapus dan menghitung ulang di tengah jalan, dengan bayaran waktu. ¦ **Where it stops:** the memory grows to $T$. It can be cut by erasing and recomputing along the way, at the price of time.
}
@ qc-d-bennett Hitung, salin, batalkan. Sampahnya hilang sebelum sempat merusak interferensi. ¦ Compute, copy, uncompute. The garbage is gone before it can spoil the interference.
{= Buat penjumlah penuh yang terbalikkan: dari $a,b,c$ hasilkan jumlah $s=a\oplus b\oplus c$ dan simpanan $d=ab\oplus(a\oplus b)c$. ¦ Build a reversible full adder: from $a,b,c$ make the sum $s=a\oplus b\oplus c$ and the carry $d=ab\oplus(a\oplus b)c$.
* Toffoli$(a,b\to d)$: $d=ab$. ¦ Toffoli$(a,b\to d)$ gives $d=ab$.
* CNOT$(a\to b)$: sekarang $b'=a\oplus b$. ¦ CNOT$(a\to b)$: now $b'=a\oplus b$.
* Toffoli$(b',c\to d)$: $d=ab\oplus(a\oplus b)c$ ✓ ¦ Toffoli$(b',c\to d)$ gives $d=ab\oplus(a\oplus b)c$ ✓
* CNOT$(b'\to c)$: $c'=s$ ✓, lalu CNOT$(a\to b')$ mengembalikan $b$. ¦ CNOT$(b'\to c)$: $c'=s$ ✓, then CNOT$(a\to b')$ restores $b$.
. Dua Toffoli dan tiga CNOT. Cek $a=b=1,c=0$: $d=1$, $s=0$ ✓. ¦ Two Toffolis and three CNOTs. Check $a=b=1,c=0$: $d=1$, $s=0$ ✓.
}
{= (Landauer) Menghapus satu bit membuang panas paling sedikit $k_BT\ln2$. Berapa itu di 300 K, dan seberapa jauh gerbang CMOS 0.1 fJ darinya? ¦ (Landauer) Erasing one bit releases at least $k_BT\ln2$ of heat. How much is that at 300 K, and how far from it is a CMOS gate at 0.1 fJ?
. $1.381\times10^{-23}\cdot300\cdot0.6931=2.87\times10^{-21}$ J. Gerbangnya memakai 35 ribu kali lipat. ¦ $1.381\times10^{-23}\cdot300\cdot0.6931=2.87\times10^{-21}$ J. The gate uses 35 thousand times as much.
. Alasannya: menghapus memetakan dua keadaan ke satu, jadi entropi memori turun $k_B\ln2$ dan lingkungan harus menampungnya. Perhitungan yang terbalikkan nggak menghapus apa-apa, jadi nggak terkena batas ini. ¦ The reason: erasing maps two states onto one, so the entropy of the memory falls by $k_B\ln2$ and the surroundings must take it. A reversible computation erases nothing, so this bound does not touch it.
}
# Kenapa harus tiga bit ¦ Why three bits are needed
{! NOT dan CNOT saja nggak bisa membuat AND, berapa pun banyaknya. Dan dari $n\ge4$ bit, NOT, CNOT, dan Toffoli cuma bisa membuat permutasi **genap**. ¦ NOT and CNOT alone cannot make an AND, however many you use. And on $n\ge4$ bits, NOT, CNOT and Toffoli can only make **even** permutations.
. **Asumsi:** bagian pertama boleh memakai bit bantu sebanyak apa pun; bagian kedua tanpa bit bantu. ¦ **Assumption:** the first part allows any number of helper bits; the second allows none.
. **Pertama.** NOT dan CNOT berbentuk $\mathbf x\to M\mathbf x\oplus\mathbf c$ dengan aritmetika mod 2. Susunan dua fungsi seperti itu berbentuk sama. Jadi tiap bit keluaran selalu $c\oplus x_i\oplus x_j\oplus\cdots$. Fungsi seperti itu, kalau bukan konstan, bernilai 1 di tepat **separuh** masukan. AND bernilai 1 di seperempatnya. ¦ **First.** NOT and CNOT have the form $\mathbf x\to M\mathbf x\oplus\mathbf c$ with arithmetic mod 2. Composing two such maps gives another. So every output bit is $c\oplus x_i\oplus x_j\oplus\cdots$. Such a function, unless constant, equals 1 on exactly **half** of the inputs. AND equals 1 on a quarter.
. **Kedua.** Toffoli menukar pasangan untaian: yang dua bitnya 1, lalu bit ketiganya 0 atau 1. Ada $2^{n-3}$ pasang, genap kalau $n\ge4$. CNOT menukar $2^{n-2}$ pasang, NOT $2^{n-1}$: genap juga. Hasil kali permutasi genap selalu genap. $\blacksquare$ ¦ **Second.** Toffoli swaps pairs of strings: two bits are 1, and the third is 0 or 1. That is $2^{n-3}$ pairs, an even number for $n\ge4$. CNOT swaps $2^{n-2}$ pairs and NOT $2^{n-1}$: even too. A product of even permutations is even. $\blacksquare$
. Jadi menukar tepat dua untaian (permutasi ganjil) butuh satu bit bantu. Dengan bit bantu itu, jumlah pasangannya berlipat dua dan hambatannya hilang. ¦ So swapping exactly two strings (an odd permutation) takes one helper bit. With it the number of pairs doubles and the obstacle is gone.
. **Batas berlakunya:** ini tentang gerbang **klasik**. Gerbang kuantum dua qubit cukup untuk segalanya, termasuk Toffoli. Itu isi materi ketiga. ¦ **Where it stops:** this is about **classical** gates. Quantum gates on two qubits are enough for everything, Toffoli included. That is lesson three.
}
# Tantangan ¦ Challenges
{ Gerbang Fredkin menukar $y$ dan $z$ kalau $x=1$. Buat AND, NOT, dan penyalin darinya. Lalu tunjukkan ia punya hukum kekekalan yang nggak dimiliki Toffoli. ¦ The Fredkin gate swaps $y$ and $z$ if $x=1$. Make AND, NOT and a copier out of it. Then show that it obeys a conservation law that Toffoli lacks.
. Keluaran ketiganya $z\oplus x(y\oplus z)$. Dengan $z=0$: $xy$ (AND). Dengan $y=0,z=1$: keluaran kedua $x$ dan ketiga $\bar x$, jadi salinan dan NOT sekaligus. ¦ Its third output is $z\oplus x(y\oplus z)$. With $z=0$: $xy$ (AND). With $y=0,z=1$: the second output is $x$ and the third $\bar x$, a copy and a NOT at once.
. Menukar nggak mengubah banyaknya angka 1. Toffoli mengubah $110\to111$. Karena itu Fredkin bisa dibuat dari bola biliar yang bertumbukan tanpa gesekan (angka 1 = ada bola), dan nggak satu pun rangkaian Fredkin bisa membuat 1 dari memori yang kosong. ¦ Swapping does not change the number of ones. Toffoli turns $110$ into $111$. That is why Fredkin gates can be made of billiard balls colliding without friction (a 1 is a ball), and why no Fredkin circuit can produce a 1 from empty memory.
}
{ Ada berapa gerbang terbalikkan dua bit? Buktikan **semuanya** bisa dibuat dari NOT dan CNOT, jadi nggak satu pun cukup untuk komputasi umum. ¦ How many reversible two-bit gates are there? Prove that **all** of them can be made from NOT and CNOT, so none suffices for general computing.
. Permutasi 4 untaian: $4!=24$. Peta $\mathbf x\to M\mathbf x\oplus\mathbf c$ dengan $M$ terbalikkan mod 2: kolom pertama 3 pilihan (nggak nol), kolom kedua 2 (bukan nol dan bukan kolom pertama), dan $\mathbf c$ 4 pilihan: $3\cdot2\cdot4=24$. ¦ Permutations of 4 strings: $4!=24$. Maps $\mathbf x\to M\mathbf x\oplus\mathbf c$ with $M$ invertible mod 2: the first column has 3 choices (not zero), the second 2 (not zero, not the first), and $\mathbf c$ has 4: $3\cdot2\cdot4=24$.
. Jumlahnya sama, jadi setiap gerbang dua bit berbentuk itu. $M$ disusun dari operasi baris, yaitu CNOT, dan $\mathbf c$ dari NOT. Menurut bukti di atas, AND mustahil. $\blacksquare$ ¦ The numbers agree, so every two-bit gate has this form. $M$ is built from row operations, which are CNOTs, and $\mathbf c$ from NOTs. By the proof above, AND is impossible. $\blacksquare$
}
{ Rantai $T=2^k$ langkah, tiap langkah cuma butuh hasil sebelumnya. Cara Bennett memakai $T$ bit bantu. Rancang cara rekursif yang memakai sekitar $k+1$ tempat simpan saja, dan hitung waktunya untuk $T=2^{20}$. ¦ A chain of $T=2^k$ steps, each needing only the previous result. Bennett's method uses $T$ helpers. Design a recursive one with only about $k+1$ places of storage, and find its time for $T=2^{20}$.
. Untuk sampai ke langkah $T$: pergi ke tengah, dari sana ke ujung, lalu batalkan yang di tengah. Itu tiga perjalanan sepanjang $\frac T2$: $W(T)=3W\left(\frac T2\right)$, jadi $W=3^k=T^{\log_23}=T^{1.585}$. Tempat simpannya bertambah satu tiap tingkat: $k+1$. ¦ To reach step $T$: go to the middle, from there to the end, then undo the middle. That is three trips of length $\frac T2$: $W(T)=3W\left(\frac T2\right)$, so $W=3^k=T^{\log_23}=T^{1.585}$. Storage grows by one per level: $k+1$.
. $T=2^{20}$: $3^{20}=3.49\times10^9$ langkah, bukan $2.1\times10^6$, tapi dengan 21 tempat simpan, bukan sejuta. Ongkos qubit melawan ongkos waktu ini muncul di setiap rancangan algoritma Shor. ¦ $T=2^{20}$: $3^{20}=3.49\times10^9$ steps instead of $2.1\times10^6$, but with 21 places instead of a million. This trade of qubits against time appears in every design of Shor's algorithm.
}
? Toffoli dengan $z=1$ menghitung apa di keluaran ketiga? ¦ With $z=1$, what does the third output of a Toffoli compute?
+ NAND
- AND
- XOR
- OR
^ $1\oplus xy$.
? Kenapa memori bantu harus dikembalikan ke 0? ¦ Why must the helper memory return to 0?
+ Sampahnya terbelit dengan masukan dan merusak interferensi ¦ Garbage is entangled with the input and spoils interference
- Supaya hemat listrik ¦ To save power
- Karena no-cloning melarang menyimpan $x$ ¦ Because no-cloning forbids keeping $x$
- Karena Toffoli cuma jalan di 0 ¦ Because Toffoli only works on 0
^ Lingkungan yang tahu $x$ sama dengan pengukuran. ¦ An environment that knows $x$ amounts to a measurement.
? Rangkaian 1000 NAND dengan 8 keluaran. Berapa Toffoli versi Bennett? ¦ A circuit of 1000 NANDs with 8 outputs. How many Toffolis in Bennett's version?
+ 2000
- 1000
- 1008
- 8000
^ Maju dan mundur; penyalinannya CNOT. ¦ Forward and backward; the copying uses CNOTs.
? Yang bisa dibuat dari CNOT dan NOT saja? ¦ Which can be made from CNOT and NOT alone?
+ $x\oplus y\oplus1$
- $x\wedge y$
- $x\vee y$
- Mayoritas tiga bit ¦ The majority of three bits
^ Cuma jumlah mod 2. ¦ Sums mod 2 only.
? CNOT di 5 bit adalah permutasi $2^5$ untaian. Ada berapa penukaran pasangan? ¦ A CNOT on 5 bits permutes $2^5$ strings. How many pairs does it swap?
+ 8
- 16
- 32
- 4
^ $2^{5-2}$: kendalinya 1, sasarannya jadi pasangan. ¦ $2^{5-2}$: the control is 1, the target makes the pair.
? Batas Landauer berlaku untuk? ¦ Landauer's bound applies to?
+ Menghapus informasi ¦ Erasing information
- Setiap gerbang ¦ Every gate
- Gerbang kuantum saja ¦ Quantum gates only
- Menyalin ke memori kosong ¦ Copying into empty memory
^ Peta banyak-ke-satu. ¦ A many-to-one map.
`),
lesson('qc-daftar', 'qc-dasar', 'Daftar qubit dan ukuran di tengah jalan ¦ Registers and measuring along the way', 'Cara menghitung dengan banyak qubit tanpa tersesat, dan dua aturan yang membuat rangkaian boleh disusun ulang. ¦ How to compute with many qubits without getting lost, and two rules that let circuits be rearranged.', String.raw`
. Dasarnya sudah ada di [aturan kuantum](#/quantum/lessons/qs-aturan) dan [dua qubit](#/quantum/lessons/qs-dua). Di sini kita bersiap untuk rangkaian besar: cara menghitungnya, kapan mengukurnya, dan bagaimana kesalahan kecil menumpuk. ¦ The basics are in [the quantum rules](#/quantum/lessons/qs-aturan) and [two qubits](#/quantum/lessons/qs-dua). Here we prepare for large circuits: how to work them out, when to measure, and how small mistakes add up.
# Gerbang di daftar besar ¦ Gates on a large register
. Keadaan $n$ qubit: $2^n$ amplitudo $c_x$, dengan label $x$ dibaca sebagai bilangan biner. Gerbang di qubit $j$ cuma mencampur **pasangan** label yang berbeda di bit $j$: ¦ The state of $n$ qubits: $2^n$ amplitudes $c_x$, with the label $x$ read as a binary number. A gate on qubit $j$ only mixes **pairs** of labels that differ in bit $j$:
= \begin{bmatrix}c'_{\ldots0\ldots}\\c'_{\ldots1\ldots}\end{bmatrix}=\begin{bmatrix}u_{00}&u_{01}\\u_{10}&u_{11}\end{bmatrix}\begin{bmatrix}c_{\ldots0\ldots}\\c_{\ldots1\ldots}\end{bmatrix}
. Jadi nggak perlu menulis matriks $2^n\times2^n$. Ada $2^{n-1}$ pasangan, masing-masing perkalian $2\times2$. Simulator sungguhan bekerja persis begini. ¦ So there is no need to write a $2^n\times2^n$ matrix. There are $2^{n-1}$ pairs, each a $2\times2$ product. Real simulators work exactly like this.
{= Berapa memori untuk menyimpan 30, 40, dan 50 qubit (16 byte per amplitudo)? ¦ How much memory do 30, 40 and 50 qubits take (16 bytes per amplitude)?
. $16\cdot2^{30}=17.2$ GB: laptop bagus. $16\cdot2^{40}=17.6$ TB: superkomputer. $16\cdot2^{50}=18.0$ PB: lebih dari memori mesin mana pun pada 2024. Setiap 10 qubit dikali 1024. ¦ $16\cdot2^{30}=17.2$ GB: a good laptop. $16\cdot2^{40}=17.6$ TB: a supercomputer. $16\cdot2^{50}=18.0$ PB: more than the memory of any machine in 2024. Every 10 qubits multiply it by 1024.
. Kalau keterbelitannya sedikit, ada cara yang jauh lebih hemat. Yang sulit disimulasikan bukan banyak qubit, tapi banyak qubit yang terbelit rapat. ¦ With little entanglement there are far cheaper methods. What is hard to simulate is not many qubits, but many tightly entangled ones.
}
# Mengukur nanti saja ¦ Measure later
{! (Penundaan) Mengukur qubit $c$ lalu mengerjakan $U$ di qubit lain **kalau hasilnya 1** memberi peluang yang sama persis dengan gerbang $U$ terkendali $c$ lalu mengukur $c$ di akhir. ¦ (Deferral) Measuring qubit $c$ and then applying $U$ elsewhere **if the result is 1** gives exactly the same probabilities as a controlled-$U$ with control $c$, followed by measuring $c$ at the end.
. **Asumsi:** setelah titik itu, $c$ cuma dipakai sebagai kendali. ¦ **Assumption:** after that point $c$ is used only as a control.
. Tulis keadaannya $|0\rangle|a\rangle+|1\rangle|b\rangle$ dengan $|a\rangle$, $|b\rangle$ nggak dinormalkan. **Ukur dulu:** hasil 0 dengan peluang $\langle a|a\rangle$, sisanya $|a\rangle$; hasil 1 dengan peluang $\langle b|b\rangle$, sisanya $U|b\rangle$. ¦ Write the state as $|0\rangle|a\rangle+|1\rangle|b\rangle$ with $|a\rangle$, $|b\rangle$ not normalised. **Measure first:** 0 with probability $\langle a|a\rangle$, leaving $|a\rangle$; 1 with probability $\langle b|b\rangle$, leaving $U|b\rangle$.
. **Kendali dulu:** keadaannya $|0\rangle|a\rangle+|1\rangle U|b\rangle$. Mengukur $c$ memberi 0 dengan $\langle a|a\rangle$ dan sisa $|a\rangle$; 1 dengan $\langle b|U^\dagger U|b\rangle=\langle b|b\rangle$ dan sisa $U|b\rangle$. Sama. $\blacksquare$ ¦ **Control first:** the state is $|0\rangle|a\rangle+|1\rangle U|b\rangle$. Measuring $c$ gives 0 with $\langle a|a\rangle$, leaving $|a\rangle$; 1 with $\langle b|U^\dagger U|b\rangle=\langle b|b\rangle$, leaving $U|b\rangle$. The same. $\blacksquare$
. Dipakai dua arah. Untuk **bukti**, semua ukuran boleh digeser ke akhir. Untuk **mesin**, gerbang terkendali (susah) boleh diganti ukuran lalu pulsa biasa (mudah). ¦ It is used both ways. In **proofs**, all measurements may move to the end. In **machines**, a controlled gate (hard) may be replaced by a measurement and an ordinary pulse (easy).
. **Batas berlakunya:** kalau $c$ dipakai lagi dengan gerbang yang mencampur 0 dan 1, misalnya Hadamard, urutannya berpengaruh. ¦ **Where it stops:** if $c$ is used again with a gate that mixes 0 and 1, a Hadamard say, the order matters.
}
. Akibat kecil yang sering dipakai: qubit yang nggak dibaca lagi boleh dianggap **sudah diukur** kapan saja. Hasilnya nggak mengubah peluang di tempat lain. ¦ A small consequence we use often: a qubit that is never read again may be treated as **already measured** at any time. The result changes no probability elsewhere.
# Kesalahan kecil cuma menjumlah ¦ Small mistakes only add up
. Gerbang sungguhan $V$ nggak tepat sama dengan rancangannya $U$. Ukur bedanya dengan jarak terburuk $E(U,V)=\max_\psi\lVert(U-V)|\psi\rangle\rVert$. ¦ A real gate $V$ never equals its design $U$ exactly. Measure the difference by the worst distance $E(U,V)=\max_\psi\lVert(U-V)|\psi\rangle\rVert$.
{! Kesalahan rangkaian paling besar jumlah kesalahan gerbangnya, $E(U_T\cdots U_1,V_T\cdots V_1)\le\sum_jE(U_j,V_j)$, dan setiap peluang hasil bergeser paling banyak **dua kali** jumlah itu. ¦ The error of a circuit is at most the sum of its gate errors, $E(U_T\cdots U_1,V_T\cdots V_1)\le\sum_jE(U_j,V_j)$, and every outcome probability shifts by at most **twice** that sum.
. **Asumsi:** $V_j$ uniter juga (kesalahan putaran, bukan derau). ¦ **Assumption:** $V_j$ is unitary too (rotation errors, not noise).
. Untuk dua gerbang, tambahkan dan kurangi suku yang sama: ¦ For two gates, add and subtract the same term:
= U_2U_1-V_2V_1=(U_2-V_2)U_1+V_2(U_1-V_1)
. $U_1|\psi\rangle$ vektor satuan, dan $V_2$ nggak mengubah panjang. Jadi panjangnya paling besar $E(U_2,V_2)+E(U_1,V_1)$. Ulangi untuk $T$ gerbang. ¦ $U_1|\psi\rangle$ is a unit vector and $V_2$ preserves length. So the length is at most $E(U_2,V_2)+E(U_1,V_1)$. Repeat for $T$ gates.
. Peluang: dengan proyektor $P$, $|a\rangle=U|\psi\rangle$ dan $|b\rangle=V|\psi\rangle$, ¦ Probabilities: with a projector $P$, $|a\rangle=U|\psi\rangle$ and $|b\rangle=V|\psi\rangle$,
= \langle a|P|a\rangle-\langle b|P|b\rangle=\langle a|P\left(|a\rangle-|b\rangle\right)+\left(\langle a|-\langle b|\right)P|b\rangle\ \le\ 2\lVert a-b\rVert
. $\blacksquare$ Ini kabar baik: di teori kekacauan, kesalahan tumbuh eksponensial. Di sini linear, karena uniter nggak memperbesar jarak. ¦ $\blacksquare$ This is good news: in chaos theory errors grow exponentially. Here they grow linearly, because unitaries never stretch a distance.
. **Batas berlakunya:** linear pun nggak cukup untuk $10^{10}$ gerbang. Untuk itu ada [koreksi galat](#/quantum/lessons/qc-toleran). ¦ **Where it stops:** even linear growth is too much for $10^{10}$ gates. For that there is [error correction](#/quantum/lessons/qc-toleran).
}
{= Rangkaian $10^4$ gerbang harus punya peluang yang benar sampai 1%. Seberapa teliti tiap gerbang? Berapa sudut kelebihan putar yang boleh? ¦ A circuit of $10^4$ gates must have probabilities right to 1%. How precise must each gate be? What over-rotation angle is allowed?
. $2\cdot10^4E\le0.01$, jadi $E\le5\times10^{-7}$. Putaran yang kelebihan $\delta$ punya $E=2\sin\frac\delta4\approx\frac\delta2$, jadi $\delta\le10^{-6}$ rad. ¦ $2\cdot10^4E\le0.01$, so $E\le5\times10^{-7}$. A rotation that is $\delta$ too far has $E=2\sin\frac\delta4\approx\frac\delta2$, so $\delta\le10^{-6}$ rad.
. Itu batas terburuk, saat semua kesalahan searah. Kalau tandanya acak, jumlahnya tumbuh seperti $\sqrt T$: 100 kali lebih longgar. ¦ That is the worst case, with all errors in one direction. With random signs the sum grows like $\sqrt T$: 100 times more room.
}
# Tantangan ¦ Challenges
{ (Uji tukar) Satu qubit bantu di $|+\rangle$ mengendalikan penukaran dua daftar $|a\rangle$ dan $|b\rangle$, lalu kena Hadamard dan diukur. Cari peluang hasil 0. Berapa pengulangan untuk membedakan $|\langle a|b\rangle|=1$ dari 0 dengan peluang salah di bawah $10^{-6}$? ¦ (Swap test) A helper qubit in $|+\rangle$ controls a swap of two registers $|a\rangle$ and $|b\rangle$, then gets a Hadamard and is measured. Find the chance of 0. How many repetitions tell $|\langle a|b\rangle|=1$ from 0 with an error below $10^{-6}$?
. Setelah penukaran: $\frac{|0\rangle|a\rangle|b\rangle+|1\rangle|b\rangle|a\rangle}{\sqrt2}$. Setelah Hadamard, bagian 0: $\frac12(|a\rangle|b\rangle+|b\rangle|a\rangle)$. Panjang kuadratnya ¦ After the swap: $\frac{|0\rangle|a\rangle|b\rangle+|1\rangle|b\rangle|a\rangle}{\sqrt2}$. After the Hadamard, the 0 part is $\frac12(|a\rangle|b\rangle+|b\rangle|a\rangle)$. Its squared length is
= P(0)=\frac14\left(2+2|\langle a|b\rangle|^2\right)=\frac{1+|\langle a|b\rangle|^2}2
. Kalau sama, hasil 1 mustahil. Kalau tegak lurus, tiap uji ketahuan dengan peluang $\frac12$: $2^{-20}=9.5\times10^{-7}$, jadi 20 kali. ¦ If equal, a 1 is impossible. If orthogonal, each test catches it with chance $\frac12$: $2^{-20}=9.5\times10^{-7}$, so 20 times.
}
{ (Uji Hadamard) Rancang rangkaian yang memberi $\operatorname{Re}\langle\psi|U|\psi\rangle$ sebagai rata-rata satu qubit, dan versi untuk bagian imajinernya. Berapa ulangan supaya simpangannya 0.01? ¦ (Hadamard test) Design a circuit whose one-qubit average is $\operatorname{Re}\langle\psi|U|\psi\rangle$, and a version for the imaginary part. How many runs for a deviation of 0.01?
. Bantu di $|+\rangle$, $U$ terkendali, Hadamard, ukur: $P(0)-P(1)=\operatorname{Re}\langle\psi|U|\psi\rangle$, karena bagian 0 adalah $\frac12(1+U)|\psi\rangle$ dan bagian 1 $\frac12(1-U)|\psi\rangle$. Untuk imajiner, mulai dari $\frac{|0\rangle-i|1\rangle}{\sqrt2}$. ¦ Helper in $|+\rangle$, controlled $U$, Hadamard, measure: $P(0)-P(1)=\operatorname{Re}\langle\psi|U|\psi\rangle$, because the 0 part is $\frac12(1+U)|\psi\rangle$ and the 1 part $\frac12(1-U)|\psi\rangle$. For the imaginary part start from $\frac{|0\rangle-i|1\rangle}{\sqrt2}$.
. Tiap hasil $\pm1$, variansi paling besar 1: $\frac1{\sqrt K}=0.01$, $K=10^4$. [Penaksiran fase](#/quantum/lessons/qc-fase) nanti mengganti $\frac1{\varepsilon^2}$ dengan $\frac1\varepsilon$. ¦ Each outcome is $\pm1$ with variance at most 1: $\frac1{\sqrt K}=0.01$, $K=10^4$. [Phase estimation](#/quantum/lessons/qc-fase) will later replace $\frac1{\varepsilon^2}$ by $\frac1\varepsilon$.
}
{ Fase keseluruhan $e^{i\alpha}U$ nggak terlihat. Tapi "kotak yang mengerjakan $U$ **terkendali**" membedakan $U$ dari $-U$. Tunjukkan, lalu simpulkan: dari satu kotak $U$ yang nggak dikenal, nggak ada rangkaian yang bisa membuat $U$ terkendali. ¦ The overall phase in $e^{i\alpha}U$ is invisible. But a box that applies **controlled** $U$ tells $U$ from $-U$. Show this, then conclude: from one unknown box $U$ no circuit can build controlled $U$.
. Kendali di $|+\rangle$: $U$ memberi $|0\rangle|\psi\rangle+|1\rangle U|\psi\rangle$, $-U$ memberi tanda minus di suku kedua. Untuk $U=1$: $|+\rangle$ melawan $|-\rangle$, terbedakan pasti. ¦ With the control in $|+\rangle$: $U$ gives $|0\rangle|\psi\rangle+|1\rangle U|\psi\rangle$, and $-U$ puts a minus on the second term. For $U=1$: $|+\rangle$ against $|-\rangle$, told apart with certainty.
. Rangkaian yang memakai kotak sekali menghasilkan keadaan yang linear di $U$. Mengganti $U\to-U$ cuma membalik tanda seluruhnya, yang nggak terlihat. Padahal $U$ terkendali dan $-U$ terkendali terlihat bedanya. Jadi mustahil. $\blacksquare$ (Kalau rangkaian **di dalam** kotaknya diketahui, tinggal beri kendali ke setiap gerbangnya.) ¦ A circuit that uses the box once yields a state linear in $U$. Replacing $U\to-U$ only flips the overall sign, which is invisible. But controlled $U$ and controlled $-U$ visibly differ. So it is impossible. $\blacksquare$ (If the circuit **inside** the box is known, just control each of its gates.)
}
? Gerbang satu qubit di daftar 20 qubit: berapa perkalian matriks $2\times2$? ¦ A one-qubit gate on a 20-qubit register: how many $2\times2$ products?
+ $2^{19}$
- $2^{20}$
- 20
- $4^{20}$
^ Satu per pasangan label. ¦ One per pair of labels.
? Setelah diukur, qubit kendali kena Hadamard lalu diukur lagi. Boleh ukuran pertamanya ditunda? ¦ After its measurement a control qubit gets a Hadamard and is measured again. May the first measurement be deferred?
+ Nggak, kecuali dengan qubit bantu baru ¦ No, unless with a fresh helper qubit
- Boleh, selalu ¦ Yes, always
- Boleh, kalau hasilnya 0 ¦ Yes, if the result was 0
- Boleh, kalau $U$ diagonal ¦ Yes, if $U$ is diagonal
^ Salin dulu dengan CNOT ke qubit baru, lalu ukur salinannya di akhir. ¦ First copy it with a CNOT into a new qubit, and measure the copy at the end.
? Seribu gerbang, masing-masing $E=10^{-6}$. Pergeseran peluang paling besar? ¦ A thousand gates, each with $E=10^{-6}$. The largest shift of a probability?
+ $2\times10^{-3}$
- $10^{-6}$
- $10^{-3}$
- $3\times10^{-5}$
^ $2\cdot10^3\cdot10^{-6}$.
? Uji tukar untuk dua keadaan dengan $|\langle a|b\rangle|^2=0.6$. $P(0)$? ¦ The swap test on two states with $|\langle a|b\rangle|^2=0.6$. $P(0)$?
+ 0.8
- 0.6
- 0.36
- 0.7
^ $\frac{1.6}2$.
? Kenapa galat uniter cuma menjumlah? ¦ Why do unitary errors merely add?
+ Uniter nggak mengubah jarak antarkeadaan ¦ Unitaries preserve the distance between states
- Karena galatnya acak ¦ Because the errors are random
- Karena diukur di akhir ¦ Because we measure at the end
- Karena gerbangnya komut ¦ Because the gates commute
^ $V_2$ memindahkan selisihnya tanpa memperbesar. ¦ $V_2$ moves the difference without enlarging it.
? Qubit yang nggak pernah dibaca lagi dibuang tanpa diukur. Akibatnya ke qubit lain? ¦ A qubit that will never be read again is dropped without measuring. The effect on the others?
+ Sama seperti kalau ia diukur ¦ The same as if it had been measured
- Qubit lain jadi murni ¦ The others become pure
- Nggak ada keterbelitan lagi yang berpengaruh ¦ Entanglement no longer has any effect
- Bergantung pada kapan dibuangnya ¦ It depends on when it is dropped
^ Akibat aturan penundaan. ¦ A consequence of deferral.
`),
lesson('qc-universal', 'qc-dasar', 'Gerbang universal ¦ Universal gates', 'CNOT dan gerbang satu qubit cukup untuk semua. Bahkan H, T, dan CNOT saja cukup, dengan ketelitian berapa pun. ¦ CNOT and one-qubit gates are enough for everything. Even H, T and CNOT alone are enough, to any precision.', String.raw`
. Komputer biasa cukup dengan NAND. Komputer kuantum punya kontinum gerbang, jadi pertanyaannya dua: gerbang apa yang cukup secara **tepat**, dan himpunan **berhingga** mana yang cukup secara hampiran? ¦ An ordinary computer needs only NAND. A quantum computer has a continuum of gates, so there are two questions: which gates suffice **exactly**, and which **finite** set suffices approximately?
# Memecah uniter apa pun ¦ Taking any unitary apart
{! Setiap matriks uniter $d\times d$ adalah hasil kali paling banyak $\frac{d(d-1)}2$ matriks **dua tingkat**: uniter yang cuma mencampur dua vektor basis. ¦ Every $d\times d$ unitary matrix is a product of at most $\frac{d(d-1)}2$ **two-level** matrices: unitaries that mix only two basis vectors.
. **Asumsi:** cuma uniter; nggak perlu qubit dulu. ¦ **Assumption:** unitarity only; no qubits needed yet.
. Ini [eliminasi Gauss](#/math/lessons/la-eliminasi) dengan putaran. Kolom pertama $U$: kalau $b=U_{21}\ne0$ dan $a=U_{11}$, kalikan dari kiri dengan ¦ This is [Gaussian elimination](#/math/lessons/la-eliminasi) with rotations. First column of $U$: if $b=U_{21}\ne0$ and $a=U_{11}$, multiply from the left by
= V=\frac1{\sqrt{|a|^2+|b|^2}}\begin{bmatrix}\bar a&\bar b\\b&-a\end{bmatrix}\quad\Rightarrow\quad\begin{bmatrix}a\\b\end{bmatrix}\to\begin{bmatrix}\sqrt{|a|^2+|b|^2}\\0\end{bmatrix}
. Ulangi sampai kolom pertama jadi $(1,0,\ldots,0)$: paling banyak $d-1$ kali. Karena hasilnya uniter, baris pertamanya juga $(1,0,\ldots,0)$. Lanjut ke blok $(d-1)\times(d-1)$. Jumlahnya $(d-1)+(d-2)+\cdots+1$. ¦ Repeat until the first column is $(1,0,\ldots,0)$: at most $d-1$ times. The result is unitary, so its first row is $(1,0,\ldots,0)$ too. Go on with the $(d-1)\times(d-1)$ block. The total is $(d-1)+(d-2)+\cdots+1$.
. Akhirnya $V_K\cdots V_1U=1$ (langkah terakhir menghabiskan blok $2\times2$ yang tersisa), jadi $U=V_1^\dagger\cdots V_K^\dagger$, dan kebalikan matriks dua tingkat juga dua tingkat. $\blacksquare$ ¦ In the end $V_K\cdots V_1U=1$ (the last step uses up the remaining $2\times2$ block), so $U=V_1^\dagger\cdots V_K^\dagger$, and the inverse of a two-level matrix is two-level. $\blacksquare$
. **Batas berlakunya:** untuk $n$ qubit, $d=2^n$ dan jumlahnya sekitar $\frac{4^n}2$. Untuk 10 qubit: 523 776 faktor. Tepat, tapi mahal. ¦ **Where it stops:** for $n$ qubits, $d=2^n$ and the number is about $\frac{4^n}2$. For 10 qubits: 523 776 factors. Exact, but expensive.
}
{! CNOT dan gerbang satu qubit **universal**: mereka bisa membuat setiap uniter $n$ qubit secara tepat. ¦ CNOT and one-qubit gates are **universal**: they build every unitary on $n$ qubits exactly.
. **Asumsi:** semua gerbang satu qubit tersedia, dan qubit mana pun bisa dipasangkan. ¦ **Assumption:** every one-qubit gate is available, and any two qubits can be paired.
. Cukup membuat satu matriks dua tingkat yang mencampur label $s$ dan $t$. Kalau $s$ dan $t$ cuma berbeda di **satu** bit, itu gerbang satu qubit di bit tersebut, terkendali oleh $n-1$ bit lain. ¦ It is enough to build one two-level matrix mixing labels $s$ and $t$. If $s$ and $t$ differ in just **one** bit, it is a one-qubit gate on that bit, controlled by the other $n-1$ bits.
. Kalau berbeda di banyak bit, jalan dulu lewat [kode Gray](#/chips/lessons/cdc): $s=g_1,g_2,\ldots,g_m=t$, tiap langkah satu bit. Tukar $g_1$ dengan $g_2$, $g_2$ dengan $g_3$, dan seterusnya sampai tetangga $t$. Tiap penukaran adalah NOT terkendali $n-1$ bit. Kerjakan gerbangnya di antara $g_{m-1}$ dan $g_m$, lalu mundur. ¦ If they differ in several bits, walk along a [Gray code](#/chips/lessons/cdc) first: $s=g_1,g_2,\ldots,g_m=t$, one bit per step. Swap $g_1$ with $g_2$, $g_2$ with $g_3$ and so on up to the neighbour of $t$. Each swap is a NOT controlled by $n-1$ bits. Apply the gate between $g_{m-1}$ and $g_m$, then walk back.
. Kendali banyak dipecah jadi kendali tunggal. Dengan $V^2=U$: ¦ Many controls break up into single ones. With $V^2=U$:
= C^2U(a,b)=CV_b\cdot\text{CNOT}_{ab}\cdot CV^\dagger_b\cdot\text{CNOT}_{ab}\cdot CV_a
. Cek: sasaran menerima pangkat $b-(a\oplus b)+a=2ab$ dari $V$, yaitu $U$ tepat saat $a=b=1$ ✓. Ulangi untuk kendali lebih banyak. Terakhir, $CV$ dibuat dari dua CNOT dan putaran satu qubit: itu [tantangan di materi dua qubit](#/quantum/lessons/qs-dua). $\blacksquare$ ¦ Check: the target receives the power $b-(a\oplus b)+a=2ab$ of $V$, which is $U$ exactly when $a=b=1$ ✓. Repeat for more controls. Finally, $CV$ takes two CNOTs and one-qubit rotations: that was [a challenge in the two-qubit lesson](#/quantum/lessons/qs-dua). $\blacksquare$
. **Batas berlakunya:** "bisa" bukan "murah". Hampir semua uniter butuh sekitar $4^n$ gerbang (tantangan pertama). Algoritma yang berguna adalah pengecualian yang punya struktur. ¦ **Where it stops:** "possible" is not "cheap". Almost all unitaries need about $4^n$ gates (first challenge). Useful algorithms are the exceptions that have structure.
}
@ qc-d-dua-kendali Gerbang terkendali dua qubit dari gerbang terkendali satu, dengan $V^2=U$. ¦ A gate with two controls from gates with one, using $V^2=U$.
{= Cari $V$ untuk Toffoli, dan hitung CNOT-nya dengan cara ini. ¦ Find $V$ for the Toffoli gate, and count the CNOTs with this method.
. $V^2=X$: $V=\frac12\begin{bmatrix}1+i&1-i\\1-i&1+i\end{bmatrix}$. Cek isi kiri atas $V^2$: $\frac{(1+i)^2+(1-i)^2}4=\frac{2i-2i}4=0$ ✓. ¦ $V^2=X$: $V=\frac12\begin{bmatrix}1+i&1-i\\1-i&1+i\end{bmatrix}$. Check the top left entry of $V^2$: $\frac{(1+i)^2+(1-i)^2}4=\frac{2i-2i}4=0$ ✓.
. Dua CNOT ditambah tiga $CV$ yang masing-masing dua: 8. Menyusun ulang dengan cermat menghemat dua, jadi **6 CNOT**, dan 6 terbukti paling sedikit. ¦ Two CNOTs plus three $CV$ with two each: 8. Careful rearranging saves two, giving **6 CNOTs**, and 6 is known to be the minimum.
}
# Himpunan berhingga ¦ A finite set
. Mesin yang dikoreksi galatnya cuma punya beberapa gerbang, biasanya $H$, $S$, CNOT, dan $T=\begin{bmatrix}1&0\\0&e^{i\pi/4}\end{bmatrix}$. Tiga yang pertama (gerbang **Clifford**) saja nggak cukup: bisa disimulasikan dengan mudah di laptop ([nanti](#/quantum/lessons/qc-stabil)). $T$ yang membuat bedanya. ¦ An error-corrected machine has only a few gates, usually $H$, $S$, CNOT and $T=\begin{bmatrix}1&0\\0&e^{i\pi/4}\end{bmatrix}$. The first three (**Clifford** gates) are not enough: a laptop simulates them easily ([later](#/quantum/lessons/qc-stabil)). $T$ makes the difference.
{! $H$ dan $T$ bisa mendekati setiap gerbang satu qubit sedekat apa pun. ¦ $H$ and $T$ approximate every one-qubit gate as closely as you like.
. **Asumsi:** satu fakta diterima: $\frac\vartheta{2\pi}$ irasional untuk $\cos\frac\vartheta2=\cos^2\frac\pi8$. (Alasannya: $2\cos\frac\vartheta2=1+\frac1{\sqrt2}$ bukan bilangan bulat aljabar, sedangkan $2\cos$ dari setiap pecahan $2\pi$ adalah bilangan bulat aljabar.) ¦ **Assumption:** one fact is accepted: $\frac\vartheta{2\pi}$ is irrational for $\cos\frac\vartheta2=\cos^2\frac\pi8$. (The reason: $2\cos\frac\vartheta2=1+\frac1{\sqrt2}$ is not an algebraic integer, while $2\cos$ of any fraction of $2\pi$ is.)
. $T$ adalah putaran $\frac\pi4$ di $z$, dan $HTH$ putaran $\frac\pi4$ di $x$. Gabungannya putaran $\vartheta$ di sumbu $\mathbf n$, dengan $\cos\frac\vartheta2=\cos^2\frac\pi8$ (rumus gabungan putaran di [gerbang satu qubit](#/quantum/lessons/qs-gerbang)). ¦ $T$ is a rotation by $\frac\pi4$ about $z$, and $HTH$ one by $\frac\pi4$ about $x$. Together they rotate by $\vartheta$ about an axis $\mathbf n$, with $\cos\frac\vartheta2=\cos^2\frac\pi8$ (the formula for combined rotations in [one-qubit gates](#/quantum/lessons/qs-gerbang)).
. Karena irasional, kelipatan $k\vartheta$ nggak pernah berulang. Bagi lingkaran jadi $M$ potong. Di antara $M+1$ kelipatan pertama ada dua di potongan yang sama, selisihnya putaran lebih kecil dari $\frac{2\pi}M$ tapi bukan nol. Kelipatan putaran kecil itu menyapu seluruh lingkaran. Jadi putaran sebarang di sumbu $\mathbf n$ bisa didekati. ¦ Being irrational, the multiples $k\vartheta$ never repeat. Cut the circle into $M$ pieces. Among the first $M+1$ multiples two share a piece, and their difference is a rotation smaller than $\frac{2\pi}M$ but not zero. Multiples of this small rotation sweep the whole circle. So any rotation about $\mathbf n$ can be approximated.
. Mengapitnya dengan $H$ memberi sumbu lain, $\mathbf n'$. Dua sumbu yang nggak sejajar cukup untuk setiap putaran. $\blacksquare$ ¦ Placing it between two $H$ gives another axis, $\mathbf n'$. Two axes that are not parallel suffice for every rotation. $\blacksquare$
. **Batas berlakunya:** cara ini butuh sekitar $\frac1\varepsilon$ gerbang. Teorema Solovay-Kitaev menurunkannya ke pangkat dari $\log\frac1\varepsilon$, dan cara terbaik untuk $R_z$ butuh sekitar $3\log_2\frac1\varepsilon$ gerbang $T$. ¦ **Where it stops:** this way takes about $\frac1\varepsilon$ gates. The Solovay-Kitaev theorem brings that down to a power of $\log\frac1\varepsilon$, and the best method for $R_z$ takes about $3\log_2\frac1\varepsilon$ $T$ gates.
}
& qc-dekat Jarak terkecil ke putaran sasaran di sumbu $\mathbf n$ setelah $k$ kali $HTHT$, skala log. Penggeser: sudut sasarannya. ¦ The smallest distance to a target rotation about $\mathbf n$ after $k$ uses of $HTHT$, log scale. Slider: the target angle.
{= Algoritma dengan $10^9$ putaran harus salah total di bawah 1%. Berapa ketelitian dan gerbang $T$ per putaran? Bandingkan dengan cara $\frac1\varepsilon$. ¦ An algorithm with $10^9$ rotations must be off by less than 1% in total. What precision and how many $T$ gates per rotation? Compare with the $\frac1\varepsilon$ method.
. $\varepsilon=\frac{0.01}{10^9}=10^{-11}$, jadi $3\log_2(10^{11})=109.6$: sekitar 110 gerbang $T$. Cara $\frac1\varepsilon$ butuh $10^{11}$. ¦ $\varepsilon=\frac{0.01}{10^9}=10^{-11}$, so $3\log_2(10^{11})=109.6$: about 110 $T$ gates. The $\frac1\varepsilon$ method needs $10^{11}$.
. Ketelitian seribu kali lebih baik cuma menambah 30 gerbang. Inilah kenapa himpunan gerbang yang dipilih hampir nggak berpengaruh ke algoritmanya. ¦ Precision a thousand times better costs only 30 more gates. This is why the choice of gate set hardly matters to an algorithm.
}
# Tantangan ¦ Challenges
{ Buktikan hampir semua uniter $n$ qubit butuh paling sedikit $\frac{4^n-3n-1}4$ CNOT. Berapa untuk $n=2$, 3, dan 10? ¦ Prove that almost every unitary on $n$ qubits needs at least $\frac{4^n-3n-1}4$ CNOTs. How many for $n=2$, 3 and 10?
. Uniter $2^n\times2^n$ (tanpa fase bersama) punya $4^n-1$ parameter real. Tanpa CNOT, gerbang satu qubit memberi $3n$. Tiap CNOT diikuti dua gerbang satu qubit, 6 parameter. Tapi $R_z$ di kendali dan $R_x$ di sasaran bisa digeser melewati CNOT dan diserap yang sebelumnya, jadi yang baru cuma 4. ¦ A $2^n\times2^n$ unitary (without overall phase) has $4^n-1$ real parameters. Without CNOTs, one-qubit gates give $3n$. Each CNOT is followed by two one-qubit gates, 6 parameters. But $R_z$ on the control and $R_x$ on the target slide through the CNOT and merge with earlier gates, so only 4 are new.
. $3n+4K\ge4^n-1$. $n=2$: $K\ge2.25$, jadi 3. $n=3$: 14. $n=10$: 262 137. Himpunan dengan dimensi lebih kecil volumenya nol, jadi "hampir semua". $\blacksquare$ ¦ $3n+4K\ge4^n-1$. $n=2$: $K\ge2.25$, so 3. $n=3$: 14. $n=10$: 262 137. A set of lower dimension has zero volume, hence "almost every". $\blacksquare$
}
{ Buktikan fase terkendali $CS=\operatorname{diag}(1,1,1,i)$ bisa dibuat dari dua CNOT dan tiga gerbang $T$ atau $T^\dagger$. Petunjuk: tulis $ab$ dengan $a$, $b$, dan $a\oplus b$. ¦ Prove that the controlled phase $CS=\operatorname{diag}(1,1,1,i)$ takes two CNOTs and three $T$ or $T^\dagger$ gates. Hint: write $ab$ in terms of $a$, $b$ and $a\oplus b$.
. $a\oplus b=a+b-2ab$, jadi $ab=\frac{a+b-(a\oplus b)}2$ dan $i^{ab}=e^{i\frac\pi4a}e^{i\frac\pi4b}e^{-i\frac\pi4(a\oplus b)}$. ¦ $a\oplus b=a+b-2ab$, so $ab=\frac{a+b-(a\oplus b)}2$ and $i^{ab}=e^{i\frac\pi4a}e^{i\frac\pi4b}e^{-i\frac\pi4(a\oplus b)}$.
. Jadi $T$ di $a$, $T$ di $b$, CNOT $a\to b$, $T^\dagger$ di $b$ (yang kini berisi $a\oplus b$), CNOT lagi. Trik yang sama untuk $abc$: 7 gerbang $T$, yaitu Toffoli. $\blacksquare$ ¦ So $T$ on $a$, $T$ on $b$, CNOT $a\to b$, $T^\dagger$ on $b$ (which now holds $a\oplus b$), CNOT again. The same trick for $abc$: 7 $T$ gates, which is the Toffoli. $\blacksquare$
}
{ Himpunan $\{H,\text{Toffoli}\}$ cuma berisi matriks **real**. Bagaimana ia tetap bisa menghitung semua yang bisa dihitung komputer kuantum? ¦ The set $\{H,\text{Toffoli}\}$ contains only **real** matrices. How can it still compute whatever a quantum computer can?
. Tambahkan satu qubit yang mencatat bagian real dan imajiner: $\sum_x(a_x+ib_x)|x\rangle\to\sum_x|x\rangle(a_x|0\rangle+b_x|1\rangle)$. Perkalian dengan $i$ menjadi $a\to-b$, $b\to a$: putaran real $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ di qubit tambahan. ¦ Add one qubit that records real and imaginary parts: $\sum_x(a_x+ib_x)|x\rangle\to\sum_x|x\rangle(a_x|0\rangle+b_x|1\rangle)$. Multiplying by $i$ becomes $a\to-b$, $b\to a$: a real rotation $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ of the extra qubit.
. Setiap gerbang $k$ qubit jadi gerbang real $k+1$ qubit, dan peluang $a_x^2+b_x^2=|c_x|^2$ sama. Jadi bilangan kompleks nggak memberi tenaga hitung tambahan. Tanda minuslah yang penting: tanpa itu, yang tersisa cuma peluang biasa. ¦ Every $k$-qubit gate becomes a real gate on $k+1$ qubits, with the same probability $a_x^2+b_x^2=|c_x|^2$. So complex numbers add no computing power. The minus signs are what matters: without them only ordinary probability is left.
}
? Berapa matriks dua tingkat paling banyak untuk uniter 3 qubit? ¦ At most how many two-level matrices for a unitary on 3 qubits?
+ 28
- 8
- 64
- 56
^ $\frac{8\cdot7}2$.
? Jalan Gray dari 000 ke 111 butuh berapa langkah? ¦ A Gray walk from 000 to 111 takes how many steps?
+ 3
- 1
- 7
- 8
^ Satu bit tiap langkah. ¦ One bit per step.
? Kenapa himpunan $\{H,S,\text{CNOT}\}$ nggak universal? ¦ Why is $\{H,S,\text{CNOT}\}$ not universal?
+ Grup satu qubitnya berhingga (24 putaran) ¦ Its one-qubit group is finite (24 rotations)
- Nggak ada keterbelitan ¦ It makes no entanglement
- Matriksnya real semua ¦ All its matrices are real
- $S$ nggak uniter ¦ $S$ is not unitary
^ Himpunan berhingga nggak bisa mendekati semua putaran. ¦ A finite set cannot approach every rotation.
? Ketelitian dinaikkan dari $10^{-6}$ ke $10^{-12}$. Jumlah $T$ per putaran? ¦ The precision goes from $10^{-6}$ to $10^{-12}$. The number of $T$ gates per rotation?
+ Dua kali ¦ Twice as many
- Sejuta kali ¦ A million times as many
- Sama ¦ The same
- Enam kali ¦ Six times as many
^ $3\log_2\frac1\varepsilon$.
? Di $C^2U$, kalau $a=1$ dan $b=0$, pangkat $V$ yang diterima sasaran? ¦ In $C^2U$ with $a=1$ and $b=0$, which power of $V$ reaches the target?
+ 0
- 1
- 2
- -1
^ $b-(a\oplus b)+a=0-1+1$.
? Batas $4^n$ gerbang berarti? ¦ The bound of $4^n$ gates means?
+ Kebanyakan uniter nggak bisa dibuat efisien ¦ Most unitaries cannot be made efficiently
- Komputer kuantum nggak berguna ¦ Quantum computers are useless
- Semua algoritma butuh $4^n$ ¦ Every algorithm needs $4^n$
- CNOT kurang kuat ¦ CNOT is too weak
^ Yang kita cari adalah pengecualiannya. ¦ We hunt for the exceptions.
`),
lesson('qc-orakel', 'qc-dasar', 'Kotak hitam dan batasnya ¦ Black boxes and their limits', 'Satu panggilan orakel memotret spektrum fungsi. Dan ada bukti sederhana bahwa percepatan kuantum ada ujungnya. ¦ One oracle call photographs the spectrum of a function. And there is a simple proof that quantum speed-ups have an end.', String.raw`
. Di [algoritma kuantum](#/quantum/lessons/qs-algoritma) kita sudah membuktikan Deutsch-Jozsa dan Bernstein-Vazirani. Sekarang kita lihat keduanya sebagai satu hal, lalu bertanya sebaliknya: apa yang **nggak** bisa dipercepat? ¦ In [quantum algorithms](#/quantum/lessons/qs-algoritma) we proved Deutsch-Jozsa and Bernstein-Vazirani. Now we see both as one thing, and then ask the reverse: what can **not** be sped up?
# Spektrum sebuah fungsi ¦ The spectrum of a function
. Rangkaiannya sama: Hadamard, orakel fase $(-1)^{f(x)}$, Hadamard, ukur. ¦ The circuit is the same: Hadamards, phase oracle $(-1)^{f(x)}$, Hadamards, measure.
{! Hasil $z$ muncul dengan peluang $\hat f(z)^2$, dengan $\hat f(z)=\frac1{2^n}\sum_x(-1)^{f(x)+x\cdot z}$, dan $\sum_z\hat f(z)^2=1$. Jadi satu panggilan mengambil sampel dari **spektrum Walsh** $f$. ¦ Outcome $z$ appears with probability $\hat f(z)^2$, where $\hat f(z)=\frac1{2^n}\sum_x(-1)^{f(x)+x\cdot z}$, and $\sum_z\hat f(z)^2=1$. So one call draws a sample from the **Walsh spectrum** of $f$.
. **Asumsi:** orakelnya tepat dan nggak meninggalkan sampah. ¦ **Assumption:** the oracle is exact and leaves no garbage.
. Hadamard pertama: $\frac1{\sqrt{2^n}}\sum_x|x\rangle$. Orakel memberi tanda. Hadamard kedua mengubah $|x\rangle$ jadi $\frac1{\sqrt{2^n}}\sum_z(-1)^{x\cdot z}|z\rangle$. Amplitudo $|z\rangle$: ¦ First Hadamards: $\frac1{\sqrt{2^n}}\sum_x|x\rangle$. The oracle attaches signs. The second Hadamards turn $|x\rangle$ into $\frac1{\sqrt{2^n}}\sum_z(-1)^{x\cdot z}|z\rangle$. The amplitude of $|z\rangle$:
= \frac1{\sqrt{2^n}}\cdot\frac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}(-1)^{x\cdot z}=\hat f(z)
. Jumlah peluangnya 1 karena semua gerbangnya uniter. Itu [Parseval](#/signals/lessons/sifat-fourier) untuk grup $\{0,1\}^n$. $\blacksquare$ ¦ The probabilities add up to 1 because every gate is unitary. That is [Parseval](#/signals/lessons/sifat-fourier) for the group $\{0,1\}^n$. $\blacksquare$
. $f=a\cdot x$: spektrumnya satu puncak di $a$ (Bernstein-Vazirani). $f$ konstan: puncak di 0. Seimbang: nol di 0 (Deutsch-Jozsa). ¦ $f=a\cdot x$: the spectrum is one peak at $a$ (Bernstein-Vazirani). Constant $f$: a peak at 0. Balanced: nothing at 0 (Deutsch-Jozsa).
. **Batas berlakunya:** kita mendapat **sampel**, bukan nilai $\hat f(z)$. Untuk $2^n$ koefisien yang semuanya kecil, sampelnya hampir nggak bercerita. ¦ **Where it stops:** we get a **sample**, not the values $\hat f(z)$. If all $2^n$ coefficients are small, the samples say almost nothing.
}
{= Cari spektrum $f=x_1\wedge x_2$, dan mayoritas tiga bit. ¦ Find the spectrum of $f=x_1\wedge x_2$, and of the majority of three bits.
. AND: tandanya $+,+,+,-$. $\hat f=\frac12,\frac12,\frac12,-\frac12$. Keempat hasil sama mungkin. ¦ AND: the signs are $+,+,+,-$. $\hat f=\frac12,\frac12,\frac12,-\frac12$. All four outcomes are equally likely.
. Mayoritas: $\hat f=\frac12$ di 001, 010, 100, dan $-\frac12$ di 111; nol di tempat lain. Hasilnya selalu punya jumlah angka 1 **ganjil**, karena mayoritas berbalik saat semua masukannya dibalik. Simetri fungsi terbaca di spektrumnya. ¦ Majority: $\hat f=\frac12$ at 001, 010, 100 and $-\frac12$ at 111; zero elsewhere. The outcome always has an **odd** number of ones, because majority flips when all inputs flip. The symmetry of a function shows in its spectrum.
}
{= $f$ hampir konstan: bernilai 1 di sebagian $q$ dari masukan. Berapa peluang Deutsch-Jozsa bilang "konstan"? Untuk $q=0.01$, 0.1, 0.25? ¦ $f$ is nearly constant: it equals 1 on a fraction $q$ of the inputs. What is the chance that Deutsch-Jozsa says "constant"? For $q=0.01$, 0.1, 0.25?
. $\hat f(0)=1-2q$, jadi $P=(1-2q)^2$: 0.960, 0.64, 0.25. Dua sampel biasa sama nilainya dengan peluang $1-2q(1-q)$: 0.980, 0.82, 0.625. Kuantum lebih peka: ia membedakan dengan amplitudo. ¦ $\hat f(0)=1-2q$, so $P=(1-2q)^2$: 0.960, 0.64, 0.25. Two ordinary samples agree with chance $1-2q(1-q)$: 0.980, 0.82, 0.625. The quantum test is sharper, because it compares amplitudes.
}
# Metode polinomial ¦ The polynomial method
. Sekarang batasnya. Pandang isi kotak sebagai $N$ bit: $x_1,\ldots,x_N$, dan satu panggilan membaca satu bit (atau superposisinya). ¦ Now the limit. View the box as $N$ bits $x_1,\ldots,x_N$, where one call reads one bit (or a superposition of them).
{! Setelah $T$ panggilan, setiap amplitudo adalah polinomial di $x_1,\ldots,x_N$ berderajat paling besar $T$. Jadi setiap **peluang** adalah polinomial berderajat paling besar $2T$. ¦ After $T$ calls every amplitude is a polynomial in $x_1,\ldots,x_N$ of degree at most $T$. So every **probability** is a polynomial of degree at most $2T$.
. **Asumsi:** gerbang di antara panggilan boleh apa saja, asal nggak bergantung pada isi kotak. ¦ **Assumption:** the gates between calls may be anything, as long as they do not depend on the contents of the box.
. Orakel mengubah $|i\rangle\to(-1)^{x_i}|i\rangle=(1-2x_i)|i\rangle$. Jadi amplitudo $|i\rangle$ dikali polinomial berderajat 1. Gerbang lain mencampur amplitudo dengan koefisien tetap, dan itu nggak menaikkan derajat. ¦ The oracle does $|i\rangle\to(-1)^{x_i}|i\rangle=(1-2x_i)|i\rangle$. So the amplitude of $|i\rangle$ is multiplied by a polynomial of degree 1. The other gates mix amplitudes with fixed coefficients, which does not raise the degree.
. Mulai dari derajat 0. Setelah $T$ panggilan: $T$. Peluang adalah jumlah $|c|^2$: $2T$. $\blacksquare$ ¦ Start at degree 0. After $T$ calls: $T$. A probability is a sum of $|c|^2$: $2T$. $\blacksquare$
. **Batas berlakunya:** ini cuma menghitung panggilan. Algoritma yang melihat **isi** rangkaian $f$ (misalnya Shor, yang memakai aritmetika) nggak terikat batas ini. ¦ **Where it stops:** it counts calls only. An algorithm that looks **inside** the circuit of $f$ (Shor, say, which uses arithmetic) is not bound by it.
}
{! Menentukan **paritas** $x_1\oplus\cdots\oplus x_N$ dengan pasti butuh tepat $\left\lceil\frac N2\right\rceil$ panggilan. Percepatannya cuma dua kali. ¦ Finding the **parity** $x_1\oplus\cdots\oplus x_N$ for certain takes exactly $\left\lceil\frac N2\right\rceil$ calls. The speed-up is only a factor of two.
. **Asumsi:** jawabannya harus selalu benar. (Dengan peluang salah di bawah $\frac12$ pun hasilnya tetap $\frac N2$.) ¦ **Assumption:** the answer must always be right. (Even with an error chance below $\frac12$ the result is still $\frac N2$.)
. **Cukup.** Satu panggilan memberi $x_1\oplus x_2$: masukkan $\frac{|1\rangle+|2\rangle}{\sqrt2}$, keluar $\frac{(-1)^{x_1}|1\rangle+(-1)^{x_2}|2\rangle}{\sqrt2}$, yaitu $\pm$ salah satu dari dua keadaan tegak lurus. Kerjakan berpasangan. ¦ **Enough.** One call yields $x_1\oplus x_2$: feed in $\frac{|1\rangle+|2\rangle}{\sqrt2}$, and out comes $\frac{(-1)^{x_1}|1\rangle+(-1)^{x_2}|2\rangle}{\sqrt2}$, which is $\pm$ one of two orthogonal states. Work in pairs.
. **Perlu.** Peluang menjawab 1 adalah polinomial yang sama dengan paritas di setiap titik $\{0,1\}^N$. Karena $x_i^2=x_i$, fungsi di titik-titik itu punya **satu** saja polinomial yang tiap variabelnya berpangkat paling besar 1. Untuk paritas: $\frac12-\frac12\prod_i(1-2x_i)$, berderajat $N$. Jadi $2T\ge N$. $\blacksquare$ ¦ **Necessary.** The chance of answering 1 is a polynomial equal to the parity at every point of $\{0,1\}^N$. As $x_i^2=x_i$, a function on those points has just **one** polynomial with every variable to at most the first power. For parity: $\frac12-\frac12\prod_i(1-2x_i)$, of degree $N$. So $2T\ge N$. $\blacksquare$
. **Batas berlakunya:** derajat adalah batas bawah. Ada fungsi yang butuh lebih banyak dari yang diminta derajatnya. ¦ **Where it stops:** the degree is a lower bound. Some functions need more than their degree demands.
}
# Tantangan ¦ Challenges
{ Kenapa buktinya nggak bertentangan dengan Grover? OR dari $N$ bit punya derajat $N$, jadi butuh $\frac N2$ panggilan, padahal Grover cuma $\sqrt N$. ¦ Why does this not contradict Grover? The OR of $N$ bits has degree $N$ and so needs $\frac N2$ calls, while Grover takes $\sqrt N$.
. Derajatnya memang $N$: $1-\prod(1-x_i)$. Jadi OR yang **selalu** benar butuh $\ge\frac N2$. Grover menjawab "ada atau nggak" dengan peluang salah kecil: polinomialnya cukup **dekat** dengan OR, bukan sama. ¦ The degree really is $N$: $1-\prod(1-x_i)$. So an OR that is **always** right needs $\ge\frac N2$. Grover answers "is there one?" with a small error: its polynomial must only be **close** to OR, not equal.
. Polinomial dekat jauh lebih murah. Rata-ratakan atas semua urutan: jadinya polinomial satu variabel $p(k)$, $k$ = banyaknya angka 1, yang melompat dari $\le\frac13$ di $k=0$ ke $\ge\frac23$ di $k=1$ dan tetap di antara 0 dan 1. [Polinomial Chebyshev](#/signals/lessons/fir-optimal) yang terbaik untuk itu, dan derajatnya $\sim\sqrt N$. Batas bawah Grover keluar lagi, lewat jalan lain. ¦ Being close is far cheaper. Average over all orderings: the result is a polynomial $p(k)$ in one variable, $k$ = the number of ones, that jumps from $\le\frac13$ at $k=0$ to $\ge\frac23$ at $k=1$ and stays between 0 and 1. [Chebyshev polynomials](#/signals/lessons/fir-optimal) do this best, with degree $\sim\sqrt N$. Grover's lower bound appears again, by another road.
}
{ Sebuah kotak mengerjakan salah satu dari dua: nggak ada apa-apa, atau fase $\operatorname{diag}(1,e^{i\varphi})$. Berapa kali harus dipakai untuk membedakannya **pasti**? Untuk $\varphi=25^\circ$? ¦ A box does one of two things: nothing, or the phase $\operatorname{diag}(1,e^{i\varphi})$. How often must it be used to tell them apart **for certain**? For $\varphi=25^\circ$?
. Setelah $k$ pemakaian berturut-turut fasenya $k\varphi$ atau 0. Dari $\frac{|0\rangle+|1\rangle}{\sqrt2}$ keadaannya tegak lurus tepat saat $k\varphi=180^\circ$. Untuk $k\varphi>180^\circ$, pilih bobot awal lain: $p+(1-p)e^{ik\varphi}$ nggak bisa nol kecuali sudutnya tepat $180^\circ$, jadi selipkan putaran di antaranya supaya totalnya pas. ¦ After $k$ uses in a row the phase is $k\varphi$ or 0. From $\frac{|0\rangle+|1\rangle}{\sqrt2}$ the states are orthogonal exactly at $k\varphi=180^\circ$. For $k\varphi>180^\circ$, no weights help, since $p+(1-p)e^{ik\varphi}$ vanishes only at exactly $180^\circ$; insert rotations in between so that the total fits.
. Batas bawahnya: sudut antara dua keadaan bertambah paling banyak $\varphi$ dalam ukuran fase per pemakaian. Jadi $k=\left\lceil\frac{180^\circ}\varphi\right\rceil$. Untuk $25^\circ$: $\lceil7.2\rceil=8$. Bandingkan statistik: dengan satu pemakaian per foton, peluang salahnya nggak pernah nol. ¦ The lower bound: each use adds at most $\varphi$ to the spread of phases between the two. So $k=\left\lceil\frac{180^\circ}\varphi\right\rceil$. For $25^\circ$: $\lceil7.2\rceil=8$. Compare statistics: with one use per photon, the chance of error never reaches zero.
}
{ Fungsi $f=x_1x_2\oplus x_3x_4$ (mod 2). Hitung spektrumnya. Kenapa fungsi seperti ini disukai perancang sandi? ¦ Take $f=x_1x_2\oplus x_3x_4$ (mod 2). Find its spectrum. Why do designers of ciphers like such functions?
. Tandanya hasil kali, jadi spektrumnya juga: $\hat f(z)=\hat a(z_1z_2)\hat a(z_3z_4)$ dengan $|\hat a|=\frac12$. Semua $|\hat f(z)|=\frac14$: rata sempurna, 16 hasil sama mungkin. ¦ The signs multiply, so the spectrum does too: $\hat f(z)=\hat a(z_1z_2)\hat a(z_3z_4)$ with $|\hat a|=\frac12$. All $|\hat f(z)|=\frac14$: perfectly flat, 16 equally likely outcomes.
. $\hat f(z)$ besar berarti $f$ mirip fungsi linear $z\cdot x$, dan itu pintu masuk serangan linear. Karena $\sum\hat f^2=1$, nilai terbesarnya paling kecil $2^{-n/2}$, dan fungsi ini mencapainya. Fungsi seperti ini disebut fungsi bengkok (bent). ¦ A large $\hat f(z)$ means that $f$ resembles the linear function $z\cdot x$, the way in for linear attacks. As $\sum\hat f^2=1$, the largest is at least $2^{-n/2}$, and this function reaches that. Such functions are called bent.
}
? $f$ dari 3 bit bernilai 1 di tepat satu masukan. Peluang hasil 000? ¦ A function of 3 bits equals 1 on exactly one input. The chance of outcome 000?
+ $\frac9{16}$
- $\frac34$
- $\frac78$
- $\frac1{16}$
^ $\hat f(0)=1-\frac28=\frac34$, dikuadratkan. ¦ $\hat f(0)=1-\frac28=\frac34$, squared.
? Paritas 101 bit, pasti benar. Panggilan paling sedikit? ¦ The parity of 101 bits, for certain. The fewest calls?
+ 51
- 101
- 50
- 11
^ $\lceil50.5\rceil$.
? Peluang setelah 3 panggilan adalah polinomial berderajat paling besar? ¦ After 3 calls a probability is a polynomial of degree at most?
+ 6
- 3
- 9
- 8
^ $2T$.
? Yang keluar dari satu putaran rangkaian ini? ¦ What does one run of this circuit give?
+ Satu sampel $z$ ¦ One sample $z$
- Semua $\hat f(z)$ ¦ All $\hat f(z)$
- Nilai $f$ di semua titik ¦ The value of $f$ everywhere
- Koefisien terbesar ¦ The largest coefficient
^ Mengukur memberi satu label. ¦ Measuring gives one label.
? Batas panggilan nggak melarang algoritma Shor lebih cepat dari itu karena? ¦ Bounds on calls do not stop Shor's algorithm from beating them because?
+ Shor memakai struktur $a^x$ mod $N$, bukan kotak sembarang ¦ Shor uses the structure of $a^x$ mod $N$, not an arbitrary box
- Shor nggak memakai interferensi ¦ Shor uses no interference
- Shor boleh salah ¦ Shor may fail
- Batasnya cuma untuk $N$ kecil ¦ The bounds hold for small $N$ only
^ Kotak sembarang boleh berisi fungsi seburuk apa pun. ¦ An arbitrary box may hold the worst function there is.
? Spektrum mayoritas nol di 000. Artinya? ¦ The majority function has nothing at 000. That means?
+ Seimbang ¦ It is balanced
- Konstan ¦ It is constant
- Linear ¦ It is linear
- Berderajat 0 ¦ It has degree 0
^ $\hat f(0)=0$ tepat saat separuhnya 1. ¦ $\hat f(0)=0$ exactly when half the values are 1.
`),
];
