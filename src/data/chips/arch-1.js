// Constructive computer architecture, part 1: a processor pipeline built step by step. Notation in ../notation.js; code in hdl/arch.
import { lesson } from '../notation.js';

export const ARCH_PIPE = [
lesson('ak-tumbuh', 'ak-prosesor', 'Rangkaian yang tumbuh dengan parameter ¦ Circuits that grow with a parameter', 'Satu deskripsi untuk 4 bit dan 64 bit, dan induksi yang membuktikan semuanya sekaligus. ¦ One description for 4 bits and for 64, and an induction that proves them all at once.', String.raw`
. Di kursus ini kamu membangun prosesor dari kecil sampai punya cache yang koheren. Bagian-bagiannya dipakai ulang di banyak ukuran, jadi kita mulai dari rangkaian yang lebarnya sebuah **parameter**. Mengujinya di semua lebar mustahil. Membuktikannya nggak. ¦ In this course you build a processor from small pieces up to coherent caches. The pieces are reused in many sizes, so we start with circuits whose width is a **parameter**. Testing them at every width is impossible. Proving them is not.
# Rekursi di ruang ¦ Recursion in space
{! (Pohon) Misalkan $\circ$ asosiatif. Definisikan $F_1(x_1)=x_1$ dan $F_n=F_{\lceil n/2\rceil}(\text{kiri})\circ F_{\lfloor n/2\rfloor}(\text{kanan})$. Maka untuk semua $n$: $F_n=x_1\circ\dots\circ x_n$, selnya $n-1$, dan kedalamannya $\lceil\log_2n\rceil$. ¦ (A tree) Let $\circ$ be associative. Define $F_1(x_1)=x_1$ and $F_n=F_{\lceil n/2\rceil}(\text{left})\circ F_{\lfloor n/2\rfloor}(\text{right})$. Then for all $n$: $F_n=x_1\circ\dots\circ x_n$, it has $n-1$ cells, and its depth is $\lceil\log_2n\rceil$.
. **Asumsi:** cuma asosiatif. Komutatif nggak perlu, karena urutannya nggak pernah ditukar. ¦ **Assumption:** only associativity. Commutativity is not needed, since the order never changes.
. Induksi kuat. $n=1$ jelas. Untuk $n>1$ kedua belahan lebih kecil dari $n$, jadi keduanya benar, dan asosiatif membolehkan tanda kurungnya dibuang ✓. ¦ Strong induction. $n=1$ is clear. For $n>1$ both halves are smaller than $n$, so both are right, and associativity lets us drop the brackets ✓.
. Sel: $(\lceil\frac n2\rceil-1)+(\lfloor\frac n2\rfloor-1)+1=n-1$ ✓. ¦ Cells: $(\lceil\frac n2\rceil-1)+(\lfloor\frac n2\rfloor-1)+1=n-1$ ✓.
. Kedalaman: $1+\lceil\log_2\lceil\frac n2\rceil\rceil$. Kalau $2^{k-1}<n\le2^k$ maka $2^{k-2}<\lceil\frac n2\rceil\le2^{k-1}$, jadi jumlahnya $k$ ✓. $\blacksquare$ ¦ Depth: $1+\lceil\log_2\lceil\frac n2\rceil\rceil$. If $2^{k-1}<n\le2^k$ then $2^{k-2}<\lceil\frac n2\rceil\le2^{k-1}$, so the sum is $k$ ✓. $\blacksquare$
. **Batas berlakunya:** untuk operasi yang nggak asosiatif, seperti penjumlahan floating point, pohonnya memberi hasil yang berbeda dari rantainya. ¦ **Where it stops:** for an operation that is not associative, such as floating-point addition, the tree gives a different result from the chain.
}
. Paritas, minimum, "semua nol", dan carry (operasi generate/propagate itu asosiatif) semuanya kasus dari satu bukti ini. ¦ Parity, minimum, "all zero" and carries (the generate/propagate operation is associative) are all cases of this one proof.
# Rekursi di waktu ¦ Recursion in time
. Kalau tempatnya mahal, pakai satu sel berulang kali. Yang menggantikan induksi pada lebar adalah **invarian**: kalimat yang benar di setiap tepi clock. ¦ If space is expensive, use one cell again and again. What replaces induction on width is an **invariant**: a statement that is true at every clock edge.
{! (Booth) Untuk $b$ bertanda $W$ bit, dengan $b_{-1}=0$: $b=\sum_{i=0}^{W-1}(b_{i-1}-b_i)2^i$. Dua digit bersama memberi $b_{2j-1}+b_{2j}-2b_{2j+1}\in\{-2,\dots,2\}$. ¦ (Booth) For a signed $b$ of $W$ bits, with $b_{-1}=0$: $b=\sum_{i=0}^{W-1}(b_{i-1}-b_i)2^i$. Two digits together give $b_{2j-1}+b_{2j}-2b_{2j+1}\in\{-2,\dots,2\}$.
. **Asumsi:** komplemen dua, jadi $b=-b_{W-1}2^{W-1}+\sum_{i<W-1}b_i2^i$, dan $W$ genap untuk yang dua digit. ¦ **Assumption:** two's complement, so $b=-b_{W-1}2^{W-1}+\sum_{i<W-1}b_i2^i$, and an even $W$ for the pairs.
. Kumpulkan $b_i$ di jumlah itu. Untuk $i<W-1$ ia muncul dua kali: $b_i(2^{i+1}-2^i)=b_i2^i$. Untuk $i=W-1$ cuma sekali: $-b_{W-1}2^{W-1}$ ✓. ¦ Collect $b_i$ in that sum. For $i<W-1$ it appears twice: $b_i(2^{i+1}-2^i)=b_i2^i$. For $i=W-1$ only once: $-b_{W-1}2^{W-1}$ ✓.
. Dua digit berurutan: $(b_{2j-1}-b_{2j})+2(b_{2j}-b_{2j+1})$, yaitu bentuk yang diminta ✓. Kelipatan $\pm2$ cuma geseran, jadi nggak perlu mengali tiga. $\blacksquare$ ¦ Two neighbouring digits: $(b_{2j-1}-b_{2j})+2(b_{2j}-b_{2j+1})$, the claimed form ✓. A multiple of $\pm2$ is just a shift, so nothing must be multiplied by three. $\blacksquare$
}
{! (Invarian pengalinya) Sebut $d_j$ digit ke-$j$ dan $s$ banyaknya bit per langkah. Setelah $k$ langkah, isi ‹high› dan $ks$ bit teratas ‹low› bersama adalah $P_k=a\sum_{j<k}d_j2^{sj}$. Jadi setelah $\frac Ws$ langkah hasilnya $ab$. ¦ (The multiplier's invariant) Let $d_j$ be digit $j$ and $s$ the bits per step. After $k$ steps, ‹high› and the top $ks$ bits of ‹low› together hold $P_k=a\sum_{j<k}d_j2^{sj}$. So after $\frac Ws$ steps the result is $ab$.
. **Asumsi:** ‹high› cukup lebar. Dengan $A=2^{W-1}\ge|a|$: $|h|\le\frac{|h|+2A}4$ di titik terburuk memberi $|h|\le\frac23A$, dan ‹sum› paling besar $\frac83A<2^{W+1}$. Itu muat di $W+2$ bit bertanda, dan **nggak** muat di $W+1$. ¦ **Assumption:** ‹high› is wide enough. With $A=2^{W-1}\ge|a|$: $|h|\le\frac{|h|+2A}4$ at worst gives $|h|\le\frac23A$, and ‹sum› is at most $\frac83A<2^{W+1}$. That fits in $W+2$ signed bits, and does **not** fit in $W+1$.
. $k=0$: semuanya nol ✓. ¦ $k=0$: everything is zero ✓.
. Langkah: angka yang tersimpan adalah $h\cdot2^{ks}+(\text{bit yang selesai})$. Menambah $d_ka$ pada $h$ berarti menambah $d_ka2^{sk}$, dan geserannya cuma memindah $s$ bit terbawah dari ‹sum› ke ‹low› tanpa membuang apa pun. Jadi $P_{k+1}=P_k+d_ka2^{sk}$ ✓. $\blacksquare$ ¦ The step: the stored number is $h\cdot2^{ks}+(\text{finished bits})$. Adding $d_ka$ to $h$ adds $d_ka2^{sk}$, and the shift only moves the lowest $s$ bits of ‹sum› into ‹low› without dropping any. So $P_{k+1}=P_k+d_ka2^{sk}$ ✓. $\blacksquare$
}
$ arch/mul.sv
> booth
. Semua pasangan dicoba untuk 4, 6, dan 8 bit. Untuk 32 bit itu butuh $2^{64}$ percobaan, jadi di sana ujiannya cuma sampel, dan yang menjamin adalah invariannya. ¦ All pairs were tried at 4, 6 and 8 bits. At 32 bits that would take $2^{64}$ runs, so there the test is only a sample, and the invariant is what guarantees it.
! Versi pertama kode ini salah di hampir separuh hasil: ‹'0› tanpa tanda di dalam ‹?:› membuat seluruh ekspresinya tak bertanda, jadi ‹m› negatif diperluas dengan nol. Uji lengkap di 4 bit menemukannya dalam sedetik. ¦ The first version of this code was wrong in nearly half of its results: an unsigned ‹'0› inside a ‹?:› made the whole expression unsigned, so a negative ‹m› was extended with zeros. The complete test at 4 bits found it in a second.
{= Tulis $b=-11$ (6 bit) dengan digit Booth, satu dan dua bit. ¦ Write $b=-11$ (6 bits) in Booth digits, one bit and two bits at a time.
. $-11=110101_2$. Dari bawah: $b_0,\dots,b_5=1,0,1,0,1,1$. Digitnya $b_{i-1}-b_i=-1,1,-1,1,-1,0$, dan $-1+2-4+8-16=-11$ ✓. ¦ $-11=110101_2$. From the bottom: $b_0,\dots,b_5=1,0,1,0,1,1$. The digits $b_{i-1}-b_i=-1,1,-1,1,-1,0$, and $-1+2-4+8-16=-11$ ✓.
. Dua bit: $0+1-0=1$, lalu $0+1-0=1$, lalu $0+1-2=-1$. $1+4-16=-11$ ✓. Tiga langkah, bukan enam. ¦ Two bits: $0+1-0=1$, then $0+1-0=1$, then $0+1-2=-1$. $1+4-16=-11$ ✓. Three steps instead of six.
}
{= Pengali 32 bit dengan dua bit per langkah jalan di 200 MHz. Berapa yang kamu butuhkan untuk 100 juta perkalian per detik? ¦ A 32-bit multiplier doing two bits per step runs at 200 MHz. How many do you need for 100 million products per second?
. 16 langkah, dan clock untuk ‹start› bisa dipakai bersama langkah terakhir kalau dirancang begitu. Yang ini nggak: 17 clock. Laju satu pengali $\frac{200}{17}=11.8$ juta per detik. ¦ 16 steps, and a design could let ‹start› share a clock with the last step. This one does not: 17 clocks. One multiplier gives $\frac{200}{17}=11.8$ million per second.
. $\left\lceil\frac{100}{11.8}\right\rceil=9$. Sebuah pohon penuh memberi satu hasil per clock dengan luas sekitar 16 penjumlah. Jadi di laju ini, melipat menghemat hampir separuh. ¦ $\left\lceil\frac{100}{11.8}\right\rceil=9$. A full tree gives one result per clock at the area of about 16 adders. So at this rate folding saves nearly half.
}
# Tantangan ¦ Challenges
{ (Digit yang nol) Untuk $b$ acak, berapa bagian digit Booth dua bit yang nol? Kalau pengalinya bisa melewati digit nol dalam nol clock, berapa langkah rata-rata untuk 32 bit? ¦ (Zero digits) For a random $b$, what share of the two-bit Booth digits is zero? If a multiplier could skip zero digits in no time, how many steps would 32 bits take on average?
. Digitnya nol cuma untuk 000 dan 111 dari delapan pola yang sama mungkin: $\frac14$. Digit pertama punya $b_{-1}=0$: nol cuma untuk 00, dari empat pola, juga $\frac14$ ✓. ¦ A digit is zero only for 000 and 111 out of eight equally likely patterns: $\frac14$. The first digit has $b_{-1}=0$: zero only for 00, out of four patterns, also $\frac14$ ✓.
. Rata-rata $16\cdot\frac34=12$ langkah. Tapi lamanya jadi bergantung data, dan itu masalah untuk kriptografi: waktu membocorkan kuncinya. $\blacksquare$ ¦ $16\cdot\frac34=12$ steps on average. But the time now depends on the data, which is a problem for cryptography: timing leaks the key. $\blacksquare$
}
{ (Pembagi) Register $r=0$, $q=x$ ($W$ bit, tak bertanda). Tiap clock: geser $(r,q)$ ke kiri satu bit, lalu kalau $r\ge d$ kurangi $d$ dan tulis 1 di bit terbawah $q$. Temukan invariannya dan buktikan hasilnya $x=qd+r$ dengan $0\le r<d$. ¦ (A divider) Registers $r=0$, $q=x$ ($W$ bits, unsigned). Each clock: shift $(r,q)$ left by one bit, then if $r\ge d$ subtract $d$ and write 1 into the lowest bit of $q$. Find the invariant and prove the result $x=qd+r$ with $0\le r<d$.
. Setelah $k$ langkah, misalkan $X_k$ adalah $k$ bit teratas $x$ dan $Q_k$ adalah $k$ bit terbawah ‹q›. Invarian: $X_k=Q_kd+r$ dan $0\le r<d$. ¦ After $k$ steps let $X_k$ be the top $k$ bits of $x$ and $Q_k$ the lowest $k$ bits of ‹q›. The invariant: $X_k=Q_kd+r$ and $0\le r<d$.
. Langkah: $X_{k+1}=2X_k+c=2Q_kd+(2r+c)$, dan $2r+c\le2(d-1)+1<2d$. Kalau $2r+c\ge d$, satu pengurangan cukup, dan $Q_{k+1}=2Q_k+1$ ✓. Kalau nggak, $Q_{k+1}=2Q_k$ ✓. ¦ The step: $X_{k+1}=2X_k+c=2Q_kd+(2r+c)$, and $2r+c\le2(d-1)+1<2d$. If $2r+c\ge d$, one subtraction is enough, and $Q_{k+1}=2Q_k+1$ ✓. If not, $Q_{k+1}=2Q_k$ ✓.
. $2r+c$ bisa sampai $2d-1$, jadi $r$ butuh $W+1$ bit. Lupa satu bit itu adalah bug klasik yang baru muncul untuk $d>2^{W-1}$. $\blacksquare$ ¦ $2r+c$ can reach $2d-1$, so $r$ needs $W+1$ bits. Forgetting that one bit is the classic bug that shows only for $d>2^{W-1}$. $\blacksquare$
}
{ (Menghitung nol di depan) Rancang rangkaian rekursif untuk banyaknya nol di depan angka $2^k$ bit, buktikan benar, dan hitung kedalamannya. ¦ (Counting leading zeros) Design a recursive circuit for the number of leading zeros of a $2^k$-bit number, prove it, and find its depth.
. Keluaran: ‹z› (semuanya nol) dan $c$ ($k$ bit, berlaku kalau ‹z› = 0). Untuk dua belahan: kalau kiri nggak semuanya nol, $c=0\,c_{kiri}$; kalau semuanya nol, $c=1\,c_{kanan}$; ‹z› = ‹z›$_{kiri}$ dan ‹z›$_{kanan}$. ¦ Outputs: ‹z› (all zero) and $c$ ($k$ bits, valid if ‹z› = 0). For two halves: if the left is not all zero, $c=0\,c_{left}$; if it is, $c=1\,c_{right}$; ‹z› = ‹z›$_{left}$ and ‹z›$_{right}$.
. Benar: 1 di depan berarti menambah $2^{k-1}$, tepat panjang belahan kiri yang dilewati ✓. Kedalaman: satu mux per tingkat, $k=\log_2n$. ¦ Right: a leading 1 adds $2^{k-1}$, exactly the length of the left half that was skipped ✓. Depth: one mux per level, $k=\log_2n$.
. Ini inti penormalan floating point. $\blacksquare$ ¦ This is the core of normalising a floating-point number. $\blacksquare$
}
? Sifat apa yang dibutuhkan supaya rantai boleh diganti pohon? ¦ Which property allows a chain to be replaced by a tree?
+ Asosiatif ¦ Associativity
- Komutatif ¦ Commutativity
- Punya invers ¦ Having an inverse
- Monoton ¦ Monotonicity
^ Cuma tanda kurungnya yang berubah, bukan urutannya. ¦ Only the brackets change, not the order.
? Pohon untuk minimum dari 100 angka. Pembanding dan tingkat? ¦ A tree for the minimum of 100 numbers. Comparators and levels?
+ 99 dan 7 ¦ 99 and 7
- 100 dan 7 ¦ 100 and 7
- 99 dan 6 ¦ 99 and 6
- 50 dan 7 ¦ 50 and 7
^ $n-1$ dan $\lceil\log_2100\rceil$. ¦ $n-1$ and $\lceil\log_2100\rceil$.
? Digit Booth dua bit untuk pola $b_{2j+1}b_{2j}b_{2j-1}=011$? ¦ The two-bit Booth digit for the pattern $b_{2j+1}b_{2j}b_{2j-1}=011$?
+ 2
- 3
- 1
- $-1$
^ $1+1-0$.
? Kenapa ‹high› punya $W+2$ bit, bukan $W+1$, di versi dua bit? ¦ Why does ‹high› have $W+2$ bits and not $W+1$ in the two-bit version?
+ Jumlah sementaranya bisa sampai $\frac83\cdot2^{W-1}$ ¦ The intermediate sum can reach $\frac83\cdot2^{W-1}$
- Untuk menyimpan carry terakhir ¦ To store the last carry
- Karena hasilnya $2W$ bit ¦ Because the result has $2W$ bits
- Supaya $W$ boleh ganjil ¦ So that $W$ may be odd
^ Itu lebih dari $2^W$, batas bilangan bertanda $W+1$ bit. ¦ That exceeds $2^W$, the limit of a signed number of $W+1$ bits.
? Apa peran invarian di rangkaian berulang? ¦ What does the invariant do for an iterative circuit?
+ Menggantikan induksi pada lebar dengan induksi pada clock ¦ It replaces induction on width by induction on clocks
- Mempercepat clock ¦ It speeds up the clock
- Mengurangi register ¦ It reduces registers
- Membuat uji lengkap di 32 bit mungkin ¦ It makes a complete test at 32 bits possible
^ Benar di awal, tetap benar tiap langkah, jadi benar di akhir. ¦ True at the start, kept by each step, so true at the end.
? Uji lengkap di 8 bit lulus. Apa yang boleh kamu simpulkan untuk 32 bit? ¦ The complete test at 8 bits passes. What may you conclude for 32 bits?
+ Belum apa-apa tanpa argumen yang berlaku untuk semua lebar ¦ Nothing yet, without an argument that holds for all widths
- Benar juga ¦ It is right as well
- Benar kecuali untuk bilangan negatif ¦ It is right except for negative numbers
- Benar kalau clocknya lebih lambat ¦ It is right with a slower clock
^ Misalnya penghitung langkahnya bisa kekurangan bit persis di 32. ¦ For example the step counter may run out of bits exactly at 32.
`),

lesson('ak-aturan', 'ak-prosesor', 'Aturan yang jalan bersamaan ¦ Rules that run at the same time', 'Semua register berubah di tepi clock yang sama. Kapan itu sama artinya dengan "satu per satu"? ¦ All registers change at the same clock edge. When does that mean the same as "one at a time"?', String.raw`
. Pipeline adalah beberapa kegiatan yang jalan bersamaan: mengambil, menghitung, menulis. Memikirkan semuanya sekaligus itu sulit. Memikirkan **satu kegiatan pada satu waktu** itu mudah. Jadi kita mencari syarat supaya keduanya sama. ¦ A pipeline is several activities running at once: fetching, computing, writing. Thinking about all of them together is hard. Thinking about **one activity at a time** is easy. So we look for the condition that makes the two agree.
# Aturan atomik ¦ Atomic rules
. **Aturan** adalah syarat dan perubahan: "kalau FIFO nggak kosong, ambil kepalanya dan tulis ke register". Dalam satu clock, semua aturan yang jalan membaca nilai **lama**, lalu semua tulisannya masuk di tepi clock. Kalau dua aturan menulis register yang sama, rangkaiannya harus memilih satu. ¦ A **rule** is a condition and a change: "if the FIFO is not empty, take its head and write it to the register". Within a clock all rules that fire read the **old** values, and all their writes land at the clock edge. If two rules write the same register, the circuit must pick one.
{! (Urutan serial) Buat panah $i\to j$ kalau aturan $i$ membaca register yang ditulis aturan $j$. Kalau graf panahnya nggak punya lingkaran, jalan bersamaan sama hasilnya dengan jalan satu per satu, di urutan mana pun yang mengikuti panah, dengan tulisan yang lebih belakang menang. ¦ (A serial order) Draw an arrow $i\to j$ if rule $i$ reads a register that rule $j$ writes. If the graph has no cycle, firing together gives the same result as firing one at a time, in any order that follows the arrows, with later writes winning.
. **Asumsi:** syarat tiap aturan dihitung sebagai bacaan juga. ¦ **Assumption:** what a rule's condition looks at counts as a read as well.
. Graf tanpa lingkaran punya urutan yang mengikuti semua panah. Jalankan aturannya dalam urutan itu. Klaim: setiap aturan $i$ masih membaca nilai lama. ¦ A graph without cycles has an order that follows all arrows. Run the rules in that order. Claim: each rule $i$ still reads old values.
. Kalau nggak, ada $j$ yang jalan lebih dulu dan menulis sesuatu yang dibaca $i$. Tapi itu berarti $i\to j$, jadi $i$ jalan sebelum $j$. Bertentangan ✓. ¦ If not, some $j$ ran earlier and wrote something that $i$ reads. But that means $i\to j$, so $i$ runs before $j$. A contradiction ✓.
. Bacaannya sama, jadi tulisannya sama, dan tulisan terakhir per register sama ✓. $\blacksquare$ ¦ Equal reads give equal writes, and the last write to each register agrees ✓. $\blacksquare$
. **Batas berlakunya:** syaratnya cukup, tapi nggak perlu. Dua aturan yang saling membaca kadang tetap cocok secara kebetulan. Alat sintesis memakai syarat yang aman ini. ¦ **Where it stops:** the condition is sufficient, not necessary. Two rules that read each other sometimes agree by luck. Synthesis tools use this safe condition.
}
$ arch/rules.py
> serial
. Baris pertama adalah pertukaran. Di perangkat keras ia bekerja dengan sempurna, tapi nggak ada urutan satu per satu yang memberi hasil itu. Kalau kamu berpikir dalam aturan, pertukaran harus jadi **satu** aturan. ¦ The first line is a swap. In hardware it works perfectly, yet no one-at-a-time order gives that result. If you think in rules, a swap must be **one** rule.
{= Lihat baris dengan tiga aturan. Kenapa ‹x = y, y = z, z = x› gagal, padahal tiap pasangnya boleh? ¦ Look at the lines with three rules. Why does ‹x = y, y = z, z = x› fail although each pair is allowed?
. Panahnya: $A$ membaca ‹y› yang ditulis $B$: $A\to B$. $B$ membaca ‹z› yang ditulis $C$: $B\to C$. $C$ membaca ‹x› yang ditulis $A$: $C\to A$. Lingkaran. ¦ The arrows: $A$ reads ‹y›, written by $B$: $A\to B$. $B$ reads ‹z›, written by $C$: $B\to C$. $C$ reads ‹x›, written by $A$: $C\to A$. A cycle.
. Buang satu bacaan (‹z = 0›) dan yang tersisa $A\to B\to C$. Jadi memeriksa pasangan saja nggak cukup: lihat seluruh grafnya. ¦ Drop one read (‹z = 0›) and $A\to B\to C$ is left. So checking pairs is not enough: look at the whole graph.
}
# FIFO di antara tahap ¦ FIFOs between stages
. Pipeline **elastis** menaruh FIFO kecil di antara tahapnya, dan tiap tahap adalah aturan: jalan kalau masukannya ada dan keluarannya muat. Kebenarannya nggak bergantung pada siapa yang lambat. ¦ An **elastic** pipeline puts small FIFOs between its stages, and each stage is a rule: fire if there is input and room for output. Being right does not depend on who is slow.
{! (Nggak ada yang hilang atau ganda) Untuk setiap FIFO, di setiap tepi clock: urutan yang pernah masuk = urutan yang pernah keluar, disambung isi FIFO. ¦ (Nothing lost, nothing doubled) For every FIFO at every clock edge: the sequence that ever entered = the sequence that ever left, followed by the contents.
. **Asumsi:** masuk cuma kalau ada tempat, keluar cuma kalau ada isi, dan yang keluar adalah yang tertua. ¦ **Assumption:** entering only with room, leaving only with contents, and the oldest leaves.
. Awalnya ketiganya kosong ✓. Empat kemungkinan per clock: ¦ At the start all three are empty ✓. Four cases per clock:
* Diam: nggak ada yang berubah ✓. ¦ Idle: nothing changes ✓.
* Masuk $v$: ruas kiri dan isi sama-sama bertambah $v$ di belakang ✓. ¦ $v$ enters: the left side and the contents both gain $v$ at the end ✓.
* Keluar: kepala isi pindah ke belakang urutan keluar. Sambungannya tetap ✓. ¦ One leaves: the head of the contents moves to the end of what left. The joined sequence is unchanged ✓.
* Keduanya: kerjakan satu, lalu yang lain ✓. $\blacksquare$ ¦ Both: do one, then the other ✓. $\blacksquare$
}
| FIFO 1 tempat ¦ One-place FIFO | Boleh bersamaan kalau ¦ Both may happen when | Sama dengan urutan ¦ Same as the order | Harganya ¦ The price
| Biasa ¦ Plain | Nggak pernah ¦ Never | – | Laju paling tinggi ½ ¦ Rate at most ½
| Pipeline | Penuh ¦ Full | Keluar, lalu masuk ¦ Leave, then enter | ‹ready› merambat ke belakang ¦ ‹ready› ripples backwards
| Bypass | Kosong ¦ Empty | Masuk, lalu keluar ¦ Enter, then leave | ‹valid› merambat ke depan ¦ ‹valid› ripples forwards
. [Skid buffer](#/chips/lessons/sk-kabel) dengan dua tempat memotong kedua rambatan itu. ¦ The [skid buffer](#/chips/lessons/sk-kabel) with two places cuts both ripples.
{= Lima tahap disambung empat FIFO pipeline satu tempat. Tahap terakhir lambat 1 dari 4 clock secara teratur. Berapa laju seluruhnya, dan apa bedanya dengan FIFO biasa? ¦ Five stages are joined by four one-place pipeline FIFOs. The last stage pauses in 1 of every 4 clocks. What is the overall rate, and how do plain FIFOs differ?
. FIFO pipeline: tiap clock tahap terakhir jalan, semua di belakangnya ikut maju. Laju $\frac34$. ¦ Pipeline FIFOs: whenever the last stage fires, everything behind it moves up. Rate $\frac34$.
. FIFO biasa satu tempat: masuk dan keluar bergantian, jadi paling cepat $\frac12$, berapa pun cepatnya tahap terakhir. ¦ Plain one-place FIFOs: entering and leaving take turns, so at most $\frac12$, however fast the last stage is.
}
& ak-tumpang Banyaknya urutan serial yang mungkin untuk $n$ aturan, dalam $\log_{10}$, kalau panahnya membagi mereka jadi rantai sepanjang $k$. Penggeser: $k$. Yang tersisa pun semuanya memberi hasil yang sama. ¦ The number of serial orders for $n$ rules, as $\log_{10}$, when the arrows split them into chains of length $k$. Slider: $k$. All that remain give the same result.
# Tantangan ¦ Challenges
{ (Register file) Aturan ‹decode› membaca register dan aturan ‹write back› menulisnya, di clock yang sama. Urutan serial mana yang diberikan register biasa? Apa yang harus ditambahkan supaya urutannya terbalik, dan apa gunanya? ¦ (The register file) A ‹decode› rule reads registers and a ‹write back› rule writes them in the same clock. Which serial order do plain registers give? What must be added to reverse it, and what is that good for?
. ‹decode› membaca yang ditulis ‹write back›: panah ‹decode› → ‹write back›. Jadi seolah ‹decode› dulu: ia melihat nilai lama. ¦ ‹decode› reads what ‹write back› writes: an arrow ‹decode› → ‹write back›. So it is as if ‹decode› came first: it sees the old value.
. Untuk urutan terbalik, bacaan harus melihat tulisan yang sedang terjadi: bandingkan nomor registernya dan pilih data baru dengan mux. Itulah **bypass**. Ia menghemat satu clock menunggu per instruksi yang bergantung. $\blacksquare$ ¦ For the reverse order a read must see the write in progress: compare the register numbers and select the new data with a mux. That is a **bypass**. It saves one clock of waiting per dependent instruction. $\blacksquare$
}
{ (Prioritas) Penjadwal memeriksa aturan dari prioritas tertinggi, dan memilih setiap aturan yang nggak berkonflik dengan yang sudah terpilih. Buktikan: selama ada aturan yang siap, paling sedikit satu jalan. Beri contoh sebuah aturan yang siap selamanya tapi nggak pernah jalan. ¦ (Priorities) A scheduler goes through the rules from the highest priority, picking each that does not conflict with those already picked. Prove: as long as some rule is ready, at least one fires. Give a rule that is ready forever and never fires.
. Aturan siap dengan prioritas tertinggi nggak mungkin berkonflik dengan yang lebih dulu, karena belum ada ✓. Jadi sistemnya nggak macet oleh penjadwal. ¦ The ready rule of the highest priority cannot conflict with an earlier pick, since there is none ✓. So the scheduler never causes a deadlock.
. $A$: ‹c = c + 1›, selalu siap. $B$: ‹c = 0›, juga selalu siap. Keduanya menulis dan $A$ membaca ‹c›; kalau penjadwalnya menganggap itu konflik, $B$ di bawah $A$ kelaparan. Obatnya prioritas bergilir. $\blacksquare$ ¦ $A$: ‹c = c + 1›, always ready. $B$: ‹c = 0›, always ready too. Both write and $A$ reads ‹c›; if the scheduler treats that as a conflict, $B$ starves below $A$. The cure is a rotating priority. $\blacksquare$
}
{ (Lingkaran FIFO) $N$ tahap disusun melingkar dengan FIFO **pipeline** satu tempat, dan semuanya penuh. Apa yang terjadi di rangkaiannya, dan di aturannya? ¦ (A ring of FIFOs) $N$ stages form a ring with one-place **pipeline** FIFOs, all of them full. What happens in the circuit, and in the rules?
. Tiap tahap butuh "keluar" dari FIFO di depannya terjadi lebih dulu. Panahnya melingkar, jadi nggak ada urutan serial yang memajukan semuanya sekaligus. Satu per satu pun mustahil: tahap mana pun yang jalan duluan mendapati FIFO di depannya penuh. ¦ Each stage needs "leave" of the FIFO ahead to come first. The arrows form a cycle, so no serial order moves them all. One at a time is impossible too: whichever stage goes first finds the FIFO ahead full.
. Di rangkaiannya itu lingkaran kombinasional: ‹ready› bergantung pada dirinya sendiri. Nilai 1 dan 0 sama-sama konsisten, dan simulator memberi ‹x›. ¦ In the circuit it is a combinational loop: ‹ready› depends on itself. Both 1 and 0 are consistent, and a simulator gives ‹x›.
. Obatnya: sediakan paling sedikit satu tempat kosong. Router di [jaringan chip](#/chips/lessons/sk-jaringan) memakai aturan yang sama. $\blacksquare$ ¦ The cure: keep at least one place empty. Routers in [networks on a chip](#/chips/lessons/sk-jaringan) use the same rule. $\blacksquare$
}
? Dua aturan jalan di clock yang sama. Nilai mana yang mereka baca? ¦ Two rules fire in the same clock. Which values do they read?
+ Nilai dari sebelum tepi clock ¦ The values from before the clock edge
- Nilai yang baru ditulis aturan pertama ¦ The value just written by the first
- Nilai acak ¦ Random values
- Nilai dari dua clock sebelumnya ¦ The values from two clocks ago
^ Itu arti ‹<=›. ¦ That is what ‹<=› means.
? $A$: ‹x = x + 1›, $B$: ‹y = x›. Urutan serial yang sama hasilnya? ¦ $A$: ‹x = x + 1›, $B$: ‹y = x›. Which serial order agrees?
+ $B$ lalu $A$ ¦ $B$ then $A$
- $A$ lalu $B$ ¦ $A$ then $B$
- Keduanya ¦ Both
- Nggak ada ¦ None
^ $B$ harus membaca ‹x› sebelum ditambah. ¦ $B$ must read ‹x› before it is incremented.
? Kenapa pertukaran ‹x = y› dan ‹y = x› harus jadi satu aturan? ¦ Why must the swap ‹x = y› and ‹y = x› be one rule?
+ Sebagai dua aturan, panahnya melingkar ¦ As two rules, their arrows form a cycle
- Register nggak bisa ditulis dua kali ¦ A register cannot be written twice
- Perangkat keras nggak bisa menukar ¦ Hardware cannot swap
- Karena butuh register ketiga ¦ Because a third register is needed
^ Satu aturan boleh membaca dan menulis keduanya. ¦ One rule may read and write both.
? FIFO satu tempat yang biasa. Laju tertingginya? ¦ A plain one-place FIFO. Its highest rate?
+ Setengah data per clock ¦ Half an item per clock
- Satu data per clock ¦ One item per clock
- Dua data per clock ¦ Two items per clock
- Seperempat data per clock ¦ A quarter item per clock
^ Mengisi dan mengosongkan bergantian. ¦ Filling and emptying take turns.
? Apa yang dibuktikan "yang masuk = yang keluar + isi"? ¦ What does "entered = left + contents" prove?
+ Nggak ada data yang hilang, ganda, atau tertukar ¦ No item is lost, doubled or swapped
- Pipeline nggak pernah macet ¦ The pipeline never gets stuck
- Lajunya penuh ¦ The rate is full
- FIFO-nya nggak pernah penuh ¦ The FIFO is never full
^ Kemajuan butuh argumen sendiri. ¦ Progress needs an argument of its own.
? Bypass pada register file mengubah urutan serial jadi? ¦ A bypass in the register file changes the serial order to?
+ Menulis dulu, lalu membaca ¦ Write first, then read
- Membaca dulu, lalu menulis ¦ Read first, then write
- Nggak ada urutan ¦ No order
- Bergantung data ¦ Depends on the data
^ Pembaca melihat nilai yang sedang ditulis. ¦ The reader sees the value being written.
`),

lesson('ak-satu', 'ak-prosesor', 'Kapan sebuah prosesor benar? ¦ When is a processor right?', 'Definisi benar yang bisa diperiksa mesin, dan model acuan yang membandingkan setiap instruksi. ¦ A definition of right that a machine can check, and a reference model that compares every instruction.', String.raw`
. [Proyek 2](#/chips/lessons/cpu-riscv) punya prosesor satu siklus. Sebelum memecahnya jadi pipeline, kita butuh jawaban yang tajam untuk pertanyaan: **benar terhadap apa?** Pipeline punya lima instruksi setengah jadi. ISA nggak kenal hal seperti itu. ¦ [Project 2](#/chips/lessons/cpu-riscv) has a one-cycle processor. Before breaking it into a pipeline, we need a sharp answer to the question: **right compared with what?** A pipeline holds five half-finished instructions. The ISA knows no such thing.
# ISA sebagai mesin ¦ The ISA as a machine
. ISA adalah mesin sederhana: keadaannya PC, 31 register, dan memori, dan satu langkahnya satu instruksi. Sebut langkah itu $\delta$. Perangkat kerasnya mesin lain dengan keadaan yang jauh lebih banyak, dan satu langkahnya satu clock. ¦ The ISA is a simple machine: its state is the PC, 31 registers and memory, and one step is one instruction. Call that step $\delta$. The hardware is another machine with far more state, and one step is one clock.
{! (Penyempurnaan) Misalkan ada fungsi $f$ dari keadaan perangkat keras ke keadaan ISA sehingga keadaan awalnya cocok, dan tiap clock $s\to s'$ memenuhi $f(s')=f(s)$ atau $f(s')=\delta(f(s))$. Maka apa pun yang dilihat program di $f(s)$ adalah salah satu keadaan yang dilalui ISA, dan urutannya sama. ¦ (Refinement) Suppose there is a function $f$ from hardware states to ISA states such that the initial states match and every clock $s\to s'$ satisfies $f(s')=f(s)$ or $f(s')=\delta(f(s))$. Then whatever a program sees in $f(s)$ is one of the states the ISA goes through, in the same order.
. **Asumsi:** $\delta$ deterministik, dan paling banyak satu instruksi selesai per clock. ¦ **Assumption:** $\delta$ is deterministic, and at most one instruction finishes per clock.
. Induksi pada clock. Klaim: $f(s_t)=\delta^{k_t}(f(s_0))$ dengan $k_t$ yang nggak pernah turun. Awalnya $k_0=0$ ✓. ¦ Induction on clocks. Claim: $f(s_t)=\delta^{k_t}(f(s_0))$ with a $k_t$ that never falls. At the start $k_0=0$ ✓.
. Clock berikutnya memberi $k_{t+1}=k_t$ atau $k_t+1$ ✓. $\blacksquare$ ¦ The next clock gives $k_{t+1}=k_t$ or $k_t+1$ ✓. $\blacksquare$
. **Batas berlakunya:** prosesor yang diam selamanya juga memenuhinya. Kemajuan ("$k_t$ tumbuh tanpa batas") harus dibuktikan terpisah. ¦ **Where it stops:** a processor that stays still forever satisfies it as well. Progress ("$k_t$ grows without bound") needs its own proof.
}
. Untuk pipeline, $f$ yang paling mudah adalah: **buang semua yang belum selesai**. PC-nya adalah PC instruksi tertua yang belum commit. Jadi cukup melihat satu titik, tempat instruksi selesai, dan membandingkan di sana. ¦ For a pipeline the easiest $f$ is: **throw away everything unfinished**. The PC is that of the oldest instruction that has not committed. So it is enough to watch one point, where instructions finish, and compare there.
# Model acuan ¦ The reference model
$ arch/rv.py
. Model ini ditulis dari manual, bukan dari RTL. Ia juga punya assembler kecil dan pembuat program acak. ‹run.py› menjalankan RTL, mencatat tiap commit, dan mencocokkannya satu per satu. ¦ This model was written from the manual, not from the RTL. It also has a small assembler and a generator of random programs. ‹run.py› runs the RTL, records every commit, and compares one by one.
> pipe_random
. Baris terakhir adalah bug yang sengaja dimasukkan. Bug itu [punya ceritanya sendiri](#/chips/lessons/ak-trap): versi pertama uji ini **nggak** menemukannya. ¦ The last line is a bug put in on purpose. It [has a story of its own](#/chips/lessons/ak-trap): the first version of this test did **not** find it.
{! (Berapa lama mengujinya?) Kalau sebuah bug muncul dengan peluang $p$ per instruksi, saling bebas, peluang $N$ instruksi melewatkannya $(1-p)^N\le e^{-pN}$. Untuk keyakinan $1-\epsilon$ cukup $N=\frac1p\ln\frac1\epsilon$. ¦ (How long to test?) If a bug shows with probability $p$ per instruction, independently, $N$ instructions miss it with probability $(1-p)^N\le e^{-pN}$. For confidence $1-\epsilon$ it is enough to run $N=\frac1p\ln\frac1\epsilon$.
. **Asumsi:** pembuat program bisa memicunya sama sekali, $p>0$. ¦ **Assumption:** the generator can trigger it at all, $p>0$.
. $\ln(1-p)\le-p$ karena $\ln$ cekung dan garis singgungnya di 1 ada di atasnya ✓. Kalikan $N$ dan pangkatkan ✓. $\blacksquare$ ¦ $\ln(1-p)\le-p$ since $\ln$ is concave and lies below its tangent at 1 ✓. Multiply by $N$ and exponentiate ✓. $\blacksquare$
. **Batas berlakunya:** untuk $p=0$ nggak ada jumlah yang cukup. Kebanyakan bug yang lolos ke silikon masuk golongan itu: pembuat programnya nggak pernah membuat situasinya. ¦ **Where it stops:** for $p=0$ no number is enough. Most bugs that reach silicon are of that kind: the generator never creates the situation.
}
{= Sebuah bug bypass butuh: instruksi menulis register, dan instruksi tepat sesudahnya membaca register itu di ‹rs2›. Bandingkan pembuat program yang memakai 32 register dengan yang memakai 8. ¦ A bypass bug needs: an instruction writes a register, and the very next one reads that register in ‹rs2›. Compare a generator that uses 32 registers with one that uses 8.
. Peluang nomornya cocok $\frac1{32}$ dan $\frac18$. Misalkan 70% instruksi menulis dan 50% membaca ‹rs2›: $p=0.35\cdot\frac1{32}=1.1\%$ dan $4.4\%$. ¦ The numbers match with probability $\frac1{32}$ and $\frac18$. Say 70% of instructions write and 50% read ‹rs2›: $p=0.35\cdot\frac1{32}=1.1\%$ and $4.4\%$.
. Untuk $\epsilon=10^{-6}$: 1263 dan 316 instruksi. Untuk bug yang butuh **tiga** kecocokan sekaligus bedanya jadi $4^3=64$ kali. Itu alasan ‹noise› cuma memakai ‹x0› sampai ‹x7›. ¦ For $\epsilon=10^{-6}$: 1263 and 316 instructions. For a bug that needs **three** matches at once the gap becomes $4^3=64$ times. That is why ‹noise› only uses ‹x0› to ‹x7›.
}
# Beberapa siklus per instruksi ¦ Several cycles per instruction
. Memori sungguhan menjawab satu clock kemudian. Jadi prosesor paling sederhana di atas block RAM jalan bertahap: ambil, baca register, hitung, akses memori, tulis. Tiap instruksi cuma memakai tahap yang ia butuhkan. ¦ Real memory answers one clock later. So the simplest processor on block RAM goes step by step: fetch, read registers, compute, access memory, write. Each instruction uses only the steps it needs.
. Untuk $N$ instruksi dengan periode $T$: ¦ For $N$ instructions with period $T$:
= t=N\cdot\text{CPI}\cdot T
{= Tundaan: memori 4 ns, baca register dan dekode 2 ns, ALU 3 ns, tulis 1 ns. Bandingkan satu siklus dengan bertahap (periode = tahap terpanjang). Campuran: 20% load (5 tahap), 10% store (4), 15% cabang (3), sisanya 4 tahap. ¦ Delays: memory 4 ns, register read and decode 2 ns, ALU 3 ns, write 1 ns. Compare one cycle with step by step (period = longest step). The mix: 20% loads (5 steps), 10% stores (4), 15% branches (3), the rest 4 steps.
. Satu siklus: load menentukan, $4+2+3+4+1=14$ ns per instruksi. ¦ One cycle: the load decides, $4+2+3+4+1=14$ ns per instruction.
. Bertahap: $T=4$ ns, CPI $=0.2\cdot5+0.1\cdot4+0.15\cdot3+0.55\cdot4=4.05$, jadi 16.2 ns. **Lebih lambat.** Tahapnya nggak rata, dan tiap instruksi membayar tahap terpanjang berkali-kali. ¦ Step by step: $T=4$ ns, CPI $=0.2\cdot5+0.1\cdot4+0.15\cdot3+0.55\cdot4=4.05$, so 16.2 ns. **Slower.** The steps are uneven, and each instruction pays for the longest several times.
. Untungnya baru datang kalau tahap-tahap itu bekerja untuk instruksi yang **berbeda** di waktu yang sama. ¦ The gain only comes when those steps work on **different** instructions at the same time.
}
# Tantangan ¦ Challenges
{ (Menambah instruksi) Tambahkan ‹min rd, rs1, rs2› (bertanda) ke prosesor dan ke model. Bagian mana yang berubah? Uji apa yang harus kamu tambahkan supaya sebuah kesalahan pasti ketemu? ¦ (Adding an instruction) Add a signed ‹min rd, rs1, rs2› to the processor and the model. Which parts change? What must the test gain so that a mistake is sure to be found?
. Pengodean: pakai tempat yang masih ilegal, ‹funct7› = 5 dan ‹funct3› = 4 seperti ekstensi Zbb. Dekoder berhenti menganggapnya ilegal, dan ALU mendapat satu mux: pembanding bertandanya sudah ada untuk ‹slt›. ¦ Encoding: use a place that is still illegal, ‹funct7› = 5 and ‹funct3› = 4 as in the Zbb extension. The decoder stops calling it illegal, and the ALU gains one mux: the signed comparator is already there for ‹slt›.
. Model: satu baris. Pembuat program: ‹min› harus ada di daftarnya, kalau nggak $p=0$. Kasus tepi: operand yang sama, dan tanda yang berbeda. $\blacksquare$ ¦ Model: one line. Generator: ‹min› must join its list, or else $p=0$. Edge cases: equal operands, and different signs. $\blacksquare$
}
{ (Mengodekan) Kodekan ‹sw x10, 4(x2)› dengan tangan. Lalu hitung: kalau kamu mengisi memori program dengan 32 bit acak, berapa persen yang merupakan instruksi legal di prosesor ini, tanpa menghitung CSR? ¦ (Encoding) Encode ‹sw x10, 4(x2)› by hand. Then find: if you fill program memory with random 32-bit words, what percentage are legal instructions on this processor, leaving out the CSR ones?
. Hasilnya ‹0000000 01010 00010 010 00100 0100011› = ‹0x00A12223› ✓. ¦ The result: ‹0000000 01010 00010 010 00100 0100011› = ‹0x00A12223› ✓.
. Dalam satuan $2^{22}$: enam ‹addi› dan kawan-kawan 6, ‹lw› 1, ‹sw› 1, cabang 6, ‹jalr› 1, lalu ‹lui›, ‹auipc›, ‹jal› masing-masing 8. Yang memakai ‹funct7›: $10+3$ kali $2^{15}$, yaitu 0.10. ¦ In units of $2^{22}$: six of the ‹addi› kind 6, ‹lw› 1, ‹sw› 1, branches 6, ‹jalr› 1, then ‹lui›, ‹auipc›, ‹jal› 8 each. Those with ‹funct7›: $10+3$ times $2^{15}$, which is 0.10.
. $\frac{39.1}{1024}=3.8\%$. Dan 61% dari itu cuma ‹lui›, ‹auipc›, atau ‹jal›. Bit acak adalah pembuat program yang buruk. $\blacksquare$ ¦ $\frac{39.1}{1024}=3.8\%$. And 61% of those are just ‹lui›, ‹auipc› or ‹jal›. Random bits make a poor generator. $\blacksquare$
}
{ (Dua di satu clock) Sebuah prosesor bisa menyelesaikan sampai dua instruksi per clock. Bagaimana syarat di bukti penyempurnaan berubah? Apa yang bisa salah kalau pembandingnya cuma melihat keadaan akhir tiap clock? ¦ (Two in one clock) A processor may finish up to two instructions per clock. How does the condition in the refinement proof change? What can go wrong if the checker only looks at the final state of each clock?
. Syaratnya: $f(s')=\delta^j(f(s))$ dengan $j\in\{0,1,2\}$, dan perangkat kerasnya **memberitahu** $j$. Induksinya sama ✓. ¦ The condition: $f(s')=\delta^j(f(s))$ with $j\in\{0,1,2\}$, and the hardware **reports** $j$. The induction is the same ✓.
. Kalau keduanya menulis register yang sama, tulisan pertama nggak pernah terlihat. Untuk satu inti itu nggak apa-apa. Untuk dua ‹store› ke alamat yang sama, inti lain bisa melihat bedanya. $\blacksquare$ ¦ If both write the same register, the first write is never seen. For one core that is fine. For two stores to the same address, another core can see the difference. $\blacksquare$
}
? Fungsi $f$ untuk pipeline di materi ini? ¦ The function $f$ for the pipeline in this lesson?
+ Buang semua instruksi yang belum commit ¦ Drop all instructions that have not committed
- Ambil PC yang sedang diambil ¦ Take the PC being fetched
- Selesaikan dulu semua instruksinya dalam satu clock ¦ Finish all instructions in one clock
- Salin semua register pipeline ¦ Copy all pipeline registers
^ Keadaan yang tersisa tepat sama dengan keadaan ISA. ¦ What remains is exactly an ISA state.
? Sebuah prosesor yang nggak pernah commit memenuhi syarat penyempurnaan. Artinya? ¦ A processor that never commits satisfies the refinement condition. So?
+ Kemajuan harus diperiksa terpisah ¦ Progress must be checked separately
- Buktinya salah ¦ The proof is wrong
- Prosesor itu benar dan berguna ¦ That processor is right and useful
- $f$ harus satu-satu ¦ $f$ must be one-to-one
^ Penyempurnaan cuma melarang langkah yang salah. ¦ Refinement only forbids wrong steps.
? Bug muncul sekali per 50 ribu instruksi. Berapa instruksi untuk keyakinan 99%? ¦ A bug shows once per 50 thousand instructions. How many for 99% confidence?
+ 230 ribu ¦ 230 thousand
- 50 ribu ¦ 50 thousand
- 100 ribu ¦ 100 thousand
- 5 juta ¦ 5 million
^ $50000\cdot\ln100$.
? Kenapa model acuan nggak boleh disalin dari RTL? ¦ Why must the reference model not be copied from the RTL?
+ Salah paham yang sama akan ada di keduanya ¦ The same misunderstanding would be in both
- Python lebih lambat ¦ Python is slower
- RTL nggak punya register ¦ RTL has no registers
- Hak ciptanya beda ¦ The copyright differs
^ Dua sumber yang bebas baru bisa saling mengoreksi. ¦ Only independent sources can correct each other.
? Kenapa mesin bertahap di contoh lebih lambat dari yang satu siklus? ¦ Why was the step-by-step machine in the example slower than the one-cycle one?
+ Tiap tahap membayar periode tahap terpanjang ¦ Every step pays the period of the longest one
- Memorinya dibaca dua kali ¦ Memory is read twice
- CPI-nya 1 ¦ Its CPI is 1
- ALU-nya lebih lambat ¦ Its ALU is slower
^ $4.05\cdot4>14$.
? Membandingkan tiap commit, bukan cuma memori di akhir, menguntungkan karena? ¦ Comparing every commit, not only the final memory, helps because?
+ Ia menunjuk instruksi pertama yang salah ¦ It points at the first wrong instruction
- Ia lebih cepat ¦ It is faster
- Ia nggak butuh model ¦ It needs no model
- Ia membuktikan RTL-nya benar ¦ It proves the RTL right
^ Dan kesalahan yang nanti tertimpa tetap ketahuan. ¦ And mistakes that are overwritten later are still caught.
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
