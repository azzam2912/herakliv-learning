// Digital signal processing: quantisation, sampling rates, phase and filter design. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FILTERS = [
lesson('kuantisasi', 'dsp', 'ADC, DAC, dan kuantisasi ¦ ADCs, DACs and quantisation', 'Bab ini menjelaskan apa yang hilang ketika nilai sinyal dibulatkan, dari mana aturan 6 dB per bit berasal, dan kapan aturan itu salah. ¦ This chapter explains what is lost when signal values are rounded, where the rule of 6 dB per bit comes from, and when that rule is wrong.', String.raw`
. Sampling membuat **waktu** menjadi diskrit tanpa kehilangan apa pun, asalkan sinyalnya terbatas pita. Itu isi [teorema sampling](#/signals/lessons/sampling). Tetapi komputer juga menyimpan setiap **nilai** dengan banyaknya angka yang terbatas. Seperti penggaris yang hanya punya garis milimeter, ia harus membulatkan, dan di sini selalu ada yang hilang. ¦ Sampling makes **time** discrete without losing anything, provided the signal is band-limited. That is the content of the [sampling theorem](#/signals/lessons/sampling). But a computer also stores every **value** with a limited number of digits. Like a ruler that has only millimetre marks, it must round, and here something is always lost.
: ADC ¦ ADC :: Analog-to-digital converter, rangkaian yang mengukur tegangan dan mengeluarkan bilangan $B$ bit. ¦ Analogue-to-digital converter, a circuit that measures a voltage and puts out a number of $B$ bits.
: DAC ¦ DAC :: Digital-to-analog converter, kebalikannya: dari bilangan ke tegangan. ¦ Digital-to-analogue converter, the reverse: from a number to a voltage.
: Skala penuh $\pm X_m$ ¦ Full scale $\pm X_m$ :: Rentang tegangan yang bisa diukur ADC. Sinyal yang lebih besar **terpotong**. ¦ The range of voltages the ADC can measure. A larger signal is **clipped**.
: Langkah $\Delta$ ¦ Step $\Delta$ :: Jarak antara dua nilai yang bisa dikeluarkan, $\Delta = \frac{2X_m}{2^B}$. ¦ The distance between two values that can be put out, $\Delta = \frac{2X_m}{2^B}$.
: Galat kuantisasi $e[n]$ ¦ Quantisation error $e[n]$ :: Selisih antara nilai yang dibulatkan dan nilai aslinya, $e[n] = Q(x[n]) - x[n]$, yang besarnya paling banyak $\frac\Delta2$. ¦ The difference between the rounded value and the true value, $e[n] = Q(x[n]) - x[n]$, at most $\frac\Delta2$ in size.
. Pembulatan $Q$ bukan sistem linear, jadi semua alat kita sebenarnya tidak berlaku. Tetapi kalau sinyalnya cukup ramai, galat $e[n]$ tampak acak. Kita boleh memperlakukannya sebagai derau yang **ditambahkan** pada sinyal, dan alat linear bisa dipakai lagi. ¦ Rounding, $Q$, is not a linear system, so strictly none of our tools apply. But if the signal is busy enough, the error $e[n]$ looks random. We may treat it as noise that is **added** to the signal, and the linear tools work again.
# Enam desibel per bit ¦ Six decibels per bit
: SNR ¦ SNR :: Signal-to-noise ratio, daya sinyal dibagi daya derau, biasanya dalam desibel: $10\log_{10}\frac{P_x}{P_e}$. ¦ Signal-to-noise ratio, the signal power divided by the noise power, usually in decibels: $10\log_{10}\frac{P_x}{P_e}$.
{! Daya galat kuantisasi adalah $\Delta^2/12$, dan sinus skala penuh punya $\mathrm{SNR} = 6.02B + 1.76$ dB. ¦ The power of the quantisation error is $\Delta^2/12$, and a full-scale sine has $\mathrm{SNR} = 6.02B + 1.76$ dB.
. **Asumsi:** $e[n]$ tersebar seragam antara $-\frac\Delta2$ dan $\frac\Delta2$, artinya semua nilai di selang itu sama mungkinnya. Galatnya tidak berkorelasi dengan $x$, dan sinyalnya tidak terpotong. ¦ **Assumptions:** $e[n]$ is uniform between $-\frac\Delta2$ and $\frac\Delta2$, meaning that all values in that interval are equally likely. The error is uncorrelated with $x$, and the signal is not clipped.
. **Langkah 1: daya galatnya.** Dayanya adalah rata-rata dari $e^2$. Untuk sebaran seragam rapat peluangnya $\frac1\Delta$: ¦ **Step 1: the error power.** The power is the mean of $e^2$. For a uniform distribution the probability density is $\frac1\Delta$:
= \sigma_e^2 = \int_{-\Delta/2}^{\Delta/2}\frac{e^2}{\Delta}\,de = \frac{1}{\Delta}\cdot\frac{2}{3}\left(\frac\Delta2\right)^3 = \frac{\Delta^2}{12}
. **Langkah 2: bandingkan dengan sinyalnya.** Sinus beramplitudo $X_m$ punya daya $\frac{X_m^2}{2}$, dan $\Delta^2 = \frac{4X_m^2}{2^{2B}}$: ¦ **Step 2: compare with the signal.** A sine of amplitude $X_m$ has power $\frac{X_m^2}{2}$, and $\Delta^2 = \frac{4X_m^2}{2^{2B}}$:
= \mathrm{SNR} = \frac{X_m^2/2}{\Delta^2/12} = \frac32\cdot2^{2B} \quad\Rightarrow\quad 10\log_{10}\frac32 + 20B\log_{10}2 = 1.76 + 6.02B \qquad\blacksquare
. **Artinya.** Setiap bit tambahan membuat langkahnya setengah kali, daya galatnya seperempat kali, dan SNR-nya naik 6 dB. ¦ **What it means.** Each extra bit halves the step, quarters the error power, and raises the SNR by 6 dB.
. **Batas berlakunya:** sinyal yang konstan, sinyal yang lebih kecil dari $\Delta$, atau sinus yang periodenya tepat bilangan bulat sampel melanggar asumsinya. Galatnya lalu berulang secara teratur dan muncul sebagai **harmonik**, bukan sebagai derau. ¦ **Where it stops:** a constant signal, a signal smaller than $\Delta$, or a sine whose period is a whole number of samples breaks the assumption. The error then repeats regularly and shows up as **harmonics**, not as noise.
}
{= Musik butuh ruang kosong untuk bagian yang keras. Misalkan simpangan bakunya $\sigma_x = X_m/4$. Berapa SNR-nya di 16 bit, dan berapa bit yang diperlukan untuk 100 dB? ¦ Music needs headroom for loud passages. Let its standard deviation be $\sigma_x = X_m/4$. What is the SNR at 16 bits, and how many bits are needed for 100 dB?
. **Rumus umumnya.** Daya sinyalnya $\sigma_x^2$, jadi ¦ **The general formula.** The signal power is $\sigma_x^2$, so
= \mathrm{SNR} = \frac{12\sigma_x^2}{\Delta^2} = 3\cdot2^{2B}\left(\frac{\sigma_x}{X_m}\right)^2 \;\Rightarrow\; 6.02B + 4.77 - 20\log_{10}\frac{X_m}{\sigma_x}
. **Masukkan angkanya.** Rasio 4 sama dengan 12.0 dB, jadi di 16 bit didapat $96.3 + 4.8 - 12.0 = 89.1$ dB. ¦ **Insert the numbers.** A ratio of 4 equals 12.0 dB, so at 16 bits we get $96.3 + 4.8 - 12.0 = 89.1$ dB.
. **Untuk 100 dB.** $B \ge \frac{100 + 7.27}{6.02} = 17.8$, jadi 18 bit. Ruang kosong sebesar 12 dB itu memakan dua bit. ¦ **For 100 dB.** $B \ge \frac{100 + 7.27}{6.02} = 17.8$, so 18 bits. That headroom of 12 dB costs two bits.
}
# Derau yang sengaja ditambahkan ¦ Noise added on purpose
. Program di bawah mengukur SNR yang sungguhan untuk beberapa $B$ dan membandingkannya dengan rumus. Bagian akhirnya menunjukkan sesuatu yang aneh. Sebuah sinus yang lebih kecil dari setengah langkah selalu dibulatkan ke nol, jadi hilang sama sekali. Setelah derau ditambahkan, sinus itu **muncul lagi**. ¦ The program below measures real SNRs for several $B$ and compares them with the formula. Its end shows something strange. A sine smaller than half a step is always rounded to zero, so it vanishes completely. Once noise is added, the sine **reappears**.
$ kuantisasi.py
> kuantisasi
: Dither ¦ Dither :: Derau kecil yang sengaja ditambahkan pada sinyal sebelum dibulatkan. ¦ A small noise deliberately added to a signal before rounding.
{! Kalau dither $d$ yang seragam di $(-\frac\Delta2, \frac\Delta2)$ ditambahkan sebelum pembulatan, rata-rata keluarannya tepat $x$: $E[Q(x + d)] = x$. ¦ If dither $d$, uniform on $(-\frac\Delta2, \frac\Delta2)$, is added before rounding, the mean output is exactly $x$: $E[Q(x + d)] = x$.
. **Asumsi:** $d$ tidak bergantung pada $x$, dan tidak ada yang terpotong. Lambang $E[\cdot]$ berarti rata-rata atas semua kemungkinan $d$. ¦ **Assumptions:** $d$ does not depend on $x$, and nothing clips. The symbol $E[\cdot]$ means the average over all possible $d$.
. **Langkah 1: hanya ada dua kemungkinan.** Tulis $x = (m + f)\Delta$ dengan $m$ bilangan bulat dan $0 \le f < 1$. Maka $Q(x+d)$ hanya bisa $m\Delta$ atau $(m+1)\Delta$. ¦ **Step 1: there are only two outcomes.** Write $x = (m + f)\Delta$ with $m$ a whole number and $0 \le f < 1$. Then $Q(x+d)$ can only be $m\Delta$ or $(m+1)\Delta$.
. **Langkah 2: peluang dibulatkan ke atas.** Itu terjadi kalau $f\Delta + d \ge \frac\Delta2$, yaitu $d \ge (\frac12 - f)\Delta$. Peluangnya panjang selang dari $(\frac12-f)\Delta$ sampai $\frac\Delta2$ dibagi $\Delta$, yaitu tepat $f$. ¦ **Step 2: the probability of rounding up.** That happens if $f\Delta + d \ge \frac\Delta2$, that is, $d \ge (\frac12 - f)\Delta$. The probability is the length of the interval from $(\frac12-f)\Delta$ to $\frac\Delta2$ divided by $\Delta$, which is exactly $f$.
. **Langkah 3: rata-ratanya.** ¦ **Step 3: take the mean.**
= E[Q(x+d)] = (1-f)\,m\Delta + f\,(m+1)\Delta = (m+f)\Delta = x \qquad\blacksquare
. **Artinya.** Nilai di antara dua langkah dinyatakan lewat seberapa **sering** ADC memilih yang atas. Kalau dirata-rata, informasinya kembali. ¦ **What it means.** A value between two steps is expressed by how **often** the ADC picks the upper one. On averaging, the information returns.
. **Batas berlakunya:** rata-ratanya benar, tetapi **variansinya** $f(1-f)\Delta^2$ masih bergantung pada $x$, dan telinga mendengarnya sebagai derau yang naik turun. Dither segitiga, yaitu jumlah dua derau seragam seperti di program, membuat variansinya tetap juga. ¦ **Where it stops:** the mean is right, but the **variance** $f(1-f)\Delta^2$ still depends on $x$, and the ear hears that as noise that pulses. Triangular dither, the sum of two uniform noises as in the program, makes the variance constant too.
}
# Batas dari jam ¦ The limit set by the clock
. Kesalahan nilai bukan satu-satunya. ADC juga harus mengukur pada **saat** yang tepat, dan saat itu ditentukan oleh sebuah jam. ¦ An error in value is not the only one. An ADC must also measure at the right **moment**, and that moment is set by a clock.
: Jitter ¦ Jitter :: Kesalahan acak pada saat pengambilan sampel, dengan simpangan baku $\sigma_t$ detik. ¦ Random error in the sampling moment, with standard deviation $\sigma_t$ seconds.
{= Sebuah ADC 12 bit dipakai untuk sinus 10 MHz. Seberapa kecil jitternya harus dijaga supaya SNR tetap 74 dB? ¦ A 12-bit ADC digitises a 10 MHz sine. How small must its jitter be kept for the SNR to stay at 74 dB?
. **Dari waktu ke nilai.** Kesalahan waktu $\delta$ memberi kesalahan nilai sebesar kemiringan kali $\delta$, yaitu $x'(t)\,\delta$. Untuk $x = A\sin2\pi ft$ kemiringannya $2\pi fA\cos2\pi ft$, jadi daya galatnya $\frac{(2\pi fA)^2}{2}\sigma_t^2$. ¦ **From time to value.** A timing error $\delta$ gives a value error of slope times $\delta$, that is, $x'(t)\,\delta$. For $x = A\sin2\pi ft$ the slope is $2\pi fA\cos2\pi ft$, so the error power is $\frac{(2\pi fA)^2}{2}\sigma_t^2$.
. **SNR-nya.** Bandingkan dengan daya sinyal $\frac{A^2}{2}$: ¦ **The SNR.** Compare with the signal power $\frac{A^2}{2}$:
= \mathrm{SNR}_{\text{jitter}} = -20\log_{10}(2\pi f\sigma_t)
. **Masukkan angkanya.** Untuk 74 dB $\sigma_t = \frac{10^{-3.7}}{2\pi\cdot10^7} = 3.2$ ps. Cahaya hanya bergerak 1 mm dalam waktu itu. Banyaknya bit tidak muncul di rumus ini: pada frekuensi tinggi jamnya yang menentukan. ¦ **Insert the numbers.** For 74 dB $\sigma_t = \frac{10^{-3.7}}{2\pi\cdot10^7} = 3.2$ ps. Light travels only 1 mm in that time. The number of bits does not appear in this formula: at high frequency it is the clock that decides.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Arti ¦ Meaning |
| $\Delta = \frac{2X_m}{2^B}$ | Besar satu langkah ¦ The size of one step |
| $\sigma_e^2 = \frac{\Delta^2}{12}$ | Daya galat pembulatan ¦ The power of the rounding error |
| $6.02B + 1.76$ dB ¦ $6.02B + 1.76$ dB SNR | SNR sinus skala penuh ¦ For a full-scale sine |
| Dither ¦ With dither | Rata-ratanya menjadi tepat, dengan tambahan derau ¦ The mean becomes exact, at the price of extra noise |
| $-20\log_{10}(2\pi f\sigma_t)$ | SNR yang dibatasi jitter ¦ The SNR limited by jitter |
# Tantangan ¦ Challenges
{ **Bit dari kecepatan.** Berapa kali lebih cepat kita harus menyampel supaya ADC 12 bit setara dengan 16 bit, kalau setelahnya hanya ada low-pass digital? ¦ **Bits from speed.** How many times faster must we sample for a 12-bit ADC to equal 16 bits, if only a digital low-pass follows?
. **Langkah 1: ke mana deraunya pergi.** Daya galat total tetap $\frac{\Delta^2}{12}$, tetapi tersebar rata dari 0 sampai $\frac{f_s}{2}$. Pada laju $M$ kali lebih tinggi, low-pass digital membuang bagian $1 - \frac1M$. Jadi SNR-nya naik $10\log_{10}M$. ¦ **Step 1: where the noise goes.** The total error power stays $\frac{\Delta^2}{12}$, but it is spread evenly from 0 to $\frac{f_s}{2}$. At $M$ times the rate, a digital low-pass removes the fraction $1 - \frac1M$. So the SNR rises by $10\log_{10}M$.
. **Langkah 2: berapa $M$.** Satu bit sama dengan 6.02 dB, jadi perlu $M = 4$ untuk setiap bit. Empat bit perlu $4^4 = 256$ kali. ¦ **Step 2: how large is $M$.** One bit equals 6.02 dB, so $M = 4$ is needed for each bit. Four bits need $4^4 = 256$ times.
. **Artinya.** Cara ini sendirian terlalu mahal. ADC audio karena itu membentuk deraunya dulu, sehingga sebagian besar pindah ke frekuensi tinggi. Itu cara kerja [ADC sigma-delta](#/electronics/lessons/ms-sigma-delta). ¦ **What it means.** On its own this is too expensive. Audio ADCs therefore shape the noise first, so that most of it moves to high frequencies. That is how a [sigma-delta ADC](#/electronics/lessons/ms-sigma-delta) works.
}
{ **Pembulatan di dalam filter.** Filter $y[n] = ay[n-1] + x[n]$ membulatkan hasil kalinya di setiap langkah. Berapa bit yang hilang untuk $a = 0.99$? ¦ **Rounding inside a filter.** The filter $y[n] = ay[n-1] + x[n]$ rounds its product at every step. How many bits are lost for $a = 0.99$?
. **Langkah 1: jalan deraunya.** Pembulatan menambahkan derau $e[n]$ tepat di tempat masukannya masuk, jadi derau itu melewati filter yang sama. Dengan $h[n] = a^nu[n]$ dayanya menjadi $\sigma^2 = \frac{\Delta^2}{12}\sum h^2 = \frac{\Delta^2}{12}\cdot\frac{1}{1-a^2}$. ¦ **Step 1: the path of the noise.** Rounding adds noise $e[n]$ exactly where the input enters, so that noise passes through the same filter. With $h[n] = a^nu[n]$ its power becomes $\sigma^2 = \frac{\Delta^2}{12}\sum h^2 = \frac{\Delta^2}{12}\cdot\frac{1}{1-a^2}$.
. **Langkah 2: angkanya.** $\frac{1}{1-0.9801} = 50.3$, yaitu 17.0 dB atau **2.8 bit**. Makin dekat kutubnya ke lingkaran satuan, makin kuat filter itu memperkuat deraunya sendiri. ¦ **Step 2: the number.** $\frac{1}{1-0.9801} = 50.3$, that is, 17.0 dB or **2.8 bits**. The closer the pole is to the unit circle, the more the filter amplifies its own noise.
}
{ **Kapan rumusnya salah besar.** Sebuah sinus skala penuh dengan $f = f_s/4$ dan fase $45°$ dikuantisasi. Tunjukkan bahwa rumus SNR bisa meleset jauh tanpa batas. ¦ **When the formula is badly wrong.** A full-scale sine with $f = f_s/4$ and phase $45°$ is quantised. Show that the SNR formula can be off by an unlimited amount.
. **Langkah 1: lihat sampelnya.** Nilainya hanya $\pm\frac{X_m}{\sqrt2}$, jadi cuma ada dua. Galatnya selalu $\pm e_0$, dengan $e_0$ sebuah angka tetap. ¦ **Step 1: look at the samples.** Their values are only $\pm\frac{X_m}{\sqrt2}$, so there are just two. The error is always $\pm e_0$, with $e_0$ a fixed number.
. **Langkah 2: dua keadaan ekstrem.** Ubah amplitudonya sedikit, sehingga nilai itu jatuh tepat di kelipatan $\Delta$. Maka $e_0 = 0$ dan SNR-nya tak hingga. Kalau nilai itu jatuh di tengah dua langkah, $e_0 = \frac\Delta2$ dan daya galatnya $\frac{\Delta^2}{4}$, 4.8 dB lebih buruk dari ramalan. ¦ **Step 2: two extreme cases.** Change the amplitude slightly, so that the value lands exactly on a multiple of $\Delta$. Then $e_0 = 0$ and the SNR is infinite. If the value lands midway between two steps, $e_0 = \frac\Delta2$ and the error power is $\frac{\Delta^2}{4}$, 4.8 dB worse than predicted.
. **Artinya.** ADC karena itu diuji dengan frekuensi yang tidak punya faktor sekutu dengan $f_s$, supaya semua langkahnya dikunjungi. ¦ **What it means.** ADCs are therefore tested at frequencies that share no common factor with $f_s$, so that every step is visited.
}
? Berapa SNR ideal sebuah ADC 10 bit untuk sinus skala penuh? ¦ What is the ideal SNR of a 10-bit ADC for a full-scale sine?
+ 62 dB
- 60 dB
- 50 dB
- 100 dB
^ $6.02 \times 10 + 1.76 = 60.2 + 1.76$ dB.
? Amplitudo sebuah sinus diturunkan menjadi sepersepuluh skala penuh. Bagaimana SNR-nya berubah? ¦ The amplitude of a sine is reduced to a tenth of full scale. How does its SNR change?
+ Turun 20 dB ¦ It falls by 20 dB
- Turun 10 dB ¦ It falls by 10 dB
- Tidak berubah ¦ It does not change
- Turun 6 dB ¦ It falls by 6 dB
^ Derau kuantisasinya tetap sama besar, sedangkan daya sinyalnya turun 100 kali. ¦ The quantisation noise stays the same size, while the signal power falls 100 times.
? Apa yang dilakukan dither? ¦ What does dither do?
+ Menukar distorsi dengan derau yang tidak bergantung pada sinyal ¦ It trades distortion for noise that does not depend on the signal
- Menurunkan daya galat total ¦ It lowers the total error power
- Menambah banyaknya bit ADC ¦ It adds bits to the ADC
- Mencegah aliasing ¦ It prevents aliasing
^ Daya galatnya justru naik sedikit, tetapi galat itu tidak lagi mengikuti sinyalnya. ¦ The error power actually rises a little, but the error no longer follows the signal.
? Sebuah sinyal disampel 16 kali lebih cepat, lalu dilewatkan low-pass digital. Berapa bit yang didapat? ¦ A signal is sampled 16 times faster and then passed through a digital low-pass. How many bits are gained?
+ 2
- 4
- 16
- 1
^ $10\log_{10}16 = 12$ dB, dan setiap bit bernilai 6 dB. ¦ $10\log_{10}16 = 12$ dB, and each bit is worth 6 dB.
? Frekuensi masukan dinaikkan 10 kali. Bagaimana SNR yang dibatasi jitter berubah? ¦ The input frequency is raised 10 times. How does the jitter-limited SNR change?
+ Turun 20 dB ¦ It falls by 20 dB
- Tidak berubah ¦ It does not change
- Turun 10 dB ¦ It falls by 10 dB
- Naik 20 dB ¦ It rises by 20 dB
^ Kemiringan sebuah sinus sebanding dengan $f$, jadi kesalahan waktu yang sama memberi galat 10 kali lebih besar. ¦ The slope of a sine is proportional to $f$, so the same timing error gives a 10 times larger error.
? Sebuah ADC 8 bit punya rentang $\pm2$ V. Berapa besar satu langkahnya? ¦ An 8-bit ADC has a range of $\pm2$ V. How large is one step?
+ 15.6 mV
- 7.8 mV
- 31.3 mV
- 4 mV
^ $\Delta = \frac{4}{2^8} = \frac{4}{256}$ V.
`),

lesson('ubah-laju', 'dsp', 'Mengubah laju sampling ¦ Changing the sampling rate', 'Bab ini menjelaskan cara mengubah laju sebuah sinyal digital, misalnya dari 44.1 ke 48 kHz, tanpa kembali ke bentuk analog. ¦ This chapter explains how to change the rate of a digital signal, from 44.1 to 48 kHz for example, without going back to analogue form.', String.raw`
. CD menyimpan 44 100 sampel setiap detik, dan video memakai 48 000. Untuk memasang lagu dari CD di sebuah video, lajunya harus diubah. Kita bisa mengubahnya kembali menjadi tegangan lalu menyampel ulang, tetapi itu menambah derau. Semuanya bisa dilakukan langsung pada bilangannya. ¦ A CD stores 44 100 samples per second, and video uses 48 000. To put a song from a CD into a video, the rate must be changed. We could turn it back into a voltage and sample again, but that adds noise. Everything can be done directly on the numbers.
. Kita butuh dua operasi sederhana dan satu filter: ¦ We need two simple operations and one filter:
: Desimasi $M$ ¦ Decimation by $M$ :: Menyimpan satu dari setiap $M$ sampel dan membuang sisanya: $x_d[n] = x[Mn]$. ¦ Keeping one of every $M$ samples and throwing the rest away: $x_d[n] = x[Mn]$.
: Ekspansi $L$ ¦ Expansion by $L$ :: Menyisipkan $L-1$ nol di antara dua sampel: $x_e[n] = x[n/L]$ kalau $L$ membagi $n$, dan 0 kalau tidak. ¦ Inserting $L-1$ zeros between two samples: $x_e[n] = x[n/L]$ if $L$ divides $n$, and 0 otherwise.
. Keduanya linear, tetapi berubah terhadap waktu: kalau masukannya digeser satu sampel, keluarannya bukan sekadar bergeser. Karena itu keduanya tidak punya respons frekuensi. Spektrum keluarannya masih bisa dihitung, dan itulah yang akan kita lakukan. ¦ Both are linear, but time-varying: if the input is shifted by one sample, the output is not merely shifted. So neither has a frequency response. The spectrum of the output can still be computed, and that is what we shall do.
# Membuang sampel ¦ Throwing samples away
{! Spektrum setelah desimasi adalah rata-rata $M$ salinan yang direntangkan: $X_d(e^{j\omega}) = \frac1M\sum_{k=0}^{M-1}X\!\left(e^{j(\omega-2\pi k)/M}\right)$. ¦ The spectrum after decimation is the average of $M$ stretched copies: $X_d(e^{j\omega}) = \frac1M\sum_{k=0}^{M-1}X\!\left(e^{j(\omega-2\pi k)/M}\right)$.
. **Asumsi:** [DTFT](#/signals/lessons/fourier-diskrit) dari $x$ ada. ¦ **Assumption:** the [DTFT](#/signals/lessons/fourier-diskrit) of $x$ exists.
. **Langkah 1: sebuah saringan.** Jumlah $\frac1M\sum_{k=0}^{M-1}e^{j2\pi km/M}$ bernilai 1 kalau $M$ membagi $m$, karena semua sukunya 1. Kalau tidak, ia jumlah geometri yang nilainya 0. Jadi jumlah ini memilih sampel yang disimpan. ¦ **Step 1: a sieve.** The sum $\frac1M\sum_{k=0}^{M-1}e^{j2\pi km/M}$ equals 1 if $M$ divides $m$, because all its terms are 1. Otherwise it is a geometric sum with value 0. So this sum selects the samples that are kept.
. **Langkah 2: masukkan ke DTFT.** Dengan $m = Mn$: ¦ **Step 2: insert it into the DTFT.** With $m = Mn$:
= X_d(e^{j\omega}) = \sum_nx[Mn]e^{-j\omega n} = \sum_mx[m]\left(\frac1M\sum_{k=0}^{M-1}e^{j2\pi km/M}\right)e^{-j\omega m/M}
. **Langkah 3: tukar urutan jumlahnya.** ¦ **Step 3: swap the order of summation.**
= X_d(e^{j\omega}) = \frac1M\sum_{k=0}^{M-1}\sum_mx[m]\,e^{-jm(\omega-2\pi k)/M} \qquad\blacksquare
. **Artinya.** Sumbu frekuensinya merentang $M$ kali, karena sinyal yang sama kini diwakili lebih sedikit sampel. Salinan-salinannya menjaga supaya hasilnya tetap berperiode $2\pi$. ¦ **What it means.** The frequency axis is stretched $M$ times, because the same signal is now represented by fewer samples. The copies ensure that the result still has period $2\pi$.
. **Batas berlakunya:** salinannya tidak bertumpuk hanya kalau $X(e^{j\omega}) = 0$ untuk $\lvert\omega\rvert \ge \frac\pi M$. Kalau tidak, sinyalnya harus disaring **dulu**. Aliasing yang terjadi saat desimasi tidak bisa diperbaiki. ¦ **Where it stops:** the copies stay apart only if $X(e^{j\omega}) = 0$ for $\lvert\omega\rvert \ge \frac\pi M$. Otherwise the signal must be filtered **first**. Aliasing that occurs in decimation cannot be repaired.
}
& desimasi Sebuah spektrum segitiga sebelum dan sesudah desimasi. Selama $M$ kali lebar pitanya di bawah $\pi$, bentuknya hanya merentang. Setelah itu salinannya bertumpuk. ¦ A triangular spectrum before and after decimation. As long as $M$ times its bandwidth stays below $\pi$, the shape only stretches. Beyond that the copies overlap.
# Menyisipkan sampel ¦ Putting samples in
{! Ekspansi memampatkan spektrum, $X_e(e^{j\omega}) = X(e^{j\omega L})$, dan low-pass dengan penguatan $L$ dan batas $\frac\pi L$ mengubahnya menjadi interpolasi sinc yang tepat. ¦ Expansion compresses the spectrum, $X_e(e^{j\omega}) = X(e^{j\omega L})$, and a low-pass with gain $L$ and cut-off $\frac\pi L$ turns it into exact sinc interpolation.
. **Asumsi:** $x[n] = x_c(nT)$ diambil dari sinyal kontinu $x_c$ tanpa aliasing. ¦ **Assumption:** $x[n] = x_c(nT)$ was taken from a continuous signal $x_c$ without aliasing.
. **Langkah 1: spektrumnya.** Hanya sampel di $n = Lk$ yang bukan nol: ¦ **Step 1: the spectrum.** Only the samples at $n = Lk$ are nonzero:
= X_e(e^{j\omega}) = \sum_nx_e[n]e^{-j\omega n} = \sum_kx[k]\,e^{-j\omega Lk} = X(e^{j\omega L})
. **Langkah 2: buang bayangannya.** Antara $-\pi$ dan $\pi$ sekarang ada $L$ salinan. Yang asli ada di $\lvert\omega\rvert < \frac\pi L$, dan $L-1$ yang lain disebut **bayangan**. Low-pass membuangnya. ¦ **Step 2: remove the images.** Between $-\pi$ and $\pi$ there are now $L$ copies. The original lies in $\lvert\omega\rvert < \frac\pi L$, and the $L-1$ others are called **images**. The low-pass removes them.
. **Langkah 3: lihat hasilnya di waktu.** Respons impuls low-pass itu $L\cdot\frac{\sin(\pi n/L)}{\pi n} = \frac{\sin(\pi n/L)}{\pi n/L}$, jadi menurut [rumus rekonstruksi](#/signals/lessons/rekonstruksi) ¦ **Step 3: see the result in time.** The impulse response of that low-pass is $L\cdot\frac{\sin(\pi n/L)}{\pi n} = \frac{\sin(\pi n/L)}{\pi n/L}$, so by the [reconstruction formula](#/signals/lessons/rekonstruksi)
= x_i[n] = \sum_kx[k]\,\frac{\sin\left(\pi(n-kL)/L\right)}{\pi(n-kL)/L} = x_c\!\left(\frac{nT}{L}\right) \qquad\blacksquare
. **Artinya.** Keluarannya sama persis dengan sampel yang akan kita dapat kalau sinyal kontinunya dari awal disampel $L$ kali lebih cepat. ¦ **What it means.** The output is exactly the samples we would have got if the continuous signal had been sampled $L$ times faster from the start.
. **Batas berlakunya:** filter yang sungguhan punya pita transisi, jadi sedikit bayangan tersisa. Interpolasi dengan garis lurus juga termasuk kerangka ini. Filternya berbentuk segitiga, yang menekan bayangan hanya seperti $\mathrm{sinc}^2$. ¦ **Where it stops:** a real filter has a transition band, so a little of the images remains. Interpolation with straight lines fits this frame too. Its filter is a triangle, which suppresses images only like $\mathrm{sinc}^2$.
}
# Rasio pecahan ¦ Fractional ratios
. Untuk mengubah laju dengan faktor $\frac LM$ kita melakukan ekspansi $L$, menyaring sekali, lalu desimasi $M$. Sebenarnya ada dua low-pass yang berurutan: satu untuk membuang bayangan dan satu untuk mencegah aliasing. Yang lebih sempit sudah cukup, jadi $\omega_c = \min\left(\frac\pi L, \frac\pi M\right)$ dengan penguatan $L$. ¦ To change the rate by the factor $\frac LM$ we expand by $L$, filter once, then decimate by $M$. Strictly there are two low-passes in a row: one to remove images and one to prevent aliasing. The narrower one is enough, so $\omega_c = \min\left(\frac\pi L, \frac\pi M\right)$ with gain $L$.
. Ekspansinya harus **lebih dulu**. Kalau desimasi dilakukan dulu, bagian sinyal yang sebenarnya masih muat di laju akhir sudah terlanjur dibuang. ¦ The expansion must come **first**. If we decimated first, parts of the signal that would still fit in the final rate would already be gone.
{= Ubah 48 kHz menjadi 32 kHz. Berapa $L$ dan $M$, dan seperti apa filternya? Apa yang terjadi pada nada 18 kHz? ¦ Turn 48 kHz into 32 kHz. What are $L$ and $M$, and what is the filter? What happens to an 18 kHz tone?
. **Faktornya.** $\frac{32}{48} = \frac23$, jadi $L = 2$ dan $M = 3$, dengan laju antara 96 kHz. ¦ **The factors.** $\frac{32}{48} = \frac23$, so $L = 2$ and $M = 3$, with an intermediate rate of 96 kHz.
. **Filternya.** $\omega_c = \min(\frac\pi2, \frac\pi3) = \frac\pi3$. Di laju antara $\pi$ berarti 48 kHz, jadi batasnya 16 kHz. Penguatannya 2. ¦ **The filter.** $\omega_c = \min(\frac\pi2, \frac\pi3) = \frac\pi3$. At the intermediate rate $\pi$ means 48 kHz, so the cut-off is 16 kHz. The gain is 2.
. **Nada 18 kHz.** Nada itu di atas 16 kHz, jadi dibuang filternya. Tanpa filter ia akan terlipat ke $\lvert18 - 32\rvert = 14$ kHz dan terdengar sumbang. ¦ **The 18 kHz tone.** It lies above 16 kHz, so the filter removes it. Without the filter it would fold to $\lvert18 - 32\rvert = 14$ kHz and sound out of tune.
}
{= Ubah 44.1 kHz menjadi 48 kHz dengan pita lolos sampai 20 kHz dan redaman 80 dB. Berapa panjang filternya, dan berapa perkalian untuk setiap sampel keluaran? ¦ Turn 44.1 kHz into 48 kHz with a passband up to 20 kHz and 80 dB of attenuation. How long is the filter, and how many multiplications does each output sample take?
. **Faktornya.** $\frac{48}{44.1} = \frac{160}{147}$, jadi laju antaranya $44.1\times160 = 7056$ kHz. ¦ **The factors.** $\frac{48}{44.1} = \frac{160}{147}$, so the intermediate rate is $44.1\times160 = 7056$ kHz.
. **Panjang filternya.** Pita transisinya dari 20 sampai 22.05 kHz, jadi lebarnya $\Delta\omega = 2\pi\frac{2.05}{7056} = 0.001825$ radian. Rumus Kaiser dari [bab jendela](#/signals/lessons/fir-jendela) menghubungkan redaman $A$ dalam desibel dengan panjangnya: ¦ **The filter length.** The transition band runs from 20 to 22.05 kHz, so its width is $\Delta\omega = 2\pi\frac{2.05}{7056} = 0.001825$ radian. Kaiser’s formula from the [chapter on windows](#/signals/lessons/fir-jendela) links the attenuation $A$ in decibels to the length:
= M_{\text{FIR}} = \frac{A - 8}{2.285\,\Delta\omega} = \frac{72}{0.004171} \approx 17\,260
. **Hitungannya.** Itu terdengar tidak masuk akal. Tetapi hanya satu dari setiap 160 masukan filter yang bukan nol, jadi setiap keluaran hanya butuh $\frac{17260}{160} \approx 108$ perkalian. Dan sampel yang akan dibuang tidak perlu dihitung sama sekali. ¦ **The work.** That sounds absurd. But only one of every 160 filter inputs is nonzero, so each output needs just $\frac{17260}{160} \approx 108$ multiplications. And samples that will be thrown away need not be computed at all.
}
# Ringkasan ¦ Summary
| Operasi ¦ Operation | Akibat di spektrum ¦ Effect on the spectrum |
| Desimasi $M$ ¦ Decimation by $M$ | Merentang $M$ kali, salinannya bisa bertumpuk ¦ Stretches $M$ times, and copies may overlap |
| Low-pass $\frac\pi M$ sebelum desimasi ¦ Low-pass $\frac\pi M$ before decimation | Mencegah aliasing ¦ Prevents aliasing |
| Ekspansi $L$ ¦ Expansion by $L$ | Memampat $L$ kali dan memberi $L-1$ bayangan ¦ Compresses $L$ times and gives $L-1$ images |
| Low-pass $\frac\pi L$, penguatan $L$ ¦ Low-pass $\frac\pi L$ with gain $L$ | Membuang bayangan, jadi interpolasi ¦ Removes the images, which is interpolation |
| Rasio $\frac LM$ ¦ The ratio $\frac LM$ | Ekspansi, satu filter $\min(\frac\pi L,\frac\pi M)$, desimasi ¦ Expand, one filter $\min(\frac\pi L,\frac\pi M)$, decimate |
# Tantangan ¦ Challenges
{ **Menukar urutan.** Kapan ekspansi $L$ dan desimasi $M$ boleh ditukar urutannya? Buktikan jawabanmu. ¦ **Swapping the order.** When may expansion by $L$ and decimation by $M$ be swapped? Prove your answer.
. **Langkah 1: tulis keduanya.** Kalau ekspansi dulu, $v[n] = x_e[Mn]$, yaitu $x[Mn/L]$ kalau $L$ membagi $Mn$, dan 0 kalau tidak. Kalau desimasi dulu, $w[n] = x[Mn/L]$ kalau $L$ membagi $n$, dan 0 kalau tidak. ¦ **Step 1: write both.** Expanding first gives $v[n] = x_e[Mn]$, which is $x[Mn/L]$ if $L$ divides $Mn$, and 0 otherwise. Decimating first gives $w[n] = x[Mn/L]$ if $L$ divides $n$, and 0 otherwise.
. **Langkah 2: bandingkan syaratnya.** Keduanya sama kalau "$L$ membagi $Mn$" setara dengan "$L$ membagi $n$" untuk semua $n$. Itu benar kalau faktor sekutu terbesarnya $\gcd(L, M) = 1$. Kalau $g = \gcd(L,M) > 1$, ambil $n = L/g$: $L$ membagi $Mn$ tetapi tidak membagi $n$. Jadi syaratnya $L$ dan $M$ **relatif prima**. $\blacksquare$ ¦ **Step 2: compare the conditions.** They agree if "$L$ divides $Mn$" is equivalent to "$L$ divides $n$" for all $n$. That is true if the greatest common divisor $\gcd(L, M) = 1$. If $g = \gcd(L,M) > 1$, take $n = L/g$: $L$ divides $Mn$ but not $n$. So the condition is that $L$ and $M$ are **coprime**. $\blacksquare$
}
{ **Filter setengah pita.** Sebuah low-pass setengah pita memenuhi $H(e^{j\omega}) + H(e^{j(\pi-\omega)}) = 1$ dengan $h$ real dan genap. Buktikan bahwa hampir separuh koefisiennya nol. ¦ **The half-band filter.** A half-band low-pass satisfies $H(e^{j\omega}) + H(e^{j(\pi-\omega)}) = 1$ with $h$ real and even. Prove that nearly half its coefficients are zero.
. **Langkah 1: pindah ke waktu.** $H$ genap, jadi $H(e^{j(\pi-\omega)}) = H(e^{j(\omega-\pi)})$, dan itu transformasi dari $(-1)^nh[n]$. Syaratnya menjadi $h[n]\left(1 + (-1)^n\right) = \delta[n]$. ¦ **Step 1: move to time.** $H$ is even, so $H(e^{j(\pi-\omega)}) = H(e^{j(\omega-\pi)})$, which is the transform of $(-1)^nh[n]$. The condition becomes $h[n]\left(1 + (-1)^n\right) = \delta[n]$.
. **Langkah 2: lihat $n$ genap.** Di sana $2h[n] = \delta[n]$, jadi $h[0] = \tfrac12$ dan $h[\pm2] = h[\pm4] = \dots = 0$. $\blacksquare$ ¦ **Step 2: look at even $n$.** There $2h[n] = \delta[n]$, so $h[0] = \tfrac12$ and $h[\pm2] = h[\pm4] = \dots = 0$. $\blacksquare$
. **Artinya.** Mengubah laju dengan faktor 2 hampir separuh harganya. Karena itu $M = 2^k$ biasanya disusun dari $k$ tahap setengah pita. ¦ **What it means.** Changing the rate by a factor of 2 costs nearly half as much. That is why $M = 2^k$ is usually built from $k$ half-band stages.
}
{ **Tiga nada yang sama.** $x[n] = \cos(0.7\pi n)$ didesimasi 3 tanpa filter. Berapa frekuensi keluarannya? Lalu cari masukan lain yang memberi keluaran persis sama. ¦ **Three equal tones.** $x[n] = \cos(0.7\pi n)$ is decimated by 3 without a filter. What is the output frequency? Then find other inputs with exactly the same output.
. **Langkah 1: masukkan $3n$.** $x[3n] = \cos(2.1\pi n) = \cos(0.1\pi n)$, karena $2\pi n$ boleh dibuang. Nada yang tinggi menjadi nada yang sangat rendah. ¦ **Step 1: insert $3n$.** $x[3n] = \cos(2.1\pi n) = \cos(0.1\pi n)$, because $2\pi n$ may be dropped. A high tone becomes a very low one.
. **Langkah 2: cari yang lain.** Keluarannya sama kalau $3\omega = \pm0.1\pi + 2\pi k$. Di antara 0 dan $\pi$ itu memberi $\omega = \frac{0.1\pi}{3}$, $\frac{1.9\pi}{3} = 0.633\pi$ dan $0.7\pi$. Ada tiga frekuensi untuk $M = 3$, persis seperti tiga salinan di rumusnya. ¦ **Step 2: find the others.** The output is the same if $3\omega = \pm0.1\pi + 2\pi k$. Between 0 and $\pi$ that gives $\omega = \frac{0.1\pi}{3}$, $\frac{1.9\pi}{3} = 0.633\pi$ and $0.7\pi$. There are three frequencies for $M = 3$, just like the three copies in the formula.
}
? Sebuah sinyal terbatas pita di $\frac\pi5$. Berapa faktor desimasi terbesar yang tidak menimbulkan aliasing? ¦ A signal is band-limited to $\frac\pi5$. What is the largest decimation factor that causes no aliasing?
+ 5
- 10
- 2
- 4
^ Setelah merentang pitanya harus tetap muat: $M\cdot\frac\pi5 \le \pi$. ¦ After stretching the band must still fit: $M\cdot\frac\pi5 \le \pi$.
? Sebuah sinyal diekspansi dengan $L = 4$. Berapa bayangan antara $-\pi$ dan $\pi$ yang harus dibuang? ¦ A signal is expanded by $L = 4$. How many images between $-\pi$ and $\pi$ must be removed?
+ 3
- 4
- 1
- 8
^ Ada $L = 4$ salinan, dan salah satunya yang asli. ¦ There are $L = 4$ copies, and one of them is the original.
? Berapa $L/M$ untuk mengubah 32 kHz menjadi 48 kHz? ¦ What is $L/M$ for turning 32 kHz into 48 kHz?
+ $3/2$
- $2/3$
- $4/3$
- $3/4$
^ $\frac{48}{32} = \frac32$, jadi ekspansi 3 dan desimasi 2. ¦ $\frac{48}{32} = \frac32$, so expand by 3 and decimate by 2.
? Mengapa ekspansi dilakukan sebelum desimasi? ¦ Why does expansion come before decimation?
+ Supaya pita sinyalnya tidak dipotong lebih dari yang perlu ¦ So that the signal band is not cut more than necessary
- Supaya hitungannya lebih sedikit ¦ To need less computation
- Karena desimasi tidak linear ¦ Because decimation is not linear
- Urutannya bebas, di mana pun filternya ¦ The order is free, wherever the filter is
^ Kalau desimasi dulu, pitanya sudah dibatasi $\frac\pi M$, padahal laju akhirnya mungkin sanggup memuat lebih. ¦ Decimating first already limits the band to $\frac\pi M$, although the final rate might hold more.
? Mengapa filter interpolasi butuh penguatan $L$? ¦ Why does the interpolation filter need a gain of $L$?
+ Hanya satu dari setiap $L$ sampel yang bukan nol ¦ Only one of every $L$ samples is nonzero
- Filternya punya $L$ koefisien ¦ The filter has $L$ coefficients
- Spektrumnya menjadi $L$ kali lebih lebar ¦ The spectrum becomes $L$ times wider
- Supaya filternya stabil ¦ To make the filter stable
^ Menyisipkan nol menurunkan rata-rata sinyalnya $L$ kali, dan penguatan itu mengembalikannya. ¦ Inserting zeros lowers the mean of the signal $L$ times, and the gain restores it.
? Barisan $x[2n]$ dan $x[2n+1]$ keduanya diketahui. Apakah $x$ bisa dipulihkan? ¦ The sequences $x[2n]$ and $x[2n+1]$ are both known. Can $x$ be recovered?
+ Ya, dengan tepat, walaupun masing-masing mengalami aliasing ¦ Yes, exactly, even though each of them is aliased
- Tidak, karena keduanya mengalami aliasing ¦ No, because both are aliased
- Hanya kalau $x$ terbatas pita ¦ Only if $x$ is band-limited
- Hanya bagian genapnya ¦ Only its even part
^ Keduanya bersama memuat semua sampel, dan aliasing-nya saling menghapus. Ini dasar dari bank filter dan FFT. ¦ Together they contain all samples, and their aliasing cancels. This is the basis of filter banks and the FFT.
`),

lesson('tunda-grup', 'dsp', 'Fase dan tunda grup ¦ Phase and group delay', 'Bab ini menjelaskan apa yang dilakukan fase sebuah filter pada waktu tiba sinyal, dan mengapa dua filter dengan besar yang sama bisa terdengar berbeda. ¦ This chapter explains what the phase of a filter does to the arrival time of a signal, and why two filters with the same magnitude can sound different.', String.raw`
. Bayangkan sebuah orkes yang direkam dengan sempurna, tetapi semua suara rendahnya terlambat sepersepuluh detik. Kuat setiap nadanya benar, tetapi pukulan drumnya terdengar kabur. Kesalahan seperti itu tidak terlihat di $\lvert H\rvert$. Ia tersembunyi di fasenya. ¦ Imagine an orchestra recorded perfectly, except that all low sounds arrive a tenth of a second late. The strength of every note is right, but the drum beats sound smeared. An error like that cannot be seen in $\lvert H\rvert$. It hides in the phase.
. Besar $\lvert H\rvert$ mengatakan seberapa **kuat** setiap frekuensi keluar. Fase $\angle H$ mengatakan **kapan** ia keluar. Fase yang lurus, $\angle H = -\omega n_0$, menunda semua frekuensi sebanyak $n_0$ sampel, jadi bentuk sinyalnya tidak berubah. Untuk fase yang tidak lurus kita melihat kemiringannya di setiap frekuensi. ¦ The magnitude $\lvert H\rvert$ says how **strongly** each frequency comes out. The phase $\angle H$ says **when** it comes out. A straight phase, $\angle H = -\omega n_0$, delays all frequencies by $n_0$ samples, so the shape of the signal does not change. For a phase that is not straight we look at its slope at each frequency.
: Tunda grup $\tau(\omega)$ ¦ Group delay $\tau(\omega)$ :: $\tau(\omega) = -\frac{d}{d\omega}\angle H(e^{j\omega})$, dalam sampel. ¦ $\tau(\omega) = -\frac{d}{d\omega}\angle H(e^{j\omega})$, in samples.
: Paket ¦ Packet :: Sinyal $s[n]\cos\omega_0n$, yaitu ayunan **pembawa** berfrekuensi $\omega_0$ yang kuatnya diatur sebuah **selubung** $s[n]$ yang berubah lambat. ¦ A signal $s[n]\cos\omega_0n$, that is, a **carrier** oscillation of frequency $\omega_0$ whose strength follows a slowly changing **envelope** $s[n]$.
{! Paket $x[n] = s[n]\cos\omega_0n$ dengan selubung $s$ yang lambat keluar sebagai $\lvert H(e^{j\omega_0})\rvert\,s[n - \tau(\omega_0)]\cos(\omega_0n + \phi_0)$: selubungnya tertunda sebesar tunda grup. ¦ A packet $x[n] = s[n]\cos\omega_0n$ with a slow envelope $s$ comes out as $\lvert H(e^{j\omega_0})\rvert\,s[n - \tau(\omega_0)]\cos(\omega_0n + \phi_0)$: its envelope is delayed by the group delay.
. **Asumsi:** $h$ real, dan spektrum $s$ begitu sempit sehingga di sekitar $\omega_0$ besarnya $\lvert H\rvert$ konstan dan fasenya lurus. Sudut $\phi_0$ adalah fase $H$ di $\omega_0$. ¦ **Assumptions:** $h$ is real, and the spectrum of $s$ is so narrow that around $\omega_0$ the magnitude $\lvert H\rvert$ is constant and the phase is straight. The angle $\phi_0$ is the phase of $H$ at $\omega_0$.
. **Langkah 1: garis singgung fasenya.** Di dekat $\omega_0$ berlaku $\angle H \approx \phi_0 - \tau(\omega - \omega_0)$. ¦ **Step 1: the tangent to the phase.** Near $\omega_0$ we have $\angle H \approx \phi_0 - \tau(\omega - \omega_0)$.
. **Langkah 2: separuh dari paketnya.** Tulis kosinusnya sebagai dua eksponensial. Bagian $\tfrac12s[n]e^{j\omega_0n}$ punya spektrum $\tfrac12S(e^{j(\omega-\omega_0)})$, jadi keluarannya ¦ **Step 2: one half of the packet.** Write the cosine as two exponentials. The part $\tfrac12s[n]e^{j\omega_0n}$ has the spectrum $\tfrac12S(e^{j(\omega-\omega_0)})$, so its output is
= \tfrac12\lvert H\rvert\,e^{j\phi_0}\,S(e^{j(\omega-\omega_0)})\,e^{-j\tau(\omega-\omega_0)} \;\longleftrightarrow\; \tfrac12\lvert H\rvert\,e^{j\phi_0}\,s[n-\tau]\,e^{j\omega_0n}
. Faktor $e^{-j\tau\nu}$ dengan $\nu = \omega - \omega_0$ menunda $s$ sebanyak $\tau$. ¦ The factor $e^{-j\tau\nu}$ with $\nu = \omega - \omega_0$ delays $s$ by $\tau$.
. **Langkah 3: tambahkan konjugatnya.** Separuh yang lain adalah konjugat dari yang ini, karena $h$ real. Jumlahnya memberi kosinus. $\blacksquare$ ¦ **Step 3: add the conjugate.** The other half is the conjugate of this one, because $h$ is real. Their sum gives the cosine. $\blacksquare$
. **Artinya.** Tunda grup adalah waktu tiba sebuah paket. Konstanta di dalam fase hanya memutar pembawanya. ¦ **What it means.** The group delay is the arrival time of a packet. A constant in the phase merely rotates the carrier.
. **Batas berlakunya:** untuk sinyal dengan pita yang lebar $\tau$ berbeda di setiap frekuensi, dan bentuknya **menyebar**. $\tau$ bahkan bisa negatif di frekuensi yang diredam kuat. Itu tidak melanggar kausalitas. Paketnya dibentuk ulang, bukan dikirim lebih awal. ¦ **Where it stops:** for a signal with a wide band $\tau$ differs from one frequency to another, and the shape **spreads**. $\tau$ can even be negative at strongly attenuated frequencies. That does not violate causality. The packet is reshaped, not sent earlier.
}
# All-pass: hanya menggeser waktu ¦ All-pass: shifting time only
: Filter all-pass ¦ All-pass filter :: Filter dengan $\lvert H(e^{j\omega})\rvert = 1$ di semua frekuensi. Bentuk orde satunya $\frac{z^{-1}-a^*}{1-az^{-1}}$. ¦ A filter with $\lvert H(e^{j\omega})\rvert = 1$ at all frequencies. Its first-order form is $\frac{z^{-1}-a^*}{1-az^{-1}}$.
. Bahwa besarnya 1 sudah dibuktikan di [bab transformasi Z](#/signals/lessons/transformasi-z). Tetapi fasenya sama sekali tidak datar, dan sekarang kita bisa menghitung tundanya. ¦ That its magnitude is 1 was proved in the [chapter on the Z-transform](#/signals/lessons/transformasi-z). But its phase is anything but flat, and now we can compute its delay.
{! All-pass yang stabil selalu punya tunda grup positif: untuk $a = re^{j\theta}$, $\tau(\omega) = \frac{1-r^2}{\lvert1-re^{j\theta}e^{-j\omega}\rvert^2} > 0$. ¦ A stable all-pass always has a positive group delay: for $a = re^{j\theta}$, $\tau(\omega) = \frac{1-r^2}{\lvert1-re^{j\theta}e^{-j\omega}\rvert^2} > 0$.
. **Asumsi:** orde satu dengan $r < 1$. Orde yang lebih tinggi adalah hasil kali dari yang orde satu, dan tundanya menjumlah. ¦ **Assumption:** first order with $r < 1$. Higher orders are products of first-order ones, and their delays add.
. **Langkah 1: fasenya.** Tulis $D = 1 - re^{-ju}$ dengan $u = \omega - \theta$. Di lingkaran satuan pembilangnya $e^{-j\omega}\overline{D}$, dan penyebutnya $D$. Jadi $\angle H = -\omega - 2\angle D$. ¦ **Step 1: the phase.** Write $D = 1 - re^{-ju}$ with $u = \omega - \theta$. On the unit circle the numerator is $e^{-j\omega}\overline{D}$, and the denominator $D$. So $\angle H = -\omega - 2\angle D$.
. **Langkah 2: turunan sudut $D$.** Sudut sebuah bilangan adalah bagian imajiner dari logaritmanya: ¦ **Step 2: the derivative of the angle of $D$.** The angle of a number is the imaginary part of its logarithm:
= \frac{d\angle D}{d\omega} = \mathrm{Im}\left\{\frac{D'}{D}\right\} = \mathrm{Im}\left\{\frac{jre^{-ju}}{1-re^{-ju}}\right\} = \frac{r\cos u - r^2}{\lvert D\rvert^2}
. **Langkah 3: gabungkan.** ¦ **Step 3: combine.**
= \tau = 1 + 2\,\frac{r\cos u - r^2}{1-2r\cos u+r^2} = \frac{1-r^2}{1-2r\cos u+r^2} > 0 \qquad\blacksquare
. **Artinya.** Tundanya paling besar di frekuensi kutubnya, dan makin besar kalau kutub itu makin dekat ke lingkaran satuan. ¦ **What it means.** The delay is largest at the frequency of the pole, and grows as that pole gets closer to the unit circle.
. **Batas berlakunya:** menambahkan all-pass hanya bisa **menambah** tunda, tidak pernah menguranginya. Jadi di antara semua filter kausal dan stabil dengan $\lvert H\rvert$ yang sama, yang berfase minimum punya tunda yang paling kecil. ¦ **Where it stops:** adding an all-pass can only **add** delay, never reduce it. So among all causal, stable filters with the same $\lvert H\rvert$, the minimum-phase one has the smallest delay.
}
& tunda-grup Tunda grup sebuah all-pass orde dua dengan kutub $re^{\pm j\pi/4}$. Luas di bawah kurvanya dari 0 sampai $\pi$ selalu $2\pi$, jadi makin tinggi puncaknya, makin sempit. ¦ The group delay of a second-order all-pass with poles $re^{\pm j\pi/4}$. The area under the curve from 0 to $\pi$ is always $2\pi$, so the taller the peak, the narrower it is.
# Energi yang datang paling cepat ¦ Energy that arrives soonest
. Ingat dari bab transformasi Z bahwa filter **fase minimum** punya semua nol dan kutubnya di dalam lingkaran satuan. Nama itu punya arti yang nyata di waktu: energinya datang secepat mungkin. ¦ Recall from the chapter on the Z-transform that a **minimum-phase** filter has all its zeros and poles inside the unit circle. The name has a real meaning in time: its energy arrives as early as possible.
{! Di antara semua filter kausal dan stabil dengan $\lvert H\rvert$ yang sama, yang berfase minimum mengumpulkan energi paling cepat: $\sum_{m=0}^{n}\lvert h_{min}[m]\rvert^2 \ge \sum_{m=0}^{n}\lvert h[m]\rvert^2$ untuk setiap $n$. ¦ Among all causal, stable filters with the same $\lvert H\rvert$, the minimum-phase one gathers energy fastest: $\sum_{m=0}^{n}\lvert h_{min}[m]\rvert^2 \ge \sum_{m=0}^{n}\lvert h[m]\rvert^2$ for every $n$.
. **Asumsi:** $H$ rasional. Cukup kita bandingkan dua filter yang hanya berbeda pada satu nol. Untuk nol yang lain langkahnya diulang. ¦ **Assumption:** $H$ is rational. It is enough to compare two filters that differ in only one zero. For the other zeros the step is repeated.
. **Langkah 1: tulis keduanya.** $H = Q(z)(z^{-1} - a^*)$ punya nol di luar, dan $H_{min} = Q(z)(1 - az^{-1})$ punya nol di dalam, dengan $\lvert a\rvert < 1$. Di waktu: $h[m] = q[m-1] - a^*q[m]$ dan $h_{min}[m] = q[m] - aq[m-1]$. ¦ **Step 1: write both.** $H = Q(z)(z^{-1} - a^*)$ has its zero outside, and $H_{min} = Q(z)(1 - az^{-1})$ has it inside, with $\lvert a\rvert < 1$. In time: $h[m] = q[m-1] - a^*q[m]$ and $h_{min}[m] = q[m] - aq[m-1]$.
. **Langkah 2: kurangkan kuadratnya.** Suku silang keduanya sama, $-2\mathrm{Re}\{a\,q[m-1]\overline{q[m]}\}$, jadi saling menghapus: ¦ **Step 2: subtract the squares.** Their cross terms are equal, $-2\mathrm{Re}\{a\,q[m-1]\overline{q[m]}\}$, so they cancel:
= \lvert h_{min}[m]\rvert^2 - \lvert h[m]\rvert^2 = (1-\lvert a\rvert^2)\left(\lvert q[m]\rvert^2 - \lvert q[m-1]\rvert^2\right)
. **Langkah 3: jumlahkan dari 0 sampai $n$.** Suku yang berurutan saling menghapus, dan $q[-1] = 0$. Yang tersisa $(1-\lvert a\rvert^2)\lvert q[n]\rvert^2 \ge 0$. $\blacksquare$ ¦ **Step 3: sum from 0 to $n$.** Consecutive terms cancel, and $q[-1] = 0$. What remains is $(1-\lvert a\rvert^2)\lvert q[n]\rvert^2 \ge 0$. $\blacksquare$
. **Artinya.** Respons impuls fase minimum menumpuk di awal. ¦ **What it means.** A minimum-phase impulse response piles up at the start.
. **Batas berlakunya:** energi **total** keduanya sama, menurut rumus Parseval. Yang berbeda hanya kapan energi itu datang. ¦ **Where it stops:** the **total** energies are equal, by Parseval’s formula. Only the time at which the energy arrives differs.
}
{= Sebuah kanal punya $H(z) = (1 - 2z^{-1})(1 + \tfrac12z^{-1})$. Uraikan menjadi fase minimum kali all-pass, lalu rancang ekualiser terbaik yang kausal dan stabil. ¦ A channel has $H(z) = (1 - 2z^{-1})(1 + \tfrac12z^{-1})$. Split it into minimum phase times all-pass, then design the best causal, stable equaliser.
. **Pindahkan nol yang di luar.** Nol di $z = 2$ ada di luar, dan cerminnya $\tfrac12$: $1 - 2z^{-1} = -2(z^{-1} - \tfrac12) = 2(1-\tfrac12z^{-1})\cdot\left[-\frac{z^{-1}-\frac12}{1-\frac12z^{-1}}\right]$. Kurung sikunya all-pass. ¦ **Move the outside zero.** The zero at $z = 2$ is outside, and its mirror is $\tfrac12$: $1 - 2z^{-1} = -2(z^{-1} - \tfrac12) = 2(1-\tfrac12z^{-1})\cdot\left[-\frac{z^{-1}-\frac12}{1-\frac12z^{-1}}\right]$. The square bracket is all-pass.
. **Balikkan bagian fase minimumnya.** ¦ **Invert the minimum-phase part.**
= H_{min} = 2(1-\tfrac12z^{-1})(1+\tfrac12z^{-1}) = 2 - \tfrac12z^{-2}, \qquad G = \frac{1}{H_{min}} = \frac{\frac12}{1-\frac14z^{-2}}
. **Periksa energinya.** $h = \{1, -\tfrac32, -1\}$ punya jumlah kuadrat $4.25$, dan $h_{min} = \{2, 0, -\tfrac12\}$ juga $4.25$ ✓. ¦ **Check the energy.** $h = \{1, -\tfrac32, -1\}$ has the sum of squares $4.25$, and $h_{min} = \{2, 0, -\tfrac12\}$ also $4.25$ ✓.
. **Yang tersisa.** Setelah ekualiser besarnya datar, dan yang tinggal hanya all-pass-nya. Tundanya $\frac{1-0.25}{(1-0.5)^2} = 3$ sampel di frekuensi nol dan $\frac13$ sampel di $\pi$. ¦ **What remains.** After the equaliser the magnitude is flat, and only the all-pass is left. Its delay is $\frac{1-0.25}{(1-0.5)^2} = 3$ samples at zero frequency and $\frac13$ sample at $\pi$.
}
{= Sebuah rekaman sudah lengkap di disk. Buat filter IIR yang sama sekali tidak merusak fase. ¦ A recording is already complete on disk. Build an IIR filter that does no damage to the phase at all.
. **Caranya.** Saring maju dengan $H$, balik urutan sampelnya, saring lagi dengan $H$, lalu balik lagi. Untuk sinyal real, membalik waktu mengonjugasi spektrumnya. ¦ **The method.** Filter forwards with $H$, reverse the order of the samples, filter with $H$ again, then reverse again. For a real signal, reversing time conjugates the spectrum.
= Y = \overline{H\,\overline{(HX)}} = \overline{H}\,H\,X = \lvert H\rvert^2X
. **Hasilnya.** $\lvert H\rvert^2$ real dan positif, jadi fasenya tepat nol. Harganya ada dua. Redamannya menjadi dua kali dalam dB, jadi titik $-3$ dB menjadi $-6$ dB. Dan filternya tidak kausal. Inilah yang dilakukan fungsi bernama ‹filtfilt›. ¦ **The result.** $\lvert H\rvert^2$ is real and positive, so the phase is exactly zero. The price is twofold. The attenuation doubles in dB, so the $-3$ dB point becomes $-6$ dB. And the filter is not causal. This is what the function called ‹filtfilt› does.
}
# Ringkasan ¦ Summary
| Istilah atau hasil ¦ Term or result | Arti ¦ Meaning |
| $\tau = -\frac{d\angle H}{d\omega}$ | Tunda grup, waktu tiba sebuah paket ¦ Group delay, the arrival time of a packet |
| Fase lurus ¦ Linear phase | Semua frekuensi tertunda sama, bentuknya utuh ¦ All frequencies delayed equally, shape intact |
| All-pass ¦ All-pass filter | Hanya mengubah fase, dan $\tau > 0$ ¦ Changes only the phase, and $\tau > 0$ |
| Fase minimum ¦ Minimum phase | Tundanya paling kecil dan energinya paling awal ¦ The smallest delay and the earliest energy |
| Maju lalu mundur ¦ Forwards then backwards | $\lvert H\rvert^2$ dengan fase nol, tidak kausal ¦ $\lvert H\rvert^2$ with zero phase, not causal |
# Tantangan ¦ Challenges
{ **Tunda yang tidak bisa hilang.** Buktikan bahwa luas di bawah tunda grup sebuah all-pass orde $N$, dari 0 sampai $2\pi$, adalah $2\pi N$. ¦ **Delay that cannot vanish.** Prove that the area under the group delay of an $N$th-order all-pass, from 0 to $2\pi$, is $2\pi N$.
. **Langkah 1: satu faktor.** Dengan menjumlahkan dua deret geometri didapat $\frac{1-r^2}{1-2r\cos u+r^2} = \sum_{k=-\infty}^{\infty}r^{\lvert k\rvert}e^{jku}$. Integral satu periode hanya menyisakan suku $k = 0$, yaitu $2\pi$. ¦ **Step 1: one factor.** Adding two geometric series gives $\frac{1-r^2}{1-2r\cos u+r^2} = \sum_{k=-\infty}^{\infty}r^{\lvert k\rvert}e^{jku}$. Integrating over one period leaves only the term $k = 0$, which is $2\pi$.
. **Langkah 2: $N$ faktor.** Tundanya menjumlah, jadi luasnya $2\pi N$. $\blacksquare$ ¦ **Step 2: $N$ factors.** Their delays add, so the area is $2\pi N$. $\blacksquare$
. **Artinya.** Fase total sebuah all-pass selalu turun $2\pi N$. Tunda bisa dipindahkan dari satu frekuensi ke frekuensi lain, tetapi tidak bisa dihapus. ¦ **What it means.** The total phase of an all-pass always falls by $2\pi N$. Delay can be moved from one frequency to another, but not removed.
}
{ **Menebak filter dari besarnya.** Hanya $\lvert H\rvert^2$ yang diketahui. Filternya FIR real dengan nol di $\tfrac12$, $-\tfrac13$ dan $0.8e^{\pm j\pi/3}$. Ada berapa $h$ real dan kausal yang cocok, dengan panjang yang sama, tanpa tunda tambahan, dan dengan tanda diabaikan? ¦ **Guessing a filter from its magnitude.** Only $\lvert H\rvert^2$ is known. The filter is a real FIR with zeros at $\tfrac12$, $-\tfrac13$ and $0.8e^{\pm j\pi/3}$. How many real, causal $h$ fit, with the same length, no extra delay, and the sign ignored?
. **Langkah 1: apa yang boleh diubah.** Setiap nol $z_0$ boleh dicerminkan ke $1/z_0^*$ tanpa mengubah $\lvert H\rvert$. Supaya $h$ tetap real, pasangan konjugat harus dicerminkan bersama. ¦ **Step 1: what may be changed.** Each zero $z_0$ may be mirrored to $1/z_0^*$ without changing $\lvert H\rvert$. For $h$ to stay real, a conjugate pair must be mirrored together.
. **Langkah 2: hitung pilihannya.** Ada tiga pilihan yang masing-masing ya atau tidak, jadi $2^3 = 8$ filter. ¦ **Step 2: count the choices.** There are three yes-or-no choices, so $2^3 = 8$ filters.
. **Artinya.** Hanya satu yang berfase minimum, dengan semua nol di dalam. Satu lagi berfase maksimum, yaitu versi pertama yang dibalik waktunya. ¦ **What it means.** Only one is minimum phase, with all zeros inside. One other is maximum phase, which is the first one reversed in time.
}
{ **Tidak bisa dua-duanya.** Tunjukkan bahwa filter FIR dengan fase lurus, yang punya lebih dari satu koefisien dan tidak punya nol di lingkaran satuan, tidak pernah berfase minimum. ¦ **Not both at once.** Show that a linear-phase FIR filter with more than one coefficient and no zeros on the unit circle is never minimum phase.
. **Langkah 1: pakai simetrinya.** Fase lurus berarti $h[n] = \pm h[M-n]$, jadi $H(z) = \pm z^{-M}H(1/z)$. Kalau $z_0$ sebuah nol, $1/z_0$ juga nol. Salah satunya ada di luar lingkaran satuan. $\blacksquare$ ¦ **Step 1: use the symmetry.** Linear phase means $h[n] = \pm h[M-n]$, so $H(z) = \pm z^{-M}H(1/z)$. If $z_0$ is a zero, $1/z_0$ is one too. One of them lies outside the unit circle. $\blacksquare$
. **Artinya.** Fase lurus dibayar dengan tunda sebesar $\frac M2$ sampel. Untuk monitor panggung, yang langsung didengar pemusiknya, orang sering memilih fase minimum. ¦ **What it means.** Linear phase is paid for with a delay of $\frac M2$ samples. For stage monitors, which the musicians hear live, people often choose minimum phase.
}
? Respons impuls $h$ simetris dengan 31 koefisien. Berapa tunda grupnya? ¦ An impulse response $h$ is symmetric with 31 coefficients. What is its group delay?
+ 15 sampel ¦ 15 samples
- 31 sampel ¦ 31 samples
- 30 sampel ¦ 30 samples
- Bergantung pada frekuensinya ¦ It depends on the frequency
^ Respons yang simetris punya fase lurus dengan tunda $\frac{M}{2}$, dan di sini $M = 30$. ¦ A symmetric response has linear phase with delay $\frac{M}{2}$, and here $M = 30$.
? Apa yang diubah oleh filter all-pass? ¦ What does an all-pass filter change?
+ Hanya fasenya ¦ Only the phase
- Hanya besarnya ¦ Only the magnitude
- Energi totalnya ¦ The total energy
- Tidak ada yang berubah ¦ Nothing changes
^ $\lvert H\rvert = 1$, jadi menurut Parseval energinya juga tetap. ¦ $\lvert H\rvert = 1$, so by Parseval the energy stays the same too.
? Filter mana yang berfase minimum? ¦ Which filter is minimum phase?
+ $1 + 0.5z^{-1}$
- $0.5 + z^{-1}$
- $1 - 3z^{-1}$
- $1 + 2.5z^{-1} + z^{-2}$
^ Nolnya di $-0.5$, di dalam lingkaran satuan. Filter yang terakhir punya nol di $-0.5$ dan $-2$. ¦ Its zero is at $-0.5$, inside the unit circle. The last filter has zeros at $-0.5$ and $-2$.
? Berapa tunda grup di frekuensi nol dari all-pass orde satu dengan $a = 0.8$? ¦ What is the group delay at zero frequency of a first-order all-pass with $a = 0.8$?
+ 9
- 5
- 1
- 0.11
^ $\frac{1-0.64}{(1-0.8)^2} = \frac{0.36}{0.04} = 9$ sampel. ¦ $\frac{1-0.64}{(1-0.8)^2} = \frac{0.36}{0.04} = 9$ samples.
? Fase sebuah filter adalah $\angle H = -3\omega + 0.4$. Berapa tunda grupnya? ¦ The phase of a filter is $\angle H = -3\omega + 0.4$. What is its group delay?
+ 3
- $3 - 0.4/\omega$
- 0.4
- $-3$
^ Konstanta 0.4 hilang saat diturunkan. Ia tidak menggeser selubung, hanya memutar pembawanya. ¦ The constant 0.4 vanishes on differentiation. It does not move the envelope, it only rotates the carrier.
? Sebuah sinyal disaring maju lalu mundur dengan Butterworth orde 3. Apa filter totalnya? ¦ A signal is filtered forwards then backwards with a third-order Butterworth. What is the total filter?
+ $\lvert H\rvert^2$ dengan fase nol ¦ $\lvert H\rvert^2$ with zero phase
- Sebuah Butterworth orde 6 ¦ A sixth-order Butterworth
- $\lvert H\rvert$ dengan fase nol ¦ $\lvert H\rvert$ with zero phase
- Sebuah all-pass ¦ An all-pass
^ Ini bukan Butterworth orde 6, karena di $\omega_c$ nilainya $-6$ dB dan bukan $-3$ dB. ¦ This is not a sixth-order Butterworth, because at $\omega_c$ it gives $-6$ dB and not $-3$ dB.
`),

lesson('struktur-filter', 'dsp', 'Struktur filter ¦ Filter structures', 'Bab ini menjelaskan mengapa dua susunan dengan fungsi sistem yang sama bisa berperilaku sangat berbeda begitu bilangannya dibulatkan. ¦ This chapter explains why two arrangements with the same system function can behave very differently once their numbers are rounded.', String.raw`
. Secara matematika $(a+b)c$ dan $ac+bc$ sama. Di dalam chip keduanya berbeda: yang pertama butuh satu pengali dan yang kedua dua, dan pembulatannya terjadi di tempat yang lain. Hal yang sama berlaku untuk filter. ¦ In mathematics $(a+b)c$ and $ac+bc$ are equal. Inside a chip they differ: the first needs one multiplier and the second two, and rounding happens in different places. The same holds for filters.
. Fungsi sistem $H(z)$ hanya mengatakan apa yang keluar kalau semua bilangan tepat. Di komputer dan chip, koefisien dan hasil kalinya dibulatkan. Susunan yang secara matematika setara lalu menjadi sangat berbeda. ¦ The system function $H(z)$ only says what comes out if all numbers are exact. In computers and chips, the coefficients and products are rounded. Arrangements that are mathematically equivalent then become very different.
: Diagram alir ¦ Flow graph :: Gambar sebuah filter dari tiga bahan: penunda $z^{-1}$, pengali dengan sebuah koefisien, dan penjumlah. ¦ A picture of a filter made of three ingredients: delays $z^{-1}$, multipliers by a coefficient, and adders.
: Bentuk langsung I ¦ Direct form I :: [Persamaan beda](#/signals/lessons/persamaan-lti)-nya dibaca begitu saja: masukan lama dan keluaran lama masing-masing disimpan di penunda sendiri. ¦ The [difference equation](#/signals/lessons/persamaan-lti) read literally: old inputs and old outputs are each stored in their own delays.
: Bentuk langsung II ¦ Direct form II :: Bagian kutub dikerjakan dulu, lalu bagian nolnya, sehingga keduanya bisa memakai penunda yang sama. ¦ The pole part is done first and then the zero part, so that both can share the same delays.
: Kaskade ¦ Cascade :: $H$ difaktorkan menjadi bagian-bagian orde dua yang dirangkai berurutan. ¦ $H$ is factored into second-order sections connected one after another.
: Paralel ¦ Parallel :: $H$ dipecah menjadi pecahan parsial, dan keluaran bagian-bagiannya dijumlahkan. ¦ $H$ is split into partial fractions, and the outputs of the parts are added.
. Tabel ini membandingkan semuanya untuk filter orde $N$, dan untuk FIR dengan $M+1$ koefisien. "Kepekaan" berarti seberapa banyak respons berubah kalau koefisiennya dibulatkan. ¦ This table compares them all for a filter of order $N$, and for an FIR with $M+1$ coefficients. "Sensitivity" means how much the response changes when the coefficients are rounded.
| Susunan ¦ Structure | Penunda ¦ Delays | Perkalian ¦ Multiplications | Kepekaan ¦ Sensitivity |
| Langsung I ¦ Direct I | $2N$ | $2N + 1$ | Buruk ¦ Poor |
| Langsung II ¦ Direct II | $N$ | $2N + 1$ | Buruk ¦ Poor |
| Kaskade orde dua ¦ Second-order cascade | $N$ | $\approx 2.5N$ | Baik ¦ Good |
| Paralel ¦ Parallel form | $N$ | $2N + 1$ | Kutub baik, nol buruk ¦ Poles good, zeros poor |
| FIR simetris ¦ Symmetric FIR | $M$ | $\frac M2 + 1$ | Baik, fasenya tetap lurus ¦ Good, the phase stays linear |
# Transposisi ¦ Transposition
. Ada cara yang murah untuk mendapat susunan baru dari susunan lama. ¦ There is a cheap way to get a new arrangement from an old one.
{! Balik semua panah di diagram alir, tukar masukan dengan keluaran, dan ubah setiap percabangan menjadi penjumlah: $H(z)$ tidak berubah. ¦ Reverse every arrow in a flow graph, swap input and output, and turn each branch point into an adder: $H(z)$ does not change.
. **Asumsi:** satu masukan dan satu keluaran, dan setiap lingkaran di diagram memuat sebuah penunda. ¦ **Assumptions:** one input and one output, and every loop in the graph contains a delay.
. **Langkah 1: tulis diagramnya dengan matriks.** Kumpulkan keluaran semua penunda dalam satu vektor $\mathbf s[n]$, yang disebut **keadaan**. Diagram mana pun menjadi ¦ **Step 1: write the graph with matrices.** Collect the outputs of all delays in one vector $\mathbf s[n]$, called the **state**. Any graph becomes
= \mathbf s[n+1] = A\,\mathbf s[n] + \mathbf b\,x[n], \qquad y[n] = \mathbf c^T\mathbf s[n] + d\,x[n]
. Bilangan $A_{ij}$ adalah penguatan dari keadaan $j$ ke $i$, $\mathbf b$ dari masukan ke keadaan, $\mathbf c$ dari keadaan ke keluaran, dan $d$ langsung dari masukan ke keluaran. Transformasi Z memberi ¦ The number $A_{ij}$ is the gain from state $j$ to $i$, $\mathbf b$ from the input to the states, $\mathbf c$ from the states to the output, and $d$ straight from input to output. The Z-transform gives
= H(z) = \mathbf c^T(zI - A)^{-1}\mathbf b + d
. **Langkah 2: balik panahnya.** "Dari keadaan $j$ ke $i$" menjadi "dari $i$ ke $j$", jadi $A$ menjadi $A^T$, dan $\mathbf b$ bertukar tempat dengan $\mathbf c$. ¦ **Step 2: reverse the arrows.** "From state $j$ to $i$" becomes "from $i$ to $j$", so $A$ becomes $A^T$, and $\mathbf b$ trades places with $\mathbf c$.
. **Langkah 3: sebuah bilangan sama dengan transposnya.** ¦ **Step 3: a single number equals its own transpose.**
= \mathbf c^T(zI-A)^{-1}\mathbf b = \left(\mathbf c^T(zI-A)^{-1}\mathbf b\right)^T = \mathbf b^T(zI-A^T)^{-1}\mathbf c \qquad\blacksquare
. **Artinya.** Setiap susunan punya kembaran yang jawabannya sama. ¦ **What it means.** Every arrangement has a twin with the same answer.
. **Batas berlakunya:** derau pembulatan dan nilai puncak di dalamnya **berubah**, karena yang dulu penjumlah kini titik cabang. Justru itulah alasan bentuk transpos dipakai. FIR transpos misalnya hanya punya satu pengali dan satu penjumlah di antara dua register, jadi bisa bekerja cepat di FPGA. ¦ **Where it stops:** the rounding noise and the internal peaks **do** change, because what was an adder is now a branch point. That is precisely why transposed forms are used. A transposed FIR, for example, has only one multiplier and one adder between two registers, so it can run fast in an FPGA.
}
# Kutub yang gelisah ¦ Restless poles
. Mengapa kepekaan bentuk langsung begitu buruk? Karena koefisiennya bukan kutubnya. Kutubnya adalah akar polinom, dan akar yang berdekatan sangat peka. ¦ Why is the sensitivity of the direct form so poor? Because its coefficients are not its poles. The poles are the roots of a polynomial, and roots that lie close together are very sensitive.
{! Kalau koefisien $a_k$ dari $D(z) = z^N + \sum_{k=1}^{N}a_kz^{N-k} = \prod(z-p_i)$ berubah sedikit, kutubnya bergeser $\frac{\partial p_i}{\partial a_k} = -\frac{p_i^{N-k}}{\prod_{j\ne i}(p_i-p_j)}$. ¦ If the coefficient $a_k$ of $D(z) = z^N + \sum_{k=1}^{N}a_kz^{N-k} = \prod(z-p_i)$ changes slightly, the pole moves by $\frac{\partial p_i}{\partial a_k} = -\frac{p_i^{N-k}}{\prod_{j\ne i}(p_i-p_j)}$.
. **Asumsi:** kutub $p_i$ tidak kembar dengan kutub lain, dan perubahannya kecil. ¦ **Assumptions:** the pole $p_i$ does not coincide with another pole, and the change is small.
. **Langkah 1: turunkan persamaan akarnya.** $D(p_i) = 0$ berlaku untuk nilai $a_k$ berapa pun. Turunkan terhadap $a_k$, dengan ingat bahwa $p_i$ ikut berubah: $D'(p_i)\frac{\partial p_i}{\partial a_k} + p_i^{N-k} = 0$. ¦ **Step 1: differentiate the root equation.** $D(p_i) = 0$ holds for any value of $a_k$. Differentiate with respect to $a_k$, remembering that $p_i$ changes too: $D'(p_i)\frac{\partial p_i}{\partial a_k} + p_i^{N-k} = 0$.
. **Langkah 2: hitung $D'(p_i)$.** Dari bentuk hasil kali didapat $D'(p_i) = \prod_{j\ne i}(p_i-p_j)$. $\blacksquare$ ¦ **Step 2: compute $D'(p_i)$.** The product form gives $D'(p_i) = \prod_{j\ne i}(p_i-p_j)$. $\blacksquare$
. **Artinya.** Penyebutnya adalah hasil kali jarak ke kutub-kutub **lain**. Filter dengan pita sempit punya kutub yang berdesakan di dekat $z = 1$, jadi pergeserannya besar, dan makin besar dengan ordenya. ¦ **What it means.** The denominator is the product of the distances to the **other** poles. A narrow-band filter has poles crowded near $z = 1$, so the shift is large, and it grows with the order.
. **Batas berlakunya:** di kaskade setiap bagian hanya punya dua kutub yang saling konjugat. Kutub bagian lain tidak ikut dalam rumusnya. Itulah sebabnya kaskade jauh lebih baik. ¦ **Where it stops:** in a cascade each section has only its own conjugate pair. The poles of other sections do not enter the formula. That is why a cascade is far better.
}
{= Dua kutub real di $0.98$ dan $0.97$ dipasang dalam bentuk langsung, dengan koefisien yang punya 9 bit di belakang koma. Apa yang terjadi? ¦ Two real poles at $0.98$ and $0.97$ are built in direct form, with coefficients that have 9 fractional bits. What happens?
. **Koefisien yang tepat.** $D(z) = z^2 - 1.95z + 0.9506$, dan $D(1) = 0.0006$. Penguatan di frekuensi nol $\frac{1}{0.0006} = 1667$. Satu langkah koefisien $2^{-9} = 0.00195$, jadi galat pembulatannya sampai $0.00098$, lebih besar dari $D(1)$ sendiri. ¦ **Exact coefficients.** $D(z) = z^2 - 1.95z + 0.9506$, and $D(1) = 0.0006$. The gain at zero frequency is $\frac{1}{0.0006} = 1667$. One coefficient step is $2^{-9} = 0.00195$, so the rounding error is up to $0.00098$, larger than $D(1)$ itself.
. **Setelah dibulatkan.** $1.95\cdot512 = 998.4 \to 998$ dan $0.9506\cdot512 = 486.7 \to 487$. Maka $D(1) = \frac{512 - 998 + 487}{512} = \frac{1}{512}$. Filternya masih stabil, tetapi kutubnya menjadi $\frac{998 \pm \sqrt{998^2 - 4\cdot512\cdot487}}{1024} = 0.975 \pm j0.036$. Dua kutub real berubah menjadi pasangan kompleks. ¦ **After rounding.** $1.95\cdot512 = 998.4 \to 998$ and $0.9506\cdot512 = 486.7 \to 487$. Then $D(1) = \frac{512 - 998 + 487}{512} = \frac{1}{512}$. The filter is still stable, but its poles become $\frac{998 \pm \sqrt{998^2 - 4\cdot512\cdot487}}{1024} = 0.975 \pm j0.036$. Two real poles have turned into a complex pair.
. **Bandingkan dengan kaskade.** Penguatan bentuk langsung sekarang 512, meleset 69%. Di kaskade $0.98 \to \frac{502}{512}$ dan $0.97 \to \frac{497}{512}$, jadi penguatannya $\frac{512}{10}\cdot\frac{512}{15} = 1748$. Dengan banyaknya bit yang sama galatnya hanya 5%. ¦ **Compare with a cascade.** The gain of the direct form is now 512, off by 69%. In a cascade $0.98 \to \frac{502}{512}$ and $0.97 \to \frac{497}{512}$, so the gain is $\frac{512}{10}\cdot\frac{512}{15} = 1748$. With the same number of bits the error is only 5%.
}
& koefisien-bulat Sebuah Butterworth orde 4 dengan $\omega_c = 0.1\pi$ dan koefisien yang dibulatkan. Bentuk langsung menyimpang jauh lebih dulu daripada kaskade. ¦ A fourth-order Butterworth with $\omega_c = 0.1\pi$ and rounded coefficients. The direct form goes astray long before the cascade does.
# Siklus batas ¦ Limit cycles
. Pembulatan hasil kali di setiap langkah juga bisa membuat filter yang stabil tidak pernah diam. ¦ Rounding the products at every step can also keep a stable filter from ever coming to rest.
: Siklus batas ¦ Limit cycle :: Keluaran yang tetap bernilai bukan nol, atau terus berayun, padahal masukannya sudah nol. Penyebabnya pembulatan. ¦ An output that stays nonzero, or keeps oscillating, although the input is already zero. The cause is rounding.
{= Sebuah filter menghitung $y[n] = \mathrm{round}(0.9\,y[n-1])$ dalam bilangan bulat, mulai dari 10, tanpa masukan. Ke mana keluarannya pergi? ¦ A filter computes $y[n] = \mathrm{round}(0.9\,y[n-1])$ in whole numbers, starting at 10, with no input. Where does the output go?
. **Ikuti nilainya.** $10 \to 9$. Lalu $8.1 \to 8$, $7.2 \to 7$, $6.3 \to 6$, $5.4 \to 5$, dan $4.5 \to 5$ karena setengah dibulatkan ke atas. Sesudah itu nilainya 5 selamanya. ¦ **Follow the values.** $10 \to 9$. Then $8.1 \to 8$, $7.2 \to 7$, $6.3 \to 6$, $5.4 \to 5$, and $4.5 \to 5$ because halves round up. After that the value is 5 for ever.
. **Aturan umumnya.** Nilai $y$ macet kalau penurunannya tidak lebih dari setengah langkah: $\lvert y\rvert - a\lvert y\rvert \le \tfrac12$, yaitu $\lvert y\rvert \le \frac{0.5}{1-a}$. Untuk $a = 0.9$ batasnya 5 ✓, dan untuk $a = 0.99$ sudah 50 langkah. ¦ **The general rule.** A value $y$ gets stuck if its decrease is no more than half a step: $\lvert y\rvert - a\lvert y\rvert \le \tfrac12$, that is, $\lvert y\rvert \le \frac{0.5}{1-a}$. For $a = 0.9$ the limit is 5 ✓, and for $a = 0.99$ already 50 steps.
. **Kalau $a < 0$.** Nilai yang macet itu berganti tanda di setiap sampel, dan terdengar sebagai nada di $\frac{f_s}{2}$. ¦ **If $a < 0$.** The stuck value changes sign at every sample, and is heard as a tone at $\frac{f_s}{2}$.
}
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Jawaban ¦ Answer |
| Susunan mana untuk IIR orde tinggi? ¦ Which structure for a high-order IIR? | Kaskade bagian orde dua ¦ A cascade of second-order sections |
| Apa yang dilakukan transposisi? ¦ What does transposition do? | $H(z)$ tetap, derau dan jalur terpanjang berubah ¦ $H(z)$ stays, noise and longest path change |
| Kapan kutub paling peka? ¦ When are poles most sensitive? | Kalau berdekatan dengan kutub lain ¦ When they lie close to other poles |
| Kapan keluaran macet? ¦ When does the output get stuck? | Kalau $\lvert y\rvert \le \frac{0.5}{1-a}$ langkah ¦ When $\lvert y\rvert \le \frac{0.5}{1-a}$ steps |
| Apakah FIR bisa punya siklus batas? ¦ Can an FIR have limit cycles? | Tidak, karena tidak ada umpan balik ¦ No, because it has no feedback |
# Tantangan ¦ Challenges
{ **Bentuk terkopel.** Bentuk ini memakai matriks keadaan $\begin{pmatrix}\sigma & -\nu\\\nu & \sigma\end{pmatrix}$ untuk kutub $\sigma \pm j\nu$. Tunjukkan bahwa setelah pembulatan kutub yang mungkin tersebar rata, sedangkan di bentuk langsung tidak. ¦ **The coupled form.** This form uses the state matrix $\begin{pmatrix}\sigma & -\nu\\\nu & \sigma\end{pmatrix}$ for poles $\sigma \pm j\nu$. Show that after rounding its possible poles are spread evenly, while those of the direct form are not.
. **Langkah 1: bentuk terkopel.** Nilai eigen matriks itu $\sigma \pm j\nu$, dan yang dibulatkan adalah $\sigma$ dan $\nu$ sendiri. Kutub yang mungkin membentuk kisi persegi dengan jarak $\Delta$ di mana-mana. ¦ **Step 1: the coupled form.** The eigenvalues of that matrix are $\sigma \pm j\nu$, and it is $\sigma$ and $\nu$ themselves that are rounded. The possible poles form a square grid with spacing $\Delta$ everywhere.
. **Langkah 2: bentuk langsung.** Yang disimpan adalah $2r\cos\theta$ dan $r^2$. Kutubnya ada di perpotongan garis tegak dengan lingkaran berjari-jari $r = \sqrt{k\Delta}$. Jarak tegak antara dua titik kira-kira $\frac{\Delta}{2r\sin\theta}$, yang menjadi sangat besar untuk $\theta \to 0$. ¦ **Step 2: the direct form.** What is stored is $2r\cos\theta$ and $r^2$. The poles lie where vertical lines meet circles of radius $r = \sqrt{k\Delta}$. The vertical distance between two points is about $\frac{\Delta}{2r\sin\theta}$, which becomes very large as $\theta \to 0$.
. **Artinya.** Di bentuk langsung hampir tidak ada kutub yang tersedia di dekat $z = \pm1$, tepat di tempat filter frekuensi rendah membutuhkannya. Harga bentuk terkopel adalah empat perkalian, bukan dua. ¦ **What it means.** In direct form hardly any poles are available near $z = \pm1$, exactly where low-frequency filters need them. The price of the coupled form is four multiplications instead of two.
}
{ **Menyusun kaskade.** Kaskade orde 6 punya 3 pasang kutub dan 3 pasang nol. Ada berapa susunan, dan aturan praktis apa yang dipakai untuk memilih? ¦ **Arranging a cascade.** A sixth-order cascade has 3 pole pairs and 3 zero pairs. How many arrangements are there, and what rule of thumb is used to choose?
. **Langkah 1: hitung.** Memasangkan nol dengan kutub bisa dengan $3! = 6$ cara. Mengurutkan bagiannya juga $6$ cara. Totalnya $36$, semuanya dengan $H(z)$ yang sama. ¦ **Step 1: count.** Pairing zeros with poles can be done in $3! = 6$ ways. Ordering the sections also in $6$ ways. In total $36$, all with the same $H(z)$.
. **Langkah 2: pasangkan.** Ambil kutub yang paling dekat ke lingkaran satuan dan pasangkan dengan nol yang **terdekat**, supaya puncaknya langsung diredam. Ulangi untuk sisanya. ¦ **Step 2: pair them.** Take the pole closest to the unit circle and pair it with the **nearest** zero, so that its peak is tamed at once. Repeat for the rest.
. **Langkah 3: urutkan.** Bagian yang paling tajam ditaruh terakhir kalau yang dikhawatirkan luapan, atau pertama kalau yang penting derau yang kecil. ¦ **Step 3: order them.** The sharpest section goes last if overflow is the worry, or first if low noise is what matters.
}
{ **Luapan yang berayun.** Dalam komplemen dua, bilangan yang melewati $+1$ terbungkus ke $-1$. Buktikan bahwa untuk $y[n] = a_1y[n-1] + a_2y[n-2]$ ayunan karena luapan tidak mungkin terjadi kalau $\lvert a_1\rvert + \lvert a_2\rvert < 1$. ¦ **Overflow that oscillates.** In two’s complement, a number that passes $+1$ wraps around to $-1$. Prove that for $y[n] = a_1y[n-1] + a_2y[n-2]$ overflow oscillation cannot occur if $\lvert a_1\rvert + \lvert a_2\rvert < 1$.
. **Langkah 1: batasi jumlahnya.** Misalkan dua nilai terakhir ada di antara $-1$ dan $1$. Maka $\lvert a_1y[n-1] + a_2y[n-2]\rvert \le \lvert a_1\rvert + \lvert a_2\rvert < 1$. Jumlahnya tidak pernah meluap, jadi filternya tetap linear dan meluruh. $\blacksquare$ ¦ **Step 1: bound the sum.** Suppose the last two values lie between $-1$ and $1$. Then $\lvert a_1y[n-1] + a_2y[n-2]\rvert \le \lvert a_1\rvert + \lvert a_2\rvert < 1$. The sum never overflows, so the filter stays linear and decays. $\blacksquare$
. **Artinya.** Syarat ini ketat, karena kebanyakan filter yang berguna punya $\lvert a_1\rvert > 1$. Perangkat keras DSP karena itu memakai **saturasi**, yaitu berhenti di $\pm1$. Cara itu mencegah ayunan ini untuk semua filter orde dua yang stabil. ¦ **What it means.** This condition is strict, because most useful filters have $\lvert a_1\rvert > 1$. DSP hardware therefore uses **saturation**, which means stopping at $\pm1$. That prevents this oscillation for every stable second-order filter.
}
? Berapa perkalian per sampel yang dibutuhkan FIR simetris dengan 65 koefisien? ¦ How many multiplications per sample does a symmetric FIR with 65 coefficients need?
+ 33
- 65
- 64
- 32
^ Jumlahkan dulu setiap pasangan sampel yang koefisiennya sama. Ada 32 pasang dan satu koefisien di tengah. ¦ First add each pair of samples that share a coefficient. There are 32 pairs and one coefficient in the middle.
? Mengapa filter IIR orde tinggi dibuat dari bagian orde dua? ¦ Why are high-order IIR filters built from second-order sections?
+ Pergeseran kutub akibat pembulatan jauh lebih kecil ¦ Rounding shifts the poles far less
- Perkaliannya jauh lebih sedikit ¦ It needs far fewer multiplications
- Fungsi sistemnya menjadi lebih baik ¦ The system function becomes better
- Supaya fasenya lurus ¦ To make the phase linear
^ Perkaliannya bahkan sedikit lebih banyak, dan $H(z)$ yang ideal tetap sama. ¦ It even needs slightly more multiplications, and the ideal $H(z)$ is the same.
? Di nilai terbesar berapa $\mathrm{round}(0.95\,y)$ macet? ¦ What is the largest value at which $\mathrm{round}(0.95\,y)$ gets stuck?
+ 10
- 5
- 20
- 1
^ $\frac{0.5}{1-a} = \frac{0.5}{0.05} = 10$.
? Apa yang **tidak** berubah oleh transposisi? ¦ What does transposition **not** change?
+ Fungsi sistem $H(z)$ ¦ The system function $H(z)$
- Derau pembulatan ¦ The rounding noise
- Nilai puncak di dalam ¦ The internal peak values
- Jalur kombinasional terpanjang ¦ The longest combinational path
^ Hanya hubungan dari masukan ke keluaran yang dijamin sama. ¦ Only the relation from input to output is guaranteed to stay the same.
? Berapa penunda yang dibutuhkan bentuk langsung II orde 8? ¦ How many delays does an eighth-order direct form II need?
+ 8
- 16
- 4
- 9
^ Itu jumlah paling kecil yang mungkin untuk orde 8. ¦ That is the smallest number possible for order 8.
? Bisakah sebuah filter FIR punya siklus batas? ¦ Can an FIR filter have limit cycles?
+ Tidak, karena tidak ada umpan balik ¦ No, because there is no feedback
- Ya, selalu ¦ Yes, always
- Hanya kalau panjangnya genap ¦ Only if its length is even
- Hanya di aritmetika titik tetap ¦ Only in fixed-point arithmetic
^ Setelah masukannya berhenti, keluarannya nol dalam $M$ sampel. ¦ Once the input stops, the output is zero within $M$ samples.
`),


lesson('desain-iir', 'dsp', 'Desain IIR ¦ IIR design', 'Bab ini membandingkan filter Butterworth dan Chebyshev, dan menunjukkan cara merancang band-pass digital dari sebuah spesifikasi. ¦ This chapter compares the Butterworth and Chebyshev filters, and shows how to design a digital band-pass from a specification.', String.raw`
. Jalan dari spesifikasi ke filter IIR sudah kita lalui di [bab Butterworth](#/signals/lessons/butterworth). Ada tiga langkah: lengkungkan tepi pitanya (prewarping), rancang filter analog $H(s)$, lalu ganti $s = \frac{1-z^{-1}}{1+z^{-1}}$. ¦ We walked the road from a specification to an IIR filter in the [chapter on Butterworth](#/signals/lessons/butterworth). There are three steps: prewarp the band edges, design an analogue filter $H(s)$, then substitute $s = \frac{1-z^{-1}}{1+z^{-1}}$.
. Yang bisa diperbaiki adalah langkah kedua. Butterworth menghabiskan semua ketelitiannya di satu titik, $\Omega = 0$, dan di tepi pita galatnya sudah besar. Kalau kita membolehkan riak kecil di **seluruh** pita lolos, galatnya terbagi rata dan ordenya bisa turun. ¦ What can be improved is the second step. Butterworth spends all its precision at a single point, $\Omega = 0$, and at the band edge its error is already large. If we allow a small ripple over the **whole** passband, the error is spread evenly and the order can drop.
: Pita lolos dan pita henti ¦ Passband and stopband :: Pita lolos adalah frekuensi yang harus diteruskan, sampai $\Omega_p$. Pita henti adalah frekuensi yang harus ditekan, mulai $\Omega_s$. Di antaranya ada pita transisi. ¦ The passband is the range of frequencies that must be passed, up to $\Omega_p$. The stopband is the range that must be suppressed, from $\Omega_s$. Between them lies the transition band.
: Riak ¦ Ripple :: Naik turunnya $\lvert H\rvert$ di dalam sebuah pita. ¦ The variation of $\lvert H\rvert$ up and down inside a band.
# Chebyshev ¦ Chebyshev
: Polinom Chebyshev $T_N$ ¦ Chebyshev polynomial $T_N$ :: Polinom berderajat $N$ dengan $T_N(x) = \cos(N\arccos x)$. Untuk $x > 1$ rumus yang sama menjadi $\cosh(N\,\mathrm{arccosh}\,x)$. ¦ The polynomial of degree $N$ with $T_N(x) = \cos(N\arccos x)$. For $x > 1$ the same formula becomes $\cosh(N\,\mathrm{arccosh}\,x)$.
. Bahwa ini polinom terlihat dari rumus jumlah kosinus, yang memberi $T_{N+1} = 2xT_N - T_{N-1}$. Mulai dari $T_0 = 1$ dan $T_1 = x$ didapat $T_2 = 2x^2 - 1$ dan $T_3 = 4x^3 - 3x$. Untuk $\lvert x\rvert \le 1$ nilainya berayun di antara $-1$ dan $1$. Di luar itu ia tumbuh sangat cepat. ¦ That this is a polynomial follows from the cosine addition formula, which gives $T_{N+1} = 2xT_N - T_{N-1}$. Starting from $T_0 = 1$ and $T_1 = x$ we get $T_2 = 2x^2 - 1$ and $T_3 = 4x^3 - 3x$. For $\lvert x\rvert \le 1$ its value swings between $-1$ and $1$. Outside that it grows very fast.
: Filter Chebyshev ¦ Chebyshev filter :: Filter dengan $\lvert H(j\Omega)\rvert^2 = \frac{1}{1 + \varepsilon^2T_N^2(\Omega/\Omega_p)}$. Bilangan $\varepsilon$ mengatur besar riaknya: di pita lolos $\lvert H\rvert^2$ berada di antara $\frac{1}{1+\varepsilon^2}$ dan 1. ¦ A filter with $\lvert H(j\Omega)\rvert^2 = \frac{1}{1 + \varepsilon^2T_N^2(\Omega/\Omega_p)}$. The number $\varepsilon$ sets the ripple: in the passband $\lvert H\rvert^2$ lies between $\frac{1}{1+\varepsilon^2}$ and 1.
{! Di antara semua polinom $P$ berderajat $\le N$ dengan $\lvert P(x)\rvert \le 1$ di $[-1, 1]$, $T_N$ paling besar di setiap $x_0 > 1$. Jadi Chebyshev memberi redaman terbesar untuk orde dan riak yang sama, di antara filter tanpa nol berhingga. ¦ Among all polynomials $P$ of degree $\le N$ with $\lvert P(x)\rvert \le 1$ on $[-1, 1]$, $T_N$ is the largest at every $x_0 > 1$. So Chebyshev gives the most attenuation for a given order and ripple, among filters without finite zeros.
. **Asumsi:** $\lvert H\rvert^2 = \frac{1}{1+\varepsilon^2P^2(\Omega/\Omega_p)}$, dengan $\lvert P\rvert \le 1$ di pita lolos. ¦ **Assumption:** $\lvert H\rvert^2 = \frac{1}{1+\varepsilon^2P^2(\Omega/\Omega_p)}$, with $\lvert P\rvert \le 1$ in the passband.
. **Langkah 1: andaikan ada yang lebih baik.** Misalkan $P(x_0) > T_N(x_0)$ untuk suatu $P$. Buat selisih $R(x) = T_N(x) - cP(x)$ dengan $c = \frac{T_N(x_0)}{P(x_0)} < 1$. Dengan pilihan ini $R(x_0) = 0$. ¦ **Step 1: suppose something is better.** Let $P(x_0) > T_N(x_0)$ for some $P$. Form the difference $R(x) = T_N(x) - cP(x)$ with $c = \frac{T_N(x_0)}{P(x_0)} < 1$. With this choice $R(x_0) = 0$.
. **Langkah 2: hitung akarnya.** Di $N+1$ titik $x_k = \cos\frac{k\pi}{N}$ nilai $T_N$ adalah $+1$ dan $-1$ bergantian, sedangkan $\lvert cP\rvert < 1$. Jadi $R$ bertanda sama dengan $T_N$ di sana dan berganti tanda $N$ kali. Itu memberi $N$ akar di antara $-1$ dan 1. Bersama $x_0$ jumlahnya $N+1$. ¦ **Step 2: count the roots.** At the $N+1$ points $x_k = \cos\frac{k\pi}{N}$ the value of $T_N$ is $+1$ and $-1$ in turn, while $\lvert cP\rvert < 1$. So $R$ has the sign of $T_N$ there and changes sign $N$ times. That gives $N$ roots between $-1$ and 1. Together with $x_0$ there are $N+1$.
. **Langkah 3: kontradiksi.** Polinom berderajat paling banyak $N$ dengan $N+1$ akar pasti nol di mana-mana, jadi $T_N = cP$. Tetapi $\lvert T_N(1)\rvert = 1$, sedangkan $\lvert cP(1)\rvert < 1$. Jadi $P$ seperti itu tidak ada. $\blacksquare$ ¦ **Step 3: contradiction.** A polynomial of degree at most $N$ with $N+1$ roots is zero everywhere, so $T_N = cP$. But $\lvert T_N(1)\rvert = 1$, while $\lvert cP(1)\rvert < 1$. So no such $P$ exists. $\blacksquare$
. **Artinya.** Filter terbaik dikenali dari riaknya yang sama tinggi di seluruh pita. ¦ **What it means.** The best filter is recognised by a ripple that is equally high across the band.
. **Batas berlakunya:** kalau nol yang berhingga dibolehkan, filter **eliptik** atau filter Cauer lebih baik lagi. Riaknya rata di kedua pita, dan ordenya paling kecil dari semuanya. Harganya fase yang makin melengkung di tepi pita. ¦ **Where it stops:** if finite zeros are allowed, the **elliptic** or Cauer filter is better still. Its ripple is even in both bands, and its order is the lowest of all. The price is a phase that bends more at the band edge.
}
& chebyshev Orde $N$ dengan riak 1 dB: filter Chebyshev dibandingkan dengan Butterworth yang redamannya sama di tepi pita lolos. ¦ Order $N$ with 1 dB of ripple: a Chebyshev filter compared with a Butterworth that has the same loss at the passband edge.
{= Pakai spesifikasi digital dari bab Butterworth: redaman paling besar 1 dB sampai $0.2\pi$, dan paling sedikit 15 dB mulai $0.3\pi$. Berapa orde Chebyshev-nya? ¦ Use the digital specification from the Butterworth chapter: attenuation at most 1 dB up to $0.2\pi$, and at least 15 dB from $0.3\pi$. What Chebyshev order is needed?
. **Riaknya.** Redaman 1 dB di tepi pita lolos, tempat $T_N(1) = 1$, memberi $\varepsilon^2 = 10^{0.1} - 1 = 0.2589$. ¦ **The ripple.** An attenuation of 1 dB at the passband edge, where $T_N(1) = 1$, gives $\varepsilon^2 = 10^{0.1} - 1 = 0.2589$.
. **Tepi pita henti.** Perlu $\varepsilon^2T_N^2(x) \ge 10^{1.5} - 1 = 30.62$ di $x = \frac{\tan0.15\pi}{\tan0.1\pi} = 1.568$. Pakai bentuk $\cosh$ dan selesaikan untuk $N$: ¦ **The stopband edge.** We need $\varepsilon^2T_N^2(x) \ge 10^{1.5} - 1 = 30.62$ at $x = \frac{\tan0.15\pi}{\tan0.1\pi} = 1.568$. Use the $\cosh$ form and solve for $N$:
= N \ge \frac{\mathrm{arccosh}\sqrt{30.62/0.2589}}{\mathrm{arccosh}\,1.568} = \frac{3.078}{1.021} = 3.014 \quad\Rightarrow\quad N = 4
. **Bandingkan.** Butterworth butuh orde 6. Sayang sekali 3.014 harus dibulatkan ke 4. Kalau pemesannya mau menerima riak 1.03 dB, orde 3 sudah cukup, jadi selalu tanyakan dulu. ¦ **Compare.** Butterworth needed order 6. It is a pity that 3.014 must be rounded up to 4. If the customer accepts a ripple of 1.03 dB, order 3 is enough, so always ask first.
}
# Letak kutubnya ¦ Where the poles are
{! Kutub filter Chebyshev ada di sebuah elips: $s_k = \Omega_p\left(-\sinh v\,\sin\theta_k + j\cosh v\,\cos\theta_k\right)$ dengan $\theta_k = \frac{(2k-1)\pi}{2N}$ dan $v = \frac1N\mathrm{arcsinh}\frac1\varepsilon$. ¦ The poles of a Chebyshev filter lie on an ellipse: $s_k = \Omega_p\left(-\sinh v\,\sin\theta_k + j\cosh v\,\cos\theta_k\right)$ with $\theta_k = \frac{(2k-1)\pi}{2N}$ and $v = \frac1N\mathrm{arcsinh}\frac1\varepsilon$.
. **Asumsi:** kita ambil $\Omega_p = 1$ dan mengalikan kembali dengan skalanya di akhir. ¦ **Assumption:** we take $\Omega_p = 1$ and multiply by the scale again at the end.
. **Langkah 1: persamaannya.** Dengan $\Omega = s/j$, kutub $H(s)H(-s)$ memenuhi $T_N(s/j) = \pm\frac j\varepsilon$. Tulis $s/j = \cos(\theta + jv)$, sebuah kosinus dari bilangan kompleks: ¦ **Step 1: the equation.** With $\Omega = s/j$, the poles of $H(s)H(-s)$ satisfy $T_N(s/j) = \pm\frac j\varepsilon$. Write $s/j = \cos(\theta + jv)$, the cosine of a complex number:
= T_N = \cos(N\theta + jNv) = \cos N\theta\cosh Nv - j\sin N\theta\sinh Nv
. **Langkah 2: samakan bagian real dan imajinernya.** Bagian realnya harus nol. Karena $\cosh Nv > 0$, didapat $\cos N\theta = 0$, jadi $\theta = \theta_k$. Maka $\lvert\sin N\theta\rvert = 1$ dan $\sinh Nv = \pm\frac1\varepsilon$. ¦ **Step 2: match real and imaginary parts.** The real part must be zero. Since $\cosh Nv > 0$, we get $\cos N\theta = 0$, so $\theta = \theta_k$. Then $\lvert\sin N\theta\rvert = 1$ and $\sinh Nv = \pm\frac1\varepsilon$.
. **Langkah 3: kembali ke $s$.** ¦ **Step 3: return to $s$.**
= s = j\cos(\theta_k + jv) = \sinh v\,\sin\theta_k + j\cosh v\,\cos\theta_k
. Pilihan $v < 0$ memberi kutub yang di kiri. Karena $\left(\frac{\mathrm{Re}\,s}{\sinh v}\right)^2 + \left(\frac{\mathrm{Im}\,s}{\cosh v}\right)^2 = 1$, semuanya ada di sebuah elips. $\blacksquare$ ¦ The choice $v < 0$ gives the poles on the left. Since $\left(\frac{\mathrm{Re}\,s}{\sinh v}\right)^2 + \left(\frac{\mathrm{Im}\,s}{\cosh v}\right)^2 = 1$, they all lie on an ellipse. $\blacksquare$
. **Artinya.** Elips ini adalah lingkaran Butterworth yang dipipihkan ke arah sumbu $j\Omega$. ¦ **What it means.** This ellipse is the Butterworth circle squeezed towards the $j\Omega$ axis.
. **Batas berlakunya:** kutub yang lebih dekat ke sumbu berarti faktor kualitas yang lebih tinggi, dering yang lebih lama, dan kepekaan yang lebih besar terhadap pembulatan. Orde yang kecil ada harganya. ¦ **Where it stops:** poles closer to the axis mean a higher quality factor, longer ringing, and greater sensitivity to rounding. A low order has its price.
}
. Sebagai contoh, untuk $N = 3$ dan riak 1 dB didapat $\varepsilon = 0.5088$, dengan kutub di $-0.494$ dan $-0.247 \pm j0.966$. ¦ As an example, for $N = 3$ and 1 dB of ripple we get $\varepsilon = 0.5088$, with poles at $-0.494$ and $-0.247 \pm j0.966$.
# Low-pass menjadi band-pass ¦ From low-pass to band-pass
. Kita tidak perlu mengulang semuanya untuk filter **band-pass**, yang meneruskan frekuensi antara $\Omega_1$ dan $\Omega_2$. Cukup rancang low-pass dengan batas 1, yang disebut **prototipe**, lalu ganti $s$: ¦ We need not start over for a **band-pass** filter, which passes the frequencies between $\Omega_1$ and $\Omega_2$. It is enough to design a low-pass with cut-off 1, called the **prototype**, and then replace $s$:
= s \;\to\; \frac{s^2 + \Omega_0^2}{Bs}, \qquad \Omega_0^2 = \Omega_1\Omega_2, \quad B = \Omega_2 - \Omega_1
. Di sini $B$ lebar pitanya dan $\Omega_0$ frekuensi tengahnya. Di sumbu imajiner penggantian itu berarti $\Omega_{LP} = \frac{\Omega^2-\Omega_0^2}{B\Omega}$. Frekuensi tengah $\Omega_0$ dipetakan ke 0, dan kedua tepinya ke $-1$ dan $1$. Setiap kutub menjadi dua kutub, jadi ordenya berlipat dua. ¦ Here $B$ is the bandwidth and $\Omega_0$ the centre frequency. On the imaginary axis the substitution means $\Omega_{LP} = \frac{\Omega^2-\Omega_0^2}{B\Omega}$. The centre frequency $\Omega_0$ maps to 0, and the two edges to $-1$ and $1$. Each pole becomes two poles, so the order doubles.
{= Rancang band-pass digital orde dua dengan tepi $-3$ dB di 900 dan 1100 Hz pada $f_s = 8$ kHz. ¦ Design a second-order digital band-pass with $-3$ dB edges at 900 and 1100 Hz at $f_s = 8$ kHz.
. **Prewarping.** $\Omega_1 = \tan\frac{900\pi}{8000} = 0.3689$ dan $\Omega_2 = \tan\frac{1100\pi}{8000} = 0.4610$. Jadi $\Omega_0^2 = 0.1701$ dan $B = 0.0921$. ¦ **Prewarping.** $\Omega_1 = \tan\frac{900\pi}{8000} = 0.3689$ and $\Omega_2 = \tan\frac{1100\pi}{8000} = 0.4610$. So $\Omega_0^2 = 0.1701$ and $B = 0.0921$.
. **Filter analognya.** Prototipe orde satu $\frac{1}{s+1}$ menjadi $H(s) = \frac{Bs}{s^2+Bs+\Omega_0^2}$. ¦ **The analogue filter.** The first-order prototype $\frac{1}{s+1}$ becomes $H(s) = \frac{Bs}{s^2+Bs+\Omega_0^2}$.
. **Filter digitalnya.** Ganti $s$ dan kalikan pembilang dan penyebut dengan $(1+z^{-1})^2$. Dengan $a = 1 + B + \Omega_0^2 = 1.2622$: ¦ **The digital filter.** Substitute for $s$ and multiply numerator and denominator by $(1+z^{-1})^2$. With $a = 1 + B + \Omega_0^2 = 1.2622$:
= H(z) = \frac{B(1-z^{-2})/a}{1 + \frac{2(\Omega_0^2-1)}{a}z^{-1} + \frac{1-B+\Omega_0^2}{a}z^{-2}} = \frac{0.07296\,(1-z^{-2})}{1 - 1.3151z^{-1} + 0.8541z^{-2}}
. **Puncaknya.** Letaknya di $\frac{8000}{\pi}\arctan\sqrt{0.1701} = 996$ Hz, bukan 1000 Hz. Penyebabnya rata-rata geometri dan sumbu frekuensi yang melengkung. ¦ **The peak.** It lies at $\frac{8000}{\pi}\arctan\sqrt{0.1701} = 996$ Hz, not 1000 Hz. The causes are the geometric mean and the warped frequency axis.
}
# Ringkasan ¦ Summary
| Jenis filter ¦ Filter type | Pita lolos ¦ Passband | Pita henti ¦ Stopband | Orde ¦ Order |
| Butterworth | Paling datar di nol ¦ Flattest at zero | Turun terus ¦ Keeps falling | Paling besar ¦ Highest |
| Chebyshev | Riak rata $\varepsilon$ ¦ Even ripple $\varepsilon$ | Turun terus ¦ Keeps falling | Lebih kecil ¦ Lower |
| Eliptik ¦ Elliptic | Riak rata ¦ Even ripple | Riak rata, dengan nol ¦ Even ripple, with zeros | Paling kecil ¦ Lowest |
# Tantangan ¦ Challenges
{ **Seberapa besar keunggulannya?** Untuk $\Omega \gg \Omega_p$, berapa dB keunggulan Chebyshev atas Butterworth dengan orde dan redaman tepi yang sama? ¦ **How large is the advantage?** For $\Omega \gg \Omega_p$, by how many dB does Chebyshev beat a Butterworth of the same order and edge loss?
. **Langkah 1: bandingkan penyebutnya.** Untuk Butterworth suku yang besar adalah $\varepsilon^2x^{2N}$ dengan $x = \Omega/\Omega_p$. Untuk Chebyshev $T_N(x) \approx 2^{N-1}x^N$, karena setiap langkah rekursinya mengalikan dengan $2x$. Jadi sukunya $\varepsilon^22^{2(N-1)}x^{2N}$. ¦ **Step 1: compare the denominators.** For Butterworth the large term is $\varepsilon^2x^{2N}$ with $x = \Omega/\Omega_p$. For Chebyshev $T_N(x) \approx 2^{N-1}x^N$, because each step of the recursion multiplies by $2x$. So its term is $\varepsilon^22^{2(N-1)}x^{2N}$.
. **Langkah 2: selisihnya.** $20(N-1)\log_{10}2 = 6.02(N-1)$ dB. Orde 5 unggul 24 dB. ¦ **Step 2: the difference.** $20(N-1)\log_{10}2 = 6.02(N-1)$ dB. Order 5 wins by 24 dB.
. **Artinya.** Kemiringan akhirnya sama, $20N$ dB per dekade. Chebyshev hanya mulai turun lebih awal. ¦ **What it means.** The final slope is the same, $20N$ dB per decade. Chebyshev merely starts to fall earlier.
}
{ **Filter yang bisa diputar.** Penggantian $z^{-1} \to \frac{z^{-1}-\alpha}{1-\alpha z^{-1}}$ mengubah sebuah low-pass digital menjadi low-pass lain. Buktikan bahwa kestabilannya terjaga, dan cari $\alpha$ yang memindahkan frekuensi potong dari $\theta$ ke $\omega$. ¦ **A tunable filter.** The substitution $z^{-1} \to \frac{z^{-1}-\alpha}{1-\alpha z^{-1}}$ turns one digital low-pass into another. Prove that it preserves stability, and find the $\alpha$ that moves the cut-off from $\theta$ to $\omega$.
. **Langkah 1: kestabilan.** Penggantinya sebuah all-pass, jadi lingkaran satuan dipetakan ke lingkaran satuan. Untuk $\lvert\alpha\rvert < 1$ all-pass yang kausal dan stabil besarnya kurang dari 1 di luar lingkaran, menurut prinsip maksimum. Jadi bagian dalam dipetakan ke bagian dalam, dan kutubnya tetap di dalam. $\blacksquare$ ¦ **Step 1: stability.** The substitute is an all-pass, so the unit circle maps to the unit circle. For $\lvert\alpha\rvert < 1$ a causal, stable all-pass has magnitude below 1 outside the circle, by the maximum principle. So the inside maps to the inside, and the poles stay inside. $\blacksquare$
. **Langkah 2: cari $\alpha$.** Syaratnya $e^{-j\theta} = \frac{e^{-j\omega}-\alpha}{1-\alpha e^{-j\omega}}$. Selesaikan untuk $\alpha$ dan keluarkan setengah sudutnya: ¦ **Step 2: find $\alpha$.** The condition is $e^{-j\theta} = \frac{e^{-j\omega}-\alpha}{1-\alpha e^{-j\omega}}$. Solve for $\alpha$ and take out half the angles:
= \alpha = \frac{e^{-j\omega}-e^{-j\theta}}{1-e^{-j(\theta+\omega)}} = \frac{\sin\frac{\theta-\omega}{2}}{\sin\frac{\theta+\omega}{2}}
. **Artinya.** Satu bilangan menggeser frekuensi potong filter yang sedang berjalan. ¦ **What it means.** A single number moves the cut-off of a running filter.
}
{ **IIR dan fase lurus.** Buktikan bahwa filter IIR yang kausal dan stabil, dengan kutub di luar $z = 0$, tidak mungkin punya fase yang tepat lurus. ¦ **IIR and linear phase.** Prove that a causal, stable IIR filter, with poles away from $z = 0$, cannot have exactly linear phase.
. **Langkah 1: fase lurus berarti simetri.** Kalau $h$ real dan fasenya lurus, fungsi $e^{j\omega M/2}H$ real atau murni imajiner untuk suatu $M$. Maka DTFT dari $h[n]$ dan $h[M-n]$ sama sampai tandanya, jadi $h[n] = \pm h[M-n]$. Untuk fungsi rasional $M$ bilangan bulat. ¦ **Step 1: linear phase means symmetry.** If $h$ is real and its phase linear, the function $e^{j\omega M/2}H$ is real or purely imaginary for some $M$. Then the DTFTs of $h[n]$ and $h[M-n]$ agree up to sign, so $h[n] = \pm h[M-n]$. For rational functions $M$ is a whole number.
. **Langkah 2: pakai kausalitas.** $h[n] = 0$ untuk $n < 0$. Menurut simetri $h[n] = 0$ juga untuk $n > M$. Jadi $h$ berhingga panjangnya, dan filternya FIR. $\blacksquare$ ¦ **Step 2: use causality.** $h[n] = 0$ for $n < 0$. By symmetry $h[n] = 0$ for $n > M$ too. So $h$ has finite length, and the filter is an FIR. $\blacksquare$
}
? Sebuah Chebyshev orde 4 punya riak 0.5 dB dan penguatan terbesar 0 dB. Berapa penguatannya di frekuensi nol? ¦ A fourth-order Chebyshev has a ripple of 0.5 dB and a maximum gain of 0 dB. What is its gain at zero frequency?
+ $-0.5$ dB
- $0$ dB
- $-3$ dB
- $+0.5$ dB
^ $T_4(0) = 1$, jadi di sana riaknya di titik terendah. Untuk $N$ ganjil $T_N(0) = 0$, dan penguatannya 0 dB. ¦ $T_4(0) = 1$, so there the ripple is at its lowest point. For odd $N$, $T_N(0) = 0$, and the gain is 0 dB.
? Apa bentuk polinom Chebyshev $T_3(x)$? ¦ What is the Chebyshev polynomial $T_3(x)$?
+ $4x^3 - 3x$
- $x^3$
- $2x^2 - 1$
- $3x - 4x^3$
^ $T_3 = 2xT_2 - T_1 = 2x(2x^2-1) - x$.
? Untuk spesifikasi yang sama, filter mana yang ordenya paling kecil? ¦ For the same specification, which filter has the lowest order?
+ Eliptik ¦ The elliptic filter
- Butterworth ¦ The Butterworth filter
- Chebyshev ¦ The Chebyshev filter
- Semuanya sama ¦ They are all the same
^ Riaknya dibagi rata di kedua pita, dan nolnya ditaruh di pita henti. ¦ Its ripple is spread over both bands, and its zeros sit in the stopband.
? Sebuah band-pass dibuat dari prototipe low-pass orde 3. Berapa ordenya? ¦ A band-pass is made from a third-order low-pass prototype. What is its order?
+ 6
- 3
- 9
- 4
^ $s$ diganti dengan fungsi berderajat dua, jadi setiap kutub menjadi dua. ¦ $s$ is replaced by a function of degree two, so each pole becomes two.
? Mengapa tepi pitanya dilengkungkan **sebelum** filternya dirancang? ¦ Why are the band edges prewarped **before** the filter is designed?
+ Supaya setelah transformasi bilinear jatuh tepat di frekuensi yang diminta ¦ So that after the bilinear transform they land exactly on the requested frequencies
- Supaya filternya stabil ¦ To make the filter stable
- Untuk mencegah aliasing ¦ To prevent aliasing
- Supaya fasenya lurus ¦ To make the phase linear
^ Transformasi bilinear sendiri selalu menjaga kestabilan dan bebas aliasing. ¦ The bilinear transform itself always preserves stability and is free of aliasing.
? Riak pita lolos dikecilkan, dan ordenya tetap. Apa yang terjadi pada pita transisinya? ¦ The passband ripple is reduced at the same order. What happens to the transition band?
+ Melebar ¦ It gets wider
- Menyempit ¦ It gets narrower
- Tidak berubah ¦ It stays the same
- Menghilang ¦ It disappears
^ $\varepsilon$ yang lebih kecil juga mengecilkan $\varepsilon T_N$ di pita henti, jadi redaman yang diminta baru tercapai lebih jauh. ¦ A smaller $\varepsilon$ also shrinks $\varepsilon T_N$ in the stopband, so the required attenuation is reached further out.
`),

lesson('fir-jendela', 'dsp', 'Desain FIR dengan jendela ¦ FIR design by windowing', 'Bab ini menjelaskan cara tercepat membuat filter FIR dengan fase lurus: potong respons impuls ideal dengan sebuah jendela yang dipilih dengan tepat. ¦ This chapter explains the quickest way to make a linear-phase FIR filter: cut the ideal impulse response with a well-chosen window.', String.raw`
. Filter FIR punya dua kelebihan yang tidak dimiliki IIR. Ia selalu stabil, dan fasenya bisa tepat lurus, sehingga bentuk sinyalnya utuh. Harganya koefisien yang lebih banyak. ¦ An FIR filter has two advantages that an IIR lacks. It is always stable, and its phase can be exactly linear, so that the shape of the signal stays intact. The price is more coefficients.
. Cara tercepat membuatnya berangkat dari filter yang kita inginkan. Respons impuls low-pass ideal adalah $\frac{\sin\omega_cn}{\pi n}$, seperti di [bab filter ideal](#/signals/lessons/filter-ideal). Panjangnya tak hingga, jadi kita geser ke kanan dan potong. Memotong sama dengan mengalikan dengan sebuah jendela. ¦ The quickest way to make one starts from the filter we want. The impulse response of an ideal low-pass is $\frac{\sin\omega_cn}{\pi n}$, as in the [chapter on ideal filters](#/signals/lessons/filter-ideal). Its length is infinite, so we shift it right and cut it. Cutting is the same as multiplying by a window.
: Jendela $w[n]$ ¦ Window $w[n]$ :: Barisan yang nol di luar $0 \le n \le M$. Jendela **persegi** bernilai 1 di dalamnya, dan jendela lain turun halus ke arah ujung. ¦ A sequence that is zero outside $0 \le n \le M$. The **rectangular** window is 1 inside, and other windows fall smoothly towards the ends.
. Dengan $h_d$ respons yang diinginkan, filternya menjadi ¦ With $h_d$ the desired response, the filter becomes
= h[n] = w[n]\,\frac{\sin\omega_c(n-M/2)}{\pi(n-M/2)}, \qquad 0 \le n \le M
. Filter ini punya $M+1$ koefisien. Bilangan $M$ disebut ordenya, dan $\frac M2$ adalah titik tengahnya. ¦ This filter has $M+1$ coefficients. The number $M$ is called its order, and $\frac M2$ is its midpoint.
# Fase lurus dari simetri ¦ Linear phase from symmetry
{! Kalau $h[n] = h[M-n]$ dan real, maka $H(e^{j\omega}) = e^{-j\omega M/2}A(\omega)$ dengan $A$ real. ¦ If $h[n] = h[M-n]$ and is real, then $H(e^{j\omega}) = e^{-j\omega M/2}A(\omega)$ with $A$ real.
. **Asumsi:** $h$ real dan panjangnya $M+1$. ¦ **Assumption:** $h$ is real and has length $M+1$.
. **Bukti.** Pasangkan suku $n$ dengan suku $M-n$, yang koefisiennya sama, dan keluarkan $e^{-j\omega M/2}$: ¦ **Proof.** Pair term $n$ with term $M-n$, which has the same coefficient, and take out $e^{-j\omega M/2}$:
= h[n]\left(e^{-j\omega n} + e^{-j\omega(M-n)}\right) = 2h[n]\,e^{-j\omega M/2}\cos\left(\omega\left(\tfrac M2-n\right)\right)
. Jumlah semua kosinusnya real. $\blacksquare$ ¦ The sum of all the cosines is real. $\blacksquare$
. **Artinya.** Faktor $e^{-j\omega M/2}$ hanya menunda sebanyak $\frac M2$ sampel. Kalau filternya antisimetris, $h[n] = -h[M-n]$, hasilnya sinus dengan faktor $j$, jadi fasenya lurus ditambah $90°$. ¦ **What it means.** The factor $e^{-j\omega M/2}$ only delays by $\frac M2$ samples. If the filter is antisymmetric, $h[n] = -h[M-n]$, the result is sines with a factor $j$, so the phase is linear plus $90°$.
. **Batas berlakunya:** simetri memaksa adanya beberapa nol. Untuk $M$ ganjil dan simetris $\cos\left(\pi(\tfrac M2-n)\right) = 0$, jadi $H = 0$ di $\omega = \pi$ dan **high-pass tidak mungkin**. Untuk antisimetris $H = 0$ di $\omega = 0$, jadi low-pass tidak mungkin. ¦ **Where it stops:** symmetry forces some zeros. For odd $M$ and a symmetric filter $\cos\left(\pi(\tfrac M2-n)\right) = 0$, so $H = 0$ at $\omega = \pi$ and a **high-pass is impossible**. For an antisymmetric one $H = 0$ at $\omega = 0$, so a low-pass is impossible.
}
# Apa yang dilakukan jendela ¦ What a window does
. Pemotongan tidak gratis. Di frekuensi, spektrum sebuah jendela punya satu puncak lebar di tengah dan banyak puncak kecil di sampingnya. ¦ Cutting is not free. In frequency, the spectrum of a window has one broad peak in the centre and many small peaks beside it.
: Lobus utama ¦ Main lobe :: Puncak di tengah spektrum jendela $W(\omega)$. Lebarnya menentukan lebar pita transisi filternya. ¦ The central peak of the window’s spectrum $W(\omega)$. Its width determines the width of the filter’s transition band.
: Lobus samping ¦ Side lobes :: Puncak-puncak kecil di sebelahnya. Luasnya menentukan riak filternya. ¦ The small peaks beside it. Their area determines the ripple of the filter.
{! Respons yang didapat adalah konvolusi respons yang diinginkan dengan spektrum jendela: $H = \frac{1}{2\pi}H_d * W$. Karena itu riaknya tidak bergantung pada $M$, sedangkan lebar transisinya sebanding dengan $\frac1M$. ¦ The response we get is the desired response convolved with the window’s spectrum: $H = \frac{1}{2\pi}H_d * W$. So the ripple does not depend on $M$, while the transition width is proportional to $\frac1M$.
. **Asumsi:** $M$ cukup besar, dan $W(\omega) \approx M\,V(\omega M)$ dengan bentuk $V$ yang tetap. Itu berlaku kalau jendela yang sama direntangkan. ¦ **Assumption:** $M$ is large, and $W(\omega) \approx M\,V(\omega M)$ with a fixed shape $V$. This holds if the same window is stretched.
. **Langkah 1: dari waktu ke frekuensi.** Perkalian di waktu menjadi [konvolusi di frekuensi](#/signals/lessons/fourier-diskrit). $H_d$ sebuah low-pass bernilai 1 lalu 0, jadi di dekat $\omega_c$ konvolusinya adalah integral dari $W$: ¦ **Step 1: from time to frequency.** Multiplication in time becomes [convolution in frequency](#/signals/lessons/fourier-diskrit). The $H_d$ of a low-pass is 1 and then 0, so near $\omega_c$ the convolution is an integral of $W$:
= A(\omega) \approx \frac{1}{2\pi}\int_{\omega-\omega_c}^{\infty}W(\theta)\,d\theta = \frac{1}{2\pi}\int_{M(\omega-\omega_c)}^{\infty}V(u)\,du
. **Langkah 2: baca hasilnya.** Hanya hasil kali $M(\omega - \omega_c)$ yang muncul. Kalau $M$ dinaikkan, kurvanya menyempit di sekitar $\omega_c$, tetapi **tinggi** riaknya sama persis. $\blacksquare$ ¦ **Step 2: read the result.** Only the product $M(\omega - \omega_c)$ appears. If $M$ is raised, the curve narrows around $\omega_c$, but the **height** of its ripple stays exactly the same. $\blacksquare$
. **Artinya.** Ini [fenomena Gibbs](#/signals/lessons/deret-fourier) lagi. Redaman tidak bisa dibeli dengan panjang, hanya dengan bentuk jendela yang lebih halus. ¦ **What it means.** This is the [Gibbs phenomenon](#/signals/lessons/deret-fourier) again. Attenuation cannot be bought with length, only with a smoother window shape.
. **Batas berlakunya:** jendela yang lebih halus punya lobus utama yang lebih lebar. Jadi untuk redaman yang sama tajamnya transisi kita tetap harus membayar dengan panjang. ¦ **Where it stops:** a smoother window has a wider main lobe. So to keep the transition equally sharp we still have to pay with length.
}
. Program di bawah membuat low-pass dengan 51 koefisien memakai beberapa jendela yang umum, lalu mengukur berapa redaman dan lebar transisi yang benar-benar didapat. ¦ The program below makes a 51-coefficient low-pass with several common windows, then measures the attenuation and transition width that are really obtained.
$ jendela.py
> jendela
& jendela Low-pass 51 koefisien dengan jendela Kaiser. $\beta = 0$ adalah jendela persegi. Naikkan $\beta$: redamannya membaik dan transisinya melebar. ¦ A 51-coefficient low-pass with a Kaiser window. $\beta = 0$ is the rectangular window. Raise $\beta$: the attenuation improves and the transition widens.
. Jendela **Kaiser** punya satu parameter $\beta$ yang mengatur kehalusannya. James Kaiser juga memberi rumus empiris, artinya rumus yang dicocokkan dari banyak percobaan. Dengan $A$ redaman dalam dB dan $\Delta\omega$ lebar pita transisi: ¦ The **Kaiser** window has a single parameter $\beta$ that sets its smoothness. James Kaiser also gave empirical formulas, meaning formulas fitted to many experiments. With $A$ the attenuation in dB and $\Delta\omega$ the width of the transition band:
= M \approx \frac{A-8}{2.285\,\Delta\omega}, \qquad \beta = 0.1102(A-8.7) \quad (A > 50)
{= Rancang sebuah low-pass dengan jendela Kaiser. Riak dan redamannya 60 dB, pita lolosnya sampai $0.4\pi$, dan pita hentinya mulai $0.5\pi$. ¦ Design a low-pass with a Kaiser window. Its ripple and attenuation are 60 dB, its passband ends at $0.4\pi$, and its stopband starts at $0.5\pi$.
. **Frekuensinya.** $\omega_c$ ditaruh di tengah, $0.45\pi$, dan $\Delta\omega = 0.1\pi = 0.3142$. ¦ **The frequencies.** $\omega_c$ is placed in the middle, $0.45\pi$, and $\Delta\omega = 0.1\pi = 0.3142$.
. **Jendelanya.** $\beta = 0.1102\cdot51.3 = 5.65$, dan $M = \frac{52}{2.285\cdot0.3142} = 72.4$. Ambil $M = 74$ kalau $M$ harus genap, sehingga tundanya bulat, 37 sampel. ¦ **The window.** $\beta = 0.1102\cdot51.3 = 5.65$, and $M = \frac{52}{2.285\cdot0.3142} = 72.4$. Take $M = 74$ if $M$ must be even, so that the delay is a whole number, 37 samples.
. **Periksa dengan program di atas.** Untuk $\beta = 5.65$ dan $M = 50$ transisi yang diukur $7.25\frac\pi M = 0.145\pi$ dengan redaman 59.4 dB. Rumusnya memberi $\frac{52}{2.285\cdot50} = 0.145\pi$ ✓. ¦ **Check with the program above.** For $\beta = 5.65$ and $M = 50$ the measured transition is $7.25\frac\pi M = 0.145\pi$ with an attenuation of 59.4 dB. The formula gives $\frac{52}{2.285\cdot50} = 0.145\pi$ ✓.
}
{= Sebuah pengambil turunan digital punya $H_d = j\omega$ untuk $\lvert\omega\rvert < \pi$. Cari $h_d[n]$, dan jelaskan mengapa $M$ yang ganjil lebih baik. ¦ A digital differentiator has $H_d = j\omega$ for $\lvert\omega\rvert < \pi$. Find $h_d[n]$, and explain why an odd $M$ is better.
. **Respons impulsnya.** Pakai DTFT balik dan integral parsial: ¦ **The impulse response.** Use the inverse DTFT and integration by parts:
= h_d[n] = \frac{1}{2\pi}\int_{-\pi}^{\pi}j\omega\,e^{j\omega n}d\omega = \frac{\cos\pi n}{n} = \frac{(-1)^n}{n} \quad (n \ne 0), \qquad h_d[0] = 0
. **Pilih $M$.** Barisan ini antisimetris. Untuk $M$ genap simetri itu memaksa $H = 0$ di 0 **dan** di $\pi$. Tetapi $\lvert H_d(\pi)\rvert = \pi$, jadi galatnya besar di dekat $\pi$. Untuk $M$ ganjil hanya $H(0) = 0$, dan itu memang benar. Harganya tunda yang bukan bilangan bulat sampel. ¦ **Choose $M$.** This sequence is antisymmetric. For even $M$ that symmetry forces $H = 0$ at 0 **and** at $\pi$. But $\lvert H_d(\pi)\rvert = \pi$, so the error is large near $\pi$. For odd $M$ only $H(0) = 0$, which is right anyway. The price is a delay that is not a whole number of samples.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Arti ¦ Meaning |
| $h[n] = w[n]\,h_d[n - \tfrac M2]$ | Metode jendela ¦ The window method |
| $h[n] = h[M-n]$ | Fase lurus, tunda $\frac M2$ ¦ Linear phase, delay $\frac M2$ |
| Lobus samping ¦ Side lobes | Menentukan riak, tidak bergantung pada $M$ ¦ Set the ripple, independent of $M$ |
| Lobus utama ¦ Main lobe | Menentukan lebar transisi, sebanding dengan $\frac1M$ ¦ Sets the transition width, proportional to $\frac1M$ |
| $M \approx \frac{A-8}{2.285\,\Delta\omega}$ | Rumus Kaiser untuk panjangnya ¦ Kaiser’s formula for the length |
# Tantangan ¦ Challenges
{ **Terbaik menurut ukuran yang salah.** Buktikan bahwa untuk panjang yang diberikan jendela persegi memberi galat kuadrat rata-rata $\frac{1}{2\pi}\int\lvert H_d-H\rvert^2$ yang terkecil. Lalu mengapa hampir tidak ada yang memakainya? ¦ **Best by the wrong measure.** Prove that for a given length the rectangular window gives the smallest mean-square error $\frac{1}{2\pi}\int\lvert H_d-H\rvert^2$. Then why does almost no one use it?
. **Langkah 1: pakai Parseval.** Galatnya $\sum_{n}\lvert h_d[n]-h[n]\rvert^2 = \sum_{0}^{M}\lvert h_d-h\rvert^2 + \sum_{n \notin [0,M]}\lvert h_d\rvert^2$. Suku kedua tidak bisa diubah, dan suku pertama nol tepat kalau $h = h_d$ di dalamnya. $\blacksquare$ ¦ **Step 1: use Parseval.** The error is $\sum_{n}\lvert h_d[n]-h[n]\rvert^2 = \sum_{0}^{M}\lvert h_d-h\rvert^2 + \sum_{n \notin [0,M]}\lvert h_d\rvert^2$. The second term cannot be changed, and the first is zero exactly when $h = h_d$ inside. $\blacksquare$
. **Artinya.** Galat kuadrat memaafkan puncak 9% asalkan sempit. Spesifikasi filter berbicara tentang galat yang **terbesar**. Ukuran yang salah memberi rancangan terbaik yang salah. ¦ **What it means.** Square error forgives a peak of 9% as long as it is narrow. Filter specifications speak of the **largest** error. The wrong measure gives the wrong best design.
}
{ **Mengapa Hann lebih halus.** Jendela Hann adalah $w[n] = \tfrac12 - \tfrac12\cos\frac{2\pi n}{M}$. Jelaskan dari spektrumnya mengapa lobus sampingnya turun jauh lebih cepat daripada jendela persegi. ¦ **Why Hann is smoother.** The Hann window is $w[n] = \tfrac12 - \tfrac12\cos\frac{2\pi n}{M}$. Explain from its spectrum why its side lobes fall much faster than those of the rectangular window.
. **Langkah 1: tiga salinan.** Pusatkan jendelanya di 0, sehingga $w = \tfrac12 + \tfrac12\cos\frac{2\pi n}{M}$. Kosinus menggeser spektrum, jadi $W = \tfrac12D(\omega) + \tfrac14D(\omega-\delta) + \tfrac14D(\omega+\delta)$ dengan $\delta = \frac{2\pi}{M}$ dan $D$ spektrum jendela persegi. ¦ **Step 1: three copies.** Centre the window at 0, so that $w = \tfrac12 + \tfrac12\cos\frac{2\pi n}{M}$. The cosine shifts the spectrum, so $W = \tfrac12D(\omega) + \tfrac14D(\omega-\delta) + \tfrac14D(\omega+\delta)$ with $\delta = \frac{2\pi}{M}$ and $D$ the spectrum of the rectangular window.
. **Langkah 2: jumlahkan.** Untuk $M$ besar $D(\omega) \approx \frac{\sin(\omega M/2)}{\omega/2}$, dan pergeseran sebesar $\delta$ membalik tanda sinusnya: ¦ **Step 2: add them.** For large $M$, $D(\omega) \approx \frac{\sin(\omega M/2)}{\omega/2}$, and a shift by $\delta$ flips the sign of the sine:
= W \approx \sin\tfrac{\omega M}{2}\left[\frac1\omega - \frac{1/2}{\omega-\delta} - \frac{1/2}{\omega+\delta}\right] = -\sin\tfrac{\omega M}{2}\,\frac{\delta^2}{\omega(\omega^2-\delta^2)}
. **Artinya.** Suku $\frac1\omega$ saling menghapus dan tersisa $\frac{1}{\omega^3}$, yaitu 18 dB per oktaf dan bukan 6. Penyebabnya terlihat di waktu: jendela Hann dan turunannya sama-sama nol di ujungnya. ¦ **What it means.** The $\frac1\omega$ terms cancel and $\frac{1}{\omega^3}$ remains, which is 18 dB per octave instead of 6. The reason is visible in time: the Hann window and its derivative both vanish at the ends.
}
{ **Dari low-pass ke high-pass.** Dari low-pass $h$ dengan $M$ genap, buat sebuah high-pass dengan dua cara, dan bandingkan frekuensi potongnya. ¦ **From low-pass to high-pass.** From a low-pass $h$ with even $M$, make a high-pass in two ways, and compare the cut-off frequencies.
. **Cara 1: kurangkan.** $g[n] = \delta[n-\frac M2] - h[n]$ memberi $G = e^{-j\omega M/2}(1 - A(\omega))$. Frekuensi potongnya tetap $\omega_c$, dan riak pita lolos bertukar tempat dengan riak pita henti. $M$ harus genap supaya $\frac M2$ bulat. ¦ **Way 1: subtract.** $g[n] = \delta[n-\frac M2] - h[n]$ gives $G = e^{-j\omega M/2}(1 - A(\omega))$. The cut-off stays at $\omega_c$, and the passband and stopband ripples trade places. $M$ must be even so that $\frac M2$ is whole.
. **Cara 2: balik tandanya.** $g[n] = (-1)^nh[n]$ menggeser spektrumnya sebesar $\pi$, jadi frekuensi potongnya menjadi $\pi - \omega_c$. ¦ **Way 2: flip the signs.** $g[n] = (-1)^nh[n]$ shifts the spectrum by $\pi$, so the cut-off becomes $\pi - \omega_c$.
}
? Panjang jendela persegi digandakan. Apa yang terjadi pada lonjakan di tepi pitanya? ¦ The length of a rectangular window is doubled. What happens to the overshoot at the band edge?
+ Tetap sekitar 9% ¦ It stays about 9%
- Menjadi separuhnya ¦ It halves
- Menjadi seperempatnya ¦ It falls to a quarter
- Menghilang ¦ It disappears
^ Hanya lebar transisinya yang menjadi separuh. Tinggi riaknya ditentukan bentuk jendelanya. ¦ Only the transition width halves. The height of the ripple is set by the window shape.
? Sebuah filter butuh redaman 50 dB. Jendela mana yang paling sederhana dan sudah cukup? ¦ A filter needs 50 dB of attenuation. Which is the simplest window that is enough?
+ Hamming ¦ The Hamming window
- Hann ¦ The Hann window
- Persegi ¦ The rectangular window
- Blackman ¦ The Blackman window
^ Hann memberi 44 dB dan Hamming 53 dB. Blackman juga cukup, tetapi transisinya jauh lebih lebar. ¦ Hann gives 44 dB and Hamming 53 dB. Blackman is enough too, but its transition is much wider.
? Sebuah FIR simetris punya 40 koefisien, jadi $M = 39$. Filter apa yang tidak bisa dibuat dengannya? ¦ A symmetric FIR has 40 coefficients, so $M = 39$. Which filter can it not be?
+ High-pass ¦ A high-pass
- Low-pass ¦ A low-pass
- Band-pass ¦ A band-pass
- Rata-rata bergerak ¦ A moving average
^ Untuk $M$ ganjil simetrinya memaksa $H(e^{j\pi}) = 0$, padahal high-pass harus meneruskan frekuensi itu. ¦ For odd $M$ the symmetry forces $H(e^{j\pi}) = 0$, yet a high-pass must pass that frequency.
? Lebar pita transisi dibagi dua dengan redaman yang tetap. Apa yang harus terjadi pada $M$? ¦ The transition width is halved at the same attenuation. What must happen to $M$?
+ Menjadi dua kali lipat ¦ It must double
- Menjadi empat kali lipat ¦ It must quadruple
- Boleh tetap ¦ It may stay the same
- Bertambah 6 ¦ It must increase by 6
^ Menurut rumus Kaiser $M$ berbanding terbalik dengan $\Delta\omega$. ¦ By Kaiser’s formula $M$ is inversely proportional to $\Delta\omega$.
? Berapa $\beta$ jendela Kaiser untuk $A = 80$ dB? ¦ What is the $\beta$ of a Kaiser window for $A = 80$ dB?
+ 7.86
- 5.65
- 8.8
- 0
^ $0.1102(80-8.7) = 7.86$.
? Bagaimana hubungan riak pita lolos dan riak pita henti di metode jendela? ¦ How are the passband and stopband ripples related in the window method?
+ Keduanya selalu hampir sama besar ¦ They are always nearly equal
- Keduanya bisa diatur terpisah ¦ They can be set separately
- Keduanya selalu nol ¦ They are always zero
- Keduanya berbanding terbalik ¦ They are inversely related
^ Keduanya datang dari luas lobus samping yang sama. Metode optimal di bab berikutnya bisa membedakannya. ¦ Both come from the area of the same side lobes. The optimal method in the next chapter can treat them differently.
`),

lesson('fir-optimal', 'dsp', 'FIR optimal ¦ Optimal FIR filters', 'Bab ini menjelaskan cara mengenali filter FIR terbaik, yaitu dari galatnya yang berayun sama tinggi, dan algoritma Remez yang menemukannya. ¦ This chapter explains how to recognise the best FIR filter, by an error that swings equally high everywhere, and the Remez algorithm that finds it.', String.raw`
. Lihat lagi galat filter dari [metode jendela](#/signals/lessons/fir-jendela). Di tepi pita galatnya besar, dan jauh dari sana sangat kecil. Itu pemborosan, seperti menekan meja yang pincang hanya di satu sudut. Kalau galatnya diratakan, puncaknya akan turun. ¦ Look again at the error of a filter from the [window method](#/signals/lessons/fir-jendela). At the band edge the error is large, and far from it very small. That is waste, like pressing on a wobbly table at only one corner. If the error is spread evenly, its peak will drop.
. Jadi ada dua pertanyaan. Seberapa rendah puncaknya bisa turun? Dan bagaimana kita tahu bahwa kita sudah sampai di sana? ¦ So there are two questions. How low can the peak go? And how do we know when we have arrived?
. Ambil FIR simetris dengan $M = 2L$. Dari bab sebelumnya $H = e^{-j\omega M/2}A(\omega)$ dengan $A$ real, dan $A$ sebuah jumlah kosinus: ¦ Take a symmetric FIR with $M = 2L$. From the previous chapter $H = e^{-j\omega M/2}A(\omega)$ with $A$ real, and $A$ is a sum of cosines:
= A(\omega) = \sum_{k=0}^{L}a_k\cos k\omega = \sum_{k=0}^{L}c_k(\cos\omega)^k = P(x), \qquad x = \cos\omega
. Langkah kedua memakai $\cos k\omega = T_k(\cos\omega)$, dengan $T_k$ [polinom Chebyshev](#/signals/lessons/desain-iir). Jadi merancang filter ini sama dengan mencari sebuah **polinom** $P$ berderajat $L$. ¦ The second step uses $\cos k\omega = T_k(\cos\omega)$, with $T_k$ the [Chebyshev polynomial](#/signals/lessons/desain-iir). So designing this filter is the same as finding a **polynomial** $P$ of degree $L$.
: Galat berbobot $E(\omega)$ ¦ Weighted error $E(\omega)$ :: $E = W(\omega)\left(H_d(\omega) - A(\omega)\right)$, dengan $H_d$ respons yang diinginkan. Bobot $W > 0$ menyatakan seberapa penting sebuah pita. ¦ $E = W(\omega)\left(H_d(\omega) - A(\omega)\right)$, with $H_d$ the desired response. The weight $W > 0$ states how important a band is.
: Norma $\lVert E\rVert$ ¦ Norm $\lVert E\rVert$ :: Nilai terbesar dari $\lvert E(\omega)\rvert$ di pita-pita yang dipedulikan. Filter yang membuatnya sekecil mungkin disebut **optimal**. ¦ The largest value of $\lvert E(\omega)\rvert$ over the bands we care about. The filter that makes it as small as possible is called **optimal**.
. Pita transisi sama sekali tidak ikut dihitung. Di sana filternya boleh melakukan apa saja. ¦ The transition band is not counted at all. There the filter may do as it likes.
# Teorema alternasi ¦ The alternation theorem
{! $A$ optimal kalau galatnya mencapai $\pm\lVert E\rVert$ dengan tanda bergantian di sedikitnya $L + 2$ titik. ¦ $A$ is optimal if its error reaches $\pm\lVert E\rVert$ with alternating signs at no fewer than $L + 2$ points.
. **Asumsi:** pitanya adalah selang tertutup di antara 0 dan $\pi$. Di setiap pita $W > 0$, dan $W$ serta $H_d$ kontinu. ¦ **Assumptions:** the bands are closed intervals between 0 and $\pi$. In each band $W > 0$, and $W$ and $H_d$ are continuous.
. **Langkah 1: andaikan ada yang lebih baik.** Misalkan $B$ punya $\lVert E_B\rVert < \lVert E_A\rVert$. Di setiap titik alternasi $\omega_i$ berlaku $E_A(\omega_i) = \pm\lVert E_A\rVert$, sedangkan $\lvert E_B(\omega_i)\rvert$ lebih kecil. Jadi ¦ **Step 1: suppose something is better.** Let $B$ have $\lVert E_B\rVert < \lVert E_A\rVert$. At each alternation point $\omega_i$ we have $E_A(\omega_i) = \pm\lVert E_A\rVert$, while $\lvert E_B(\omega_i)\rvert$ is smaller. So
= W(\omega_i)\left(B(\omega_i) - A(\omega_i)\right) = E_A(\omega_i) - E_B(\omega_i)
. bertanda sama dengan $E_A(\omega_i)$. ¦ has the same sign as $E_A(\omega_i)$.
. **Langkah 2: hitung akarnya.** Polinom $B - A$ berganti tanda di $L+2$ titik yang berurutan, jadi punya sedikitnya $L+1$ akar. Tetapi derajatnya paling banyak $L$. Maka $B - A$ nol di mana-mana, dan itu bertentangan dengan pengandaiannya. $\blacksquare$ ¦ **Step 2: count the roots.** The polynomial $B - A$ alternates in sign at $L+2$ consecutive points, so it has at least $L+1$ roots. But its degree is at most $L$. Hence $B - A$ is zero everywhere, which contradicts the assumption. $\blacksquare$
. **Artinya.** Kita tidak perlu membandingkan filter kita dengan semua filter lain. Cukup hitung berapa kali galatnya mencapai puncak dengan tanda bergantian. ¦ **What it means.** We need not compare our filter with all others. It is enough to count how often its error peaks with alternating signs.
. **Batas berlakunya:** yang dibuktikan di sini hanya satu arah. Arah sebaliknya juga benar: filter optimal **pasti** beralternasi $L+2$ kali, dan hanya ada satu. Gagasannya begini. Kalau alternasinya kurang, ada polinom berderajat paling banyak $L$ yang bertanda sama dengan galatnya di semua puncak. Kalau polinom itu ditambahkan sedikit, semua puncaknya turun sekaligus. ¦ **Where it stops:** only one direction is proved here. The converse is true as well: the optimal filter **must** alternate $L+2$ times, and there is only one. The idea is this. With fewer alternations there is a polynomial of degree at most $L$ with the sign of the error at every peak. Adding a little of it lowers all the peaks at once.
}
. Teorema berikutnya, dari Charles de la Vallée Poussin, memberi tahu kita seberapa dekat kita dengan yang optimal, bahkan sebelum kita menemukannya. ¦ The next theorem, by Charles de la Vallée Poussin, tells us how close we are to the optimum, even before we have found it.
{! Kalau galat suatu $A$ berganti tanda di $L+2$ titik dengan besar $e_1, \dots, e_{L+2}$, maka galat optimalnya sedikitnya $\min e_i$. ¦ If the error of some $A$ alternates in sign at $L+2$ points with magnitudes $e_1, \dots, e_{L+2}$, the optimal error is at least $\min e_i$.
. **Asumsi:** sama seperti di teorema alternasi. ¦ **Assumptions:** the same as in the alternation theorem.
. **Bukti.** Andaikan ada $B$ dengan $\lVert E_B\rVert < \min e_i$. Maka $E_A(\omega_i) - E_B(\omega_i)$ bertanda sama dengan $E_A(\omega_i)$ di semua titik. Argumen tentang akar yang sama memberi kontradiksi. $\blacksquare$ ¦ **Proof.** Suppose there were a $B$ with $\lVert E_B\rVert < \min e_i$. Then $E_A(\omega_i) - E_B(\omega_i)$ has the same sign as $E_A(\omega_i)$ at every point. The same argument about roots gives a contradiction. $\blacksquare$
. **Artinya.** Galat optimalnya terjepit: tidak lebih kecil dari puncak kita yang terendah, dan tidak lebih besar dari puncak kita yang tertinggi. ¦ **What it means.** The optimal error is squeezed in: no smaller than our lowest peak, and no larger than our highest peak.
. **Batas berlakunya:** teorema ini hanya memberi batas bawah, bukan filternya. Tetapi berkat batas itu sebuah algoritma bisa berhenti dengan **bukti** bahwa hasilnya paling jauh sekian persen dari yang terbaik. ¦ **Where it stops:** this theorem gives only a lower bound, not the filter. But thanks to that bound an algorithm can stop with a **proof** that its result is within so many percent of the best.
}
# Algoritma Remez ¦ The Remez algorithm
. Pada 1972 James McClellan dan Thomas Parks memakai gagasan itu berulang-ulang, dengan cara tukar titik dari Evgeny Remez: ¦ In 1972 James McClellan and Thomas Parks applied that idea repeatedly, using Evgeny Remez’s method of exchanging points:
* **Tebak.** Pilih $L+2$ titik di kedua pita. ¦ **Guess.** Choose $L+2$ points in the two bands.
* **Selesaikan.** Cari $a_0, \dots, a_L$ dan $\delta$ dari $L+2$ persamaan linear $A(\omega_i) + \frac{(-1)^i\delta}{W(\omega_i)} = H_d(\omega_i)$. Galatnya lalu tepat $\pm\delta$ di titik-titik itu. ¦ **Solve.** Find $a_0, \dots, a_L$ and $\delta$ from the $L+2$ linear equations $A(\omega_i) + \frac{(-1)^i\delta}{W(\omega_i)} = H_d(\omega_i)$. The error is then exactly $\pm\delta$ at those points.
* **Tukar.** Di tempat lain galatnya lebih besar. Cari puncak yang sebenarnya, pindahkan titiknya ke sana, dan ulangi. ¦ **Exchange.** Elsewhere the error is larger. Find its true peaks, move the points there, and repeat.
. Menurut teorema tadi $\lvert\delta\rvert$ adalah batas bawah untuk galat optimalnya. Di setiap putaran ia naik, sampai bertemu dengan galat terbesarnya. ¦ By that theorem $\lvert\delta\rvert$ is a lower bound for the optimal error. In every round it rises, until it meets the largest error.
$ remez.py
> remez
. Programnya hanya butuh lima putaran. Di putaran ketiga kita sudah tahu bahwa hasilnya paling jauh 8% dari yang optimal, padahal kita belum pernah melihat yang optimal. ¦ The program needs only five rounds. In the third round we already know that the result is within 8% of the optimum, although we have never seen the optimum.
& equiripple Galat sebuah filter 21 koefisien di pita lolos dan pita henti: yang optimal dibandingkan dengan jendela Kaiser yang sama panjang. Cari $\beta$ terbaik yang bisa kamu temukan. ¦ The error of a 21-coefficient filter in passband and stopband: the optimal one compared with a Kaiser window of the same length. Look for the best $\beta$ you can find.
{= Keluaran programnya menunjukkan $L = 10$ dan 12 alternasi. Sebutkan letaknya, dan jelaskan mengapa sebuah low-pass tidak mungkin punya lebih dari $L + 3$. ¦ The program’s output shows $L = 10$ and 12 alternations. Say where they lie, and explain why a low-pass can never have more than $L + 3$.
. **Calon di dalam pita.** Sebuah puncak butuh $\frac{dA}{d\omega} = -\sin\omega\,P'(\cos\omega) = 0$. Itu terjadi di 0, di $\pi$, dan di paling banyak $L-1$ titik di antaranya, karena $P'$ berderajat $L-1$. Jadi ada paling banyak $L+1$ calon. ¦ **Candidates inside the bands.** A peak needs $\frac{dA}{d\omega} = -\sin\omega\,P'(\cos\omega) = 0$. That happens at 0, at $\pi$, and at no more than $L-1$ points in between, because $P'$ has degree $L-1$. So there are at most $L+1$ candidates.
. **Calon di tepi pita.** Tepi $\omega_p$ dan $\omega_s$ menambah 2, karena di sana galatnya terpotong dan tidak perlu mendatar. Totalnya paling banyak $L+3$. ¦ **Candidates at the band edges.** The edges $\omega_p$ and $\omega_s$ add 2, because there the error is cut off and need not level out. In total at most $L+3$.
. **Artinya.** Yang wajib hanya $L+2$. Jadi filter optimal kehilangan paling banyak satu calon, dan kedua tepi pita selalu ada di antaranya. ¦ **What it means.** Only $L+2$ are required. So an optimal filter misses at most one candidate, and both band edges are always among them.
}
# Berapa panjangnya ¦ How long it must be
. Kaiser juga memberi rumus perkiraan untuk filter optimal. Dengan $\delta_p$ galat yang diizinkan di pita lolos dan $\delta_s$ di pita henti: ¦ Kaiser also gave an estimate for optimal filters. With $\delta_p$ the error allowed in the passband and $\delta_s$ in the stopband:
= M \approx \frac{-10\log_{10}(\delta_p\delta_s) - 13}{2.324\,\Delta\omega}
{= Pita lolos boleh meleset 5% ($\delta_p = 0.05$), pita henti butuh 60 dB ($\delta_s = 0.001$), dan $\Delta\omega = 0.1\pi$. Bandingkan filter optimal dengan jendela Kaiser. ¦ The passband may be off by 5% ($\delta_p = 0.05$), the stopband needs 60 dB ($\delta_s = 0.001$), and $\Delta\omega = 0.1\pi$. Compare the optimal filter with a Kaiser window.
. **Optimal.** $-10\log_{10}(5\times10^{-5}) = 43.0$, jadi $M \approx \frac{30.0}{0.7301} = 41$. ¦ **Optimal.** $-10\log_{10}(5\times10^{-5}) = 43.0$, so $M \approx \frac{30.0}{0.7301} = 41$.
. **Kaiser.** Jendela tidak bisa membedakan kedua pita, jadi ia harus memenuhi 60 dB di mana-mana: $M = 72.4$, dibulatkan ke 73. Keuntungan terbesar datang dari spesifikasi yang tidak seimbang. ¦ **Kaiser.** A window cannot treat the two bands differently, so it must meet 60 dB everywhere: $M = 72.4$, rounded up to 73. The largest gain comes from an unbalanced specification.
. **Ingat bahwa ini perkiraan.** Untuk filter pendek di program di atas rumusnya meramalkan 42 dB, padahal yang didapat 38.9 dB. Mulailah dari rumusnya, lalu tambah $M$ sampai cukup. ¦ **Remember that this is an estimate.** For the short filter in the program above the formula predicts 42 dB, while 38.9 dB is what we get. Start from the formula, then raise $M$ until it is enough.
}
# Ringkasan ¦ Summary
| Hasil ¦ Result | Arti ¦ Meaning |
| $A(\omega) = P(\cos\omega)$ | FIR simetris adalah polinom berderajat $L = \frac M2$ ¦ A symmetric FIR is a polynomial of degree $L = \frac M2$ |
| $L+2$ alternasi ¦ $L+2$ alternations | Tanda filter optimal ¦ The mark of the optimal filter |
| $\min e_i \le \lVert E_{opt}\rVert$ | Batas bawah yang bisa dihitung kapan saja ¦ A lower bound that can be computed at any time |
| Algoritma Remez ¦ The Remez algorithm | Memindahkan titik ke puncak sampai galatnya rata ¦ Moves points to the peaks until the error is even |
| $\delta_p\delta_s$ | Hanya hasil kali ini yang menentukan panjangnya ¦ Only this product determines the length |
# Tantangan ¦ Challenges
{ **Garis untuk sebuah parabola.** Cari garis lurus $a + bx$ yang meminimalkan galat terbesar terhadap $x^2$ di $[0, 1]$, dan buktikan bahwa garis itu optimal. ¦ **A line for a parabola.** Find the straight line $a + bx$ that minimises the largest error against $x^2$ on $[0, 1]$, and prove that it is optimal.
. **Langkah 1: berapa alternasi.** Derajatnya 1, jadi butuh 3 alternasi: di 0, di sebuah titik tengah $t$, dan di 1. Galat $E = x^2 - a - bx$ di sana harus $+\delta$, $-\delta$, $+\delta$. ¦ **Step 1: how many alternations.** The degree is 1, so 3 alternations are needed: at 0, at an interior point $t$, and at 1. There the error $E = x^2 - a - bx$ must be $+\delta$, $-\delta$, $+\delta$.
. **Langkah 2: selesaikan.** $E(0) = E(1)$ memberi $-a = 1 - a - b$, jadi $b = 1$. Puncaknya di $2t - 1 = 0$, jadi $t = \tfrac12$. Lalu $E(\tfrac12) = -\tfrac14 - a$ harus sama dengan $-E(0) = a$, sehingga $a = -\tfrac18$ dan $\delta = \tfrac18$. ¦ **Step 2: solve.** $E(0) = E(1)$ gives $-a = 1 - a - b$, so $b = 1$. The peak is at $2t - 1 = 0$, so $t = \tfrac12$. Then $E(\tfrac12) = -\tfrac14 - a$ must equal $-E(0) = a$, so $a = -\tfrac18$ and $\delta = \tfrac18$.
. **Artinya.** Garisnya $x - \tfrac18$, dengan galat $\tfrac18$ yang bergantian di tiga titik, jadi optimal menurut teoremanya. $\blacksquare$ Kuadrat terkecil memberi $x - \tfrac16$, dengan galat terbesar $\tfrac16$. ¦ **What it means.** The line is $x - \tfrac18$, with an error $\tfrac18$ alternating at three points, so it is optimal by the theorem. $\blacksquare$ Least squares gives $x - \tfrac16$, with largest error $\tfrac16$.
}
{ **Orde yang ganjil.** Tunjukkan bahwa low-pass optimal dengan $M$ **ganjil** bisa dicari dengan mesin yang sama. ¦ **An odd order.** Show that the optimal low-pass with **odd** $M$ can be found with the same machinery.
. **Langkah 1: keluarkan satu faktor.** Untuk $M$ ganjil $A(\omega) = \sum b_k\cos(\omega(k-\tfrac12))$. Setiap sukunya nol di $\pi$, dan rumus jumlah kosinus menunjukkan bahwa semuanya memuat faktor $\cos\frac\omega2$. Jadi $A = \cos\frac\omega2\cdot P(\cos\omega)$ dengan $P$ berderajat $\frac{M-1}{2}$. ¦ **Step 1: take out a factor.** For odd $M$, $A(\omega) = \sum b_k\cos(\omega(k-\tfrac12))$. Every term is zero at $\pi$, and the cosine addition formula shows that all contain the factor $\cos\frac\omega2$. So $A = \cos\frac\omega2\cdot P(\cos\omega)$ with $P$ of degree $\frac{M-1}{2}$.
. **Langkah 2: pindahkan faktornya.** ¦ **Step 2: move the factor.**
= E = W\left(H_d - \cos\tfrac\omega2\,P\right) = W\cos\tfrac\omega2\left(\frac{H_d}{\cos\frac\omega2} - P\right)
. **Artinya.** Ini masalah semula dengan bobot baru $W\cos\frac\omega2$ dan sasaran baru $H_d/\cos\frac\omega2$. Di $\omega = \pi$ bobotnya nol, jadi pita hentinya diambil sampai sedikit di bawah $\pi$. ¦ **What it means.** This is the original problem with a new weight $W\cos\frac\omega2$ and a new target $H_d/\cos\frac\omega2$. At $\omega = \pi$ the weight is zero, so the stopband is taken to just below $\pi$.
}
{ **Menukar ketelitian.** Pemesan meminta redaman pita henti 20 dB lebih baik, dan rela kalau pita lolosnya 10 kali lebih buruk. Berapa tambahan panjang filternya? ¦ **Trading precision.** A customer asks for 20 dB more stopband attenuation, and accepts a passband that is 10 times worse. How much longer must the filter be?
. **Langkah 1: lihat rumusnya.** Hanya hasil kali $\delta_p\delta_s$ yang muncul. $\delta_s$ turun 10 kali dan $\delta_p$ naik 10 kali, jadi hasil kalinya tetap dan $M$ **tidak berubah**. ¦ **Step 1: look at the formula.** Only the product $\delta_p\delta_s$ appears. $\delta_s$ falls 10 times and $\delta_p$ rises 10 times, so the product is unchanged and $M$ **stays the same**.
. **Langkah 2: ubah bobotnya.** Pakai $W = \frac{\delta_s}{\delta_p}$ di pita lolos dan 1 di pita henti. ¦ **Step 2: change the weight.** Use $W = \frac{\delta_s}{\delta_p}$ in the passband and 1 in the stopband.
}
? Sebuah FIR simetris punya 31 koefisien. Berapa alternasi yang sedikitnya dimiliki filter optimalnya? ¦ A symmetric FIR has 31 coefficients. How many alternations must the optimal filter have at least?
+ 17
- 15
- 31
- 16
^ $M = 30$, jadi $L = 15$ dan $L + 2 = 17$. ¦ $M = 30$, so $L = 15$ and $L + 2 = 17$.
? Apa yang diminimalkan metode Parks-McClellan? ¦ What does the Parks-McClellan method minimise?
+ Galat berbobot yang terbesar ¦ The largest weighted error
- Jumlah kuadrat galatnya ¦ The sum of the squared errors
- Panjang filternya ¦ The length of the filter
- Tunda filternya ¦ The delay of the filter
^ Ukurannya norma maksimum, bukan kuadrat terkecil. ¦ The measure is the maximum norm, not least squares.
? Bagaimana pita transisi diperlakukan di masalah ini? ¦ How is the transition band treated in this problem?
+ Tidak ikut dihitung sama sekali ¦ It is not counted at all
- Diberi bobot 1 ¦ It gets the weight 1
- Harus berupa garis lurus ¦ It must be a straight line
- Harus bernilai nol ¦ It must be zero
^ Karena itu pada filter band-pass kadang muncul puncak yang aneh di sana. ¦ That is why strange peaks sometimes appear there in band-pass filters.
? Apa arti $\delta$ di sebuah langkah algoritma Remez? ¦ What does $\delta$ mean in a step of the Remez algorithm?
+ Batas bawah untuk galat optimal ¦ A lower bound for the optimal error
- Batas atas untuk galat optimal ¦ An upper bound for the optimal error
- Galat rata-rata ¦ The mean error
- Selalu galat yang terbesar ¦ Always the largest error
^ Ini teorema de la Vallée Poussin, karena galatnya bergantian $\pm\delta$ di $L+2$ titik. ¦ This is de la Vallée Poussin’s theorem, because the error alternates as $\pm\delta$ at $L+2$ points.
? Bagaimana jendela Kaiser dibandingkan dengan filter optimal yang sama panjang? ¦ How does a Kaiser window compare with the optimal filter of the same length?
+ Galat terbesarnya lebih besar ¦ Its largest error is larger
- Sama baiknya ¦ It is equally good
- Lebih baik di tepi pita ¦ It is better at the band edge
- Tidak punya fase lurus ¦ It has no linear phase
^ Filter optimal hanya ada satu, dan galat jendela Kaiser tidak rata. ¦ There is only one optimal filter, and the error of a Kaiser window is not even.
? Lebar transisi $\Delta\omega$ dibuat mendekati nol. Apa yang terjadi pada $M$ yang dibutuhkan? ¦ The transition width $\Delta\omega$ is made to approach zero. What happens to the $M$ required?
+ Menuju tak hingga ¦ It goes to infinity
- Menuju sebuah konstanta ¦ It goes to a constant
- Menuju nol ¦ It goes to zero
- Hanya bergantung pada redamannya ¦ It depends only on the attenuation
^ Sebuah polinom kontinu, jadi tidak bisa meloncat. ¦ A polynomial is continuous, so it cannot jump.
`),
];
