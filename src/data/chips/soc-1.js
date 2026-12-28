// Complex digital systems, part 1: from a specification to gates, timing and power. Notation in ../notation.js; code in hdl/soc.
import { lesson } from '../notation.js';

export const SOC_FLOW = [
lesson('sk-spek', 'sk-alur', 'Dari spesifikasi ke mikroarsitektur ¦ From specification to microarchitecture', 'Bab ini menjelaskan lapisan-lapisan dari rancangan sebuah chip, cara membuktikan bahwa sebuah rangkaian memenuhi spesifikasinya, dan cara memilih di antara dua rangkaian dengan angka. ¦ This chapter explains the layers of a chip design, how to prove that a circuit meets its specification, and how to choose between two circuits with numbers.', String.raw`
. Sebuah chip yang besar tidak dimulai dengan Verilog. Ia dimulai dengan sebuah kalimat, seperti “chip ini memutar video”. Dari sana orang turun selapis demi selapis, sampai ke bentuk-bentuk yang dicetak di silikon. Di setiap langkah pertanyaannya sama: apakah lapisan yang di bawah masih melakukan apa yang dijanjikan oleh yang di atas? ¦ A large chip does not start with Verilog. It starts with a sentence, such as “this chip plays video”. From there people come down layer by layer, to the shapes that are printed on silicon. At every step the question is the same: does the lower layer still do what the upper one promised?
: Spesifikasi ¦ Specification :: Sebuah pernyataan tentang **apa** yang harus dihasilkan untuk setiap masukan, tanpa mengatakan bagaimana. ¦ A statement of **what** must come out for every input, without saying how.
: Mikroarsitektur ¦ Microarchitecture :: Sebuah pilihan tentang register mana yang ada, dan apa yang terjadi di setiap clock. ¦ A choice of which registers exist, and what happens at every clock.
: Menyempurnakan ¦ To refine :: Sebuah lapisan menyempurnakan yang di atasnya kalau setiap hal yang bisa dilakukannya diizinkan oleh yang di atas itu. ¦ A layer refines the one above it if everything it can do is allowed by the one above.
| Lapisan ¦ Layer | Yang ditentukan ¦ What it fixes | Yang masih bebas ¦ What stays open
| Spesifikasi ¦ Specification | Hasil untuk setiap masukan ¦ The result for every input | Kapan, dan dengan apa ¦ When, and by what
| Mikroarsitektur ¦ Microarchitecture | Register, dan apa yang terjadi per clock ¦ Registers, and what happens per clock | Gerbangnya ¦ The gates
| Gerbang ¦ Gates | Fungsi dan ukurannya ¦ Functions and sizes | Letaknya ¦ Where they sit
# Satu spesifikasi, dua rangkaian ¦ One specification, two circuits
. Sebagai contoh kita mengambil **faktor persekutuan terbesar** (FPB), bilangan terbesar yang membagi $a$ dan $b$ keduanya. Spesifikasinya hanya satu baris: $y=\gcd(a,b)$. Ini dua mikroarsitektur yang sangat berbeda. ¦ As an example we take the **greatest common divisor** (GCD), the largest number that divides both $a$ and $b$. Its specification is only one line: $y=\gcd(a,b)$. Here are two very different microarchitectures.
* **Yang mengurangkan** menyimpan dua bilangan $x$ dan $z$, dan berulang kali mengurangkan yang kecil dari yang besar. ¦ **The subtracting one** keeps two numbers $x$ and $z$, and again and again subtracts the smaller from the larger.
* **Yang membagi dua** membuang setiap faktor 2 yang ditemukannya dengan sebuah geseran. ¦ **The halving one** removes every factor 2 that it finds with a shift.
$ soc/gcd.sv
> gcd
. Ujinya mencoba semua 65 536 pasangan. Untuk masukan dengan 32 bit itu tidak mungkin lagi. Lalu kita memerlukan sebuah bukti. ¦ The test tries all 65,536 pairs. For inputs of 32 bits that is no longer possible. Then we need a proof.
{! **Yang mengurangkan itu benar.** Rangkaian itu selalu selesai, dan selalu dengan $\gcd(a,b)$. ¦ **The subtracting one is right.** That circuit always finishes, and always with $\gcd(a,b)$.
. **Asumsi:** ‹start› hanya datang saat rangkaiannya menganggur. Kita memakai $\gcd(n,0)=n$. ¦ **Assumptions:** ‹start› comes only when the circuit is idle. We use $\gcd(n,0)=n$.
. **Langkah 1: sebuah invarian.** Sebuah invarian adalah pernyataan yang benar di awal dan tetap benar setelah setiap langkah. Di sini itu $\gcd(x,z)=\gcd(a,b)$. Setelah ‹start› itu benar. Menukar $x$ dan $z$ tidak mengubahnya. Dan $\gcd(x-z,z)=\gcd(x,z)$, karena setiap pembagi bersama dari $x$ dan $z$ juga membagi $x-z$, dan sebaliknya. ¦ **Step 1: an invariant.** An invariant is a statement that is true at the start and stays true after every step. Here it is $\gcd(x,z)=\gcd(a,b)$. After ‹start› it is true. Swapping $x$ and $z$ does not change it. And $\gcd(x-z,z)=\gcd(x,z)$, because every common divisor of $x$ and $z$ also divides $x-z$, and the other way round.
. **Langkah 2: sebuah ukuran yang mengecil.** Pengurangan dengan $z>0$ membuat $x+z$ lebih kecil. Penukaran tidak mengubah $x+z$, tetapi tidak bisa terjadi dua kali berturut-turut. Jumlahnya tidak bisa turun selamanya, jadi rangkaiannya berhenti. ¦ **Step 2: a measure that shrinks.** A subtraction with $z>0$ makes $x+z$ smaller. A swap does not change $x+z$, but it cannot happen twice in a row. The sum cannot fall forever, so the circuit stops.
. **Langkah 3: akhirnya.** Ia berhenti saat $z=0$. Lalu hasilnya $x=\gcd(x,0)=\gcd(a,b)$, menurut invariannya. $\blacksquare$ ¦ **Step 3: the ending.** It stops when $z=0$. Then the result is $x=\gcd(x,0)=\gcd(a,b)$, by the invariant. $\blacksquare$
. **Artinya.** Tiga bagian ini, invarian, ukuran, dan akhir, adalah bentuk umum dari bukti untuk setiap [FSM](#/chips/lessons/fsm). Alat [verifikasi formal](#/chips/lessons/formal) memeriksa invarian yang sama. ¦ **What it means.** These three parts, invariant, measure and ending, are the general shape of a proof for every [FSM](#/chips/lessons/fsm). [Formal verification](#/chips/lessons/formal) tools check the same invariant.
}
. Untuk memakai sebuah blok, tetangganya juga harus tahu berapa lama ia **paling lama** bekerja. ¦ To use a block, its neighbour must also know how long it takes **at most**.
{! **Yang membagi dua itu cepat.** Untuk masukan dengan $n$ bit ia selesai dalam paling banyak $2n$ clock. ¦ **The halving one is fast.** For inputs of $n$ bits it finishes within $2n$ clocks.
. **Asumsi:** $a,b\ge1$. Kalau salah satunya nol, ia selesai dalam satu clock. ¦ **Assumption:** $a,b\ge1$. If one of them is zero, it finishes in one clock.
. **Langkah 1: setiap langkah membagi $xz$ paling sedikit dengan dua.** Kalau hanya satu yang genap, ia dibagi dua, dan $xz$ juga. Kalau keduanya genap, $xz$ menjadi seperempat. Kalau keduanya ganjil dan $x>z$, yang baru adalah $\frac{x-z}2\,z<\frac{xz}2$. ¦ **Step 1: every step divides $xz$ by at least two.** If only one is even, it is halved, and so is $xz$. If both are even, $xz$ becomes a quarter. If both are odd and $x>z$, the new one is $\frac{x-z}2\,z<\frac{xz}2$.
. **Langkah 2: hitung langkahnya.** Selama ia bekerja $xz\ge1$. Setelah $k$ langkah $1\le xz\le\frac{(2^n-1)^2}{2^k}$. Jadi $2^k<2^{2n}$, dan $k\le2n-1$. ¦ **Step 2: count the steps.** While it runs $xz\ge1$. After $k$ steps $1\le xz\le\frac{(2^n-1)^2}{2^k}$. So $2^k<2^{2n}$, and $k\le2n-1$.
. **Langkah 3: satu clock lagi** untuk memberi tahu bahwa ia selesai. $\blacksquare$ ¦ **Step 3: one more clock** to announce that it is done. $\blacksquare$
. **Artinya.** Untuk 8 bit batasnya 16, dan yang terukur 15. Batas ini berlaku untuk **setiap** masukan. ¦ **What it means.** For 8 bits the bound is 16, and 15 is measured. This bound holds for **every** input.
}
& sk-langkah Clock untuk $\gcd(a,b)$ terhadap $b$. Penggeser: $a$. ¦ Clocks for $\gcd(a,b)$ against $b$. Slider: $a$.
# Memilih dengan angka ¦ Choosing with numbers
. Kedua rangkaian memenuhi spesifikasinya. Mana yang lebih baik bergantung pada berapa banyak pekerjaan yang datang. Kalau satu rangkaian terlalu lambat, kita bisa memasang beberapa salinan yang bekerja berdampingan. ¦ Both circuits meet the specification. Which is better depends on how much work arrives. If one circuit is too slow, we can place several copies that work side by side.
: Hukum Little ¦ Little's law :: Rata-rata banyaknya pekerjaan yang sedang dikerjakan $=$ laju kedatangan $\times$ rata-rata lama dari satu pekerjaan. ¦ The mean number of jobs in progress $=$ the rate of arrival $\times$ the mean duration of one job.
{= **Berapa salinan?** Sebuah pasangan baru datang setiap 4 clock. Berapa salinan yang diperlukan dari setiap rancangan? ¦ **How many copies?** A new pair arrives every 4 clocks. How many copies of each design are needed?
. **Yang mengurangkan.** Satu pekerjaan memakan rata-rata 26.08 clock, dan satu lagi untuk memuat bilangannya. Menurut hukum Little rata-rata $\frac{27.08}4=6.8$ salinan sibuk. Jadi diperlukan paling sedikit 7. ¦ **The subtracting one.** One job takes 26.08 clocks on average, and one more to load the numbers. By Little's law $\frac{27.08}4=6.8$ copies are busy on average. So at least 7 are needed.
. **Yang membagi dua.** $\frac{9.79+1}4=2.7$, jadi paling sedikit 3. ¦ **The halving one.** $\frac{9.79+1}4=2.7$, so at least 3.
. **Hati-hati.** Hukum Little hanya berbicara tentang rata-rata. Dengan 7 salinan yang 97 % sibuk antreannya menjadi sangat panjang setiap kali beberapa pasangan yang lama datang bersamaan. ¦ **Careful.** Little's law speaks only about averages. With 7 copies that are 97 % busy the queue becomes very long whenever several slow pairs arrive together.
}
{= **Sebuah spesifikasi yang terlalu pendek.** Apa yang salah kalau spesifikasinya hanya mengatakan “hitung FPB dari dua bilangan”? ¦ **A specification that is too short.** What is wrong if the specification only says “compute the GCD of two numbers”?
. **Yang tidak dikatakannya.** Berapa $\gcd(0,0)$? Dalam urutan apa hasilnya keluar kalau ada beberapa salinan? Berapa lama paling lama? Apa yang terjadi kalau ‹start› datang saat rangkaiannya sibuk? ¦ **What it leaves out.** What is $\gcd(0,0)$? In what order do results leave if there are several copies? How long does it take at most? What happens if ‹start› comes while the circuit is busy?
. **Akibatnya.** Setiap pertanyaan yang tidak dijawab di sini akan dijawab oleh dua orang dengan dua cara yang berbeda. Biasanya orang baru menemukannya saat kedua bloknya disambungkan. ¦ **The consequence.** Every question that is not answered here will be answered by two people in two different ways. Usually this is found out only when the two blocks are connected.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Spesifikasi ¦ Specification | Apa, untuk setiap masukan ¦ What, for every input |
| Mikroarsitektur ¦ Microarchitecture | Register, dan apa yang terjadi per clock ¦ Registers, and what happens per clock |
| Bukti untuk sebuah FSM ¦ Proof for an FSM | Invarian, ukuran yang mengecil, dan akhir ¦ Invariant, shrinking measure and ending |
| Hukum Little ¦ Little's law | Yang sedang dikerjakan $=$ laju $\times$ lama ¦ In progress $=$ rate $\times$ duration |
# Tantangan ¦ Challenges
{ **Kasus terburuk.** Rangkaian yang mengurangkan memerlukan 259 clock untuk suatu pasangan. Temukan pasangan itu, dan jelaskan kenapa itu bukan $(255,1)$. ¦ **The worst case.** The subtracting circuit needs 259 clocks for some pair. Find that pair, and explain why it is not $(255,1)$.
. **Langkah 1: $(255,1)$.** 255 pengurangan, satu penukaran karena $0<1$, dan satu clock untuk selesai: 257. Dengan $(1,255)$ ada satu penukaran lagi di awal: 258. ¦ **Step 1: $(255,1)$.** 255 subtractions, one swap because $0<1$, and one clock to finish: 257. With $(1,255)$ there is one more swap at the start: 258.
. **Langkah 2: $(254,255)$.** Tukar, menjadi $(255,254)$. Kurangkan, menjadi $(1,254)$. Tukar. Lalu 254 pengurangan, satu penukaran, dan selesai: $1+1+1+254+1+1=259$. $\blacksquare$ ¦ **Step 2: $(254,255)$.** Swap, giving $(255,254)$. Subtract, giving $(1,254)$. Swap. Then 254 subtractions, one swap, and the finish: $1+1+1+254+1+1=259$. $\blacksquare$
}
{ **Dengan sisa pembagian.** Rancangan ketiga mengganti $(x,z)$ dengan $(z,\ x\bmod z)$ di setiap clock. Buktikan bahwa untuk $a\ge b$ ia memerlukan paling banyak $1.45n+1$ langkah untuk $n$ bit. Kenapa ia belum tentu lebih cepat? ¦ **With remainders.** A third design replaces $(x,z)$ by $(z,\ x\bmod z)$ at every clock. Prove that for $a\ge b$ it needs at most $1.45n+1$ steps for $n$ bits. Why is it not necessarily faster?
. **Langkah 1: telusuri dari belakang.** Setiap bilangan paling sedikit sama dengan pembaginya ditambah sisanya. Mulai dari akhir bilangan-bilangan itu karena itu tumbuh paling sedikit secepat bilangan Fibonacci $1,1,2,3,5,\dots$. Setelah $k$ langkah bilangan yang lebih kecil paling sedikit $F_{k+1}$. ¦ **Step 1: go backwards.** Every number is at least its divisor plus its remainder. Starting from the end, the numbers therefore grow at least as fast as the Fibonacci numbers $1,1,2,3,5,\dots$. After $k$ steps the smaller number is at least $F_{k+1}$.
. **Langkah 2: berapa $k$.** $F_{k+1}\ge\varphi^{k-1}$ dengan $\varphi=1.618$. Bilangannya di bawah $2^n$, jadi $k<1+\frac n{\log_2\varphi}=1+1.44n$. ¦ **Step 2: what $k$ is.** $F_{k+1}\ge\varphi^{k-1}$ with $\varphi=1.618$. The number is below $2^n$, so $k<1+\frac n{\log_2\varphi}=1+1.44n$.
. **Langkah 3: tetapi clock-nya.** Sebuah pembagi 8 bit dalam satu clock terdiri dari delapan pengurang yang dirangkai. Clock-nya menjadi beberapa kali lebih lambat. Yang penting adalah banyaknya langkah **kali** periodenya. $\blacksquare$ ¦ **Step 3: but the clock.** An 8-bit divider in a single clock consists of eight subtractors in a chain. The clock becomes several times slower. What matters is the number of steps **times** the period. $\blacksquare$
}
{ **Hasil dalam urutan yang benar.** $K$ salinan bekerja berdampingan, dan hasilnya harus keluar dalam urutan yang sama dengan masuknya. Kita membagikan pasangannya bergiliran, dan mengambil hasilnya juga bergiliran. Buktikan bahwa urutannya selalu benar. Apa kerugiannya dibandingkan dengan “ambil salinan mana pun yang bebas”? ¦ **Results in the right order.** $K$ copies work side by side, and results must leave in the same order as they came in. We deal out the pairs in turn, and also collect the results in turn. Prove that the order is always right. What does this lose compared with “take any copy that is free”?
. **Langkah 1: buktinya.** Pasangan ke-$i$ ada di salinan ke-$(i\bmod K)$. Setiap salinan mengerjakan pasangannya sendiri secara berurutan. Pengambilnya di langkah ke-$i$ menunggu salinan yang sama. Hasil berikutnya dari salinan itu pasti yang ke-$i$. $\blacksquare$ ¦ **Step 1: the proof.** Pair number $i$ is in copy $i\bmod K$. Every copy does its own pairs in order. The collector at step $i$ waits for that same copy. The next result of that copy must be number $i$. $\blacksquare$
. **Langkah 2: kerugiannya.** Satu pasangan dengan 259 clock menahan semua yang di belakangnya, walaupun salinan yang lain sudah selesai. Dengan nomor urut dan sebuah memori kecil untuk hasil yang datang terlalu awal, salinan yang bebas bisa langsung bekerja lagi. Memori itu disebut **reorder buffer**. Kita akan bertemu dengannya lagi di [bab tentang eksekusi acak](#/chips/lessons/al-acak). ¦ **Step 2: the loss.** One pair with 259 clocks holds up everything behind it, even if the other copies are done. With sequence numbers and a small memory for results that come too early, a free copy can work again at once. That memory is called a **reorder buffer**. We shall meet it again in the [chapter on out-of-order execution](#/chips/lessons/al-acak).
}
? Kapan sebuah mikroarsitektur menyempurnakan spesifikasinya? ¦ When does a microarchitecture refine its specification?
+ Kalau setiap hal yang bisa dilakukannya diizinkan oleh spesifikasinya ¦ When everything it can do is allowed by the specification
- Kalau ia lebih cepat dari spesifikasinya ¦ When it is faster than the specification
- Kalau ia punya register yang sama dengan spesifikasinya ¦ When it has the same registers as the specification
- Kalau semua uji acaknya lolos ¦ When all random tests pass
^ Ia boleh lebih sempit, tetapi ia tidak boleh melakukan sesuatu yang dilarang. ¦ It may be narrower, but it may not do anything that is forbidden.
? Satu pekerjaan datang setiap 5 clock, dan setiap pekerjaan memakan 32 clock. Berapa salinan yang diperlukan paling sedikit? ¦ One job arrives every 5 clocks, and every job takes 32 clocks. How many copies are needed at least?
+ 7
- 6
- 5
- 32
^ $\left\lceil\frac{32}5\right\rceil=\lceil6.4\rceil$. ¦ $\left\lceil\frac{32}5\right\rceil=\lceil6.4\rceil=7$.
? Untuk apa ukuran yang mengecil di dalam bukti untuk sebuah FSM? ¦ What is the shrinking measure in a proof for an FSM for?
+ Untuk membuktikan bahwa ia berhenti ¦ To prove that it stops
- Untuk membuktikan bahwa hasilnya benar ¦ To prove that its result is right
- Untuk menghitung luasnya ¦ To compute its area
- Untuk menemukan periode dari clock-nya ¦ To find the period of its clock
^ Bahwa hasilnya benar datang dari invariannya. ¦ That the result is right comes from the invariant.
? Berapa clock paling banyak yang diperlukan oleh rangkaian yang membagi dua untuk bilangan 32 bit? ¦ How many clocks does the halving circuit need at most for 32-bit numbers?
+ 64
- 32
- 1024
- 47
^ $2n$. ¦ $2n=64$.
? Rangkaian yang mengurangkan mendapat $(200,200)$. Berapa clock yang diperlukannya, termasuk clock untuk selesai? ¦ The subtracting circuit gets $(200,200)$. How many clocks does it need, including the one to finish?
+ 3
- 1
- 200
- 2
^ Ia mengurangkan, menukar, dan selesai. ¦ It subtracts, swaps, and finishes.
? Mana yang **bukan** urusan dari spesifikasinya? ¦ Which one is **not** a matter for the specification?
+ Banyaknya register di dalam rangkaiannya ¦ The number of registers inside the circuit
- Nilai dari $\gcd(0,0)$ ¦ The value of $\gcd(0,0)$
- Urutan dari hasil-hasilnya ¦ The order of the results
- Lama yang terburuk ¦ The worst duration
^ Itu sebuah pilihan dari mikroarsitekturnya. ¦ That is a choice of the microarchitecture.
`),

lesson('sk-kabel', 'sk-alur', 'Kawat untuk perancang RTL ¦ Wires for RTL designers', 'Bab ini menjelaskan kenapa jarak di sebuah chip memakan waktu, dan cara memotong sebuah kawat yang panjang dengan register tanpa kehilangan data. ¦ This chapter explains why distance on a chip takes time, and how to cut a long wire with registers without losing data.', String.raw`
. Di dalam RTL ‹assign b = a› tidak memakan apa pun. Di chip yang sebenarnya ‹a› mungkin 8 mm dari ‹b›, dan sinyalnya memerlukan lebih dari satu clock untuk sampai ke sana. Di chip modern gerbangnya cepat dan kawatnya lambat. ¦ In RTL ‹assign b = a› costs nothing. On the real chip ‹a› may be 8 mm away from ‹b›, and the signal needs more than one clock to get there. On a modern chip gates are fast and wires are slow.
. Sebuah kawat punya hambatan dan kapasitansi. Keduanya sebanding dengan panjangnya, jadi tundanya tumbuh dengan **kuadrat** dari panjangnya. Dengan [penguat ulang](#/electronics/lessons/ic-kawat), yaitu inverter yang disisipkan setiap beberapa ratus mikrometer, tundanya menjadi sebanding dengan panjangnya. Lebih baik dari itu tidak bisa. ¦ A wire has resistance and capacitance. Both are proportional to its length, so its delay grows with the **square** of the length. With [repeaters](#/electronics/lessons/ic-kawat), inverters inserted every few hundred micrometres, the delay becomes proportional to the length. Better than that is not possible.
# Seberapa jauh dalam satu clock ¦ How far in one clock
{! **Daerah yang terjangkau.** Kawatnya punya tunda $\tau$ per milimeter, dan ia hanya berjalan mendatar dan tegak. Daerah yang bisa dicapai dari satu titik dalam waktu $t$ punya luas $2\left(\frac t\tau\right)^2$. ¦ **The region within reach.** The wire has a delay $\tau$ per millimetre, and runs only horizontally and vertically. The region that can be reached from a point within time $t$ has the area $2\left(\frac t\tau\right)^2$.
. **Asumsi:** kawat dengan penguat ulang yang optimal, dan sebuah titik yang jauh dari pinggir chip. ¦ **Assumptions:** wires with optimal repeaters, and a point far from the edge of the chip.
. **Langkah 1: bentuknya.** Panjang yang bisa ditempuh adalah $d=\frac t\tau$. Yang tercapai adalah semua titik dengan $\lvert x\rvert+\lvert y\rvert\le d$. Itu sebuah persegi yang berdiri di salah satu sudutnya, dengan diagonal $2d$. ¦ **Step 1: its shape.** The length that can be covered is $d=\frac t\tau$. What can be reached are all points with $\lvert x\rvert+\lvert y\rvert\le d$. That is a square standing on one of its corners, with diagonal $2d$.
. **Langkah 2: luasnya.** $\frac{(2d)^2}2=2d^2$. $\blacksquare$ ¦ **Step 2: its area.** It is $\frac{(2d)^2}2=2d^2$. $\blacksquare$
. **Artinya.** Kalau frekuensinya digandakan, $t$ menjadi separuh, dan hanya **seperempat** dari gerbangnya masih terjangkau dalam satu clock. ¦ **What it means.** If the frequency is doubled, $t$ is halved, and only a **quarter** of the gates can still be reached within one clock.
. **Batas berlakunya:** $t$ di sini adalah periodenya dikurangi waktu untuk register dan logika. Untuk clock yang cepat sisa itu mengecil lebih cepat daripada periodenya sendiri. ¦ **Where it stops:** here $t$ is the period minus the time for registers and logic. For fast clocks that remainder shrinks faster than the period itself.
}
& sk-jangkau Bagian chip 10 mm × 10 mm yang tercapai dari tengah dalam satu clock, terhadap frekuensi (GHz), dengan 150 ps untuk register. Penggeser: tunda kawat (ps/mm). ¦ The share of a 10 mm × 10 mm chip reached from its centre in one clock, against frequency (GHz), with 150 ps for registers. Slider: wire delay (ps/mm).
{= **Dari sudut ke sudut.** Sebuah chip berukuran 10 mm × 10 mm. Kawatnya punya tunda 70 ps/mm, dan clock-nya 2 GHz. Registernya memakan 150 ps dari setiap periode. Berapa clock yang diperlukan dari satu sudut ke sudut yang berseberangan? ¦ **From corner to corner.** A chip measures 10 mm × 10 mm. Its wires have a delay of 70 ps/mm, and its clock is 2 GHz. The registers take 150 ps of every period. How many clocks does it take from one corner to the opposite one?
. **Tundanya.** Jalannya 20 mm, jadi $20\cdot70=1400$ ps. ¦ **The delay.** The way is 20 mm, so $20\cdot70=1400$ ps.
. **Per clock.** Tersisa $500-150=350$ ps untuk kawat. $\frac{1400}{350}=4$ clock. ¦ **Per clock.** $500-150=350$ ps are left for wire. $\frac{1400}{350}=4$ clocks.
. **Artinya.** Sebuah pertanyaan ke sana dan jawabannya kembali memakan 8 clock, tanpa ada yang menghitung apa pun. ¦ **What it means.** A question to that corner and the answer back take 8 clocks, without anyone computing anything.
}
# Register di tengah kawat ¦ Registers inside a wire
. Jadi kita memotong kawat yang panjang dengan register. Untuk datanya itu mudah. Tetapi di sebuah [antarmuka ready/valid](#/chips/lessons/fifo-pipeline) ada juga sebuah sinyal yang berjalan **mundur**: ‹ready›, yang mengatakan apakah penerimanya punya tempat. ¦ So we cut a long wire with registers. For the data that is easy. But in a [ready/valid interface](#/chips/lessons/fifo-pipeline) there is also a signal that runs **backwards**: ‹ready›, which says whether the receiver has room.
. Kalau ‹ready› kita biarkan lewat begitu saja, jalurnya masih sepanjang seluruh kawat. Kalau ia juga kita beri register, pengirimnya terlambat tahu bahwa penerimanya penuh. Satu data lagi sudah ada di jalan. Ke mana ia harus pergi? ¦ If we let ‹ready› simply pass through, its path is still as long as the whole wire. If we give it a register too, the sender learns too late that the receiver is full. One more item is already on its way. Where should it go?
: Skid buffer ¦ Skid buffer :: Sebuah tahap dengan dua tempat: satu register keluaran, dan satu tempat cadangan untuk data yang sudah telanjur dikirim. Namanya datang dari sebuah mobil yang masih meluncur setelah direm. ¦ A stage with two places: one output register, and one spare place for an item that had already been sent. The name comes from a car that still skids after braking.
@ sk-skid Tahap dengan tempat cadangan: ‹ready› berasal dari register, dan data yang telanjur dikirim punya tempat. ¦ A stage with a spare place: ‹ready› comes from a register, and data already sent has somewhere to go.
{! **Dua tempat diperlukan, dan cukup.** Sebuah tahap mengeluarkan ‹valid›, data, dan ‹ready› semuanya dari register. Supaya bisa memindahkan satu data di setiap clock, ia memerlukan tempat untuk **dua** data. ¦ **Two places are needed, and enough.** A stage gives ‹valid›, data and ‹ready› all out of registers. To be able to move one item at every clock, it needs room for **two** items.
. **Asumsi:** tidak ada data yang boleh hilang. Penerimanya boleh berhenti kapan saja, tanpa memberi tahu lebih dulu. ¦ **Assumptions:** no item may be lost. The receiver may stop at any time, without notice.
. **Langkah 1: satu tidak cukup.** Misalkan satu-satunya tempat terisi. Karena ‹ready› datang dari sebuah register, tahapnya harus memilihnya **sebelum** ia tahu apakah isinya akan diambil. Kalau ia memilih 1 dan penerimanya berhenti, data yang baru menimpa yang lama. Jadi ia harus memilih 0 setiap kali tempatnya terisi. Itu paling banyak satu data per dua clock. ¦ **Step 1: one is not enough.** Suppose the only place is filled. Because ‹ready› comes from a register, the stage must choose it **before** it knows whether its item will be taken. If it chooses 1 and the receiver stops, the new item overwrites the old one. So it must choose 0 whenever its place is filled. That is at most one item per two clocks.
. **Langkah 2: dua cukup.** Ambil ‹ready› $=$ “tempat cadangannya kosong”. Kalau penerimanya berhenti, satu data yang ada di jalan masuk ke cadangan, dan ‹ready› turun di clock berikutnya. Selama penerimanya terus mengambil, cadangannya tidak pernah dipakai, dan satu data lewat di setiap clock. $\blacksquare$ ¦ **Step 2: two are enough.** Take ‹ready› $=$ “the spare place is empty”. If the receiver stops, the one item on its way goes into the spare, and ‹ready› falls at the next clock. As long as the receiver keeps taking, the spare is never used, and one item passes at every clock. $\blacksquare$
}
. Kode berikut berisi ketiga cara itu, dan merangkai delapan tahap dari masing-masing. Penerimanya berhenti di sebagian dari clock, dipilih secara acak. ¦ The next code contains all three ways, and chains eight stages of each. The receiver stops in a part of the clocks, chosen at random.
$ soc/skid.sv
> skid
{= **Dari mana 4286?** Dengan satu tempat dan ‹ready› dari sebuah register rangkaiannya memberi 4286 data dalam 10 000 clock, kalau penerimanya berhenti 25 % dari waktu. Kenapa bukan $0.75\cdot5000=3750$? ¦ **Where do 4286 come from?** With one place and ‹ready› from a register, the circuit gives 4286 items in 10,000 clocks if the receiver stops 25 % of the time. Why not $0.75\cdot5000=3750$?
. **Tahap yang terakhir.** Ia memerlukan satu clock untuk terisi. Lalu ia menunggu sampai diambil, rata-rata $\frac1{0.75}=\frac43$ clock. ¦ **The last stage.** It needs one clock to be filled. Then it waits until its item is taken, on average $\frac1{0.75}=\frac43$ clocks.
. **Bersama.** Satu data per $1+\frac43=\frac73$ clock, jadi lajunya $\frac37=0.4286$. ¦ **Together.** One item per $1+\frac43=\frac73$ clocks, so the rate is $\frac37=0.4286$.
. **Untuk 50 %.** $\frac1{1+2}=\frac13$. Yang diukur 0.3315. ¦ **For 50 %.** The rate is $\frac1{1+2}=\frac13$. Measured is 0.3315.
}
# Ringkasan ¦ Summary
| Cara ¦ Way | ‹ready› | Laju ¦ Rate |
| ‹ready› lewat begitu saja ¦ ‹ready› passes through | Satu jalur yang panjang ¦ One long path | Penuh ¦ Full |
| Satu tempat, ‹ready› dari register ¦ One place, ‹ready› from a register | Pendek ¦ Short | Paling banyak separuh ¦ At most a half |
| Skid buffer, dua tempat ¦ Skid buffer, two places | Pendek ¦ Short | Penuh ¦ Full |
# Tantangan ¦ Challenges
{ **Kredit.** Sebuah kawat punya perjalanan bolak-balik selama $R$ clock. Pengirimnya mulai dengan $C$ kredit. Setiap data yang dikirim memakai satu kredit. Penerimanya mengembalikan kredit itu saat datanya diambil dari penyangganya. Buktikan bahwa lajunya $\min\left(1,\frac CR\right)$ kalau penerimanya selalu langsung mengambil. Buktikan juga bahwa penyangga dengan $C$ tempat tidak pernah meluap. ¦ **Credits.** A wire has a round trip of $R$ clocks. The sender starts with $C$ credits. Every item sent uses one credit. The receiver returns that credit when the item is taken from its buffer. Prove that the rate is $\min\left(1,\frac CR\right)$ if the receiver always takes at once. Prove also that a buffer of $C$ places never overflows.
. **Langkah 1: lajunya.** Setiap kredit berputar: ia dipakai, dan $R$ clock kemudian ia kembali. Dalam waktu yang lama $T$ satu kredit dipakai paling banyak $\frac TR$ kali. Semua $C$ kredit bersama memberi $\frac{CT}R$ data. Pengirimnya juga mengirim paling banyak satu per clock. Kalau ia mengirim begitu ia punya kredit, batas ini tercapai. ¦ **Step 1: the rate.** Every credit goes round: it is used, and $R$ clocks later it is back. In a long time $T$ one credit is used at most $\frac TR$ times. All $C$ credits together give $\frac{CT}R$ items. The sender also sends at most one per clock. If it sends as soon as it has a credit, this limit is reached.
. **Langkah 2: penyangganya.** Data di penyangga $+$ data di jalan $+$ kredit yang tersisa $+$ kredit yang sedang pulang $=C$, selalu. Jadi di penyangga ada paling banyak $C$. $\blacksquare$ ¦ **Step 2: the buffer.** Items in the buffer $+$ items on the way $+$ credits left $+$ credits returning $=C$, always. So there are at most $C$ in the buffer. $\blacksquare$
}
{ **Aturan Rent.** Pengalaman menunjukkan bahwa sebuah blok dengan $G$ gerbang punya kira-kira $kG^p$ kawat yang keluar darinya. Ambil $k=4$ dan $p=0.6$. Berapa kawat yang keluar dari sebuah blok dengan sejuta gerbang? Berapa dari dua blok dengan masing-masing setengah juta? Apa artinya itu untuk membagi sebuah chip? ¦ **Rent's rule.** Experience shows that a block of $G$ gates has about $kG^p$ wires leaving it. Take $k=4$ and $p=0.6$. How many wires leave a block of a million gates? How many leave two blocks of half a million each? What does that mean for dividing a chip?
. **Langkah 1: hitung.** Satu blok: $4\cdot10^{3.6}=15\,924$. Dua blok: $2\cdot4\cdot(5\cdot10^5)^{0.6}=2\cdot10\,506=21\,012$. ¦ **Step 1: compute.** One block: $4\cdot10^{3.6}=15\,924$. Two blocks: $2\cdot4\cdot(5\cdot10^5)^{0.6}=2\cdot10\,506=21\,012$.
. **Langkah 2: yang di antaranya.** Selisihnya adalah kawat yang menghubungkan kedua belahannya. Setiap kawat seperti itu dihitung dua kali: $\frac{21\,012-15\,924}2=2544$. $\blacksquare$ ¦ **Step 2: those in between.** The difference comes from wires that join the two halves. Every such wire is counted twice: $\frac{21\,012-15\,924}2=2544$. $\blacksquare$
. **Artinya.** Luas sebuah blok tumbuh seperti $G$, kelilingnya hanya seperti $\sqrt G$, dan kawatnya seperti $G^{0.6}$. Jadi semakin besar bloknya, semakin sesak pinggirnya. ¦ **What it means.** The area of a block grows like $G$, its edge only like $\sqrt G$, and its wires like $G^{0.6}$. So the larger the block, the more crowded its edge.
}
{ **Di mana kita memotong?** Sebuah jalur terdiri dari logika selama 300 ps, kawat selama 900 ps, dan logika selama 200 ps. Setiap potongan kehilangan 100 ps untuk registernya. Kawatnya boleh dipotong di mana saja, tetapi logikanya tidak. Berapa register yang diperlukan untuk 2 GHz? ¦ **Where do we cut?** A path consists of 300 ps of logic, 900 ps of wire, and 200 ps of logic. Every piece loses 100 ps for its register. The wire may be cut anywhere, but the logic may not. How many registers are needed for 2 GHz?
. **Langkah 1: per potongan.** Tersedia $500-100=400$ ps. ¦ **Step 1: per piece.** Available are $500-100=400$ ps.
. **Langkah 2: potongannya.** Yang pertama: logika 300 dan kawat 100. Yang terakhir: kawat 200 dan logika 200. Tersisa $900-300=600$ ps kawat, dan itu dua potongan lagi. ¦ **Step 2: the pieces.** The first: logic 300 and wire 100. The last: wire 200 and logic 200. That leaves $900-300=600$ ps of wire, and those are two more pieces.
. **Langkah 3: apakah lebih sedikit mungkin?** Semuanya 1400 ps, dan $\frac{1400}{400}=3.5$. Jadi paling sedikit empat potongan, dengan tiga register di antaranya. $\blacksquare$ ¦ **Step 3: are fewer possible?** Everything is 1400 ps, and $\frac{1400}{400}=3.5$. So at least four pieces, with three registers in between. $\blacksquare$
}
? Sebuah kawat punya perjalanan bolak-balik selama 12 clock, dan pengirimnya punya 8 kredit. Berapa lajunya? ¦ A wire has a round trip of 12 clocks, and the sender has 8 credits. What is the rate?
+ 0.67 data per clock ¦ 0.67 items per clock
- 1 data per clock ¦ 1 item per clock
- 0.08 data per clock ¦ 0.08 items per clock
- 1.5 data per clock ¦ 1.5 items per clock
^ $\frac8{12}$. ¦ $\frac8{12}=0.67$.
? Sebuah tahap punya satu tempat, dan ‹ready›-nya datang dari sebuah register. Berapa laju terbaiknya? ¦ A stage has one place, and its ‹ready› comes from a register. What is its best rate?
+ Setengah dari penuh ¦ Half of full
- Penuh ¦ Full
- Sepertiga dari penuh ¦ A third of full
- Seperempat dari penuh ¦ A quarter of full
^ Ia terisi, dikosongkan, terisi, dan dikosongkan. ¦ It is filled, emptied, filled and emptied.
? Kalau ‹ready› lewat begitu saja, lajunya penuh. Kenapa kita tidak memakai cara itu untuk 8 tahap? ¦ If ‹ready› simply passes through, the rate is full. Why do we not use that way for 8 stages?
+ Karena ‹ready› lalu menjadi satu jalur gerbang yang panjang ¦ Because ‹ready› then becomes one long path of gates
- Karena datanya bisa hilang ¦ Because data may be lost
- Karena ia memerlukan sebuah memori ¦ Because it needs a memory
- Karena urutan dari datanya berubah ¦ Because the order of the data changes
^ Datanya sudah dipotong oleh register, tetapi ‹ready› belum. ¦ The data are cut by registers, but ‹ready› is not.
? Clock-nya naik dari 1 ke 2 GHz, dan registernya tidak memakan waktu. Berapa bagian dari gerbangnya yang masih terjangkau dalam satu clock? ¦ The clock goes from 1 to 2 GHz, and registers take no time. What part of the gates can still be reached within one clock?
+ Seperempat ¦ A quarter
- Separuh ¦ A half
- Semuanya ¦ All of them
- Seperdelapan ¦ An eighth
^ Luasnya sebanding dengan kuadrat dari waktunya. ¦ The area is proportional to the square of the time.
? Berapa besar penyangga yang diperlukan oleh sebuah penerima yang memakai kredit? ¦ How large a buffer does a receiver with credits need?
+ Sama dengan banyaknya kredit ¦ As large as the number of credits
- Selalu satu data ¦ Always one item
- Selalu dua data ¦ Always two items
- Setengah dari perjalanan bolak-baliknya ¦ Half of the round trip
^ Semua kredit bisa menjadi data yang sedang menunggu. ¦ All credits may have turned into waiting items.
? Sebuah kawat sepanjang 6 mm punya tunda 100 ps/mm. Di setiap clock tersisa 250 ps untuk kawat. Berapa clock yang diperlukan? ¦ A wire of 6 mm has a delay of 100 ps/mm. In every clock 250 ps are left for wire. How many clocks are needed?
+ 3
- 2
- 6
- 1
^ $\left\lceil\frac{600}{250}\right\rceil=\lceil2.4\rceil$. ¦ $\left\lceil\frac{600}{250}\right\rceil=\lceil2.4\rceil=3$.
`),

lesson('sk-petakan', 'sk-alur', 'Sintesis: menutup graf dengan sel ¦ Synthesis: covering a graph with cells', 'Bab ini menjelaskan bagaimana sebuah alat mengubah sebuah tanda tambah menjadi sel yang sebenarnya, dan membuktikan kapan hasilnya yang terbaik. ¦ This chapter explains how a tool turns a plus sign into real cells, and proves when its result is the best possible.', String.raw`
. Di [bab tentang sintesis](#/chips/lessons/sintesis) kita belajar kode mana yang bisa menjadi perangkat keras. Sekarang kita melihat ke dalam alatnya. Bagaimana ia memilih gerbangnya? Dan seberapa baik pilihannya? ¦ In the [chapter on synthesis](#/chips/lessons/sintesis) we learned which code can become hardware. Now we look inside the tool. How does it choose the gates? And how good is its choice?
. Ia bekerja dalam tiga langkah. Pertama ia menulis fungsinya sebagai sebuah jaringan dari gerbang NAND dan inverter. Lalu ia menyederhanakan jaringan itu. Lalu ia **memetakannya** ke sel-sel yang benar-benar dijual oleh pabriknya. Langkah yang ketiga punya sebuah teori yang indah, dan bab ini tentang itu. ¦ It works in three steps. First it writes the function as a network of NAND gates and inverters. Then it simplifies that network. Then it **maps** it onto the cells that the factory really sells. The third step has a beautiful theory, and this chapter is about that.
: Sel ¦ Cell :: Sebuah gerbang yang sudah digambar oleh pabriknya, dengan luas dan tunda yang diketahui. Kumpulannya disebut **pustaka sel**. ¦ A gate that the factory has already drawn, with a known area and delay. The collection is called a **cell library**.
: AOI21 dan OAI21 ¦ AOI21 and OAI21 :: Dua sel yang mengerjakan beberapa hal sekaligus: AOI21 memberi $\overline{ab+c}$, dan OAI21 memberi $\overline{(a+b)c}$. ¦ Two cells that do several things at once: AOI21 gives $\overline{ab+c}$, and OAI21 gives $\overline{(a+b)c}$.
: Graf ¦ Graph :: Sebuah gambar dari titik (**simpul**) dan panah di antaranya. Di sini setiap NAND adalah sebuah simpul, dan setiap kawat sebuah panah. ¦ A picture of points (**nodes**) and arrows between them. Here every NAND is a node, and every wire an arrow.
# Menutup pohon ¦ Covering a tree
. Setiap sel punya sebuah **pola**: ia sama dengan beberapa NAND dan inverter bersama. **Menutup** graf berarti meletakkan pola-pola itu di atasnya sampai setiap NAND ada di dalam sebuah sel. Ada banyak cara untuk itu. Kita mencari yang paling murah. ¦ Every cell has a **pattern**: it equals a few NANDs and inverters together. **Covering** the graph means laying those patterns on it until every NAND lies inside some cell. There are many ways of doing so. We look for the cheapest.
: Pohon ¦ Tree :: Sebuah graf di mana setiap sinyal dipakai tepat satu kali. Keluarannya adalah **akar**-nya, dan masukannya adalah **daun**-nya. ¦ A graph in which every signal is used exactly once. The output is its **root**, and the inputs are its **leaves**.
: Pemrograman dinamis ¦ Dynamic programming :: Sebuah cara untuk menyelesaikan masalah yang besar dengan menyimpan jawaban terbaik dari semua masalah bagian yang lebih kecil. Lihat [bab tentang itu](#/math/lessons/ag-dp). ¦ A way to solve a large problem by keeping the best answers of all smaller partial problems. See the [chapter about it](#/math/lessons/ag-dp).
{! **Luas terkecil dari sebuah pohon.** Kalau grafnya sebuah pohon, pemrograman dinamis dari daun ke akar memberi luas yang terkecil. ¦ **The smallest area of a tree.** If the graph is a tree, dynamic programming from the leaves to the root gives the smallest area.
. **Asumsi:** setiap sel punya luas yang tetap. ¦ **Assumption:** every cell has a fixed area.
. **Langkah 1: sel yang teratas.** Sebut $A(v)$ luas terkecil untuk membuat sinyal $v$. Sinyal itu harus datang dari suatu sel $c$ yang polanya cocok di $v$. Sebut masukan dari sel itu $u_1,\dots,u_k$. ¦ **Step 1: the topmost cell.** Call $A(v)$ the smallest area that makes signal $v$. That signal must come out of some cell $c$ whose pattern fits at $v$. Call the inputs of that cell $u_1,\dots,u_k$.
. **Langkah 2: bagian-bagiannya terpisah.** Di sebuah pohon yang ada di bawah $u_1$ tidak punya apa pun yang sama dengan yang di bawah $u_2$. Jadi biayanya dijumlahkan, dan setiap bagian bisa dioptimalkan sendiri: ¦ **Step 2: the parts are separate.** In a tree what lies below $u_1$ has nothing in common with what lies below $u_2$. So the costs add up, and each part can be optimised by itself:
= A(v)=\min_c\left(A_c+\sum_iA(u_i)\right)
. Di sini $A_c$ adalah luas dari sel $c$, dan kita mengambil minimum dari semua sel yang cocok. ¦ Here $A_c$ is the area of cell $c$, and we take the minimum over all cells that fit.
. **Langkah 3: dari daun ke akar.** Untuk masukannya $A=0$. Kalau kita menghitung dari sana ke atas, setiap $A(u_i)$ sudah yang terbaik saat ia diperlukan. $\blacksquare$ ¦ **Step 3: from the leaves to the root.** For the inputs $A=0$. If we compute upwards from there, every $A(u_i)$ is already the best when it is needed. $\blacksquare$
. **Batas berlakunya:** kalau sebuah sinyal dipakai dua kali, grafnya bukan pohon lagi. Lalu mencari luas terkecil menjadi [NP-sulit](#/math/lessons/ag-sulit). Alatnya karena itu memotong graf di titik-titik itu, dan menutup setiap pohon sendiri-sendiri. ¦ **Where it stops:** if a signal is used twice, the graph is no longer a tree. Then finding the smallest area becomes [NP-hard](#/math/lessons/ag-sulit). So the tool cuts the graph at such points, and covers each tree by itself.
}
. Yang mengejutkan, untuk **tunda** tidak ada masalah seperti itu. ¦ Surprisingly, for **delay** there is no such problem.
{! **Tunda terkecil dari graf apa pun.** Untuk tunda pemrograman dinamis yang sama memberi yang terbaik di **setiap** graf, asalkan simpulnya boleh digandakan. ¦ **The smallest delay of any graph.** For delay the same dynamic programming gives the best result on **every** graph, as long as nodes may be duplicated.
. **Asumsi:** setiap sel punya tunda yang tetap, yang tidak bergantung pada apa yang digerakkannya. ¦ **Assumption:** every cell has a fixed delay, which does not depend on what it drives.
. **Langkah 1: rumusnya.** Sebut $D(v)$ saat paling awal sinyal $v$ bisa siap, dan $D_c$ tunda dari sel $c$: ¦ **Step 1: the formula.** Call $D(v)$ the earliest moment at which signal $v$ can be ready, and $D_c$ the delay of cell $c$:
= D(v)=\min_c\left(D_c+\max_iD(u_i)\right)
. **Langkah 2: tumpang tindih tidak mengganggu.** Mungkin dua sel menginginkan simpul yang sama, dibuat dengan dua cara yang berbeda. Kalau begitu kita membuatnya dua kali. Itu memakan luas, tetapi tidak memakan waktu. ¦ **Step 2: overlap does not matter.** Perhaps two cells want the same node, made in two different ways. Then we make it twice. That takes area, but no time.
. **Langkah 3: lebih cepat tidak pernah merugikan.** Sebuah $D(u_i)$ yang lebih kecil tidak pernah membuat $D(v)$ lebih besar. Jadi kita boleh memilih yang terbaik di setiap simpul. $\blacksquare$ ¦ **Step 3: faster never hurts.** A smaller $D(u_i)$ never makes $D(v)$ larger. So we may choose the best at every node. $\blacksquare$
. **Artinya untuk sebuah FPGA.** Bukti yang sama berlaku untuk [LUT](#/chips/lessons/lb-fpga) dengan $k$ masukan. “Pola”-nya lalu adalah semua cara untuk memotong bagian bawah dari graf dengan paling banyak $k$ sinyal. ¦ **What it means for an FPGA.** The same proof holds for [LUTs](#/chips/lessons/lb-fpga) with $k$ inputs. The “patterns” are then all ways of cutting off the lower part of the graph with at most $k$ signals.
}
. Program berikut mengerjakan tepat itu. Ia membuat sebuah penjumlah 16 bit dari NAND, dan menutupnya tiga kali: hanya dengan NAND2 dan inverter, dengan luas terkecil, dan dengan tunda terkecil. ¦ The next program does exactly that. It makes a 16-bit adder of NANDs, and covers it three times: with only NAND2 and inverters, with the smallest area, and with the smallest delay.
$ soc/map.py
> map
{= **Kenapa lebih cepat?** Kenapa tundanya turun dari 45.0 ke 33.6? Dan apa harganya? ¦ **Why is it faster?** Why does the delay fall from 45.0 to 33.6? And what is the price?
. **Sebelumnya.** Jalur yang terpanjang adalah jalur carry. Dengan NAND2 setiap bit memerlukan dua gerbang, jadi $2\cdot1.4=2.8$. ¦ **Before.** The longest path is that of the carry. With NAND2 every bit takes two gates, so $2\cdot1.4=2.8$.
. **Sekarang.** Satu AOI21 atau OAI21 mengerjakan seluruh bit itu dalam 2.0. Keduanya membalik hasilnya. Karena itu mereka dipakai bergantian: bit yang berikutnya memakai carry yang terbalik. ¦ **Now.** One AOI21 or OAI21 does that whole bit in 2.0. Both invert their result. That is why they are used in turn: the next bit works with an inverted carry.
. **Selisihnya.** $15\cdot(2.8-2.0)=12$. Yang diukur 11.4, dan sisanya terjadi di kedua ujungnya. ¦ **The difference.** It is $15\cdot(2.8-2.0)=12$. Measured is 11.4, and the rest happens at the two ends.
. **Harganya.** 256 satuan luas sebagai ganti 247. Ada 17 inverter untuk membetulkan tandanya. ¦ **The price.** 256 units of area instead of 247. There are 17 inverters to put the signs right.
}
# Yang tidak dilihat oleh pemetaan ¦ What mapping does not see
{= **Tujuh tingkat atau dua?** Dengan LUT dengan 6 masukan program itu menemukan 7 tingkat. Tetapi bit teratas dari jumlahnya hanyalah sebuah fungsi dari 32 masukan. Berapa tingkat yang paling sedikit diperlukan? ¦ **Seven levels or two?** With LUTs of 6 inputs that program finds 7 levels. But the top bit of the sum is only a function of 32 inputs. How many levels are needed at least?
. **Batas bawahnya.** $d$ tingkat mencapai paling banyak $6^d$ masukan. $6^2=36\ge32$, jadi dua tingkat tidak dilarang. ¦ **The lower limit.** $d$ levels reach at most $6^d$ inputs. $6^2=36\ge32$, so two levels are not ruled out.
. **Kenapa ia tidak menemukannya?** Pemetaannya optimal untuk **graf yang diberikan**, dan graf itu sebuah rantai carry. Untuk mendapat [penjumlah prefix](#/electronics/lessons/ic-jumlah) grafnya sendiri harus diubah dulu. ¦ **Why does it not find them?** The mapping is optimal for **the graph it is given**, and this graph is a carry chain. To get a [prefix adder](#/electronics/lessons/ic-jumlah) the graph itself must be changed first.
. **Artinya.** Karena itu hasil dari sintesis bergantung pada cara kamu menulis kodenya. ¦ **What it means.** This is why the result of synthesis depends on how you write your code.
}
& sk-tingkat Tingkat paling sedikit terhadap banyaknya masukan $n$: batas bawah untuk fungsi apa pun, dan rantai yang mengerjakan masukan satu per satu. Penggeser: masukan per tabel. ¦ The fewest levels against the number of inputs $n$: the lower bound for any function, and a chain that takes in the inputs one after another. Slider: inputs per table.
# Ringkasan ¦ Summary
| Yang dicari ¦ Goal | Di sebuah pohon ¦ On a tree | Di graf apa pun ¦ On any graph |
| Luas terkecil ¦ Smallest area | Pemrograman dinamis, tepat ¦ Dynamic programming, exact | NP-sulit ¦ NP-hard |
| Tunda terkecil ¦ Smallest delay | Pemrograman dinamis, tepat ¦ Dynamic programming, exact | Juga, dengan menggandakan simpul ¦ The same, by duplicating nodes |
# Tantangan ¦ Challenges
{ **Tutupi sendiri.** Fungsi $y=\overline{ab+c}$ ditulis sebagai $\text{INV}(\text{NAND}(\text{NAND}(a,b),\text{INV}(c)))$. Luas dari selnya INV 1, NAND2 2, NOR2 2, dan AOI21 3. Temukan ketiga cara untuk menutupnya, dan yang termurah. ¦ **Cover it yourself.** The function $y=\overline{ab+c}$ is written as $\text{INV}(\text{NAND}(\text{NAND}(a,b),\text{INV}(c)))$. The areas of the cells are INV 1, NAND2 2, NOR2 2 and AOI21 3. Find the three ways of covering it, and the cheapest.
. **Satu sel per gerbang.** $1+2+2+1=6$. ¦ **One cell per gate.** That costs $1+2+2+1=6$.
. **Sebuah NOR2 di atas.** $\text{NOR}(x,c)$ dengan $x=ab$. Itu memerlukan NAND2 dan INV untuk membuat $ab$: $2+2+1=5$. ¦ **A NOR2 on top.** $\text{NOR}(x,c)$ with $x=ab$. It needs a NAND2 and an INV to make $ab$: $2+2+1=5$.
. **AOI21.** Ia menutup semuanya sekaligus, dengan 3. $\blacksquare$ ¦ **AOI21.** It covers everything at once, for 3. $\blacksquare$
}
{ **Kenapa pohon saja tidak cukup.** Beri sebuah contoh dengan satu sinyal yang dipakai dua kali, di mana memotong grafnya di sana memberi luas yang lebih besar daripada menggandakan sinyal itu. ¦ **Why trees are not enough.** Give an example with one signal that is used twice, where cutting the graph there gives a larger area than duplicating that signal.
. **Contohnya.** Ambil dua keluaran, $\overline{ab+c}$ dan $\overline{ab+d}$. Keduanya memakai $s=\text{NAND}(a,b)$. ¦ **The example.** Take two outputs, $\overline{ab+c}$ and $\overline{ab+d}$. Both use $s=\text{NAND}(a,b)$.
. **Dipotong di $s$.** Buat $s$ dengan sebuah NAND2 (2) dan $\bar s=ab$ dengan sebuah INV (1). Setiap keluaran lalu sebuah NOR2 (2). Bersama $2+1+2+2=7$. ¦ **Cut at $s$.** Make $s$ with a NAND2 (2) and $\bar s=ab$ with an INV (1). Each output is then a NOR2 (2). Together $2+1+2+2=7$.
. **Digandakan.** Dua AOI21, masing-masing dengan $ab$-nya sendiri di dalamnya: $3+3=6$. $\blacksquare$ ¦ **Duplicated.** Two AOI21, each with its own $ab$ inside: $3+3=6$. $\blacksquare$
}
{ **Batas bawah untuk tabel.** Sebuah rangkaian dari tabel dengan $k$ masukan punya satu keluaran yang bergantung pada $n$ sinyal. Buktikan bahwa ia memerlukan paling sedikit $\left\lceil\frac{n-1}{k-1}\right\rceil$ tabel dan paling sedikit $\lceil\log_kn\rceil$ tingkat. Bisakah keduanya tercapai sekaligus untuk XOR dari 36 masukan dengan $k=6$? ¦ **Lower limits for tables.** A circuit of tables with $k$ inputs has one output that depends on $n$ signals. Prove that it needs at least $\left\lceil\frac{n-1}{k-1}\right\rceil$ tables and at least $\lceil\log_kn\rceil$ levels. Can both be reached at once for the XOR of 36 inputs with $k=6$?
. **Langkah 1: banyaknya tabel.** Mulai dari keluarannya, satu sinyal yang masih harus dibuat. Setiap tabel menggantikan satu sinyal seperti itu dengan paling banyak $k$ yang lain, jadi menambah paling banyak $k-1$. Untuk mencapai $n$ diperlukan paling sedikit $\frac{n-1}{k-1}$ tabel. ¦ **Step 1: the number of tables.** Start from the output, one signal that still has to be made. Every table replaces one such signal by at most $k$ others, so it adds at most $k-1$. To reach $n$ takes at least $\frac{n-1}{k-1}$ tables.
. **Langkah 2: tingkatnya.** Setiap tingkat mengalikan banyaknya sinyal paling banyak dengan $k$. ¦ **Step 2: the levels.** Every level multiplies the number of signals by at most $k$.
. **Langkah 3: XOR dari 36.** Batasnya $\frac{35}5=7$ tabel dan 2 tingkat. Enam tabel masing-masing mengambil 6 masukan, dan yang ketujuh menggabungkan hasilnya. Jadi ya. $\blacksquare$ ¦ **Step 3: the XOR of 36.** The limits are $\frac{35}5=7$ tables and 2 levels. Six tables take 6 inputs each, and the seventh combines their results. So yes. $\blacksquare$
}
? Kenapa luas terkecil dari sebuah pohon mudah ditemukan? ¦ Why is the smallest area of a tree easy to find?
+ Karena bagian-bagian di bawah sebuah sel saling terpisah ¦ Because the parts below a cell are separate
- Karena pohon selalu kecil ¦ Because trees are always small
- Karena semua sel punya luas yang sama ¦ Because all cells have the same area
- Karena pohon tidak punya tunda ¦ Because trees have no delay
^ Biayanya bisa dijumlahkan tanpa ada yang dihitung dua kali. ¦ The costs can be added without counting anything twice.
? Sebuah fungsi bergantung pada 100 masukan. Berapa tingkat yang paling sedikit diperlukan dengan tabel dengan 4 masukan? ¦ A function depends on 100 inputs. How many levels are needed at least with tables of 4 inputs?
+ 4
- 3
- 25
- 33
^ $4^3=64<100\le256=4^4$. ¦ $4^3=64<100\le256=4^4$, so 4 levels.
? Berapa tunda yang ditambahkan oleh setiap bit di versi yang tercepat dari program itu? ¦ How much delay does every bit add in the fastest version of that program?
+ 2.0
- 2.8
- 1.4
- 33.6
^ Setiap bit melewati satu AOI21 atau satu OAI21. ¦ Every bit passes one AOI21 or one OAI21.
? Dua kode punya fungsi yang sama, tetapi alatnya memberi hasil yang berbeda. Kenapa? ¦ Two codes have the same function, but the tool gives different results. Why?
+ Karena pemetaannya mulai dari graf yang kamu tulis ¦ Because the mapping starts from the graph that you wrote
- Karena alatnya rusak ¦ Because the tool is broken
- Karena salah satu kodenya salah ¦ Because one of the codes is wrong
- Karena sel-selnya berubah ¦ Because the cells change
^ Penyederhanaannya mendekatkan keduanya, tetapi biasanya tidak sampai sama. ¦ The simplification brings the two closer, but usually not to the same graph.
? Kenapa menggandakan sebuah simpul bisa menolong tundanya? ¦ Why can duplicating a node help the delay?
+ Setiap pemakainya bisa punya versinya sendiri di dalam selnya ¦ Each user can have its own version inside its cell
- Sinyalnya menjadi dua kali lebih kuat ¦ The signal becomes twice as strong
- Luasnya menjadi lebih kecil ¦ The area becomes smaller
- Grafnya menjadi lebih kecil ¦ The graph becomes smaller
^ Tanpa itu sebuah sel tidak boleh menelan sinyal yang juga dipakai di tempat lain. ¦ Without it a cell may not swallow a signal that is also used elsewhere.
? Mana dari ini yang NP-sulit? ¦ Which of these is NP-hard?
+ Luas terkecil di graf yang umum ¦ The smallest area on a general graph
- Luas terkecil di sebuah pohon ¦ The smallest area on a tree
- Tunda terkecil dengan tunda sel yang tetap ¦ The smallest delay with fixed cell delays
- Jalur terpanjang di sebuah rangkaian tanpa putaran ¦ The longest path in a circuit without loops
^ Yang lain selesai dengan satu kali jalan dari masukan ke keluaran. ¦ The others take one pass from the inputs to the outputs.
`),

lesson('sk-sta', 'sk-alur', 'Timing statis dan reset ¦ Static timing and reset', 'Bab ini menjelaskan cara memeriksa waktu dari sejuta jalur tanpa satu pun simulasi, apa itu jalur palsu, dan cara melepaskan sebuah reset dengan aman. ¦ This chapter explains how to check the timing of a million paths without a single simulation, what false paths are, and how to release a reset safely.', String.raw`
. Sebuah chip dengan 100 masukan punya $2^{100}$ keadaan masukan yang mungkin. Kita tidak bisa mensimulasikan semuanya untuk memeriksa apakah setiap sinyal datang tepat waktu. Tetapi kita bisa mengajukan pertanyaan lain: berapa lama jalur yang **terpanjang**? Kalau bahkan itu cukup cepat, semua masukan aman. ¦ A chip with 100 inputs has $2^{100}$ possible input states. We cannot simulate them all to check whether every signal arrives in time. But we can ask another question: how long is the **longest** path? If even that is fast enough, all inputs are safe.
: Timing statis (STA) ¦ Static timing (STA) :: Memeriksa waktu dari sebuah rangkaian dengan mencari jalur terpanjang di grafnya, tanpa melihat nilai dari sinyalnya. ¦ Checking the timing of a circuit by finding the longest path in its graph, without looking at the values of the signals.
: Slack ¦ Slack :: Waktu yang tersisa. Kalau negatif, chip-nya gagal di clock itu. ¦ The time that is left. If it is negative, the chip fails at that clock.
# Jalur terpanjang ¦ The longest path
{! **Satu bilangan per gerbang cukup.** Beri setiap gerbang $g$ sebuah bilangan $L(g)=d_g+\max_uL(u)$. Maksimumnya diambil dari semua masukannya $u$, dan $d_g$ adalah tundanya. Maka untuk **setiap** masukan keluaran dari $g$ tidak lagi berubah setelah $L(g)$. ¦ **One number per gate is enough.** Give every gate $g$ a number $L(g)=d_g+\max_uL(u)$. The maximum is over all its inputs $u$, and $d_g$ is its delay. Then for **every** input the output of $g$ no longer changes after $L(g)$.
. **Asumsi:** tidak ada putaran dari logika saja, dan tidak ada gerbang yang lebih lambat dari $d_g$. ¦ **Assumptions:** there is no loop of logic alone, and no gate is slower than $d_g$.
. **Langkah 1: urutannya.** Tanpa putaran gerbangnya bisa diurutkan supaya setiap gerbang datang setelah semua masukannya. Untuk masukan dari rangkaiannya $L=0$. ¦ **Step 1: the order.** Without loops the gates can be ordered so that every gate comes after all its inputs. For the inputs of the circuit $L=0$.
. **Langkah 2: induksi.** Misalkan semua masukan dari $g$ diam setelah $\max_uL(u)$. Maka keluarannya diam paling lambat $d_g$ kemudian, dan itu $L(g)$. $\blacksquare$ ¦ **Step 2: induction.** Suppose all inputs of $g$ are at rest after $\max_uL(u)$. Then its output is at rest at most $d_g$ later, and that is $L(g)$. $\blacksquare$
. **Artinya.** Banyaknya **jalur** bisa luar biasa besar. Tetapi kita melihat setiap kawat hanya satu kali. ¦ **What it means.** The number of **paths** can be enormous. But we look at every wire only once.
}
. Di antara dua register jalurnya harus muat di satu periode $T$. Di awal hilang waktu $t_{cq}$ sampai keluaran dari register pertama berubah, dan di akhir waktu setup $t_{su}$ dari yang kedua, seperti di [bab tentang rangkaian sekuensial](#/chips/lessons/sekuensial): ¦ Between two registers the path must fit in one period $T$. At the start the time $t_{cq}$ is lost until the output of the first register changes, and at the end the setup time $t_{su}$ of the second, as in the [chapter on sequential circuits](#/chips/lessons/sekuensial):
= \text{slack}=T-t_{cq}-t_{su}-L
# Jalur palsu ¦ False paths
. Alatnya tidak melihat nilai. Itu membuatnya cepat dan aman, tetapi kadang juga terlalu pesimis. ¦ The tool does not look at values. That makes it fast and safe, but sometimes also too pessimistic.
: Jalur palsu ¦ False path :: Sebuah jalur yang ada di dalam graf, tetapi yang tidak pernah menentukan kapan keluarannya diam, apa pun masukannya. ¦ A path that exists in the graph, but that never decides when the output comes to rest, whatever the input.
. Contoh yang terkenal adalah **penjumlah carry-skip**. Di dalam sebuah penjumlah bit ke-$i$ meneruskan carry kalau $p_i=a_i\oplus b_i=1$. Di sini bitnya dibagi menjadi blok. Kalau **semua** bit di sebuah blok meneruskan, carry-nya boleh melompati blok itu lewat sebuah mux. ¦ A famous example is the **carry-skip adder**. In an adder bit $i$ passes the carry on if $p_i=a_i\oplus b_i=1$. Here the bits are divided into blocks. If **all** bits of a block pass it on, the carry may jump over that block through a mux.
@ sk-lompat Tiga blok. Jalur terpanjang di graf melewati semua bit, tetapi tidak ada masukan yang memakainya. ¦ Three blocks. The longest path in the graph goes through every bit, but no input ever uses it.
. Program berikut menghitung kedua hal untuk 9 bit: jalur terpanjang di grafnya, dan saat yang sebenarnya di mana setiap keluaran diam untuk **semua** $2^{19}$ masukan. ¦ The next program computes two things for 9 bits: the longest path in the graph, and the real moment at which every output is at rest for **all** $2^{19}$ inputs.
$ soc/sta.py
> sta
{! **Yang dilihat alat dan yang sebenarnya.** Sebuah penjumlah carry-skip punya $n$ bit dan blok dengan $m$ bit. AND dan OR memerlukan 1 satuan waktu, XOR dan mux 2. Alatnya melihat $2n+\frac{2n}m$. Sebenarnya keluarannya sudah diam setelah $4m+\frac{2n}m$. ¦ **What the tool sees and what is real.** A carry-skip adder has $n$ bits and blocks of $m$ bits. AND and OR take 1 unit of time, XOR and mux 2. The tool sees $2n+\frac{2n}m$. In reality the outputs are at rest after $4m+\frac{2n}m$.
. **Asumsi:** $m\ge2$, paling sedikit dua blok, dan semua masukan datang di waktu 0. ¦ **Assumptions:** $m\ge2$, at least two blocks, and all inputs arrive at time 0.
. **Langkah 1: yang dilihat alat.** XOR pertama 2, lalu $n-1$ bit dengan masing-masing sebuah AND dan OR, lalu $\frac nm-1$ mux, dan XOR terakhir: ¦ **Step 1: what the tool sees.** The first XOR 2, then $n-1$ bits with an AND and an OR each, then $\frac nm-1$ muxes, and the last XOR:
= 2+2(n-1)+2\left(\tfrac nm-1\right)+2=2n+\tfrac{2n}m
. **Langkah 2: sebuah blok di tengah.** Kalau semua $p=1$, mux-nya memilih carry yang masuk, jadi rantai di dalamnya tidak penting. Kalau ada satu $p_i=0$, bit itu sendiri menentukan carry-nya, tanpa menunggu yang di bawahnya. Rantainya mulai lagi dari sana. Jadi di kedua kasus rantai itu sudah diam di $2+2m$. ¦ **Step 2: a block in the middle.** If all $p=1$, the mux chooses the incoming carry, so the chain inside does not matter. If some $p_i=0$, that bit alone decides its carry, without waiting for those below. The chain starts again from there. So in both cases that chain is at rest by $2+2m$.
. **Langkah 3: jalur yang sebenarnya.** Carry-nya meninggalkan blok pertama di $2+2m$. Ia melewati $\frac nm-1$ mux, lalu $m-1$ bit di blok terakhir, dan sebuah XOR: ¦ **Step 3: the real path.** The carry leaves the first block at $2+2m$. It passes $\frac nm-1$ muxes, then $m-1$ bits in the last block, and an XOR:
= 2+2m+2\left(\tfrac nm-1\right)+2(m-1)+2=4m+\tfrac{2n}m
. Itu buktinya. $\blacksquare$ ¦ That completes the proof. $\blacksquare$
. **Batas berlakunya:** kalau mux-nya diganti dengan $c\lor(P\land c_{in})$, jalur yang panjang bisa menjadi nyata lagi. Sebuah OR yang harus turun ke 0 menunggu **kedua** masukannya. ¦ **Where it stops:** if the mux is replaced by $c\lor(P\land c_{in})$, the long path can become real again. An OR that must fall to 0 waits for **both** its inputs.
}
{= **Bandingkan dengan keluarannya.** Periksa baris ‹s8› untuk $n=9$ dan $m=3$. ¦ **Compare with the output.** Check the line ‹s8› for $n=9$ and $m=3$.
. **Yang dilihat alat.** $18+6=24$. ¦ **What the tool sees.** $18+6=24$, as in the output.
. **Yang sebenarnya.** $12+6=18$. ¦ **What is real.** $12+6=18$, as in the output.
. **Artinya.** Alatnya akan menolak sebuah clock dengan 20 satuan, padahal ia akan bekerja. ¦ **What it means.** The tool would reject a clock of 20 units, although it would work.
}
& sk-blok Tunda penjumlah carry-skip terhadap besar blok $m$: yang nyata dan yang dilihat alat. Penggeser: $n$ bit. ¦ Carry-skip adder delay against the block size $m$: the real one and the one the tool sees. Slider: $n$ bits.
# Memberi tahu alatnya ¦ Telling the tool
. Alatnya tidak tahu berapa cepat clock-nya, atau kapan sinyal dari luar datang. Kita harus memberitahunya, dalam sebuah berkas dengan **kendala**. Bahasanya disebut SDC. ¦ The tool does not know how fast the clock is, or when signals from outside arrive. We must tell it, in a file of **constraints**. The language is called SDC.
_ create_clock -period 2.0 [get_ports clk]
_ set_input_delay 0.6 -clock clk [get_ports data_in]
_ set_false_path -from [get_clocks clk_a] -to [get_clocks clk_b]
_ set_multicycle_path 3 -setup -from [get_pins mul/a_reg*/Q]
_ set_multicycle_path 2 -hold  -from [get_pins mul/a_reg*/Q]
. Baris pertama memberi periodenya, 2 ns. Yang kedua mengatakan bahwa ‹data_in› baru datang 0.6 ns setelah clock. Yang ketiga meminta alatnya untuk tidak memeriksa jalur di antara dua clock itu. Yang keempat mengatakan bahwa hasil dari sebuah pengali boleh memakan 3 clock. ¦ The first line gives the period, 2 ns. The second says that ‹data_in› arrives only 0.6 ns after the clock. The third asks the tool not to check paths between those two clocks. The fourth says that the result of a multiplier may take 3 clocks.
! Satu ‹set_false_path› yang salah menyembunyikan sebuah jalur yang nyata, dan tidak ada simulasi RTL yang akan menemukannya. Setiap baris seperti itu memerlukan alasan yang tertulis, dan lebih baik lagi sebuah bukti formal. ¦ One wrong ‹set_false_path› hides a real path, and no RTL simulation will find it. Every such line needs a written reason, and better still a formal proof.
{= **Baris yang kelima.** Clock-nya 2 ns, dan hasil pengalinya baru dibaca 3 clock kemudian. Kenapa baris dengan ‹-hold› juga diperlukan? ¦ **The fifth line.** The clock is 2 ns, and the multiplier's result is read only 3 clocks later. Why is the line with ‹-hold› needed as well?
. **Yang dilakukan baris keempat.** Ia memindahkan tepi yang membaca hasilnya ke 6 ns. Pemeriksaan [hold](#/chips/lessons/sekuensial) (datanya tidak boleh berubah terlalu cepat) ikut pindah, ke satu tepi sebelumnya: 4 ns. ¦ **What the fourth line does.** It moves the edge that reads the result to 6 ns. The [hold](#/chips/lessons/sekuensial) check (the data must not change too soon) moves along, to one edge before: 4 ns.
. **Akibatnya.** Alatnya lalu meminta datanya **bertahan** selama 4 ns, dan memasang banyak penyangga yang tidak berguna untuk memperlambatnya. ‹-hold 2› memindahkan pemeriksaan itu kembali ke 0. ¦ **The consequence.** The tool then demands that the data **stay** for 4 ns, and inserts many useless buffers to slow them down. ‹-hold 2› moves that check back to 0.
}
# Reset ¦ Reset
. Setelah chip-nya dinyalakan setiap flip-flop berisi nilai acak. Sebuah **reset** membawa semuanya ke keadaan awal yang diketahui. Kalau reset itu **asinkron**, ia bekerja tanpa menunggu clock. Itu bagus untuk memulai, karena mungkin clock-nya belum berjalan. ¦ After the chip is switched on every flip-flop holds a random value. A **reset** brings them all to a known starting state. If that reset is **asynchronous**, it works without waiting for the clock. That is good for starting up, because the clock may not be running yet.
. Bahayanya ada saat ia **dilepaskan**. Kalau itu terjadi di dekat sebuah tepi clock, sebagian dari flip-flopnya mulai satu clock lebih awal dari yang lain. Sebuah FSM lalu bisa masuk ke keadaan yang tidak ada. Obatnya adalah memasang resetnya secara asinkron, dan melepaskannya secara sinkron, lewat dua flip-flop. ¦ The danger comes when it is **released**. If that happens near a clock edge, some of the flip-flops start one clock earlier than the others. An FSM can then enter a state that does not exist. The cure is to assert the reset asynchronously, and to release it synchronously, through two flip-flops.
_ always_ff @(posedge clk or negedge rst_n)
_   if (!rst_n) {safe_rst_n, step} <= 2'b00;
_   else        {safe_rst_n, step} <= {step, 1'b1};
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Jalur terpanjang ¦ Longest path | $L(g)=d_g+\max_uL(u)$ |
| Slack | $T-t_{cq}-t_{su}-L$ |
| Jalur palsu ¦ False path | Ada di graf, tetapi tidak pernah penting ¦ In the graph, but never matters |
| Reset | Dipasang asinkron, dilepas sinkron ¦ Asserted asynchronously, released synchronously |
# Tantangan ¦ Challenges
{ **Blok yang terbaik.** Temukan $m$ yang membuat $4m+\frac{2n}m$ paling kecil, dan tunda yang didapat. Berapa itu untuk $n=32$? Blok mana yang akan dipilih oleh seseorang yang hanya membaca laporan dari alatnya? ¦ **The best block.** Find the $m$ that makes $4m+\frac{2n}m$ smallest, and the delay obtained. What is that for $n=32$? Which block would someone choose who only reads the report of the tool?
. **Langkah 1: turunkan ke $m$.** $4-\frac{2n}{m^2}=0$ memberi $m=\sqrt{\frac n2}$. Tundanya $4\sqrt{2n}$. ¦ **Step 1: differentiate by $m$.** $4-\frac{2n}{m^2}=0$ gives $m=\sqrt{\frac n2}$. The delay is $4\sqrt{2n}$.
. **Langkah 2: $n=32$.** $m=4$ dan tundanya 32. Sebuah [penjumlah ripple](#/chips/lessons/kombinasional) biasa memerlukan $2n+2=66$. ¦ **Step 2: $n=32$.** $m=4$ and the delay is 32. An ordinary [ripple adder](#/chips/lessons/kombinasional) needs $2n+2=66$.
. **Langkah 3: menurut laporannya.** $2n+\frac{2n}m$ selalu turun kalau $m$ naik. Jadi ia akan memilih satu blok raksasa, dan itu tepat penjumlah ripple. Sebuah alat yang pesimis bisa membuat kita merancang hal yang salah. $\blacksquare$ ¦ **Step 3: by the report.** $2n+\frac{2n}m$ always falls as $m$ grows. So they would choose one giant block, and that is exactly the ripple adder. A pessimistic tool can make us design the wrong thing. $\blacksquare$
}
{ **Jalur palsu itu sulit dibuktikan.** Tunjukkan bahwa pertanyaan “adakah masukan yang membuat jalur ini nyata?” sama sulitnya dengan [SAT](#/math/lessons/ag-sulit), pertanyaan apakah sebuah rumus logika bisa dibuat benar. ¦ **False paths are hard to prove.** Show that the question “is there an input that makes this path real?” is as hard as [SAT](#/math/lessons/ag-sulit), the question whether a logical formula can be made true.
. **Langkah 1: sebuah rangkaian.** Ambil rumus $f(x)$ yang mana pun. Buat $y=a\land f(x)$, dan beri $a$ tunda yang lebih panjang dari seluruh $f$. ¦ **Step 1: a circuit.** Take any formula $f(x)$. Build $y=a\land f(x)$, and give $a$ a delay longer than all of $f$.
. **Langkah 2: kedua pertanyaan itu sama.** Kalau $f(x)=0$, $y$ sudah pasti 0 sebelum $a$ datang. Kalau $f(x)=1$, ia harus menunggu $a$. Jadi jalur dari $a$ ke $y$ nyata tepat kalau ada $x$ dengan $f(x)=1$. $\blacksquare$ ¦ **Step 2: the two questions are the same.** If $f(x)=0$, $y$ is surely 0 before $a$ arrives. If $f(x)=1$, it must wait for $a$. So the path from $a$ to $y$ is real exactly if there is an $x$ with $f(x)=1$. $\blacksquare$
. **Artinya.** Tidak ada alat yang cepat dan tepat untuk semua rangkaian, kecuali kalau P = NP. Alat yang baik memakai sebuah pemecah SAT, tetapi hanya untuk beberapa jalur yang penting. ¦ **What it means.** No tool is both fast and exact for all circuits, unless P = NP. Good tools use a SAT solver, but only for the few paths that matter.
}
{ **Menghitung jalur.** Berapa jalur dari $a_0$ ke carry yang terakhir di sebuah penjumlah ripple dengan $n$ bit? Berapa di sebuah rantai dengan $k$ berlian, di mana jalurnya bercabang dua dan lalu bertemu lagi di setiap tingkat? Kenapa itu tidak mengganggu alatnya? ¦ **Counting paths.** How many paths are there from $a_0$ to the last carry in a ripple adder of $n$ bits? How many in a chain of $k$ diamonds, where the path forks into two and then joins again at every level? Why does that not trouble the tool?
. **Langkah 1: ripple.** Di bit 0 ada dua jalan, lewat $g_0$ atau lewat $p_0$. Setelah itu hanya satu per bit. Jadi 2. ¦ **Step 1: ripple.** At bit 0 there are two ways, through $g_0$ or through $p_0$. After that only one per bit. So 2.
. **Langkah 2: berlian.** Setiap tingkat menggandakan banyaknya jalur: $2^k$. Untuk $k=60$ itu $1.15\cdot10^{18}$. ¦ **Step 2: diamonds.** Every level doubles the number of paths: $2^k$. For $k=60$ that is $1.15\cdot10^{18}$.
. **Langkah 3: alatnya.** $L(g)$ menyimpan satu bilangan per **gerbang**, dan bukan per jalur. Jalurnya baru didaftar untuk laporannya, dan di sana hanya yang terburuk. $\blacksquare$ ¦ **Step 3: the tool.** $L(g)$ keeps one number per **gate**, and not per path. Paths are listed only for the report, and there only the worst ones. $\blacksquare$
}
? $T=1$ ns, $t_{cq}=80$ ps, $t_{su}=50$ ps, dan $L=900$ ps. Berapa slack-nya? ¦ $T=1$ ns, $t_{cq}=80$ ps, $t_{su}=50$ ps and $L=900$ ps. What is the slack?
+ −30 ps
- 30 ps
- 100 ps
- −130 ps
^ $1000-80-50-900$. ¦ $1000-80-50-900=-30$ ps.
? Alat timing statisnya mengatakan bahwa semuanya lolos, dan semua kendalanya benar. Apa artinya? ¦ The static timing tool says that everything passes, and all constraints are right. What does that mean?
+ Tidak ada masukan yang bisa membuatnya terlambat ¦ No input can make it late
- Fungsinya pasti benar ¦ Its function is surely right
- Semua uji acaknya akan lolos ¦ All random tests will pass
- Paling sedikit satu masukan tepat waktu ¦ At least one input is on time
^ Batas itu berlaku untuk setiap masukan. Ia tidak mengatakan apa pun tentang fungsinya. ¦ That limit holds for every input. It says nothing about the function.
? Kenapa sebuah reset dilepaskan lewat dua flip-flop? ¦ Why is a reset released through two flip-flops?
+ Supaya semua flip-flop mulai di clock yang sama ¦ So that all flip-flops start at the same clock
- Supaya resetnya bekerja lebih cepat ¦ So that the reset works faster
- Untuk menghemat daya ¦ To save power
- Supaya resetnya bisa diabaikan ¦ So that the reset can be ignored
^ Pelepasan di dekat sebuah tepi clock adalah sebuah [penyeberangan clock](#/chips/lessons/cdc). ¦ A release near a clock edge is a [clock crossing](#/chips/lessons/cdc).
? Sebuah penjumlah carry-skip punya 18 bit dan blok dengan 3 bit. Berapa tundanya yang sebenarnya? ¦ A carry-skip adder has 18 bits and blocks of 3 bits. What is its real delay?
+ 24
- 48
- 18
- 36
^ $4\cdot3+\frac{2\cdot18}3=12+12$. ¦ $4\cdot3+\frac{2\cdot18}3=12+12=24$.
? Seseorang menulis ‹set_multicycle_path 4 -setup› tanpa baris untuk hold. Apa akibatnya? ¦ Someone writes ‹set_multicycle_path 4 -setup› without a line for hold. What is the effect?
+ Alatnya meminta datanya bertahan selama 3 clock ¦ The tool demands that the data stay for 3 clocks
- Tidak ada akibatnya ¦ There is no effect
- Setup-nya menjadi 3 clock ¦ The setup becomes 3 clocks
- Clock-nya dibagi dengan 4 ¦ The clock is divided by 4
^ Pemeriksaan hold ikut pindah, ke satu tepi sebelum setup. ¦ The hold check moves along, to one edge before the setup.
? Sebuah jalur pergi dari ‹clk_a› ke ‹clk_b›, dan kedua clock itu tidak berhubungan. Bagaimana ia diperiksa? ¦ A path goes from ‹clk_a› to ‹clk_b›, and the two clocks are unrelated. How is it checked?
+ Ia dikecualikan dari STA, dan diperiksa sebagai penyeberangan clock ¦ It is excluded from STA, and checked as a clock crossing
- Dengan pemeriksaan setup yang biasa ¦ With an ordinary setup check
- Dengan pemeriksaan hold yang biasa ¦ With an ordinary hold check
- Ia tidak perlu diperiksa sama sekali ¦ It does not need any check
^ Di antara dua clock yang tidak berhubungan slack tidak punya arti. ¦ Between two unrelated clocks slack has no meaning.
`),

lesson('sk-gerbang', 'sk-alur', 'Daya di RTL: mematikan clock ¦ Power in RTL: stopping the clock', 'Bab ini menjelaskan cara mematikan clock dari register yang tidak berubah, kenapa sebuah gerbang AND saja berbahaya untuk itu, dan berapa besar kelompok register yang sebaiknya dimatikan bersama. ¦ This chapter explains how to stop the clock of registers that do not change, why an AND gate alone is dangerous for that, and how large a group of registers should be stopped together.', String.raw`
. Di [lab](#/chips/lessons/lb-daya) kita belajar bahwa sebuah kawat memakan daya setiap kali ia berganti. Kawat yang paling sering berganti di setiap chip adalah **clock**: dua kali per periode, ke setiap flip-flop. Di banyak chip itu bagian yang besar dari seluruh daya. ¦ In the [lab](#/chips/lessons/lb-daya) we learned that a wire takes power every time it changes. The wire that changes most often on any chip is the **clock**: twice per period, to every flip-flop. On many chips that is a large part of all power.
. Kode ‹if (en) q <= d;› tidak menghemat apa pun dari itu. Kalau ‹en› adalah 0, flip-flopnya menyimpan nilai lamanya, tetapi clock-nya tetap berdetak di pinnya. Kita harus mematikan clock-nya sendiri. ¦ The code ‹if (en) q <= d;› saves none of that. If ‹en› is 0, the flip-flop keeps its old value, but the clock still ticks at its pin. We must stop the clock itself.
: Clock gating ¦ Clock gating :: Menghentikan clock ke sekelompok register di setiap periode di mana tidak ada dari mereka yang berubah. ¦ Stopping the clock to a group of registers in every period in which none of them changes.
# Jangan memakai AND saja ¦ Not just an AND
. Cara yang paling mudah kelihatannya ‹gclk = clk & en›. Tetapi ‹en› datang dari logika, dan logika **bergetar** sebentar setelah setiap tepi clock sebelum ia diam. Pada saat itu clock-nya sedang tinggi. Jadi setiap getaran lolos lewat AND itu sebagai sebuah pulsa yang pendek, dan flip-flopnya mungkin menangkapnya. ¦ The easiest way seems to be ‹gclk = clk & en›. But ‹en› comes out of logic, and logic **wobbles** for a moment after every clock edge before it settles. At that time the clock is high. So every wobble passes through that AND as a short pulse, and the flip-flops may catch it.
. Obatnya adalah sebuah [latch](#/chips/lessons/sekuensial) di depan AND-nya, yang hanya tembus selama clock-nya rendah. ¦ The cure is a [latch](#/chips/lessons/sekuensial) in front of the AND, which is transparent only while the clock is low.
@ sk-gate Latch menahan ‹en› selama clock tinggi, jadi AND-nya hanya melihat nilai yang diam. ¦ The latch holds ‹en› while the clock is high, so the AND only sees a resting value.
{! **Hanya pulsa yang utuh.** Dengan latch itu setiap pulsa yang keluar dari gerbangnya adalah satu pulsa clock yang **utuh**, apa pun yang dilakukan ‹en› selama clock-nya tinggi. ¦ **Only whole pulses.** With that latch every pulse that leaves the gate is one **whole** clock pulse, whatever ‹en› does while the clock is high.
. **Asumsi:** ‹en› sudah diam satu waktu setup sebelum clock-nya naik. Latch-nya menutup sebelum AND-nya melihat clock itu naik. ¦ **Assumptions:** ‹en› is at rest one setup time before the clock rises. The latch closes before the AND sees that clock rise.
. **Langkah 1: clock tinggi.** Latch-nya tertutup, jadi keluarannya $h$ tetap. Karena itu $\text{clk}\land h$ sama dengan clk (kalau $h=1$) atau 0 (kalau $h=0$) selama seluruh fase itu. ¦ **Step 1: the clock is high.** The latch is closed, so its output $h$ is constant. That is why $\text{clk}\land h$ equals clk (if $h=1$) or 0 (if $h=0$) during that whole phase.
. **Langkah 2: clock rendah.** $h$ boleh berubah, tetapi AND-nya tetap memberi 0. Jadi setiap tepi dari keluarannya adalah sebuah tepi dari clock-nya. $\blacksquare$ ¦ **Step 2: the clock is low.** $h$ may change, but the AND still gives 0. So every edge of the output is an edge of the clock. $\blacksquare$
. **Batas berlakunya:** jangan menulis ini sendiri di dalam RTL yang akan dibuat. Pabriknya memberi sebuah sel yang sudah jadi, disebut **ICG**, karena syarat “latch-nya menutup dulu” harus dijamin oleh gambarnya di silikon. ¦ **Where it stops:** do not write this yourself in RTL that will be manufactured. The factory supplies a ready cell, called an **ICG**, because the condition “the latch closes first” must be guaranteed by its drawing in silicon.
}
$ soc/gate.sv
> gate
{= **Baca keluaran itu.** Kenapa AND saja memberi 12 551 pulsa dari 10 000 clock? ¦ **Read that output.** Why does the AND alone give 12,551 pulses out of 10,000 clocks?
. **Getarannya.** ‹en› berubah beberapa kali setelah setiap tepi clock, saat clock-nya masih tinggi. Setiap kali ia tinggi, sebuah pulsa pendek keluar. ¦ **The wobbles.** ‹en› changes a few times after every clock edge, while the clock is still high. Every time it is high, a short pulse comes out.
. **Akibatnya.** 12 474 di antaranya terlalu pendek. Sebagian dari flip-flopnya akan menangkapnya, dan sebagian tidak. ¦ **The consequence.** 12,474 of them are too short. Some of the flip-flops will catch them, and others will not.
. **Dengan latch.** 2528 pulsa, tepat sebanyak clock yang diizinkan, dan tidak satu pun yang terlalu pendek. ¦ **With the latch.** 2528 pulses, exactly as many as the clocks that were enabled, and not one too short.
}
# Seberapa besar kelompoknya? ¦ How large should a group be?
. Sebuah ICG sendiri juga memakan daya clock. Jadi satu untuk setiap register akan lebih mahal daripada yang dihemat. Tetapi kalau kelompoknya terlalu besar, hampir selalu ada **satu** register di dalamnya yang berubah, dan kelompoknya tidak pernah mati. ¦ An ICG takes clock power itself. So one for every register would cost more than it saves. But if the group is too large, there is almost always **one** register in it that changes, and the group is never off.
{! **Kelompok yang terbaik.** Setiap register berubah dengan peluang $p$ per clock, saling bebas. Satu ICG melayani $m$ register, dan memakan daya clock sebanyak $c$ register. Daya clock per register, dibandingkan dengan tanpa gating, adalah ¦ **The best group.** Every register changes with probability $p$ per clock, independently. One ICG serves $m$ registers, and takes the clock power of $c$ registers. The clock power per register, compared with no gating, is
= f(m)=1-(1-p)^m+\frac cm\approx mp+\frac cm
. Yang terkecil ada di dekat $m=\sqrt{\frac cp}$, dan nilainya kira-kira $2\sqrt{cp}$. ¦ The smallest value is near $m=\sqrt{\frac cp}$, and is about $2\sqrt{cp}$.
. **Asumsi:** clock dari sebuah kelompok menyala kalau paling sedikit satu registernya berubah. Untuk pendekatannya $mp\ll1$. ¦ **Assumptions:** the clock of a group is on if at least one of its registers changes. For the approximation $mp\ll1$.
. **Langkah 1: kapan ia mati.** Semua $m$ registernya harus diam, dan peluangnya $(1-p)^m$. Jadi clock-nya menyala dengan peluang $1-(1-p)^m$. ¦ **Step 1: when it is off.** All $m$ registers must be at rest, and the probability of that is $(1-p)^m$. So the clock is on with probability $1-(1-p)^m$.
. **Langkah 2: harga dari ICG-nya.** Ia selalu menyala, dan dibagi oleh $m$ register: $\frac cm$ masing-masing. ¦ **Step 2: the price of the ICG.** It is always on, and shared by $m$ registers: $\frac cm$ each.
. **Langkah 3: yang terkecil.** Untuk $mp$ yang kecil $1-(1-p)^m\approx mp$. Turunan dari $mp+\frac cm$ adalah nol di $p=\frac c{m^2}$. $\blacksquare$ ¦ **Step 3: the smallest.** For small $mp$ we have $1-(1-p)^m\approx mp$. The derivative of $mp+\frac cm$ is zero at $p=\frac c{m^2}$. $\blacksquare$
. **Batas berlakunya:** register yang sebenarnya tidak saling bebas. 32 bit dari satu bus biasanya berubah bersama, dan itu jauh lebih baik. Jadi kelompokkan yang berubah bersama. ¦ **Where it stops:** real registers are not independent. The 32 bits of one bus usually change together, and that is far better. So group what changes together.
}
& sk-kelompok Daya clock relatif terhadap besar kelompok $m$, dengan $c=3$. Penggeser: peluang berubah $p$ (%). ¦ Relative clock power against the group size $m$, with $c=3$. Slider: the chance of a change $p$ (%).
{= **Dua contoh.** Ambil $c=3$. Berapa kelompok yang terbaik untuk $p=1\,\%$, dan berapa daya clock yang tersisa? Bagaimana dengan $p=10\,\%$? ¦ **Two examples.** Take $c=3$. What is the best group for $p=1\,\%$, and how much clock power is left? And for $p=10\,\%$?
. **$p=1\,\%$.** Pendekatannya memberi $\sqrt{300}=17$. Dengan rumus yang tepat yang terbaik $m=19$: $1-0.99^{19}+\frac3{19}=0.332$. Jadi dua pertiga dari dayanya hilang. ¦ **$p=1\,\%$.** The approximation gives $\sqrt{300}=17$. With the exact formula the best is $m=19$: $1-0.99^{19}+\frac3{19}=0.332$. So two thirds of the power is gone.
. **$p=10\,\%$.** Yang terbaik hanya 0.945. Itu hampir tidak berguna. ¦ **$p=10\,\%$.** The best is only 0.945. That is hardly worth it.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Clock gating | Hentikan clock-nya kalau tidak ada yang berubah ¦ Stop the clock when nothing changes |
| ICG | Latch yang tembus saat clock rendah, lalu AND ¦ A latch transparent while the clock is low, then an AND |
| Kelompok terbaik ¦ Best group | $m\approx\sqrt{\frac cp}$ |
# Tantangan ¦ Challenges
{ **Separuh dari waktunya hilang.** Sebuah ICG ada di dekat akar dari [pohon clock](#/electronics/lessons/ic-clock). Karena itu ia melihat setiap tepi clock $\Delta$ lebih awal daripada flip-flopnya. Berapa waktu yang tersisa untuk logika yang menghitung ‹en›, kalau periodenya $T$? Hitung untuk $T=1$ ns, $\Delta=250$ ps, dan $t_{cq}+t_{su}=130$ ps. ¦ **A part of the time is gone.** An ICG sits near the root of the [clock tree](#/electronics/lessons/ic-clock). So it sees every clock edge $\Delta$ earlier than the flip-flops. How much time is left for the logic that computes ‹en›, if the period is $T$? Compute it for $T=1$ ns, $\Delta=250$ ps and $t_{cq}+t_{su}=130$ ps.
. **Langkah 1: berangkat dan tiba.** ‹en› berangkat dari sebuah flip-flop di waktu 0. Ia harus sampai di ICG sebelum clock-nya naik di sana, dan itu di $T-\Delta$. ¦ **Step 1: leaving and arriving.** ‹en› leaves a flip-flop at time 0. It must reach the ICG before the clock rises there, and that is at $T-\Delta$.
. **Langkah 2: hitung.** $T-\Delta-t_{cq}-t_{su}=1000-250-130=620$ ps. $\blacksquare$ ¦ **Step 2: compute.** $T-\Delta-t_{cq}-t_{su}=1000-250-130=620$ ps. $\blacksquare$
. **Artinya.** Semakin dekat ke akarnya, semakin besar bagian dari pohon yang ikut mati, dan semakin sedikit waktu untuk ‹en›. ¦ **What it means.** The nearer to the root, the larger the part of the tree that is switched off as well, and the less time there is for ‹en›.
}
{ **Dua tingkat.** Sebuah blok dengan 64 register hanya dipakai di 5 % dari semua clock. Kalau ia dipakai, setiap kelompok dengan 8 register berubah dengan peluang 50 %. Bandingkan daya clock-nya dengan satu tingkat (8 ICG, satu per kelompok) dan dengan dua tingkat (satu ICG lagi di depan semuanya). Setiap ICG memakan $c=3$. ¦ **Two levels.** A block of 64 registers is used in only 5 % of all clocks. When it is used, every group of 8 registers changes with probability 50 %. Compare its clock power with one level (8 ICGs, one per group) and with two levels (one more ICG in front of all). Every ICG takes $c=3$.
. **Satu tingkat.** Ke-8 ICG-nya selalu menyala: $8\cdot3=24$. Registernya: $0.05\cdot0.5\cdot64=1.6$. Bersama 25.6, dari 64 tanpa gating. ¦ **One level.** The 8 ICGs are always on: $8\cdot3=24$. The registers: $0.05\cdot0.5\cdot64=1.6$. Together 25.6, out of 64 without gating.
. **Dua tingkat.** Hanya ICG yang di depan selalu menyala: 3. Yang lain hanya di 5 % dari waktunya: $0.05\cdot(24+32)=2.8$. Bersama 5.8. $\blacksquare$ ¦ **Two levels.** Only the ICG in front is always on: 3. The rest only 5 % of the time: $0.05\cdot(24+32)=2.8$. Together 5.8. $\blacksquare$
. **Artinya.** ICG-nya sendiri sudah menjadi biaya yang terbesar. Jadi mereka juga harus dimatikan. ¦ **What it means.** The ICGs themselves had become the largest cost. So they must be switched off as well.
}
{ **Menahan masukannya.** Sebuah pengali 32×32 mendapat masukan baru di setiap clock, tetapi hasilnya hanya dipakai 1 dari 5 kali. Berapa daya yang tersisa kalau masukannya ditahan setiap kali hasilnya tidak diperlukan? Bagaimana kalau masukannya dibuat **nol**? Kapan cara yang kedua tidak menghemat apa pun? ¦ **Holding the inputs.** A 32×32 multiplier gets new inputs at every clock, but its result is used only 1 time in 5. How much power is left if the inputs are held whenever the result is not needed? What if the inputs are made **zero** instead? When does the second way save nothing?
. **Langkah 1: ditahan.** Masukannya hanya berubah 1 dari 5 kali. Jadi kira-kira 20 % tersisa, ditambah rangkaian yang menahannya. ¦ **Step 1: held.** The inputs change only 1 time in 5. So about 20 % is left, plus the circuit that holds them.
. **Langkah 2: dibuat nol.** Setiap pemakaian sekarang membuat dua perubahan, dari nol ke nilainya dan kembali. Jadi kira-kira 40 %. ¦ **Step 2: made zero.** Every use now causes two changes, from zero to the value and back. So about 40 %.
. **Langkah 3: kapan itu percuma.** Kalau hasilnya dipakai setiap clock kedua, masukannya tetap berubah di setiap clock. Lalu tidak ada yang dihemat, dan gerbang tambahannya memperlambat jalurnya. $\blacksquare$ ¦ **Step 3: when it is useless.** If the result is used every second clock, the inputs still change at every clock. Then nothing is saved, and the extra gates slow down the path. $\blacksquare$
}
? Kode ‹if (en) q <= d;› dipakai tanpa clock gating, dan ‹en› adalah 0. Apa yang masih memakan daya? ¦ The code ‹if (en) q <= d;› is used without clock gating, and ‹en› is 0. What still takes power?
+ Pin clock dari flip-flopnya ¦ The clock pin of the flip-flop
- Tidak ada ¦ Nothing
- Keluarannya, ‹q› ¦ Its output, ‹q›
- Hanya arus bocornya ¦ Only its leakage
^ Clock-nya tetap berganti dua kali per periode. ¦ The clock still changes twice per period.
? Kapan latch di dalam sebuah ICG tembus? ¦ When is the latch inside an ICG transparent?
+ Selama clock-nya rendah ¦ While the clock is low
- Selama clock-nya tinggi ¦ While the clock is high
- Selama ‹en› tinggi ¦ While ‹en› is high
- Selalu ¦ Always
^ Dengan begitu nilainya diam selama clock-nya tinggi. ¦ In that way its value is at rest while the clock is high.
? $p=4\,\%$ dan $c=4$. Kira-kira berapa besar kelompok yang terbaik? ¦ $p=4\,\%$ and $c=4$. Roughly how large is the best group?
+ 10
- 100
- 4
- 25
^ $\sqrt{\frac4{0.04}}$. ¦ $\sqrt{\frac4{0.04}}=10$.
? Kelompok mana yang paling banyak dihemat oleh clock gating? ¦ Which group gains most from clock gating?
+ 32 bit yang selalu berubah bersama, tetapi jarang ¦ 32 bits that always change together, but rarely
- 32 bit yang masing-masing berubah sendiri ¦ 32 bits that each change on their own
- Sebuah pencacah yang selalu berjalan ¦ A counter that always runs
- Satu bit yang jarang berubah ¦ One bit that rarely changes
^ Itu memerlukan satu ICG saja, dan ia hampir selalu mati. ¦ That needs only one ICG, and it is almost always off.
? Sebuah ICG dipindahkan lebih dekat ke akar dari pohon clock. Apa akibatnya? ¦ An ICG is moved closer to the root of the clock tree. What is the effect?
+ Ia menghemat lebih banyak, tetapi ‹en› harus datang lebih awal ¦ It saves more, but ‹en› must arrive earlier
- Ia menghemat lebih sedikit, dan ia lebih lambat ¦ It saves less, and it is slower
- Tidak ada bedanya ¦ It makes no difference
- Ia menghemat lebih banyak, dan ‹en› boleh datang lebih lambat ¦ It saves more, and ‹en› may arrive later
^ Di dekat akarnya setiap tepi clock datang lebih awal. ¦ Near the root every clock edge arrives earlier.
? Apa masalah dari clock gating untuk [uji scan](#/electronics/lessons/ic-uji)? ¦ What is the problem of clock gating for [scan tests](#/electronics/lessons/ic-uji)?
+ Rantai scan-nya memerlukan clock, juga kalau ‹en› adalah 0 ¦ The scan chain needs a clock, even if ‹en› is 0
- Uji scan memakan terlalu sedikit daya ¦ Scan tests take too little power
- Latch-nya tidak pernah bisa diuji ¦ The latch can never be tested
- Tidak ada masalah ¦ There is no problem
^ Karena itu sebuah ICG punya pin uji yang memaksanya terbuka. ¦ That is why an ICG has a test pin that forces it open.
`),
];
