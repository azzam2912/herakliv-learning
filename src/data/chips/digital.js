// Chips, part 2: digital logic, for people who already program.
import { lesson } from '../notation.js';

export const DIGITAL = [
lesson('bit-gerbang', 'digital', 'Bit, gerbang, dan aljabar Boolean ¦ Bits, gates and Boolean algebra', 'Bab ini menjelaskan bilangan dengan lebar tetap, bilangan negatif, gerbang logika, dan cara menyederhanakan rumus logika. ¦ This chapter explains fixed-width numbers, negative numbers, logic gates, and how to simplify logical formulas.', String.raw`
. Di dalam chip setiap kabel hanya punya dua keadaan yang berarti: tegangannya rendah atau tinggi. Kita menyebutnya 0 dan 1. Segala sesuatu yang dihitung oleh sebuah chip, dari bilangan sampai gambar, dibangun dari dua keadaan itu. ¦ Inside a chip every wire has only two states that mean anything: its voltage is low or high. We call them 0 and 1. Everything a chip computes, from numbers to pictures, is built from those two states.
: Bit ¦ Bit :: Satu angka biner, yang nilainya 0 atau 1. Satu kabel membawa satu bit. ¦ One binary digit, whose value is 0 or 1. One wire carries one bit.
. Dari pemrograman kamu sudah mengenal bit. Yang berbeda di sini adalah **lebarnya**. Di kebanyakan bahasa sebuah bilangan bulat punya 32 atau 64 bit, dan kamu jarang memikirkannya. Di sebuah chip **kamu** yang menentukan berapa kabel yang dipakai untuk setiap bilangan. Banyak kesalahan perhitungan di rancangan chip berasal dari situ: lebarnya kurang satu bit, atau bilangan negatif dibaca sebagai bilangan positif. ¦ You already know bits from programming. What is different here is the **width**. In most languages an integer has 32 or 64 bits, and you rarely think about it. On a chip **you** decide how many wires are used for each number. Many arithmetic mistakes in chip designs come from there: the width is one bit short, or a negative number is read as a positive one.
# Bilangan dengan lebar tetap ¦ Fixed-width numbers
. Sebuah bilangan biner dengan $n$ bit ditulis $b_{n-1}\dots b_1b_0$. Bit yang paling kanan, $b_0$, bernilai satuan, bit di kirinya bernilai 2, lalu 4, dan seterusnya. Bit ke-$i$ jadi punya **bobot** $2^i$. Misalnya ‹1011› berarti $8+0+2+1=11$. Bit yang paling kiri disebut bit teratas atau MSB (most significant bit), dan yang paling kanan bit terendah atau LSB (least significant bit). ¦ A binary number with $n$ bits is written $b_{n-1}\dots b_1b_0$. The rightmost bit, $b_0$, counts ones, the bit to its left counts twos, then fours, and so on. So bit $i$ has the **weight** $2^i$. For example ‹1011› means $8+0+2+1=11$. The leftmost bit is called the top bit or MSB (most significant bit), and the rightmost the lowest bit or LSB (least significant bit).
. Dengan $n$ bit kita bisa menulis bilangan dari 0 sampai $2^n-1$. Kalau sebuah penjumlahan menghasilkan lebih dari itu, bit yang ke-$n+1$ tidak punya tempat dan hilang. Yang tersisa adalah hasilnya **modulo** $2^n$, yaitu sisanya setelah dibagi $2^n$. Seperti jam dinding yang setelah 12 kembali ke 1. ¦ With $n$ bits we can write the numbers from 0 to $2^n-1$. If an addition gives more than that, bit number $n+1$ has no place and is lost. What remains is the result **modulo** $2^n$, that is, its remainder after division by $2^n$. It is like a clock that goes back to 1 after 12.
. Untuk bilangan negatif kita memerlukan sebuah perjanjian, karena tidak ada kabel untuk tanda minus. Hampir semua chip memakai perjanjian yang sama. ¦ For negative numbers we need an agreement, because there is no wire for a minus sign. Almost all chips use the same one.
: Komplemen dua ¦ Two's complement :: Cara menulis bilangan bertanda dengan $n$ bit, dengan bit teratas berbobot negatif, $-2^{n-1}$. Bobot bit yang lain tetap seperti biasa. ¦ A way of writing signed numbers with $n$ bits, in which the top bit has a negative weight, $-2^{n-1}$. The weights of the other bits stay as usual.
= x=-b_{n-1}\,2^{n-1}+\sum_{i=0}^{n-2}b_i\,2^i
. Untuk 4 bit nilainya berjalan dari $-8$ sampai 7. Pola ‹1011› sekarang berarti $-8+2+1=-5$. Jadi bit yang sama bisa berarti 11 atau $-5$, tergantung perjanjiannya. Bilangan tanpa tanda disebut **unsigned**, dan bilangan dengan komplemen dua disebut **signed**. Kalau bit teratasnya 1, bilangan signed itu negatif. Karena itu bit teratas juga disebut **bit tanda**. ¦ For 4 bits the values run from $-8$ to 7. The pattern ‹1011› now means $-8+2+1=-5$. So the same bits can mean 11 or $-5$, depending on the agreement. Numbers without a sign are called **unsigned**, and numbers in two's complement **signed**. If the top bit is 1, the signed number is negative. That is why the top bit is also called the **sign bit**.
. Untuk mendapat lawan dari sebuah bilangan, balikkan semua bitnya lalu tambahkan 1. Dari 5 ke $-5$: ‹0101› menjadi ‹1010›, lalu ‹1011›. ¦ To get the negative of a number, invert all its bits and then add 1. From 5 to $-5$: ‹0101› becomes ‹1010›, and then ‹1011›.
{! Membalik semua bit dari $x$ lalu menambahkan 1 memberi $-x$ modulo $2^n$. ¦ Inverting all bits of $x$ and then adding 1 gives $-x$ modulo $2^n$.
. **Asumsi:** $x$ ditulis dengan $n$ bit, dan kita baca polanya sebagai bilangan unsigned. ¦ **Assumption:** $x$ is written with $n$ bits, and we read the pattern as an unsigned number.
. **Langkah 1: membalik adalah mengurangi.** Bilangan yang semua bitnya 1 adalah $2^n-1$. Kurangkan $x$ darinya, bit demi bit. $1-0=1$ dan $1-1=0$, jadi tidak pernah perlu meminjam, dan setiap bit hanya dibalik. Jadi pola yang dibalik adalah $(2^n-1)-x$. ¦ **Step 1: inverting is subtracting.** The number whose bits are all 1 is $2^n-1$. Subtract $x$ from it, bit by bit. $1-0=1$ and $1-1=0$, so no borrowing is ever needed, and every bit is simply inverted. So the inverted pattern is $(2^n-1)-x$.
. **Langkah 2: tambahkan 1.** Kita dapat $2^n-x$. Modulo $2^n$ itu sama dengan $-x$. $\blacksquare$ ¦ **Step 2: add 1.** We get $2^n-x$. Modulo $2^n$ this equals $-x$. $\blacksquare$
. **Batas berlakunya:** untuk $x=-2^{n-1}$ hasilnya $x$ sendiri. Lawannya, $+2^{n-1}$, memang tidak muat di dalam $n$ bit. ¦ **Where it stops:** for $x=-2^{n-1}$ the result is $x$ itself. Its negative, $+2^{n-1}$, simply does not fit in $n$ bits.
}
. Keuntungan komplemen dua adalah bahwa rangkaian penjumlah yang **sama** bekerja untuk bilangan signed dan unsigned. Bobot $-2^{n-1}$ dan $+2^{n-1}$ berselisih tepat $2^n$, dan modulo $2^n$ selisih itu tidak ada artinya. ¦ The advantage of two's complement is that the **same** adder circuit works for signed and unsigned numbers. The weights $-2^{n-1}$ and $+2^{n-1}$ differ by exactly $2^n$, and modulo $2^n$ that difference means nothing.
# Meluap dan memperlebar ¦ Overflow and extension
: Overflow ¦ Overflow :: Keadaan di mana hasil yang benar tidak muat di lebar yang tersedia, sehingga yang tersimpan adalah bilangan lain. ¦ The situation in which the right result does not fit in the available width, so that a different number is stored.
. Untuk bilangan unsigned overflow mudah dikenali: ada **simpanan** (carry) yang keluar dari bit teratas. Untuk bilangan signed tandanya lain. Dua bilangan dengan tanda yang berbeda tidak pernah meluap, karena hasilnya ada di antara keduanya. Overflow hanya terjadi kalau dua bilangan bertanda **sama** memberi hasil dengan tanda yang lain. ¦ For unsigned numbers overflow is easy to spot: a **carry** comes out of the top bit. For signed numbers the sign is different. Two numbers of opposite signs never overflow, because the result lies between them. Overflow happens only if two numbers of the **same** sign give a result of the other sign.
. Contohnya, dengan 8 bit signed bilangan terbesar adalah 127. Penjumlahan $100+50$ seharusnya 150, tetapi yang tersimpan $150-256=-106$. Dua bilangan positif memberi hasil yang negatif. ¦ For example, with 8 signed bits the largest number is 127. The sum $100+50$ should be 150, but what is stored is $150-256=-106$. Two positive numbers give a negative result.
. Sering sebuah bilangan harus ditulis dengan lebih banyak bit. Bilangan unsigned diberi nol di depan. Bilangan signed diberi salinan dari bit tandanya, supaya nilainya tetap. Ini disebut **perluasan tanda** (sign extension). Tabel berikut menunjukkan operasi-operasi yang hasilnya bergantung pada perjanjian itu, untuk pola ‹1011›. ¦ Often a number must be written with more bits. An unsigned number gets zeros in front. A signed number gets copies of its sign bit, so that its value stays the same. This is called **sign extension**. The next table shows operations whose results depend on the agreement, for the pattern ‹1011›.
| Operasi ¦ Operation | Dibaca unsigned ¦ Read as unsigned | Dibaca signed ¦ Read as signed |
| Diperlebar ke 8 bit ¦ Extended to 8 bits | ‹00001011› (11) | ‹11111011› (−5) |
| Apakah lebih kecil dari ‹0010›? ¦ Is it less than ‹0010›? | tidak, 11 < 2 salah ¦ no, 11 < 2 is false | ya, −5 < 2 benar ¦ yes, −5 < 2 is true |
| Digeser 1 tempat ke kanan ¦ Shifted right by 1 place | ‹0101› (5) | ‹1101› (−3) |
. Baris yang terakhir membagi dengan 2. Untuk bilangan signed bit tandanya harus disalin lagi, dan itu disebut **geser aritmetika**. ¦ The last row divides by 2. For signed numbers the sign bit must be copied again, and this is called an **arithmetic shift**.
! Geser aritmetika membulatkan ke bawah: $-5$ menjadi $-3$. Pembagian di bahasa C membulatkan ke arah nol: $-5/2=-2$. Kalau sebuah model acuan ditulis dalam C, perbedaan inilah yang sering membuatnya tidak cocok dengan rancangannya. ¦ An arithmetic shift rounds down: $-5$ becomes $-3$. Division in the C language rounds towards zero: $-5/2=-2$. If a reference model is written in C, this difference often makes it disagree with the design.
# Gerbang ¦ Gates
. Sejauh ini kita menulis bilangan. Untuk menghitung dengannya kita memerlukan rangkaian. Rangkaian yang paling kecil mengambil satu atau dua bit dan menghasilkan satu bit. ¦ So far we have written numbers. To compute with them we need circuits. The smallest circuits take one or two bits and produce one bit.
: Gerbang logika ¦ Logic gate :: Rangkaian kecil dari beberapa transistor, yang keluarannya adalah fungsi logika sederhana dari masukannya. ¦ A small circuit of a few transistors whose output is a simple logical function of its inputs.
: Tabel kebenaran ¦ Truth table :: Tabel yang menyebutkan keluaran untuk setiap kombinasi masukan. Dengan $n$ masukan ia punya $2^n$ baris. ¦ A table that lists the output for every combination of inputs. With $n$ inputs it has $2^n$ rows.
| $a$ | $b$ | NOT $a$ | $a$ AND $b$ | $a$ OR $b$ | $a$ XOR $b$ | $a$ NAND $b$ |
| 0 | 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 | 0 |
. **AND** bernilai 1 hanya kalau kedua masukannya 1. **OR** bernilai 1 kalau paling sedikit satu masukannya 1. **XOR** (exclusive or) bernilai 1 kalau kedua masukannya berbeda. **NOT** membalik satu bit, dan **NAND** adalah AND yang dibalik. ¦ **AND** is 1 only if both its inputs are 1. **OR** is 1 if at least one of its inputs is 1. **XOR** (exclusive or) is 1 if its inputs differ. **NOT** inverts one bit, and **NAND** is an inverted AND.
. Fungsi-fungsi ini ditulis dengan dua cara, dan kamu akan bertemu keduanya. Yang satu dipakai di rumus dan yang lain di kode. ¦ These functions are written in two ways, and you will meet both. One is used in formulas and the other in code.
| Fungsi ¦ Function | Dalam rumus ¦ In a formula | Dalam kode ¦ In code |
| NOT | $\bar a$ | ‹~a› |
| AND | $ab$ | ‹a & b› |
| OR | $a+b$ | ‹a|b› |
| XOR | $a\oplus b$ | ‹a ^ b› |
! Di dalam rumus logika tanda $+$ berarti OR, dan bukan penjumlahan bilangan. Jadi di sana $1+1=1$. ¦ In a logical formula the sign $+$ means OR, and not the addition of numbers. So there $1+1=1$.
. Setiap fungsi logika bisa disusun dari AND, OR, dan NOT. Bahkan NAND saja sudah cukup, dan itu berguna karena NAND mudah dibuat dari transistor. Cara membuatnya ada di [bab tentang gerbang](#/electronics/lessons/el-gerbang). ¦ Every logical function can be built from AND, OR and NOT. NAND alone is even enough, and this is useful because a NAND is easy to make from transistors. How it is made is in the [chapter on gates](#/electronics/lessons/el-gerbang).
# Aljabar Boolean ¦ Boolean algebra
. Satu fungsi bisa ditulis dengan banyak rumus yang berbeda. Rumus yang lebih pendek berarti rangkaian yang lebih kecil. Aturan untuk mengubah rumus tanpa mengubah fungsinya disebut **aljabar Boolean**. Lima aturan ini paling sering dipakai: ¦ One function can be written with many different formulas. A shorter formula means a smaller circuit. The rules for changing a formula without changing its function are called **Boolean algebra**. These five rules are used most often:
= \overline{ab}=\bar a+\bar b\qquad\overline{a+b}=\bar a\,\bar b
= a+\bar ab=a+b\qquad a\oplus b=a\bar b+\bar ab
= ab+\bar ac+bc=ab+\bar ac
. Baris pertama adalah **hukum De Morgan**: kalau kita membalik sebuah AND, ia menjadi OR dari masukan-masukan yang dibalik, dan sebaliknya. “Tidak (hujan dan dingin)” berarti “tidak hujan, atau tidak dingin”. ¦ The first line is **De Morgan's laws**: if we invert an AND, it becomes the OR of the inverted inputs, and the other way round. “Not (rainy and cold)” means “not rainy, or not cold”.
. Aturan $a+\bar ab=a+b$ membuang satu huruf. Aturan yang terakhir, **teorema konsensus**, membuang sebuah suku utuh: kalau $b$ dan $c$ keduanya 1, salah satu dari $ab$ dan $\bar ac$ sudah pasti 1, apa pun nilai $a$. ¦ The rule $a+\bar ab=a+b$ drops one letter. The last rule, the **consensus theorem**, drops a whole term: if $b$ and $c$ are both 1, one of $ab$ and $\bar ac$ is certain to be 1, whatever the value of $a$.
. Setiap aturan seperti ini bisa dibuktikan dengan tabel kebenaran: hitung kedua ruasnya untuk semua kombinasi. [Lab logika](#/chips/logic) di situs ini melakukannya untuk rumus apa pun yang kamu ketik. ¦ Every rule of this kind can be proved with a truth table: compute both sides for all combinations. The [logic lab](#/chips/logic) on this site does it for any formula that you type.
# Dari tabel ke rumus ¦ From a table to a formula
. Biasanya kita mulai dari sebuah tabel kebenaran, karena itulah yang dikatakan oleh spesifikasi. Bagaimana kita mendapat rumusnya? ¦ Usually we start from a truth table, because that is what the specification says. How do we get a formula?
: Sum of products ¦ Sum of products :: Rumus berbentuk OR dari beberapa AND. Setiap baris tabel yang bernilai 1 memberi satu AND, yang hanya bernilai 1 di baris itu. ¦ A formula in the form of an OR of several ANDs. Every row of the table that is 1 gives one AND, which is 1 only in that row.
. Rumus seperti itu selalu benar, tetapi sering terlalu panjang. Untuk memendekkannya kita cari dua baris yang hanya berbeda di **satu** huruf. Misalnya $\bar abc+abc=bc$, karena $\bar a+a=1$. Huruf yang berbeda itu hilang. **Peta Karnaugh** adalah cara menemukan baris-baris seperti itu dengan mata, dan algoritma Quine-McCluskey melakukannya dengan program. ¦ Such a formula is always right, but often too long. To shorten it we look for two rows that differ in only **one** letter. For example $\bar abc+abc=bc$, because $\bar a+a=1$. The letter that differs disappears. A **Karnaugh map** is a way of finding such rows by eye, and the Quine-McCluskey algorithm does it with a program.
{= Rumus untuk suara terbanyak. Tiga hakim menekan tombol $a$, $b$, dan $c$. Keluaran $m$ harus 1 kalau paling sedikit dua tombol ditekan. ¦ A formula for a majority vote. Three judges press the buttons $a$, $b$ and $c$. The output $m$ must be 1 if at least two buttons are pressed.
. **Baris-barisnya.** $m=1$ untuk $abc$ = ‹011›, ‹101›, ‹110›, dan ‹111›. Jadi rumus yang pertama: ¦ **The rows.** $m=1$ for $abc$ = ‹011›, ‹101›, ‹110› and ‹111›. So the first formula is:
= m=\bar abc+a\bar bc+ab\bar c+abc
. **Menggabungkan.** Masing-masing dari tiga suku pertama hanya berbeda satu huruf dari $abc$. Suku $abc$ boleh dipakai tiga kali, karena $x+x=x$ untuk OR. Hasilnya: ¦ **Merging.** Each of the first three terms differs from $abc$ in one letter only. The term $abc$ may be used three times, because $x+x=x$ for OR. The result:
= m=bc+ac+ab
. **Bentuk lain.** Rumus $ab+c\,(a\oplus b)$ menghitung fungsi yang sama, dan juga $ab+c\,(a+b)$. XOR dan OR hanya berbeda kalau $a=b=1$, dan di sana suku $ab$ sudah bernilai 1. ¦ **Another form.** The formula $ab+c\,(a\oplus b)$ computes the same function, and so does $ab+c\,(a+b)$. XOR and OR differ only if $a=b=1$, and there the term $ab$ is already 1.
. **Kenapa ini penting.** Fungsi suara terbanyak ini persis simpanan di dalam sebuah penjumlah, yang akan kita bangun di [bab tentang logika kombinasional](#/chips/lessons/kombinasional). ¦ **Why this matters.** This majority function is exactly the carry inside an adder, which we will build in the [chapter on combinational logic](#/chips/lessons/kombinasional).
}
# Ringkasan ¦ Summary
| Gagasan ¦ Idea | Isinya ¦ What it says |
| Unsigned $n$ bit ¦ Unsigned, $n$ bits | Dari 0 sampai $2^n-1$, dan hasil dihitung modulo $2^n$ ¦ From 0 to $2^n-1$, and results are computed modulo $2^n$ |
| Signed $n$ bit ¦ Signed, $n$ bits | Dari $-2^{n-1}$ sampai $2^{n-1}-1$, bit teratas berbobot negatif ¦ From $-2^{n-1}$ to $2^{n-1}-1$, the top bit has a negative weight |
| Lawan bilangan ¦ Negative | Balikkan semua bit, lalu tambah 1 ¦ Invert all bits, then add 1 |
| Overflow signed ¦ Signed overflow | Dua bilangan bertanda sama memberi hasil bertanda lain ¦ Two numbers of the same sign give a result of the other sign |
| De Morgan ¦ De Morgan | $\overline{ab}=\bar a+\bar b$ dan $\overline{a+b}=\bar a\,\bar b$ ¦ $\overline{ab}=\bar a+\bar b$ and $\overline{a+b}=\bar a\,\bar b$ |
# Tantangan ¦ Challenges
{ **Kapan sebuah penjumlahan signed meluap?** Kita jumlahkan dua bilangan signed $n$ bit. Tulis $c_{n-1}$ untuk simpanan yang masuk ke bit teratas, dan $c_n$ untuk simpanan yang keluar darinya. Buktikan bahwa $v=c_n\oplus c_{n-1}$ bernilai 1 tepat kalau hasilnya meluap. ¦ **When does a signed addition overflow?** We add two signed numbers of $n$ bits. Write $c_{n-1}$ for the carry into the top bit, and $c_n$ for the carry out of it. Prove that $v=c_n\oplus c_{n-1}$ is 1 exactly when the result overflows.
. **Langkah 1: hanya bit teratas.** Tulis $a$ dan $b$ untuk kedua bit tanda, dan $c=c_{n-1}$ untuk simpanan yang masuk. Bit hasilnya $s=a\oplus b\oplus c$. Simpanan yang keluar adalah suara terbanyak dari $a$, $b$, $c$: ¦ **Step 1: the top bit alone.** Write $a$ and $b$ for the two sign bits, and $c=c_{n-1}$ for the carry in. The result bit is $s=a\oplus b\oplus c$. The carry out is the majority of $a$, $b$, $c$:
= c_n=ab+c\,(a\oplus b)
. **Langkah 2: tanda yang berbeda, $a\ne b$.** Overflow tidak mungkin. Di sini $ab=0$ dan $a\oplus b=1$, jadi $c_n=c$ dan $v=c\oplus c=0$. Cocok. ¦ **Step 2: different signs, $a\ne b$.** Overflow is impossible. Here $ab=0$ and $a\oplus b=1$, so $c_n=c$ and $v=c\oplus c=0$. This agrees.
. **Langkah 3: tanda yang sama, $a=b$.** Sekarang $c_n=a$ dan $s=c$. Overflow terjadi tepat kalau tanda hasilnya berbeda dari tanda kedua bilangan, jadi kalau $s\ne a$. Itu sama dengan $c\ne c_n$, yaitu $v=1$. Cocok juga. $\blacksquare$ ¦ **Step 3: equal signs, $a=b$.** Now $c_n=a$ and $s=c$. Overflow happens exactly if the sign of the result differs from that of the two numbers, so if $s\ne a$. That is the same as $c\ne c_n$, or $v=1$. This agrees too. $\blacksquare$
. **Artinya.** Satu gerbang XOR sudah cukup untuk mendeteksi overflow signed di penjumlah selebar apa pun. ¦ **What it means.** A single XOR gate is enough to detect signed overflow in an adder of any width.
}
{ **Olimpiade: minimum dari seratus bilangan sekaligus.** Sebuah kata yang sangat lebar, 2000 bit, menyimpan 100 bilangan unsigned yang masing-masing 10 bit, berdampingan mulai dari bit terendah. Bit 1000 sampai 1999 bernilai nol. Yang boleh dilakukan hanya operasi pada kata 2000 bit yang utuh: AND, OR, XOR, NOT, geser ke kiri atau ke kanan sejauh jumlah tetap, penjumlahan, dan memuat sebuah konstanta. Tidak boleh ada percabangan yang bergantung pada datanya. Temukan bilangan yang terkecil dari keseratus bilangan itu dengan paling banyak 150 operasi. ¦ **Olympiad: the minimum of a hundred numbers at once.** A very wide word, 2000 bits, holds 100 unsigned numbers of 10 bits each, side by side from the lowest bit on. Bits 1000 to 1999 are zero. The only things allowed are operations on whole 2000-bit words: AND, OR, XOR, NOT, shifting left or right by a fixed amount, addition, and loading a constant. No branching that depends on the data is allowed. Find the smallest of the hundred numbers with at most 150 operations.
. Sumber: [IOI 2021, Bit Shift Registers](https://dmoj.ca/problem/ioi21p6), ditulis dengan kata-kata kita sendiri. Di soal aslinya ukuran-ukurannya bisa berubah dan ada bagian kedua tentang mengurutkan. ¦ Source: [IOI 2021, Bit Shift Registers](https://dmoj.ca/problem/ioi21p6), written in our own words. In the original the sizes may vary, and there is a second part about sorting.
. **Gagasannya.** Sebuah penjumlah yang lebar bisa bekerja sebagai banyak pembanding sekaligus, asalkan di atas setiap bilangan ada ruang kosong yang menampung simpanannya. ¦ **The idea.** One wide adder can work as many comparators at once, as long as above every number there is empty room that catches its carry.
. **Langkah 1: beri ruang.** Tulis ‹r› untuk kata itu, dan ‹M› untuk konstanta yang di setiap **petak** 20 bit punya sepuluh angka 1 di bagian bawah. ‹x = r & M› berisi bilangan ke-0, 2, 4, dan seterusnya, dan ‹y = (r >> 10) & M› berisi bilangan ke-1, 3, 5. Di setiap petak sepuluh bit yang atas sekarang kosong. ¦ **Step 1: make room.** Write ‹r› for the word, and ‹M› for the constant that has ten ones in the lower part of every 20-bit **field**. ‹x = r & M› holds numbers 0, 2, 4 and so on, and ‹y = (r >> 10) & M› holds numbers 1, 3, 5. In every field the upper ten bits are now empty.
. **Langkah 2: bandingkan semuanya sekaligus.** Untuk $y$ di antara 0 dan 1023, membalik kesepuluh bitnya memberi $1023-y$. Jadi satu XOR dengan ‹M› dan satu penjumlahan menghitung $t=x+(1023-y)$ di setiap petak. Kita punya $t\ge1024$ tepat kalau $x>y$. Karena $t\le2046$, simpanannya tidak pernah bocor ke petak di sebelahnya. ¦ **Step 2: compare them all at once.** For $y$ between 0 and 1023, inverting its ten bits gives $1023-y$. So one XOR with ‹M› and one addition compute $t=x+(1023-y)$ in every field. We have $t\ge1024$ exactly if $x>y$. Because $t\le2046$, the carry never leaks into the neighbouring field.
. **Langkah 3: pilih yang lebih kecil.** Bit ke-10 dari $t$ adalah jawabannya, $g$. Konstanta ‹L› punya satu angka 1 di dasar setiap petak. ‹M + g› berisi 1023 kalau $g=0$ dan 1024 kalau $g=1$, jadi kesepuluh bit bawahnya semua 1 atau semua 0. Itu dipakai sebagai topeng: ¦ **Step 3: pick the smaller one.** Bit 10 of $t$ is the answer, $g$. The constant ‹L› has a single 1 at the bottom of every field. ‹M + g› holds 1023 if $g=0$ and 1024 if $g=1$, so its lower ten bits are all 1 or all 0. This serves as a mask:
_ g   = ((x + (y ^ M)) >> 10) & L     // g = (x > y)
_ min = y ^ ((x ^ y) & (M + g))       // M + g = 1023 / 1024
. Kalau $x\le y$, topengnya penuh dan ‹y ^ x ^ y› memberi $x$. Kalau $x>y$, topengnya kosong dan yang tersisa $y$. ¦ If $x\le y$, the mask is full and ‹y ^ x ^ y› gives $x$. If $x>y$, the mask is empty and $y$ remains.
. **Langkah 4: sebuah turnamen.** Sekarang ada 50 petak. Isi petak ke-50 sampai ke-63 dengan 1023, yang tidak pernah menang. Lalu ambil minimum dari kata itu dan kata yang sama yang digeser 32 petak, lalu 16, 8, 4, 2, dan 1. Setiap babak memerlukan 9 operasi, dan di akhir pemenangnya ada di petak ke-0. ¦ **Step 4: a tournament.** Now there are 50 fields. Fill fields 50 to 63 with 1023, which never wins. Then take the minimum of the word and the same word shifted by 32 fields, then by 16, 8, 4, 2 and 1. Every round takes 9 operations, and at the end the winner is in field 0.
. **Hasilnya** 70 operasi, termasuk tiga konstanta. Kami menjalankannya pada 300 daftar acak, dan hasilnya selalu sama dengan minimum yang dihitung dengan cara biasa. Cara ini disebut **SWAR** (SIMD within a register), dan dipakai misalnya untuk mencari akhir sebuah teks dengan cepat. ¦ **The result** is 70 operations, three constants included. We ran it on 300 random lists, and it always agreed with the minimum computed in the ordinary way. This method is called **SWAR** (SIMD within a register), and is used for example to find the end of a text quickly.
}
? Sebuah bilangan signed 8 bit tersimpan sebagai ‹1110_0110›. Berapa nilainya? ¦ A signed 8-bit number is stored as ‹1110_0110›. What is its value?
+ −26
- 230
- −102
- −25
^ Balikkan semua bitnya: ‹0001_1001› = 25. Tambah 1 menjadi 26, jadi nilainya −26. Cara lain: 230 − 256 = −26. ¦ Invert all its bits: ‹0001_1001› = 25. Add 1 to get 26, so the value is −26. Another way: 230 − 256 = −26.
? Penjumlahan mana yang meluap dengan bilangan signed 8 bit? ¦ Which addition overflows with signed 8-bit numbers?
+ −100 + (−50)
- 100 + (−50)
- −100 + 100
- 60 + 60
^ −150 ada di luar jangkauan −128 sampai 127. Dua bilangan dengan tanda yang berbeda tidak pernah meluap, dan 120 masih muat. ¦ −150 lies outside the range −128 to 127. Two numbers of opposite signs never overflow, and 120 still fits.
? Menjadi apa ‹a | (~a & b)› kalau disederhanakan sejauh mungkin? ¦ What does ‹a | (~a & b)› become when simplified as far as possible?
+ ‹a | b›
- ‹a & b›
- ‹b›
- ‹a ^ b›
^ Kalau a = 1 hasilnya 1, dan kalau a = 0 hasilnya b. Itu persis tabel dari OR. ¦ If a = 1 the result is 1, and if a = 0 the result is b. That is exactly the table of OR.
? Operasi mana yang memakai rangkaian yang sama persis untuk bilangan signed dan unsigned, kalau hasilnya selebar masukannya? ¦ Which operation uses exactly the same circuit for signed and unsigned numbers, if the result is as wide as the inputs?
+ Penjumlahan dua bilangan ¦ Adding two numbers
- Perbandingan dengan ‹<› ¦ Comparing with ‹<›
- Pergeseran ke kanan ¦ Shifting to the right
- Perluasan ke lebar yang lebih besar ¦ Extending to a larger width
^ Keduanya dihitung modulo $2^n$. Tiga operasi yang lain harus tahu apakah bit teratas berarti tanda. ¦ Both are computed modulo $2^n$. The other three operations must know whether the top bit means a sign.
? Rumus mana yang sama dengan ‹~(a & ~b)›? ¦ Which formula is the same as ‹~(a & ~b)›?
+ ‹~a | b›
- ‹~a & b›
- ‹a | ~b›
- ‹~a | ~b›
^ Menurut De Morgan AND yang dibalik menjadi OR, dan setiap masukannya dibalik. Rumus ini juga berarti “kalau a, maka b”. ¦ By De Morgan an inverted AND becomes an OR, and every input is inverted. This formula also means “if a, then b”.
? Berapa bit yang diperlukan untuk menyimpan jumlah dari sepuluh bilangan unsigned 8 bit tanpa overflow? ¦ How many bits are needed to store the sum of ten unsigned 8-bit numbers without overflow?
+ 12
- 11
- 9
- 18
^ Jumlah terbesarnya $10\times255=2550$, dan $2^{11}=2048<2550<4096=2^{12}$. ¦ The largest sum is $10\times255=2550$, and $2^{11}=2048<2550<4096=2^{12}$.
? Kenapa $ab+c(a\oplus b)$ sama dengan $ab+c(a+b)$? ¦ Why does $ab+c(a\oplus b)$ equal $ab+c(a+b)$?
+ XOR dan OR hanya berbeda kalau a = b = 1, dan di sana suku pertama sudah 1 ¦ XOR and OR differ only if a = b = 1, and there the first term is already 1
- XOR dan OR selalu memberi hasil yang sama ¦ XOR and OR always give the same result
- c selalu bernilai 0 kalau a = b ¦ c is always 0 if a = b
- Kedua rumus itu sebenarnya tidak sama ¦ The two formulas are in fact not the same
^ Alat sintesis terus mencari pola seperti ini, perbedaan yang tidak berpengaruh, untuk membuat rangkaian lebih kecil. ¦ Synthesis tools keep looking for patterns like this, differences that do not matter, to make circuits smaller.
`),

lesson('kombinasional', 'digital', 'Logika kombinasional ¦ Combinational logic', 'Bab ini menjelaskan pemilih, dekoder, dan penjumlah, serta kenapa jalur yang paling lambat menentukan kecepatan sebuah rangkaian. ¦ This chapter explains selectors, decoders and adders, and why the slowest path decides the speed of a circuit.', String.raw`
. Di [bab tentang gerbang](#/chips/lessons/bit-gerbang) kita melihat bahwa setiap fungsi logika bisa disusun dari gerbang. Sekarang kita menyusun blok-blok yang benar-benar dipakai di dalam chip: memilih, mencari, dan menjumlahkan. Di bab ini rangkaiannya belum mengingat apa pun. ¦ In the [chapter on gates](#/chips/lessons/bit-gerbang) we saw that every logical function can be built from gates. Now we build the blocks that are actually used inside a chip: choosing, finding and adding. In this chapter the circuits do not yet remember anything.
: Rangkaian kombinasional ¦ Combinational circuit :: Rangkaian tanpa ingatan. Keluarannya hanya bergantung pada masukannya saat ini. ¦ A circuit without memory. Its output depends only on its present inputs.
: Tunda rambat ¦ Propagation delay :: Waktu dari perubahan masukan sampai keluaran menunjukkan nilai yang benar. Untuk satu gerbang biasanya belasan sampai puluhan pikodetik (1 ps = $10^{-12}$ s). ¦ The time from a change of the input until the output shows the right value. For one gate it is typically tens of picoseconds or less (1 ps = $10^{-12}$ s).
. Kalau kamu memprogram, rangkaian kombinasional mirip fungsi tanpa efek samping. Tetapi ada satu perbedaan besar. Baris-baris sebuah program dijalankan satu per satu. Semua gerbang di sebuah rangkaian bekerja **terus-menerus dan bersamaan**. Setelah masukannya berubah, perubahan itu merambat dari gerbang ke gerbang, dan keluarannya baru boleh dipercaya setelah semuanya tenang. ¦ If you program, a combinational circuit is like a function without side effects. But there is one large difference. The lines of a program run one after another. All the gates of a circuit work **all the time and at once**. After its input changes, the change travels from gate to gate, and the output may be trusted only once everything has settled.
# Memilih: multiplexer ¦ Choosing: the multiplexer
. Di sebuah program kita memilih dengan ‹if›. Di sebuah rangkaian pilihan itu adalah sebuah blok tersendiri. ¦ In a program we choose with ‹if›. In a circuit that choice is a block of its own.
: Multiplexer (mux) ¦ Multiplexer (mux) :: Rangkaian yang meneruskan salah satu dari beberapa masukannya ke keluaran. Masukan lain, yang disebut sinyal pilih, menentukan yang mana. ¦ A circuit that passes one of its several inputs on to its output. Another input, called the select signal, decides which one.
. Dengan dua masukan $a$ dan $b$, dan sinyal pilih $s$: ¦ With two inputs $a$ and $b$, and the select signal $s$:
= y=s\,a+\bar s\,b
. Kalau $s=1$ suku pertama memberi $a$ dan suku kedua nol. Kalau $s=0$ sebaliknya. Di kode ini ditulis ‹y = s ? a : b›. ¦ If $s=1$ the first term gives $a$ and the second is zero. If $s=0$ it is the other way round. In code this is written ‹y = s ? a : b›.
. Di sinilah kebiasaan dari pemrograman bisa menyesatkan. Tulis ‹y = s ? a + b : a - b›. Sebuah program menghitung salah satu dari keduanya. Di sebuah rangkaian penjumlah **dan** pengurangnya ada, keduanya selalu bekerja, dan mux hanya memilih hasil yang mana yang diteruskan. Tidak ada yang dilewati. ¦ This is where a habit from programming can mislead. Write ‹y = s ? a + b : a - b›. A program computes one of the two. In a circuit both the adder **and** the subtractor exist, both always work, and the mux only chooses which result is passed on. Nothing is skipped.
. Karena itu sebuah rangkaian tidak dinilai dari banyaknya instruksi, tetapi dari **luasnya** di atas silikon dan dari **tundanya**. Contoh di atas bisa dibuat lebih kecil. Dari komplemen dua kita tahu bahwa ‹a - b› sama dengan ‹a + ~b + 1›. Jadi satu penjumlah cukup untuk keduanya, kalau di depan masukan $b$ kita taruh sebuah mux yang memilih antara $b$ dan ‹~b›. ¦ That is why a circuit is not judged by its number of instructions, but by its **area** on the silicon and by its **delay**. The example above can be made smaller. From two's complement we know that ‹a - b› equals ‹a + ~b + 1›. So one adder is enough for both, if in front of its input $b$ we put a mux that chooses between $b$ and ‹~b›.
# Blok lain yang selalu muncul ¦ Other blocks that turn up everywhere
. Empat blok berikut ada di hampir setiap chip. Beberapa kata di kolom terakhir baru dijelaskan nanti, tetapi namanya sudah bisa menunjukkan untuk apa blok itu. ¦ The next four blocks are found in almost every chip. Some words in the last column are explained only later, but the names already show what the block is for.
: One-hot ¦ One-hot :: Pola bit yang tepat satu bitnya bernilai 1, misalnya ‹00100›. ¦ A bit pattern in which exactly one bit is 1, such as ‹00100›.
| Blok ¦ Block | Yang dilakukannya ¦ What it does | Dipakai untuk ¦ Used for |
| Dekoder ¦ Decoder | Menerima bilangan $n$ bit dan menyalakan tepat satu dari $2^n$ kabel (one-hot) ¦ Receives an $n$-bit number and switches on exactly one of $2^n$ wires (one-hot) | Memilih satu baris memori dari alamatnya ¦ Choosing one row of a memory from its address |
| Priority encoder ¦ Priority encoder | Menerima banyak kabel permintaan, dan memberi nomor dari yang prioritasnya tertinggi ¦ Receives many request wires, and gives the number of the one with the highest priority | Memutuskan siapa yang dilayani dulu ¦ Deciding who is served first |
| Pembanding ¦ Comparator | Mengatakan apakah dua bilangan sama, atau yang satu lebih kecil. Biasanya dibuat dari sebuah pengurang ¦ Says whether two numbers are equal, or one is smaller. Usually made from a subtractor | Percabangan di prosesor ¦ Branches in a processor |
| Barrel shifter ¦ Barrel shifter | Menggeser sebuah bilangan sejauh berapa pun sekaligus, dengan $\log_2n$ lapis mux yang menggeser 1, 2, 4, 8, … tempat ¦ Shifts a number by any amount at once, with $\log_2n$ layers of muxes that shift by 1, 2, 4, 8, … places | Instruksi geser di prosesor ¦ Shift instructions in a processor |
# Menjumlahkan ¦ Adding
. Kita menjumlahkan bilangan biner seperti di sekolah: dari kanan ke kiri, dan menyimpan satu kalau perlu. Di setiap tempat ada tiga bit yang dijumlahkan, yaitu dua angka dan simpanan dari kanan. ¦ We add binary numbers as we did at school: from right to left, carrying one where needed. In every place three bits are added, the two digits and the carry from the right.
: Full adder ¦ Full adder :: Rangkaian yang menjumlahkan tiga bit, $a$, $b$, dan simpanan $c$. Ia mengeluarkan bit hasil $s$ dan simpanan $c'$ untuk tempat di kirinya. ¦ A circuit that adds three bits, $a$, $b$ and the carry $c$. It outputs the sum bit $s$ and the carry $c'$ for the place to its left.
= s=a\oplus b\oplus c\qquad c'=ab+c\,(a\oplus b)
. Bit hasilnya 1 kalau banyaknya angka 1 di antara ketiganya ganjil. Simpanannya 1 kalau paling sedikit dua dari mereka 1. Itu fungsi suara terbanyak dari bab sebelumnya. ¦ The sum bit is 1 if the number of ones among the three is odd. The carry is 1 if at least two of them are 1. That is the majority function of the previous chapter.
. Kalau $n$ full adder dirangkai, kita dapat penjumlah $n$ bit. Rangkaian yang paling sederhana ini disebut **ripple-carry adder**, karena simpanannya harus merambat dari tempat ke tempat. Di kasus terburuk, misalnya $0111+0001$, simpanan dari bit yang paling kanan mengubah bit yang paling kiri. Jadi tundanya tumbuh sebanding dengan $n$. ¦ If $n$ full adders are chained, we get an $n$-bit adder. This simplest circuit is called a **ripple-carry adder**, because its carry must travel from place to place. In the worst case, for example $0111+0001$, the carry from the rightmost bit changes the leftmost one. So the delay grows in proportion to $n$.
= t_{\text{ripple}}\approx n\,t_{\text{carry}}
# Menghitung simpanan lebih cepat ¦ Computing the carry faster
. Untuk 64 bit menunggu 64 tempat terlalu lama. Bisakah kita tahu simpanannya tanpa menunggu? Untuk setiap tempat $i$ ada dua pertanyaan yang bisa dijawab langsung dari $a_i$ dan $b_i$. ¦ For 64 bits, waiting for 64 places takes too long. Can we know the carry without waiting? For every place $i$ there are two questions that can be answered directly from $a_i$ and $b_i$.
: Generate dan propagate ¦ Generate and propagate :: Tempat $i$ **membuat** simpanan sendiri kalau $g_i=a_ib_i=1$. Ia **meneruskan** simpanan yang datang dari kanan kalau $p_i=a_i\oplus b_i=1$. ¦ Place $i$ **generates** a carry of its own if $g_i=a_ib_i=1$. It **propagates** a carry that comes from the right if $p_i=a_i\oplus b_i=1$.
. Pertanyaan yang sama bisa diajukan untuk sekelompok tempat yang berdampingan. Misalkan kelompok kiri punya $(G,P)$ dan kelompok di kanannya $(G',P')$. Bersama keduanya membuat simpanan kalau yang kiri membuatnya, atau yang kanan membuatnya dan yang kiri meneruskannya. Keduanya bersama meneruskan kalau masing-masing meneruskan: ¦ The same questions can be asked of a group of neighbouring places. Let the left group have $(G,P)$ and the group to its right $(G',P')$. Together they generate a carry if the left one generates it, or if the right one generates it and the left one propagates it. Together they propagate if each of them does:
= (G,P)\circ(G',P')=(G+P\,G',\ P\,P')
{! Penggabungan $(G,P)\circ(G',P')=(G+PG',\,PP')$ bersifat asosiatif: urutan penggabungannya tidak mengubah hasilnya. ¦ The combination $(G,P)\circ(G',P')=(G+PG',\,PP')$ is associative: the order of combining does not change the result.
. **Asumsi:** tiga kelompok yang berdampingan dari kiri ke kanan punya $(G_1,P_1)$, $(G_2,P_2)$, dan $(G_3,P_3)$. ¦ **Assumption:** three neighbouring groups from left to right have $(G_1,P_1)$, $(G_2,P_2)$ and $(G_3,P_3)$.
. **Langkah 1: gabungkan dua yang kiri dulu.** Hasilnya $(G_1+P_1G_2,\ P_1P_2)$. Digabung dengan yang ketiga: ¦ **Step 1: combine the two on the left first.** The result is $(G_1+P_1G_2,\ P_1P_2)$. Combined with the third:
= (G_1+P_1G_2+P_1P_2G_3,\ P_1P_2P_3)
. **Langkah 2: gabungkan dua yang kanan dulu.** Hasilnya $(G_2+P_2G_3,\ P_2P_3)$. Gabungkan yang pertama dengannya: ¦ **Step 2: combine the two on the right first.** The result is $(G_2+P_2G_3,\ P_2P_3)$. Combine the first one with it:
= (G_1+P_1(G_2+P_2G_3),\ P_1P_2P_3)
. Kalau kurungnya dibuka, keduanya sama. $\blacksquare$ ¦ If we multiply out the bracket, the two are the same. $\blacksquare$
. **Artinya.** Kita boleh menggabungkan kelompok berpasang-pasangan, lalu pasangan dari pasangan, seperti pohon. Untuk 64 tempat hanya perlu 6 tingkat. Di pemrograman kamu mengenal gagasan ini sebagai parallel prefix sum. ¦ **What it means.** We may combine the groups in pairs, then pairs of pairs, like a tree. For 64 places only 6 levels are needed. In programming you know this idea as a parallel prefix sum.
. **Batas berlakunya:** gerbang dengan banyak cabang keluaran dan kabel yang panjang juga memerlukan waktu, jadi pohonnya lebih besar dan keuntungannya sedikit lebih kecil dari hitungan ini. ¦ **Where it stops:** gates that drive many others and long wires take time as well, so the tree is larger and the gain slightly smaller than this count.
}
. Penjumlah yang memakai cara ini disebut **carry-lookahead adder**. Tundanya tumbuh seperti $\log n$, dan bukan seperti $n$. ¦ An adder that uses this method is called a **carry-lookahead adder**. Its delay grows like $\log n$, and not like $n$.
# Jalur kritis ¦ The critical path
. Di sebuah rangkaian ada banyak jalan dari masukan ke keluaran, dan setiap jalan punya tundanya sendiri. Kita harus menunggu yang paling lama. ¦ In a circuit there are many ways from the inputs to the outputs, and every way has its own delay. We must wait for the slowest.
: Jalur kritis ¦ Critical path :: Jalan dengan tunda terbesar dari masukan ke keluaran. Ia menentukan seberapa cepat rangkaian itu boleh dipakai. ¦ The way with the largest delay from an input to an output. It decides how fast the circuit may be used.
. Mempercepat jalan yang lain tidak ada gunanya. Karena itu orang yang mempercepat sebuah rangkaian selalu mulai dengan mencari jalur kritisnya. ¦ Speeding up any other way is useless. That is why anyone who speeds up a circuit always begins by finding its critical path.
{= Tunda sebuah penjumlah. Satu tingkat simpanan memerlukan 50 ps. Berapa tunda sebuah ripple-carry adder dengan 64 bit, dan kira-kira berapa untuk pohon lookahead, kalau satu tingkat pohonnya juga 50 ps? ¦ The delay of an adder. One carry stage takes 50 ps. What is the delay of a 64-bit ripple-carry adder, and roughly what is it for a lookahead tree, if one level of the tree also takes 50 ps?
. **Ripple:** $64\times50=3200$ ps, jadi 3.2 ns. ¦ **Ripple:** $64\times50=3200$ ps, so 3.2 ns.
. **Pohon:** $\log_264=6$ tingkat, jadi $6\times50=300$ ps, ditambah sedikit untuk menghitung $g_i$, $p_i$, dan bit hasilnya. ¦ **Tree:** $\log_264=6$ levels, so $6\times50=300$ ps, plus a little for computing $g_i$, $p_i$ and the sum bits.
. **Artinya.** Dengan ripple rangkaian ini dipakai paling cepat sekitar 300 juta kali per detik. Prosesor modern memerlukan beberapa miliar. ¦ **What it means.** With ripple this circuit can be used at most about 300 million times per second. Modern processors need several billion.
}
# Glitch: nilai yang salah sebentar ¦ Glitches: values that are wrong for a moment
. Selama sinyal masih merambat, keluaran bisa menunjukkan nilai yang tidak pernah kita maksudkan. ¦ While signals are still travelling, the output can show a value that we never meant.
: Glitch ¦ Glitch :: Perubahan singkat di sebuah keluaran yang terjadi karena sinyal-sinyal tiba pada waktu yang sedikit berbeda. ¦ A short change of an output that happens because signals arrive at slightly different times.
. Ambil lagi mux $y=sa+\bar sb$, dengan $a=b=1$. Menurut rumusnya $y$ selalu 1. Tetapi $\bar s$ dibuat dari $s$ oleh sebuah gerbang NOT, jadi ia berubah sedikit lebih lambat. Kalau $s$ turun dari 1 ke 0, sebentar $s$ sudah 0 tetapi $\bar s$ belum 1. Saat itu kedua sukunya nol. ¦ Take the mux $y=sa+\bar sb$ again, with $a=b=1$. By its formula $y$ is always 1. But $\bar s$ is made from $s$ by a NOT gate, so it changes slightly later. If $s$ falls from 1 to 0, for a moment $s$ is already 0 while $\bar s$ is not yet 1. At that moment both terms are zero.
~ s 1..0....
~ s_n 0...1...
~ y 1..01...
% Glitch di mux: ‹s_n› adalah negasi ‹s› yang terlambat sebentar. ¦ A glitch in a mux: ‹s_n› is the inverse of ‹s›, a little late.
. Gambar seperti ini disebut waveform. Setiap baris adalah satu sinyal, dan waktu berjalan ke kanan. Garis yang tinggi berarti 1, dan garis yang rendah 0. ¦ A picture like this is called a waveform. Every row is one signal, and time runs to the right. A high line means 1, and a low line 0.
. Suku konsensus $ab$ dari bab sebelumnya akan menutup lubang ini. Tetapi biasanya kita memakai jalan keluar yang lebih sederhana: biarkan sinyalnya bergejolak, dan **baca hasilnya nanti**, setelah semuanya tenang. Clock memberi tahu kapan “nanti” itu. Itulah isi [bab tentang register dan clock](#/chips/lessons/sekuensial). ¦ The consensus term $ab$ of the previous chapter would close this hole. But usually we use a simpler way out: let the signals wobble, and **read the result later**, once everything has settled. The clock tells us when “later” is. That is the subject of the [chapter on registers and the clock](#/chips/lessons/sekuensial).
! Dari sini ada satu aturan: jangan pernah memakai keluaran logika kombinasional sebagai clock, atau sebagai sinyal reset yang bekerja seketika. Sinyal seperti itu tidak menunggu sampai tenang, jadi setiap glitch langsung berakibat. ¦ One rule follows from this: never use the output of combinational logic as a clock, or as a reset signal that acts at once. Such signals do not wait until things have settled, so every glitch takes effect immediately.
# Ringkasan ¦ Summary
| Blok atau gagasan ¦ Block or idea | Isinya ¦ What it says |
| Mux ¦ Mux | $y=sa+\bar sb$, dan kedua cabangnya selalu dihitung ¦ $y=sa+\bar sb$, and both branches are always computed |
| Full adder ¦ Full adder | $s=a\oplus b\oplus c$ dan $c'=ab+c(a\oplus b)$ ¦ $s=a\oplus b\oplus c$ and $c'=ab+c(a\oplus b)$ |
| Ripple dan lookahead ¦ Ripple and lookahead | Tunda sebanding dengan $n$, atau dengan $\log n$ ¦ Delay in proportion to $n$, or to $\log n$ |
| Jalur kritis ¦ Critical path | Jalan yang paling lama menentukan kecepatannya ¦ The slowest way decides the speed |
| Glitch ¦ Glitch | Nilai salah sesaat, jadi baca hasilnya setelah tenang ¦ A momentary wrong value, so read the result after it has settled |
# Tantangan ¦ Challenges
{ **Siapa yang dilayani dulu?** Empat blok meminta giliran dengan kabel $r_3,r_2,r_1,r_0$, dan $r_3$ punya prioritas tertinggi. Rancang sebuah priority encoder. Keluarannya adalah $v$, yang bernilai 1 kalau ada permintaan, dan nomor pemenangnya dalam dua bit, $n_1n_0$. Lalu cari versi yang mengeluarkan pemenangnya sebagai pola one-hot dengan satu trik aritmetika. ¦ **Who is served first?** Four blocks ask for a turn on the wires $r_3,r_2,r_1,r_0$, and $r_3$ has the highest priority. Design a priority encoder. Its outputs are $v$, which is 1 if there is any request, and the winner's number in two bits, $n_1n_0$. Then find a version that outputs the winner as a one-hot pattern, using one arithmetic trick.
. **Langkah 1: ada permintaan?** $v$ adalah OR dari semuanya. Bit $n_1$ bernilai 1 untuk pemenang nomor 3 dan 2, jadi kalau salah satu dari mereka meminta: ¦ **Step 1: any request?** $v$ is the OR of them all. The bit $n_1$ is 1 for winners 3 and 2, so if either of those asks:
= v=r_3+r_2+r_1+r_0\qquad n_1=r_3+r_2
. **Langkah 2: bit yang terendah.** $n_0$ bernilai 1 untuk pemenang nomor 3 dan 1. Nomor 1 hanya menang kalau $r_3=r_2=0$. Kasus $r_3=1$ sudah tercakup oleh suku pertama, jadi $r_3$ boleh dihilangkan dari suku kedua: ¦ **Step 2: the lowest bit.** $n_0$ is 1 for winners 3 and 1. Number 1 wins only if $r_3=r_2=0$. The case $r_3=1$ is already covered by the first term, so $r_3$ may be dropped from the second:
= n_0=r_3+\bar r_2\,r_1
. **Langkah 3: trik one-hot.** Misalkan prioritas tertinggi ada di bit yang paling **rendah**. Maka ‹r & (~r + 1)›, atau singkatnya ‹r & -r›, hanya menyisakan angka 1 yang terendah. Membalik ‹r› mengubah nol-nol di bawahnya menjadi satu. Penambahan 1 lalu merambat melewati mereka dan berhenti tepat di tempat itu. Semua bit di atasnya tetap terbalik, jadi AND dengan ‹r› memberi nol di sana. ¦ **Step 3: the one-hot trick.** Suppose the highest priority is at the **lowest** bit. Then ‹r & (~r + 1)›, in short ‹r & -r›, leaves only the lowest 1. Inverting ‹r› turns the zeros below it into ones. Adding 1 then travels through them and stops exactly at that place. All bits above stay inverted, so the AND with ‹r› gives zero there.
. Kalau bit yang tertinggi harus menang, balikkan dulu urutan kabelnya. Itu gratis, karena di sebuah chip hanya kabelnya yang disilangkan. ¦ If the highest bit should win, reverse the order of the wires first. That is free, because on a chip only the wires cross over.
}
{ **Olimpiade: jarak dua titik di layar.** Sebuah layar terdiri dari $H$ baris dan $W$ kolom piksel. Tepat dua piksel berwarna hitam (bernilai 1), dan yang lain putih (0). Jarak Manhattan di antara dua piksel adalah selisih barisnya ditambah selisih kolomnya. Rancang sebuah rangkaian kombinasional yang mengeluarkan 1 tepat kalau jarak kedua piksel hitam itu sama dengan bilangan $K$ yang diketahui. Setelah semua baris dan semua kolom digabung dengan OR, banyaknya gerbang harus sebanding dengan $H+W$. ¦ **Olympiad: the distance of two points on a screen.** A screen has $H$ rows and $W$ columns of pixels. Exactly two pixels are black (value 1), and the others are white (0). The Manhattan distance of two pixels is the difference of their rows plus the difference of their columns. Design a combinational circuit that outputs 1 exactly if the distance of the two black pixels equals a given number $K$. Once all rows and all columns have been combined by OR, the number of gates must be proportional to $H+W$.
. Sumber: [IOI 2019, Vision Program](https://dmoj.ca/problem/ioi19p5), ditulis dengan kata-kata kita sendiri, dan dengan batas gerbang yang lebih ketat dari kami. ¦ Source: [IOI 2019, Vision Program](https://dmoj.ca/problem/ioi19p5), written in our own words, with a tighter limit on gates that we added.
. **Langkah 1: pisahkan baris dan kolom.** Tulis $R_i$ untuk OR dari semua piksel di baris $i$, dan $C_j$ untuk OR dari kolom $j$. Kalau kedua titik ada di baris $i_1$ dan $i_2$ serta kolom $j_1$ dan $j_2$, jaraknya $\lvert i_1-i_2\rvert+\lvert j_1-j_2\rvert$. Suku yang pertama bisa didapat dari $R$ saja. Membandingkan semua pasangan baris memerlukan sekitar $H^2/2$ gerbang, dan itu terlalu banyak. ¦ **Step 1: separate rows and columns.** Write $R_i$ for the OR of all pixels in row $i$, and $C_j$ for the OR of column $j$. If the two points are in rows $i_1$ and $i_2$ and columns $j_1$ and $j_2$, the distance is $\lvert i_1-i_2\rvert+\lvert j_1-j_2\rvert$. The first term can be found from $R$ alone. Comparing all pairs of rows takes about $H^2/2$ gates, and that is too many.
. **Langkah 2: ubah jarak menjadi hitungan.** Di antara baris $i$ dan $i+1$ ada sebuah celah. Tanyakan apakah ada titik di atas celah itu **dan** titik di bawahnya: ¦ **Step 2: turn the distance into a count.** Between row $i$ and row $i+1$ there is a gap. Ask whether there is a point above that gap **and** a point below it:
= T_i=(R_0+\dots+R_i)\,(R_{i+1}+\dots+R_{H-1})
. $T_i=1$ tepat kalau celah itu ada di antara kedua titik. Jadi banyaknya angka 1 di antara semua $T_i$ adalah $\lvert i_1-i_2\rvert$. Kalau kedua titik ada di baris yang sama, tidak ada celah di antara mereka, dan hitungannya 0 tanpa perlakuan khusus. ¦ $T_i=1$ exactly if that gap lies between the two points. So the number of ones among all $T_i$ is $\lvert i_1-i_2\rvert$. If both points are in the same row there is no gap between them, and the count is 0 without any special treatment.
. **Langkah 3: hitung gerbangnya.** OR dari baris 0 sampai $i$ didapat dari yang sebelumnya dengan satu gerbang lagi. Hal yang sama berlaku dari bawah. Jadi semua $T_i$ memerlukan sekitar $3H$ gerbang. ¦ **Step 3: count the gates.** The OR of rows 0 to $i$ follows from the previous one with one more gate. The same holds from below. So all the $T_i$ take about $3H$ gates.
. **Langkah 4: jumlahkan angka 1-nya.** Kumpulkan $T$ dari baris dan kolom, bersama $H+W-2$ bit. Sebuah pohon full adder menghitung banyaknya angka 1 dengan kurang dari satu full adder, atau 5 gerbang, per bit. Akhirnya bandingkan hasilnya dengan $K$. ¦ **Step 4: add up the ones.** Collect the $T$ of rows and columns, $H+W-2$ bits together. A tree of full adders counts the ones with less than one full adder, or 5 gates, per bit. Finally compare the result with $K$.
. **Artinya.** Seluruhnya sebanding dengan $H+W$. Trik yang sama, mengubah jarak menjadi banyaknya celah, juga berguna di pengolahan gambar. ¦ **What it means.** The total is proportional to $H+W$. The same trick, turning a distance into a number of gaps, is also useful in image processing.
}
{ **Olimpiade: menghitung pengaturan gerbang.** Sebuah **gerbang ambang** punya beberapa masukan dan sebuah parameter $k$. Keluarannya 1 kalau paling sedikit $k$ masukannya bernilai 1. Dengan $c$ masukan, $k$ boleh dipilih dari 1 sampai $c$. Gerbang akar punya tiga masukan: keluaran gerbang A, keluaran gerbang B, dan sebuah sensor yang bernilai 1. Gerbang A punya dua sensor, dengan nilai 1 dan 0. Gerbang B punya empat sensor, dengan nilai 1, 1, 1, dan 0. Dari semua cara memilih parameter ketiga gerbang, berapa yang membuat gerbang akar mengeluarkan 1? Dan apa yang terjadi kalau satu sensor di B dimatikan? ¦ **Olympiad: counting the settings of gates.** A **threshold gate** has several inputs and a parameter $k$. Its output is 1 if at least $k$ of its inputs are 1. With $c$ inputs, $k$ may be chosen from 1 to $c$. The root gate has three inputs: the output of gate A, the output of gate B, and a sensor with value 1. Gate A has two sensors, with the values 1 and 0. Gate B has four sensors, with the values 1, 1, 1 and 0. Of all ways to choose the parameters of the three gates, how many make the root gate output 1? And what happens if one of B's sensors is switched off?
. Sumber: [IOI 2022, Digital Circuit](https://www2.ioi-jp.org/ioi/2022/tasks/day2/circuit-en.pdf), ditulis dengan kata-kata kita sendiri. Di soal aslinya ada sampai 100 000 sensor yang nilainya terus berubah. Contoh kecil ini dari kami. ¦ Source: [IOI 2022, Digital Circuit](https://www2.ioi-jp.org/ioi/2022/tasks/day2/circuit-en.pdf), written in our own words. In the original there are up to 100,000 sensors whose values keep changing. This small example is ours.
. **Langkah 1: ganti hitungan dengan peluang.** Pilih setiap $k$ secara acak, semua sama mungkin. Kalau $m$ dari $c$ masukan bernilai 1, gerbangnya menyala untuk $k=1,\dots,m$, jadi dengan peluang $\frac mc$. ¦ **Step 1: replace the count by a probability.** Choose every $k$ at random, all equally likely. If $m$ of the $c$ inputs are 1, the gate is on for $k=1,\dots,m$, so with probability $\frac mc$.
. **Langkah 2: rata-ratakan.** Kalau $m$ sendiri acak, peluangnya $\frac{E[m]}c$. Harapan boleh dijumlahkan, jadi $E[m]$ adalah jumlah peluang dari semua masukan. Peluang sebuah gerbang untuk menyala jadi **rata-rata** dari peluang masukan-masukannya. ¦ **Step 2: average.** If $m$ itself is random, the probability is $\frac{E[m]}c$. Expectations may be added, so $E[m]$ is the sum of the probabilities of all the inputs. The probability that a gate is on is therefore the **mean** of the probabilities of its inputs.
. **Langkah 3: hitung.** A punya $\frac12$ dan B punya $\frac34$: ¦ **Step 3: compute.** A has $\frac12$ and B has $\frac34$:
= P=\frac13\left(\frac12+\frac34+1\right)=\frac34
. Seluruhnya ada $3\cdot2\cdot4=24$ pengaturan, jadi 18 di antaranya menyalakan akarnya. ¦ There are $3\cdot2\cdot4=24$ settings in all, so 18 of them switch the root on.
. **Langkah 4: satu sensor berubah.** Sebuah sensor yang menyala menyumbang hasil kali dari $c$ semua gerbang yang **tidak** ada di jalannya ke akar. Sensor di B menyumbang $c_A=2$. Kalau ia dimatikan, 18 turun menjadi 16. ¦ **Step 4: one sensor changes.** A sensor that is on contributes the product of $c$ over all gates that are **not** on its way to the root. A sensor of B contributes $c_A=2$. If it is switched off, 18 falls to 16.
. **Artinya.** Sumbangan setiap sensor tetap, berapa pun nilai sensor yang lain. Jadi setelah perubahan kita hanya perlu memperbarui sebuah jumlah, misalnya di sebuah segment tree, dan tidak menghitung semuanya lagi. ¦ **What it means.** The contribution of every sensor is fixed, whatever the values of the others. So after a change we only need to update a sum, for example in a segment tree, and not compute everything again.
}
? Di perangkat keras, apa yang terjadi dengan cabang yang tidak dipilih di ‹s ? f : g›? ¦ In hardware, what happens to the branch that is not chosen in ‹s ? f : g›?
+ Ia tetap dihitung, dan hasilnya hanya tidak diteruskan ¦ It is still computed, and its result is just not passed on
- Ia dilewati supaya rangkaiannya lebih cepat ¦ It is skipped to make the circuit faster
- Ia dihitung di ketukan clock yang berikutnya ¦ It is computed in the next clock beat
- Kabelnya diputus sampai ia dipilih lagi ¦ Its wires are cut until it is chosen again
^ Rangkaiannya ada secara fisik dan selalu bekerja. Untuk mematikannya, misalnya untuk menghemat daya, perlu usaha tersendiri. ¦ The circuit physically exists and always works. Switching it off, for example to save power, takes extra effort.
? Sebuah ripple-carry adder punya tunda simpanan 50 ps per bit. Kira-kira berapa tundanya untuk 64 bit? ¦ A ripple-carry adder has a carry delay of 50 ps per bit. About how large is its delay for 64 bits?
+ 3.2 ns
- 1.6 ns
- 1.65 ns
- 6.4 ns
^ Tundanya tumbuh linear: 64 × 50 ps = 3.2 ns. Dengan pohon lookahead penggandaan lebarnya hanya menambah satu tingkat. ¦ The delay grows linearly: 64 × 50 ps = 3.2 ns. With a lookahead tree, doubling the width adds only one level.
? Sifat apa yang membuat simpanan bisa dihitung dengan sebuah pohon? ¦ Which property allows carries to be computed with a tree?
+ Penggabungan pasangan (G, P) bersifat asosiatif ¦ Combining the pairs (G, P) is associative
- Penjumlahan dua bilangan bersifat komutatif ¦ Adding two numbers is commutative
- Simpanan di bit yang genap selalu nol ¦ Carries at even bits are always zero
- XOR adalah kebalikan dari dirinya sendiri ¦ XOR is its own inverse
^ Asosiatif berarti tanda kurungnya boleh ditaruh di mana saja. Jadi penggabungannya bisa disusun seimbang. ¦ Associative means that the brackets may be put anywhere. So the combining can be arranged in a balanced way.
? Berapa keluaran yang dimiliki sebuah dekoder dengan masukan 5 bit, dan berapa yang bernilai 1? ¦ How many outputs does a decoder with a 5-bit input have, and how many of them are 1?
+ 32 keluaran, satu bernilai 1 ¦ 32 outputs, one of them 1
- 5 keluaran, satu bernilai 1 ¦ 5 outputs, one of them 1
- 32 keluaran, lima bernilai 1 ¦ 32 outputs, five of them 1
- 10 keluaran, dua bernilai 1 ¦ 10 outputs, two of them 1
^ Lima bit membentuk $2^5=32$ bilangan. Dekoder seperti ini memilih satu dari 32 register di sebuah prosesor RISC-V. ¦ Five bits form $2^5=32$ numbers. A decoder like this picks one of the 32 registers in a RISC-V processor.
? Kenapa glitch di logika kombinasional biasanya tidak berbahaya kalau rancangannya memakai clock? ¦ Why are glitches in combinational logic usually harmless if the design uses a clock?
+ Karena hasilnya baru dibaca setelah semua sinyal tenang ¦ Because the result is read only after all signals have settled
- Karena alat sintesis menghapus semua glitch ¦ Because the synthesis tool removes all glitches
- Karena glitch hanya ada di dalam simulator ¦ Because glitches exist only in a simulator
- Karena sebuah glitch selalu lebih kecil dari satu volt ¦ Because a glitch is always smaller than one volt
^ Clock itu sendiri dan reset yang bekerja seketika adalah pengecualian. Keduanya bereaksi kapan saja, juga pada sebuah glitch. ¦ The clock itself and a reset that acts at once are the exceptions. Both react at any moment, to a glitch as well.
? Bagaimana satu penjumlah bisa dipakai untuk ‹a + b› dan juga ‹a - b›? ¦ How can one adder be used for ‹a + b› and also for ‹a - b›?
+ XOR setiap bit b dengan sinyal sub, dan pakai sub sebagai simpanan masuk ¦ XOR every bit of b with a signal sub, and use sub as the carry in
- Balikkan semua bit a, lalu tambahkan b ¦ Invert all bits of a, and then add b
- Hitung a + b, lalu balikkan semua bit hasilnya ¦ Compute a + b, and then invert all bits of the result
- Tukar a dan b kalau sub bernilai 1 ¦ Swap a and b if sub is 1
^ XOR dengan 1 membalik sebuah bit, dan XOR dengan 0 membiarkannya. Kalau sub = 1 yang dihitung a + ~b + 1 = a − b. ¦ XOR with 1 inverts a bit, and XOR with 0 leaves it alone. If sub = 1, what is computed is a + ~b + 1 = a − b.
`),

lesson('sekuensial', 'digital', 'Register, clock, dan timing ¦ Registers, clocks and timing', 'Setup, hold, slack, dan kenapa desain punya batas frekuensi. ¦ Setup, hold, slack, and why a design has a top frequency.', String.raw`
. Flip-flop D menyalin masukannya ke keluaran **hanya pada tepi naik clock**, lalu memegangnya sampai tepi berikutnya. Itu satu bit ingatan, dan itu juga yang membuat seluruh chip bergerak serempak. ¦ A D flip-flop copies its input to its output **only at the rising clock edge**, then holds it until the next one. That is one bit of memory, and it is also what makes a whole chip move in step.
~ clk p.......
~ d 0.1.01..
~ q 0..1.01.
% ‹q› selalu tertinggal satu tepi: yang disalin adalah nilai ‹d› sesaat **sebelum** tepi. ¦ ‹q› is always one edge behind: what gets copied is ‹d› just **before** the edge.
. Bacaan paling berguna dari gambar itu: pada sebuah tepi, semua flip-flop membaca nilai **lama**, dan semua nilai baru muncul bersamaan sesudahnya. Ini nanti menjelaskan kenapa Verilog punya dua macam penugasan. ¦ The most useful reading of this picture: at an edge, all flip-flops read the **old** values, and all new values appear together afterwards. This will explain why Verilog has two kinds of assignment.
# Setup dan hold ¦ Setup and hold
@ reg Data harus menempuh logika dan tiba sebelum tepi berikutnya. ¦ Data must cross the logic and arrive before the next edge.
. Flip-flop butuh masukannya tenang sebentar sebelum tepi (**setup**, $t_{su}$) dan sebentar sesudahnya (**hold**, $t_h$). Dari tepi sampai ‹Q› berubah ada jeda $t_{cq}$. ¦ A flip-flop needs its input stable for a moment before the edge (**setup**, $t_{su}$) and a moment after it (**hold**, $t_h$). From the edge until ‹Q› changes there is a delay $t_{cq}$.
= T \ge t_{cq} + t_{\text{logic,max}} + t_{su} - t_{\text{skew}}
= t_{cq} + t_{\text{logic,min}} \ge t_h + t_{\text{skew}}
. $t_{\text{skew}}$ adalah seberapa telat clock sampai di register tujuan dibanding asal. Skew positif menolong setup dan **merugikan** hold. **Slack** adalah sisa waktunya: positif berarti lolos. ¦ $t_{\text{skew}}$ is how much later the clock reaches the destination register than the source. Positive skew helps setup and **hurts** hold. **Slack** is the time left over: positive means it passes.
! Perhatikan: $T$ nggak ada di persamaan hold. Pelanggaran setup bisa disembuhkan dengan melambatkan clock. Pelanggaran hold nggak bisa disembuhkan dengan clock apa pun, chipnya mati. ¦ Note that $T$ does not appear in the hold equation. A setup violation can be cured by slowing the clock. A hold violation cannot be cured by any clock: the chip is dead.
# Contoh hitungan ¦ Worked example
. $t_{cq}=0.10$, $t_{su}=0.10$, $t_h=0.05$ ns. Logika terlama 1.50 ns, tercepat 0.02 ns, skew +0.05 ns. ¦ $t_{cq}=0.10$, $t_{su}=0.10$, $t_h=0.05$ ns. Slowest logic 1.50 ns, fastest 0.02 ns, skew +0.05 ns.
= T_{\min}=0.10+1.50+0.10-0.05=1.65\ \text{ns}\;\Rightarrow\; f_{\max}=606\ \text{MHz}
= \text{hold slack}=(0.10+0.02)-(0.05+0.05)=+0.02\ \text{ns}
. Alat **static timing analysis** (STA) menghitung ini untuk jutaan jalur sekaligus, tanpa simulasi. Karena itu simulasi RTL biasanya mengabaikan jeda sama sekali: fungsi dan waktu diperiksa terpisah. ¦ **Static timing analysis** (STA) tools compute this for millions of paths at once, without simulation. That is why RTL simulation usually ignores delays entirely: function and timing are checked separately.
# Metastabilitas ¦ Metastability
. Kalau ‹d› berubah tepat di jendela setup-hold, flip-flop bisa tersangkut di tengah, bukan 0 bukan 1, untuk waktu yang nggak terbatas secara pasti, tapi peluangnya turun eksponensial. Rata-rata waktu antar kegagalan: ¦ If ‹d› changes inside the setup-hold window, the flip-flop can hang in the middle, neither 0 nor 1, for a time without a firm limit but with exponentially falling probability. Mean time between failures:
= \text{MTBF}=\frac{e^{t_r/\tau}}{T_w\,f_{clk}\,f_{data}}
. Dengan $\tau=T_w=20$ ps, $f_{clk}=500$ MHz, dan data berubah 50 juta kali per detik: kalau waktu pulih $t_r$ cuma 0.4 ns, MTBF-nya $e^{20}/(5\times10^5)\approx 970$ detik, alias rusak tiap 16 menit. Beri satu siklus penuh ($t_r\approx1.9$ ns) dan hasilnya sekitar $10^{35}$ detik. Satu flip-flop tambahan membeli semua itu. ¦ With $\tau=T_w=20$ ps, $f_{clk}=500$ MHz and data changing 50 million times a second: if the recovery time $t_r$ is only 0.4 ns, the MTBF is $e^{20}/(5\times10^5)\approx 970$ seconds, a failure every 16 minutes. Give it a full cycle ($t_r\approx1.9$ ns) and it becomes about $10^{35}$ seconds. One extra flip-flop buys all of that.
# Reset
. Register bangun dengan nilai nggak menentu, jadi butuh **reset**. Sinkron: reset dibaca di tepi clock seperti sinyal biasa. Asinkron: bekerja seketika, bahkan tanpa clock, tapi **pelepasannya** harus disinkronkan, kalau nggak sebagian register lepas satu siklus lebih dulu dari yang lain. ¦ Registers wake up with undefined values, so they need a **reset**. Synchronous: read at the clock edge like any signal. Asynchronous: acts at once, even without a clock, but its **release** must be synchronised, or some registers leave reset a cycle before others.
{ Sebuah jalur punya $t_{cq}+t_{su}=0.2$ ns dan logika 6.0 ns. Kamu boleh membaginya dengan register jadi $k$ tahap, tapi potongannya nggak bisa rata: potongan terbesar selalu 15% lebih lama dari rata-rata. Berapa tahap untuk 500 MHz, dan berapa latensinya? ¦ A path has $t_{cq}+t_{su}=0.2$ ns and 6.0 ns of logic. You may split it into $k$ stages with registers, but the cuts are never even: the largest piece is always 15% longer than average. How many stages reach 500 MHz, and what is the latency?
= 0.2+1.15\cdot\frac{6.0}{k}\le 2.0 \;\Rightarrow\; k\ge\frac{6.9}{1.8}=3.83
. Jadi $k=4$, dan $T_{\min}=0.2+6.9/4=1.925$ ns. Pada 500 MHz latensinya $4\times2.0=8.0$ ns, lebih lama dari 6.2 ns semula. Pipeline menambah **throughput**, bukan mempercepat satu data. ¦ So $k=4$, with $T_{\min}=0.2+6.9/4=1.925$ ns. At 500 MHz the latency is $4\times2.0=8.0$ ns, longer than the original 6.2 ns. A pipeline raises **throughput**; it does not speed up a single item.
}
{ Dua register membentuk loop. FF1 → FF2: logika 0.10 sampai 1.80 ns. FF2 → FF1: 0.05 sampai 1.10 ns. $t_{cq}=0.10$, $t_{su}=0.08$, $t_h=0.06$ ns. Kamu boleh sengaja menunda clock FF2 sebesar $\delta$. Berapa periode terkecil, dan apa yang membatasinya? ¦ Two registers form a loop. FF1 → FF2: logic of 0.10 to 1.80 ns. FF2 → FF1: 0.05 to 1.10 ns. $t_{cq}=0.10$, $t_{su}=0.08$, $t_h=0.06$ ns. You may delay FF2's clock on purpose by $\delta$. What is the smallest period, and what limits it?
= 1.98\le T+\delta,\qquad 1.28\le T-\delta \quad\Rightarrow\quad 2T\ge 3.26
. Setup saja mengizinkan $T=1.63$ ns dengan $\delta=0.35$. Perhatikan $\delta$ hilang saat dijumlahkan: **skew nggak pernah bisa mengalahkan rata-rata jeda di sebuah loop**. ¦ Setup alone allows $T=1.63$ ns with $\delta=0.35$. Notice that $\delta$ cancels in the sum: **skew can never beat the average delay around a loop**.
. Tapi hold di FF2 menuntut $0.10+0.10\ge0.06+\delta$, jadi $\delta\le0.14$ dan $T=1.98-0.14=1.84$ ns. Tanpa skew: 1.98 ns. ¦ But hold at FF2 demands $0.10+0.10\ge0.06+\delta$, so $\delta\le0.14$ and $T=1.98-0.14=1.84$ ns. Without skew: 1.98 ns.
. Mau 1.63 ns? Tambahkan buffer 0.21 ns di jalur **tercepat** FF1 → FF2 tanpa menyentuh yang terlambat. Itulah kenapa alat place-and-route menambah buffer di desain yang kamu kira terlalu lambat. ¦ Want 1.63 ns? Add 0.21 ns of buffers to the **fastest** FF1 → FF2 path without touching the slowest. This is why place-and-route tools add buffers to a design you thought was too slow.
}
? Dua flip-flop berantai, masukan ‹d› jadi 1. Kapan keluaran kedua jadi 1? ¦ Two chained flip-flops, and input ‹d› goes to 1. When does the second output become 1?
+ Setelah dua tepi naik ¦ After two rising edges
- Setelah satu tepi naik ¦ After one rising edge
- Seketika ¦ Immediately
- Setelah tepi turun berikutnya ¦ After the next falling edge
^ Di tepi pertama flip-flop kedua masih membaca nilai lama dari yang pertama. ¦ At the first edge the second flip-flop still reads the first one's old value.
? $t_{cq}=0.2$, logika terlama 2.6, $t_{su}=0.2$ ns, tanpa skew. Frekuensi maksimumnya? ¦ $t_{cq}=0.2$, slowest logic 2.6, $t_{su}=0.2$ ns, no skew. Maximum frequency?
+ 333 MHz
- 385 MHz
- 357 MHz
- 300 MHz
^ $T=3.0$ ns. 385 MHz hanya menghitung logikanya, 357 MHz lupa setup. ¦ $T=3.0$ ns. 385 MHz counts only the logic, 357 MHz forgets setup.
? Chip kembali dari pabrik dengan pelanggaran hold. Apa yang terjadi kalau clock dilambatkan? ¦ A chip comes back from the fab with a hold violation. What does a slower clock do?
+ Nggak menolong, karena hold nggak bergantung pada periode ¦ Nothing, because hold does not depend on the period
- Masalahnya hilang ¦ The problem disappears
- Hold jadi pelanggaran setup ¦ Hold turns into a setup violation
- Skew-nya jadi nol ¦ The skew becomes zero
^ Balapannya terjadi di sekitar satu tepi yang sama, bukan antara dua tepi. ¦ The race happens around one and the same edge, not between two edges.
? Clock sampai lebih telat di register tujuan. Efeknya? ¦ The clock arrives later at the destination register. The effect?
+ Setup lebih longgar, hold lebih ketat ¦ Setup gets easier, hold gets harder
- Setup lebih ketat, hold lebih longgar ¦ Setup gets harder, hold gets easier
- Keduanya lebih longgar ¦ Both get easier
- Keduanya lebih ketat ¦ Both get harder
^ Data punya waktu lebih untuk tiba, tapi data baru dari tepi yang sama juga punya waktu lebih untuk menyerobot. ¦ Data has more time to arrive, but new data from the same edge also has more time to barge in.
? Kenapa simulasi RTL biasanya boleh mengabaikan jeda gerbang? ¦ Why may RTL simulation usually ignore gate delays?
+ Karena timing diperiksa terpisah oleh static timing analysis ¦ Because timing is checked separately by static timing analysis
- Karena gerbang modern nggak punya jeda ¦ Because modern gates have no delay
- Karena simulator menebak jedanya ¦ Because the simulator guesses the delays
- Karena jeda hanya penting di FPGA ¦ Because delays only matter on FPGAs
^ Kalau semua jalur lolos STA, di tiap tepi nilainya sudah tenang, dan model tanpa jeda memberi jawaban yang sama. ¦ If every path passes STA, values have settled at every edge and the delay-free model gives the same answer.
? Menambah tahap pipeline biasanya mengubah apa? ¦ What does adding pipeline stages usually change?
+ Throughput naik, latensi satu data nggak turun ¦ Throughput rises, one item's latency does not fall
- Throughput dan latensi dua-duanya membaik ¦ Throughput and latency both improve
- Latensi turun, throughput tetap ¦ Latency falls, throughput stays
- Jumlah register berkurang ¦ Fewer registers are needed
^ Tiap register menambah $t_{cq}+t_{su}$, jadi satu data malah sedikit lebih lama. ¦ Every register adds $t_{cq}+t_{su}$, so a single item takes slightly longer.
`),

lesson('fsm', 'digital', 'Finite state machine ¦ Finite state machines', 'Dari spesifikasi kalimat ke diagram, tabel, lalu register. ¦ From a sentence of specification to a diagram, a table, then registers.', String.raw`
. Kamu mengenal automata dari teori komputasi. Di sini automata itu jadi benda: state disimpan di flip-flop, dan fungsi transisinya adalah logika kombinasional. Hampir semua kontrol di chip berbentuk FSM. ¦ You know automata from theory of computation. Here the automaton becomes an object: the state sits in flip-flops, and the transition function is combinational logic. Almost all control in a chip is an FSM.
# Moore dan Mealy ¦ Moore and Mealy
| Jenis ¦ Kind | Keluaran bergantung pada ¦ Output depends on | Akibatnya ¦ Consequence
| Moore | State saja ¦ State only | Stabil sepanjang siklus, tapi terlihat satu siklus setelah masukan ¦ Stable for the whole cycle, but seen one cycle after the input
| Mealy | State dan masukan ¦ State and input | Bereaksi di siklus yang sama, tapi bisa ikut glitch dan memperpanjang jalur kritis ¦ Reacts in the same cycle, but passes on glitches and lengthens the critical path
. Kompromi yang paling sering dipakai: keluaran Mealy yang diregister. Lebih sedikit state, tetap bersih, tertunda satu siklus. ¦ The usual compromise is a registered Mealy output: fewer states, still clean, one cycle late.
# Pendeteksi 1011 ¦ A 1011 detector
. Spesifikasi: masukan satu bit per siklus, ‹found› = 1 kalau empat bit terakhir ‹1011›. Tumpang tindih dihitung, jadi ‹1011011› berisi dua. ¦ Specification: one bit per cycle, ‹found› = 1 when the last four bits were ‹1011›. Overlaps count, so ‹1011011› contains two.
. Kuncinya: state = **awalan terpanjang dari pola yang jadi akhiran dari yang sudah dibaca**. Itu persis fungsi kegagalan algoritma KMP. ¦ The key: state = **the longest prefix of the pattern that is a suffix of what was read**. That is exactly the failure function of the KMP algorithm.
@ fsm1011 Setelah ‹101›, bit 1 menyelesaikan pola, dan ‹1› terakhirnya sudah jadi awal pola berikutnya. ¦ After ‹101›, a 1 completes the pattern, and its last ‹1› already starts the next one.
| State | Sudah cocok ¦ Matched so far | x = 0 | x = 1
| S0 | (kosong) ¦ (nothing) | S0 | S1
| S1 | ‹1› | S10 | S1
| S10 | ‹10› | S0 | S101
| S101 | ‹101› | S10 | S1, found
. Transisi yang paling sering salah: dari S101 dengan x = 0. Yang terbaca ‹1010›, dan akhiran ‹10› masih awalan pola, jadi ke **S10**, bukan S0. ¦ The transition people get wrong most: from S101 on x = 0. What was read is ‹1010›, and its suffix ‹10› is still a prefix of the pattern, so go to **S10**, not S0.
~ clk p.........
~ x 101101100.
~ found 0...10.10.
% ‹found› diregister, jadi muncul satu siklus setelah bit terakhir pola. ¦ ‹found› is registered, so it appears one cycle after the pattern's last bit.
# Mengkodekan state ¦ Encoding the states
| Pengkodean ¦ Encoding | Flip-flop untuk N state ¦ Flip-flops for N states | Cocok untuk ¦ Good for
| Biner ¦ Binary | $\lceil\log_2 N\rceil$ | Luas kecil, banyak state ¦ Small area, many states
| One-hot | $N$ | FPGA (register melimpah), logika transisi dangkal ¦ FPGAs (registers are plentiful), shallow transition logic
| Gray | $\lceil\log_2 N\rceil$ | State yang berurutan, melintasi domain clock ¦ States visited in order, crossing clock domains
. Dengan 5 state dan pengkodean biner 3 bit, ada 3 kode yang **nggak sah**. Kalau FSM tersesat ke sana (reset kurang rapi, radiasi), apakah bisa keluar? Pertanyaan ini wajib ada di rencana verifikasi. ¦ With 5 states in 3 binary bits, 3 codes are **illegal**. If the FSM ends up there (a sloppy reset, radiation), can it get out? This question belongs in every verification plan.
# Memecah FSM dan data ¦ Splitting control and data
. Jangan taruh semuanya di state. Penghitung sampai 1000 nggak butuh 1000 state: cukup beberapa state kontrol plus satu register penghitung. Pola **FSM + datapath** inilah kerangka hampir semua blok: FSM mengirim sinyal kontrol, datapath membalas dengan status seperti ‹count == 0›. ¦ Do not put everything into the state. Counting to 1000 does not take 1000 states: a few control states plus a counter register do. This **FSM + datapath** pattern is the skeleton of almost every block: the FSM sends control signals, the datapath answers with status such as ‹count == 0›.
{ Rancang FSM yang menerima bilangan biner, MSB dulu, dan mengeluarkan 1 kalau bilangan yang sudah dibaca habis dibagi 3. Berapa state minimum, dan kenapa nggak bisa kurang? ¦ Design an FSM that receives a binary number, MSB first, and outputs 1 when the number read so far is divisible by 3. What is the minimum number of states, and why not fewer?
. Membaca bit $x$ mengubah nilai $v$ jadi $2v+x$. Yang perlu diingat cuma $r=v \bmod 3$: ¦ Reading a bit $x$ turns the value $v$ into $2v+x$. All that must be remembered is $r=v \bmod 3$:
| r | x = 0 | x = 1
| 0 | 0 | 1
| 1 | 2 | 0
| 2 | 1 | 2
. Tiga state cukup, keluarannya 1 di $r=0$. Minimum menurut Myhill-Nerode: untuk tiap pasang sisa berbeda ada akhiran yang membedakan. Sisa 0 dan lainnya dibedakan akhiran kosong, dan sisa 1 dan 2 dibedakan akhiran ‹1› (jadi 0 dan 2). $\blacksquare$ ¦ Three states suffice, with output 1 at $r=0$. It is minimal by Myhill-Nerode: every pair of different remainders is separated by some suffix. Remainder 0 differs from the others on the empty suffix, and 1 and 2 differ on the suffix ‹1› (giving 0 and 2). $\blacksquare$
}
{ Bilangan biner masuk **LSB dulu**, dan keluarannya 1 kalau yang sudah dibaca habis dibagi 5. Rancangan pertama menyimpan sisa $r$ dan bobot $w=2^k \bmod 5$: 20 state. Buktikan 5 state sudah cukup, dan nggak bisa kurang. ¦ A binary number arrives **LSB first**, and the output is 1 when what has been read is divisible by 5. A first design stores the remainder $r$ and the weight $w=2^k \bmod 5$: 20 states. Prove that 5 states are enough and that fewer will not do.
. **Cukup.** Bit berikutnya $b_0,b_1,\dots$ membentuk bilangan $s$, dan totalnya $r+ws$. Itu habis dibagi 5 tepat saat $s\equiv-rw^{-1}$. Jadi masa depan hanya bergantung pada $q=rw^{-1}\bmod5$, bukan pada $r$ dan $w$ sendiri-sendiri. ¦ **Enough.** The next bits $b_0,b_1,\dots$ form a number $s$, and the total is $r+ws$. That is divisible by 5 exactly when $s\equiv-rw^{-1}$. So the future depends only on $q=rw^{-1}\bmod5$, not on $r$ and $w$ separately.
= q'=\frac{r+wb}{2w}=\frac{q+b}{2}\equiv 3(q+b)\pmod 5,\qquad \text{out}=(q=0)
. **Nggak bisa kurang.** Kalau $q_1\ne q_2$, kirim $s\equiv-q_1$: yang pertama menerima, yang kedua menolak. Lima state itu semuanya bisa dibedakan (Myhill-Nerode). $\blacksquare$ ¦ **No fewer.** If $q_1\ne q_2$, send an $s\equiv-q_1$: the first accepts and the second rejects. All five states can be told apart (Myhill-Nerode). $\blacksquare$
. Buktinya hanya memakai bahwa 2 punya invers, jadi untuk setiap $n$ **ganjil** jawabannya $n$ state. Kalau kamu menemukan 20 state di RTL orang lain, ini jenis penyederhanaan yang nggak dilakukan alat sintesis untukmu. ¦ The proof only uses that 2 has an inverse, so for every **odd** $n$ the answer is $n$ states. If you find those 20 states in someone's RTL, this is the kind of simplification a synthesis tool will not do for you.
}
? Pendeteksi 1011 dengan tumpang tindih membaca ‹10110111011›. Berapa kali ‹found›? ¦ The overlapping 1011 detector reads ‹10110111011›. How many times is ‹found› raised?
+ 3
- 2
- 1
- 4
^ Pola selesai di bit ke-4, ke-7, dan ke-11. Yang kedua memakai 1 terakhir dari yang pertama. ¦ The pattern ends at bits 4, 7 and 11. The second one reuses the last 1 of the first.
? Dari state S101, masukannya 0. Kenapa ke S10 dan bukan S0? ¦ From state S101 the input is 0. Why go to S10 and not S0?
+ Akhiran ‹10› dari ‹1010› masih awalan pola ¦ The suffix ‹10› of ‹1010› is still a prefix of the pattern
- Karena S0 hanya untuk reset ¦ Because S0 is only for reset
- Karena keluarannya harus 1 dulu ¦ Because the output must be 1 first
- Supaya jumlah state genap ¦ To keep the number of states even
^ Kalau ke S0, masukan ‹101011› akan terlewat. ¦ Going to S0 would miss the match in ‹101011›.
? FSM dengan 12 state dan pengkodean biner. Flip-flop minimum dan kode yang nggak terpakai? ¦ An FSM with 12 states in binary encoding. Minimum flip-flops and unused codes?
+ 4 dan 4 ¦ 4 and 4
- 4 dan 0 ¦ 4 and 0
- 12 dan 0 ¦ 12 and 0
- 3 dan 4 ¦ 3 and 4
^ $\lceil\log_2 12\rceil=4$, dan $16-12=4$ kode tersisa. ¦ $\lceil\log_2 12\rceil=4$, and $16-12=4$ codes are left over.
? Kenapa one-hot populer di FPGA? ¦ Why is one-hot popular on FPGAs?
+ Flip-flop melimpah, dan logika transisinya jadi sederhana ¦ Flip-flops are plentiful, and the transition logic gets simple
- Selalu memakai flip-flop paling sedikit ¦ It always uses the fewest flip-flops
- FPGA nggak bisa menyimpan angka biner ¦ FPGAs cannot store binary numbers
- One-hot nggak punya state ilegal ¦ One-hot has no illegal states
^ Justru state ilegalnya paling banyak: $2^N-N$. Yang dibeli adalah kecepatan. ¦ It has the most illegal states of all: $2^N-N$. What it buys is speed.
? Keluaran Mealy yang nggak diregister berisiko apa? ¦ What is the risk of an unregistered Mealy output?
+ Glitch dari masukan diteruskan, dan jalur kritis memanjang ke blok sebelah ¦ Input glitches pass through, and the critical path runs into the next block
- Selalu terlambat dua siklus ¦ It is always two cycles late
- State-nya bertambah dua kali lipat ¦ The number of states doubles
- Nggak bisa di-reset ¦ It cannot be reset
^ Masukan bisa langsung menembus ke keluaran dalam satu siklus tanpa register di antaranya. ¦ The input reaches the output within a cycle, with no register in between.
? Blok harus menunggu 5000 siklus lalu mengirim pulsa. Rancangan paling wajar? ¦ A block must wait 5000 cycles and then send a pulse. The sensible design?
+ Beberapa state kontrol plus penghitung 13 bit ¦ A few control states plus a 13-bit counter
- FSM dengan 5000 state ¦ An FSM with 5000 states
- Rantai 5000 flip-flop ¦ A chain of 5000 flip-flops
- Logika kombinasional dengan jeda 5000 siklus ¦ Combinational logic with 5000 cycles of delay
^ $2^{13}=8192\ge5000$. Kontrol di FSM, hitungan di datapath. ¦ $2^{13}=8192\ge5000$. Control goes in the FSM, counting in the datapath.
`),

lesson('fifo-pipeline', 'digital', 'Memori, FIFO, pipeline, dan handshake ¦ Memories, FIFOs, pipelines and handshakes', 'Cara blok-blok saling bicara tanpa kehilangan data. ¦ How blocks talk to each other without losing data.', String.raw`
. Chip nyata adalah puluhan blok yang bekerja dengan kecepatan berbeda. Bug yang paling mahal jarang ada **di dalam** satu blok. Biasanya ada di antaranya: data yang hilang, terkirim dua kali, atau tertukar urutannya. ¦ A real chip is dozens of blocks working at different speeds. The most expensive bugs are rarely **inside** one block. They sit between blocks: data lost, sent twice, or out of order.
# Memori ¦ Memories
| Jenis ¦ Kind | Baca ¦ Read | Catatan ¦ Notes
| Register file | Seketika (kombinasional) ¦ Immediate (combinational) | Kecil, banyak port ¦ Small, many ports
| SRAM / block RAM | Data keluar satu siklus setelah alamat ¦ Data comes one cycle after the address | Padat, satu atau dua port ¦ Dense, one or two ports
| DRAM | Puluhan nanodetik, tergantung baris yang terbuka ¦ Tens of nanoseconds, depends on the open row | Di luar chip, butuh pengontrol ¦ Off chip, needs a controller
. Pertanyaan yang harus dijawab spesifikasi, dan jadi kasus uji pertamamu: kalau alamat yang sama dibaca dan ditulis di siklus yang sama, yang keluar data **lama** atau **baru**? ¦ A question the specification must answer, and your first test case: if one address is read and written in the same cycle, does the **old** or the **new** data come out?
# Handshake valid/ready ¦ The valid/ready handshake
. Kesepakatan paling umum antar blok (dipakai AXI dan banyak lainnya): pengirim menaikkan ‹valid› saat datanya sah, penerima menaikkan ‹ready› saat sanggup menerima. Data berpindah **tepat di tepi clock saat dua-duanya 1**. ¦ The most common agreement between blocks (AXI uses it, and many others): the sender raises ‹valid› when its data is good, the receiver raises ‹ready› when it can take it. Data moves **exactly at the clock edge where both are 1**.
~ clk p.......
~ valid 01...01.
~ data x=..=x=. A B C
~ ready 0..1....
% ‹A› pindah saat ‹ready› naik, ‹B› tepat di siklus berikutnya. Selama ‹valid› = 1 dan belum diterima, datanya nggak boleh berubah. ¦ ‹A› moves once ‹ready› rises, ‹B› in the very next cycle. While ‹valid› = 1 and not yet accepted, the data must not change.
. Tiga aturan yang kelak kamu tulis sebagai assertion: ¦ Three rules you will later write as assertions:
* Sekali ‹valid› naik, ia tetap naik sampai diterima. ¦ Once ‹valid› rises it stays up until accepted.
* Data stabil selama menunggu. ¦ Data is stable while waiting.
* ‹valid› nggak boleh menunggu ‹ready›. Kalau penerima juga menunggu ‹valid›, dua-duanya diam selamanya: **deadlock**. ¦ ‹valid› must not wait for ‹ready›. If the receiver also waits for ‹valid›, both sit still forever: **deadlock**.
# FIFO
. FIFO adalah ring buffer yang kamu kenal, dengan dua pointer. Triknya di perangkat keras: beri pointer **satu bit ekstra**. Untuk kedalaman 4, pointernya 3 bit: ¦ A FIFO is the ring buffer you know, with two pointers. The hardware trick: give the pointers **one extra bit**. For depth 4, use 3-bit pointers:
= \text{empty}: wp=rp \qquad \text{full}: wp-rp=\text{depth} \pmod{2\,\text{depth}}
. Tanpa bit itu, ‹wp == rp› berarti kosong **dan** penuh, dan nggak ada cara membedakannya. ¦ Without it, ‹wp == rp› means both empty **and** full, and nothing tells them apart.
. **Seberapa dalam?** Pengirim memasukkan burst $B$ kata pada $f_w$, penerima mengambil satu kata per siklus pada $f_r<f_w$. Selama burst berlangsung, yang sudah terambil $B f_r/f_w$: ¦ **How deep?** The sender writes a burst of $B$ words at $f_w$, the receiver takes one word per cycle at $f_r<f_w$. During the burst $B f_r/f_w$ words leave:
= \text{depth} \ge B\left(1-\frac{f_r}{f_w}\right)
. Contoh: 120 kata pada 80 MHz, dibaca pada 50 MHz: $120(1-50/80)=45$. Ini soal wawancara klasik. Kalau burst datang terus tanpa jeda, nggak ada kedalaman yang cukup: laju rata-rata masuk harus lebih kecil dari laju keluar. ¦ Example: 120 words at 80 MHz, read at 50 MHz: $120(1-50/80)=45$. A classic interview question. If bursts never pause, no depth is enough: the average rate in must stay below the rate out.
# Pipeline yang bisa berhenti ¦ Pipelines that can stall
. Dengan ‹valid/ready›, tiap tahap pipeline boleh maju kalau tahap depannya kosong atau sedang maju: ¦ With ‹valid/ready›, a pipeline stage may advance when the stage ahead is empty or advancing:
_ assign ready_in = !valid_out || ready_out;
. Satu baris itu benar, tapi ‹ready› merambat kombinasional dari ujung ke ujung. Dengan 20 tahap, dialah jalur kritisnya. Obatnya **skid buffer**: satu register cadangan per potongan, supaya ‹ready› bisa diregister tanpa kehilangan kata yang sudah telanjur terkirim. ¦ That line is correct, but ‹ready› ripples combinationally from end to end. With 20 stages it becomes the critical path. The cure is a **skid buffer**: one spare register per cut, so that ‹ready› can be registered without losing the word already on its way.
# Hazard
. Di prosesor pipeline, instruksi berikutnya bisa butuh hasil yang belum ditulis. Solusinya menahan (stall), atau **forwarding**: ambil hasil langsung dari tahap berikutnya. Setiap jalur forwarding adalah kombinasi kasus yang harus dites. Ini alasan prosesor diverifikasi dengan program acak. ¦ In a pipelined processor the next instruction may need a result that is not written yet. Either stall, or **forward**: take it straight from a later stage. Every forwarding path is another combination of cases to test. This is why processors are verified with random programs.
{ Pengirim: burst 100 kata pada 200 MHz, tapi cuma 4 dari tiap 5 siklus yang berisi data. Penerima: 100 MHz, dan butuh 2 siklus per kata. Jeda antar burst 1 µs. Berapa kedalaman FIFO minimum, dan apakah FIFO sempat kosong sebelum burst berikutnya? ¦ Sender: bursts of 100 words at 200 MHz, but only 4 of every 5 cycles carry data. Receiver: 100 MHz, 2 cycles per word. The gap between bursts is 1 µs. What minimum FIFO depth, and does it drain before the next burst?
. Menulis 100 kata butuh $100\cdot\frac54=125$ siklus = 0.625 µs. Pembaca mengeluarkan satu kata per 20 ns, jadi selama itu $0.625/0.020=31.25$, yaitu 31 kata utuh. Kedalaman minimum $100-31=69$. ¦ Writing 100 words takes $100\cdot\frac54=125$ cycles = 0.625 µs. The reader takes one word per 20 ns, so 31 whole words leave ($31.25$ rounded down). Minimum depth $100-31=69$.
. Sisa 69 kata butuh $69\times20=1380$ ns, lebih dari jeda 1000 ns. FIFO **nggak sempat kosong**, sisanya menumpuk tiap burst, dan cepat atau lambat meluap. Kedalaman 69 cuma aman untuk satu burst. Rata-ratanya: masuk 100 kata per 1.625 µs = 61.5 juta/s, keluar 50 juta/s. Ini masalah arsitektur, bukan masalah kedalaman. ¦ The 69 left need $69\times20=1380$ ns, more than the 1000 ns gap. The FIFO **does not drain**, the remainder grows with each burst, and sooner or later it overflows. Depth 69 is only safe for one burst. On average 100 words arrive per 1.625 µs = 61.5 M/s and 50 M/s leave. That is an architecture problem, not a depth problem.
}
{ Dua blok di ujung chip yang berjauhan: data butuh 4 siklus, dan tanda balik juga 4 siklus. Penerima mengambil kata dari buffer satu siklus setelah tiba. ‹ready› biasa akan terlambat 4 siklus. Rancang kontrol aliran berbasis **kredit**. Berapa kredit untuk throughput penuh, berapa throughput dengan 6 kredit, dan kenapa buffernya nggak mungkin meluap? ¦ Two blocks sit at far ends of a chip: data takes 4 cycles, and the return signal takes 4 cycles too. The receiver takes a word from its buffer one cycle after arrival. An ordinary ‹ready› would be 4 cycles late. Design **credit**-based flow control. How many credits give full throughput, what is the throughput with 6, and why can the buffer never overflow?
. Pengirim mulai dengan $N$ kredit, sebanyak tempat di buffer. Mengirim satu kata memakai satu kredit. Penerima mengembalikan satu setiap kali buffernya melepas satu kata. ¦ The sender starts with $N$ credits, one per buffer slot. Sending a word spends one. The receiver returns one whenever a word leaves its buffer.
. **Invarian:** kredit + data di jalan + isi buffer + kredit di jalan pulang $=N$. Tiap kejadian memindahkan satu dari satu suku ke suku lain, jadi jumlahnya tetap. Semua suku $\ge0$, maka isi buffer $\le N$. $\blacksquare$ Buktinya nggak menyebut jeda sama sekali, jadi tetap benar walau penerimanya macet selamanya. ¦ **Invariant:** credits + data in flight + buffer contents + credits on their way back $=N$. Each event moves one from one term to another, so the sum stays put. Every term is $\ge0$, hence buffer contents $\le N$. $\blacksquare$ The proof never mentions delay, so it holds even if the receiver stalls for ever.
. **Throughput:** satu kredit dipakai lagi setelah $4+1+4=9$ siklus. Jadi $\min(1,\frac N9)$: penuh dengan 9 kredit, dan $\frac23$ dengan 6. Ini hukum Little, dan rumus yang sama dengan jendela TCP. PCIe dan jaringan di dalam chip memakai cara ini. ¦ **Throughput:** a credit is reused after $4+1+4=9$ cycles. So $\min(1,\frac N9)$: full with 9 credits, $\frac23$ with 6. This is Little's law, the same formula as TCP's window. PCIe and on-chip networks work this way.
}
? Kapan data berpindah pada handshake valid/ready? ¦ When does data move in a valid/ready handshake?
+ Di tepi clock saat ‹valid› dan ‹ready› sama-sama 1 ¦ At a clock edge where ‹valid› and ‹ready› are both 1
- Begitu ‹valid› naik ¦ As soon as ‹valid› rises
- Satu siklus setelah ‹ready› naik ¦ One cycle after ‹ready› rises
- Saat ‹valid› turun ¦ When ‹valid› falls
^ Satu tepi dengan dua-duanya 1 berarti satu kata. Tiga tepi berturut-turut berarti tiga kata. ¦ One edge with both at 1 is one word. Three edges in a row are three words.
? FIFO sedalam 16 dengan trik satu bit ekstra. Berapa bit tiap pointer? ¦ A 16-deep FIFO with the extra-bit trick. How wide is each pointer?
+ 5
- 4
- 16
- 6
^ Empat bit untuk alamat, satu untuk membedakan penuh dari kosong. ¦ Four for the address, one to tell full from empty.
? Kenapa pengirim nggak boleh menunggu ‹ready› sebelum menaikkan ‹valid›? ¦ Why must a sender not wait for ‹ready› before raising ‹valid›?
+ Penerima boleh menunggu ‹valid›, jadi keduanya bisa saling tunggu selamanya ¦ The receiver may wait for ‹valid›, so both could wait forever
- Karena ‹ready› selalu 1 ¦ Because ‹ready› is always 1
- Karena datanya jadi terbalik ¦ Because the data would be reversed
- Karena clock-nya akan berhenti ¦ Because the clock would stop
^ Ini deadlock yang sama seperti dua thread yang saling menunggu lock. ¦ It is the same deadlock as two threads waiting for each other's lock.
? Burst 80 kata ditulis pada 100 MHz dan dibaca pada 60 MHz, satu kata per siklus. Kedalaman minimum? ¦ A burst of 80 words is written at 100 MHz and read at 60 MHz, one word per cycle. Minimum depth?
+ 32
- 48
- 80
- 20
^ $80(1-0.6)=32$. Yang 48 adalah kata yang keluar selama burst. ¦ $80(1-0.6)=32$. The 48 is how many words leave during the burst.
? Laju masuk rata-rata lebih besar dari laju keluar. Berapa kedalaman FIFO yang cukup? ¦ The average input rate exceeds the output rate. How deep a FIFO is enough?
+ Nggak ada, FIFO hanya meratakan burst ¦ None, a FIFO only smooths bursts
- Dua kali burst terbesar ¦ Twice the largest burst
- 1024
- Sama dengan burst terbesar ¦ Equal to the largest burst
^ Isi FIFO naik terus tanpa batas. Yang harus diubah lajunya, atau pengirim ditahan. ¦ The fill level grows without bound. Change the rates, or hold back the sender.
? Skid buffer dipakai untuk apa? ¦ What is a skid buffer for?
+ Memotong jalur ‹ready› yang panjang tanpa kehilangan data ¦ Cutting a long ‹ready› path without losing data
- Mengubah domain clock ¦ Changing the clock domain
- Mengurutkan ulang data ¦ Reordering data
- Mengoreksi bit yang salah ¦ Correcting bit errors
^ Kalau ‹ready› diregister, pengirim telat satu siklus tahu bahwa ia harus berhenti. Kata yang telanjur dikirim butuh tempat. ¦ Once ‹ready› is registered, the sender learns one cycle late that it must stop. The word already sent needs a place.
`),
];
