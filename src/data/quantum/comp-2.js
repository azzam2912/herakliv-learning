// Quantum computing, lessons 5 to 8: Simon, the quantum Fourier transform, phase estimation, Shor.
import { lesson } from '../notation.js';

export const QC_PERIOD = [
lesson('qc-simon', 'qc-periode', 'Algoritma Simon ¦ Simon\'s algorithm', 'Percepatan eksponensial pertama yang terbukti, dan cetak biru algoritma Shor. ¦ The first proven exponential speed-up, and the blueprint of Shor\'s algorithm.', String.raw`
. Soalnya: $f:\{0,1\}^n\to\{0,1\}^n$ punya **periode rahasia** $s\ne0$: $f(x)=f(y)$ tepat saat $y=x$ atau $y=x\oplus s$. Cari $s$. Fungsinya kelihatan acak, dan satu-satunya petunjuk adalah dua masukan yang hasilnya sama. ¦ The problem: $f:\{0,1\}^n\to\{0,1\}^n$ has a **secret period** $s\ne0$: $f(x)=f(y)$ exactly when $y=x$ or $y=x\oplus s$. Find $s$. The function looks random, and the only clue is two inputs with the same output.
# Mesin biasa kesulitan ¦ Ordinary machines struggle
{! Mesin biasa (boleh mengacak) yang menemukan $s$ dengan peluang $\ge\frac12$ butuh sekitar $2^{n/2}$ panggilan. ¦ An ordinary machine (allowed to toss coins) that finds $s$ with chance $\ge\frac12$ needs about $2^{n/2}$ calls.
. **Asumsi:** $s$ dipilih merata, dan label keluarannya acak. ¦ **Assumption:** $s$ is chosen uniformly, and the output labels are random.
. Selama belum ada dua hasil yang sama, jawabannya cuma label acak yang berbeda-beda: nggak bercerita apa pun selain "$s$ bukan $x_i\oplus x_j$". Setelah $k$ panggilan, paling banyak $\frac{k(k-1)}2$ calon tersingkir dari $2^n-1$. ¦ As long as no two results agree, the answers are just different random labels: they say nothing except "$s$ is not $x_i\oplus x_j$". After $k$ calls at most $\frac{k(k-1)}2$ of the $2^n-1$ candidates are ruled out.
. Jadi peluang sudah pernah melihat pasangan yang sama paling besar $\frac{k(k-1)}{2(2^n-1)}$. Kalau belum, tebakannya cuma satu dari sisa calon yang sama mungkin. Supaya $\ge\frac12$: $k^2\gtrsim2^n$. $\blacksquare$ ¦ So the chance of having seen a matching pair is at most $\frac{k(k-1)}{2(2^n-1)}$. Otherwise it can only guess one of the equally likely candidates left. For $\ge\frac12$: $k^2\gtrsim2^n$. $\blacksquare$
. Ini paradoks ulang tahun: tabrakan muncul setelah akar dari banyaknya kemungkinan. Jadi $2^{n/2}$ juga **cukup**. ¦ This is the birthday paradox: collisions show up after the square root of the number of possibilities. So $2^{n/2}$ is also **enough**.
. **Batas berlakunya:** kalau rumus $f$ diketahui, mungkin ada jalan pintas. Batas ini untuk kotak hitam. ¦ **Where it stops:** if the formula of $f$ is known there may be a short cut. This bound is for a black box.
}
# Mesin kuantum nggak ¦ A quantum machine does not
{! Satu putaran (Hadamard, satu panggilan, Hadamard, ukur) memberi $y$ yang acak merata di antara semua $y$ dengan $y\cdot s=0$ mod 2. Rata-rata kurang dari $n+1$ putaran cukup untuk menentukan $s$. ¦ One run (Hadamards, one call, Hadamards, measure) gives a $y$ that is uniformly random among all $y$ with $y\cdot s=0$ mod 2. On average fewer than $n+1$ runs determine $s$.
. **Asumsi:** orakelnya $|x\rangle|0\rangle\to|x\rangle|f(x)\rangle$ tanpa galat. ¦ **Assumption:** the oracle does $|x\rangle|0\rangle\to|x\rangle|f(x)\rangle$ without errors.
. Setelah panggilan, anggap daftar kedua diukur (boleh, karena nggak dipakai lagi: [aturan penundaan](#/quantum/lessons/qc-daftar)). Daftar pertama tinggal dua label dengan hasil yang sama: ¦ After the call, treat the second register as measured (allowed, since it is not used again: [deferral](#/quantum/lessons/qc-daftar)). The first register is left with the two labels that share this result:
= \frac{|x_0\rangle+|x_0\oplus s\rangle}{\sqrt2}\ \xrightarrow{H^{\otimes n}}\ \frac1{\sqrt{2^{n+1}}}\sum_y(-1)^{x_0\cdot y}\left[1+(-1)^{s\cdot y}\right]|y\rangle
. Kurungnya 2 kalau $s\cdot y=0$, dan **nol** kalau $s\cdot y=1$. Yang tersisa $2^{n-1}$ hasil, masing-masing dengan peluang $\frac4{2^{n+1}}=\frac1{2^{n-1}}$. $x_0$ yang acak dan nggak berguna cuma muncul sebagai tanda. ¦ The bracket is 2 if $s\cdot y=0$, and **zero** if $s\cdot y=1$. What remains is $2^{n-1}$ outcomes, each with probability $\frac4{2^{n+1}}=\frac1{2^{n-1}}$. The random, useless $x_0$ shows up only as a sign.
. Tiap $y$ satu persamaan linear untuk $s$. Kita butuh $n-1$ yang bebas linear. Kalau sudah ada $j$, yang baru gagal dengan peluang $2^{j-(n-1)}$. Rata-rata jumlah putaran: ¦ Every $y$ is one linear equation for $s$. We need $n-1$ independent ones. With $j$ in hand, a new one is wasted with probability $2^{j-(n-1)}$. The mean number of runs:
= \sum_{j=1}^{n-1}\frac1{1-2^{-j}}<(n-1)+1.607
. Lalu $s$ ditemukan dengan [eliminasi](#/math/lessons/la-eliminasi) mod 2. $\blacksquare$ ¦ Then $s$ follows by [elimination](#/math/lessons/la-eliminasi) mod 2. $\blacksquare$
. **Batas berlakunya:** janji periodenya harus berlaku di **semua** $x$. Kalau beberapa pasangan melenceng, sebagian $y$ salah dan persamaannya bertentangan. ¦ **Where it stops:** the promised period must hold for **all** $x$. If some pairs deviate, some $y$ are wrong and the equations contradict each other.
}
@ qc-d-simon Satu putaran Simon. Daftar kedua cuma dipakai untuk memilih pasangan, isinya nggak dibaca. ¦ One run of Simon. The second register only serves to select a pair; nobody reads it.
{= $n=3$, $s=110$. Hasil apa saja yang mungkin? Kalau muncul 110, lalu 001, apa $s$-nya? Dan kalau 111 lalu 111? ¦ $n=3$, $s=110$. Which outcomes are possible? If 110 appears and then 001, what is $s$? And if 111 and then 111?
. $y\cdot s=y_1\oplus y_2=0$: 000, 001, 110, 111, masing-masing $\frac14$. ¦ $y\cdot s=y_1\oplus y_2=0$: 000, 001, 110, 111, each $\frac14$.
. 110 memberi $s_1\oplus s_2=0$, 001 memberi $s_3=0$. Jadi $s=110$ ✓ (selain 000). Dua kali 111 cuma satu persamaan, $s_1\oplus s_2\oplus s_3=0$: masih ada tiga calon. Jalankan lagi. ¦ 110 gives $s_1\oplus s_2=0$ and 001 gives $s_3=0$. So $s=110$ ✓ (besides 000). Two 111s are only one equation, $s_1\oplus s_2\oplus s_3=0$: three candidates remain. Run again.
}
{= $n=100$. Bandingkan jumlah panggilannya. ¦ $n=100$. Compare the number of calls.
. Kuantum: rata-rata $99+1.607=100.6$. Biasa: $2^{50}=1.1\times10^{15}$, yaitu 13 hari di satu miliar panggilan per detik. ¦ Quantum: $99+1.607=100.6$ on average. Ordinary: $2^{50}=1.1\times10^{15}$, or 13 days at a billion calls per second.
. $n=200$: 200.6 melawan $1.3\times10^{30}$, 40 triliun tahun. ¦ $n=200$: 200.6 against $1.3\times10^{30}$, 40 trillion years.
}
& qc-persamaan Peluang persamaannya sudah cukup terhadap jumlah putaran. Penggeser: panjang $s$. Beberapa putaran tambahan selalu cukup. ¦ Chance that there are enough equations, against the number of runs. Slider: the length of $s$. A few extra runs are always enough.
# Resepnya ¦ The recipe
* Superposisi semua masukan. ¦ Superpose all inputs.
* Satu panggilan, supaya masukan yang "sekelompok" terkumpul. ¦ One call, so that inputs which "belong together" gather.
* Transformasi Fourier dari grupnya. Pergeseran acak $x_0$ jadi fase dan hilang. ¦ The Fourier transform of the group. The random shift $x_0$ becomes a phase and drops out.
* Ukur, kumpulkan persamaan, selesaikan di laptop. ¦ Measure, collect equations, solve them on a laptop.
. Shor memakai resep yang sama persis. Bedanya, grupnya bukan penjumlahan mod 2 per bit, tapi penjumlahan bilangan bulat, jadi Hadamard diganti [transformasi Fourier kuantum](#/quantum/lessons/qc-fourier). ¦ Shor uses exactly the same recipe. The difference: the group is not bitwise addition mod 2 but addition of integers, so the Hadamards give way to the [quantum Fourier transform](#/quantum/lessons/qc-fourier).
# Tantangan ¦ Challenges
{ Buktikan setelah $n-1+k$ putaran, peluang persamaannya masih kurang di bawah $2^{-k}$. ¦ Prove that after $n-1+k$ runs the chance of still lacking equations is below $2^{-k}$.
. Kalau kurang, semua $y$ jatuh di satu subruang berdimensi $n-2$ di dalam ruang berdimensi $n-1$. Subruang seperti itu ada $2^{n-1}-1$ (satu untuk tiap persamaan tambahan yang nggak nol). ¦ If so, all $y$ lie in one subspace of dimension $n-2$ within the space of dimension $n-1$. There are $2^{n-1}-1$ such subspaces (one per extra non-zero equation).
. Tiap $y$ jatuh di sana dengan peluang $\frac12$, jadi semuanya: $2^{-(n-1+k)}$. Jumlahkan: $(2^{n-1}-1)2^{-(n-1+k)}<2^{-k}$. $\blacksquare$ Sepuluh putaran tambahan memberi keyakinan 99.9% untuk $n$ berapa pun. ¦ Each $y$ falls there with chance $\frac12$, so all of them with $2^{-(n-1+k)}$. Add up: $(2^{n-1}-1)2^{-(n-1+k)}<2^{-k}$. $\blacksquare$ Ten extra runs give 99.9% confidence for any $n$.
}
{ Sandi Even-Mansour: $E(x)=P(x\oplus k_1)\oplus k_2$ dengan $P$ permutasi yang diketahui umum dan $k_1,k_2$ rahasia. Tunjukkan penyerang yang boleh bertanya ke $E$ **dalam superposisi** menemukan $k_1$ dengan sekitar $n$ pertanyaan. ¦ The Even-Mansour cipher: $E(x)=P(x\oplus k_1)\oplus k_2$ with a public permutation $P$ and secret $k_1,k_2$. Show that an attacker who may query $E$ **in superposition** finds $k_1$ with about $n$ queries.
. Ambil $f(x)=E(x)\oplus P(x)=P(x\oplus k_1)\oplus P(x)\oplus k_2$. Ganti $x\to x\oplus k_1$: dua suku pertama bertukar, jadi $f(x\oplus k_1)=f(x)$. Periodenya $k_1$. ¦ Take $f(x)=E(x)\oplus P(x)=P(x\oplus k_1)\oplus P(x)\oplus k_2$. Replace $x\to x\oplus k_1$: the first two terms swap, so $f(x\oplus k_1)=f(x)$. Its period is $k_1$.
. Simon menemukannya, lalu $k_2=E(0)\oplus P(k_1)$. (Tabrakan kebetulan di $f$ cuma menambah sedikit putaran.) Serangan biasa butuh sekitar $2^{n/2}$. Tapi hati-hati: di dunia nyata mesin sandinya berjalan di chip biasa dan nggak menjawab pertanyaan superposisi. ¦ Simon finds it, and then $k_2=E(0)\oplus P(k_1)$. (Accidental collisions in $f$ cost only a few more runs.) An ordinary attack takes about $2^{n/2}$. But take care: in the real world the cipher runs on an ordinary chip, which answers no superposed queries.
}
{ Sekarang $f$ punya **beberapa** periode: $f(x)=f(y)$ tepat saat $x\oplus y\in S$, dengan $S$ subruang berdimensi $m$. Apa yang keluar dari rangkaiannya, dan berapa persamaan yang dibutuhkan? ¦ Now $f$ has **several** periods: $f(x)=f(y)$ exactly when $x\oplus y\in S$, a subspace of dimension $m$. What comes out of the circuit, and how many equations are needed?
. Sisanya setelah panggilan $\frac1{\sqrt{2^m}}\sum_{s\in S}|x_0\oplus s\rangle$. Amplitudo $y$ sebanding dengan $\sum_{s\in S}(-1)^{s\cdot y}$. Kalau ada satu $s_1$ dengan $s_1\cdot y=1$, memasangkan $s$ dengan $s\oplus s_1$ membuatnya nol. Jadi $y\in S^\perp$, berdimensi $n-m$. ¦ After the call $\frac1{\sqrt{2^m}}\sum_{s\in S}|x_0\oplus s\rangle$ remains. The amplitude of $y$ is proportional to $\sum_{s\in S}(-1)^{s\cdot y}$. If a single $s_1$ has $s_1\cdot y=1$, pairing $s$ with $s\oplus s_1$ makes it vanish. So $y\in S^\perp$, of dimension $n-m$.
. Butuh $n-m$ persamaan bebas, lalu $S=(S^\perp)^\perp$. Ini **masalah subgrup tersembunyi**. Grup komutatif selesai semuanya. Untuk grup permutasi, yang akan menyelesaikan kesamaan graf, belum ada yang tahu caranya. ¦ We need $n-m$ independent equations, and then $S=(S^\perp)^\perp$. This is the **hidden subgroup problem**. For commutative groups it is solved. For permutation groups, which would settle graph isomorphism, nobody knows how.
}
? $n=4$, $s=1010$. Mana yang mungkin muncul? ¦ $n=4$, $s=1010$. Which can appear?
+ 1111
- 1000
- 0010
- 1101
^ $y_1\oplus y_3=0$.
? Berapa peluang satu hasil tertentu yang boleh, untuk $n=5$? ¦ The probability of one particular allowed outcome for $n=5$?
+ $\frac1{16}$
- $\frac1{32}$
- $\frac15$
- $\frac1{31}$
^ $2^{-(n-1)}$.
? Kenapa $x_0$ yang acak nggak mengganggu? ¦ Why does the random $x_0$ do no harm?
+ Ia cuma mengubah tanda amplitudo ¦ It changes only the sign of amplitudes
- Ia selalu nol ¦ It is always zero
- Ia diukur di akhir ¦ It is measured at the end
- Ia sama dengan $s$ ¦ It equals $s$
^ $(-1)^{x_0\cdot y}$ hilang saat dikuadratkan. ¦ $(-1)^{x_0\cdot y}$ disappears when squared.
? Tanpa Hadamard kedua, mengukur daftar pertama memberi? ¦ Without the second Hadamards, measuring the first register gives?
+ Satu $x$ acak, tanpa informasi tentang $s$ ¦ One random $x$, with no information about $s$
- $s$ langsung ¦ $s$ directly
- Dua label sekaligus ¦ Both labels at once
- $y$ dengan $y\cdot s=0$ ¦ A $y$ with $y\cdot s=0$
^ Pasangannya hilang saat diukur. ¦ The partner is lost on measuring.
? $n=60$. Panggilan mesin biasa kira-kira? ¦ $n=60$. Roughly how many calls for an ordinary machine?
+ $10^9$
- 60
- $10^{18}$
- 3600
^ $2^{30}$.
? Peluang hasil pertama berguna (bukan 0) untuk $n=3$? ¦ The chance that the first outcome is useful (not 0) for $n=3$?
+ $\frac34$
- $\frac12$
- $\frac14$
- $\frac78$
^ Tiga dari empat hasil yang boleh. ¦ Three of the four allowed outcomes.
`),
lesson('qc-fourier', 'qc-periode', 'Transformasi Fourier kuantum ¦ The quantum Fourier transform', 'FFT memakai jutaan perkalian untuk 20 bit. Versi kuantumnya 210 gerbang. Tapi ada harganya. ¦ For 20 bits the FFT uses millions of multiplications. The quantum version takes 210 gates. But there is a price.', String.raw`
. Transformasi yang sama dengan [DFT](#/signals/lessons/dft), sekarang bekerja pada amplitudo $N=2^n$ label. Tandanya plus di pangkatnya, mengikuti kebiasaan di bidang ini. ¦ The same transform as the [DFT](#/signals/lessons/dft), now acting on the amplitudes of $N=2^n$ labels. The exponent carries a plus sign, as is the custom in this field.
= F|x\rangle=\frac1{\sqrt N}\sum_{k=0}^{N-1}e^{2\pi ixk/N}|k\rangle
# Rumus hasil kali ¦ The product formula
{! $F|x\rangle$ selalu hasil kali $n$ qubit yang terpisah: $\displaystyle F|x\rangle=\bigotimes_{l=1}^n\frac{|0\rangle+e^{2\pi ix/2^l}|1\rangle}{\sqrt2}$. Jadi $F$ dikerjakan oleh $n$ Hadamard dan $\frac{n(n-1)}2$ fase terkendali, ditambah penukaran urutan. ¦ $F|x\rangle$ is always a product of $n$ separate qubits: $\displaystyle F|x\rangle=\bigotimes_{l=1}^n\frac{|0\rangle+e^{2\pi ix/2^l}|1\rangle}{\sqrt2}$. So $F$ takes $n$ Hadamards and $\frac{n(n-1)}2$ controlled phases, plus reversing the order.
. **Asumsi:** $N=2^n$, dan fase terkendali $R_j=\operatorname{diag}(1,e^{2\pi i/2^j})$ tersedia. ¦ **Assumption:** $N=2^n$, and the controlled phases $R_j=\operatorname{diag}(1,e^{2\pi i/2^j})$ are available.
. Tulis $k$ dalam bit: $k=\sum_lk_l2^{n-l}$, jadi $\frac kN=\sum_l\frac{k_l}{2^l}$. Pangkat dari jumlah adalah hasil kali: ¦ Write $k$ in bits: $k=\sum_lk_l2^{n-l}$, so $\frac kN=\sum_l\frac{k_l}{2^l}$. The exponential of a sum is a product:
= \frac1{\sqrt N}\sum_{k_1,\ldots,k_n}\prod_le^{2\pi ixk_l/2^l}|k_1\ldots k_n\rangle=\bigotimes_l\frac1{\sqrt2}\sum_{k_l=0}^1e^{2\pi ixk_l/2^l}|k_l\rangle
. **Rangkaiannya.** Di $e^{2\pi ix/2^l}$ cuma $l$ bit terakhir $x$ yang berpengaruh, karena bagian bulatnya hilang. Untuk $l=n$, fasenya $2\pi\cdot0.x_1x_2\ldots x_n$ dalam pecahan biner. Hadamard di qubit $x_1$ memberi $0.x_1$ (tanda minus kalau $x_1=1$), lalu $R_2$ terkendali $x_2$ menambah $0.0x_2$, dan seterusnya sampai $R_n$. ¦ **The circuit.** In $e^{2\pi ix/2^l}$ only the last $l$ bits of $x$ matter, since whole turns drop out. For $l=n$ the phase is $2\pi\cdot0.x_1x_2\ldots x_n$ as a binary fraction. A Hadamard on qubit $x_1$ gives $0.x_1$ (a minus sign if $x_1=1$), then $R_2$ controlled by $x_2$ adds $0.0x_2$, and so on up to $R_n$.
. Qubit kedua: Hadamard dan $n-2$ fase, dan seterusnya. Jumlahnya $n+\frac{n(n-1)}2=\frac{n(n+1)}2$. Hasilnya muncul dengan urutan terbalik, sama seperti urutan bit terbalik di [FFT](#/signals/lessons/fft-dit). $\blacksquare$ ¦ The second qubit: a Hadamard and $n-2$ phases, and so on. Together $n+\frac{n(n-1)}2=\frac{n(n+1)}2$. The result comes out in reverse order, just like bit reversal in the [FFT](#/signals/lessons/fft-dit). $\blacksquare$
. **Batas berlakunya:** masukan yang berupa superposisi menghasilkan keluaran yang terbelit. Yang terpisah cuma $F$ dari **satu** label. ¦ **Where it stops:** a superposed input gives an entangled output. Only $F$ of a **single** label is a product.
}
@ qc-d-fourier Transformasi Fourier tiga qubit. $R_2$ memberi fase 90°, $R_3$ 45°. Hasilnya dibaca dari bawah ke atas. ¦ The Fourier transform on three qubits. $R_2$ is a phase of 90°, $R_3$ of 45°. Read the result from bottom to top.
{= $N=4$, masukan $|1\rangle$. Hitung langsung dan lewat rumus hasil kali. ¦ $N=4$, input $|1\rangle$. Work it out directly and with the product formula.
. Langsung: $\frac12\left(|0\rangle+i|1\rangle-|2\rangle-i|3\rangle\right)$. ¦ Directly: $\frac12\left(|0\rangle+i|1\rangle-|2\rangle-i|3\rangle\right)$.
. Hasil kali: $l=1$ punya fase $e^{i\pi}=-1$, $l=2$ fase $i$: $\frac{|0\rangle-|1\rangle}{\sqrt2}\otimes\frac{|0\rangle+i|1\rangle}{\sqrt2}=\frac12(|00\rangle+i|01\rangle-|10\rangle-i|11\rangle)$ ✓. ¦ Product: $l=1$ has the phase $e^{i\pi}=-1$ and $l=2$ the phase $i$: $\frac{|0\rangle-|1\rangle}{\sqrt2}\otimes\frac{|0\rangle+i|1\rangle}{\sqrt2}=\frac12(|00\rangle+i|01\rangle-|10\rangle-i|11\rangle)$ ✓.
}
{= Bandingkan ongkos untuk $n=20$ dengan FFT. Lalu jelaskan kenapa komputer kuantum nggak menggantikan FFT di radio. ¦ Compare the cost for $n=20$ with the FFT. Then explain why quantum computers will not replace the FFT in radios.
. Kuantum: $\frac{20\cdot21}2=210$ gerbang. FFT: $\frac N2\log_2N=10.5$ juta perkalian. ¦ Quantum: $\frac{20\cdot21}2=210$ gates. FFT: $\frac N2\log_2N=10.5$ million multiplications.
. Tapi hasilnya ada di **amplitudo**. Mengukur memberi satu $k$ dengan peluang $|\hat c_k|^2$, bukan daftar $\hat c_k$. Dan memasukkan sejuta sampel sinyal ke amplitudo butuh sekitar sejuta langkah. QFT cuma menang kalau masukannya dibuat oleh perhitungan, dan yang dicari ada di **letak puncak**. ¦ But the result sits in **amplitudes**. Measuring gives one $k$ with probability $|\hat c_k|^2$, not the list $\hat c_k$. And loading a million signal samples into amplitudes takes about a million steps. The QFT wins only when its input is made by a computation and the answer is in **where the peaks are**.
}
# Mencari periode ¦ Finding a period
{! Kalau $r$ membagi $N$, keadaan periodik $\sqrt{\frac rN}\sum_j|x_0+jr\rangle$ berubah oleh $F$ menjadi $r$ puncak di kelipatan $\frac Nr$, masing-masing berpeluang $\frac1r$, **berapa pun** $x_0$. ¦ If $r$ divides $N$, the periodic state $\sqrt{\frac rN}\sum_j|x_0+jr\rangle$ is turned by $F$ into $r$ peaks at the multiples of $\frac Nr$, each with probability $\frac1r$, **whatever** $x_0$ is.
. **Asumsi:** $r$ membagi $N$ tepat. Kasus umum menyusul di [algoritma Shor](#/quantum/lessons/qc-shor). ¦ **Assumption:** $r$ divides $N$ exactly. The general case follows in [Shor's algorithm](#/quantum/lessons/qc-shor).
. Amplitudo $|k\rangle$: ¦ The amplitude of $|k\rangle$:
= \sqrt{\frac rN}\frac1{\sqrt N}\,e^{2\pi ix_0k/N}\sum_{j=0}^{N/r-1}e^{2\pi ijrk/N}
. Kalau $\frac{rk}N$ bulat, semua suku 1 dan jumlahnya $\frac Nr$: besarnya $\frac{\sqrt r}N\cdot\frac Nr=\frac1{\sqrt r}$. Kalau nggak, itu deret geometri satu putaran penuh: nol. $x_0$ cuma jadi fase. $\blacksquare$ ¦ If $\frac{rk}N$ is whole, all terms are 1 and the sum is $\frac Nr$: size $\frac{\sqrt r}N\cdot\frac Nr=\frac1{\sqrt r}$. Otherwise it is a geometric series over full turns: zero. $x_0$ only becomes a phase. $\blacksquare$
. Ini sisir yang berubah jadi sisir, seperti di [sampling](#/signals/lessons/sampling): makin jarang di satu sisi, makin rapat di sisi lain. ¦ This is a comb turning into a comb, as in [sampling](#/signals/lessons/sampling): the wider apart on one side, the closer on the other.
. **Batas berlakunya:** kita dapat $k=\frac{sN}r$ dengan $s$ **acak**. Kalau $s$ dan $r$ punya faktor bersama, pecahannya menyusut dan $r$ terbaca terlalu kecil. ¦ **Where it stops:** we get $k=\frac{sN}r$ with a **random** $s$. If $s$ and $r$ share a factor, the fraction cancels and $r$ is read too small.
}
# Fase kecil boleh dibuang ¦ Tiny phases can go
{! Membuang semua $R_j$ dengan $j>m$ menggeser hasil paling banyak $\frac{2\pi n}{2^m}$. Jadi cukup sekitar $n\log_2n$ gerbang. ¦ Dropping every $R_j$ with $j>m$ moves the result by at most $\frac{2\pi n}{2^m}$. So about $n\log_2n$ gates are enough.
. **Asumsi:** jarak uniter terburuk $E$ dari [materi kedua](#/quantum/lessons/qc-daftar), yang cuma menjumlah. ¦ **Assumption:** the worst-case distance $E$ from [lesson two](#/quantum/lessons/qc-daftar), which only adds.
. Satu $R_j$ yang dibuang: $E=|1-e^{2\pi i/2^j}|\le\frac{2\pi}{2^j}$. Yang sejenis ada $n-j+1<n$. Jumlahnya $<2\pi n\sum_{j>m}2^{-j}=\frac{2\pi n}{2^m}$. $\blacksquare$ ¦ One dropped $R_j$: $E=|1-e^{2\pi i/2^j}|\le\frac{2\pi}{2^j}$. There are $n-j+1<n$ of a kind. In total $<2\pi n\sum_{j>m}2^{-j}=\frac{2\pi n}{2^m}$. $\blacksquare$
. Untuk $n=2048$ dan $m=20$: jaraknya 0.012, dan gerbangnya 40 770, bukan 2 098 176. Untung begitu, karena nggak ada mesin yang bisa memutar tepat $2\pi/2^{2048}$. ¦ For $n=2048$ and $m=20$: a distance of 0.012, with 40 770 gates instead of 2 098 176. Just as well, since no machine can rotate by exactly $2\pi/2^{2048}$.
. **Batas berlakunya:** $m$ harus tumbuh seperti $\log_2n$. Dengan $m$ tetap, galatnya naik terus bersama $n$. ¦ **Where it stops:** $m$ has to grow like $\log_2n$. With fixed $m$ the error keeps rising with $n$.
}
# Tantangan ¦ Challenges
{ (Griffiths-Niu) Kalau QFT langsung diikuti pengukuran, tunjukkan **nggak ada** gerbang dua qubit yang diperlukan. ¦ (Griffiths-Niu) If the QFT is followed at once by measurement, show that **no** two-qubit gate is needed.
. $R_j$ terkendali itu diagonal dan simetris: nggak ada bedanya qubit mana yang disebut kendali. Pilih sebagai kendali qubit yang sudah selesai kena Hadamard. Sesudah itu qubit tersebut cuma dipakai sebagai kendali, jadi boleh diukur **dulu** ([penundaan](#/quantum/lessons/qc-daftar)). ¦ A controlled $R_j$ is diagonal and symmetric: it does not matter which qubit is called the control. Pick the one that has already had its Hadamard. From then on it serves only as a control, so it may be measured **first** ([deferral](#/quantum/lessons/qc-daftar)).
. Ukur qubit pertama, putar yang kedua sesuai hasilnya, ukur, dan seterusnya: $n$ Hadamard dan $n$ putaran satu qubit yang sudutnya dihitung komputer biasa. Dengan memakai ulang satu qubit, seluruh daftar kendali Shor cukup satu qubit. $\blacksquare$ ¦ Measure the first qubit, turn the second according to the result, measure it, and so on: $n$ Hadamards and $n$ one-qubit rotations with angles worked out by an ordinary computer. By reusing one qubit, the whole control register of Shor shrinks to a single qubit. $\blacksquare$
}
{ Apa $F^2$ dan $F^4$? Cari nilai eigen $F$, dan banyaknya masing-masing untuk $N=4$. ¦ What are $F^2$ and $F^4$? Find the eigenvalues of $F$, and how often each occurs for $N=4$.
. $F^2|x\rangle=\frac1N\sum_{k,m}e^{2\pi ik(x+m)/N}|m\rangle=|-x\bmod N\rangle$. Jadi $F^4=1$, dan nilai eigennya di antara $1,-1,i,-i$. ¦ $F^2|x\rangle=\frac1N\sum_{k,m}e^{2\pi ik(x+m)/N}|m\rangle=|-x\bmod N\rangle$. So $F^4=1$, and the eigenvalues lie among $1,-1,i,-i$.
. $N=4$: $\operatorname{tr}F=\frac12(1+i+1+i)=1+i$. $\operatorname{tr}F^2=2$ (0 dan 2 tetap di tempat). Dengan jumlah $a,b,c,d$ untuk $1,-1,i,-i$: $a+b=3$, $c+d=1$, $a-b=1$, $c-d=1$. Jadi $1,1,-1,i$. ¦ $N=4$: $\operatorname{tr}F=\frac12(1+i+1+i)=1+i$. $\operatorname{tr}F^2=2$ (0 and 2 stay put). With counts $a,b,c,d$ for $1,-1,i,-i$: $a+b=3$, $c+d=1$, $a-b=1$, $c-d=1$. So $1,1,-1,i$.
}
{ Rancang penjumlah $|x\rangle\to|x+a\bmod N\rangle$ tanpa bit simpanan sama sekali. Berapa gerbang di antara $F$ dan $F^{-1}$? ¦ Design an adder $|x\rangle\to|x+a\bmod N\rangle$ with no carry bits at all. How many gates sit between $F$ and $F^{-1}$?
. $F|x+a\rangle$ sama dengan $F|x\rangle$ yang tiap $|k\rangle$-nya dikali $e^{2\pi iak/N}$ (sifat geser). Pangkatnya terpecah per bit $k$, jadi itu $n$ fase satu qubit. ¦ $F|x+a\rangle$ equals $F|x\rangle$ with every $|k\rangle$ multiplied by $e^{2\pi iak/N}$ (the shift property). The exponent splits over the bits of $k$, so this is $n$ one-qubit phases.
. Jadi $F$, $n$ fase, $F^{-1}$. Nggak ada simpanan, karena simpanannya tersimpan di fase. Kalau $a$ juga daftar qubit, fasenya jadi terkendali: $\frac{n(n+1)}2$. $\blacksquare$ ¦ So $F$, $n$ phases, $F^{-1}$. No carries, because they live in the phases. If $a$ is a register as well, the phases become controlled: $\frac{n(n+1)}2$. $\blacksquare$
}
? $F|0\rangle$?
+ Superposisi merata, tanpa fase ¦ The uniform superposition, no phases
- $|0\rangle$
- $|N-1\rangle$
- Selang-seling $\pm$ ¦ Alternating $\pm$
^ $e^0=1$ di semua $k$. ¦ $e^0=1$ at every $k$.
? $n=8$: jumlah gerbang tanpa penukaran? ¦ $n=8$: the number of gates without swaps?
+ 36
- 28
- 64
- 1024
^ $\frac{8\cdot9}2$.
? $N=64$, periode $r=8$. Di mana puncaknya? ¦ $N=64$, period $r=8$. Where are the peaks?
+ Kelipatan 8 ¦ Multiples of 8
- Kelipatan 64 ¦ Multiples of 64
- Cuma di 8 ¦ Only at 8
- Kelipatan 7 ¦ Multiples of 7
^ $\frac{64}8=8$.
? Terbaca $k=48$ dari $N=64$, $r=8$. Pecahan $\frac k N$ yang disederhanakan memberi penyebut? ¦ Reading $k=48$ with $N=64$, $r=8$. In lowest terms $\frac kN$ has which denominator?
+ 4
- 8
- 6
- 3
^ $\frac{48}{64}=\frac34$: $s=6$ dan 8 punya faktor bersama. ¦ $\frac{48}{64}=\frac34$: $s=6$ and 8 share a factor.
? Galat QFT hampiran dengan $n=100$, $m=12$, paling banyak? ¦ The error of the approximate QFT with $n=100$, $m=12$ is at most?
+ 0.15
- 0.02
- 1.5
- 0.0015
^ $\frac{2\pi\cdot100}{4096}$.
? Kenapa QFT nggak memberi spektrum sinyal sekali jalan? ¦ Why does the QFT not deliver a signal's spectrum in one go?
+ Mengukur cuma memberi satu $k$ ¦ Measuring yields only one $k$
- Ia nggak uniter ¦ It is not unitary
- Ia cuma untuk $N=2^n$ ¦ It works for $N=2^n$ only
- Hasilnya terbalik urutannya ¦ The order of the result is reversed
^ Amplitudo nggak bisa dibaca sekaligus. ¦ Amplitudes cannot be read all at once.
`),
lesson('qc-fase', 'qc-periode', 'Penaksiran fase ¦ Phase estimation', 'Mengubah fase, yang nggak terlihat, jadi angka biner yang bisa dibaca. ¦ Turning a phase, which nobody can see, into a binary number that can be read.', String.raw`
. Diketahui uniter $U$ dan satu vektor eigennya: $U|u\rangle=e^{2\pi i\varphi}|u\rangle$, dengan $0\le\varphi<1$. Cari $\varphi$. Banyak soal menyamar jadi soal ini: orde di algoritma Shor, energi molekul, jumlah jawaban di Grover. ¦ Given a unitary $U$ and an eigenvector: $U|u\rangle=e^{2\pi i\varphi}|u\rangle$, with $0\le\varphi<1$. Find $\varphi$. Many problems are this one in disguise: the order in Shor's algorithm, the energy of a molecule, the number of answers in Grover.
# Rangkaiannya ¦ The circuit
. Siapkan $t$ qubit di $|+\rangle$. Qubit ke-$j$ mengendalikan $U^{2^j}$. Karena $|u\rangle$ vektor eigen, daftar bawah nggak berubah dan fasenya **menendang** ke atas: ¦ Prepare $t$ qubits in $|+\rangle$. Qubit $j$ controls $U^{2^j}$. As $|u\rangle$ is an eigenvector, the lower register never changes and the phase **kicks back** to the top:
= \frac1{\sqrt{2^t}}\sum_{x=0}^{2^t-1}e^{2\pi i\varphi x}|x\rangle
. Kalau $\varphi=\frac k{2^t}$ tepat, ini persis $F|k\rangle$. Jadi $F^{-1}$ mengembalikan $|k\rangle$, dan mengukur memberi $\varphi$ dalam biner, pasti. ¦ If $\varphi=\frac k{2^t}$ exactly, this is $F|k\rangle$. So $F^{-1}$ returns $|k\rangle$, and measuring gives $\varphi$ in binary, with certainty.
@ qc-d-fase Penaksiran fase dengan tiga qubit pencacah. Daftar bawah tetap di $|u\rangle$ dari awal sampai akhir. ¦ Phase estimation with three counting qubits. The lower register stays in $|u\rangle$ from start to end.
{! Untuk $\varphi$ sebarang, hasil $k$ muncul dengan peluang $P(k)=\dfrac{\sin^2(\pi\delta)}{4^t\sin^2(\pi\delta/2^t)}$, $\delta=2^t\varphi-k$. Bilangan $k$ terdekat selalu punya peluang $\ge\frac4{\pi^2}=0.405$. ¦ For any $\varphi$ the outcome $k$ has probability $P(k)=\dfrac{\sin^2(\pi\delta)}{4^t\sin^2(\pi\delta/2^t)}$, $\delta=2^t\varphi-k$. The nearest $k$ always has probability $\ge\frac4{\pi^2}=0.405$.
. **Asumsi:** $|u\rangle$ benar-benar vektor eigen dan gerbangnya tepat. ¦ **Assumption:** $|u\rangle$ really is an eigenvector and the gates are exact.
. Amplitudo $|k\rangle$ setelah $F^{-1}$ adalah deret geometri: ¦ The amplitude of $|k\rangle$ after $F^{-1}$ is a geometric series:
= \frac1{2^t}\sum_xe^{2\pi ix(\varphi-k/2^t)}=\frac1{2^t}\cdot\frac{e^{2\pi i\delta}-1}{e^{2\pi i\delta/2^t}-1}
. $|e^{i\theta}-1|=2|\sin\frac\theta2|$ memberi rumusnya. Ini kernel yang sama dengan [kebocoran spektrum](#/signals/lessons/analisis-spektrum) di DFT: jendela kotak, sinyal di antara dua bin. ¦ $|e^{i\theta}-1|=2|\sin\frac\theta2|$ gives the formula. It is the same kernel as [spectral leakage](#/signals/lessons/analisis-spektrum) in the DFT: a rectangular window, a tone between two bins.
. $k$ terdekat punya $|\delta|\le\frac12$. Pakai $\sin x\le x$ di penyebut: $P\ge\left(\frac{\sin\pi\delta}{\pi\delta}\right)^2$, yang turun sampai $\left(\frac{1}{\pi/2}\right)^2=\frac4{\pi^2}$ di $\delta=\frac12$. $\blacksquare$ ¦ The nearest $k$ has $|\delta|\le\frac12$. Use $\sin x\le x$ in the denominator: $P\ge\left(\frac{\sin\pi\delta}{\pi\delta}\right)^2$, which falls to $\left(\frac{1}{\pi/2}\right)^2=\frac4{\pi^2}$ at $\delta=\frac12$. $\blacksquare$
. **Batas berlakunya:** di $\delta=\frac12$ dua tetangga sama kuat: bersama-sama 0.81. ¦ **Where it stops:** at $\delta=\frac12$ two neighbours are equally strong: together 0.81.
}
& qc-bacaan Peluang tiap hasil $k$ dari 4 qubit pencacah. Geser $\varphi$: tepat di kelipatan $\frac1{16}$ cuma ada satu puncak, di antaranya ada ekor. ¦ The probability of each outcome $k$ of 4 counting qubits. Move $\varphi$: at multiples of $\frac1{16}$ there is a single peak, in between there are tails.
{= $\varphi=0.3$ dengan 3 qubit. Peluang hasil 2 dan 3? ¦ $\varphi=0.3$ with 3 qubits. The probabilities of outcomes 2 and 3?
. $8\varphi=2.4$. $k=2$: $\delta=0.4$, $P=\frac{\sin^2(72^\circ)}{64\sin^2(9^\circ)}=\frac{0.9045}{1.566}=0.578$. $k=3$: $\delta=-0.6$, $\frac{0.9045}{64\sin^2(13.5^\circ)}=0.259$. ¦ $8\varphi=2.4$. $k=2$: $\delta=0.4$, $P=\frac{\sin^2(72^\circ)}{64\sin^2(9^\circ)}=\frac{0.9045}{1.566}=0.578$. $k=3$: $\delta=-0.6$, $\frac{0.9045}{64\sin^2(13.5^\circ)}=0.259$.
. Sisa 16% tersebar di enam hasil lain. Ekornya turun lambat, seperti $\frac1{\delta^2}$. ¦ The other 16% is spread over six outcomes. The tails fall slowly, like $\frac1{\delta^2}$.
}
# Berapa qubit yang cukup ¦ How many qubits are enough
{! Untuk $\varphi$ yang benar sampai $m$ bit dengan peluang $\ge1-\varepsilon$, cukup $t=m+\left\lceil\log_2\left(2+\frac1{2\varepsilon}\right)\right\rceil$. ¦ To get $\varphi$ right to $m$ bits with probability $\ge1-\varepsilon$, $t=m+\left\lceil\log_2\left(2+\frac1{2\varepsilon}\right)\right\rceil$ is enough.
. **Asumsi:** seperti di atas. "Benar sampai $m$ bit" berarti salahnya $<2^{-m}$. ¦ **Assumption:** as above. "Right to $m$ bits" means an error $<2^{-m}$.
. Misalkan $b$ bagian bulat $2^t\varphi$ dan $\delta$ sisanya. Untuk hasil $b+l$: dari $|e^{i\theta}-1|\ge\frac{2|\theta|}\pi$ dan pembilang $\le2$, amplitudonya $\le\frac1{2|l-\delta|}$. ¦ Let $b$ be the whole part of $2^t\varphi$ and $\delta$ the rest. For outcome $b+l$: from $|e^{i\theta}-1|\ge\frac{2|\theta|}\pi$ and a numerator $\le2$, the amplitude is $\le\frac1{2|l-\delta|}$.
. Peluang salah lebih dari $e$: jumlahkan kedua ekor, ¦ The chance of being off by more than $e$: add both tails,
= P\le\frac14\left[\sum_{l\le-e-1}\frac1{(l-\delta)^2}+\sum_{l\ge e+1}\frac1{(l-\delta)^2}\right]\le\frac12\sum_{l=e}^\infty\frac1{l^2}\le\frac1{2(e-1)}
. Kelebihan $p=t-m$ qubit memberi ruang $e=2^p-1$. $\frac1{2(2^p-2)}\le\varepsilon$ menghasilkan rumusnya. $\blacksquare$ ¦ With $p=t-m$ spare qubits there is room for $e=2^p-1$. $\frac1{2(2^p-2)}\le\varepsilon$ gives the formula. $\blacksquare$
. **Batas berlakunya:** batas ini longgar. Dan qubit pencacah murah; yang mahal pemakaian $U$: $2^t-1$ kali, dua kali lipat per bit. ¦ **Where it stops:** the bound is generous. And counting qubits are cheap; what costs is using $U$: $2^t-1$ times, doubling with every bit.
}
{= Ingin 10 bit dengan peluang 99%. Berapa $t$ dan berapa pemakaian $U$? Bandingkan dengan [uji Hadamard](#/quantum/lessons/qc-daftar). ¦ We want 10 bits with probability 99%. What are $t$ and the number of uses of $U$? Compare with the [Hadamard test](#/quantum/lessons/qc-daftar).
. $2+\frac1{0.02}=52$, $\log_2$-nya 5.7, jadi $t=16$ dan $2^{16}-1=65\,535$ pemakaian. ¦ $2+\frac1{0.02}=52$, whose $\log_2$ is 5.7, so $t=16$ and $2^{16}-1=65\,535$ uses.
. Uji Hadamard mengukur $\cos2\pi\varphi$ dengan galat $\frac1{\sqrt K}$. Untuk $\Delta\varphi=2^{-10}$ di lereng tercuram: $\Delta=2\pi2^{-10}=0.0061$, jadi $K=26\,600$ untuk satu simpangan baku, dan 6.6 kali lipatnya, 176 ribu, untuk 99%. Selisihnya melebar cepat: tiap bit tambahan mengalikan yang satu dengan 2, yang lain dengan 4. ¦ The Hadamard test measures $\cos2\pi\varphi$ with error $\frac1{\sqrt K}$. For $\Delta\varphi=2^{-10}$ on the steepest slope: $\Delta=2\pi2^{-10}=0.0061$, so $K=26\,600$ for one standard deviation, and 6.6 times that, 176 thousand, for 99%. The gap widens fast: each extra bit multiplies one by 2 and the other by 4.
}
# Tantangan ¦ Challenges
{ Masukannya bukan vektor eigen, tapi campuran $\sum_jc_j|u_j\rangle$. Apa yang terbaca? Lalu: energi dasar molekul mau diketahui sampai 1.6 mHartree (ketelitian kimia). Berapa lama molekulnya harus disimulasikan berevolusi? ¦ The input is no eigenvector but a mixture $\sum_jc_j|u_j\rangle$. What is read? Then: we want the ground energy of a molecule to 1.6 mHartree (chemical accuracy). How long must its evolution be simulated?
. Rangkaiannya linear, jadi keluarannya $\sum_jc_j|\tilde\varphi_j\rangle|u_j\rangle$. Terbaca satu $\varphi_j$ dengan peluang $|c_j|^2$, dan daftar bawah **jadi** $|u_j\rangle$. Tebakan awal yang tumpang tindihnya 10% cukup: rata-rata 10 kali ulang. ¦ The circuit is linear, so the output is $\sum_jc_j|\tilde\varphi_j\rangle|u_j\rangle$. One $\varphi_j$ is read, with probability $|c_j|^2$, and the lower register **becomes** $|u_j\rangle$. A first guess with 10% overlap will do: 10 tries on average.
. $U=e^{-iHT/\hbar}$, dan perbedaan fase satu putaran penuh harus sepadan dengan ketelitiannya: $T=\frac{2\pi\hbar}{\Delta E}$. $\Delta E=1.6\times10^{-3}\cdot4.36\times10^{-18}$ J memberi $T=95$ fs. Bukan waktu komputernya, tapi waktu di dunia molekulnya: beberapa getaran ikatan. ¦ $U=e^{-iHT/\hbar}$, and one full turn of phase must match the precision: $T=\frac{2\pi\hbar}{\Delta E}$. $\Delta E=1.6\times10^{-3}\cdot4.36\times10^{-18}$ J gives $T=95$ fs. That is not computer time, but time in the molecule's world: a few vibrations of a bond.
}
{ Buktikan nggak ada cara yang jauh lebih hemat: untuk membedakan $\varphi$ dari $\varphi+\Delta$ dengan peluang benar 90%, $U$ harus dipakai paling sedikit $\frac{0.064}\Delta$ kali. ¦ Prove that nothing does much better: to tell $\varphi$ from $\varphi+\Delta$ with 90% success, $U$ must be used at least $\frac{0.064}\Delta$ times.
. Mengganti $U$ dengan $U'$ mengubah tiap pemakaian sebesar $E=|e^{2\pi i\Delta}-1|\le2\pi\Delta$. Setelah $K$ pemakaian (dengan gerbang lain sebarang di antaranya) jaraknya $\le2\pi K\Delta$, dan setiap peluang bergeser $\le4\pi K\Delta$. ¦ Replacing $U$ by $U'$ changes each use by $E=|e^{2\pi i\Delta}-1|\le2\pi\Delta$. After $K$ uses (with any other gates in between) the distance is $\le2\pi K\Delta$, and every probability shifts by $\le4\pi K\Delta$.
. Peluang menjawab "$\varphi$" harus turun dari 0.9 ke 0.1: $0.8\le4\pi K\Delta$, jadi $K\ge\frac{0.0637}\Delta$. $\blacksquare$ Ini **batas Heisenberg**: galat $\propto\frac1K$, bukan $\frac1{\sqrt K}$, dan nggak bisa lebih baik. ¦ The chance of answering "$\varphi$" must drop from 0.9 to 0.1: $0.8\le4\pi K\Delta$, so $K\ge\frac{0.0637}\Delta$. $\blacksquare$ This is the **Heisenberg limit**: an error $\propto\frac1K$ rather than $\frac1{\sqrt K}$, and nothing beats it.
}
{ (Kitaev) Kerjakan dengan **satu** qubit pencacah yang dipakai berulang. Bit mana yang didapat duluan, dan sudut koreksi apa yang dipakai? Coba untuk $\varphi=0.101_2$. ¦ (Kitaev) Do it with **one** counting qubit used again and again. Which bit comes first, and what correcting angle is used? Try $\varphi=0.101_2$.
. Mulai dari pangkat terbesar. $U^{2^{t-1}}$ memberi fase $2\pi\cdot2^{t-1}\varphi=2\pi\cdot0.\varphi_t$: Hadamard lalu ukur memberi bit **terakhir** dengan pasti. Lalu $U^{2^{t-2}}$ memberi $0.\varphi_{t-1}\varphi_t$; putar $-2\pi\cdot0.0\varphi_t$ dulu, dan yang tersisa $0.\varphi_{t-1}$. ¦ Start with the largest power. $U^{2^{t-1}}$ gives the phase $2\pi\cdot2^{t-1}\varphi=2\pi\cdot0.\varphi_t$: a Hadamard and a measurement give the **last** bit for certain. Then $U^{2^{t-2}}$ gives $0.\varphi_{t-1}\varphi_t$; first turn by $-2\pi\cdot0.0\varphi_t$, leaving $0.\varphi_{t-1}$.
. $0.101_2$: $U^4$ memberi $0.1_2$: bit 1. $U^2$ memberi $0.01_2$ (90°), koreksi $-90^\circ$: bit 0. $U$ memberi $0.101_2$ (225°), koreksi $-0.001_2$ dari bit terakhir ($-45^\circ$): 180°, bit 1. Terbaca 101 ✓. ¦ $0.101_2$: $U^4$ gives $0.1_2$: bit 1. $U^2$ gives $0.01_2$ (90°), corrected by $-90^\circ$: bit 0. $U$ gives $0.101_2$ (225°), corrected by $-0.001_2$ for the last bit ($-45^\circ$): 180°, bit 1. It reads 101 ✓.
}
? $\varphi=\frac38$ dengan 3 qubit. Hasilnya? ¦ $\varphi=\frac38$ with 3 qubits. The outcome?
+ 011, pasti ¦ 011, for certain
- 011, dengan peluang 0.41 ¦ 011, with chance 0.41
- 110, pasti ¦ 110, for certain
- Acak ¦ Random
^ $\frac38$ tepat 3 bit. ¦ $\frac38$ has exactly 3 bits.
? Satu bit ketelitian tambahan berarti pemakaian $U$? ¦ One more bit of precision means how many uses of $U$?
+ Dua kali lipat ¦ Twice as many
- Bertambah satu ¦ One more
- Empat kali lipat ¦ Four times as many
- Sama ¦ The same
^ $2^t-1$.
? Peluang paling kecil untuk hasil terdekat? ¦ The smallest chance of the nearest outcome?
+ $\frac4{\pi^2}$
- $\frac12$
- $\frac8{\pi^2}$
- $\frac1{2^t}$
^ Terjadi tepat di tengah dua bilangan. ¦ It happens exactly halfway between two numbers.
? Kenapa daftar $|u\rangle$ bisa dipakai lagi? ¦ Why can the register $|u\rangle$ be used again?
+ Ia nggak berubah; fasenya pindah ke pencacah ¦ It is unchanged; the phase went to the counter
- Ia disalin dulu ¦ It is copied first
- Ia diukur di akhir ¦ It is measured at the end
- $U$ selalu $1$ ¦ $U$ is always $1$
^ $U|u\rangle$ cuma mengalikan dengan fase. ¦ $U|u\rangle$ only multiplies by a phase.
? $t$ untuk 8 bit dengan peluang gagal 0.1%? ¦ $t$ for 8 bits with failure chance 0.1%?
+ 17
- 8
- 10
- 18
^ $\log_2502=8.97$, jadi 9 tambahan. ¦ $\log_2502=8.97$, so 9 extra.
? $\varphi$ dan $\varphi+1$ dibedakan? ¦ Can $\varphi$ and $\varphi+1$ be told apart?
+ Nggak, fasenya sama ¦ No, the phase is the same
- Ya, dengan $t$ lebih besar ¦ Yes, with larger $t$
- Ya, dengan mengulang ¦ Yes, by repeating
- Cuma kalau $\varphi$ rasional ¦ Only for rational $\varphi$
^ $e^{2\pi i}=1$.
`),
lesson('qc-shor', 'qc-periode', 'Algoritma Shor ¦ Shor\'s algorithm', 'Memfaktorkan bilangan ternyata soal mencari periode. Dan mencari periode sudah kita bisa. ¦ Factoring turns out to be a matter of finding a period. And finding periods is something we can do.', String.raw`
. RSA aman selama $N=pq$ susah difaktorkan. Cara biasa terbaik untuk 2048 bit butuh sekitar $2^{112}$ langkah. Shor (1994) butuh sekitar $n^3$ gerbang. Kita susun dari tiga potong: teori bilangan, penaksiran fase, dan pecahan berlanjut. ¦ RSA is safe as long as $N=pq$ is hard to factor. The best ordinary method for 2048 bits takes about $2^{112}$ steps. Shor (1994) takes about $n^3$ gates. We build it from three pieces: number theory, phase estimation and continued fractions.
# Dari faktor ke orde ¦ From factors to orders
. **Orde** $a$ mod $N$ adalah $r$ terkecil dengan $a^r\equiv1$. Kalau $r$ genap, tulis $(a^{r/2}-1)(a^{r/2}+1)\equiv0$. Kalau nggak satu pun kurungnya kelipatan $N$, masing-masing memuat sebagian faktor $N$, dan $\gcd(a^{r/2}\pm1,N)$ menemukannya. FPB dihitung dengan cepat oleh cara Euclid. ¦ The **order** of $a$ mod $N$ is the smallest $r$ with $a^r\equiv1$. If $r$ is even, write $(a^{r/2}-1)(a^{r/2}+1)\equiv0$. If neither bracket is a multiple of $N$, each holds some of the factors of $N$, and $\gcd(a^{r/2}\pm1,N)$ finds them. Euclid's method computes a gcd quickly.
{! Untuk $N$ ganjil yang punya paling sedikit dua faktor prima berbeda, $a$ acak (yang relatif prima dengan $N$) berhasil dengan peluang $\ge\frac12$. ¦ For odd $N$ with at least two different prime factors, a random $a$ (coprime to $N$) succeeds with probability $\ge\frac12$.
. **Asumsi:** satu fakta diterima: bilangan mod $p^k$ yang relatif prima dengan $p$ ganjil adalah pangkat dari satu bilangan $g$ (grupnya siklis), sebanyak $\phi=p^{k-1}(p-1)$, genap. ¦ **Assumption:** one fact is accepted: for odd $p$ the numbers mod $p^k$ coprime to $p$ are the powers of a single number $g$ (the group is cyclic), $\phi=p^{k-1}(p-1)$ of them, an even number.
. **Langkah 1.** Tulis $\phi=2^cm$ dengan $m$ ganjil, dan $a=g^j$ dengan $j$ acak. Ordenya $\frac\phi{\gcd(j,\phi)}$. Untuk $j$ ganjil, orde memuat tepat $2^c$; untuk $j$ genap, kurang dari itu. Jadi pangkat 2 di orde bernilai **tertentu mana pun** dengan peluang paling besar $\frac12$. ¦ **Step 1.** Write $\phi=2^cm$ with $m$ odd, and $a=g^j$ with $j$ random. Its order is $\frac\phi{\gcd(j,\phi)}$. For odd $j$ the order contains exactly $2^c$; for even $j$, less. So the power of 2 in the order takes **any given** value with probability at most $\frac12$.
. **Langkah 2.** $N=N_1N_2$ dengan $N_1$ pangkat prima. Memilih $a$ mod $N$ sama dengan memilih $a_1$ mod $N_1$ dan $a_2$ mod $N_2$ secara bebas (teorema sisa Cina). Ordenya $r=\operatorname{lcm}(r_1,r_2)$. Tulis $2^{d_i}$ untuk pangkat 2 di $r_i$. ¦ **Step 2.** $N=N_1N_2$ with $N_1$ a prime power. Choosing $a$ mod $N$ is choosing $a_1$ mod $N_1$ and $a_2$ mod $N_2$ independently (Chinese remainder theorem). The order is $r=\operatorname{lcm}(r_1,r_2)$. Write $2^{d_i}$ for the power of 2 in $r_i$.
. Gagal karena $r$ ganjil: $d_1=d_2=0$. Gagal karena $a^{r/2}\equiv-1$: itu berlaku mod $N_1$ dan $N_2$ juga, jadi $r_i$ nggak membagi $\frac r2$, artinya $d_1=d_2$. Kedua kegagalan mensyaratkan $d_1=d_2$, dan itu terjadi dengan peluang $\le\frac12$ menurut langkah 1. $\blacksquare$ ¦ Failure because $r$ is odd: $d_1=d_2=0$. Failure because $a^{r/2}\equiv-1$: then the same holds mod $N_1$ and $N_2$, so $r_i$ does not divide $\frac r2$, which means $d_1=d_2$. Both failures require $d_1=d_2$, and by step 1 that has probability $\le\frac12$. $\blacksquare$
. **Batas berlakunya:** $N$ genap atau pangkat prima harus ditangani dulu. Keduanya mudah: bagi dengan 2, dan coba akar pangkat $2,3,\ldots$ ¦ **Where it stops:** even numbers and prime powers must be dealt with first. Both are easy: divide by 2, and try the square root, cube root and so on.
}
{= $N=21$, $a=2$. Cari ordenya dan faktornya. Berapa $a$ yang berhasil dari 12 yang relatif prima? ¦ $N=21$, $a=2$. Find the order and the factors. How many of the 12 coprime $a$ succeed?
. $2,4,8,16,11,1$: $r=6$. $2^3=8$: $\gcd(7,21)=7$, $\gcd(9,21)=3$ ✓. ¦ $2,4,8,16,11,1$: $r=6$. $2^3=8$: $\gcd(7,21)=7$, $\gcd(9,21)=3$ ✓.
. Gagal: $1,4,16$ (orde ganjil) dan $5,17,20$ ($a^{r/2}=20\equiv-1$). Berhasil: $2,8,10,11,13,19$. Tepat $\frac12$: batas teoremanya nggak bisa diperbaiki. ¦ Failures: $1,4,16$ (odd order) and $5,17,20$ ($a^{r/2}=20\equiv-1$). Successes: $2,8,10,11,13,19$. Exactly $\frac12$: the bound of the theorem cannot be improved.
}
# Orde adalah fase ¦ The order is a phase
{! $U|x\rangle=|ax\bmod N\rangle$ punya vektor eigen $|u_s\rangle=\frac1{\sqrt r}\sum_{k=0}^{r-1}e^{-2\pi isk/r}|a^k\rangle$ dengan fase $\frac sr$, dan $\frac1{\sqrt r}\sum_{s=0}^{r-1}|u_s\rangle=|1\rangle$. ¦ $U|x\rangle=|ax\bmod N\rangle$ has eigenvectors $|u_s\rangle=\frac1{\sqrt r}\sum_{k=0}^{r-1}e^{-2\pi isk/r}|a^k\rangle$ with phase $\frac sr$, and $\frac1{\sqrt r}\sum_{s=0}^{r-1}|u_s\rangle=|1\rangle$.
. **Asumsi:** $\gcd(a,N)=1$, supaya $U$ permutasi (uniter). ¦ **Assumption:** $\gcd(a,N)=1$, so that $U$ is a permutation (unitary).
. $U$ menggeser $k\to k+1$: ¦ $U$ shifts $k\to k+1$:
= U|u_s\rangle=\frac1{\sqrt r}\sum_ke^{-2\pi isk/r}|a^{k+1}\rangle=e^{2\pi is/r}|u_s\rangle
. (Suku $k=r$ kembali ke $k=0$ karena $a^r=1$ dan fasenya $e^{-2\pi is}=1$.) Jumlah atas $s$: $\frac1r\sum_s e^{-2\pi isk/r}$ bernilai 1 untuk $k=0$ dan 0 untuk yang lain. Tersisa $|a^0\rangle=|1\rangle$. $\blacksquare$ ¦ (The term $k=r$ wraps to $k=0$, since $a^r=1$ and its phase is $e^{-2\pi is}=1$.) Summing over $s$: $\frac1r\sum_s e^{-2\pi isk/r}$ is 1 for $k=0$ and 0 otherwise. What is left is $|a^0\rangle=|1\rangle$. $\blacksquare$
. Inilah triknya. Kita nggak tahu satu pun $|u_s\rangle$ (untuk itu perlu tahu $r$), tapi jumlahnya mudah dibuat. [Penaksiran fase](#/quantum/lessons/qc-fase) pada $|1\rangle$ memilih satu $s$ secara acak dan memberi $\frac sr$. ¦ This is the trick. We know none of the $|u_s\rangle$ (that would take knowing $r$), but their sum is easy to make. [Phase estimation](#/quantum/lessons/qc-fase) on $|1\rangle$ picks a random $s$ and delivers $\frac sr$.
. Pangkat besar juga murah: $U^{2^j}$ adalah perkalian dengan $a^{2^j}$, dan itu dihitung di laptop dengan mengkuadratkan $j$ kali. ¦ Large powers are cheap as well: $U^{2^j}$ is multiplication by $a^{2^j}$, which a laptop finds by squaring $j$ times.
. **Batas berlakunya:** trik kuadrat itu yang membuat Shor eksponensial lebih cepat. Untuk $U$ sebarang, $U^{2^j}$ tetap butuh $2^j$ pemakaian. ¦ **Where it stops:** that squaring trick is what makes Shor exponentially faster. For a general $U$, $U^{2^j}$ still takes $2^j$ uses.
}
# Dari bacaan ke $r$ ¦ From the reading to $r$
{! Kalau $2^t\ge N^2$ dan bacaannya bilangan terdekat ke $\frac{s2^t}r$, maka $\frac sr$ adalah **satu-satunya** pecahan berpenyebut $<N$ yang jaraknya $\le\frac1{2N^2}$ dari $\frac k{2^t}$. ¦ If $2^t\ge N^2$ and the reading is the whole number nearest to $\frac{s2^t}r$, then $\frac sr$ is the **only** fraction with denominator $<N$ within $\frac1{2N^2}$ of $\frac k{2^t}$.
. **Asumsi:** $r<N$, dan pecahannya ditemukan oleh pecahan berlanjut (diterima: teorema Legendre, semua pecahan sedekat $\frac1{2r^2}$ muncul di sana). ¦ **Assumption:** $r<N$, and the fraction is found by continued fractions (accepted: Legendre's theorem, every fraction as close as $\frac1{2r^2}$ appears there).
. Jaraknya $\le\frac12\cdot2^{-t}\le\frac1{2N^2}$ ✓. Dua pecahan berbeda $\frac sr$ dan $\frac{s'}{r'}$ berjarak $\frac{|sr'-s'r|}{rr'}\ge\frac1{rr'}>\frac1{N^2}$. Nggak mungkin keduanya sedekat $\frac1{2N^2}$ dari satu titik. $\blacksquare$ ¦ The distance is $\le\frac12\cdot2^{-t}\le\frac1{2N^2}$ ✓. Two different fractions $\frac sr$ and $\frac{s'}{r'}$ are $\frac{|sr'-s'r|}{rr'}\ge\frac1{rr'}>\frac1{N^2}$ apart. They cannot both be within $\frac1{2N^2}$ of one point. $\blacksquare$
. **Batas berlakunya:** kalau $\gcd(s,r)>1$, yang keluar penyebut $\frac r{\gcd}$. Itu ketahuan ($a$ pangkat itu bukan 1), dan kita ulang. ¦ **Where it stops:** if $\gcd(s,r)>1$, the denominator that appears is $\frac r{\gcd}$. That is noticed ($a$ to that power is not 1), and we run again.
}
{= $N=21$, $a=2$, $t=9$. Terbaca $k=427$. Berapa $r$? Bagaimana dengan $k=341$? ¦ $N=21$, $a=2$, $t=9$. The reading is $k=427$. What is $r$? And for $k=341$?
. $\frac{427}{512}=0+\cfrac1{1+\cfrac1{5+\cfrac1{42+\cdots}}}$. Pecahan-pecahannya: $1,\ \frac56,\ \frac{211}{253}$. Yang penyebutnya $<21$ dan terbaik: $\frac56$, jadi $r=6$ ✓. ¦ $\frac{427}{512}=0+\cfrac1{1+\cfrac1{5+\cfrac1{42+\cdots}}}$. Its fractions: $1,\ \frac56,\ \frac{211}{253}$. The best with denominator $<21$ is $\frac56$, so $r=6$ ✓.
. $\frac{341}{512}\approx\frac23$: $r=3$? $2^3=8\ne1$. Itu $s=4$, dan $\frac46$ menyusut. Ulang. ¦ $\frac{341}{512}\approx\frac23$: $r=3$? $2^3=8\ne1$. That was $s=4$, and $\frac46$ cancels. Run again.
}
. Program ini menyimpan semua amplitudo, jadi cuma sanggup untuk bilangan kecil. ¦ This program stores every amplitude, so it manages small numbers only.
$ shor.py
> shor
. Untuk $r=6$ cuma $s=1$ dan 5 yang bagus: $\frac26$, dikurangi sedikit karena puncaknya bocor. Program mencetak 0.3208. ¦ For $r=6$ only $s=1$ and 5 are good: $\frac26$, a little less because the peaks leak. The program prints 0.3208.
& qc-puncak Peluang bacaan $\frac k{2^t}$ untuk $N=21$, $a=2$ (orde 6). Penggeser: jumlah qubit pencacah $t$. ¦ The probability of the reading $\frac k{2^t}$ for $N=21$, $a=2$ (order 6). Slider: the number of counting qubits $t$.
# Ongkosnya ¦ What it costs
. $t=2n$ perkalian mod $N$, masing-masing sekitar $n^2$ gerbang: $\sim n^3$. Untuk $n=2048$ itu miliaran gerbang Toffoli, jadi galat per gerbangnya harus sekitar $10^{-11}$ atau lebih kecil: mustahil tanpa [koreksi galat](#/quantum/lessons/qc-toleran). Taksiran Gidney dan Ekerå (2019): 20 juta qubit fisik selama 8 jam. Taksiran Gidney tahun 2025: di bawah sejuta qubit, kurang dari seminggu. Mesin yang ada baru punya ratusan sampai ribuan. ¦ $t=2n$ multiplications mod $N$, each about $n^2$ gates: $\sim n^3$. For $n=2048$ that is billions of Toffoli gates, so the error per gate must be about $10^{-11}$ or less: impossible without [error correction](#/quantum/lessons/qc-toleran). Gidney and Ekerå estimated in 2019: 20 million physical qubits for 8 hours. Gidney's estimate of 2025: under a million qubits, less than a week. Today's machines have hundreds to thousands.
# Tantangan ¦ Challenges
{ Dua bacaan memberi penyebut $r_1$ dan $r_2$ yang mungkin terlalu kecil. Tunjukkan $\operatorname{lcm}(r_1,r_2)=r$ dengan peluang lebih dari $\frac6{\pi^2}=0.61$, berapa pun $r$. ¦ Two readings give denominators $r_1$ and $r_2$ that may be too small. Show that $\operatorname{lcm}(r_1,r_2)=r$ with probability above $\frac6{\pi^2}=0.61$, for any $r$.
. Gagal kalau untuk suatu prima $p$ yang membagi $r$, **kedua** $s$ kelipatan $p$: peluang $\frac1{p^2}$. Peluang untuk prima yang berbeda saling bebas, karena $s$ merata mod $r$. ¦ It fails if for some prime $p$ dividing $r$ **both** $s$ are multiples of $p$: probability $\frac1{p^2}$. Different primes are independent, since $s$ is uniform mod $r$.
. Berhasil: $\prod_{p|r}\left(1-\frac1{p^2}\right)>\prod_{p}\left(1-\frac1{p^2}\right)=\frac6{\pi^2}$ (hasil kali Euler, kebalikan dari $\sum\frac1{n^2}$). Satu bacaan saja bisa seburuk $\frac{\phi(r)}r$, yang turun perlahan ke 0. $\blacksquare$ ¦ Success: $\prod_{p|r}\left(1-\frac1{p^2}\right)>\prod_{p}\left(1-\frac1{p^2}\right)=\frac6{\pi^2}$ (Euler's product, the inverse of $\sum\frac1{n^2}$). A single reading can be as bad as $\frac{\phi(r)}r$, which slowly tends to 0. $\blacksquare$
}
{ Pesan RSA bisa dibuka **tanpa** memfaktorkan. Diketahui $N=91$, $e=5$, sandi $c=3$. Orde $c$ mod 91 adalah 6. Cari pesannya, dan jelaskan kenapa cara ini selalu jalan. ¦ An RSA message can be opened **without** factoring. Given $N=91$, $e=5$, ciphertext $c=3$. The order of $c$ mod 91 is 6. Find the message, and explain why this always works.
. Cari $d'$ dengan $5d'\equiv1$ mod 6: $d'=5$. $3^5=243=2\cdot91+61$: pesannya 61. Cek: $61^5=3^{25}=3^{24}\cdot3=3$ ✓. ¦ Find $d'$ with $5d'\equiv1$ mod 6: $d'=5$. $3^5=243=2\cdot91+61$: the message is 61. Check: $61^5=3^{25}=3^{24}\cdot3=3$ ✓.
. Pesan $m=c^d$ adalah pangkat dari $c$, dan $c=m^e$, jadi ordenya sama, $r$. $e$ relatif prima dengan $\phi(N)$, dan $r$ membagi $\phi(N)$, jadi $d'=e^{-1}$ mod $r$ ada. $c^{d'}=m^{ed'}=m$. $\blacksquare$ ¦ The message $m=c^d$ is a power of $c$, and $c=m^e$, so they share the order $r$. $e$ is coprime to $\phi(N)$, and $r$ divides $\phi(N)$, so $d'=e^{-1}$ mod $r$ exists. $c^{d'}=m^{ed'}=m$. $\blacksquare$
}
{ (Logaritma diskret) Diffie-Hellman: diketahui $g$ berorde $r$ dan $b=g^m$, cari $m$. Pakai fungsi dua variabel $f(x,y)=b^xg^y$. Apa periodenya, dan apa yang terbaca? ¦ (Discrete logarithm) Diffie-Hellman: given $g$ of order $r$ and $b=g^m$, find $m$. Use the two-variable function $f(x,y)=b^xg^y$. What is its period, and what is read?
. $f=g^{mx+y}$: nilainya sama kalau $(x,y)\to(x+1,y-m)$. Periodenya $(1,-m)$. QFT di kedua daftar memberi $(k_1,k_2)$ yang tegak lurus padanya: $k_1-mk_2\equiv0$ mod $r$. ¦ $f=g^{mx+y}$ is unchanged under $(x,y)\to(x+1,y-m)$. The period is $(1,-m)$. QFTs on both registers give $(k_1,k_2)$ orthogonal to it: $k_1-mk_2\equiv0$ mod $r$.
. Jadi $m\equiv k_1k_2^{-1}$ mod $r$ kalau $k_2$ bisa dibalik. Ini persis Simon dengan bilangan bulat mod $r$. Kurva eliptik juga grup komutatif, jadi roboh dengan cara yang sama, dan dengan qubit lebih sedikit karena kuncinya pendek. ¦ So $m\equiv k_1k_2^{-1}$ mod $r$ if $k_2$ is invertible. This is precisely Simon with integers mod $r$. Elliptic curves form a commutative group too, so they fall the same way, and with fewer qubits because their keys are short.
}
? $N=15$, $a=7$, $r=4$. $7^2=4$ mod 15. Faktornya? ¦ $N=15$, $a=7$, $r=4$. $7^2=4$ mod 15. The factors?
+ $\gcd(3,15)$ dan $\gcd(5,15)$ ¦ $\gcd(3,15)$ and $\gcd(5,15)$
- $\gcd(4,15)$ dan $\gcd(7,15)$ ¦ $\gcd(4,15)$ and $\gcd(7,15)$
- $\gcd(6,15)$ dan $\gcd(8,15)$ ¦ $\gcd(6,15)$ and $\gcd(8,15)$
- Gagal, ulang ¦ It fails, run again
^ $4\pm1$.
? $a=14$ untuk $N=15$: kenapa gagal? ¦ $a=14$ for $N=15$: why does it fail?
+ $a^{r/2}\equiv-1$
- Ordenya ganjil ¦ Its order is odd
- $\gcd(14,15)>1$
- Ordenya terlalu besar ¦ Its order is too large
^ $14=-1$, orde 2. ¦ $14=-1$, order 2.
? Kenapa mulai dari $|1\rangle$, bukan $|u_1\rangle$? ¦ Why start from $|1\rangle$ and not from $|u_1\rangle$?
+ Membuat $|u_1\rangle$ butuh tahu $r$ ¦ Making $|u_1\rangle$ requires knowing $r$
- $|u_1\rangle$ bukan vektor eigen ¦ $|u_1\rangle$ is not an eigenvector
- $|1\rangle$ vektor eigen juga ¦ $|1\rangle$ is an eigenvector too
- Supaya hasilnya pasti ¦ To make the outcome certain
^ $|1\rangle$ adalah campuran merata semuanya. ¦ $|1\rangle$ is an even mixture of all of them.
? $r=12$. Peluang satu $s$ acak relatif prima dengan $r$? ¦ $r=12$. The chance that a random $s$ is coprime to $r$?
+ $\frac13$
- $\frac12$
- $\frac1{12}$
- $\frac{11}{12}$
^ 1, 5, 7, 11: empat dari 12. ¦ 1, 5, 7, 11: four of 12.
? $N$ punya 1000 bit. Panjang daftar pencacah yang menjamin pecahannya tunggal? ¦ $N$ has 1000 bits. How long a counting register guarantees a unique fraction?
+ 2000
- 1000
- 500
- $2^{1000}$
^ $2^t\ge N^2$.
? Bagian mana yang dikerjakan komputer kuantum? ¦ Which part does the quantum computer do?
+ Mencari orde ¦ Finding the order
- Menghitung FPB ¦ Computing the gcd
- Pecahan berlanjut ¦ Continued fractions
- Memilih $a$ ¦ Choosing $a$
^ Sisanya mudah untuk laptop. ¦ The rest is easy for a laptop.
`),
];
