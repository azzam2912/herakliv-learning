// Advanced computer architecture, part 1: from the iron law to out-of-order, superscalar, VLIW and vector machines. Notation in ../notation.js; code in hdl/modern.
import { lesson } from '../notation.js';

export const MODERN_RUN = [
lesson('al-besi', 'al-eksekusi', 'Teknologi dan hukum besi ¦ Technology and the iron law', 'Bab ini menjelaskan tiga bilangan yang menentukan kecepatan sebuah prosesor, kenapa clock berhenti naik, kenapa banyaknya inti bertambah, dan rata-rata mana yang jujur. ¦ This chapter explains the three numbers that decide the speed of a processor, why clocks stopped rising, why cores multiplied, and which average is honest.', String.raw`
. Di [bagian sebelumnya](#/chips/lessons/ak-satu) kita membangun sebuah prosesor yang benar. Di bagian ini kita membuatnya cepat. Kita akan melihat kenapa prosesor yang modern bentuknya begitu rumit, dan di mana batasnya. ¦ In the [previous part](#/chips/lessons/ak-satu) we built a processor that is right. In this part we make it fast. We shall see why modern processors are so complicated, and where their limits are.
. Sebuah prosesor dari tahun 1985 punya clock beberapa MHz. Dua puluh tahun kemudian clock-nya kira-kira 3 GHz, jadi hampir seribu kali lebih cepat. Dua puluh tahun setelah itu masih di antara 3 dan 6 GHz. Apa yang terjadi? ¦ A processor from 1985 had a clock of some MHz. Twenty years later its clock was about 3 GHz, so nearly a thousand times faster. Twenty years after that it is still between 3 and 6 GHz. What happened?
# Hukum besi ¦ The iron law
. Kita mulai dengan apa yang ingin kita kecilkan, yaitu waktu $t$ untuk sebuah program: ¦ We start with what we want to make small, which is the time $t$ of a program:
= t=N\cdot\text{CPI}\cdot T
| Faktor ¦ Factor | Artinya ¦ Meaning | Siapa yang menentukannya ¦ Who decides it |
| $N$ | Banyaknya instruksi yang dikerjakan ¦ Number of instructions executed | ISA dan kompilernya ¦ The ISA and the compiler |
| CPI | Periode rata-rata per instruksi ¦ Mean periods per instruction | Rancangan dari prosesornya ¦ The design of the processor |
| $T$ | Lamanya satu periode dari clock-nya ¦ Length of one clock period | Rangkaian dan teknologinya ¦ The circuits and the technology |
. Memperbaiki satu faktor hampir selalu merusak yang lain. Jadi hanya hasil kali dari ketiganya yang boleh dibandingkan. ¦ Improving one factor nearly always hurts another. So only the product of all three may be compared.
{= **Dua ISA.** ISA A punya instruksi “tambahkan isi dari memori ke sebuah register”. ISA B hanya punya load dan add yang terpisah. Untuk program yang sama A memerlukan $10^9$ instruksi, dengan CPI 1.6 di 3.2 GHz. B memerlukan $1.25\cdot10^9$ instruksi, dengan CPI 1.1 di 3.6 GHz. Yang mana yang lebih cepat? ¦ **Two ISAs.** ISA A has an instruction “add the contents of memory to a register”. ISA B has only separate loads and adds. For the same program A needs $10^9$ instructions, with a CPI of 1.6 at 3.2 GHz. B needs $1.25\cdot10^9$ instructions, with a CPI of 1.1 at 3.6 GHz. Which one is faster?
. **A.** $\frac{1.6\cdot10^9}{3.2\cdot10^9}=0.5$ detik. ¦ **A.** $\frac{1.6\cdot10^9}{3.2\cdot10^9}=0.5$ seconds.
. **B.** $\frac{1.375\cdot10^9}{3.6\cdot10^9}=0.382$ detik. ¦ **B.** $\frac{1.375\cdot10^9}{3.6\cdot10^9}=0.382$ seconds.
. **Artinya.** B 1.31 kali lebih cepat, meskipun ia mengerjakan 25 % lebih banyak instruksi. Prosesor x86 yang modern karena itu memecah instruksi seperti milik A menjadi dua operasi kecil di dalamnya. ¦ **What it means.** B is 1.31 times faster, although it executes 25 % more instructions. Modern x86 processors therefore split instructions like the one of A into two small operations inside.
}
# Merata-ratakan perbandingan ¦ Averaging ratios
. Kita jarang peduli tentang hanya satu program. Misalkan mesin X dua kali lebih cepat dari Y di program 1, dan dua kali lebih lambat di program 2. Rata-rata yang biasa dari perbandingannya adalah $\frac{2+0.5}2=1.25$. Jadi X lebih cepat? ¦ We seldom care about only one program. Suppose machine X is twice as fast as Y on program 1, and twice as slow on program 2. The ordinary mean of the ratios is $\frac{2+0.5}2=1.25$. So is X faster?
. Tetapi dari sisi Y bilangannya juga 0.5 dan 2, jadi 1.25 lagi. Sekarang Y yang lebih cepat. Kedua kesimpulan itu tidak bisa benar bersamaan. ¦ But seen from Y the numbers are 0.5 and 2 as well, so 1.25 again. Now Y is faster. Both conclusions cannot be right at once.
: Rata-rata geometrik ¦ Geometric mean :: Akar ke-$n$ dari hasil kali $n$ bilangan: $\left(\prod x_i\right)^{1/n}$. Untuk 2 dan 0.5 itu 1. ¦ The $n$-th root of the product of $n$ numbers: $\left(\prod x_i\right)^{1/n}$. For 2 and 0.5 it is 1.
{! **Hanya rata-rata geometrik yang konsisten.** Fungsi $g(x_1,\dots,x_n)$ merangkum $n$ waktu yang positif menjadi satu bilangan. Ia simetris, dan $g(t,\dots,t)=t$. Perbandingan dari dua mesin tidak boleh bergantung pada mesin acuan $r$ yang kita pakai untuk membagi: ¦ **Only the geometric mean is consistent.** A function $g(x_1,\dots,x_n)$ summarises $n$ positive times in one number. It is symmetric, and $g(t,\dots,t)=t$. The ratio of two machines must not depend on the reference machine $r$ that we divide by:
= \frac{g(x/r)}{g(y/r)}=\frac{g(x)}{g(y)}
. Maka $g$ adalah rata-rata geometrik. ¦ Then $g$ is the geometric mean.
. **Asumsi:** syarat itu berlaku untuk semua vektor positif $x$, $y$, dan $r$. Pembagiannya per komponen. ¦ **Assumptions:** the condition holds for all positive vectors $x$, $y$ and $r$. The division is done per component.
. **Langkah 1: logaritma.** Definisikan $h(u)=\ln g(e^{u_1},\dots,e^{u_n})$. Syaratnya menjadi $h(u-w)-h(v-w)=h(u)-h(v)$. ¦ **Step 1: logarithms.** Define $h(u)=\ln g(e^{u_1},\dots,e^{u_n})$. The condition becomes $h(u-w)-h(v-w)=h(u)-h(v)$.
. **Langkah 2: pilih $v=w$.** Karena $h(0)=\ln g(1,\dots,1)=0$, kita mendapat $h(u-w)=h(u)-h(w)$. Jadi $h$ **aditif**: nilainya untuk sebuah jumlah adalah jumlah dari nilainya. ¦ **Step 2: choose $v=w$.** Because $h(0)=\ln g(1,\dots,1)=0$, we get $h(u-w)=h(u)-h(w)$. So $h$ is **additive**: its value for a sum is the sum of its values.
. **Langkah 3: pecah per komponen.** $u$ adalah jumlah dari $n$ vektor yang masing-masing hanya punya satu komponen. Karena $g$ simetris, setiap komponen memakai fungsi $\varphi$ yang sama: $h(u)=\sum_i\varphi(u_i)$. ¦ **Step 3: split by component.** $u$ is the sum of $n$ vectors that each have only one component. Because $g$ is symmetric, every component uses the same function $\varphi$: $h(u)=\sum_i\varphi(u_i)$.
. **Langkah 4: cari $\varphi$.** Kalau semua $u_i=s$, maka $n\varphi(s)=\ln g(e^s,\dots,e^s)=s$. Jadi $\varphi(s)=\frac sn$, dan $h$ adalah rata-rata dari logaritmanya. $\blacksquare$ ¦ **Step 4: find $\varphi$.** If all $u_i=s$, then $n\varphi(s)=\ln g(e^s,\dots,e^s)=s$. So $\varphi(s)=\frac sn$, and $h$ is the mean of the logarithms. $\blacksquare$
. **Batas berlakunya:** konsisten bukan berarti benar. Rata-rata geometrik tidak meramalkan waktu apa pun. Kalau kamu tahu campuran dari programnya, jumlahkan waktunya saja. ¦ **Where it stops:** consistent does not mean right. The geometric mean does not predict any time. If you know the mix of programs, just add their times.
}
# Tembok daya ¦ The power wall
. Kira-kira setiap dua tahun transistornya menjadi lebih kecil. Robert Dennard menunjukkan pada tahun 1974 apa yang terjadi kalau kita juga menurunkan tegangannya. ¦ About every two years transistors became smaller. Robert Dennard showed in 1974 what happens if we lower the voltage as well.
{! **Penskalaan Dennard.** Kita mengalikan semua ukuran dari transistornya dan tegangannya dengan $s<1$. Maka daya per luas tetap sama, sementara clock-nya naik dengan faktor $\frac1s$. Kalau tegangannya tidak ikut turun, daya per luas naik dengan faktor $\frac1{s^2}$. ¦ **Dennard scaling.** We multiply all sizes of the transistor and the voltage by $s<1$. Then the power per area stays the same, while the clock rises by a factor $\frac1s$. If the voltage does not come down, the power per area rises by a factor $\frac1{s^2}$.
. **Asumsi:** dayanya hampir semuanya dari mengisi kapasitansi: $P=CV^2f$ per gerbang. Medan listrik di dalam transistornya boleh tetap sebesar sebelumnya. ¦ **Assumptions:** almost all power is for charging capacitance: $P=CV^2f$ per gate. The electric field inside the transistor may stay as large as before.
. **Langkah 1: kapasitansi.** Itu sebanding dengan luas dibagi tebal: $\frac{s^2}s=s$. ¦ **Step 1: the capacitance.** It is proportional to area over thickness: $\frac{s^2}s=s$.
. **Langkah 2: kecepatan.** Arusnya sebanding dengan $\frac{V^2}{t_{ox}}$, dengan $t_{ox}$ tebal dari isolatornya. Jadi ia berubah dengan $\frac{s^2}s=s$. Tundanya $\frac{CV}I$ berubah dengan $\frac{s\cdot s}s=s$. Jadi $f$ naik menjadi $\frac fs$. ¦ **Step 2: the speed.** The current is proportional to $\frac{V^2}{t_{ox}}$, with $t_{ox}$ the thickness of the insulator. So it changes by $\frac{s^2}s=s$. The delay $\frac{CV}I$ changes by $\frac{s\cdot s}s=s$. So $f$ rises to $\frac fs$.
. **Langkah 3: daya.** Per gerbang ia berubah dengan $s\cdot s^2\cdot\frac1s=s^2$. Banyaknya gerbang per luas naik dengan $\frac1{s^2}$. Hasil kalinya 1. ¦ **Step 3: the power.** Per gate it changes by $s\cdot s^2\cdot\frac1s=s^2$. The number of gates per area rises by $\frac1{s^2}$. The product is 1.
. **Langkah 4: dengan tegangan yang tetap.** Kalau clock-nya tetap naik dengan $\frac1s$, dayanya per luas berubah dengan $s\cdot1\cdot\frac1s\cdot\frac1{s^2}=\frac1{s^2}$. $\blacksquare$ ¦ **Step 4: with a fixed voltage.** If the clock still rises by $\frac1s$, the power per area changes by $s\cdot1\cdot\frac1s\cdot\frac1{s^2}=\frac1{s^2}$. $\blacksquare$
. **Batas berlakunya:** kira-kira pada tahun 2005 tegangannya berhenti turun. Untuk tegangan yang lebih rendah ambang dari transistornya juga harus turun, dan lalu [arus bocornya](#/electronics/lessons/ic-daya) naik secara eksponensial. ¦ **Where it stops:** around 2005 the voltage stopped falling. For a lower voltage the threshold of the transistor must come down too, and then its [leakage current](#/electronics/lessons/ic-daya) rises exponentially.
}
. Program berikut menghitung lima generasi, dan lalu ukuran inti yang terbaik, yang kita bahas setelah ini. ¦ The next program computes five generations, and then the best core size, which we discuss after this.
$ modern/iron.py
> iron
. Kolom yang terakhir dari tabel yang pertama adalah alasannya. Setelah tiga generasi dengan tegangan yang tetap, hanya 12 % dari chip-nya boleh bekerja di clock yang penuh. Sisanya harus gelap, atau semuanya harus lebih pelan. ¦ The last column of the first table is the reason. After three generations with a fixed voltage, only 12 % of the chip may work at full clock. The rest must stay dark, or everything must be slower.
# Satu inti besar atau banyak inti kecil? ¦ One large core or many small ones?
. Transistornya tetap bertambah. Apa yang harus kita lakukan dengannya? Kita bisa membuat satu inti yang lebih besar, atau lebih banyak inti. ¦ The number of transistors kept growing. What should we do with them? We can make one larger core, or more cores.
: Aturan Pollack ¦ Pollack's rule :: Sebuah pengamatan: inti dengan luas $r$ kira-kira $\sqrt r$ kali lebih cepat dari inti dengan luas 1. ¦ An observation: a core of area $r$ is about $\sqrt r$ times faster than a core of area 1.
. Kita punya luas $n$. Bagian $f$ dari pekerjaannya bisa dibagi ke banyak inti. Sisanya, $1-f$, harus dikerjakan oleh satu inti. ¦ We have an area $n$. A share $f$ of the work can be divided over many cores. The rest, $1-f$, must be done by one core.
{! **Ukuran inti yang terbaik.** Kita memakai $\frac nr$ inti dengan luas $r$. Percepatannya paling besar untuk $r^*=n\frac{1-f}f$, dan lalu sama dengan $\frac12\sqrt{\frac n{f(1-f)}}$, selama $1\le r^*\le n$. ¦ **The best core size.** We use $\frac nr$ cores of area $r$. The speed-up is largest for $r^*=n\frac{1-f}f$, and then equals $\frac12\sqrt{\frac n{f(1-f)}}$, as long as $1\le r^*\le n$.
. **Asumsi:** aturan Pollack berlaku, dan bagian yang paralel terbagi rata tanpa biaya. ¦ **Assumptions:** Pollack's rule holds, and the parallel part divides evenly at no cost.
. **Langkah 1: waktunya.** Tulis $u=\sqrt r$, kecepatan dari satu inti. Bagian yang serial memakan $\frac{1-f}u$. Bagian yang paralel dikerjakan oleh $\frac n{u^2}$ inti: ¦ **Step 1: the time.** Write $u=\sqrt r$, the speed of one core. The serial part takes $\frac{1-f}u$. The parallel part is done by $\frac n{u^2}$ cores:
= \frac{1-f}u+\frac f{u\cdot n/u^2}=\frac{1-f}u+\frac{fu}n
. **Langkah 2: minimumnya.** Hasil kali dari kedua sukunya selalu $\frac{f(1-f)}n$. Jadi jumlahnya paling kecil saat keduanya sama besar: $u^2=n\frac{1-f}f$. Jumlah itu $2\sqrt{\frac{f(1-f)}n}$, dan percepatannya kebalikannya. $\blacksquare$ ¦ **Step 2: the minimum.** The product of the two terms is always $\frac{f(1-f)}n$. So their sum is least when they are equal: $u^2=n\frac{1-f}f$. That sum is $2\sqrt{\frac{f(1-f)}n}$, and the speed-up is its reciprocal. $\blacksquare$
}
{= **Periksa tabelnya untuk $n=256$ dan $f=0.9$.** ¦ **Check the table for $n=256$ and for $f=0.9$.**
. **Rumusnya.** $r^*=\frac{256\cdot0.1}{0.9}=28.4$, dan percepatannya $\frac12\sqrt{\frac{256}{0.09}}=26.7$. Programnya hanya mencoba beberapa ukuran, dan menemukan 29.3 dan 26.7. ¦ **The formula.** $r^*=\frac{256\cdot0.1}{0.9}=28.4$, and the speed-up is $\frac12\sqrt{\frac{256}{0.09}}=26.7$. The program tries only certain sizes, and finds 29.3 and 26.7.
. **Bandingkan dengan 256 inti yang kecil.** $\frac1{0.1+0.9/256}=9.7$. ¦ **Compare with 256 small cores.** $\frac1{0.1+0.9/256}=9.7$.
. **Artinya.** Bagian serial yang hanya 10 % itu lebih penting dari 247 inti tambahan. ¦ **What it means.** That serial part of only 10 % is more important than 247 extra cores.
}
& al-inti Percepatan terhadap ukuran inti besar, luas 256. Penggeser: bagian paralel dalam persen. Garis putus-putus: satu inti besar dan sisanya inti kecil. ¦ Speed-up against the size of the large core, area 256. Slider: the parallel share in percent. Dashed: one large core and the rest small ones.
# Ringkasan ¦ Summary
| Hukum ¦ Law | Isinya ¦ What it says |
| Hukum besi ¦ Iron law | $t=N\cdot\text{CPI}\cdot T$ |
| Rata-rata dari perbandingan ¦ Mean of ratios | Geometrik ¦ Geometric |
| Dennard | Daya per luas tetap, kalau $V$ juga turun ¦ Power per area stays, if $V$ falls too |
| Ukuran inti yang terbaik ¦ Best core size | $r^*=n\frac{1-f}f$ |
# Tantangan ¦ Challenges
{ **Satu yang besar dan banyak yang kecil.** Satu inti dengan luas $r$ mengerjakan bagian yang serial. Bersama $n-r$ inti dengan luas 1 ia mengerjakan bagian yang paralel. Tulis percepatannya. Tunjukkan bahwa rancangan ini tidak pernah kalah dari $\frac nr$ inti yang sama besar. ¦ **One large and many small.** One core of area $r$ does the serial part. Together with $n-r$ cores of area 1 it does the parallel part. Write the speed-up. Show that this design never loses to $\frac nr$ equal cores.
. **Langkah 1: percepatannya.** ¦ **Step 1: the speed-up.**
= \frac1{\frac{1-f}{\sqrt r}+\frac f{\sqrt r+n-r}}
. **Langkah 2: bandingkan.** Bagian serialnya sama. Untuk yang paralel lajunya $\sqrt r+n-r$ dan $\frac n{\sqrt r}$. Tulis $n=qr$ dengan $q\ge1$. ¦ **Step 2: compare.** The serial part is the same. For the parallel part the rates are $\sqrt r+n-r$ and $\frac n{\sqrt r}$. Write $n=qr$ with $q\ge1$.
. **Langkah 3: selisihnya** $\sqrt r+r(q-1)-q\sqrt r=(q-1)(r-\sqrt r)\ge0$, karena $r\ge1$. $\blacksquare$ ¦ **Step 3: the difference** is $\sqrt r+r(q-1)-q\sqrt r=(q-1)(r-\sqrt r)\ge0$, because $r\ge1$. $\blacksquare$
. **Artinya.** Karena itu sebuah ponsel punya inti yang besar dan yang kecil. ¦ **What it means.** That is why a phone has big cores and little cores.
}
{ **Hukum Gustafson.** Hukum Amdahl mengatakan: kalau bagian $f$ dari pekerjaannya bisa dibagi, percepatannya tidak pernah lebih dari $\frac1{1-f}$. Di sana ukuran dari soalnya tetap. Sekarang kita melihatnya dari sisi yang lain. Di sebuah mesin dengan $n$ inti sebuah program memakan waktu 1, dan bagian $\sigma$ darinya serial. Berapa kali lebih lama satu inti memerlukannya? Hitung untuk $n=1000$ dan $\sigma=0.05$. Kenapa ini tidak bertentangan dengan batas Amdahl sebesar 20? ¦ **Gustafson's law.** Amdahl's law says: if a share $f$ of the work can be divided, the speed-up never exceeds $\frac1{1-f}$. There the size of the problem is fixed. Now we look at it from the other side. On a machine with $n$ cores a program takes time 1, and a share $\sigma$ of it is serial. How many times longer does one core need? Work it out for $n=1000$ and $\sigma=0.05$. Why does this not contradict Amdahl's limit of 20?
. **Langkah 1: satu inti.** Ia mengerjakan bagian paralelnya untuk semua yang lain: $\sigma+n(1-\sigma)=0.05+950=950.05$. ¦ **Step 1: one core.** It does the parallel part for all others: $\sigma+n(1-\sigma)=0.05+950=950.05$.
. **Langkah 2: Amdahl mengukur di satu inti.** Di sana bagian yang serial $\frac{0.05}{950.05}=5.3\cdot10^{-5}$, jadi batasnya kira-kira 19000. $\blacksquare$ ¦ **Step 2: Amdahl measures on one core.** There the serial share is $\frac{0.05}{950.05}=5.3\cdot10^{-5}$, so the limit is about 19000. $\blacksquare$
. **Artinya.** Kedua angka 5 % itu mengukur hal yang berbeda. Mesin yang besar biasanya dipakai untuk soal yang lebih besar, dan bukan untuk soal yang sama dengan lebih cepat. ¦ **What it means.** The two figures of 5 % measure different things. Large machines are usually used for larger problems, and not for the same problem faster.
}
{ **Silikon yang gelap.** Setelah tiga generasi dengan $s=0.7$ dan tegangan yang tetap, bagian mana dari chip-nya yang boleh bekerja di clock yang penuh? Sebagai gantinya kita juga bisa menyalakan semuanya di clock yang lebih rendah. Misalkan tegangannya lalu boleh turun sebanding dengan $f$. Berapa clock-nya? Yang mana yang mengerjakan lebih banyak? ¦ **Dark silicon.** After three generations of $s=0.7$ at a fixed voltage, what share of the chip may work at full clock? Instead we can also switch everything on at a lower clock. Suppose the voltage may then fall in proportion to $f$. What is that clock? Which one does more work?
. **Langkah 1: sebagian menyala.** $s^6=0.118$, jadi 12 %, seperti di tabelnya. ¦ **Step 1: a part on.** $s^6=0.118$, so 12 %, as in the table.
. **Langkah 2: semuanya menyala.** Dayanya sebanding dengan $V^2f$, jadi dengan $f^3$. Maka $f=0.118^{1/3}=0.49$ dari yang penuh. ¦ **Step 2: everything on.** The power is proportional to $V^2f$, so to $f^3$. Hence $f=0.118^{1/3}=0.49$ of full.
. **Langkah 3: bandingkan.** Pekerjaannya 0.49 lawan 0.12, jadi empat kali lebih banyak. $\blacksquare$ ¦ **Step 3: compare.** The work is 0.49 against 0.12, so four times more. $\blacksquare$
. **Artinya.** Kalau pekerjaannya bisa dibagi, banyak unit yang pelan lebih baik dari sedikit unit yang cepat. ¦ **What it means.** If the work can be divided, many slow units are better than a few fast ones.
}
? Sebuah program punya $2\cdot10^9$ instruksi. Mesinnya punya CPI 0.8 dan 4 GHz. Berapa lama ia berjalan? ¦ A program has $2\cdot10^9$ instructions. The machine has a CPI of 0.8 and 4 GHz. How long does it run?
+ 0.4 detik ¦ 0.4 seconds
- 0.8 detik ¦ 0.8 seconds
- 0.2 detik ¦ 0.2 seconds
- 1.6 detik ¦ 1.6 seconds
^ $\frac{2\cdot0.8}4$. ¦ $\frac{2\cdot0.8}4=0.4$.
? Perbandingan waktu dari dua mesin adalah 4 di satu program dan 0.25 di yang lain. Berapa rata-rata geometriknya? ¦ The ratio of the times of two machines is 4 on one program and 0.25 on another. What is the geometric mean?
+ 1
- 2.125
- 0.47
- 2
^ $\sqrt{4\cdot0.25}$, jadi tidak ada yang lebih cepat. ¦ $\sqrt{4\cdot0.25}$, so neither is faster.
? Kita memakai penskalaan Dennard dengan $s=0.7$, dan tegangannya ikut turun. Dengan faktor berapa daya per gerbang berubah? ¦ We use Dennard scaling with $s=0.7$, and the voltage falls too. By what factor does the power per gate change?
+ 0.49
- 0.7
- 1
- 0.343
^ Faktornya $s^2$. ¦ The factor is $s^2$.
? Kenapa tegangan dari chip berhenti turun kira-kira pada tahun 2005? ¦ Why did the voltage of chips stop falling around 2005?
+ Karena ambang yang lebih rendah menaikkan arus bocor secara eksponensial ¦ Because a lower threshold raises the leakage current exponentially
- Karena gerbangnya menjadi terlalu kecil untuk dicetak ¦ Because gates became too small to print
- Karena clock tidak bisa lebih dari 4 GHz ¦ Because clocks cannot exceed 4 GHz
- Karena memorinya terlalu lambat ¦ Because memory was too slow
^ Di bawah ambang arusnya berubah dengan faktor sepuluh untuk setiap 60 sampai 100 mV. ¦ Below the threshold the current changes by a factor of ten for every 60 to 100 mV.
? Luasnya 100, dan 80 % dari pekerjaannya bisa dibagi. Semua inti sama besar, dan aturan Pollack berlaku. Berapa ukuran inti yang terbaik? ¦ The area is 100, and 80 % of the work can be divided. All cores are equal, and Pollack's rule holds. What is the best core size?
+ 25
- 20
- 80
- 1
^ $100\cdot\frac{0.2}{0.8}$. ¦ $100\cdot\frac{0.2}{0.8}=25$.
? Berapa percepatan di kasus itu? ¦ What is the speed-up in that case?
+ 12.5
- 5
- 25
- 80
^ $\frac12\sqrt{\frac{100}{0.16}}$. ¦ $\frac12\sqrt{\frac{100}{0.16}}=12.5$.
`),

lesson('al-mikro', 'al-eksekusi', 'Mikroprogram ¦ Microprogramming', 'Bab ini menjelaskan cara menulis kendali dari sebuah prosesor sebagai sebuah tabel, dan cara menambahkan sebuah instruksi baru dengan hanya sepuluh baris. ¦ This chapter explains how to write the control of a processor as a table, and how to add a new instruction with only ten lines.', String.raw`
. Prosesor yang pertama tidak punya banyak kawat. Semua bagiannya terhubung ke satu **bus**: seikat kawat yang dibagi, dengan hanya satu yang boleh berbicara sekaligus. Jadi bahkan sebuah ‹add› harus dikerjakan dalam beberapa langkah yang kecil. ¦ Early processors did not have many wires. All of their parts were connected to one **bus**: a shared bundle of wires, on which only one may talk at a time. So even an ‹add› had to be done in several small steps.
. Siapa yang menentukan langkah-langkah itu? Sebuah [mesin keadaan](#/chips/lessons/fsm) yang dibuat dari gerbang bisa melakukannya. Tetapi pada tahun 1951 Maurice Wilkes punya gagasan yang lain: tulis langkah-langkahnya di sebuah tabel. ¦ Who decides those steps? A [state machine](#/chips/lessons/fsm) made of gates can do it. But in 1951 Maurice Wilkes had another idea: write the steps in a table.
: Mikroprogram ¦ Microprogram :: Sebuah tabel di memori. Setiap barisnya berisi sinyal-sinyal untuk satu periode, dan baris mana yang datang berikutnya. ¦ A table in memory. Every line holds the signals for one period, and which line comes next.
# Sebuah prosesor dari 45 baris ¦ A processor in 45 lines
. Prosesor berikut mengerjakan hampir semua instruksi dari RISC-V kecil kita. Register tersembunyinya: ‹MA› berisi alamat untuk memorinya, ‹IR› instruksi yang sedang dikerjakan, dan ‹A› dan ‹B› masukan dari ALU. ¦ The next processor executes almost all instructions of our small RISC-V. Its hidden registers: ‹MA› holds the address for memory, ‹IR› the instruction being executed, and ‹A› and ‹B› the inputs of the ALU.
. Setiap baris di ‹CODE› menjawab empat pertanyaan: siapa yang berbicara di bus-nya, siapa yang mendengarkan, apa yang dikerjakan ALU, dan ke mana kita pergi setelah ini. ¦ Every line in ‹CODE› answers four questions: who talks on the bus, who listens, what the ALU does, and where we go after this.
$ modern/micro.py
. Setelah setiap instruksi program ini membandingkan register dan memorinya dengan [model acuan](#/chips/lessons/ak-satu). ¦ After every instruction this program compares its registers and memory with the [reference model](#/chips/lessons/ak-satu).
{! **Sebuah tabel sekuat gerbang.** Setiap kendali dengan keadaan yang berhingga bisa ditulis sebagai sebuah tabel. Setiap tabel dengan satu register untuk alamatnya adalah sebuah mesin keadaan. ¦ **A table is as powerful as gates.** Every control unit with finitely many states can be written as a table. Every table with one register for its address is a state machine.
. **Asumsi:** sinyalnya dan keadaan yang berikutnya hanya bergantung pada keadaan yang sekarang dan masukannya, misalnya opcode-nya. ¦ **Assumption:** the signals and the next state depend only on the present state and the inputs, such as the opcode.
. **Langkah 1: dari gerbang ke tabel.** Keadaannya punya $s$ bit, masukannya $i$ bit, dan sinyalnya $o$ bit. Ada $2^{s+i}$ kombinasi dari keadaan dan masukan. Simpan untuk masing-masing sinyalnya dan keadaan yang berikutnya di sebuah ROM. ¦ **Step 1: from gates to a table.** The state has $s$ bits, the inputs $i$ bits, and the signals $o$ bits. There are $2^{s+i}$ combinations of state and inputs. Store for each the signals and the next state in a ROM.
. **Langkah 2: jalankan.** Sebuah register menyimpan bagian “berikutnya”. Di setiap periode kedua mesinnya lalu melakukan hal yang sama. ¦ **Step 2: run it.** A register keeps the “next” part. In every period the two machines then do the same.
. **Langkah 3: arah yang lain.** Sebuah ROM adalah sebuah fungsi. Registernya hanya punya $2^s$ isi yang mungkin. Jadi itu sebuah mesin keadaan. $\blacksquare$ ¦ **Step 3: the other direction.** A ROM is a function. The register has only $2^s$ possible contents. So that is a state machine. $\blacksquare$
. **Batas berlakunya:** tabel itu berisi $2^{s+i}(s+o)$ bit, dan setiap bit masukan menggandakannya. Mikroprogram yang sungguhan karena itu tidak menaruh opcode-nya di alamatnya. Ia melompat satu kali menurut opcode-nya (‹go›), dan lalu biasanya pergi ke baris yang tepat di bawahnya. ¦ **Where it stops:** that table has $2^{s+i}(s+o)$ bits, and every input bit doubles it. Real microprograms therefore do not put the opcode into the address. They jump once by opcode (‹go›), and then usually go to the line right below.
}
> micro
. Bagian yang pertama adalah tentang ukuran dari tabelnya. Bagian yang lain menghitung periodenya, untuk sebuah memori yang menjawab dalam 1 dan dalam 10 periode. ¦ The first part is about the size of the table. The other parts count the periods, for a memory that answers in 1 and in 10 periods.
{= **Berapa periode per instruksi?** Hitung baris-barisnya untuk memori dengan 1 periode. Periksa dengan loop yang menyalin 64 kata. ¦ **How many periods per instruction?** Count the lines for a memory of 1 period. Check with the loop that copies 64 words.
. **Setiap instruksi** memerlukan 4 baris untuk diambil. ‹add› dan ‹addi› memerlukan 3 lagi, jadi 7. ‹lw› dan ‹sw› memerlukan 5 lagi, jadi 9. ¦ **Every instruction** needs 4 lines to be fetched. ‹add› and ‹addi› need 3 more, so 7. ‹lw› and ‹sw› need 5 more, so 9.
. **Percabangan** memerlukan $4+2=6$ kalau tidak diambil, dan $4+7=11$ kalau diambil. ¦ **Branches** need $4+2=6$ if not taken, and $4+7=11$ if taken.
. **Loop-nya.** Tiga ‹addi› di awal: 21. Setiap putaran $9+9+21+11=50$. Percabangan yang terakhir tidak diambil, dan menghemat 5. ‹jal› di akhir memerlukan 7. Jumlahnya $21+3200-5+7=3223$, seperti di keluarannya. ¦ **The loop.** Three ‹addi› at the start: 21. Every round $9+9+21+11=50$. The last branch is not taken, and saves 5. The ‹jal› at the end needs 7. The total is $21+3200-5+7=3223$, as in the output.
}
# Sebuah instruksi baru tanpa gerbang baru ¦ A new instruction without new gates
. Di sinilah kekuatan dari sebuah tabel. Instruksi ‹copy› memindahkan $x[rd]$ kata sekaligus, dari alamat di $x[rs1]$ ke alamat di $x[rs2]$. Perangkat kerasnya belum pernah mendengar tentangnya. Kita hanya menambahkan sepuluh baris ke tabelnya. ¦ Here lies the strength of a table. The instruction ‹copy› moves $x[rd]$ words at once, from the address in $x[rs1]$ to the address in $x[rs2]$. The hardware has never heard of it. We only add ten lines to the table.
. Dengan memori 1 periode ia hampir lima kali lebih cepat dari loop-nya, karena ia tidak mengambil enam instruksi untuk setiap kata. ¦ With a memory of 1 period it is almost five times faster than the loop, because it does not fetch six instructions for every word.
{= **Hitung 673 dan 1870 dari tabelnya.** ¦ **Work out 673 and also 1870 from the table.**
. **Dengan 1 periode.** Tiga ‹addi› memakan 21. ‹copy› memakan 4 untuk diambil, $64\cdot10$ untuk kata-katanya, dan 1 untuk uji yang terakhir. ‹jal› memakan 7. Jumlahnya 673. ¦ **With 1 period.** Three ‹addi› take 21. ‹copy› takes 4 to be fetched, $64\cdot10$ for the words, and 1 for the last test. ‹jal› takes 7. The total is 673.
. **Dengan 10 periode** setiap akses memerlukan 9 lagi. Ada 5 pengambilan instruksi dan 128 akses ke datanya: $673+9\cdot133=1870$. ¦ **With 10 periods** every access needs 9 more. There are 5 instruction fetches and 128 accesses to data: $673+9\cdot133=1870$.
}
. Sebuah instruksi yang begitu lama punya sebuah masalah. Apa yang terjadi kalau sebuah interupsi datang di tengahnya? ¦ An instruction that takes this long has a problem. What happens if an interrupt comes in the middle of it?
{! **‹copy› boleh dipotong di tengah.** Sebuah interupsi diterima di awal dari sebuah kata, dan ‹PC› dikembalikan ke alamat dari ‹copy›. Setelah interupsi itu hasil akhirnya tetap sama. ¦ **‹copy› may be cut in the middle.** An interrupt is accepted at the start of a word, and ‹PC› is set back to the address of ‹copy›. After that interrupt the final result is still the same.
. **Asumsi:** handler-nya mengembalikan ketiga registernya, dan tidak menyentuh kedua daerah memorinya. ¦ **Assumption:** the handler restores the three registers, and does not touch the two areas of memory.
. **Langkah 1: sebuah invarian.** Di awal setiap kata $x[rd]$ berisi banyaknya kata yang **tersisa**. $x[rs1]$ dan $x[rs2]$ menunjuk ke kata yang berikutnya. Semua kata yang sebelumnya sudah disalin. ¦ **Step 1: an invariant.** At the start of every word $x[rd]$ holds the number of words **remaining**. $x[rs1]$ and $x[rs2]$ point to the next word. All earlier words have been copied.
. **Langkah 2: mulai lagi.** Jadi semua kemajuannya ada di register yang terlihat. Mengerjakan ‹copy› dari awal dengan ketiga register itu tepat melanjutkan pekerjaannya. $\blacksquare$ ¦ **Step 2: start again.** So all progress is in visible registers. Executing ‹copy› from the start with those three registers just continues the work. $\blacksquare$
. **Artinya.** Kalau kemajuannya ada di sebuah register yang tersembunyi, sebuah [trap yang presisi](#/chips/lessons/ak-trap) tidak mungkin. Instruksi ‹rep movsb› dari x86 bekerja dengan cara yang sama seperti ‹copy›. ¦ **What it means.** If the progress were in a hidden register, a [precise trap](#/chips/lessons/ak-trap) would be impossible. The instruction ‹rep movsb› of x86 works in the same way as ‹copy›.
}
# Tabel yang lebar atau yang sempit ¦ A wide or a narrow table
. Berapa lebar dari setiap baris? Ada tiga cara. ¦ How wide is every line? There are three ways.
* **Satu bit per sinyal.** Di sini 29 bit per baris, yang bisa langsung dipakai. ¦ **One bit per signal.** Here 29 bits per line, which can be used directly.
* **Nomor.** Hanya satu yang boleh berbicara di bus-nya. Jadi nomor dari yang berbicara cukup, dengan sebuah dekoder di belakangnya. Itu memberi 13 bit. ¦ **Numbers.** Only one may talk on the bus. So the number of the talker is enough, with a decoder behind it. This gives 13 bits.
* **Dua tingkat.** Banyak baris isinya sama. Kita menyimpan setiap baris yang **berbeda** satu kali, dan tabel yang utama hanya berisi penunjuk. ¦ **Two levels.** Many lines have the same contents. We store every **different** line once, and the main table holds only pointers.
{! **Kapan dua tingkat menang.** Tabelnya punya $L$ baris dengan $w$ bit, dan $D$ di antaranya berbeda. Tulis $p=\lceil\log_2D\rceil$. Dua tingkat lebih kecil tepat kalau $L(w-p)>Dw$. ¦ **When two levels win.** The table has $L$ lines of $w$ bits, of which $D$ are different. Write $p=\lceil\log_2D\rceil$. Two levels are smaller exactly if $L(w-p)>Dw$.
. **Asumsi:** kita hanya menghitung bit yang disimpan. Semua penunjuknya sama panjang. ¦ **Assumptions:** we count only stored bits. All pointers have the same length.
. **Hitung.** Satu tingkat memerlukan $Lw$ bit. Dua tingkat memerlukan $Lp$ untuk penunjuknya dan $Dw$ untuk baris-barisnya. Kurangkan keduanya. $\blacksquare$ ¦ **Count.** One level needs $Lw$ bits. Two levels need $Lp$ for the pointers and $Dw$ for the lines. Subtract the two. $\blacksquare$
. **Untuk prosesor ini.** $45\cdot(29-5)=1080$ lebih besar dari $27\cdot29=783$. Jadi kita mendapat 1008 bit dan bukan 1305. Harganya: dua ROM dibaca berurutan, jadi periodenya lebih panjang. Motorola 68000 memakai cara ini. ¦ **For this processor.** $45\cdot(29-5)=1080$ is more than $27\cdot29=783$. So we get 1008 bits and not 1305. The price: two ROMs are read one after the other, so the period is longer. The Motorola 68000 used this scheme.
}
& al-nano Besar tabel terhadap banyaknya baris, lebar 29 bit. Penggeser: persen baris yang berbeda. ¦ Table size against the number of lines, 29 bits wide. Slider: percent of lines that differ.
# Di mana mikroprogram sekarang? ¦ Where are microprograms now?
. Untuk instruksi yang biasa pipeline menggantikan mikroprogram. Kalau setiap instruksinya sudah sederhana, sebuah tabel hanya menambah waktu. ¦ For ordinary instructions pipelines replaced microprograms. If every instruction is simple already, a table only adds time.
. Tetapi prosesor x86 masih punya tabel untuk instruksi yang rumit. Dan sebuah tabel bisa ditambal. Sebuah **pembaruan mikrokode** adalah isi baru untuk beberapa barisnya. Dengan itu sebagian bug di prosesor bisa diperbaiki setelah prosesornya terjual. ¦ But x86 processors still have a table for complicated instructions. And a table can be patched. A **microcode update** is new contents for some of its lines. With it some bugs of a processor can be repaired after it has been sold.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Mikroprogram ¦ Microprogram | Kendali sebagai sebuah tabel ¦ Control as a table |
| ROM yang penuh ¦ Full ROM | $2^{s+i}(s+o)$ bit ¦ $2^{s+i}(s+o)$ bits |
| Dua tingkat ¦ Two levels | $Lp+Dw$ bit ¦ $Lp+Dw$ bits |
| Bisa dihentikan ¦ Interruptible | Kalau kemajuannya di register yang terlihat ¦ If progress is in visible registers |
# Tantangan ¦ Challenges
{ **Sebuah batas bawah dari bus-nya.** Mesinnya punya satu bus, dan ALU-nya membaca ‹A› dan ‹B›. Buktikan bahwa ‹add rd, rs1, rs2› memerlukan paling sedikit 3 periode setelah instruksinya diambil. Berapa yang diperlukan dengan tiga bus? ¦ **A lower bound from the bus.** The machine has one bus, and its ALU reads ‹A› and ‹B›. Prove that ‹add rd, rs1, rs2› needs at least 3 periods after the instruction has been fetched. How many are needed with three buses?
. **Langkah 1: tiga nilai.** Kedua masukannya, yang biasanya berbeda, dan hasilnya semuanya harus lewat bus-nya. Satu bus membawa satu nilai per periode. Tabel kita mencapai batas itu. ¦ **Step 1: three values.** The two inputs, which usually differ, and the result must all cross the bus. One bus carries one value per period. Our table reaches this limit.
. **Langkah 2: tiga bus.** Lalu ketiganya bisa lewat di periode yang sama, tanpa ‹A› dan ‹B›. Jadi 1 cukup. Itu jalur data dari pipeline kita. $\blacksquare$ ¦ **Step 2: three buses.** Then all three can pass in the same period, without ‹A› and ‹B›. So 1 is enough. That is the data path of our pipeline. $\blacksquare$
}
{ **Tulis mikrokodenya.** Instruksi ‹lwpost rd, (rs1)+› memuat kata di alamat $x[rs1]$, dan lalu menambah 4 ke $x[rs1]$. Tulis barisnya. Berapa periode yang diperlukannya, dan berapa yang dihemat di loop yang menyalin? Apa yang salah kalau ‹rd› dan ‹rs1› register yang sama? ¦ **Write the microcode.** The instruction ‹lwpost rd, (rs1)+› loads the word at address $x[rs1]$, and then adds 4 to $x[rs1]$. Write its lines. How many periods does it need, and how many does the copying loop save? What goes wrong if ‹rd› and ‹rs1› are the same register?
. **Langkah 1: kelima barisnya.** ¦ **Step 1: its five lines.**
* ‹RS1› ke ‹MA› dan ‹A› ¦ ‹RS1› to ‹MA› and ‹A›
* ‹4› ke ‹B› ¦ ‹4› to ‹B›
* ‹ALU› (+) ke ‹RS1› ¦ ‹ALU› (+) to ‹RS1›
* ‹MEM› ke ‹RD›, dan tunggu memorinya ¦ ‹MEM› to ‹RD›, and wait for memory
* Kembali ke ‹fetch› ¦ Back to ‹fetch›
. **Langkah 2: waktunya.** $4+5=9$ periode, sama dengan ‹lw› yang biasa. Satu ‹addi› hilang dari loop-nya, jadi kita menghemat 7 periode per kata. ¦ **Step 2: the time.** $4+5=9$ periods, the same as an ordinary ‹lw›. One ‹addi› disappears from the loop, so we save 7 periods per word.
. **Langkah 3: register yang sama.** Lalu ada dua penulisan ke satu register, dan urutan dari barisnya yang menentukan. Manual dari ISA harus memilih satu, atau melarangnya. RISC-V tidak punya instruksi ini, juga karena ia memerlukan dua porta untuk menulis. $\blacksquare$ ¦ **Step 3: the same register.** Then there are two writes to one register, and the order of the lines decides. The ISA manual must choose one, or forbid it. RISC-V does not have this instruction, also because it needs two write ports. $\blacksquare$
}
{ **Opcode di dalam alamatnya.** Misalkan ROM-nya langsung dialamati oleh nomor dari langkahnya (3 bit) dan opcode-nya (7 bit), dengan 29 bit per baris. Berapa besarnya? Kenapa ini jauh lebih besar dari 1305 bit? ¦ **The opcode in the address.** Suppose the ROM is addressed directly by the number of the step (3 bits) and the opcode (7 bits), with 29 bits per line. How large is it? Why is this so much larger than 1305 bits?
. **Langkah 1: ukurannya** $2^{10}\cdot29=29696$ bit. ¦ **Step 1: its size** is $2^{10}\cdot29=29696$ bits.
. **Langkah 2: kenapa.** Langkah untuk mengambil sebuah instruksi disalin 128 kali. Selain itu 119 opcode yang tidak dipakai tetap punya barisnya. Sebuah tabel yang bisa melompat menyimpan setiap urutan hanya sekali. $\blacksquare$ ¦ **Step 2: why.** The steps to fetch an instruction are copied 128 times. Besides, 119 unused opcodes still have their lines. A table that can jump stores every sequence only once. $\blacksquare$
}
? Sebuah kendali dengan 5 bit keadaan dan 4 bit masukan ditulis sebagai satu ROM. Berapa baris yang dimilikinya? ¦ A control unit with 5 state bits and 4 input bits is written as one ROM. How many lines does it have?
+ 512
- 32
- 20
- 1024
^ $2^{5+4}$. ¦ $2^{5+4}=512$.
? Berapa periode yang diperlukan sebuah ‹sw› di mesin ini kalau memorinya memerlukan 10 periode? ¦ How many periods does an ‹sw› need on this machine if memory takes 10 periods?
+ 27
- 9
- 18
- 19
^ $9+2\cdot9$, karena ia mengakses memori dua kali: untuk instruksinya dan untuk datanya. ¦ $9+2\cdot9$, because it accesses memory twice: for the instruction and for the data.
? Sebuah tabel punya 1000 baris dengan 80 bit, dan 60 di antaranya berbeda. Berapa bit yang diperlukan dengan dua tingkat? ¦ A table has 1000 lines of 80 bits, and 60 of them are different. How many bits are needed with two levels?
+ 10800
- 80000
- 4800
- 6000
^ $1000\cdot6+60\cdot80$. ¦ $1000\cdot6+60\cdot80=10800$.
? Kenapa ‹copy› menyimpan kemajuannya di ‹rd›, ‹rs1›, dan ‹rs2›? ¦ Why does ‹copy› keep its progress in ‹rd›, ‹rs1› and ‹rs2›?
+ Supaya sebuah interupsi bisa menghentikannya, dan ia bisa dilanjutkan ¦ So that an interrupt can stop it, and it can be continued
- Karena register yang tersembunyi lebih lambat ¦ Because hidden registers are slower
- Supaya tabelnya lebih sempit ¦ So that the table is narrower
- Karena ALU hanya bisa membaca register itu ¦ Because the ALU can read only those registers
^ Keadaan yang terlihat lalu cukup untuk melanjutkan pekerjaannya. ¦ The visible state is then enough to continue the work.
? Kolom “siapa yang berbicara di bus” punya 9 pilihan, termasuk “tidak ada”. Berapa bit yang diperlukan kalau kita memakai nomor? ¦ The field “who talks on the bus” has 9 choices, including “nobody”. How many bits are needed if we use numbers?
+ 4
- 9
- 8
- 3
^ $\lceil\log_29\rceil$. ¦ $\lceil\log_29\rceil=4$.
? Apa itu sebuah pembaruan mikrokode di sebuah prosesor x86? ¦ What is a microcode update on an x86 processor?
+ Isi baru untuk beberapa baris dari tabel kendalinya ¦ New contents for some lines of its control table
- Gerbang yang baru di chip-nya ¦ New gates on the chip
- Sebuah versi baru dari sistem operasinya ¦ A new version of the operating system
- Sebuah clock yang lebih cepat ¦ A faster clock
^ Karena itu sebagian bug bisa diperbaiki setelah prosesornya terjual. ¦ That is why some bugs can be repaired after the processor has been sold.
`),

lesson('al-tabel', 'al-eksekusi', 'Stall yang tidak bisa dihindari ¦ Stalls that cannot be avoided', 'Bab ini menghitung kapan bypass tidak menolong, dan seberapa sering sebuah unit yang dipakai lebih dari sekali per operasi bisa menerima pekerjaan yang baru. ¦ This chapter works out when bypassing cannot help, and how often a unit that is used more than once per operation can accept new work.', String.raw`
. [Bypass](#/chips/lessons/ak-bypass) menghapus kebanyakan waktu menunggu dari sebuah pipeline. Periode di mana sebuah instruksi harus menunggu disebut **stall**. Dua jenis stall tetap tersisa: sebuah nilai yang memang belum ada, dan sebuah unit yang memang sedang dipakai. Untuk keduanya ada batas yang tepat. ¦ [Bypassing](#/chips/lessons/ak-bypass) removes most of the waiting in a pipeline. Periods in which an instruction must wait are called **stalls**. Two kinds of stall remain: a value that really does not exist yet, and a unit that really is in use. For both there are exact limits.
# Nilai yang belum ada ¦ A value that does not exist yet
{! **Waktu tunggu yang paling sedikit.** Sebuah hasil selesai di akhir dari tahap ke-$p$. Pemakainya datang $k$ instruksi kemudian, dan memerlukannya di awal dari tahap ke-$q$. Sebuah pipeline dengan satu instruksi per periode harus menunggu paling sedikit $\max(0,\,p+1-q-k)$ periode. Dengan bypass yang lengkap itu cukup. ¦ **The least waiting time.** A result is finished at the end of stage $p$. Its user comes $k$ instructions later, and needs it at the start of stage $q$. A pipeline with one instruction per period must wait at least $\max(0,\,p+1-q-k)$ periods. With complete bypassing that is enough.
. **Asumsi:** urutan dari instruksinya tetap, dan nilainya tidak ditebak. ¦ **Assumptions:** the order of the instructions is fixed, and the value is not guessed.
. **Langkah 1: kapan nilainya ada.** Pembuatnya masuk ke tahap 1 di periode $t$. Tahap ke-$p$ lalu berjalan di periode $t+p-1$. Jadi nilainya ada mulai periode $t+p$. ¦ **Step 1: when the value exists.** Its producer enters stage 1 in period $t$. Stage $p$ then runs in period $t+p-1$. So the value exists from period $t+p$ on.
. **Langkah 2: kapan ia diperlukan.** Pemakainya masuk di periode $t+k+w$, dengan $w$ waktu tunggunya. Ia mencapai tahap ke-$q$ di $t+k+w+q-1$. ¦ **Step 2: when it is needed.** The user enters in period $t+k+w$, with $w$ its waiting time. It reaches stage $q$ in $t+k+w+q-1$.
. **Langkah 3: bandingkan.** ¦ **Step 3: compare.**
= t+k+w+q-1\ge t+p\quad\Longrightarrow\quad w\ge p+1-q-k
. **Langkah 4: itu cukup.** Dengan $w$ sebesar itu nilainya ada di salah satu register dari pipeline-nya. Sebuah bypass mengambilnya dari sana. $\blacksquare$ ¦ **Step 4: that is enough.** With $w$ this large the value is in one of the pipeline registers. A bypass takes it from there. $\blacksquare$
}
{= **Dua pipeline.** Di pipeline dengan 5 tahap sebuah ‹lw› selesai di akhir tahap 4, dan ALU mulai di tahap 3. Di sebuah pipeline dengan 9 tahap itu 7 dan 4. Berapa lama instruksi yang tepat berikutnya menunggu? Berapa lama yang setelah itu? ¦ **Two pipelines.** In a pipeline of 5 stages an ‹lw› finishes at the end of stage 4, and the ALU starts in stage 3. In a pipeline of 9 stages these are 7 and 4. How long does the very next instruction wait? How long the one after that?
. **Lima tahap.** $4+1-3-1=1$ periode, dan lalu 0. ¦ **Five stages.** $4+1-3-1=1$ period, and then 0.
. **Sembilan tahap.** $7+1-4-1=3$ periode, dan lalu 2. ¦ **Nine stages.** $7+1-4-1=3$ periods, and then 2.
. **Artinya.** Hanya ada tiga cara untuk mengurangi ini: mengubah urutannya, oleh kompiler atau oleh [perangkat kerasnya](#/chips/lessons/al-acak); memendekkan jalurnya; atau menebak nilainya. ¦ **What it means.** There are only three ways to reduce this: change the order, by the compiler or by the [hardware](#/chips/lessons/al-acak); shorten the path; or guess the value.
}
# Unit yang dipakai lebih dari sekali ¦ A unit used more than once
. Sebuah perkalian dari dua bilangan dengan koma mungkin memakai sebuah penjumlah dua kali: di periode 2 dan sekali lagi di periode 6. Kalau perkalian yang berikutnya mulai 4 periode kemudian, keduanya memerlukan penjumlah itu bersamaan. ¦ A multiplication of two floating-point numbers may use an adder twice: in period 2 and once more in period 6. If the next multiplication starts 4 periods later, both need that adder at once.
: Tabel reservasi ¦ Reservation table :: Sebuah tabel yang mencatat unit mana yang dipakai oleh satu operasi di periode mana. ¦ A table that records which unit is used by one operation in which period.
: Jarak yang terlarang ¦ Forbidden distance :: Sebuah jarak $d$ di antara awal dari dua operasi yang menyebabkan tabrakan. Itu terjadi kalau suatu unit dipakai di dua periode yang berbeda $d$. Kumpulan dari semua jarak itu kita sebut $F$. ¦ A distance $d$ between the starts of two operations that causes a collision. That happens if some unit is used in two periods that differ by $d$. We call the set of all those distances $F$.
@ al-reservasi Tabel reservasi dengan empat unit. Jarak yang dilarang: 2 (unit B) dan 5 (unit A). ¦ A reservation table with four units. Forbidden distances: 2 (unit B) and 5 (unit A).
. Kendalinya tidak memerlukan lebih dari $F$. Ia menyimpan sebuah register geser. Bit ke-$d$ mengatakan apakah mulai dalam $d$ periode dilarang. Setiap periode ia menggeser satu tempat. Saat sebuah operasi yang baru mulai, ia menambahkan jarak dari $F$. ¦ The control needs no more than $F$. It keeps a shift register. Bit $d$ says whether starting in $d$ periods is forbidden. Every period it shifts by one place. When a new operation starts, it adds the distances of $F$.
. Seberapa sering kita bisa memulai sebuah operasi? Strategi yang jelas adalah **serakah**: mulai secepat mungkin. Program berikut membandingkannya dengan strategi yang terbaik, dengan mencoba semua putaran yang mungkin. ¦ How often can we start an operation? The obvious strategy is **greedy**: start as soon as possible. The next program compares this with the best strategy, by trying all possible cycles.
$ modern/collide.py
> collide
{! **Sebuah batas bawah dan sebuah batas atas.** Unit yang paling sibuk dipakai $m$ kali per operasi. Rata-rata jarak di antara dua awal tidak bisa kurang dari $m$. Strategi yang serakah tidak pernah lebih dari $|F|+1$, dengan $|F|$ banyaknya jarak yang terlarang. ¦ **A lower and an upper bound.** The busiest unit is used $m$ times per operation. The mean distance between two starts cannot be below $m$. The greedy strategy never exceeds $|F|+1$, with $|F|$ the number of forbidden distances.
. **Asumsi:** semua operasi memakai tabel yang sama. ¦ **Assumption:** all operations use the same table.
. **Langkah 1: batas bawah.** Dalam $T$ periode unit itu melayani paling banyak $\frac Tm$ operasi. ¦ **Step 1: the lower bound.** In $T$ periods that unit serves at most $\frac Tm$ operations.
. **Langkah 2: satu langkah dari yang serakah.** Sebut $C$ kumpulan dari jarak yang terlarang sekarang. Operasi berikutnya mulai $d$ periode lagi, secepat mungkin. Jadi $1,\dots,d-1$ semuanya ada di $C$. ¦ **Step 2: one step of the greedy one.** Call $C$ the set of distances forbidden now. The next operation starts $d$ periods later, as early as possible. So $1,\dots,d-1$ are all in $C$.
. **Langkah 3: kumpulan yang baru.** Jarak yang lama sampai $d$ hilang, dan $F$ ditambahkan. Di antara yang hilang ada paling sedikit $d-1$ anggota dari $C$. Jadi ¦ **Step 3: the new set.** The old distances up to $d$ disappear, and $F$ is added. Among those that disappear are at least $d-1$ members of $C$. So
= |C'|\le|C|-(d-1)+|F|
. **Langkah 4: satu putaran penuh.** Jumlahkan melalui $n$ langkah yang kembali ke kumpulan yang sama. Maka $\sum(d-1)\le n|F|$, jadi rata-rata dari $d$ paling banyak $|F|+1$. $\blacksquare$ ¦ **Step 4: a full cycle.** Add up over $n$ steps that return to the same set. Then $\sum(d-1)\le n|F|$, so the mean of $d$ is at most $|F|+1$. $\blacksquare$
}
{= **Ikuti yang serakah untuk baris “textbook”.** $F=\{2,5\}$, dan unit A dan B masing-masing dipakai dua kali. ¦ **Follow the greedy strategy for the row “textbook”.** $F=\{2,5\}$, and units A and B are each used twice.
. **Dari $\{2,5\}$** jarak 1 boleh. Sisanya menjadi $\{1,4\}$, dan bersama $F$ itu $\{1,2,4,5\}$. ¦ **From $\{2,5\}$** distance 1 is allowed. What remains becomes $\{1,4\}$, and with $F$ that is $\{1,2,4,5\}$.
. **Dari sana** jarak yang pertama yang boleh 3. Kita mendapat $\{1,2\}\cup\{2,5\}=\{1,2,5\}$. ¦ **From there** the first allowed distance is 3. We get $\{1,2\}\cup\{2,5\}=\{1,2,5\}$.
. **Sekali lagi 3**, dan kita kembali ke $\{2,5\}$. Putarannya 1, 3, 3, dengan rata-rata $\frac73=2.33$. Itu di antara 2 dan 3, seperti yang dijanjikan. ¦ **Once more 3**, and we are back at $\{2,5\}$. The cycle is 1, 3, 3, with a mean of $\frac73=2.33$. That is between 2 and 3, as promised.
}
. Baris “greed fails” menunjukkan bahwa yang serakah bisa kalah. Selalu menunggu 3 periode memberi rata-rata 3. Mengambil kesempatan yang pertama memberi 3.67. ¦ The row “greed fails” shows that the greedy strategy can lose. Always waiting 3 periods gives a mean of 3. Taking the first chance gives 3.67.
{! **Sedikit lebih lama, tetapi lebih sering.** Kalau kita boleh menunda sebagian langkah dari sebuah operasi, setiap tabel bisa mulai tepat setiap $m$ periode. ¦ **A little longer, but more often.** If we may delay some steps of an operation, every table can start exactly every $m$ periods.
. **Asumsi:** sebuah operasi boleh menunggu di register tambahan di antara langkah-langkahnya. ¦ **Assumption:** an operation may wait in extra registers between its steps.
. **Langkah 1: hitung modulo $m$.** Operasi mulai di kelipatan dari $m$. Dua di antaranya bertabrakan di sebuah unit tepat kalau unit itu dipakai di dua periode dengan sisa yang sama setelah dibagi $m$. ¦ **Step 1: count modulo $m$.** Operations start at multiples of $m$. Two of them collide in a unit exactly if that unit is used in two periods with the same remainder on division by $m$.
. **Langkah 2: tempatkan langkahnya satu per satu.** Tunda setiap langkah sampai sisanya belum dipakai di unit itu. Setiap unit dipakai paling banyak $m$ kali. Jadi paling banyak $m-1$ sisa sudah dipakai, dan ada satu yang bebas dalam $m-1$ penundaan. $\blacksquare$ ¦ **Step 2: place the steps one by one.** Delay every step until its remainder is not yet used in that unit. Every unit is used at most $m$ times. So at most $m-1$ remainders are taken, and one is free within $m-1$ delays. $\blacksquare$
. **Artinya.** Kolom yang terakhir dari tabelnya menunjukkan bahwa 1 atau 2 periode biasanya cukup. Gagasan yang sama muncul lagi di [penjadwalan modulo](#/chips/lessons/al-vliw). ¦ **What it means.** The last column of the table shows that 1 or 2 periods are usually enough. The same idea returns in [modulo scheduling](#/chips/lessons/al-vliw).
}
# Sebuah pembagi tanpa pipeline ¦ A divider without a pipeline
. Pembagian begitu jarang, sehingga pembaginya sering tidak punya pipeline. Ia sibuk selama $b$ periode, dan pembagian yang berikutnya harus menunggu. Berapa harganya? ¦ Divisions are so rare that the divider often has no pipeline. It is busy for $b$ periods, and the next division must wait. What does that cost?
{! **Sebuah unit yang sibuk selama $b$ periode.** Setiap instruksi memakai unit itu dengan peluang $x$, saling bebas. Maka $\text{CPI}=bx+(1-x)^b$. ¦ **A unit that is busy for $b$ periods.** Every instruction uses the unit with probability $x$, independently. Then $\text{CPI}=bx+(1-x)^b$.
. **Asumsi:** instruksi dikeluarkan berurutan, satu per periode, dan tidak ada alasan lain untuk menunggu. ¦ **Assumptions:** instructions issue in order, one per period, and there is no other reason to wait.
. **Langkah 1: jarak di antara dua pemakaian.** Pemakaian yang berikutnya datang $G$ instruksi kemudian, dengan $P(G=g)=x(1-x)^{g-1}$. Itu [distribusi geometrik](#/math/lessons/pr-diskrit), dengan rata-rata $\frac1x$. ¦ **Step 1: the distance between two uses.** The next use comes $G$ instructions later, with $P(G=g)=x(1-x)^{g-1}$. That is the [geometric distribution](#/math/lessons/pr-diskrit), with mean $\frac1x$.
. **Langkah 2: waktunya.** Pemakaian itu mulai $\max(b,G)$ periode setelah yang sekarang. Selama itu rata-rata $\frac1x$ instruksi lewat. Jadi CPI-nya $x\,E[\max(b,G)]$. ¦ **Step 2: the time.** That use starts $\max(b,G)$ periods after the present one. During this time $\frac1x$ instructions pass on average. So the CPI is $x\,E[\max(b,G)]$.
. **Langkah 3: hitung rata-ratanya.** $\max(b,G)=b+(G-b)$ kalau $G>b$, dan $b$ kalau tidak. $G>b$ punya peluang $(1-x)^b$. Karena distribusi ini tidak punya ingatan, sisanya $G-b$ lalu lagi-lagi punya rata-rata $\frac1x$. Jadi $E[\max(b,G)]=b+\frac{(1-x)^b}x$. ¦ **Step 3: work out the mean.** $\max(b,G)=b+(G-b)$ if $G>b$, and $b$ otherwise. $G>b$ has probability $(1-x)^b$. Because this distribution has no memory, the rest $G-b$ then again has mean $\frac1x$. So $E[\max(b,G)]=b+\frac{(1-x)^b}x$.
. **Langkah 4: kalikan dengan $x$.** $\blacksquare$ ¦ **Step 4: multiply by the factor $x$.** $\blacksquare$
}
& al-sibuk CPI terhadap bagian instruksi yang memakai unit tanpa pipeline. Penggeser: clock per pemakaian. Garis putus-putus: batas bawah $\max(1,bx)$. ¦ CPI against the share of instructions that use a unit without a pipeline. Slider: clocks per use. Dashed: the lower bound $\max(1,bx)$.
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumusnya ¦ Its formula |
| Waktu tunggu yang paling sedikit ¦ Least waiting time | $\max(0,\,p+1-q-k)$ |
| Jarak rata-rata di antara dua awal ¦ Mean distance between starts | Paling sedikit $m$; serakah paling banyak $\lvert F\rvert+1$ ¦ At least $m$; greedy at most $\lvert F\rvert+1$ |
| Dengan penundaan ¦ With delays | Tepat $m$ ¦ Exactly $m$ |
| Unit yang sibuk ¦ Busy unit | $\text{CPI}=bx+(1-x)^b$ |
# Tantangan ¦ Challenges
{ **Satu porta untuk memorinya.** Instruksi dan data berbagi satu memori, yang melayani satu akses per periode. Ada 25 % load dan 10 % store. Berapa CPI-nya? Tulis tabel reservasi dari sebuah load. Tunjukkan kenapa sebuah cache yang terpisah untuk instruksi menghapus masalahnya. ¦ **One port to memory.** Instructions and data share one memory, which serves one access per period. There are 25 % loads and 10 % stores. What is the CPI? Write the reservation table of a load. Show why a separate cache for instructions removes the problem.
. **Langkah 1: CPI-nya.** Memorinya harus melayani $1+0.35=1.35$ akses per instruksi. Jadi CPI-nya 1.35, dan lebih baik tidak bisa. ¦ **Step 1: the CPI.** Memory must serve $1+0.35=1.35$ accesses per instruction. So the CPI is 1.35, and better is impossible.
. **Langkah 2: tabelnya.** Sebuah load memakai memori di periode 0, untuk instruksinya, dan di periode 3, untuk datanya. Jadi jarak 3 terlarang. ¦ **Step 2: the table.** A load uses memory in period 0, for its instruction, and in period 3, for its data. So distance 3 is forbidden.
. **Langkah 3: dua memori.** Setiap barisnya lalu hanya punya satu tanda, dan $F$ kosong. $\blacksquare$ ¦ **Step 3: two memories.** Every row then has only one mark, and $F$ is empty. $\blacksquare$
}
{ **Kapan yang serakah kalah.** Satu unit dipakai di periode 0, 2, dan 7, jadi $F=\{2,5,7\}$. Tunjukkan bahwa selalu menunggu 3 periode boleh. Tunjukkan bahwa rata-rata di bawah 3 tidak mungkin. Kenapa strategi yang serakah tidak menemukan ini? ¦ **When greed loses.** One unit is used in periods 0, 2 and 7, so $F=\{2,5,7\}$. Show that always waiting 3 periods is allowed. Show that a mean below 3 is impossible. Why does the greedy strategy not find this?
. **Langkah 1: boleh.** Jarak di antara setiap dua awal lalu kelipatan dari 3, dan tidak ada yang ada di $F$. ¦ **Step 1: allowed.** The distances between any two starts are then multiples of 3, and none of them is in $F$.
. **Langkah 2: yang terbaik.** Unit itu dipakai tiga kali per operasi, jadi batas bawahnya 3. ¦ **Step 2: the best.** That unit is used three times per operation, so the lower bound is 3.
. **Langkah 3: yang serakah** mulai dengan jarak 1, karena itu boleh. Dengan itu ia mengisi sisa yang salah modulo 3, dan operasi yang berikutnya harus membayarnya: 1, 3, 6, 3, 1, 8. $\blacksquare$ ¦ **Step 3: the greedy one** starts with distance 1, because that is allowed. With this it fills the wrong remainders modulo 3, and later operations must pay for it: 1, 3, 6, 3, 1, 8. $\blacksquare$
}
{ **Apakah pembagi yang lebih baik layak?** 4 % dari instruksinya adalah pembagian, dan masing-masing menahan unitnya selama 20 periode. Hitung CPI-nya. Lalu unitnya dibagi menjadi dua tahap, sehingga ia hanya tertahan selama 10 periode. Berapa persen lebih cepat prosesornya? ¦ **Is a better divider worth it?** 4 % of the instructions are divisions, and each holds its unit for 20 periods. Work out the CPI. Then the unit is divided into two stages, so that it is held for only 10 periods. By how many percent is the processor faster?
. **Dengan 20 periode.** $0.8+0.96^{20}=0.8+0.4420=1.2420$. ¦ **With 20 periods.** $0.8+0.96^{20}=0.8+0.4420=1.2420$.
. **Dengan 10 periode.** $0.4+0.96^{10}=0.4+0.6648=1.0648$, jadi 16.6 % lebih cepat. $\blacksquare$ ¦ **With 10 periods.** $0.4+0.96^{10}=0.4+0.6648=1.0648$, so 16.6 % faster. $\blacksquare$
. **Artinya.** Rata-rata unitnya cukup cepat di kedua kasus, karena $bx<1$. Yang mahal adalah pembagian yang datang berdekatan. ¦ **What it means.** On average the unit is fast enough in both cases, because $bx<1$. What costs is divisions that arrive close together.
}
? Sebuah hasil selesai di akhir tahap 6. Instruksi yang tepat berikutnya memerlukannya di awal tahap 4. Berapa periode ia harus menunggu? ¦ A result is finished at the end of stage 6. The very next instruction needs it at the start of stage 4. How many periods must it wait?
+ 2
- 1
- 3
- 0
^ $6+1-4-1$. ¦ $6+1-4-1=2$.
? Sebuah unit dipakai di periode 0, 3, dan 4. Jarak mana yang terlarang? ¦ A unit is used in periods 0, 3 and 4. Which distances are forbidden?
+ 1, 3, dan 4 ¦ 1, 3 and 4
- 0, 3, dan 4 ¦ 0, 3 and 4
- 3 dan 4 ¦ 3 and 4
- 1 dan 3 ¦ 1 and 3
^ Itu semua selisih yang positif di antara periode-periode itu. ¦ Those are all positive differences between these periods.
? Unit yang paling sibuk dipakai 4 kali per operasi. Berapa operasi yang bisa mulai paling banyak dalam 100 periode? ¦ The busiest unit is used 4 times per operation. How many operations can start at most in 100 periods?
+ 25
- 100
- 4
- 50
^ Jarak rata-ratanya paling sedikit 4. ¦ The mean distance is at least 4.
? $F$ punya 3 anggota. Berapa jarak rata-rata yang paling besar yang dijamin oleh strategi yang serakah? ¦ $F$ has 3 members. What is the largest mean distance that the greedy strategy guarantees?
+ 4
- 3
- 6
- 8
^ $|F|+1$. ¦ $|F|+1=4$.
? 10 % dari instruksinya menahan sebuah unit selama 2 periode. Berapa CPI-nya? ¦ 10 % of the instructions hold a unit for 2 periods. What is the CPI?
+ 1.01
- 1.1
- 1.2
- 1.0
^ $0.2+0.81$. Hanya dua pemakaian yang tepat berurutan yang bertabrakan. ¦ $0.2+0.81$. Only two uses right after each other collide.
? Kenapa menunda satu langkah di dalam sebuah operasi bisa membuat lebih banyak operasi selesai per detik? ¦ Why can delaying one step inside an operation let more operations finish per second?
+ Karena pemakaian dari unitnya lalu punya sisa yang berbeda modulo periodenya ¦ Because the uses of the unit then have different remainders modulo the period
- Karena operasinya menjadi lebih pendek ¦ Because the operation becomes shorter
- Karena unitnya dipakai lebih sedikit ¦ Because the unit is used less often
- Karena clock-nya menjadi lebih cepat ¦ Because the clock becomes faster
^ Setiap operasi menjadi lebih lama, tetapi mereka bisa mulai lebih sering. ¦ Every operation takes longer, but they can start more often.
`),

lesson('al-acak', 'al-eksekusi', 'Eksekusi tak berurutan ¦ Out-of-order execution', 'Bab ini menjelaskan cara sebuah prosesor mengerjakan instruksi segera setelah datanya siap, kenapa nama dari register bisa membuatnya menunggu tanpa alasan, dan batas dari semua ini. ¦ This chapter explains how a processor executes instructions as soon as their data are ready, why register names can make it wait for no reason, and the limit of all this.', String.raw`
. Sebuah ‹lw› meleset di [cache](#/chips/lessons/ak-cache), dan memerlukan 100 periode. Sepuluh instruksi di belakangnya tidak memakai hasilnya. Kenapa mereka harus menunggu? ¦ An ‹lw› misses in the [cache](#/chips/lessons/ak-cache), and needs 100 periods. Ten instructions behind it do not use its result. Why should they wait?
: Eksekusi tak berurutan ¦ Out-of-order execution :: Setiap instruksi mulai begitu masukannya siap dan ada sebuah unit yang bebas, tidak peduli apakah yang di depannya sudah mulai. ¦ Every instruction starts as soon as its inputs are ready and a unit is free, whether or not those before it have started.
. Hampir setiap prosesor di komputer dan ponsel bekerja seperti ini. Tetapi hasilnya harus tetap sama seperti satu instruksi demi satu. Jadi kita mulai dengan apa yang benar-benar harus menunggu. ¦ Almost every processor in computers and phones works this way. But the result must still be the same as one instruction at a time. So we start with what really has to wait.
# Tiga jenis ketergantungan ¦ Three kinds of dependence
| Nama ¦ Name | Contohnya ¦ An example | Kenapa menunggu ¦ Why wait |
| Baca setelah tulis ¦ Read after write | ‹mul x3, x1, x2› lalu ‹add x4, x3, x5› ¦ ‹mul x3, x1, x2› then ‹add x4, x3, x5› | Nilainya belum ada ¦ The value does not exist yet |
| Tulis setelah baca ¦ Write after read | ‹mul x3, x1, x2› lalu ‹add x1, x4, x5› ¦ ‹mul x3, x1, x2› then ‹add x1, x4, x5› | Yang pertama mungkin belum membaca ‹x1› ¦ The first may not have read ‹x1› yet |
| Tulis setelah tulis ¦ Write after write | ‹mul x3, x1, x2› lalu ‹add x3, x4, x5› ¦ ‹mul x3, x1, x2› then ‹add x3, x4, x5› | Nilai yang terakhir harus yang kedua ¦ The last value must be the second |
. Hanya yang pertama yang sungguhan. Yang kedua dan ketiga hanya tentang **nama**. Dua nilai yang tidak berhubungan kebetulan disimpan di register yang sama. Kalau yang kedua memakai register lain, tidak ada yang harus menunggu. ¦ Only the first is real. The second and third are only about **names**. Two unrelated values happen to be kept in the same register. If the second used another register, nobody would have to wait.
. Program berikut membandingkan tiga mesin dengan sebuah contoh yang terkenal, dengan bilangan yang memakai koma di register ‹f0› sampai ‹f10›. “In order” memulai instruksinya berurutan. “Scoreboard” boleh mengubah urutannya, tetapi menghormati nama-namanya. “Renamed” hanya menunggu untuk nilainya. ¦ The next program compares three machines on a famous example, with floating-point numbers in registers ‹f0› to ‹f10›. “In order” starts its instructions in order. “Scoreboard” may change the order, but respects the names. “Renamed” waits only for values.
$ modern/tomasulo.py
> tomasulo
{= **Ikuti kolom yang terakhir.** Kenapa ‹add f6› bisa selesai di periode 8, sedangkan ‹div› yang membaca ‹f6› baru mulai di periode 15? ¦ **Follow the last column.** Why can ‹add f6› finish in period 8, although the ‹div› that reads ‹f6› only starts in period 15?
. **‹mul› dan ‹sub›** menunggu ‹f2›, yang selesai di 4. Keduanya mulai di 5. ‹mul› selesai di 14, jadi ‹div› mulai di 15. ‹sub› selesai di 6, jadi ‹add› mulai di 7. ¦ **‹mul› and ‹sub›** wait for ‹f2›, which is finished in 4. Both start in 5. ‹mul› finishes in 14, so ‹div› starts in 15. ‹sub› finishes in 6, so ‹add› starts in 7.
. **Dua nilai yang berbeda.** ‹div› memerlukan ‹f6› yang **lama**, dari ‹ld› yang pertama. Dengan nama yang baru yang lama dan yang baru ada di tempat yang berbeda. ¦ **Two different values.** ‹div› needs the **old** ‹f6›, from the first ‹ld›. With new names the old and the new one are in different places.
. **Tanpa nama yang baru** ‹add› harus menunggu sampai ‹div› membaca ‹f6›. Jadi ia baru mulai di 16. ¦ **Without new names** ‹add› must wait until ‹div› has read ‹f6›. So it starts only in 16.
}
# Penamaan ulang ¦ Renaming
: Register arsitektur dan register fisik ¦ Architectural and physical registers :: Register **arsitektur** adalah nama di dalam program, seperti ‹x5›. Register **fisik** adalah tempat yang sebenarnya di dalam chip. Ada lebih banyak yang fisik. ¦ **Architectural** registers are the names in the program, such as ‹x5›. **Physical** registers are the real places in the chip. There are more physical ones.
: Penamaan ulang ¦ Renaming :: Setiap hasil mendapat sebuah register fisik yang baru. Sebuah **tabel peta** mengatakan di register fisik mana nilai yang terbaru dari setiap nama berada. ¦ Every result gets a new physical register. A **map table** says in which physical register the newest value of every name is.
. Untuk setiap instruksi, **dalam urutan dari programnya**, prosesornya mencari sumbernya di tabel itu. Ia lalu mengambil sebuah register fisik yang bebas untuk hasilnya, dan mengubah tabelnya. ¦ For every instruction, **in program order**, the processor looks up its sources in that table. Then it takes a free physical register for its result, and changes the table.
. Setelah itu instruksinya menunggu di sebuah **jendela**. Yang masukannya siap boleh mulai. Di akhirnya instruksi **dikeluarkan** (commit) dalam urutan dari programnya, supaya sebuah [trap](#/chips/lessons/ak-trap) tetap presisi. ¦ After that the instruction waits in a **window**. Those with ready inputs may start. At the end instructions **retire** (commit) in program order, so that a [trap](#/chips/lessons/ak-trap) stays precise.
@ al-mesin Prosesor tak berurutan: masuk berurutan, jalan sesukanya, keluar berurutan. ¦ An out-of-order processor: in order at the front, any order in the middle, in order at the end.
{! **Nama tidak lagi penting.** Setelah penamaan ulang setiap instruksi membaca nilai yang sama seperti saat instruksinya dikerjakan satu demi satu. Urutan di mana mereka berjalan tidak penting, asalkan masing-masing baru mulai setelah sumbernya selesai. ¦ **Names no longer matter.** After renaming every instruction reads the same values as when instructions are executed one by one. The order in which they run does not matter, as long as each starts only after its sources are finished.
. **Asumsi:** sebuah register fisik tidak dipakai lagi selama masih ada yang mungkin membacanya. Memori kita tunda sampai [bab berikutnya](#/chips/lessons/al-spekulasi). ¦ **Assumptions:** a physical register is not reused while someone may still read it. We leave memory to the [next chapter](#/chips/lessons/al-spekulasi).
. **Langkah 1: ditulis satu kali.** Selama hidupnya setiap register fisik ditulis tepat sekali. Jadi tidak penting kapan ia dibaca setelah itu. ¦ **Step 1: written once.** During its life every physical register is written exactly once. So it does not matter when it is read after that.
. **Langkah 2: induksi dalam urutan dari programnya.** Misalkan semua instruksi sebelum yang ke-$i$ menghitung nilai yang benar. Saat $i$ dinamai, tabel petanya menunjuk ke penulis terakhir sebelum $i$ untuk setiap sumbernya, karena penamaannya berurutan. ¦ **Step 2: induction in program order.** Suppose all instructions before the $i$-th compute the right values. When $i$ is renamed, the map table points to the last writer before $i$ for every source, because renaming is done in order.
. **Langkah 3: simpulkan.** Jadi $i$ membaca nilai yang benar, dan menghitung hasil yang benar. $\blacksquare$ ¦ **Step 3: conclude.** So $i$ reads the right values, and computes the right result. $\blacksquare$
}
. Robert Tomasulo melakukan ini di IBM 360/91 pada tahun 1967, dengan cara yang sedikit berbeda. Setiap unit punya tempat untuk instruksi yang menunggu. Nama dari tempat itu menjadi nama dari hasilnya. Hasilnya disiarkan bersama namanya, dan semua yang menunggu nama itu mengambilnya. ¦ Robert Tomasulo did this in the IBM 360/91 in 1967, in a slightly different way. Every unit has places for waiting instructions. The name of the place becomes the name of the result. The result is broadcast together with its name, and all that wait for that name take it.
# Batas dari datanya ¦ The limit from the data
. Seberapa cepat ini bisa menjadi, kalau kita punya banyak unit? Kita membayangkan bahwa semua ketergantungannya sudah diketahui. ¦ How fast can this become, if we have many units? We imagine that all dependences are known.
{! **Batas dari Graham.** Ada $W$ operasi, masing-masing satu periode. Rantai terpanjang di mana setiap operasi memerlukan yang sebelumnya punya $L$ anggota. Ada $m$ unit yang bisa mengerjakan apa saja. Setiap jadwal memerlukan paling sedikit $\max\left(\frac Wm,L\right)$ periode. Sebuah jadwal yang tidak pernah membiarkan sebuah unit menganggur selama ada yang siap memerlukan paling banyak $\frac Wm+\left(1-\frac1m\right)L$. ¦ **Graham's bound.** There are $W$ operations, each of one period. The longest chain in which every operation needs the one before has $L$ members. There are $m$ units that can do anything. Every schedule needs at least $\max\left(\frac Wm,L\right)$ periods. A schedule that never leaves a unit idle while something is ready needs at most $\frac Wm+\left(1-\frac1m\right)L$.
. **Asumsi:** semua ketergantungannya diketahui, dan jendelanya cukup besar untuk semuanya. ¦ **Assumptions:** all dependences are known, and the window is large enough for everything.
. **Langkah 1: batas bawah.** $m$ unit mengerjakan paling banyak $m$ operasi per periode. Dan sebuah rantai harus dikerjakan satu demi satu. ¦ **Step 1: the lower bound.** $m$ units do at most $m$ operations per period. And a chain must be done one after another.
. **Langkah 2: periode yang longgar.** Sebuah periode **penuh** kalau semua unit bekerja, dan **longgar** kalau tidak. Di periode yang longgar semua yang siap sedang dikerjakan. Jadi rantai terpanjang dari yang tersisa menjadi satu lebih pendek. Banyaknya periode yang longgar karena itu $\ell\le L$. ¦ **Step 2: slack periods.** A period is **full** if all units work, and **slack** if not. In a slack period everything that is ready is being done. So the longest chain of what remains becomes one shorter. The number of slack periods is therefore $\ell\le L$.
. **Langkah 3: hitung.** Periode yang penuh mengerjakan $m$ operasi, dan yang longgar paling sedikit 1. Jadi ada paling banyak $\frac{W-\ell}m$ yang penuh. Jumlahnya $\frac{W-\ell}m+\ell\le\frac Wm+\left(1-\frac1m\right)L$. $\blacksquare$ ¦ **Step 3: count.** Full periods do $m$ operations, and slack ones at least 1. So there are at most $\frac{W-\ell}m$ full ones. The total is $\frac{W-\ell}m+\ell\le\frac Wm+\left(1-\frac1m\right)L$. $\blacksquare$
. **Artinya.** Batas atasnya kurang dari dua kali batas bawahnya. Jadi “kerjakan apa saja yang siap” tidak pernah dua kali lebih lambat dari yang terbaik. Prosesornya tidak perlu memilih dengan pintar. Ia hanya perlu melihat cukup jauh. ¦ **What it means.** The upper bound is less than twice the lower one. So “do whatever is ready” is never twice as slow as the best. The processor need not choose cleverly. It only needs to look far enough.
}
{= **Sebuah program.** Ia punya 1200 operasi, dengan rantai terpanjang 100. Ada 4 unit. Berapa periode paling sedikit, dan berapa paling banyak untuk jadwal seperti itu? ¦ **A program.** It has 1200 operations, with a longest chain of 100. There are 4 units. How many periods at least, and how many at most for such a schedule?
. **Paling sedikit** $\max(300,100)=300$. **Paling banyak** $300+75=375$. Jadi kita selalu mendapat paling sedikit 80 % dari kecepatan yang terbaik. ¦ **At least** $\max(300,100)=300$. **At most** $300+75=375$. So we always get at least 80 % of the best speed.
}
& al-graham Operasi per clock terhadap banyaknya unit: batas atas dan yang dijamin jadwal serakah. Penggeser: paralelisme program $\frac WL$. ¦ Operations per clock against the number of units: the upper bound and what a greedy schedule guarantees. Slider: the program's parallelism $\frac WL$.
# Sebuah prosesor yang benar-benar melakukannya ¦ A processor that really does it
. Kode berikut menamai ulang, mengerjakan yang siap, dan mengeluarkannya berurutan. Nilainya sungguhan. Setiap instruksi yang keluar dibandingkan dengan [model acuan yang sama](#/chips/lessons/ak-satu) seperti pipeline kita. Bagian tentang menebak dan tentang memori ada di bab yang berikutnya. ¦ The next code renames, executes what is ready, and retires it in order. Its values are real. Every instruction that retires is compared with the [same reference model](#/chips/lessons/ak-satu) as our pipeline. The parts about guessing and about memory are in the next chapter.
$ modern/ooo.py
> ooo_random
. Empat ukuran dari prosesornya mengerjakan program acak tanpa satu perbedaan pun. Baris yang terakhir adalah sebuah bug yang ditanam: store menulis ke memori saat ia dikerjakan, dan bukan saat ia keluar. Ujinya langsung menemukannya. ¦ Four sizes of the processor execute random programs without a single difference. The last line is a planted bug: stores write to memory when they execute, and not when they retire. The test finds it at once.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Baca setelah tulis ¦ Read after write | Satu-satunya ketergantungan yang sungguhan ¦ The only real dependence |
| Penamaan ulang ¦ Renaming | Register fisik yang baru untuk setiap hasil ¦ A new physical register for every result |
| Berurutan ¦ In order | Penamaan dan pengeluaran ¦ Renaming and retiring |
| Graham | Antara $\max(\frac Wm,L)$ dan $\frac Wm+(1-\frac1m)L$ ¦ Between $\max(\frac Wm,L)$ and $\frac Wm+(1-\frac1m)L$ |
# Tantangan ¦ Challenges
{ **Berapa register fisik?** ISA-nya punya 32 register, dan jendelanya menampung $R$ instruksi. Buktikan bahwa $32+R$ register fisik selalu cukup. Buktikan juga bahwa untuk setiap bilangan yang lebih kecil ada sebuah program di mana penamaannya harus berhenti sebelum jendelanya penuh. ¦ **How many physical registers?** The ISA has 32 registers, and the window holds $R$ instructions. Prove that $32+R$ physical registers are always enough. Prove also that for every smaller number there is a program in which renaming must stop before the window is full.
. **Langkah 1: selalu cukup.** Yang dipakai adalah 32 nilai yang sudah resmi, dan paling banyak satu hasil untuk setiap instruksi di jendelanya. ¦ **Step 1: always enough.** In use are 32 values that are official, and at most one result for every instruction in the window.
. **Langkah 2: semuanya diperlukan.** Ambil $R$ instruksi yang semuanya menulis ke sebuah register, sementara yang tertua belum selesai. Lalu belum ada nilai resmi yang boleh dilepas, dan setiap instruksi memerlukan yang baru. Jadi tepat $32+R$ dipakai. $\blacksquare$ ¦ **Step 2: all are needed.** Take $R$ instructions that all write to a register, while the oldest has not finished. Then no official value may be released yet, and every instruction needs a new one. So exactly $32+R$ are in use. $\blacksquare$
. Prosesor yang sungguhan punya lebih sedikit, karena store dan percabangan tidak menulis ke register. ¦ Real processors have fewer, because stores and branches do not write to registers.
}
{ **Kapan sebuah register boleh dibebaskan?** Instruksi $i$ menulis ke ‹x5›. Instruksi $j$ yang lebih muda menulis ke ‹x5› lagi. Kapan register fisik dari $i$ boleh dipakai lagi? Tunjukkan apa yang salah dengan “saat $j$ dinamai” dan dengan “saat $j$ selesai menghitung”. ¦ **When may a register be freed?** Instruction $i$ writes to ‹x5›. A younger instruction $j$ writes to ‹x5› again. When may the physical register of $i$ be reused? Show what is wrong with “when $j$ is renamed” and with “when $j$ has finished computing”.
. **Langkah 1: jawabannya** adalah saat $j$ **keluar**. Semua yang membaca nilai dari $i$ lebih tua dari $j$, jadi mereka sudah keluar. ¦ **Step 1: the answer** is when $j$ **retires**. All readers of the value of $i$ are older than $j$, so they have retired.
. **Langkah 2: saat $j$ dinamai** pembaca di antara $i$ dan $j$ mungkin belum berjalan. ¦ **Step 2: when $j$ is renamed** readers between $i$ and $j$ may not have run yet.
. **Langkah 3: saat $j$ selesai** hal yang sama berlaku. Selain itu sebuah instruksi sebelum $j$ masih bisa menyebabkan sebuah trap. Lalu $j$ dibuang, dan ‹x5› yang lama diperlukan lagi. $\blacksquare$ ¦ **Step 3: when $j$ has finished** the same holds. Besides, an instruction before $j$ can still cause a trap. Then $j$ is dropped, and the old ‹x5› is needed again. $\blacksquare$
}
{ **Batasnya bisa dicapai.** Di sini operasi boleh memakan waktu yang berbeda. Buat sebuah kumpulan operasi untuk 2 unit di mana jadwal “kerjakan apa saja yang siap” memerlukan $\frac32$ kali waktu yang terbaik. ¦ **The bound can be reached.** Here operations may take different times. Construct a set of operations for 2 units in which the schedule “do whatever is ready” needs $\frac32$ times the best time.
. **Langkah 1: contohnya.** Tiga operasi yang saling bebas, dengan 1, 1, dan 2 periode. Kalau yang serakah mulai dengan kedua yang pendek, yang panjang berjalan sendirian setelahnya: 3 periode. ¦ **Step 1: the example.** Three independent operations, of 1, 1 and 2 periods. If the greedy one starts with the two short ones, the long one runs alone after them: 3 periods.
. **Langkah 2: yang terbaik.** Yang panjang di satu unit, dan kedua yang pendek di yang lain: 2 periode. Perbandingannya $\frac32=2-\frac1m$ untuk $m=2$. $\blacksquare$ ¦ **Step 2: the best.** The long one on one unit, and both short ones on the other: 2 periods. The ratio is $\frac32=2-\frac1m$ for $m=2$. $\blacksquare$
. Dengan aturan “yang terpanjang dulu” contoh ini hilang. ¦ With the rule “longest first” this example disappears.
}
? ‹mul x3, x1, x2› diikuti oleh ‹add x1, x4, x5›. Ketergantungan apa yang ada di antara keduanya? ¦ ‹mul x3, x1, x2› is followed by ‹add x1, x4, x5›. What dependence is there between the two?
+ Tulis setelah baca, yang hilang dengan penamaan ulang ¦ Write after read, which disappears with renaming
- Baca setelah tulis, yang sungguhan ¦ Read after write, which is real
- Tulis setelah tulis ¦ Write after write
- Tidak ada, di mesin mana pun ¦ None, on any machine
^ ‹add› menimpa ‹x1›, dan mungkin ‹mul› belum membacanya. ¦ ‹add› overwrites ‹x1›, and perhaps ‹mul› has not read it yet.
? Sebuah ISA punya 32 register, dan jendelanya 224 instruksi. Berapa register fisik yang selalu cukup? ¦ An ISA has 32 registers, and the window is 224 instructions. How many physical registers are always enough?
+ 256
- 224
- 192
- 7168
^ $32+224$. ¦ $32+224=256$.
? Ada 900 operasi dengan rantai terpanjang 90, dan 6 unit. Berapa periode yang diperlukan paling sedikit? ¦ There are 900 operations with a longest chain of 90, and 6 units. How many periods are needed at least?
+ 150
- 90
- 225
- 10
^ $\max(150,90)$. ¦ $\max(150,90)=150$.
? Berapa periode yang diperlukan paling banyak di kasus itu, kalau tidak ada unit yang menganggur selama ada yang siap? ¦ How many periods are needed at most in that case, if no unit is idle while something is ready?
+ 225
- 240
- 300
- 150
^ $150+\frac56\cdot90$. ¦ $150+\frac56\cdot90=225$.
? Tahap mana yang harus mengikuti urutan dari programnya? ¦ Which stages must follow program order?
+ Penamaan ulang dan pengeluaran ¦ Renaming and retiring
- Hanya eksekusinya ¦ Only execution
- Semuanya ¦ All of them
- Tidak ada ¦ None of them
^ Tabel petanya memerlukan “penulis terakhir sebelum ini”, dan trap yang presisi memerlukan pengeluaran yang berurutan. ¦ The map table needs “the last writer before this”, and precise traps need retiring in order.
? Kenapa ‹add f6› di tabelnya baru mulai di 16 di kolom “scoreboard”? ¦ Why does ‹add f6› in the table start only in 16 in the column “scoreboard”?
+ Karena ia harus menunggu sampai ‹div› membaca ‹f6› yang lama ¦ Because it must wait until ‹div› has read the old ‹f6›
- Karena penjumlahnya masih dipakai oleh ‹sub› ¦ Because the adder is still used by ‹sub›
- Karena ia memerlukan hasil dari ‹div› ¦ Because it needs the result of ‹div›
- Karena ia menunggu ‹mul› menulis ‹f0› ¦ Because it waits for ‹mul› to write ‹f0›
^ ‹div› mulai, dan membaca, di periode 15. ¦ ‹div› starts, and reads, in period 15.
`),
];
