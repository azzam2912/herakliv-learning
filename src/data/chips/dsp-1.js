// Signal processing in hardware, part 1: numbers and filters. Notation in ../notation.js; code in hdl/dsp.
import { lesson } from '../notation.js';

export const HARD_NUMBERS = [
lesson('dh-tetap', 'dh-angka', 'Titik tetap ¦ Fixed point', 'Pecahan tanpa floating point: di mana komanya, dan berapa galat yang kamu izinkan. ¦ Fractions without floating point: where the point sits, and how much error you allow.', String.raw`
. Di prosesor kamu menulis ‹float› dan lupa. Di perangkat keras, satu pengali floating point memakan tempat beberapa pengali bilangan bulat. Jadi kamu memakai bilangan bulat, dan **kamu sendiri** yang ingat di mana komanya. ¦ On a processor you write ‹float› and forget about it. In hardware one floating-point multiplier takes the room of several integer ones. So you use integers, and **you** remember where the point is.
. Format $Qm.f$: $f$ bit di belakang koma. Bilangan bulat $X$ berarti $\frac{X}{2^f}$. Menjumlah butuh $f$ yang sama. Mengali menjumlahkan: $Qm_1.f_1\times Qm_2.f_2$ punya $f_1+f_2$ bit di belakang koma. ¦ The format $Qm.f$ has $f$ bits behind the point. The integer $X$ means $\frac{X}{2^f}$. Adding needs equal $f$. Multiplying adds them: $Qm_1.f_1\times Qm_2.f_2$ has $f_1+f_2$ bits behind the point.
# Membuang bit ¦ Dropping bits
{! Buang $d$ bit terbawah dari bilangan yang sisanya merata. Dalam satuan bit terakhir yang disimpan, ragam galatnya selalu $\frac{1-4^{-d}}{12}$, tapi rata-ratanya beda: **potong** $-\frac{1-2^{-d}}2$, **bulatkan** (setengah ke atas) $+2^{-d-1}$, bulatkan **setengah ke genap** tepat 0. ¦ Drop the lowest $d$ bits of numbers whose remainder is uniform. In units of the last bit kept, the variance of the error is always $\frac{1-4^{-d}}{12}$, but the mean differs: **cutting** $-\frac{1-2^{-d}}2$, **rounding** (halves up) $+2^{-d-1}$, rounding **halves to even** exactly 0.
. **Asumsi:** sisanya, $r$ dari 0 sampai $2^d-1$, sama mungkin, dan bit terakhir yang disimpan genap atau ganjil sama seringnya. ¦ **Assumption:** the remainder $r$ from 0 to $2^d-1$ is equally likely, and the last kept bit is even or odd equally often.
. Potong: galatnya $-\frac r{2^d}$. Rata-rata $r$ adalah $\frac{2^d-1}2$ ✓, dan ragam $2^d$ bilangan berurutan $\frac{4^d-1}{12}$, dibagi $4^d$ ✓. ¦ Cutting: the error is $-\frac r{2^d}$. The mean of $r$ is $\frac{2^d-1}2$ ✓, and $2^d$ consecutive whole numbers have variance $\frac{4^d-1}{12}$, divided by $4^d$ ✓.
. Membulatkan hanya menggeser galatnya sebanyak $\frac12$ ✓. Setengah ke atas nggak simetris: yang tepat di tengah selalu naik. Setengah ke genap menaikkan separuhnya dan menurunkan separuhnya ✓. $\blacksquare$ ¦ Rounding only shifts the error by $\frac12$ ✓. Halves up is lopsided: whatever lies exactly halfway always goes up. Halves to even raises half of them and lowers the other half ✓. $\blacksquare$
. **Batas berlakunya:** untuk $d=1$ (membagi dua) separuh bilangannya tepat di tengah, jadi biasnya paling besar: $\frac14$. Ingat ini di [mesin FFT](#/chips/lessons/dh-uji). ¦ **Where it stops:** for $d=1$ (halving) half of all numbers lie exactly halfway, so the bias is largest: $\frac14$. Remember this at the [FFT engine](#/chips/lessons/dh-uji).
}
$ dsp/fixed.sv
> fixed
{= Cocokkan cetakannya dengan rumus. ¦ Match the printout with the formulas.
. $d=4$: ragamnya $\frac{1-1/256}{12}=0.0830$. Potong: $-\frac{15}{32}=-0.46875$ dan rms $\sqrt{0.46875^2+0.0830}=0.550$. Bulat: $\frac1{32}=0.03125$ ✓. ¦ $d=4$: the variance is $\frac{1-1/256}{12}=0.0830$. Cutting: $-\frac{15}{32}=-0.46875$ and an rms of $\sqrt{0.46875^2+0.0830}=0.550$. Rounding: $\frac1{32}=0.03125$ ✓.
. $562.5$ nggak muat di 10 bit bertanda (paling besar 511). Dijenuhkan jadi 511, meleset 51. Dibiarkan berputar jadi $-461$: klik keras di pengeras suara. ¦ $562.5$ does not fit 10 signed bits (at most 511). Saturated it becomes 511, off by 51. Left to wrap it becomes $-461$: a loud click in a loudspeaker.
}
& dh-bulat Galat rms dari rata-rata $M$ bilangan yang bitnya dibuang. Penggeser: bit yang dibuang. ¦ The rms error of an average of $M$ numbers whose bits were dropped. Slider: bits dropped.
# Berapa lebar yang perlu? ¦ How wide must it be?
{! Untuk $y=\sum_kh_kx_k$ dengan $|x_k|\le X$, nilai terbesarnya tepat $X\sum_k|h_k|$. Dan kalau **hasil akhirnya** muat di $b$ bit, semua jumlah di tengah jalan boleh meluap. ¦ For $y=\sum_kh_kx_k$ with $|x_k|\le X$ the largest value is exactly $X\sum_k|h_k|$. And if the **final result** fits in $b$ bits, every sum along the way may overflow.
. **Asumsi:** komplemen dua yang berputar, tanpa penjenuhan di tengah. ¦ **Assumption:** two's complement that wraps, with no saturation along the way.
. $|y|\le\sum|h_k||x_k|$, dan tercapai saat $x_k=X\operatorname{sgn}h_k$ ✓. ¦ $|y|\le\sum|h_k||x_k|$, attained when $x_k=X\operatorname{sgn}h_k$ ✓.
. Register $b$ bit menghitung modulo $2^b$, dan modulo menghormati penjumlahan. Jadi di akhir isinya $y$ modulo $2^b$, dan hanya ada satu bilangan di $[-2^{b-1},2^{b-1})$ dengan sisa itu: $y$ sendiri ✓. $\blacksquare$ ¦ A $b$-bit register works modulo $2^b$, and that respects addition. So at the end it holds $y$ modulo $2^b$, and only one number in $[-2^{b-1},2^{b-1})$ has that remainder: $y$ itself ✓. $\blacksquare$
. **Batas berlakunya:** penjenuhan di tengah justru merusak ini. Jenuhkan sekali, di akhir. ¦ **Where it stops:** saturating along the way breaks this. Saturate once, at the end.
}
{= Filter di materi berikutnya punya $\sum|h_k|=1084$ dan masukan 12 bit. Berapa bit untuk akumulatornya? ¦ The filter in a later lesson has $\sum|h_k|=1084$ and 12-bit input. How many bits for its accumulator?
. $2048\cdot1084=2.22\cdot10^6$, di antara $2^{21}$ dan $2^{22}$: 22 bit ditambah tanda, 23. Rumus kasar "lebar hasil kali ditambah $\log_216$" memberi $12+10+4=26$. ¦ $2048\cdot1084=2.22\cdot10^6$, between $2^{21}$ and $2^{22}$: 22 bits plus a sign, 23. The rough rule "product width plus $\log_216$" gives $12+10+4=26$.
}
# Tantangan ¦ Challenges
{ (Dibulatkan dua kali) Bulatkan 8 bit sekaligus, atau 4 bit lalu 4 bit lagi (setengah ke atas). Untuk bagian berapa dari semua bilangan hasilnya berbeda? ¦ (Rounded twice) Round 8 bits at once, or 4 bits and then 4 more (halves up). For what share of all numbers do the results differ?
. Beda hanya kalau pembulatan pertama mendorong sisanya melewati tengah: sisa 120 sampai 127 dari 256 naik jadi $\frac8{16}$, lalu naik lagi, padahal belum sampai $\frac12$. ¦ They differ only if the first rounding pushes the remainder over the middle: remainders 120 to 127 of 256 become $\frac8{16}$ and go up again, although they were below $\frac12$.
. $\frac8{256}=\frac1{32}$. Sebab itu bulatkan sekali, di akhir. $\blacksquare$ ¦ $\frac8{256}=\frac1{32}$. So round once, at the end. $\blacksquare$
}
{ (Penjenuhan nggak asosiatif) Tunjukkan dengan bilangan 8 bit bahwa urutan penjumlahan yang menjenuhkan mengubah hasilnya. Lalu buktikan: kalau semua sukunya $\ge0$, urutannya nggak penting. ¦ (Saturation is not associative) Show with 8-bit numbers that the order of saturating additions changes the result. Then prove: if every term is $\ge0$, the order does not matter.
. $(100+60)-60\to127-60=67$, tapi $100+(60-60)=100$. ¦ $(100+60)-60\to127-60=67$, but $100+(60-60)=100$.
. Untuk suku tak negatif: dengan $s\oplus x=\min(s+x,127)$, hasilnya $\min(\sum x_k,127)$, dengan induksi: $\min(\min(S,127)+x,127)=\min(S+x,127)$ karena $x\ge0$ ✓. Itu nggak tergantung urutan. $\blacksquare$ ¦ For nonnegative terms: with $s\oplus x=\min(s+x,127)$ the result is $\min(\sum x_k,127)$, by induction: $\min(\min(S,127)+x,127)=\min(S+x,127)$ because $x\ge0$ ✓. That does not depend on the order. $\blacksquare$
}
{ (Koefisien yang dibulatkan) Filter $N$ tap dibulatkan ke $f$ bit di belakang koma. Buktikan $|H|$ berubah paling banyak $N2^{-f-1}$ di semua frekuensi, dan secara rms cuma $\sqrt{\frac N{12}}2^{-f}$. Untuk 64 tap dan stopband $-80$ dB, berapa $f$? ¦ (Rounded coefficients) An $N$-tap filter is rounded to $f$ bits behind the point. Prove that $|H|$ changes by at most $N2^{-f-1}$ at any frequency, and in the rms sense only by $\sqrt{\frac N{12}}2^{-f}$. For 64 taps and an $-80$ dB stopband, what is $f$?
. $|\Delta H|=\left|\sum\Delta h_ke^{-j\omega k}\right|\le\sum|\Delta h_k|\le N2^{-f-1}$ ✓. Kalau galatnya acak dan bebas, $E|\Delta H|^2=N\frac{4^{-f}}{12}$ ✓. ¦ $|\Delta H|=\left|\sum\Delta h_ke^{-j\omega k}\right|\le\sum|\Delta h_k|\le N2^{-f-1}$ ✓. With random independent errors $E|\Delta H|^2=N\frac{4^{-f}}{12}$ ✓.
. $\sqrt{\frac{64}{12}}2^{-f}\le10^{-4}$: $f\ge14.5$, jadi 15, ditambah satu atau dua untuk aman. Jaminan mutlaknya butuh 19. $\blacksquare$ ¦ $\sqrt{\frac{64}{12}}2^{-f}\le10^{-4}$: $f\ge14.5$, so 15, plus one or two for safety. The absolute guarantee takes 19. $\blacksquare$
}
? $Q1.14$ dikali $Q3.12$. Bit di belakang koma? ¦ $Q1.14$ times $Q3.12$. Bits behind the point?
+ 26
- 14
- 12
- 28
^ $14+12$.
? Bilangan bulat 24576 dalam $Q1.14$ berarti? ¦ The integer 24576 in $Q1.14$ means?
+ 1.5
- 0.75
- 3
- 24.576
^ $\frac{24576}{16384}$.
? Memotong 8 bit memberi rata-rata galat sekitar? ¦ Cutting off 8 bits gives a mean error of about?
+ $-\frac12$ bit terakhir ¦ $-\frac12$ of the last bit
- 0
- $+\frac12$ bit terakhir ¦ $+\frac12$ of the last bit
- $-\frac1{12}$ bit terakhir ¦ $-\frac1{12}$ of the last bit
^ $-\frac{255}{512}$.
? Jumlah parsial meluap, hasil akhirnya muat. Komplemen dua? ¦ A partial sum overflows, the final result fits. Two's complement?
+ Hasil akhirnya tetap benar ¦ The final result is still right
- Hasilnya salah satu bit ¦ The result is off by one bit
- Hasilnya selalu nol ¦ The result is always zero
- Tergantung urutannya ¦ It depends on the order
^ Aritmetika modulo $2^b$. ¦ Arithmetic modulo $2^b$.
? Kapan sebaiknya menjenuhkan? ¦ When should you saturate?
+ Sekali, saat hasil akhir dikecilkan ¦ Once, when the final result is narrowed
- Di setiap penjumlahan ¦ At every addition
- Sebelum mengali ¦ Before multiplying
- Nggak pernah ¦ Never
^ Penjenuhan di tengah mengunci galat yang nanti nggak bisa dibatalkan. ¦ Saturating midway locks in an error that later terms cannot undo.
? $(-1)\times(-1)$ dalam Q0.15 (16 bit). Hasilnya? ¦ $(-1)\times(-1)$ in Q0.15 (16 bits). The result?
+ 1, yang nggak muat ¦ 1, which does not fit
- 1, tepat ¦ 1, exactly
- $-1$, tepat ¦ $-1$, exactly
- 0
^ Terbesar di Q0.15 adalah $1-2^{-15}$. ¦ The largest Q0.15 number is $1-2^{-15}$.
`),

lesson('dh-blok', 'dh-angka', 'Blok DSP dan jadwal ¦ DSP blocks and schedules', 'Pengali di FPGA terbatas dan cepat. Seni memakainya berkali-kali, dan memindahkan register tanpa mengubah hasil. ¦ The multipliers of an FPGA are few and fast. The art of using each many times, and of moving registers without changing the result.', String.raw`
. Pengali dari LUT besar dan lambat. Karena itu FPGA punya **blok DSP**: pengali tetap (misalnya 25×18 bit) yang langsung diikuti penjumlah 48 bit, dengan register di antaranya. FPGA kecil punya delapan, yang besar ribuan. ¦ Multipliers made of LUTs are large and slow. So FPGAs have **DSP blocks**: a fixed multiplier (say 25×18 bits) followed at once by a 48-bit adder, with registers in between. A small FPGA has eight, a large one thousands.
. Registernya harus dipakai, atau bloknya jalan separuh kecepatan. Itu memunculkan pertanyaan pertama. ¦ Those registers must be used, or the block runs at half its speed. That raises the first question.
# Memindahkan register ¦ Moving registers
{! (Retiming) Beri tiap blok $v$ bilangan bulat $r(v)$, dan ubah banyaknya register di tiap kabel $u\to v$ dari $w$ jadi $w+r(v)-r(u)$. Kalau nggak ada yang negatif, rangkaian baru menghitung hal yang sama, masing-masing blok hanya terlambat $r(v)$ clock. ¦ (Retiming) Give each block $v$ a whole number $r(v)$, and change the number of registers on each wire $u\to v$ from $w$ to $w+r(v)-r(u)$. If none becomes negative, the new circuit computes the same thing, each block merely $r(v)$ clocks later.
. **Asumsi:** semua register satu clock, dan keadaan awalnya bisa disesuaikan. ¦ **Assumption:** all registers share one clock, and their starting values can be adapted.
. Misalkan di rangkaian lama blok $u$ mengeluarkan $s_u[n]$. Di yang baru, coba $s'_u[n]=s_u[n-r(u)]$. Yang tiba di $v$ lewat kabel itu: ¦ Let block $u$ put out $s_u[n]$ in the old circuit. In the new one try $s'_u[n]=s_u[n-r(u)]$. What arrives at $v$ over that wire is
= s'_u[n-w-r(v)+r(u)]=s_u[n-w-r(v)]
. Persis masukan lamanya, terlambat $r(v)$. Jadi keluarannya juga keluaran lama yang terlambat $r(v)$: cobaan itu konsisten di semua blok ✓. $\blacksquare$ ¦ Exactly its old input, $r(v)$ late. So its output is the old output $r(v)$ late: the trial is consistent at every block ✓. $\blacksquare$
. **Akibatnya:** di sepanjang **putaran** (loop) semua $r$ saling menghapus, jadi banyaknya register di sebuah putaran nggak bisa diubah. Di jalur tanpa putaran kamu bebas menambah register: itulah pipelining. ¦ **It follows** that around a **loop** all $r$ cancel, so the number of registers in a loop cannot be changed. On a path without loops you may add as many as you like: that is pipelining.
}
@ dh-geser Atas: jalur terpanjang melewati pengali dan dua penjumlah. Bawah: hasilnya sama, tapi tiap jalur cuma melewati satu blok. ¦ Top: the longest path goes through the multiplier and two adders. Bottom: the same results, but every path crosses only one block.
# Satu pengali, banyak pekerjaan ¦ One multiplier, many jobs
{! Untuk $M$ perkalian per sampel, laju sampel $f_s$, dan clock $f_c$, perlu paling sedikit $\left\lceil\frac{Mf_s}{f_c}\right\rceil$ pengali. Tanpa putaran, itu selalu cukup. ¦ With $M$ multiplications per sample, sample rate $f_s$ and clock $f_c$, you need at least $\left\lceil\frac{Mf_s}{f_c}\right\rceil$ multipliers. Without loops that always suffices.
. **Asumsi:** $\frac{f_c}{f_s}=P$ bulat, dan tiap pengali menerima pekerjaan baru setiap clock. ¦ **Assumption:** $\frac{f_c}{f_s}=P$ is whole, and each multiplier accepts a new job on every clock.
. Tiap pengali mengerjakan paling banyak $P$ perkalian per sampel, jadi $K\ge\frac MP$ ✓. ¦ Each multiplier does at most $P$ multiplications per sample, so $K\ge\frac MP$ ✓.
. Sebaliknya, bagikan $M$ pekerjaan ke $KP$ petak (pengali, clock modulo $P$). Yang belum siap datanya ditunggu di register: tanpa putaran, menunda satu jalur cuma menambah latensi ✓. $\blacksquare$ ¦ Conversely, spread the $M$ jobs over the $KP$ slots (multiplier, clock modulo $P$). Data that is early waits in registers: without loops, delaying a path only adds latency ✓. $\blacksquare$
. **Batas berlakunya:** mux dan memori untuk mengantar data juga makan tempat. Untuk pengali yang kecil, berbagi bisa lebih mahal daripada menggandakan. ¦ **Where it stops:** the muxes and memories that bring the data take room too. For small multipliers, sharing can cost more than doubling.
}
& dh-jadwal Pengali yang perlu terhadap laju sampel (MHz) dengan clock 200 MHz. Penggeser: banyaknya tap. ¦ Multipliers needed against the sample rate (MHz) at a 200 MHz clock. Slider: the number of taps.
{= Filter gema audio 4096 tap di 48 kHz, stereo, clock 100 MHz. Berapa pengali? ¦ A 4096-tap audio echo filter at 48 kHz, stereo, 100 MHz clock. How many multipliers?
. $2\cdot4096\cdot48000=3.93\cdot10^8$ perkalian per detik: 4 pengali. Dengan [konvolusi lewat FFT](#/signals/lessons/konvolusi-melingkar) satu sudah lebih dari cukup. ¦ $2\cdot4096\cdot48000=3.93\cdot10^8$ multiplications per second: 4 multipliers. With [convolution through the FFT](#/signals/lessons/konvolusi-melingkar) one is more than enough.
}
{= Hasil kali 25×18 bit dijumlahkan di akumulator 48 bit. Berapa yang aman dijumlahkan tanpa memikirkan nilainya? ¦ Products of 25×18 bits are summed in a 48-bit accumulator. How many are safe without thinking about their values?
. Terbesar $2^{24}\cdot2^{17}=2^{41}$, dan batasnya $2^{47}-1$: 63 buah. Untuk filter sungguhan pakai $\sum|h_k|$, yang jauh lebih longgar. ¦ The largest is $2^{24}\cdot2^{17}=2^{41}$ and the limit $2^{47}-1$: 63 of them. For a real filter use $\sum|h_k|$, which is far more generous.
}
# Tantangan ¦ Challenges
{ (Soal klasik Leiserson dan Saxe) Pembanding ($3$ ns) $c_1\to c_2\to c_3\to c_4$ dirangkai dengan satu register di tiap kabel, dan $c_1$ mendapat masukan lewat satu register. Hasilnya dijumlahkan berantai: $a_1=c_4+c_3$, $a_2=a_1+c_2$, $a_3=a_2+c_1$, tiap penjumlah $7$ ns, tanpa register, dan $a_3$ kembali ke dunia luar yang memberi masukan pada clock yang sama. Tunjukkan periodenya 24 ns, dan temukan retiming dengan 13 ns. ¦ (The classic of Leiserson and Saxe) Comparators ($3$ ns) $c_1\to c_2\to c_3\to c_4$ are chained with one register on each wire, and $c_1$ gets its input through one register. Their results are added in a chain: $a_1=c_4+c_3$, $a_2=a_1+c_2$, $a_3=a_2+c_1$, each adder $7$ ns, no registers, and $a_3$ returns to the outside world, which gives input on the same clock. Show that the period is 24 ns, and find a retiming with 13 ns.
. Jalur terpanjang $c_4\to a_1\to a_2\to a_3$: $3+7+7+7=24$. ¦ The longest path $c_4\to a_1\to a_2\to a_3$: $3+7+7+7=24$.
. Pilih $r(c_1)=r(c_2)=-1$, $r(c_3)=r(c_4)=-2$, $r(a_1)=-2$, $r(a_2)=-1$, $r(a_3)=0$. Periksa tiap kabel: masukan ke $c_1$: $1-1=0$; $c_1\to c_2$: 1; $c_2\to c_3$: 0; $c_3\to c_4$: 1; $c_4\to a_1$ dan $c_3\to a_1$: 0; $a_1\to a_2$: 1; $c_2\to a_2$: 0; $a_2\to a_3$: 1; $c_1\to a_3$: 1; $a_3$ ke luar: 0. ¦ Choose $r(c_1)=r(c_2)=-1$, $r(c_3)=r(c_4)=-2$, $r(a_1)=-2$, $r(a_2)=-1$, $r(a_3)=0$. Check each wire: input to $c_1$: $1-1=0$; $c_1\to c_2$: 1; $c_2\to c_3$: 0; $c_3\to c_4$: 1; $c_4\to a_1$ and $c_3\to a_1$: 0; $a_1\to a_2$: 1; $c_2\to a_2$: 0; $a_2\to a_3$: 1; $c_1\to a_3$: 1; $a_3$ to the outside: 0.
. Jalur terpanjang sekarang $c_2\to c_3\to a_1$: $3+3+7=13$ ✓. Lebih kecil nggak bisa, dan komputer bisa mencoba semua kemungkinan untuk memastikannya. $\blacksquare$ ¦ The longest path is now $c_2\to c_3\to a_1$: $3+3+7=13$ ✓. No retiming does better, and a computer can try them all to make sure. $\blacksquare$
}
{ (Memperlambat supaya lebih cepat) Ganti **setiap** register dengan $C$ register berurutan. Buktikan rangkaiannya sekarang mengerjakan $C$ aliran data yang bebas secara bergiliran. Kenapa ini berguna untuk rangkaian yang punya putaran? ¦ (Slower to be faster) Replace **every** register by $C$ registers in a row. Prove that the circuit now works on $C$ independent streams in turn. Why is that useful for circuits with loops?
. Keadaan di waktu $n$ hanya bergantung pada nilai di waktu $n-C$, $n-2C$, dan seterusnya. Jadi clock dengan sisa $n\bmod C$ yang berbeda nggak pernah bertemu ✓. ¦ The state at time $n$ depends only on values at times $n-C$, $n-2C$ and so on. So clocks with different $n\bmod C$ never meet ✓.
. Sekarang tiap putaran punya $C$ kali lebih banyak register, dan retiming boleh menyebarnya di dalam putaran itu. 32 kanal audio bisa memakai satu filter yang pipelinenya dalam. $\blacksquare$ ¦ Now every loop has $C$ times as many registers, and retiming may spread them inside it. 32 audio channels can share one deeply pipelined filter. $\blacksquare$
}
{ (Pengali lebar) Kamu punya blok 17×17 bit tak bertanda dan butuh 34×34. Buat dengan empat, lalu dengan tiga. Apa masalahnya di cara yang tiga? ¦ (A wide multiplier) You have unsigned 17×17-bit blocks and need 34×34. Build it with four, then with three. What is the catch with three?
. $a=a_12^{17}+a_0$ dan sama untuk $b$: empat hasil kali $a_ib_j$. Tengahnya, $a_1b_0+a_0b_1=(a_1+a_0)(b_1+b_0)-a_1b_1-a_0b_0$ ✓: tiga (Karatsuba). ¦ $a=a_12^{17}+a_0$ and likewise $b$: four products $a_ib_j$. The middle one, $a_1b_0+a_0b_1=(a_1+a_0)(b_1+b_0)-a_1b_1-a_0b_0$ ✓: three (Karatsuba).
. Tapi $a_1+a_0$ punya **18** bit dan nggak muat lagi. Bit ke-18 harus dikerjakan terpisah dengan LUT, atau potongannya dikecilkan jadi 16 bit: cuma cukup untuk 32×32. $\blacksquare$ ¦ But $a_1+a_0$ has **18** bits and no longer fits. The 18th bit needs separate LUTs, or the pieces shrink to 16 bits: only enough for 32×32. $\blacksquare$
}
? 64 tap, 10 juta sampel per detik, clock 160 MHz. Pengali paling sedikit? ¦ 64 taps, 10 million samples per second, 160 MHz clock. The fewest multipliers?
+ 4
- 64
- 16
- 1
^ $\frac{64\cdot10}{160}$.
? Register ditambah di jalur maju tanpa putaran. Yang berubah? ¦ Registers are added on a forward path without loops. What changes?
+ Latensinya ¦ The latency
- Hasilnya ¦ The results
- Laju sampelnya turun ¦ The sample rate drops
- Banyaknya pengali ¦ The number of multipliers
^ Semua sampel cuma keluar lebih lambat. ¦ Every sample just comes out later.
? Sebuah putaran punya 2 register. Setelah retiming? ¦ A loop has 2 registers. After retiming?
+ Tetap 2 ¦ Still 2
- Bisa 4 ¦ It can be 4
- Bisa 0 ¦ It can be 0
- Tergantung clock-nya ¦ It depends on the clock
^ Label-labelnya saling menghapus di sepanjang putaran. ¦ The labels cancel around the loop.
? Kenapa blok DSP kadang jalan separuh kecepatan? ¦ Why do DSP blocks sometimes run at half speed?
+ Register di dalamnya nggak dipakai ¦ The registers inside are not used
- Suhunya ¦ The temperature
- Terlalu banyak bit ¦ Too many bits
- Karena bertanda ¦ Because of the signs
^ Pengali dan penjumlahnya jadi satu jalur panjang. ¦ Multiplier and adder become one long path.
? Periode terpendek dari putaran berisi 9 ns logika dan 3 register? ¦ The shortest period for a loop with 9 ns of logic and 3 registers?
+ 3 ns
- 9 ns
- 27 ns
- 1 ns
^ Paling rata: 3 ns per register. ¦ Spread evenly: 3 ns per register.
? 8 kanal bergantian memakai satu filter IIR. Tiap register keadaan jadi? ¦ 8 channels take turns on one IIR filter. Each state register becomes?
+ 8 register berurutan ¦ 8 registers in a row
- 1 register
- 4 register ¦ 4 registers
- Nggak perlu register ¦ No register
^ Tiap kanal butuh keadaannya sendiri. ¦ Each channel needs its own state.
`),

lesson('dh-fir', 'dh-angka', 'Filter FIR di silikon ¦ FIR filters in silicon', 'Satu rumus, tiga rangkaian: yang hemat, yang cepat, dan yang memakai cermin. ¦ One formula, three circuits: the frugal one, the fast one, and the one that uses a mirror.', String.raw`
. $y[n]=\sum_kh_kx[n-k]$. Kamu sudah tahu cara [merancangnya](#/signals/lessons/fir-jendela). Sekarang cara membangunnya, dan ada lebih dari satu. ¦ $y[n]=\sum_kh_kx[n-k]$. You know how to [design it](#/signals/lessons/fir-jendela). Now how to build it, and there is more than one way.
# Tiga bentuk ¦ Three forms
$ dsp/fir.sv
> fir
{! Bentuk **transposisi**, $z_i[n]=z_{i+1}[n-1]+h_ix[n]$ dengan $z_N=0$ dan $y=z_0$, menghitung filter yang sama. Jalur terpanjangnya satu pengali dan satu penjumlah, berapa pun panjang filternya. ¦ The **transposed** form, $z_i[n]=z_{i+1}[n-1]+h_ix[n]$ with $z_N=0$ and $y=z_0$, computes the same filter. Its longest path is one multiplier and one adder, whatever the length.
. **Asumsi:** awalnya semua register nol. ¦ **Assumption:** all registers start at zero.
. Uraikan berulang: $z_0[n]=h_0x[n]+z_1[n-1]=h_0x[n]+h_1x[n-1]+z_2[n-2]=\dots=\sum_kh_kx[n-k]$ ✓. $\blacksquare$ ¦ Unfold it: $z_0[n]=h_0x[n]+z_1[n-1]=h_0x[n]+h_1x[n-1]+z_2[n-2]=\dots=\sum_kh_kx[n-k]$ ✓. $\blacksquare$
. Bentuk langsung menjumlahkan $N$ hasil kali sekaligus: pohon $\lceil\log_2N\rceil$ penjumlah, kecuali diberi pipeline. Pohon berpipeline itu juga sebuah [retiming](#/chips/lessons/dh-blok). ¦ The direct form adds $N$ products at once: a tree of $\lceil\log_2N\rceil$ adders deep, unless it is pipelined. The pipelined tree is a [retiming](#/chips/lessons/dh-blok) too.
. **Batas berlakunya:** di sini $x[n]$ harus menggerakkan **semua** pengali dalam satu clock. Untuk ratusan tap kabel itulah yang jadi lambat, dan register menyimpan jumlah yang lebar, bukan $x$ yang sempit. ¦ **Where it stops:** here $x[n]$ must drive **all** multipliers within one clock. For hundreds of taps that wire is what becomes slow, and the registers hold wide sums instead of the narrow $x$.
}
{= Kenapa 17 clock, bukan 16? Dan berapa laju sampelnya di 200 MHz? ¦ Why 17 clocks and not 16? And what sample rate does that give at 200 MHz?
. 16 perkalian, dan satu clock untuk memasukkan sampel baru: $\frac{200}{17}=11.8$ juta per detik. Kalau sampel baru dimasukkan di clock perkalian terakhir, kamu dapat 12.5. ¦ 16 multiplications, and one clock to take in the new sample: $\frac{200}{17}=11.8$ million per second. Taking in the new sample during the last multiplication gives 12.5.
}
& dh-taps Besar respons filter itu (dB) dengan koefisien yang dibulatkan lebih kasar. Penggeser: bit di belakang koma. ¦ The magnitude response of that filter (dB) with more coarsely rounded coefficients. Slider: bits behind the point.
# Lebih sedikit pengali ¦ Fewer multipliers
{! Filter fase linear ($h_k=h_{N-1-k}$) cukup dengan $\left\lceil\frac N2\right\rceil$ pengali. Dan filter apa pun yang harus menerima **dua** sampel per clock cukup dengan $\frac{3N}2$ pengali, bukan $2N$. ¦ A linear-phase filter ($h_k=h_{N-1-k}$) needs only $\left\lceil\frac N2\right\rceil$ multipliers. And any filter that must take **two** samples per clock needs only $\frac{3N}2$ multipliers instead of $2N$.
. **Asumsi:** $N$ genap di bagian kedua. ¦ **Assumption:** $N$ is even in the second part.
. Pasangkan: $h_k\left(x[n-k]+x[n-N+1+k]\right)$: satu penjumlah menggantikan satu pengali ✓. ¦ Pair them up: $h_k\left(x[n-k]+x[n-N+1+k]\right)$: one adder replaces one multiplier ✓.
. Pisahkan yang genap dan ganjil: $X=X_0+z^{-1}X_1$, $H=H_0+z^{-1}H_1$, dengan $X_i,H_i$ dalam $z^{-2}$. Maka ¦ Split into even and odd: $X=X_0+z^{-1}X_1$, $H=H_0+z^{-1}H_1$, with $X_i,H_i$ in powers of $z^{-2}$. Then
= Y_0=H_0X_0+z^{-2}H_1X_1
= Y_1=(H_0+H_1)(X_0+X_1)-H_0X_0-H_1X_1
. Tiga filter sepanjang $\frac N2$, bukan empat ✓. $\blacksquare$ ¦ Three filters of length $\frac N2$ instead of four ✓. $\blacksquare$
. **Batas berlakunya:** masukan ketiga filter itu satu bit lebih lebar, dan kesimetriannya bisa hilang di $H_0$ dan $H_1$. ¦ **Where it stops:** the third filter's input is one bit wider, and the symmetry may be lost in $H_0$ and $H_1$.
}
{= Kenapa koefisien filter itu berjumlah 992 dan bukan 1024? ¦ Why do the coefficients of that filter add up to 992 and not 1024?
. Dengan 10 bit di belakang koma penguatan DC-nya $\frac{992}{1024}=0.969$, atau $-0.27$ dB. Kalau itu mengganggu, kalikan semuanya sebelum dibulatkan, bukan sesudahnya. ¦ With 10 bits behind the point the DC gain is $\frac{992}{1024}=0.969$, or $-0.27$ dB. If that matters, scale everything before rounding, not after.
}
# Tantangan ¦ Challenges
{ (Setengah pita) Buktikan: kalau $H(\omega)+H(\pi-\omega)=1$ (dengan respons bernilai real di sekitar tap tengah), semua $h_k$ genap selain $h_0$ adalah nol. Berapa pengali untuk panjang 63? ¦ (Half-band) Prove: if $H(\omega)+H(\pi-\omega)=1$ (for a real response around the middle tap), then all even $h_k$ except $h_0$ are zero. How many multipliers for length 63?
. $H(\pi-\omega)$ punya tap $(-1)^kh_k$ (karena $h$ simetris). Jumlahnya $\left(1+(-1)^k\right)h_k=\delta_k$: untuk $k$ genap $2h_k=\delta_k$ ✓, jadi $h_0=\frac12$. ¦ $H(\pi-\omega)$ has the taps $(-1)^kh_k$ (as $h$ is symmetric). Their sum is $\left(1+(-1)^k\right)h_k=\delta_k$: for even $k$, $2h_k=\delta_k$ ✓, so $h_0=\frac12$.
. Panjang 63: $k$ dari $-31$ sampai 31, yang ganjil 32 buah, simetris: **16** pengali. Tap tengahnya cuma geseran. $\blacksquare$ ¦ Length 63: $k$ from $-31$ to 31, 32 of them odd, symmetric: **16** multipliers. The middle tap is just a shift. $\blacksquare$
}
{ (Tanpa pengali sama sekali) Buat FIR 4 tap dengan masukan 12 bit hanya dari sebuah tabel berisi 16 kata dan satu akumulator. ¦ (No multipliers at all) Build a 4-tap FIR for 12-bit input from nothing but a table of 16 words and one accumulator.
. Tulis $x_k=-2^{11}b_{k,11}+\sum_{i<11}2^ib_{k,i}$. Tukar urutan jumlahnya: ¦ Write $x_k=-2^{11}b_{k,11}+\sum_{i<11}2^ib_{k,i}$. Swap the sums:
= y=-2^{11}T(b_{\cdot,11})+\sum_{i<11}2^iT(b_{\cdot,i})
. dengan $T(b)=\sum_kh_kb_k$: 16 kemungkinan, disimpan di tabel ✓. Satu bit dari tiap sampel per clock, 12 clock. Namanya aritmetika terdistribusi, dan LUT-4 pas untuk itu. $\blacksquare$ ¦ with $T(b)=\sum_kh_kb_k$: 16 possibilities, kept in a table ✓. One bit of each sample per clock, 12 clocks. It is called distributed arithmetic, and LUT-4s are made for it. $\blacksquare$
}
{ (Menurunkan laju) Filter 96 tap diikuti pengambilan satu dari tiap 8 sampel. Masukannya 160 juta per detik. Buktikan 12 pengali di 160 MHz cukup, dan dengan kesimetrian 6. ¦ (Lowering the rate) A 96-tap filter is followed by keeping one sample in 8. Input arrives at 160 million per second. Prove that 12 multipliers at 160 MHz are enough, and 6 with symmetry.
. Tujuh dari delapan keluaran dibuang, jadi jangan dihitung: 96 perkalian per 8 clock, 12 per clock ✓. ¦ Seven of eight outputs are thrown away, so never compute them: 96 multiplications per 8 clocks, 12 per clock ✓.
. Pengali ke-$i$ mengerjakan tap $8i$ sampai $8i+7$ bergiliran, dan keluaran dikumpulkan selama 8 clock. Dengan pasangan simetris 48 perkalian: 6 ✓. $\blacksquare$ ¦ Multiplier $i$ does taps $8i$ to $8i+7$ in turn, and the output is collected over 8 clocks. With symmetric pairs 48 multiplications: 6 ✓. $\blacksquare$
}
? FIR 101 tap yang simetris. Pengali? ¦ A symmetric FIR with 101 taps. Multipliers?
+ 51
- 50
- 101
- 26
^ 50 pasang dan satu di tengah. ¦ 50 pairs and one in the middle.
? Jalur terpanjang FIR transposisi 200 tap? ¦ The longest path of a 200-tap transposed FIR?
+ Satu pengali, satu penjumlah ¦ One multiplier, one adder
- Satu pengali, 8 penjumlah ¦ One multiplier, 8 adders
- 200 penjumlah ¦ 200 adders
- 200 pengali ¦ 200 multipliers
^ Tiap jumlah parsial punya registernya sendiri. ¦ Each partial sum has its own register.
? Kelemahan bentuk transposisi untuk filter panjang? ¦ The weakness of the transposed form for long filters?
+ $x[n]$ harus menggerakkan semua pengali ¦ $x[n]$ must drive every multiplier
- Hasilnya kurang teliti ¦ Its results are less exact
- Nggak bisa simetris ¦ It cannot be symmetric
- Butuh dua clock ¦ It needs two clocks
^ Kabel dengan ratusan ujung itu lambat. ¦ A wire with hundreds of ends is slow.
? Dua sampel per clock, 40 tap, tanpa memakai kesimetrian. Pengali dengan cara cepat? ¦ Two samples per clock, 40 taps, ignoring symmetry. Multipliers with the fast method?
+ 60
- 80
- 40
- 20
^ $\frac{3\cdot40}2$.
? Filter setengah pita sepanjang 31. Tap yang bukan nol? ¦ A half-band filter of length 31. Nonzero taps?
+ 17
- 31
- 16
- 8
^ $k=\pm1,\pm3,\dots,\pm15$ dan $k=0$. ¦ $k=\pm1,\pm3,\dots,\pm15$ and $k=0$.
? Tabel aritmetika terdistribusi untuk 8 tap? ¦ The distributed arithmetic table for 8 taps?
+ 256 kata ¦ 256 words
- 8 kata ¦ 8 words
- 64 kata ¦ 64 words
- 65536 kata ¦ 65536 words
^ $2^8$. Lebih baik dua tabel berisi 16 dan satu penjumlah. ¦ $2^8$. Two tables of 16 and an adder are better.
`),

lesson('dh-iir', 'dh-angka', 'Filter IIR dan putarannya ¦ IIR filters and their loop', 'Hasil sebelumnya dibutuhkan sekarang juga. Pipeline biasa merusak filternya, dan aljabar menyelamatkannya. ¦ The previous result is needed right now. Ordinary pipelining ruins the filter, and algebra rescues it.', String.raw`
. $y[n]=ay[n-1]+x[n]$. Cuma satu pengali. Tapi hasilnya harus kembali sebelum clock berikutnya, dan di putaran itu nggak ada tempat untuk register tambahan. ¦ $y[n]=ay[n-1]+x[n]$. Only one multiplier. But its result must be back before the next clock, and there is no room in that loop for another register.
# Batas laju ¦ The speed limit
{! Sebuah putaran dengan logika $t$ dan $w$ register nggak bisa lebih cepat dari $T\ge\frac tw$ per clock, apa pun retiming dan pipelinenya. ¦ A loop with logic delay $t$ and $w$ registers cannot run faster than $T\ge\frac tw$ per clock, whatever the retiming and pipelining.
. **Asumsi:** fungsi yang dihitung harus persis sama, dan tiap blok nggak bisa dipercepat. ¦ **Assumption:** the function computed must be exactly the same, and no block can be made faster.
. Retiming nggak mengubah $w$. Register itu membagi putaran jadi $w$ ruas yang jumlah waktunya $t$, jadi ada ruas yang paling sedikit $\frac tw$ ✓. $\blacksquare$ ¦ Retiming does not change $w$. The registers cut the loop into $w$ pieces whose times add to $t$, so some piece takes at least $\frac tw$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau kamu boleh mengubah **persamaannya** tanpa mengubah filternya, batas itu bisa digeser. Itu yang dilakukan sekarang. ¦ **Where it stops:** if you may change the **equation** without changing the filter, the limit moves. That is what comes next.
}
{! (Look-ahead) Untuk bilangan bulat $M\ge1$, filter $\frac1{1-az^{-1}}$ sama dengan ¦ (Look-ahead) For a whole number $M\ge1$ the filter $\frac1{1-az^{-1}}$ equals
= y[n]=a^My[n-M]+\sum_{k=0}^{M-1}a^kx[n-k]
. dan putarannya sekarang punya $M$ register, jadi boleh $M$ kali lebih cepat. ¦ and its loop now has $M$ registers, so it may run $M$ times faster.
. **Asumsi:** $|a|<1$ dan awalnya nol. ¦ **Assumption:** $|a|<1$ and a zero start.
. Kalikan atas dan bawah dengan $1+az^{-1}+\dots+a^{M-1}z^{-(M-1)}$. Bawahnya jadi $1-a^Mz^{-M}$ ✓. ¦ Multiply top and bottom by $1+az^{-1}+\dots+a^{M-1}z^{-(M-1)}$. The bottom becomes $1-a^Mz^{-M}$ ✓.
. Kutub barunya $a e^{j2\pi i/M}$: semua sejauh $|a|$ dari pusat, jadi stabil, dan $M-1$ yang tambahan tepat dihapus nol di atas ✓. $\blacksquare$ ¦ The new poles are $ae^{j2\pi i/M}$: all at distance $|a|$, so stable, and the $M-1$ extra ones are cancelled exactly by zeros on top ✓. $\blacksquare$
. **Batas berlakunya:** penghapusan itu cuma tepat dengan aritmetika tepat. Karena kutub tambahannya stabil, sisa kecilnya meluruh. Untuk [orde tinggi](#/signals/lessons/struktur-filter), pecah dulu jadi bagian orde dua. ¦ **Where it stops:** the cancellation is exact only in exact arithmetic. Since the extra poles are stable, the small remainder dies out. For [high orders](#/signals/lessons/struktur-filter), split into second-order sections first.
}
$ dsp/iir.sv
> iir
{= Kenapa yang terlambat satu clock meleset 3500, dan dua yang lain cuma 0.2? ¦ Why is the late loop off by 3500, and the other two only by 0.2?
. Yang terlambat menghitung $y[n]=ay[n-2]+x[n]$: filter **lain**, dengan kutub di $\pm\sqrt a$. Bukan galat pembulatan. ¦ The late one computes $y[n]=ay[n-2]+x[n]$: a **different** filter, with poles at $\pm\sqrt a$. That is no rounding error.
. Dua yang lain: tiap langkah membulatkan paling banyak $\frac12$ dari $\frac1{16}$, dan putarannya mengalikan dengan $\frac1{1-a}=10$: paling banyak 0.31. Ditambah sedikit karena $a=\frac{58982}{65536}$, bukan 0.9. ¦ The other two: each step rounds by at most $\frac12$ of $\frac1{16}$, and the loop multiplies by $\frac1{1-a}=10$: at most 0.31. A little more comes from $a=\frac{58982}{65536}$ not being 0.9.
}
# Filter yang nggak mau diam ¦ The filter that will not go quiet
{! Kalau $ay$ dibulatkan ke bilangan bulat terdekat dan masukannya nol, keluarannya bisa berhenti di nilai bukan nol, tapi nggak pernah di luar $|y|\le\frac{1}{2(1-|a|)}$. ¦ If $ay$ is rounded to the nearest whole number and the input is zero, the output can stop at a nonzero value, but never outside $|y|\le\frac{1}{2(1-|a|)}$.
. **Asumsi:** $0<|a|<1$, dan galat pembulatannya paling banyak $\frac12$. ¦ **Assumption:** $0<|a|<1$, and the rounding error is at most $\frac12$.
. $|y[n]|\le|a||y[n-1]|+\frac12$. Di luar batas itu, $|a||y|+\frac12<|y|$, jadi besarnya **turun** paling sedikit satu tiap langkah ✓. ¦ $|y[n]|\le|a||y[n-1]|+\frac12$. Outside that bound $|a||y|+\frac12<|y|$, so the size **falls** by at least one per step ✓.
. Di dalamnya, $y$ yang $|y-ay|\le\frac12$ dibulatkan kembali ke dirinya sendiri: ia terjebak ✓. $\blacksquare$ ¦ Inside, any $y$ with $|y-ay|\le\frac12$ is rounded back to itself: it is trapped ✓. $\blacksquare$
. **Batas berlakunya:** beri beberapa bit tambahan di bawah koma, dan jebakannya mengecil jadi di bawah satu bit keluaran. ¦ **Where it stops:** add a few bits below the point, and the trap shrinks to below one bit of the output.
}
{= Cetakan terakhir: berhenti di 4. Cocok dengan batasnya? ¦ The last line of the printout: it stops at 4. Does that fit the bound?
. $\frac1{2\cdot0.1}=5$. Dari 5: $0.9\cdot5=4.5$, tapi $a$ yang tersimpan sedikit di bawah 0.9, jadi turun ke 4. $3.6\to4$: terjebak ✓. ¦ $\frac1{2\cdot0.1}=5$. From 5: $0.9\cdot5=4.5$, but the stored $a$ is slightly below 0.9, so it drops to 4. $3.6\to4$: trapped ✓.
}
& dh-mati Tanpa masukan, mulai dari 100: tepat dan dibulatkan ke bilangan bulat. Penggeser: $a$. ¦ No input, starting from 100: exact and rounded to whole numbers. Slider: $a$.
# Tantangan ¦ Challenges
{ (Resonator yang dipercepat) $\frac1{1-2r\cos\theta\,z^{-1}+r^2z^{-2}}$ butuh $y[n-1]$. Kalikan atas dan bawah supaya penyebutnya cuma berisi $z^{-2}$ dan $z^{-4}$. Di mana kutub barunya? ¦ (A faster resonator) $\frac1{1-2r\cos\theta\,z^{-1}+r^2z^{-2}}$ needs $y[n-1]$. Multiply top and bottom so that the denominator holds only $z^{-2}$ and $z^{-4}$. Where are the new poles?
. Kalikan dengan $1+2r\cos\theta\,z^{-1}+r^2z^{-2}$. Penyebutnya $(1+r^2z^{-2})^2-4r^2\cos^2\theta\,z^{-2}=1-2r^2\cos2\theta\,z^{-2}+r^4z^{-4}$ ✓. ¦ Multiply by $1+2r\cos\theta\,z^{-1}+r^2z^{-2}$. The denominator is $(1+r^2z^{-2})^2-4r^2\cos^2\theta\,z^{-2}=1-2r^2\cos2\theta\,z^{-2}+r^4z^{-4}$ ✓.
. Kutub tambahannya $-re^{\pm j\theta}$, sejauh $r$ juga: stabil. (Kalau kamu cuma menyubstitusikan persamaannya sekali, kutub tambahannya di $-2r\cos\theta$, yang bisa **di luar** lingkaran satuan.) $\blacksquare$ ¦ The extra poles are $-re^{\pm j\theta}$, also at distance $r$: stable. (If you merely substitute the equation into itself once, the extra pole sits at $-2r\cos\theta$, which can be **outside** the unit circle.) $\blacksquare$
}
{ (Jebakannya hilang) Buktikan: kalau $ay$ dipotong **ke arah nol**, keluaran tanpa masukan selalu sampai ke 0. Apa harganya? ¦ (The trap is gone) Prove: if $ay$ is cut off **towards zero**, the output without input always reaches 0. What does it cost?
. $|Q(ay)|\le|a||y|<|y|$ untuk $y\ne0$. Besarnya bilangan bulat yang terus turun, jadi sampai di 0 ✓. ¦ $|Q(ay)|\le|a||y|<|y|$ for $y\ne0$. The size is a whole number that keeps falling, so it reaches 0 ✓.
. Harganya: galat rms-nya dua kali lipat ($\sqrt{\frac13}$, bukan $\sqrt{\frac1{12}}$), dan arahnya tergantung tanda sinyalnya. $\blacksquare$ ¦ The price: twice the rms error ($\sqrt{\frac13}$ instead of $\sqrt{\frac1{12}}$), and it leans with the sign of the signal. $\blacksquare$
}
{ (Look-ahead yang hemat) Untuk $M=2^q$, tunjukkan $\sum_{k=0}^{M-1}a^kz^{-k}$ bisa dibuat dengan $q$ pengali, bukan $M-1$. ¦ (Frugal look-ahead) For $M=2^q$ show that $\sum_{k=0}^{M-1}a^kz^{-k}$ takes $q$ multipliers instead of $M-1$.
= \sum_{k=0}^{2^q-1}a^kz^{-k}=\prod_{i=0}^{q-1}\left(1+a^{2^i}z^{-2^i}\right)
. Tiap $k$ punya tepat satu tulisan biner, jadi tiap suku muncul sekali ✓. Delapan kali lebih cepat: $3+1$ pengali. $\blacksquare$ ¦ Each $k$ has exactly one binary form, so each term appears once ✓. Eight times faster: $3+1$ multipliers. $\blacksquare$
}
? Pengali 4 ns dan penjumlah 2 ns di putaran dengan satu register. Clock tercepat? ¦ A 4 ns multiplier and a 2 ns adder in a loop with one register. The fastest clock?
+ 167 MHz
- 250 MHz
- 500 MHz
- 83 MHz
^ $\frac1{6\text{ ns}}$.
? Look-ahead $M=4$ untuk $a=0.9$. Koefisien di putarannya? ¦ Look-ahead with $M=4$ for $a=0.9$. The coefficient in the loop?
+ 0.6561
- 0.9
- 3.6
- 0.225
^ $a^4$.
? Menambah satu register di putaran IIR tanpa mengubah apa pun yang lain? ¦ Adding one register to an IIR loop and changing nothing else?
+ Jadi filter yang berbeda ¦ It becomes another filter
- Cuma menambah latensi ¦ It only adds latency
- Lebih teliti ¦ It gets more exact
- Selalu nggak stabil ¦ It is always unstable
^ $z^{-1}$ jadi $z^{-2}$. ¦ $z^{-1}$ becomes $z^{-2}$.
? $a=0.99$, dibulatkan ke bilangan bulat. Batas jebakannya? ¦ $a=0.99$, rounded to whole numbers. The bound of the trap?
+ 50
- 5
- 100
- 0.5
^ $\frac1{2\cdot0.01}$.
? Satu filter IIR dengan putaran 3 clock untuk 3 kanal bebas. Perlu look-ahead? ¦ One IIR filter with a 3-clock loop for 3 independent channels. Is look-ahead needed?
+ Nggak, kanalnya bergiliran ¦ No, the channels take turns
- Ya, $M=3$ ¦ Yes, $M=3$
- Ya, $M=9$ ¦ Yes, $M=9$
- Nggak mungkin ¦ It is impossible
^ Hasil kanal itu baru dibutuhkan 3 clock lagi. ¦ That channel's result is needed only 3 clocks later.
? Kenapa FIR nggak punya masalah ini? ¦ Why do FIR filters not have this problem?
+ Nggak ada putaran ¦ They have no loop
- Koefisiennya kecil ¦ Their coefficients are small
- Pengalinya lebih cepat ¦ Their multipliers are faster
- Mereka simetris ¦ They are symmetric
^ Register boleh ditambah sesukanya. ¦ Registers can be added at will.
`),

lesson('dh-cordic', 'dh-angka', 'CORDIC', 'Sinus, sudut, dan panjang vektor, cuma dengan menggeser dan menjumlah. ¦ Sines, angles and lengths with nothing but shifts and additions.', String.raw`
. Memutar vektor dengan sudut $\varphi$ butuh empat perkalian. Tapi kalau $\tan\varphi=2^{-i}$, perkaliannya jadi geseran: ¦ Turning a vector by an angle $\varphi$ takes four multiplications. But if $\tan\varphi=2^{-i}$ they become shifts:
= x'=x\mp2^{-i}y,\qquad y'=y\pm2^{-i}x
. Jadi susun sudut apa pun dari $\pm\arctan1,\ \pm\arctan\frac12,\ \pm\arctan\frac14,\dots$ Nggak pernah melewatkan satu langkah pun, hanya memilih arahnya. ¦ So build any angle from $\pm\arctan1,\ \pm\arctan\frac12,\ \pm\arctan\frac14,\dots$ Never skip a step, only choose its direction.
# Kenapa itu selalu sampai ¦ Why it always arrives
{! Dengan $\alpha_i=\arctan2^{-i}$, dan selalu memutar ke arah sisa sudutnya, sisa setelah langkah ke-$n$ ($i=0$ sampai $n$) paling banyak $\alpha_n$, untuk semua sudut dengan $|\theta|\le\sum_{i=0}^n\alpha_i+\alpha_n$. ¦ With $\alpha_i=\arctan2^{-i}$, and always turning towards the angle that is left, the rest after step $n$ ($i=0$ to $n$) is at most $\alpha_n$, for every angle with $|\theta|\le\sum_{i=0}^n\alpha_i+\alpha_n$.
. **Asumsi:** aritmetika tepat. ¦ **Assumption:** exact arithmetic.
. Pertama, $\alpha_i\le2\alpha_{i+1}$: karena $\tan2\alpha_{i+1}=\frac{2t}{1-t^2}\ge2t=\tan\alpha_i$ dengan $t=2^{-i-1}$ ✓. Diulang: $\alpha_i\le\sum_{k=i+1}^n\alpha_k+\alpha_n$. ¦ First, $\alpha_i\le2\alpha_{i+1}$: since $\tan2\alpha_{i+1}=\frac{2t}{1-t^2}\ge2t=\tan\alpha_i$ with $t=2^{-i-1}$ ✓. Repeated: $\alpha_i\le\sum_{k=i+1}^n\alpha_k+\alpha_n$.
. Induksi: sebelum langkah $i$, misalkan sisanya $|z|\le S_i=\sum_{k=i}^n\alpha_k+\alpha_n$. Setelahnya $\big||z|-\alpha_i\big|$, yang paling banyak $\max(S_i-\alpha_i,\ \alpha_i)\le S_{i+1}$ ✓. Di akhir $S_{n+1}=\alpha_n$. $\blacksquare$ ¦ Induction: before step $i$ let the rest be $|z|\le S_i=\sum_{k=i}^n\alpha_k+\alpha_n$. Afterwards it is $\big||z|-\alpha_i\big|$, at most $\max(S_i-\alpha_i,\ \alpha_i)\le S_{i+1}$ ✓. At the end $S_{n+1}=\alpha_n$. $\blacksquare$
. **Batas berlakunya:** $\sum\alpha_i=99.9°$. Sudut di atas 90° dikurangi setengah putaran dulu, dengan membalik tanda $x$ dan $y$. ¦ **Where it stops:** $\sum\alpha_i=99.9°$. Angles beyond 90° first lose half a turn, by flipping the signs of $x$ and $y$.
}
& dh-putar Sisa sudut (derajat) di tiap langkah, dan batasnya. Penggeser: sudut yang dituju. ¦ The angle left (degrees) after each step, and its bound. Slider: the target angle.
{! Tiap langkah juga memanjangkan vektornya, dan panjang totalnya **sama untuk semua sudut**: ¦ Each step also stretches the vector, and the total stretch is **the same for every angle**:
= K=\prod_{i=0}^{n}\sqrt{1+4^{-i}}\to1.64676
. **Asumsi:** semua langkah selalu dijalankan, ke kiri atau ke kanan. ¦ **Assumption:** every step is always taken, left or right.
. $x'^2+y'^2=(1+4^{-i})(x^2+y^2)$ untuk kedua tanda: suku silangnya saling menghapus ✓. Hasil kalinya konvergen karena $\sum4^{-i}$ konvergen ✓. $\blacksquare$ ¦ $x'^2+y'^2=(1+4^{-i})(x^2+y^2)$ for either sign: the cross terms cancel ✓. The product converges because $\sum4^{-i}$ does ✓. $\blacksquare$
. Jadi mulai dari $x_0=\frac1K=0.60725$ dan panjangnya tepat 1 di akhir. **Batas berlakunya:** kalau langkah boleh dilewati, $K$ jadi tergantung sudutnya dan keuntungannya hilang. ¦ So start from $x_0=\frac1K=0.60725$ and the final length is exactly 1. **Where it stops:** if steps could be skipped, $K$ would depend on the angle and the gain would be lost.
}
$ dsp/cordic.sv
> cordic
{= Galat 0.007682 setelah 8 langkah dan 0.000144 setelah 16. Dari mana? ¦ Errors of 0.007682 after 8 steps and 0.000144 after 16. Where from?
. 8 langkah: batasnya $\arctan2^{-7}=0.00781$ ✓. 16 langkah: batas sudutnya $3.05\cdot10^{-5}$, tapi yang terukur hampir lima kali lipat: sekarang **pembulatan** yang menang. Tiap geseran membuang kurang dari $2^{-16}$, dan ada 16. ¦ 8 steps: the bound is $\arctan2^{-7}=0.00781$ ✓. 16 steps: the angle bound is $3.05\cdot10^{-5}$, yet the measured error is nearly five times that: now **rounding** wins. Each shift drops less than $2^{-16}$, and there are 16 of them.
. Aturan praktis: untuk $b$ bit yang benar pakai $b$ langkah dan $\log_2b$ bit cadangan di bawahnya. ¦ A rule of thumb: for $b$ correct bits use $b$ steps and $\log_2b$ spare bits below them.
}
# Dibalik: mencari sudut ¦ In reverse: finding angles
. Ubah aturannya: putar supaya $y$ mendekati nol. Di akhir $x=K\sqrt{x_0^2+y_0^2}$, dan $z$ berisi sudut yang ditempuh. Panjang dan sudut dari satu rangkaian, tanpa akar dan tanpa pembagian. ¦ Change the rule: turn so that $y$ approaches zero. At the end $x=K\sqrt{x_0^2+y_0^2}$, and $z$ holds the angle travelled. Length and angle from one circuit, with no square root and no division.
{= Radio memberi $I=300$, $Q=-400$, lalu di sampel berikutnya $I=500$, $Q=0$. Apa yang didengar penerima AM dan FM? ¦ A radio gives $I=300$, $Q=-400$, and in the next sample $I=500$, $Q=0$. What do an AM and an FM receiver hear?
. AM: panjangnya 500 dan 500: diam. FM: sudutnya dari $-53.13°$ ke 0: berputar $53.13°$ per sampel. Di 200 ribu sampel per detik itu $\frac{53.13}{360}\cdot200=29.5$ kHz di atas pembawa. ¦ AM: the lengths are 500 and 500: silence. FM: the angle goes from $-53.13°$ to 0: $53.13°$ per sample. At 200 thousand samples per second that is $\frac{53.13}{360}\cdot200=29.5$ kHz above the carrier.
}
# Tantangan ¦ Challenges
{ (Separuh langkahnya bisa dihemat) Setelah $m$ langkah pertama sisanya $\theta$ kecil. Tunjukkan bahwa satu perkalian, $x'=x-\theta y$, $y'=y+\theta x$, menggantikan semua langkah lainnya dengan galat relatif sekitar $\frac{\theta^2}2$. Untuk 16 bit cukup $m$ berapa? ¦ (Half of the steps can go) After the first $m$ steps the rest $\theta$ is small. Show that one multiplication, $x'=x-\theta y$, $y'=y+\theta x$, replaces all remaining steps with a relative error of about $\frac{\theta^2}2$. For 16 bits, which $m$ will do?
. $\cos\theta=1-\frac{\theta^2}2+\dots$ dan $\sin\theta=\theta-\frac{\theta^3}6+\dots$ ✓. ¦ $\cos\theta=1-\frac{\theta^2}2+\dots$ and $\sin\theta=\theta-\frac{\theta^3}6+\dots$ ✓.
. $|\theta|\le2^{-(m-1)}$, jadi $\frac{\theta^2}2\le2^{-2m+1}\le2^{-17}$: $m=9$. Di FPGA yang punya blok DSP, separuh pipeline-nya hilang. $\blacksquare$ ¦ $|\theta|\le2^{-(m-1)}$, so $\frac{\theta^2}2\le2^{-2m+1}\le2^{-17}$: $m=9$. On an FPGA with DSP blocks, half of the pipeline disappears. $\blacksquare$
}
{ (Hiperbolik, dengan jebakan) Untuk $\sinh$, $\cosh$, akar, dan logaritma, langkahnya $x'=x\pm2^{-i}y$, $y'=y\pm2^{-i}x$ dengan sudut $\operatorname{artanh}2^{-i}$, $i\ge1$. Tunjukkan syarat bukti pertama **gagal**, dan bahwa mengulang beberapa langkah memperbaikinya. ¦ (Hyperbolic, with a trap) For $\sinh$, $\cosh$, roots and logarithms the steps are $x'=x\pm2^{-i}y$, $y'=y\pm2^{-i}x$ with angles $\operatorname{artanh}2^{-i}$, $i\ge1$. Show that the condition of the first proof **fails**, and that repeating some steps repairs it.
. $\tanh2\beta_{i+1}=\frac{2t}{1+t^2}<2t=\tanh\beta_i$: jadi $\beta_i>2\beta_{i+1}$. Kekurangannya sekitar $2^{-3i}$ kali $\frac14$, dan menumpuk: sisanya bisa lebih besar daripada yang bisa ditempuh langkah berikutnya. ¦ $\tanh2\beta_{i+1}=\frac{2t}{1+t^2}<2t=\tanh\beta_i$: so $\beta_i>2\beta_{i+1}$. The shortfall is about $\frac14$ of $2^{-3i}$, and it adds up: the rest can exceed what later steps can cover.
. Mengulang langkah $j$ menambah $\beta_j\approx2^{-j}$. Kekurangan mulai langkah $i$ berjumlah sekitar $2^{-3i}\cdot\frac27$, jadi cukup mengulang di $j\approx3i+1$: 4, 13, 40, ... ✓. $\blacksquare$ ¦ Repeating step $j$ adds $\beta_j\approx2^{-j}$. The shortfall from step $i$ on sums to about $2^{-3i}\cdot\frac27$, so it is enough to repeat at $j\approx3i+1$: 4, 13, 40, ... ✓. $\blacksquare$
}
{ (Membagi dengan rangkaian yang sama) Pertahankan $x$, dan ganti sudutnya dengan $2^{-i}$: $y'=y\mp2^{-i}x$, $z'=z\pm2^{-i}$. Buktikan $z\to\frac yx$ untuk $|y|\le2|x|$. ¦ (Dividing with the same circuit) Keep $x$ fixed and replace the angles by $2^{-i}$: $y'=y\mp2^{-i}x$, $z'=z\pm2^{-i}$. Prove $z\to\frac yx$ for $|y|\le2|x|$.
. $\frac yx+z$ nggak berubah di tiap langkah. Kalau tandanya selalu dipilih supaya $y$ mendekati nol, bukti pertama berlaku kata demi kata dengan $\alpha_i=2^{-i}=2\alpha_{i+1}$ ✓. $\blacksquare$ ¦ $\frac yx+z$ does not change in any step. If the sign is always chosen to bring $y$ closer to zero, the first proof holds word for word with $\alpha_i=2^{-i}=2\alpha_{i+1}$ ✓. $\blacksquare$
}
? CORDIC berlangkah 12, satu per clock. Laju hasilnya di 250 MHz? ¦ A 12-step CORDIC, one step per clock. Its rate of results at 250 MHz?
+ 250 juta per detik ¦ 250 million per second
- 20.8 juta per detik ¦ 20.8 million per second
- 3 miliar per detik ¦ 3 billion per second
- 12 juta per detik ¦ 12 million per second
^ Itu pipeline: latensinya 12 clock, lajunya satu per clock. ¦ It is a pipeline: 12 clocks of latency, one result per clock.
? Tiap langkah tambahan menambah kira-kira? ¦ Each extra step adds about?
+ 1 bit ketelitian ¦ 1 bit of accuracy
- 2 bit ketelitian ¦ 2 bits of accuracy
- 6 bit ketelitian ¦ 6 bits of accuracy
- Nggak ada ¦ Nothing
^ $\alpha_{i+1}\approx\frac{\alpha_i}2$.
? Kenapa mulai dari $x_0=0.607$? ¦ Why start from $x_0=0.607$?
+ Untuk menghapus pemanjangan $K$ ¦ To cancel the stretch $K$
- Itu $\cos45°$ ¦ It is $\cos45°$
- Supaya nggak meluap ¦ To avoid overflow
- Kebetulan ¦ By chance
^ $0.60725\cdot1.64676=1$.
? $x_0=30$, $y_0=40$ di mode mencari sudut. $x$ di akhir? ¦ $x_0=30$, $y_0=40$ in angle-finding mode. $x$ at the end?
+ 82.3
- 50
- 70
- 30.4
^ $1.64676\cdot50$.
? Sudut 120° diminta. Yang pertama dilakukan? ¦ An angle of 120° is requested. What comes first?
+ Balik tanda $x,y$ dan tuju $-60°$ ¦ Flip the signs of $x,y$ and aim for $-60°$
- Tambah satu langkah ¦ Add a step
- Mulai dari $i=1$ ¦ Start at $i=1$
- Nggak ada, langsung jalan ¦ Nothing, just go
^ 120° lebih dari 99.9°. ¦ 120° exceeds 99.9°.
? Yang nggak dipakai rangkaian CORDIC dasar? ¦ What does a basic CORDIC circuit not use?
+ Pengali ¦ Multipliers
- Penjumlah ¦ Adders
- Tabel sudut ¦ A table of angles
- Register ¦ Registers
^ Geseran tetap cuma kabel. ¦ A fixed shift is just wiring.
`),
];
