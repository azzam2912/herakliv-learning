// Analogue and mixed-signal IC design 8–12: comparators, Nyquist converters, sigma-delta, PLLs, layout. Notation: ../notation.js.
// The programs dsp/adc.py and dsp/sigmadelta.py print what the lessons show.
import { lesson } from '../notation.js';

export const MS_CONVERT = [
lesson('ms-pembanding', 'ms-ubah', 'Pembanding ¦ Comparators', 'Bab ini menjelaskan rangkaian yang memutuskan mana dari dua tegangan yang lebih besar, dan membuktikan mengapa umpan balik positif adalah cara yang tercepat. ¦ This chapter explains the circuit that decides which of two voltages is larger, and proves why positive feedback is the fastest way.', String.raw`
. Setiap pengubah dari analog ke digital pada akhirnya harus menjawab pertanyaan ya atau tidak: apakah tegangan ini lebih besar daripada tegangan itu? Rangkaian yang menjawabnya adalah pembanding. ¦ Every converter from analogue to digital must in the end answer a yes-or-no question: is this voltage larger than that one? The circuit that answers it is the comparator.
: Pembanding ¦ Comparator :: rangkaian dengan dua masukan analog dan satu keluaran digital, yang bernilai 1 kalau masukan pertama lebih besar. ¦ a circuit with two analogue inputs and one digital output, which is 1 if the first input is larger.
. Selisih masukannya bisa kurang dari 1 mV, sedangkan keluarannya harus mendekati 1 V. Jadi pembanding memerlukan penguatan sekitar seribu atau lebih, secepat mungkin. Selain itu ia tidak boleh mengganggu tegangan yang diukurnya. ¦ The difference at its input may be less than 1 mV, while its output has to be close to 1 V. So a comparator needs a gain of about a thousand or more, as fast as possible. It also must not disturb the voltage it measures.
# Mengapa memakai latch ¦ Why a latch is used
. Ada dua cara untuk mendapat penguatan $G$. Kita bisa memasang beberapa penguat berurutan. Atau kita memakai [latch](#/electronics/lessons/el-memori): dua inverter yang saling menyilang, yang memperbesar selisihnya sendiri lewat umpan balik positif. Mana yang lebih cepat? ¦ There are two ways of getting a gain $G$. We can place several amplifiers in a row. Or we use a [latch](#/electronics/lessons/el-memori): two cross-coupled inverters, which enlarge their own difference through positive feedback. Which is faster?
{! Dengan transistor yang sama, sebuah latch mencapai penguatan $G$ dalam waktu $\frac{\ln G}\omega$, sedangkan $n$ tahap penguat berurutan memerlukan $\frac{(n!\,G)^{1/n}}\omega$. Latch selalu lebih cepat, untuk setiap $n$ dan setiap $G$. ¦ With the same transistors a latch reaches a gain $G$ in a time $\frac{\ln G}\omega$, while $n$ amplifier stages in a row need $\frac{(n!\,G)^{1/n}}\omega$. The latch is always faster, for every $n$ and every $G$.
. **Asumsi:** setiap tahap adalah integrator murni, $\dot v_{k} = \omega v_{k-1}$, dengan $\omega = \frac{g_m}C$. Latch adalah tahap yang menggerakkan dirinya sendiri, $\dot v = \omega v$. ¦ **Assumption:** every stage is a pure integrator, $\dot v_{k} = \omega v_{k-1}$, with $\omega = \frac{g_m}C$. A latch is a stage that drives itself, $\dot v = \omega v$.
. **Langkah 1: penguat berurutan.** Beri tahap pertama sebuah langkah $v_0$. Mengintegralkan $n$ kali memberi $v_n = v_0\frac{(\omega t)^n}{n!}$. ¦ **Step 1: amplifiers in a row.** Give the first stage a step $v_0$. Integrating $n$ times gives $v_n = v_0\frac{(\omega t)^n}{n!}$.
. **Langkah 2: latch.** Persamaannya memberi $v = v_0e^{\omega t}$. ¦ **Step 2: the latch.** Its equation gives $v = v_0e^{\omega t}$.
. **Langkah 3: bandingkan.** Deret eksponensial berisi suku rantai itu ditambah suku-suku positif yang lain: ¦ **Step 3: compare.** The exponential series contains the term of the chain plus other positive terms:
= e^{\omega t} = \sum_{k=0}^\infty\frac{(\omega t)^k}{k!} > \frac{(\omega t)^n}{n!}
. Jadi di setiap saat latch sudah lebih jauh daripada rantai mana pun. $\blacksquare$ ¦ So at every moment the latch is ahead of any chain. $\blacksquare$
. **Artinya.** Umpan balik positif memakai setiap transistor berulang kali, sedangkan setiap tahap di rantai hanya dipakai satu kali. ¦ **What it means.** Positive feedback uses each transistor again and again, while each stage of a chain is used only once.
. **Batas berlakunya:** latch harus direset sebelum setiap keputusan, dan tidak bisa mengubah keputusannya. Offset dan deraunya sendiri biasanya juga besar. ¦ **Where it stops:** a latch has to be reset before every decision, and it cannot change its decision. Its own offset and noise are usually large too.
}
& ms-adu Waktu untuk mencapai penguatan $G$: sebuah latch dibandingkan dengan rantai $n$ tahap. Geser $G$. ¦ The time to reach a gain $G$: a latch compared with a chain of $n$ stages. Slide $G$.
{= Sebuah latch punya $\tau = \frac1\omega = 20$ ps, dan keluarannya harus mencapai 1 V. Berapa waktunya dari masukan 1 mV, dan berapa dari 1 µV? ¦ A latch has $\tau = \frac1\omega = 20$ ps, and its output must reach 1 V. How long does it take from an input of 1 mV, and how long from 1 µV?
. **Dari 1 mV.** $20\ln10^3 = 138$ ps. ¦ **From 1 mV.** The time is $20\ln10^3 = 138$ ps.
. **Dari 1 µV.** $20\ln10^6 = 276$ ps. ¦ **From 1 µV.** The time is $20\ln10^6 = 276$ ps.
. **Artinya.** Masukan yang seribu kali lebih kecil hanya memerlukan waktu dua kali lebih lama. ¦ **What it means.** An input a thousand times smaller takes only twice as long.
}
# Keputusan yang tidak selesai ¦ Decisions that do not finish
. Kalau kedua masukan hampir sama, latch memerlukan waktu yang lama. Di sebuah ADC waktu itu terbatas. ¦ If the two inputs are almost equal, the latch takes a long time. In an ADC that time is limited.
{! Kalau waktunya hanya $t$, dan masukannya tersebar merata di selang selebar satu LSB $\Delta$, peluang bahwa pembandingnya belum memutuskan adalah $P = \frac{2V_o}{\Delta}e^{-t/\tau}$. ¦ If only a time $t$ is available, and the input is spread uniformly over an interval of one LSB $\Delta$, the probability that the comparator has not decided is $P = \frac{2V_o}{\Delta}e^{-t/\tau}$.
. **Asumsi:** "memutuskan" berarti mencapai $\pm V_o$, dan $P\ll1$. LSB adalah langkah terkecil ADC itu. ¦ **Assumption:** "deciding" means reaching $\pm V_o$, and $P\ll1$. The LSB is the smallest step of the ADC.
. **Langkah 1.** Yang gagal adalah masukan dengan $|v|e^{t/\tau}<V_o$. Itu sebuah jendela selebar $2V_oe^{-t/\tau}$. ¦ **Step 1.** The inputs that fail are those with $|v|e^{t/\tau}<V_o$. That is a window of width $2V_oe^{-t/\tau}$.
. **Langkah 2.** Bagi lebar jendela itu dengan $\Delta$. $\blacksquare$ ¦ **Step 2.** Divide the width of that window by $\Delta$. $\blacksquare$
. **Artinya.** Ini [metastabilitas](#/electronics/lessons/ic-meta) yang sama seperti di flip-flop. Waktu tunggu masuk lewat eksponensial. ¦ **What it means.** This is the same [metastability](#/electronics/lessons/ic-meta) as in a flip-flop. The waiting time enters through an exponential.
. **Batas berlakunya:** derau mengaburkan batas jendelanya, tetapi secara rata-rata peluangnya tetap sama. ¦ **Where it stops:** noise blurs the edges of the window, but on average the probability stays the same.
}
{= Sebuah ADC memberi waktu $t = 400$ ps, dengan $\tau = 20$ ps, $V_o = 1$ V, dan $\Delta = 15.6$ mV. ADC itu membuat satu miliar keputusan per detik. Berapa keputusan yang gagal per detik? ¦ An ADC allows $t = 400$ ps, with $\tau = 20$ ps, $V_o = 1$ V and $\Delta = 15.6$ mV. It makes a billion decisions a second. How many decisions fail per second?
. **Peluangnya.** $\frac{2}{0.0156}e^{-20} = 2.6\cdot10^{-7}$, yaitu 264 kegagalan per detik. ¦ **The probability.** $\frac{2}{0.0156}e^{-20} = 2.6\cdot10^{-7}$, which is 264 failures a second.
. **Artinya.** Menambah 100 ps mengurangi banyaknya 148 kali. ¦ **What it means.** Adding 100 ps reduces the number 148 times.
}
# Penguat depan ¦ The preamplifier
. Latch yang kecil dan cepat punya [offset](#/electronics/lessons/ms-cocok) puluhan milivolt. Karena itu sebuah penguat dengan penguatan $A$ yang kecil dipasang di depannya. Offset latch lalu terlihat $A$ kali lebih kecil di masukan: 20 mV di belakang $A = 10$ menjadi 2 mV. ¦ A small, fast latch has an [offset](#/electronics/lessons/ms-cocok) of tens of millivolts. So an amplifier with a small gain $A$ is placed in front of it. The offset of the latch then looks $A$ times smaller at the input: 20 mV behind $A = 10$ becomes 2 mV.
: Kickback :: muatan yang didorong balik ke masukan pembanding saat simpul-simpul di dalam latchnya berayun. ¦ charge pushed back into the input of the comparator when the nodes inside its latch swing.
. Ayunan 1 V lewat kapasitansi 1 fF menyuntikkan 1 fC. Di kapasitor sampel 200 fF itu sudah mengubah tegangan 5 mV. Penguat depannya juga menahan gangguan ini. ¦ A swing of 1 V through a capacitance of 1 fF injects 1 fC. On a sampling capacitor of 200 fF that already changes the voltage by 5 mV. The preamplifier holds back this disturbance as well.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Waktu sebuah latch ¦ Time of a latch | $\tau\ln G$ |
| Waktu $n$ penguat berurutan ¦ Time of $n$ amplifiers in a row | $\tau(n!\,G)^{1/n}$ |
| Peluang belum memutuskan ¦ Probability of no decision | $\frac{2V_o}{\Delta}e^{-t/\tau}$ |
| Offset latch di masukan ¦ Latch offset at the input | $\frac{V_{os}}A$ |
# Tantangan ¦ Challenges
{ **Berapa tahap?** Misalkan kita tetap memakai rantai penguat. Tunjukkan bahwa banyaknya tahap yang terbaik kira-kira $\ln G$. Berapa kerugian waktunya dibandingkan dengan latch untuk $G = 1000$? ¦ **How many stages?** Suppose we use a chain of amplifiers after all. Show that the best number of stages is about $\ln G$. How much time is lost compared with a latch for $G = 1000$?
. **Langkah 1: rumus Stirling.** $(n!)^{1/n}\approx\frac ne(2\pi n)^{1/2n}$. Abaikan faktor yang terakhir, yang dekat dengan 1. ¦ **Step 1: Stirling's formula.** $(n!)^{1/n}\approx\frac ne(2\pi n)^{1/2n}$. Neglect the last factor, which is close to 1.
. **Langkah 2: minimumnya.** $\ln\left(\frac neG^{1/n}\right) = \ln n-1+\frac{\ln G}n$, yang turunannya nol di $n = \ln G$. $\blacksquare$ ¦ **Step 2: the minimum.** $\ln\left(\frac neG^{1/n}\right) = \ln n-1+\frac{\ln G}n$, whose derivative vanishes at $n = \ln G$. $\blacksquare$
. **Langkah 3: angkanya.** $\ln1000 = 6.9$. Perhitungan yang teliti memberi $n = 8$ sebagai yang terbaik, dengan waktu $8.93\tau$ dibandingkan dengan $6.91\tau$. Itu 29% lebih lama, dengan delapan kali perangkatnya. ¦ **Step 3: the numbers.** $\ln1000 = 6.9$. The exact calculation gives $n = 8$ as the best, with a time of $8.93\tau$ compared with $6.91\tau$. That is 29% longer, with eight times the hardware.
}
{ **Derau sebagai alat ukur.** Sebuah pembanding punya derau Gauss dengan simpangan baku $\sigma$. Ia berkali-kali diberi masukan tetap $v$, dan menjawab "1" di 84% percobaan. Berapa $v$? Mengapa cara ini tidak bekerja tanpa derau? ¦ **Noise as an instrument.** A comparator has Gaussian noise with standard deviation $\sigma$. It is given the same input $v$ many times, and answers "1" in 84% of the trials. What is $v$? Why does this not work without noise?
. **Langkah 1.** $P = 1-Q\left(\frac v\sigma\right) = 0.84$ memberi $v = \sigma$. ¦ **Step 1.** $P = 1-Q\left(\frac v\sigma\right) = 0.84$ gives $v = \sigma$.
. **Langkah 2.** Tanpa derau jawabannya selalu sama, dan kita hanya mengetahui tanda $v$. $\blacksquare$ ¦ **Step 2.** Without noise the answer is always the same, and we learn only the sign of $v$. $\blacksquare$
. **Artinya.** Inilah cara yang biasa untuk mengukur derau pembanding. Menambahkan derau dengan sengaja supaya rata-ratanya lebih teliti disebut dither. ¦ **What it means.** This is the usual way to measure the noise of a comparator. Adding noise on purpose so that the average becomes more accurate is called dither.
}
{ **Menyimpan offset.** Sebuah penguat dengan penguatan $A$ dan offset $V_{os}$ lebih dahulu dipasang sebagai pengikut, dan tegangannya disimpan di kapasitor masukan (auto-zero). Buktikan bahwa offset yang tersisa adalah $\frac{V_{os}}{1+A}$. ¦ **Storing the offset.** An amplifier with gain $A$ and offset $V_{os}$ is first connected as a follower, and its voltage is stored on the input capacitor (auto-zero). Prove that the remaining offset is $\frac{V_{os}}{1+A}$.
. **Langkah 1: yang tersimpan.** Sebagai pengikut $v = A(V_{os}-v)$, sehingga yang tersimpan $v = \frac A{1+A}V_{os}$. ¦ **Step 1: what is stored.** As a follower $v = A(V_{os}-v)$, so what is stored is $v = \frac A{1+A}V_{os}$.
. **Langkah 2: saat dipakai.** Offset yang masih terasa $V_{os}-v = \frac{V_{os}}{1+A}$. $\blacksquare$ ¦ **Step 2: in use.** The offset still felt is $V_{os}-v = \frac{V_{os}}{1+A}$. $\blacksquare$
. **Artinya.** Harganya satu fase clock tambahan dan derau $\frac{kT}C$ dari kapasitornya. ¦ **What it means.** The price is one extra clock phase and the $\frac{kT}C$ noise of the capacitor.
}
? Masukan sebuah latch menjadi 10 kali lebih kecil. Berapa waktu tambahan yang diperlukannya? ¦ The input of a latch becomes 10 times smaller. How much extra time does it need?
+ $2.3\tau$
- $10\tau$
- $\tau$
- $0.1\tau$
^ $\tau\ln10$.
? Mengapa sebuah latch lebih cepat daripada rantai penguat? ¦ Why is a latch faster than a chain of amplifiers?
+ Karena fungsi eksponensial tumbuh lebih cepat daripada setiap pangkat ¦ Because an exponential grows faster than any power
- Karena transistornya lebih besar ¦ Because its transistors are larger
- Karena ia tidak punya kapasitansi ¦ Because it has no capacitance
- Karena ia bekerja pada tegangan yang lebih tinggi ¦ Because it works at a higher voltage
^ $e^x>\frac{x^n}{n!}$.
? Sebuah pembanding punya $\tau = 10$ ps. Berapa waktu tambahan supaya kegagalannya 1000 kali lebih jarang? ¦ A comparator has $\tau = 10$ ps. How much extra time makes its failures 1000 times rarer?
+ 69 ps
- 30 ps
- 100 ps
- 10 ns
^ $10\ln1000$.
? Apa yang terutama dikurangi oleh penguat depan? ¦ What does the preamplifier mainly reduce?
+ Offset yang terlihat di masukan ¦ The offset seen at the input
- Waktu regenerasi latchnya ¦ The regeneration time of the latch
- Dayanya ¦ The power
- Kapasitansi masukannya ¦ The input capacitance
^ Offset latchnya dibagi dengan $A$. ¦ The offset of the latch is divided by $A$.
? Kapan kickback paling mengganggu? ¦ When does kickback disturb the most?
+ Kalau sumbernya kapasitor sampel yang kecil ¦ When the source is a small sampling capacitor
- Kalau sumbernya punya hambatan yang rendah ¦ When the source has a low resistance
- Kalau clocknya lambat ¦ When the clock is slow
- Kalau masukannya besar ¦ When the input is large
^ $\Delta v = \frac QC$.
? Offset 10 mV disimpan dengan auto-zero, dan penguatannya $A = 99$. Berapa offset yang tersisa? ¦ An offset of 10 mV is stored by auto-zero, with a gain of $A = 99$. What offset remains?
+ 0.1 mV
- 1 mV
- 9.9 mV
- 0 mV
^ $\frac{10}{100}$.
`),

lesson('ms-nyquist', 'ms-ubah', 'DAC dan ADC: SAR, flash, pipeline ¦ DACs and ADCs: SAR, flash, pipeline', 'Bab ini menjelaskan tiga jenis pengubah analog ke digital, dan menghitung bagaimana ketidakcocokan komponennya membatasi ketelitian. ¦ This chapter explains three kinds of analogue-to-digital converter, and computes how the mismatch of their components limits accuracy.', String.raw`
. Dunia di luar chip bersifat analog, sedangkan pengolahannya digital. Di antara keduanya ada pengubah. Di bab [kuantisasi](#/signals/lessons/kuantisasi) kita melihat bahwa setiap bit memberi 6.02 dB. Di sini kita melihat bagaimana pengubahnya dibuat, dan dari mana galatnya datang. ¦ The world outside the chip is analogue, while the processing is digital. Between the two stand converters. In the chapter on [quantisation](#/signals/lessons/kuantisasi) we saw that every bit gives 6.02 dB. Here we see how the converters are built, and where their errors come from.
: DAC :: digital-to-analogue converter, rangkaian yang mengubah sebuah bilangan menjadi tegangan atau arus. ¦ digital-to-analogue converter, a circuit that turns a number into a voltage or current.
: ADC :: analogue-to-digital converter, rangkaian yang mengubah sebuah tegangan menjadi bilangan. ¦ analogue-to-digital converter, a circuit that turns a voltage into a number.
: LSB :: least significant bit, perubahan tegangan untuk langkah bilangan yang terkecil. Dengan $N$ bit dan rentang $V$ nilainya $\frac V{2^N}$. ¦ least significant bit, the change in voltage for the smallest step of the number. With $N$ bits and a range $V$ it is $\frac V{2^N}$.
# Tiga jenis ADC ¦ Three kinds of ADC
. **ADC flash** membandingkan masukannya dengan semua batas sekaligus. Ia sangat cepat, tetapi memerlukan satu [pembanding](#/electronics/lessons/ms-pembanding) untuk setiap batas. ¦ A **flash ADC** compares its input with all limits at once. It is very fast, but needs one [comparator](#/electronics/lessons/ms-pembanding) for each limit.
. **ADC SAR** (successive approximation register) menebak seperti permainan menebak angka. Pertanyaan pertama adalah apakah masukannya di atas setengah rentang, lalu di atas seperempat atau tiga perempatnya, dan seterusnya. Setiap langkah memberi satu bit. Tegangan pembandingnya dibuat oleh sebuah DAC. ¦ A **SAR ADC** (successive approximation register) works like a number-guessing game. The first question is whether the input is above half the range, then above a quarter or three quarters of it, and so on. Each step gives one bit. The voltage to compare with is made by a DAC.
. **ADC pipeline** menentukan beberapa bit di tahap pertama, mengurangkan hasilnya dari masukan, dan memperbesar sisanya untuk tahap berikutnya. Semua tahap bekerja bersamaan, masing-masing dengan sampel yang berbeda. ¦ A **pipeline ADC** determines a few bits in its first stage, subtracts the result from the input, and amplifies the remainder for the next stage. All stages work at the same time, each on a different sample.
| Jenis ¦ Kind | Pembanding ¦ Comparators | Biasanya dipakai untuk ¦ Typically used for |
| Flash | $2^N-1$ | 1 GHz ke atas, sampai 6 bit ¦ 1 GHz and above, up to 6 bits |
| SAR | 1 | 8 sampai 16 bit dengan daya yang kecil ¦ 8 to 16 bits at low power |
| Pipeline | sekitar $2N$ ¦ about $2N$ | 10 sampai 14 bit pada ratusan MHz ¦ 10 to 14 bits at hundreds of MHz |
# Galat DAC ¦ DAC errors
. Di dalam hampir setiap ADC ada sebuah DAC. DAC itu dibuat dari banyak unsur yang sama, misalnya kapasitor atau sumber arus. Karena [ketidakcocokan](#/electronics/lessons/ms-cocok) unsur-unsur itu sedikit berbeda. ¦ Almost every ADC contains a DAC. That DAC is made of many equal elements, for example capacitors or current sources. Because of [mismatch](#/electronics/lessons/ms-cocok) those elements differ slightly.
: DNL :: differential nonlinearity, seberapa jauh lebar satu langkah berbeda dari 1 LSB. ¦ differential nonlinearity, how far the size of one step differs from 1 LSB.
: INL :: integral nonlinearity, seberapa jauh kurva pengubahnya menyimpang dari garis lurus. ¦ integral nonlinearity, how far the curve of the converter deviates from a straight line.
. DNL di bawah $-1$ berarti keluaran DAC-nya **turun** saat bilangannya naik. Sebuah ADC lalu kehilangan satu kode: bilangan itu tidak pernah muncul. ¦ A DNL below $-1$ means that the output of the DAC **falls** when its number rises. An ADC then misses a code: that number never appears.
. Unsur-unsurnya bisa dinyalakan dengan dua cara. Secara **biner** unsurnya dikelompokkan menjadi $1,2,4,8,\dots$ dan setiap bit menyalakan satu kelompok. Secara **satuan** (unary) setiap langkah menyalakan satu unsur lagi. ¦ The elements can be switched on in two ways. In **binary** the elements are grouped into $1,2,4,8,\dots$ and each bit turns on one group. In **unary** each step turns on one more element.
{! Sebuah DAC $N$ bit punya $2^N$ unsur dengan sebaran relatif $\sigma_u$. Langkah di tengah rentangnya punya $\sigma_{DNL} = \sigma_u\sqrt{2^N-1}$ secara biner, dan $\sigma_u$ secara satuan. INL di tengah sama untuk keduanya: $\frac{\sigma_u}2\sqrt{2^N}$. ¦ An $N$-bit DAC has $2^N$ elements with a relative spread $\sigma_u$. The step in the middle of its range has $\sigma_{DNL} = \sigma_u\sqrt{2^N-1}$ in binary, and $\sigma_u$ in unary. The INL in the middle is the same for both: $\frac{\sigma_u}2\sqrt{2^N}$.
. **Asumsi:** galat setiap unsur saling bebas, dan $\sigma_u\ll1$. ¦ **Assumption:** the errors of the elements are independent, and $\sigma_u\ll1$.
. **Langkah 1: DNL biner.** Dari 0111... ke 1000... sebanyak $2^{N-1}-1$ unsur dimatikan, dan $2^{N-1}$ unsur yang **lain** dinyalakan. Jadi $2^N-1$ galat yang saling bebas ikut berperan, dan variansinya dijumlahkan. ¦ **Step 1: binary DNL.** From 0111... to 1000... $2^{N-1}-1$ elements are turned off, and $2^{N-1}$ **other** elements are turned on. So $2^N-1$ independent errors take part, and their variances add.
. **Langkah 2: DNL satuan.** Hanya satu unsur yang ditambahkan. ¦ **Step 2: unary DNL.** Only one element is added.
. **Langkah 3: INL.** Tulis $M = 2^N$, dan kurangkan garis lurus dari ujung ke ujung. Galat di kode $k$ adalah $\left(1-\frac kM\right)$ kali jumlah galat unsur yang menyala, dikurangi $\frac kM$ kali jumlah galat yang mati. Variansinya $\sigma_u^2\frac{k(M-k)}M$, yang terbesar di $k = \frac M2$: $\frac{\sigma_u^2M}4$. $\blacksquare$ ¦ **Step 3: INL.** Write $M = 2^N$, and subtract the straight line from end to end. The error at code $k$ is $\left(1-\frac kM\right)$ times the summed errors of the elements that are on, minus $\frac kM$ times those that are off. Its variance is $\sigma_u^2\frac{k(M-k)}M$, largest at $k = \frac M2$: $\frac{\sigma_u^2M}4$. $\blacksquare$
. **Artinya.** Cara satuan jauh lebih baik untuk DNL, tetapi memerlukan $2^N-1$ kawat kendali. DAC yang sesungguhnya karena itu sering dibagi: beberapa bit teratas satuan, dan sisanya biner. ¦ **What it means.** Unary is far better for DNL, but it needs $2^N-1$ control wires. Real DACs are therefore often split: a few top bits unary, and the rest binary.
. **Batas berlakunya:** gradien di chip bukan galat yang saling bebas. Seberapa besar gradien itu menumpuk bergantung pada urutan unsurnya dinyalakan. ¦ **Where it stops:** a gradient across the chip is not an independent error. How far it adds up depends on the order in which the elements are turned on.
}
. Program berikut membuat 200 chip 10 bit dengan $\sigma_u = 1\%$ dan mengukur DNL dan INL-nya: ¦ The following program makes 200 chips of 10 bits with $\sigma_u = 1\%$ and measures their DNL and INL:
$ adc.py
> adc
& ms-inl INL satu chip 8 bit yang sama, dinyalakan secara biner dan secara satuan. Geser sebaran unsurnya. ¦ The INL of the same 8-bit chip, switched in binary and in unary. Slide the spread of its elements.
{= Sebuah ADC SAR 12 bit memakai kapasitor biner. Berapa $\sigma_u$ supaya $3\sigma_{DNL}<\frac12$ LSB? Kalau kapasitor 1 µm² punya sebaran 0.5%, berapa luas satu unsur? ¦ A 12-bit SAR ADC uses binary capacitors. What $\sigma_u$ gives $3\sigma_{DNL}<\frac12$ LSB? If a capacitor of 1 µm² has a spread of 0.5%, what is the area of one element?
. **Sebarannya.** $\sigma_u=\frac{0.5}{3\sqrt{4095}} = 0.26\%$. ¦ **The spread.** $\sigma_u=\frac{0.5}{3\sqrt{4095}} = 0.26\%$.
. **Luasnya.** Menurut hukum Pelgrom $\left(\frac{0.5}{0.26}\right)^2 = 3.7$ µm². Untuk 4096 unsur itu 0.015 mm². ¦ **The area.** By Pelgrom's law $\left(\frac{0.5}{0.26}\right)^2 = 3.7$ µm². For 4096 elements that is 0.015 mm².
}
{= Setiap langkah SAR 12 bit harus mapan sampai $\frac12$ LSB. Berapa tetapan waktu yang diperlukan seluruh konversinya? ¦ Each step of a 12-bit SAR has to settle to $\frac12$ LSB. How many time constants does the whole conversion take?
. **Satu langkah.** $(12+1)\ln2=9.0$ tetapan waktu, seperti di bab [kapasitor tersaklar](#/electronics/lessons/ms-kapasitor). ¦ **One step.** $(12+1)\ln2=9.0$ time constants, as in the chapter on [switched capacitors](#/electronics/lessons/ms-kapasitor).
. **Semuanya.** $12\cdot13\ln2 = 108$. Langkah pertama paling sulit, tetapi semua langkah biasanya mendapat waktu yang sama. ¦ **All of them.** $12\cdot13\ln2 = 108$. The first step is the hardest, but all steps usually get the same time.
}
# Pipeline yang tahan terhadap offset ¦ A pipeline that tolerates offset
. Pembanding di sebuah pipeline juga punya offset. Kalau satu tahap memilih bit yang salah, sisanya bisa keluar dari rentang tahap berikutnya. Cara yang cerdik adalah memberi setiap tahap tiga pilihan, bukan dua. Tahap seperti itu disebut tahap 1.5 bit. ¦ The comparators in a pipeline have offset too. If a stage picks the wrong bit, the remainder can leave the range of the next stage. A clever remedy is to give each stage three choices instead of two. Such a stage is called a 1.5-bit stage.
{! Setiap tahap memilih $d\in\{-1,0,1\}$ dengan ambang $\pm\frac14$, dan memberikan sisa $r' = 2r-d$ ke tahap berikutnya. Hasil akhirnya tetap benar walaupun ambangnya meleset sampai $\frac14$. ¦ Each stage chooses $d\in\{-1,0,1\}$ with thresholds $\pm\frac14$, and passes the remainder $r' = 2r-d$ to the next stage. The final result stays right even if the thresholds are off by up to $\frac14$.
. **Asumsi:** masukannya $|r|\le1$ (dalam satuan tegangan referensi), dan penguatannya tepat 2. ¦ **Assumption:** the input is $|r|\le1$ (in units of the reference voltage), and the gain is exactly 2.
. **Langkah 1: rekursinya.** Setelah $n$ tahap $r = \sum_{i=1}^nd_i2^{-i}+r_n2^{-n}$, **berapa pun** $d_i$ yang dipilih. Yang diperlukan hanyalah bahwa sisanya tidak keluar dari $|r_n|\le1$. ¦ **Step 1: the recursion.** After $n$ stages $r = \sum_{i=1}^nd_i2^{-i}+r_n2^{-n}$, **whatever** $d_i$ were chosen. All that is needed is that the remainder does not leave $|r_n|\le1$.
. **Langkah 2: periksa sisanya.** Misalkan ambangnya $a$ dan $b$ dengan $-\frac12\le a\le0\le b\le\frac12$. Kalau $d = 0$, $|2r|\le1$. Kalau $d = 1$, $r\ge b\ge0$, sehingga $2r-1\in[-1,1]$. Untuk $d=-1$ berlaku hal yang sama secara simetris. $\blacksquare$ ¦ **Step 2: check the remainder.** Let the thresholds be $a$ and $b$ with $-\frac12\le a\le0\le b\le\frac12$. If $d = 0$, $|2r|\le1$. If $d = 1$, $r\ge b\ge0$, so $2r-1\in[-1,1]$. For $d=-1$ the same holds by symmetry. $\blacksquare$
. **Artinya.** Pilihan yang keliru di satu tahap diperbaiki oleh tahap-tahap sesudahnya. Pembandingnya boleh kecil dan tidak teliti. ¦ **What it means.** A wrong choice in one stage is corrected by the stages after it. The comparators may be small and inaccurate.
. **Batas berlakunya:** galat **penguatan**, kalau penguatannya tidak tepat 2, langsung masuk ke hasilnya. Galat itulah yang harus dikalibrasi. ¦ **Where it stops:** a **gain** error, a gain that is not exactly 2, goes straight into the result. That is the error that has to be calibrated.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| DNL biner di tengah ¦ Binary DNL in the middle | $\sigma_u\sqrt{2^N-1}$ |
| DNL satuan ¦ Unary DNL | $\sigma_u$ |
| INL di tengah ¦ INL in the middle | $\frac{\sigma_u}2\sqrt{2^N}$ |
| Batas offset tahap 1.5 bit ¦ Offset limit of a 1.5-bit stage | $\frac14$ tegangan referensi ¦ $\frac14$ of the reference voltage |
# Tantangan ¦ Challenges
{ **DAC yang mundur.** Buktikan bahwa keluaran DAC satuan selalu naik, dan bahwa DAC biner bisa punya DNL di bawah $-1$. Berapa peluangnya di tengah rentang untuk 12 bit dan $\sigma_u = 1\%$? ¦ **A DAC that goes backwards.** Prove that the output of a unary DAC always rises, and that a binary DAC can have a DNL below $-1$. How likely is this in the middle of the range for 12 bits and $\sigma_u = 1\%$?
. **Langkah 1: satuan.** Setiap kode menambah satu unsur yang nilainya positif. ¦ **Step 1: unary.** Every code adds one element, whose value is positive.
. **Langkah 2: biner.** Langkah di tengah adalah 1 LSB ditambah galat dengan simpangan $0.01\sqrt{4095} = 0.64$ LSB. Peluang bahwa galat itu di bawah $-1$ adalah $Q\left(\frac1{0.64}\right) = Q(1.56) = 5.9\%$. $\blacksquare$ ¦ **Step 2: binary.** The step in the middle is 1 LSB plus an error of deviation $0.01\sqrt{4095} = 0.64$ LSB. The probability that this error is below $-1$ is $Q\left(\frac1{0.64}\right) = Q(1.56) = 5.9\%$. $\blacksquare$
}
{ **Dua ADC bergantian.** Untuk kecepatan dua kali, dua ADC mengambil sampel bergantian. Yang kedua terlambat $\delta$. Tunjukkan bahwa sinus di frekuensi $f$ mendapat bayangan di $\frac{f_s}2-f$ dengan amplitudo relatif $\pi f\delta$. Hitung untuk 100 MHz dan 1 ps. ¦ **Two ADCs in turn.** To double the speed, two ADCs take samples in turn. The second is late by $\delta$. Show that a sine at frequency $f$ gets an image at $\frac{f_s}2-f$ with a relative amplitude $\pi f\delta$. Compute it for 100 MHz and 1 ps.
. **Langkah 1: galat waktunya.** $\frac\delta2+\frac\delta2(-1)^{n+1}$. Bagian yang tetap hanya sebuah tunda. ¦ **Step 1: the timing error.** $\frac\delta2+\frac\delta2(-1)^{n+1}$. The constant part is just a delay.
. **Langkah 2: bagian yang bergantian.** Galat tegangannya $x'(t)\cdot\frac\delta2(-1)^{n+1}$. Amplitudonya $2\pi f\cdot\frac\delta2 = \pi f\delta$, dan faktor $(-1)^n$ menggeser frekuensinya sebesar $\frac{f_s}2$. $\blacksquare$ ¦ **Step 2: the alternating part.** The voltage error is $x'(t)\cdot\frac\delta2(-1)^{n+1}$. Its amplitude is $2\pi f\cdot\frac\delta2 = \pi f\delta$, and the factor $(-1)^n$ shifts its frequency by $\frac{f_s}2$. $\blacksquare$
. **Langkah 3: angkanya.** $3.1\cdot10^{-4}$, atau $-70$ dB. Satu pikodetik sudah membatasi pengubahnya ke sekitar 11 bit. ¦ **Step 3: the numbers.** $3.1\cdot10^{-4}$, or $-70$ dB. One picosecond already limits the converter to about 11 bits.
}
{ **Energi per langkah.** ADC sering dibandingkan dengan ukuran $F = \frac{P}{2^{ENOB}f_s}$. Di sini $P$ dayanya, $f_s$ kecepatan sampelnya, dan ENOB banyaknya bit yang efektif. Hitung untuk 10 mW, 50 MHz, dan ENOB 11. Mengapa ukuran ini tidak adil untuk ADC yang dibatasi oleh $\frac{kT}C$? ¦ **Energy per step.** ADCs are often compared by the figure $F = \frac{P}{2^{ENOB}f_s}$. Here $P$ is the power, $f_s$ the sampling rate, and ENOB the effective number of bits. Compute it for 10 mW, 50 MHz and an ENOB of 11. Why is this figure unfair to ADCs limited by $\frac{kT}C$?
. **Langkah 1.** $\frac{10^{-2}}{2048\cdot5\cdot10^7} = 98$ fJ per langkah. ¦ **Step 1.** The figure is $\frac{10^{-2}}{2048\cdot5\cdot10^7} = 98$ fJ per step.
. **Langkah 2.** Kalau derau termal yang membatasi, dayanya naik **empat** kali per bit, sedangkan ukuran ini hanya memperhitungkan dua kali. Untuk resolusi tinggi dipakai $SNDR+10\log\frac{f_s/2}P$, dengan SNDR perbandingan sinyal terhadap derau dan distorsi. Ukuran itu menghargai 6 dB dengan empat kali daya. $\blacksquare$ ¦ **Step 2.** When thermal noise is the limit, the power rises **four** times per bit, while this figure allows only for two. For high resolution one uses $SNDR+10\log\frac{f_s/2}P$, with SNDR the ratio of signal to noise and distortion. That figure values 6 dB at four times the power. $\blacksquare$
}
? Berapa pembanding yang diperlukan sebuah ADC flash 7 bit? ¦ How many comparators does a 7-bit flash ADC need?
+ 127
- 7
- 64
- 14
^ $2^7-1$.
? Sebuah DAC biner 8 bit punya $\sigma_u = 1\%$. Berapa $\sigma_{DNL}$ di tengah rentangnya? ¦ An 8-bit binary DAC has $\sigma_u = 1\%$. What is $\sigma_{DNL}$ in the middle of its range?
+ 0.16 LSB
- 0.01 LSB
- 0.08 LSB
- 2.55 LSB
^ $0.01\sqrt{255}$.
? Unsur yang sama dinyalakan secara biner dan secara satuan. Bagaimana INL di tengah rentangnya? ¦ The same elements are switched in binary and in unary. How do their INLs in the middle of the range compare?
+ Sama ¦ They are equal
- INL biner lebih besar ¦ The binary INL is larger
- INL biner lebih kecil ¦ The binary INL is smaller
- Keduanya nol ¦ Both are zero
^ Di kedua cara setengah dari unsurnya menyala. ¦ In both ways half of the elements are on.
? Seberapa besar offset pembanding yang boleh ada di pipeline 1.5 bit? ¦ How large may the comparator offset be in a 1.5-bit pipeline?
+ $\frac14$ tegangan referensi ¦ $\frac14$ of the reference voltage
- $\frac12$ LSB
- 1 mV
- Berapa pun besarnya ¦ Of any size
^ Sampai batas itu sisanya tetap di dalam $\pm1$. ¦ Up to that limit the remainder stays within $\pm1$.
? Di kode mana sebuah SAR biner paling rawan? ¦ At which code is a binary SAR most at risk?
+ Di tengah rentang ¦ In the middle of the range
- Di nol ¦ At zero
- Di kode terbesar ¦ At the largest code
- Di semua kode sama ¦ At all codes equally
^ Di sana hampir semua unsurnya berganti. ¦ That is where almost all elements swap.
? Sebuah ADC kehilangan satu kode. Berapa DNL di kode itu? ¦ An ADC misses one code. What is the DNL at that code?
+ $-1$
- $+1$
- 0
- Tak hingga ¦ Infinite
^ Langkahnya punya lebar nol. ¦ Its step has zero width.
`),

lesson('ms-sigma-delta', 'ms-ubah', 'ADC sigma-delta ¦ Sigma-delta ADCs', 'Bab ini menjelaskan bagaimana pembanding satu bit bisa memberi ketelitian enam belas bit, dengan memindahkan derau kuantisasinya ke frekuensi yang tinggi. ¦ This chapter explains how a one-bit comparator can give an accuracy of sixteen bits, by moving its quantisation noise to high frequencies.', String.raw`
. Pengubah di bab [sebelumnya](#/electronics/lessons/ms-nyquist) dibatasi oleh ketidakcocokan komponennya. Untuk 16 bit atau lebih ada jalan lain: mengambil sampel jauh lebih cepat daripada yang diperlukan, dengan pengubah yang sangat sederhana. ¦ The converters of the [previous chapter](#/electronics/lessons/ms-nyquist) are limited by the mismatch of their components. For 16 bits or more there is another way: taking samples far faster than needed, with a very simple converter.
: Rasio oversampling $M$ ¦ Oversampling ratio $M$ :: berapa kali laju sampelnya lebih tinggi daripada laju yang diperlukan untuk sinyalnya, yaitu dua kali lebar pitanya. ¦ how many times the sampling rate exceeds the rate the signal needs, which is twice its bandwidth.
. Oversampling saja hanya memberi [setengah bit untuk setiap penggandaan](#/signals/lessons/kuantisasi) $M$. Tetapi kalau galat kuantisasinya dimasukkan kembali ke masukan, galat berikutnya bisa menghapusnya. ¦ Oversampling alone gives only [half a bit for every doubling](#/signals/lessons/kuantisasi) of $M$. But if the quantisation error is fed back to the input, the next error can cancel it.
: Modulator sigma-delta ¦ Sigma-delta modulator :: loop dengan sebuah integrator dan pengubah satu bit. Keluarannya dikurangkan dari masukan, dan selisihnya dijumlahkan terus oleh integrator. ¦ a loop with an integrator and a one-bit converter. The output is subtracted from the input, and the integrator keeps summing the difference.
# Memindahkan derau ¦ Moving the noise
. Sebut $x$ masukannya, $y$ keluarannya, dan $u$ isi integratornya. Modulator orde satu bekerja dengan $u[n+1] = u[n]+x[n]-y[n]$ dan $y = \operatorname{sgn}u$, sehingga $y$ selalu $+1$ atau $-1$. Tulis $y = u+e$, dengan $e$ galat kuantisasinya. Dengan [transformasi z](#/signals/lessons/transformasi-z) kita mendapat ¦ Call $x$ the input, $y$ the output, and $u$ the content of the integrator. A first-order modulator works with $u[n+1] = u[n]+x[n]-y[n]$ and $y = \operatorname{sgn}u$, so $y$ is always $+1$ or $-1$. Write $y = u+e$, with $e$ the quantisation error. The [z-transform](#/signals/lessons/transformasi-z) then gives
= Y = z^{-1}X+(1-z^{-1})E
. Sinyalnya hanya tertunda satu sampel. Galatnya dikalikan $1-z^{-1}$, yaitu dikurangi dengan galat sebelumnya. Di frekuensi yang rendah dua galat berurutan hampir saling menghapus. ¦ The signal is only delayed by one sample. The error is multiplied by $1-z^{-1}$, which means the previous error is subtracted from it. At low frequencies two successive errors almost cancel.
: Pembentukan derau ¦ Noise shaping :: mengubah spektrum derau kuantisasi sehingga sebagian besar berada di luar pita sinyal, tempat filter digital bisa membuangnya. ¦ changing the spectrum of the quantisation noise so that most of it lies outside the signal band, where a digital filter can remove it.
{! Dengan pembentuk derau $(1-z^{-1})^L$ berorde $L$ dan rasio oversampling $M$, daya derau di dalam pita sinyal adalah $\frac{\Delta^2}{12}\cdot\frac{\pi^{2L}}{(2L+1)M^{2L+1}}$. Setiap penggandaan $M$ memberi $L+\frac12$ bit. ¦ With a noise shaper $(1-z^{-1})^L$ of order $L$ and an oversampling ratio $M$, the noise power within the signal band is $\frac{\Delta^2}{12}\cdot\frac{\pi^{2L}}{(2L+1)M^{2L+1}}$. Every doubling of $M$ gives $L+\frac12$ bits.
. **Asumsi:** $e$ adalah derau putih dengan daya $\frac{\Delta^2}{12}$, $M\gg1$, dan filter digital sesudahnya ideal. ¦ **Assumption:** $e$ is white noise of power $\frac{\Delta^2}{12}$, $M\gg1$, and the digital filter after it is ideal.
. **Langkah 1: pembentuknya.** Di dalam pita $|\omega|<\frac\pi M$ berlaku $|1-e^{-j\omega}| = 2\sin\frac\omega2\approx\omega$. ¦ **Step 1: the shaper.** Within the band $|\omega|<\frac\pi M$ we have $|1-e^{-j\omega}| = 2\sin\frac\omega2\approx\omega$.
. **Langkah 2: integralkan.** ¦ **Step 2: integrate.**
= \frac{\Delta^2}{12}\cdot\frac1{2\pi}\int_{-\pi/M}^{\pi/M}\omega^{2L}d\omega = \frac{\Delta^2}{12}\cdot\frac{\pi^{2L}}{(2L+1)M^{2L+1}} \qquad\blacksquare
. **Artinya.** Dengan orde dua setiap penggandaan kecepatan memberi 2.5 bit, bukan setengah bit. ¦ **What it means.** At second order every doubling of the speed gives 2.5 bits rather than half a bit.
. **Batas berlakunya:** galat pengubah satu bit sama sekali tidak seperti derau putih. Simulasi di bawah menunjukkan perbedaannya. ¦ **Where it stops:** the error of a one-bit converter is nothing like white noise. The simulation below shows the difference.
}
& ms-bentuk Pembentuk derau orde 1, 2, dan 3 terhadap frekuensi, dengan pita sinyalnya. Geser $M$. ¦ Noise shapers of order 1, 2 and 3 against frequency, with the signal band. Slide $M$.
{= Sebuah modulator satu bit menerima sinus dengan amplitudo penuh. Berapa $M$ yang diperlukan untuk 98 dB (16 bit) dengan $L = 1, 2, 3$? ¦ A one-bit modulator receives a sine of full amplitude. What $M$ is needed for 98 dB (16 bits) with $L = 1, 2, 3$?
. **Rumusnya.** $SNR = 7.78-10\log\frac{\pi^{2L}}{2L+1}+(2L+1)10\log M$ dalam dB. ¦ **The formula.** In dB, $SNR = 7.78-10\log\frac{\pi^{2L}}{2L+1}+(2L+1)10\log M$.
. **Hasilnya.** $M=$ 1520, 116, dan 39. ¦ **The result.** The answers are $M=$ 1520, 116 and 39.
. **Artinya.** Untuk suara orde satu memerlukan clock 73 MHz, sedangkan orde dua hanya 5.6 MHz. ¦ **What it means.** For sound the first order needs a clock of 73 MHz, while the second needs only 5.6 MHz.
}
# Apakah loopnya stabil? ¦ Is the loop stable?
. Loop ini berisi unsur yang tidak linear, sehingga kriteria kestabilan yang biasa tidak berlaku. Untuk orde satu ada bukti yang sederhana. ¦ This loop contains a nonlinear element, so the usual stability criteria do not apply. For the first order there is a simple proof.
{! Modulator orde satu dengan $|x|\le1$ selalu punya $|u|\le2$ kalau mulai di dalam batas itu. Akibatnya rata-rata $N$ keluaran berbeda dari rata-rata masukannya paling banyak $\frac4N$. ¦ A first-order modulator with $|x|\le1$ always has $|u|\le2$ if it starts within that limit. As a result the average of $N$ outputs differs from the average input by at most $\frac4N$.
. **Asumsi:** integratornya ideal. ¦ **Assumption:** the integrator is ideal.
. **Langkah 1: $u$ terbatas.** Kalau $0\le u\le2$, nilai berikutnya $u' = u+x-1$. Karena $-2\le x-1\le0$, $u'\in[-2,2]$. Untuk $u<0$ berlaku hal yang sama secara simetris. ¦ **Step 1: $u$ is bounded.** If $0\le u\le2$, the next value is $u' = u+x-1$. Because $-2\le x-1\le0$, $u'\in[-2,2]$. For $u<0$ the same holds by symmetry.
. **Langkah 2: jumlahkan.** Jumlah rekursinya memberi $\sum(x-y) = u[N]-u[0]$, yang paling besar 4. Bagi dengan $N$. $\blacksquare$ ¦ **Step 2: add up.** Summing the recursion gives $\sum(x-y) = u[N]-u[0]$, which is at most 4. Divide by $N$. $\blacksquare$
. **Artinya.** Banyaknya $+1$ di keluaran mengikuti masukannya, dan galatnya tidak pernah menumpuk. ¦ **What it means.** The share of $+1$ at the output follows the input, and the error never accumulates.
. **Batas berlakunya:** untuk orde dua ke atas tidak ada bukti yang semudah ini. Modulator orde tiga satu bit dengan $(1-z^{-1})^3$ memang **tidak stabil**. Pembentuknya harus diperlemah. Menurut aturan Lee penguatan terbesarnya dibatasi sekitar 1.5. ¦ **Where it stops:** from the second order up there is no proof as simple as this. A one-bit third-order modulator with $(1-z^{-1})^3$ is indeed **unstable**. Its shaper has to be weakened. By Lee's rule its largest gain is limited to about 1.5.
}
$ sigmadelta.py
> sigmadelta
. Untuk $M = 128$ rumusnya memberi 94 dB di orde dua, sedangkan simulasinya 85 dB. Galat satu bit tidak seputih yang kita anggap. Kenaikannya tetap sekitar 15 dB untuk setiap penggandaan $M$. ¦ For $M = 128$ the formula gives 94 dB at second order, while the simulation gives 85 dB. A one-bit error is not as white as we assumed. The rise is still about 15 dB for every doubling of $M$.
{= ADC Nyquist 16 bit memerlukan kapasitor sampel 213 pF, seperti dihitung di bab [kapasitor tersaklar](#/electronics/lessons/ms-kapasitor). Berapa yang diperlukan modulator sigma-delta dengan $M = 128$? ¦ A 16-bit Nyquist ADC needs a sampling capacitor of 213 pF, as computed in the chapter on [switched capacitors](#/electronics/lessons/ms-kapasitor). What does a sigma-delta modulator with $M = 128$ need?
. **Deraunya.** Derau $\frac{kT}C$ bersifat putih, sehingga hanya $\frac1M$ yang jatuh di dalam pita sinyal. ¦ **The noise.** $\frac{kT}C$ noise is white, so only $\frac1M$ of it falls within the signal band.
. **Kapasitornya.** $\frac{213}{128} = 1.7$ pF. ¦ **The capacitor.** It may shrink to $\frac{213}{128} = 1.7$ pF.
. **Artinya.** Ini alasan kedua ADC yang sangat teliti hampir selalu sigma-delta. ¦ **What it means.** This is the second reason why very accurate ADCs are almost always sigma-delta.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Modulator orde satu ¦ First-order modulator | $Y = z^{-1}X+(1-z^{-1})E$ |
| Derau di dalam pita ¦ Noise within the band | $\frac{\Delta^2}{12}\cdot\frac{\pi^{2L}}{(2L+1)M^{2L+1}}$ |
| Keuntungan per penggandaan $M$ ¦ Gain per doubling of $M$ | $L+\frac12$ bit ¦ $L+\frac12$ bits |
| Kapasitor sampel ¦ Sampling capacitor | $\frac1M$ dari ADC Nyquist ¦ $\frac1M$ of a Nyquist ADC |
# Tantangan ¦ Challenges
{ **Nada yang tidak diinginkan.** Sebuah modulator orde satu menerima masukan tetap $x = \frac pq$, pecahan paling sederhana dengan $p$ dan $q$ ganjil. Buktikan bahwa pola keluarannya berulang setiap $q$ sampel. Di frekuensi berapa nadanya untuk $x = \frac1{101}$ dan $f_s = 5$ MHz? ¦ **Unwanted tones.** A first-order modulator receives a constant input $x = \frac pq$, a fraction in lowest terms with $p$ and $q$ odd. Prove that its output pattern repeats every $q$ samples. At what frequency is the tone for $x = \frac1{101}$ and $f_s = 5$ MHz?
. **Langkah 1: sebuah lingkaran.** Setelah permulaannya $u$ berada di selang $[x-1,x+1)$ yang lebarnya 2. Setiap langkah menambah $x-1$ atau $x+1$, yang sama modulo 2. Jadi $u$ berputar di lingkaran dengan keliling 2, dengan langkah yang tetap. ¦ **Step 1: a circle.** After the start $u$ lies in the interval $[x-1,x+1)$ of width 2. Each step adds $x-1$ or $x+1$, which are equal modulo 2. So $u$ goes round a circle of circumference 2 in constant steps.
. **Langkah 2: periodenya.** Langkah itu adalah $\frac{(p-q)/2}q$ putaran. Karena $q$ ganjil, pecahan ini juga paling sederhana, sehingga $u$ kembali tepat setelah $q$ langkah. $\blacksquare$ ¦ **Step 2: the period.** That step is $\frac{(p-q)/2}q$ of a turn. Because $q$ is odd, this fraction is in lowest terms as well, so $u$ returns after exactly $q$ steps. $\blacksquare$
. **Langkah 3: nadanya.** $\frac{5\ \text{MHz}}{101} = 49.5$ kHz. Untuk $x$ yang lebih kecil nadanya turun ke daerah yang terdengar. Penyelesaiannya adalah dither, derau kecil yang ditambahkan dengan sengaja. ¦ **Step 3: the tone.** $\frac{5\ \text{MHz}}{101} = 49.5$ kHz. For a smaller $x$ the tone drops into the audible range. The remedy is dither, a little noise added on purpose.
}
{ **Menggilir unsur DAC.** Di modulator dengan beberapa bit, DAC umpan baliknya punya unsur yang tidak persis sama. Galatnya langsung masuk ke sinyal. Unsurnya dipakai bergiliran secara melingkar. Buktikan bahwa galat itu lalu dibentuk dengan orde satu. ¦ **Rotating the DAC elements.** In a modulator with several bits, the feedback DAC has elements that are not exactly equal. Its error goes straight into the signal. The elements are used in circular rotation. Prove that this error is then shaped to first order.
. **Langkah 1: galat kumulatifnya.** Ukur galat setiap unsur dari rata-ratanya, sehingga jumlah semuanya nol. Setelah $n$ sampel penunjuknya sudah berputar beberapa kali penuh ditambah sebagian. Jumlah galatnya $E[n]$ hanya berasal dari bagian yang terakhir, sehingga **terbatas**. ¦ **Step 1: the cumulative error.** Measure the error of each element from the mean, so that they all sum to zero. After $n$ samples the pointer has gone round a number of full turns plus a part. The summed error $E[n]$ comes only from that last part, so it is **bounded**.
. **Langkah 2: galat per sampel.** Galat satu sampel adalah $E[n]-E[n-1]$, yaitu $(1-z^{-1})$ dikalikan sinyal yang terbatas. $\blacksquare$ ¦ **Step 2: the error per sample.** The error of one sample is $E[n]-E[n-1]$, which is $(1-z^{-1})$ times a bounded signal. $\blacksquare$
}
{ **Filter sesudahnya.** Sesudah modulator, laju sampelnya diturunkan $M$ kali. Untuk modulator orde $L$ dipakai filter $\left(\frac{1-z^{-M}}{M(1-z^{-1})}\right)^{L+1}$, bukan pangkat $L$. Mengapa? ¦ **The filter after it.** After the modulator the sampling rate is lowered $M$ times. For a modulator of order $L$ the filter $\left(\frac{1-z^{-M}}{M(1-z^{-1})}\right)^{L+1}$ is used, not the power $L$. Why?
. **Langkah 1: lipatannya.** Saat lajunya diturunkan, derau di sekitar setiap $\frac{k f_s}M$ terlipat ke pita sinyal. Filter dengan pangkat $K$ punya nol berorde $K$ di sana. ¦ **Step 1: the folds.** When the rate is lowered, noise around every $\frac{k f_s}M$ folds into the signal band. A filter of power $K$ has zeros of order $K$ there.
. **Langkah 2: deraunya.** Derau yang tersisa sebanding dengan $\frac{|1-z^{-M}|^{2K}}{|1-z^{-1}|^{2K}}|1-z^{-1}|^{2L}$. Untuk $K = L$ faktor $|1-z^{-1}|$ habis, sehingga semua $M$ lipatan memberi sumbangan yang sama. Derau yang terlipat lalu $M$ kali derau di dalam pita. ¦ **Step 2: the noise.** The remaining noise goes as $\frac{|1-z^{-M}|^{2K}}{|1-z^{-1}|^{2K}}|1-z^{-1}|^{2L}$. For $K = L$ the factors $|1-z^{-1}|$ cancel, so all $M$ folds contribute equally. The folded noise is then $M$ times the noise within the band.
. **Langkah 3: satu pangkat lagi.** Untuk $K = L+1$ tersisa faktor $\frac1{|1-z^{-1}|^2}$, dan jumlah lipatannya konvergen. $\blacksquare$ ¦ **Step 3: one more power.** For $K = L+1$ a factor $\frac1{|1-z^{-1}|^2}$ remains, and the sum over the folds converges. $\blacksquare$
}
? $M$ digandakan di modulator orde dua. Berapa kenaikan SNR-nya? ¦ $M$ is doubled in a second-order modulator. By how much does the SNR rise?
+ 15 dB
- 3 dB
- 9 dB
- 6 dB
^ Itu $2.5$ bit. ¦ That is $2.5$ bits.
? Bagaimana derau kuantisasi total setelah pembentukan dibandingkan dengan sebelumnya? ¦ How does the total quantisation noise after shaping compare with before?
+ Lebih besar, tetapi berada di luar pita sinyal ¦ It is larger, but lies outside the signal band
- Lebih kecil di semua frekuensi ¦ It is smaller at all frequencies
- Persis sama ¦ It is exactly equal
- Menjadi nol ¦ It becomes zero
^ Untuk orde satu dayanya menjadi $\frac1{2\pi}\int|1-e^{-j\omega}|^2d\omega = 2$ kali. ¦ For the first order its power becomes $\frac1{2\pi}\int|1-e^{-j\omega}|^2d\omega = 2$ times as large.
? Mengapa DAC umpan balik satu bit sering dipakai? ¦ Why is a one-bit feedback DAC often used?
+ Karena dua titik selalu terletak di satu garis lurus ¦ Because two points always lie on a straight line
- Karena deraunya paling kecil ¦ Because it has the least noise
- Karena ia tidak memerlukan tegangan referensi ¦ Because it needs no reference voltage
- Karena ia paling cepat ¦ Because it is the fastest
^ DAC seperti itu linear dengan sendirinya. ¦ Such a DAC is linear by itself.
? Apa yang terjadi pada galat DAC umpan baliknya? ¦ What happens to an error in the feedback DAC?
+ Galat itu tidak ikut dibentuk ¦ It is not shaped
- Galat itu dibentuk seperti $e$ ¦ It is shaped like $e$
- Galat itu dibagi $M$ ¦ It is divided by $M$
- Galat itu hilang di integratornya ¦ It disappears in the integrator
^ Galat itu dijumlahkan langsung dengan masukannya. ¦ It is added directly to the input.
? Sebuah modulator orde satu menerima masukan tetap $x = 0.5$. Berapa bagian dari keluarannya yang bernilai $+1$? ¦ A first-order modulator receives a constant input $x = 0.5$. What share of its outputs is $+1$?
+ 75%
- 50%
- 25%
- 100%
^ Kalau bagiannya $p$, rata-ratanya $2p-1 = 0.5$. ¦ With a share $p$ the average is $2p-1 = 0.5$.
? Bagaimana kapasitor sampel di $M = 64$ dibandingkan dengan kapasitor ADC Nyquist yang sama teliti? ¦ How does the sampling capacitor at $M = 64$ compare with that of an equally accurate Nyquist ADC?
+ 64 kali lebih kecil ¦ 64 times smaller
- 8 kali lebih kecil ¦ 8 times smaller
- Sama ¦ The same
- 64 kali lebih besar ¦ 64 times larger
^ Hanya $\frac1M$ dari derau putihnya yang tersisa. ¦ Only $\frac1M$ of the white noise remains.
`),

lesson('ms-pll', 'ms-ubah', 'PLL ¦ Phase-locked loops', 'Bab ini menjelaskan bagaimana clock 2.4 GHz dibuat dari kristal 20 MHz dengan sebuah loop yang mengatur fase, dan menurunkan lebar pita terbaik loop itu. ¦ This chapter explains how a 2.4 GHz clock is made from a 20 MHz crystal with a loop that controls phase, and derives the best bandwidth of that loop.', String.raw`
. Osilator kristal sangat teliti, tetapi hanya sampai puluhan megahertz. Osilator di dalam chip bisa mencapai gigahertz, tetapi frekuensinya bisa meleset puluhan persen. Kita ingin kecepatan yang satu dengan ketelitian yang lain. ¦ A crystal oscillator is very accurate, but only up to tens of megahertz. An oscillator on the chip can reach gigahertz, but its frequency may be off by tens of percent. We want the speed of the one with the accuracy of the other.
: PLL :: phase-locked loop, loop umpan balik yang membuat fase sebuah osilator mengikuti fase sinyal referensi. ¦ phase-locked loop, a feedback loop that makes the phase of an oscillator follow the phase of a reference signal.
: Osilator terkendali tegangan (VCO) ¦ Voltage-controlled oscillator (VCO) :: osilator yang frekuensinya diatur oleh sebuah tegangan. $K_v$ menyatakan perubahan frekuensi sudutnya per volt. ¦ an oscillator whose frequency is set by a voltage. $K_v$ gives the change of its angular frequency per volt.
. Di dalam PLL frekuensi osilatornya dibagi dengan bilangan $N$. Fase hasilnya dibandingkan dengan fase kristal, dan selisihnya dipakai untuk mengoreksi osilator. Kalau loopnya sudah terkunci, $f_o = Nf_{ref}$, dengan ketelitian kristalnya. ¦ In a PLL the frequency of the oscillator is divided by a number $N$. The phase of the result is compared with the phase of the crystal, and the difference is used to correct the oscillator. Once the loop is locked, $f_o = Nf_{ref}$, with the accuracy of the crystal.
# Model dalam fase ¦ A model in terms of phase
. Yang dikendalikan loop ini adalah **fase**, bukan tegangan. Ada tiga bagian: ¦ What this loop controls is **phase**, not voltage. It has three parts:
* Pompa muatan (charge pump) mengubah selisih fase menjadi arus, dengan $\frac{I_p}{2\pi}$ ampere per radian. ¦ The charge pump turns the phase difference into a current, at $\frac{I_p}{2\pi}$ amperes per radian.
* Filternya mengubah arus itu menjadi tegangan. Ia terdiri dari $R$ seri dengan $C_1$, dan keduanya paralel dengan $C_2$. ¦ The filter turns that current into a voltage. It consists of $R$ in series with $C_1$, with $C_2$ in parallel to both.
* Osilatornya mengintegralkan: fase adalah integral frekuensi, sehingga fungsi alihnya $\frac{K_v}s$. ¦ The oscillator integrates: phase is the integral of frequency, so its transfer function is $\frac{K_v}s$.
. Hasil kali ketiganya, dibagi $N$, adalah [penguatan loop](#/circuits/lessons/umpan-balik) ¦ The product of the three, divided by $N$, is the [loop gain](#/circuits/lessons/umpan-balik)
= L(s) = \frac{I_pK_v}{2\pi N}\cdot\frac{1+s/z}{s^2(C_1+C_2)(1+s/p)}, \qquad z = \frac1{RC_1},\quad p = z\left(1+\frac{C_1}{C_2}\right)
. Di sini $z$ adalah zero dan $p$ pole dari filternya, dalam rad/s. ¦ Here $z$ is the zero and $p$ the pole of the filter, in rad/s.
{! Margin fasenya paling besar kalau penyilangannya berada di $\omega_c = \sqrt{zp}$. Nilainya lalu $\arctan\frac{b-1}{2\sqrt b}$ dengan $b = \frac pz$. ¦ The phase margin is largest when the crossover lies at $\omega_c = \sqrt{zp}$. Its value is then $\arctan\frac{b-1}{2\sqrt b}$ with $b = \frac pz$.
. **Asumsi:** $\omega_c$ jauh di bawah $\omega_{ref}$, sepersepuluh atau kurang. Dengan begitu pembandingan fase yang sebenarnya hanya terjadi satu kali per siklus boleh dianggap terus-menerus. ¦ **Assumption:** $\omega_c$ is far below $\omega_{ref}$, a tenth or less. Then the comparison of phases, which really happens only once per cycle, may be treated as continuous.
. **Langkah 1: fasenya.** Faktor $\frac1{s^2}$ memberi $-180°$. Yang tersisa di atasnya adalah marginnya, $\varphi(\omega) = \arctan\frac\omega z-\arctan\frac\omega p$. ¦ **Step 1: the phase.** The factor $\frac1{s^2}$ gives $-180°$. What is left above that is the margin, $\varphi(\omega) = \arctan\frac\omega z-\arctan\frac\omega p$.
. **Langkah 2: maksimumnya.** Turunannya nol kalau $\frac{1/z}{1+\omega^2/z^2} = \frac{1/p}{1+\omega^2/p^2}$, yaitu $\omega^2 = zp$. ¦ **Step 2: the maximum.** Its derivative vanishes when $\frac{1/z}{1+\omega^2/z^2} = \frac{1/p}{1+\omega^2/p^2}$, that is $\omega^2 = zp$.
. **Langkah 3: nilainya.** Di sana $\varphi = \arctan\sqrt b-\arctan\frac1{\sqrt b}$, dan $\tan\varphi = \frac{\sqrt b-1/\sqrt b}{2}$. $\blacksquare$ ¦ **Step 3: its value.** There $\varphi = \arctan\sqrt b-\arctan\frac1{\sqrt b}$, and $\tan\varphi = \frac{\sqrt b-1/\sqrt b}{2}$. $\blacksquare$
. **Artinya.** Margin fase hanya ditentukan oleh jarak antara zero dan pole, sehingga oleh perbandingan $C_1$ dan $C_2$. ¦ **What it means.** The phase margin is set only by the distance between the zero and the pole, and so by the ratio of $C_1$ to $C_2$.
. **Batas berlakunya:** tanpa $R$ tidak ada zero. Loopnya lalu hanya berisi dua integrator, margin fasenya nol, dan ia berosilasi. ¦ **Where it stops:** without $R$ there is no zero. The loop then contains just two integrators, its phase margin is zero, and it oscillates.
}
{= Rancang PLL yang membuat 2.4 GHz dari 20 MHz, dengan $I_p = 100$ µA, $K_v = 2\pi\cdot50$ MHz/V, frekuensi penyilangan $f_c = 200$ kHz, dan $b = 9$. ¦ Design a PLL that makes 2.4 GHz from 20 MHz, with $I_p = 100$ µA, $K_v = 2\pi\cdot50$ MHz/V, a crossover frequency $f_c = 200$ kHz and $b = 9$.
. **Pembagi dan marginnya.** $N = 120$, dan margin fasenya $\arctan\frac86 = 53°$. ¦ **Divider and margin.** $N = 120$, and the phase margin is $\arctan\frac86 = 53°$.
. **Zero dan pole.** $\frac{f_c}{\sqrt b}=66.7$ kHz dan $f_c\sqrt b=600$ kHz. ¦ **Zero and pole.** They lie at $\frac{f_c}{\sqrt b}=66.7$ kHz and $f_c\sqrt b=600$ kHz.
. **Kapasitansi totalnya.** Di $\omega_c$ berlaku $\left|\frac{1+j3}{1+j/3}\right| = 3$. Syarat $|L| = 1$ lalu memberi ¦ **The total capacitance.** At $\omega_c$ we have $\left|\frac{1+j3}{1+j/3}\right| = 3$. The condition $|L| = 1$ then gives
= C_1+C_2 = \frac{3I_pK_v}{2\pi N\omega_c^2} = 79.2\ \text{pF}
. **Komponennya.** $C_2 = \frac{79.2}9 = 8.80$ pF, $C_1 = 70.4$ pF, dan $R = \frac1{zC_1} = 33.9$ kΩ. ¦ **The components.** $C_2 = \frac{79.2}9 = 8.80$ pF, $C_1 = 70.4$ pF and $R = \frac1{zC_1} = 33.9$ kΩ.
. **Artinya.** Kapasitornya sering memerlukan luas yang lebih besar daripada semua bagian lain bersama-sama. ¦ **What it means.** The capacitor often takes more area than all other parts together.
}
# Lebar pita yang terbaik ¦ The best bandwidth
: Derau fase $\mathcal L(f)$ ¦ Phase noise $\mathcal L(f)$ :: daya derau di jarak $f$ dari frekuensi pembawa, per hertz, dibagi daya pembawa. Satuannya dBc/Hz. ¦ the noise power at a distance $f$ from the carrier frequency, per hertz, divided by the carrier power. Its unit is dBc/Hz.
. Ada dua sumber derau dengan perilaku yang berlawanan. Derau dari referensi, pembagi, dan pompa muatan lolos ke keluaran **di dalam** pita loop, dan dikalikan $N^2$ (41.6 dB untuk $N=120$). Derau osilator, yang turun sebagai $\frac1{f^2}$, ditekan oleh loop di dalam pita dan lolos **di luar** pita. ¦ There are two sources of noise that behave in opposite ways. Noise from the reference, divider and charge pump reaches the output **within** the loop band, multiplied by $N^2$ (41.6 dB for $N=120$). The noise of the oscillator, which falls as $\frac1{f^2}$, is suppressed by the loop within the band and passes **outside** it.
{! Sebut $a$ rapat derau di dalam pita, dan $\frac b{f^2}$ rapat derau osilatornya. Derau fase total $\sigma^2 = 2\left(af_c+\frac b{f_c}\right)$ paling kecil di $f_c = \sqrt{\frac ba}$, tempat kedua kurva berpotongan. Nilainya di sana $\sigma^2 = 4\sqrt{ab}$. ¦ Call $a$ the noise density within the band, and $\frac b{f^2}$ the noise density of the oscillator. The total phase noise $\sigma^2 = 2\left(af_c+\frac b{f_c}\right)$ is smallest at $f_c = \sqrt{\frac ba}$, where the two curves cross. Its value there is $\sigma^2 = 4\sqrt{ab}$.
. **Asumsi:** pita loopnya terpotong tajam di $f_c$. $a$ dan $b$ adalah rapat di satu sisi pembawa, sehingga ada faktor 2 untuk kedua sisi. ¦ **Assumption:** the loop band ends sharply at $f_c$. $a$ and $b$ are densities on one side of the carrier, hence the factor 2 for both sides.
. **Langkah 1: jumlahkan.** $\int_0^{f_c}a\,df+\int_{f_c}^\infty\frac b{f^2}df = af_c+\frac b{f_c}$. ¦ **Step 1: add up.** The sum is $\int_0^{f_c}a\,df+\int_{f_c}^\infty\frac b{f^2}df = af_c+\frac b{f_c}$.
. **Langkah 2: minimumnya.** Menurut ketaksamaan rata-rata aritmetika dan geometri jumlah itu sekurang-kurangnya $2\sqrt{ab}$, dengan persamaan kalau $af_c = \frac b{f_c}$. $\blacksquare$ ¦ **Step 2: the minimum.** By the inequality of arithmetic and geometric means this sum is at least $2\sqrt{ab}$, with equality when $af_c = \frac b{f_c}$. $\blacksquare$
. **Artinya.** Di lebar pita yang terbaik kedua sumber memberi sumbangan yang sama besar. ¦ **What it means.** At the best bandwidth both sources contribute equally.
. **Batas berlakunya:** loop yang sesungguhnya punya puncak di sekitar $f_c$. Margin fase yang kecil karena itu menaikkan totalnya. ¦ **Where it stops:** a real loop has a peak around $f_c$. A small phase margin therefore raises the total.
}
& ms-fase Derau fase keluaran dari kedua sumber dengan loop yang sesungguhnya. Geser $f_c$ dan perhatikan jitter totalnya di judul. ¦ The output phase noise from both sources with a real loop. Slide $f_c$ and watch the total jitter in the title.
{= Sebuah PLL punya $-100$ dBc/Hz di dalam pitanya, dan osilatornya $-120$ dBc/Hz di 1 MHz. Berapa $f_c$ yang terbaik, dan berapa jitternya di 2.4 GHz? ¦ A PLL has $-100$ dBc/Hz within its band, and its oscillator has $-120$ dBc/Hz at 1 MHz. What is the best $f_c$, and what is the jitter at 2.4 GHz?
. **Kedua tetapannya.** $a = 10^{-10}$ /Hz dan $b = 10^{-12}\cdot(10^6)^2 = 1$ Hz. ¦ **The two constants.** $a = 10^{-10}$ /Hz and $b = 10^{-12}\cdot(10^6)^2 = 1$ Hz.
. **Lebar pitanya.** $f_c = \sqrt{\frac ba}=100$ kHz. ¦ **The bandwidth.** The best choice is $f_c = \sqrt{\frac ba}=100$ kHz.
. **Jitternya.** $\sigma^2 = 4\cdot10^{-5}$, sehingga $\sigma=6.32$ mrad. Dalam waktu itu $\frac{0.00632}{2\pi\cdot2.4\cdot10^9} = 0.42$ ps. ¦ **The jitter.** $\sigma^2 = 4\cdot10^{-5}$, so $\sigma=6.32$ mrad. In time that is $\frac{0.00632}{2\pi\cdot2.4\cdot10^9} = 0.42$ ps.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Frekuensi keluaran ¦ Output frequency | $Nf_{ref}$ |
| Penyilangan terbaik ¦ Best crossover | $\omega_c=\sqrt{zp}$ |
| Margin fase terbesar ¦ Largest phase margin | $\arctan\frac{b-1}{2\sqrt b}$, $b=1+\frac{C_1}{C_2}$ |
| Lebar pita terbaik ¦ Best bandwidth | $f_c=\sqrt{\frac ba}$ |
| Derau fase terkecil ¦ Least phase noise | $\sigma^2=4\sqrt{ab}$ |
. Perhatikan bahwa $b$ di rumus margin fase adalah perbandingan $\frac pz$, sedangkan di dua baris terakhir $b$ adalah tetapan derau osilatornya. ¦ Note that $b$ in the phase-margin formula is the ratio $\frac pz$, while in the last two rows $b$ is the noise constant of the oscillator.
# Tantangan ¦ Challenges
{ **Osilator tanpa loop.** Sebuah osilator bebas punya $\mathcal L = \frac b{f^2}$. Buktikan bahwa galat fasenya setelah waktu $t$ punya variansi $4\pi^2bt$. Berapa galat itu untuk $b = 1$ Hz setelah 1 µs? ¦ **An oscillator without a loop.** A free oscillator has $\mathcal L = \frac b{f^2}$. Prove that its phase error after a time $t$ has a variance $4\pi^2bt$. What is that error for $b = 1$ Hz after 1 µs?
. **Langkah 1: selisih fasenya.** $\varphi(t_0+t)-\varphi(t_0)$ mengalikan rapat $\frac{2b}{f^2}$ dengan $4\sin^2\pi ft$. ¦ **Step 1: the phase difference.** $\varphi(t_0+t)-\varphi(t_0)$ multiplies the density $\frac{2b}{f^2}$ by $4\sin^2\pi ft$.
. **Langkah 2: integralnya.** $\int_0^\infty\frac{\sin^2\pi ft}{f^2}df = \frac{\pi^2t}2$, sehingga $2b\cdot4\cdot\frac{\pi^2t}2 = 4\pi^2bt$. $\blacksquare$ ¦ **Step 2: the integral.** $\int_0^\infty\frac{\sin^2\pi ft}{f^2}df = \frac{\pi^2t}2$, so $2b\cdot4\cdot\frac{\pi^2t}2 = 4\pi^2bt$. $\blacksquare$
. **Langkah 3: angkanya.** 6.28 mrad. Fasenya bergerak seperti gerak Brown, dengan simpangan yang tumbuh sebagai $\sqrt t$. Loopnya memulai simpangan itu dari nol lagi setiap kira-kira $\frac1{\omega_c}$. ¦ **Step 3: the numbers.** The error is 6.28 mrad. The phase moves like Brownian motion, with a deviation that grows as $\sqrt t$. The loop restarts that deviation from zero about every $\frac1{\omega_c}$.
}
{ **Dua integrator.** Buktikan bahwa loop dengan $\frac1{s^2}$ mengikuti lompatan **frekuensi** dengan galat fase akhir nol, sedangkan loop dengan satu integrator menyisakan galat. ¦ **Two integrators.** Prove that a loop with $\frac1{s^2}$ follows a jump in **frequency** with zero final phase error, while a loop with one integrator leaves an error.
. **Langkah 1: galatnya.** Lompatan frekuensi $\Delta\omega$ adalah fase $\frac{\Delta\omega}{s^2}$. Galatnya $\frac{\Delta\omega/s^2}{1+L}$. ¦ **Step 1: the error.** A frequency jump $\Delta\omega$ is a phase $\frac{\Delta\omega}{s^2}$. The error is $\frac{\Delta\omega/s^2}{1+L}$.
. **Langkah 2: nilai akhirnya.** Teorema nilai akhir memberi $\lim_{s\to0}\frac{\Delta\omega}{s+sL}$. Untuk $L\sim\frac K{s^2}$ hasilnya nol. Untuk $L\sim\frac Ks$ hasilnya $\frac{\Delta\omega}K$. $\blacksquare$ ¦ **Step 2: the final value.** The final value theorem gives $\lim_{s\to0}\frac{\Delta\omega}{s+sL}$. For $L\sim\frac K{s^2}$ this is zero. For $L\sim\frac Ks$ it is $\frac{\Delta\omega}K$. $\blacksquare$
. **Artinya.** Ini [tipe sistem](#/signals/lessons/ko-galat) yang sama seperti di kendali. ¦ **What it means.** This is the same [system type](#/signals/lessons/ko-galat) as in control.
}
{ **Pembagi pecahan.** Kita menginginkan $N = 120.25$, tetapi sebuah pembagi hanya bisa membagi dengan bilangan bulat. Pembaginya karena itu memakai 121 satu kali setiap empat siklus, dan 120 di siklus yang lain. Mengapa muncul nada di $\frac{f_{ref}}4$, dan bagaimana [sigma-delta](#/electronics/lessons/ms-sigma-delta) menolong? ¦ **A fractional divider.** We want $N = 120.25$, but a divider can only divide by whole numbers. So it uses 121 once every four cycles, and 120 in the others. Why does a tone appear at $\frac{f_{ref}}4$, and how does [sigma-delta](#/electronics/lessons/ms-sigma-delta) help?
. **Langkah 1: nadanya.** Galat fasenya bertambah $\frac14$ siklus osilator di setiap langkah, lalu melompat kembali. Itu gelombang gigi gergaji dengan periode empat. Pilihan pembaginya **adalah** modulator orde satu dengan masukan 0.25, dan nada ini adalah nada yang kita hitung di bab itu. ¦ **Step 1: the tone.** The phase error grows by $\frac14$ of an oscillator cycle in each step, and then jumps back. That is a sawtooth of period four. The choice of divider **is** a first-order modulator with an input of 0.25, and this is the tone we computed in that chapter.
. **Langkah 2: penyelesaiannya.** Pilih pembaginya dengan modulator orde dua atau tiga. Rata-ratanya tetap 120.25, tetapi galatnya berpindah ke frekuensi yang tinggi, dan di sana loopnya sendiri menyaringnya. $\blacksquare$ ¦ **Step 2: the solution.** Choose the divider with a modulator of second or third order. The average stays 120.25, but the error moves to high frequencies, where the loop itself filters it out. $\blacksquare$
}
? Sebuah PLL punya $f_{ref} = 25$ MHz dan keluaran 3 GHz. Berapa $N$? ¦ A PLL has $f_{ref} = 25$ MHz and an output of 3 GHz. What is $N$?
+ 120
- 75
- 12
- 1200
^ $\frac{3000}{25}$.
? Apa yang terjadi pada sebuah PLL kalau resistor di filternya dihilangkan? ¦ What happens to a PLL if the resistor in its filter is left out?
+ PLL itu berosilasi ¦ It oscillates
- PLL itu menjadi lebih stabil ¦ It becomes more stable
- PLL itu terkunci lebih cepat ¦ It locks faster
- PLL itu berhenti bekerja ¦ It stops running
^ Margin fasenya menjadi nol. ¦ Its phase margin becomes zero.
? Osilatornya diganti dengan osilator yang deraunya lebih besar. Ke mana lebar pita terbaiknya bergeser? ¦ The oscillator is replaced by a noisier one. Which way does the best bandwidth shift?
+ Naik ¦ Up
- Turun ¦ Down
- Tetap ¦ It stays the same
- Menjadi nol ¦ It becomes zero
^ $\sqrt{\frac ba}$ dengan $b$ yang lebih besar. ¦ $\sqrt{\frac ba}$ with a larger $b$.
? $N$ digandakan. Berapa kenaikan derau referensi di keluarannya? ¦ $N$ is doubled. By how much does the reference noise at the output rise?
+ 6 dB
- 3 dB
- 0 dB
- 12 dB
^ $20\log2$.
? Berapa margin fase terbesar untuk $\frac pz = 16$? ¦ What is the largest phase margin for $\frac pz = 16$?
+ 62°
- 53°
- 45°
- 90°
^ $\arctan\frac{15}8$.
? Sebuah osilator bebas dibiarkan berjalan 4 kali lebih lama. Berapa kali jitternya naik? ¦ A free oscillator runs for 4 times as long. By what factor does its jitter grow?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- Tetap ¦ It stays the same
^ Simpangannya tumbuh sebagai $\sqrt t$. ¦ The deviation grows as $\sqrt t$.
`),

lesson('ms-letak', 'ms-ubah', 'Tata letak analog ¦ Analogue layout', 'Bab ini menjelaskan bagaimana letak dan bentuk komponen di chip menghilangkan galat yang sistematik, dari pola ABBA sampai barisan Thue-Morse. ¦ This chapter explains how the placement and shape of components on a chip remove systematic errors, from the ABBA pattern to the Thue-Morse sequence.', String.raw`
. Dua chip dengan skema yang sama bisa bekerja sangat berbeda, tergantung bagaimana komponennya digambar. [Hukum Pelgrom](#/electronics/lessons/ms-cocok) memberi bagian galat yang acak, yang dikurangi dengan luas. Yang tersisa adalah galat yang **sistematik**: tebal oksida yang berubah perlahan di sepanjang wafer, suhu yang tidak merata, dan tepi yang termakan etsa. ¦ Two chips with the same schematic can behave very differently, depending on how their components are drawn. [Pelgrom's law](#/electronics/lessons/ms-cocok) gives the random part of the error, which is reduced by area. What remains is the **systematic** part: oxide whose thickness changes slowly across the wafer, uneven temperature, and edges eaten away by etching.
: Tata letak ¦ Layout :: gambar semua lapisan chip, yang menentukan bentuk, ukuran, dan letak setiap komponen dan kawat. ¦ the drawing of all layers of a chip, which fixes the shape, size and place of every component and wire.
: Gradien ¦ Gradient :: perubahan perlahan sebuah sifat, misalnya $V_T$, dari satu tempat di chip ke tempat lain. ¦ the slow change of a property, such as $V_T$, from one place on the chip to another.
# Titik berat yang sama ¦ A common centroid
. Dua transistor yang diletakkan bersebelahan mengalami gradien di tempat yang berbeda. Kita bisa memotong keduanya menjadi beberapa bagian, lalu mencampur letak bagian-bagian itu. ¦ Two transistors placed side by side feel the gradient at different places. We can cut both into several pieces and mix the places of those pieces.
{! Dua komponen yang dipotong menjadi bagian yang sama besar tidak terpengaruh oleh gradien linear **mana pun**, tepat kalau titik berat bagian-bagian keduanya berimpit. ¦ Two components cut into equal pieces are unaffected by **any** linear gradient exactly when the centres of mass of their pieces coincide.
. **Asumsi:** galat sebuah bagian hanya bergantung pada tempatnya, $g(\mathbf r) = g_0+\mathbf G\cdot\mathbf r$. Galat sebuah komponen adalah rata-rata galat bagian-bagiannya. ¦ **Assumption:** the error of a piece depends only on its place, $g(\mathbf r) = g_0+\mathbf G\cdot\mathbf r$. The error of a component is the average of the errors of its pieces.
. **Langkah 1.** Rata-rata untuk A adalah $g_0+\mathbf G\cdot\bar{\mathbf r}_A$, dengan $\bar{\mathbf r}_A$ titik beratnya. Untuk B serupa. ¦ **Step 1.** The average for A is $g_0+\mathbf G\cdot\bar{\mathbf r}_A$, with $\bar{\mathbf r}_A$ its centre of mass. For B it is similar.
. **Langkah 2.** Selisihnya $\mathbf G\cdot(\bar{\mathbf r}_A-\bar{\mathbf r}_B)$. Nilai itu nol untuk semua $\mathbf G$ tepat kalau $\bar{\mathbf r}_A = \bar{\mathbf r}_B$. $\blacksquare$ ¦ **Step 2.** The difference is $\mathbf G\cdot(\bar{\mathbf r}_A-\bar{\mathbf r}_B)$. It is zero for all $\mathbf G$ exactly when $\bar{\mathbf r}_A = \bar{\mathbf r}_B$. $\blacksquare$
. **Artinya.** Kita tidak perlu mengetahui besar atau arah gradiennya. Pola yang benar menghapusnya. ¦ **What it means.** We do not need to know the size or direction of the gradient. The right pattern cancels it.
. **Batas berlakunya:** gradien yang melengkung tidak terhapus. Untuk itu diperlukan pola yang lebih panjang. ¦ **Where it stops:** a curved gradient is not cancelled. That takes a longer pattern.
}
@ ms-abba Sebuah pasangan yang disusun sebagai ABBA di atas BAAB. Titik berat keduanya berimpit di tengah. Unsur tiruan (dummy) di pinggir memberi setiap bagian tetangga yang sama. ¦ A pair arranged as ABBA above BAAB. The two centres of mass coincide in the middle. Dummy elements at the edge give every piece the same neighbours.
{= Bagian-bagian sebuah pasangan berjarak 20 µm, dan $V_T$ berubah 5 µV/µm. Berapa offsetnya untuk pola AABB, ABAB, dan ABBA? ¦ The pieces of a pair are 20 µm apart, and $V_T$ changes by 5 µV/µm. What is the offset for the patterns AABB, ABAB and ABBA?
. **Jarak titik beratnya.** 40, 20, dan 0 µm. ¦ **The distance of the centres.** 40, 20 and 0 µm.
. **Offsetnya.** 200 µV, 100 µV, dan 0. ¦ **The offset.** 200 µV, 100 µV and 0.
. **Artinya.** Untuk pasangan yang dirancang dengan $\sigma = 0.1$ mV, pola AABB menghapus seluruh manfaat dari luasnya yang besar. ¦ **What it means.** For a pair designed for $\sigma = 0.1$ mV, the pattern AABB cancels all the benefit of its large area.
}
. Bagaimana dengan gradien yang melengkung? Ada satu keluarga pola yang menghapus polinom dengan derajat yang makin tinggi. ¦ What about curved gradients? There is one family of patterns that cancels polynomials of ever higher degree.
: Barisan Thue-Morse ¦ Thue-Morse sequence :: barisan A dan B yang dibuat dengan menyalin barisan yang sudah ada, menukar A dan B di salinannya, lalu menyambungnya: A, AB, ABBA, ABBABAAB, dan seterusnya. ¦ the sequence of A and B made by copying the sequence so far, swapping A and B in the copy, and appending it: A, AB, ABBA, ABBABAAB, and so on.
{! Beri $2^k$ bagian yang berjarak sama tanda $t_i = \pm1$ menurut barisan Thue-Morse, dengan $+1$ untuk A dan $-1$ untuk B. Maka $\sum t_i\,q(i) = 0$ untuk setiap polinom $q$ dengan derajat di bawah $k$. Ini teorema Prouhet. ¦ Give $2^k$ equally spaced pieces the signs $t_i = \pm1$ of the Thue-Morse sequence, $+1$ for A and $-1$ for B. Then $\sum t_i\,q(i) = 0$ for every polynomial $q$ of degree below $k$. This is Prouhet's theorem.
. **Asumsi:** semua bagiannya sama besar dan berjarak sama di satu garis. ¦ **Assumption:** all pieces are equal and equally spaced on a line.
. **Langkah 1: fungsi pembangkitnya.** Paruh kedua adalah salinan paruh pertama dengan tanda yang berlawanan, $t_{i+2^{k-1}} = -t_i$. Jadi ¦ **Step 1: the generating function.** The second half is a copy of the first with opposite signs, $t_{i+2^{k-1}} = -t_i$. So
= \sum_it_iz^i = \prod_{j=0}^{k-1}\left(1-z^{2^j}\right)
. **Langkah 2: nolnya.** Setiap faktor habis dibagi $1-z$. Hasil kalinya karena itu punya nol berorde $k$ di $z = 1$. ¦ **Step 2: its zeros.** Every factor is divisible by $1-z$. The product therefore has a zero of order $k$ at $z = 1$.
. **Langkah 3: turunannya.** Turunan ke-0 sampai ke-$(k-1)$ di $z=1$ semuanya nol. Itu berarti $\sum t_ii^m = 0$ untuk semua $m<k$, sehingga juga untuk setiap polinomnya. $\blacksquare$ ¦ **Step 3: its derivatives.** The derivatives 0 to $k-1$ at $z=1$ are all zero. That means $\sum t_ii^m = 0$ for all $m<k$, and so for every such polynomial. $\blacksquare$
. **Artinya.** ABBA ($k=2$) menghapus gradien linear. ABBABAAB ($k=3$) juga menghapus yang kuadratik. ¦ **What it means.** ABBA ($k=2$) cancels linear gradients. ABBABAAB ($k=3$) also cancels quadratic ones.
. **Batas berlakunya:** lebih banyak bagian berarti lebih banyak kawat dan jarak yang lebih jauh. Lebih dari 8 bagian jarang menguntungkan. ¦ **Where it stops:** more pieces mean more wires and larger distances. More than 8 pieces rarely pay off.
}
& ms-gradien Selisih antara A dan B untuk empat pola, terhadap kelengkungan gradiennya. Geser kemiringannya. ¦ The difference between A and B for four patterns, against the curvature of the gradient. Slide its slope.
# Tepi yang termakan etsa ¦ Edges eaten by etching
. [Etsa](#/electronics/lessons/fb-etsa) memakan sedikit bahan di setiap tepi. Komponen yang kecil kehilangan bagian yang lebih besar daripada komponen yang besar. ¦ [Etching](#/electronics/lessons/fb-etsa) eats a little material at every edge. A small component loses a larger share than a large one.
{= Etsa memakan 0.05 µm di setiap sisi. Perbandingan kapasitor 2.25 dibuat dengan persegi $15\times15$ µm dan $10\times10$ µm. Berapa galatnya? ¦ Etching eats 0.05 µm at every side. A capacitor ratio of 2.25 is made with squares of $15\times15$ µm and $10\times10$ µm. What is the error?
. **Sesudah etsa.** $\frac{14.9^2}{9.9^2} = 2.265$, galat 0.67%. Itu jauh di atas galat acaknya. ¦ **After etching.** $\frac{14.9^2}{9.9^2} = 2.265$, an error of 0.67%. That is far above the random error.
. **Artinya.** Untuk perbandingan yang bulat dipakai kapasitor satuan yang identik. Setiap satuan kehilangan bagian yang sama, sehingga perbandingannya tetap tepat. ¦ **What it means.** For whole-number ratios one uses identical unit capacitors. Every unit loses the same share, so the ratio stays exact.
}
# Hambatan kawat ¦ The resistance of wires
. Di skema sebuah garis punya tegangan yang sama di mana-mana. Kawat yang sesungguhnya punya hambatan. Nilainya dihitung sebagai banyaknya persegi (panjang dibagi lebar) dikalikan [hambatan lembar](#/electronics/lessons/fb-kawat). ¦ In a schematic a line has the same voltage everywhere. A real wire has resistance. It is computed as the number of squares (length over width) times the [sheet resistance](#/electronics/lessons/fb-kawat).
{= Kawat ground sepanjang 100 persegi dengan 0.05 Ω per persegi membawa 1 mA di antara dua transistor sebuah cermin arus, yang punya $\frac{g_m}I = 15$ /V. Berapa galat arusnya? ¦ A ground wire of 100 squares at 0.05 Ω per square carries 1 mA between the two transistors of a current mirror with $\frac{g_m}I = 15$ /V. What is the error in the current?
. **Tegangannya.** $5\ \Omega\cdot1\ \text{mA} = 5$ mV, yang langsung mengurangi $V_{GS}$. ¦ **The voltage.** $5\ \Omega\cdot1\ \text{mA} = 5$ mV, which comes straight off $V_{GS}$.
. **Arusnya.** Galatnya $15\cdot5\ \text{mV} = 7.5\%$. ¦ **The current.** The error is $15\cdot5\ \text{mV} = 7.5\%$.
. **Artinya.** Kirimkan **arus** ke tempat yang jauh, dan letakkan cerminnya di sana dengan ground yang sama untuk kedua transistornya. ¦ **What it means.** Send a **current** to the distant place, and put the mirror there with one ground for both of its transistors.
}
# Ringkasan ¦ Summary
| Galat ¦ Error | Penyelesaian ¦ Remedy |
| Gradien linear ¦ Linear gradient | titik berat yang sama (ABBA) ¦ common centroid (ABBA) |
| Gradien sampai derajat $k-1$ ¦ Gradients up to degree $k-1$ | Thue-Morse dengan $2^k$ bagian ¦ Thue-Morse with $2^k$ pieces |
| Tetangga yang berbeda ¦ Different neighbours | unsur tiruan di tepi ¦ dummy elements at the edge |
| Tepi yang termakan ¦ Eaten edges | satuan yang identik ¦ identical units |
| Hambatan kawat ground ¦ Resistance of ground wires | kirim arus, bukan tegangan ¦ send currents, not voltages |
# Tantangan ¦ Challenges
{ **Perbandingan yang tidak bulat.** Sebuah kapasitor bernilai $\kappa$ satuan, dengan $1\le\kappa<2$. Kapasitor satuannya persegi dengan sisi $s$. Buktikan bahwa ada persegi panjang dengan perbandingan keliling terhadap luas yang sama, dengan sisi $s\left(\kappa\pm\sqrt{\kappa^2-\kappa}\right)$. Bagaimana perbandingan 2.25 dibuat? ¦ **A ratio that is not whole.** A capacitor has a value of $\kappa$ units, with $1\le\kappa<2$. The unit capacitor is a square of side $s$. Prove that there is a rectangle with the same ratio of perimeter to area, with sides $s\left(\kappa\pm\sqrt{\kappa^2-\kappa}\right)$. How is a ratio of 2.25 made?
. **Langkah 1: syaratnya.** Etsa mengurangi luas sebesar keliling dikalikan $\delta$. Perbandingan luasnya tetap (sampai orde satu) kalau keliling dibagi luas sama: $\frac{2(w+h)}{wh} = \frac4s$ dengan $wh = \kappa s^2$. ¦ **Step 1: the condition.** Etching reduces the area by the perimeter times $\delta$. The ratio of the areas stays the same (to first order) if perimeter over area is equal: $\frac{2(w+h)}{wh} = \frac4s$ with $wh = \kappa s^2$.
. **Langkah 2: sisinya.** Jadi $w+h = 2\kappa s$. $w$ dan $h$ adalah akar-akar $w^2-2\kappa sw+\kappa s^2 = 0$. $\blacksquare$ ¦ **Step 2: the sides.** So $w+h = 2\kappa s$. $w$ and $h$ are the roots of $w^2-2\kappa sw+\kappa s^2 = 0$. $\blacksquare$
. **Langkah 3: angkanya.** $2.25 = 1+1.25$: satu persegi $10\times10$ µm dan satu persegi panjang $18.09\times6.91$ µm. ¦ **Step 3: the numbers.** $2.25 = 1+1.25$: one square of $10\times10$ µm and one rectangle of $18.09\times6.91$ µm.
}
{ **Sepuluh cermin di satu kawat.** Sebanyak $m$ transistor cermin, masing-masing dengan arus $I$, berada di satu kawat ground. Hambatan di antara dua tetangga $r$, dan arusnya keluar di satu ujung. Berapa selisih ground antara yang terdekat dan yang terjauh? Bagaimana kalau arusnya keluar di kedua ujung? ¦ **Ten mirrors on one wire.** $m$ mirror transistors, each with a current $I$, sit on one ground wire. The resistance between two neighbours is $r$, and the current leaves at one end. What is the ground difference between the nearest and the farthest? What if the current leaves at both ends?
. **Langkah 1: satu ujung.** Ruas ke-$k$ dari ujung yang jauh membawa $kI$: $\sum_{k=1}^{m-1}kIr = \frac{m(m-1)}2Ir$. Untuk $m = 10$ hasilnya $45Ir$. ¦ **Step 1: one end.** Segment $k$ from the far end carries $kI$: $\sum_{k=1}^{m-1}kIr = \frac{m(m-1)}2Ir$. For $m = 10$ this is $45Ir$.
. **Langkah 2: kedua ujung.** Menurut simetri setiap sisi bekerja seperti $\frac m2$ cermin: $\frac{5\cdot4}2 = 10Ir$, 4.5 kali lebih kecil. $\blacksquare$ ¦ **Step 2: both ends.** By symmetry each side works like $\frac m2$ mirrors: $\frac{5\cdot4}2 = 10Ir$, 4.5 times smaller. $\blacksquare$
. **Artinya.** Kawat yang bercabang secara simetris, seperti pohon, membuat selisihnya nol. ¦ **What it means.** A wire that branches symmetrically, like a tree, makes the difference zero.
}
{ **Panas.** Sebuah transistor daya memanaskan sekitarnya. Pasangan masukan op-ampnya berjarak 100 µm dari sana. Di tempat itu suhunya turun 0.01 K per µm. $V_{GS}$ berubah $-1$ mV/K, dan kedua transistor berjarak 20 µm searah dengan gradiennya. Berapa offsetnya? Sebutkan dua cara untuk menghapusnya. ¦ **Heat.** A power transistor warms its surroundings. The input pair of the op-amp is 100 µm away. There the temperature falls by 0.01 K per µm. $V_{GS}$ changes by $-1$ mV/K, and the two transistors are 20 µm apart along the gradient. What is the offset? Name two ways to remove it.
. **Langkah 1: offsetnya.** $20\cdot0.01\ \text K\cdot1\ \text{mV/K} = 0.2$ mV. Nilainya berubah mengikuti daya di keluaran, sehingga ada umpan balik lewat panas. ¦ **Step 1: the offset.** $20\cdot0.01\ \text K\cdot1\ \text{mV/K} = 0.2$ mV. It changes with the power at the output, so there is feedback through heat.
. **Langkah 2: dua penyelesaian.** Letakkan pasangannya di garis dengan **suhu yang sama**, simetris terhadap sumber panasnya. Atau pakai titik berat yang sama. $\blacksquare$ ¦ **Step 2: two remedies.** Place the pair on a line of **equal temperature**, symmetric about the source of heat. Or use a common centroid. $\blacksquare$
}
? Pola satu baris mana yang tidak terpengaruh oleh gradien linear? ¦ Which one-row pattern is unaffected by a linear gradient?
+ ABBA
- AABB
- ABAB
- AAAB
^ Titik berat A dan B berimpit. ¦ The centres of mass of A and B coincide.
? Sampai derajat berapa pola ABBABAAB menghapus gradien? ¦ Up to which degree does the pattern ABBABAAB cancel gradients?
+ 2
- 1
- 3
- 8
^ Polanya punya $2^3$ bagian, sehingga menghapus semua derajat di bawah 3. ¦ The pattern has $2^3$ pieces, so it cancels all degrees below 3.
? Apa guna unsur tiruan di tepi sebuah susunan? ¦ What is the purpose of dummy elements at the edge of an array?
+ Memberi setiap bagian tetangga yang sama ¦ To give every piece the same neighbours
- Menambah arus ¦ To add current
- Mengurangi derau termal ¦ To reduce thermal noise
- Menghapus gradien ¦ To cancel gradients
^ Hasil etsa dan tegangan mekanik bergantung pada apa yang ada di sekitarnya. ¦ The result of etching and the mechanical stress depend on what lies nearby.
? Bagaimana perbandingan kapasitor 1:4 yang paling teliti dibuat? ¦ How is the most accurate capacitor ratio of 1:4 made?
+ Dari lima satuan yang identik ¦ From five identical units
- Dari persegi dengan sisi $s$ dan $2s$ ¦ From squares of side $s$ and $2s$
- Dari dua persegi panjang ¦ From two rectangles
- Dari dua lapisan yang berbeda ¦ From two different layers
^ Tepi setiap satuan termakan sama banyak. ¦ The edges of every unit are eaten equally.
? Dalam bentuk apa bias sebaiknya dikirim ke sisi lain chip? ¦ In what form is bias best sent to the other side of a chip?
+ Sebagai arus ¦ As a current
- Sebagai tegangan gerbang ¦ As a gate voltage
- Sebagai daya ¦ As power
- Sebagai clock ¦ As a clock
^ Arus tidak terpengaruh oleh selisih ground. ¦ A current is not affected by ground differences.
? Kedua transistor sebuah cermin arus punya selisih ground 2 mV, dan $\frac{g_m}I = 20$ /V. Berapa galat arusnya? ¦ The two transistors of a current mirror have a ground difference of 2 mV, and $\frac{g_m}I = 20$ /V. What is the error of the current?
+ 4%
- 2%
- 10%
- 0.4%
^ $20\cdot0.002$.
`),
];
