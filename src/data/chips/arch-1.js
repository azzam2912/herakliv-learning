// Constructive computer architecture, part 1: a processor pipeline built step by step. Notation in ../notation.js; code in hdl/arch.
import { lesson } from '../notation.js';

export const ARCH_PIPE = [
lesson('ak-tumbuh', 'ak-prosesor', 'Rangkaian yang tumbuh dengan parameter ¦ Circuits that grow with a parameter', 'Bab ini menjelaskan cara menulis satu rangkaian untuk semua lebar sekaligus, dan cara membuktikan dengan induksi bahwa ia benar untuk semuanya. ¦ This chapter explains how to write one circuit for all widths at once, and how to prove by induction that it is right for all of them.', String.raw`
. Di kelompok bab ini kita membangun sebuah prosesor, mulai dari bagian yang kecil sampai beberapa inti dengan cache yang saling cocok. Bagian-bagiannya dipakai lagi dalam banyak ukuran: sebuah penjumlah dengan 32 bit di satu tempat, dan dengan 12 bit di tempat lain. ¦ In this group of chapters we build a processor, starting with small pieces and ending with several cores whose caches agree. The pieces are reused in many sizes: an adder of 32 bits in one place, and of 12 bits in another.
. Kita tidak ingin menulis setiap ukuran secara terpisah. Karena itu lebarnya menjadi sebuah parameter. ¦ We do not want to write every size separately. That is why the width becomes a parameter.
: Parameter ¦ Parameter :: Sebuah bilangan yang dipilih saat rangkaiannya dibuat, dan tidak berubah lagi saat ia bekerja. Di Verilog: ‹#(parameter W = 32)›. ¦ A number that is chosen when the circuit is made, and that no longer changes while it works. In Verilog: ‹#(parameter W = 32)›.
. Tetapi bagaimana kita tahu bahwa rangkaiannya benar untuk **setiap** lebar? Menguji semuanya tidak mungkin, karena ada tak terhingga banyaknya. Sebuah [bukti dengan induksi](#/math/lessons/ag-larik) bisa. ¦ But how do we know that the circuit is right for **every** width? Testing them all is impossible, because there are infinitely many. A [proof by induction](#/math/lessons/ag-larik) can do it.
# Rekursi dalam ruang ¦ Recursion in space
. Ambil soal yang sederhana: berapa nilai terkecil dari 64 bilangan? Kita bisa memasang 63 pembanding berderet, tetapi lalu sinyalnya harus melewati semuanya. Lebih baik membagi bilangannya menjadi dua belahan, mencari yang terkecil di masing-masing, dan membandingkan kedua hasilnya. Setiap belahan dikerjakan dengan cara yang sama. Rangkaiannya menjadi sebuah **pohon**. ¦ Take a simple problem: what is the smallest of 64 numbers? We can put 63 comparators in a row, but then the signal must pass through all of them. It is better to divide the numbers into two halves, to find the smallest of each, and to compare the two results. Each half is done in the same way. The circuit becomes a **tree**.
. Itu bekerja untuk setiap operasi yang asosiatif. ¦ That works for every operation that is associative.
: Asosiatif ¦ Associative :: Sebuah operasi $\circ$ dengan $(a\circ b)\circ c=a\circ(b\circ c)$. Letak tanda kurungnya tidak penting. ¦ An operation $\circ$ with $(a\circ b)\circ c=a\circ(b\circ c)$. The place of the brackets does not matter.
{! **Sebuah pohon untuk setiap ukuran.** Misalkan $\circ$ asosiatif. Definisikan $F_1(x_1)=x_1$, dan untuk $n>1$: $F_n=F_{\lceil n/2\rceil}(\text{kiri})\circ F_{\lfloor n/2\rfloor}(\text{kanan})$. Maka untuk setiap $n$ berlaku $F_n=x_1\circ\dots\circ x_n$. Ia memakai $n-1$ sel, dan kedalamannya $\lceil\log_2n\rceil$. ¦ **A tree for every size.** Let $\circ$ be associative. Define $F_1(x_1)=x_1$, and for $n>1$: $F_n=F_{\lceil n/2\rceil}(\text{left})\circ F_{\lfloor n/2\rfloor}(\text{right})$. Then for every $n$ we have $F_n=x_1\circ\dots\circ x_n$. It uses $n-1$ cells, and its depth is $\lceil\log_2n\rceil$.
. **Asumsi:** hanya bahwa $\circ$ asosiatif. Ia tidak perlu komutatif, karena urutan dari bilangannya tidak pernah ditukar. $\lceil\cdot\rceil$ berarti pembulatan ke atas, dan $\lfloor\cdot\rfloor$ ke bawah. ¦ **Assumption:** only that $\circ$ is associative. It need not be commutative, because the order of the numbers is never changed. $\lceil\cdot\rceil$ means rounding up, and $\lfloor\cdot\rfloor$ rounding down.
. **Langkah 1: hasilnya.** Untuk $n=1$ itu jelas. Untuk $n>1$ kedua belahannya lebih kecil dari $n$. Jadi kita boleh menganggap bahwa keduanya sudah benar. Karena $\circ$ asosiatif, tanda kurung di antaranya boleh dihapus. ¦ **Step 1: the result.** For $n=1$ it is clear. For $n>1$ both halves are smaller than $n$. So we may assume that both are already right. Because $\circ$ is associative, the brackets between them may be removed.
. **Langkah 2: banyaknya sel.** $(\lceil\frac n2\rceil-1)+(\lfloor\frac n2\rfloor-1)+1=n-1$. ¦ **Step 2: the number of cells.** $(\lceil\frac n2\rceil-1)+(\lfloor\frac n2\rfloor-1)+1=n-1$.
. **Langkah 3: kedalamannya.** Itu satu lebih dari kedalaman belahan yang terbesar. Kalau $2^{k-1}<n\le2^k$, maka $2^{k-2}<\lceil\frac n2\rceil\le2^{k-1}$. Belahannya punya kedalaman $k-1$, jadi seluruhnya $k$. $\blacksquare$ ¦ **Step 3: the depth.** It is one more than the depth of the larger half. If $2^{k-1}<n\le2^k$, then $2^{k-2}<\lceil\frac n2\rceil\le2^{k-1}$. The half has depth $k-1$, so the whole has $k$. $\blacksquare$
. **Batas berlakunya:** penjumlahan dari bilangan floating point tidak asosiatif, karena setiap langkah membulatkan. Di sana pohonnya memberi hasil yang sedikit berbeda dari rantainya. ¦ **Where it stops:** the addition of floating-point numbers is not associative, because every step rounds. There the tree gives a slightly different result from the chain.
}
. Satu bukti ini berlaku untuk paritas, nilai terkecil, “apakah semuanya nol?”, dan juga untuk [carry](#/electronics/lessons/ic-jumlah) di sebuah penjumlah yang cepat. ¦ This one proof covers parity, the smallest value, “is everything zero?”, and also the [carries](#/electronics/lessons/ic-jumlah) of a fast adder.
# Rekursi dalam waktu ¦ Recursion in time
. Sebuah pohon memakai banyak sel. Kalau tempatnya mahal, kita memakai satu sel berulang kali, satu langkah per periode clock. Lalu induksi pada lebar tidak lagi berguna. Yang menggantikannya adalah sebuah invarian. ¦ A tree uses many cells. If space is expensive, we use one cell again and again, one step per clock period. Then an induction on the width is no longer useful. What replaces it is an invariant.
: Invarian ¦ Invariant :: Sebuah pernyataan tentang register-registernya yang benar di awal, dan yang tetap benar setelah setiap periode. Jadi ia juga benar di akhir. ¦ A statement about the registers that is true at the start, and that stays true after every period. So it is also true at the end.
. Contoh kita adalah sebuah **pengali** dengan satu penjumlah. Di sekolah kita mengalikan digit demi digit: untuk setiap digit dari $b$ kita menambahkan kelipatan dari $a$. Untuk bilangan biner digitnya hanya 0 atau 1. Untuk 32 bit itu 32 langkah. ¦ Our example is a **multiplier** with one adder. At school we multiply digit by digit: for every digit of $b$ we add a multiple of $a$. For binary numbers the digits are only 0 or 1. For 32 bits that takes 32 steps.
. Andrew Booth menemukan sebuah cara di tahun 1950 yang juga bekerja untuk bilangan negatif, dan yang bisa mengerjakan dua bit per langkah. Gagasannya: tulis $b$ dengan digit yang juga boleh **negatif**. ¦ In 1950 Andrew Booth found a way that also works for negative numbers, and that can do two bits per step. The idea: write $b$ with digits that may also be **negative**.
{! **Digit Booth.** Misalkan $b$ sebuah bilangan bertanda dengan bit $b_0,\dots,b_{W-1}$, dan tulis $b_{-1}=0$. Maka $b=\sum_{i=0}^{W-1}(b_{i-1}-b_i)2^i$. Kalau kita mengambil digitnya berpasangan, setiap pasangan memberi $b_{2j-1}+b_{2j}-2b_{2j+1}$, sebuah bilangan dari $-2$ sampai 2. ¦ **Booth digits.** Let $b$ be a signed number with the bits $b_0,\dots,b_{W-1}$, and write $b_{-1}=0$. Then $b=\sum_{i=0}^{W-1}(b_{i-1}-b_i)2^i$. If we take the digits in pairs, every pair gives $b_{2j-1}+b_{2j}-2b_{2j+1}$, a number from $-2$ to 2.
. **Asumsi:** [komplemen dua](#/chips/lessons/bit-gerbang), jadi bit yang tertinggi bernilai $-2^{W-1}$. Untuk pasangan $W$ harus genap. ¦ **Assumptions:** [two's complement](#/chips/lessons/bit-gerbang), so the highest bit is worth $-2^{W-1}$. For the pairs $W$ must be even.
. **Langkah 1: kumpulkan setiap bit.** Untuk $i<W-1$ bit $b_i$ muncul dua kali di jumlah itu: dengan $+2^{i+1}$ dan dengan $-2^i$. Bersama itu $b_i2^i$. Bit yang tertinggi hanya muncul sekali, dengan $-2^{W-1}$. Itu tepat nilai dari $b$. ¦ **Step 1: collect every bit.** For $i<W-1$ the bit $b_i$ appears twice in that sum: with $+2^{i+1}$ and with $-2^i$. Together that is $b_i2^i$. The highest bit appears only once, with $-2^{W-1}$. That is exactly the value of $b$.
. **Langkah 2: berpasangan.** Digit ke-$2j$ dan ke-$(2j+1)$ bersama memberi $(b_{2j-1}-b_{2j})+2(b_{2j}-b_{2j+1})=b_{2j-1}+b_{2j}-2b_{2j+1}$. $\blacksquare$ ¦ **Step 2: in pairs.** Digits $2j$ and $2j+1$ together give $(b_{2j-1}-b_{2j})+2(b_{2j}-b_{2j+1})=b_{2j-1}+b_{2j}-2b_{2j+1}$. $\blacksquare$
. **Artinya.** Setiap langkah menambahkan 0, $\pm a$, atau $\pm2a$. Mengalikan dengan 2 hanya sebuah geseran. Tanpa gagasan Booth kita juga memerlukan $3a$, dan itu memerlukan sebuah penjumlah lagi. ¦ **What it means.** Every step adds 0, $\pm a$ or $\pm2a$. Multiplying by 2 is only a shift. Without Booth's idea we would also need $3a$, and that takes another adder.
}
{= **Bilangan $-11$ dengan digit Booth.** Tulis $b=-11$ dengan 6 bit, dan hitung digitnya, satu per satu dan berpasangan. ¦ **The number $-11$ in Booth digits.** Write $b=-11$ with 6 bits, and compute its digits, one at a time and in pairs.
. **Bitnya.** $-11=110101_2$. Mulai dari yang terendah: 1, 0, 1, 0, 1, 1. ¦ **The bits.** $-11=110101_2$. Starting from the lowest: 1, 0, 1, 0, 1, 1.
. **Satu per satu.** $b_{i-1}-b_i$ memberi $-1,1,-1,1,-1,0$. Periksa: $-1+2-4+8-16=-11$. ¦ **One at a time.** $b_{i-1}-b_i$ gives $-1,1,-1,1,-1,0$. Check: $-1+2-4+8-16=-11$.
. **Berpasangan.** $0+1-0=1$, lalu $0+1-0=1$, lalu $0+1-2=-1$. Pasangan ke-$j$ bernilai $4^j$: $1+4-16=-11$. Jadi tiga langkah, dan bukan enam. ¦ **In pairs.** $0+1-0=1$, then $0+1-0=1$, then $0+1-2=-1$. Pair $j$ is worth $4^j$: $1+4-16=-11$. So three steps instead of six.
}
. Sekarang rangkaiannya. Register ‹high› berisi jumlah yang sedang berjalan. Register ‹low› mulai dengan $b$. Di setiap langkah kita menambahkan kelipatan dari $a$ ke ‹high›, dan lalu menggeser keduanya bersama ke kanan. Bit dari $b$ yang sudah dipakai jatuh di kanan, dan bit dari hasilnya yang sudah selesai masuk dari kiri. ¦ Now the circuit. The register ‹high› holds the running sum. The register ‹low› starts with $b$. In every step we add a multiple of $a$ to ‹high›, and then shift both together to the right. The bits of $b$ that have been used fall off at the right, and finished bits of the result come in from the left.
{! **Invarian dari pengalinya.** Sebut $s$ banyaknya bit per langkah dan $d_j$ digit ke-$j$. Setelah $k$ langkah, ‹high› bersama $ks$ bit teratas dari ‹low› adalah bilangan $P_k=a\sum_{j<k}d_j2^{sj}$. Jadi setelah $\frac Ws$ langkah hasilnya $ab$. ¦ **The invariant of the multiplier.** Call $s$ the number of bits per step and $d_j$ digit $j$. After $k$ steps, ‹high› together with the top $ks$ bits of ‹low› is the number $P_k=a\sum_{j<k}d_j2^{sj}$. So after $\frac Ws$ steps the result is $ab$.
. **Asumsi:** ‹high› cukup lebar, jadi tidak pernah ada bit yang hilang di kiri. Kita memeriksanya di Langkah 3 untuk dua bit per langkah. ¦ **Assumption:** ‹high› is wide enough, so no bit is ever lost at the left. We check this in Step 3 for two bits per step.
. **Langkah 1: di awal.** Untuk $k=0$ semuanya nol. ¦ **Step 1: at the start.** For $k=0$ everything is zero.
. **Langkah 2: satu langkah.** Tulis $h$ isi dari ‹high›. Bilangan yang tersimpan $h\cdot2^{ks}$ ditambah bit yang sudah selesai. Kalau kita menambahkan $d_ka$ ke $h$, bilangan itu bertambah $d_ka2^{sk}$. Geserannya hanya memindahkan $s$ bit terbawah ke ‹low›, dan tidak membuang apa pun. Jadi $P_{k+1}=P_k+d_ka2^{sk}$. ¦ **Step 2: one step.** Write $h$ for the contents of ‹high›. The stored number is $h\cdot2^{ks}$ plus the finished bits. If we add $d_ka$ to $h$, that number grows by $d_ka2^{sk}$. The shift only moves the lowest $s$ bits into ‹low›, and drops nothing. So $P_{k+1}=P_k+d_ka2^{sk}$.
. **Langkah 3: lebarnya.** Sebut $A=2^{W-1}$, nilai mutlak terbesar dari $a$. Satu langkah dengan dua bit memberi $|h_{baru}|\le\frac{|h|+2A}4$. Kalau $|h|\le\frac23A$, yang baru juga $\le\frac23A$. Sebelum digeser jumlahnya paling besar $\frac23A+2A=\frac83A$. Itu di bawah $2^{W+1}$, tetapi di atas $2^W$. Jadi diperlukan $W+2$ bit bertanda, dan $W+1$ tidak cukup. $\blacksquare$ ¦ **Step 3: the width.** Call $A=2^{W-1}$ the largest absolute value of $a$. One step of two bits gives $|h_{new}|\le\frac{|h|+2A}4$. If $|h|\le\frac23A$, the new one is $\le\frac23A$ as well. Before the shift the sum is at most $\frac23A+2A=\frac83A$. That is below $2^{W+1}$, but above $2^W$. So $W+2$ signed bits are needed, and $W+1$ are not enough. $\blacksquare$
}
. Di kode berikut ‹STEP› memilih satu atau dua bit per langkah. Modul ‹check› mencoba semua pasangan untuk lebar yang kecil. ¦ In the next code ‹STEP› chooses one or two bits per step. The module ‹check› tries all pairs for small widths.
$ arch/mul.sv
> booth
. Untuk 4, 6, dan 8 bit semua pasangannya dicoba. Untuk 32 bit itu akan memerlukan $2^{64}$ percobaan. Di sana ujinya hanya sebuah sampel, dan yang menjaminnya adalah invarian tadi. ¦ For 4, 6 and 8 bits all pairs were tried. For 32 bits that would take $2^{64}$ runs. There the test is only a sample, and what guarantees it is the invariant above.
! Versi pertama dari kode ini salah di hampir separuh dari hasilnya. Penyebabnya sebuah ‹'0› tanpa tanda di dalam sebuah ‹?:›. Di SystemVerilog satu bagian yang tidak bertanda membuat seluruh ekspresinya tidak bertanda. Jadi ‹m› yang negatif diperpanjang dengan nol. Uji lengkap untuk 4 bit menemukannya dalam satu detik. ¦ The first version of this code was wrong in almost half of its results. The cause was an unsigned ‹'0› inside a ‹?:›. In SystemVerilog one unsigned part makes the whole expression unsigned. So a negative ‹m› was extended with zeros. The complete test for 4 bits found it within one second.
{= **Berapa pengali?** Sebuah pengali 32 bit dengan dua bit per langkah berjalan di 200 MHz. Kita memerlukan 100 juta perkalian per detik. Berapa pengali seperti itu yang diperlukan? ¦ **How many multipliers?** A 32-bit multiplier with two bits per step runs at 200 MHz. We need 100 million multiplications per second. How many such multipliers are needed?
. **Satu pengali.** 16 langkah, dan satu periode untuk ‹start›: 17 periode. Jadi $\frac{200}{17}=11.8$ juta per detik. ¦ **One multiplier.** 16 steps, and one period for ‹start›: 17 periods. So $\frac{200}{17}=11.8$ million per second.
. **Banyaknya.** $\left\lceil\frac{100}{11.8}\right\rceil=9$. ¦ **The number.** $\left\lceil\frac{100}{11.8}\right\rceil=9$.
. **Bandingkan.** Sebuah pohon penuh memberi satu hasil per periode, tetapi memakai luas dari kira-kira 16 penjumlah. Jadi untuk laju ini, memakai sel yang sama berulang kali menghemat hampir separuh. ¦ **Compare.** A full tree gives one result per period, but uses the area of about 16 adders. So at this rate, using the same cell again and again saves nearly half.
}
# Ringkasan ¦ Summary
| Cara ¦ Way | Buktinya ¦ Its proof | Harganya ¦ Its price |
| Pohon ¦ Tree | Induksi pada lebar ¦ Induction on the width | $n-1$ sel, $\lceil\log_2n\rceil$ tingkat ¦ $n-1$ cells, $\lceil\log_2n\rceil$ levels |
| Satu sel, berulang kali ¦ One cell, again and again | Invarian, induksi pada clock ¦ An invariant, induction on the clocks | Satu sel, $\frac Ws$ periode ¦ One cell, $\frac Ws$ periods |
| Booth berpasangan ¦ Booth in pairs | Digit dari $-2$ sampai 2 ¦ Digits from $-2$ to 2 | $\frac W2$ langkah ¦ $\frac W2$ steps |
# Tantangan ¦ Challenges
{ **Digit yang nol.** Ambil sebuah $b$ yang acak. Berapa bagian dari digit Booth berpasangannya yang nol? Misalkan sebuah pengali bisa melewati digit nol tanpa memakan waktu. Berapa langkah rata-rata untuk 32 bit? ¦ **Zero digits.** Take a random $b$. What share of its paired Booth digits is zero? Suppose a multiplier could skip zero digits without spending time. How many steps does it take on average for 32 bits?
. **Langkah 1: digit yang umum.** Ia nol hanya untuk pola 000 dan 111, dari delapan pola yang sama mungkin: $\frac14$. ¦ **Step 1: a general digit.** It is zero only for the patterns 000 and 111, out of eight equally likely ones: $\frac14$.
. **Langkah 2: digit yang pertama.** Di sana $b_{-1}=0$, jadi hanya 00 yang memberi nol, dari empat pola. Itu juga $\frac14$. ¦ **Step 2: the first digit.** There $b_{-1}=0$, so only 00 gives zero, out of four patterns. That is $\frac14$ too.
. **Langkah 3: rata-ratanya.** $16\cdot\frac34=12$ langkah. $\blacksquare$ ¦ **Step 3: the average.** $16\cdot\frac34=12$ steps. $\blacksquare$
. **Hati-hati.** Lamanya sekarang bergantung pada datanya. Untuk kriptografi itu berbahaya: siapa yang mengukur waktunya mengetahui sesuatu tentang kuncinya. ¦ **Careful.** The time now depends on the data. For cryptography that is dangerous: whoever measures the time learns something about the key.
}
{ **Sebuah pembagi.** Dua register mulai dengan $r=0$ dan $q=x$, sebuah bilangan tidak bertanda dengan $W$ bit. Di setiap periode: geser $(r,q)$ bersama ke kiri satu bit. Kalau lalu $r\ge d$, kurangi $r$ dengan $d$ dan tulis 1 di bit terendah dari $q$. Temukan invariannya. Buktikan bahwa setelah $W$ periode $x=qd+r$ dengan $0\le r<d$. ¦ **A divider.** Two registers start with $r=0$ and $q=x$, an unsigned number of $W$ bits. In every period: shift $(r,q)$ together to the left by one bit. If then $r\ge d$, subtract $d$ from $r$ and write 1 into the lowest bit of $q$. Find the invariant. Prove that after $W$ periods $x=qd+r$ with $0\le r<d$.
. **Langkah 1: invariannya.** Setelah $k$ periode sebut $X_k$ bilangan dari $k$ bit teratas $x$, dan $Q_k$ bilangan dari $k$ bit terendah $q$. Klaimnya $X_k=Q_kd+r$ dan $0\le r<d$. Ini pembagian panjang seperti di sekolah. Untuk $k=0$ semuanya nol. ¦ **Step 1: the invariant.** After $k$ periods call $X_k$ the number formed by the top $k$ bits of $x$, and $Q_k$ that of the lowest $k$ bits of $q$. The claim is $X_k=Q_kd+r$ and $0\le r<d$. This is long division as at school. For $k=0$ everything is zero.
. **Langkah 2: satu periode.** Dengan $c$ bit yang berikutnya $X_{k+1}=2X_k+c=2Q_kd+(2r+c)$. Dan $2r+c\le2(d-1)+1<2d$. Jadi satu pengurangan selalu cukup. Kalau $2r+c\ge d$, maka $Q_{k+1}=2Q_k+1$. Kalau tidak, $Q_{k+1}=2Q_k$. ¦ **Step 2: one period.** With $c$ the next bit, $X_{k+1}=2X_k+c=2Q_kd+(2r+c)$. And $2r+c\le2(d-1)+1<2d$. So one subtraction is always enough. If $2r+c\ge d$, then $Q_{k+1}=2Q_k+1$. If not, $Q_{k+1}=2Q_k$.
. **Langkah 3: lebarnya.** $2r+c$ bisa sampai $2d-1$, jadi $r$ memerlukan $W+1$ bit. $\blacksquare$ ¦ **Step 3: the width.** $2r+c$ can reach $2d-1$, so $r$ needs $W+1$ bits. $\blacksquare$
. **Artinya.** Melupakan satu bit itu adalah sebuah bug yang klasik. Ia hanya muncul untuk $d>2^{W-1}$. ¦ **What it means.** Forgetting that one bit is a classic bug. It shows only for $d>2^{W-1}$.
}
{ **Menghitung nol di depan.** Rancang sebuah rangkaian yang rekursif untuk banyaknya angka nol di depan sebuah bilangan dengan $2^k$ bit. Buktikan bahwa ia benar, dan hitung kedalamannya. ¦ **Counting leading zeros.** Design a recursive circuit for the number of zeros at the front of a number with $2^k$ bits. Prove that it is right, and find its depth.
. **Langkah 1: keluarannya.** $z$ mengatakan apakah semuanya nol. $c$ adalah banyaknya nol di depan, dengan $k$ bit, dan hanya berlaku kalau $z=0$. ¦ **Step 1: the outputs.** $z$ tells whether everything is zero. $c$ is the number of leading zeros, with $k$ bits, and is valid only if $z=0$.
. **Langkah 2: gabungkan dua belahan.** Kalau belahan kiri tidak semuanya nol, ambil $c$ dari kiri dengan sebuah 0 di depannya. Kalau semuanya nol, ambil $c$ dari kanan dengan sebuah 1 di depannya. $z$ adalah AND dari kedua $z$. ¦ **Step 2: join two halves.** If the left half is not all zero, take $c$ from the left with a 0 in front of it. If it is all zero, take $c$ from the right with a 1 in front. $z$ is the AND of the two $z$.
. **Langkah 3: ia benar.** Angka 1 di depan itu menambah $2^{k-1}$. Itu tepat panjang dari belahan kiri yang dilewati. Kedalamannya satu mux per tingkat, jadi $k=\log_2n$. $\blacksquare$ ¦ **Step 3: it is right.** That 1 in front adds $2^{k-1}$. This is exactly the length of the left half that was skipped. Its depth is one mux per level, so $k=\log_2n$. $\blacksquare$
. **Gunanya.** Sebuah penjumlah floating point memerlukan ini untuk menggeser hasilnya ke bentuk yang baku. ¦ **Its use.** A floating-point adder needs this to shift its result into the standard form.
}
? Sifat apa yang diperlukan supaya sebuah rantai boleh diganti dengan sebuah pohon? ¦ Which property is needed so that a chain may be replaced by a tree?
+ Operasinya asosiatif ¦ The operation is associative
- Operasinya komutatif ¦ The operation is commutative
- Operasinya punya invers ¦ The operation has an inverse
- Operasinya monoton ¦ The operation is monotonic
^ Hanya letak dari tanda kurungnya yang berubah, dan bukan urutannya. ¦ Only the place of the brackets changes, and not the order.
? Sebuah pohon mencari yang terkecil dari 100 bilangan. Berapa pembanding dan berapa tingkat yang dimilikinya? ¦ A tree finds the smallest of 100 numbers. How many comparators and how many levels does it have?
+ 99 dan 7 ¦ 99 and 7
- 100 dan 7 ¦ 100 and 7
- 99 dan 6 ¦ 99 and 6
- 50 dan 7 ¦ 50 and 7
^ Itu $n-1$ dan $\lceil\log_2100\rceil$. ¦ These are $n-1$ and $\lceil\log_2100\rceil$.
? Berapa digit Booth berpasangan untuk pola $b_{2j+1}b_{2j}b_{2j-1}=011$? ¦ What is the paired Booth digit for the pattern $b_{2j+1}b_{2j}b_{2j-1}=011$?
+ 2
- 3
- 1
- $-1$
^ $b_{2j-1}+b_{2j}-2b_{2j+1}=1+1-0$. ¦ $b_{2j-1}+b_{2j}-2b_{2j+1}=1+1-0=2$.
? Kenapa ‹high› punya $W+2$ bit di versi dengan dua bit per langkah, dan bukan $W+1$? ¦ Why does ‹high› have $W+2$ bits in the version with two bits per step, and not $W+1$?
+ Karena jumlah sementaranya bisa sampai $\frac83\cdot2^{W-1}$ ¦ Because the intermediate sum can reach $\frac83\cdot2^{W-1}$
- Karena ia harus menyimpan carry yang terakhir ¦ Because it must store the last carry
- Karena hasilnya punya $2W$ bit ¦ Because the result has $2W$ bits
- Supaya $W$ boleh ganjil ¦ So that $W$ may be odd
^ Itu lebih besar dari $2^W$, yaitu batas untuk bilangan bertanda dengan $W+1$ bit. ¦ That is larger than $2^W$, the limit of a signed number with $W+1$ bits.
? Apa peran dari sebuah invarian untuk rangkaian yang memakai satu sel berulang kali? ¦ What is the role of an invariant for a circuit that uses one cell again and again?
+ Ia mengganti induksi pada lebar dengan induksi pada clock ¦ It replaces induction on the width by induction on the clocks
- Ia mempercepat clock-nya ¦ It speeds up the clock
- Ia mengurangi banyaknya register ¦ It reduces the number of registers
- Ia membuat uji lengkap untuk 32 bit mungkin ¦ It makes a complete test for 32 bits possible
^ Ia benar di awal, dan setiap langkah menjaganya. Jadi ia benar di akhir. ¦ It is true at the start, and every step keeps it. So it is true at the end.
? Sebuah rangkaian lolos uji lengkap untuk 8 bit. Apa yang boleh kita simpulkan untuk 32 bit? ¦ A circuit passes the complete test for 8 bits. What may we conclude for 32 bits?
+ Belum apa-apa, tanpa sebuah argumen yang berlaku untuk semua lebar ¦ Nothing yet, without an argument that holds for all widths
- Bahwa ia juga benar ¦ That it is right as well
- Bahwa ia benar kecuali untuk bilangan negatif ¦ That it is right except for negative numbers
- Bahwa ia benar kalau clock-nya lebih lambat ¦ That it is right with a slower clock
^ Misalnya penghitung langkahnya mungkin kekurangan satu bit tepat di 32. ¦ For example its step counter may lack one bit exactly at 32.
`),

lesson('ak-aturan', 'ak-prosesor', 'Aturan yang jalan bersamaan ¦ Rules that run at the same time', 'Bab ini menjelaskan cara memikirkan sebuah rangkaian sebagai aturan yang bekerja satu per satu, dan syarat supaya itu sama dengan semuanya yang bekerja bersamaan. ¦ This chapter explains how to think of a circuit as rules that work one at a time, and the condition under which this equals all of them working at once.', String.raw`
. Sebuah [pipeline](#/chips/lessons/fifo-pipeline) adalah beberapa kegiatan yang berjalan bersamaan. Satu tahap mengambil sebuah instruksi, tahap lain menghitung, dan tahap yang ketiga menulis hasilnya. Memikirkan semuanya sekaligus itu sulit. Memikirkan **satu kegiatan pada satu waktu** itu mudah. ¦ A [pipeline](#/chips/lessons/fifo-pipeline) is several activities that run at the same time. One stage fetches an instruction, another computes, and a third writes its result. To think about all of them at once is hard. To think about **one activity at a time** is easy.
. Jadi kita mencari sebuah syarat. Kapan rangkaian yang melakukan semuanya sekaligus memberi hasil yang sama seperti melakukannya satu per satu? ¦ So we look for a condition. When does a circuit that does everything at once give the same result as doing it one after another?
# Aturan ¦ Rules
: Aturan ¦ Rule :: Sebuah syarat bersama sebuah perubahan. Misalnya: “kalau FIFO-nya tidak kosong, ambil kepalanya dan tulis itu ke register $y$”. Kalau syaratnya dipenuhi, aturan itu boleh **jalan**. ¦ A condition together with a change. For example: “if the FIFO is not empty, take its head and write it to register $y$”. If its condition holds, the rule may **fire**.
. Bagaimana aturan-aturan bekerja di sebuah rangkaian? Dalam satu periode clock semua yang jalan membaca nilai yang **lama** dari register-registernya. Semua penulisan mereka masuk bersamaan, di tepi clock. Kalau dua aturan menulis ke register yang sama, rangkaiannya harus memilih salah satu. ¦ How do rules work in a circuit? Within one clock period all that fire read the **old** values of the registers. All their writes go in together, at the clock edge. If two rules write to the same register, the circuit must choose one of them.
. Bandingkan itu dengan “satu per satu”: aturan yang kedua sudah melihat apa yang ditulis oleh yang pertama. Sebuah urutan seperti itu disebut **urutan serial**. ¦ Compare that with “one after another”: the second rule already sees what the first has written. Such an order is called a **serial order**.
{! **Syarat untuk sebuah urutan serial.** Gambar sebuah panah $i\to j$ kalau aturan $i$ membaca sebuah register yang ditulis oleh aturan $j$. Misalkan panah-panah itu tidak membentuk lingkaran. Maka berjalan bersamaan memberi hasil yang sama seperti berjalan satu per satu, dalam setiap urutan yang mengikuti panahnya. Kalau dua menulis register yang sama, yang belakangan menang. ¦ **A condition for a serial order.** Draw an arrow $i\to j$ if rule $i$ reads a register that rule $j$ writes. Suppose these arrows form no circle. Then firing together gives the same result as firing one after another, in every order that follows the arrows. If two write the same register, the later one wins.
. **Asumsi:** apa yang dilihat oleh syarat dari sebuah aturan juga dihitung sebagai membaca. ¦ **Assumption:** what the condition of a rule looks at counts as reading as well.
. **Langkah 1: ambil sebuah urutan.** Kalau tidak ada lingkaran, ada sebuah [urutan yang mengikuti semua panahnya](#/math/lessons/ag-graf). Jalankan aturannya dalam urutan itu. ¦ **Step 1: take an order.** If there is no circle, there is an [order that follows all arrows](#/math/lessons/ag-graf). Run the rules in that order.
. **Langkah 2: setiap aturan masih membaca nilai yang lama.** Misalkan tidak. Lalu ada sebuah aturan $j$ yang berjalan sebelum $i$, dan yang menulis sesuatu yang dibaca $i$. Tetapi itu berarti $i\to j$, jadi $i$ seharusnya berjalan sebelum $j$. Itu sebuah kontradiksi. ¦ **Step 2: every rule still reads the old values.** Suppose not. Then there is a rule $j$ that ran before $i$, and that wrote something which $i$ reads. But that means $i\to j$, so $i$ should have run before $j$. That is a contradiction.
. **Langkah 3: hasilnya.** Yang dibaca sama, jadi yang ditulis juga sama. Dan penulisan yang terakhir ke setiap register juga sama. $\blacksquare$ ¦ **Step 3: the result.** What is read is the same, so what is written is the same. And the last write to every register is the same too. $\blacksquare$
. **Batas berlakunya:** syarat ini cukup, tetapi tidak perlu. Dua aturan yang saling membaca kadang kebetulan tetap cocok. Alat memakai syarat yang aman ini. ¦ **Where it stops:** this condition is sufficient, but not necessary. Two rules that read each other sometimes agree by luck. Tools use this safe condition.
}
. Program berikut mencoba beberapa himpunan dari aturan. Untuk setiap himpunan ia mencari semua urutan serial yang cocok untuk setiap keadaan awal. ¦ The next program tries several sets of rules. For every set it looks for all serial orders that agree for every starting state.
$ arch/rules.py
> serial
. Baris yang pertama adalah sebuah pertukaran dari $x$ dan $y$. Di sebuah rangkaian ia bekerja dengan sempurna, karena keduanya membaca nilai yang lama. Tetapi tidak ada urutan satu per satu yang memberi hasil itu. Jadi kalau kita berpikir dalam aturan, sebuah pertukaran harus menjadi **satu** aturan. ¦ The first line is a swap of $x$ and $y$. In a circuit it works perfectly, because both read the old values. But no order of one after another gives that result. So if we think in rules, a swap must be **one** rule.
{= **Tiga aturan.** Di keluaran itu ‹x = y›, ‹y = z›, ‹z = x› tidak punya urutan, padahal setiap pasangannya boleh. Kenapa? Dan kenapa mengganti yang ketiga dengan ‹z = 0› menolong? ¦ **Three rules.** In that output ‹x = y›, ‹y = z›, ‹z = x› have no order, although every pair of them is allowed. Why? And why does it help to replace the third by ‹z = 0›?
. **Panahnya.** $A$ membaca ‹y›, yang ditulis $B$: $A\to B$. $B$ membaca ‹z›, yang ditulis $C$: $B\to C$. $C$ membaca ‹x›, yang ditulis $A$: $C\to A$. Itu sebuah lingkaran. ¦ **The arrows.** $A$ reads ‹y›, which $B$ writes: $A\to B$. $B$ reads ‹z›, which $C$ writes: $B\to C$. $C$ reads ‹x›, which $A$ writes: $C\to A$. That is a circle.
. **Dengan ‹z = 0›.** $C$ tidak membaca apa pun lagi. Yang tersisa $A\to B\to C$. ¦ **With ‹z = 0›.** $C$ no longer reads anything. What is left is $A\to B\to C$.
. **Artinya.** Memeriksa setiap pasangan tidak cukup. Kita harus melihat seluruh gambarnya. ¦ **What it means.** Checking every pair is not enough. We must look at the whole drawing.
}
# FIFO di antara tahap ¦ FIFOs between stages
. Sekarang kita memakai ini untuk sebuah pipeline. Taruh sebuah [FIFO](#/chips/lessons/fifo-pipeline) kecil di antara setiap dua tahap. Setiap tahap adalah satu aturan: ia jalan kalau ada masukan untuknya, dan ada tempat untuk keluarannya. ¦ Now we use this for a pipeline. Put a small [FIFO](#/chips/lessons/fifo-pipeline) between every two stages. Every stage is one rule: it fires if there is an input for it, and room for its output.
: Pipeline elastis ¦ Elastic pipeline :: Sebuah pipeline di mana setiap tahap boleh menunggu sendiri, karena ada FIFO di antaranya. Lawannya adalah pipeline yang **kaku**, di mana semua tahap maju bersama. ¦ A pipeline in which every stage may wait on its own, because there are FIFOs in between. Its opposite is a **rigid** pipeline, in which all stages move together.
. Kebenaran dari pipeline seperti itu tidak bergantung pada siapa yang lambat. Yang kita perlukan hanya bahwa setiap FIFO menjaga datanya. ¦ The correctness of such a pipeline does not depend on who is slow. All we need is that every FIFO takes care of its data.
{! **Tidak ada yang hilang, dan tidak ada yang ganda.** Untuk setiap FIFO, di setiap tepi clock: urutan dari semua yang pernah masuk sama dengan urutan dari semua yang pernah keluar, diikuti oleh isi dari FIFO-nya. ¦ **Nothing is lost, and nothing is doubled.** For every FIFO, at every clock edge: the sequence of everything that ever entered equals the sequence of everything that ever left, followed by the contents of the FIFO.
. **Asumsi:** sesuatu hanya masuk kalau ada tempat, dan hanya keluar kalau ada isi. Yang keluar selalu yang paling lama di sana. ¦ **Assumptions:** something enters only if there is room, and leaves only if there are contents. What leaves is always the one that has been there longest.
. **Langkah 1: di awal** ketiganya kosong. ¦ **Step 1: at the start** all three are empty.
. **Langkah 2: satu periode.** Ada empat kemungkinan. ¦ **Step 2: one period.** There are four cases.
* Tidak ada yang terjadi. Tidak ada yang berubah. ¦ Nothing happens. Nothing changes.
* $v$ masuk. Ruas kiri dan isinya keduanya mendapat $v$ di belakang. ¦ $v$ enters. The left-hand side and the contents both gain $v$ at the end.
* Satu data keluar. Kepala dari isinya pindah ke akhir dari urutan yang sudah keluar. Gabungan dari keduanya tetap sama. ¦ One item leaves. The head of the contents moves to the end of the sequence that has left. The two together stay the same.
* Keduanya sekaligus. Kerjakan yang satu, dan lalu yang lain. $\blacksquare$ ¦ Both at once. Do one, and then the other. $\blacksquare$
}
. Sebuah FIFO dengan hanya satu tempat ada dalam tiga macam. Mereka berbeda dalam satu hal: kapan sesuatu boleh masuk dan keluar di periode yang sama. ¦ A FIFO with only one place comes in three kinds. They differ in one thing: when something may enter and leave in the same period.
| FIFO satu tempat ¦ One-place FIFO | Masuk dan keluar bersamaan ¦ Enter and leave together | Sama dengan urutan ¦ Same as the order | Harganya ¦ The price
| Biasa ¦ Plain | Tidak pernah ¦ Never | – | Lajunya paling tinggi ½ ¦ Its rate is at most ½
| Pipeline | Kalau penuh ¦ If it is full | Keluar, lalu masuk ¦ Leave, then enter | ‹ready› merambat ke belakang melalui semua tahap ¦ ‹ready› ripples backwards through all stages
| Bypass | Kalau kosong ¦ If it is empty | Masuk, lalu keluar ¦ Enter, then leave | ‹valid› merambat ke depan ¦ ‹valid› ripples forwards
. Sebuah [skid buffer](#/chips/lessons/sk-kabel) punya dua tempat, dan memotong kedua rambatan itu. ¦ A [skid buffer](#/chips/lessons/sk-kabel) has two places, and cuts both of these ripples.
{= **Lima tahap.** Lima tahap dihubungkan oleh empat FIFO pipeline dengan satu tempat. Tahap yang terakhir berhenti di 1 dari setiap 4 periode. Berapa laju dari semuanya? Berapa dengan FIFO yang biasa? ¦ **Five stages.** Five stages are joined by four pipeline FIFOs with one place. The last stage pauses in 1 of every 4 periods. What is the rate of the whole? What is it with plain FIFOs?
. **FIFO pipeline.** Setiap kali tahap yang terakhir jalan, semua di belakangnya ikut maju. Lajunya $\frac34$. ¦ **Pipeline FIFOs.** Whenever the last stage fires, everything behind it moves up. The rate is $\frac34$.
. **FIFO biasa.** Di setiap FIFO masuk dan keluar bergantian. Jadi lajunya paling tinggi $\frac12$, secepat apa pun tahap yang terakhir. ¦ **Plain FIFOs.** In every FIFO entering and leaving take turns. So the rate is at most $\frac12$, however fast the last stage is.
}
& ak-tumpang Banyaknya urutan serial yang mungkin untuk $n$ aturan, dalam $\log_{10}$, kalau panahnya membagi mereka jadi rantai sepanjang $k$. Penggeser: $k$. Yang tersisa pun semuanya memberi hasil yang sama. ¦ The number of serial orders for $n$ rules, as $\log_{10}$, when the arrows split them into chains of length $k$. Slider: $k$. All that remain give the same result.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Aturan ¦ Rule | Syarat dan perubahan ¦ A condition and a change |
| Panah $i\to j$ ¦ Arrow $i\to j$ | $i$ membaca yang ditulis $j$, jadi $i$ dulu ¦ $i$ reads what $j$ writes, so $i$ goes first |
| Boleh bersamaan ¦ May fire together | Kalau panahnya tidak membentuk lingkaran ¦ If the arrows form no circle |
| Invarian dari FIFO ¦ Invariant of a FIFO | Yang masuk = yang keluar + isinya ¦ What entered = what left + the contents |
# Tantangan ¦ Challenges
{ **Register file.** Sebuah **register file** menyimpan semua register dari sebuah prosesor. Aturan ‹decode› membaca dari sana, dan aturan ‹write back› menulis ke sana di periode yang sama. Urutan serial mana yang diberikan oleh register biasa? Apa yang harus ditambahkan untuk membalik urutannya, dan apa gunanya? ¦ **The register file.** A **register file** stores all registers of a processor. A ‹decode› rule reads from it, and a ‹write back› rule writes to it in the same period. Which serial order do ordinary registers give? What must be added to reverse that order, and what is it good for?
. **Langkah 1: panahnya.** ‹decode› membaca yang ditulis ‹write back›. Jadi ‹decode› dulu, dan ia melihat nilai yang lama. ¦ **Step 1: the arrow.** ‹decode› reads what ‹write back› writes. So ‹decode› goes first, and it sees the old value.
. **Langkah 2: membaliknya.** Pembacanya harus melihat penulisan yang sedang terjadi. Bandingkan kedua nomor registernya. Kalau mereka sama, sebuah mux memilih data yang baru. Itu disebut sebuah **bypass**. ¦ **Step 2: reversing it.** The reader must see the write that is just happening. Compare the two register numbers. If they are equal, a mux chooses the new data. This is called a **bypass**.
. **Langkah 3: gunanya.** Sebuah instruksi yang memerlukan hasil itu menunggu satu periode lebih sedikit. $\blacksquare$ ¦ **Step 3: its use.** An instruction that needs the result waits one period less. $\blacksquare$
}
{ **Prioritas.** Sebuah **penjadwal** memilih aturan mana yang jalan. Ia memeriksa mereka dari prioritas yang tertinggi, dan memilih setiap aturan yang tidak bentrok dengan yang sudah dipilih. Buktikan: kalau ada aturan yang siap, paling sedikit satu jalan. Beri lalu contoh dari sebuah aturan yang selalu siap tetapi tidak pernah jalan. ¦ **Priorities.** A **scheduler** chooses which rules fire. It goes through them from the highest priority, and picks every rule that does not clash with those already picked. Prove: if some rule is ready, at least one fires. Then give an example of a rule that is always ready but never fires.
. **Langkah 1: paling sedikit satu.** Aturan siap dengan prioritas yang tertinggi diperiksa lebih dulu. Belum ada yang dipilih, jadi ia tidak bisa bentrok. ¦ **Step 1: at least one.** The ready rule with the highest priority is looked at first. Nothing has been picked yet, so it cannot clash.
. **Langkah 2: sebuah contoh.** $A$: ‹c = c + 1›, dan $B$: ‹c = 0›. Keduanya selalu siap dan menulis ‹c›. Kalau penjadwalnya menganggap itu sebuah bentrokan, $B$ dengan prioritas yang lebih rendah tidak pernah jalan. Ia **kelaparan**. $\blacksquare$ ¦ **Step 2: an example.** $A$: ‹c = c + 1›, and $B$: ‹c = 0›. Both are always ready and write ‹c›. If the scheduler treats this as a clash, $B$ with its lower priority never fires. It **starves**. $\blacksquare$
. **Obatnya** adalah prioritas yang bergilir. ¦ **The cure** is a priority that rotates.
}
{ **Sebuah cincin dari FIFO.** $N$ tahap disusun melingkar dengan FIFO **pipeline** satu tempat, dan semuanya penuh. Apa yang terjadi dengan aturannya? Apa yang terjadi di rangkaiannya? ¦ **A ring of FIFOs.** $N$ stages form a ring with one-place **pipeline** FIFOs, and all of them are full. What happens with the rules? What happens in the circuit?
. **Langkah 1: aturannya.** Setiap tahap memerlukan bahwa FIFO di depannya dikosongkan lebih dulu. Panahnya melingkar, jadi tidak ada urutan serial. Satu per satu juga tidak mungkin: tahap mana pun yang pertama menemukan FIFO di depannya penuh. ¦ **Step 1: the rules.** Every stage needs the FIFO ahead of it to be emptied first. The arrows form a circle, so there is no serial order. One after another is impossible as well: whichever stage goes first finds the FIFO ahead of it full.
. **Langkah 2: rangkaiannya.** Di sana ‹ready› bergantung pada dirinya sendiri, melalui seluruh cincinnya. Nilai 0 dan 1 keduanya cocok, dan sebuah simulator memberi ‹x›. ¦ **Step 2: the circuit.** There ‹ready› depends on itself, through the whole ring. The values 0 and 1 both fit, and a simulator gives ‹x›.
. **Langkah 3: obatnya.** Jaga supaya selalu ada paling sedikit satu tempat yang kosong. Beberapa [jaringan di dalam chip](#/chips/lessons/sk-jaringan) memakai aturan ini. $\blacksquare$ ¦ **Step 3: the cure.** Make sure that there is always at least one empty place. Some [networks on a chip](#/chips/lessons/sk-jaringan) use this rule. $\blacksquare$
}
? Dua aturan jalan di periode yang sama. Nilai mana yang mereka baca? ¦ Two rules fire in the same period. Which values do they read?
+ Nilai dari sebelum tepi clock-nya ¦ The values from before the clock edge
- Nilai yang baru ditulis oleh aturan yang pertama ¦ The values just written by the first rule
- Nilai yang acak ¦ Random values
- Nilai dari dua periode sebelumnya ¦ The values from two periods earlier
^ Itu arti dari ‹<=›. ¦ That is the meaning of ‹<=›.
? $A$ adalah ‹x = x + 1›, dan $B$ adalah ‹y = x›. Urutan serial mana yang memberi hasil yang sama? ¦ $A$ is ‹x = x + 1›, and $B$ is ‹y = x›. Which serial order gives the same result?
+ $B$ lalu $A$ ¦ $B$ and then $A$
- $A$ lalu $B$ ¦ $A$ and then $B$
- Kedua urutan ¦ Both orders
- Tidak ada satu pun ¦ Neither of them
^ $B$ harus membaca ‹x› sebelum ia ditambah. ¦ $B$ must read ‹x› before it is increased.
? Kenapa pertukaran ‹x = y› dan ‹y = x› harus menjadi satu aturan? ¦ Why must the swap ‹x = y› and ‹y = x› be one rule?
+ Karena sebagai dua aturan panahnya membentuk lingkaran ¦ Because as two rules their arrows form a circle
- Karena sebuah register tidak bisa ditulis dua kali ¦ Because a register cannot be written twice
- Karena perangkat keras tidak bisa menukar ¦ Because hardware cannot swap
- Karena diperlukan register yang ketiga ¦ Because a third register is needed
^ Satu aturan boleh membaca dan menulis keduanya. ¦ One rule may read and write both.
? Berapa laju tertinggi dari sebuah FIFO biasa dengan satu tempat? ¦ What is the highest rate of a plain FIFO with one place?
+ Setengah data per periode ¦ Half an item per period
- Satu data per periode ¦ One item per period
- Dua data per periode ¦ Two items per period
- Seperempat data per periode ¦ A quarter of an item per period
^ Mengisi dan mengosongkannya harus bergantian. ¦ Filling and emptying it must take turns.
? Apa yang dibuktikan oleh “yang masuk = yang keluar + isinya”? ¦ What is proved by “what entered = what left + the contents”?
+ Bahwa tidak ada data yang hilang, ganda, atau tertukar ¦ That no item is lost, doubled or swapped
- Bahwa pipeline-nya tidak pernah macet ¦ That the pipeline never gets stuck
- Bahwa lajunya penuh ¦ That its rate is full
- Bahwa FIFO-nya tidak pernah penuh ¦ That the FIFO is never full
^ Kemajuan memerlukan argumen yang lain. ¦ Progress needs an argument of its own.
? Sebuah bypass dipasang di register file. Urutan serial apa yang diberikannya sekarang? ¦ A bypass is put into the register file. Which serial order does it give now?
+ Menulis dulu, dan lalu membaca ¦ Write first, and then read
- Membaca dulu, dan lalu menulis ¦ Read first, and then write
- Tidak ada urutan ¦ No order at all
- Urutan yang bergantung pada datanya ¦ An order that depends on the data
^ Pembacanya sekarang melihat nilai yang sedang ditulis. ¦ The reader now sees the value that is being written.
`),

lesson('ak-satu', 'ak-prosesor', 'Kapan sebuah prosesor benar? ¦ When is a processor right?', 'Bab ini memberi definisi yang tepat untuk “prosesor ini benar”, dan menjelaskan cara memeriksanya dengan sebuah model acuan dan program acak. ¦ This chapter gives an exact definition of “this processor is right”, and explains how to check it with a reference model and random programs.', String.raw`
. Di [proyek prosesor](#/chips/lessons/cpu-riscv) kita membuat sebuah prosesor yang mengerjakan satu instruksi per periode clock. Di bab-bab berikutnya kita memecahnya menjadi sebuah pipeline. Di sana lima instruksi ada di dalamnya sekaligus, masing-masing setengah selesai. ¦ In the [processor project](#/chips/lessons/cpu-riscv) we made a processor that does one instruction per clock period. In the next chapters we break it into a pipeline. In that, five instructions are inside at once, each of them half finished.
. Sebelum itu kita memerlukan jawaban yang tajam untuk sebuah pertanyaan. Kapan sebuah prosesor **benar**? Benar dibandingkan dengan apa? ¦ Before that we need a sharp answer to a question. When is a processor **right**? Right compared with what?
# ISA sebagai sebuah mesin ¦ The ISA as a machine
: ISA ¦ ISA :: Janji dari sebuah prosesor kepada programnya: instruksi mana yang ada, dan apa yang dilakukan masing-masing. Singkatan dari instruction set architecture. ISA kita adalah [RISC-V](#/chips/lessons/ca-instruksi). ¦ The promise of a processor to its programs: which instructions exist, and what each of them does. Short for instruction set architecture. Our ISA is [RISC-V](#/chips/lessons/ca-instruksi).
. Kita bisa melihat ISA itu sendiri sebagai sebuah mesin yang sederhana. **Keadaannya** adalah PC (alamat dari instruksi berikutnya), 31 register, dan memori. Satu **langkah** mengerjakan satu instruksi. Kita menulis $\delta$ untuk satu langkah. ¦ We can see the ISA itself as a simple machine. Its **state** is the PC (the address of the next instruction), 31 registers, and memory. One **step** does one instruction. We write $\delta$ for one step.
. Perangkat kerasnya adalah mesin yang lain. Keadaannya jauh lebih besar, karena ia juga berisi semua register dari pipeline-nya. Satu langkahnya adalah satu periode clock. Bagaimana kita membandingkan keduanya? ¦ The hardware is another machine. Its state is much larger, because it also contains all pipeline registers. One of its steps is one clock period. How do we compare the two?
: Penyempurnaan ¦ Refinement :: Hubungan di mana setiap langkah dari mesin yang rinci terlihat sebagai nol atau satu langkah dari mesin yang sederhana. ¦ A relation in which every step of the detailed machine looks like zero or one step of the simple machine.
{! **Penyempurnaan cukup.** Misalkan ada sebuah fungsi $f$ yang memberi untuk setiap keadaan perangkat keras sebuah keadaan ISA. Keadaan awalnya cocok. Dan setiap periode $s\to s'$ memenuhi $f(s')=f(s)$ atau $f(s')=\delta(f(s))$. Maka yang dilihat program selalu sebuah keadaan yang juga dilalui ISA-nya, dalam urutan yang sama. ¦ **Refinement is enough.** Suppose there is a function $f$ that gives for every hardware state an ISA state. The initial states match. And every period $s\to s'$ satisfies $f(s')=f(s)$ or $f(s')=\delta(f(s))$. Then what the program sees is always a state that the ISA goes through as well, in the same order.
. **Asumsi:** $\delta$ deterministik, dan paling banyak satu instruksi selesai per periode. ¦ **Assumptions:** $\delta$ is deterministic, and at most one instruction finishes per period.
. **Langkah 1: klaimnya.** Setelah $t$ periode $f(s_t)=\delta^{k_t}(f(s_0))$. Di sini $\delta^k$ berarti $k$ langkah, dan $k_t$ tidak pernah turun. Di awal $k_0=0$. ¦ **Step 1: the claim.** After $t$ periods $f(s_t)=\delta^{k_t}(f(s_0))$. Here $\delta^k$ means $k$ steps, and $k_t$ never goes down. At the start $k_0=0$.
. **Langkah 2: satu periode lagi.** Menurut syaratnya $k_{t+1}$ sama dengan $k_t$ atau $k_t+1$. $\blacksquare$ ¦ **Step 2: one more period.** By the condition $k_{t+1}$ equals $k_t$ or $k_t+1$. $\blacksquare$
. **Batas berlakunya:** sebuah prosesor yang diam selamanya juga memenuhi ini. Bahwa $k_t$ terus bertambah harus dibuktikan secara terpisah. ¦ **Where it stops:** a processor that stands still forever satisfies this too. That $k_t$ keeps growing must be proved separately.
}
. Fungsi $f$ mana yang kita pakai untuk sebuah pipeline? Yang paling mudah: **buang semua yang belum selesai**. ¦ Which function $f$ do we use for a pipeline? The easiest one: **throw away everything that is unfinished**.
: Commit ¦ Commit :: Saat sebuah instruksi selesai, dan hasilnya mulai terlihat oleh programnya. ¦ The moment at which an instruction is finished, and its result becomes visible to the program.
. PC di $f(s)$ lalu adalah alamat dari instruksi tertua yang belum commit. Jadi kita hanya perlu melihat satu tempat di pipeline-nya, tempat instruksi selesai, dan membandingkan di sana. ¦ The PC in $f(s)$ is then the address of the oldest instruction that has not committed. So we only need to look at one place of the pipeline, where instructions finish, and compare there.
# Model acuan ¦ The reference model
. Model berikut adalah ISA itu sendiri, ditulis dalam Python. Ia dibuat dari manual RISC-V, dan bukan dari RTL kita. Berkas ini juga berisi sebuah assembler yang kecil dan sebuah pembuat program acak. Fungsi ‹noise› membuat instruksi-instruksi acak itu. ¦ The next model is the ISA itself, written in Python. It was made from the RISC-V manual, and not from our RTL. This file also contains a small assembler and a generator of random programs. The function ‹noise› makes those random instructions.
$ arch/rv.py
. Program yang lain, ‹run.py›, menjalankan RTL-nya, mencatat setiap commit, dan membandingkannya satu per satu dengan modelnya. Setiap baris di keluaran berikut adalah satu versi dari pipeline yang kita buat di bab-bab berikutnya. ¦ Another program, ‹run.py›, runs the RTL, records every commit, and compares them one by one with the model. Every line of the next output is one version of the pipeline that we build in the next chapters.
> pipe_random
. Baris yang terakhir adalah sebuah bug yang sengaja dimasukkan. Bug itu [punya ceritanya sendiri](#/chips/lessons/ak-trap): versi pertama dari uji ini **tidak** menemukannya. ¦ The last line is a bug put in on purpose. That bug [has a story of its own](#/chips/lessons/ak-trap): the first version of this test did **not** find it.
. Berapa instruksi acak yang cukup? ¦ How many random instructions are enough?
{! **Berapa lama kita harus menguji.** Sebuah bug muncul dengan peluang $p$ per instruksi, saling bebas. Peluang bahwa $N$ instruksi melewatkannya $(1-p)^N\le e^{-pN}$. Jadi untuk keyakinan $1-\epsilon$ cukup $N=\frac1p\ln\frac1\epsilon$. ¦ **How long we must test.** A bug shows with probability $p$ per instruction, independently. The probability that $N$ instructions miss it is $(1-p)^N\le e^{-pN}$. So for confidence $1-\epsilon$ it is enough to take $N=\frac1p\ln\frac1\epsilon$.
. **Asumsi:** pembuat programnya bisa memicu bug itu, jadi $p>0$. ¦ **Assumption:** the generator can trigger that bug at all, so $p>0$.
. **Langkah 1.** Grafik dari $\ln$ ada di bawah garis singgungnya di 1. Jadi $\ln(1-p)\le-p$. ¦ **Step 1.** The graph of $\ln$ lies below its tangent at 1. So $\ln(1-p)\le-p$.
. **Langkah 2.** Kalikan dengan $N$, dan ambil eksponensialnya. Hasilnya di bawah $\epsilon$ kalau $pN\ge\ln\frac1\epsilon$. $\blacksquare$ ¦ **Step 2.** Multiply by $N$, and take the exponential. The result is below $\epsilon$ if $pN\ge\ln\frac1\epsilon$. $\blacksquare$
. **Batas berlakunya:** untuk $p=0$ tidak ada $N$ yang cukup. Kebanyakan bug yang lolos sampai ke silikon seperti itu: pembuat programnya tidak pernah membuat situasinya. ¦ **Where it stops:** for $p=0$ no $N$ is enough. Most bugs that reach silicon are like that: the generator never creates their situation.
}
{= **Kenapa hanya delapan register?** Sebuah bug muncul kalau sebuah instruksi menulis ke sebuah register, dan instruksi tepat sesudahnya membaca register itu sebagai masukan yang kedua, ‹rs2›. Bandingkan sebuah pembuat program yang memakai 32 register dengan yang hanya memakai 8. Misalkan 70 % dari instruksinya menulis, dan 50 % membaca ‹rs2›. ¦ **Why only eight registers?** A bug shows if an instruction writes to a register, and the instruction right after it reads that register as its second input, ‹rs2›. Compare a generator that uses 32 registers with one that uses only 8. Say that 70 % of the instructions write, and 50 % read ‹rs2›.
. **Peluangnya.** Nomornya cocok dengan peluang $\frac1{32}$ atau $\frac18$. Jadi $p=0.35\cdot\frac1{32}=1.1$ % atau 4.4 %. ¦ **The probability.** The numbers match with probability $\frac1{32}$ or $\frac18$. So $p=0.35\cdot\frac1{32}=1.1$ % or 4.4 %.
. **Banyaknya instruksi.** Untuk $\epsilon=10^{-6}$ itu 1263 dan 316. ¦ **The number of instructions.** For $\epsilon=10^{-6}$ that is 1263 and 316.
. **Bug yang lebih jarang.** Kalau tiga nomor harus cocok sekaligus, perbedaannya menjadi $4^3=64$ kali. Karena itu ‹noise› hanya memakai ‹x0› sampai ‹x7›. ¦ **Rarer bugs.** If three numbers must match at once, the difference becomes $4^3=64$ times. That is why ‹noise› uses only ‹x0› to ‹x7›.
}
# Beberapa periode per instruksi ¦ Several periods per instruction
. Memori yang sebenarnya memberi datanya baru satu periode setelah alamatnya. Prosesor yang paling sederhana untuk memori seperti itu bekerja langkah demi langkah: ambil instruksinya, baca registernya, hitung, pakai memori, dan tulis hasilnya. Setiap instruksi hanya memakai langkah yang diperlukannya. ¦ Real memory gives its data only one period after the address. The simplest processor for such a memory works step by step: fetch the instruction, read the registers, compute, use the memory, and write the result. Every instruction uses only the steps that it needs.
: CPI ¦ CPI :: Banyaknya periode clock rata-rata per instruksi. Singkatan dari clocks per instruction. ¦ The average number of clock periods per instruction. Short for clocks per instruction.
. Untuk sebuah program dengan $N$ instruksi dan sebuah periode $T$ waktunya ¦ For a program with $N$ instructions and a period $T$ the time is
= t=N\cdot\text{CPI}\cdot T
{= **Apakah langkah demi langkah lebih cepat?** Memori memerlukan 4 ns, membaca register dan dekode 2 ns, ALU 3 ns, dan menulis 1 ns. Sebuah program berisi 20 % load (5 langkah), 10 % store (4), 15 % percabangan (3), dan sisanya 4 langkah. Bandingkan mesin satu periode dengan yang langkah demi langkah, di mana periodenya sama dengan langkah yang terlama. ¦ **Is step by step faster?** Memory takes 4 ns, reading registers and decoding 2 ns, the ALU 3 ns, and writing 1 ns. A program contains 20 % loads (5 steps), 10 % stores (4), 15 % branches (3), and the rest take 4 steps. Compare the one-period machine with the step-by-step one, whose period equals the longest step.
. **Satu periode.** Load yang menentukan: $4+2+3+4+1=14$ ns per instruksi. ¦ **One period.** The load decides: $4+2+3+4+1=14$ ns per instruction.
. **Langkah demi langkah.** $T=4$ ns, dan CPI $=0.2\cdot5+0.1\cdot4+0.15\cdot3+0.55\cdot4=4.05$. Jadi 16.2 ns. **Ia lebih lambat.** ¦ **Step by step.** $T=4$ ns, and CPI $=0.2\cdot5+0.1\cdot4+0.15\cdot3+0.55\cdot4=4.05$. So 16.2 ns. **It is slower.**
. **Artinya.** Langkah-langkahnya tidak sama panjang, dan setiap langkah membayar yang terlama. Untungnya baru datang kalau langkah-langkah itu bekerja untuk instruksi yang **berbeda** pada waktu yang sama. Itulah sebuah pipeline. ¦ **What it means.** The steps are not equally long, and every step pays for the longest. The gain comes only when these steps work on **different** instructions at the same time. That is a pipeline.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Benar ¦ Right | Setiap periode terlihat sebagai nol atau satu langkah dari ISA ¦ Every period looks like zero or one step of the ISA |
| $f$ untuk pipeline ¦ $f$ for a pipeline | Buang semua yang belum commit ¦ Throw away everything not committed |
| Banyaknya instruksi acak ¦ Number of random instructions | $N=\frac1p\ln\frac1\epsilon$ |
| Waktu dari sebuah program ¦ Time of a program | $N\cdot\text{CPI}\cdot T$ |
# Tantangan ¦ Challenges
{ **Menambah sebuah instruksi.** Tambahkan ‹min rd, rs1, rs2› ke prosesornya dan ke modelnya. Ia menulis yang terkecil dari dua bilangan bertanda. Bagian mana yang berubah? Apa yang harus ditambahkan ke ujinya, supaya sebuah kesalahan pasti ditemukan? ¦ **Adding an instruction.** Add ‹min rd, rs1, rs2› to the processor and to the model. It writes the smaller of two signed numbers. Which parts change? What must be added to the test, so that a mistake is sure to be found?
. **Langkah 1: kodenya.** Pilih sebuah kode yang masih ilegal: ‹funct7› = 5 dan ‹funct3› = 4, seperti di ekstensi Zbb dari RISC-V. ¦ **Step 1: its code.** Choose a code that is still illegal: ‹funct7› = 5 and ‹funct3› = 4, as in the Zbb extension of RISC-V.
. **Langkah 2: rangkaiannya.** Dekodernya tidak lagi menyebut kode itu ilegal. ALU mendapat satu mux. Pembanding untuk bilangan bertanda sudah ada, karena ‹slt› memerlukannya. ¦ **Step 2: the circuit.** The decoder no longer calls that code illegal. The ALU gains one mux. The comparator for signed numbers is already there, because ‹slt› needs it.
. **Langkah 3: ujinya.** Modelnya mendapat satu baris. ‹min› harus masuk ke daftar dari pembuat programnya, karena tanpa itu $p=0$. Kasus yang khusus: dua masukan yang sama, dan tanda yang berbeda. $\blacksquare$ ¦ **Step 3: the test.** The model gains one line. ‹min› must join the list of the generator, because without that $p=0$. Special cases: two equal inputs, and different signs. $\blacksquare$
}
{ **Mengodekan.** Kodekan ‹sw x10, 4(x2)› dengan tangan. Misalkan lalu kita mengisi memori programnya dengan kata 32 bit yang acak. Berapa persen darinya adalah instruksi yang legal untuk prosesor ini, tanpa menghitung yang untuk CSR? ¦ **Encoding.** Encode ‹sw x10, 4(x2)› by hand. Then suppose we fill the program memory with random 32-bit words. What percentage of them are legal instructions for this processor, not counting those for CSRs?
. **Langkah 1: kodenya.** Bagiannya: 4 dipecah menjadi ‹0000000› dan ‹00100›, ‹rs2› = 10, ‹rs1› = 2, ‹funct3› = 2, dan opcode ‹0100011›. Bersama itu ‹0000000 01010 00010 010 00100 0100011›, atau ‹0x00A12223›. ¦ **Step 1: the code.** The parts: 4 is split into ‹0000000› and ‹00100›, ‹rs2› = 10, ‹rs1› = 2, ‹funct3› = 2, and the opcode ‹0100011›. Together that is ‹0000000 01010 00010 010 00100 0100011›, or ‹0x00A12223›.
. **Langkah 2: hitung yang legal.** Opcode dan ‹funct3› bersama 10 bit, jadi satu pasangannya mencakup $2^{22}$ kata. Dalam satuan itu: enam instruksi seperti ‹addi› 6, ‹lw› 1, ‹sw› 1, percabangan 6, ‹jalr› 1, dan ‹lui›, ‹auipc›, ‹jal› masing-masing 8. Yang juga memakai ‹funct7› hanya $13\cdot2^{15}$ kata, atau 0.10. ¦ **Step 2: count the legal ones.** Opcode and ‹funct3› together have 10 bits, so one pair of them covers $2^{22}$ words. In that unit: six instructions like ‹addi› 6, ‹lw› 1, ‹sw› 1, branches 6, ‹jalr› 1, and ‹lui›, ‹auipc›, ‹jal› 8 each. Those that also use ‹funct7› are only $13\cdot2^{15}$ words, or 0.10.
. **Langkah 3: bagiannya.** Ada 1024 satuan seperti itu, jadi $\frac{39.1}{1024}=3.8$ %. $\blacksquare$ ¦ **Step 3: the share.** There are 1024 such units, so $\frac{39.1}{1024}=3.8$ %. $\blacksquare$
. **Artinya.** Dan 61 % dari itu hanya ‹lui›, ‹auipc›, atau ‹jal›. Bit acak adalah pembuat program yang buruk. ¦ **What it means.** And 61 % of those are only ‹lui›, ‹auipc› or ‹jal›. Random bits are a poor generator of programs.
}
{ **Dua per periode.** Sebuah prosesor bisa menyelesaikan sampai dua instruksi per periode. Bagaimana syarat di bukti penyempurnaannya berubah? Apa yang bisa terlewat kalau pemeriksanya hanya melihat keadaan akhir dari setiap periode? ¦ **Two per period.** A processor can finish up to two instructions per period. How does the condition in the refinement proof change? What can be missed if the checker looks only at the final state of each period?
. **Langkah 1: syarat yang baru.** $f(s')=\delta^j(f(s))$ dengan $j$ sama dengan 0, 1, atau 2. Perangkat kerasnya harus **memberitahu** $j$. Induksinya tetap sama. ¦ **Step 1: the new condition.** $f(s')=\delta^j(f(s))$ with $j$ equal to 0, 1 or 2. The hardware must **report** $j$. The induction stays the same.
. **Langkah 2: yang terlewat.** Kalau keduanya menulis ke register yang sama, penulisan yang pertama tidak pernah terlihat. Untuk satu inti itu tidak berbahaya. Tetapi untuk dua store ke alamat yang sama sebuah inti yang lain bisa melihat perbedaannya. $\blacksquare$ ¦ **Step 2: what is missed.** If both write to the same register, the first write is never seen. For one core that does no harm. But for two stores to the same address another core can see the difference. $\blacksquare$
}
? Fungsi $f$ mana yang kita pakai untuk pipeline di bab ini? ¦ Which function $f$ do we use for the pipeline in this chapter?
+ Membuang semua instruksi yang belum commit ¦ Throwing away all instructions that have not committed
- Mengambil PC dari instruksi yang sedang diambil ¦ Taking the PC of the instruction being fetched
- Menyelesaikan semua instruksinya dalam satu periode ¦ Finishing all its instructions within one period
- Menyalin semua register dari pipeline-nya ¦ Copying all its pipeline registers
^ Yang tersisa tepat sebuah keadaan dari ISA. ¦ What remains is exactly a state of the ISA.
? Sebuah prosesor yang tidak pernah commit memenuhi syarat penyempurnaannya. Apa artinya? ¦ A processor that never commits satisfies the refinement condition. What does that mean?
+ Kemajuannya harus diperiksa secara terpisah ¦ Its progress must be checked separately
- Buktinya salah ¦ The proof is wrong
- Prosesor itu benar dan berguna ¦ That processor is right and useful
- $f$ harus satu-satu ¦ $f$ must be one-to-one
^ Penyempurnaan hanya melarang langkah yang salah. ¦ Refinement only forbids wrong steps.
? Sebuah bug muncul rata-rata sekali per 50 ribu instruksi. Berapa instruksi yang diperlukan untuk keyakinan 99 %? ¦ A bug shows on average once per 50 thousand instructions. How many instructions are needed for 99 % confidence?
+ 230 ribu ¦ 230 thousand
- 50 ribu ¦ 50 thousand
- 100 ribu ¦ 100 thousand
- 5 juta ¦ 5 million
^ $\frac1p\ln\frac1\epsilon=50\,000\cdot\ln100$. ¦ $\frac1p\ln\frac1\epsilon=50{,}000\cdot\ln100$.
? Kenapa model acuannya tidak boleh disalin dari RTL-nya? ¦ Why must the reference model not be copied from the RTL?
+ Karena salah paham yang sama lalu ada di keduanya ¦ Because the same misunderstanding would then be in both
- Karena Python lebih lambat ¦ Because Python is slower
- Karena RTL tidak punya register ¦ Because RTL has no registers
- Karena hak ciptanya berbeda ¦ Because the copyright differs
^ Hanya dua sumber yang saling bebas bisa saling mengoreksi. ¦ Only two independent sources can correct each other.
? Kenapa mesin yang langkah demi langkah di contoh itu lebih lambat dari yang satu periode? ¦ Why was the step-by-step machine in the example slower than the one-period one?
+ Karena setiap langkah membayar periode dari langkah yang terlama ¦ Because every step pays the period of the longest step
- Karena memorinya dibaca dua kali ¦ Because its memory is read twice
- Karena CPI-nya 1 ¦ Because its CPI is 1
- Karena ALU-nya lebih lambat ¦ Because its ALU is slower
^ $4.05\cdot4$ ns lebih dari 14 ns. ¦ $4.05\cdot4$ ns is more than 14 ns.
? Kenapa lebih baik membandingkan setiap commit, dan bukan hanya isi memori di akhir? ¦ Why is it better to compare every commit, and not only the contents of memory at the end?
+ Karena itu menunjuk instruksi pertama yang salah ¦ Because it points at the first wrong instruction
- Karena itu lebih cepat ¦ Because it is faster
- Karena itu tidak memerlukan model ¦ Because it needs no model
- Karena itu membuktikan bahwa RTL-nya benar ¦ Because it proves that the RTL is right
^ Selain itu kesalahan yang nanti tertimpa juga ditemukan. ¦ Besides, mistakes that are overwritten later are found as well.
`),

lesson('ak-epoch', 'ak-prosesor', 'Mengambil sebelum tahu: hazard kontrol ¦ Fetching before you know: control hazards', 'Bab ini menjelaskan kenapa sebuah pipeline harus menebak alamat dari instruksi berikutnya, dan cara membuang instruksi yang diambil karena tebakan yang salah. ¦ This chapter explains why a pipeline must guess the address of the next instruction, and how to throw away the instructions fetched because of a wrong guess.', String.raw`
. Kita mulai dengan [prosesor satu periode](#/chips/lessons/ak-satu), dan memotongnya di satu tempat saja. Tahap yang pertama **mengambil** sebuah instruksi dari memori. Tahap yang kedua **mengerjakannya**. Di setiap periode keduanya bekerja, untuk dua instruksi yang berturut-turut. ¦ We start with the [one-period processor](#/chips/lessons/ak-satu), and cut it in just one place. The first stage **fetches** an instruction from memory. The second stage **executes** it. In every period both work, on two successive instructions.
. Segera muncul sebuah masalah. Tahap yang pertama harus mengambil instruksi berikutnya **sebelum** instruksi yang sekarang dikerjakan. Biasanya itu yang ada tepat di belakangnya di memori. Tetapi kalau yang sekarang sebuah percabangan, programnya mungkin melompat ke tempat lain. ¦ At once a problem appears. The first stage must fetch the next instruction **before** the current one has been executed. Usually that is the one right behind it in memory. But if the current one is a branch, the program may jump somewhere else.
: Hazard ¦ Hazard :: Situasi di mana instruksi di dalam pipeline memerlukan sesuatu yang baru diketahui kemudian. Sebuah **hazard kontrol** adalah tentang alamat dari instruksi berikutnya. **Hazard data** ada di bab yang berikutnya. ¦ A situation in which an instruction in the pipeline needs something that becomes known only later. A **control hazard** is about the address of the next instruction. **Data hazards** are in the next chapter.
# Menebak, dan mengoreksi ¦ Guessing, and correcting
. Tahap yang pertama tidak menunggu. Ia **menebak**. Tebakan yang paling sederhana adalah $pc+4$, yaitu instruksi yang tepat di belakangnya. Kalau ternyata salah, tahap yang kedua mengirim alamat yang benar ke belakang. Itu disebut sebuah **koreksi**. Instruksi yang sudah terlanjur diambil harus dibuang. ¦ The first stage does not wait. It **guesses**. The simplest guess is $pc+4$, which is the instruction right behind. If that turns out to be wrong, the second stage sends the right address back. This is called a **correction**. The instructions that were already fetched must be thrown away.
. Tetapi yang mana? Kalau ada sebuah FIFO di antara kedua tahapnya, banyaknya instruksi yang salah di sana berbeda setiap kali. Menghitungnya sulit. Lebih mudah untuk memberi setiap instruksi sebuah cap. ¦ But which ones? If there is a FIFO between the two stages, the number of wrong instructions in it is different every time. Counting them is hard. It is easier to give every instruction a stamp.
: Epoch ¦ Epoch :: Nomor dari sebuah “zaman”. Setiap instruksi mendapat nomor zaman saat ia diambil. Setiap koreksi memulai zaman yang baru. ¦ The number of an “era”. Every instruction gets the current epoch number when it is fetched. Every correction starts a new epoch.
. Tahap yang kedua punya nomornya sendiri. Ia hanya mengerjakan sebuah instruksi kalau cap dari instruksi itu sama dengan nomornya. Yang lain dibuang. ¦ The second stage has a number of its own. It executes an instruction only if the stamp of that instruction equals its number. The others are dropped.
{! **Epoch bekerja.** Tahap yang kedua mengerjakan tepat instruksi yang juga dikerjakan ISA-nya, dalam urutan yang sama. Ini tidak bergantung pada panjang dari FIFO-nya atau lamanya sebuah koreksi. ¦ **Epochs work.** The second stage executes exactly the instructions that the ISA executes, in the same order. This does not depend on the length of the FIFO or on how long a correction takes.
. **Asumsi:** FIFO-nya menjaga urutan. Setiap instruksi membawa tebakan $g$ untuk alamat berikutnya. Kalau alamat berikutnya yang sebenarnya $n\ne g$, tahap yang kedua mengirim $n$ sebagai koreksi, dan menaikkan zamannya. ¦ **Assumptions:** the FIFO keeps the order. Every instruction carries the guess $g$ of its next address. If the real next address is $n\ne g$, the second stage sends $n$ as a correction, and raises its epoch.
. **Langkah 1: invariannya.** Instruksi berikutnya dengan cap yang cocok yang sampai di tahap yang kedua adalah yang diinginkan ISA. Di awal itu benar. ¦ **Step 1: the invariant.** The next instruction with a matching stamp to reach the second stage is the one that the ISA wants. At the start this is true.
. **Langkah 2: tebakannya benar.** Kalau $n=g$, instruksi yang diambil sesudahnya memang yang di $g$, dengan cap yang sama. ¦ **Step 2: the guess was right.** If $n=g$, the instruction fetched after it is indeed the one at $g$, with the same stamp.
. **Langkah 3: tebakannya salah.** Kalau $n\ne g$, nomor dari tahap yang kedua berubah. Semua yang masih ada di FIFO tidak cocok lagi, dan dibuang. Yang pertama dengan cap yang baru diambil setelah koreksinya sampai, jadi di alamat $n$. $\blacksquare$ ¦ **Step 3: the guess was wrong.** If $n\ne g$, the number of the second stage changes. Everything still in the FIFO no longer matches, and is dropped. The first one with the new stamp was fetched after the correction arrived, so at address $n$. $\blacksquare$
}
. Nomor yang terus bertambah memerlukan banyak bit. Ternyata satu sudah cukup. ¦ A number that keeps growing needs many bits. It turns out that one is enough.
{! **Satu bit cukup.** Nomor zamannya boleh bergantian di antara 0 dan 1. ¦ **One bit is enough.** The epoch number may alternate between 0 and 1.
. **Asumsi:** hanya satu tahap yang mengirim koreksi. ¦ **Assumption:** only one stage sends corrections.
. **Langkah 1: bahayanya.** Sebuah instruksi dari dua zaman yang lalu punya cap yang sama lagi. Itu hanya berbahaya kalau ada dua koreksi selama instruksi itu masih ada di FIFO. ¦ **Step 1: the danger.** An instruction from two epochs ago has the same stamp again. That is a danger only if two corrections happen while that instruction is still in the FIFO.
. **Langkah 2: itu tidak mungkin.** Koreksi yang kedua dikirim oleh sebuah instruksi dari zaman yang kedua, jadi oleh satu yang diambil **setelah** koreksi yang pertama sampai. FIFO-nya menjaga urutan. Jadi semua yang lebih tua sudah keluar. $\blacksquare$ ¦ **Step 2: that is impossible.** The second correction is sent by an instruction of the second epoch, so by one that was fetched **after** the first correction arrived. The FIFO keeps the order. So everything older has already left. $\blacksquare$
. **Batas berlakunya:** kalau tahap dekode juga boleh mengoreksi, misalnya untuk ‹jal›, setiap sumber dari koreksi memerlukan bit zamannya sendiri. ¦ **Where it stops:** if the decode stage may correct too, for example for ‹jal›, every source of corrections needs an epoch bit of its own.
}
# Di pipeline dengan lima tahap ¦ In the pipeline with five stages
. Sekarang kita memotong prosesornya di empat tempat. Itulah pipeline yang ada di hampir setiap buku. ¦ Now we cut the processor in four places. This is the pipeline found in almost every textbook.
@ ak-pipa Lima tahap. Alamat berikutnya kembali dari tahap hitung atau, untuk trap, dari tahap terakhir. ¦ Five stages. The next address comes back from execute or, for a trap, from the last stage.
| Tahap ¦ Stage | Pekerjaannya ¦ Its work |
| Ambil (fetch) ¦ Fetch | Baca instruksinya dari memori, dan tebak alamat berikutnya ¦ Read the instruction from memory, and guess the next address |
| Dekode (decode) ¦ Decode | Potong instruksinya menjadi bagian-bagian, dan baca registernya ¦ Cut the instruction into its parts, and read its registers |
| Hitung (execute) ¦ Execute | ALU, dan putuskan percabangannya ¦ The ALU, and decide branches |
| Memori (memory) ¦ Memory | Load dan store ¦ Loads and stores |
| Tulis (write back) ¦ Write back | Tulis hasilnya ke register, dan commit ¦ Write the result to its register, and commit |
. Pipeline ini **kaku**: tidak ada FIFO di antara tahapnya. Jadi kita selalu tahu di mana instruksi yang salah berada. Itu yang lebih muda dari percabangannya, di tahap ambil dan dekode. Bit zamannya kita ganti dengan sebuah bit ‹valid› di setiap tahap. Sebuah koreksi mematikan bit itu untuk yang lebih muda. Tahap dengan ‹valid› = 0 berisi sebuah **gelembung**. ¦ This pipeline is **rigid**: there are no FIFOs between its stages. So we always know where the wrong instructions are. They are the ones younger than the branch, in fetch and decode. We replace the epoch bit by a ‹valid› bit in every stage. A correction switches that bit off for the younger ones. A stage with ‹valid› = 0 holds a **bubble**.
. Kode berikut adalah seluruh pipeline-nya. Ia dipakai di bab ini dan di tiga bab yang berikutnya, jadi kamu tidak perlu mengerti semuanya sekarang. Nama dari setiap sinyal dimulai dengan huruf dari tahapnya: ‹f›, ‹x›, ‹m›, dan ‹w›. ¦ The next code is the whole pipeline. It is used in this chapter and in the next three, so you need not understand all of it now. The name of every signal starts with the letter of its stage: ‹f›, ‹x›, ‹m› and ‹w›.
$ arch/pipe.sv
. Cari sinyal ‹wrong_way›. Satu baris itu menangani percabangan, ‹jal›, ‹jalr›, dan juga tebakan yang salah dari sebuah prediktor. Semuanya adalah pertanyaan yang sama: **apakah alamat yang sebenarnya sama dengan tebakannya?** ¦ Look for the signal ‹wrong_way›. That one line handles branches, ‹jal›, ‹jalr›, and also wrong guesses by a predictor. They are all the same question: **is the real address equal to the guess?**
# Berapa harganya ¦ What it costs
. Tanpa hazard setiap instruksi memakai satu periode, dan CPI-nya 1. Setiap periode yang hilang menambah. Sebut $w$ banyaknya periode menunggu per instruksi, $c$ banyaknya koreksi per instruksi, dan $p$ banyaknya periode yang hilang untuk setiap koreksi. Maka ¦ Without hazards every instruction takes one period, and the CPI is 1. Every lost period adds to that. Call $w$ the number of periods of waiting per instruction, $c$ the number of corrections per instruction, and $p$ the number of periods lost for every correction. Then
= \text{CPI}=1+w+c\,p
. Tabel berikut mengukur itu untuk empat program yang kecil: mengurutkan (‹sort›), berjalan melalui sebuah senarai berantai (‹list›), menghitung sebuah checksum (‹crc›), dan bilangan Fibonacci yang rekursif (‹fib›). Kolom-kolomnya adalah versi yang berbeda dari pipeline ini. ¦ The next table measures this for four small programs: sorting (‹sort›), walking through a linked list (‹list›), computing a checksum (‹crc›), and recursive Fibonacci numbers (‹fib›). The columns are different versions of this pipeline.
> pipe_cpi
. ‹wait› menunggu sampai setiap register ditulis. ‹bypass› mengambil hasil lebih awal, dan itu dijelaskan di [bab berikutnya](#/chips/lessons/ak-bypass). ‹and guess› menambahkan [prediktor percabangan](#/chips/lessons/ak-tebak). ‹repair late› mengirim koreksinya satu periode kemudian, dan gunanya ada di [bab tentang kedalaman](#/chips/lessons/ak-dalam). ¦ ‹wait› waits until every register is written. ‹bypass› takes results earlier, and is explained in the [next chapter](#/chips/lessons/ak-bypass). ‹and guess› adds a [branch predictor](#/chips/lessons/ak-tebak). ‹repair late› sends its correction one period later, and its use is in the [chapter on depth](#/chips/lessons/ak-dalam).
{= **Periksa tabel itu untuk ‹crc›.** Di kolom ‹bypass› koreksinya langsung, jadi $p=1$. Di kolom ‹repair late› ia melewati sebuah register, jadi $p=2$. ¦ **Check that table for ‹crc›.** In the column ‹bypass› the correction is immediate, so $p=1$. In the column ‹repair late› it goes through a register, so $p=2$.
. **‹bypass›.** 1.1 periode menunggu dan 26.6 koreksi per 100 instruksi: $1+0.011+0.266\cdot1=1.277$. Itu tepat yang ada di tabel. ¦ **‹bypass›.** 1.1 waits and 26.6 corrections per 100 instructions: $1+0.011+0.266\cdot1=1.277$. That is exactly what the table says.
. **‹repair late›.** $1+0.011+0.096\cdot2=1.203$. Tabelnya mengatakan 1.204. Bedanya adalah beberapa periode di awal, saat pipeline-nya masih diisi. ¦ **‹repair late›.** $1+0.011+0.096\cdot2=1.203$. The table says 1.204. The difference is a few periods at the start, while the pipeline is still being filled.
. **Artinya.** Kalau hitungan tanganmu dan simulasinya sudah berbeda di angka yang ketiga, ada sesuatu yang belum kamu mengerti. Sekarang adalah saat yang paling murah untuk menemukan sebuah bug di kecepatannya. ¦ **What it means.** If your count by hand and the simulation differ in the third digit, there is something that you do not understand yet. Now is the cheapest moment to find a bug in the speed.
}
{= **Pipeline yang lebih dalam.** Sebuah program berisi 18 % percabangan, dan 60 % darinya diambil. Selain itu 4 % adalah ‹jal› atau ‹jalr›. Tebakannya selalu $pc+4$. Berapa CPI-nya kalau koreksinya terjadi di tahap ke-3? Berapa kalau di tahap ke-6? ¦ **A deeper pipeline.** A program contains 18 % branches, of which 60 % are taken. Besides these, 4 % are ‹jal› or ‹jalr›. The guess is always $pc+4$. What is the CPI if corrections happen in stage 3? What if in stage 6?
. **Koreksi per instruksi.** $0.18\cdot0.6+0.04=0.148$. ¦ **Corrections per instruction.** $0.18\cdot0.6+0.04=0.148$.
. **Periode yang hilang.** Untuk koreksi di tahap ke-$k$ hilang $k-1$ periode: 2 atau 5. ¦ **Periods lost.** For a correction in stage $k$, $k-1$ periods are lost: 2 or 5.
. **CPI-nya** 1.296 dan 1.74. Jadi pipeline yang lebih dalam dibayar oleh setiap percabangan. ¦ **The CPI** is 1.296 and 1.74. So a deeper pipeline is paid for by every branch.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Hazard kontrol ¦ Control hazard | Alamat berikutnya belum diketahui ¦ The next address is not known yet |
| Epoch | Cap yang membedakan instruksi yang benar dan yang salah ¦ A stamp that separates right from wrong instructions |
| ‹valid› | Pengganti epoch di pipeline yang kaku ¦ Replaces the epoch in a rigid pipeline |
| CPI | $1+w+c\,p$ |
# Tantangan ¦ Challenges
{ **Dua sumber koreksi.** Tahap dekode bisa mengoreksi ‹jal› lebih awal. Tahap hitung mengoreksi percabangan. Setiap instruksi membawa dua bit zaman, $d$ dan $e$. Tulis aturan kapan setiap tahap membuang sebuah instruksi. Kenapa koreksi dari tahap hitung harus menang kalau keduanya datang bersamaan? ¦ **Two sources of corrections.** The decode stage can correct ‹jal› earlier. The execute stage corrects branches. Every instruction carries two epoch bits, $d$ and $e$. Write the rule for when each stage drops an instruction. Why must the correction from execute win if both arrive together?
. **Langkah 1: tahap hitung** membuang sebuah instruksi kalau $e$-nya tidak cocok. Koreksinya membalik $e$. ¦ **Step 1: the execute stage** drops an instruction if its $e$ does not match. Its corrections flip $e$.
. **Langkah 2: tahap dekode** membuangnya kalau $e$ tidak cocok **atau** $d$ tidak cocok, menurut nomor yang diketahuinya saat itu. Koreksinya membalik $d$. ¦ **Step 2: the decode stage** drops it if $e$ does not match **or** $d$ does not match, by the numbers that it knows at that moment. Its corrections flip $d$.
. **Langkah 3: siapa yang menang.** Instruksi di tahap hitung lebih tua. Kalau ia pergi ke arah lain, instruksi di dekode seharusnya tidak pernah ada. Jadi koreksinya tidak berarti apa-apa. $\blacksquare$ ¦ **Step 3: who wins.** The instruction in execute is older. If it went the other way, the instruction in decode should never have existed. So its correction means nothing. $\blacksquare$
}
{ **Slot tunda.** Prosesor MIPS yang lama **selalu** mengerjakan instruksi tepat setelah sebuah percabangan, diambil atau tidak. Tempat itu disebut **slot tunda**. Kompilernya menemukan sesuatu yang berguna untuk slot itu di 60 % kasus, dan menulis sebuah ‹nop› di sisanya. Ada 20 % percabangan, dan 65 % darinya diambil. Bandingkan itu dengan membuang satu instruksi. Kenapa gagasan ini ditinggalkan? ¦ **Delay slots.** Old MIPS processors **always** executed the instruction right after a branch, taken or not. That place is called a **delay slot**. The compiler found something useful for that slot in 60 % of the cases, and wrote a ‹nop› in the rest. There are 20 % branches, and 65 % of them are taken. Compare this with dropping one instruction. Why was this idea abandoned?
. **Langkah 1: bandingkan.** Slot tunda kehilangan $0.2\cdot0.4=0.08$ periode per instruksi. Membuang kehilangan $0.2\cdot0.65=0.13$. Jadi slot tunda lebih baik di sini. ¦ **Step 1: compare.** The delay slot loses $0.2\cdot0.4=0.08$ periods per instruction. Dropping loses $0.2\cdot0.65=0.13$. So the delay slot is better here.
. **Langkah 2: harganya kemudian.** Slot itu menjadi bagian dari ISA untuk selamanya. Pipeline dengan sepuluh tahap memerlukan lebih banyak slot. Dengan sebuah prediktor slotnya tidak berguna. Dan sebuah trap di dalam slot memerlukan dua PC untuk dilanjutkan. $\blacksquare$ ¦ **Step 2: the price later.** The slot became part of the ISA forever. A pipeline with ten stages needs more slots. With a predictor the slot is useless. And a trap inside a slot needs two PCs to continue. $\blacksquare$
. **Artinya.** Sebuah rincian dari satu pipeline menjadi beban untuk semua yang datang sesudahnya. ¦ **What it means.** A detail of one pipeline became a burden for all that came after.
}
{ **FIFO yang penuh.** Di pipeline dengan dua tahap ada sebuah FIFO dengan $k$ tempat di antaranya. Tahap yang kedua lama berhenti, jadi FIFO-nya penuh. Lalu sebuah percabangan ternyata salah ditebak. Berapa periode yang hilang kalau instruksi yang salah dibuang satu per periode? Bandingkan dengan mengosongkan FIFO-nya sekaligus. Apa syarat supaya itu aman? ¦ **A full FIFO.** In the pipeline of two stages there is a FIFO with $k$ places in between. The second stage paused for a long time, so the FIFO is full. Then a branch turns out to be guessed wrong. How many periods are lost if the wrong instructions are dropped one per period? Compare with emptying the FIFO at once. What is needed to make that safe?
. **Langkah 1: satu per satu.** $k$ periode, sementara instruksi yang benar menunggu di belakang mereka. Kalau dikosongkan sekaligus, hanya waktu untuk mengambil lagi yang hilang. ¦ **Step 1: one by one.** $k$ periods, while the right instruction waits behind them. If it is emptied at once, only the time to fetch again is lost.
. **Langkah 2: syaratnya.** Tahap yang pertama tidak boleh lagi memasukkan instruksi dari zaman yang lama setelah itu. Kalau koreksinya sampai melalui sebuah register, satu instruksi lama masih bisa masuk. Jadi bit zamannya tetap diperlukan. $\blacksquare$ ¦ **Step 2: the condition.** The first stage must not put in any instruction of the old epoch after that. If the correction arrives through a register, one old instruction can still get in. So the epoch bit is needed all the same. $\blacksquare$
}
? Kenapa tidak cukup untuk menghitung berapa instruksi yang harus dibuang, kalau ada sebuah FIFO? ¦ Why is it not enough to count how many instructions must be dropped, if there is a FIFO?
+ Karena berapa yang sudah diambil bergantung pada penundaannya ¦ Because how many were fetched depends on the delays
- Karena FIFO-nya mengubah urutannya ¦ Because the FIFO changes the order
- Karena sebuah FIFO tidak bisa dikosongkan ¦ Because a FIFO cannot be emptied
- Karena percabangan selalu diambil ¦ Because branches are always taken
^ Dengan sebuah cap kita tidak perlu mengetahui banyaknya. ¦ With a stamp we do not need to know the number.
? Berapa bit zaman yang diperlukan kalau dua tahap boleh mengirim koreksi? ¦ How many epoch bits are needed if two stages may send corrections?
+ Satu untuk setiap sumber, jadi dua ¦ One for each source, so two
- Satu ¦ One
- Sebanyak tempat di FIFO-nya ¦ As many as there are places in the FIFO
- 32
^ Bukti untuk satu bit memakai asumsi bahwa hanya satu tahap yang mengirim koreksi. ¦ The proof for one bit uses the assumption that only one stage sends corrections.
? Tanpa percabangan CPI-nya 1.0. Sekarang 12 % dari instruksinya memicu koreksi yang memakan 3 periode. Berapa CPI-nya? ¦ Without branches the CPI is 1.0. Now 12 % of the instructions cause a correction that takes 3 periods. What is the CPI?
+ 1.36
- 1.12
- 3.12
- 1.04
^ $1+0.12\cdot3$. ¦ $1+0.12\cdot3=1.36$.
? Di ‹pipe.sv› dengan prediktor, kapan sebuah ‹jal› ke alamat yang tetap masih dikoreksi? ¦ In ‹pipe.sv› with a predictor, when is a ‹jal› to a fixed address still corrected?
+ Saat ia pertama kali datang, karena tebakannya lalu $pc+4$ ¦ When it comes for the first time, because the guess is then $pc+4$
- Setiap kali ¦ Every time
- Tidak pernah ¦ Never
- Kalau tujuannya ada di belakang ¦ If its target lies backwards
^ Setelah itu tabel dari tujuannya mengingatnya. ¦ After that the table of targets remembers it.
? Apa yang boleh sudah dilakukan oleh sebuah instruksi yang lalu dibuang? ¦ What may an instruction that is then dropped already have done?
+ Menghitung, tetapi tidak menulis ke register atau memori ¦ Computed, but not written to a register or to memory
- Menulis ke memori ¦ Written to memory
- Menulis ke sebuah register ¦ Written to a register
- Mengubah ‹mepc› ¦ Changed ‹mepc›
^ Apa yang dilihat programnya hanya boleh berubah saat commit. ¦ What the program sees may change only at the commit.
? Untuk ‹fib› dengan ‹bypass› tabelnya menunjukkan 26.3 periode menunggu dan 26.3 koreksi per 100 instruksi, dengan $p=1$. Berapa CPI-nya? ¦ For ‹fib› with ‹bypass› the table shows 26.3 waits and 26.3 corrections per 100 instructions, with $p=1$. What is the CPI?
+ 1.526
- 1.263
- 2.63
- 1.789
^ $1+0.263+0.263$, dan simulasinya memberi 1.527. ¦ $1+0.263+0.263$, and the simulation gives 1.527.
`),

lesson('ak-bypass', 'ak-prosesor', 'Menunggu atau menyalip: hazard data ¦ Waiting or bypassing: data hazards', 'Bab ini menjelaskan apa yang terjadi kalau sebuah instruksi memerlukan hasil yang belum ditulis, kapan hasil itu boleh diambil lebih awal, dan kapan menunggu tidak bisa dihindari. ¦ This chapter explains what happens when an instruction needs a result that has not been written yet, when that result may be taken earlier, and when waiting cannot be avoided.', String.raw`
. Lihat dua instruksi ini: ‹add x3, x1, x2›, dan tepat setelahnya ‹sub x4, x3, x1›. Yang kedua memerlukan hasil dari yang pertama. ¦ Look at these two instructions: ‹add x3, x1, x2›, and right after it ‹sub x4, x3, x1›. The second needs the result of the first.
. Di [pipeline dengan lima tahap](#/chips/lessons/ak-epoch) ‹sub› membaca registernya di tahap dekode. Pada saat itu ‹add› baru ada di tahap hitung. Ia baru menulis ‹x3› dua periode kemudian, di tahap tulis. Jadi di register file ‹x3› masih berisi nilai yang lama. Itu sebuah **hazard data**. ¦ In the [pipeline of five stages](#/chips/lessons/ak-epoch) ‹sub› reads its registers in the decode stage. At that moment ‹add› is only in the execute stage. It writes ‹x3› only two periods later, in write back. So in the register file ‹x3› still holds the old value. That is a **data hazard**.
. Cara yang mudah adalah menunggu sampai ‹x3› ditulis. Tetapi hasil dari ‹add› sebenarnya sudah ada di dalam pipeline-nya. Kita hanya perlu mengambilnya dari sana. ¦ The easy way is to wait until ‹x3› is written. But the result of ‹add› is in fact already inside the pipeline. We only need to take it from there.
: Bypass ¦ Bypass :: Sebuah jalur yang membawa sebuah hasil dari tahap yang lebih lanjut langsung ke instruksi yang memerlukannya, tanpa lewat register file. Juga disebut forwarding. ¦ A path that carries a result from a later stage directly to the instruction that needs it, without passing through the register file. Also called forwarding.
# Nilai mana yang benar? ¦ Which value is right?
. Beberapa instruksi di dalam pipeline-nya mungkin semuanya menulis ke ‹x3›. Yang mana yang harus kita ambil? ¦ Several instructions in the pipeline may all write to ‹x3›. Which one must we take?
{! **Aturan untuk bypass.** Sebuah instruksi $I$ membaca register $r\ne0$. Nilai yang benar adalah hasil dari yang **termuda di antara yang lebih tua** dari $I$ di pipeline yang menulis $r$. Kalau tidak ada, nilainya ada di register file. ¦ **The rule for a bypass.** An instruction $I$ reads register $r\ne0$. The right value is the result of the **youngest among those older** than $I$ in the pipeline that write $r$. If there is none, the value is in the register file.
. **Asumsi:** ada satu instruksi per tahap, dan tidak ada yang menyalip. Register ditulis di tahap yang terakhir. Tidak ada yang lebih tua dari $I$ yang masih akan dibuang, atau kalau ada, $I$ ikut dibuang. ¦ **Assumptions:** there is one instruction per stage, and none overtakes another. Registers are written in the last stage. Nothing older than $I$ will still be dropped, or if so, $I$ is dropped too.
. **Langkah 1: apa kata ISA.** Ia mengerjakan semua yang lebih tua dulu. Jadi $r$ berisi penulisan yang **terakhir** di antara mereka. ¦ **Step 1: what the ISA says.** It does everything older first. So $r$ holds the **last** write among them.
. **Langkah 2: di mana itu.** Yang lebih tua terbagi menjadi yang sudah selesai dan yang masih di pipeline. Karena tidak ada yang menyalip, yang masih di pipeline semuanya lebih muda dari yang sudah selesai. ¦ **Step 2: where that is.** The older ones are divided into those finished and those still in the pipeline. Because none overtakes, those still in the pipeline are all younger than those finished.
. **Langkah 3: simpulkan.** Kalau ada penulis dari $r$ di pipeline, penulisan yang terakhir datang dari yang termuda di antaranya. Itu yang paling dekat di depan $I$. Kalau tidak ada, register file sudah berisi penulisan yang terakhir. $\blacksquare$ ¦ **Step 3: conclude.** If there is a writer of $r$ in the pipeline, the last write comes from the youngest of them. That is the one closest ahead of $I$. If there is none, the register file already holds the last write. $\blacksquare$
}
. Di ‹pipe.sv› itu tiga ‹if› yang berturut-turut: tahap tulis, lalu tahap memori, dan lalu tahap hitung. Di ‹always_comb› yang terakhir menang, dan itu yang termuda. ¦ In ‹pipe.sv› these are three ‹if›s in a row: write back, then memory, and then execute. In an ‹always_comb› the last one wins, and that is the youngest.
# Kapan kita harus menunggu ¦ When we must wait
. Sebuah bypass hanya bisa mengambil apa yang sudah dihitung. Untuk sebuah load datanya baru datang dari memori di tahap yang terakhir. Jadi kadang menunggu tidak bisa dihindari. ¦ A bypass can only take what has already been computed. For a load the data come from memory only in the last stage. So sometimes waiting cannot be avoided.
: Latensi hasil $\lambda$ ¦ Result latency $\lambda$ :: Jarak yang paling pendek, dalam periode, di antara sebuah instruksi dan instruksi yang memakai hasilnya tanpa harus menunggu. ¦ The shortest distance, in periods, between an instruction and an instruction that uses its result without having to wait.
| $\lambda$ di ‹pipe.sv› ¦ $\lambda$ in ‹pipe.sv› | Tanpa bypass ¦ Without bypass | Dengan bypass ¦ With bypass
| ALU, ‹lui›, ‹jal› | 4 | 1
| ‹lw›, ‹csrrw› | 4 | 3
. Kita bilang sebuah instruksi **dikeluarkan** saat ia meninggalkan tahap dekode. Dengan $\lambda$ kita bisa menghitung kapan setiap instruksi dikeluarkan. ¦ We say that an instruction **issues** when it leaves the decode stage. With $\lambda$ we can compute when every instruction issues.
{! **Jadwal yang paling cepat.** Instruksi ke-$j$ dikeluarkan di periode $t_j$, dan hasilnya bisa dipakai mulai $t_j+\lambda_j$. Prosesornya mengeluarkan paling banyak satu per periode, dalam urutan dari programnya. Maka waktu yang paling awal adalah ¦ **The fastest schedule.** Instruction $j$ issues in period $t_j$, and its result can be used from $t_j+\lambda_j$ on. The processor issues at most one per period, in the order of the program. Then the earliest times are
= t_i=\max\Big(t_{i-1}+1,\ \max_j\,(t_j+\lambda_j)\Big)
. Di sini $j$ berjalan melalui semua instruksi yang hasilnya dibaca oleh $i$. ¦ Here $j$ runs over all instructions whose results are read by $i$.
. **Asumsi:** semua alamat ditebak benar, dan memorinya selalu menjawab tepat waktu. ¦ **Assumptions:** all addresses are guessed right, and memory always answers in time.
. **Langkah 1: tidak bisa lebih awal.** Setiap syarat di ruas kanan harus dipenuhi oleh jadwal mana pun. ¦ **Step 1: it cannot be earlier.** Every condition on the right-hand side must be met by any schedule.
. **Langkah 2: ini bisa dicapai.** Dengan induksi: kalau semua $t_j$ yang lebih awal sudah sekecil mungkin, ruas kanannya juga. Dan ia dicapai dengan menunggu tepat sampai saat itu. $\blacksquare$ ¦ **Step 2: this can be reached.** By induction: if all earlier $t_j$ are as small as possible, so is the right-hand side. And it is reached by waiting exactly until then. $\blacksquare$
. **Batas berlakunya:** ini untuk urutan yang diberikan. Sebuah kompiler atau [perangkat keras yang lebih pintar](#/chips/lessons/al-acak) boleh mengubah urutannya, dan itu bisa lebih cepat. ¦ **Where it stops:** this is for the given order. A compiler or [smarter hardware](#/chips/lessons/al-acak) may change that order, and that can be faster.
}
{= **CPI dari ‹list›.** Loop dari program itu berjalan melalui sebuah senarai berantai: ‹lw x2, 4(x1)›, ‹lw x1, 0(x1)›, ‹add x3, x3, x2›, ‹bne x1, x0, walk›. Hitung CPI-nya dengan bypass, tanpa prediksi. ¦ **The CPI of ‹list›.** The loop of that program walks through a linked list: ‹lw x2, 4(x1)›, ‹lw x1, 0(x1)›, ‹add x3, x3, x2›, ‹bne x1, x0, walk›. Work out its CPI with bypass, without prediction.
. **Kedua load** dikeluarkan di periode 0 dan 1. ¦ **The two loads** issue in periods 0 and 1.
. **‹add›** memerlukan ‹x2›: $\max(2,0+3)=3$. **‹bne›** memerlukan ‹x1› yang baru: $\max(4,1+3)=4$. ¦ **‹add›** needs ‹x2›: $\max(2,0+3)=3$. **‹bne›** needs the new ‹x1›: $\max(4,1+3)=4$.
. **Putaran berikutnya.** Percabangannya diambil, jadi satu periode hilang. Putaran itu mulai di 6. $\frac64=1.5$, dan tabel di bab sebelumnya mengatakan 1.495. Bagian program di luar loop ini sedikit lebih cepat. ¦ **The next round.** The branch is taken, so one period is lost. That round starts at 6. $\frac64=1.5$, and the table in the previous chapter says 1.495. The part of the program outside this loop is slightly faster.
}
{= **CPI dari ‹sort›.** Loop di dalamnya: ‹blt›, ‹lw x4›, ‹bge x2, x4›, ‹sw›, ‹addi›, ‹jal›. Hitung CPI-nya tanpa dan dengan prediksi. ¦ **The CPI of ‹sort›.** Its inner loop: ‹blt›, ‹lw x4›, ‹bge x2, x4›, ‹sw›, ‹addi›, ‹jal›. Work out the CPI without and with prediction.
. **Jadwalnya.** ‹blt› di 0 dan ‹lw› di 1. ‹bge› memerlukan ‹x4›, jadi $1+3=4$. Lalu 5, 6, dan 7. ¦ **The schedule.** ‹blt› at 0 and ‹lw› at 1. ‹bge› needs ‹x4›, so $1+3=4$. Then 5, 6 and 7.
. **Tanpa prediksi.** ‹jal› selalu melompat, jadi putaran berikutnya mulai di 9: $\frac96=1.5$. Tabelnya mengatakan 1.500. ¦ **Without prediction.** ‹jal› always jumps, so the next round starts at 9: $\frac96=1.5$. The table says 1.500.
. **Dengan prediksi** ‹jal› tidak memakan waktu tambahan: $\frac86=1.333$. Tabelnya mengatakan 1.338. ¦ **With prediction** ‹jal› costs no extra time: $\frac86=1.333$. The table says 1.338.
}
& ak-tunggu CPI terhadap bagian instruksi yang berupa load, kalau 40% load langsung dipakai instruksi berikutnya. Penggeser: $\lambda$ untuk load. ¦ CPI against the share of loads, if 40% of loads are used by the very next instruction. Slider: $\lambda$ of a load.
# Sebuah scoreboard ¦ A scoreboard
. Di pipeline kita setiap instruksi memakan waktu yang sama. Di prosesor yang lebih besar tidak: sebuah perkalian mungkin memakan 4 periode, sebuah pembagian 30, dan sebuah load yang tidak ada di cache 200. Lalu tidak praktis lagi untuk membandingkan dengan setiap tahap. ¦ In our pipeline every instruction takes the same time. In larger processors that is not so: a multiplication may take 4 periods, a division 30, and a load that is not in the cache 200. Then it is no longer practical to compare with every stage.
: Scoreboard ¦ Scoreboard :: Satu bit untuk setiap register, yang mengatakan “masih ada yang akan menulis ke sini”. ¦ One bit for every register, which says “someone is still going to write here”.
. Dekode menunggu kalau bit dari sebuah register yang dibacanya menyala. Saat ia mengeluarkan sebuah instruksi, ia menyalakan bit dari register tujuannya. Yang menulis mematikannya lagi. Tetapi itu belum cukup. ¦ Decode waits if the bit of a register that it reads is on. When it issues an instruction, it switches on the bit of the destination register. The writer switches it off again. But that is not enough yet.
{! **Tujuannya juga harus diperiksa.** Sebuah scoreboard dengan satu bit per register benar, kalau sebuah instruksi juga menunggu selama bit dari register **tujuannya** masih menyala. ¦ **The destination must be checked too.** A scoreboard with one bit per register is right, if an instruction also waits while the bit of its **destination** register is still on.
. **Asumsi:** register dibaca saat instruksinya dikeluarkan. Yang menulis mematikan bitnya pada saat ia menulis. ¦ **Assumptions:** registers are read when the instruction issues. The writer switches off the bit at the moment it writes.
. **Langkah 1: dengan aturan itu.** Untuk setiap register paling banyak satu penulis sedang berjalan. Jadi kalau bitnya mati, penulisan lebih tua yang terakhir sudah masuk. ¦ **Step 1: with that rule.** For every register at most one writer is under way. So if the bit is off, the last older write has gone in.
. **Langkah 2: tanpa aturan itu.** Misalkan ‹div x1› (30 periode) diikuti oleh ‹add x1› (1 periode). ‹add› selesai lebih dulu, dan mematikan bitnya. Pembaca mengambil nilai yang benar. Tetapi 29 periode kemudian ‹div› menimpa ‹x1› dengan nilai yang lama. Satu bit tidak bisa menghitung dua penulis. $\blacksquare$ ¦ **Step 2: without that rule.** Suppose ‹div x1› (30 periods) is followed by ‹add x1› (1 period). ‹add› finishes first, and switches off the bit. A reader takes the right value. But 29 periods later ‹div› overwrites ‹x1› with the old value. One bit cannot count two writers. $\blacksquare$
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Hazard data ¦ Data hazard | Hasil yang diperlukan belum ditulis ¦ The result needed has not been written yet |
| Bypass | Ambil dari yang termuda di antara yang lebih tua ¦ Take it from the youngest among the older ones |
| $\lambda$ | ALU 1, load 3 ¦ ALU 1, load 3 periods |
| Jadwal ¦ Schedule | $t_i=\max(t_{i-1}+1,\ t_j+\lambda_j)$ |
| Scoreboard | Periksa sumber dan juga tujuannya ¦ Check the sources and the destination too |
# Tantangan ¦ Challenges
{ **Sebuah batas bawah.** Buktikan: di pipeline ini loop dari ‹list› tidak bisa lebih cepat dari 5 periode per simpul. Itu berlaku untuk setiap urutan dari keempat instruksi yang sama, juga kalau semua percabangannya ditebak benar. ¦ **A lower bound.** Prove: on this pipeline the loop of ‹list› cannot be faster than 5 periods per node. This holds for any order of the same four instructions, even if all branches are guessed right.
. **Langkah 1: urutan dari kedua load.** ‹lw x2, 4(x1)› harus datang sebelum ‹lw x1, 0(x1)›, karena yang kedua menghapus alamatnya. Jadi yang kedua dikeluarkan paling sedikit satu periode kemudian. ¦ **Step 1: the order of the two loads.** ‹lw x2, 4(x1)› must come before ‹lw x1, 0(x1)›, because the second destroys the address. So the second issues at least one period later.
. **Langkah 2: percabangannya.** ‹bne› membaca ‹x1› yang baru, jadi 3 periode setelah load yang kedua. Itu paling sedikit 4 periode setelah yang pertama. ¦ **Step 2: the branch.** ‹bne› reads the new ‹x1›, so 3 periods after the second load. That is at least 4 periods after the first.
. **Langkah 3: putaran berikutnya.** ‹bne› adalah yang terakhir di putarannya. Jadi yang berikutnya mulai paling cepat di $+5$. $\blacksquare$ ¦ **Step 3: the next round.** ‹bne› is the last in its round. So the next one starts at $+5$ at the earliest. $\blacksquare$
. **Artinya.** Dengan prediksi tabelnya mengatakan 1.254, atau 5.02 per simpul. Pipeline ini sudah ada di batasnya. Yang harus berubah adalah programnya. ¦ **What it means.** With prediction the table says 1.254, or 5.02 per node. This pipeline is already at its limit. What must change is the program.
}
{ **Harga dari jaringannya.** Sebuah prosesor mengeluarkan $w$ instruksi per periode, masing-masing dengan dua sumber. Hasilnya bisa diambil dari $s$ tahap. Berapa pembanding yang diperlukan, dan berapa masukan dari setiap mux? Bandingkan $w=1$, $s=3$ dengan $w=8$, $s=4$. ¦ **The price of the network.** A processor issues $w$ instructions per period, each with two sources. Results can be taken from $s$ stages. How many comparators are needed, and how many inputs does every mux have? Compare $w=1$, $s=3$ with $w=8$, $s=4$.
. **Langkah 1: rumusnya.** Setiap dari $2w$ sumber dibandingkan dengan $ws$ tujuan: $2sw^2$ pembanding. Setiap mux punya $ws+1$ masukan. ¦ **Step 1: the formula.** Each of the $2w$ sources is compared with $ws$ destinations: $2sw^2$ comparators. Every mux has $ws+1$ inputs.
. **Langkah 2: bilangannya.** Yang pertama punya 6 pembanding dan mux dengan 4 masukan. Yang kedua punya 512 pembanding, dan 16 mux dengan masing-masing 33 masukan. $\blacksquare$ ¦ **Step 2: the numbers.** The first has 6 comparators and muxes with 4 inputs. The second has 512 comparators, and 16 muxes with 33 inputs each. $\blacksquare$
. **Artinya.** Banyaknya tumbuh dengan kuadrat dari $w$, dan kawatnya juga menjadi lebih panjang. Karena itu inti yang lebar dibagi menjadi beberapa kelompok. ¦ **What it means.** The number grows with the square of $w$, and the wires become longer as well. That is why wide cores are divided into several clusters.
}
{ **Sebuah bug yang halus.** Seseorang menulis bypass-nya tanpa memeriksa ‹valid›. Ia hanya membandingkan nomor registernya. Program tanpa percabangan selalu lolos ujinya. Program seperti apa yang menemukan bug ini? ¦ **A subtle bug.** Someone writes the bypass without checking ‹valid›. It only compares the register numbers. Programs without branches always pass the test. What kind of program finds this bug?
. **Langkah 1: apa yang diperlukan.** Sebuah gelembung yang masih berisi nomor register yang cocok. Itu muncul setelah sebuah instruksi dibuang. ¦ **Step 1: what is needed.** A bubble that still contains a matching register number. That appears after an instruction has been dropped.
. **Langkah 2: sebuah contoh.** Sebuah percabangan yang diambil. Tepat di belakangnya di memori ada ‹addi x5, x0, 99›, yang diambil dan lalu dibuang. Di tujuan percabangannya ada sebuah instruksi yang membaca ‹x5›. Ia akan membaca 99. $\blacksquare$ ¦ **Step 2: an example.** A branch that is taken. Right behind it in memory is ‹addi x5, x0, 99›, which is fetched and then dropped. At the target of the branch is an instruction that reads ‹x5›. It will read 99. $\blacksquare$
. **Artinya.** Pembuat program acak kita menemukan ini, karena percabangannya yang pendek melompati instruksi yang menulis ke register yang sama. ¦ **What it means.** Our random generator finds this, because its short branches jump over instructions that write to the same registers.
}
? ‹x5› ditulis oleh instruksi di tahap hitung, dan juga oleh yang di tahap tulis. Nilai mana yang harus dibaca oleh instruksi di dekode? ¦ ‹x5› is written by the instruction in execute, and also by the one in write back. Which value must the instruction in decode read?
+ Yang dari tahap hitung ¦ The one from execute
- Yang dari tahap tulis ¦ The one from write back
- Yang di register file ¦ The one in the register file
- Ia harus menunggu keduanya selesai ¦ It must wait until both have finished
^ Itu yang termuda di antara yang lebih tua. ¦ That is the youngest among the older ones.
? Setelah ‹lw x1› datang dua instruksi yang tidak berhubungan, dan lalu ‹add x2, x1, x1›. Berapa periode ‹add› menunggu kalau $\lambda=3$? ¦ After ‹lw x1› come two unrelated instructions, and then ‹add x2, x1, x1›. How many periods does ‹add› wait if $\lambda=3$?
+ 0
- 1
- 2
- 3
^ Jaraknya sudah 3. ¦ The distance is already 3.
? Kenapa ‹x0› tidak ikut di bypass? ¦ Why is ‹x0› left out of the bypass?
+ Karena penulisan ke ‹x0› hilang, dan nilainya selalu nol ¦ Because writes to ‹x0› vanish, and its value is always zero
- Karena ‹x0› tidak punya nomor ¦ Because ‹x0› has no number
- Karena ‹x0› terlalu lambat ¦ Because ‹x0› is too slow
- Untuk menghemat daya ¦ To save power
^ Tanpa pengecualian itu ‹addi x0, x0, 5› akan meneruskan 5. ¦ Without that exception ‹addi x0, x0, 5› would pass on 5.
? Di periode 0 dikeluarkan ‹lw x1›, lalu ‹add x2, x1, x3›, dan lalu ‹add x4, x2, x2›. Kapan yang terakhir dikeluarkan? ¦ In period 0 ‹lw x1› issues, then ‹add x2, x1, x3›, and then ‹add x4, x2, x2›. When does the last one issue?
+ 4
- 2
- 3
- 6
^ Yang kedua di $0+3=3$, dan yang ketiga di $3+1$. ¦ The second at $0+3=3$, and the third at $3+1$.
? Bug apa yang muncul kalau sebuah scoreboard tidak memeriksa register tujuannya? ¦ Which bug appears if a scoreboard does not check the destination register?
+ Sebuah penulisan yang lama menimpa yang baru ¦ An old write overwrites a newer one
- Sebuah load membaca dari alamat yang salah ¦ A load reads from the wrong address
- Percabangan selalu diambil ¦ Branches are always taken
- Prosesornya macet ¦ The processor gets stuck
^ Itu terjadi dengan dua penulis yang lamanya berbeda. ¦ That happens with two writers that take different times.
? Prosesornya dibuat supaya mengeluarkan dua kali lebih banyak instruksi per periode. Berapa kali lebih banyak pembanding yang diperlukan untuk bypass-nya? ¦ The processor is made to issue twice as many instructions per period. How many times more comparators does its bypass need?
+ Empat kali ¦ Four times
- Dua kali ¦ Twice
- Delapan kali ¦ Eight times
- Sama banyak ¦ The same number
^ Banyaknya $2sw^2$. ¦ Their number is $2sw^2$.
`),

lesson('ak-dalam', 'ak-prosesor', 'Seberapa dalam pipelinenya? ¦ How deep should a pipeline be?', 'Bab ini menjelaskan kenapa lebih banyak tahap tidak selalu lebih cepat, menghitung kedalaman yang terbaik, dan menunjukkan lingkaran di rangkaian yang membatasi clock-nya. ¦ This chapter explains why more stages are not always faster, computes the best depth, and shows the loops in a circuit that limit its clock.', String.raw`
. Sebuah pipeline dengan lebih banyak tahap punya lebih sedikit logika per tahap, jadi clock-nya lebih cepat. Tetapi [setiap percabangan yang salah ditebak](#/chips/lessons/ak-epoch) lalu membuang lebih banyak periode. Mana yang menang? ¦ A pipeline with more stages has less logic per stage, so its clock is faster. But [every wrongly guessed branch](#/chips/lessons/ak-epoch) then throws away more periods. Which one wins?
. Yang ingin kita ketahui bukan frekuensinya, dan juga bukan CPI-nya. Yang penting adalah banyaknya instruksi $N$ yang selesai dalam waktu $t$. Itu hasil bagi dari keduanya, dengan $f$ frekuensinya: ¦ What we want to know is not the frequency, and not the CPI either. What counts is the number of instructions $N$ finished in the time $t$. That is the quotient of the two, with $f$ the frequency:
= \frac Nt=\frac f{\text{CPI}}
# Kedalaman yang terbaik ¦ The best depth
. Kita membuat sebuah model yang sederhana. Ia punya tiga bilangan. ¦ We make a simple model. It has three numbers.
| Simbol ¦ Symbol | Artinya ¦ Meaning |
| $L$ | Waktu untuk semua logika dari satu instruksi ¦ The time of all the logic of one instruction |
| $o$ | Waktu yang ditambahkan oleh satu register dari pipeline-nya ¦ The time added by one pipeline register |
| $\gamma$ | Periode tambahan per instruksi untuk setiap tahap ¦ Extra periods per instruction for every stage |
. Misalnya, kalau 15 % dari instruksinya memicu koreksi, dan setiap koreksi membuang 60 % dari kedalamannya, maka $\gamma=0.15\cdot0.6=0.09$. ¦ For example, if 15 % of the instructions cause a correction, and every correction throws away 60 % of the depth, then $\gamma=0.15\cdot0.6=0.09$.
{! **Kedalaman yang terbaik.** Dengan $n$ tahap waktu per instruksi $\tau(n)=\left(\frac Ln+o\right)(1+\gamma n)$. Itu paling kecil untuk $n^*=\sqrt{\frac L{\gamma o}}$, dan lalu sama dengan $\left(\sqrt o+\sqrt{\gamma L}\right)^2$. ¦ **The best depth.** With $n$ stages the time per instruction is $\tau(n)=\left(\frac Ln+o\right)(1+\gamma n)$. It is smallest for $n^*=\sqrt{\frac L{\gamma o}}$, and then equals $\left(\sqrt o+\sqrt{\gamma L}\right)^2$.
. **Asumsi:** logikanya bisa dipotong rata di mana saja. Banyaknya periode yang hilang per koreksi sebanding dengan kedalamannya. ¦ **Assumptions:** the logic can be cut evenly anywhere. The number of periods lost per correction is proportional to the depth.
. **Langkah 1: kalikan.** $\tau=\frac Ln+\gamma on+o+\gamma L$. Dua suku yang terakhir tidak bergantung pada $n$. ¦ **Step 1: multiply out.** $\tau=\frac Ln+\gamma on+o+\gamma L$. The last two terms do not depend on $n$.
. **Langkah 2: rata-rata aritmetika dan geometri.** Untuk dua bilangan positif $u+v\ge2\sqrt{uv}$, dengan sama dengan hanya kalau $u=v$. Jadi $\frac Ln+\gamma on\ge2\sqrt{\gamma oL}$, dan itu dicapai untuk $\frac Ln=\gamma on$. ¦ **Step 2: arithmetic and geometric mean.** For two positive numbers $u+v\ge2\sqrt{uv}$, with equality only if $u=v$. So $\frac Ln+\gamma on\ge2\sqrt{\gamma oL}$, and this is reached for $\frac Ln=\gamma on$.
. **Langkah 3: jumlahkan.** $o+2\sqrt{\gamma oL}+\gamma L$ adalah kuadrat dari $\sqrt o+\sqrt{\gamma L}$. $\blacksquare$ ¦ **Step 3: add up.** $o+2\sqrt{\gamma oL}+\gamma L$ is the square of $\sqrt o+\sqrt{\gamma L}$. $\blacksquare$
. **Batas berlakunya:** di sekitar $n^*$ kurvanya sangat datar. Dan model ini tidak menghitung dayanya, yang terus naik dengan frekuensi. ¦ **Where it stops:** around $n^*$ the curve is very flat. And this model does not count the power, which keeps growing with the frequency.
}
{= **Sebuah contoh.** $L=2000$ ps, $o=40$ ps, dan $\gamma=0.09$. Berapa kedalaman yang terbaik? Berapa ruginya kalau kita memakai kira-kira separuhnya, 12 tahap? ¦ **An example.** $L=2000$ ps, $o=40$ ps, and $\gamma=0.09$. What is the best depth? How much do we lose if we use about half of it, 12 stages?
. **Yang terbaik.** $n^*=\sqrt{\frac{2000}{0.09\cdot40}}=23.6$, dan $\tau=\left(\sqrt{40}+\sqrt{180}\right)^2=389.7$ ps. Periodenya $\frac{2000}{23.6}+40=125$ ps, atau 8 GHz. ¦ **The best.** $n^*=\sqrt{\frac{2000}{0.09\cdot40}}=23.6$, and $\tau=\left(\sqrt{40}+\sqrt{180}\right)^2=389.7$ ps. The period is $\frac{2000}{23.6}+40=125$ ps, or 8 GHz.
. **Dengan 12 tahap.** $(166.7+40)(1+1.08)=429.9$ ps. Itu hanya 10 % lebih lambat, dengan sebuah clock 4.8 GHz. ¦ **With 12 stages.** $(166.7+40)(1+1.08)=429.9$ ps. That is only 10 % slower, with a clock of 4.8 GHz.
. **Artinya.** Untuk 10 % itu kita menghemat hampir separuh dari frekuensinya. Karena itu pipeline dengan 31 tahap dari masa Pentium 4 ditinggalkan. ¦ **What it means.** For that 10 % we save almost half of the frequency. That is why the 31-stage pipelines of the Pentium 4 era were abandoned.
}
& ak-dalam Waktu per instruksi terhadap kedalaman, $L=2000$ ps, $o=40$ ps. Penggeser: $\gamma$ dalam persen. Prediktor yang lebih baik menggeser titik terbaiknya ke kanan. ¦ Time per instruction against depth, $L=2000$ ps, $o=40$ ps. Slider: $\gamma$ in percent. A better predictor moves the best point to the right.
# Lingkaran yang tidak bisa dipotong ¦ Loops that cannot be cut
. Model itu menganggap bahwa logikanya bisa dipotong di mana saja. Ada tempat di mana itu tidak benar. Hasil dari ALU dibawa oleh [bypass](#/chips/lessons/ak-bypass) kembali ke masukan dari ALU. Itu sebuah lingkaran, dan ia hanya punya satu register. ¦ That model assumes that the logic can be cut anywhere. There are places where this is not true. The result of the ALU is carried by the [bypass](#/chips/lessons/ak-bypass) back to the input of the ALU. That is a loop, and it has only one register.
{! **Batas dari sebuah lingkaran.** Sebuah lingkaran di rangkaian punya tunda total $D$ dan $R$ register. Maka periodenya $T\ge\frac DR$. Memindahkan register-registernya tidak mengubah batas ini. ¦ **The limit of a loop.** A loop in a circuit has a total delay $D$ and $R$ registers. Then the period satisfies $T\ge\frac DR$. Moving the registers does not change this limit.
. **Asumsi:** tunda dari registernya sendiri sudah dihitung di $D$. ¦ **Assumption:** the delay of the registers themselves is counted in $D$.
. **Langkah 1: potong.** $R$ register membagi lingkarannya menjadi $R$ potongan. Setiap potongan harus selesai dalam satu periode. Jadi $D\le RT$. ¦ **Step 1: cut.** $R$ registers divide the loop into $R$ pieces. Every piece must finish within one period. So $D\le RT$.
. **Langkah 2: pindahkan sebuah register.** Memindahkannya melewati sebuah gerbang mengambil satu dari setiap masukannya dan menaruh satu di keluarannya. Lingkaran yang melewati gerbang itu memakai satu masukan dan satu keluaran. Jadi $R$-nya tetap sama. $\blacksquare$ ¦ **Step 2: move a register.** Moving it across a gate takes one away from each of its inputs and puts one at its output. A loop through that gate uses one input and one output. So its $R$ stays the same. $\blacksquare$
}
. Sebuah prosesor punya beberapa lingkaran seperti itu: ¦ A processor has several such loops:
* PC, tebakan, dan kembali ke PC. ¦ The PC, the guess, and back to the PC.
* ALU, bypass, dan kembali ke ALU. ¦ The ALU, the bypass, and back to the ALU.
* Percabangan, koreksi, dan kembali ke tahap ambil. ¦ A branch, its correction, and back to fetch.
. Kita bisa **menambah** sebuah register di sebuah lingkaran. Tetapi itu mengubah artinya: hasilnya datang satu periode lebih lambat, dan CPI-nya yang membayar. ¦ We can **add** a register to a loop. But this changes its meaning: the result comes one period later, and the CPI pays for it.
. Tabel berikut menunjukkan ukuran dan clock dari beberapa versi di sebuah FPGA. ¦ The next table shows the size and the clock of several versions on an FPGA.
> pipe_fpga
. Baris yang pertama mengejutkan. Prosesor satu periode lebih cepat dari pipeline yang biasa. Sebagian penyebabnya adalah memorinya di sini hanya 64 kata, dan menjawab tanpa clock. Tetapi sisanya nyata. Di ‹pipeline› jalur yang terlama adalah lingkaran dari koreksinya: hitung, bandingkan, pilih alamatnya, dan baca memori. Semuanya terjadi dalam **satu** periode. ¦ The first line is a surprise. The one-period processor is faster than the plain pipeline. Part of the reason is that its memories here have only 64 words, and answer without a clock. But the rest is real. In ‹pipeline› the longest path is the loop of the correction: compute, compare, choose the address, and read the memory. All of this happens in **one** period.
. Di dua baris yang terakhir (‹repair late›) sebuah register memotong lingkaran itu. Jalur yang terlama lalu berpindah ke lingkaran yang berikutnya: ALU, bypass, dan kembali ke ALU. ¦ In the last two lines (‹repair late›) a register cuts that loop. The longest path then moves to the next loop: the ALU, the bypass, and back to the ALU.
. Setiap baris datang dari hanya satu penempatan. Jadi perbedaan sebesar beberapa persen tidak berarti apa-apa. ¦ Every line comes from only one placement. So a difference of a few percent means nothing.
{= **Koreksi langsung, atau lewat sebuah register?** Bandingkan keduanya untuk ‹crc› dan ‹sort›, dengan prediksi. Pakai [tabel dari CPI](#/chips/lessons/ak-epoch). ¦ **Correct at once, or through a register?** Compare the two for ‹crc› and ‹sort›, with prediction. Use the [table of CPIs](#/chips/lessons/ak-epoch).
. **Langsung.** $\frac{38.45}{1.107}=34.7$ untuk ‹crc› dan $\frac{38.45}{1.338}=28.7$ juta instruksi per detik untuk ‹sort›. ¦ **At once.** $\frac{38.45}{1.107}=34.7$ for ‹crc› and $\frac{38.45}{1.338}=28.7$ million instructions per second for ‹sort›.
. **Lewat sebuah register.** $\frac{46.90}{1.204}=39.0$ dan $\frac{46.90}{1.350}=34.7$. Jadi 12 % dan 21 % lebih cepat, untuk satu register. ¦ **Through a register.** $\frac{46.90}{1.204}=39.0$ and $\frac{46.90}{1.350}=34.7$. So 12 % and 21 % faster, for one register.
. **Dan prosesor satu periode?** Ia punya CPI 1, jadi 43.9. Di FPGA yang kecil ini pipeline-nya **kalah**, selama programnya muat di 64 kata. Pipeline menang kalau memorinya memerlukan clock, atau kalau ALU hanya bagian kecil dari periodenya. Jadi selalu ukur. ¦ **And the one-period processor?** It has a CPI of 1, so 43.9. On this small FPGA the pipeline **loses**, as long as the program fits in 64 words. Pipelines win if the memory needs a clock, or if the ALU is only a small part of the period. So always measure.
}
! Versi yang pertama lebih lambat lagi. Di sana sinyal “instruksi ini ilegal” ikut menentukan apakah dekode harus menunggu. Itu tidak perlu: siapa pun yang membaca hasil dari instruksi yang ilegal juga akan dibuang. Menghapus sinyal itu dari jalurnya gratis. **Cari di jalur yang terlama sesuatu yang tidak perlu diketahui sekarang.** ¦ The first version was slower still. There the signal “this instruction is illegal” helped to decide whether decode must wait. That is not needed: whoever reads the result of an illegal instruction will be dropped as well. Removing that signal from the path was free. **Look on the longest path for something that need not be known now.**
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumusnya ¦ Its formula |
| Waktu per instruksi ¦ Time per instruction | $\left(\frac Ln+o\right)(1+\gamma n)$ |
| Kedalaman yang terbaik ¦ Best depth | $n^*=\sqrt{\frac L{\gamma o}}$ |
| Batas dari sebuah lingkaran ¦ Limit of a loop | $T\ge\frac DR$ |
# Tantangan ¦ Challenges
{ **Dengan daya.** Sekarang kita ingin memaksimalkan $\frac{\text{kinerja}^3}{\text{daya}}$. Dayanya sebanding dengan $n^{1.1}\cdot f$, karena ada lebih banyak register dan clock yang lebih cepat. Tulis syarat untuk $n$ yang terbaik, dan selesaikan untuk $L=2000$, $o=40$, dan $\gamma=0.09$. ¦ **With power.** Now we want to maximise $\frac{\text{performance}^3}{\text{power}}$. The power is proportional to $n^{1.1}\cdot f$, because there are more registers and a faster clock. Write the condition for the best $n$, and solve it for $L=2000$, $o=40$ and $\gamma=0.09$.
. **Langkah 1: apa yang diminimumkan.** Kinerja adalah $\frac1\tau$, dan $f=\frac1T$ dengan $T=\frac Ln+o$. Jadi kita meminimumkan $3\ln\tau+1.1\ln n-\ln T$. Dengan $\tau=T(1+\gamma n)$ itu $2\ln T+3\ln(1+\gamma n)+1.1\ln n$. ¦ **Step 1: what to minimise.** Performance is $\frac1\tau$, and $f=\frac1T$ with $T=\frac Ln+o$. So we minimise $3\ln\tau+1.1\ln n-\ln T$. With $\tau=T(1+\gamma n)$ that is $2\ln T+3\ln(1+\gamma n)+1.1\ln n$.
. **Langkah 2: turunannya, dikali $n$.** ¦ **Step 2: its derivative, times $n$.**
= -\frac{2L}{L+on}+\frac{3\gamma n}{1+\gamma n}+1.1=0
. **Langkah 3: coba.** Untuk $n=5$: $-1.818+0.931+1.1=0.21$. Untuk $n=3$: $-1.887+0.638+1.1=-0.15$. Akarnya kira-kira 3.8. $\blacksquare$ ¦ **Step 3: try.** For $n=5$: $-1.818+0.931+1.1=0.21$. For $n=3$: $-1.887+0.638+1.1=-0.15$. The root is about 3.8. $\blacksquare$
. **Artinya.** Dari 24 tahap turun ke 4. Ukuran yang kamu pilih menentukan jawabannya. Itu perbedaan di antara inti untuk sebuah ponsel dan untuk sebuah server. ¦ **What it means.** From 24 stages down to 4. The measure that you choose decides the answer. That is the difference between a core for a phone and one for a server.
}
{ **Tahap yang tidak rata.** Ada lima blok yang berturut-turut dengan tunda 200, 350, 150, 400, dan 300 ps. Mereka tidak bisa dipotong. $o=50$ ps. Berapa periode yang terbaik untuk 2, 3, dan 4 tahap? ¦ **Uneven stages.** There are five successive blocks with delays of 200, 350, 150, 400 and 300 ps. They cannot be cut. $o=50$ ps. What is the best period for 2, 3 and 4 stages?
. **Dua tahap.** Jumlahnya 1400. $\{200,350,150\}$ dan $\{400,300\}$ keduanya 700, jadi 750 ps. ¦ **Two stages.** They total 1400. $\{200,350,150\}$ and $\{400,300\}$ are both 700, so 750 ps.
. **Tiga tahap.** $\{200,350\},\{150,400\},\{300\}$ memberi $550+50=600$ ps. Lebih baik tidak bisa: di bawah 550 blok 200 dan 350 harus terpisah, dan juga 150 dan 400. Itu sudah memberi empat tahap. ¦ **Three stages.** $\{200,350\},\{150,400\},\{300\}$ gives $550+50=600$ ps. Better is impossible: below 550 the blocks 200 and 350 must be separated, and also 150 and 400. That already gives four stages.
. **Empat tahap.** $\{200\},\{350,150\},\{400\},\{300\}$ memberi $500+50=550$ ps. $\blacksquare$ ¦ **Four stages.** $\{200\},\{350,150\},\{400\},\{300\}$ gives $500+50=550$ ps. $\blacksquare$
}
{ **ALU dengan dua tahap.** ALU-nya membatasi periodenya di 500 ps. Kalau ia dibelah menjadi dua tahap, periodenya menjadi 320 ps, tetapi hasilnya datang satu periode lebih lambat. CPI-nya sekarang 1.3, dan 35 % dari instruksinya memakai hasil dari yang tepat sebelumnya. Apakah itu layak? Di bagian berapa keuntungannya habis? ¦ **An ALU of two stages.** The ALU limits the period to 500 ps. If it is split into two stages, the period becomes 320 ps, but its results come one period later. The CPI is now 1.3, and 35 % of the instructions use the result of the one right before. Is it worth it? At what share does the gain vanish?
. **Langkah 1: bandingkan.** CPI yang baru $1.3+0.35=1.65$. Jadi $\frac{1.3\cdot500}{1.65\cdot320}=1.23$ kali lebih cepat. Itu layak. ¦ **Step 1: compare.** The new CPI is $1.3+0.35=1.65$. So $\frac{1.3\cdot500}{1.65\cdot320}=1.23$ times faster. It is worth it.
. **Langkah 2: titik impasnya.** $(1.3+x)\cdot320=650$ memberi $x=73$ %. $\blacksquare$ ¦ **Step 2: the break-even point.** $(1.3+x)\cdot320=650$ gives $x=73$ %. $\blacksquare$
. **Sebuah trik.** Pentium 4 membelah ALU-nya per 16 bit. Separuh yang rendah sudah siap setelah setengah periode. Jadi penjumlahan yang berturut-turut tidak pernah menunggu. ¦ **A trick.** The Pentium 4 split its ALU by 16 bits. The low half was ready after half a period. So additions one after another never waited.
}
? Prosesor A punya 3 GHz dan CPI 1.5. Prosesor B punya 2 GHz dan CPI 0.8. ISA-nya sama. Yang mana yang lebih cepat? ¦ Processor A has 3 GHz and a CPI of 1.5. Processor B has 2 GHz and a CPI of 0.8. Their ISA is the same. Which one is faster?
+ B, sebesar 25 % ¦ B, by 25 %
- A, sebesar 50 % ¦ A, by 50 %
- Keduanya sama cepat ¦ They are equally fast
- A, sebesar 25 % ¦ A, by 25 %
^ A mengerjakan 2 instruksi per ns, dan B 2.5. ¦ A does 2 instructions per ns, and B 2.5.
? Sebuah prediktor yang baru membuat $\gamma$ empat kali lebih kecil. Apa yang terjadi dengan kedalaman yang terbaik? ¦ A new predictor makes $\gamma$ four times smaller. What happens to the best depth?
+ Ia menjadi dua kali lebih dalam ¦ It becomes twice as deep
- Ia menjadi empat kali lebih dalam ¦ It becomes four times as deep
- Ia menjadi separuhnya ¦ It becomes half
- Ia tidak berubah ¦ It does not change
^ $n^*$ sebanding dengan $\frac1{\sqrt\gamma}$. ¦ $n^*$ is proportional to $\frac1{\sqrt\gamma}$.
? Sebuah lingkaran punya tunda 900 ps dan 2 register. Berapa periode yang paling pendek? ¦ A loop has a delay of 900 ps and 2 registers. What is the shortest period?
+ 450 ps
- 900 ps
- 300 ps
- 1800 ps
^ $\frac DR=\frac{900}2$. ¦ $\frac DR=\frac{900}2=450$.
? Kenapa menambah sebuah register di lingkaran dari ALU dan bypass tidak gratis? ¦ Why is adding a register to the loop of ALU and bypass not free?
+ Karena instruksi yang memerlukan hasilnya harus menunggu satu periode lagi ¦ Because instructions that need the result must wait one more period
- Karena periodenya menjadi lebih panjang ¦ Because the period becomes longer
- Karena ALU-nya lalu salah menghitung ¦ Because the ALU then computes wrongly
- Karena tidak ada tempat untuk registernya ¦ Because there is no room for the register
^ CPI-nya naik, dan itu harus dibandingkan dengan periode yang lebih pendek. ¦ The CPI rises, and that must be weighed against the shorter period.
? Dua besaran mana yang sama besar di $n^*$? ¦ Which two quantities are equal at $n^*$?
+ $\frac Ln$ dan $\gamma on$ ¦ $\frac Ln$ and $\gamma on$
- $\frac Ln$ dan $o$ ¦ $\frac Ln$ and $o$
- $L$ dan $\gamma$ ¦ $L$ and $\gamma$
- $n$ dan CPI-nya ¦ $n$ and the CPI
^ Itu kasus di mana kedua rata-ratanya sama. ¦ That is the case in which the two means are equal.
? Dengan $n=12$ kinerjanya hanya 10 % di bawah yang terbaik di $n=24$. Kenapa orang lalu memilih 12? ¦ With $n=12$ the performance is only 10 % below the best at $n=24$. Why do people then choose 12?
+ Karena clock-nya jauh lebih lambat, jadi ia memakai lebih sedikit daya ¦ Because its clock is much slower, so it uses less power
- Karena CPI-nya lebih besar ¦ Because its CPI is larger
- Karena $n=24$ tidak bisa dibuat ¦ Because $n=24$ cannot be built
- Karena programnya menjadi lebih pendek ¦ Because programs become shorter
^ Dayanya naik dengan frekuensi dan dengan banyaknya register. ¦ The power grows with the frequency and with the number of registers.
`),

lesson('ak-tebak', 'ak-prosesor', 'Menebak cabang ¦ Guessing branches', 'Bab ini menjelaskan cara sebuah prosesor menebak percabangan dengan dua bit per cabang, menghitung seberapa sering ia benar, dan menunjukkan kenapa sejarah dari cabangnya menolong. ¦ This chapter explains how a processor guesses branches with two bits each, computes how often it is right, and shows why the history of a branch helps.', String.raw`
. Kira-kira setiap instruksi yang kelima atau keenam adalah sebuah percabangan. [Setiap tebakan yang salah](#/chips/lessons/ak-epoch) membuang beberapa periode, dan di pipeline yang dalam belasan. Prosesor yang modern menebak semua percabangan, dan benar di lebih dari 95 % kasus. ¦ About every fifth or sixth instruction is a branch. [Every wrong guess](#/chips/lessons/ak-epoch) throws away some periods, and in deep pipelines more than ten. Modern processors guess all branches, and are right in more than 95 % of the cases.
. Bagaimana itu mungkin, tanpa mengetahui datanya? Dan kapan itu tidak mungkin? ¦ How is that possible, without knowing the data? And when is it impossible?
: Diambil ¦ Taken :: Sebuah percabangan diambil kalau ia melompat ke tujuannya, dan tidak diambil kalau programnya berjalan terus ke instruksi berikutnya. ¦ A branch is taken if it jumps to its target, and not taken if the program goes on to the next instruction.
: Akurasi ¦ Accuracy :: Bagian dari percabangan yang ditebak benar. ¦ The share of branches that are guessed right.
# Ke mana, dan apakah? ¦ Where to, and whether?
. Tahap ambil hanya mengetahui PC-nya. Ia bahkan belum mengetahui bahwa instruksi di sana sebuah percabangan, karena instruksinya masih dibaca. Jadi ia memerlukan sebuah tabel yang dicari dengan PC itu. ¦ The fetch stage knows only the PC. It does not even know yet that the instruction there is a branch, because the instruction is still being read. So it needs a table that is looked up with that PC.
: Target buffer ¦ Target buffer :: Sebuah tabel yang mengingat, untuk setiap percabangan, ke mana ia pergi terakhir kali. ¦ A table that remembers, for every branch, where it went last time.
: Penghitung dua bit ¦ Two-bit counter :: Sebuah bilangan dari 0 sampai 3 di sebelahnya. Ia naik satu kalau cabangnya diambil, dan turun satu kalau tidak. Ia berhenti di 0 dan di 3. Tebakannya “diambil” kalau isinya 2 atau 3. ¦ A number from 0 to 3 beside it. It goes up by one if the branch is taken, and down by one if not. It stops at 0 and at 3. The guess is “taken” if it holds 2 or 3.
. ‹pipe.sv› punya 64 baris seperti itu. Seberapa baik sebuah penghitung seperti itu? Kita mulai dengan kasus yang paling sulit: sebuah cabang yang acak. ¦ ‹pipe.sv› has 64 such rows. How good is such a counter? We start with the hardest case: a random branch.
{! **Akurasi untuk cabang yang acak.** Sebuah cabang diambil dengan peluang $p$, saling bebas. Tulis $q=1-p$. Penghitung dengan satu bit benar dengan peluang $p^2+q^2$. Yang dengan dua bit benar dengan peluang $\frac{p^3+q^3}{p^2+q^2}$. Keduanya tidak pernah lebih baik dari $\max(p,q)$. ¦ **Accuracy for random branches.** A branch is taken with probability $p$, independently. Write $q=1-p$. A one-bit counter is right with probability $p^2+q^2$. A two-bit counter is right with probability $\frac{p^3+q^3}{p^2+q^2}$. Neither is ever better than $\max(p,q)$.
. **Asumsi:** $0<p<1$, dan prediktornya sudah lama berjalan. Jadi isi dari penghitungnya tersebar menurut distribusi yang tetap. ¦ **Assumptions:** $0<p<1$, and the predictor has been running for long. So the contents of its counter follow the steady distribution.
. **Langkah 1: satu bit.** Tebakannya adalah hasil yang terakhir. Ia benar kalau dua hasil yang berturut-turut sama: $p^2+q^2$. ¦ **Step 1: one bit.** The guess is the last outcome. It is right if two successive outcomes are equal: $p^2+q^2$.
. **Langkah 2: dua bit.** Isi dari penghitungnya adalah sebuah [rantai Markov](#/math/lessons/pr-markov) dengan empat keadaan di sebuah garis. Tulis $\pi_i$ peluang bahwa isinya $i$. Dalam jangka panjang sama banyak yang naik dan yang turun di antara dua tetangga: $\pi_ip=\pi_{i+1}q$. Jadi $\pi_i$ sebanding dengan $r^i$, dengan $r=\frac pq$. ¦ **Step 2: two bits.** The contents of the counter are a [Markov chain](#/math/lessons/pr-markov) with four states on a line. Write $\pi_i$ for the probability that it holds $i$. In the long run as many go up as down between two neighbours: $\pi_ip=\pi_{i+1}q$. So $\pi_i$ is proportional to $r^i$, with $r=\frac pq$.
. **Langkah 3: peluang untuk menebak “diambil”.** ¦ **Step 3: the probability of guessing “taken”.**
= \pi_2+\pi_3=\frac{r^2+r^3}{1+r+r^2+r^3}=\frac{r^2(1+r)}{(1+r)(1+r^2)}=\frac{p^2}{p^2+q^2}
. **Langkah 4: kapan ia benar.** Ia menebak “diambil” dan itu terjadi, atau sebaliknya: $p\cdot\frac{p^2}{p^2+q^2}+q\cdot\frac{q^2}{p^2+q^2}$. ¦ **Step 4: when it is right.** It guesses “taken” and that happens, or the reverse: $p\cdot\frac{p^2}{p^2+q^2}+q\cdot\frac{q^2}{p^2+q^2}$.
. **Langkah 5: batasnya.** Sebuah tebakan yang tidak mengetahui hasil berikutnya memilih “diambil” dengan suatu peluang $x$. Ia benar dengan peluang $xp+(1-x)q\le\max(p,q)$. $\blacksquare$ ¦ **Step 5: the limit.** A guess that does not know the next outcome chooses “taken” with some probability $x$. It is right with probability $xp+(1-x)q\le\max(p,q)$. $\blacksquare$
. **Batas berlakunya:** cabang yang sebenarnya tidak acak. Semua prediktor yang bagus hidup dari itu. ¦ **Where it stops:** real branches are not random. All good predictors live on that.
}
& ak-tebak Akurasi terhadap peluang diambil. Penggeser: bit per penghitung. Garis putus-putus: tebakan tetap yang terbaik. ¦ Accuracy against the chance of being taken. Slider: bits per counter. Dashed: the best fixed guess.
{= **Sebuah cabang yang diambil 90 % dari waktu.** Bandingkan satu bit, dua bit, dan selalu menebak “diambil”. ¦ **A branch taken 90 % of the time.** Compare one bit, two bits, and always guessing “taken”.
. **Satu bit.** $0.81+0.01=0.82$. ¦ **One bit.** $0.81+0.01=0.82$.
. **Dua bit.** $\frac{0.729+0.001}{0.82}=0.890$. ¦ **Two bits.** $\frac{0.729+0.001}{0.82}=0.890$.
. **Selalu “diambil”.** 0.900. ¦ **Always “taken”.** 0.900.
. **Artinya.** Satu bit membuat hampir dua kali lebih banyak kesalahan. Bit yang kedua membuat penghitungnya tahan terhadap satu kejutan. ¦ **What it means.** One bit makes almost twice as many mistakes. The second bit makes the counter immune to a single surprise.
}
# Loop dan sejarah ¦ Loops and history
. Cabang yang paling umum bukan acak. Ia ada di akhir dari sebuah loop: diambil berkali-kali untuk kembali ke atas, dan sekali tidak diambil di akhirnya. ¦ The most common branch is not random. It sits at the end of a loop: taken many times to go back up, and once not taken at its end.
: Sejarah ¦ History :: Hasil dari $h$ percabangan yang terakhir, sebagai sebuah kata dengan $h$ bit. Prediktornya punya satu penghitung untuk setiap kata seperti itu. **Sejarah sendiri** hanya melihat cabang yang sama. **Sejarah global** melihat semua cabang. ¦ The outcomes of the last $h$ branches, as a word of $h$ bits. The predictor has one counter for every such word. **Own history** looks only at the same branch. **Global history** looks at all branches.
{! **Percabangan dari sebuah loop.** Sebuah cabang diambil $n-1$ kali, dan lalu sekali tidak. Itu terus berulang, dan $n\ge3$. Per putaran penuh satu bit salah 2 kali, dan dua bit salah 1 kali. Dengan sejarah sendiri sepanjang $h\ge n-1$ prediktornya akhirnya tidak pernah salah. ¦ **The branch of a loop.** A branch is taken $n-1$ times, and then once not. This repeats again and again, and $n\ge3$. Per full run one bit is wrong 2 times, and two bits 1 time. With own history of length $h\ge n-1$ the predictor is in the end never wrong.
. **Asumsi:** panjang dari loop-nya selalu sama. Tidak ada cabang lain yang memakai penghitung yang sama. ¦ **Assumptions:** the length of the loop is always the same. No other branch uses the same counters.
. **Langkah 1: satu bit.** Ia salah saat loop-nya berakhir. Ia salah lagi di putaran yang pertama dari loop berikutnya, karena ia mengingat “tidak”. ¦ **Step 1: one bit.** It is wrong when the loop ends. It is wrong again in the first round of the next loop, because it remembers “not taken”.
. **Langkah 2: dua bit.** Di akhir loop-nya isinya 3. Ia salah, dan turun ke 2. Putaran berikutnya ia tetap menebak “diambil”, dan itu benar. Isinya kembali ke 3. ¦ **Step 2: two bits.** At the end of the loop it holds 3. It is wrong, and goes down to 2. In the next round it still guesses “taken”, and that is right. It returns to 3.
. **Langkah 3: sejarah.** Kalau ada sebuah “tidak” di antara $h$ hasil yang terakhir, jaraknya memberitahu tempat kita di loop-nya. Kalau semuanya “diambil”, jaraknya paling sedikit $n-1$, dan itu hanya satu tempat: tepat sebelum akhirnya. Jadi setiap kata sejarah selalu diikuti oleh hasil yang sama, dan penghitungnya segera mempelajarinya. $\blacksquare$ ¦ **Step 3: history.** If there is a “not taken” among the last $h$ outcomes, its distance tells our place in the loop. If all are “taken”, the distance is at least $n-1$, and that is only one place: right before the end. So every history word is always followed by the same outcome, and its counter soon learns it. $\blacksquare$
}
. Program berikut mengukur lima prediktor. Kolom yang terakhir adalah sebuah loop dengan 4 putaran. ¦ The next program measures five predictors. The last column is a loop of 4 rounds.
$ arch/predict.py
> predict
{= **Jelaskan tiga angka itu.** Dengan dua bit ‹crc› 73.4 % dan ‹fib› 50.0 %. Dengan sejarah ‹fib› menjadi 90.9 %. ¦ **Explain three of those numbers.** With two bits ‹crc› has 73.4 % and ‹fib› 50.0 %. With history ‹fib› becomes 90.9 %.
. **‹crc›** punya dua cabang di loop dalamnya. Yang pertama mengikuti sebuah bit dari checksum-nya, dan itu praktis acak: 50 %. Yang kedua menutup sebuah loop dengan 32 putaran: $\frac{31}{32}=96.9$ %. Rata-ratanya 73.4 %. Tidak ada sejarah yang bisa menolong yang acak. ¦ **‹crc›** has two branches in its inner loop. The first follows a bit of the checksum, and that is practically random: 50 %. The second closes a loop of 32 rounds: $\frac{31}{32}=96.9$ %. Their mean is 73.4 %. No history can help with the random one.
. **‹fib› dengan dua bit** hanya punya satu cabang: “apakah $n<2$?”. Di pohon dari rekursinya daun dan simpul yang lain hampir bergantian. Penghitungnya terus berada di tengah, dan sering salah. ¦ **‹fib› with two bits** has only one branch: “is $n<2$?”. In the tree of its recursion leaves and other nodes almost take turns. The counter hovers in the middle, and is often wrong.
. **‹fib› dengan sejarah.** Delapan hasil yang terakhir memberitahu tempat kita di pohon itu. Yang masih salah adalah tempat yang ditentukan oleh sesuatu yang lebih lama. ¦ **‹fib› with history.** The last eight outcomes tell our place in that tree. What is still wrong are places decided by something older.
}
# Ukuran yang jujur ¦ An honest measure
. Akurasi bisa menipu. Dari 95 % ke 97.5 % terdengar seperti sedikit. Tetapi kesalahannya turun dari 5 % ke 2.5 %, jadi separuh dari semua periode yang hilang ikut hilang. ¦ Accuracy can mislead. From 95 % to 97.5 % sounds like little. But the mistakes fall from 5 % to 2.5 %, so half of all lost periods disappear.
: MPKI ¦ MPKI :: Banyaknya kesalahan per seribu instruksi: $1000\cdot b\,(1-A)$, dengan $b$ bagian dari percabangan dan $A$ akurasinya. ¦ The number of mistakes per thousand instructions: $1000\cdot b\,(1-A)$, with $b$ the share of branches and $A$ the accuracy.
# Ringkasan ¦ Summary
| Prediktor ¦ Predictor | Cabang acak ¦ Random branch | Loop dengan $n$ putaran ¦ Loop of $n$ rounds |
| Satu bit ¦ One bit | $p^2+q^2$ | 2 kesalahan ¦ 2 mistakes |
| Dua bit ¦ Two bits | $\frac{p^3+q^3}{p^2+q^2}$ | 1 kesalahan ¦ 1 mistake |
| Sejarah ¦ History | Paling baik $\max(p,q)$ ¦ At best $\max(p,q)$ | 0, kalau $h\ge n-1$ ¦ 0, if $h\ge n-1$ |
# Tantangan ¦ Challenges
{ **Lawan yang terburuk.** Buktikan bahwa untuk **setiap** prediktor yang deterministik ada sebuah deret dari hasil yang membuatnya selalu salah. Apa artinya untuk uji kecepatan? Apa artinya untuk keamanan? ¦ **The worst opponent.** Prove that for **every** deterministic predictor there is a sequence of outcomes that makes it always wrong. What does that mean for benchmarks? What does it mean for security?
. **Langkah 1: buat deretnya satu per satu.** Jalankan prediktornya untuk hasil-hasil yang sudah ada. Lihat tebakannya untuk yang berikutnya, dan pilih kebalikannya. $\blacksquare$ ¦ **Step 1: build the sequence one by one.** Run the predictor on the outcomes so far. Look at its guess for the next one, and choose the opposite. $\blacksquare$
. **Langkah 2: uji kecepatan.** Sebuah akurasi selalu tentang program tertentu, dan tidak pernah tentang prediktornya sendiri. ¦ **Step 2: benchmarks.** An accuracy is always about certain programs, and never about the predictor alone.
. **Langkah 3: keamanan.** Seorang penyerang yang mengenal prediktornya bisa memaksa sebuah tebakan yang salah di tempat yang dipilihnya. Itu langkah yang pertama dari serangan Spectre. ¦ **Step 3: security.** An attacker who knows the predictor can force a wrong guess at a place of their choice. That is the first step of the Spectre attacks.
}
{ **Tumpukan alamat kembali.** ‹fib› memanggil dirinya sendiri dari dua tempat, dan kembali dengan satu ‹jalr›. Target buffer-nya mengingat tujuan yang terakhir. Kenapa ia sering salah? Rancang sebuah tumpukan untuk alamat kembalinya. Kapan sebuah tumpukan dengan 8 tempat gagal? ¦ **A stack of return addresses.** ‹fib› calls itself from two places, and returns with one ‹jalr›. The target buffer remembers the last target. Why is it often wrong? Design a stack for the return addresses. When does a stack of 8 places fail?
. **Langkah 1: kenapa.** Fungsi yang sama kembali ke tempat yang berbeda setiap kali. “Yang terakhir” hanya benar kalau ia dipanggil dari tempat yang sama dua kali berturut-turut. ¦ **Step 1: why.** The same function returns to a different place each time. “The last one” is right only if it is called from the same place twice in a row.
. **Langkah 2: tumpukannya.** Setiap panggilan (‹jal x1›) menaruh $pc+4$ di atas. Setiap kembali (‹jalr x0, 0(x1)›) mengambil yang teratas sebagai tebakannya. Panggilan selalu bersarang, jadi yang teratas selalu benar. ¦ **Step 2: the stack.** Every call (‹jal x1›) puts $pc+4$ on top. Every return (‹jalr x0, 0(x1)›) takes the top as its guess. Calls are always nested, so the top is always right.
. **Langkah 3: kapan ia gagal.** Kalau panggilannya bersarang lebih dalam dari 8, yang tertua tertimpa. Di ‹fib(15)› kebanyakan panggilan ada di dekat daunnya, jadi 8 hampir selalu cukup. Setelah sebuah tebakan yang salah tumpukannya juga harus diperbaiki. $\blacksquare$ ¦ **Step 3: when it fails.** If the calls are nested deeper than 8, the oldest are overwritten. In ‹fib(15)› most calls are near the leaves, so 8 is almost always enough. After a wrong guess the stack must also be repaired. $\blacksquare$
}
{ **Berbagi penghitung.** Sebuah tabel dengan 1024 penghitung tidak memeriksa cabang mana yang memakainya. 300 cabang tersebar acak di sana. Berapa di antaranya yang punya sebuah penghitung sendiri? Kapan berbagi tidak merugikan? ¦ **Sharing counters.** A table of 1024 counters does not check which branch uses them. 300 branches are spread over it at random. How many of them have a counter of their own? When does sharing do no harm?
. **Langkah 1: peluangnya.** Untuk satu cabang tidak satu pun dari 299 yang lain boleh memilih tempat yang sama: $\left(1-\frac1{1024}\right)^{299}=0.747$. Jadi kira-kira 224 cabang. ¦ **Step 1: the probability.** For one branch none of the 299 others may choose the same place: $\left(1-\frac1{1024}\right)^{299}=0.747$. So about 224 branches.
. **Langkah 2: kapan tidak merugikan.** Kalau keduanya biasanya pergi ke arah yang sama. $\blacksquare$ ¦ **Step 2: when it does no harm.** If both usually go the same way. $\blacksquare$
. **Sebuah trik.** Simpan “sama dengan arah yang biasa”, dan bukan “diambil”. Kebanyakan cabang mengikuti arahnya yang biasa. Jadi hampir semua yang berbagi lalu cocok. ¦ **A trick.** Store “the same as its usual direction” instead of “taken”. Most branches follow their usual direction. So almost all that share then agree.
}
? Sebuah cabang yang acak punya $p=0.8$. Berapa akurasi dari sebuah penghitung dua bit? ¦ A random branch has $p=0.8$. What is the accuracy of a two-bit counter?
+ 0.765
- 0.80
- 0.68
- 0.64
^ $\frac{p^3+q^3}{p^2+q^2}=\frac{0.512+0.008}{0.68}$. ¦ $\frac{p^3+q^3}{p^2+q^2}=\frac{0.512+0.008}{0.68}=0.765$.
? Sebuah loop dengan 10 putaran dijalankan berkali-kali. Berapa akurasi dari satu bit dan dari dua bit untuk cabang di akhirnya? ¦ A loop of 10 rounds is run many times. What are the accuracies of one bit and of two bits for the branch at its end?
+ 80 % dan 90 % ¦ 80 % and 90 %
- 90 % dan 95 % ¦ 90 % and 95 %
- 90 % dan 100 % ¦ 90 % and 100 %
- 50 % dan 90 % ¦ 50 % and 90 %
^ Mereka membuat dua dan satu kesalahan per 10. ¦ They make two and one mistakes per 10.
? Arah dari sebuah cabang sudah ditebak benar. Kenapa target buffer-nya tetap diperlukan? ¦ The direction of a branch has been guessed right. Why is the target buffer still needed?
+ Karena tahap ambil belum melihat instruksinya, jadi belum mengetahui tujuannya ¦ Because fetch has not seen the instruction yet, so it does not know the target
- Karena tujuannya selalu berubah ¦ Because the target always changes
- Karena penghitungnya terlalu lambat ¦ Because the counter is too slow
- Untuk menghemat memori ¦ To save memory
^ Alamat berikutnya harus sudah ada sebelum instruksi ini selesai dibaca. ¦ The next address must be there before this instruction has been read.
? Ada 20 % percabangan, dengan akurasi 96 % dan 14 periode per kesalahan. Berapa yang ditambahkan ke CPI-nya? ¦ There are 20 % branches, with an accuracy of 96 % and 14 periods per mistake. How much is added to the CPI?
+ 0.112
- 0.56
- 2.69
- 0.0112
^ $0.2\cdot0.04\cdot14$. ¦ $0.2\cdot0.04\cdot14=0.112$.
? Berapa panjang sejarah yang diperlukan untuk menebak sebuah loop dengan 7 putaran dengan sempurna? ¦ How long a history is needed to guess a loop of 7 rounds perfectly?
+ 6
- 3
- 7
- 14
^ Syaratnya $h\ge n-1$. ¦ The condition is $h\ge n-1$.
? Sebuah cabang mengikuti lemparan dari koin yang adil. Prediktor mana yang benar di lebih dari separuh kasusnya? ¦ A branch follows the tosses of a fair coin. Which predictor is right in more than half of the cases?
+ Tidak ada satu pun ¦ None at all
- Sejarah global ¦ Global history
- Penghitung dua bit ¦ A two-bit counter
- Sejarah sendiri dengan 16 bit ¦ Own history of 16 bits
^ $\max(p,q)=\frac12$. Lebih baik ganti cabang seperti itu dengan sebuah perhitungan tanpa percabangan. ¦ $\max(p,q)=\frac12$. It is better to replace such a branch by a computation without one.
`),
];
