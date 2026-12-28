// C and assembly, part 1: bits, loops, pointers, structs, stack and heap. Notation: ../notation.js; code in hdl/c/.
import { lesson } from '../notation.js';

export const C_LANGUAGE = [
lesson('ca-bit', 'ca-bahasa', 'Bilangan sebagai bit ¦ Numbers as bits', 'Bab ini menjelaskan bagaimana C menyimpan bilangan bulat dalam bit, kapan sebuah hasil meluap, dan operasi bit yang tidak memerlukan loop. ¦ This chapter explains how C stores integers in bits, when a result overflows, and bit operations that need no loop.', String.raw`
. Di Python sebuah bilangan bulat boleh sebesar apa pun. Di dalam prosesor tidak begitu: sebuah register punya lebar yang tetap, misalnya 32 bit. Bahasa **C** ada tepat di atas prosesor, dan karena itu batas ini kelihatan di sana. Kita memakai C karena hampir semua sistem operasi, firmware, dan driver untuk chip ditulis dengannya, dan juga karena setiap barisnya mudah diterjemahkan menjadi instruksi. ¦ In Python an integer may be as large as you like. Inside a processor it is not so: a register has a fixed width, for example 32 bits. The language **C** sits right on top of the processor, and so this limit is visible there. We use C because nearly all operating systems, firmware and drivers for chips are written in it, and also because every line of it is easy to translate into instructions.
. Di [Verilog](#/chips/lessons/verilog-dasar) kita sudah melihat bilangan yang membungkus. Di C hal yang sama terjadi, tetapi dengan satu perbedaan yang berbahaya. Sebagian dari pembungkusan itu tidak hanya mengejutkan. Ia membuat **seluruh program** kehilangan artinya. ¦ In [Verilog](#/chips/lessons/verilog-dasar) we have already seen numbers that wrap around. In C the same happens, but with one dangerous difference. Part of that wrapping is not merely surprising. It makes the **whole program** lose its meaning.
# Dari berkas C ke program ¦ From a C file to a program
: Kompilator ¦ Compiler :: Program yang menerjemahkan sebuah berkas C menjadi instruksi untuk prosesor, sebelum program itu dijalankan. Yang kita pakai di sini bernama ‹gcc›. ¦ A program that translates a C file into instructions for the processor, before that program is run. The one we use here is called ‹gcc›.
: Tipe ¦ Type :: Keterangan tentang sebuah variabel yang mengatakan berapa bit yang dipakainya, dan bagaimana bit-bit itu dibaca. Di C tipenya ditulis di depan nama variabelnya dan tidak pernah berubah. ¦ A statement about a variable that says how many bits it uses, and how those bits are read. In C the type is written before the variable's name and never changes.
. Perintah ‹gcc program.c -o program› membuat programnya, dan ‹./program› menjalankannya. Selama belajar tambahkan selalu ‹-Wall -Wextra -fsanitize=undefined,address›. Dua yang pertama meminta peringatan. Yang ketiga menambahkan pemeriksaan ke dalam program itu, yang menghentikannya di saat ia melakukan sesuatu yang terlarang. ¦ The command ‹gcc program.c -o program› makes the program, and ‹./program› runs it. While learning, always add ‹-Wall -Wextra -fsanitize=undefined,address›. The first two ask for warnings. The third adds checks to the program, which stop it at the moment it does something forbidden.
. Tabel berikut berisi tipe-tipe yang sering dipakai. Kolom kedua berlaku untuk prosesor [RISC-V](#/chips/lessons/cpu-riscv) 32 bit, yang disebut RV32. Kolom ketiga berlaku untuk komputer biasa dengan Linux. ¦ The next table contains the types used most often. The second column applies to a 32-bit [RISC-V](#/chips/lessons/cpu-riscv) processor, called RV32. The third applies to an ordinary computer with Linux.
| Tipe ¦ Type | Bit (RV32) | Bit (x86-64 Linux) |
| ‹char› | 8 | 8 |
| ‹int› | 32 | 32 |
| ‹long›, pointer | 32 | 64 |
| ‹int32_t›, ‹uint8_t›, … | tertulis di namanya ¦ written in the name | tertulis di namanya ¦ written in the name |
. Sebuah tipe biasanya **bertanda**, jadi ia bisa menyimpan bilangan negatif. Kata ‹unsigned› di depannya, atau huruf ‹u› di ‹uint8_t›, membuatnya **tanpa tanda**. Konstanta ‹1u› adalah bilangan 1 tanpa tanda. ¦ A type is usually **signed**, so it can hold negative numbers. The word ‹unsigned› before it, or the letter ‹u› in ‹uint8_t›, makes it **unsigned**. The constant ‹1u› is the number 1 without a sign.
# Komplemen dua ¦ Two's complement
. Sebuah register hanya berisi bit. Apakah bit itu berarti bilangan positif atau negatif bergantung pada cara kita **membacanya**. Kita sebut bitnya $x_{n-1}\dots x_1x_0$, dengan $x_0$ yang paling kanan. ¦ A register contains only bits. Whether those bits mean a positive or a negative number depends on how we **read** them. We call the bits $x_{n-1}\dots x_1x_0$, with $x_0$ the rightmost.
: Nilai tanpa tanda ¦ Unsigned value :: $U=\sum_{i=0}^{n-1}x_i2^i$. Setiap bit punya bobot sebuah pangkat dua, dan $U$ ada di antara 0 dan $2^n-1$. ¦ $U=\sum_{i=0}^{n-1}x_i2^i$. Every bit has a power of two as its weight, and $U$ lies between 0 and $2^n-1$.
: Komplemen dua ¦ Two's complement :: Cara membaca bit yang sama dengan tanda: $S=U-2^nx_{n-1}$. Bit teratas lalu punya bobot negatif $-2^{n-1}$, dan $S$ ada di antara $-2^{n-1}$ dan $2^{n-1}-1$. ¦ The way to read the same bits with a sign: $S=U-2^nx_{n-1}$. The top bit then has the negative weight $-2^{n-1}$, and $S$ lies between $-2^{n-1}$ and $2^{n-1}-1$.
. Contohnya pola 8 bit ‹1111 1111›. Tanpa tanda itu 255. Dengan tanda itu $255-256=-1$. ¦ Take the 8-bit pattern ‹1111 1111›. Without a sign it is 255. With a sign it is $255-256=-1$.
. Kenapa semua prosesor memilih cara membaca ini, dan bukan misalnya satu bit untuk tanda dan sisanya untuk besarnya? Karena satu rangkaian penjumlah lalu cukup untuk keduanya. Untuk membuktikannya kita memakai tulisan $a\equiv b\pmod{2^n}$. Artinya selisih dari $a$ dan $b$ adalah kelipatan $2^n$, seperti dua waktu yang ditunjukkan oleh posisi jarum jam yang sama. ¦ Why did all processors choose this way of reading, and not for example one bit for the sign and the rest for the size? Because one adder circuit is then enough for both. To prove this we use the notation $a\equiv b\pmod{2^n}$. It means that $a$ and $b$ differ by a multiple of $2^n$, like two times that are shown by the same position of the hands of a clock.
{! **Satu penjumlah untuk keduanya.** Sebuah penjumlah $n$ bit yang membuang carry terakhirnya menghitung $a+b$ dan $a-b$ dengan benar modulo $2^n$, untuk kedua cara membaca. Hasil yang bertanda tepat benar kalau ia muat di $n$ bit. ¦ **One adder for both.** An $n$-bit adder that drops its last carry computes $a+b$ and $a-b$ correctly modulo $2^n$, for both ways of reading. The signed result is exactly right if it fits in $n$ bits.
. **Asumsi:** kedua masukan dan hasilnya mempunyai $n$ bit. $U_a$ dan $S_a$ adalah nilai dari $a$ tanpa dan dengan tanda, dan begitu juga untuk $b$. ¦ **Assumption:** both inputs and the result have $n$ bits. $U_a$ and $S_a$ are the values of $a$ without and with a sign, and likewise for $b$.
. **Langkah 1: kedua nilai itu sekelas.** Menurut definisinya $S-U$ adalah 0 atau $-2^n$. Jadi $S\equiv U\pmod{2^n}$. ¦ **Step 1: the two values are in the same class.** By definition $S-U$ is 0 or $-2^n$. So $S\equiv U\pmod{2^n}$.
. **Langkah 2: penjumlahan.** Membuang carry terakhir berarti mengurangi hasilnya dengan $2^n$. Kelasnya tidak berubah, dan karena itu ¦ **Step 2: addition.** Dropping the last carry means subtracting $2^n$ from the result. Its class does not change, and so
= U_s\equiv U_a+U_b\equiv S_a+S_b\pmod{2^n}
. dengan $U_s$ nilai tanpa tanda dari hasilnya. ¦ where $U_s$ is the unsigned value of the result.
. **Langkah 3: hasil yang muat pasti tepat.** Bilangan bertanda dengan $n$ bit mengisi selang dari $-2^{n-1}$ sampai $2^{n-1}-1$. Itu $2^n$ bilangan berurutan, jadi ada tepat satu dari setiap kelas. Kalau $S_a+S_b$ ada di dalam selang itu, ia satu-satunya bilangan di sana dari kelas yang benar. Jadi itulah yang dibaca. ¦ **Step 3: a result that fits is exact.** Signed numbers of $n$ bits fill the interval from $-2^{n-1}$ to $2^{n-1}-1$. Those are $2^n$ numbers in a row, so there is exactly one of every class. If $S_a+S_b$ lies in that interval, it is the only number there of the right class. So that is what is read.
. **Langkah 4: pengurangan.** Tulis $\overline b$ untuk $b$ dengan semua bitnya dibalik. Maka $b+\overline b$ terdiri dari angka 1 saja, jadi sama dengan $2^n-1$. Dari situ $-b\equiv\overline b+1$. Mengurangi berarti menjumlahkan $\overline b+1$, dengan penjumlah yang sama. $\blacksquare$ ¦ **Step 4: subtraction.** Write $\overline b$ for $b$ with all its bits inverted. Then $b+\overline b$ consists of ones only, so it equals $2^n-1$. From that, $-b\equiv\overline b+1$. Subtracting means adding $\overline b+1$, with the same adder. $\blacksquare$
. **Artinya.** RISC-V hanya punya satu instruksi ‹add›, dan ia dipakai untuk bilangan bertanda maupun tanpa tanda. ¦ **What it means.** RISC-V has only one instruction ‹add›, and it is used for signed and unsigned numbers alike.
. **Batas berlakunya:** pembagian, pergeseran ke kanan, dan perbandingan **bukan** operasi modulo $2^n$. Karena itu untuk mereka ada dua instruksi: ‹div› dan ‹divu›, ‹sra› dan ‹srl›, ‹slt› dan ‹sltu›. ¦ **Where it stops:** division, shifting right and comparison are **not** operations modulo $2^n$. So for these there are two instructions each: ‹div› and ‹divu›, ‹sra› and ‹srl›, ‹slt› and ‹sltu›.
}
: Overflow (meluap) ¦ Overflow :: Hasil yang sebenarnya tidak muat di banyaknya bit yang tersedia, jadi yang tersimpan adalah bilangan yang lain. ¦ The true result does not fit in the number of bits available, so that a different number is stored.
. Bagaimana sebuah program bisa tahu bahwa sebuah penjumlahan bertanda sudah meluap, kalau ia hanya melihat hasil yang salah? Tanda dari ketiga bilangannya sudah cukup. Di bawah ini $\oplus$ adalah XOR per bit (di C ditulis ‹^›), dan $\wedge$ adalah AND per bit (di C ditulis ‹&›). ¦ How can a program know that a signed addition has overflowed, if it sees only the wrong result? The signs of the three numbers are enough. Below, $\oplus$ is the bitwise XOR (written ‹^› in C), and $\wedge$ is the bitwise AND (written ‹&› in C).
{! **Kapan sebuah jumlah meluap.** Sebuah jumlah bertanda $s=a+b$ meluap tepat kalau $a$ dan $b$ bertanda sama dan $s$ bertanda lain. Itu tepat kalau bit teratas dari $(a\oplus s)\wedge(b\oplus s)$ adalah 1. ¦ **When a sum overflows.** A signed sum $s=a+b$ overflows exactly if $a$ and $b$ have the same sign and $s$ has the other. That is exactly if the top bit of $(a\oplus s)\wedge(b\oplus s)$ is 1.
. **Asumsi:** komplemen dua dengan $n$ bit, dan $s$ adalah hasil yang tersimpan. ¦ **Assumption:** two's complement with $n$ bits, and $s$ is the stored result.
. **Langkah 1: tandanya berbeda.** Lalu $a+b$ terletak di antara $a$ dan $b$. Keduanya muat, jadi jumlahnya juga muat. ¦ **Step 1: the signs differ.** Then $a+b$ lies between $a$ and $b$. Both fit, so the sum fits as well.
. **Langkah 2: keduanya tidak negatif.** Jumlahnya paling besar $2^n-2$. Kalau ia muat, $s\ge0$. Kalau tidak, $a+b\ge2^{n-1}$, dan yang tersimpan adalah $s=a+b-2^n$, yang negatif. ¦ **Step 2: both are not negative.** The sum is at most $2^n-2$. If it fits, $s\ge0$. If not, $a+b\ge2^{n-1}$, and what is stored is $s=a+b-2^n$, which is negative.
. **Langkah 3: keduanya negatif.** Jumlahnya paling kecil $-2^n$. Kalau ia muat, $s<0$. Kalau tidak, yang tersimpan adalah $s=a+b+2^n$, yang tidak negatif. ¦ **Step 3: both are negative.** The sum is at least $-2^n$. If it fits, $s<0$. If not, what is stored is $s=a+b+2^n$, which is not negative.
. **Langkah 4: sebagai operasi bit.** Bit teratas adalah bit tanda. Bit teratas dari $a\oplus s$ adalah 1 kalau tanda dari $a$ dan $s$ berbeda, dan begitu juga untuk $b\oplus s$. AND-nya 1 kalau tanda dari $s$ berbeda dari **keduanya**. Itu hanya mungkin kalau $a$ dan $b$ bertanda sama. $\blacksquare$ ¦ **Step 4: as a bit operation.** The top bit is the sign bit. The top bit of $a\oplus s$ is 1 if the signs of $a$ and $s$ differ, and likewise for $b\oplus s$. Their AND is 1 if the sign of $s$ differs from **both**. That is possible only if $a$ and $b$ have the same sign. $\blacksquare$
}
. Program berikut memeriksa kedua hal itu, dan beberapa hal lain dari bab ini. ‹printf› mencetak teks, dan setiap ‹%d› di dalamnya diganti oleh sebuah bilangan. ¦ The next program checks these two things, and some others from this chapter. ‹printf› prints text, and every ‹%d› in it is replaced by a number.
$ c/bits.c
> bits
. Lihat baris pertama dari keluarannya. Lawan dari $-128$ adalah 128, dan itu tidak muat di 8 bit bertanda, yang hanya sampai 127. Jadi ia kembali menjadi $-128$. ¦ Look at the first line of the output. The negative of $-128$ is 128, and that does not fit in 8 signed bits, which go only up to 127. So it becomes $-128$ again.
{= **Kenapa $-1<1u$ salah?** Program itu mencetak bahwa $-1<1$ benar, tetapi $-1<1u$ salah. Jelaskan. ¦ **Why is $-1<1u$ false?** The program prints that $-1<1$ is true, but $-1<1u$ is false. Explain.
. **Aturannya.** Kalau salah satu sisi dari sebuah perbandingan ‹unsigned›, C mengubah sisi yang lain menjadi ‹unsigned› juga. Bitnya tidak berubah. Hanya cara membacanya yang berubah. ¦ **The rule.** If one side of a comparison is ‹unsigned›, C converts the other side to ‹unsigned› as well. Its bits do not change. Only the way of reading them does.
. **Di sini.** Pola bit dari $-1$ berisi 32 angka 1. Tanpa tanda itu $2^{32}-1$, dan bilangan itu jauh lebih besar dari 1. ¦ **Here.** The bit pattern of $-1$ consists of 32 ones. Without a sign that is $2^{32}-1$, and that number is far larger than 1.
. **Akibatnya.** Loop ‹for (unsigned i = n - 1; i >= 0; i--)› tidak pernah berhenti. ‹i› tidak pernah negatif, jadi syaratnya selalu benar. ¦ **The consequence.** The loop ‹for (unsigned i = n - 1; i >= 0; i--)› never ends. ‹i› is never negative, so its condition is always true.
}
# Yang tidak terdefinisi ¦ What is undefined
: Undefined behaviour ¦ Undefined behaviour :: Sesuatu yang menurut standar C tidak punya arti. Kompilator boleh menganggap bahwa itu tidak pernah terjadi. Kalau terjadi juga, apa pun boleh terjadi di seluruh program. ¦ Something that has no meaning according to the C standard. The compiler may assume that it never happens. If it happens all the same, anything may happen in the whole program.
. Overflow dari sebuah tipe ‹unsigned› terdefinisi dengan baik: hasilnya modulo $2^n$. Overflow dari tipe **bertanda** adalah undefined behaviour. Begitu juga membagi dengan nol, membaca di luar sebuah larik, dan menggeser sejauh lebar tipenya atau lebih. ¦ Overflow of an ‹unsigned› type is well defined: the result is modulo $2^n$. Overflow of a **signed** type is undefined behaviour. So are dividing by zero, reading outside an array, and shifting by the width of the type or more.
. Ini bukan soal teori saja. Kompilator memakai anggapan itu untuk membuat program lebih cepat. Sebuah pemeriksaan ‹if (x + 1 < x)› untuk ‹int x› hanya bisa benar kalau ada overflow. Jadi kompilator boleh menghapusnya **seluruhnya**, dan justru perlindunganmu yang hilang. ¦ This is not only a matter of theory. The compiler uses that assumption to make programs faster. A check ‹if (x + 1 < x)› for an ‹int x› can be true only if there is overflow. So the compiler may remove it **entirely**, and it is exactly your protection that disappears.
. Karena itu overflow harus diperiksa **sebelum** menjumlahkan. Cara lain adalah menjumlahkan sebagai ‹unsigned›, seperti fungsi ‹overflows› di program tadi. ¦ So overflow must be checked **before** adding. Another way is to add as ‹unsigned›, like the function ‹overflows› in the program above.
# Menghitung angka 1 tanpa loop ¦ Counting ones without a loop
. Fungsi ‹ones› di program itu menghitung banyaknya angka 1 di sebuah bilangan 32 bit. Kita bisa melihat bitnya satu per satu, dan itu 32 langkah. Tetapi sebuah register bisa juga dipandang sebagai **beberapa bilangan kecil** yang berjajar. Satu instruksi lalu mengerjakan semuanya sekaligus. Cara ini disebut SWAR (SIMD within a register). ¦ The function ‹ones› in the program counts the ones in a 32-bit number. We could look at the bits one by one, and that is 32 steps. But a register can also be seen as **several small numbers** side by side. One instruction then works on all of them at once. This method is called SWAR (SIMD within a register).
{= **SWAR untuk 8 bit.** Hitung banyaknya angka 1 di $x=\texttt{0xB7}$ dengan cara itu. Awalan ‹0x› menandai bilangan heksadesimal, jadi $x=1011\,0111$. ¦ **SWAR for 8 bits.** Count the ones in $x=\texttt{0xB7}$ by that method. The prefix ‹0x› marks a hexadecimal number, so $x=1011\,0111$.
. **Langkah 1: per dua bit.** Kita bagi $x$ menjadi pasangan: $10\,11\,01\,11$. Banyaknya angka 1 di dalamnya $1,2,1,2$. Sebuah pasangan dengan bit $h$ dan $l$ bernilai $2h+l$, dan banyaknya angka 1 adalah $h+l$. Jadi dari setiap pasangan kita kurangi $h$: ¦ **Step 1: per two bits.** We divide $x$ into pairs: $10\,11\,01\,11$. The numbers of ones in them are $1,2,1,2$. A pair with bits $h$ and $l$ has the value $2h+l$, and its number of ones is $h+l$. So from every pair we subtract $h$:
= x-\big((x\gg1)\wedge01\,01\,01\,01\big)=01\,10\,01\,10
. Di sini $\gg1$ adalah pergeseran satu tempat ke kanan. AND dengan $01\,01\,01\,01$ menyisakan hanya bit $h$ dari setiap pasangan. ¦ Here $\gg1$ is a shift by one place to the right. The AND with $01\,01\,01\,01$ leaves only the bit $h$ of every pair.
. **Langkah 2: per empat bit.** Jumlahkan pasangan yang bersebelahan: $1+2=3$ dan $1+2=3$. ¦ **Step 2: per four bits.** Add neighbouring pairs: $1+2=3$ and $1+2=3$.
. **Langkah 3: semuanya.** $3+3=6$, dan memang ada enam angka 1 di $1011\,0111$. ¦ **Step 3: all of it.** $3+3=6$, and there are indeed six ones in $1011\,0111$.
. **Untuk 32 bit.** Setelah langkah per byte ada empat jumlah kecil. Perkalian dengan ‹0x01010101› menjumlahkan keempatnya di byte teratas. Jadi seluruhnya hanya memerlukan sekitar selusin instruksi, dan tidak ada percabangan. ¦ **For 32 bits.** After the step per byte there are four small sums. Multiplying by ‹0x01010101› adds all four in the top byte. So the whole takes only about a dozen instructions, and there is no branch.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Tanpa tanda ¦ Unsigned | $U=\sum x_i2^i$ |
| Komplemen dua ¦ Two's complement | $S=U-2^nx_{n-1}$ |
| Lawan dari $b$ ¦ Negative of $b$ | $-b\equiv\overline b+1$ |
| Meluap ¦ Overflow | Bit teratas dari $(a\oplus s)\wedge(b\oplus s)$ ¦ Top bit of $(a\oplus s)\wedge(b\oplus s)$ |
| Undefined behaviour | Kompilator boleh menganggap itu tidak pernah terjadi ¦ The compiler may assume it never happens |
# Tantangan ¦ Challenges
{ **Bit yang terendah.** Misalkan $x$ sebuah bilangan tanpa tanda yang bukan nol. Buktikan bahwa ‹x & -x› menyisakan hanya angka 1 yang terendah dari $x$, dan bahwa ‹x & (x - 1)› membuang tepat angka 1 itu. Pakailah yang kedua untuk memeriksa apakah sebuah bilangan adalah pangkat dua. ¦ **The lowest bit.** Let $x$ be an unsigned number other than zero. Prove that ‹x & -x› leaves only the lowest one bit of $x$, and that ‹x & (x - 1)› removes exactly that bit. Use the second to test whether a number is a power of two.
. **Langkah 1: tulis bentuknya.** Tulis $x=u\,1\,0^k$. Artinya: bit-bit $u$, lalu angka 1 yang terendah, lalu $k$ angka 0. ¦ **Step 1: write its form.** Write $x=u\,1\,0^k$. That means: some bits $u$, then the lowest one, then $k$ zeros.
. **Langkah 2: ‹x & -x›.** Balik semua bit: $\overline x=\overline u\,0\,1^k$. Tambah satu: semua angka 1 di kanan menjadi 0, dan carry-nya mengisi angka 0 itu. Jadi $-x=\overline u\,1\,0^k$. AND dengan $x$ memberi $0\,1\,0^k$, karena $u\wedge\overline u=0$. ¦ **Step 2: ‹x & -x›.** Invert all bits: $\overline x=\overline u\,0\,1^k$. Add one: all ones on the right become 0, and the carry fills that zero. So $-x=\overline u\,1\,0^k$. The AND with $x$ gives $0\,1\,0^k$, because $u\wedge\overline u=0$.
. **Langkah 3: ‹x & (x - 1)›.** Mengurangi satu memberi $x-1=u\,0\,1^k$. AND dengan $x$ memberi $u\,0\,0^k$. ¦ **Step 3: ‹x & (x - 1)›.** Subtracting one gives $x-1=u\,0\,1^k$. The AND with $x$ gives $u\,0\,0^k$.
. **Langkah 4: pangkat dua.** Sebuah pangkat dua punya tepat satu angka 1. Jadi setelah yang terendah dibuang tidak ada yang tersisa. Pemeriksaannya ‹x && !(x & (x - 1))›, dan bagian pertamanya menyingkirkan nol. $\blacksquare$ ¦ **Step 4: powers of two.** A power of two has exactly one one bit. So after the lowest has been removed nothing is left. The test is ‹x && !(x & (x - 1))›, and its first part excludes zero. $\blacksquare$
}
{ **Rata-rata tanpa meluap.** $a$ dan $b$ adalah bilangan tanpa tanda. Menghitung $\frac{a+b}2$ secara langsung bisa meluap. Buktikan $a+b=2(a\wedge b)+(a\oplus b)$, dan tunjukkan bahwa ‹(a & b) + ((a ^ b) >> 1)› memberi $\lfloor\frac{a+b}2\rfloor$ tanpa pernah meluap. ¦ **An average without overflow.** $a$ and $b$ are unsigned numbers. Computing $\frac{a+b}2$ directly may overflow. Prove $a+b=2(a\wedge b)+(a\oplus b)$, and show that ‹(a & b) + ((a ^ b) >> 1)› gives $\lfloor\frac{a+b}2\rfloor$ without ever overflowing.
. **Langkah 1: satu bit.** Untuk dua bit berlaku $a_i+b_i=2a_ib_i+(a_i\oplus b_i)$. Itu tepat [half adder](#/chips/lessons/kombinasional): AND adalah carry-nya, dan XOR adalah jumlahnya. ¦ **Step 1: one bit.** For two bits, $a_i+b_i=2a_ib_i+(a_i\oplus b_i)$. That is exactly the [half adder](#/chips/lessons/kombinasional): the AND is its carry, and the XOR is its sum.
. **Langkah 2: semua bit.** Kalikan dengan $2^i$, dan jumlahkan untuk semua $i$. Hasilnya rumus untuk $a+b$. ¦ **Step 2: all bits.** Multiply by $2^i$, and add over all $i$. The result is the formula for $a+b$.
. **Langkah 3: bagi dua.** $\frac{a+b}2=(a\wedge b)+\frac{a\oplus b}2$. Bagian pertama adalah bilangan bulat. Jadi hanya bagian kedua yang dibulatkan ke bawah, dan itulah yang dilakukan pergeserannya. ¦ **Step 3: halve it.** $\frac{a+b}2=(a\wedge b)+\frac{a\oplus b}2$. The first part is a whole number. So only the second part is rounded down, and that is what the shift does.
. **Langkah 4: tidak meluap.** Hasilnya terletak di antara $a$ dan $b$, jadi ia selalu muat. $\blacksquare$ ¦ **Step 4: no overflow.** The result lies between $a$ and $b$, so it always fits. $\blacksquare$
}
{ **Yang sendirian.** Setiap bilangan di sebuah larik muncul tepat dua kali, kecuali satu yang muncul sekali. Temukan bilangan itu dalam satu lintasan, dengan satu variabel tambahan. Lalu kerjakan kasus di mana **dua** bilangan yang berbeda muncul sekali, dengan memori tambahan yang tetap. ¦ **The lonely one.** Every number in an array occurs exactly twice, except one that occurs once. Find that number in one pass, with one extra variable. Then do the case in which **two** different numbers occur once, with a constant amount of extra memory.
. **Langkah 1: satu yang sendirian.** XOR-kan semuanya. Urutannya tidak penting, dan $x\oplus x=0$. Jadi semua pasangan menghilang, dan yang tersisa adalah yang sendirian. ¦ **Step 1: one lonely number.** XOR everything. The order does not matter, and $x\oplus x=0$. So all pairs vanish, and what is left is the lonely one.
. **Langkah 2: dua yang sendirian, $p$ dan $q$.** Sekarang hasilnya $p\oplus q$. Itu bukan nol, karena $p\ne q$. Ambil angka 1 yang terendah darinya, dengan cara dari tantangan pertama, dan sebut itu $m$. Di bit itu $p$ dan $q$ berbeda. ¦ **Step 2: two lonely ones, $p$ and $q$.** Now the result is $p\oplus q$. It is not zero, because $p\ne q$. Take its lowest one bit, by the method of the first challenge, and call it $m$. In that bit $p$ and $q$ differ.
. **Langkah 3: bagi dua kelompok.** Jalani lariknya sekali lagi. XOR-kan bilangan dengan bit $m$ dan bilangan tanpa bit $m$ secara terpisah. Dua bilangan yang sama selalu masuk ke kelompok yang sama. Jadi setiap kelompok punya tepat satu yang sendirian, dan Langkah 1 berlaku untuk masing-masing. $\blacksquare$ ¦ **Step 3: split into two groups.** Go through the array once more. XOR the numbers with bit $m$ and the numbers without it separately. Two equal numbers always land in the same group. So every group has exactly one lonely number, and Step 1 applies to each. $\blacksquare$
}
? Dijalankan ‹int8_t x = 100; x += 100;›. Hasilnya disimpan lagi di 8 bit dengan komplemen dua. Berapa ‹x›? ¦ ‹int8_t x = 100; x += 100;› is run. The result is stored back in 8 bits with two's complement. What is ‹x›?
+ -56
- 200
- 72
- 127
^ 200 tidak muat di bawah 128, dan yang tersimpan adalah $200-256=-56$. ¦ 200 does not fit below 128, and what is stored is $200-256=-56$.
? Kenapa RISC-V punya ‹sra› dan ‹srl› untuk menggeser ke kanan, tetapi hanya satu ‹sll› untuk menggeser ke kiri? ¦ Why does RISC-V have ‹sra› and ‹srl› for shifting right, but only one ‹sll› for shifting left?
+ Geser ke kiri adalah perkalian modulo $2^n$, dan itu sama untuk kedua cara membaca ¦ Shifting left is a multiplication modulo $2^n$, which is the same for both ways of reading
- Geser ke kiri lebih lambat daripada geser ke kanan ¦ Shifting left is slower than shifting right
- ‹sll› hanya boleh dipakai untuk bilangan ‹unsigned› ¦ ‹sll› may only be used for ‹unsigned› numbers
- Bit tandanya tidak pernah berubah saat digeser ke kiri ¦ The sign bit never changes when shifting left
^ Pada pergeseran ke kanan harus diketahui apa yang masuk dari atas: nol, atau salinan dari bit tanda. ¦ For a shift to the right it must be known what enters from the top: zeros, or copies of the sign bit.
? Berapa nilai ‹-7 >> 1› (dengan salinan bit tanda) dan ‹-7 / 2› di C? ¦ What are the values of ‹-7 >> 1› (with copies of the sign bit) and ‹-7 / 2› in C?
+ -4 dan -3 ¦ -4 and -3
- -3 dan -3 ¦ -3 and -3
- -4 dan -4 ¦ -4 and -4
- -3 dan -4 ¦ -3 and -4
^ Hasil tepatnya $-3.5$. Pergeseran membulatkannya ke bawah, dan pembagian di C membulatkannya ke arah nol. ¦ The exact result is $-3.5$. A shift rounds it down, and a division in C rounds it towards zero.
? Kompilator menghapus ‹if (x + 1 < x) error();› untuk sebuah ‹int x›. Kenapa ia boleh melakukan itu? ¦ The compiler removes ‹if (x + 1 < x) error();› for an ‹int x›. Why may it do that?
+ Karena overflow bertanda tidak terdefinisi, jadi ia boleh menganggapnya tidak terjadi ¦ Because signed overflow is undefined, so it may assume that it does not happen
- Karena ada kesalahan di dalam kompilatornya ¦ Because there is a mistake in the compiler
- Karena ‹x + 1› selalu dihitung dengan 64 bit ¦ Because ‹x + 1› is always computed with 64 bits
- Karena sebuah ‹int› tidak punya batas ¦ Because an ‹int› has no limit
^ Tanpa overflow $x+1$ selalu lebih besar dari $x$. Untuk ‹unsigned› pemeriksaan ini sah dan tidak dihapus. ¦ Without overflow $x+1$ is always larger than $x$. For ‹unsigned› this check is valid and is not removed.
? Berapa nilai ‹x & (x - 1)› untuk $x=40$? ¦ What is the value of ‹x & (x - 1)› for $x=40$?
+ 32
- 8
- 39
- 0
^ $40=101000_2$. Angka 1 yang terendah dibuang, dan yang tersisa $100000_2=32$. ¦ $40=101000_2$. The lowest one bit is removed, and what is left is $100000_2=32$.
? Operator ‹~› membalik semua bit. Berapa nilai ‹~5 + 1› untuk sebuah ‹int›? ¦ The operator ‹~› inverts all bits. What is the value of ‹~5 + 1› for an ‹int›?
+ -5
- -6
- -4
- 6
^ Membalik semua bit dan menambah satu memberi lawan dari bilangan itu. ¦ Inverting all bits and adding one gives the negative of the number.
`),

lesson('ca-kontrol', 'ca-bahasa', 'Loop yang terbukti ¦ Loops with proof', 'Bab ini menjelaskan loop dan fungsi di C, dan cara membuktikan dengan sebuah invarian bahwa sebuah loop benar untuk semua masukan. ¦ This chapter explains loops and functions in C, and how to prove with an invariant that a loop is right for all inputs.', String.raw`
. Loop dan fungsi di C mirip dengan yang kamu kenal dari Python. Aturan tulisannya cepat dipelajari. Pertanyaan yang lebih penting adalah yang lain. Kamu menulis sebuah loop, dan mencobanya dengan sepuluh masukan. Bagaimana kamu tahu bahwa ia juga benar untuk masukan yang tidak kamu coba? ¦ Loops and functions in C resemble those you know from Python. Their rules of writing are learnt quickly. The more important question is another one. You write a loop, and try it with ten inputs. How do you know that it is also right for the inputs you did not try?
# Tulisannya ¦ How it is written
. Tabel berikut menaruh Python dan C berdampingan. Di C sebuah blok ditandai dengan kurung kurawal, dan setiap perintah diakhiri dengan titik koma. ¦ The next table puts Python and C side by side. In C a block is marked by braces, and every statement ends with a semicolon.
| Python | C |
| ‹for x in a:› | ‹for (int i = 0; i < n; i++) { int x = a[i]; … }› |
| ‹while b: a, b = b, a % b› | ‹while (b) { unsigned r = a % b; a = b; b = r; }› |
| ‹x = p if c else q› | ‹x = c ? p : q;› |
| ‹def f(a): return a + 1› | ‹int f(int a) { return a + 1; }› |
. Di dalam ‹for (awal; syarat; langkah)› bagian pertama dijalankan sekali. Syaratnya diperiksa **sebelum** setiap putaran, dan langkahnya dijalankan sesudah setiap putaran. ‹i++› menambah ‹i› dengan satu. Sebuah syarat dianggap benar kalau nilainya bukan nol, jadi ‹while (b)› berarti “selama ‹b› bukan nol”. ¦ In ‹for (start; condition; step)› the first part is run once. The condition is checked **before** every round, and the step is run after every round. ‹i++› adds one to ‹i›. A condition counts as true if its value is not zero, so ‹while (b)› means “as long as ‹b› is not zero”.
. Sebuah fungsi menerima **salinan** dari argumennya. Kalau ia mengubah salinan itu, variabel dari pemanggilnya tetap sama. Untuk mengubah variabel dari pemanggilnya diperlukan sebuah alamat, dan itu isi dari [bab berikutnya](#/chips/lessons/ca-penunjuk). ¦ A function receives **copies** of its arguments. If it changes such a copy, the variable of its caller stays the same. To change a variable of the caller an address is needed, and that is the subject of the [next chapter](#/chips/lessons/ca-penunjuk).
# Invarian ¦ Invariants
: Invarian ¦ Invariant :: Sebuah kalimat tentang variabel-variabel dari sebuah loop, yang benar setiap kali syarat loop itu akan diperiksa. ¦ A sentence about the variables of a loop, which is true every time the condition of the loop is about to be checked.
. Untuk membuktikan bahwa sebuah loop benar, kita menunjukkan empat hal. ¦ To prove that a loop is right, we show four things.
* **Awal.** Invariannya benar sebelum putaran yang pertama. ¦ **Start.** The invariant is true before the first round.
* **Satu putaran.** Kalau ia benar di awal sebuah putaran, ia juga benar di akhirnya. ¦ **One round.** If it is true at the start of a round, it is also true at its end.
* **Akhir.** Bersama dengan syarat berhentinya, invarian itu mengatakan apa yang kita inginkan. ¦ **End.** Together with the condition for stopping, the invariant says what we want.
* **Berhenti.** Ada sebuah bilangan bulat yang tidak pernah negatif dan yang turun di setiap putaran. Ia tidak bisa turun selamanya, jadi loopnya pasti berhenti. ¦ **It ends.** There is a whole number that is never negative and that falls in every round. It cannot fall forever, so the loop surely ends.
. Dua yang pertama bersama-sama adalah sebuah **induksi**: benar di awal, dan setiap langkah menjaganya, jadi benar selamanya. Cara yang sama dipakai untuk [membuktikan aturan tentang perangkat keras](#/chips/lessons/formal). ¦ The first two together are an **induction**: true at the start, and every step preserves it, so true forever. The same method is used for [proving rules about hardware](#/chips/lessons/formal).
# Contoh pertama: pangkat ¦ First example: powers
. Kita ingin menghitung $b^n$. Mengalikan $b$ berulang kali memerlukan $n-1$ perkalian. Tetapi $b^{100}$ juga $(b^{50})^2$, dan dengan mengkuadratkan kita bisa melompat jauh. Fungsi ‹power› di program di bawah memakai gagasan ini. Ia punya tiga variabel: ‹done› adalah bagian dari hasil yang sudah jadi, ‹square› adalah sebuah pangkat dari $b$ yang terus dikuadratkan, dan ‹left› adalah pangkat yang masih harus dikerjakan. ¦ We want to compute $b^n$. Multiplying by $b$ again and again takes $n-1$ multiplications. But $b^{100}$ is also $(b^{50})^2$, and by squaring we can leap far ahead. The function ‹power› in the program below uses this idea. It has three variables: ‹done› is the part of the result that is ready, ‹square› is a power of $b$ that keeps being squared, and ‹left› is the exponent that remains to be done.
{! **Pangkat cepat.** Fungsi ‹power› memberi $b^n$ modulo $2^{64}$, dengan paling banyak $2\lfloor\log_2n\rfloor+1$ perkalian. ¦ **Fast powers.** The function ‹power› gives $b^n$ modulo $2^{64}$, with at most $2\lfloor\log_2n\rfloor+1$ multiplications.
. **Asumsi:** $n\ge1$, dan perhitungannya ‹unsigned› dengan 64 bit, jadi modulo $2^{64}$ seperti di [bab sebelumnya](#/chips/lessons/ca-bit). ¦ **Assumptions:** $n\ge1$, and the arithmetic is ‹unsigned› with 64 bits, so modulo $2^{64}$ as in the [previous chapter](#/chips/lessons/ca-bit).
. **Langkah 1: invariannya.** ¦ **Step 1: the invariant.**
= \text{done}\cdot\text{square}^{\,\text{left}}=b^n
. Di awal ‹done› adalah 1, ‹square› adalah $b$, dan ‹left› adalah $n$. Jadi ia benar. ¦ At the start ‹done› is 1, ‹square› is $b$, and ‹left› is $n$. So it is true.
. **Langkah 2: satu putaran.** Kalau ‹left› ganjil, satu faktor ‹square› dipindahkan ke ‹done›, dan yang tersisa genap. Lalu ‹left› $=2k$, dan $\text{square}^{2k}=(\text{square}^2)^k$. Jadi kita boleh mengkuadratkan ‹square› dan membagi dua ‹left›. Perkaliannya tetap sama. ¦ **Step 2: one round.** If ‹left› is odd, one factor ‹square› is moved into ‹done›, and what remains is even. Then ‹left› $=2k$, and $\text{square}^{2k}=(\text{square}^2)^k$. So we may square ‹square› and halve ‹left›. The product stays the same.
. **Langkah 3: akhir.** Loopnya berhenti saat ‹left› nol. Lalu $\text{square}^0=1$, dan ‹done› $=b^n$. ‹left› turun di setiap putaran, jadi itu pasti terjadi. ¦ **Step 3: the end.** The loop stops when ‹left› is zero. Then $\text{square}^0=1$, and ‹done› $=b^n$. ‹left› falls in every round, so this surely happens.
. **Langkah 4: hitung perkaliannya.** $n$ punya $\lfloor\log_2n\rfloor+1$ angka biner. Setelah setiap angka kecuali yang terakhir ada satu pengkuadratan, jadi $\lfloor\log_2n\rfloor$ buah. Untuk setiap angka 1 ada satu perkalian ke ‹done›, jadi paling banyak $\lfloor\log_2n\rfloor+1$. Jumlahnya paling banyak $2\lfloor\log_2n\rfloor+1$. $\blacksquare$ ¦ **Step 4: count the multiplications.** $n$ has $\lfloor\log_2n\rfloor+1$ binary digits. After every digit but the last there is one squaring, so $\lfloor\log_2n\rfloor$ of them. For every digit 1 there is one multiplication into ‹done›, so at most $\lfloor\log_2n\rfloor+1$. Together that is at most $2\lfloor\log_2n\rfloor+1$. $\blacksquare$
}
. Program berikut berisi tiga loop dari bab ini. ‹assert(…)› menghentikan programnya kalau syarat di dalamnya salah. Jadi di sini invariannya tidak hanya ditulis, tetapi juga diperiksa di setiap putaran. ¦ The next program contains three loops of this chapter. ‹assert(…)› stops the program if the condition in it is false. So here the invariants are not only written down, but also checked in every round.
$ c/loops.c
> loops
. Untuk $3^{40}$ diperlukan 7 perkalian. Itu cocok: $40=101000_2$ memberi 5 pengkuadratan dan 2 perkalian. ¦ For $3^{40}$ it takes 7 multiplications. That agrees: $40=101000_2$ gives 5 squarings and 2 multiplications.
# Contoh kedua: mencari di data yang terurut ¦ Second example: searching sorted data
. Kamu mencari sebuah nama di buku telepon dengan membukanya di tengah, dan membuang separuh yang salah. **Pencarian biner** melakukan itu dengan sebuah larik yang terurut naik. Fungsi ‹first_at_least› mencari tempat pertama di mana nilainya $\ge x$. ¦ You look for a name in a telephone book by opening it in the middle, and throwing away the wrong half. **Binary search** does this with an array sorted in rising order. The function ‹first_at_least› looks for the first place where the value is $\ge x$.
. Ia menyimpan dua batas, ‹lo› dan ‹hi›. Yang belum diketahui adalah tempat-tempat $i$ dengan $lo\le i<hi$. Rentang seperti itu, yang memuat awalnya tetapi tidak memuat ujungnya, disebut **setengah terbuka** dan ditulis $[lo,hi)$. ¦ It keeps two borders, ‹lo› and ‹hi›. What is still unknown are the places $i$ with $lo\le i<hi$. Such a range, which contains its start but not its end, is called **half-open** and is written $[lo,hi)$.
{! **Pencarian biner.** ‹first_at_least› selalu memberi indeks pertama dengan $a_i\ge x$, atau $n$ kalau tidak ada. Ia melihat ke dalam lariknya paling banyak $\lfloor\log_2n\rfloor+1$ kali. ¦ **Binary search.** ‹first_at_least› always gives the first index with $a_i\ge x$, or $n$ if there is none. It looks into the array at most $\lfloor\log_2n\rfloor+1$ times.
. **Asumsi:** lariknya terurut naik, $n\ge1$, dan $n$ muat di sebuah ‹int›. ¦ **Assumptions:** the array is sorted in rising order, $n\ge1$, and $n$ fits in an ‹int›.
. **Langkah 1: invariannya.** Semua nilai sebelum ‹lo› lebih kecil dari $x$, dan semua nilai mulai ‹hi› adalah $\ge x$. Di awal $lo=0$ dan $hi=n$. Kedua bagian itu kosong, jadi kalimatnya benar. ¦ **Step 1: the invariant.** All values before ‹lo› are smaller than $x$, and all values from ‹hi› on are $\ge x$. At the start $lo=0$ and $hi=n$. Both parts are empty, so the sentence is true.
. **Langkah 2: satu putaran.** Selama $lo<hi$ berlaku $lo\le mid<hi$, jadi $a_{mid}$ ada. Kalau $a_{mid}<x$, semua nilai sebelum $mid$ juga lebih kecil, karena lariknya terurut. Jadi $lo=mid+1$ menjaga invariannya. Kalau tidak, semua nilai mulai $mid$ adalah $\ge x$, dan $hi=mid$ menjaganya. ¦ **Step 2: one round.** As long as $lo<hi$ we have $lo\le mid<hi$, so $a_{mid}$ exists. If $a_{mid}<x$, all values before $mid$ are smaller too, because the array is sorted. So $lo=mid+1$ preserves the invariant. If not, all values from $mid$ on are $\ge x$, and $hi=mid$ preserves it.
. **Langkah 3: akhir.** Loopnya berhenti saat $lo=hi$. Tepat sebelum tempat itu semuanya lebih kecil, dan mulai dari sana semuanya $\ge x$. Itu yang kita cari. ¦ **Step 3: the end.** The loop stops when $lo=hi$. Just before that place everything is smaller, and from there on everything is $\ge x$. That is what we were looking for.
. **Langkah 4: banyaknya putaran.** Sebut lebar rentangnya $w=hi-lo$. Setelah satu putaran ia paling besar $\lfloor\frac w2\rfloor$. Jadi $\lfloor\log_2w\rfloor$ turun paling sedikit 1. Mulai dari $\lfloor\log_2n\rfloor$, setelah paling banyak $\lfloor\log_2n\rfloor$ putaran lebarnya 1 atau 0. Satu putaran lagi membuatnya 0. $\blacksquare$ ¦ **Step 4: the number of rounds.** Call the width of the range $w=hi-lo$. After one round it is at most $\lfloor\frac w2\rfloor$. So $\lfloor\log_2w\rfloor$ falls by at least 1. Starting from $\lfloor\log_2n\rfloor$, after at most $\lfloor\log_2n\rfloor$ rounds the width is 1 or 0. One more round makes it 0. $\blacksquare$
. **Batas berlakunya:** bukti ini memakai bilangan bulat dari matematika, yang tidak punya batas. Di C $\frac{lo+hi}2$ bisa meluap, seperti yang ditunjukkan program di atas. Kesalahan itu tersembunyi selama bertahun-tahun di pustaka Java. $lo+\frac{hi-lo}2$ aman, karena selisihnya selalu muat. ¦ **Where it stops:** this proof uses the integers of mathematics, which have no limit. In C $\frac{lo+hi}2$ may overflow, as the program above shows. That mistake lay hidden for years in the library of Java. $lo+\frac{hi-lo}2$ is safe, because the difference always fits.
}
{= **Kenapa setengah terbuka?** Bandingkan rentang $[lo,hi)$ dengan rentang tertutup $[lo,hi]$, yang memuat kedua ujungnya. Kasus khusus apa yang hilang? ¦ **Why half-open?** Compare the range $[lo,hi)$ with the closed range $[lo,hi]$, which contains both ends. Which special cases disappear?
. **Panjangnya** adalah $hi-lo$, tanpa tambahan 1. ¦ **Its length** is $hi-lo$, without an extra 1.
. **Rentang kosong** punya bentuk yang biasa, yaitu $lo=hi$. Dengan rentang tertutup ia menjadi $hi=lo-1$, dan untuk ‹unsigned› dengan $lo=0$ itu tidak bisa ditulis. ¦ **An empty range** has an ordinary form, namely $lo=hi$. With a closed range it becomes $hi=lo-1$, and for ‹unsigned› with $lo=0$ that cannot be written.
. **Dua rentang yang bersebelahan** berbagi satu batas yang sama: $[0,k)$ dan $[k,n)$. ¦ **Two adjacent ranges** share the same border: $[0,k)$ and $[k,n)$.
. Karena alasan inilah orang menulis ‹for (i = 0; i < n; i++)›. ¦ This is why people write ‹for (i = 0; i < n; i++)›.
}
. Apakah pencarian biner selalu lebih cepat? Belum tentu untuk data yang sedikit. Prosesor [menebak](#/chips/lessons/ak-tebak) arah setiap percabangan. Dalam pencarian biner tebakan itu salah di sekitar separuh putaran, dan setiap tebakan yang salah menghabiskan beberapa periode. Pencarian berurutan memakai banyak langkah, tetapi masing-masing murah. ¦ Is binary search always faster? Not necessarily for few data. The processor [guesses](#/chips/lessons/ak-tebak) the direction of every branch. In a binary search that guess is wrong in about half of the rounds, and every wrong guess costs several periods. A sequential search takes many steps, but each of them is cheap.
& ca-cari Biaya mencari di $n$ data. Penggeser: berapa langkah biaya satu lihatan biner dibanding satu langkah berurutan (cabang yang salah tebak itu mahal). ¦ Cost of searching $n$ items. Slider: the cost of one binary look against one sequential step (a wrongly guessed branch is expensive).
# Contoh ketiga: algoritma Euclid ¦ Third example: Euclid's algorithm
. Fungsi ‹gcd› mencari pembagi bersama terbesar dari $a$ dan $b$. Ia mengganti $(a,b)$ dengan $(b,\,a\bmod b)$ sampai $b$ nol, dengan $a\bmod b$ sisa dari pembagian $a$ oleh $b$. Invariannya: pembagi bersama terbesarnya tidak berubah. Setiap bilangan yang membagi $a$ dan $b$ juga membagi sisanya, dan sebaliknya. ¦ The function ‹gcd› finds the greatest common divisor of $a$ and $b$. It replaces $(a,b)$ by $(b,\,a\bmod b)$ until $b$ is zero, where $a\bmod b$ is the remainder of dividing $a$ by $b$. The invariant: the greatest common divisor does not change. Every number that divides $a$ and $b$ also divides the remainder, and the other way round.
{= **Pasangan yang paling lambat.** Di program ‹gcd(832040, 514229)› memerlukan 28 langkah. Kenapa pasangan itu yang dipilih? ¦ **The slowest pair.** In the program ‹gcd(832040, 514229)› takes 28 steps. Why was that pair chosen?
. **Bilangannya.** Bilangan Fibonacci mulai dengan $F_1=F_2=1$, dan setiap bilangan berikutnya adalah jumlah dari dua yang sebelumnya. Pasangan tadi adalah $F_{30}$ dan $F_{29}$. ¦ **The numbers.** The Fibonacci numbers begin with $F_1=F_2=1$, and every next number is the sum of the two before it. The pair above is $F_{30}$ and $F_{29}$.
. **Satu langkah.** $F_{30}=1\cdot F_{29}+F_{28}$, jadi sisanya $F_{28}$. Hasil baginya hanya 1, dan karena itu sisanya turun selambat mungkin. ¦ **One step.** $F_{30}=1\cdot F_{29}+F_{28}$, so the remainder is $F_{28}$. The quotient is only 1, and so the remainder falls as slowly as possible.
. **Hitungannya.** Dari $(F_{30},F_{29})$ sampai $(F_3,F_2)=(2,1)$ ada 27 langkah. Satu langkah lagi memberi $(1,0)$, dan loopnya berhenti. Jumlahnya 28, seperti yang dicetak programnya. ¦ **The count.** From $(F_{30},F_{29})$ to $(F_3,F_2)=(2,1)$ there are 27 steps. One more step gives $(1,0)$, and the loop stops. Together that is 28, as printed by the program.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Invarian ¦ Invariant | Benar di awal, dijaga oleh setiap putaran, dan cukup di akhir ¦ True at the start, preserved by every round, and sufficient at the end |
| Berhenti ¦ Ending | Sebuah bilangan bulat $\ge0$ turun di setiap putaran ¦ A whole number $\ge0$ falls in every round |
| $[lo,hi)$ | Memuat ‹lo›, tidak memuat ‹hi› ¦ Contains ‹lo›, does not contain ‹hi› |
| Pangkat cepat ¦ Fast powers | $\le2\lfloor\log_2n\rfloor+1$ |
| Pencarian biner ¦ Binary search | $\le\lfloor\log_2n\rfloor+1$ |
# Tantangan ¦ Challenges
{ **Teorema Lamé.** Misalkan $a>b\ge1$, dan ‹gcd(a, b)› memerlukan $k$ langkah. Buktikan bahwa $b\ge F_{k+1}$, dengan $F$ bilangan Fibonacci dari contoh di atas. Simpulkan bahwa banyaknya langkah paling banyak sekitar $1.44\log_2b+1$. ¦ **Lamé's theorem.** Let $a>b\ge1$, and suppose ‹gcd(a, b)› takes $k$ steps. Prove that $b\ge F_{k+1}$, where $F$ are the Fibonacci numbers of the example above. Conclude that the number of steps is at most about $1.44\log_2b+1$.
. **Langkah 1: buktikan sedikit lebih banyak.** Kita buktikan dengan induksi pada $k$ bahwa $b\ge F_{k+1}$ **dan** $a\ge F_{k+2}$. Untuk $k=1$: $b\ge1=F_2$, dan $a>b$ memberi $a\ge2=F_3$. ¦ **Step 1: prove a little more.** We prove by induction on $k$ that $b\ge F_{k+1}$ **and** $a\ge F_{k+2}$. For $k=1$: $b\ge1=F_2$, and $a>b$ gives $a\ge2=F_3$.
. **Langkah 2: langkah induksi.** Misalkan $k\ge2$. Langkah pertama memberi pasangan $(b,r)$ dengan $r=a\bmod b$. Pasangan ini memerlukan $k-1$ langkah, dan $b>r\ge1$. Menurut hipotesis induksi $r\ge F_k$ dan $b\ge F_{k+1}$. Karena $a>b$, hasil baginya paling sedikit 1, jadi ¦ **Step 2: the induction step.** Let $k\ge2$. The first step gives the pair $(b,r)$ with $r=a\bmod b$. This pair takes $k-1$ steps, and $b>r\ge1$. By the induction hypothesis $r\ge F_k$ and $b\ge F_{k+1}$. Since $a>b$, the quotient is at least 1, so
= a\ge b+r\ge F_{k+1}+F_k=F_{k+2}
. **Langkah 3: kesimpulan.** Bilangan Fibonacci tumbuh seperti pangkat dari $\varphi=\frac{1+\sqrt5}2=1.618$. Lebih tepatnya $F_{k+1}\ge\varphi^{k-1}$. Jadi $k-1\le\log_\varphi b=\frac{\log_2b}{\log_2\varphi}=1.44\log_2b$. $\blacksquare$ ¦ **Step 3: the conclusion.** Fibonacci numbers grow like powers of $\varphi=\frac{1+\sqrt5}2=1.618$. More precisely, $F_{k+1}\ge\varphi^{k-1}$. So $k-1\le\log_\varphi b=\frac{\log_2b}{\log_2\varphi}=1.44\log_2b$. $\blacksquare$
. **Artinya.** Untuk bilangan 32 bit algoritma Euclid tidak pernah memerlukan lebih dari sekitar 47 langkah. ¦ **What it means.** For 32-bit numbers Euclid's algorithm never takes more than about 47 steps.
}
{ **Bendera tiga warna.** Sebuah larik dengan panjang $n$ hanya berisi angka 0, 1, dan 2. Urutkan ia dalam satu lintasan, hanya dengan menukar dua elemen, dan tanpa menghitung angkanya dulu. Tulis invariannya. Soal ini berasal dari Dijkstra, yang memakai warna bendera Belanda. ¦ **The three-coloured flag.** An array of length $n$ contains only the numbers 0, 1 and 2. Sort it in one pass, only by swapping two elements, and without counting the numbers first. Write down the invariant. This problem is due to Dijkstra, who used the colours of the Dutch flag.
. **Langkah 1: invariannya.** Kita simpan tiga batas $p\le i\le q$. $[0,p)$ hanya berisi 0, $[p,i)$ hanya berisi 1, $[i,q)$ belum dilihat, dan $[q,n)$ hanya berisi 2. Di awal $p=i=0$ dan $q=n$, dan semuanya belum dilihat. ¦ **Step 1: the invariant.** We keep three borders $p\le i\le q$. $[0,p)$ contains only 0, $[p,i)$ only 1, $[i,q)$ has not been seen, and $[q,n)$ contains only 2. At the start $p=i=0$ and $q=n$, and everything is unseen.
. **Langkah 2: lihat $a_i$.** ¦ **Step 2: look at $a_i$.**
* Kalau 0: tukar dengan $a_p$, lalu majukan $p$ dan $i$. Yang datang dari $p$ adalah sebuah 1, atau elemen itu sendiri kalau $p=i$. ¦ If 0: swap it with $a_p$, then move $p$ and $i$ on. What arrives from $p$ is a 1, or the element itself if $p=i$.
* Kalau 1: majukan $i$ saja. ¦ If 1: only move $i$ on.
* Kalau 2: mundurkan $q$, dan tukar $a_i$ dengan $a_q$. Di sini $i$ **tetap**, karena yang datang belum dilihat. ¦ If 2: move $q$ back, and swap $a_i$ with $a_q$. Here $i$ **stays**, because what arrives has not been seen.
. **Langkah 3: akhir.** Di setiap langkah $q-i$ turun tepat 1. Jadi setelah $n$ langkah tidak ada lagi yang belum dilihat, dan lariknya terurut. $\blacksquare$ ¦ **Step 3: the end.** In every step $q-i$ falls by exactly 1. So after $n$ steps nothing is unseen any more, and the array is sorted. $\blacksquare$
}
{ **Suara terbanyak.** Di sebuah larik dengan $n$ nilai ada satu nilai yang muncul **lebih dari** $\frac n2$ kali. Temukan nilai itu dalam satu lintasan, dengan hanya dua variabel. Buktikan bahwa caramu benar. ¦ **The majority.** In an array of $n$ values there is one that occurs **more than** $\frac n2$ times. Find that value in one pass, with only two variables. Prove that your method is right.
. **Langkah 1: caranya.** Simpan sebuah calon $c$ dan sebuah hitungan $k$, yang mulai dengan 0. Untuk setiap nilai $x$: kalau $k=0$, jadikan $x$ calonnya. Lalu tambah $k$ dengan 1 kalau $x=c$, dan kurangi $k$ dengan 1 kalau tidak. ¦ **Step 1: the method.** Keep a candidate $c$ and a count $k$, which starts at 0. For every value $x$: if $k=0$, make $x$ the candidate. Then add 1 to $k$ if $x=c$, and subtract 1 if not.
. **Langkah 2: invariannya.** Nilai-nilai yang sudah dilihat bisa dibagi menjadi pasangan dengan dua nilai yang **berbeda**, ditambah $k$ buah $c$. Setiap langkah menambah satu $c$, atau membentuk satu pasangan baru dari sebuah $c$ dan nilai yang lain. ¦ **Step 2: the invariant.** The values seen so far can be divided into pairs of two **different** values, plus $k$ copies of $c$. Every step adds one $c$, or forms one new pair from a $c$ and another value.
. **Langkah 3: akhir.** Setiap pasangan memuat nilai yang terbanyak paling banyak satu kali, dan ada paling banyak $\frac n2$ pasangan. Nilai itu muncul lebih dari $\frac n2$ kali, jadi tidak semuanya bisa ada di dalam pasangan. Yang di luar pasangan hanya $c$. Jadi $c$ adalah nilai yang dicari. $\blacksquare$ ¦ **Step 3: the end.** Every pair contains the majority value at most once, and there are at most $\frac n2$ pairs. That value occurs more than $\frac n2$ times, so not all of its copies can be inside pairs. Outside the pairs there is only $c$. So $c$ is the value we want. $\blacksquare$
}
? Tiga hal apa yang harus ditunjukkan tentang sebuah invarian? ¦ Which three things must be shown about an invariant?
+ Benar di awal, dijaga oleh setiap putaran, dan cukup di akhir ¦ True at the start, preserved by every round, and sufficient at the end
- Benar di awal, di tengah, dan setelah semua tes lulus ¦ True at the start, in the middle, and after all tests have passed
- Pendek, cepat dihitung, dan lengkap ¦ Short, quick to compute, and complete
- Benar di akhir, dan tidak perlu di tempat lain ¦ True at the end, and not needed elsewhere
^ Selain itu harus ada sebuah nilai yang turun, supaya loopnya pasti berhenti. ¦ Besides that there must be a value that falls, so that the loop surely ends.
? Berapa perkalian yang dipakai oleh ‹power› untuk $n=100$? ¦ How many multiplications does ‹power› use for $n=100$?
+ 9
- 100
- 7
- 13
^ $100=1100100_2$ punya 7 angka, jadi 6 pengkuadratan, dan 3 di antaranya angka 1, jadi 3 perkalian. ¦ $100=1100100_2$ has 7 digits, so 6 squarings, and 3 of them are 1, so 3 multiplications.
? Fungsi ‹void f(int x) { x = 5; }› dipanggil dengan ‹f(a)›. Berapa nilai ‹a› sesudahnya? ¦ The function ‹void f(int x) { x = 5; }› is called as ‹f(a)›. What is the value of ‹a› afterwards?
+ Nilainya tidak berubah ¦ Its value has not changed
- Nilainya menjadi 5 ¦ Its value has become 5
- Nilainya tidak terdefinisi ¦ Its value is undefined
- Nilainya menjadi 0 ¦ Its value has become 0
^ Sebuah fungsi menerima salinan dari argumennya, dan hanya salinan itu yang diubah. ¦ A function receives a copy of its argument, and only that copy is changed.
? Kenapa kita menulis $lo+\frac{hi-lo}2$, dan bukan $\frac{lo+hi}2$? ¦ Why do we write $lo+\frac{hi-lo}2$, and not $\frac{lo+hi}2$?
+ Karena $lo+hi$ bisa melewati batas dari ‹int› ¦ Because $lo+hi$ may exceed the range of ‹int›
- Karena yang pertama lebih cepat dihitung ¦ Because the first is faster to compute
- Karena keduanya memberi indeks yang berbeda ¦ Because the two give different indices
- Karena yang pertama membulatkan ke atas ¦ Because the first rounds up
^ Di atas kertas keduanya sama. Tetapi selisihnya selalu muat, dan jumlahnya tidak. ¦ On paper they are equal. But the difference always fits, and the sum does not.
? Berapa kali paling banyak sebuah pencarian biner melihat ke dalam larik dengan sejuta data? ¦ At most how many times does a binary search look into an array of a million items?
+ 20
- 19
- 1000
- 10
^ $\log_2 10^6=19.93$, jadi $\lfloor19.93\rfloor+1=20$. ¦ Since $\log_2 10^6=19.93$, it is $\lfloor19.93\rfloor+1=20$.
? Sebuah larik ‹a› berukuran ‹n›, dan dijalankan ‹for (i = 0; i <= n; i++) a[i] = 0;›. Apa yang terjadi? ¦ An array ‹a› has size ‹n›, and ‹for (i = 0; i <= n; i++) a[i] = 0;› is run. What happens?
+ Ada satu penulisan di luar lariknya, dan itu tidak terdefinisi ¦ There is one write outside the array, and that is undefined
- Kompilator menolak programnya ¦ The compiler rejects the program
- Elemen ‹a[n]› dibuat secara otomatis ¦ The element ‹a[n]› is created automatically
- Semuanya berjalan dengan benar ¦ Everything works correctly
^ Indeksnya berjalan dari 0 sampai $n-1$. C tidak memeriksa apakah sebuah indeks sah. ¦ The indices run from 0 to $n-1$. C does not check whether an index is valid.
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
