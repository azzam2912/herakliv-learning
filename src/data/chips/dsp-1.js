// Signal processing in hardware, part 1: numbers and filters. Notation in ../notation.js; code in hdl/dsp.
import { lesson } from '../notation.js';

export const HARD_NUMBERS = [
lesson('dh-tetap', 'dh-angka', 'Titik tetap ¦ Fixed point', 'Bab ini menjelaskan cara menyimpan pecahan sebagai bilangan bulat, dan menghitung berapa besar kesalahannya kalau bit dibuang dan berapa lebar sebuah register harus dibuat. ¦ This chapter explains how to store fractions as whole numbers, and computes how large the error is when bits are dropped and how wide a register must be.', String.raw`
. Bagian ini membangun pengolah sinyal di perangkat keras: filter, pembuat sinus, dan mesin FFT. Teorinya ada di [jalur sinyal](#/signals). Di sana kita menghitung dengan bilangan real. Di sebuah chip bilangan real tidak ada. Hanya ada bit. ¦ This part builds signal processing in hardware: filters, sine generators and FFT engines. The theory is in the [signals track](#/signals). There we calculated with real numbers. On a chip there are no real numbers. There are only bits.
. Sebuah prosesor memakai **floating point**, yang menyimpan juga di mana komanya. Di perangkat keras sebuah pengali untuk itu memakan tempat beberapa pengali bilangan bulat. Karena itu kita biasanya memakai bilangan bulat biasa, dan kita **sendiri** yang mengingat di mana komanya. ¦ A processor uses **floating point**, which also stores where the point is. In hardware a multiplier for that takes the room of several integer multipliers. That is why we usually use ordinary whole numbers, and remember **ourselves** where the point is.
# Di mana komanya ¦ Where the point is
: Titik tetap, $Qm.f$ ¦ Fixed point, $Qm.f$ :: Sebuah [bilangan komplemen dua](#/chips/lessons/kombinasional) dengan $m$ bit di depan koma dan $f$ bit di belakangnya, ditambah satu bit tanda. Bilangan bulat $X$ yang tersimpan berarti $\frac X{2^f}$. ¦ A [two's complement number](#/chips/lessons/kombinasional) with $m$ bits before the point and $f$ bits behind it, plus one sign bit. The stored whole number $X$ means $\frac X{2^f}$.
. Contohnya, di $Q1.14$ bilangan bulat 24576 berarti $\frac{24576}{16384}=1.5$. Koma itu tidak ada di rangkaiannya. Ia hanya ada di kepalamu dan di komentar dari kodenya. ¦ For example, in $Q1.14$ the whole number 24576 means $\frac{24576}{16384}=1.5$. That point does not exist in the circuit. It exists only in your head and in the comments of the code.
* **Menjumlahkan:** kedua bilangannya harus punya $f$ yang sama. Kalau tidak, geser dulu salah satunya. ¦ **Adding:** both numbers must have the same $f$. If not, shift one of them first.
* **Mengalikan:** $\frac X{2^{f_1}}\cdot\frac Y{2^{f_2}}=\frac{XY}{2^{f_1+f_2}}$, jadi banyaknya bit di belakang koma dijumlahkan. ¦ **Multiplying:** $\frac X{2^{f_1}}\cdot\frac Y{2^{f_2}}=\frac{XY}{2^{f_1+f_2}}$, so the numbers of bits behind the point are added.
. Jadi setelah setiap perkalian bilangannya menjadi lebih panjang. Kalau kita tidak ingin registernya terus tumbuh, kita harus membuang bit. ¦ So after every multiplication the numbers become longer. If we do not want the registers to keep growing, we must drop bits.
# Membuang bit ¦ Dropping bits
. Ada beberapa cara untuk membuang $d$ bit yang terendah. Bedanya kelihatan kecil, tetapi setelah ribuan langkah ia penting. ¦ There are several ways of dropping the lowest $d$ bits. The difference looks small, but after thousands of steps it matters.
: Memotong ¦ Cutting off :: Buang saja bit-bitnya. Hasilnya selalu dibulatkan ke bawah. ¦ Simply drop the bits. The result is always rounded down.
: Membulatkan, setengah ke atas ¦ Rounding, halves up :: Ambil bilangan yang terdekat. Yang tepat di tengah naik. ¦ Take the nearest number. One that lies exactly halfway goes up.
: Membulatkan, setengah ke genap ¦ Rounding, halves to even :: Ambil bilangan yang terdekat. Yang tepat di tengah pergi ke tetangga yang genap. ¦ Take the nearest number. One that lies exactly halfway goes to the even neighbour.
: Bias ¦ Bias :: Rata-rata dari kesalahannya. Bias yang bukan nol selalu mendorong ke arah yang sama, dan karena itu bertambah di setiap langkah. ¦ The mean of the error. A bias that is not zero always pushes in the same direction, and so it adds up at every step.
{! **Kesalahan dari setiap cara.** Kita buang $d$ bit yang terendah. Dalam satuan dari bit terakhir yang disimpan, [variansi](#/math/lessons/pr-diskrit) dari kesalahannya $\frac{1-4^{-d}}{12}$ untuk ketiga cara. Biasnya berbeda: ¦ **The error of each way.** We drop the lowest $d$ bits. In units of the last bit kept, the [variance](#/math/lessons/pr-diskrit) of the error is $\frac{1-4^{-d}}{12}$ for all three ways. The bias differs:
| Cara ¦ Way | Bias ¦ Bias |
| Memotong ¦ Cutting off | $-\frac{1-2^{-d}}2$ |
| Setengah ke atas ¦ Halves up | $+2^{-d-1}$ |
| Setengah ke genap ¦ Halves to even | $0$ |
. **Asumsi:** bagian yang dibuang, $r$ dari 0 sampai $2^d-1$, semuanya sama mungkin. Bit terakhir yang disimpan genap dan ganjil sama seringnya. ¦ **Assumptions:** the part that is dropped, $r$ from 0 to $2^d-1$, takes all values equally often. The last bit kept is even and odd equally often.
. **Langkah 1: memotong.** Kesalahannya $-\frac r{2^d}$. Rata-rata dari $r$ adalah $\frac{2^d-1}2$, dan itu memberi biasnya. Variansi dari $2^d$ bilangan bulat berturut-turut adalah $\frac{4^d-1}{12}$. Dibagi dengan $4^d$ itu memberi variansi yang disebutkan. ¦ **Step 1: cutting off.** The error is $-\frac r{2^d}$. The mean of $r$ is $\frac{2^d-1}2$, and that gives the bias. The variance of $2^d$ consecutive whole numbers is $\frac{4^d-1}{12}$. Divided by $4^d$ that gives the variance stated.
. **Langkah 2: setengah ke atas.** Itu sama dengan menambahkan $\frac12$ dan lalu memotong. Jadi biasnya naik $\frac12$, dan variansinya tetap. Yang tersisa, $2^{-d-1}$, datang dari bilangan yang tepat di tengah: mereka selalu naik. ¦ **Step 2: halves up.** That is the same as adding $\frac12$ and then cutting off. So the bias rises by $\frac12$, and the variance stays. What is left, $2^{-d-1}$, comes from the numbers exactly halfway: they always go up.
. **Langkah 3: setengah ke genap.** Dari bilangan yang tepat di tengah sekarang separuhnya naik dan separuhnya turun. Jadi biasnya hilang. Besarnya kesalahan tidak berubah, jadi variansinya juga tidak (kecuali jumlah kecil dari bias yang tadi). $\blacksquare$ ¦ **Step 3: halves to even.** Of the numbers exactly halfway now half go up and half go down. So the bias disappears. The size of the errors does not change, so neither does the variance (apart from the small amount of the earlier bias). $\blacksquare$
. **Batas berlakunya:** kalau hanya satu bit dibuang, $d=1$, separuh dari semua bilangan tepat ada di tengah. Lalu bias dari “setengah ke atas” paling besar, yaitu $\frac14$. Ini akan penting di [mesin FFT](#/chips/lessons/dh-uji). ¦ **Where it stops:** if only one bit is dropped, $d=1$, half of all numbers lie exactly halfway. Then the bias of “halves up” is largest, namely $\frac14$. This will matter in the [FFT engine](#/chips/lessons/dh-uji).
}
. Ada masalah kedua: hasilnya mungkin tidak muat di register yang baru. Kalau kita tidak melakukan apa-apa, ia **berputar**: bilangan positif yang besar menjadi negatif. Lebih baik kita **menjenuhkannya**. ¦ There is a second problem: the result may not fit in the new register. If we do nothing, it **wraps**: a large positive number becomes negative. It is better to **saturate**.
: Penjenuhan ¦ Saturation :: Ganti nilai yang terlalu besar dengan nilai terbesar yang muat, dan yang terlalu kecil dengan yang terkecil. ¦ Replace a value that is too large by the largest that fits, and one that is too small by the smallest.
$ dsp/fixed.sv
> fixed
{= **Bandingkan dengan rumusnya.** Program itu membuang $d=4$ bit. Jelaskan angka-angkanya. Apa bedanya di antara 511 dan $-461$? ¦ **Compare with the formulas.** That program drops $d=4$ bits. Explain its numbers. What is the difference between 511 and $-461$?
. **Memotong.** Biasnya $-\frac{15}{32}=-0.46875$. Variansinya $\frac{1-1/256}{12}=0.0830$. Kesalahan rms (akar dari rata-rata kuadrat) adalah $\sqrt{0.46875^2+0.0830}=0.550$. ¦ **Cutting off.** The bias is $-\frac{15}{32}=-0.46875$. The variance is $\frac{1-1/256}{12}=0.0830$. The rms error (the root of the mean square) is $\sqrt{0.46875^2+0.0830}=0.550$.
. **Membulatkan.** Biasnya $\frac1{32}=0.03125$, dan rms-nya hampir $\sqrt{0.0830}=0.288$. ¦ **Rounding.** The bias is $\frac1{32}=0.03125$, and the rms is almost $\sqrt{0.0830}=0.288$.
. **Meluap.** 10 bit dengan tanda hanya sampai 511. Dijenuhkan, 562.5 menjadi 511, dan itu salah sebesar 51. Kalau dibiarkan berputar, ia menjadi $-461$. Di sebuah pengeras suara itu terdengar sebagai klik yang keras. ¦ **Overflow.** 10 bits with a sign reach only 511. Saturated, 562.5 becomes 511, and that is wrong by 51. Left to wrap, it becomes $-461$. In a loudspeaker that is heard as a loud click.
}
. Kenapa bias begitu penting? Kalau kita mengambil rata-rata dari banyak bilangan, kesalahan yang acak saling menghapus. Bias tidak. ¦ Why does bias matter so much? If we average many numbers, random errors cancel each other. A bias does not.
& dh-bulat Galat rms dari rata-rata $M$ bilangan yang bitnya dibuang. Penggeser: bit yang dibuang. ¦ The rms error of an average of $M$ numbers whose bits were dropped. Slider: bits dropped.
# Berapa lebar yang diperlukan? ¦ How wide must it be?
. Hampir semua yang kita bangun di bagian ini adalah sebuah jumlah $y=\sum_kh_kx_k$, dengan bobot tetap $h_k$. Jumlah itu dikumpulkan di sebuah register, **akumulator**. Berapa bit yang diperlukannya? ¦ Almost everything that we build in this part is a sum $y=\sum_kh_kx_k$, with fixed weights $h_k$. That sum is collected in a register, the **accumulator**. How many bits does it need?
{! **Lebar dari akumulator.** Kalau $\lvert x_k\rvert\le X$, nilai terbesar dari $\lvert y\rvert$ tepat $X\sum_k\lvert h_k\rvert$. Kalau **hasil akhirnya** muat di $b$ bit, semua jumlah di tengah jalan boleh meluap. ¦ **The width of the accumulator.** If $\lvert x_k\rvert\le X$, the largest value of $\lvert y\rvert$ is exactly $X\sum_k\lvert h_k\rvert$. If the **final result** fits in $b$ bits, all sums along the way may overflow.
. **Asumsi:** komplemen dua yang berputar, tanpa penjenuhan di tengah jalan. ¦ **Assumption:** two's complement that wraps, without saturation along the way.
. **Langkah 1: nilai terbesar.** $\lvert y\rvert\le\sum\lvert h_k\rvert\lvert x_k\rvert\le X\sum\lvert h_k\rvert$. Itu tercapai kalau setiap $x_k$ sama dengan $X$, dengan tanda yang sama dengan $h_k$. ¦ **Step 1: the largest value.** $\lvert y\rvert\le\sum\lvert h_k\rvert\lvert x_k\rvert\le X\sum\lvert h_k\rvert$. That is reached if every $x_k$ equals $X$, with the same sign as $h_k$.
. **Langkah 2: meluap di tengah jalan.** Sebuah register dengan $b$ bit menghitung modulo $2^b$. Di akhir ia berisi $y$ modulo $2^b$, tidak peduli apa yang terjadi di antaranya. Di antara $-2^{b-1}$ dan $2^{b-1}-1$ hanya ada satu bilangan dengan sisa itu, dan itu $y$ sendiri. $\blacksquare$ ¦ **Step 2: overflow along the way.** A register of $b$ bits computes modulo $2^b$. At the end it holds $y$ modulo $2^b$, no matter what happened in between. Between $-2^{b-1}$ and $2^{b-1}-1$ there is only one number with that remainder, and that is $y$ itself. $\blacksquare$
. **Artinya.** Jenuhkan hanya sekali, di akhir. Penjenuhan di tengah jalan merusak bukti ini, dan juga hasilnya. ¦ **What it means.** Saturate only once, at the end. Saturating along the way breaks this proof, and the result as well.
}
{= **Akumulator untuk sebuah filter.** [Filter di bab nanti](#/chips/lessons/dh-fir) punya 16 bobot dengan 10 bit dan $\sum\lvert h_k\rvert=1084$. Masukannya 12 bit. Berapa bit yang diperlukan akumulatornya? ¦ **The accumulator of a filter.** The [filter of a later chapter](#/chips/lessons/dh-fir) has 16 weights of 10 bits and $\sum\lvert h_k\rvert=1084$. Its input has 12 bits. How many bits does its accumulator need?
. **Hitung.** $X=2^{11}=2048$, jadi yang terbesar $2048\cdot1084=2.22\cdot10^6$. Itu di antara $2^{21}$ dan $2^{22}$. Jadi diperlukan 22 bit dan sebuah tanda: 23. ¦ **Compute.** $X=2^{11}=2048$, so the largest is $2048\cdot1084=2.22\cdot10^6$. That lies between $2^{21}$ and $2^{22}$. So it takes 22 bits and a sign: 23.
. **Sebuah aturan kasar** menambahkan $\log_2$ dari banyaknya suku ke lebar dari satu hasil kali: $12+10+4=26$. Itu aman, tetapi membuang 3 bit. ¦ **A rough rule** adds $\log_2$ of the number of terms to the width of one product: $12+10+4=26$. That is safe, but wastes 3 bits.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| $Qm.f$ | Bilangan bulat $X$ berarti $X/2^f$ ¦ The whole number $X$ means $X/2^f$ |
| Hasil kali ¦ Product | $f_1+f_2$ bit di belakang koma ¦ $f_1+f_2$ bits behind the point |
| Kesalahan pembulatan ¦ Rounding error | Variansi $\frac{1-4^{-d}}{12}$, bias menurut caranya ¦ Variance $\frac{1-4^{-d}}{12}$, bias according to the way |
| Lebar akumulator ¦ Accumulator width | Cukup untuk $X\sum\lvert h_k\rvert$ ¦ Enough for $X\sum\lvert h_k\rvert$ |
# Tantangan ¦ Challenges
{ **Dibulatkan dua kali.** Kita ingin membuang 8 bit. Kita bisa membulatkan sekaligus. Atau kita membulatkan 4 bit, dan lalu 4 bit lagi. Keduanya memakai setengah ke atas. Untuk bagian berapa dari semua bilangan kedua cara itu memberi hasil yang berbeda? ¦ **Rounded twice.** We want to drop 8 bits. We can round at once. Or we round 4 bits, and then 4 more. Both use halves up. For what part of all numbers do the two ways give different results?
. **Langkah 1: kapan itu terjadi.** Hasilnya hanya berbeda kalau pembulatan yang pertama mendorong bilangannya tepat ke tengah. Bagian yang dibuang adalah $r$ dari 0 sampai 255. Untuk $r=120$ sampai 127 pembulatan pertama memberi $\frac8{16}$. Yang kedua lalu membulatkannya ke atas, walaupun $r$ masih di bawah 128. ¦ **Step 1: when that happens.** The results differ only if the first rounding pushes the number exactly to the middle. The dropped part is $r$ from 0 to 255. For $r=120$ to 127 the first rounding gives $\frac8{16}$. The second then rounds it up, although $r$ is still below 128.
. **Langkah 2: hitung.** $\frac8{256}=\frac1{32}$. $\blacksquare$ ¦ **Step 2: count.** That is $\frac8{256}=\frac1{32}$ of all numbers. $\blacksquare$
. **Artinya.** Bulatkan hanya sekali, di akhir. ¦ **What it means.** Round only once, at the end.
}
{ **Urutannya penting.** Tunjukkan dengan bilangan 8 bit bahwa urutan dari penjumlahan yang menjenuhkan bisa mengubah hasilnya. Buktikan lalu bahwa urutannya tidak penting kalau semua sukunya tidak negatif. ¦ **The order matters.** Show with 8-bit numbers that the order of saturating additions can change the result. Then prove that the order does not matter if no term is negative.
. **Sebuah contoh.** $100+60$ dijenuhkan menjadi 127, dan $127-60=67$. Tetapi $60-60=0$ dulu, dan lalu $100+0=100$. ¦ **An example.** $100+60$ saturates to 127, and $127-60=67$. But first $60-60=0$, and then $100+0=100$.
. **Buktinya.** Untuk suku yang tidak negatif hasilnya selalu $\min\left(\sum x_k,127\right)$. Kita tunjukkan itu dengan induksi. Misalkan setelah beberapa suku dengan jumlah $S$ registernya berisi $\min(S,127)$. Setelah suku berikutnya $x\ge0$ ia berisi ¦ **The proof.** For terms that are not negative the result is always $\min\left(\sum x_k,127\right)$. We show this by induction. Suppose that after some terms with sum $S$ the register holds $\min(S,127)$. After the next term $x\ge0$ it holds
= \min(\min(S,127)+x,\,127)=\min(S+x,\,127)
. Kalau $S\ge127$, kedua ruas memberi 127, karena $x\ge0$. Kalau tidak, mereka sama persis. Dan $\min(\sum x_k,127)$ tidak bergantung pada urutannya. $\blacksquare$ ¦ If $S\ge127$, both sides give 127, because $x\ge0$. Otherwise they are the same expression. And $\min(\sum x_k,127)$ does not depend on the order. $\blacksquare$
}
{ **Koefisien yang dibulatkan.** Sebuah filter dengan $N$ koefisien dibulatkan ke $f$ bit di belakang koma. Buktikan bahwa [respons frekuensinya](#/signals/lessons/fir-jendela) $\lvert H\rvert$ berubah paling banyak $N2^{-f-1}$ di setiap frekuensi. Tunjukkan bahwa perubahannya secara rms hanya $\sqrt{\frac N{12}}\,2^{-f}$. Berapa $f$ yang diperlukan untuk 64 koefisien, kalau perubahannya tidak boleh lebih dari $-80$ dB, yaitu $10^{-4}$? ¦ **Rounded coefficients.** A filter with $N$ coefficients is rounded to $f$ bits behind the point. Prove that its [frequency response](#/signals/lessons/fir-jendela) $\lvert H\rvert$ changes by at most $N2^{-f-1}$ at every frequency. Show that in the rms sense the change is only $\sqrt{\frac N{12}}\,2^{-f}$. What $f$ is needed for 64 coefficients, if the change must not exceed $-80$ dB, which is $10^{-4}$?
. **Langkah 1: yang terburuk.** Setiap koefisien berubah paling banyak setengah bit terakhir, $\lvert\Delta h_k\rvert\le2^{-f-1}$. Jadi ¦ **Step 1: the worst case.** Every coefficient changes by at most half a last bit, $\lvert\Delta h_k\rvert\le2^{-f-1}$. So
= \lvert\Delta H\rvert=\Big\lvert\sum_k\Delta h_ke^{-j\omega k}\Big\rvert\le\sum_k\lvert\Delta h_k\rvert\le N2^{-f-1}
. **Langkah 2: yang biasa.** Kalau kesalahannya acak dan saling bebas, variansinya dijumlahkan: $N\cdot\frac{4^{-f}}{12}$. Akarnya adalah nilai rms-nya. ¦ **Step 2: the usual case.** If the errors are random and independent, their variances add up: $N\cdot\frac{4^{-f}}{12}$. The root of that is the rms value.
. **Langkah 3: angka.** $\sqrt{\frac{64}{12}}\,2^{-f}\le10^{-4}$ memberi $f\ge14.5$, jadi 15, dan satu atau dua lagi untuk amannya. Jaminan mutlak dari Langkah 1 memerlukan $f=19$. $\blacksquare$ ¦ **Step 3: numbers.** $\sqrt{\frac{64}{12}}\,2^{-f}\le10^{-4}$ gives $f\ge14.5$, so 15, and one or two more to be safe. The absolute guarantee of Step 1 needs $f=19$. $\blacksquare$
}
? Sebuah bilangan $Q1.14$ dikalikan dengan sebuah bilangan $Q3.12$. Berapa bit di belakang koma yang dimiliki hasilnya? ¦ A $Q1.14$ number is multiplied by a $Q3.12$ number. How many bits behind the point does the result have?
+ 26
- 14
- 12
- 28
^ $f_1+f_2=14+12$. ¦ $f_1+f_2=14+12=26$.
? Apa arti dari bilangan bulat 24576 dalam $Q1.14$? ¦ What does the whole number 24576 mean in $Q1.14$?
+ 1.5
- 0.75
- 3
- 24.576
^ $\frac{24576}{2^{14}}=\frac{24576}{16384}$. ¦ $\frac{24576}{2^{14}}=\frac{24576}{16384}=1.5$.
? Kita memotong 8 bit begitu saja. Berapa kira-kira bias dari hasilnya? ¦ We simply cut off 8 bits. Roughly what is the bias of the result?
+ $-\frac12$ dari bit terakhir ¦ $-\frac12$ of the last bit
- 0
- $+\frac12$ dari bit terakhir ¦ $+\frac12$ of the last bit
- $-\frac1{12}$ dari bit terakhir ¦ $-\frac1{12}$ of the last bit
^ $-\frac{1-2^{-8}}2=-\frac{255}{512}$. ¦ $-\frac{1-2^{-8}}2=-\frac{255}{512}$, almost a half.
? Sebuah jumlah di tengah jalan meluap, tetapi hasil akhirnya muat. Kita memakai komplemen dua tanpa penjenuhan. Apa yang terjadi? ¦ A sum along the way overflows, but the final result fits. We use two's complement without saturation. What happens?
+ Hasil akhirnya tetap benar ¦ The final result is still right
- Hasil akhirnya salah sebesar satu bit ¦ The final result is wrong by one bit
- Hasil akhirnya selalu nol ¦ The final result is always zero
- Itu bergantung pada urutan dari suku-sukunya ¦ That depends on the order of the terms
^ Registernya menghitung modulo $2^b$, dan itu menghormati penjumlahan. ¦ The register computes modulo $2^b$, and that respects addition.
? Kapan sebaiknya kita menjenuhkan? ¦ When should we saturate?
+ Sekali, saat hasil akhirnya dibuat lebih sempit ¦ Once, when the final result is made narrower
- Di setiap penjumlahan ¦ At every addition
- Sebelum setiap perkalian ¦ Before every multiplication
- Tidak pernah ¦ Never
^ Penjenuhan di tengah jalan membuat kesalahan yang tidak bisa dibatalkan oleh suku-suku berikutnya. ¦ Saturating along the way makes an error that later terms cannot undo.
? Kita mengalikan $(-1)\times(-1)$ dalam $Q0.15$, dengan 16 bit. Berapa hasilnya? ¦ We multiply $(-1)\times(-1)$ in $Q0.15$, with 16 bits. What is the result?
+ 1, dan itu tidak muat ¦ 1, and that does not fit
- 1, dan itu tersimpan dengan tepat ¦ 1, and that is stored exactly
- $-1$, dan itu tersimpan dengan tepat ¦ $-1$, and that is stored exactly
- 0
^ Bilangan terbesar di $Q0.15$ adalah $1-2^{-15}$. ¦ The largest number in $Q0.15$ is $1-2^{-15}$.
`),

lesson('dh-blok', 'dh-angka', 'Blok DSP dan jadwal ¦ DSP blocks and schedules', 'Bab ini menjelaskan pengali siap pakai di sebuah FPGA, cara memindahkan register tanpa mengubah hasil, dan cara satu pengali mengerjakan banyak perkalian. ¦ This chapter explains the ready-made multipliers of an FPGA, how to move registers without changing the result, and how one multiplier can do many multiplications.', String.raw`
. Pengolahan sinyal terdiri terutama dari perkalian. Sebuah pengali yang dibuat dari [LUT](#/chips/lessons/lb-fpga) besar dan lambat. Karena itu hampir setiap FPGA punya pengali yang sudah jadi. FPGA yang kecil punya beberapa, dan yang besar punya ribuan. Di bab ini kita belajar memakainya dengan baik. ¦ Signal processing consists mostly of multiplications. A multiplier made of [LUTs](#/chips/lessons/lb-fpga) is large and slow. That is why almost every FPGA has multipliers ready made. A small FPGA has a few, and a large one has thousands. In this chapter we learn to use them well.
: Blok DSP ¦ DSP block :: Sebuah blok tetap di dalam FPGA dengan sebuah pengali, misalnya 25×18 bit, langsung diikuti oleh sebuah penjumlah, misalnya 48 bit. Di antaranya ada register yang bisa dipakai atau dilewati. ¦ A fixed block inside an FPGA with a multiplier, for example 25×18 bits, followed at once by an adder, for example 48 bits. Between them are registers that can be used or skipped.
. Kalau register-register itu tidak dipakai, sinyalnya harus melewati pengali **dan** penjumlahnya dalam satu periode. Lalu bloknya berjalan kira-kira separuh kecepatannya. Tetapi bolehkah kita menambah register di mana saja kita mau, tanpa merusak perhitungannya? ¦ If those registers are not used, the signal must pass the multiplier **and** the adder within one period. Then the block runs at about half its speed. But may we add registers wherever we want, without spoiling the computation?
# Memindahkan register ¦ Moving registers
. Kita menggambarkan rangkaiannya sebagai blok-blok logika, dengan kabel $u\to v$ di antaranya. Di setiap kabel ada sejumlah register $w$, mungkin nol. ¦ We picture the circuit as blocks of logic, with wires $u\to v$ between them. On every wire there is a number of registers $w$, possibly zero.
: Retiming ¦ Retiming :: Memindahkan register di sebuah rangkaian tanpa mengubah logika di antaranya. ¦ Moving registers in a circuit without changing the logic between them.
{! **Aturan dari retiming.** Beri setiap blok $v$ sebuah bilangan bulat $r(v)$. Ubah banyaknya register di setiap kabel $u\to v$ dari $w$ menjadi $w+r(v)-r(u)$. Kalau tidak ada yang menjadi negatif, rangkaian yang baru menghitung hal yang sama. Setiap blok $v$ hanya bekerja $r(v)$ clock lebih lambat. ¦ **The rule of retiming.** Give every block $v$ a whole number $r(v)$. Change the number of registers on every wire $u\to v$ from $w$ to $w+r(v)-r(u)$. If none becomes negative, the new circuit computes the same thing. Every block $v$ merely works $r(v)$ clocks later.
. **Asumsi:** semua register memakai clock yang sama, dan nilai awalnya boleh disesuaikan. ¦ **Assumptions:** all registers use the same clock, and their initial values may be adapted.
. **Langkah 1: dugaan.** Sebut $s_u[n]$ keluaran dari blok $u$ di rangkaian lama, di clock $n$. Kita menduga bahwa di rangkaian baru itu $s'_u[n]=s_u[n-r(u)]$. ¦ **Step 1: a guess.** Call $s_u[n]$ the output of block $u$ in the old circuit, at clock $n$. We guess that in the new circuit it is $s'_u[n]=s_u[n-r(u)]$.
. **Langkah 2: periksa.** Yang tiba di blok $v$ lewat kabel itu sudah melewati $w+r(v)-r(u)$ register: ¦ **Step 2: check.** What arrives at block $v$ over that wire has passed $w+r(v)-r(u)$ registers:
= s'_u[n-w-r(v)+r(u)]=s_u[n-w-r(v)]
. Itu tepat masukannya yang lama, $r(v)$ clock lebih lambat. Jadi keluaran dari $v$ juga yang lama, $r(v)$ clock lebih lambat. Dugaan kita cocok di setiap blok. $\blacksquare$ ¦ That is exactly its old input, $r(v)$ clocks later. So the output of $v$ is also the old one, $r(v)$ clocks later. Our guess fits at every block. $\blacksquare$
. **Artinya untuk sebuah putaran.** Kalau kita berjalan sepanjang sebuah putaran (loop) kembali ke blok yang sama, semua $r$ saling menghapus. Jadi banyaknya register di sebuah putaran **tidak bisa** diubah. ¦ **What it means for a loop.** If we walk along a loop back to the same block, all $r$ cancel. So the number of registers in a loop **cannot** be changed.
. **Artinya tanpa putaran.** Di jalur yang hanya maju kita boleh menambah register sebanyak yang kita mau. Itu [pipelining](#/chips/lessons/fifo-pipeline), dan harganya hanya latensi. ¦ **What it means without loops.** On a path that only goes forward we may add as many registers as we like. That is [pipelining](#/chips/lessons/fifo-pipeline), and its only price is latency.
}
@ dh-geser Atas: jalur terpanjang melewati pengali dan dua penjumlah. Bawah: hasilnya sama, tetapi tiap jalur hanya melewati satu blok. ¦ Top: the longest path goes through the multiplier and two adders. Bottom: the same results, but every path crosses only one block.
# Satu pengali, banyak pekerjaan ¦ One multiplier, many jobs
. Sebuah sinyal audio punya 48 000 sampel per detik, dan sebuah FPGA berjalan dengan 100 juta clock per detik. Di antara dua sampel ada lebih dari 2000 clock. Akan boros kalau setiap perkalian mendapat pengalinya sendiri. ¦ An audio signal has 48,000 samples per second, and an FPGA runs at 100 million clocks per second. Between two samples there are more than 2000 clocks. It would be wasteful to give every multiplication its own multiplier.
{! **Berapa pengali yang diperlukan.** Setiap sampel memerlukan $M$ perkalian. Laju sampelnya $f_s$ dan clock-nya $f_c$. Maka diperlukan paling sedikit $\left\lceil\frac{Mf_s}{f_c}\right\rceil$ pengali. Kalau rangkaiannya tidak punya putaran, sebanyak itu juga cukup. ¦ **How many multipliers are needed.** Every sample needs $M$ multiplications. The sample rate is $f_s$ and the clock is $f_c$. Then at least $\left\lceil\frac{Mf_s}{f_c}\right\rceil$ multipliers are needed. If the circuit has no loops, that many are also enough.
. **Asumsi:** $P=\frac{f_c}{f_s}$, banyaknya clock per sampel, adalah bilangan bulat. Setiap pengali bisa menerima pekerjaan baru di setiap clock. ¦ **Assumptions:** $P=\frac{f_c}{f_s}$, the number of clocks per sample, is a whole number. Every multiplier can accept a new job at every clock.
. **Langkah 1: tidak bisa kurang.** Satu pengali mengerjakan paling banyak $P$ perkalian per sampel. Jadi diperlukan paling sedikit $\frac MP$. ¦ **Step 1: fewer is impossible.** One multiplier does at most $P$ multiplications per sample. So at least $\frac MP$ are needed.
. **Langkah 2: itu cukup.** Dengan $K$ pengali ada $KP$ petak per sampel: sebuah pengali dan salah satu dari $P$ clock. Bagikan $M$ perkaliannya ke petak-petak itu. Data yang datang terlalu awal menunggu di register. Tanpa putaran itu hanya menambah latensi. $\blacksquare$ ¦ **Step 2: that is enough.** With $K$ multipliers there are $KP$ slots per sample: a multiplier and one of the $P$ clocks. Hand out the $M$ multiplications to those slots. Data that arrive too early wait in registers. Without loops that only adds latency. $\blacksquare$
. **Batas berlakunya:** mux dan memori yang mengantarkan datanya juga memerlukan tempat. Untuk pengali yang kecil berbagi bisa lebih mahal daripada membuat beberapa. ¦ **Where it stops:** the muxes and memories that bring the data need room as well. For small multipliers sharing can cost more than building several.
}
& dh-jadwal Pengali yang perlu terhadap laju sampel (MHz) dengan clock 200 MHz. Penggeser: banyaknya tap. ¦ Multipliers needed against the sample rate (MHz) at a 200 MHz clock. Slider: the number of taps.
{= **Sebuah filter gema.** Sebuah filter untuk audio punya 4096 koefisien (**tap**), laju sampel 48 kHz, dan dua saluran (stereo). Clock-nya 100 MHz. Berapa pengali yang diperlukan? ¦ **An echo filter.** A filter for audio has 4096 coefficients (**taps**), a sample rate of 48 kHz, and two channels (stereo). The clock is 100 MHz. How many multipliers are needed?
. **Hitung.** $2\cdot4096\cdot48\,000=3.93\cdot10^8$ perkalian per detik. Dibagi $10^8$ itu 3.93, jadi 4 pengali. ¦ **Compute.** $2\cdot4096\cdot48\,000=3.93\cdot10^8$ multiplications per second. Divided by $10^8$ that is 3.93, so 4 multipliers.
. **Lebih baik lagi.** Dengan [konvolusi lewat FFT](#/signals/lessons/konvolusi-melingkar) satu pengali sudah lebih dari cukup. ¦ **Better still.** With [convolution through the FFT](#/signals/lessons/konvolusi-melingkar) one multiplier is more than enough.
}
{= **Berapa hasil kali yang aman?** Hasil kali dari 25×18 bit dengan tanda dijumlahkan di akumulator dengan 48 bit. Berapa hasil kali pasti bisa dijumlahkan tanpa meluap, apa pun nilainya? ¦ **How many products are safe?** Products of 25×18 bits with sign are added in an accumulator of 48 bits. How many products can certainly be added without overflow, whatever their values?
. **Hitung.** Hasil kali terbesar $2^{24}\cdot2^{17}=2^{41}$. Akumulatornya sampai $2^{47}-1$. Jadi 63 hasil kali pasti aman, dan 64 tepat tidak lagi. ¦ **Compute.** The largest product is $2^{24}\cdot2^{17}=2^{41}$. The accumulator reaches $2^{47}-1$. So 63 products are certainly safe, and 64 just no longer.
. **Artinya.** Untuk sebuah filter yang sebenarnya pakailah [$\sum\lvert h_k\rvert$](#/chips/lessons/dh-tetap). Itu mengizinkan jauh lebih banyak. ¦ **What it means.** For a real filter use [$\sum\lvert h_k\rvert$](#/chips/lessons/dh-tetap). That allows far more.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Blok DSP ¦ DSP block | Pengali, penjumlah, dan register di antaranya ¦ A multiplier, an adder, and registers between them |
| Retiming | $w\to w+r(v)-r(u)$ |
| Putaran ¦ Loop | Banyaknya register di dalamnya tidak berubah ¦ The number of registers in it does not change |
| Pengali yang diperlukan ¦ Multipliers needed | $\left\lceil\frac{Mf_s}{f_c}\right\rceil$ |
# Tantangan ¦ Challenges
{ **Contoh dari Leiserson dan Saxe.** Sebuah rangkaian punya empat pembanding $c_1\to c_2\to c_3\to c_4$, masing-masing 3 ns, dengan satu register di setiap kabel di antara mereka. $c_1$ mendapat masukan dari luar, juga lewat satu register. Hasil dari pembandingnya dijumlahkan dalam sebuah rantai tanpa register: $a_1=c_4+c_3$, $a_2=a_1+c_2$, dan $a_3=a_2+c_1$. Setiap penjumlah memerlukan 7 ns. $a_3$ pergi ke luar, dan dunia luar memberi masukan berikutnya di clock yang sama. Tunjukkan bahwa periodenya 24 ns, dan temukan sebuah retiming dengan 13 ns. ¦ **The example of Leiserson and Saxe.** A circuit has four comparators $c_1\to c_2\to c_3\to c_4$, 3 ns each, with one register on every wire between them. $c_1$ gets its input from outside, also through one register. The results of the comparators are added in a chain without registers: $a_1=c_4+c_3$, $a_2=a_1+c_2$, and $a_3=a_2+c_1$. Every adder takes 7 ns. $a_3$ goes outside, and the outside world gives the next input in the same clock. Show that the period is 24 ns, and find a retiming with 13 ns.
. **Langkah 1: sebelumnya.** Jalur terpanjang tanpa register adalah $c_4\to a_1\to a_2\to a_3$: $3+7+7+7=24$ ns. ¦ **Step 1: before.** The longest path without registers is $c_4\to a_1\to a_2\to a_3$: $3+7+7+7=24$ ns.
. **Langkah 2: pilih $r$.** Dunia luar tetap di 0. ¦ **Step 2: choose $r$.** The outside world stays at 0.
| Blok ¦ Block | $c_1$ | $c_2$ | $c_3$ | $c_4$ | $a_1$ | $a_2$ | $a_3$ |
| $r$ | $-1$ | $-1$ | $-2$ | $-2$ | $-2$ | $-1$ | $0$ |
. **Langkah 3: periksa setiap kabel** dengan $w+r(v)-r(u)$. Tidak boleh ada yang negatif. ¦ **Step 3: check every wire** with $w+r(v)-r(u)$. None may be negative.
| Kabel ¦ Wire | Dulu ¦ Before | Sekarang ¦ Now |
| Luar $\to c_1$ ¦ Outside $\to c_1$ | 1 | 0 |
| $c_1\to c_2$ | 1 | 1 |
| $c_2\to c_3$ | 1 | 0 |
| $c_3\to c_4$ | 1 | 1 |
| $c_4\to a_1$, $c_3\to a_1$, $c_2\to a_2$ | 0 | 0 |
| $a_1\to a_2$, $a_2\to a_3$, $c_1\to a_3$ | 0 | 1 |
| $a_3\to$ luar ¦ $a_3\to$ outside | 0 | 0 |
. **Langkah 4: jalur terpanjang yang baru** adalah $c_2\to c_3\to a_1$: $3+3+7=13$ ns. Tidak ada retiming yang lebih baik. Sebuah program kecil bisa mencoba semua kemungkinan untuk memastikannya. $\blacksquare$ ¦ **Step 4: the new longest path** is $c_2\to c_3\to a_1$: $3+3+7=13$ ns. No retiming does better. A small program can try all possibilities to make sure. $\blacksquare$
}
{ **Lebih lambat supaya lebih cepat.** Ganti **setiap** register di sebuah rangkaian dengan $C$ register berturut-turut. Buktikan bahwa rangkaiannya sekarang mengerjakan $C$ deretan data yang saling bebas, bergiliran. Kenapa itu berguna untuk sebuah rangkaian dengan putaran? ¦ **Slower in order to be faster.** Replace **every** register in a circuit by $C$ registers in a row. Prove that the circuit now works on $C$ independent sequences of data, in turn. Why is that useful for a circuit with loops?
. **Buktinya.** Setiap nilai di clock $n$ sekarang hanya bergantung pada nilai di clock $n$, $n-C$, $n-2C$, dan seterusnya. Clock dengan sisa yang berbeda modulo $C$ karena itu tidak pernah saling memengaruhi. $\blacksquare$ ¦ **The proof.** Every value at clock $n$ now depends only on values at clocks $n$, $n-C$, $n-2C$, and so on. Clocks with different remainders modulo $C$ therefore never influence each other. $\blacksquare$
. **Kenapa berguna.** Setiap putaran sekarang punya $C$ kali lebih banyak register. Dengan retiming mereka bisa disebar di antara logikanya, dan clock-nya menjadi lebih cepat. Misalnya 32 saluran audio bisa berbagi satu filter dengan pipeline yang dalam. ¦ **Why it is useful.** Every loop now has $C$ times as many registers. By retiming they can be spread through its logic, and the clock becomes faster. For example 32 audio channels can share one filter with a deep pipeline.
}
{ **Sebuah pengali yang lebar.** Kamu punya blok yang mengalikan dua bilangan 17 bit tanpa tanda, dan kamu memerlukan 34×34 bit. Buat itu dengan empat blok, dan lalu dengan tiga. Apa kesulitannya dengan tiga? ¦ **A wide multiplier.** You have blocks that multiply two 17-bit numbers without sign, and you need 34×34 bits. Build that with four blocks, and then with three. What is the difficulty with three?
. **Langkah 1: empat.** Tulis $a=a_12^{17}+a_0$ dan $b=b_12^{17}+b_0$. Maka $ab=a_1b_12^{34}+(a_1b_0+a_0b_1)2^{17}+a_0b_0$, dan itu empat hasil kali. ¦ **Step 1: four.** Write $a=a_12^{17}+a_0$ and $b=b_12^{17}+b_0$. Then $ab=a_1b_12^{34}+(a_1b_0+a_0b_1)2^{17}+a_0b_0$, and those are four products.
. **Langkah 2: tiga (Karatsuba).** Bagian tengahnya bisa didapat dari kedua hasil kali yang lain dan satu yang baru: ¦ **Step 2: three (Karatsuba).** The middle part can be obtained from the two other products and one new one:
= a_1b_0+a_0b_1=(a_1+a_0)(b_1+b_0)-a_1b_1-a_0b_0
. **Langkah 3: kesulitannya.** $a_1+a_0$ punya **18** bit, dan itu tidak muat lagi di bloknya. Bit yang ke-18 harus dikerjakan tersendiri dengan LUT. Atau kita memakai potongan dengan 16 bit, dan itu hanya cukup untuk 32×32. $\blacksquare$ ¦ **Step 3: the difficulty.** $a_1+a_0$ has **18** bits, and that no longer fits the block. The 18th bit must be handled separately with LUTs. Or we use pieces of 16 bits, and that is enough only for 32×32. $\blacksquare$
}
? Sebuah filter dengan 64 tap menerima 10 juta sampel per detik. Clock-nya 160 MHz. Berapa pengali paling sedikit yang diperlukan? ¦ A filter with 64 taps takes in 10 million samples per second. The clock is 160 MHz. How many multipliers are needed at least?
+ 4
- 64
- 16
- 1
^ $\frac{64\cdot10}{160}=4$. ¦ $\frac{64\cdot10}{160}=4$ multipliers.
? Register ditambahkan di sebuah jalur yang hanya maju, tanpa putaran. Apa yang berubah? ¦ Registers are added on a path that only goes forward, without loops. What changes?
+ Latensinya ¦ The latency
- Nilai dari hasilnya ¦ The values of the results
- Laju sampelnya, yang menjadi lebih rendah ¦ The sample rate, which becomes lower
- Banyaknya pengali yang diperlukan ¦ The number of multipliers needed
^ Semua hasilnya keluar, hanya beberapa clock lebih lambat. ¦ All results come out, only some clocks later.
? Sebuah putaran punya 2 register. Berapa yang dimilikinya setelah retiming? ¦ A loop has 2 registers. How many does it have after retiming?
+ Tetap 2 ¦ Still 2
- Mungkin 4 ¦ Perhaps 4
- Mungkin 0 ¦ Perhaps 0
- Itu bergantung pada clock-nya ¦ That depends on the clock
^ Sepanjang sebuah putaran semua bilangan $r$ saling menghapus. ¦ Along a loop all numbers $r$ cancel.
? Kenapa sebuah blok DSP kadang hanya berjalan separuh kecepatannya? ¦ Why does a DSP block sometimes run at only half its speed?
+ Karena register di dalamnya tidak dipakai ¦ Because the registers inside it are not used
- Karena chip-nya terlalu panas ¦ Because the chip is too hot
- Karena bilangannya punya terlalu sedikit bit ¦ Because the numbers have too few bits
- Karena bilangannya punya tanda ¦ Because the numbers have a sign
^ Pengali dan penjumlahnya lalu menjadi satu jalur yang panjang. ¦ The multiplier and the adder then become one long path.
? Sebuah putaran berisi logika selama 9 ns dan 3 register. Berapa periode terpendek yang mungkin dengan retiming? ¦ A loop contains 9 ns of logic and 3 registers. What is the shortest period possible by retiming?
+ 3 ns
- 9 ns
- 27 ns
- 1 ns
^ Kalau logikanya terbagi rata, ada 3 ns di antara dua register. ¦ If the logic is divided evenly, there are 3 ns between two registers.
? 8 saluran memakai satu filter dengan putaran secara bergiliran. Dengan apa setiap registernya diganti? ¦ 8 channels take turns using one filter with a loop. What is every register replaced by?
+ 8 register berturut-turut ¦ 8 registers in a row
- 1 register ¦ 1 register
- 4 register berturut-turut ¦ 4 registers in a row
- Tidak diperlukan register lagi ¦ No register is needed any more
^ Setiap saluran memerlukan nilai lamanya sendiri. ¦ Every channel needs its own old values.
`),

lesson('dh-fir', 'dh-angka', 'Filter FIR di silikon ¦ FIR filters in silicon', 'Bab ini menjelaskan tiga cara membangun filter FIR yang sama, dan cara menghemat pengali dengan memakai simetri. ¦ This chapter explains three ways of building the same FIR filter, and how to save multipliers by using symmetry.', String.raw`
. Di jalur sinyal kita belajar [merancang filter FIR](#/signals/lessons/fir-jendela). Hasilnya selalu sederetan koefisien. Sekarang kita ingin membuat rangkaiannya. Rumusnya hanya satu, tetapi ada beberapa rangkaian untuknya, dan mereka sangat berbeda dalam harga dan kecepatan. ¦ In the signals track we learned to [design FIR filters](#/signals/lessons/fir-jendela). The result is always a list of coefficients. Now we want to make the circuit. There is only one formula, but there are several circuits for it, and they differ greatly in price and speed.
: Filter FIR ¦ FIR filter :: Sebuah filter yang setiap keluarannya adalah jumlah berbobot dari $N$ masukan terakhir. $h_0,\dots,h_{N-1}$ adalah koefisien atau **tap**-nya. ¦ A filter whose every output is a weighted sum of the last $N$ inputs. $h_0,\dots,h_{N-1}$ are its coefficients or **taps**.
= y[n]=\sum_{k=0}^{N-1}h_k\,x[n-k]
# Tiga rangkaian ¦ Three circuits
. Kode berikut berisi filter yang sama tiga kali, dengan 16 tap. ¦ The next code contains the same filter three times, with 16 taps.
* **Serial.** Satu pengali mengerjakan ke-16 perkaliannya bergantian. ¦ **Serial.** One multiplier does all 16 multiplications in turn.
* **Transposisi.** 16 pengali bekerja sekaligus, dan jumlah sementaranya berjalan ke arah keluaran lewat register. ¦ **Transposed.** 16 multipliers work at once, and the partial sums walk towards the output through registers.
* **Simetris.** 8 pengali, masing-masing untuk dua tap yang sama. ¦ **Symmetric.** 8 multipliers, each for two equal taps.
$ dsp/fir.sv
> fir
{! **Bentuk transposisi.** Sebut $z_i$ isi dari register jumlah sementara. Dengan $z_N=0$ dan $z_i[n]=z_{i+1}[n-1]+h_ix[n]$ didapat $y=z_0$. Jalur terpanjangnya hanya satu pengali dan satu penjumlah, berapa pun panjang filternya. ¦ **The transposed form.** Call $z_i$ the partial sums. With $z_N=0$ and $z_i[n]=z_{i+1}[n-1]+h_ix[n]$ we get $y=z_0$. Its longest path is only one multiplier and one adder, however long the filter.
. **Asumsi:** semua register mulai dengan nol. ¦ **Assumption:** all registers start at zero.
. **Buktinya.** Masukkan rumus itu ke dalam dirinya sendiri berulang kali: ¦ **The proof.** Insert the formula into itself again and again:
= z_0[n]=h_0x[n]+z_1[n-1]=h_0x[n]+h_1x[n-1]+z_2[n-2]=\dots=\sum_kh_kx[n-k]
. Setiap jumlah sementara punya registernya sendiri, jadi di antara dua register hanya ada satu pengali dan satu penjumlah. $\blacksquare$ ¦ Every partial sum has its own register, so between two registers there is only one multiplier and one adder. $\blacksquare$
. **Bandingkan dengan bentuk langsung.** Bentuk itu menyimpan sampelnya dan menjumlahkan semua $N$ hasil kali sekaligus. Itu sebuah pohon dengan $\lceil\log_2N\rceil$ tingkat penjumlah, kecuali kalau ia diberi pipeline. ¦ **Compare with the direct form.** That form stores the samples and adds all $N$ products at once. That is a tree with $\lceil\log_2N\rceil$ levels of adders, unless it is pipelined.
. **Batas berlakunya:** di bentuk transposisi $x[n]$ harus sampai ke **semua** pengali dalam satu periode. Untuk ratusan tap kabel itu sendiri menjadi lambat. Registernya juga menyimpan jumlah yang lebar, dan bukan sampel yang sempit. ¦ **Where it stops:** in the transposed form $x[n]$ must reach **all** multipliers within one period. For hundreds of taps that wire itself becomes slow. The registers also hold wide sums instead of narrow samples.
}
{= **Kenapa 17 clock?** Versi serial punya 16 perkalian, tetapi memerlukan 17 clock per sampel. Kenapa? Berapa laju sampelnya dengan 200 MHz? ¦ **Why 17 clocks?** The serial version has 16 multiplications, but needs 17 clocks per sample. Why? What is its sample rate at 200 MHz?
. **Satu clock tambahan.** Kodenya memakai satu clock untuk memasukkan sampel yang baru, sebelum perkalian yang pertama. ¦ **One extra clock.** The code uses one clock to take in the new sample, before the first multiplication.
. **Lajunya.** $\frac{200}{17}=11.8$ juta sampel per detik. Kalau sampel yang baru dimasukkan selama perkalian terakhir, itu $\frac{200}{16}=12.5$ juta. ¦ **The rate.** $\frac{200}{17}=11.8$ million samples per second. If the new sample is taken in during the last multiplication, it is $\frac{200}{16}=12.5$ million.
}
. Koefisien dari filter ini sudah dibulatkan. Grafik berikut menunjukkan apa yang terjadi kalau mereka dibulatkan lebih kasar. ¦ The coefficients of this filter have been rounded. The next graph shows what happens if they are rounded more coarsely.
& dh-taps Besar respons filter itu (dB) dengan koefisien yang dibulatkan lebih kasar. Penggeser: bit di belakang koma. ¦ The magnitude response of that filter (dB) with more coarsely rounded coefficients. Slider: bits behind the point.
{= **Penguatan yang sedikit kurang.** Koefisien dari filter itu bersama 992, dengan 10 bit di belakang koma. Berapa penguatannya untuk sinyal yang tetap (DC)? ¦ **A gain that is slightly too small.** The coefficients of that filter add up to 992, with 10 bits behind the point. What is its gain for a constant signal (DC)?
. **Hitung.** Untuk masukan yang tetap keluarannya adalah masukan itu kali $\sum h_k$. Jadi $\frac{992}{1024}=0.969$, atau $-0.27$ dB. ¦ **Compute.** For a constant input the output is that input times $\sum h_k$. So $\frac{992}{1024}=0.969$, or $-0.27$ dB.
. **Artinya.** Kalau itu mengganggu, kalikan semua koefisiennya dengan sebuah faktor **sebelum** membulatkannya, dan bukan sesudahnya. ¦ **What it means.** If that matters, multiply all coefficients by a factor **before** rounding them, and not after.
}
# Lebih sedikit pengali ¦ Fewer multipliers
. Filter dengan [fase linear](#/signals/lessons/tunda-grup) punya koefisien yang simetris: $h_k=h_{N-1-k}$. Itu berarti setiap perkalian dikerjakan dua kali dengan bobot yang sama. ¦ Filters with [linear phase](#/signals/lessons/tunda-grup) have symmetric coefficients: $h_k=h_{N-1-k}$. This means that every multiplication is done twice with the same weight.
{! **Dua cara untuk menghemat.** Sebuah filter yang simetris cukup dengan $\left\lceil\frac N2\right\rceil$ pengali. Filter apa pun yang harus menerima **dua** sampel per clock cukup dengan $\frac{3N}2$ pengali, sebagai ganti $2N$. ¦ **Two ways of saving.** A symmetric filter manages with $\left\lceil\frac N2\right\rceil$ multipliers. Any filter that must take in **two** samples per clock manages with $\frac{3N}2$ multipliers, instead of $2N$.
. **Asumsi:** di bagian kedua $N$ genap. ¦ **Assumption:** in the second part $N$ is even.
. **Langkah 1: simetri.** Jumlahkan dulu kedua sampel dengan bobot yang sama: $h_k\left(x[n-k]+x[n-N+1+k]\right)$. Satu penjumlah menggantikan satu pengali. ¦ **Step 1: symmetry.** First add the two samples with the same weight: $h_k\left(x[n-k]+x[n-N+1+k]\right)$. One adder replaces one multiplier.
. **Langkah 2: dua sampel per clock.** Tulis semuanya dengan [transformasi z](#/signals/lessons/transformasi-z), dan pisahkan sampel genap dan ganjil: $X=X_0+z^{-1}X_1$ dan $H=H_0+z^{-1}H_1$. Kalikan, dan kumpulkan bagian genap $Y_0$ dan ganjil $Y_1$: ¦ **Step 2: two samples per clock.** Write everything with the [z-transform](#/signals/lessons/transformasi-z), and separate even and odd samples: $X=X_0+z^{-1}X_1$ and $H=H_0+z^{-1}H_1$. Multiply, and collect the even part $Y_0$ and the odd part $Y_1$:
= Y_0=H_0X_0+z^{-2}H_1X_1
= Y_1=(H_0+H_1)(X_0+X_1)-H_0X_0-H_1X_1
. Yang diperlukan hanya tiga filter: $H_0X_0$, $H_1X_1$, dan $(H_0+H_1)(X_0+X_1)$. Masing-masing punya $\frac N2$ tap. Bersama itu $\frac{3N}2$ pengali. $\blacksquare$ ¦ Only three filters are needed: $H_0X_0$, $H_1X_1$ and $(H_0+H_1)(X_0+X_1)$. Each has $\frac N2$ taps. Together those are $\frac{3N}2$ multipliers. $\blacksquare$
. **Batas berlakunya:** masukan dari filter ketiga satu bit lebih lebar. Dan simetri dari $H$ mungkin hilang di $H_0$ dan $H_1$. ¦ **Where it stops:** the input of the third filter is one bit wider. And the symmetry of $H$ may be lost in $H_0$ and $H_1$.
}
# Ringkasan ¦ Summary
| Bentuk ¦ Form | Pengali ¦ Multipliers | Sampel per clock ¦ Samples per clock |
| Serial | 1 | $\frac1N$ |
| Langsung atau transposisi ¦ Direct or transposed | $N$ | 1 |
| Simetris ¦ Symmetric | $\left\lceil\frac N2\right\rceil$ | 1 |
| Cepat, dua sekaligus ¦ Fast, two at once | $\frac{3N}2$ | 2 |
# Tantangan ¦ Challenges
{ **Filter setengah pita.** Sebuah filter simetris dihitung dari tap tengahnya, jadi $k$ berjalan dari $-K$ sampai $K$. Respons frekuensinya real, dan memenuhi $H(\omega)+H(\pi-\omega)=1$. Buktikan bahwa semua $h_k$ dengan $k$ genap adalah nol, kecuali $h_0$. Berapa pengali yang diperlukan untuk panjang 63? ¦ **The half-band filter.** A symmetric filter is counted from its middle tap, so $k$ runs from $-K$ to $K$. Its frequency response is real, and satisfies $H(\omega)+H(\pi-\omega)=1$. Prove that all $h_k$ with $k$ even are zero, except $h_0$. How many multipliers are needed for length 63?
. **Langkah 1: tap dari $H(\pi-\omega)$.** Menggeser frekuensinya dengan $\pi$ mengalikan $h_k$ dengan $(-1)^k$. Membalik $\omega$ tidak mengubah apa pun, karena $h$ simetris. ¦ **Step 1: the taps of $H(\pi-\omega)$.** Shifting the frequency by $\pi$ multiplies $h_k$ by $(-1)^k$. Reversing $\omega$ changes nothing, because $h$ is symmetric.
. **Langkah 2: jumlahkan.** Ruas kanan, 1, hanya punya satu tap, di $k=0$. Jadi $\left(1+(-1)^k\right)h_k$ sama dengan 1 untuk $k=0$ dan 0 untuk yang lain. Untuk $k$ genap itu $2h_k$. Jadi $h_0=\frac12$, dan semua $h_k$ genap yang lain nol. ¦ **Step 2: add up.** The right-hand side, 1, has only one tap, at $k=0$. So $\left(1+(-1)^k\right)h_k$ equals 1 for $k=0$ and 0 for the others. For even $k$ this is $2h_k$. So $h_0=\frac12$, and all other even $h_k$ are zero.
. **Langkah 3: panjang 63.** $k$ berjalan dari $-31$ sampai 31. Di antaranya 32 ganjil, dan mereka simetris. Jadi 16 pengali cukup. Tap tengahnya $\frac12$, dan itu hanya sebuah geseran. $\blacksquare$ ¦ **Step 3: length 63.** $k$ runs from $-31$ to 31. Of those 32 are odd, and they are symmetric. So 16 multipliers are enough. The middle tap is $\frac12$, and that is only a shift. $\blacksquare$
}
{ **Tanpa pengali sama sekali.** Buat sebuah filter FIR dengan 4 tap dan masukan 12 bit, hanya dengan sebuah tabel berisi 16 bilangan dan satu akumulator. ¦ **Without any multiplier.** Build an FIR filter with 4 taps and 12-bit input, using only a table of 16 numbers and one accumulator.
. **Langkah 1: tulis sampelnya dalam bit.** Sebut $b_{k,i}$ bit ke-$i$ dari $x_k$. Dalam komplemen dua bit tertinggi bernilai negatif: $x_k=-2^{11}b_{k,11}+\sum_{i<11}2^ib_{k,i}$. ¦ **Step 1: write the samples in bits.** Call $b_{k,i}$ bit $i$ of $x_k$. In two's complement the highest bit counts negatively: $x_k=-2^{11}b_{k,11}+\sum_{i<11}2^ib_{k,i}$.
. **Langkah 2: tukar urutan jumlahnya.** Untuk setiap $i$ kumpulkan keempat bitnya, dan sebut $T_i=\sum_kh_kb_{k,i}$. Maka ¦ **Step 2: exchange the order of the sums.** For every $i$ collect the four bits, and call $T_i=\sum_kh_kb_{k,i}$. Then
= y=-2^{11}T_{11}+\sum_{i<11}2^i\,T_i
. **Langkah 3: tabelnya.** $T_i$ hanya bergantung pada empat bit, jadi hanya ada 16 nilai yang mungkin. Mereka disimpan di sebuah tabel. Setiap clock kita ambil satu bit dari setiap sampel, cari $T_i$, dan tambahkan ke akumulator. Setelah 12 clock hasilnya jadi. $\blacksquare$ ¦ **Step 3: the table.** $T_i$ depends on only four bits, so only 16 values are possible. They are stored in a table. Every clock we take one bit of every sample, look up $T_i$, and add it to the accumulator. After 12 clocks the result is ready. $\blacksquare$
. **Artinya.** Cara ini disebut **aritmetika terdistribusi**. LUT-4 dari sebuah FPGA tepat cocok untuknya. ¦ **What it means.** This method is called **distributed arithmetic**. The LUT-4s of an FPGA fit it exactly.
}
{ **Menurunkan lajunya.** Sebuah filter dengan 96 tap menerima 160 juta sampel per detik. Setelah filternya [hanya satu dari setiap 8 sampel](#/signals/lessons/ubah-laju) disimpan. Buktikan bahwa 12 pengali dengan 160 MHz cukup, dan dengan simetri 6. ¦ **Lowering the rate.** A filter with 96 taps takes in 160 million samples per second. After the filter [only one of every 8 samples](#/signals/lessons/ubah-laju) is kept. Prove that 12 multipliers at 160 MHz are enough, and 6 with symmetry.
. **Langkah 1: jangan hitung yang dibuang.** Dari setiap 8 keluaran 7 dibuang. Jadi diperlukan 96 perkalian per 8 clock, atau 12 per clock. ¦ **Step 1: do not compute what is dropped.** Of every 8 outputs 7 are dropped. So 96 multiplications per 8 clocks are needed, or 12 per clock.
. **Langkah 2: jadwalnya.** Pengali ke-$i$ mengerjakan tap $8i$ sampai $8i+7$ bergiliran. Hasilnya dikumpulkan selama 8 clock. ¦ **Step 2: the schedule.** Multiplier number $i$ does taps $8i$ to $8i+7$ in turn. The results are collected over 8 clocks.
. **Langkah 3: simetri.** Dengan menjumlahkan pasangannya dulu tinggal 48 perkalian, jadi 6 pengali. $\blacksquare$ ¦ **Step 3: symmetry.** By adding the pairs first only 48 multiplications are left, so 6 multipliers. $\blacksquare$
}
? Sebuah filter FIR yang simetris punya 101 tap. Berapa pengali yang diperlukan, dengan satu sampel per clock? ¦ A symmetric FIR filter has 101 taps. How many multipliers are needed, at one sample per clock?
+ 51
- 50
- 101
- 26
^ Ada 50 pasang, dan satu tap di tengah. ¦ There are 50 pairs, and one tap in the middle.
? Apa jalur terpanjang di sebuah filter FIR transposisi dengan 200 tap? ¦ What is the longest path in a transposed FIR filter with 200 taps?
+ Satu pengali dan satu penjumlah ¦ One multiplier and one adder
- Satu pengali dan 8 penjumlah ¦ One multiplier and 8 adders
- 200 penjumlah ¦ 200 adders
- 200 pengali ¦ 200 multipliers
^ Setiap jumlah sementara punya registernya sendiri. ¦ Every partial sum has its own register.
? Apa kelemahan dari bentuk transposisi untuk filter yang panjang? ¦ What is the weakness of the transposed form for long filters?
+ $x[n]$ harus sampai ke semua pengali sekaligus ¦ $x[n]$ must reach all multipliers at once
- Hasilnya kurang teliti ¦ Its results are less exact
- Ia tidak bisa punya koefisien yang simetris ¦ It cannot have symmetric coefficients
- Ia memerlukan dua clock yang berbeda ¦ It needs two different clocks
^ Sebuah kabel dengan ratusan tujuan lambat. ¦ A wire with hundreds of destinations is slow.
? Sebuah filter dengan 40 tap harus menerima dua sampel per clock. Simetrinya tidak dipakai. Berapa pengali yang diperlukan dengan cara yang cepat? ¦ A filter with 40 taps must take in two samples per clock. Its symmetry is not used. How many multipliers does the fast way need?
+ 60
- 80
- 40
- 20
^ $\frac{3N}2=\frac{3\cdot40}2$. ¦ $\frac{3N}2=\frac{3\cdot40}2=60$.
? Sebuah filter setengah pita punya panjang 31. Berapa tap yang bukan nol? ¦ A half-band filter has length 31. How many taps are not zero?
+ 17
- 31
- 16
- 8
^ $k=\pm1,\pm3,\dots,\pm15$ adalah 16 tap, dan $k=0$ satu lagi. ¦ $k=\pm1,\pm3,\dots,\pm15$ are 16 taps, and $k=0$ is one more.
? Berapa bilangan yang ada di tabel dari aritmetika terdistribusi untuk 8 tap? ¦ How many numbers are in the table of distributed arithmetic for 8 taps?
+ 256
- 8
- 64
- 65 536
^ $2^8$. Lebih baik memakai dua tabel dengan 16 bilangan dan satu penjumlah. ¦ $2^8$. It is better to use two tables of 16 numbers and one adder.
`),

lesson('dh-iir', 'dh-angka', 'Filter IIR dan putarannya ¦ IIR filters and their loop', 'Bab ini menjelaskan kenapa sebuah filter IIR sulit dibuat cepat, cara mengubah persamaannya supaya bisa, dan kenapa keluarannya kadang tidak kembali ke nol. ¦ This chapter explains why an IIR filter is hard to make fast, how to change its equation so that it can be, and why its output sometimes does not return to zero.', String.raw`
. Sebuah filter IIR memakai keluarannya sendiri yang sebelumnya. Dengan itu ia mencapai dengan beberapa pengali apa yang memerlukan puluhan tap di sebuah [FIR](#/chips/lessons/dh-fir). Yang paling sederhana hanya punya satu pengali: ¦ An IIR filter uses its own previous outputs. In that way it achieves with a few multipliers what takes dozens of taps in an [FIR](#/chips/lessons/dh-fir). The simplest has only one multiplier:
= y[n]=a\,y[n-1]+x[n]
. Tetapi di perangkat keras rumus kecil ini lebih sulit daripada sebuah FIR yang panjang. $y[n]$ diperlukan di clock berikutnya. Jadi perkalian dan penjumlahannya harus selesai dalam satu periode. Di [bab tentang blok DSP](#/chips/lessons/dh-blok) kita membuktikan bahwa register di sebuah putaran tidak bisa ditambah. ¦ But in hardware this small formula is harder than a long FIR. $y[n]$ is needed at the next clock. So the multiplication and the addition must be finished within one period. In the [chapter on DSP blocks](#/chips/lessons/dh-blok) we proved that registers cannot be added to a loop.
# Batas dari sebuah putaran ¦ The limit of a loop
{! **Batas laju.** Sebuah putaran dengan logika selama $t$ dan $w$ register tidak bisa punya periode yang lebih pendek dari $\frac tw$, tidak peduli bagaimana registernya dipindahkan. ¦ **The speed limit.** A loop with logic of duration $t$ and $w$ registers cannot have a period shorter than $\frac tw$, however its registers are moved.
. **Asumsi:** fungsinya harus tetap sama persis, dan setiap blok punya kecepatan yang tetap. ¦ **Assumptions:** the function must stay exactly the same, and every block has a fixed speed.
. **Buktinya.** Retiming tidak mengubah $w$. Register-register itu membagi putarannya menjadi $w$ bagian, dan bersama mereka memerlukan $t$. Jadi salah satunya memerlukan paling sedikit $\frac tw$. $\blacksquare$ ¦ **The proof.** Retiming does not change $w$. Those registers divide the loop into $w$ parts, and together these take $t$. So one of them takes at least $\frac tw$. $\blacksquare$
. **Batas berlakunya:** kalau kita mengubah **persamaannya** tanpa mengubah filternya, putarannya bisa mendapat lebih banyak register. ¦ **Where it stops:** if we change the **equation** without changing the filter, the loop can get more registers.
}
# Melihat ke depan ¦ Looking ahead
. Gagasannya sederhana. Masukkan rumusnya sekali ke dalam dirinya sendiri: $y[n]=a\left(ay[n-2]+x[n-1]\right)+x[n]$. Sekarang hanya $y[n-2]$ yang diperlukan, dan ia sudah ada satu clock lebih lama. ¦ The idea is simple. Insert the formula once into itself: $y[n]=a\left(ay[n-2]+x[n-1]\right)+x[n]$. Now only $y[n-2]$ is needed, and it has been there for one clock longer.
{! **Look-ahead.** Untuk setiap bilangan bulat $M\ge1$ filter dengan fungsi transfer $\frac1{1-az^{-1}}$ sama dengan ¦ **Look-ahead.** For every whole number $M\ge1$ the filter with the transfer function $\frac1{1-az^{-1}}$ is the same as
= y[n]=a^M\,y[n-M]+\sum_{k=0}^{M-1}a^k\,x[n-k]
. Putarannya sekarang punya $M$ register, jadi clock-nya boleh $M$ kali lebih cepat. ¦ Its loop now has $M$ registers, so the clock may be $M$ times faster.
. **Asumsi:** $\lvert a\rvert<1$, dan filternya mulai dengan nol. [Fungsi transfer](#/signals/lessons/transformasi-z) menulis penundaan satu clock sebagai $z^{-1}$. ¦ **Assumptions:** $\lvert a\rvert<1$, and the filter starts at zero. The [transfer function](#/signals/lessons/transformasi-z) writes a delay of one clock as $z^{-1}$.
. **Langkah 1: kalikan atas dan bawah** dengan $1+az^{-1}+\dots+a^{M-1}z^{-(M-1)}$. Penyebutnya menjadi $1-a^Mz^{-M}$, karena semua suku di tengah saling menghapus. Itu tepat persamaan di atas. ¦ **Step 1: multiply top and bottom** by $1+az^{-1}+\dots+a^{M-1}z^{-(M-1)}$. The denominator becomes $1-a^Mz^{-M}$, because all terms in between cancel. That is exactly the equation above.
. **Langkah 2: apakah ia stabil?** [Kutub](#/signals/lessons/transformasi-z) yang baru adalah $a\,e^{j2\pi i/M}$. Mereka semua berjarak $\lvert a\rvert<1$ dari pusat, jadi stabil. $M-1$ yang tambahan dihapus oleh nol di pembilangnya. $\blacksquare$ ¦ **Step 2: is it stable?** The new [poles](#/signals/lessons/transformasi-z) are $a\,e^{j2\pi i/M}$. All lie at a distance $\lvert a\rvert<1$ from the centre, so they are stable. The $M-1$ extra ones are cancelled by zeros in the numerator. $\blacksquare$
. **Batas berlakunya:** dengan pembulatan penghapusan itu tidak tepat. Karena kutub tambahannya stabil, sisanya meluruh sendiri. Filter dengan orde yang tinggi sebaiknya [dibagi dulu](#/signals/lessons/struktur-filter) menjadi bagian dengan orde dua. ¦ **Where it stops:** with rounding that cancellation is not exact. Because the extra poles are stable, what remains dies out by itself. Filters of high order should [first be split](#/signals/lessons/struktur-filter) into sections of second order.
}
. Kode berikut membandingkan tiga versi. ‹MODE 0› mengerjakan putarannya dalam satu clock. ‹MODE 1› hanya menambahkan sebuah register di putarannya, tanpa mengubah persamaannya. ‹MODE 2› memakai look-ahead dengan $M=2$. ¦ The next code compares three versions. ‹MODE 0› does its loop in one clock. ‹MODE 1› merely adds a register to the loop, without changing the equation. ‹MODE 2› uses look-ahead with $M=2$.
$ dsp/iir.sv
> iir
{= **Kesalahan 3500 dan kesalahan 0.2.** Kenapa versi yang terlambat satu clock salah sebesar 3500, sedangkan kedua versi yang lain hanya kira-kira 0.2? ¦ **An error of 3500 and errors of 0.2.** Why is the version that is late by one clock wrong by 3500, while the two other versions are off by only about 0.2?
. **Yang terlambat** menghitung $y[n]=ay[n-2]+x[n]$. Itu sebuah filter yang **lain**, dengan kutub di $\pm\sqrt a$. Ini bukan kesalahan pembulatan. ¦ **The late one** computes $y[n]=ay[n-2]+x[n]$. That is a **different** filter, with poles at $\pm\sqrt a$. This is not a rounding error.
. **Kedua yang lain.** Mereka menyimpan 4 bit di bawah bit terakhir dari $x$. Jadi setiap langkah membulatkan dengan kesalahan paling banyak $\frac12\cdot\frac1{16}$. Putarannya menjumlahkan kesalahan itu dengan bobot $1,a,a^2,\dots$, bersama $\frac1{1-a}=10$. Jadi paling banyak 0.31. Sedikit lagi datang dari $a$ yang tersimpan, $\frac{58982}{65536}$, yang tidak tepat 0.9. ¦ **The two others.** They keep 4 bits below the last bit of $x$. So every step rounds with an error of at most $\frac12\cdot\frac1{16}$. The loop adds up those errors with weights $1,a,a^2,\dots$, together $\frac1{1-a}=10$. So at most 0.31. A little more comes from the stored $a$, $\frac{58982}{65536}$, which is not exactly 0.9.
}
# Filter yang tidak mau diam ¦ A filter that does not come to rest
. Baris terakhir dari keluaran itu aneh. Tanpa masukan $y$ seharusnya meluruh ke nol. Tetapi ia berhenti di 4, untuk selamanya. ¦ The last line of that output is strange. Without input $y$ should decay to zero. But it stops at 4, forever.
: Siklus batas ¦ Limit cycle :: Keluaran yang tetap bukan nol atau terus berayun tanpa masukan, hanya karena pembulatan. ¦ An output that stays away from zero or keeps swinging without input, only because of rounding.
{! **Seberapa besar siklus batasnya.** Misalkan $ay$ dibulatkan ke bilangan bulat yang terdekat, dan masukannya nol. Keluarannya bisa berhenti di sebuah nilai yang bukan nol, tetapi akhirnya selalu di dalam $\lvert y\rvert\le\frac1{2(1-\lvert a\rvert)}$. ¦ **How large the limit cycle is.** Suppose $ay$ is rounded to the nearest whole number, and the input is zero. The output can stop at a value that is not zero, but in the end always within $\lvert y\rvert\le\frac1{2(1-\lvert a\rvert)}$.
. **Asumsi:** $0<\lvert a\rvert<1$, dan pembulatannya salah paling banyak $\frac12$. ¦ **Assumptions:** $0<\lvert a\rvert<1$, and rounding is off by at most $\frac12$.
. **Langkah 1: di luar batas itu.** $\lvert y[n]\rvert\le\lvert a\rvert\lvert y[n-1]\rvert+\frac12$. Kalau $\lvert y[n-1]\rvert$ lebih besar dari batasnya, ruas kanan lebih kecil dari $\lvert y[n-1]\rvert$. Semuanya bilangan bulat, jadi besarnya turun paling sedikit 1 di setiap langkah. ¦ **Step 1: outside that limit.** $\lvert y[n]\rvert\le\lvert a\rvert\lvert y[n-1]\rvert+\frac12$. If $\lvert y[n-1]\rvert$ exceeds the limit, the right-hand side is smaller than $\lvert y[n-1]\rvert$. Everything is a whole number, so the size falls by at least 1 at every step.
. **Langkah 2: di dalamnya.** Kalau $\lvert y-ay\rvert<\frac12$, $ay$ dibulatkan kembali ke $y$. Lalu ia tidak pernah berubah lagi. $\blacksquare$ ¦ **Step 2: inside it.** If $\lvert y-ay\rvert<\frac12$, $ay$ is rounded back to $y$. Then it never changes again. $\blacksquare$
. **Artinya.** Simpan beberapa bit tambahan di bawah koma. Siklusnya lalu lebih kecil dari satu bit dari keluarannya, dan tidak kelihatan lagi. ¦ **What it means.** Keep some extra bits below the point. The cycle is then smaller than one bit of the output, and can no longer be seen.
}
{= **Kenapa tepat 4?** Di keluaran itu $a=0.9$. Bandingkan dengan batasnya. ¦ **Why exactly 4?** In that output $a=0.9$. Compare with the limit.
. **Batasnya.** $\frac1{2\cdot0.1}=5$. ¦ **The limit.** It is $\frac1{2\cdot0.1}=5$.
. **Dari 5.** $0.9\cdot5=4.5$, tepat di tengah. Tetapi $a$ yang tersimpan sedikit lebih kecil dari 0.9, jadi hasilnya turun ke 4. ¦ **From 5.** $0.9\cdot5=4.5$, exactly halfway. But the stored $a$ is slightly smaller than 0.9, so the result falls to 4.
. **Dari 4.** $0.9\cdot4=3.6$, dan itu dibulatkan kembali ke 4. Di sana ia tinggal. ¦ **From 4.** $0.9\cdot4=3.6$, and that is rounded back to 4. There it stays.
}
& dh-mati Tanpa masukan, mulai dari 100: tepat dan dibulatkan ke bilangan bulat. Penggeser: $a$. ¦ No input, starting from 100: exact and rounded to whole numbers. Slider: $a$.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Batas dari putaran ¦ Limit of a loop | $T\ge\frac tw$ |
| Look-ahead | $y[n]=a^My[n-M]+\sum_{k<M}a^kx[n-k]$ |
| Register di putaran ¦ A register in the loop | Tanpa mengubah persamaannya: filter yang lain ¦ Without changing the equation: a different filter |
| Siklus batas ¦ Limit cycle | $\lvert y\rvert\le\frac1{2(1-\lvert a\rvert)}$ |
# Tantangan ¦ Challenges
{ **Resonator yang lebih cepat.** Sebuah [resonator](#/signals/lessons/transformasi-z) punya fungsi transfer $\frac1{1-2r\cos\theta\,z^{-1}+r^2z^{-2}}$, dengan $r<1$. Ia memerlukan $y[n-1]$. Kalikan atas dan bawah dengan sesuatu supaya di penyebutnya hanya ada $z^{-2}$ dan $z^{-4}$. Di mana kutub yang baru? Apakah mereka stabil? ¦ **A faster resonator.** A [resonator](#/signals/lessons/transformasi-z) has the transfer function $\frac1{1-2r\cos\theta\,z^{-1}+r^2z^{-2}}$, with $r<1$. It needs $y[n-1]$. Multiply top and bottom by something so that the denominator has only $z^{-2}$ and $z^{-4}$. Where are the new poles? Are they stable?
. **Langkah 1: faktornya.** Pakai penyebut yang sama dengan tanda dari $z^{-1}$ dibalik, $1+2r\cos\theta\,z^{-1}+r^2z^{-2}$. Dengan $(A-B)(A+B)=A^2-B^2$: ¦ **Step 1: the factor.** Use the same denominator with the sign of $z^{-1}$ reversed, $1+2r\cos\theta\,z^{-1}+r^2z^{-2}$. With $(A-B)(A+B)=A^2-B^2$:
= (1+r^2z^{-2})^2-4r^2\cos^2\theta\,z^{-2}=1-2r^2\cos2\theta\,z^{-2}+r^4z^{-4}
. **Langkah 2: kutubnya.** Kutub yang baru adalah $-re^{\pm j\theta}$. Mereka juga berjarak $r$ dari pusat, jadi stabil. $\blacksquare$ ¦ **Step 2: the poles.** The new poles are $-re^{\pm j\theta}$. They too lie at distance $r$ from the centre, so they are stable. $\blacksquare$
. **Hati-hati.** Kalau kamu hanya memasukkan persamaannya sekali ke dalam dirinya sendiri, kutub tambahannya ada di $-2r\cos\theta$. Itu bisa di **luar** lingkaran satuan. ¦ **Careful.** If you merely insert the equation once into itself, the extra pole is at $-2r\cos\theta$. That can lie **outside** the unit circle.
}
{ **Menghapus siklusnya.** Buktikan: kalau $ay$ selalu dipotong **ke arah nol**, keluarannya tanpa masukan selalu mencapai 0. Apa harganya? ¦ **Removing the cycle.** Prove: if $ay$ is always cut off **towards zero**, the output without input always reaches 0. What is the price?
. **Buktinya.** Dengan memotong ke arah nol besarnya tidak pernah bertambah: besar dari hasilnya paling banyak $\lvert a\rvert\lvert y\rvert$, dan itu kurang dari $\lvert y\rvert$ kalau $y\ne0$. Besarnya sebuah bilangan bulat yang selalu turun, jadi ia mencapai 0. $\blacksquare$ ¦ **The proof.** Cutting towards zero never increases the size: the size of the result is at most $\lvert a\rvert\lvert y\rvert$, and that is less than $\lvert y\rvert$ if $y\ne0$. The size is a whole number that always falls, so it reaches 0. $\blacksquare$
. **Harganya.** Kesalahan rms-nya dua kali lebih besar, $\sqrt{\frac13}$ sebagai ganti $\sqrt{\frac1{12}}$. Dan arahnya bergantung pada tanda dari sinyalnya. ¦ **The price.** The rms error is twice as large, $\sqrt{\frac13}$ instead of $\sqrt{\frac1{12}}$. And its direction depends on the sign of the signal.
}
{ **Look-ahead yang hemat.** Untuk $M=2^q$, tunjukkan bahwa jumlah $\sum_{k=0}^{M-1}a^kz^{-k}$ bisa dibuat dengan $q$ pengali, sebagai ganti $M-1$. ¦ **Cheap look-ahead.** For $M=2^q$, show that the sum $\sum_{k=0}^{M-1}a^kz^{-k}$ can be made with $q$ multipliers, instead of $M-1$.
. **Sebuah hasil kali.** ¦ **A product.** It can be written as
= \sum_{k=0}^{2^q-1}a^kz^{-k}=\prod_{i=0}^{q-1}\left(1+a^{2^i}z^{-2^i}\right)
. **Kenapa itu benar.** Uraikan hasil kalinya. Dari setiap faktor kita memilih 1 atau suku yang lain. Itu tepat sama dengan memilih bit dari $k$. Setiap $k$ punya tepat satu tulisan biner, jadi setiap suku muncul tepat sekali. $\blacksquare$ ¦ **Why that is right.** Expand the product. From every factor we choose 1 or the other term. That is exactly the same as choosing the bits of $k$. Every $k$ has exactly one binary form, so every term appears exactly once. $\blacksquare$
. **Artinya.** Untuk $M=8$ cukup $3+1$ pengali, termasuk yang ada di putarannya. ¦ **What it means.** For $M=8$ it takes $3+1$ multipliers, including the one in the loop.
}
? Sebuah putaran punya satu register, sebuah pengali dengan 4 ns, dan sebuah penjumlah dengan 2 ns. Berapa clock tercepatnya? ¦ A loop has one register, a multiplier of 4 ns and an adder of 2 ns. What is its fastest clock?
+ 167 MHz
- 250 MHz
- 500 MHz
- 83 MHz
^ $\frac1{6\text{ ns}}=167$ MHz. ¦ $\frac1{4\text{ ns}+2\text{ ns}}=167$ MHz.
? Kita memakai look-ahead dengan $M=4$ untuk $a=0.9$. Berapa koefisien di putarannya? ¦ We use look-ahead with $M=4$ for $a=0.9$. What is the coefficient in the loop?
+ 0.6561
- 0.9
- 3.6
- 0.225
^ $a^M=0.9^4$. ¦ $a^M=0.9^4=0.6561$.
? Satu register ditambahkan di putaran dari sebuah filter IIR, dan tidak ada lagi yang diubah. Apa yang terjadi? ¦ One register is added to the loop of an IIR filter, and nothing else is changed. What happens?
+ Ia menjadi sebuah filter yang lain ¦ It becomes a different filter
- Hanya latensinya yang bertambah ¦ Only its latency grows
- Ia menjadi lebih teliti ¦ It becomes more exact
- Ia selalu menjadi tidak stabil ¦ It always becomes unstable
^ $z^{-1}$ di penyebutnya menjadi $z^{-2}$. ¦ $z^{-1}$ in its denominator becomes $z^{-2}$.
? Diketahui $a=0.99$, dan $ay$ dibulatkan ke bilangan bulat. Berapa batas dari siklusnya? ¦ Given is $a=0.99$, and $ay$ is rounded to whole numbers. What is the limit of the cycle?
+ 50
- 5
- 100
- 0.5
^ $\frac1{2(1-0.99)}=\frac1{0.02}$. ¦ $\frac1{2(1-0.99)}=\frac1{0.02}=50$.
? Sebuah filter IIR memerlukan 3 clock untuk putarannya, dan melayani 3 saluran yang saling bebas. Apakah look-ahead diperlukan? ¦ An IIR filter needs 3 clocks for its loop, and serves 3 independent channels. Is look-ahead needed?
+ Tidak, karena saluran-salurannya bisa bergiliran ¦ No, because the channels can take turns
- Ya, dengan $M=3$ ¦ Yes, with $M=3$
- Ya, dengan $M=9$ ¦ Yes, with $M=9$
- Itu sama sekali tidak mungkin ¦ It is not possible at all
^ Hasil dari satu saluran baru diperlukan lagi 3 clock kemudian. ¦ The result of one channel is needed again only 3 clocks later.
? Kenapa sebuah filter FIR tidak punya masalah ini? ¦ Why does an FIR filter not have this problem?
+ Karena ia tidak punya putaran ¦ Because it has no loop
- Karena koefisiennya kecil ¦ Because its coefficients are small
- Karena pengalinya lebih cepat ¦ Because its multipliers are faster
- Karena koefisiennya simetris ¦ Because its coefficients are symmetric
^ Tanpa putaran register bisa ditambahkan sebanyak yang diperlukan. ¦ Without a loop registers can be added as needed.
`),

lesson('dh-cordic', 'dh-angka', 'CORDIC', 'Bab ini menjelaskan cara menghitung sinus, sudut, dan panjang sebuah vektor hanya dengan geseran dan penjumlahan, dan membuktikan bahwa cara itu selalu sampai ke jawabannya. ¦ This chapter explains how to compute sines, angles and lengths of vectors with only shifts and additions, and proves that the method always arrives at the answer.', String.raw`
. Pada tahun 1956 Jack Volder harus mengganti komputer navigasi analog di sebuah pesawat dengan yang digital. Ia memerlukan sinus dan sudut dalam waktu nyata, tetapi pengali terlalu besar. Ia menemukan sebuah cara tanpa pengali. Cara itu masih dipakai di kalkulator, radio, dan kartu jaringan. ¦ In 1956 Jack Volder had to replace the analogue navigation computer of an aircraft by a digital one. He needed sines and angles in real time, but multipliers were too large. He found a way without multipliers. It is still used in calculators, radios and network cards.
# Memutar tanpa mengalikan ¦ Turning without multiplying
. Untuk memutar sebuah vektor $(x,y)$ dengan sudut $\varphi$ kita memakai ¦ To turn a vector $(x,y)$ by an angle $\varphi$ we use
= x'=\cos\varphi\,(x-y\tan\varphi),\qquad y'=\cos\varphi\,(y+x\tan\varphi)
. Sekarang pilih sudut yang istimewa, dengan $\tan\varphi=2^{-i}$. Mengalikan dengan $2^{-i}$ hanyalah menggeser $i$ bit, dan sebuah geseran yang tetap hanyalah kabel. Faktor $\cos\varphi$ di depan kita tinggalkan dulu, dan kita perbaiki nanti. ¦ Now choose a special angle, with $\tan\varphi=2^{-i}$. Multiplying by $2^{-i}$ is only a shift by $i$ bits, and a fixed shift is only wiring. We leave out the factor $\cos\varphi$ in front for now, and repair that later.
: Langkah CORDIC ¦ CORDIC step :: Langkah ke-$i$ memutar vektornya sebesar $\alpha_i=\arctan2^{-i}$ ke kiri atau ke kanan: $x'=x\mp2^{-i}y$, $y'=y\pm2^{-i}x$. ¦ Step number $i$ turns the vector by $\alpha_i=\arctan2^{-i}$ to the left or to the right: $x'=x\mp2^{-i}y$, $y'=y\pm2^{-i}x$.
. Untuk mencapai sebuah sudut $\theta$ kita menyimpan di $z$ sudut yang masih **tersisa**. Kalau $z\ge0$, kita berputar ke kiri dan mengurangi $z$ dengan $\alpha_i$. Kalau tidak, kita berputar ke kanan dan menambahkannya. Tidak ada langkah yang dilewati. Yang dipilih hanya arahnya. ¦ To reach an angle $\theta$ we keep in $z$ the angle that is still **left**. If $z\ge0$, we turn left and subtract $\alpha_i$ from $z$. If not, we turn right and add it. No step is ever skipped. Only its direction is chosen.
# Kenapa ia selalu sampai ¦ Why it always arrives
. Sudut-sudutnya adalah 45°, 26.6°, 14.0°, 7.1°, dan seterusnya. Bisakah setiap sudut dibuat dengan menjumlahkan atau mengurangkan semuanya? Apakah kita tidak pernah tersangkut dengan sisa yang terlalu besar? ¦ The angles are 45°, 26.6°, 14.0°, 7.1°, and so on. Can every angle be made by adding or subtracting all of them? Do we never get stuck with a remainder that is too large?
{! **Sisanya mengecil.** Setelah langkah 0 sampai $n$ sudut yang tersisa paling banyak $\alpha_n$, untuk setiap sudut $\theta$ dengan $\lvert\theta\rvert\le\sum_{i=0}^n\alpha_i+\alpha_n$. ¦ **The rest shrinks.** After steps 0 to $n$ the angle left is at most $\alpha_n$, for every angle $\theta$ with $\lvert\theta\rvert\le\sum_{i=0}^n\alpha_i+\alpha_n$.
. **Asumsi:** kita menghitung dengan tepat, tanpa pembulatan. ¦ **Assumption:** we compute exactly, without rounding.
. **Langkah 1: setiap sudut paling banyak dua kali yang berikutnya.** Dengan $t=2^{-i-1}$ berlaku $\tan2\alpha_{i+1}=\frac{2t}{1-t^2}\ge2t=\tan\alpha_i$. Jadi $\alpha_i\le2\alpha_{i+1}$. Kalau ini dipakai berulang kali, didapat ¦ **Step 1: every angle is at most twice the next.** With $t=2^{-i-1}$ we have $\tan2\alpha_{i+1}=\frac{2t}{1-t^2}\ge2t=\tan\alpha_i$. So $\alpha_i\le2\alpha_{i+1}$. Using this again and again gives
= \alpha_i\le\sum_{k=i+1}^n\alpha_k+\alpha_n
. Dengan kata lain, semua langkah berikutnya bersama selalu bisa membatalkan langkah ini. ¦ In other words, all later steps together can always undo this step.
. **Langkah 2: induksi.** Sebut $S_i=\sum_{k=i}^n\alpha_k+\alpha_n$. Misalkan sebelum langkah ke-$i$ berlaku $\lvert z\rvert\le S_i$. Setelahnya sisanya $\big\lvert\lvert z\rvert-\alpha_i\big\rvert$. Itu paling banyak $S_i-\alpha_i=S_{i+1}$ (kalau $\lvert z\rvert$ besar), atau $\alpha_i\le S_{i+1}$ (kalau $\lvert z\rvert$ kecil, menurut Langkah 1). ¦ **Step 2: induction.** Call $S_i=\sum_{k=i}^n\alpha_k+\alpha_n$. Suppose $\lvert z\rvert\le S_i$ before step $i$. After it the rest is $\big\lvert\lvert z\rvert-\alpha_i\big\rvert$. That is at most $S_i-\alpha_i=S_{i+1}$ (if $\lvert z\rvert$ is large), or $\alpha_i\le S_{i+1}$ (if $\lvert z\rvert$ is small, by Step 1).
. **Langkah 3: di akhir** tersisa $S_{n+1}=\alpha_n$. $\blacksquare$ ¦ **Step 3: at the end** what is left is $S_{n+1}=\alpha_n$. $\blacksquare$
. **Artinya.** $\alpha_n$ kira-kira $2^{-n}$. Jadi setiap langkah menambah kira-kira satu bit ketelitian. ¦ **What it means.** $\alpha_n$ is about $2^{-n}$. So every step adds about one bit of accuracy.
. **Batas berlakunya:** semua sudut bersama hanya 99.9°. Untuk sudut di atas 90° kita dulu mengambil setengah putaran, dengan membalik tanda dari $x$ dan $y$. ¦ **Where it stops:** all angles together are only 99.9°. For angles above 90° we first take off half a turn, by reversing the signs of $x$ and $y$.
}
& dh-putar Sisa sudut (derajat) di tiap langkah, dan batasnya. Penggeser: sudut yang dituju. ¦ The angle left (degrees) after each step, and its bound. Slider: the target angle.
# Faktor yang kita tinggalkan ¦ The factor we left out
{! **Pemanjangannya selalu sama.** Setiap langkah juga membuat vektornya sedikit lebih panjang. Setelah semua langkah pemanjangannya **sama untuk setiap sudut**: ¦ **The stretch is always the same.** Every step also makes the vector a little longer. After all steps the stretch is **the same for every angle**:
= K=\prod_{i=0}^n\sqrt{1+4^{-i}}\;\to\;1.64676
. **Asumsi:** setiap langkah dikerjakan, ke kiri atau ke kanan. ¦ **Assumption:** every step is done, to the left or to the right.
. **Buktinya.** Hitung $x'^2+y'^2$ dari langkahnya. Suku $\mp2\cdot2^{-i}xy$ dan $\pm2\cdot2^{-i}xy$ saling menghapus untuk kedua arah. Yang tersisa $(1+4^{-i})(x^2+y^2)$. Jadi setiap langkah memanjangkan dengan $\sqrt{1+4^{-i}}$, ke arah mana pun. $\blacksquare$ ¦ **The proof.** Compute $x'^2+y'^2$ from the step. The terms $\mp2\cdot2^{-i}xy$ and $\pm2\cdot2^{-i}xy$ cancel for both directions. What is left is $(1+4^{-i})(x^2+y^2)$. So every step stretches by $\sqrt{1+4^{-i}}$, in whichever direction. $\blacksquare$
. **Artinya.** $K$ sudah diketahui sebelumnya. Mulai dengan $x_0=\frac1K=0.60725$ dan $y_0=0$, dan panjangnya tepat 1 di akhir. Lalu $x=\cos\theta$ dan $y=\sin\theta$. ¦ **What it means.** $K$ is known beforehand. Start with $x_0=\frac1K=0.60725$ and $y_0=0$, and the length is exactly 1 at the end. Then $x=\cos\theta$ and $y=\sin\theta$.
. **Batas berlakunya:** kalau langkah yang tidak perlu dilewati, $K$ bergantung pada sudutnya, dan semuanya menjadi sulit lagi. ¦ **Where it stops:** if unnecessary steps were skipped, $K$ would depend on the angle, and everything would be hard again.
}
. Di kode berikut setiap langkah adalah satu tahap [pipeline](#/chips/lessons/fifo-pipeline). Jadi setiap clock keluar satu hasil. Sudutnya disimpan sebagai bagian dari satu putaran penuh, jadi 360° adalah $2^{18}$. ¦ In the next code every step is one [pipeline](#/chips/lessons/fifo-pipeline) stage. So every clock one result comes out. Angles are stored as a part of a full turn, so 360° is $2^{18}$.
$ dsp/cordic.sv
> cordic
{= **Dari mana kesalahannya?** Kesalahan terbesar dari sinusnya 0.007682 setelah 8 langkah, dan 0.000144 setelah 16. Bandingkan dengan teorinya. ¦ **Where do the errors come from?** The largest error of the sine is 0.007682 after 8 steps, and 0.000144 after 16. Compare with the theory.
. **8 langkah.** Yang terakhir punya $i=7$, jadi batasnya $\arctan2^{-7}=0.00781$. Itu cocok. ¦ **8 steps.** The last has $i=7$, so the limit is $\arctan2^{-7}=0.00781$. That fits.
. **16 langkah.** Batasnya $\arctan2^{-15}=3.05\cdot10^{-5}$, tetapi yang diukur hampir lima kali lebih besar. Sekarang **pembulatannya** yang menentukan. Setiap geseran membuang sampai $2^{-16}$, dan ada 16 geseran. ¦ **16 steps.** The limit is $\arctan2^{-15}=3.05\cdot10^{-5}$, but what is measured is almost five times larger. Now the **rounding** decides. Every shift drops up to $2^{-16}$, and there are 16 shifts.
. **Aturan praktis.** Untuk $b$ bit yang benar pakai $b$ langkah, dan $\log_2b$ bit tambahan di bawahnya. ¦ **A rule of thumb.** For $b$ correct bits use $b$ steps, and $\log_2b$ extra bits below them.
}
# Dibalik: mencari sudutnya ¦ In reverse: finding the angle
. Rangkaian yang sama juga bisa menjawab pertanyaan sebaliknya: berapa sudut dan panjang dari sebuah vektor? Ubah aturan untuk arahnya. Sekarang kita selalu berputar supaya $y$ mendekati nol. ¦ The same circuit can also answer the opposite question: what are the angle and the length of a vector? Change the rule for the direction. Now we always turn so that $y$ approaches zero.
. Di akhir vektornya ada di sumbu $x$, jadi $x=K\sqrt{x_0^2+y_0^2}$. Di $z$ ada seluruh sudut yang sudah ditempuh. Jadi kita mendapat panjang dan sudutnya tanpa akar dan tanpa pembagian. ¦ At the end the vector lies on the $x$ axis, so $x=K\sqrt{x_0^2+y_0^2}$. In $z$ is the whole angle travelled. So we get the length and the angle without a root and without a division.
{= **Dua macam radio.** Sebuah penerima memberi sebuah sinyal sebagai [dua bilangan](#/signals/lessons/modulasi) $I$ dan $Q$, komponen dari sebuah vektor. Di satu sampel $I=300$ dan $Q=-400$. Di sampel berikutnya $I=500$ dan $Q=0$. Ada 200 000 sampel per detik. Pada AM suaranya ada di panjang vektor itu, dan pada FM di kecepatan putarannya. Apa yang didengar kedua macam radio? ¦ **Two kinds of radio.** A receiver gives a signal as [two numbers](#/signals/lessons/modulasi) $I$ and $Q$, the components of a vector. In one sample $I=300$ and $Q=-400$. In the next sample $I=500$ and $Q=0$. There are 200,000 samples per second. In AM the sound is in the length of that vector, and in FM in the speed of its turning. What do the two kinds of radio hear?
. **AM.** Panjangnya $\sqrt{300^2+400^2}=500$, dan lalu 500 lagi. Tidak ada yang berubah, jadi tidak ada suara. ¦ **AM.** The length is $\sqrt{300^2+400^2}=500$, and then 500 again. Nothing changes, so there is no sound.
. **FM.** Sudutnya berubah dari $-53.13°$ ke 0, jadi $53.13°$ per sampel. Itu $\frac{53.13}{360}\cdot200\,000=29.5$ kHz di atas frekuensi pembawanya. ¦ **FM.** The angle changes from $-53.13°$ to 0, so $53.13°$ per sample. That is $\frac{53.13}{360}\cdot200\,000=29.5$ kHz above the carrier frequency.
}
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Langkah ke-$i$ ¦ Step number $i$ | Putar sebesar $\arctan2^{-i}$, hanya dengan geseran ¦ Turn by $\arctan2^{-i}$, with shifts only |
| Ketelitian ¦ Accuracy | Kira-kira satu bit per langkah ¦ About one bit per step |
| Pemanjangan ¦ Stretch | $K=1.64676$, sama untuk setiap sudut ¦ $K=1.64676$, the same for every angle |
| Mode putar ¦ Turning mode | $z\to0$, memberi $\cos\theta$ dan $\sin\theta$ ¦ $z\to0$, gives $\cos\theta$ and $\sin\theta$ |
| Mode sudut ¦ Angle mode | $y\to0$, memberi panjang dan sudut ¦ $y\to0$, gives length and angle |
# Tantangan ¦ Challenges
{ **Menghemat separuh langkahnya.** Setelah $m$ langkah pertama sudut yang tersisa $\theta$ sudah kecil. Tunjukkan bahwa satu kali $x'=x-\theta y$, $y'=y+\theta x$ bisa menggantikan semua langkah yang tersisa, dengan kesalahan relatif kira-kira $\frac{\theta^2}2$. Berapa $m$ yang cukup untuk ketelitian $2^{-17}$? ¦ **Saving half of the steps.** After the first $m$ steps the angle left, $\theta$, is already small. Show that a single $x'=x-\theta y$, $y'=y+\theta x$ can replace all remaining steps, with a relative error of about $\frac{\theta^2}2$. Which $m$ is enough for an accuracy of $2^{-17}$?
. **Langkah 1: sudut yang kecil.** Untuk sudut yang kecil $\cos\theta=1-\frac{\theta^2}2+\dots$ dan $\sin\theta=\theta-\frac{\theta^3}6+\dots$. Rumus di soal memakai 1 dan $\theta$. Kesalahan terbesarnya $\frac{\theta^2}2$. ¦ **Step 1: small angles.** For small angles $\cos\theta=1-\frac{\theta^2}2+\dots$ and $\sin\theta=\theta-\frac{\theta^3}6+\dots$. The formula of the problem uses 1 and $\theta$. Its largest error is $\frac{\theta^2}2$.
. **Langkah 2: berapa $m$.** Setelah langkah 0 sampai $m-1$ berlaku $\lvert\theta\rvert\le2^{-(m-1)}$. Jadi $\frac{\theta^2}2\le2^{-2m+1}$, dan itu paling banyak $2^{-17}$ untuk $m=9$. $\blacksquare$ ¦ **Step 2: which $m$.** After steps 0 to $m-1$ we have $\lvert\theta\rvert\le2^{-(m-1)}$. So $\frac{\theta^2}2\le2^{-2m+1}$, and that is at most $2^{-17}$ for $m=9$. $\blacksquare$
. **Artinya.** Di sebuah FPGA dengan blok DSP separuh dari pipeline-nya bisa dihapus. ¦ **What it means.** On an FPGA with DSP blocks half of the pipeline can be removed.
}
{ **Versi hiperbolik.** Untuk $\sinh$, $\cosh$, akar, dan logaritma dipakai langkah $x'=x\pm2^{-i}y$, $y'=y\pm2^{-i}x$, dengan sudut $\beta_i=\operatorname{artanh}2^{-i}$ dan $i\ge1$. Tunjukkan bahwa Langkah 1 dari bukti pertama sekarang **gagal**. Tunjukkan juga bahwa mengulang beberapa langkah memperbaikinya. ¦ **The hyperbolic version.** For $\sinh$, $\cosh$, roots and logarithms one uses the steps $x'=x\pm2^{-i}y$, $y'=y\pm2^{-i}x$, with the angles $\beta_i=\operatorname{artanh}2^{-i}$ and $i\ge1$. Show that Step 1 of the first proof now **fails**. Show also that repeating some steps repairs it.
. **Langkah 1: yang gagal.** Dengan $t=2^{-i-1}$ berlaku $\tanh2\beta_{i+1}=\frac{2t}{1+t^2}<2t=\tanh\beta_i$. Tandanya sekarang $+$ di penyebut. Jadi $\beta_i>2\beta_{i+1}$, dan langkah-langkah berikutnya tidak lagi cukup untuk membatalkan langkah ini. ¦ **Step 1: what fails.** With $t=2^{-i-1}$ we have $\tanh2\beta_{i+1}=\frac{2t}{1+t^2}<2t=\tanh\beta_i$. The sign in the denominator is now $+$. So $\beta_i>2\beta_{i+1}$, and the later steps are no longer enough to undo this step.
. **Langkah 2: berapa kurangnya.** Selisih $\beta_i-2\beta_{i+1}$ kira-kira $\frac14\cdot2^{-3i}$. Dijumlahkan untuk semua langkah mulai dari $i$ itu kira-kira $\frac27\cdot2^{-3i}$. ¦ **Step 2: how much is missing.** The difference $\beta_i-2\beta_{i+1}$ is about $\frac14\cdot2^{-3i}$. Added up over all steps from $i$ on that is about $\frac27\cdot2^{-3i}$.
. **Langkah 3: perbaikannya.** Mengulang langkah ke-$j$ menambah $\beta_j\approx2^{-j}$. Itu cukup kalau $j\approx3i+1$. Jadi kita mengulang langkah 4, 13, 40, dan seterusnya. $\blacksquare$ ¦ **Step 3: the repair.** Repeating step $j$ adds $\beta_j\approx2^{-j}$. That is enough if $j\approx3i+1$. So we repeat steps 4, 13, 40, and so on. $\blacksquare$
}
{ **Membagi dengan rangkaian yang sama.** Biarkan $x$ tetap, dan ganti sudut-sudutnya dengan $2^{-i}$: $y'=y\mp2^{-i}x$ dan $z'=z\pm2^{-i}$. Mulai dengan $z=0$. Buktikan bahwa $z\to\frac yx$ untuk $\lvert y\rvert\le2\lvert x\rvert$. ¦ **Dividing with the same circuit.** Leave $x$ fixed, and replace the angles by $2^{-i}$: $y'=y\mp2^{-i}x$ and $z'=z\pm2^{-i}$. Start with $z=0$. Prove that $z\to\frac yx$ for $\lvert y\rvert\le2\lvert x\rvert$.
. **Langkah 1: sebuah invarian.** Di setiap langkah $\frac yx$ turun tepat sebanyak $z$ naik. Jadi $\frac yx+z$ tidak pernah berubah. ¦ **Step 1: an invariant.** At every step $\frac yx$ falls by exactly as much as $z$ rises. So $\frac yx+z$ never changes.
. **Langkah 2: $y\to0$.** Pilih tandanya supaya $y$ mendekati nol. Bukti pertama lalu berlaku kata demi kata, dengan $\alpha_i=2^{-i}$, karena $2^{-i}=2\cdot2^{-i-1}$. Semua langkah bersama mencapai 2, dan dari sana datang syarat di soal. $\blacksquare$ ¦ **Step 2: $y\to0$.** Choose the signs so that $y$ approaches zero. The first proof then holds word for word, with $\alpha_i=2^{-i}$, because $2^{-i}=2\cdot2^{-i-1}$. All steps together reach 2, and that is where the condition of the problem comes from. $\blacksquare$
}
? Sebuah CORDIC punya 12 langkah, dan setiap langkah adalah satu tahap pipeline. Berapa hasil per detik yang diberikannya dengan 250 MHz? ¦ A CORDIC has 12 steps, and every step is one pipeline stage. How many results per second does it give at 250 MHz?
+ 250 juta ¦ 250 million
- 20.8 juta ¦ 20.8 million
- 3 miliar ¦ 3 billion
- 12 juta ¦ 12 million
^ Latensinya 12 clock, tetapi setiap clock keluar satu hasil. ¦ Its latency is 12 clocks, but every clock one result comes out.
? Kira-kira berapa yang ditambahkan oleh setiap langkah CORDIC lagi? ¦ Roughly what does every further CORDIC step add?
+ 1 bit ketelitian ¦ 1 bit of accuracy
- 2 bit ketelitian ¦ 2 bits of accuracy
- 6 bit ketelitian ¦ 6 bits of accuracy
- Tidak ada ¦ Nothing
^ $\alpha_{i+1}$ kira-kira separuh dari $\alpha_i$. ¦ $\alpha_{i+1}$ is about half of $\alpha_i$.
? Kenapa kita mulai dengan $x_0=0.607$? ¦ Why do we start with $x_0=0.607$?
+ Untuk menghapus pemanjangan $K$ ¦ To cancel the stretch $K$
- Karena itu $\cos45°$ ¦ Because that is $\cos45°$
- Untuk mencegah semua luapan ¦ To prevent any overflow
- Tidak ada alasan khusus ¦ There is no special reason
^ $0.60725\cdot1.64676=1$. ¦ $0.60725\cdot1.64676=1$, so the final length is 1.
? Kita mulai dengan $x_0=30$ dan $y_0=40$ di mode yang mencari sudut. Berapa $x$ di akhir? ¦ We start with $x_0=30$ and $y_0=40$ in the mode that finds the angle. What is $x$ at the end?
+ 82.3
- 50
- 70
- 30.4
^ Panjangnya 50, dan pemanjangannya $K$: $1.64676\cdot50$. ¦ The length is 50, and the stretch is $K$: $1.64676\cdot50$.
? Kita ingin berputar sebesar 120°. Apa yang harus dilakukan lebih dulu? ¦ We want to turn by 120°. What must be done first?
+ Membalik tanda dari $x$ dan $y$, dan menuju $-60°$ ¦ Reverse the signs of $x$ and $y$, and aim for $-60°$
- Menambah satu langkah di akhir ¦ Add one step at the end
- Mulai dengan $i=1$ ¦ Start with $i=1$
- Tidak ada yang khusus ¦ Nothing special
^ Semua langkah bersama hanya mencapai 99.9°. ¦ All steps together reach only 99.9°.
? Apa yang **tidak** dipakai di sebuah rangkaian CORDIC dasar? ¦ What does a basic CORDIC circuit **not** use?
+ Pengali ¦ Multipliers
- Penjumlah ¦ Adders
- Sebuah tabel dari sudut-sudutnya ¦ A table of the angles
- Register ¦ Registers
^ Mengalikan dengan $2^{-i}$ hanyalah sebuah geseran, dan geseran yang tetap hanyalah kabel. ¦ Multiplying by $2^{-i}$ is only a shift, and a fixed shift is only wiring.
`),
];
