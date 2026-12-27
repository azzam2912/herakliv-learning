// C and assembly, part 1: bits, loops, pointers, structs, stack and heap. Notation: ../notation.js; code in hdl/c/.
import { lesson } from '../notation.js';

export const C_LANGUAGE = [
lesson('ca-bit', 'ca-bahasa', 'Bilangan sebagai bit ¦ Numbers as bits', 'Komplemen dua sebagai aritmetika jam, overflow yang nggak terdefinisi, dan operasi bit tanpa loop. ¦ Two\'s complement as clock arithmetic, undefined overflow, and bit tricks without loops.', String.raw`
. Di Python bilangan bulat tumbuh sendiri. Di C, seperti di Verilog, ia punya lebar tetap dan **membungkus**. Bedanya dengan Verilog: di C sebagian pembungkusan itu bukan cuma mengejutkan, tapi membuat seluruh program kehilangan artinya. ¦ In Python integers grow by themselves. In C, as in Verilog, they have a fixed width and **wrap**. Unlike Verilog, some of that wrapping in C is not merely surprising: it strips the whole program of meaning.
. C diterjemahkan sebelum dijalankan: ‹gcc program.c -o program›, lalu ‹./program›. Tipe tiap variabel sudah tetap waktu itu. Selalu pakai ‹-Wall -Wextra -fsanitize=undefined,address› waktu belajar. ¦ C is translated before it runs: ‹gcc program.c -o program›, then ‹./program›. The type of each variable is fixed by then. Always use ‹-Wall -Wextra -fsanitize=undefined,address› while learning.
| Tipe ¦ Type | Bit (RV32) | Bit (x86-64 Linux)
| ‹char› | 8 | 8
| ‹int› | 32 | 32
| ‹long›, pointer | 32 | 64
| ‹int32_t›, ‹uint8_t›, … | tertulis di namanya ¦ written in the name | tertulis di namanya ¦ written in the name
# Komplemen dua ¦ Two's complement
. Pola $n$ bit $x_{n-1}\dots x_0$ dibaca **tanpa tanda** sebagai $U=\sum x_i2^i$, dan **bertanda** sebagai $S=U-2^nx_{n-1}$: bit teratas berbobot negatif. ¦ An $n$-bit pattern $x_{n-1}\dots x_0$ reads as $U=\sum x_i2^i$ when **unsigned**, and as $S=U-2^nx_{n-1}$ when **signed**: the top bit weighs negatively.
{! (Satu penjumlah untuk keduanya) Penjumlah $n$ bit yang membuang carry terakhir menghitung $a+b$ dan $a-b$ dengan benar modulo $2^n$ untuk kedua cara baca. Hasil bertandanya benar persis kalau ia muat. ¦ (One adder for both) An $n$-bit adder that drops its last carry computes $a+b$ and $a-b$ correctly modulo $2^n$ under both readings. The signed result is exact whenever it fits.
. **Asumsi:** kedua masukan dan hasilnya selebar $n$ bit. ¦ **Assumption:** both inputs and the result are $n$ bits wide.
. $S-U$ selalu $0$ atau $-2^n$, jadi $S\equiv U\pmod{2^n}$. Membuang carry adalah mengurangi $2^n$, jadi $U_{hasil}\equiv U_a+U_b\equiv S_a+S_b$ ✓. ¦ $S-U$ is always $0$ or $-2^n$, so $S\equiv U\pmod{2^n}$. Dropping the carry subtracts $2^n$, so $U_{result}\equiv U_a+U_b\equiv S_a+S_b$ ✓.
. Bilangan bertanda $n$ bit mengisi $[-2^{n-1},2^{n-1})$, satu wakil dari tiap kelas sisa. Kalau $S_a+S_b$ ada di sana, ia satu-satunya yang cocok ✓. Untuk pengurangan: $-b\equiv\overline b+1$, karena $b+\overline b=2^n-1$. $\blacksquare$ ¦ Signed $n$-bit numbers fill $[-2^{n-1},2^{n-1})$, one from each residue class. If $S_a+S_b$ lies there, it is the only match ✓. For subtraction: $-b\equiv\overline b+1$, since $b+\overline b=2^n-1$. $\blacksquare$
. **Batas berlakunya:** pembagian, geser kanan, dan perbandingan **bukan** operasi modulo $2^n$. Karena itu RISC-V punya ‹div› dan ‹divu›, ‹sra› dan ‹srl›, ‹slt› dan ‹sltu›, tapi cuma satu ‹add›. ¦ **Where it stops:** division, right shift and comparison are **not** operations modulo $2^n$. Hence RISC-V has ‹div› and ‹divu›, ‹sra› and ‹srl›, ‹slt› and ‹sltu›, but a single ‹add›.
}
{! (Kapan meluap) $s=a+b$ yang bertanda meluap persis kalau $a$ dan $b$ bertanda sama dan $s$ bertanda lain, yaitu kalau bit teratas dari $(a\oplus s)\wedge(b\oplus s)$ bernilai 1. ¦ (When it overflows) A signed $s=a+b$ overflows exactly if $a$ and $b$ have the same sign and $s$ has the other, that is, if the top bit of $(a\oplus s)\wedge(b\oplus s)$ is 1.
. **Asumsi:** komplemen dua, $n$ bit. ¦ **Assumption:** two's complement, $n$ bits.
. Kalau tandanya berbeda, $|a+b|\le\max(|a|,|b|)$ dan hasilnya muat. ¦ With different signs $|a+b|\le\max(|a|,|b|)$ and the result fits.
. Kalau keduanya $\ge0$, $a+b\le2^n-2$. Entah muat dan $s\ge0$, entah $a+b\ge2^{n-1}$ dan $s=a+b-2^n<0$ ✓. Kalau keduanya negatif, $a+b\ge-2^n$: entah muat dan $s<0$, entah $s=a+b+2^n\ge0$ ✓. $\blacksquare$ ¦ If both are $\ge0$, $a+b\le2^n-2$. Either it fits and $s\ge0$, or $a+b\ge2^{n-1}$ and $s=a+b-2^n<0$ ✓. If both are negative, $a+b\ge-2^n$: either it fits and $s<0$, or $s=a+b+2^n\ge0$ ✓. $\blacksquare$
}
$ c/bits.c
> bits
{= Kenapa $-1<1u$ bernilai salah? ¦ Why is $-1<1u$ false?
. Kalau satu sisi ‹unsigned›, C mengubah sisi lain jadi ‹unsigned› juga. Pola bit $-1$ dibaca sebagai $2^{32}-1$, dan itu lebih besar dari 1. ¦ If one side is ‹unsigned›, C converts the other to ‹unsigned› too. The bit pattern of $-1$ reads as $2^{32}-1$, which is larger than 1.
. Jebakan yang sering: ‹for (unsigned i = n - 1; i >= 0; i--)› nggak pernah berhenti. ¦ A common trap: ‹for (unsigned i = n - 1; i >= 0; i--)› never ends.
}
# Yang nggak terdefinisi ¦ What is undefined
. Overflow ‹unsigned› terdefinisi: modulo $2^n$. Overflow **bertanda** adalah *undefined behaviour*: kompilator boleh menganggap itu nggak pernah terjadi. ‹if (x + 1 < x)› boleh dihapus seluruhnya. Begitu juga menggeser sebanyak $\ge$ lebarnya, membaca di luar larik, dan membagi dengan 0. ¦ ‹unsigned› overflow is defined: modulo $2^n$. **Signed** overflow is *undefined behaviour*: the compiler may assume it never happens. ‹if (x + 1 < x)› may be removed entirely. So are shifting by $\ge$ the width, reading outside an array, and dividing by 0.
. Jadi memeriksa overflow harus **sebelum** menjumlah, atau lewat ‹unsigned› seperti di program. ¦ So overflow must be checked **before** adding, or by way of ‹unsigned› as in the program.
{= Hitung banyaknya angka 1 di $x=\texttt{0xB7}$ dengan cara SWAR, untuk 8 bit. ¦ Count the ones in $x=\texttt{0xB7}$ the SWAR way, for 8 bits.
. $x=10\,11\,01\,11$. Per pasangan: $1,2,1,2$, yaitu $01\,10\,01\,10$. Rumus $x-((x\gg1)\wedge01\,01\,01\,01)$ memberi itu, karena $2h+l-h=h+l$. ¦ $x=10\,11\,01\,11$. Per pair: $1,2,1,2$, that is $01\,10\,01\,10$. The formula $x-((x\gg1)\wedge01\,01\,01\,01)$ gives this, as $2h+l-h=h+l$.
. Per empat bit: $3,3$. Jumlahnya 6 ✓. Untuk 32 bit, perkalian dengan ‹0x01010101› menjumlahkan keempat byte ke byte teratas. ¦ Per four bits: $3,3$. Their sum is 6 ✓. For 32 bits, multiplying by ‹0x01010101› adds all four bytes into the top one.
}
# Tantangan ¦ Challenges
{ (Bit terendah) Buktikan bahwa ‹x & -x› menyisakan cuma bit 1 yang terendah, dan ‹x & (x - 1)› membuangnya. Pakai itu untuk mengecek pangkat dua. ¦ (The lowest bit) Prove that ‹x & -x› keeps only the lowest one bit, and ‹x & (x - 1)› removes it. Use this to test for a power of two.
. Tulis $x=u\,1\,0^k$. Maka $\overline x=\overline u\,0\,1^k$ dan $-x=\overline x+1=\overline u\,1\,0^k$. AND dengan $x$: $0\,1\,0^k$ ✓. ¦ Write $x=u\,1\,0^k$. Then $\overline x=\overline u\,0\,1^k$ and $-x=\overline x+1=\overline u\,1\,0^k$. AND with $x$: $0\,1\,0^k$ ✓.
. $x-1=u\,0\,1^k$, AND dengan $x$: $u\,0\,0^k$ ✓. Pangkat dua: ‹x && !(x & (x - 1))›. $\blacksquare$ ¦ $x-1=u\,0\,1^k$, AND with $x$: $u\,0\,0^k$ ✓. Power of two: ‹x && !(x & (x - 1))›. $\blacksquare$
}
{ (Rata-rata tanpa meluap) Buktikan $a+b=2(a\wedge b)+(a\oplus b)$, lalu $\lfloor\frac{a+b}2\rfloor$ = ‹(a & b) + ((a ^ b) >> 1)›. ¦ (An average without overflow) Prove $a+b=2(a\wedge b)+(a\oplus b)$, then $\lfloor\frac{a+b}2\rfloor$ = ‹(a & b) + ((a ^ b) >> 1)›.
. Per bit: $a_i+b_i=2a_ib_i+(a_i\oplus b_i)$, seperti di half adder. Kalikan $2^i$ dan jumlahkan. ¦ Per bit: $a_i+b_i=2a_ib_i+(a_i\oplus b_i)$, as in a half adder. Multiply by $2^i$ and add.
. Setengahnya: $a\wedge b$ bulat, jadi cuma $\frac{a\oplus b}2$ yang dibulatkan ke bawah ✓. Hasilnya di antara $a$ dan $b$, jadi nggak pernah meluap. $\blacksquare$ ¦ Half of it: $a\wedge b$ is whole, so only $\frac{a\oplus b}2$ is rounded down ✓. The result lies between $a$ and $b$, so it never overflows. $\blacksquare$
}
{ (Yang sendirian) Semua bilangan dalam larik muncul dua kali, kecuali satu. Temukan dengan satu variabel. Lalu: kecuali **dua**, dengan memori tetap. ¦ (The lonely one) Every number in an array occurs twice except one. Find it with one variable. Then: except **two**, with constant memory.
. XOR semuanya: pasangan saling menghapus. ¦ XOR everything: pairs cancel.
. Dengan dua yang sendirian, hasilnya $p\oplus q\ne0$. Ambil bit terendahnya, $m$: $p$ dan $q$ berbeda di sana. XOR terpisah untuk bilangan dengan dan tanpa bit itu: tiap kelompok punya satu yang sendirian, dan pasangan selalu masuk kelompok yang sama. $\blacksquare$ ¦ With two lonely ones the result is $p\oplus q\ne0$. Take its lowest bit $m$: $p$ and $q$ differ there. XOR separately the numbers with and without that bit: each group has one lonely number, and pairs always land in the same group. $\blacksquare$
}
? ‹int8_t x = 100; x += 100;› (disimpan lagi ke 8 bit, komplemen dua) memberi? ¦ ‹int8_t x = 100; x += 100;› (stored back in 8 bits, two's complement) gives?
+ -56
- 200
- 72
- 127
^ $200-256$. ¦ $200-256$.
? Kenapa RISC-V punya ‹sra› dan ‹srl›, tapi cuma satu ‹sll›? ¦ Why does RISC-V have ‹sra› and ‹srl› but only one ‹sll›?
+ Geser kiri itu perkalian modulo $2^n$, sama untuk kedua cara baca ¦ A left shift is a product modulo $2^n$, the same for both readings
- Geser kiri lebih lambat ¦ A left shift is slower
- ‹sll› cuma untuk ‹unsigned› ¦ ‹sll› is only for ‹unsigned›
- Bit tandanya nggak pernah berubah ¦ The sign bit never changes
^ Geser kanan harus tahu apa yang mengisi dari atas. ¦ A right shift must know what to fill in from the top.
? ‹-7 >> 1› (aritmetik) dan ‹-7 / 2› di C? ¦ ‹-7 >> 1› (arithmetic) and ‹-7 / 2› in C?
+ -4 dan -3 ¦ -4 and -3
- -3 dan -3 ¦ -3 and -3
- -4 dan -4 ¦ -4 and -4
- -3 dan -4 ¦ -3 and -4
^ Geser membulatkan ke bawah, pembagian ke arah nol. ¦ Shifting rounds down, division towards zero.
? Kompilator menghapus ‹if (x + 1 < x) error();› untuk ‹int x›. Kenapa boleh? ¦ The compiler removes ‹if (x + 1 < x) error();› for ‹int x›. Why may it?
+ Overflow bertanda nggak terdefinisi, jadi ia boleh menganggapnya nggak terjadi ¦ Signed overflow is undefined, so it may assume it does not happen
- Itu bug kompilator ¦ It is a compiler bug
- ‹x + 1› selalu dihitung dalam 64 bit ¦ ‹x + 1› is always computed in 64 bits
- ‹int› nggak punya batas ¦ ‹int› has no limit
^ Dengan ‹unsigned› pengecekannya sah. ¦ With ‹unsigned› the check is valid.
? ‹x & (x - 1)› dari 40? ¦ ‹x & (x - 1)› of 40?
+ 32
- 8
- 39
- 0
^ $101000\to100000$. ¦ $101000\to100000$.
? Berapa ‹~5 + 1› untuk ‹int›? ¦ What is ‹~5 + 1› for an ‹int›?
+ -5
- -6
- -4
- 6
^ Komplemen ditambah satu adalah lawannya. ¦ Complement plus one is the negative.
`),

lesson('ca-kontrol', 'ca-bahasa', 'Loop yang terbukti ¦ Loops with proof', 'Fungsi, loop, dan invarian: kalimat yang benar di tiap putaran, yang menggantikan harapan bahwa tesnya cukup. ¦ Functions, loops and invariants: a sentence that is true in every round, replacing the hope that the tests were enough.', String.raw`
. Sintaksisnya sebentar: ‹if›, ‹while›, ‹for (awal; syarat; langkah)›, dan fungsi yang menerima **salinan** argumennya. Yang lebih penting: bagaimana tahu sebuah loop benar untuk masukan yang nggak kamu coba? ¦ The syntax is quick: ‹if›, ‹while›, ‹for (start; condition; step)›, and functions that receive **copies** of their arguments. More important: how do you know a loop is right for inputs you did not try?
| Python | C
| ‹for x in a:› | ‹for (int i = 0; i < n; i++) { int x = a[i]; … }›
| ‹while b: a, b = b, a % b› | ‹while (b) { unsigned r = a % b; a = b; b = r; }›
| ‹x = p if c else q› | ‹x = c ? p : q;›
| ‹def f(a): return a + 1› | ‹int f(int a) { return a + 1; }›
# Invarian ¦ Invariants
. Invarian adalah kalimat yang (1) benar sebelum loop, (2) kalau benar di awal satu putaran, benar juga di akhirnya, dan (3) bersama syarat berhenti memberi yang kamu mau. Ditambah satu bilangan bulat $\ge0$ yang selalu turun: loopnya pasti berhenti. Ini induksi, sama seperti [pembuktian properti pada perangkat keras](#/chips/lessons/formal). ¦ An invariant is a sentence that (1) holds before the loop, (2) if it holds at the start of a round, holds at its end, and (3) together with the stopping condition gives what you want. Add one integer $\ge0$ that always falls, and the loop surely ends. This is induction, just as in [proving properties of hardware](#/chips/lessons/formal).
{! (Pangkat cepat) Fungsi ‹power› di bawah mengembalikan $b^n$ (modulo $2^{64}$) dengan paling banyak $2\lfloor\log_2n\rfloor+1$ perkalian. ¦ (Fast powers) The function ‹power› below returns $b^n$ (modulo $2^{64}$) with at most $2\lfloor\log_2n\rfloor+1$ multiplications.
. **Asumsi:** $n\ge1$, aritmetika ‹unsigned›. ¦ **Assumptions:** $n\ge1$, ‹unsigned› arithmetic.
. Invarian: $\text{done}\cdot\text{square}^{\text{left}}=b^n$. Di awal $1\cdot b^n$ ✓. ¦ Invariant: $\text{done}\cdot\text{square}^{\text{left}}=b^n$. At the start $1\cdot b^n$ ✓.
. Kalau ‹left› ganjil, satu ‹square› pindah ke ‹done›. Lalu $\text{square}^{2k}=(\text{square}^2)^k$ ✓. Di akhir ‹left› nol, jadi ‹done› $=b^n$. ‹left› turun tiap putaran, jadi ia berhenti. ¦ If ‹left› is odd, one ‹square› moves into ‹done›. Then $\text{square}^{2k}=(\text{square}^2)^k$ ✓. At the end ‹left› is zero, so ‹done› $=b^n$. ‹left› falls each round, so it ends.
. Ada $\lfloor\log_2n\rfloor$ pengkuadratan, dan satu perkalian per angka 1 di $n$: paling banyak $\lfloor\log_2n\rfloor+1$. $\blacksquare$ ¦ There are $\lfloor\log_2n\rfloor$ squarings, and one product per one bit of $n$: at most $\lfloor\log_2n\rfloor+1$. $\blacksquare$
}
$ c/loops.c
> loops
{! (Cari biner) ‹first_at_least› selalu mengembalikan indeks pertama dengan $a_i\ge x$ (atau $n$), sesudah paling banyak $\lfloor\log_2n\rfloor+1$ kali melihat. ¦ (Binary search) ‹first_at_least› always returns the first index with $a_i\ge x$ (or $n$), after at most $\lfloor\log_2n\rfloor+1$ looks.
. **Asumsi:** $a$ terurut naik, $n\ge1$, dan $n$ muat di ‹int›. ¦ **Assumptions:** $a$ is sorted, $n\ge1$, and $n$ fits in an ‹int›.
. Invarian: semua sebelum ‹lo› lebih kecil dari $x$, semua mulai ‹hi› $\ge x$. Di awal kedua bagian itu kosong ✓. ¦ Invariant: all before ‹lo› are below $x$, all from ‹hi› on are $\ge x$. At the start both parts are empty ✓.
. $lo\le mid<hi$. Kalau $a_{mid}<x$, semua sampai $mid$ juga lebih kecil, jadi $lo=mid+1$ sah. Kalau nggak, semua mulai $mid$ $\ge x$, jadi $hi=mid$ sah ✓. ¦ $lo\le mid<hi$. If $a_{mid}<x$, all up to $mid$ are below too, so $lo=mid+1$ is valid. If not, all from $mid$ on are $\ge x$, so $hi=mid$ is valid ✓.
. Lebar $w=hi-lo$ jadi paling banyak $\lfloor\frac w2\rfloor$. Jadi $\lfloor\log_2w\rfloor$ turun paling sedikit 1 tiap putaran sampai $w=0$ ✓. $\blacksquare$ ¦ The width $w=hi-lo$ becomes at most $\lfloor\frac w2\rfloor$. So $\lfloor\log_2w\rfloor$ falls by at least 1 each round until $w=0$ ✓. $\blacksquare$
. **Batas berlakunya:** buktinya memakai bilangan matematis. $\frac{lo+hi}2$ di C bisa meluap, dan bug itu tersembunyi bertahun-tahun di pustaka Java. $lo+\frac{hi-lo}2$ aman. ¦ **Where it stops:** the proof uses mathematical integers. $\frac{lo+hi}2$ in C can overflow, a bug that hid for years in Java's library. $lo+\frac{hi-lo}2$ is safe.
}
{= Rentang setengah terbuka $[lo,hi)$. Bandingkan dengan rentang tertutup $[lo,hi]$: berapa kasus khusus yang hilang? ¦ The half-open range $[lo,hi)$. Compare it with the closed $[lo,hi]$: how many special cases vanish?
. Panjangnya $hi-lo$ tanpa $+1$. Rentang kosong punya bentuk biasa, $lo=hi$. Dua rentang bersebelahan berbagi satu batas. Itulah ‹i = 0; i < n›. ¦ Its length is $hi-lo$ without $+1$. An empty range has an ordinary form, $lo=hi$. Two adjacent ranges share a bound. That is ‹i = 0; i < n›.
}
& ca-cari Biaya mencari di $n$ data. Penggeser: berapa langkah biaya satu lihatan biner dibanding satu langkah berurutan (cabang yang salah tebak itu mahal). ¦ Cost of searching $n$ items. Slider: the cost of one binary look against one sequential step (a wrongly guessed branch is expensive).
{= ‹gcd(832040, 514229)› butuh 28 langkah. Kenapa pasangan itu dipilih? ¦ ‹gcd(832040, 514229)› takes 28 steps. Why was that pair chosen?
. Itu $F_{30}$ dan $F_{29}$. Tiap hasil baginya 1, jadi sisanya turun paling lambat: $F_{30}\bmod F_{29}=F_{28}$, dan seterusnya sampai $F_2=1$, lalu 0. ¦ They are $F_{30}$ and $F_{29}$. Every quotient is 1, so remainders fall most slowly: $F_{30}\bmod F_{29}=F_{28}$, and so on to $F_2=1$, then 0.
. Dari $(F_{30},F_{29})$ sampai $(F_3,F_2)$ ada 27 langkah, dan satu lagi ke $(F_2,0)$: 28 ✓. ¦ From $(F_{30},F_{29})$ to $(F_3,F_2)$ takes 27 steps, and one more to $(F_2,0)$: 28 ✓.
}
# Tantangan ¦ Challenges
{ (Lamé) Buktikan: kalau ‹gcd(a, b)› dengan $a>b$ butuh $k\ge1$ langkah, maka $b\ge F_{k+1}$. Jadi paling banyak sekitar $1.44\log_2b+1$ langkah. ¦ (Lamé) Prove: if ‹gcd(a, b)› with $a>b$ takes $k\ge1$ steps, then $b\ge F_{k+1}$. So at most about $1.44\log_2b+1$ steps.
. Induksi, bersama $a\ge F_{k+2}$. $k=1$: $b\ge1=F_2$, $a\ge2=F_3$ ✓. ¦ Induction, together with $a\ge F_{k+2}$. $k=1$: $b\ge1=F_2$, $a\ge2=F_3$ ✓.
. Langkah pertama memberi $(b,r)$ yang butuh $k-1$ langkah: $r\ge F_k$ dan $b\ge F_{k+1}$. $a\ge b+r\ge F_{k+2}$ ✓. $\blacksquare$ ¦ The first step gives $(b,r)$, which takes $k-1$ steps: $r\ge F_k$ and $b\ge F_{k+1}$. $a\ge b+r\ge F_{k+2}$ ✓. $\blacksquare$
}
{ (Bendera tiga warna) Urutkan larik berisi 0, 1, dan 2 dalam satu lintasan dan tanpa menghitung dulu. Tulis invariannya. ¦ (The three-coloured flag) Sort an array of 0s, 1s and 2s in one pass without counting first. Write down the invariant.
. Tiga batas: $[0,p)$ berisi 0, $[p,i)$ berisi 1, $[i,q)$ belum dilihat, $[q,n)$ berisi 2. Mulai $p=i=0,\ q=n$. ¦ Three borders: $[0,p)$ holds 0, $[p,i)$ holds 1, $[i,q)$ is unseen, $[q,n)$ holds 2. Start with $p=i=0,\ q=n$.
. Lihat $a_i$. 0: tukar dengan $a_p$, lalu $p{+}{+},i{+}{+}$ (yang datang pasti 1, atau $a_i$ sendiri). 1: $i{+}{+}$. 2: $q{-}{-}$, tukar dengan $a_q$, dan $i$ **tetap**, karena yang datang belum dilihat. $q-i$ turun tiap langkah: tepat $n$ langkah. $\blacksquare$ ¦ Look at $a_i$. 0: swap with $a_p$, then $p{+}{+},i{+}{+}$ (what arrives is a 1, or $a_i$ itself). 1: $i{+}{+}$. 2: $q{-}{-}$, swap with $a_q$, and $i$ **stays**, since what arrives is unseen. $q-i$ falls each step: exactly $n$ steps. $\blacksquare$
}
{ (Suara terbanyak) Ada nilai yang muncul **lebih dari** $\frac n2$ kali. Temukan dalam satu lintasan dengan dua variabel, dan buktikan. ¦ (The majority) Some value occurs **more than** $\frac n2$ times. Find it in one pass with two variables, and prove it.
. Simpan calon $c$ dan hitungan $k$. Kalau $k=0$, $c=x$. Lalu $k{+}{+}$ kalau $x=c$, selain itu $k{-}{-}$. ¦ Keep a candidate $c$ and a count $k$. If $k=0$, set $c=x$. Then $k{+}{+}$ if $x=c$, else $k{-}{-}$.
. Invarian: yang sudah dilihat bisa dibagi jadi pasangan dengan dua nilai yang **berbeda**, ditambah $k$ buah $c$ ✓ (tiap langkah menambah satu $c$ atau menutup satu pasangan). ¦ Invariant: what was seen can be split into pairs of two **different** values, plus $k$ copies of $c$ ✓ (each step adds a $c$ or closes a pair).
. Tiap pasangan memuat nilai mayoritas paling banyak sekali, jadi lebih dari $\frac n2$ buah nggak muat di pasangan saja: ia harus $c$. $\blacksquare$ ¦ Each pair holds the majority value at most once, so more than $\frac n2$ copies cannot all sit in pairs: it must be $c$. $\blacksquare$
}
? Tiga hal yang harus dibuktikan tentang invarian? ¦ Which three things must be shown about an invariant?
+ Benar di awal, dijaga tiap putaran, dan cukup di akhir ¦ True at the start, kept each round, and sufficient at the end
- Benar di awal, tengah, dan sesudah tes ¦ True at the start, middle, and after testing
- Pendek, cepat, dan lengkap ¦ Short, fast and complete
- Cuma benar di akhir ¦ Only true at the end
^ Ditambah satu nilai yang turun, supaya ia berhenti. ¦ Plus a value that falls, so that it ends.
? Berapa perkalian yang dipakai ‹power› untuk $n=100$? ¦ How many products does ‹power› use for $n=100$?
+ 9
- 100
- 7
- 13
^ $100=1100100_2$: 6 kuadrat dan 3 perkalian. ¦ $100=1100100_2$: 6 squarings and 3 products.
? Di C, ‹void f(int x) { x = 5; }› dipanggil dengan ‹f(a)›. Nilai ‹a› sesudahnya? ¦ In C, ‹void f(int x) { x = 5; }› is called as ‹f(a)›. The value of ‹a› afterwards?
+ Nggak berubah ¦ Unchanged
- 5
- Nggak terdefinisi ¦ Undefined
- 0
^ Fungsi menerima salinan. ¦ Functions receive copies.
? Kenapa $lo+\frac{hi-lo}2$, bukan $\frac{lo+hi}2$? ¦ Why $lo+\frac{hi-lo}2$ rather than $\frac{lo+hi}2$?
+ $lo+hi$ bisa melewati batas ‹int› ¦ $lo+hi$ may exceed the range of ‹int›
- Yang pertama lebih cepat ¦ The first is faster
- Keduanya memberi indeks yang berbeda ¦ They give different indices
- Karena pembulatannya ke atas ¦ Because it rounds up
^ Selisihnya selalu muat. ¦ The difference always fits.
? Cari biner di sejuta data: paling banyak berapa kali melihat? ¦ Binary search in a million items: at most how many looks?
+ 20
- 19
- 1000
- 10
^ $\lfloor19.93\rfloor+1$. ¦ $\lfloor19.93\rfloor+1$.
? ‹for (i = 0; i <= n; i++) a[i] = 0;› untuk larik berukuran ‹n›. Apa yang terjadi? ¦ ‹for (i = 0; i <= n; i++) a[i] = 0;› for an array of size ‹n›. What happens?
+ Satu tulisan di luar larik: nggak terdefinisi ¦ One write outside the array: undefined
- Kompilator menolaknya ¦ The compiler rejects it
- ‹a[n]› dibuat otomatis ¦ ‹a[n]› is created automatically
- Nggak ada masalah ¦ No problem
^ C nggak memeriksa indeks. ¦ C does not check indices.
`),

lesson('ca-penunjuk', 'ca-bahasa', 'Pointer dan larik ¦ Pointers and arrays', 'Alamat adalah bilangan dengan tipe. Dari situ semua ikut: aritmetika, larik yang kehilangan ukurannya, matriks, dan harga urutan yang salah. ¦ An address is a number with a type. Everything follows from that: arithmetic, arrays that lose their size, matrices, and the price of the wrong order.', String.raw`
. Memori adalah larik byte bernomor. ‹&x› adalah nomor tempat ‹x› tinggal, dan ‹*p› adalah isi di nomor ‹p›. Di perangkat keras itu persis kabel alamat dan kabel data. ¦ Memory is a numbered array of bytes. ‹&x› is the number where ‹x› lives, and ‹*p› is the content at number ‹p›. In hardware these are exactly the address and the data wires.
_ int x = 7;
_ int *p = &x;     // p holds an address; its type says what lives there
_ *p = 8;          // now x is 8
_ void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }   // the way to change the caller's variables
# Aritmetika alamat ¦ Address arithmetic
. ‹p + i› maju $i$ **elemen**, bukan byte: alamatnya $p+i\cdot s$ dengan $s$ ukuran tipenya. ‹a[i]› cuma nama lain untuk ‹*(a + i)›, dan nama larik berubah jadi alamat elemen pertamanya hampir di mana pun, terutama waktu masuk ke fungsi. ¦ ‹p + i› moves $i$ **elements**, not bytes: its address is $p+i\cdot s$, with $s$ the size of the type. ‹a[i]› is just another name for ‹*(a + i)›, and an array's name turns into the address of its first element almost everywhere, above all on the way into a function.
@ ca-alamat ‹int a[4]› di alamat ‹0x1000›, dan sebuah pointer ke ‹a[2]›. Alamat naik 4 tiap elemen. ¦ ‹int a[4]› at address ‹0x1000›, and a pointer to ‹a[2]›. Addresses rise by 4 per element.
{! (Larik berdimensi dua) Elemen ‹m[i][j]› dari ‹T m[R][C]› ada di $A+(iC+j)s$, dan alamat yang berbeda menunjuk pasangan $(i,j)$ yang berbeda. ¦ (Two-dimensional arrays) Element ‹m[i][j]› of ‹T m[R][C]› is at $A+(iC+j)s$, and different addresses belong to different pairs $(i,j)$.
. **Asumsi:** $0\le i<R$, $0\le j<C$, dan $s$ ukuran ‹T›. ¦ **Assumptions:** $0\le i<R$, $0\le j<C$, and $s$ is the size of ‹T›.
. ‹m› adalah larik berisi $R$ larik, masing-masing sebesar $Cs$ byte. ‹m[i]› mulai di $A+i\cdot Cs$, dan di dalamnya ‹[j]› menambah $js$ ✓. ¦ ‹m› is an array of $R$ arrays, each of $Cs$ bytes. ‹m[i]› starts at $A+i\cdot Cs$, and inside it ‹[j]› adds $js$ ✓.
. $iC+j$ dengan $0\le j<C$ adalah pembagian dengan sisa: $i$ dan $j$ bisa didapat kembali secara tunggal ✓. $\blacksquare$ ¦ $iC+j$ with $0\le j<C$ is division with remainder: $i$ and $j$ can be recovered uniquely ✓. $\blacksquare$
. **Batas berlakunya:** $C$ harus diketahui untuk menghitung alamat, $R$ nggak. Karena itu parameter fungsi ditulis ‹int m[][512]›. Dan ‹m[0][600]› menghitung alamat ‹m[1][88]›, tapi menurut C itu tetap di luar batas. ¦ **Where it stops:** $C$ is needed to compute the address, $R$ is not. Hence function parameters read ‹int m[][512]›. And ‹m[0][600]› computes the address of ‹m[1][88]›, but for C it is out of bounds all the same.
}
{= ‹int32_t m[512][512]› mulai di ‹0x10000›. Alamat ‹m[3][5]›? ¦ ‹int32_t m[512][512]› starts at ‹0x10000›. The address of ‹m[3][5]›?
. $(3\cdot512+5)\cdot4=6164=\texttt{0x1814}$, jadi ‹0x11814›. ¦ $(3\cdot512+5)\cdot4=6164=\texttt{0x1814}$, so ‹0x11814›.
. Dengan $C$ pangkat dua, perkaliannya cuma geseran. Untuk $C=500$ prosesor harus mengalikan, atau kompilator menambah 2000 tiap baris. ¦ With $C$ a power of two the product is a mere shift. For $C=500$ the processor must multiply, or the compiler adds 2000 per row.
}
$ c/pointers.c
> pointers
# Urutan yang salah ¦ The wrong order
{! (Harga menyusuri kolom) Menyusuri matriks $R\times C$ baris demi baris berpindah blok cache sekitar $\frac{RCs}L$ kali. Kolom demi kolom, dengan $Cs\ge L$, ia berpindah di **tiap** langkah: $RC$ kali. ¦ (The price of walking columns) Walking an $R\times C$ matrix row by row changes cache block about $\frac{RCs}L$ times. Column by column, with $Cs\ge L$, it changes at **every** step: $RC$ times.
. **Asumsi:** blok $L$ byte, $s$ membagi $L$, matriksnya mulai di awal blok, $R\ge3$. ¦ **Assumptions:** blocks of $L$ bytes, $s$ divides $L$, the matrix starts at a block's start, $R\ge3$.
. Per baris: alamatnya naik $s$ tiap langkah dan melewati $RCs$ byte berurutan: $\left\lceil\frac{RCs}L\right\rceil$ blok, masing-masing sekali ✓. ¦ By rows: the address rises by $s$ each step through $RCs$ consecutive bytes: $\left\lceil\frac{RCs}L\right\rceil$ blocks, each once ✓.
. Per kolom: langkahnya $Cs\ge L$, jadi selalu ke blok lain. Dari dasar satu kolom ke puncak kolom berikutnya jaraknya $(R-1)Cs-s$. Itu juga blok lain kalau $\ge L$, yang pasti karena $R\ge3$. $\blacksquare$ ¦ By columns: the step is $Cs\ge L$, so always another block. From the bottom of one column to the top of the next it is $(R-1)Cs-s$. That is another block too if $\ge L$, which $R\ge3$ ensures. $\blacksquare$
. **Batas berlakunya:** pindah blok belum tentu gagal. Kalau $R$ blok muat di [cache](#/chips/lessons/ak-cache), kolom berikutnya masih menemukannya di sana. ¦ **Where it stops:** a change of block is not always a miss. If $R$ blocks fit in the [cache](#/chips/lessons/ak-cache), the next column still finds them there.
}
. Program menghitung 16 384 lawan 262 144: enam belas kali, yaitu $\frac Ls$. ¦ The program counts 16,384 against 262,144: sixteen times, which is $\frac Ls$.
& ca-langkah Bagian akses yang berpindah blok 64 byte, terhadap jarak antara dua akses. Penggeser: ukuran elemen. ¦ The share of accesses that change 64-byte block, against the distance between two accesses. Slider: the element size.
{= Teks di C adalah larik ‹char› yang diakhiri byte 0. Berapa byte ‹"halo"›, dan apa bahayanya? ¦ Text in C is an array of ‹char› ended by a 0 byte. How many bytes is ‹"halo"›, and what is the danger?
. 5 byte: ‹sizeof "halo"› = 5, tapi ‹strlen("halo")› = 4. ¦ 5 bytes: ‹sizeof "halo"› = 5, but ‹strlen("halo")› = 4.
. Kalau nolnya hilang, semua fungsi teks terus membaca. Kalau tujuannya terlalu kecil, ‹strcpy› terus menulis: itulah *buffer overflow*, dan [yang ada di sana](#/chips/lessons/ca-tumpukan) termasuk alamat pulang fungsi. ¦ Without that zero all text functions read on. If the destination is too small, ‹strcpy› writes on: that is a *buffer overflow*, and [what lies there](#/chips/lessons/ca-tumpukan) includes the function's return address.
}
# Tantangan ¦ Challenges
{ (Balik kata) Balik urutan kata dalam teks tanpa larik tambahan. Buktikan caranya. ¦ (Reverse the words) Reverse the order of the words in a text without extra arrays. Prove the method.
. Balik seluruhnya, lalu balik tiap kata. Dengan $R$ untuk membalik: $R(uv)=R(v)R(u)$. Jadi $R(w_1w_2\dots w_k)=R(w_k)\dots R(w_1)$, dan $R(R(w))=w$ ✓. ¦ Reverse everything, then reverse each word. With $R$ for reversal: $R(uv)=R(v)R(u)$. So $R(w_1w_2\dots w_k)=R(w_k)\dots R(w_1)$, and $R(R(w))=w$ ✓.
. Hal yang sama memutar larik sebanyak $k$ tempat: tiga pembalikan. $\blacksquare$ ¦ The same rotates an array by $k$ places: three reversals. $\blacksquare$
}
{ (Menyalin yang bertumpuk) ‹copy(d, s, n)› menyalin $n$ byte. Kapan urutan naik merusak datanya sendiri, dan kenapa urutan turun lalu aman? ¦ (Overlapping copies) ‹copy(d, s, n)› copies $n$ bytes. When does the rising order destroy its own data, and why is the falling order then safe?
. Naik: di langkah $i$ kita menulis $d+i$. Itu merusak kalau $d+i=s+j$ dengan $j>i$ yang belum dibaca: $0<d-s<n$. ¦ Rising: at step $i$ we write $d+i$. That destroys if $d+i=s+j$ with $j>i$ not yet read: $0<d-s<n$.
. Turun: merusak kalau $d+i=s+j$ dengan $j<i$: $d<s$. Jadi kalau $d>s$, turun aman. ‹memmove› memilih arahnya, ‹memcpy› berjanji itu nggak perlu. $\blacksquare$ ¦ Falling: destroys if $d+i=s+j$ with $j<i$: $d<s$. So for $d>s$, falling is safe. ‹memmove› chooses the direction, ‹memcpy› is promised that it need not. $\blacksquare$
}
{ (Lingkaran di senarai) Senarai berantai mungkin kembali ke dirinya sendiri. Temukan itu dengan dua pointer dan tanpa memori tambahan, dan buktikan mereka bertemu. ¦ (A loop in a list) A linked list may run back into itself. Detect it with two pointers and no extra memory, and prove that they meet.
. Yang lambat maju 1, yang cepat maju 2. Kalau ada ujung, yang cepat menemukannya. ¦ The slow one moves 1, the fast one 2. If there is an end, the fast one finds it.
. Kalau ada lingkaran sepanjang $\lambda$: begitu keduanya di dalamnya, jarak dari yang cepat ke yang lambat turun 1 modulo $\lambda$ tiap langkah, jadi dalam $<\lambda$ langkah ia nol. Turun **satu**, jadi nggak mungkin saling melompati. $\blacksquare$ ¦ If there is a loop of length $\lambda$: once both are inside, the distance from the fast to the slow one falls by 1 modulo $\lambda$ each step, so within $<\lambda$ steps it is zero. It falls by **one**, so they cannot jump past each other. $\blacksquare$
}
? ‹double *p› berisi 1000. ‹p + 3› menunjuk ke? ¦ ‹double *p› holds 1000. ‹p + 3› points to?
+ 1024
- 1003
- 1012
- 1006
^ $3\cdot8$ byte. ¦ $3\cdot8$ bytes.
? ‹void f(int a[10])›. Apa ‹sizeof(a)› di dalam ‹f›? ¦ ‹void f(int a[10])›. What is ‹sizeof(a)› inside ‹f›?
+ Ukuran sebuah pointer ¦ The size of a pointer
- 40
- 10
- 4
^ Panjangnya harus dikirim sebagai argumen lain. ¦ The length must be passed as another argument.
? ‹int m[10][20]›. Berapa ‹&m[4][3] - &m[1][1]› (dalam ‹int›)? ¦ ‹int m[10][20]›. What is ‹&m[4][3] - &m[1][1]› (in ‹int›s)?
+ 62
- 32
- 248
- 50
^ $3\cdot20+2$. ¦ $3\cdot20+2$.
? Fungsi harus mengubah variabel pemanggilnya. Apa yang dikirim? ¦ A function must change its caller's variable. What is passed?
+ Alamatnya ¦ Its address
- Nilainya ¦ Its value
- Namanya ¦ Its name
- Ukurannya ¦ Its size
^ ‹scanf("%d", &x)› adalah contohnya. ¦ ‹scanf("%d", &x)› is an example.
? Loop menyusuri kolom matriks besar 4 kali lebih lambat. Perbaikan paling murah? ¦ A loop over the columns of a large matrix is 4 times slower. The cheapest fix?
+ Tukar urutan kedua loop ¦ Swap the order of the two loops
- Pakai ‹double› ¦ Use ‹double›
- Pakai pointer sebagai ganti indeks ¦ Use pointers instead of indices
- Kosongkan cache dulu ¦ Empty the cache first
^ Kalau hasilnya nggak bergantung pada urutannya. ¦ If the result does not depend on the order.
? Berapa byte yang harus disediakan untuk teks berisi 12 huruf ASCII? ¦ How many bytes must be reserved for a text of 12 ASCII letters?
+ 13
- 12
- 24
- 16
^ Ditambah byte 0 di akhir. ¦ Plus the 0 byte at the end.
`),

lesson('ca-struktur', 'ca-bahasa', 'Struct dan tata letaknya ¦ Structs and their layout', 'Di mana tiap medan tinggal, kenapa ada lubang, urutan yang terbukti paling hemat, dan senarai tanpa kasus khusus. ¦ Where each field lives, why there are holes, an order proved to be the tightest, and lists without special cases.', String.raw`
. ‹struct› mengumpulkan beberapa medan jadi satu blok memori. Seperti ‹packed struct› di SystemVerilog, kecuali satu hal: C menaruh **lubang** di antaranya. ¦ A ‹struct› gathers several fields into one block of memory. It is like a ‹packed struct› in SystemVerilog, except for one thing: C puts **holes** between them.
# Kenapa ada lubang ¦ Why there are holes
. Bus memori membaca kata yang utuh. ‹uint32_t› di alamat 5 akan butuh dua bacaan, atau trap di banyak prosesor. Jadi tiap tipe punya **alignment** $a$, sebuah pangkat dua, dan alamatnya harus kelipatan $a$. Biasanya $a$ sama dengan ukurannya. ¦ A memory bus reads whole words. A ‹uint32_t› at address 5 would take two reads, or a trap on many processors. So each type has an **alignment** $a$, a power of two, and its address must be a multiple of $a$. Usually $a$ equals its size.
. Aturannya: tiap medan di offset kelipatan $a$ yang pertama sesudah medan sebelumnya. Alignment struct adalah yang terbesar di antara medannya, dan ukurannya dibulatkan ke kelipatannya, supaya elemen kedua di larik struct juga benar. ¦ The rule: each field goes to the first multiple of its $a$ after the previous field. A struct's alignment is the largest among its fields, and its size is rounded up to a multiple of it, so that the second element of an array of structs is right too.
{! (Dari besar ke kecil) Urutkan medan menurut alignment, terbesar dulu. Maka nggak ada lubang di antara medan, dan ukurannya yang terkecil di antara semua urutan. ¦ (From large to small) Sort the fields by alignment, largest first. Then there are no holes between fields, and the size is the smallest of all orders.
. **Asumsi:** ukuran tiap medan kelipatan alignmentnya sendiri (selalu begitu di C). ¦ **Assumption:** each field's size is a multiple of its own alignment (always so in C).
. Offset medan ke-$k$ tanpa lubang adalah jumlah ukuran sebelumnya. Masing-masing kelipatan alignmentnya, yang $\ge a_k$ dan sama-sama pangkat dua, jadi kelipatan $a_k$ juga ✓. Jumlahnya kelipatan $a_k$: nggak perlu lubang. ¦ Without holes the offset of field $k$ is the sum of the sizes before it. Each is a multiple of its own alignment, which is $\ge a_k$ and also a power of two, so a multiple of $a_k$ ✓. The sum is a multiple of $a_k$: no hole needed.
. Ukurannya $\left\lceil\frac{\sum s_i}{a_{max}}\right\rceil a_{max}$. Urutan mana pun butuh paling sedikit $\sum s_i$ dan harus kelipatan $a_{max}$: nggak bisa lebih kecil. $\blacksquare$ ¦ Its size is $\left\lceil\frac{\sum s_i}{a_{max}}\right\rceil a_{max}$. Any order needs at least $\sum s_i$ and must be a multiple of $a_{max}$: none is smaller. $\blacksquare$
. **Batas berlakunya:** C **nggak** boleh mengurutkan medan sendiri. Dan yang paling hemat belum tentu yang paling cepat: dua medan yang ditulis dua inti sebaiknya di [blok cache yang berbeda](#/chips/lessons/ak-koheren). ¦ **Where it stops:** C may **not** reorder fields itself. And the tightest is not always the fastest: two fields written by two cores are better off in [different cache blocks](#/chips/lessons/ak-koheren).
}
$ c/layout.c
> layout
@ ca-lubang ‹struct careless› dan ‹struct sorted›, 8 byte per baris. Yang bertitik-titik adalah lubang. ¦ ‹struct careless› and ‹struct sorted›, 8 bytes per row. Dashed areas are holes.
{= ‹struct { char c; double d; char e; }›: ukurannya? Dan sejuta buah sesudah diurutkan? ¦ ‹struct { char c; double d; char e; }›: its size? And a million of them once sorted?
. $c$ di 0, $d$ di 8, $e$ di 16, dibulatkan ke 24. Terurut: $d,c,e$: 10, jadi 16. Sejuta: 16 MB, bukan 24 MB. ¦ $c$ at 0, $d$ at 8, $e$ at 16, rounded to 24. Sorted: $d,c,e$: 10, so 16. A million: 16 MB instead of 24 MB.
}
& ca-lubangnya Ukuran struct berisi $n$ medan besar dan $n$ medan 1 byte, ditaruh berselang-seling dan diurutkan. Penggeser: ukuran medan besarnya. ¦ The size of a struct with $n$ large fields and $n$ one-byte fields, alternating and sorted. Slider: the size of the large field.
# Senarai tanpa kasus khusus ¦ Lists without special cases
. Menyisipkan ke senarai berantai biasanya punya dua kasus: di depan, dan di tengah. Tapi kedua kasus mengubah hal yang sama: **sebuah pointer yang menunjuk ke simpul berikutnya**. Pointer itu tinggal di ‹head› atau di ‹next› simpul lain. Jadi bawa alamatnya. ¦ Inserting into a linked list usually has two cases: at the front and in the middle. But both change the same thing: **a pointer to the next node**. That pointer lives in ‹head› or in some node's ‹next›. So carry its address.
{! (Sisip dengan pointer ganda) ‹insert› di program menjaga senarai tetap terurut dan nggak kehilangan simpul, juga untuk senarai kosong. ¦ (Insertion with a double pointer) ‹insert› in the program keeps the list sorted and loses no node, also for an empty list.
. **Asumsi:** senarainya terurut naik, tanpa lingkaran, dan ‹n› belum ada di sana. ¦ **Assumptions:** the list is sorted, without loops, and ‹n› is not in it yet.
. Invarian: ‹at› adalah alamat pointer yang menunjuk ke sisa senarai, dan semua sebelum sisa itu lebih kecil dari ‹n->value› ✓ (di awal: ‹&head›, nggak ada yang sebelumnya). ¦ Invariant: ‹at› is the address of the pointer to the rest of the list, and everything before that rest is below ‹n->value› ✓ (at the start: ‹&head›, with nothing before).
. Berhenti kalau sisanya kosong atau mulai dengan yang $\ge$. ‹n->next = *at› menempelkan sisanya di belakang ‹n›, lalu ‹*at = n› menempelkan ‹n› di belakang yang sebelumnya. Urutannya: yang kecil, ‹n›, yang $\ge$ ✓. $\blacksquare$ ¦ It stops if the rest is empty or starts with one $\ge$. ‹n->next = *at› hangs the rest behind ‹n›, then ‹*at = n› hangs ‹n› behind what came before. The order: smaller ones, ‹n›, those $\ge$ ✓. $\blacksquare$
. **Batas berlakunya:** kedua tulisan itu harus dalam urutan ini, dan dua utas butuh [kunci](#/chips/lessons/al-kunci). ¦ **Where it stops:** the two writes must come in this order, and two threads need a [lock](#/chips/lessons/al-kunci).
}
{= Larik atau senarai? Sejuta ‹int›, dijumlahkan. Berapa byte per data, dan apa yang lebih cepat? ¦ Array or list? A million ‹int›s to add up. How many bytes per item, and which is faster?
. Larik: 4. Senarai di mesin 64 bit: 4 + 4 lubang + 8 pointer = 16, ditambah kepala ‹malloc›. ¦ Array: 4. List on a 64-bit machine: 4 + 4 hole + 8 pointer = 16, plus the ‹malloc› header.
. Lagi pula alamat simpul berikutnya baru diketahui sesudah yang sekarang dibaca. Kalau tiap simpul meleset di cache, prosesor menunggu di **tiap** langkah; untuk larik ia bisa menebak di muka. Senarai menang waktu kamu menyisipkan di tempat yang pointernya sudah kamu pegang. ¦ Besides, the next node's address is known only once the current one is read. If every node misses the cache, the processor waits at **every** step; for an array it can fetch ahead. Lists win when you insert at a place whose pointer you already hold.
}
# Tantangan ¦ Challenges
{ (Kembali ke struct) Diberi ‹struct node *p› yang menunjuk ke **medan** ‹link› di dalam ‹struct task›, dapatkan alamat ‹struct task›-nya. Kenapa kernel Linux melakukan itu? ¦ (Back to the struct) Given a ‹struct node *p› pointing to the **field** ‹link› inside a ‹struct task›, get the address of the ‹struct task›. Why does the Linux kernel do this?
. ‹(struct task *)((char *)p - offsetof(struct task, link))›: medannya selalu di offset yang sama. ¦ ‹(struct task *)((char *)p - offsetof(struct task, link))›: the field is always at the same offset.
. Dengan itu satu kode senarai melayani semua jenis struct, tanpa alokasi tambahan, dan satu task bisa ada di beberapa senarai sekaligus. $\blacksquare$ ¦ So one list code serves all kinds of structs, without extra allocation, and one task can be in several lists at once. $\blacksquare$
}
{ (Balik senarai) Balik senarai berantai dengan tiga pointer, dan tulis invariannya. ¦ (Reverse a list) Reverse a linked list with three pointers, and write down the invariant.
. ‹while (p) { next = p->next; p->next = done; done = p; p = next; }›, mulai dengan ‹done = NULL›. ¦ ‹while (p) { next = p->next; p->next = done; done = p; p = next; }›, starting with ‹done = NULL›.
. Invarian: ‹done› berisi simpul yang sudah dilewati dalam urutan terbalik, dan ‹p› sisanya dalam urutan asli. Di akhir sisanya kosong ✓. Tiap langkah memindahkan satu simpul. $\blacksquare$ ¦ Invariant: ‹done› holds the nodes passed so far in reverse order, and ‹p› the rest in the original order. At the end the rest is empty ✓. Each step moves one node. $\blacksquare$
}
{ (Struct di berkas) Sebuah program menulis ‹struct› langsung ke berkas dengan ‹fwrite›, dan mesin lain membacanya dengan salah. Sebutkan tiga sebabnya dan perbaikannya. ¦ (Structs in files) A program writes a ‹struct› straight to a file with ‹fwrite›, and another machine reads it wrongly. Name three causes and the cure.
. (1) Lubangnya bisa berbeda, dan isinya sampah. (2) Lebar ‹long› atau pointer berbeda. (3) Urutan byte: *little endian* menyimpan ‹0x12345678› sebagai ‹78 56 34 12›. ¦ (1) Holes may differ, and hold garbage. (2) The width of ‹long› or pointers differs. (3) Byte order: *little endian* stores ‹0x12345678› as ‹78 56 34 12›.
. Tulis medan satu per satu, byte demi byte, dengan geseran: ‹b[0] = x; b[1] = x >> 8; …›. Geseran bekerja pada nilai, bukan pada memori, jadi hasilnya sama di mana pun. Register perangkat keras yang dipetakan ke memori punya masalah yang sama. $\blacksquare$ ¦ Write fields one by one, byte by byte, with shifts: ‹b[0] = x; b[1] = x >> 8; …›. Shifts work on values, not on memory, so the result is the same everywhere. Memory-mapped hardware registers have the same problem. $\blacksquare$
}
? ‹struct { uint8_t a; uint32_t b; uint16_t c; }›: ukurannya? ¦ ‹struct { uint8_t a; uint32_t b; uint16_t c; }›: its size?
+ 12
- 7
- 8
- 10
^ Offset 0, 4, 8, lalu dibulatkan ke 12. ¦ Offsets 0, 4, 8, then rounded to 12.
? Dan sesudah diurutkan dari besar ke kecil? ¦ And once sorted from large to small?
+ 8
- 7
- 12
- 16
^ $4+2+1=7$, dibulatkan ke 8. ¦ $4+2+1=7$, rounded to 8.
? Kenapa ada lubang di **akhir** struct? ¦ Why is there a hole at the **end** of a struct?
+ Supaya elemen berikutnya di larik juga pas alignmentnya ¦ So that the next element of an array is aligned too
- Untuk byte 0 penutup ¦ For a closing 0 byte
- Untuk alamat struct berikutnya ¦ For the next struct's address
- Kompilator menyimpan ukurannya di sana ¦ The compiler keeps its size there
^ Larik nggak punya lubang di antara elemennya. ¦ Arrays have no gaps between elements.
? ‹p->x› adalah singkatan dari? ¦ ‹p->x› is short for?
+ ‹(*p).x›
- ‹*(p.x)›
- ‹&p.x›
- ‹p[x]›
^ Di mesinnya: muat dari alamat ‹p› ditambah offset ‹x›. ¦ In the machine: load from address ‹p› plus the offset of ‹x›.
? Apa gunanya ‹struct node **at› waktu menyisipkan? ¦ What does ‹struct node **at› buy when inserting?
+ Kepala senarai dan tengahnya diperlakukan sama ¦ The head of the list and its middle are treated alike
- Senarainya jadi berarah dua ¦ The list becomes doubly linked
- Aksesnya dua kali lebih cepat ¦ Access is twice as fast
- Ia mencegah kebocoran memori ¦ It prevents memory leaks
^ Dua-duanya "sebuah pointer yang harus diubah". ¦ Both are "a pointer to be changed".
? Di RV32 (*little endian*) ‹0xA1B2C3D4› disimpan di alamat 100. Byte di alamat 101? ¦ On RV32 (*little endian*) ‹0xA1B2C3D4› is stored at address 100. The byte at address 101?
+ ‹0xC3›
- ‹0xB2›
- ‹0xD4›
- ‹0xA1›
^ Byte terendah di alamat terendah. ¦ The lowest byte at the lowest address.
`),

lesson('ca-tumpukan', 'ca-bahasa', 'Stack dan heap ¦ Stack and heap', 'Dua cara memesan memori: yang satu gratis tapi harus dikembalikan terbalik, yang lain bebas tapi bisa bocor dan berlubang. ¦ Two ways to ask for memory: one is free but must be returned in reverse, the other is flexible but can leak and fragment.', String.raw`
@ ca-memori Memori sebuah program sederhana. Stack tumbuh ke bawah, heap ke atas. ¦ The memory of a simple program. The stack grows down, the heap grows up.
| | Stack | Heap
| Memesan ¦ To allocate | kurangi ‹sp› ¦ lower ‹sp› | ‹malloc(n)›
| Mengembalikan ¦ To return | otomatis di akhir fungsi ¦ automatic when the function ends | ‹free(p)›, sekali saja ¦ ‹free(p)›, exactly once
| Umurnya ¦ Lifetime | selama fungsinya jalan ¦ while its function runs | sampai kamu mengembalikannya ¦ until you return it
| Kesalahan khas ¦ Typical mistake | mengembalikan alamat variabel lokal ¦ returning the address of a local variable | bocor, dipakai sesudah ‹free› ¦ leaks, use after ‹free›
# Stack
. Tiap pemanggilan mendapat **bingkai**: variabel lokal dan register yang harus disimpan. Karena yang dipanggil terakhir selesai duluan, memesan dan mengembalikan cuma penambahan pada ‹sp›. ¦ Each call gets a **frame**: local variables and registers to be saved. Since what was called last finishes first, allocating and returning is a mere addition on ‹sp›.
{! (Berapa dalam?) Kalau graf pemanggilan nggak punya lingkaran, stack terdalam adalah **jalan terpanjang** di sana, dengan ukuran bingkai sebagai bobot. ¦ (How deep?) If the call graph has no loops, the deepest stack is the **longest path** in it, weighted by frame sizes.
. **Asumsi:** ukuran bingkai tetap, tanpa pointer fungsi, dan interupsi dihitung terpisah. ¦ **Assumptions:** fixed frame sizes, no function pointers, and interrupts counted apart.
. Di saat mana pun, bingkai yang ada di stack adalah rantai pemanggilan yang belum selesai: sebuah jalan dari ‹main›. Jadi dalamnya paling banyak jalan terpanjang ✓, dan tercapai kalau rantai itu memang bisa terjadi. ¦ At any time the frames on the stack are the chain of unfinished calls: a path from ‹main›. So the depth is at most the longest path ✓, reached if that chain can really occur.
. Tanpa lingkaran, itu [satu putaran menurut urutan topologis](#/math/lessons/ag-jalur). $\blacksquare$ ¦ Without loops this is [one round in topological order](#/math/lessons/ag-jalur). $\blacksquare$
. **Batas berlakunya:** rekursi adalah lingkaran. Dalamnya lalu bergantung pada data, dan perangkat lunak kritis biasanya melarangnya. ¦ **Where it stops:** recursion is a loop. Depth then depends on the data, and safety-critical software usually forbids it.
}
{= ‹main› (64) memanggil ‹read› (128) dan ‹solve› (48). ‹solve› memanggil ‹sort› (96) dan ‹log› (32). ‹read› memanggil ‹log›. Interupsi bisa datang kapan saja dan butuh 160. Berapa byte yang harus disediakan? ¦ ‹main› (64) calls ‹read› (128) and ‹solve› (48). ‹solve› calls ‹sort› (96) and ‹log› (32). ‹read› calls ‹log›. An interrupt may come at any time and needs 160. How many bytes must be reserved?
. $64+128+32=224$, $64+48+96=208$. Ditambah 160: 384 byte. ¦ $64+128+32=224$, $64+48+96=208$. Plus 160: 384 bytes.
}
# Heap
. ‹malloc› nggak ajaib. Ini versi yang bekerja dalam 25 baris: tiap blok punya kepala berisi ukurannya, jadi blok berikutnya selalu bisa ditemukan. ¦ ‹malloc› is no magic. Here is a working one in 25 lines: each block has a header with its size, so the next block can always be found.
$ c/heap.c
> heap
. Angka dengan minus itu bebas. Di baris kedua ada 576 byte bebas, tapi permintaan 300 gagal: **fragmentasi**. Sesudah semuanya dikembalikan, potongannya digabung lagi. ¦ Numbers with a minus are free. In the second line 576 bytes are free, yet a request for 300 fails: **fragmentation**. Once all is returned, the pieces are merged again.
{! (Aturan 50 persen, Knuth) Dalam keadaan tunak, dengan blok bebas yang selalu digabung, banyaknya lubang rata-rata sekitar **setengah** dari banyaknya blok terpakai. ¦ (The fifty percent rule, Knuth) In a steady state, with adjacent free blocks always merged, the number of holes averages about **half** the number of used blocks.
. **Asumsi:** memesan dan mengembalikan sama sering, blok yang dikembalikan dipilih acak, dan pemesanan hampir selalu menyisakan sisa di lubangnya. ¦ **Assumptions:** allocations and returns are equally frequent, the returned block is random, and an allocation nearly always leaves a rest of its hole.
. Beri tiap blok terpakai nilai $h$ = banyaknya tetangga yang bebas (0, 1, atau 2). Dua lubang nggak pernah bersebelahan, jadi tiap lubang punya dua tetangga terpakai (abaikan ujungnya): $2M=\sum h$ dengan $M$ banyaknya lubang. ¦ Give each used block the value $h$ = the number of its free neighbours (0, 1 or 2). Two holes are never adjacent, so each hole has two used neighbours (ignoring the ends): $2M=\sum h$, with $M$ the number of holes.
. Mengembalikan blok dengan $h=0,1,2$ mengubah $M$ sebesar $+1,0,-1$: yaitu $1-h$. Memesan nggak mengubah $M$. Di keadaan tunak rata-rata $1-h$ harus 0, jadi $\bar h=1$ dan $2M=N$ ✓. $\blacksquare$ ¦ Returning a block with $h=0,1,2$ changes $M$ by $+1,0,-1$: that is $1-h$. Allocating does not change $M$. In a steady state the mean of $1-h$ must be 0, so $\bar h=1$ and $2M=N$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau semua permintaan berukuran sama, pemesanan sering memakai lubang sampai habis, dan lubangnya jauh lebih sedikit. ¦ **Where it stops:** if all requests have the same size, allocations often use up a hole completely, and there are far fewer holes.
}
& ca-separuh Lubang per blok terpakai, disimulasikan dengan ‹malloc› first-fit seperti di atas. Penggeser: ragam ukuran permintaan. Makin sedikit ragamnya, makin sering lubang terisi pas, dan makin jauh ia di bawah $\frac12$. ¦ Holes per used block, simulated with a first-fit ‹malloc› like the one above. Slider: how varied the request sizes are. The fewer sizes, the more often a hole is filled exactly, and the farther it falls below $\frac12$.
{= 10 000 blok terpakai rata-rata 64 byte. Lubangnya rata-rata sama besar. Berapa bagian heap yang terbuang? ¦ 10,000 used blocks of 64 bytes on average. Holes are of the same average size. What share of the heap is wasted?
. 5000 lubang: $\frac{5000}{15000}=\frac13$. Karena itu ‹malloc› modern menyimpan daftar terpisah per ukuran, seperti di keterangan batas tadi. ¦ 5000 holes: $\frac{5000}{15000}=\frac13$. That is why a modern ‹malloc› keeps separate lists per size, as in the limit just mentioned.
}
# Tantangan ¦ Challenges
{ (Menggabung dalam waktu tetap) Program tadi menggabung sambil berjalan dari depan. Tunjukkan cara menggabung ke **dua** arah dalam waktu tetap waktu ‹free›, dan kenapa paling banyak dua penggabungan cukup. ¦ (Merging in constant time) The program merges while walking from the front. Show how to merge in **both** directions in constant time at ‹free›, and why two merges are enough.
. Simpan ukuran juga di **akhir** tiap blok. Tepat sebelum kepala sebuah blok ada akhir blok sebelumnya, jadi awalnya diketahui. ¦ Store the size at the **end** of each block too. Just before a block's header lies the end of the previous one, so its start is known.
. Invarian: nggak ada dua blok bebas yang bersebelahan. Sebelum ‹free›, tetangga kiri dan kanan masing-masing bebas atau nggak, tapi yang di belakang mereka pasti terpakai. Jadi paling banyak satu penggabungan per sisi, dan invariannya kembali. $\blacksquare$ ¦ Invariant: no two free blocks are adjacent. Before ‹free›, the left and right neighbours may be free, but those behind them are surely used. So at most one merge per side, and the invariant is back. $\blacksquare$
}
{ (Arena) Sebuah kompilator memesan jutaan simpul kecil dan membuang semuanya sekaligus di akhir. Rancang cara yang memesan dalam beberapa instruksi. Apa yang kamu korbankan? ¦ (An arena) A compiler allocates millions of small nodes and drops them all at once at the end. Design a way that allocates in a few instructions. What do you give up?
. Satu blok besar dan satu pointer: ‹p = (top + 7) & ~7; top = p + n;›, lalu cek batasnya. Kalau penuh, pesan blok besar baru. Mengembalikan semuanya: ‹top = start›. ¦ One big block and one pointer: ‹p = (top + 7) & ~7; top = p + n;›, then check the limit. If full, get a new big block. Returning everything: ‹top = start›.
. Nggak ada kepala dan fragmentasi, dan data yang dibuat bersamaan tinggal berdekatan. Yang hilang: mengembalikan satu simpul saja. Ini stack dengan umur yang kamu pilih sendiri. $\blacksquare$ ¦ No headers, no fragmentation, and data made together lives together. What is lost: returning a single node. It is a stack whose lifetime you choose. $\blacksquare$
}
{ (Menghitung penunjuk) Tiap blok menyimpan berapa pointer yang menunjuk kepadanya, dan dikembalikan waktu hitungannya nol. Buktikan ia nggak pernah mengembalikan blok yang masih bisa dicapai, dan tunjukkan kapan ia bocor. ¦ (Counting references) Each block stores how many pointers point to it, and is returned when the count is zero. Prove it never returns a block that can still be reached, and show when it leaks.
. Bisa dicapai berarti ada rantai pointer dari variabel program. Yang terakhir di rantai itu menunjuk bloknya, jadi hitungannya $\ge1$ ✓. ¦ Reachable means a chain of pointers from the program's variables. The last of that chain points to the block, so its count is $\ge1$ ✓.
. Bocor: dua blok yang saling menunjuk. Hitungannya tetap 1 walau nggak ada yang mencapainya. Python memakai hitungan seperti ini **dan** pencari lingkaran. $\blacksquare$ ¦ A leak: two blocks pointing to each other. Their counts stay 1 though nothing reaches them. Python uses such counts **and** a search for loops. $\blacksquare$
}
? Fungsi mengembalikan ‹&x› dengan ‹x› variabel lokal. Apa yang salah? ¦ A function returns ‹&x› for a local variable ‹x›. What is wrong?
+ Bingkainya sudah nggak ada; panggilan berikutnya menimpanya ¦ Its frame is gone; the next call overwrites it
- ‹x› disalin dua kali ¦ ‹x› is copied twice
- Memorinya bocor ¦ The memory leaks
- Nggak ada ¦ Nothing
^ Kadang masih "benar" sampai fungsi lain dipanggil. ¦ It may look "right" until another function is called.
? ‹free(p); *p = 1;›. Itu? ¦ ‹free(p); *p = 1;›. That is?
+ Nggak terdefinisi: blok itu mungkin sudah milik yang lain ¦ Undefined: the block may already belong to someone else
- Aman, asal segera ¦ Safe if done at once
- Kebocoran memori ¦ A memory leak
- Ditolak kompilator ¦ Rejected by the compiler
^ ‹-fsanitize=address› menemukannya waktu dijalankan. ¦ ‹-fsanitize=address› finds it at run time.
? Kenapa memesan di stack hampir gratis? ¦ Why is allocating on the stack almost free?
+ Cuma satu penambahan pada ‹sp› untuk seluruh bingkai ¦ It is one addition on ‹sp› for the whole frame
- Stack ada di dalam register ¦ The stack is in registers
- Stack nggak pernah penuh ¦ The stack is never full
- Kompilator mengosongkannya dulu ¦ The compiler clears it first
^ Dan isinya sampah sampai kamu menulisnya. ¦ And it holds garbage until you write to it.
? Heap punya 1 MB bebas, tapi ‹malloc(100000)› gagal. Kenapa bisa? ¦ A heap has 1 MB free, yet ‹malloc(100000)› fails. How come?
+ Nggak ada satu lubang pun yang sebesar itu ¦ No single hole is that large
- ‹malloc› cuma untuk blok kecil ¦ ‹malloc› is only for small blocks
- Stacknya penuh ¦ The stack is full
- Memorinya bocor ¦ Memory has leaked
^ C nggak bisa memindahkan blok, karena ada yang memegang alamatnya. ¦ C cannot move blocks, since someone holds their addresses.
? Fungsi rekursif dengan bingkai 48 byte, stack 8 MB. Kira-kira berapa dalam sebelum ia meluap? ¦ A recursive function with 48-byte frames and a stack of 8 MB. Roughly how deep before it overflows?
+ 175 ribu ¦ 175 thousand
- 8 juta ¦ 8 million
- 48 ribu ¦ 48 thousand
- 1000
^ $\frac{8\cdot2^{20}}{48}$. ¦ $\frac{8\cdot2^{20}}{48}$.
? Program memesan 1 kB di tiap permintaan dan lupa mengembalikannya, 100 kali per detik. Berapa lama sampai 1 GB habis? ¦ A program allocates 1 kB per request and forgets to return it, 100 times per second. How long until 1 GB is gone?
+ Sekitar 3 jam ¦ About 3 hours
- 10 detik ¦ 10 seconds
- Sebulan ¦ A month
- Nggak pernah ¦ Never
^ $10^4$ detik. Karena itu kebocoran sering lolos dari tes yang singkat. ¦ $10^4$ seconds. This is why leaks often escape short tests.
`),
];
