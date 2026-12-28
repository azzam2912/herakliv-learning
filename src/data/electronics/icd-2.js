// Digital IC design 7–9: logical effort, adders, multipliers and shifters. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const IC_BLOCKS = [
lesson('ic-usaha', 'ic-blok', 'Logical effort ¦ Logical effort', 'Bab ini memberi cara cepat untuk memilih ukuran setiap gerbang di sebuah jalur, dan membuktikan bahwa jalur tercepat adalah yang usahanya sama di setiap tahap. ¦ This chapter gives a quick way to choose the size of every gate on a path, and proves that the fastest path has equal effort in every stage.', String.raw`
. Di bab [rantai inverter](#/electronics/lessons/ic-tunda) jawabannya rapi: setiap tahap membesar dengan perbandingan yang sama. Tetapi jalur yang sebenarnya juga berisi NAND, NOR, dan gerbang lain, dan sebuah keluaran sering bercabang. Sutherland dan Sproull menemukan bahwa jawaban yang sama berlaku untuk **semua** gerbang, asalkan setiap jenis gerbang diberi dua angka. ¦ In the chapter on [the inverter chain](#/electronics/lessons/ic-tunda) the answer was neat: every stage grows by the same ratio. But real paths also contain NANDs, NORs and other gates, and outputs often branch. Sutherland and Sproull found that the same answer holds for **all** gates, once each kind of gate is given two numbers.
# Dua angka untuk setiap gerbang ¦ Two numbers for every gate
. Buat gerbangnya sekuat inverter satuan, artinya arus yang mengisi dan mengosongkan bebannya sama besar. Gerbang itu memerlukan transistor yang lebih besar untuk mencapainya, dan karena itu kapasitansi masukannya lebih besar. ¦ Make the gate as strong as a unit inverter, which means that it charges and empties its load with the same current. The gate needs larger transistors to achieve this, and so its input capacitance is larger.
: Logical effort $g$ ¦ Logical effort $g$ :: kapasitansi masukan gerbang itu dibagi kapasitansi masukan inverter yang sama kuat. ¦ the input capacitance of the gate divided by that of an inverter of equal strength.
: Electrical effort $h$ ¦ Electrical effort $h$ :: kapasitansi beban $C_L$ dibagi kapasitansi masukan gerbangnya $C_{in}$. ¦ the load capacitance $C_L$ divided by the input capacitance $C_{in}$ of the gate.
: Tunda parasitik $p$ ¦ Parasitic delay $p$ :: kapasitansi keluaran gerbang itu sendiri dibagi milik inverter yang sama kuat. ¦ the output capacitance of the gate itself divided by that of an inverter of equal strength.
. Tunda satu gerbang, dalam satuan $\tau$ (3 ps di teknologi contoh kita), adalah ¦ The delay of one gate, in units of $\tau$ (3 ps in our example technology), is
= t = \tau\,(g\,h+p),\qquad h=\frac{C_L}{C_{in}}
. Hasil kali $gh$ disebut **usaha** tahap itu. ¦ The product $gh$ is called the **effort** of the stage.
| Gerbang ¦ Gate | $g$ | $p$ |
| Inverter | 1 | 1 |
| NAND $n$ masukan ¦ $n$-input NAND | $\frac{n+2}3$ | $n$ |
| NOR $n$ masukan ¦ $n$-input NOR | $\frac{2n+1}3$ | $n$ |
| Mux tiga keadaan ¦ Tri-state mux | 2 | $2n$ |
. Contohnya NAND 2. Dua NMOS yang seri harus masing-masing selebar 2, dan PMOS yang paralel selebar 2. Setiap masukan melihat lebar 4, sedangkan inverter satuan 3, sehingga $g=\frac43$. ¦ Take the NAND2 as an example. Two series NMOS must each be 2 wide, and the parallel PMOS are 2 wide. Each input sees a width of 4, against 3 for the unit inverter, so $g=\frac43$.
. Kolom $p$ di sini hanya menghitung difusi di keluarannya. Simpul di dalam tumpukan menambahnya untuk $n$ yang besar ([tunda Elmore](#/electronics/lessons/ic-statis)). ¦ The $p$ column counts only the diffusion at the output. The nodes inside the stack add to it for large $n$ ([the Elmore delay](#/electronics/lessons/ic-statis)).
# Usaha yang sama di setiap tahap ¦ Equal effort in every stage
: Percabangan $b$ ¦ Branching $b$ :: kapasitansi total yang digerakkan sebuah tahap dibagi kapasitansi yang berada di jalur yang kita hitung. ¦ the total capacitance driven by a stage divided by the capacitance that lies on the path we are studying.
: Usaha jalur $F$ ¦ Path effort $F$ :: hasil kali $F=GBH$, dengan $G$ hasil kali semua $g$, $B$ hasil kali semua $b$, dan $H$ beban akhir dibagi kapasitansi masukan jalurnya. ¦ the product $F=GBH$, with $G$ the product of all $g$, $B$ the product of all $b$, and $H$ the final load divided by the input capacitance of the path.
{! Jalur dengan $N$ gerbang paling cepat kalau usaha $g_ih_i$ semua tahapnya **sama**. Tundanya lalu $\tau\left(N F^{1/N}+\sum p_i\right)$ dengan $F = GBH$. ¦ A path of $N$ gates is fastest when the efforts $g_ih_i$ of all its stages are **equal**. Its delay is then $\tau\left(N F^{1/N}+\sum p_i\right)$ with $F = GBH$.
. **Asumsi:** rumus linear di atas berlaku, perbandingan di setiap cabang tetap, dan ukuran gerbang boleh berupa pecahan. ¦ **Assumption:** the linear formula above holds, the proportion at each branch is fixed, and gate sizes may be fractional.
. **Langkah 1: hasil kalinya tetap.** Untuk setiap tahap $h_i = b_i\frac{C_{i+1}}{C_i}$, dengan $C_i$ kapasitansi masukan gerbang ke-$i$. Kalau semuanya dikalikan, ukuran gerbang di tengah saling menghapus: $\prod h_i = BH$. Jadi $\prod g_ih_i = F$, apa pun ukuran yang dipilih. ¦ **Step 1: the product is fixed.** For each stage $h_i = b_i\frac{C_{i+1}}{C_i}$, with $C_i$ the input capacitance of gate $i$. When all are multiplied, the sizes of the gates in the middle cancel: $\prod h_i = BH$. So $\prod g_ih_i = F$, whatever sizes are chosen.
. **Langkah 2: jumlah terkecil.** $\sum p_i$ tidak bergantung pada ukuran. Menurut ketaksamaan rata-rata aritmetika dan geometri $\sum g_ih_i\ge NF^{1/N}$, dan keduanya sama hanya kalau semua sukunya sama. $\blacksquare$ ¦ **Step 2: the smallest sum.** $\sum p_i$ does not depend on the sizes. By the inequality of arithmetic and geometric means $\sum g_ih_i\ge NF^{1/N}$, with equality only if all terms are equal. $\blacksquare$
. **Artinya.** Tunda terbaik sebuah jalur bisa dihitung sebelum satu ukuran pun dipilih. ¦ **What it means.** The best delay of a path can be computed before a single size has been chosen.
. **Batas berlakunya:** kawat yang panjang adalah beban tetap di tengah jalur, sehingga ukurannya tidak lagi saling menghapus. Masukan yang berubah perlahan dan transistor yang sudah berukuran minimum juga tidak ada di model ini. ¦ **Where it stops:** a long wire is a fixed load in the middle of a path, so the sizes no longer cancel. Inputs that change slowly and transistors already at minimum size are not in this model either.
}
{= Sebuah jalur terdiri dari inverter, NOR 2, dan NAND 2. Inverternya menggerakkan dua jalur seperti ini ($B = 2$), dan beban akhirnya 60 kali kapasitansi masukannya. Berapa ukuran gerbangnya, dan berapa tundanya? ¦ A path consists of an inverter, a NOR2 and a NAND2. The inverter feeds two such paths ($B = 2$), and the final load is 60 times the input capacitance. What are the gate sizes and the delay?
. **Usahanya.** $G = 1\cdot\frac53\cdot\frac43 = \frac{20}9$, sehingga $F = \frac{20}9\cdot2\cdot60 = 267$ dan usaha per tahap $F^{1/3} = 6.44$. ¦ **The effort.** $G = 1\cdot\frac53\cdot\frac43 = \frac{20}9$, so $F = \frac{20}9\cdot2\cdot60 = 267$ and the effort per stage is $F^{1/3} = 6.44$.
. **Tundanya.** $3\cdot6.44+(1+2+2) = 24.3$, yaitu 73 ps dengan $\tau = 3$ ps. ¦ **The delay.** $3\cdot6.44+(1+2+2) = 24.3$, which is 73 ps with $\tau = 3$ ps.
. **Ukurannya.** Kita menghitung mundur dari beban dengan $C_{in} = \frac{g\,C_L}{6.44}$. NAND: $\frac{4/3\cdot60}{6.44} = 12.4$. NOR: $\frac{5/3\cdot12.4}{6.44} = 3.22$. Inverter: $\frac{2\cdot3.22}{6.44} = 1.00$, sesuai dengan yang seharusnya. ¦ **The sizes.** We work backwards from the load with $C_{in} = \frac{g\,C_L}{6.44}$. The NAND: $\frac{4/3\cdot60}{6.44} = 12.4$. The NOR: $\frac{5/3\cdot12.4}{6.44} = 3.22$. The inverter: $\frac{2\cdot3.22}{6.44} = 1.00$, as it should be.
}
& ic-jalur Tunda jalur itu kalau ukuran NOR-nya salah dipilih, dengan NAND yang tetap optimal. Geser beban akhirnya. ¦ The delay of that path when the NOR has the wrong size, with the NAND still optimal. Slide the final load.
# Banyaknya tahap ¦ The number of stages
{! Kalau inverter boleh ditambahkan di ujung jalur, usaha terbaik setiap tahap $\rho$ memenuhi $p_{inv}+\rho(1-\ln\rho) = 0$, dengan $p_{inv}$ tunda parasitik inverter. Hasil ini **tidak bergantung** pada gerbang apa yang ada di jalur itu. ¦ If inverters may be added at the end of a path, the best stage effort $\rho$ satisfies $p_{inv}+\rho(1-\ln\rho) = 0$, with $p_{inv}$ the parasitic delay of an inverter. The result does **not depend** on which gates are on the path.
. **Asumsi:** ada $n$ gerbang logika dan $N-n$ inverter tambahan. Setiap inverter menambah $p_{inv}$ dan tidak mengubah $F$, karena $g$-nya 1. ¦ **Assumption:** there are $n$ logic gates and $N-n$ added inverters. Each inverter adds $p_{inv}$ and leaves $F$ unchanged, because its $g$ is 1.
. **Langkah 1: tundanya.** $D = NF^{1/N}+\sum p_i+(N-n)p_{inv}$. ¦ **Step 1: the delay.** $D = NF^{1/N}+\sum p_i+(N-n)p_{inv}$.
. **Langkah 2: turunannya.** Turunan terhadap $N$ nol kalau $F^{1/N}-F^{1/N}\ln F^{1/N}+p_{inv} = 0$. Tulis $\rho = F^{1/N}$. $\blacksquare$ ¦ **Step 2: the derivative.** The derivative with respect to $N$ vanishes when $F^{1/N}-F^{1/N}\ln F^{1/N}+p_{inv} = 0$. Write $\rho = F^{1/N}$. $\blacksquare$
. **Artinya.** Untuk $p_{inv} = 1$ $\rho = 3.59$, dan banyaknya tahap terbaik $\hat N = \frac{\ln F}{\ln3.59}=\frac{\ln F}{1.28}$. ¦ **What it means.** For $p_{inv} = 1$ this gives $\rho = 3.59$, and the best number of stages is $\hat N = \frac{\ln F}{\ln3.59}=\frac{\ln F}{1.28}$.
. **Batas berlakunya:** $N$ harus bilangan bulat, dan inverter dalam jumlah ganjil membalik hasilnya. Untungnya semua $\rho$ dari 2.4 sampai 6 hanya rugi sekitar 15%. ¦ **Where it stops:** $N$ must be an integer, and an odd number of inverters inverts the result. Fortunately any $\rho$ from 2.4 to 6 loses only about 15%.
}
{= Apakah inverter tambahan membantu jalur di contoh tadi? ¦ Does an extra inverter help the path of the previous example?
. **Banyaknya tahap.** $\hat N = \frac{\ln267}{1.28} = 4.4$, lebih dari tiga tahap yang ada. ¦ **The number of stages.** $\hat N = \frac{\ln267}{1.28} = 4.4$, more than the three stages it has.
. **Empat tahap.** $4\cdot267^{1/4}+5+1 = 22.2$, 9% lebih cepat daripada 24.3. ¦ **Four stages.** $4\cdot267^{1/4}+5+1 = 22.2$, 9% faster than 24.3.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Tunda satu gerbang ¦ Delay of one gate | $\tau(gh+p)$ |
| Usaha jalur ¦ Path effort | $F=GBH$ |
| Usaha terbaik per tahap ¦ Best effort per stage | $F^{1/N}$ |
| Tunda jalur terkecil ¦ Least path delay | $\tau\left(NF^{1/N}+\sum p_i\right)$ |
| Banyaknya tahap terbaik ¦ Best number of stages | $\frac{\ln F}{1.28}$ |
. Cara memakainya: hitung $F$, pilih $N$, hitung usaha per tahap, lalu tentukan ukuran gerbang dari belakang ke depan. ¦ How to use it: compute $F$, choose $N$, compute the effort per stage, then find the gate sizes from the end to the front.
# Tantangan ¦ Challenges
{ **AND 8 dengan tiga cara.** AND 8 masukan bisa dibuat sebagai NAND 8 dan inverter, sebagai dua NAND 4 dan NOR 2, atau sebagai NAND 2, NOR 2, NAND 2, dan inverter berturut-turut. Mana yang tercepat untuk $H = 1$, dan mana untuk $H = 64$? ¦ **AND8 in three ways.** An 8-input AND can be built as a NAND8 and an inverter, as two NAND4 and a NOR2, or as a NAND2, NOR2, NAND2 and inverter in sequence. Which is fastest for $H = 1$, and which for $H = 64$?
. **Langkah 1: kedua angkanya.** $G$: $\frac{10}3$, $2\cdot\frac53 = \frac{10}3$, dan $\frac43\cdot\frac53\cdot\frac43 = 2.96$. $\sum p$: 9, 6, dan 7. ¦ **Step 1: the two numbers.** $G$: $\frac{10}3$, $2\cdot\frac53 = \frac{10}3$ and $\frac43\cdot\frac53\cdot\frac43 = 2.96$. $\sum p$: 9, 6 and 7.
. **Langkah 2: tundanya.** Untuk $H = 1$: 12.7, **9.7**, dan 12.2. Untuk $H = 64$: 38.2, 35.2, dan **21.8**. ¦ **Step 2: the delays.** For $H = 1$: 12.7, **9.7** and 12.2. For $H = 64$: 38.2, 35.2 and **21.8**.
. **Artinya.** Beban yang besar memerlukan banyak tahap. Karena tahap itu memang diperlukan, membagi logikanya ke dalam gerbang-gerbang kecil hampir tidak menambah tunda. $\blacksquare$ ¦ **What it means.** A large load needs many stages. Since those stages are needed anyway, spreading the logic over small gates adds hardly any delay. $\blacksquare$
}
{ **Lebar PMOS yang terbaik.** Hole bergerak $\mu$ kali lebih lambat daripada elektron. Sebuah inverter dengan $W_p = rW_n$ menggerakkan inverter yang sama. Buktikan bahwa **rata-rata** tunda naik dan tunda turunnya terkecil di $r = \sqrt\mu$, bukan di $r = \mu$. ¦ **The best PMOS width.** Holes move $\mu$ times more slowly than electrons. An inverter with $W_p = rW_n$ drives a copy of itself. Prove that the **average** of its rising and falling delays is smallest at $r = \sqrt\mu$, not at $r = \mu$.
. **Langkah 1.** Bebannya sebanding dengan $1+r$. Hambatan saat turun 1, dan saat naik $\frac\mu r$. Jumlah kedua tundanya sebanding dengan ¦ **Step 1.** The load is proportional to $1+r$. The resistance is 1 when falling and $\frac\mu r$ when rising. The sum of the two delays is proportional to
= (1+r)\left(1+\frac\mu r\right) = 1+\mu+r+\frac\mu r\ \ge\ 1+\mu+2\sqrt\mu
. **Langkah 2.** Keduanya sama kalau $r=\frac\mu r$, yaitu $r = \sqrt\mu$. $\blacksquare$ ¦ **Step 2.** The two are equal when $r=\frac\mu r$, that is $r = \sqrt\mu$. $\blacksquare$
. **Artinya.** Untuk $\mu = 2$: $r = 1.41$. Inverter itu 3% lebih cepat daripada dengan $r = 2$ (5.83 dibandingkan dengan 6), dan kapasitansinya 20% lebih kecil. ¦ **What it means.** For $\mu = 2$: $r = 1.41$. That inverter is 3% faster than with $r = 2$ (5.83 compared with 6), with 20% less capacitance.
}
{ **Dekoder baris.** Dekoder 5 ke 32 memilih satu dari 32 baris menurut 5 bit alamat. Setiap bit alamat, dan juga komplemennya, masuk ke 16 gerbang. Setiap baris punya beban 16 kali kapasitansi masukan alamatnya. Bandingkan jalur inverter, NAND 5, inverter dengan jalur inverter, NAND 3, NOR 2, dan dua inverter. ¦ **A row decoder.** A 5-to-32 decoder selects one of 32 rows according to 5 address bits. Each address bit, and also its complement, feeds 16 gates. Each row has a load of 16 times the input capacitance of an address bit. Compare the path inverter, NAND5, inverter with the path inverter, NAND3, NOR2 and two inverters.
. **Langkah 1: jalur pertama.** $BH = 16\cdot16=256$, sehingga $F = \frac73\cdot256 = 597$ dan tundanya $3\cdot597^{1/3}+7 = 32.3$. Tetapi $\hat N = 5$ menyarankan lebih banyak tahap. ¦ **Step 1: the first path.** $BH = 16\cdot16=256$, so $F = \frac73\cdot256 = 597$ and the delay is $3\cdot597^{1/3}+7 = 32.3$. But $\hat N = 5$ suggests more stages.
. **Langkah 2: jalur kedua.** $F = \frac53\cdot\frac53\cdot256 = 711$, dan tundanya $5\cdot711^{1/5}+(1+3+2+1+1) = 26.6$. ¦ **Step 2: the second path.** $F = \frac53\cdot\frac53\cdot256 = 711$, and the delay is $5\cdot711^{1/5}+(1+3+2+1+1) = 26.6$.
. **Artinya.** Jalur kedua 18% lebih cepat, walaupun usahanya lebih besar. $\blacksquare$ ¦ **What it means.** The second path is 18% faster, although its effort is larger. $\blacksquare$
}
? Berapa logical effort $g$ sebuah NAND 3 masukan? ¦ What is the logical effort $g$ of a 3-input NAND?
+ $\frac53$
- $\frac43$
- $\frac73$
- 3
^ $\frac{3+2}3$.
? Semua transistor sebuah gerbang diperbesar 4 kali. Apa yang terjadi pada $g$-nya? ¦ All transistors of a gate are made 4 times larger. What happens to its $g$?
+ Tetap ¦ It is unchanged
- Menjadi 4 kali ¦ It becomes 4 times as large
- Menjadi $\frac14$ kali ¦ It becomes $\frac14$ as large
- Menjadi 2 kali ¦ It doubles
^ $g$ bergantung pada susunan rangkaiannya, bukan pada ukurannya. ¦ $g$ depends on the structure of the circuit, not on its size.
? Sebuah jalur punya $F = 81$, dua tahap, dan $\sum p = 3$. Berapa tunda terkecilnya? ¦ A path has $F = 81$, two stages and $\sum p = 3$. What is its least delay?
+ $21\tau$
- $18\tau$
- $84\tau$
- $12\tau$
^ $2\cdot9+3$.
? Tahap pertama sebuah jalur punya $gh = 12$, dan tahap keduanya $gh = 3$. Apa yang sebaiknya dilakukan? ¦ The first stage of a path has $gh = 12$, the second $gh = 3$. What should be done?
+ Gerbang kedua dikecilkan ¦ Shrink the second gate
- Gerbang kedua dibesarkan ¦ Enlarge the second gate
- Gerbang kedua dibuang ¦ Remove the second gate
- Tidak perlu diubah ¦ Nothing needs to change
^ Usahanya harus sama, yaitu 6 dan 6. ¦ The efforts should be equal, 6 and 6.
? Mengapa NAND lebih disukai daripada NOR di CMOS? ¦ Why is a NAND preferred to a NOR in CMOS?
+ Karena $g$-nya lebih kecil ¦ Because its $g$ is smaller
- Karena $p$-nya lebih kecil ¦ Because its $p$ is smaller
- Karena transistornya lebih sedikit ¦ Because it has fewer transistors
- Karena tidak memerlukan PMOS ¦ Because it needs no PMOS
^ $\frac{n+2}3$ dibandingkan dengan $\frac{2n+1}3$. ¦ $\frac{n+2}3$ compared with $\frac{2n+1}3$.
? Sebuah jalur punya $F = 3000$. Kira-kira berapa banyaknya tahap yang terbaik? ¦ A path has $F = 3000$. What is the best number of stages, roughly?
+ 6
- 3
- 12
- 2
^ $\frac{8.0}{1.28}$.
`),
lesson('ic-jumlah', 'ic-blok', 'Penjumlah cepat ¦ Fast adders', 'Bab ini menunjukkan bahwa carry bisa dihitung dengan sebuah pohon, sehingga penjumlah 64 bit hanya memerlukan 6 tingkat, bukan 64 langkah. ¦ This chapter shows that carries can be computed by a tree, so that a 64-bit adder needs only 6 levels instead of 64 steps.', String.raw`
. Kalau kita menjumlahkan dua bilangan dengan tangan, kita mulai dari kanan dan membawa simpanan (**carry**) ke kolom berikutnya. Rangkaian yang bekerja dengan cara yang sama disebut penjumlah berantai (ripple-carry adder). Di bab [logika kombinasional](#/chips/lessons/kombinasional) kita melihat bahwa carry-nya harus melewati semua bit, sehingga tundanya sebanding dengan banyaknya bit. ¦ When we add two numbers by hand, we start at the right and take the **carry** along to the next column. A circuit that works in the same way is called a ripple-carry adder. In the chapter on [combinational logic](#/chips/lessons/kombinasional) we saw that its carry has to pass every bit, so its delay is proportional to the number of bits.
. Penjumlah ada di hampir semua jalur penting sebuah prosesor. Karena itu kecepatannya ikut menentukan frekuensi clock. ¦ Adders lie on almost every important path of a processor. Their speed therefore helps to set the clock frequency.
# Generate dan propagate ¦ Generate and propagate
. Sebut $a_i$ dan $b_i$ bit ke-$i$ kedua bilangan, $c_i$ carry yang masuk ke bit itu, dan $s_i$ bit hasilnya. ¦ Call $a_i$ and $b_i$ the bits at position $i$ of the two numbers, $c_i$ the carry entering that position, and $s_i$ the bit of the result.
: Generate $g_i$ :: $g_i = a_ib_i$. Nilainya 1 kalau posisi itu pasti membuat carry, apa pun carry yang masuk. ¦ $g_i = a_ib_i$. It is 1 if the position is certain to make a carry, whatever carry enters.
: Propagate $p_i$ :: $p_i = a_i\oplus b_i$. Nilainya 1 kalau posisi itu meneruskan carry yang masuk. ¦ $p_i = a_i\oplus b_i$. It is 1 if the position passes on the carry that enters.
. Dengan keduanya $c_{i+1} = g_i+p_ic_i$ (di sini $+$ berarti OR) dan $s_i = p_i\oplus c_i$. ¦ With these two, $c_{i+1} = g_i+p_ic_i$ (here $+$ means OR) and $s_i = p_i\oplus c_i$.
. Kedua pengertian itu juga berlaku untuk **sekelompok** bit. $G$ bernilai 1 kalau kelompoknya membuat carry, dan $P$ bernilai 1 kalau kelompoknya meneruskan carry. Dua kelompok yang bersebelahan, yang tinggi $H$ dan yang rendah $L$, digabung dengan operasi $\circ$: ¦ Both ideas also apply to a **group** of bits. $G$ is 1 if the group makes a carry, and $P$ is 1 if the group passes a carry on. Two neighbouring groups, the high one $H$ and the low one $L$, are merged by the operation $\circ$:
= (G,P)_H\circ(G,P)_L = (G_H+P_HG_L,\ P_HP_L)
. Dengan kata-kata: gabungan itu membuat carry kalau bagian tingginya membuat carry, atau kalau bagian rendahnya membuat carry dan bagian tingginya meneruskannya. ¦ In words: the merged group makes a carry if the high part makes one, or if the low part makes one and the high part passes it on.
{! Operasi $\circ$ bersifat asosiatif, sehingga semua carry bisa dihitung dengan pohon **apa pun**. Untuk $n$ bit $\lceil\log_2n\rceil$ tingkat cukup, dan dengan sel bermasukan dua kelompok tidak bisa lebih sedikit. ¦ The operation $\circ$ is associative, so all carries can be computed by **any** tree. For $n$ bits $\lceil\log_2n\rceil$ levels are enough, and with cells that merge two groups fewer are impossible.
. **Asumsi:** carry yang masuk ke bit pertama 0, dan setiap tingkat menggabungkan dua kelompok. ¦ **Assumption:** the carry entering the first bit is 0, and each level merges two groups.
. **Langkah 1: asosiatif.** Hitung $G$ untuk kedua cara mengelompokkan $X, Y, Z$: ¦ **Step 1: associative.** Compute $G$ for both ways of grouping $X, Y, Z$:
= (X\circ Y)\circ Z:\ G_X+P_XG_Y+P_XP_YG_Z\qquad X\circ(Y\circ Z):\ G_X+P_X(G_Y+P_YG_Z)
. Keduanya sama, dan $P$-nya di kedua cara $P_XP_YP_Z$. ¦ The two are equal, and $P$ is $P_XP_YP_Z$ in both.
. **Langkah 2: banyaknya tingkat yang cukup.** Pohon yang seimbang menggandakan panjang kelompoknya di setiap tingkat. Setelah $\lceil\log_2n\rceil$ tingkat seluruh $n$ bit tercakup. ¦ **Step 2: enough levels.** A balanced tree doubles the length of its groups in every level. After $\lceil\log_2n\rceil$ levels all $n$ bits are covered.
. **Langkah 3: tidak bisa lebih sedikit.** Carry terakhir bergantung pada semua $n$ pasangan bit. Setelah $k$ tingkat sebuah sinyal bergantung pada paling banyak $2^k$ pasangan. Jadi $2^k\ge n$. $\blacksquare$ ¦ **Step 3: no fewer.** The last carry depends on all $n$ bit pairs. After $k$ levels a signal depends on at most $2^k$ pairs. So $2^k\ge n$. $\blacksquare$
. **Artinya.** Penjumlah 64 bit bisa dibuat dengan 6 tingkat. Penjumlah seperti ini disebut **penjumlah prefix**, karena setiap carry adalah gabungan semua bit dari bit 0 sampai posisinya. ¦ **What it means.** A 64-bit adder can be built with 6 levels. Such adders are called **prefix adders**, because each carry is the merger of all bits from bit 0 up to its position.
. **Batas berlakunya:** banyaknya tingkat bukan tundanya. Sinyal yang harus menggerakkan banyak sel, dan kawat yang menyeberangi 32 bit, juga menambah tunda. ¦ **Where it stops:** the number of levels is not the delay. Signals that drive many cells, and wires that cross 32 bits, add delay as well.
}
. Ada banyak pohon yang mungkin. Dua yang terkenal adalah Kogge-Stone, yang secepat mungkin, dan Brent-Kung, yang memakai sesedikit mungkin sel. ¦ Many trees are possible. Two well-known ones are Kogge-Stone, which is as fast as possible, and Brent-Kung, which uses few cells.
{! Untuk $n = 2^m$ bit, Kogge-Stone punya $nm-n+1$ sel dalam $m$ tingkat. Brent-Kung punya $2n-2-m$ sel dalam $2m-1$ tingkat. ¦ For $n = 2^m$ bits, Kogge-Stone has $nm-n+1$ cells in $m$ levels. Brent-Kung has $2n-2-m$ cells in $2m-1$ levels.
. **Asumsi:** setiap sel menggabungkan dua kelompok, dan $n$ adalah pangkat dari dua. ¦ **Assumption:** each cell merges two groups, and $n$ is a power of two.
. **Langkah 1: Kogge-Stone.** Di tingkat dengan jarak $d = 1,2,4,\dots$ setiap bit $i\ge d$ digabung dengan bit $i-d$. Banyaknya sel $\sum_{k=0}^{m-1}(n-2^k) = nm-(n-1)$. ¦ **Step 1: Kogge-Stone.** At the level of distance $d = 1,2,4,\dots$ every bit $i\ge d$ is merged with bit $i-d$. The number of cells is $\sum_{k=0}^{m-1}(n-2^k) = nm-(n-1)$.
. **Langkah 2: Brent-Kung naik.** Bit-bitnya digabung berpasangan seperti dalam turnamen: $n-1$ sel dalam $m$ tingkat. Hasilnya memberi carry di posisi $2^k$. ¦ **Step 2: Brent-Kung upwards.** The bits are merged in pairs as in a tournament: $n-1$ cells in $m$ levels. This gives the carries at the positions $2^k$.
. **Langkah 3: Brent-Kung turun.** Sisanya $n$ carry dikurangi $m+1$ yang sudah jadi. Masing-masing memerlukan satu sel, sehingga $n-1-m$ sel dalam $m-1$ tingkat. Jumlahkan. $\blacksquare$ ¦ **Step 3: Brent-Kung downwards.** What remains are $n$ carries less the $m+1$ already done. Each needs one cell, so $n-1-m$ cells in $m-1$ levels. Add up. $\blacksquare$
. **Artinya.** Untuk 64 bit: Kogge-Stone 321 sel dalam 6 tingkat, Brent-Kung 120 sel dalam 11 tingkat. ¦ **What it means.** For 64 bits: Kogge-Stone has 321 cells in 6 levels, Brent-Kung 120 cells in 11 levels.
. **Batas berlakunya:** Kogge-Stone juga memerlukan $\frac n2$ kawat sejajar di tingkat terakhirnya. Untuk 64 bit kawatnya, bukan gerbangnya, yang menentukan luasnya. ¦ **Where it stops:** Kogge-Stone also needs $\frac n2$ parallel wires in its last level. At 64 bits the wires, not the gates, set its area.
}
. Program berikut membangun kedua penjumlah dari selnya dan mengujinya. Bagian bawahnya milik bab [pengali](#/electronics/lessons/ic-kali). ¦ The following program builds both adders from their cells and tests them. Its lower half belongs to the chapter on [multipliers](#/electronics/lessons/ic-kali).
$ penjumlah.py
> penjumlah
{= Dengan $\tau = 3$ ps, satu sel prefix memerlukan sekitar $5\tau$, dan pembuatan $g$ dan $p$ bersama XOR di akhir $8\tau$. Bandingkan penjumlah 64 bit yang berantai ($4\tau$ per bit), Brent-Kung, dan Kogge-Stone. ¦ With $\tau = 3$ ps, one prefix cell takes about $5\tau$, and making $g$ and $p$ together with the final XOR $8\tau$. Compare 64-bit adders of the ripple kind ($4\tau$ per bit), Brent-Kung and Kogge-Stone.
. **Berantai.** $64\cdot4+8 = 264\tau = 792$ ps. ¦ **Ripple.** $64\cdot4+8 = 264\tau = 792$ ps.
. **Brent-Kung.** $11\cdot5+8 = 63\tau = 189$ ps, dengan 120 sel. ¦ **Brent-Kung.** $11\cdot5+8 = 63\tau = 189$ ps, with 120 cells.
. **Kogge-Stone.** $6\cdot5+8 = 38\tau = 114$ ps, dengan 321 sel. ¦ **Kogge-Stone.** $6\cdot5+8 = 38\tau = 114$ ps, with 321 cells.
}
# Melompati blok ¦ Skipping blocks
. Ada cara yang lebih murah. Bagi bitnya menjadi blok sepanjang $k$ bit. Kalau semua $p$ di sebuah blok bernilai 1, blok itu hanya meneruskan carry. Carry yang masuk lalu bisa dilewatkan langsung ke blok berikutnya dengan sebuah mux. Rangkaian ini disebut penjumlah carry-skip. ¦ There is a cheaper way. Divide the bits into blocks of $k$ bits. If all $p$ in a block are 1, that block only passes the carry on. The incoming carry can then be sent straight to the next block by a mux. This circuit is called a carry-skip adder.
{= Tunda per bit dan tunda per lompatan sama-sama $t$. Berapa ukuran blok yang terbaik untuk $n=64$ bit? ¦ The delay per bit and the delay per skip are both $t$. What is the best block size for $n=64$ bits?
. **Jalur terburuk.** Carry lahir di awal blok pertama, berjalan sampai akhirnya, melompati blok-blok di tengah, lalu berjalan lagi di blok terakhir: $T = 2k+\frac nk-2$. ¦ **The worst path.** A carry is born at the start of the first block, runs to its end, skips the blocks in the middle, then runs again in the last block: $T = 2k+\frac nk-2$.
. **Minimumnya.** Turunannya nol di $k = \sqrt{\frac n2} = 5.7$, dengan $T = 2\sqrt{2n}-2 = 20.6t$, dibandingkan dengan $64t$ untuk yang berantai. ¦ **The minimum.** The derivative vanishes at $k = \sqrt{\frac n2} = 5.7$, with $T = 2\sqrt{2n}-2 = 20.6t$, compared with $64t$ for the ripple adder.
. **Artinya.** Dengan tambahan rangkaian yang sedikit penjumlahnya tiga kali lebih cepat. Blok yang ukurannya berbeda-beda bahkan lebih baik. ¦ **What it means.** With little extra circuitry the adder is three times faster. Blocks of unequal size do even better.
}
& ic-adder Tunda terhadap banyaknya bit untuk empat penjumlah. Geser biaya kawat per bit yang diseberangi. ¦ Delay against the number of bits for four adders. Slide the wire cost per bit crossed.
# Ringkasan ¦ Summary
| Penjumlah ¦ Adder | Tunda ¦ Delay | Sel tambahan ¦ Extra cells |
| Berantai ¦ Ripple | sebanding $n$ ¦ proportional to $n$ | tidak ada ¦ none |
| Carry-skip | sebanding $\sqrt n$ ¦ proportional to $\sqrt n$ | satu mux per blok ¦ one mux per block |
| Brent-Kung | $2\log_2n-1$ tingkat ¦ $2\log_2n-1$ levels | $2n-2-\log_2n$ |
| Kogge-Stone | $\log_2n$ tingkat ¦ $\log_2n$ levels | $n\log_2n-n+1$ |
# Tantangan ¦ Challenges
{ **Von Neumann, 1946.** Dua bilangan acak $n$ bit dijumlahkan, dengan $n$ pangkat dari dua. Buktikan bahwa panjang rata-rata rantai carry yang terpanjang paling banyak $\log_2n$. Apa artinya untuk penjumlah yang bisa melaporkan bahwa ia sudah selesai? ¦ **Von Neumann, 1946.** Two random $n$-bit numbers are added, with $n$ a power of two. Prove that the average length of the longest carry chain is at most $\log_2n$. What does this mean for an adder that can report that it is done?
. **Langkah 1: satu rantai.** Rantai sepanjang sekurang-kurangnya $k$ yang lahir di posisi tertentu memerlukan satu generate (peluang $\frac14$) dan $k-1$ propagate (masing-masing $\frac12$). Peluangnya $2^{-(k+1)}$. ¦ **Step 1: one chain.** A chain of length at least $k$ born at a given position needs one generate (probability $\frac14$) and $k-1$ propagates ($\frac12$ each). Its probability is $2^{-(k+1)}$.
. **Langkah 2: semua posisi.** Ada paling banyak $n$ posisi, sehingga untuk panjang rantai terpanjang $L$ berlaku $P(L\ge k)\le\min(1,\,n2^{-(k+1)})$. ¦ **Step 2: all positions.** There are at most $n$ positions, so for the length $L$ of the longest chain $P(L\ge k)\le\min(1,\,n2^{-(k+1)})$.
. **Langkah 3: rata-ratanya.** $E[L] = \sum_{k\ge1}P(L\ge k)\le(\log_2n-1)+\sum_{k\ge\log_2n}n2^{-(k+1)} = (\log_2n-1)+1 = \log_2n$. $\blacksquare$ ¦ **Step 3: the average.** $E[L] = \sum_{k\ge1}P(L\ge k)\le(\log_2n-1)+\sum_{k\ge\log_2n}n2^{-(k+1)} = (\log_2n-1)+1 = \log_2n$. $\blacksquare$
. **Artinya.** Untuk 64 bit rata-ratanya paling banyak 6 bit. Penjumlah berantai tanpa clock yang tahu kapan ia selesai karena itu **rata-rata** secepat Kogge-Stone. Tetapi rangkaian dengan clock harus menunggu kasus yang terburuk. ¦ **What it means.** For 64 bits the average is at most 6 bits. A ripple adder without a clock that knows when it is done is therefore **on average** as fast as Kogge-Stone. A clocked circuit, however, has to wait for the worst case.
}
{ **Dua jawaban sekaligus.** Penjumlah carry-select menghitung setiap blok dua kali, untuk carry masuk 0 dan 1, lalu memilih hasil yang benar dengan mux. Bloknya berukuran $m, m+1, m+2,\dots$, dan tunda mux sama dengan tunda satu bit. Buktikan bahwa tundanya kira-kira $\sqrt{2n}$. ¦ **Both answers at once.** A carry-select adder computes each block twice, for an incoming carry of 0 and of 1, and then selects the right result with a mux. Its blocks have sizes $m, m+1, m+2,\dots$, and a mux takes as long as one bit. Prove that the delay is about $\sqrt{2n}$.
. **Langkah 1.** Setiap blok boleh satu bit lebih panjang daripada blok sebelumnya, karena sinyal pemilihnya datang satu mux lebih lambat. ¦ **Step 1.** Each block may be one bit longer than the previous one, because its select signal arrives one mux later.
. **Langkah 2.** Dengan $q$ blok $n = qm+\frac{q(q-1)}2\approx\frac{q^2}2$, sehingga $q\approx\sqrt{2n}$. Tundanya $m+q$. $\blacksquare$ ¦ **Step 2.** With $q$ blocks $n = qm+\frac{q(q-1)}2\approx\frac{q^2}2$, so $q\approx\sqrt{2n}$. The delay is $m+q$. $\blacksquare$
. **Artinya.** Untuk 64 bit tundanya sekitar 11 sampai 13, dengan rangkaian yang hampir dua kali lebih besar. ¦ **What it means.** For 64 bits the delay is about 11 to 13, with almost twice the hardware.
}
{ **Satu penjumlah untuk banyak pekerjaan.** Bilangan bertanda disimpan dalam komplemen dua. Tunjukkan bagaimana satu penjumlah bisa mengurangkan, mendeteksi overflow, dan membandingkan $a<b$. ¦ **One adder for many jobs.** Signed numbers are stored in two's complement. Show how a single adder can subtract, detect overflow and compare $a<b$.
. **Langkah 1: mengurangkan.** $a-b = a+\bar b+1$. XOR-kan setiap bit $b$ dengan sebuah sinyal "kurang", dan pakai sinyal yang sama sebagai carry masuk. ¦ **Step 1: subtracting.** $a-b = a+\bar b+1$. XOR every bit of $b$ with a "subtract" signal, and use the same signal as the incoming carry.
. **Langkah 2: overflow.** Hasilnya melampaui rentang kalau carry yang masuk ke bit tertinggi berbeda dari carry yang keluar darinya: $V = c_n\oplus c_{n-1}$. ¦ **Step 2: overflow.** The result is out of range if the carry entering the top bit differs from the carry leaving it: $V = c_n\oplus c_{n-1}$.
. **Langkah 3: membandingkan.** $a<b$ tepat kalau nilai $a-b$ yang **sebenarnya** negatif. Bit tandanya $S$, tetapi bit itu terbalik kalau terjadi overflow. Jadi $a<b$ tepat kalau $S\oplus V = 1$. $\blacksquare$ ¦ **Step 3: comparing.** $a<b$ exactly if the **true** value of $a-b$ is negative. The sign bit is $S$, but it is inverted when overflow occurs. So $a<b$ exactly if $S\oplus V = 1$. $\blacksquare$
}
? Di sebuah posisi $a_i = 1$ dan $b_i = 0$. Apa yang dilakukan posisi ini dengan carry? ¦ At one position $a_i = 1$ and $b_i = 0$. What does this position do with a carry?
+ Meneruskan carry yang masuk ¦ It passes the incoming carry on
- Membuat carry baru ¦ It makes a new carry
- Menghentikan carry ¦ It stops the carry
- Tidak berpengaruh ¦ It has no effect
^ $p = 1$ dan $g = 0$. ¦ $p = 1$ and $g = 0$.
? Berapa sel prefix di penjumlah Kogge-Stone 32 bit? ¦ How many prefix cells does a 32-bit Kogge-Stone adder have?
+ 129
- 160
- 57
- 31
^ $32\cdot5-31$.
? Berapa tingkat di penjumlah Brent-Kung 32 bit? ¦ How many levels does a 32-bit Brent-Kung adder have?
+ 9
- 5
- 10
- 32
^ $2\cdot5-1$.
? Sifat apa dari operasi $\circ$ yang membuat pohon boleh dipakai? ¦ Which property of the operation $\circ$ allows trees to be used?
+ Sifat asosiatif ¦ Associativity
- Sifat komutatif ¦ Commutativity
- Adanya invers ¦ The existence of an inverse
- Hanya sifat idempoten ¦ Idempotence only
^ Operasi ini **tidak** komutatif, karena urutan bitnya penting. ¦ The operation is **not** commutative, because the order of the bits matters.
? Banyaknya bit naik dari 32 menjadi 64. Berapa tingkat yang ditambahkan pada Kogge-Stone? ¦ The number of bits grows from 32 to 64. How many levels does Kogge-Stone gain?
+ 1
- 2
- 32
- 5
^ $\log_264-\log_232$.
? Sebuah penjumlah carry-skip 128 bit punya tunda per bit dan per lompatan yang sama. Berapa ukuran blok terbaiknya? ¦ A 128-bit carry-skip adder has equal delay per bit and per skip. What is the best block size?
+ 8
- 16
- 4
- 11
^ $\sqrt{\frac{128}2}=\sqrt{64}$.
`),
lesson('ic-kali', 'ic-blok', 'Pengali dan penggeser ¦ Multipliers and shifters', 'Bab ini menjelaskan bagaimana perkalian dipercepat dengan menunda carry dan mengurangi banyaknya baris, dan bagaimana bilangan digeser sejauh berapa pun dengan sedikit tingkat. ¦ This chapter explains how multiplication is sped up by postponing carries and reducing the number of rows, and how a number is shifted by any amount in a few levels.', String.raw`
. Perkalian biner dilakukan seperti perkalian dengan tangan. Untuk setiap bit pengali kita menulis satu baris: bilangan yang dikalikan, digeser, kalau bitnya 1, dan nol kalau bitnya 0. Lalu semua baris dijumlahkan. ¦ Binary multiplication works like multiplication by hand. For every bit of the multiplier we write one row: the other number, shifted, if the bit is 1, and zero if the bit is 0. Then all the rows are added.
: Baris parsial ¦ Partial product :: satu baris dalam perkalian itu. Pengali $n$ bit punya $n$ baris. ¦ one row of that multiplication. An $n$-bit multiplier has $n$ of them.
. Dengan [penjumlah](#/electronics/lessons/ic-jumlah) biasa diperlukan $n-1$ penjumlahan penuh berturut-turut. Ada dua ide untuk mempercepatnya. Yang pertama menunda penyelesaian carry sampai akhir. Yang kedua membuat barisnya lebih sedikit. ¦ With ordinary [adders](#/electronics/lessons/ic-jumlah) this takes $n-1$ full additions in a row. There are two ideas to make it faster. The first postpones resolving the carries until the end. The second makes fewer rows.
# Menyimpan carry ¦ Saving the carries
: Full adder :: rangkaian yang menjumlahkan tiga bit yang sama nilainya dan memberi dua bit: jumlah $s$ dan carry $m$. ¦ a circuit that adds three bits of equal weight and gives two bits: a sum $s$ and a carry $m$.
{! Tiga bilangan bisa diubah menjadi dua bilangan dengan jumlah yang sama dalam waktu **satu** full adder, berapa pun lebarnya. Untuk mengubah $n$ baris menjadi dua diperlukan sekurang-kurangnya $\log_{1.5}\frac n2$ tingkat. ¦ Three numbers can be turned into two numbers with the same sum in the time of **one** full adder, whatever their width. Turning $n$ rows into two takes at least $\log_{1.5}\frac n2$ levels.
. **Asumsi:** ada satu full adder untuk setiap posisi bit, dan carry-nya tidak diteruskan ke full adder di sebelahnya dalam tingkat yang sama. ¦ **Assumption:** there is one full adder per bit position, and its carry is not passed to the neighbouring full adder in the same level.
. **Langkah 1: satu posisi.** Berlaku $a+b+c = s+2m$, dengan $s = a\oplus b\oplus c$ dan $m$ nilai yang dipunyai sekurang-kurangnya dua dari ketiga bit (mayoritas). ¦ **Step 1: one position.** We have $a+b+c = s+2m$, with $s = a\oplus b\oplus c$ and $m$ the value held by at least two of the three bits (their majority).
. **Langkah 2: semua posisi.** Jumlahkan dengan bobotnya masing-masing: ¦ **Step 2: all positions.** Add up with their weights:
= A+B+C = (A\oplus B\oplus C)+2\,\text{maj}(A,B,C)
. Setiap bit hasilnya hanya bergantung pada tiga bit di posisinya, sehingga tidak ada carry yang merambat. ¦ Each bit of the results depends only on the three bits at its position, so no carry ripples.
. **Langkah 3: banyaknya tingkat.** Satu tingkat mengubah $n$ baris menjadi sekurang-kurangnya $\frac{2n}3$ baris. Setelah $k$ tingkat harus tersisa paling banyak 2: $n\left(\frac23\right)^k\le2$. $\blacksquare$ ¦ **Step 3: the number of levels.** One level turns $n$ rows into at least $\frac{2n}3$ rows. After $k$ levels at most 2 may remain: $n\left(\frac23\right)^k\le2$. $\blacksquare$
. **Artinya.** Susunan ini disebut **pohon Wallace**. Tundanya tumbuh sebagai logaritma banyaknya baris, bukan sebanding dengannya. ¦ **What it means.** This arrangement is called a **Wallace tree**. Its delay grows as the logarithm of the number of rows, not in proportion to it.
. **Batas berlakunya:** dua baris terakhir tetap memerlukan penjumlah biasa selebar $2n$ bit. Selain itu baris tidak bisa dibagi menjadi pecahan, sehingga 64 baris memerlukan 10 tingkat, bukan 9. ¦ **Where it stops:** the last two rows still need an ordinary adder of $2n$ bits. Also, rows do not come in fractions, so 64 rows take 10 levels, not 9.
}
{= Berapa tingkat yang diperlukan untuk 16, 32, dan 64 baris? ¦ How many levels are needed for 16, 32 and 64 rows?
. **Hitung mundur.** Mulai dari 2 baris. Dengan $k$ tingkat banyaknya baris terbesar yang bisa ditangani adalah $d_k = \left\lfloor\frac32d_{k-1}\right\rfloor$: 2, 3, 4, 6, 9, 13, 19, 28, 42, 63, 94. ¦ **Count backwards.** Start from 2 rows. With $k$ levels the largest number of rows that can be handled is $d_k = \left\lfloor\frac32d_{k-1}\right\rfloor$: 2, 3, 4, 6, 9, 13, 19, 28, 42, 63, 94.
. **Hasilnya.** 16 baris memerlukan 6 tingkat, 32 baris 8, dan 64 baris 10. ¦ **The result.** 16 rows take 6 levels, 32 rows 8, and 64 rows 10.
. **Artinya.** 63 baris masih cukup dengan 9 tingkat. Satu baris lagi menambah satu tingkat penuh. ¦ **What it means.** 63 rows still fit in 9 levels. One more row costs a whole level.
}
& ic-reduksi Banyaknya tingkat full adder terhadap lebar pengali, untuk larik biasa, pohon Wallace, dan Wallace dengan Booth. Geser biaya penyandian Booth dalam satuan full adder. ¦ The number of full-adder levels against the width of the multiplier, for a plain array, a Wallace tree, and Wallace with Booth. Slide the cost of Booth recoding in units of a full adder.
# Setengah banyaknya baris ¦ Half as many rows
. Ide kedua adalah menulis pengalinya dengan angka lain. Kalau setiap angka mewakili dua bit, barisnya tinggal setengah. Angka 0, 1, 2, dan 3 kurang cocok, karena $3x$ memerlukan sebuah penjumlahan. Booth memakai angka $-2,-1,0,1,2$, yang semuanya hanya memerlukan pergeseran dan pembalikan tanda. ¦ The second idea is to write the multiplier with other digits. If each digit stands for two bits, only half the rows remain. The digits 0, 1, 2 and 3 are unsuitable, because $3x$ needs an addition. Booth uses the digits $-2,-1,0,1,2$, which all need only a shift and a change of sign.
{! Bilangan bertanda $n$ bit dengan bit $y_0,\dots,y_{n-1}$ ($n$ genap) sama dengan $\sum_{i=0}^{n/2-1}d_i4^i$ dengan $d_i = y_{2i-1}+y_{2i}-2y_{2i+1}$ dan $y_{-1} = 0$. Setiap $d_i$ adalah salah satu dari $-2,-1,0,1,2$. ¦ A signed $n$-bit number with bits $y_0,\dots,y_{n-1}$ ($n$ even) equals $\sum_{i=0}^{n/2-1}d_i4^i$ with $d_i = y_{2i-1}+y_{2i}-2y_{2i+1}$ and $y_{-1} = 0$. Each $d_i$ is one of $-2,-1,0,1,2$.
. **Asumsi:** bilangannya dalam komplemen dua, sehingga bit tertingginya bernilai $-2^{n-1}$. ¦ **Assumption:** the number is in two's complement, so its top bit counts as $-2^{n-1}$.
. **Langkah 1: bit ganjil.** Bit $y_{2i+1}$ muncul di $d_i$ dengan $-2\cdot4^i$ dan di $d_{i+1}$ dengan $+4^{i+1}$. Jumlahnya $2\cdot4^i = 2^{2i+1}$, tepat bobot bit itu. ¦ **Step 1: odd bits.** Bit $y_{2i+1}$ appears in $d_i$ with $-2\cdot4^i$ and in $d_{i+1}$ with $+4^{i+1}$. Together $2\cdot4^i = 2^{2i+1}$, exactly the weight of that bit.
. **Langkah 2: bit genap.** Bit $y_{2i}$ muncul sekali, dengan $4^i=2^{2i}$. ¦ **Step 2: even bits.** Bit $y_{2i}$ appears once, with $4^i=2^{2i}$.
. **Langkah 3: bit tertinggi.** Untuk $y_{n-1}$ tidak ada $d_{i+1}$, sehingga tersisa $-2\cdot4^{n/2-1} = -2^{n-1}$, tepat bobotnya sebagai bit tanda. $\blacksquare$ ¦ **Step 3: the top bit.** For $y_{n-1}$ there is no $d_{i+1}$, which leaves $-2\cdot4^{n/2-1} = -2^{n-1}$, exactly its weight as the sign bit. $\blacksquare$
. **Artinya.** Barisnya $\frac n2$, dan cara ini langsung berlaku juga untuk bilangan negatif. ¦ **What it means.** There are $\frac n2$ rows, and the method works for negative numbers as it stands.
. **Batas berlakunya:** kalau setiap angka mewakili tiga bit (basis 8), barisnya tinggal sepertiga. Tetapi cara itu memerlukan $3x$, dan itu sebuah penjumlahan penuh. ¦ **Where it stops:** if each digit stands for three bits (radix 8), only a third of the rows remain. But that needs $3x$, which is a full addition.
}
{= Sandikan 119 dalam 8 bit dengan cara Booth, lalu kalikan dengan 100. ¦ Recode 119 in 8 bits by Booth's method, then multiply it by 100.
. **Angkanya.** $119 = 01110111_2$. Dari bawah: $d_0 = 0+1-2 = -1$, $d_1 = 1+1-0 = 2$, $d_2 = 0+1-2 = -1$, dan $d_3 = 1+1-0 = 2$. ¦ **The digits.** $119 = 01110111_2$. From the bottom: $d_0 = 0+1-2 = -1$, $d_1 = 1+1-0 = 2$, $d_2 = 0+1-2 = -1$ and $d_3 = 1+1-0 = 2$.
. **Periksa.** $-1+8-16+128 = 119$. ¦ **Check.** $-1+8-16+128 = 119$.
. **Perkaliannya.** Empat baris, bukan delapan: $-100+800-1600+12800 = 11900$. ¦ **The product.** Four rows instead of eight: $-100+800-1600+12800 = 11900$.
}
. Program di bab [penjumlah cepat](#/electronics/lessons/ic-jumlah) menguji cara ini. Untuk 64 bit banyaknya baris turun dari 64 menjadi 32, dan tingkatnya dari 10 menjadi 8. Tingkatnya hanya berkurang dua, tetapi full adder dan kawatnya tinggal **setengah**. ¦ The program in the chapter on [fast adders](#/electronics/lessons/ic-jumlah) tests this method. For 64 bits the rows drop from 64 to 32, and the levels from 10 to 8. That is only two levels fewer, but **half** the full adders and wires.
# Menggeser ¦ Shifting
. Prosesor juga harus bisa menggeser sebuah bilangan sejauh berapa pun posisi. Kita memakai bit-bit dari jumlah geserannya. Tingkat ke-$k$ menggeser sejauh $2^k$ posisi kalau bit ke-$k$ bernilai 1, dan meneruskan bilangannya kalau 0. Rangkaian ini disebut penggeser logaritmik. ¦ A processor also has to shift a number by any number of positions. We use the bits of the shift amount. Level $k$ shifts by $2^k$ positions if bit $k$ is 1, and passes the number unchanged if it is 0. This circuit is called a logarithmic shifter.
. Untuk $n$ bit diperlukan $\log_2n$ tingkat, masing-masing dengan $n$ mux 2 masukan. Untuk 64 bit: $6\cdot64 = 384$ mux. Yang mahal kembali kawatnya, karena tingkat terakhir menyeberangi 32 bit. ¦ For $n$ bits this takes $\log_2n$ levels, each with $n$ two-input muxes. For 64 bits: $6\cdot64 = 384$ muxes. The expensive part is again the wires, because the last level crosses 32 bits.
# Ringkasan ¦ Summary
| Cara ¦ Method | Yang dihemat ¦ What it saves |
| Pohon Wallace ¦ Wallace tree | tingkat: sekitar $\log_{1.5}\frac n2$, bukan $n$ ¦ levels: about $\log_{1.5}\frac n2$ instead of $n$ |
| Booth basis 4 ¦ Radix-4 Booth | setengah baris dan full adder ¦ half the rows and full adders |
| Penggeser logaritmik ¦ Logarithmic shifter | $n\log_2n$ mux, bukan $n^2$ ¦ $n\log_2n$ muxes instead of $n^2$ |
# Tantangan ¦ Challenges
{ **Berapa full adder yang diperlukan?** Pengali $n\times n$ tanpa Booth punya $n^2$ bit parsial. Buktikan bahwa pohon apa pun memerlukan sekurang-kurangnya $n^2-4n$ full adder sebelum penjumlah terakhir. Hitung untuk $n = 64$. ¦ **How many full adders are needed?** An $n\times n$ multiplier without Booth has $n^2$ partial bits. Prove that any tree needs at least $n^2-4n$ full adders before the final adder. Evaluate it for $n = 64$.
. **Langkah 1: satu full adder.** Ia mengganti 3 bit dengan 2, sehingga banyaknya bit turun **tepat satu**. Half adder, yang mengganti 2 bit dengan 2, tidak menurunkannya. ¦ **Step 1: one full adder.** It replaces 3 bits by 2, so the number of bits falls by **exactly one**. A half adder, which replaces 2 bits by 2, does not lower it.
. **Langkah 2: awal dan akhir.** Di akhir ada paling banyak 2 bit di setiap posisi, dan hasil kalinya punya $2n$ posisi, sehingga tersisa paling banyak $4n$ bit. Jadi banyaknya bit harus turun sekurang-kurangnya $n^2-4n$. $\blacksquare$ ¦ **Step 2: start and end.** At the end each position holds at most 2 bits, and the product has $2n$ positions, so at most $4n$ bits remain. The number of bits must therefore fall by at least $n^2-4n$. $\blacksquare$
. **Artinya.** Untuk 64 bit jumlahnya 3840. Bentuk pohonnya mengubah tunda dan kawatnya, tetapi tidak mengubah batas ini. ¦ **What it means.** For 64 bits it is 3840. The shape of the tree changes the delay and the wiring, but not this bound.
}
{ **Mengalikan dengan tetapan.** Sebuah filter digital mengalikan bilangan dengan tetapan 119. Berapa penjumlahan yang diperlukan dengan bit biasa? Berapa yang paling sedikit kalau pengurangan juga boleh? ¦ **Multiplying by a constant.** A digital filter multiplies numbers by the constant 119. How many additions does this take with ordinary bits? What is the smallest number if subtractions are allowed too?
. **Langkah 1.** $119 = 64+32+16+4+2+1$ memerlukan 5 penjumlahan. $119 = 128-8-1$ hanya memerlukan **2**. ¦ **Step 1.** $119 = 64+32+16+4+2+1$ takes 5 additions. $119 = 128-8-1$ takes only **2**.
. **Langkah 2: cara umumnya.** Setiap bilangan punya tepat satu bentuk dengan angka $-1,0,1$ yang tidak punya dua angka bukan nol yang bersebelahan. Bentuk itu rata-rata hanya memakai sepertiga posisinya. $\blacksquare$ ¦ **Step 2: in general.** Every number has exactly one form with digits $-1,0,1$ in which no two nonzero digits are adjacent. On average that form uses only a third of the positions. $\blacksquare$
. **Artinya.** Ada juga cara lain, misalnya $119 = 7\cdot17$. $(8x-x)\cdot17$ juga memerlukan 2 penjumlahan. ¦ **What it means.** There are other ways too, for example $119 = 7\cdot17$. $(8x-x)\cdot17$ also takes 2 additions.
}
{ **Pengali dengan pipeline.** Sebuah pengali 64 bit terdiri dari penyandi Booth ($6\tau$), 8 tingkat full adder ($8\tau$ masing-masing), dan penjumlah 128 bit ($43\tau$). Register di antara tahap menambah $10\tau$. Berapa periode clock terkecil dengan 2 tahap dan dengan 3 tahap, kalau pemotongan hanya boleh di antara tingkat? Kapan satu perkalian selesai? ¦ **A pipelined multiplier.** A 64-bit multiplier consists of the Booth recoder ($6\tau$), 8 full-adder levels ($8\tau$ each) and a 128-bit adder ($43\tau$). A register between stages adds $10\tau$. What is the shortest clock period with 2 and with 3 stages, if cuts are allowed only between levels? When is one multiplication finished?
. **Langkah 1: dua tahap.** Totalnya $6+64+43 = 113\tau$. Pemotongan terbaiknya $6+6\cdot8 = 54$ dan $16+43 = 59$. Periodenya $69\tau$, dan hasilnya keluar setelah $138\tau$. ¦ **Step 1: two stages.** The total is $6+64+43 = 113\tau$. The best cut is $6+6\cdot8 = 54$ and $16+43 = 59$. The period is $69\tau$, and a result comes out after $138\tau$.
. **Langkah 2: tiga tahap.** $6+4\cdot8 = 38$, $4\cdot8 = 32$, dan $43$. Periodenya $53\tau$, dan hasilnya keluar setelah $159\tau$. ¦ **Step 2: three stages.** $6+4\cdot8 = 38$, $4\cdot8 = 32$ and $43$. The period is $53\tau$, and a result comes out after $159\tau$.
. **Artinya.** Satu perkalian menjadi lebih lambat, tetapi lebih banyak perkalian yang selesai per detik. Sekarang penjumlahnya yang membatasi, sehingga tahap keempat harus membagi penjumlah itu. $\blacksquare$ ¦ **What it means.** A single multiplication becomes slower, but more multiplications finish per second. Now the adder is the limit, so a fourth stage has to split that adder. $\blacksquare$
}
? Sebuah full adder mengubah berapa bit menjadi berapa bit? ¦ A full adder turns how many bits into how many?
+ 3 menjadi 2 ¦ 3 into 2
- 2 menjadi 1 ¦ 2 into 1
- 4 menjadi 2 ¦ 4 into 2
- 2 menjadi 2 ¦ 2 into 2
^ Hasilnya satu bit jumlah dan satu bit carry. ¦ The result is one sum bit and one carry bit.
? Berapa tingkat Wallace yang diperlukan untuk 24 baris? ¦ How many Wallace levels are needed for 24 rows?
+ 7
- 6
- 8
- 5
^ $19 < 24\le28$.
? Berapa angka Booth untuk tiga bit $(y_{2i+1},y_{2i},y_{2i-1}) = (1,0,0)$? ¦ What is the Booth digit for the three bits $(y_{2i+1},y_{2i},y_{2i-1}) = (1,0,0)$?
+ $-2$
- $2$
- $-1$
- $1$
^ $0+0-2$.
? Mengapa penyandian Booth basis 8 jarang dipakai? ¦ Why is radix-8 Booth recoding rarely used?
+ Karena memerlukan $3x$, yaitu sebuah penjumlahan penuh ¦ Because it needs $3x$, which is a full addition
- Karena barisnya menjadi lebih banyak ¦ Because it makes more rows
- Karena salah untuk bilangan negatif ¦ Because it fails for negative numbers
- Karena memerlukan pembagian ¦ Because it needs division
^ Kelipatan yang lain hanya memerlukan pergeseran dan pembalikan. ¦ The other multiples need only shifts and inversions.
? Berapa mux 2 masukan di penggeser logaritmik 32 bit? ¦ How many 2-input muxes does a 32-bit logarithmic shifter have?
+ 160
- 32
- 1024
- 64
^ $5\cdot32$.
? Lebar sebuah pengali dijadikan dua kali. Kira-kira berapa kali banyaknya full adder di pohonnya? ¦ A multiplier is made twice as wide. By what factor does the number of full adders in its tree grow, roughly?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 1 kali, hanya bertambah satu tingkat ¦ 1 time, with only one more level
- 8 kali ¦ 8 times
^ Banyaknya sebanding dengan $n^2$. ¦ The number goes as $n^2$.
`),
];
