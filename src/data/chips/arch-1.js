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

lesson('ak-epoch', 'ak-prosesor', 'Mengambil sebelum tahu: hazard kontrol ¦ Fetching before you know: control hazards', 'Pipeline menebak alamat berikutnya. Satu bit cukup untuk membuang tebakan yang salah. ¦ A pipeline guesses the next address. One bit is enough to throw away the wrong guesses.', String.raw`
. Potong prosesornya di satu tempat saja: satu tahap mengambil, satu tahap mengerjakan. Sekarang tahap pertama harus mengambil instruksi berikutnya **sebelum** instruksi ini dihitung. Kalau instruksi ini cabang, ia menebak. ¦ Cut the processor in just one place: one stage fetches, one stage executes. Now the first must fetch the next instruction **before** this one has been computed. If this one is a branch, it is guessing.
# Tebakan dan zaman ¦ Guesses and epochs
. Tebakan paling sederhana: $pc+4$. Kalau salah, tahap kedua mengirim alamat yang benar ke belakang, dan instruksi yang telanjur diambil harus dibuang. Tapi yang mana? Kalau di antara keduanya ada FIFO, jumlahnya nggak tetap. ¦ The simplest guess: $pc+4$. If it is wrong, the second stage sends the right address back, and what was already fetched must be thrown away. But which ones? With a FIFO in between, their number is not fixed.
. Jawabannya **epoch** (zaman): beri tiap instruksi cap dengan nomor zaman saat diambil. Tahap kedua punya nomor zamannya sendiri, dan mengerjakan sebuah instruksi cuma kalau capnya sama. Setiap kali mengoreksi, zamannya berganti. ¦ The answer is an **epoch**: stamp each instruction with the epoch number at fetch. The second stage has its own epoch number and executes an instruction only if the stamp matches. With every correction the epoch changes.
{! (Epoch benar) Tahap kedua mengerjakan tepat instruksi yang dijalankan ISA, dalam urutan ISA, seberapa pun panjang FIFO dan lama koreksinya. ¦ (Epochs work) The second stage executes exactly the instructions the ISA executes, in ISA order, however long the FIFO is and however long corrections take.
. **Asumsi:** FIFO menjaga urutan, dan tiap instruksi membawa tebakan alamat berikutnya $g$. Instruksi yang dikerjakan dengan alamat berikutnya $n\ne g$ mengirim koreksi $n$ dan menaikkan zaman. ¦ **Assumption:** the FIFO keeps order, and each instruction carries its guess $g$ of the next address. An executed instruction whose next address is $n\ne g$ sends the correction $n$ and raises the epoch.
. Invarian: instruksi bercap sama yang berikutnya sampai di tahap kedua adalah yang diinginkan ISA. Dua kasus sesudah mengerjakan satu instruksi: ¦ Invariant: the next instruction with a matching stamp to reach the second stage is the one the ISA wants. Two cases after executing one:
. $n=g$: yang diambil sesudahnya memang di $g$, dengan cap yang sama ✓. ¦ $n=g$: what was fetched next is indeed at $g$, with the same stamp ✓.
. $n\ne g$: zaman tahap kedua berganti, jadi semua yang ada di FIFO nggak cocok lagi dan dibuang. Yang pertama dengan cap baru adalah yang diambil setelah koreksi sampai, yaitu di alamat $n$ ✓. $\blacksquare$ ¦ $n\ne g$: the second stage's epoch changes, so nothing in the FIFO matches any more and all of it is dropped. The first with the new stamp is the one fetched after the correction arrived, at address $n$ ✓. $\blacksquare$
}
{! (Satu bit cukup) Nomor zamannya boleh 0 dan 1 bergantian. ¦ (One bit is enough) The epoch number may simply alternate between 0 and 1.
. **Asumsi:** cuma satu tahap yang mengirim koreksi. ¦ **Assumption:** only one stage sends corrections.
. Bahayanya: instruksi dari dua zaman lalu punya cap yang sama lagi. Itu butuh dua koreksi sementara instruksi lama masih ada di FIFO. ¦ The danger: an instruction from two epochs ago has the same stamp again. That needs two corrections while the old instruction is still in the FIFO.
. Koreksi kedua dikirim oleh instruksi yang capnya cocok dengan zaman kedua, jadi yang diambil **setelah** koreksi pertama sampai. FIFO menjaga urutan, jadi semua yang lebih tua sudah keluar ✓. $\blacksquare$ ¦ The second correction comes from an instruction whose stamp matches the second epoch, so one fetched **after** the first correction arrived. The FIFO keeps order, so everything older has already left ✓. $\blacksquare$
. **Batas berlakunya:** kalau tahap dekode juga boleh mengoreksi (misalnya untuk ‹jal›), tiap sumber koreksi butuh bit zamannya sendiri. ¦ **Where it stops:** if decode may correct as well (for instance on ‹jal›), each source of corrections needs an epoch bit of its own.
}
# Di pipeline lima tahap ¦ In the five-stage pipeline
@ ak-pipa Lima tahap. Alamat berikutnya kembali dari tahap hitung atau, untuk trap, dari tahap terakhir. ¦ Five stages. The next address comes back from execute or, for a trap, from the last stage.
. Di pipeline kaku, tanpa FIFO di antaranya, letak instruksi yang salah selalu diketahui. Jadi bit zaman diganti bit ‹valid› yang dimatikan: koreksi dari tahap hitung mematikan yang lebih muda. ¦ In a rigid pipeline, with no FIFOs in between, the place of the wrong instructions is always known. So the epoch bit becomes a ‹valid› bit that is switched off: a correction from execute kills the younger ones.
$ arch/pipe.sv
. Cari ‹wrong_way›: satu baris menangani cabang, ‹jal›, ‹jalr›, dan tebakan yang salah dari prediktor. Semuanya pertanyaan yang sama: **apakah alamat sesungguhnya sama dengan tebakannya?** ¦ Look for ‹wrong_way›: one line handles branches, ‹jal›, ‹jalr› and wrong guesses by a predictor. They are all one question: **is the real address equal to the guess?**
. Dengan $w$ clock menunggu dan $c$ koreksi per instruksi, dan $p$ clock hilang tiap koreksi: ¦ With $w$ clocks of waiting and $c$ corrections per instruction, and $p$ clocks lost per correction:
= \text{CPI}=1+w+c\,p
> pipe_cpi
{= Cocokkan tabelnya untuk ‹crc›: kolom ‹bypass› (koreksi langsung, $p=1$) dan ‹repair late› (koreksi lewat register, $p=2$). ¦ Check the table for ‹crc›: the columns ‹bypass› (corrected at once, $p=1$) and ‹repair late› (corrected through a register, $p=2$).
. Untuk ‹bypass›: $1+0.011+0.266\cdot1=1.277$ ✓. ¦ For ‹bypass›: $1+0.011+0.266\cdot1=1.277$ ✓.
. ‹repair late›: $1+0.011+0.096\cdot2=1.203$, dan tabelnya 1.204. Bedanya beberapa clock untuk mengisi pipeline di awal ✓. ¦ ‹repair late›: $1+0.011+0.096\cdot2=1.203$, and the table says 1.204. The difference is the few clocks that fill the pipeline at the start ✓.
. Kalau hitungan tangan dan simulasi nggak cocok sampai tiga angka, ada yang kamu salah pahami. Itu bug performa yang paling murah ditemukan sekarang. ¦ If hand count and simulation disagree in the third digit, there is something you misunderstand. This is the cheapest moment to find a performance bug.
}
{= Sebuah program punya 18% cabang yang 60% di antaranya diambil, dan 4% ‹jal›/‹jalr›. Tebakannya selalu $pc+4$. Koreksi terjadi di tahap ke-3, atau di tahap ke-6 di pipeline yang lebih dalam. CPI? ¦ A program has 18% branches of which 60% are taken, and 4% ‹jal›/‹jalr›. The guess is always $pc+4$. Corrections happen in stage 3, or in stage 6 of a deeper pipeline. The CPI?
. Koreksi per instruksi $0.18\cdot0.6+0.04=0.148$. Hilang $3-1=2$ atau $6-1=5$ clock tiap koreksi (alamat yang benar baru dipakai di clock sesudahnya). ¦ Corrections per instruction $0.18\cdot0.6+0.04=0.148$. Each loses $3-1=2$ or $6-1=5$ clocks (the right address is used only in the next clock).
. CPI 1.296 dan 1.74. Clock yang lebih cepat dibayar oleh setiap cabang. ¦ CPI 1.296 and 1.74. A faster clock is paid for by every branch.
}
# Tantangan ¦ Challenges
{ (Dua sumber) Tahap dekode bisa mengoreksi ‹jal› lebih awal, dan tahap hitung mengoreksi cabang. Tiap instruksi membawa dua bit zaman, $(d,e)$. Tulis aturan kapan tiap tahap membuang instruksi. Kenapa koreksi dari tahap hitung harus menang kalau keduanya datang bersamaan? ¦ (Two sources) Decode can correct ‹jal› early, and execute corrects branches. Each instruction carries two epoch bits $(d,e)$. Write the rule for when each stage drops an instruction. Why must the correction from execute win if both arrive together?
. Hitung: buang kalau $e$ nggak cocok. Dekode: buang kalau $e$ nggak cocok **atau** $d$ nggak cocok, dengan $e$ yang ia tahu sejauh ini. Koreksi dekode membalik $d$; koreksi hitung membalik $e$. ¦ Execute: drop if $e$ does not match. Decode: drop if $e$ does not match **or** $d$ does not match, with the $e$ it knows so far. A decode correction flips $d$; an execute correction flips $e$.
. Instruksi di tahap hitung lebih tua. Kalau ia salah jalan, instruksi di dekode seharusnya nggak pernah ada, jadi koreksinya juga nggak ada artinya ✓. $\blacksquare$ ¦ The instruction in execute is older. If it went the wrong way, the one in decode should never have existed, so its correction means nothing ✓. $\blacksquare$
}
{ (Slot tunda) MIPS lama menjalankan instruksi sesudah cabang **selalu**, diambil atau nggak. Kompiler mengisinya dengan instruksi berguna 60% dari waktu, dan ‹nop› selain itu. Dengan 20% cabang, 65% diambil, bandingkan dengan membuang satu instruksi. Kenapa ide ini ditinggalkan? ¦ (Delay slots) Old MIPS **always** executed the instruction after a branch, taken or not. The compiler filled it with something useful 60% of the time, and a ‹nop› otherwise. With 20% branches, 65% taken, compare it with killing one instruction. Why was the idea abandoned?
. Slot tunda: hilang $0.2\cdot0.4=0.08$ clock per instruksi. Membuang: $0.2\cdot0.65=0.13$. Lebih baik ✓. ¦ Delay slot: it loses $0.2\cdot0.4=0.08$ clocks per instruction. Killing: $0.2\cdot0.65=0.13$. Better ✓.
. Tapi slotnya bagian dari ISA selamanya. Pipeline sepuluh tahap butuh lebih banyak slot, prediktor membuatnya nggak berguna, dan trap di dalam slot butuh dua PC untuk dipulihkan. Rincian satu pipeline jadi beban semua pipeline sesudahnya. $\blacksquare$ ¦ But the slot is part of the ISA forever. A ten-stage pipeline needs more slots, a predictor makes it pointless, and a trap inside a slot needs two PCs to recover. A detail of one pipeline became a burden to all later ones. $\blacksquare$
}
{ (FIFO yang penuh) Di pipeline dua tahap dengan FIFO $k$ tempat, tahap hitung sempat berhenti lama sehingga FIFO-nya penuh. Lalu sebuah cabang salah tebak. Berapa clock hilang kalau instruksi yang salah dibuang satu per clock? Bandingkan dengan mengosongkan FIFO sekaligus, dan jelaskan syarat supaya itu aman. ¦ (A full FIFO) In a two-stage pipeline with a FIFO of $k$ places, execute paused for long, so the FIFO is full. Then a branch was guessed wrong. How many clocks are lost if wrong instructions are dropped one per clock? Compare with emptying the FIFO at once, and state what makes that safe.
. Satu per satu: $k$ clock, sementara instruksi yang benar menunggu di belakang. Mengosongkan sekaligus: cuma waktu mengambil lagi. ¦ One by one: $k$ clocks, while the right instruction waits behind. Emptying at once: only the time to fetch again.
. Aman kalau tahap ambil nggak memasukkan instruksi zaman lama di clock yang sama atau sesudahnya. Kalau alamat koreksi sampai lewat register, satu instruksi lama masih bisa masuk. Jadi bit zamannya tetap dibutuhkan. $\blacksquare$ ¦ Safe if fetch puts no instruction of the old epoch in during that clock or later. If the correction arrives through a register, one old instruction can still get in. So the epoch bit is needed all the same. $\blacksquare$
}
? Kenapa menghitung "berapa instruksi yang harus dibuang" nggak cukup kalau ada FIFO? ¦ Why is counting "how many instructions to drop" not enough with a FIFO?
+ Jumlah yang sudah diambil bergantung pada penundaan ¦ How many were fetched depends on delays
- FIFO mengubah urutan ¦ The FIFO changes the order
- FIFO nggak bisa dikosongkan ¦ The FIFO cannot be emptied
- Cabang selalu diambil ¦ Branches are always taken
^ Cap zaman nggak butuh hitungan itu. ¦ An epoch stamp does not need that count.
? Berapa bit zaman kalau dua tahap boleh mengoreksi? ¦ How many epoch bits if two stages may correct?
+ Satu per sumber koreksi: dua ¦ One per source of corrections: two
- Satu ¦ One
- Sebanyak tempat di FIFO ¦ As many as places in the FIFO
- 32
^ Buktinya memakai "cuma satu tahap yang mengirim". ¦ The proof uses "only one stage sends".
? CPI 1.0 tanpa cabang. 12% instruksi memicu koreksi yang memakan 3 clock. CPI? ¦ CPI 1.0 without branches. 12% of instructions cause a correction costing 3 clocks. The CPI?
+ 1.36
- 1.12
- 3.12
- 1.04
^ $1+0.12\cdot3$.
? Di ‹pipe.sv›, ‹jal› ke alamat yang tetap masih bisa dikoreksi. Kapan? ¦ In ‹pipe.sv›, a ‹jal› to a fixed address can still be corrected. When?
+ Saat pertama kali, karena tebakannya $pc+4$ ¦ The first time, since the guess is $pc+4$
- Setiap kali ¦ Every time
- Nggak pernah ¦ Never
- Kalau tujuannya di belakang ¦ If its target is backwards
^ Sesudah itu tabel tujuannya mengingatnya. ¦ After that the target table remembers it.
? Instruksi yang dibuang boleh sudah melakukan apa? ¦ What may a killed instruction already have done?
+ Dihitung, tapi nggak menulis register atau memori ¦ Computed, but not written a register or memory
- Menulis memori ¦ Written memory
- Menulis register ¦ Written a register
- Mengubah ‹mepc› ¦ Changed ‹mepc›
^ Yang terlihat program cuma boleh berubah lewat commit. ¦ What the program sees may change only by a commit.
? Tabel: ‹fib› dengan ‹bypass› punya 26.3 tunggu dan 26.3 koreksi per 100 instruksi, $p=1$. CPI? ¦ The table: ‹fib› with ‹bypass› has 26.3 waits and 26.3 corrections per 100 instructions, $p=1$. The CPI?
+ 1.526
- 1.263
- 2.63
- 1.789
^ $1+0.263+0.263$, dan simulasinya 1.527. ¦ $1+0.263+0.263$, and the simulation says 1.527.
`),

lesson('ak-bypass', 'ak-prosesor', 'Menunggu atau menyalip: hazard data ¦ Waiting or bypassing: data hazards', 'Nilainya sudah ada di pipeline, cuma belum sampai di register. Kapan boleh diambil lebih awal, dan kapan menunggu nggak bisa dihindari? ¦ The value is already in the pipeline, just not yet in the registers. When may you take it early, and when is waiting unavoidable?', String.raw`
. ‹add x3, x1, x2› lalu ‹sub x4, x3, x1›. Saat yang kedua membaca register, yang pertama baru sampai di tahap hitung. Register ‹x3› masih berisi nilai lama. Itu **hazard data**. ¦ ‹add x3, x1, x2› followed by ‹sub x4, x3, x1›. When the second reads its registers, the first has only reached execute. Register ‹x3› still holds the old value. That is a **data hazard**.
# Nilai yang benar ¦ The right value
{! (Bypass) Misalkan instruksi jalan berurutan dan register ditulis di tahap terakhir. Nilai yang harus dibaca instruksi $I$ dari register $r\ne0$ adalah hasil instruksi **termuda yang lebih tua** dari $I$ dan menulis $r$, kalau ada di pipeline; kalau nggak ada, isi register file. ¦ (Bypass) Let instructions move in order, with registers written in the last stage. The value instruction $I$ must read from register $r\ne0$ is the result of the **youngest older** instruction that writes $r$, if one is in the pipeline; otherwise the contents of the register file.
. **Asumsi:** satu instruksi per tahap, nggak ada yang menyalip, dan semua yang lebih tua dari $I$ nggak akan dibuang (atau $I$ ikut dibuang). ¦ **Assumption:** one instruction per stage, no overtaking, and nothing older than $I$ will be killed (or $I$ is killed too).
. ISA menjalankan semua yang lebih tua dulu. Jadi $r$ berisi tulisan **terakhir** di antara mereka. ¦ The ISA runs everything older first. So $r$ holds the **last** write among them.
. Yang lebih tua terbagi dua: yang sudah selesai, dan yang masih di pipeline. Karena berurutan, yang di pipeline semuanya lebih muda daripada yang sudah selesai. ¦ The older ones split in two: those finished, and those still in the pipeline. Since they move in order, those in the pipeline are all younger than those finished.
. Jadi kalau ada penulis $r$ di pipeline, tulisan terakhir berasal dari situ, dari yang termuda, yaitu yang paling dekat di depan $I$ ✓. Kalau nggak ada, register file sudah berisi tulisan terakhirnya ✓. $\blacksquare$ ¦ So if a writer of $r$ is in the pipeline, the last write comes from there, from the youngest, which is the closest ahead of $I$ ✓. If there is none, the register file already holds the last write ✓. $\blacksquare$
}
. Di ‹pipe.sv› itu menjadi tiga ‹if› berurutan: tahap tulis, lalu memori, lalu hitung. Yang terakhir menang, jadi yang termuda. ¦ In ‹pipe.sv› that becomes three ‹if›s in a row: write back, then memory, then execute. The last one wins, so the youngest does.
# Kapan harus menunggu ¦ When you must wait
{! (Jadwal tercepat) Misalkan instruksi $j$ dikeluarkan di clock $t_j$ dan hasilnya boleh dipakai instruksi yang dikeluarkan paling cepat di $t_j+\lambda_j$. Untuk prosesor yang mengeluarkan paling banyak satu per clock, berurutan, waktu tercepat adalah $t_i=\max\left(t_{i-1}+1,\ \max_{j\text{ dibaca }i}(t_j+\lambda_j)\right)$. ¦ (The earliest schedule) Let instruction $j$ issue in clock $t_j$, with its result usable by instructions issued at $t_j+\lambda_j$ at the earliest. For a processor that issues at most one per clock, in order, the earliest times are $t_i=\max\left(t_{i-1}+1,\ \max_{j\text{ read by }i}(t_j+\lambda_j)\right)$.
. **Asumsi:** semua tebakan alamat benar, dan memori selalu menjawab tepat waktu. ¦ **Assumption:** all address guesses are right, and memory always answers on time.
. Tiap syarat di kanan perlu untuk jadwal mana pun. Induksi: kalau semua $t_j$ yang lebih awal sudah paling kecil, sisi kanan paling kecil juga, dan ia bisa dicapai dengan menunggu tepat sampai saat itu ✓. $\blacksquare$ ¦ Each condition on the right is necessary for any schedule. Induction: if all earlier $t_j$ are as small as possible, so is the right side, and it is reached by waiting exactly until then ✓. $\blacksquare$
. **Batas berlakunya:** itu untuk urutan yang diberikan. Mengubah urutannya, oleh kompiler atau [perangkat keras](#/chips/lessons/ak-dalam), bisa lebih cepat. ¦ **Where it stops:** that is for the given order. Changing the order, by a compiler or by [hardware](#/chips/lessons/ak-dalam), can be faster.
}
| $\lambda$ di ‹pipe.sv› ¦ $\lambda$ in ‹pipe.sv› | Tanpa bypass ¦ No bypass | Dengan bypass ¦ With bypass
| ALU, ‹lui›, ‹jal› | 4 | 1
| ‹lw›, ‹csrrw› | 4 | 3
. Load tetap 3: datanya keluar dari memori satu clock setelah alamatnya, di tahap tulis. Meneruskannya langsung dari memori ke ALU mungkin, tapi jalurnya jadi memori + ALU dalam satu clock. ¦ A load stays at 3: its data leaves memory one clock after the address, in write back. Passing it straight from memory to the ALU is possible, but then one path holds memory + ALU in one clock.
{= Hitung CPI ‹list› dengan bypass, tanpa prediksi. Loopnya: ‹lw x2, 4(x1)›; ‹lw x1, 0(x1)›; ‹add x3, x3, x2›; ‹bne x1, x0, walk›. ¦ Work out the CPI of ‹list› with bypass and without prediction. The loop: ‹lw x2, 4(x1)›; ‹lw x1, 0(x1)›; ‹add x3, x3, x2›; ‹bne x1, x0, walk›.
. $t=0,1$ untuk kedua load. ‹add› butuh ‹x2›: $\max(2,0+3)=3$. ‹bne› butuh ‹x1›: $\max(4,1+3)=4$. ¦ $t=0,1$ for the two loads. ‹add› needs ‹x2›: $\max(2,0+3)=3$. ‹bne› needs ‹x1›: $\max(4,1+3)=4$.
. Cabangnya diambil: satu clock hilang, jadi putaran berikutnya mulai di 6. $\frac64=1.5$, dan tabelnya 1.495 ✓. Loop luarnya sedikit lebih baik. ¦ The branch is taken: one clock lost, so the next round starts at 6. $\frac64=1.5$, and the table says 1.495 ✓. The outer loop does a little better.
}
{= Hal yang sama untuk loop dalam ‹sort›: ‹blt›, ‹lw x4›, ‹bge x2, x4›, ‹sw›, ‹addi›, ‹jal›. ¦ The same for the inner loop of ‹sort›: ‹blt›, ‹lw x4›, ‹bge x2, x4›, ‹sw›, ‹addi›, ‹jal›.
. $t=0,1$, lalu ‹bge› di $1+3=4$, dan 5, 6, 7. ‹jal› diambil: 8 berikutnya jadi 9. $\frac96=1.5$, dan tabelnya 1.500 ✓. ¦ $t=0,1$, then ‹bge› at $1+3=4$, then 5, 6, 7. ‹jal› is taken: 8 becomes 9. $\frac96=1.5$, and the table says 1.500 ✓.
. Dengan prediksi, ‹jal› gratis: $\frac86=1.333$, tabelnya 1.338 ✓. ¦ With prediction ‹jal› is free: $\frac86=1.333$, the table says 1.338 ✓.
}
& ak-tunggu CPI terhadap bagian instruksi yang berupa load, kalau 40% load langsung dipakai instruksi berikutnya. Penggeser: $\lambda$ untuk load. ¦ CPI against the share of loads, if 40% of loads are used by the very next instruction. Slider: $\lambda$ of a load.
# Papan skor ¦ A scoreboard
. Kalau lama tiap instruksi berbeda-beda (perkalian 4 clock, pembagian 30, load yang meleset 200), membandingkan dengan semua tahap jadi mahal. **Scoreboard** menyimpan satu bit per register: "masih ada yang akan menulis ke sini". Dekode menunggu kalau bit sumbernya menyala, dan menyalakan bit tujuannya saat mengeluarkan instruksi. ¦ When instructions take different times (a multiply 4 clocks, a divide 30, a missing load 200), comparing with all stages gets expensive. A **scoreboard** keeps one bit per register: "someone is still going to write here". Decode waits if a source bit is set, and sets the bit of the destination when it issues.
{! Scoreboard satu bit per register benar kalau instruksi juga menunggu saat bit **tujuannya** menyala. ¦ A scoreboard with one bit per register is right if an instruction also waits while the bit of its **destination** is set.
. **Asumsi:** sumber dibaca saat instruksi dikeluarkan, dan penulis mematikan bitnya saat menulis. ¦ **Assumption:** sources are read at issue, and a writer clears the bit when it writes.
. Dengan aturan itu, paling banyak satu penulis per register sedang jalan. Jadi "bit mati" berarti tulisan terakhir yang lebih tua sudah masuk ✓. ¦ With that rule at most one writer per register is under way. So "bit clear" means that the last older write has landed ✓.
. Tanpa aturan itu: ‹div x1› (30 clock), ‹add x1› (1 clock). ‹add› selesai dulu dan mematikan bitnya, pembaca mengambil nilainya, dan nanti ‹div› menimpa ‹x1› dengan nilai lama ✗. Satu bit nggak bisa menghitung dua penulis. $\blacksquare$ ¦ Without it: ‹div x1› (30 clocks), ‹add x1› (1 clock). ‹add› finishes first and clears the bit, a reader takes its value, and later ‹div› overwrites ‹x1› with an old one ✗. One bit cannot count two writers. $\blacksquare$
}
# Tantangan ¦ Challenges
{ (Batas bawah) Buktikan: di pipeline ini, loop ‹list› nggak bisa lebih cepat dari 5 clock per simpul dengan urutan apa pun dari empat instruksi yang sama, kalau semua cabang ditebak benar. ¦ (A lower bound) Prove: on this pipeline the ‹list› loop cannot run faster than 5 clocks per node, for any order of the same four instructions, even if all branches are guessed right.
. ‹lw x2, 4(x1)› harus sebelum ‹lw x1, 0(x1)›, karena yang kedua menghancurkan alamatnya. Jadi $t(\text{lw }x_1)\ge t(\text{lw }x_2)+1$. ¦ ‹lw x2, 4(x1)› must come before ‹lw x1, 0(x1)›, since the second destroys the address. So $t(\text{lw }x_1)\ge t(\text{lw }x_2)+1$.
. ‹bne› membaca ‹x1› yang baru: $\ge t(\text{lw }x_1)+3\ge t(\text{lw }x_2)+4$. ‹bne› yang terakhir di putarannya, jadi putaran berikutnya mulai paling cepat di $+5$ ✓. ¦ ‹bne› reads the new ‹x1›: $\ge t(\text{lw }x_1)+3\ge t(\text{lw }x_2)+4$. ‹bne› is last in its round, so the next round starts at $+5$ at the earliest ✓.
. Dengan prediksi tabelnya 1.254, yaitu 5.02 per simpul. Pipeline ini sudah di batasnya: yang perlu diubah adalah programnya (membuka loop nggak menolong, karena tiap alamat menunggu load sebelumnya). $\blacksquare$ ¦ With prediction the table says 1.254, that is 5.02 per node. The pipeline is at its limit: what must change is the program (unrolling does not help, since each address waits for the load before). $\blacksquare$
}
{ (Harga jaringannya) Sebuah prosesor mengeluarkan $w$ instruksi per clock, masing-masing dua sumber, dan hasil bisa diteruskan dari $s$ tahap. Berapa pembanding dan masukan mux? Bandingkan $w=1,s=3$ dengan $w=8,s=4$. ¦ (The price of the network) A processor issues $w$ instructions per clock with two sources each, and results can be passed on from $s$ stages. How many comparators and mux inputs? Compare $w=1,s=3$ with $w=8,s=4$.
. Tiap sumber dibandingkan dengan $ws$ tujuan: $2w\cdot ws=2sw^2$ pembanding, dan tiap mux punya $ws+1$ masukan. ¦ Each source is compared with $ws$ destinations: $2w\cdot ws=2sw^2$ comparators, and each mux has $ws+1$ inputs.
. 6 pembanding dan mux 4 masukan, lawan 512 pembanding dan 16 mux dengan 33 masukan 64 bit. Tumbuhnya kuadrat, dan kawatnya juga makin panjang. Karena itu inti yang lebar dibagi jadi kelompok (cluster). $\blacksquare$ ¦ 6 comparators and 4-input muxes, against 512 comparators and 16 muxes with 33 inputs of 64 bits. It grows as the square, and the wires get longer too. That is why wide cores are split into clusters. $\blacksquare$
}
{ (Bug yang halus) Seorang teman menulis bypass tanpa ‹valid›: ia cuma membandingkan nomor register. Uji dengan program lurus selalu lulus. Program seperti apa yang membongkarnya? ¦ (A subtle bug) A friend writes the bypass without ‹valid›: it only compares register numbers. Tests with straight-line programs always pass. Which program exposes it?
. Yang dibutuhkan: gelembung (slot yang nggak ‹valid›) yang masih memuat nomor tujuan yang cocok. Itu muncul setelah instruksi dibuang. ¦ Needed: a bubble (a slot that is not ‹valid›) that still carries a matching destination number. That appears after an instruction was killed.
. Cabang yang diambil, diikuti di memori oleh ‹addi x5, x0, 99› (dibuang), dan di tujuannya sebuah instruksi yang membaca ‹x5›. Ia akan membaca 99. Pembuat program acak menemukannya karena cabang pendeknya melompati instruksi yang menulis register kecil. $\blacksquare$ ¦ A taken branch, followed in memory by ‹addi x5, x0, 99› (killed), and at its target an instruction reading ‹x5›. It will read 99. The random generator finds this because its short branches jump over instructions that write low registers. $\blacksquare$
}
? ‹x5› ditulis oleh instruksi di tahap hitung dan juga oleh yang di tahap tulis. Mana yang dibaca instruksi di dekode? ¦ ‹x5› is written by the instruction in execute and also by the one in write back. Which does the instruction in decode read?
+ Yang di tahap hitung ¦ The one in execute
- Yang di tahap tulis ¦ The one in write back
- Isi register file ¦ The register file
- Ia harus menunggu keduanya ¦ It must wait for both
^ Yang termuda di antara yang lebih tua. ¦ The youngest among the older ones.
? ‹lw x1› lalu dua instruksi lain, lalu ‹add x2, x1, x1›. Berapa clock menunggu dengan $\lambda=3$? ¦ ‹lw x1›, then two unrelated instructions, then ‹add x2, x1, x1›. How many clocks of waiting with $\lambda=3$?
+ 0
- 1
- 2
- 3
^ Jaraknya sudah 3. ¦ The distance is already 3.
? Kenapa ‹x0› dikecualikan dari bypass? ¦ Why is ‹x0› left out of the bypass?
+ Tulisan ke ‹x0› hilang, jadi nilainya tetap nol ¦ Writes to ‹x0› vanish, so its value stays zero
- ‹x0› nggak punya nomor ¦ ‹x0› has no number
- ‹x0› terlalu lambat ¦ ‹x0› is too slow
- Supaya hemat daya ¦ To save power
^ Tanpa itu ‹addi x0, x0, 5› meneruskan 5. ¦ Otherwise ‹addi x0, x0, 5› would pass on 5.
? $t=0$: ‹lw x1›; lalu ‹add x2, x1, x3›; lalu ‹add x4, x2, x2›. Kapan yang terakhir dikeluarkan? ¦ $t=0$: ‹lw x1›; then ‹add x2, x1, x3›; then ‹add x4, x2, x2›. When does the last one issue?
+ 4
- 2
- 3
- 6
^ $3$, lalu $3+1$. ¦ $3$, then $3+1$.
? Bug apa yang muncul kalau scoreboard nggak memeriksa bit tujuan? ¦ Which bug appears if a scoreboard does not check the destination bit?
+ Tulisan lama menimpa tulisan baru ¦ An old write overwrites a new one
- Load membaca alamat yang salah ¦ A load reads the wrong address
- Cabang selalu diambil ¦ Branches are always taken
- Prosesor macet ¦ The processor gets stuck
^ Dua penulis dengan lama yang berbeda. ¦ Two writers of different durations.
? Melipatgandakan lebar pengeluaran $w$ membuat pembanding bypass jadi? ¦ Doubling the issue width $w$ makes the bypass comparators grow by?
+ Empat kali ¦ Four times
- Dua kali ¦ Twice
- Delapan kali ¦ Eight times
- Tetap ¦ Not at all
^ $2sw^2$.
`),

lesson('ak-dalam', 'ak-prosesor', 'Seberapa dalam pipelinenya? ¦ How deep should a pipeline be?', 'Lebih banyak tahap berarti clock lebih cepat dan tebakan lebih mahal. Di antaranya ada titik terbaik. ¦ More stages mean a faster clock and costlier wrong guesses. There is a best point in between.', String.raw`
. Kinerja bukan frekuensi dan bukan CPI. Ia hasil bagi keduanya. ¦ Performance is not frequency, and it is not CPI. It is their quotient.
= \frac Nt=\frac f{\text{CPI}}
# Kedalaman terbaik ¦ The best depth
{! Misalkan logika seluruhnya $L$, tiap register menambah $o$, dan pipeline $n$ tahap membuat tiap instruksi menunggu rata-rata $\gamma n$ clock tambahan. Waktu per instruksi $\tau(n)=\left(\frac Ln+o\right)(1+\gamma n)$ paling kecil di $n^*=\sqrt{\frac L{\gamma o}}$, dan nilainya $\left(\sqrt o+\sqrt{\gamma L}\right)^2$. ¦ Let the whole logic take $L$, each register add $o$, and let a pipeline of $n$ stages make every instruction wait $\gamma n$ extra clocks on average. The time per instruction $\tau(n)=\left(\frac Ln+o\right)(1+\gamma n)$ is smallest at $n^*=\sqrt{\frac L{\gamma o}}$, where it equals $\left(\sqrt o+\sqrt{\gamma L}\right)^2$.
. **Asumsi:** logikanya bisa dipotong rata di mana saja, dan clock yang hilang per koreksi sebanding dengan kedalaman. ¦ **Assumption:** the logic can be cut evenly anywhere, and the clocks lost per correction grow in proportion to the depth.
. Kalikan: $\tau=\frac Ln+\gamma on+o+\gamma L$. Dua suku terakhir tetap. ¦ Multiply out: $\tau=\frac Ln+\gamma on+o+\gamma L$. The last two terms are constant.
. AM-GM: $\frac Ln+\gamma on\ge2\sqrt{\gamma oL}$, sama kalau $\frac Ln=\gamma on$ ✓. ¦ AM-GM: $\frac Ln+\gamma on\ge2\sqrt{\gamma oL}$, with equality when $\frac Ln=\gamma on$ ✓.
. Jumlahnya $o+2\sqrt{\gamma oL}+\gamma L$, kuadrat sempurna ✓. $\blacksquare$ ¦ The sum is $o+2\sqrt{\gamma oL}+\gamma L$, a perfect square ✓. $\blacksquare$
. **Batas berlakunya:** di sekitar $n^*$ kurvanya sangat datar. Dan modelnya nggak menghitung daya, yang naik terus dengan frekuensi. ¦ **Where it stops:** near $n^*$ the curve is very flat. And the model leaves out power, which keeps growing with frequency.
}
{= $L=2000$ ps, $o=40$ ps. 15% instruksi memicu koreksi yang membuang 60% dari kedalaman. Kedalaman terbaik, dan berapa ruginya memakai separuhnya? ¦ $L=2000$ ps, $o=40$ ps. 15% of instructions cause a correction that loses 60% of the depth. The best depth, and how much does half of it lose?
. Masukkan angkanya: $\gamma=0.15\cdot0.6=0.09$. $n^*=\sqrt{\frac{2000}{0.09\cdot40}}=23.6$. $\tau=\left(\sqrt{40}+\sqrt{180}\right)^2=389.7$ ps. ¦ Put in the numbers: $\gamma=0.15\cdot0.6=0.09$. $n^*=\sqrt{\frac{2000}{0.09\cdot40}}=23.6$. $\tau=\left(\sqrt{40}+\sqrt{180}\right)^2=389.7$ ps.
. Di $n=12$: $(166.7+40)(1+1.08)=429.9$ ps, cuma 10% lebih lambat, dengan clock 4.8 GHz dan bukan 8 GHz. Itu sebabnya pipeline 31 tahap ditinggalkan. ¦ At $n=12$: $(166.7+40)(1+1.08)=429.9$ ps, just 10% slower, with a clock of 4.8 GHz instead of 8 GHz. That is why 31-stage pipelines were abandoned.
}
& ak-dalam Waktu per instruksi terhadap kedalaman, $L=2000$ ps, $o=40$ ps. Penggeser: $\gamma$ dalam persen. Prediktor yang lebih baik menggeser titik terbaiknya ke kanan. ¦ Time per instruction against depth, $L=2000$ ps, $o=40$ ps. Slider: $\gamma$ in percent. A better predictor moves the best point to the right.
# Lingkaran yang nggak bisa dipotong ¦ Loops that cannot be cut
{! Untuk setiap lingkaran di rangkaian dengan tundaan total $D$ dan $R$ register, periodenya $T\ge\frac DR$. Memindahkan register nggak mengubah batas ini. ¦ For every loop in a circuit with total delay $D$ and $R$ registers, the period satisfies $T\ge\frac DR$. Moving registers does not change this limit.
. **Asumsi:** tundaan register dihitung di dalam $D$. ¦ **Assumption:** register delays are counted in $D$.
. $R$ register memotong lingkaran jadi $R$ ruas, tiap ruas paling lama $T$. Jadi $D\le RT$ ✓. ¦ $R$ registers cut the loop into $R$ pieces, each at most $T$. So $D\le RT$ ✓.
. Memindahkan register melewati sebuah gerbang mengambil satu di masukan dan memberi satu di keluarannya. Setiap lingkaran yang lewat gerbang itu punya tepat satu masukan dan satu keluaran di sana, jadi $R$-nya tetap ✓. $\blacksquare$ ¦ Moving a register across a gate takes one from its input and adds one at its output. Any loop through that gate uses exactly one input and one output there, so its $R$ is unchanged ✓. $\blacksquare$
}
. Prosesor punya beberapa lingkaran seperti itu: PC → tebakan → PC, ALU → bypass → ALU, dan cabang → koreksi → ambil. **Menambah** register di sebuah lingkaran mengubah artinya: hasilnya datang satu clock lebih lambat, dan CPI yang membayar. ¦ A processor has several such loops: PC → guess → PC, ALU → bypass → ALU, and branch → correction → fetch. **Adding** a register to a loop changes its meaning: the result comes a clock later, and CPI pays.
> pipe_fpga
. Baris pertama memalukan: prosesor satu siklus nyaris secepat pipeline. Sebagian karena memorinya cuma 64 kata tanpa clock. Tapi sisanya nyata: di ‹pipeline›, jalur kritisnya adalah lingkaran koreksi, ‹x_a› → hitung → bandingkan → alamat → memori, semuanya di **satu** clock. ¦ The first line is embarrassing: the one-cycle processor is nearly as fast as a pipeline. Partly because its memories are just 64 words without a clock. But the rest is real: in ‹pipeline› the critical path is the correction loop, ‹x_a› → compute → compare → address → memory, all in **one** clock.
. Di dua baris terakhir lingkaran itu dipotong register. Yang kritis lalu berpindah ke lingkaran berikutnya: ALU → bypass → masukan ALU. Angkanya dari satu kali penempatan per baris, jadi beda beberapa persen nggak berarti apa-apa. ¦ In the last two lines a register cuts that loop. The critical path then moves to the next loop: ALU → bypass → ALU input. The numbers come from one placement per line, so a gap of a few percent means nothing.
{= Untuk ‹crc› dan ‹sort›, mana yang lebih cepat: mengoreksi langsung atau lewat register? ¦ For ‹crc› and ‹sort›, which is faster: correcting at once or through a register?
. Langsung, dengan prediksi: $\frac{38.45}{1.107}=34.7$ dan $\frac{38.45}{1.338}=28.7$ juta instruksi per detik. Lewat register: $\frac{46.90}{1.204}=39.0$ dan $\frac{46.90}{1.350}=34.7$. Satu register di lingkaran itu memberi 12% dan 21%. ¦ At once, with prediction: $\frac{38.45}{1.107}=34.7$ and $\frac{38.45}{1.338}=28.7$ million instructions per second. Through a register: $\frac{46.90}{1.204}=39.0$ and $\frac{46.90}{1.350}=34.7$. One register in that loop buys 12% and 21%.
. Dan satu siklus: 43.9, dengan CPI 1. Di FPGA kecil ini pipeline **kalah**, selama programnya muat di 64 kata. Pipeline baru menang kalau memorinya butuh clock atau ALU-nya jadi bagian kecil dari periode. Selalu ukur. ¦ And one cycle: 43.9, with a CPI of 1. On this small FPGA the pipeline **loses**, as long as the program fits in 64 words. Pipelines win once memory needs a clock, or once the ALU is a small part of the period. Always measure.
}
! Versi pertama lebih lambat lagi: sinyal "instruksi ini ilegal" ikut menentukan apakah dekode menunggu. Itu nggak perlu, karena siapa pun yang membaca hasil instruksi ilegal akan dibuang juga. Membuangnya dari jalur itu gratis. **Cari di jalur kritis sesuatu yang nggak perlu tahu sekarang.** ¦ The first version was slower still: the signal "this instruction is illegal" helped decide whether decode waits. It need not, since whoever reads the result of an illegal instruction will be killed as well. Taking it off that path was free. **Look on the critical path for something that need not be known now.**
# Tantangan ¦ Challenges
{ (Dengan daya) Pilih $n$ yang memaksimalkan $\frac{\text{kinerja}^3}{\text{daya}}$, dengan daya sebanding $n^{1.1}\cdot f$ (register yang bertambah, dan frekuensi). Tulis syaratnya dan selesaikan untuk $L=2000$, $o=40$, $\gamma=0.09$. ¦ (With power) Choose $n$ to maximise $\frac{\text{performance}^3}{\text{power}}$, with power proportional to $n^{1.1}\cdot f$ (more registers, and frequency). Write the condition and solve it for $L=2000$, $o=40$, $\gamma=0.09$.
. Minimumkan $3\ln\tau+1.1\ln n-\ln T$ dengan $T=\frac Ln+o$ dan $\tau=T(1+\gamma n)$: jadi $2\ln T+3\ln(1+\gamma n)+1.1\ln n$. ¦ Minimise $3\ln\tau+1.1\ln n-\ln T$ with $T=\frac Ln+o$ and $\tau=T(1+\gamma n)$: that is $2\ln T+3\ln(1+\gamma n)+1.1\ln n$.
. Turunan kali $n$: $-\frac{2L}{L+on}+\frac{3\gamma n}{1+\gamma n}+1.1=0$. Di $n=5$: $-1.818+0.931+1.1=0.21$. Di $n=3$: $-1.887+0.638+1.1=-0.15$. Akarnya $n\approx3.8$. ¦ The derivative times $n$: $-\frac{2L}{L+on}+\frac{3\gamma n}{1+\gamma n}+1.1=0$. At $n=5$: $-1.818+0.931+1.1=0.21$. At $n=3$: $-1.887+0.638+1.1=-0.15$. The root is $n\approx3.8$.
. Dari 24 tahap jadi 4. Ukuran yang kamu pilih menentukan jawabannya, dan itu yang membedakan inti ponsel dari inti server. $\blacksquare$ ¦ From 24 stages down to 4. The measure you choose decides the answer, and that is what separates a phone core from a server core. $\blacksquare$
}
{ (Tahap yang nggak rata) Tundaan 5 blok: 200, 350, 150, 400, 300 ps, yang nggak bisa dipotong, dan $o=50$ ps. Berapa periode terbaik untuk 2, 3, dan 4 tahap? ¦ (Uneven stages) Five blocks of 200, 350, 150, 400, 300 ps that cannot be cut, and $o=50$ ps. The best period for 2, 3 and 4 stages?
. Jumlahnya 1400. Dua tahap: $\{200,350,150\}=700$ dan $\{400,300\}=700$: 750 ps. ¦ They total 1400. Two stages: $\{200,350,150\}=700$ and $\{400,300\}=700$: 750 ps.
. Tiga: batas bawah 467. $\{200,350\},\{150,400\},\{300\}$: 550 + 50 = 600 ps. Lebih baik nggak bisa: di bawah 550 blok 200 dan 350 harus terpisah, begitu juga 150 dan 400, lalu $200|350,150|400|300$ sudah empat ✓. ¦ Three: the lower bound is 467. $\{200,350\},\{150,400\},\{300\}$: 550 + 50 = 600 ps. No better: below 550 the blocks 200 and 350 must part, and so must 150 and 400, and then $200|350,150|400|300$ is already four ✓.
. Empat: $200|350,150|400|300$: 500 + 50 = 550 ps. Lima tahap: 450 ps. $\blacksquare$ ¦ Four: $200|350,150|400|300$: 500 + 50 = 550 ps. Five stages: 450 ps. $\blacksquare$
}
{ (ALU dua tahap) ALU membatasi clock di 500 ps. Membelahnya jadi dua memberi 320 ps, tapi hasilnya datang satu clock lebih lambat ($\lambda=2$). Kalau 35% instruksi memakai hasil instruksi tepat sebelumnya, apakah layak? Di bagian berapa untungnya habis? ¦ (A two-stage ALU) The ALU limits the clock to 500 ps. Splitting it gives 320 ps, but results come a clock later ($\lambda=2$). If 35% of instructions use the result of the one just before, is it worth it? At what share does the gain vanish?
. CPI dasar $c$ (misalkan 1.3): $\frac{1.3\cdot500}{1.65\cdot320}=1.23$ kali lebih cepat ✓. ¦ With a base CPI of $c$ (say 1.3): $\frac{1.3\cdot500}{1.65\cdot320}=1.23$ times faster ✓.
. Impas: $(1.3+x)\cdot320=650$, $x=73\%$. ¦ Break-even: $(1.3+x)\cdot320=650$, $x=73\%$.
. Pentium 4 membelah ALU-nya per 16 bit: bagian bawah siap setelah setengah clock, dan penjumlahan berantai nggak pernah menunggu. $\blacksquare$ ¦ The Pentium 4 split its ALU by 16 bits: the low half was ready after half a clock, and chained additions never waited. $\blacksquare$
}
? Prosesor A: 3 GHz, CPI 1.5. Prosesor B: 2 GHz, CPI 0.8. Yang lebih cepat (ISA sama)? ¦ Processor A: 3 GHz, CPI 1.5. Processor B: 2 GHz, CPI 0.8. Which is faster (same ISA)?
+ B, 25% lebih cepat ¦ B, by 25%
- A, 50% lebih cepat ¦ A, by 50%
- Sama ¦ Equal
- A, 25% lebih cepat ¦ A, by 25%
^ 2 lawan 2.5 instruksi per ns. ¦ 2 against 2.5 instructions per ns.
? Prediktor baru memotong $\gamma$ jadi seperempat. Kedalaman terbaik menjadi? ¦ A new predictor cuts $\gamma$ to a quarter. The best depth becomes?
+ Dua kali ¦ Twice as deep
- Empat kali ¦ Four times
- Separuh ¦ Half
- Tetap ¦ Unchanged
^ $n^*\propto\frac1{\sqrt\gamma}$.
? Sebuah lingkaran punya tundaan 900 ps dan 2 register. Periode terkecil? ¦ A loop has a delay of 900 ps and 2 registers. The smallest period?
+ 450 ps
- 900 ps
- 300 ps
- 1800 ps
^ $\frac DR$.
? Kenapa menambah register di lingkaran ALU → bypass → ALU nggak gratis? ¦ Why is adding a register to the loop ALU → bypass → ALU not free?
+ Instruksi yang bergantung harus menunggu satu clock lagi ¦ Dependent instructions must wait one more clock
- Periodenya jadi lebih panjang ¦ The period gets longer
- ALU-nya jadi salah ¦ The ALU becomes wrong
- Register nggak muat ¦ There is no room for registers
^ CPI naik, dan itu yang harus dibandingkan dengan periode. ¦ CPI rises, and that must be weighed against the period.
? Di $n^*$, apa yang sama besar? ¦ At $n^*$, which two are equal?
+ $\frac Ln$ dan $\gamma on$ ¦ $\frac Ln$ and $\gamma on$
- $\frac Ln$ dan $o$ ¦ $\frac Ln$ and $o$
- $L$ dan $\gamma$ ¦ $L$ and $\gamma$
- $n$ dan CPI ¦ $n$ and CPI
^ Syarat sama di AM-GM. ¦ The equality case of AM-GM.
? Kinerja di $n=12$ cuma 10% di bawah yang terbaik di $n=24$. Kenapa orang memilih 12? ¦ Performance at $n=12$ is just 10% below the best at $n=24$. Why do people pick 12?
+ Clocknya jauh lebih lambat, jadi dayanya lebih kecil ¦ The clock is much slower, so it uses less power
- CPI-nya lebih besar ¦ Its CPI is larger
- $n=24$ nggak bisa dibuat ¦ $n=24$ cannot be built
- Programnya lebih pendek ¦ Programs are shorter
^ Daya kira-kira sebanding dengan frekuensi dan jumlah register. ¦ Power grows roughly with frequency and with the number of registers.
`),

lesson('ak-tebak', 'ak-prosesor', 'Menebak cabang ¦ Guessing branches', 'Dua bit per cabang, rantai Markov yang menghitung akurasinya, dan sejarah yang mengalahkan keduanya. ¦ Two bits per branch, a Markov chain that computes their accuracy, and a history that beats both.', String.raw`
. Tiap instruksi kelima atau keenam adalah cabang. Prosesor modern menebak semuanya dan benar lebih dari 95% dari waktu. Di sini kita hitung **kenapa** itu mungkin, dan kapan nggak. ¦ Every fifth or sixth instruction is a branch. Modern processors guess them all and are right more than 95% of the time. Here we work out **why** that is possible, and when it is not.
# Ke mana dan apakah ¦ Where to and whether
. Tahap ambil cuma tahu PC. Ia bahkan belum tahu instruksinya cabang. Jadi ia butuh tabel yang diindeks PC: **target buffer** menyimpan alamat tujuan terakhir, dan **penghitung** di sebelahnya bilang mau diambil atau nggak. ‹pipe.sv› punya 64 baris seperti itu. ¦ Fetch knows only the PC. It does not even know yet that the instruction is a branch. So it needs a table indexed by PC: the **target buffer** stores the last target, and a **counter** beside it says whether to take it. ‹pipe.sv› has 64 such rows.
. Penghitung dua bit: naik kalau diambil, turun kalau nggak, berhenti di 0 dan 3. Tebak "diambil" kalau isinya 2 atau 3. ¦ A two-bit counter: up if taken, down if not, stopping at 0 and 3. Guess "taken" if it holds 2 or 3.
{! (Akurasi untuk cabang acak) Cabang yang diambil dengan peluang $p$, saling bebas, dan $q=1-p$. Penghitung satu bit benar $p^2+q^2$ dari waktu, dan dua bit $\frac{p^3+q^3}{p^2+q^2}$. Keduanya nggak pernah melebihi $\max(p,q)$. ¦ (Accuracy on random branches) A branch taken with probability $p$, independently, and $q=1-p$. A one-bit counter is right $p^2+q^2$ of the time, and a two-bit one $\frac{p^3+q^3}{p^2+q^2}$. Neither ever exceeds $\max(p,q)$.
. **Asumsi:** $0<p<1$ dan sudah jalan lama, jadi penghitungnya di distribusi tetapnya. ¦ **Assumption:** $0<p<1$, and long after the start, so the counter is in its steady distribution.
. Satu bit: tebakannya adalah hasil terakhir. Cocok kalau dua hasil berurutan sama: $p^2+q^2$ ✓. ¦ One bit: the guess is the last outcome. Right if two outcomes in a row agree: $p^2+q^2$ ✓.
. Dua bit: rantai lurus dengan langkah naik $p$ dan turun $q$. Di keadaan tetap arus antar tetangga seimbang, $\pi_ip=\pi_{i+1}q$, jadi $\pi_i\propto r^i$ dengan $r=\frac pq$. ¦ Two bits: a chain in a line with steps up $p$ and down $q$. In steady state the flow between neighbours balances, $\pi_ip=\pi_{i+1}q$, so $\pi_i\propto r^i$ with $r=\frac pq$.
. $\pi_2+\pi_3=\frac{r^2(1+r)}{(1+r)(1+r^2)}=\frac{p^2}{p^2+q^2}$. Benar kalau menebak diambil dan diambil, atau sebaliknya: $p\cdot\frac{p^2}{p^2+q^2}+q\cdot\frac{q^2}{p^2+q^2}$ ✓. ¦ $\pi_2+\pi_3=\frac{r^2(1+r)}{(1+r)(1+r^2)}=\frac{p^2}{p^2+q^2}$. Right if it guesses taken and it is, or the reverse: $p\cdot\frac{p^2}{p^2+q^2}+q\cdot\frac{q^2}{p^2+q^2}$ ✓.
. Tebakan apa pun yang nggak tahu hasil berikutnya benar dengan peluang $xp+(1-x)q\le\max(p,q)$ ✓. $\blacksquare$ ¦ Any guess that does not know the next outcome is right with probability $xp+(1-x)q\le\max(p,q)$ ✓. $\blacksquare$
. **Batas berlakunya:** cabang sungguhan nggak acak. Semua prediktor yang bagus hidup dari situ. ¦ **Where it stops:** real branches are not random. All good predictors live on that.
}
& ak-tebak Akurasi terhadap peluang diambil. Penggeser: bit per penghitung. Garis putus-putus: tebakan tetap yang terbaik. ¦ Accuracy against the chance of being taken. Slider: bits per counter. Dashed: the best fixed guess.
{= Cabang yang diambil 90% dari waktu, acak. Bandingkan satu bit, dua bit, dan selalu menebak "diambil". ¦ A branch taken 90% of the time, at random. Compare one bit, two bits, and always guessing "taken".
. $0.81+0.01=0.82$. $\frac{0.729+0.001}{0.82}=0.890$. Selalu: 0.900. ¦ $0.81+0.01=0.82$. $\frac{0.729+0.001}{0.82}=0.890$. Always: 0.900.
. Jadi kesalahan satu bit hampir dua kali lipat. Bit kedua membuat penghitung tahan terhadap satu kejutan. ¦ So one bit nearly doubles the mistakes. The second bit makes the counter immune to a single surprise.
}
# Loop dan sejarah ¦ Loops and history
{! (Loop) Cabang penutup loop diambil $n-1$ kali lalu nggak diambil sekali, dan loopnya dijalankan berulang-ulang, $n\ge3$. Per putaran penuh, satu bit salah 2 kali dan dua bit salah 1 kali. Kalau prediktornya mengindeks tabelnya dengan $h\ge n-1$ hasil terakhir cabang itu, ia akhirnya nggak pernah salah. ¦ (Loops) A loop's closing branch is taken $n-1$ times and then not taken once, and the loop is run again and again, $n\ge3$. Per full run, one bit is wrong twice and two bits once. If the predictor indexes its table with the last $h\ge n-1$ outcomes of that branch, it is eventually never wrong.
. **Asumsi:** panjang loop selalu sama, dan nggak ada cabang lain di baris tabel yang sama. ¦ **Assumption:** the loop always has the same length, and no other branch shares the table entry.
. Satu bit: salah saat keluar, dan salah lagi di putaran pertama berikutnya karena ingat "nggak" ✓. ¦ One bit: wrong at the exit, and wrong again on the next first round, because it remembers "not taken" ✓.
. Dua bit: saat keluar isinya 3, salah, turun ke 2. Putaran berikutnya masih menebak "diambil", benar, kembali ke 3 (butuh $n-1\ge1$ kali naik) ✓. ¦ Two bits: at the exit it holds 3, is wrong, and falls to 2. The next round still guesses "taken", is right, and returns to 3 (which takes $n-1\ge1$ steps up) ✓.
. Sejarah: $h$ hasil terakhir dari pola periodik dengan satu "nggak" per $n$ langkah menentukan posisinya. Kalau ada "nggak" di antaranya, posisinya adalah jarak darinya. Kalau semuanya "diambil", jaraknya paling sedikit $n-1$ dan itu cuma satu posisi: tepat sebelum keluar ✓. Tiap baris tabel selalu melihat hasil yang sama, jadi penghitungnya jenuh di arah yang benar ✓. $\blacksquare$ ¦ History: the last $h$ outcomes of a periodic pattern with one "not taken" per $n$ steps fix the position. If a "not taken" is among them, the position is the distance from it. If all are "taken", that distance is at least $n-1$, which is a single position: right before the exit ✓. Each table entry always sees the same outcome, so its counter saturates in the right direction ✓. $\blacksquare$
}
$ arch/predict.py
> predict
{= Jelaskan tiga angka: ‹crc› 73.4%, ‹fib› 50.0% untuk dua bit, dan ‹fib› 90.9% dengan sejarah. ¦ Explain three numbers: ‹crc› 73.4%, ‹fib› 50.0% for two bits, and ‹fib› 90.9% with history.
. ‹crc› punya dua cabang di loop dalamnya. Satu mengikuti bit CRC yang acak: 50%. Satu menutup loop 32: $\frac{31}{32}=96.9\%$. Rata-ratanya 73.4% ✓. Nggak ada sejarah yang menolong yang acak. ¦ ‹crc› has two branches in its inner loop. One follows a random CRC bit: 50%. One closes a loop of 32: $\frac{31}{32}=96.9\%$. Their mean is 73.4% ✓. No history helps with the random one.
. ‹fib› punya satu cabang: "$n<2$?". Di pohon rekursinya daun dan simpul hampir bergantian, dan penghitung dua bit yang mulai di tengah bisa salah hampir setiap saat. Separuhnya masih beruntung. ¦ ‹fib› has one branch: "$n<2$?". In its recursion tree leaves and inner nodes nearly alternate, and a two-bit counter hovering in the middle can be wrong almost every time. Half is a lucky result.
. Sejarah 8 hasil terakhir mengenali posisi di pohonnya. Yang tersisa adalah tempat-tempat yang ditentukan oleh sesuatu yang lebih lama dari itu. ¦ A history of the last 8 outcomes recognises the place in the tree. What remains are the places decided by something older than that.
}
# Ukuran yang jujur ¦ An honest measure
. Akurasi menipu. Yang dibayar adalah kesalahan per seribu **instruksi**, dengan $b$ bagian cabang dan $A$ akurasi: ¦ Accuracy misleads. What you pay for is mistakes per thousand **instructions**, with $b$ the share of branches and $A$ the accuracy:
= \text{MPKI}=1000\cdot b\,(1-A)
. Dari 95% ke 97.5% kedengarannya sedikit. Itu memotong separuh dari semua clock yang hilang. ¦ From 95% to 97.5% sounds small. It halves all the clocks lost.
# Tantangan ¦ Challenges
{ (Lawan terburuk) Buktikan: untuk **setiap** prediktor yang deterministik ada deret hasil yang membuatnya salah 100% dari waktu. Apa artinya untuk uji kecepatan dan untuk keamanan? ¦ (The worst opponent) Prove: for **every** deterministic predictor there is a sequence of outcomes that makes it wrong 100% of the time. What does that mean for benchmarks and for security?
. Buat deretnya langkah demi langkah: jalankan prediktornya pada hasil sejauh ini, lihat tebakannya, dan pilih kebalikannya ✓. ¦ Build the sequence step by step: run the predictor on the outcomes so far, see its guess, and choose the opposite ✓.
. Jadi akurasi selalu tentang program tertentu, nggak pernah tentang prediktornya sendiri. Dan penyerang yang tahu prediktornya bisa memaksa salah tebak di tempat yang ia mau. Itu langkah pertama serangan Spectre. $\blacksquare$ ¦ So accuracy is always about particular programs, never about the predictor alone. And an attacker who knows the predictor can force a wrong guess wherever they like. That is the first step of the Spectre attacks. $\blacksquare$
}
{ (Tumpukan kembali) ‹fib› punya satu ‹jalr› untuk kembali, dan dua tempat pemanggil. Target buffer mengingat tujuan terakhir. Kenapa ia sering salah? Rancang tumpukan alamat kembali, dan bilang kapan tumpukan 8 tempat gagal. ¦ (A return stack) ‹fib› has one returning ‹jalr› and two call sites. The target buffer remembers the last target. Why is it often wrong? Design a return-address stack, and say when a stack of 8 places fails.
. Fungsi yang sama kembali ke tempat berbeda tiap kali. "Yang terakhir" cuma benar kalau pemanggilnya sama dua kali berturut-turut. ¦ The same function returns to a different place each time. "The last one" is right only if the caller is the same twice in a row.
. Tumpukan: ‹jal x1› mendorong $pc+4$, ‹jalr x0, 0(x1)› mengambil puncaknya sebagai tebakan. Panggilan dan kembali bersarang, jadi puncaknya selalu benar ✓. ¦ A stack: ‹jal x1› pushes $pc+4$, ‹jalr x0, 0(x1)› pops the top as its guess. Calls and returns are nested, so the top is always right ✓.
. Gagal kalau sarangnya lebih dalam dari 8: yang tertua tertimpa, dan salah tebak muncul saat rekursi sudah naik lebih dari 8 tingkat. Untuk ‹fib(15)› kebanyakan panggilan ada di dekat daun, jadi 8 hampir selalu cukup. Tumpukannya juga harus dipulihkan setelah salah tebak. $\blacksquare$ ¦ It fails if the nesting is deeper than 8: the oldest is overwritten, and wrong guesses appear once the recursion has climbed more than 8 levels. In ‹fib(15)› most calls are near the leaves, so 8 is nearly always enough. The stack must also be repaired after a wrong guess. $\blacksquare$
}
{ (Tabrakan) Sebuah tabel 1024 penghitung tanpa tag dipakai bersama 300 cabang yang tersebar acak. Berapa cabang yang punya baris sendiri? Kapan berbagi baris nggak merugikan? ¦ (Collisions) A table of 1024 counters without tags is shared by 300 branches spread at random. How many branches have an entry of their own? When does sharing do no harm?
. Peluang satu cabang sendirian: $\left(1-\frac1{1024}\right)^{299}=0.747$. Jadi sekitar 224 cabang. ¦ The chance that a branch is alone: $\left(1-\frac1{1024}\right)^{299}=0.747$. So about 224 branches.
. Berbagi nggak merugikan kalau keduanya condong ke arah yang sama. Trik yang dipakai: simpan "cocok dengan arah biasanya" dan bukan "diambil". Karena kebanyakan cabang mengikuti arah biasanya, hampir semua tabrakan jadi ramah. $\blacksquare$ ¦ Sharing does no harm if both lean the same way. A trick in use: store "agrees with its usual direction" instead of "taken". Since most branches follow their usual direction, nearly all collisions become friendly. $\blacksquare$
}
? Cabang acak dengan $p=0.8$. Akurasi penghitung dua bit? ¦ A random branch with $p=0.8$. The accuracy of a two-bit counter?
+ 0.765
- 0.80
- 0.68
- 0.64
^ $\frac{0.512+0.008}{0.68}$.
? Loop 10 putaran dijalankan berkali-kali. Akurasi satu bit dan dua bit untuk cabang penutupnya? ¦ A loop of 10 rounds is run many times. The accuracy of one bit and two bits on its closing branch?
+ 80% dan 90% ¦ 80% and 90%
- 90% dan 95% ¦ 90% and 95%
- 90% dan 100% ¦ 90% and 100%
- 50% dan 90% ¦ 50% and 90%
^ Dua dan satu kesalahan per 10. ¦ Two and one mistakes per 10.
? Kenapa target buffer dibutuhkan kalau arah cabangnya sudah ditebak benar? ¦ Why is a target buffer needed if the direction is already guessed right?
+ Tahap ambil belum melihat instruksinya, jadi belum tahu tujuannya ¦ Fetch has not seen the instruction yet, so it does not know the target
- Tujuannya selalu berubah ¦ The target always changes
- Penghitungnya terlalu lambat ¦ The counter is too slow
- Supaya hemat memori ¦ To save memory
^ Alamat berikutnya harus ada sebelum kata ini selesai dibaca. ¦ The next address must exist before this word has been read.
? 20% cabang, akurasi 96%, 14 clock per kesalahan. Tambahan CPI? ¦ 20% branches, 96% accuracy, 14 clocks per mistake. The added CPI?
+ 0.112
- 0.56
- 2.69
- 0.0112
^ $0.2\cdot0.04\cdot14$.
? Sejarah berapa panjang untuk menebak loop 7 putaran dengan sempurna? ¦ How long a history guesses a loop of 7 rounds perfectly?
+ 6
- 3
- 7
- 14
^ $h\ge n-1$.
? Prediktor mana yang benar lebih dari 50% di cabang yang mengikuti bit acak yang adil? ¦ Which predictor is right more than 50% of the time on a branch that follows fair random bits?
+ Nggak ada ¦ None
- Sejarah global ¦ Global history
- Dua bit ¦ Two bits
- Sejarah sendiri dengan 16 bit ¦ Own history of 16 bits
^ $\max(p,q)=\frac12$. Ganti cabangnya dengan perhitungan tanpa cabang. ¦ $\max(p,q)=\frac12$. Replace the branch by a computation without one.
`),
];
