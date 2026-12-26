// Digital signal processing: quantisation, sampling rates, phase and filter design. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FILTERS = [
lesson('kuantisasi', 'dsp', 'ADC, DAC, dan kuantisasi ¦ ADCs, DACs and quantisation', 'Tiap bit bernilai 6 dB. Dari mana angka itu, dan kapan ia bohong. ¦ Every bit is worth 6 dB. Where that number comes from, and when it lies.', String.raw`
. Sampling membuat waktu diskrit tanpa kehilangan apa pun, asal sinyalnya terbatas pita. Komputer juga butuh **nilai** yang diskrit, dan di sini selalu ada yang hilang. Pembulat dengan $B$ bit dan rentang $\pm X_m$ punya langkah ¦ Sampling makes time discrete without losing anything, provided the signal is band-limited. A computer also needs discrete **values**, and here something is always lost. A rounder with $B$ bits and range $\pm X_m$ has the step
= \Delta = \frac{2X_m}{2^B}, \qquad \hat x[n] = Q(x[n]) = x[n] + e[n], \qquad -\frac\Delta2 < e[n] \le \frac\Delta2
. Pembulatan itu nggak linear. Tapi kalau sinyalnya cukup sibuk, galat $e[n]$ berperilaku seperti derau yang ditambahkan, dan semua alat linear bisa dipakai lagi. ¦ Rounding is nonlinear. But if the signal is busy enough, the error $e[n]$ behaves like added noise, and all the linear tools work again.
# Enam desibel per bit ¦ Six decibels per bit
{! Daya galat kuantisasi adalah $\Delta^2/12$, dan sinus skala penuh punya $\mathrm{SNR} = 6.02B + 1.76$ dB. ¦ The power of the quantisation error is $\Delta^2/12$, and a full-scale sine has $\mathrm{SNR} = 6.02B + 1.76$ dB.
. **Asumsi:** $e[n]$ tersebar seragam di $(-\frac\Delta2, \frac\Delta2]$, nggak berkorelasi dengan $x$, dan sinyalnya nggak terpotong. ¦ **Assumption:** $e[n]$ is uniform on $(-\frac\Delta2, \frac\Delta2]$, uncorrelated with $x$, and the signal is never clipped.
= \sigma_e^2 = \int_{-\Delta/2}^{\Delta/2}\frac{e^2}{\Delta}\,de = \frac{1}{\Delta}\cdot\frac{2}{3}\left(\frac\Delta2\right)^3 = \frac{\Delta^2}{12}
. Sinus beramplitudo $X_m$ punya daya $\frac{X_m^2}{2}$, dan $\Delta^2 = \frac{4X_m^2}{2^{2B}}$: ¦ A sine of amplitude $X_m$ has power $\frac{X_m^2}{2}$, and $\Delta^2 = \frac{4X_m^2}{2^{2B}}$:
= \mathrm{SNR} = \frac{X_m^2/2}{\Delta^2/12} = \frac32\cdot2^{2B} \quad\Rightarrow\quad 10\log_{10}\frac32 + 20B\log_{10}2 = 1.76 + 6.02B \qquad\blacksquare
. **Batas berlakunya:** sinyal konstan, sinyal yang lebih kecil dari $\Delta$, atau sinus yang periodenya bilangan bulat sampel melanggar asumsinya. Galatnya lalu berulang dan muncul sebagai **harmonik**, bukan derau. ¦ **Where it stops:** constant signals, signals smaller than $\Delta$, or sines with a whole-number period break the assumption. The error then repeats and shows up as **harmonics**, not noise.
}
{= Musik butuh ruang: anggap simpangan bakunya $\sigma_x = X_m/4$. Berapa SNR di 16 bit, dan berapa bit supaya 100 dB? ¦ Music needs headroom: take its standard deviation as $\sigma_x = X_m/4$. What is the SNR at 16 bits, and how many bits give 100 dB?
= \mathrm{SNR} = \frac{12\sigma_x^2}{\Delta^2} = 3\cdot2^{2B}\left(\frac{\sigma_x}{X_m}\right)^2 \;\Rightarrow\; 6.02B + 4.77 - 20\log_{10}\frac{X_m}{\sigma_x}
. Dengan rasio 4: $96.3 + 4.8 - 12.0 = 89.1$ dB. Untuk 100 dB: $B \ge \frac{100 + 7.27}{6.02} = 17.8$, jadi 18 bit. Ruang kosong 12 dB memakan dua bit. ¦ With a ratio of 4: $96.3 + 4.8 - 12.0 = 89.1$ dB. For 100 dB: $B \ge \frac{100 + 7.27}{6.02} = 17.8$, so 18 bits. The 12 dB of headroom costs two bits.
}
# Derau yang sengaja ditambahkan ¦ Noise added on purpose
. Program ini mengukur SNR sungguhan. Bagian akhirnya menunjukkan sesuatu yang aneh: sinus yang lebih kecil dari setengah langkah hilang total, lalu **muncul lagi** setelah ditambah derau. ¦ This program measures real SNRs. The end shows something strange: a sine smaller than half a step vanishes completely, then **reappears** once noise is added.
$ kuantisasi.py
> kuantisasi
{! Kalau derau $d$ yang seragam di $(-\frac\Delta2, \frac\Delta2)$ ditambahkan sebelum pembulatan, rata-rata keluarannya tepat $x$: $E[Q(x + d)] = x$. ¦ If noise $d$, uniform on $(-\frac\Delta2, \frac\Delta2)$, is added before rounding, the mean output is exactly $x$: $E[Q(x + d)] = x$.
. **Asumsi:** $d$ bebas dari $x$, dan nggak ada pemotongan. ¦ **Assumption:** $d$ is independent of $x$, and nothing clips.
. Tulis $x = (m + f)\Delta$ dengan $m$ bulat dan $0 \le f < 1$. $Q(x+d)$ hanya bisa $m\Delta$ atau $(m+1)\Delta$. Ia naik kalau $f\Delta + d \ge \frac\Delta2$, yaitu $d \ge (\frac12 - f)\Delta$. Peluangnya panjang selang $\left[(\frac12-f)\Delta, \frac\Delta2\right]$ dibagi $\Delta$, tepat $f$. ¦ Write $x = (m + f)\Delta$ with $m$ a whole number and $0 \le f < 1$. $Q(x+d)$ can only be $m\Delta$ or $(m+1)\Delta$. It rounds up if $f\Delta + d \ge \frac\Delta2$, that is, $d \ge (\frac12 - f)\Delta$. The probability is the length of $\left[(\frac12-f)\Delta, \frac\Delta2\right]$ divided by $\Delta$, exactly $f$.
= E[Q(x+d)] = (1-f)\,m\Delta + f\,(m+1)\Delta = (m+f)\Delta = x \qquad\blacksquare
. **Batas berlakunya:** rata-ratanya benar, tapi **variansinya** $f(1-f)\Delta^2$ masih bergantung pada $x$, dan telinga mendengarnya sebagai derau yang naik turun. Derau segitiga (jumlah dua derau seragam, seperti di program) membuat variansinya tetap juga. ¦ **Where it stops:** the mean is right, but the **variance** $f(1-f)\Delta^2$ still depends on $x$, and the ear hears that as noise that pulses. Triangular noise (the sum of two uniform ones, as in the program) makes the variance constant too.
}
# Batas dari jam ¦ The limit set by the clock
{= ADC 12 bit dipakai untuk sinus 10 MHz. Seberapa tepat waktunya harus dijaga supaya getaran jam nggak merusak SNR? ¦ A 12-bit ADC digitises a 10 MHz sine. How precise must its timing be so that clock jitter does not spoil the SNR?
. Galat waktu $\delta$ memberi galat nilai $x'(t)\,\delta$. Untuk $A\sin2\pi ft$ dayanya $\frac{(2\pi fA)^2}{2}\sigma_t^2$. Bagi dengan daya sinyal $\frac{A^2}{2}$: ¦ A timing error $\delta$ gives a value error $x'(t)\,\delta$. For $A\sin2\pi ft$ its power is $\frac{(2\pi fA)^2}{2}\sigma_t^2$. Divide by the signal power $\frac{A^2}{2}$:
= \mathrm{SNR}_{\text{jitter}} = -20\log_{10}(2\pi f\sigma_t)
. Untuk 74 dB: $\sigma_t = \frac{10^{-3.7}}{2\pi\cdot10^7} = 3.2$ ps. Cahaya hanya bergerak 1 mm dalam waktu itu. Perhatikan bahwa jumlah bit nggak muncul: di frekuensi tinggi, jamnya yang menentukan. ¦ For 74 dB: $\sigma_t = \frac{10^{-3.7}}{2\pi\cdot10^7} = 3.2$ ps. Light travels only 1 mm in that time. Note that the number of bits does not appear: at high frequency the clock decides.
}
# Tantangan ¦ Challenges
{ Berapa kali lebih cepat harus menyampel supaya ADC 12 bit setara 16 bit, hanya dengan low-pass setelahnya? ¦ How much faster must you sample for a 12-bit ADC to match 16 bits, using only a low-pass afterwards?
. Daya galat total tetap $\frac{\Delta^2}{12}$, tapi tersebar rata di $0$ sampai $\frac{f_s}{2}$. Kalau lajunya $M$ kali lebih tinggi, low-pass digital membuang $1 - \frac1M$ bagiannya: SNR naik $10\log_{10}M$. ¦ The total error power stays $\frac{\Delta^2}{12}$, but is spread evenly over $0$ to $\frac{f_s}{2}$. At $M$ times the rate, a digital low-pass removes a fraction $1 - \frac1M$: the SNR rises by $10\log_{10}M$.
. Satu bit adalah 6.02 dB, jadi $M = 4$ per bit. Empat bit perlu $4^4 = 256$ kali. Terlalu mahal kalau cuma begini. Karena itu ADC audio membentuk deraunya dulu (sigma-delta), yang memindahkan derau ke frekuensi tinggi. ¦ One bit is 6.02 dB, so $M = 4$ per bit. Four bits need a factor $4^4 = 256$. Too expensive on its own. That is why audio ADCs shape the noise first (sigma-delta), pushing it to high frequencies.
}
{ Filter $y[n] = ay[n-1] + x[n]$ membulatkan hasil kalinya tiap langkah. Berapa bit yang hilang untuk $a = 0.99$? ¦ The filter $y[n] = ay[n-1] + x[n]$ rounds its product at every step. How many bits are lost for $a = 0.99$?
. Pembulatan menambah derau $e[n]$ tepat di tempat masukan, jadi ia melewati filter yang sama: $\sigma^2 = \frac{\Delta^2}{12}\sum h^2 = \frac{\Delta^2}{12}\cdot\frac{1}{1-a^2}$. ¦ Rounding adds noise $e[n]$ exactly where the input enters, so it passes through the same filter: $\sigma^2 = \frac{\Delta^2}{12}\sum h^2 = \frac{\Delta^2}{12}\cdot\frac{1}{1-a^2}$.
. $\frac{1}{1-0.9801} = 50.3$, yaitu 17.0 dB atau **2.8 bit**. Kutub yang makin dekat ke lingkaran satuan makin memperkuat deraunya sendiri. ¦ $\frac{1}{1-0.9801} = 50.3$, that is, 17.0 dB or **2.8 bits**. The closer a pole is to the unit circle, the more it amplifies its own noise.
}
{ Sinus skala penuh dengan $f = f_s/4$ dan fase $45°$ dikuantisasi. Tunjukkan bahwa rumus SNR-nya bisa salah tak terhingga jauh. ¦ A full-scale sine with $f = f_s/4$ and phase $45°$ is quantised. Show that the SNR formula can be wrong by an unlimited amount.
. Sampelnya hanya $\pm\frac{X_m}{\sqrt2}$, dua nilai. Galatnya selalu $\pm e_0$, dengan $e_0$ satu angka tetap. Kalau amplitudonya diubah sedikit sehingga $\frac{X_m}{\sqrt2}$ jatuh tepat di kelipatan $\Delta$, $e_0 = 0$ dan SNR-nya tak hingga. Kalau jatuh di tengah, $e_0 = \frac\Delta2$ dan daya galatnya $\frac{\Delta^2}{4}$, 4.8 dB lebih buruk dari ramalan. ¦ Its samples are only $\pm\frac{X_m}{\sqrt2}$, two values. The error is always $\pm e_0$ with one fixed number $e_0$. If the amplitude is changed slightly so that $\frac{X_m}{\sqrt2}$ lands on a multiple of $\Delta$, $e_0 = 0$ and the SNR is infinite. If it lands halfway, $e_0 = \frac\Delta2$ and the error power is $\frac{\Delta^2}{4}$, 4.8 dB worse than predicted.
. Karena itu ADC diuji dengan frekuensi yang nggak sekutu dengan $f_s$, supaya semua tingkat dikunjungi. ¦ That is why ADCs are tested at frequencies with no common factor with $f_s$, so that every level gets visited.
}
? ADC 10 bit, sinus skala penuh. SNR idealnya? ¦ A 10-bit ADC with a full-scale sine. The ideal SNR?
+ 62 dB
- 60 dB
- 50 dB
- 100 dB
^ $60.2 + 1.76$.
? Amplitudo sinusnya diturunkan jadi sepersepuluh skala penuh. SNR berubah... ¦ The sine's amplitude is reduced to a tenth of full scale. The SNR changes by...
+ $-20$ dB
- $-10$ dB
- $0$ dB
- $-6$ dB
^ Derau kuantisasi nggak ikut turun, sinyalnya turun 20 dB. ¦ The quantisation noise does not shrink, the signal drops 20 dB.
? Apa yang dilakukan dither? ¦ What does dither do?
+ Menukar distorsi dengan derau yang nggak bergantung pada sinyal ¦ Trades distortion for noise that does not depend on the signal
- Menurunkan daya galat total ¦ Lowers the total error power
- Menambah jumlah bit ADC ¦ Adds bits to the ADC
- Mencegah aliasing ¦ Prevents aliasing
^ Daya galatnya justru naik sedikit. ¦ The error power actually rises a little.
? Oversampling 16 kali, lalu low-pass digital. Dapat berapa bit? ¦ 16 times oversampling, then a digital low-pass. How many bits gained?
+ 2
- 4
- 16
- 1
^ $10\log_{10}16 = 12$ dB.
? Frekuensi masukan dinaikkan 10 kali. SNR yang dibatasi jitter... ¦ The input frequency rises 10 times. The jitter-limited SNR...
+ Turun 20 dB ¦ Falls by 20 dB
- Tetap ¦ Stays the same
- Turun 10 dB ¦ Falls by 10 dB
- Naik 20 dB ¦ Rises by 20 dB
^ Kemiringan sinus sebanding dengan $f$. ¦ The slope of a sine is proportional to $f$.
? Rentang $\pm2$ V, 8 bit. Besar satu langkah? ¦ Range $\pm2$ V, 8 bits. The size of one step?
+ 15.6 mV
- 7.8 mV
- 31.3 mV
- 4 mV
^ $\frac{4}{256}$ V.
`),

lesson('ubah-laju', 'dsp', 'Mengubah laju sampling ¦ Changing the sampling rate', 'Dari 44.1 ke 48 kHz tanpa kembali ke analog. ¦ From 44.1 to 48 kHz without going back to analogue.', String.raw`
. CD memakai 44.1 kHz, video memakai 48 kHz. Menyatukannya butuh dua operasi sederhana dan satu filter. **Desimasi** membuang: $x_d[n] = x[Mn]$. **Ekspansi** menyisipkan nol: $x_e[n] = x[n/L]$ kalau $L$ membagi $n$, selain itu 0. Keduanya linear tapi berubah terhadap waktu, jadi nggak punya respons frekuensi. Spektrumnya masih bisa dihitung. ¦ CDs use 44.1 kHz, video uses 48 kHz. Joining them takes two simple operations and one filter. **Decimation** throws away: $x_d[n] = x[Mn]$. **Expansion** inserts zeros: $x_e[n] = x[n/L]$ if $L$ divides $n$, otherwise 0. Both are linear but time-varying, so they have no frequency response. Their spectra can still be worked out.
# Membuang sampel ¦ Throwing samples away
{! Spektrum setelah desimasi adalah rata-rata $M$ salinan yang direntangkan: $X_d(e^{j\omega}) = \frac1M\sum_{k=0}^{M-1}X\!\left(e^{j(\omega-2\pi k)/M}\right)$. ¦ The spectrum after decimation is the average of $M$ stretched copies: $X_d(e^{j\omega}) = \frac1M\sum_{k=0}^{M-1}X\!\left(e^{j(\omega-2\pi k)/M}\right)$.
. **Asumsi:** DTFT dari $x$ ada. ¦ **Assumption:** the DTFT of $x$ exists.
. Kuncinya saringan akar satuan: $\frac1M\sum_{k=0}^{M-1}e^{j2\pi km/M}$ bernilai 1 kalau $M$ membagi $m$ dan 0 kalau nggak (deret geometri). Jadi ¦ The key is the roots-of-unity sieve: $\frac1M\sum_{k=0}^{M-1}e^{j2\pi km/M}$ is 1 if $M$ divides $m$ and 0 otherwise (a geometric series). So
= X_d(e^{j\omega}) = \sum_nx[Mn]e^{-j\omega n} = \sum_mx[m]\left(\frac1M\sum_{k=0}^{M-1}e^{j2\pi km/M}\right)e^{-j\omega m/M}
= = \frac1M\sum_{k=0}^{M-1}\sum_mx[m]\,e^{-jm(\omega-2\pi k)/M} \qquad\blacksquare
. **Batas berlakunya:** salinannya nggak tumpang tindih hanya kalau $X(e^{j\omega}) = 0$ untuk $|\omega| \ge \frac\pi M$. Kalau nggak, saring dulu. Aliasing setelah desimasi nggak bisa diperbaiki. ¦ **Where it stops:** the copies stay apart only if $X(e^{j\omega}) = 0$ for $|\omega| \ge \frac\pi M$. Otherwise filter first. Aliasing after decimation cannot be repaired.
}
& desimasi Spektrum segitiga sebelum dan sesudah desimasi. Selama $M \cdot$ lebar pita di bawah $\pi$, bentuknya hanya merentang. Setelah itu salinannya bertumpuk. ¦ A triangular spectrum before and after decimation. While $M \cdot$ bandwidth stays below $\pi$ the shape only stretches. Beyond that the copies pile up.
# Menyisipkan sampel ¦ Putting samples in
{! Ekspansi memampatkan spektrum, $X_e(e^{j\omega}) = X(e^{j\omega L})$, dan low-pass dengan penguatan $L$ di $\frac\pi L$ mengubahnya jadi interpolasi sinc yang tepat. ¦ Expansion compresses the spectrum, $X_e(e^{j\omega}) = X(e^{j\omega L})$, and a low-pass with gain $L$ and cutoff $\frac\pi L$ turns it into exact sinc interpolation.
. **Asumsi:** $x[n] = x_c(nT)$, tanpa aliasing. ¦ **Assumption:** $x[n] = x_c(nT)$, without aliasing.
= X_e(e^{j\omega}) = \sum_nx_e[n]e^{-j\omega n} = \sum_kx[k]\,e^{-j\omega Lk} = X(e^{j\omega L})
. Di $-\pi$ sampai $\pi$ sekarang ada $L$ salinan: yang asli di $|\omega| < \frac\pi L$ dan $L-1$ **bayangan**. Low-pass membuang bayangannya. Respons impulsnya $L\cdot\frac{\sin(\pi n/L)}{\pi n} = \frac{\sin(\pi n/L)}{\pi n/L}$, jadi ¦ Between $-\pi$ and $\pi$ there are now $L$ copies: the original in $|\omega| < \frac\pi L$ and $L-1$ **images**. The low-pass removes the images. Its impulse response is $L\cdot\frac{\sin(\pi n/L)}{\pi n} = \frac{\sin(\pi n/L)}{\pi n/L}$, so
= x_i[n] = \sum_kx[k]\,\frac{\sin\left(\pi(n-kL)/L\right)}{\pi(n-kL)/L} = x_c\!\left(\frac{nT}{L}\right)
. menurut rumus rekonstruksi di teorema sampling. $\blacksquare$ ¦ by the reconstruction formula of the sampling theorem. $\blacksquare$
. **Batas berlakunya:** filter yang sungguhan punya pita transisi, jadi sedikit bayangan tersisa. Interpolasi garis lurus juga bagian dari kerangka ini: filternya segitiga, yang bayangannya hanya turun seperti $\mathrm{sinc}^2$. ¦ **Where it stops:** a real filter has a transition band, so a little of the images remains. Straight-line interpolation fits the same frame: its filter is a triangle, which suppresses images only like $\mathrm{sinc}^2$.
}
# Rasio pecahan ¦ Fractional ratios
. Untuk faktor $\frac LM$: ekspansi $L$, saring sekali, desimasi $M$. Dua low-pass yang berurutan disatukan jadi satu, dengan $\omega_c = \min\left(\frac\pi L, \frac\pi M\right)$ dan penguatan $L$. Ekspansi harus **duluan**, supaya nggak ada yang terbuang sebelum perlu. ¦ For a factor $\frac LM$: expand by $L$, filter once, decimate by $M$. The two low-passes in a row merge into one, with $\omega_c = \min\left(\frac\pi L, \frac\pi M\right)$ and gain $L$. Expansion must come **first**, so that nothing is thrown away before it has to be.
{= Ubah 48 kHz jadi 32 kHz. Apa $L$, $M$, dan filternya? Apa yang terjadi pada nada 18 kHz? ¦ Turn 48 kHz into 32 kHz. What are $L$, $M$ and the filter? What happens to an 18 kHz tone?
. $\frac{32}{48} = \frac23$: $L = 2$, $M = 3$, laju antara 96 kHz. $\omega_c = \min(\frac\pi2, \frac\pi3) = \frac\pi3$, yaitu 16 kHz di laju antara. Penguatan 2. ¦ $\frac{32}{48} = \frac23$: $L = 2$, $M = 3$, intermediate rate 96 kHz. $\omega_c = \min(\frac\pi2, \frac\pi3) = \frac\pi3$, that is, 16 kHz at the intermediate rate. Gain 2.
. Nada 18 kHz di atas 16 kHz, jadi dibuang filternya. Tanpa filter ia terlipat ke $|18 - 32| = 14$ kHz dan terdengar sumbang. ¦ The 18 kHz tone is above 16 kHz, so the filter removes it. Without the filter it would fold to $|18 - 32| = 14$ kHz and sound out of tune.
}
{= Ubah 44.1 kHz jadi 48 kHz dengan pita lolos sampai 20 kHz dan redaman 80 dB. Berapa panjang filternya, dan berapa perkalian per sampel keluaran? ¦ Turn 44.1 kHz into 48 kHz with a passband up to 20 kHz and 80 dB of attenuation. How long is the filter, and how many multiplications per output sample?
. $\frac{48}{44.1} = \frac{160}{147}$. Laju antaranya $44.1\times160 = 7056$ kHz. Pita transisi 20 sampai 22.05 kHz: $\Delta\omega = 2\pi\frac{2.05}{7056} = 0.001825$. Rumus Kaiser (materi jendela) memberi ¦ $\frac{48}{44.1} = \frac{160}{147}$. The intermediate rate is $44.1\times160 = 7056$ kHz. Transition band from 20 to 22.05 kHz: $\Delta\omega = 2\pi\frac{2.05}{7056} = 0.001825$. Kaiser's formula (window lesson) gives
= M_{\text{FIR}} = \frac{A - 8}{2.285\,\Delta\omega} = \frac{72}{0.004171} \approx 17\,260
. Kedengarannya gila. Tapi dari 160 masukan filter hanya satu yang bukan nol, jadi tiap keluaran hanya butuh $\frac{17260}{160} \approx 108$ perkalian. Sampel yang akan dibuang nggak perlu dihitung sama sekali. ¦ That sounds insane. But only one in 160 filter inputs is nonzero, so each output needs just $\frac{17260}{160} \approx 108$ multiplications. Samples that will be thrown away need not be computed at all.
}
# Tantangan ¦ Challenges
{ Kapan ekspansi $L$ dan desimasi $M$ boleh ditukar urutannya? Buktikan. ¦ When may expansion by $L$ and decimation by $M$ be swapped? Prove it.
. **Ekspansi dulu:** $v[n] = x_e[Mn]$, yaitu $x[Mn/L]$ kalau $L \mid Mn$, selain itu 0. **Desimasi dulu:** $w[n] = x[Mn/L]$ kalau $L \mid n$, selain itu 0. ¦ **Expand first:** $v[n] = x_e[Mn]$, which is $x[Mn/L]$ if $L \mid Mn$, otherwise 0. **Decimate first:** $w[n] = x[Mn/L]$ if $L \mid n$, otherwise 0.
. Keduanya sama persis kalau "$L \mid Mn$" setara dengan "$L \mid n$" untuk semua $n$. Itu benar kalau $\gcd(L, M) = 1$. Kalau $g = \gcd(L,M) > 1$, ambil $n = L/g$: $L \mid Mn$ tapi $L \nmid n$. Jadi syaratnya: **relatif prima**. $\blacksquare$ ¦ They agree exactly if "$L \mid Mn$" is equivalent to "$L \mid n$" for all $n$. That holds if $\gcd(L, M) = 1$. If $g = \gcd(L,M) > 1$, take $n = L/g$: $L \mid Mn$ but $L \nmid n$. So the condition is: **coprime**. $\blacksquare$
}
{ Low-pass setengah pita memenuhi $H(e^{j\omega}) + H(e^{j(\pi-\omega)}) = 1$ dengan $h$ real genap. Buktikan bahwa hampir separuh koefisiennya nol. ¦ A half-band low-pass satisfies $H(e^{j\omega}) + H(e^{j(\pi-\omega)}) = 1$ with $h$ real and even. Prove that nearly half its coefficients are zero.
. $H$ genap, jadi $H(e^{j(\pi-\omega)}) = H(e^{j(\omega-\pi)})$, yang merupakan transformasi $(-1)^nh[n]$. Syaratnya di waktu: $h[n]\left(1 + (-1)^n\right) = \delta[n]$. ¦ $H$ is even, so $H(e^{j(\pi-\omega)}) = H(e^{j(\omega-\pi)})$, which is the transform of $(-1)^nh[n]$. In time the condition reads $h[n]\left(1 + (-1)^n\right) = \delta[n]$.
. Untuk $n$ genap: $2h[n] = \delta[n]$, jadi $h[0] = \tfrac12$ dan $h[\pm2] = h[\pm4] = \dots = 0$. $\blacksquare$ Karena itu mengubah laju dengan faktor 2 hampir separuh harga, dan orang suka menyusun $M = 2^k$ dari tahap-tahap setengah pita. ¦ For even $n$: $2h[n] = \delta[n]$, so $h[0] = \tfrac12$ and $h[\pm2] = h[\pm4] = \dots = 0$. $\blacksquare$ That is why changing the rate by 2 costs nearly half, and why people build $M = 2^k$ from half-band stages.
}
{ $x[n] = \cos(0.7\pi n)$ didesimasi 3 tanpa filter. Frekuensi keluarannya? Lalu cari masukan lain yang memberi keluaran persis sama. ¦ $x[n] = \cos(0.7\pi n)$ is decimated by 3 without a filter. What is the output frequency? Then find another input with exactly the same output.
. $x[3n] = \cos(2.1\pi n) = \cos(0.1\pi n)$. Nada tinggi jadi nada yang sangat rendah. ¦ $x[3n] = \cos(2.1\pi n) = \cos(0.1\pi n)$. A high tone becomes a very low one.
. Yang memberi keluaran sama: $3\omega = \pm0.1\pi + 2\pi k$, jadi $\omega = \frac{0.1\pi}{3}$, $\frac{1.9\pi}{3} = 0.633\pi$, dan $0.7\pi$. Tiga frekuensi untuk $M = 3$, persis tiga salinan di rumusnya. ¦ Those with the same output satisfy $3\omega = \pm0.1\pi + 2\pi k$, so $\omega = \frac{0.1\pi}{3}$, $\frac{1.9\pi}{3} = 0.633\pi$ and $0.7\pi$. Three frequencies for $M = 3$, exactly the three copies in the formula.
}
? $x$ terbatas pita di $\frac\pi5$. Desimasi terbesar tanpa aliasing? ¦ $x$ is band-limited to $\frac\pi5$. The largest decimation without aliasing?
+ 5
- 10
- 2
- 4
^ $M\cdot\frac\pi5 \le \pi$.
? Setelah ekspansi $L = 4$, berapa bayangan yang harus dibuang di $(-\pi, \pi]$? ¦ After expansion by $L = 4$, how many images must be removed in $(-\pi, \pi]$?
+ 3
- 4
- 1
- 8
^ $L$ salinan, satu di antaranya yang asli. ¦ $L$ copies, one of which is the original.
? Dari 32 kHz ke 48 kHz: $L/M$? ¦ From 32 kHz to 48 kHz: $L/M$?
+ $3/2$
- $2/3$
- $4/3$
- $3/4$
^ $\frac{48}{32}$.
? Kenapa ekspansi dilakukan sebelum desimasi? ¦ Why does expansion come before decimation?
+ Supaya pita sinyal nggak terpotong lebih dari yang perlu ¦ So that the band is not cut more than necessary
- Supaya lebih sedikit hitungan ¦ To save computation
- Karena desimasi nggak linear ¦ Because decimation is nonlinear
- Urutannya bebas dengan filter di mana pun ¦ The order is free wherever the filter is
^ Kalau desimasi duluan, pitanya sudah dibatasi $\frac\pi M$ walaupun laju akhirnya lebih tinggi. ¦ Decimating first already limits the band to $\frac\pi M$ even when the final rate is higher.
? Penguatan filter interpolasi harus $L$ karena... ¦ The interpolation filter needs gain $L$ because...
+ Hanya satu dari $L$ sampel yang bukan nol ¦ Only one sample in $L$ is nonzero
- Filternya punya $L$ koefisien ¦ The filter has $L$ coefficients
- Spektrumnya jadi $L$ kali lebih lebar ¦ The spectrum becomes $L$ times wider
- Supaya stabil ¦ For stability
^ Rata-rata sinyal turun $L$ kali saat nol disisipkan. ¦ Inserting zeros lowers the mean of the signal $L$ times.
? $x[2n]$ dan $x[2n+1]$ sama-sama diketahui. Apa $x$ bisa dipulihkan? ¦ Both $x[2n]$ and $x[2n+1]$ are known. Can $x$ be recovered?
+ Ya, tepat, walaupun masing-masing mengalami aliasing ¦ Yes, exactly, even though each one is aliased
- Nggak, keduanya kena aliasing ¦ No, both are aliased
- Hanya kalau $x$ terbatas pita ¦ Only if $x$ is band-limited
- Hanya bagian genapnya ¦ Only its even part
^ Aliasing-nya saling hapus. Ini dasar bank filter dan FFT. ¦ The aliasing cancels. This is the basis of filter banks and the FFT.
`),

lesson('tunda-grup', 'dsp', 'Fase dan tunda grup ¦ Phase and group delay', 'Dua filter dengan besar yang sama persis bisa terdengar berbeda. ¦ Two filters with exactly the same magnitude can sound different.', String.raw`
. Besar $|H|$ mengatakan seberapa kuat tiap frekuensi keluar. Fase mengatakan **kapan**. Fase yang lurus, $-\omega n_0$, hanya menunda semuanya sebanyak $n_0$. Kemiringan fase di satu frekuensi disebut tunda grup: ¦ The magnitude $|H|$ says how strongly each frequency comes out. The phase says **when**. A straight-line phase, $-\omega n_0$, merely delays everything by $n_0$. The slope of the phase at one frequency is the group delay:
= \tau(\omega) = -\frac{d}{d\omega}\angle H(e^{j\omega})
{! Paket $x[n] = s[n]\cos\omega_0n$ dengan selubung $s$ yang lambat keluar sebagai $|H(e^{j\omega_0})|\,s[n - \tau(\omega_0)]\cos(\omega_0n + \phi_0)$: selubungnya tertunda sebesar tunda grup. ¦ A packet $x[n] = s[n]\cos\omega_0n$ with a slow envelope $s$ comes out as $|H(e^{j\omega_0})|\,s[n - \tau(\omega_0)]\cos(\omega_0n + \phi_0)$: its envelope is delayed by the group delay.
. **Asumsi:** spektrum $s$ begitu sempit sehingga $|H|$ konstan dan fasenya lurus di sekitar $\omega_0$; $h$ real. ¦ **Assumption:** the spectrum of $s$ is so narrow that $|H|$ is constant and the phase straight around $\omega_0$; $h$ is real.
. Di dekat $\omega_0$: $\angle H \approx \phi_0 - \tau(\omega - \omega_0)$. Bagian $\tfrac12s[n]e^{j\omega_0n}$ punya spektrum $\tfrac12S(e^{j(\omega-\omega_0)})$, jadi keluarannya ¦ Near $\omega_0$: $\angle H \approx \phi_0 - \tau(\omega - \omega_0)$. The part $\tfrac12s[n]e^{j\omega_0n}$ has spectrum $\tfrac12S(e^{j(\omega-\omega_0)})$, so its output is
= \tfrac12|H|\,e^{j\phi_0}\,S(e^{j(\omega-\omega_0)})\,e^{-j\tau(\omega-\omega_0)} \;\longleftrightarrow\; \tfrac12|H|\,e^{j\phi_0}\,s[n-\tau]\,e^{j\omega_0n}
. karena faktor $e^{-j\tau\nu}$ dengan $\nu = \omega - \omega_0$ menunda $s$. Tambahkan konjugatnya. $\blacksquare$ ¦ since the factor $e^{-j\tau\nu}$ with $\nu = \omega - \omega_0$ delays $s$. Add the conjugate. $\blacksquare$
. **Batas berlakunya:** untuk sinyal lebar pita, $\tau$ berbeda di tiap frekuensi dan bentuknya **menyebar**. $\tau$ bahkan boleh negatif di frekuensi yang diredam kuat. Itu nggak melanggar kausalitas, karena paketnya dibentuk ulang, bukan dikirim lebih awal. ¦ **Where it stops:** for wideband signals $\tau$ differs between frequencies and the shape **spreads**. $\tau$ may even be negative where the filter attenuates strongly. That does not violate causality: the packet is reshaped, not sent early.
}
# All-pass: hanya menggeser waktu ¦ All-pass: shifting time only
. All-pass $\frac{z^{-1}-a^*}{1-az^{-1}}$ punya $|H| = 1$, dibuktikan di materi Z. Fasenya sama sekali nggak datar. ¦ The all-pass $\frac{z^{-1}-a^*}{1-az^{-1}}$ has $|H| = 1$, as shown in the Z lesson. Its phase is anything but flat.
{! All-pass stabil selalu punya tunda grup positif: untuk $a = re^{j\theta}$, $\tau(\omega) = \frac{1-r^2}{|1-re^{j\theta}e^{-j\omega}|^2} > 0$. ¦ A stable all-pass always has positive group delay: for $a = re^{j\theta}$, $\tau(\omega) = \frac{1-r^2}{|1-re^{j\theta}e^{-j\omega}|^2} > 0$.
. **Asumsi:** orde satu dengan $r < 1$. Orde lebih tinggi adalah hasil kali, dan tundanya menjumlah. ¦ **Assumption:** first order with $r < 1$. Higher orders are products, and their delays add.
. Tulis $D = 1 - re^{-ju}$ dengan $u = \omega - \theta$. Di lingkaran satuan pembilangnya $e^{-j\omega}\overline{D}$, jadi $\angle H = -\omega - 2\angle D$. ¦ Write $D = 1 - re^{-ju}$ with $u = \omega - \theta$. On the unit circle the numerator is $e^{-j\omega}\overline{D}$, so $\angle H = -\omega - 2\angle D$.
= \frac{d\angle D}{d\omega} = \mathrm{Im}\left\{\frac{D'}{D}\right\} = \mathrm{Im}\left\{\frac{jre^{-ju}}{1-re^{-ju}}\right\} = \frac{r\cos u - r^2}{|D|^2}
= \tau = 1 + 2\,\frac{r\cos u - r^2}{1-2r\cos u+r^2} = \frac{1-r^2}{1-2r\cos u+r^2} > 0 \qquad\blacksquare
. **Batas berlakunya:** rumus ini juga berkata bahwa menambah all-pass hanya bisa **menambah** tunda. Jadi fase minimum benar-benar tunda minimum di antara filter kausal stabil dengan $|H|$ yang sama. ¦ **Where it stops:** the formula also says that adding an all-pass can only **add** delay. So minimum phase really is minimum delay among causal stable filters with the same $|H|$.
}
& tunda-grup Tunda grup all-pass orde dua dengan kutub $re^{\pm j\pi/4}$. Luas di bawah kurvanya dari 0 sampai $\pi$ selalu $2\pi$: makin tajam puncaknya, makin sempit. ¦ Group delay of a second-order all-pass with poles $re^{\pm j\pi/4}$. The area under the curve from 0 to $\pi$ is always $2\pi$: the taller the peak, the narrower it is.
# Energi yang datang paling cepat ¦ Energy that arrives soonest
{! Di antara semua filter kausal stabil dengan $|H|$ yang sama, yang berfase minimum mengumpulkan energi paling cepat: $\sum_{m=0}^{n}|h_{min}[m]|^2 \ge \sum_{m=0}^{n}|h[m]|^2$ untuk setiap $n$. ¦ Among all causal stable filters with the same $|H|$, the minimum-phase one gathers energy fastest: $\sum_{m=0}^{n}|h_{min}[m]|^2 \ge \sum_{m=0}^{n}|h[m]|^2$ for every $n$.
. **Asumsi:** $H$ rasional. Cukup buktikan untuk satu nol yang dipindah, lalu ulangi. ¦ **Assumption:** $H$ rational. It is enough to move one zero, then repeat.
. Tulis $H = Q(z)(z^{-1} - a^*)$ dan $H_{min} = Q(z)(1 - az^{-1})$ dengan $|a| < 1$. Di waktu: $h[m] = q[m-1] - a^*q[m]$ dan $h_{min}[m] = q[m] - aq[m-1]$. ¦ Write $H = Q(z)(z^{-1} - a^*)$ and $H_{min} = Q(z)(1 - az^{-1})$ with $|a| < 1$. In time: $h[m] = q[m-1] - a^*q[m]$ and $h_{min}[m] = q[m] - aq[m-1]$.
. Uraikan kuadratnya. Suku silangnya sama, $-2\mathrm{Re}\{a\,q[m-1]\overline{q[m]}\}$, dan saling hapus: ¦ Expand the squares. The cross terms are equal, $-2\mathrm{Re}\{a\,q[m-1]\overline{q[m]}\}$, and cancel:
= |h_{min}[m]|^2 - |h[m]|^2 = (1-|a|^2)\left(|q[m]|^2 - |q[m-1]|^2\right)
. Jumlahkan dari 0 sampai $n$. Deretnya teleskopik dan $q[-1] = 0$: selisihnya $(1-|a|^2)|q[n]|^2 \ge 0$. $\blacksquare$ ¦ Sum from 0 to $n$. The series telescopes and $q[-1] = 0$: the difference is $(1-|a|^2)|q[n]|^2 \ge 0$. $\blacksquare$
. **Batas berlakunya:** energi **total** keduanya sama, menurut Parseval. Yang berbeda hanya kapan datangnya. ¦ **Where it stops:** the **total** energies are equal, by Parseval. Only the time of arrival differs.
}
{= Kanal $H(z) = (1 - 2z^{-1})(1 + \tfrac12z^{-1})$. Uraikan jadi fase minimum kali all-pass, lalu rancang ekualiser kausal stabil terbaik. ¦ A channel $H(z) = (1 - 2z^{-1})(1 + \tfrac12z^{-1})$. Split it into minimum phase times all-pass, then design the best causal stable equaliser.
. Nol di $z = 2$ ada di luar. Cerminnya $\tfrac12$: $1 - 2z^{-1} = -2(z^{-1} - \tfrac12) = 2(1-\tfrac12z^{-1})\cdot\left[-\frac{z^{-1}-\frac12}{1-\frac12z^{-1}}\right]$. ¦ The zero at $z = 2$ is outside. Its mirror is $\tfrac12$: $1 - 2z^{-1} = -2(z^{-1} - \tfrac12) = 2(1-\tfrac12z^{-1})\cdot\left[-\frac{z^{-1}-\frac12}{1-\frac12z^{-1}}\right]$.
= H_{min} = 2(1-\tfrac12z^{-1})(1+\tfrac12z^{-1}) = 2 - \tfrac12z^{-2}, \qquad G = \frac{1}{H_{min}} = \frac{\frac12}{1-\frac14z^{-2}}
. Cek energi: $h = \{1, -\tfrac32, -1\}$ dengan jumlah kuadrat $4.25$, dan $h_{min} = \{2, 0, -\tfrac12\}$ juga $4.25$ ✓. Setelah ekualiser, besarnya datar dan yang tersisa hanya all-pass, dengan tunda $\frac{1-0.25}{(1-0.5)^2} = 3$ sampel di DC dan $\frac13$ di $\pi$. ¦ Energy check: $h = \{1, -\tfrac32, -1\}$ has sum of squares $4.25$, and $h_{min} = \{2, 0, -\tfrac12\}$ also $4.25$ ✓. After the equaliser the magnitude is flat and only the all-pass remains, with delay $\frac{1-0.25}{(1-0.5)^2} = 3$ samples at DC and $\frac13$ at $\pi$.
}
{= Rekaman sudah lengkap di disk. Buat filter IIR tanpa distorsi fase sama sekali. ¦ A recording is already complete on disk. Build an IIR filter with no phase distortion at all.
. Saring maju dengan $H$, balik urutannya, saring lagi dengan $H$, balik lagi. Membalik waktu mengonjugasi spektrum (sinyal real), jadi ¦ Filter forwards with $H$, reverse the order, filter with $H$ again, reverse again. Reversing time conjugates the spectrum (real signals), so
= Y = \overline{H\,\overline{(HX)}} = \overline{H}\,H\,X = |H|^2X
. Fasenya tepat nol. Harganya: redamannya jadi dua kali lipat dalam dB, jadi titik $-3$ dB menjadi $-6$ dB, dan hasilnya nggak kausal. Ini yang dilakukan fungsi bernama ‹filtfilt›. ¦ The phase is exactly zero. The price: attenuation doubles in dB, so the $-3$ dB point becomes $-6$ dB, and the result is not causal. This is what the function called ‹filtfilt› does.
}
# Tantangan ¦ Challenges
{ Buktikan luas tunda grup all-pass orde $N$ dari 0 sampai $2\pi$ adalah $2\pi N$. ¦ Prove that the group delay of an $N$th-order all-pass has area $2\pi N$ from 0 to $2\pi$.
. Untuk satu faktor: $\frac{1-r^2}{1-2r\cos u+r^2} = \sum_{k=-\infty}^{\infty}r^{|k|}e^{jku}$ (jumlahkan dua deret geometri). Integral satu periode hanya menyisakan $k = 0$: $2\pi$. Kalikan $N$ faktor, tundanya menjumlah: $2\pi N$. $\blacksquare$ ¦ For one factor: $\frac{1-r^2}{1-2r\cos u+r^2} = \sum_{k=-\infty}^{\infty}r^{|k|}e^{jku}$ (add two geometric series). Integrating over a period leaves only $k = 0$: $2\pi$. Multiply $N$ factors and the delays add: $2\pi N$. $\blacksquare$
. Artinya fase total all-pass selalu turun $2\pi N$. Kamu bisa memindahkan tunda antar frekuensi, tapi nggak bisa menghapusnya. ¦ So the total phase of an all-pass always falls by $2\pi N$. You can move delay between frequencies, but not remove it.
}
{ Hanya $|H|^2$ yang diketahui. Filternya FIR real dengan nol di $\tfrac12$, $-\tfrac13$, dan $0.8e^{\pm j\pi/3}$. Ada berapa $h$ real kausal berbeda (dengan panjang sama, tanpa tunda tambahan, tanda diabaikan) yang cocok? ¦ Only $|H|^2$ is known. The filter is a real FIR with zeros at $\tfrac12$, $-\tfrac13$ and $0.8e^{\pm j\pi/3}$. How many different real causal $h$ fit (same length, no extra delay, sign ignored)?
. Tiap nol boleh dicerminkan ke $1/z_0^*$ tanpa mengubah $|H|$. Supaya $h$ real, pasangan konjugat harus dicerminkan bersama. Jadi ada tiga pilihan biner: $2^3 = 8$. ¦ Each zero may be mirrored to $1/z_0^*$ without changing $|H|$. For $h$ to stay real, a conjugate pair must be mirrored together. That makes three binary choices: $2^3 = 8$.
. Hanya satu yang berfase minimum (semua di dalam) dan satu yang berfase maksimum, yaitu versi terbalik waktunya. ¦ Only one is minimum phase (all inside) and one maximum phase, which is its time reversal.
}
{ Tunjukkan bahwa FIR dengan fase lurus (lebih dari satu koefisien, nggak ada nol di lingkaran satuan) nggak pernah berfase minimum. ¦ Show that a linear-phase FIR (more than one coefficient, no zeros on the unit circle) is never minimum phase.
. Simetri $h[n] = \pm h[M-n]$ memberi $H(z) = \pm z^{-M}H(1/z)$. Jadi kalau $z_0$ nol, $1/z_0$ juga nol. Salah satunya di luar lingkaran satuan. $\blacksquare$ ¦ The symmetry $h[n] = \pm h[M-n]$ gives $H(z) = \pm z^{-M}H(1/z)$. So if $z_0$ is a zero, $1/z_0$ is too. One of them lies outside the unit circle. $\blacksquare$
. Fase lurus dibayar dengan tunda: $\frac M2$ sampel. Untuk monitor panggung yang langsung didengar pemusiknya, orang sering memilih fase minimum. ¦ Linear phase is paid for in delay: $\frac M2$ samples. For stage monitors that musicians hear live, people often choose minimum phase.
}
? $h$ simetris dengan 31 koefisien. Tunda grupnya? ¦ $h$ is symmetric with 31 coefficients. Its group delay?
+ 15 sampel ¦ 15 samples
- 31 sampel ¦ 31 samples
- 30 sampel ¦ 30 samples
- Bergantung frekuensi ¦ Depends on frequency
^ $\frac{M}{2}$ dengan $M = 30$. ¦ $\frac{M}{2}$ with $M = 30$.
? Apa yang diubah all-pass? ¦ What does an all-pass change?
+ Hanya fase ¦ Only the phase
- Hanya besarnya ¦ Only the magnitude
- Energi totalnya ¦ The total energy
- Nggak ada ¦ Nothing
^ $|H| = 1$, jadi menurut Parseval energinya juga tetap. ¦ $|H| = 1$, so by Parseval the energy stays the same too.
? Mana yang berfase minimum? ¦ Which one is minimum phase?
+ $1 + 0.5z^{-1}$
- $0.5 + z^{-1}$
- $1 - 3z^{-1}$
- $1 + 2.5z^{-1} + z^{-2}$
^ Nolnya di $-0.5$. Yang terakhir punya nol di $-0.5$ dan $-2$. ¦ Its zero is at $-0.5$. The last one has zeros at $-0.5$ and $-2$.
? Tunda grup all-pass dengan $a = 0.8$ di DC? ¦ The group delay at DC of an all-pass with $a = 0.8$?
+ 9
- 5
- 1
- 0.11
^ $\frac{1-0.64}{(0.2)^2} = \frac{1.8}{0.2} = 9$. ¦ $\frac{1-0.64}{(0.2)^2} = \frac{1.8}{0.2} = 9$.
? Fase $\angle H = -3\omega + 0.4$. Tunda grupnya? ¦ The phase is $\angle H = -3\omega + 0.4$. The group delay?
+ 3
- $3 - 0.4/\omega$
- 0.4
- $-3$
^ Konstanta nggak menggeser selubung, hanya memutar pembawanya. ¦ A constant does not move the envelope, it only rotates the carrier.
? Menyaring maju lalu mundur dengan Butterworth orde 3 setara dengan... ¦ Filtering forwards then backwards with a third-order Butterworth equals...
+ $|H|^2$ dengan fase nol ¦ $|H|^2$ with zero phase
- Butterworth orde 6 ¦ A sixth-order Butterworth
- $|H|$ dengan fase nol ¦ $|H|$ with zero phase
- All-pass ¦ An all-pass
^ Bukan Butterworth orde 6: di $\omega_c$ nilainya $-6$ dB. ¦ Not a sixth-order Butterworth: at $\omega_c$ it is $-6$ dB.
`),

lesson('struktur-filter', 'dsp', 'Struktur filter ¦ Filter structures', 'Fungsi sistemnya sama, tapi satu susunan jalan dan yang lain meledak karena pembulatan. ¦ Same system function, yet one arrangement works and another explodes from rounding.', String.raw`
. $H(z)$ hanya mengatakan apa yang keluar kalau semua angka tepat. Di komputer dan chip, koefisien dan hasil kali dibulatkan. Susunan yang secara matematika setara jadi sangat berbeda. Pilihan utamanya: ¦ $H(z)$ only says what comes out if every number is exact. In computers and chips, coefficients and products are rounded. Arrangements that are mathematically equivalent become very different. The main choices:
| Susunan ¦ Structure | Penunda ¦ Delays | Perkalian ¦ Multiplications | Kepekaan ¦ Sensitivity
| Langsung I ¦ Direct I | $2N$ | $2N + 1$ | Buruk ¦ Poor
| Langsung II ¦ Direct II | $N$ | $2N + 1$ | Buruk ¦ Poor
| Kaskade orde dua ¦ Second-order cascade | $N$ | $\approx 2.5N$ | Baik ¦ Good
| Paralel ¦ Parallel | $N$ | $2N + 1$ | Kutub baik, nol buruk ¦ Poles good, zeros poor
| FIR simetris ¦ Symmetric FIR | $M$ | $\frac M2 + 1$ | Baik, fase tetap lurus ¦ Good, phase stays linear
# Transposisi ¦ Transposition
{! Balik semua panah di diagram alir, tukar masukan dengan keluaran, dan ubah tiap percabangan jadi penjumlah: $H(z)$ nggak berubah. ¦ Reverse every arrow in a flow graph, swap input and output, and turn branches into adders: $H(z)$ does not change.
. **Asumsi:** satu masukan, satu keluaran, dan setiap lingkaran memuat penunda. ¦ **Assumption:** one input, one output, and every loop contains a delay.
. Beri nama keluaran penunda sebagai keadaan $\mathbf s[n]$. Diagram apa pun menjadi ¦ Call the outputs of the delays the state $\mathbf s[n]$. Any graph becomes
= \mathbf s[n+1] = A\,\mathbf s[n] + \mathbf b\,x[n], \qquad y[n] = \mathbf c^T\mathbf s[n] + d\,x[n]
= H(z) = \mathbf c^T(zI - A)^{-1}\mathbf b + d
. Membalik semua panah menukar "dari keadaan $j$ ke $i$" jadi "dari $i$ ke $j$": $A \to A^T$, dan $\mathbf b \leftrightarrow \mathbf c$. $H$ adalah satu bilangan, jadi sama dengan transposnya: ¦ Reversing every arrow turns "from state $j$ to $i$" into "from $i$ to $j$": $A \to A^T$, and $\mathbf b \leftrightarrow \mathbf c$. $H$ is a single number, so it equals its own transpose:
= \mathbf c^T(zI-A)^{-1}\mathbf b = \left(\mathbf c^T(zI-A)^{-1}\mathbf b\right)^T = \mathbf b^T(zI-A^T)^{-1}\mathbf c \qquad\blacksquare
. **Batas berlakunya:** derau pembulatan dan nilai puncak di dalam **berubah**, karena dulu titik penjumlah, sekarang titik cabang. Itu justru alasan orang memakai bentuk transpos. FIR transpos juga punya jalur kombinasional satu pengali dan satu penjumlah saja, jadi cepat di FPGA. ¦ **Where it stops:** round-off noise and internal peaks **do** change, because what was an adder is now a branch point. That is exactly why people use transposed forms. A transposed FIR also has a combinational path of just one multiplier and one adder, so it is fast in an FPGA.
}
# Kutub yang gelisah ¦ Restless poles
{! Kalau koefisien $a_k$ dari $D(z) = z^N + \sum_{k=1}^{N}a_kz^{N-k} = \prod(z-p_i)$ berubah sedikit, kutubnya bergeser $\frac{\partial p_i}{\partial a_k} = -\frac{p_i^{N-k}}{\prod_{j\ne i}(p_i-p_j)}$. ¦ If the coefficient $a_k$ of $D(z) = z^N + \sum_{k=1}^{N}a_kz^{N-k} = \prod(z-p_i)$ changes slightly, the pole moves by $\frac{\partial p_i}{\partial a_k} = -\frac{p_i^{N-k}}{\prod_{j\ne i}(p_i-p_j)}$.
. **Asumsi:** kutub $p_i$ sederhana (nggak kembar), perubahannya kecil. ¦ **Assumption:** the pole $p_i$ is simple (not repeated), and the change is small.
. $D(p_i; a) = 0$ berlaku untuk semua $a$. Turunkan terhadap $a_k$: $D'(p_i)\frac{\partial p_i}{\partial a_k} + p_i^{N-k} = 0$. Dan $D'(p_i) = \prod_{j\ne i}(p_i-p_j)$. $\blacksquare$ ¦ $D(p_i; a) = 0$ holds for all $a$. Differentiate with respect to $a_k$: $D'(p_i)\frac{\partial p_i}{\partial a_k} + p_i^{N-k} = 0$. And $D'(p_i) = \prod_{j\ne i}(p_i-p_j)$. $\blacksquare$
. **Batas berlakunya:** penyebutnya adalah jarak ke kutub **lain**. Filter pita sempit punya kutub yang berdesakan di dekat $z = 1$, jadi pergeserannya besar, dan makin besar dengan orde. Di kaskade tiap bagian hanya punya dua kutub yang saling konjugat, dan tetangganya nggak ikut campur. ¦ **Where it stops:** the denominator is the distance to the **other** poles. Narrow-band filters have poles crowded near $z = 1$, so the shift is large and grows with the order. In a cascade each section has only its own conjugate pair, and the neighbours do not interfere.
}
{= Dua kutub real di $0.98$ dan $0.97$ dipasang dalam bentuk langsung dengan 9 bit di belakang koma. Apa yang bisa terjadi? ¦ Two real poles at $0.98$ and $0.97$ are built in direct form with 9 fractional bits. What can happen?
. $D(z) = z^2 - 1.95z + 0.9506$, dan $D(1) = 0.0006$. Langkahnya $2^{-9} = 0.00195$, galat pembulatan sampai $0.00098$. ¦ $D(z) = z^2 - 1.95z + 0.9506$, and $D(1) = 0.0006$. The step is $2^{-9} = 0.00195$, the rounding error up to $0.00098$.
. $1.95\cdot512 = 998.4 \to 998$ dan $0.9506\cdot512 = 486.7 \to 487$. $D(1) = \frac{512 - 998 + 487}{512} = \frac{1}{512}$: masih stabil, tapi kutubnya jadi $\frac{998 \pm \sqrt{998^2 - 4\cdot512\cdot487}}{1024} = 0.975 \pm j0.036$. Dua kutub real berubah jadi pasangan kompleks. ¦ $1.95\cdot512 = 998.4 \to 998$ and $0.9506\cdot512 = 486.7 \to 487$. $D(1) = \frac{512 - 998 + 487}{512} = \frac{1}{512}$: still stable, but the poles become $\frac{998 \pm \sqrt{998^2 - 4\cdot512\cdot487}}{1024} = 0.975 \pm j0.036$. Two real poles have turned into a complex pair.
. Penguatan DC-nya seharusnya $\frac{1}{0.0006} = 1667$, sekarang $512$. Di kaskade, $0.98 \to \frac{502}{512}$ dan $0.97 \to \frac{497}{512}$: penguatan $\frac{512}{10}\cdot\frac{512}{15} = 1748$. Bit yang sama, galat 5% dibanding 69%. ¦ The DC gain should be $\frac{1}{0.0006} = 1667$, and is now $512$. In a cascade, $0.98 \to \frac{502}{512}$ and $0.97 \to \frac{497}{512}$: gain $\frac{512}{10}\cdot\frac{512}{15} = 1748$. The same bits, an error of 5% instead of 69%.
}
& koefisien-bulat Butterworth orde 4 dengan $\omega_c = 0.1\pi$, koefisiennya dibulatkan. Bentuk langsung menyimpang jauh lebih dulu daripada kaskade. ¦ A fourth-order Butterworth with $\omega_c = 0.1\pi$ and rounded coefficients. The direct form goes astray long before the cascade.
# Siklus batas ¦ Limit cycles
{= $y[n] = \mathrm{round}(0.9\,y[n-1])$ dalam bilangan bulat, mulai dari 10, tanpa masukan. Ke mana perginya? ¦ $y[n] = \mathrm{round}(0.9\,y[n-1])$ in whole numbers, starting at 10, with no input. Where does it go?
. $10 \to 9 \to 8.1 \to 8 \to 7.2 \to 7 \to 6.3 \to 6 \to 5.4 \to 5 \to 4.5 \to 5 \to 5 \dots$ (setengah dibulatkan ke atas). Filter yang "stabil" ini berhenti di 5 selamanya. ¦ $10 \to 9 \to 8.1 \to 8 \to 7.2 \to 7 \to 6.3 \to 6 \to 5.4 \to 5 \to 4.5 \to 5 \to 5 \dots$ (halves round up). This "stable" filter stops at 5 for ever.
. Umumnya nilai $y$ macet kalau $|y| - a|y| \le \tfrac12$, yaitu $|y| \le \frac{0.5}{1-a}$. Untuk $a = 0.9$ batasnya 5 ✓, dan untuk $a = 0.99$ sudah 50 langkah. Dengan $a < 0$ macetnya berganti tanda dan terdengar sebagai nada di $\frac{f_s}{2}$. ¦ In general $y$ gets stuck if $|y| - a|y| \le \tfrac12$, that is, $|y| \le \frac{0.5}{1-a}$. For $a = 0.9$ the limit is 5 ✓, and for $a = 0.99$ already 50 steps. With $a < 0$ the stuck value alternates in sign and is heard as a tone at $\frac{f_s}{2}$.
}
# Tantangan ¦ Challenges
{ Bentuk terkopel memakai matriks keadaan $\begin{pmatrix}\sigma & -\nu\\\nu & \sigma\end{pmatrix}$ untuk kutub $\sigma \pm j\nu$. Tunjukkan bahwa kutubnya tersebar rata setelah pembulatan, sedangkan di bentuk langsung nggak. ¦ The coupled form uses the state matrix $\begin{pmatrix}\sigma & -\nu\\\nu & \sigma\end{pmatrix}$ for poles $\sigma \pm j\nu$. Show that its poles form an even grid after rounding, while those of the direct form do not.
. Nilai eigennya $\sigma \pm j\nu$, dan $\sigma$, $\nu$ sendiri yang dibulatkan: kisi persegi dengan jarak $\Delta$ di mana-mana. ¦ Its eigenvalues are $\sigma \pm j\nu$, and it is $\sigma$ and $\nu$ themselves that are rounded: a square grid of spacing $\Delta$ everywhere.
. Bentuk langsung menyimpan $2r\cos\theta$ dan $r^2$. Kutubnya ada di perpotongan garis tegak dengan lingkaran $r = \sqrt{k\Delta}$. Jarak tegak antar titik kira-kira $\frac{\Delta}{2r\sin\theta}$, yang meledak saat $\theta \to 0$. Jadi hampir nggak ada kutub yang tersedia di dekat $z = \pm1$, tepat di tempat filter frekuensi rendah membutuhkannya. ¦ The direct form stores $2r\cos\theta$ and $r^2$. Its poles lie where vertical lines meet circles $r = \sqrt{k\Delta}$. The vertical distance between points is about $\frac{\Delta}{2r\sin\theta}$, which blows up as $\theta \to 0$. So hardly any poles are available near $z = \pm1$, exactly where low-frequency filters need them.
. Harganya empat perkalian, bukan dua. ¦ The price is four multiplications instead of two.
}
{ Kaskade orde 6 punya 3 pasang kutub dan 3 pasang nol. Ada berapa susunan, dan aturan praktis mana yang memilihnya? ¦ A sixth-order cascade has 3 pole pairs and 3 zero pairs. How many arrangements are there, and what rule of thumb picks one?
. Pasangkan nol dengan kutub: $3!$ cara. Urutkan bagiannya: $3!$ cara. Totalnya $36$, semuanya dengan $H(z)$ yang sama. ¦ Pair zeros with poles: $3!$ ways. Order the sections: $3!$ ways. In total $36$, all with the same $H(z)$.
. Pasangkan kutub yang paling dekat ke lingkaran satuan dengan nol **terdekatnya**, supaya puncaknya langsung diredam. Ulangi untuk sisanya. Lalu urutkan menurut kedekatan ke lingkaran: yang paling tajam ditaruh terakhir kalau takut meluap, atau pertama kalau yang penting deraunya kecil. ¦ Pair the pole closest to the unit circle with its **nearest** zero, so its peak is tamed at once. Repeat for the rest. Then order by closeness to the circle: the sharpest goes last if you fear overflow, or first if low noise matters most.
}
{ Komplemen dua yang meluap membungkus $+1$ ke $-1$. Buktikan bahwa untuk $y[n] = a_1y[n-1] + a_2y[n-2]$ ayunan meluap nggak mungkin kalau $|a_1| + |a_2| < 1$. ¦ Two's-complement overflow wraps $+1$ to $-1$. Prove that for $y[n] = a_1y[n-1] + a_2y[n-2]$ overflow oscillation is impossible if $|a_1| + |a_2| < 1$.
. Misalkan dua nilai terakhir ada di $[-1, 1)$. Maka $|a_1y[n-1] + a_2y[n-2]| \le |a_1| + |a_2| < 1$: jumlahnya nggak pernah meluap, jadi filternya linear dan meluruh. $\blacksquare$ ¦ Suppose the last two values lie in $[-1, 1)$. Then $|a_1y[n-1] + a_2y[n-2]| \le |a_1| + |a_2| < 1$: the sum never overflows, so the filter is linear and decays. $\blacksquare$
. Syaratnya ketat: kebanyakan filter berguna punya $|a_1| > 1$. Karena itu perangkat keras DSP memakai **saturasi** (berhenti di $\pm1$), yang mencegah ayunan ini untuk semua filter orde dua yang stabil. ¦ The condition is strict: most useful filters have $|a_1| > 1$. That is why DSP hardware uses **saturation** (stopping at $\pm1$), which prevents this oscillation for every stable second-order filter.
}
? FIR simetris dengan 65 koefisien butuh berapa perkalian per sampel? ¦ How many multiplications per sample does a symmetric FIR with 65 coefficients need?
+ 33
- 65
- 64
- 32
^ Jumlahkan dulu pasangan yang koefisiennya sama: 32 pasang dan satu di tengah. ¦ First add the pairs that share a coefficient: 32 pairs and one in the middle.
? Kenapa filter IIR orde tinggi dibuat dari bagian orde dua? ¦ Why are high-order IIR filters built from second-order sections?
+ Pergeseran kutub akibat pembulatan jauh lebih kecil ¦ Rounding shifts the poles far less
- Perkaliannya jauh lebih sedikit ¦ Far fewer multiplications
- $H(z)$-nya lebih baik ¦ $H(z)$ is better
- Supaya fasenya lurus ¦ To make the phase linear
^ Perkaliannya bahkan sedikit lebih banyak. ¦ It even needs slightly more multiplications.
? $\mathrm{round}(0.95\,y)$ macet di nilai terbesar berapa? ¦ What is the largest value at which $\mathrm{round}(0.95\,y)$ gets stuck?
+ 10
- 5
- 20
- 1
^ $\frac{0.5}{0.05} = 10$.
? Apa yang **nggak** berubah oleh transposisi? ¦ What does transposition **not** change?
+ $H(z)$
- Derau pembulatan ¦ Round-off noise
- Nilai puncak di dalam ¦ Internal peak values
- Jalur kombinasional terpanjang ¦ The longest combinational path
^ Hanya hubungan masukan ke keluaran yang dijamin sama. ¦ Only the input-output relation is guaranteed to stay the same.
? Bentuk langsung II orde 8 butuh berapa penunda? ¦ How many delays does an eighth-order direct form II need?
+ 8
- 16
- 4
- 9
^ Jumlah paling kecil yang mungkin untuk orde 8. ¦ The smallest number possible for order 8.
? FIR punya siklus batas? ¦ Can an FIR filter have limit cycles?
+ Nggak, karena nggak ada umpan balik ¦ No, because there is no feedback
- Ya, selalu ¦ Yes, always
- Hanya kalau panjangnya genap ¦ Only if its length is even
- Hanya di titik tetap ¦ Only in fixed point
^ Setelah masukan berhenti, keluarannya nol dalam $M$ sampel. ¦ Once the input stops, the output is zero within $M$ samples.
`),

lesson('desain-iir', 'dsp', 'Desain IIR ¦ IIR design', 'Butterworth, Chebyshev, dan band-pass digital dari spesifikasi. ¦ Butterworth, Chebyshev and digital band-pass filters from a specification.', String.raw`
. Alurnya sudah kamu kenal dari materi Butterworth: lengkungkan tepi pita, rancang di $s$, ganti $s = \frac{1-z^{-1}}{1+z^{-1}}$. Yang bisa diperbaiki adalah tahap tengahnya. Butterworth menghabiskan semua ketelitiannya di $\omega = 0$. Kalau riak kecil dibolehkan di **seluruh** pita lolos, ordenya turun. ¦ You know the route from the Butterworth lesson: prewarp the band edges, design in $s$, substitute $s = \frac{1-z^{-1}}{1+z^{-1}}$. What can be improved is the middle step. Butterworth spends all its precision at $\omega = 0$. If a small ripple is allowed over the **whole** passband, the order drops.
# Chebyshev ¦ Chebyshev
= |H(j\Omega)|^2 = \frac{1}{1 + \varepsilon^2T_N^2(\Omega/\Omega_p)}, \qquad T_N(x) = \cos(N\arccos x) = \cosh(N\,\mathrm{arccosh}\,x)
. $T_N$ polinom berderajat $N$: $T_0 = 1$, $T_1 = x$, $T_{N+1} = 2xT_N - T_{N-1}$. Di $|x| \le 1$ ia berayun di antara $\pm1$, di luar itu tumbuh secepat mungkin. ¦ $T_N$ is a polynomial of degree $N$: $T_0 = 1$, $T_1 = x$, $T_{N+1} = 2xT_N - T_{N-1}$. For $|x| \le 1$ it swings between $\pm1$, outside it grows as fast as possible.
{! Di antara semua polinom $P$ berderajat $\le N$ dengan $|P(x)| \le 1$ di $[-1, 1]$, $T_N$ paling besar di setiap $x_0 > 1$. Jadi Chebyshev memberi redaman terbesar untuk orde dan riak yang sama, di antara filter tanpa nol berhingga. ¦ Among all polynomials $P$ of degree $\le N$ with $|P(x)| \le 1$ on $[-1, 1]$, $T_N$ is the largest at every $x_0 > 1$. So Chebyshev gives the most attenuation for a given order and ripple, among filters without finite zeros.
. **Asumsi:** $|H|^2 = \frac{1}{1+\varepsilon^2P^2(\Omega/\Omega_p)}$, dengan $|P| \le 1$ di pita lolos. ¦ **Assumption:** $|H|^2 = \frac{1}{1+\varepsilon^2P^2(\Omega/\Omega_p)}$, with $|P| \le 1$ in the passband.
. Misalkan ada $P$ dengan $P(x_0) > T_N(x_0)$. Buat $R(x) = T_N(x) - cP(x)$ dengan $c = \frac{T_N(x_0)}{P(x_0)} < 1$. Maka $R(x_0) = 0$. ¦ Suppose some $P$ has $P(x_0) > T_N(x_0)$. Form $R(x) = T_N(x) - cP(x)$ with $c = \frac{T_N(x_0)}{P(x_0)} < 1$. Then $R(x_0) = 0$.
. Di $N+1$ titik $x_k = \cos\frac{k\pi}{N}$, $T_N = \pm1$ bergantian, sedangkan $|cP| < 1$. Jadi $R$ bertanda sama dengan $T_N$ di sana dan berganti tanda $N$ kali: $N$ akar di $[-1, 1]$. Ditambah $x_0$, jumlahnya $N+1$ akar untuk polinom berderajat $\le N$. Jadi $R \equiv 0$, dan $T_N = cP$. Tapi $|T_N(1)| = 1$ sedangkan $|cP(1)| < 1$. Kontradiksi. $\blacksquare$ ¦ At the $N+1$ points $x_k = \cos\frac{k\pi}{N}$, $T_N = \pm1$ alternately while $|cP| < 1$. So $R$ has the sign of $T_N$ there and changes sign $N$ times: $N$ roots in $[-1, 1]$. With $x_0$ that makes $N+1$ roots for a polynomial of degree $\le N$. So $R \equiv 0$ and $T_N = cP$. But $|T_N(1)| = 1$ while $|cP(1)| < 1$. Contradiction. $\blacksquare$
. **Batas berlakunya:** kalau nol berhingga dibolehkan, filter **eliptik** (Cauer) lebih baik lagi: riak rata di kedua pita, orde terkecil dari semuanya. Harganya fase yang makin nggak lurus di tepi pita. ¦ **Where it stops:** if finite zeros are allowed, the **elliptic** (Cauer) filter does better still: even ripple in both bands and the lowest order of all. The price is a phase that bends more at the band edge.
}
& chebyshev Orde $N$ dengan riak 1 dB: Chebyshev melawan Butterworth yang redamannya sama di tepi pita lolos. ¦ Order $N$ with 1 dB of ripple: Chebyshev against a Butterworth with the same loss at the passband edge.
{= Spesifikasi dari materi Butterworth: 1 dB sampai $0.2\pi$, 15 dB mulai $0.3\pi$. Berapa orde Chebyshev-nya? ¦ The specification from the Butterworth lesson: 1 dB up to $0.2\pi$, 15 dB from $0.3\pi$. What Chebyshev order is needed?
. $\varepsilon^2 = 10^{0.1} - 1 = 0.2589$. Di tepi pita henti $\varepsilon^2T_N^2(x) \ge 10^{1.5} - 1 = 30.62$ dengan $x = \frac{\tan0.15\pi}{\tan0.1\pi} = 1.568$: ¦ $\varepsilon^2 = 10^{0.1} - 1 = 0.2589$. At the stopband edge $\varepsilon^2T_N^2(x) \ge 10^{1.5} - 1 = 30.62$ with $x = \frac{\tan0.15\pi}{\tan0.1\pi} = 1.568$:
= N \ge \frac{\mathrm{arccosh}\sqrt{30.62/0.2589}}{\mathrm{arccosh}\,1.568} = \frac{3.078}{1.021} = 3.014 \quad\Rightarrow\quad N = 4
. Butterworth butuh 6. Sayang sekali 3.014 harus dibulatkan ke 4: kalau pelanggan mau menerima 1.03 dB, orde 3 cukup. Selalu tanyakan. ¦ Butterworth needed 6. A pity that 3.014 must round up to 4: if the customer accepts 1.03 dB, order 3 will do. Always ask.
}
# Letak kutubnya ¦ Where the poles are
{! Kutub Chebyshev ada di elips: $s_k = \Omega_p\left(-\sinh v\,\sin\theta_k + j\cosh v\,\cos\theta_k\right)$ dengan $\theta_k = \frac{(2k-1)\pi}{2N}$ dan $v = \frac1N\mathrm{arcsinh}\frac1\varepsilon$. ¦ The Chebyshev poles lie on an ellipse: $s_k = \Omega_p\left(-\sinh v\,\sin\theta_k + j\cosh v\,\cos\theta_k\right)$ with $\theta_k = \frac{(2k-1)\pi}{2N}$ and $v = \frac1N\mathrm{arcsinh}\frac1\varepsilon$.
. **Asumsi:** $\Omega_p = 1$ (skala dikembalikan di akhir). ¦ **Assumption:** $\Omega_p = 1$ (the scale is restored at the end).
. Kutub $H(s)H(-s)$ memenuhi $T_N(s/j) = \pm\frac j\varepsilon$. Tulis $s/j = \cos(\theta + jv)$, jadi $T_N = \cos(N\theta + jNv) = \cos N\theta\cosh Nv - j\sin N\theta\sinh Nv$. ¦ The poles of $H(s)H(-s)$ satisfy $T_N(s/j) = \pm\frac j\varepsilon$. Write $s/j = \cos(\theta + jv)$, so $T_N = \cos(N\theta + jNv) = \cos N\theta\cosh Nv - j\sin N\theta\sinh Nv$.
. Bagian realnya nol: $\cosh Nv > 0$, jadi $\cos N\theta = 0$ dan $\theta = \theta_k$. Lalu $|\sin N\theta| = 1$ dan $\sinh Nv = \pm\frac1\varepsilon$. Maka ¦ The real part must vanish: $\cosh Nv > 0$, so $\cos N\theta = 0$ and $\theta = \theta_k$. Then $|\sin N\theta| = 1$ and $\sinh Nv = \pm\frac1\varepsilon$. Hence
= s = j\cos(\theta_k + jv) = \sinh v\,\sin\theta_k + j\cosh v\,\cos\theta_k
. dan memilih $v < 0$ memberi kutub kiri. Karena $\left(\frac{\mathrm{Re}}{\sinh v}\right)^2 + \left(\frac{\mathrm{Im}}{\cosh v}\right)^2 = 1$, semuanya di elips. $\blacksquare$ ¦ and choosing $v < 0$ gives the left ones. Since $\left(\frac{\mathrm{Re}}{\sinh v}\right)^2 + \left(\frac{\mathrm{Im}}{\cosh v}\right)^2 = 1$, all lie on an ellipse. $\blacksquare$
. **Batas berlakunya:** elips yang pipih berarti kutub lebih dekat ke sumbu: $Q$ lebih tinggi, dering lebih lama, dan lebih peka terhadap pembulatan. Orde kecil bukan makan siang gratis. ¦ **Where it stops:** a flat ellipse means poles closer to the axis: higher $Q$, longer ringing, more sensitivity to rounding. A low order is no free lunch.
}
. Contoh: $N = 3$, riak 1 dB: $\varepsilon = 0.5088$, dan kutubnya $-0.494$ serta $-0.247 \pm j0.966$. ¦ Example: $N = 3$, 1 dB ripple: $\varepsilon = 0.5088$, and the poles are $-0.494$ and $-0.247 \pm j0.966$.
# Low-pass menjadi band-pass ¦ From low-pass to band-pass
= s \;\to\; \frac{s^2 + \Omega_0^2}{Bs}, \qquad \Omega_0^2 = \Omega_1\Omega_2, \quad B = \Omega_2 - \Omega_1
. Di sumbu imajiner, $\Omega_{LP} = \frac{\Omega^2-\Omega_0^2}{B\Omega}$: $\Omega_0$ dipetakan ke 0, dan $\Omega_1$, $\Omega_2$ ke $\mp1$. Tiap kutub jadi dua, jadi ordenya berlipat. ¦ On the imaginary axis, $\Omega_{LP} = \frac{\Omega^2-\Omega_0^2}{B\Omega}$: $\Omega_0$ maps to 0, and $\Omega_1$, $\Omega_2$ to $\mp1$. Each pole becomes two, so the order doubles.
{= Rancang band-pass digital orde dua dengan tepi $-3$ dB di 900 dan 1100 Hz, $f_s = 8$ kHz. ¦ Design a second-order digital band-pass with $-3$ dB edges at 900 and 1100 Hz, $f_s = 8$ kHz.
. Lengkungkan: $\Omega_1 = \tan\frac{900\pi}{8000} = 0.3689$, $\Omega_2 = \tan\frac{1100\pi}{8000} = 0.4610$. $\Omega_0^2 = 0.1701$, $B = 0.0921$. Dari $\frac{1}{s+1}$: $H(s) = \frac{Bs}{s^2+Bs+\Omega_0^2}$. ¦ Prewarp: $\Omega_1 = \tan\frac{900\pi}{8000} = 0.3689$, $\Omega_2 = \tan\frac{1100\pi}{8000} = 0.4610$. $\Omega_0^2 = 0.1701$, $B = 0.0921$. From $\frac{1}{s+1}$: $H(s) = \frac{Bs}{s^2+Bs+\Omega_0^2}$.
. Ganti $s$ dan kalikan $(1+z^{-1})^2$, dengan $a = 1 + B + \Omega_0^2 = 1.2622$: ¦ Substitute for $s$ and multiply by $(1+z^{-1})^2$, with $a = 1 + B + \Omega_0^2 = 1.2622$:
= H(z) = \frac{B(1-z^{-2})/a}{1 + \frac{2(\Omega_0^2-1)}{a}z^{-1} + \frac{1-B+\Omega_0^2}{a}z^{-2}} = \frac{0.07296\,(1-z^{-2})}{1 - 1.3151z^{-1} + 0.8541z^{-2}}
. Puncaknya di $\frac{8000}{\pi}\arctan\sqrt{0.1701} = 996$ Hz, bukan 1000: rata-rata geometri di sumbu yang melengkung. ¦ The peak is at $\frac{8000}{\pi}\arctan\sqrt{0.1701} = 996$ Hz, not 1000: a geometric mean on a warped axis.
}
# Tantangan ¦ Challenges
{ Di $\Omega \gg \Omega_p$, berapa dB keunggulan Chebyshev atas Butterworth dengan orde dan redaman tepi yang sama? ¦ For $\Omega \gg \Omega_p$, by how many dB does Chebyshev beat a Butterworth of the same order and edge loss?
. Butterworth: $\varepsilon^2x^{2N}$. Chebyshev: $T_N(x) \approx 2^{N-1}x^N$ untuk $x$ besar (koefisien utama dari rekursi $2xT_N$), jadi $\varepsilon^22^{2(N-1)}x^{2N}$. ¦ Butterworth: $\varepsilon^2x^{2N}$. Chebyshev: $T_N(x) \approx 2^{N-1}x^N$ for large $x$ (the leading coefficient from the recursion $2xT_N$), so $\varepsilon^22^{2(N-1)}x^{2N}$.
. Selisihnya $20(N-1)\log_{10}2 = 6.02(N-1)$ dB. Orde 5 unggul 24 dB. Kemiringan akhirnya sama, $20N$ dB per dekade, tapi Chebyshev mulai lebih cepat. ¦ The difference is $20(N-1)\log_{10}2 = 6.02(N-1)$ dB. Order 5 wins by 24 dB. The final slope is the same, $20N$ dB per decade, but Chebyshev gets going sooner.
}
{ Transformasi $z^{-1} \to \frac{z^{-1}-\alpha}{1-\alpha z^{-1}}$ mengubah low-pass digital jadi low-pass lain. Buktikan kestabilan terjaga, dan cari $\alpha$ untuk memindahkan $\omega_c$ dari $\theta$ ke $\omega$. ¦ The transformation $z^{-1} \to \frac{z^{-1}-\alpha}{1-\alpha z^{-1}}$ turns one digital low-pass into another. Prove that it preserves stability, and find the $\alpha$ that moves $\omega_c$ from $\theta$ to $\omega$.
. Ini all-pass, jadi lingkaran satuan ke lingkaran satuan. Untuk $|\alpha| < 1$ all-pass kausal stabil punya $|G(z)| < 1$ di luar lingkaran (prinsip maksimum), jadi bagian dalam dipetakan ke bagian dalam. $\blacksquare$ ¦ This is an all-pass, so the unit circle maps to the unit circle. For $|\alpha| < 1$ a causal stable all-pass has $|G(z)| < 1$ outside the circle (maximum principle), so inside maps to inside. $\blacksquare$
. $e^{-j\theta} = \frac{e^{-j\omega}-\alpha}{1-\alpha e^{-j\omega}}$. Selesaikan untuk $\alpha$ dan keluarkan setengah sudutnya: ¦ $e^{-j\theta} = \frac{e^{-j\omega}-\alpha}{1-\alpha e^{-j\omega}}$. Solve for $\alpha$ and pull out half angles:
= \alpha = \frac{e^{-j\omega}-e^{-j\theta}}{1-e^{-j(\theta+\omega)}} = \frac{\sin\frac{\theta-\omega}{2}}{\sin\frac{\theta+\omega}{2}}
. Satu angka menggeser frekuensi putus filter yang sedang jalan. Itu cara membuat filter yang bisa diputar. ¦ One number moves the cutoff of a running filter. That is how tunable filters are made.
}
{ Buktikan bahwa filter IIR kausal stabil (dengan kutub di luar $z = 0$) nggak mungkin punya fase lurus tepat. ¦ Prove that a causal stable IIR filter (with poles away from $z = 0$) cannot have exactly linear phase.
. Fase lurus dengan $h$ real berarti $h$ simetris terhadap suatu titik $\frac M2$: $h[n] = \pm h[M-n]$. (Fungsi $e^{j\omega M/2}H$ real atau murni imajiner, dan DTFT dari $h[n]$ dan $h[M-n]$ jadi sama sampai tanda.) ¦ Linear phase with real $h$ means that $h$ is symmetric about some point $\frac M2$: $h[n] = \pm h[M-n]$. (The function $e^{j\omega M/2}H$ is real or purely imaginary, so the DTFTs of $h[n]$ and $h[M-n]$ agree up to sign.)
. Kausal: $h[n] = 0$ untuk $n < 0$. Dengan simetri, $h[n] = 0$ juga untuk $n > M$. Jadi panjangnya berhingga: FIR. $\blacksquare$ (Fungsi rasional membuat $M$ bilangan bulat.) ¦ Causal: $h[n] = 0$ for $n < 0$. By symmetry $h[n] = 0$ for $n > M$ too. So the length is finite: an FIR. $\blacksquare$ (Rational functions force $M$ to be a whole number.)
}
? Chebyshev orde 4 dengan riak 0.5 dB. Penguatan DC-nya (dinormalkan supaya maksimum 0 dB)? ¦ A fourth-order Chebyshev with 0.5 dB ripple. Its DC gain (normalised to a maximum of 0 dB)?
+ $-0.5$ dB
- $0$ dB
- $-3$ dB
- $+0.5$ dB
^ $T_4(0) = 1$. Untuk $N$ ganjil $T_N(0) = 0$ dan DC-nya 0 dB. ¦ $T_4(0) = 1$. For odd $N$, $T_N(0) = 0$ and the DC gain is 0 dB.
? $T_3(x)$?
+ $4x^3 - 3x$
- $x^3$
- $2x^2 - 1$
- $3x - 4x^3$
^ $2x(2x^2-1) - x$.
? Untuk spesifikasi yang sama, mana yang ordenya paling kecil? ¦ For the same specification, which has the lowest order?
+ Eliptik ¦ Elliptic
- Butterworth
- Chebyshev
- Semuanya sama ¦ All the same
^ Riaknya dibagi rata di kedua pita, dan nolnya ditaruh di pita henti. ¦ Its ripple is spread over both bands, and its zeros sit in the stopband.
? Band-pass dari prototipe low-pass orde 3 punya orde... ¦ A band-pass from a third-order low-pass prototype has order...
+ 6
- 3
- 9
- 4
^ $s$ diganti fungsi berderajat dua. ¦ $s$ is replaced by a second-degree function.
? Kenapa tepi pita dilengkungkan **sebelum** mendesain? ¦ Why are band edges prewarped **before** designing?
+ Supaya setelah bilinear jatuh tepat di frekuensi yang diminta ¦ So that they land exactly on the requested frequencies after the bilinear transform
- Supaya stabil ¦ For stability
- Untuk mencegah aliasing ¦ To prevent aliasing
- Supaya fasenya lurus ¦ To make the phase linear
^ Bilinear sendiri selalu stabil dan bebas aliasing. ¦ The bilinear transform itself is always stable and free of aliasing.
? Riak pita lolos dikecilkan, orde tetap. Pita transisinya... ¦ The passband ripple is reduced at the same order. The transition band...
+ Melebar ¦ Gets wider
- Menyempit ¦ Gets narrower
- Tetap ¦ Stays the same
- Hilang ¦ Disappears
^ $\varepsilon$ yang lebih kecil juga mengecilkan $\varepsilon T_N$ di pita henti. ¦ A smaller $\varepsilon$ also shrinks $\varepsilon T_N$ in the stopband.
`),

lesson('fir-jendela', 'dsp', 'Desain FIR dengan jendela ¦ FIR design by windowing', 'Potong respons ideal, dan pilih gunting yang tepat. ¦ Cut the ideal response, and choose the right scissors.', String.raw`
. FIR selalu stabil dan bisa punya fase yang tepat lurus. Cara tercepat membuatnya: ambil respons impuls ideal $h_d[n]$ yang tak hingga, geser, lalu kalikan dengan **jendela** $w[n]$ sepanjang $M+1$. ¦ An FIR is always stable and can have exactly linear phase. The quickest way to make one: take the infinite ideal impulse response $h_d[n]$, shift it, and multiply by a **window** $w[n]$ of length $M+1$.
= h[n] = w[n]\,\frac{\sin\omega_c(n-M/2)}{\pi(n-M/2)}, \qquad 0 \le n \le M
# Fase lurus dari simetri ¦ Linear phase from symmetry
{! Kalau $h[n] = h[M-n]$ dan real, maka $H(e^{j\omega}) = e^{-j\omega M/2}A(\omega)$ dengan $A$ real. ¦ If $h[n] = h[M-n]$ and real, then $H(e^{j\omega}) = e^{-j\omega M/2}A(\omega)$ with $A$ real.
. **Asumsi:** $h$ real, panjang $M+1$. ¦ **Assumption:** $h$ real, length $M+1$.
. Pasangkan suku $n$ dengan $M-n$ dan keluarkan $e^{-j\omega M/2}$: ¦ Pair term $n$ with $M-n$ and pull out $e^{-j\omega M/2}$:
= h[n]\left(e^{-j\omega n} + e^{-j\omega(M-n)}\right) = 2h[n]\,e^{-j\omega M/2}\cos\left(\omega\left(\tfrac M2-n\right)\right)
. Jumlah semua kosinusnya real. $\blacksquare$ Kalau antisimetris, $h[n] = -h[M-n]$, hasilnya sinus dan faktor $j$: fasenya lurus ditambah $90°$. ¦ The sum of all the cosines is real. $\blacksquare$ If antisymmetric, $h[n] = -h[M-n]$, the result is sines and a factor $j$: linear phase plus $90°$.
. **Batas berlakunya:** simetri memaksa beberapa nol. $M$ ganjil dan simetris: $\cos\left(\pi(\tfrac M2-n)\right) = 0$, jadi $H(-1) = 0$ dan **high-pass mustahil**. Antisimetris: $H(1) = 0$, jadi low-pass mustahil. ¦ **Where it stops:** symmetry forces some zeros. $M$ odd and symmetric: $\cos\left(\pi(\tfrac M2-n)\right) = 0$, so $H(-1) = 0$ and a **high-pass is impossible**. Antisymmetric: $H(1) = 0$, so a low-pass is impossible.
}
# Apa yang dilakukan jendela ¦ What a window does
{! Respons yang didapat adalah konvolusi yang diinginkan dengan spektrum jendela: $H = \frac{1}{2\pi}H_d * W$. Karena itu riaknya nggak bergantung pada $M$, sedangkan lebar transisinya sebanding dengan $\frac1M$. ¦ The response you get is the desired one convolved with the window's spectrum: $H = \frac{1}{2\pi}H_d * W$. So the ripple does not depend on $M$, while the transition width is proportional to $\frac1M$.
. **Asumsi:** $M$ cukup besar, dan $W(\omega) \approx M\,V(\omega M)$ dengan bentuk $V$ tetap (jendela yang direntangkan). ¦ **Assumption:** $M$ large, and $W(\omega) \approx M\,V(\omega M)$ with a fixed shape $V$ (a stretched window).
. Perkalian di waktu adalah konvolusi di frekuensi. Untuk low-pass, di dekat $\omega_c$, ¦ Multiplication in time is convolution in frequency. For a low-pass, near $\omega_c$,
= A(\omega) \approx \frac{1}{2\pi}\int_{\omega-\omega_c}^{\infty}W(\theta)\,d\theta = \frac{1}{2\pi}\int_{M(\omega-\omega_c)}^{\infty}V(u)\,du
. Hanya hasil kali $M(\omega - \omega_c)$ yang muncul. Naikkan $M$ dan kurvanya menyempit di sekitar $\omega_c$, tapi **tingginya** sama persis. $\blacksquare$ ¦ Only the product $M(\omega - \omega_c)$ appears. Raise $M$ and the curve narrows around $\omega_c$, but its **heights** stay exactly the same. $\blacksquare$
. **Batas berlakunya:** ini fenomena Gibbs lagi. Kamu nggak bisa membeli redaman dengan panjang, hanya dengan bentuk jendela yang lebih halus, dan jendela yang lebih halus punya lobus utama yang lebih lebar. ¦ **Where it stops:** this is the Gibbs phenomenon again. You cannot buy attenuation with length, only with a smoother window, and smoother windows have a wider main lobe.
}
. Program ini mengukur apa yang benar-benar diberikan tiap jendela untuk 51 koefisien. ¦ This program measures what each window really delivers for 51 coefficients.
$ jendela.py
> jendela
& jendela Low-pass 51 koefisien dengan jendela Kaiser. $\beta = 0$ adalah jendela persegi. Naikkan $\beta$: redamannya membaik dan transisinya melebar. ¦ A 51-coefficient low-pass with a Kaiser window. $\beta = 0$ is the rectangular window. Raise $\beta$: attenuation improves and the transition widens.
. Kaiser memberi satu kenop $\beta$ dan rumus empiris, dengan $A$ redaman dalam dB dan $\Delta\omega$ lebar transisi: ¦ Kaiser gives a single knob $\beta$ and empirical formulas, with $A$ the attenuation in dB and $\Delta\omega$ the transition width:
= M \approx \frac{A-8}{2.285\,\Delta\omega}, \qquad \beta = 0.1102(A-8.7) \quad (A > 50)
{= Low-pass: riak dan redaman 60 dB, pita lolos sampai $0.4\pi$, pita henti mulai $0.5\pi$. Rancang dengan Kaiser. ¦ A low-pass: 60 dB for ripple and attenuation, passband to $0.4\pi$, stopband from $0.5\pi$. Design it with Kaiser.
. $\omega_c$ di tengah: $0.45\pi$. $\Delta\omega = 0.1\pi$. $\beta = 0.1102\cdot51.3 = 5.65$. $M = \frac{52}{2.285\cdot0.3142} = 72.4$, jadi $M = 74$ kalau kamu mau $M$ genap dan tunda bulat 37 sampel. ¦ $\omega_c$ in the middle: $0.45\pi$. $\Delta\omega = 0.1\pi$. $\beta = 0.1102\cdot51.3 = 5.65$. $M = \frac{52}{2.285\cdot0.3142} = 72.4$, so $M = 74$ if you want $M$ even and a whole delay of 37 samples.
. Cek dengan program di atas: untuk $\beta = 5.65$ dan $M = 50$ transisinya $7.25\frac\pi M = 0.145\pi$ dengan 59.4 dB. Rumusnya memberi $\frac{52}{2.285\cdot50} = 0.145\pi$ ✓. ¦ Check against the program above: for $\beta = 5.65$ and $M = 50$ the transition is $7.25\frac\pi M = 0.145\pi$ with 59.4 dB. The formula gives $\frac{52}{2.285\cdot50} = 0.145\pi$ ✓.
}
{= Pendiferensial digital: $H_d = j\omega$ untuk $|\omega| < \pi$. Cari $h_d[n]$, dan jelaskan kenapa $M$ ganjil lebih baik. ¦ A digital differentiator: $H_d = j\omega$ for $|\omega| < \pi$. Find $h_d[n]$, and explain why odd $M$ is better.
= h_d[n] = \frac{1}{2\pi}\int_{-\pi}^{\pi}j\omega\,e^{j\omega n}d\omega = \frac{\cos\pi n}{n} = \frac{(-1)^n}{n} \quad (n \ne 0), \qquad h_d[0] = 0
. Antisimetris. Dengan $M$ genap, antisimetris memaksa $H = 0$ di 0 **dan** di $\pi$. Tapi $|H_d(\pi)| = \pi$, jadi galatnya besar di dekat $\pi$. Dengan $M$ ganjil hanya $H(0) = 0$, yang memang benar. Harganya: tundanya bukan bilangan bulat sampel. ¦ Antisymmetric. With $M$ even, antisymmetry forces $H = 0$ at 0 **and** at $\pi$. But $|H_d(\pi)| = \pi$, so the error is large near $\pi$. With $M$ odd only $H(0) = 0$, which is right anyway. The price: a delay that is not a whole number of samples.
}
# Tantangan ¦ Challenges
{ Buktikan bahwa jendela persegi memberi galat kuadrat rata-rata $\frac{1}{2\pi}\int|H_d-H|^2$ terkecil untuk panjang yang diberikan. Lalu kenapa hampir nggak ada yang memakainya? ¦ Prove that the rectangular window gives the smallest mean-square error $\frac{1}{2\pi}\int|H_d-H|^2$ for a given length. Then why does almost no one use it?
. Parseval: galatnya $\sum_{n}|h_d[n]-h[n]|^2 = \sum_{0}^{M}|h_d-h|^2 + \sum_{\text{luar}}|h_d|^2$. Suku kedua nggak bisa diubah, dan suku pertama nol tepat kalau $h = h_d$ di dalam. $\blacksquare$ ¦ Parseval: the error is $\sum_{n}|h_d[n]-h[n]|^2 = \sum_{0}^{M}|h_d-h|^2 + \sum_{\text{outside}}|h_d|^2$. The second term cannot be changed, and the first is zero exactly when $h = h_d$ inside. $\blacksquare$
. Galat kuadrat menoleransi puncak 9% asal sempit. Spesifikasi filter bicara tentang galat **terbesar**. Ukuran yang salah memberi desain optimal yang salah. ¦ Square error tolerates a 9% peak as long as it is narrow. Filter specifications talk about the **largest** error. The wrong measure gives the wrong optimal design.
}
{ Jendela Hann adalah $w[n] = \tfrac12 - \tfrac12\cos\frac{2\pi n}{M}$. Jelaskan dari spektrumnya kenapa lobus sampingnya turun jauh lebih cepat dari jendela persegi. ¦ The Hann window is $w[n] = \tfrac12 - \tfrac12\cos\frac{2\pi n}{M}$. Explain from its spectrum why its side lobes fall much faster than those of the rectangular window.
. Pusatkan jendelanya di 0: $w = \tfrac12 + \tfrac12\cos\frac{2\pi n}{M}$. Kosinus menggeser spektrum: $W = \tfrac12D(\omega) + \tfrac14D(\omega-\delta) + \tfrac14D(\omega+\delta)$ dengan $\delta = \frac{2\pi}{M}$. Untuk $M$ besar $D(\omega) \approx \frac{\sin(\omega M/2)}{\omega/2}$, dan pergeseran $\delta$ membalik tanda sinusnya: ¦ Centre the window at 0: $w = \tfrac12 + \tfrac12\cos\frac{2\pi n}{M}$. The cosine shifts the spectrum: $W = \tfrac12D(\omega) + \tfrac14D(\omega-\delta) + \tfrac14D(\omega+\delta)$ with $\delta = \frac{2\pi}{M}$. For large $M$, $D(\omega) \approx \frac{\sin(\omega M/2)}{\omega/2}$, and a shift by $\delta$ flips the sign of the sine:
= W \approx \sin\tfrac{\omega M}{2}\left[\frac1\omega - \frac{1/2}{\omega-\delta} - \frac{1/2}{\omega+\delta}\right] = -\sin\tfrac{\omega M}{2}\,\frac{\delta^2}{\omega(\omega^2-\delta^2)}
. Suku $\frac1\omega$ saling hapus dan tersisa $\frac{1}{\omega^3}$: 18 dB per oktaf, bukan 6. Penyebabnya di waktu: jendela Hann dan turunannya sama-sama nol di ujung. ¦ The $\frac1\omega$ terms cancel and $\frac{1}{\omega^3}$ remains: 18 dB per octave instead of 6. The reason in time: the Hann window and its derivative both vanish at the ends.
}
{ Dari low-pass $h$ dengan $M$ genap, buat high-pass dengan dua cara, dan bedakan frekuensi putusnya. ¦ From a low-pass $h$ with $M$ even, make a high-pass in two ways, and compare the cutoffs.
. **Pengurangan:** $g[n] = \delta[n-\frac M2] - h[n]$. $G = e^{-j\omega M/2}(1 - A(\omega))$: frekuensi putusnya tetap $\omega_c$, dan riak pita lolos bertukar dengan riak pita henti. Butuh $M$ genap supaya $\frac M2$ bulat. ¦ **Subtraction:** $g[n] = \delta[n-\frac M2] - h[n]$. $G = e^{-j\omega M/2}(1 - A(\omega))$: the cutoff stays $\omega_c$, and passband and stopband ripple swap. It needs $M$ even so that $\frac M2$ is whole.
. **Pembalikan:** $g[n] = (-1)^nh[n]$ menggeser spektrumnya sebesar $\pi$: frekuensi putusnya jadi $\pi - \omega_c$. ¦ **Modulation:** $g[n] = (-1)^nh[n]$ shifts the spectrum by $\pi$: the cutoff becomes $\pi - \omega_c$.
}
? Panjang jendela persegi digandakan. Lonjakan di tepi pita... ¦ The rectangular window's length is doubled. The overshoot at the band edge...
+ Tetap sekitar 9% ¦ Stays about 9%
- Jadi separuh ¦ Halves
- Jadi 4.5% ¦ Becomes 4.5%
- Hilang ¦ Disappears
^ Hanya lebar transisinya yang jadi separuh. ¦ Only the transition width halves.
? Butuh redaman 50 dB. Jendela tersederhana yang cukup? ¦ You need 50 dB of attenuation. The simplest window that suffices?
+ Hamming
- Hann
- Persegi ¦ Rectangular
- Blackman
^ Hann 44 dB, Hamming 53 dB. Blackman cukup tapi transisinya jauh lebih lebar. ¦ Hann 44 dB, Hamming 53 dB. Blackman suffices but has a much wider transition.
? FIR simetris dengan 40 koefisien ($M = 39$). Apa yang nggak bisa dibuat? ¦ A symmetric FIR with 40 coefficients ($M = 39$). What can it not be?
+ High-pass
- Low-pass
- Band-pass
- Rata-rata bergerak ¦ A moving average
^ $H(e^{j\pi}) = 0$ dipaksa simetrinya. ¦ Symmetry forces $H(e^{j\pi}) = 0$.
? Lebar transisi dibagi dua, redaman tetap. $M$ harus... ¦ The transition width is halved at the same attenuation. $M$ must...
+ Dua kali lipat ¦ Double
- Empat kali lipat ¦ Quadruple
- Tetap ¦ Stay the same
- Bertambah 6 ¦ Increase by 6
^ $M \propto \frac{1}{\Delta\omega}$.
? $\beta$ Kaiser untuk $A = 80$ dB? ¦ Kaiser's $\beta$ for $A = 80$ dB?
+ 7.86
- 5.65
- 8.8
- 0
^ $0.1102(80-8.7)$.
? Riak pita lolos dan pita henti di metode jendela... ¦ In the window method the passband and stopband ripples...
+ Selalu hampir sama besar ¦ Are always nearly equal
- Bisa diatur terpisah ¦ Can be set separately
- Selalu nol ¦ Are always zero
- Berbanding terbalik ¦ Are inversely related
^ Keduanya datang dari luas lobus samping yang sama. Metode optimal di materi berikutnya bisa membedakannya. ¦ Both come from the area of the same side lobes. The optimal method in the next lesson can separate them.
`),

lesson('fir-optimal', 'dsp', 'FIR optimal ¦ Optimal FIR filters', 'Filter terbaik dikenali dari galatnya yang berayun sama tinggi. ¦ The best filter can be recognised by an error that swings equally high everywhere.', String.raw`
. Metode jendela memboroskan ketelitian: galatnya besar di tepi pita dan sangat kecil di tempat lain. Kalau galatnya diratakan, puncaknya turun. Pertanyaannya: seberapa rendah, dan bagaimana tahu kamu sudah sampai? ¦ The window method wastes precision: its error is large at the band edge and tiny elsewhere. Spread the error evenly and its peak drops. The questions: how low, and how do you know you have arrived?
. Untuk FIR simetris dengan $M = 2L$, besarnya adalah polinom trigonometri: ¦ For a symmetric FIR with $M = 2L$ the amplitude is a trigonometric polynomial:
= A(\omega) = \sum_{k=0}^{L}a_k\cos k\omega = \sum_{k=0}^{L}c_k(\cos\omega)^k = P(x), \qquad x = \cos\omega
. $\cos k\omega = T_k(\cos\omega)$, polinom Chebyshev lagi. Jadi masalahnya: cari polinom berderajat $L$ yang meminimalkan galat berbobot terbesar $\max|E(\omega)|$, $E = W(\omega)\left(H_d - A\right)$, di pita-pita yang dipedulikan. ¦ $\cos k\omega = T_k(\cos\omega)$, the Chebyshev polynomials again. So the problem is: find the polynomial of degree $L$ that minimises the largest weighted error $\max|E(\omega)|$, $E = W(\omega)\left(H_d - A\right)$, over the bands you care about.
# Teorema alternasi ¦ The alternation theorem
{! $A$ optimal kalau galatnya mencapai $\pm\|E\|$ dengan tanda bergantian di sedikitnya $L + 2$ titik. ¦ $A$ is optimal if its error reaches $\pm\|E\|$ with alternating signs at no fewer than $L + 2$ points.
. **Asumsi:** pita-pitanya selang tertutup di $[0, \pi]$, $W > 0$ dan $H_d$ kontinu di tiap pita. $\|E\|$ adalah $\max|E|$. ¦ **Assumption:** the bands are closed intervals in $[0, \pi]$, with $W > 0$ and $H_d$ continuous on each. $\|E\|$ means $\max|E|$.
. Misalkan ada $B$ yang lebih baik: $\|E_B\| < \|E_A\|$. Di titik alternasi $\omega_i$: $E_A(\omega_i) = \pm\|E_A\|$, dan $|E_B(\omega_i)|$ lebih kecil. Jadi ¦ Suppose some $B$ is better: $\|E_B\| < \|E_A\|$. At an alternation point $\omega_i$: $E_A(\omega_i) = \pm\|E_A\|$, and $|E_B(\omega_i)|$ is smaller. So
= W(\omega_i)\left(B(\omega_i) - A(\omega_i)\right) = E_A(\omega_i) - E_B(\omega_i)
. bertanda sama dengan $E_A(\omega_i)$. Polinom $B - A$ berganti tanda di $L+2$ titik berurutan, jadi punya sedikitnya $L+1$ akar. Derajatnya $\le L$, jadi $B - A \equiv 0$: kontradiksi. $\blacksquare$ ¦ has the sign of $E_A(\omega_i)$. The polynomial $B - A$ alternates in sign at $L+2$ consecutive points, so it has at least $L+1$ roots. Its degree is $\le L$, so $B - A \equiv 0$: a contradiction. $\blacksquare$
. **Batas berlakunya:** ini arah "cukup". Arah sebaliknya juga benar: yang optimal **pasti** beralternasi $L+2$ kali, dan ia satu-satunya. Idenya: kalau alternasinya kurang, ada polinom berderajat $\le L$ yang bertanda sama dengan galatnya di semua puncak, dan menambahkannya sedikit menurunkan semua puncak sekaligus. ¦ **Where it stops:** this is the "sufficient" direction. The converse is true as well: the optimum **must** alternate $L+2$ times, and it is unique. The idea: with fewer alternations there is a polynomial of degree $\le L$ with the sign of the error at every peak, and adding a little of it lowers all the peaks at once.
}
{! (de la Vallée Poussin) Kalau galat suatu $A$ berganti tanda di $L+2$ titik dengan besar $e_1, \dots, e_{L+2}$, maka galat optimalnya sedikitnya $\min e_i$. ¦ (de la Vallée Poussin) If the error of some $A$ alternates in sign at $L+2$ points with magnitudes $e_1, \dots, e_{L+2}$, the optimal error is at least $\min e_i$.
. **Asumsi:** sama seperti di atas. ¦ **Assumption:** as above.
. Kalau ada $B$ dengan $\|E_B\| < \min e_i$, maka $E_A(\omega_i) - E_B(\omega_i)$ bertanda sama dengan $E_A(\omega_i)$ di semua titik, dan argumen akar yang sama memberi kontradiksi. $\blacksquare$ ¦ If some $B$ had $\|E_B\| < \min e_i$, then $E_A(\omega_i) - E_B(\omega_i)$ would have the sign of $E_A(\omega_i)$ at every point, and the same root argument gives a contradiction. $\blacksquare$
. **Batas berlakunya:** ini batas bawah yang bisa dihitung kapan saja. Jadi algoritma bisa berhenti dengan **bukti** bahwa hasilnya paling jauh sekian persen dari yang terbaik. ¦ **Where it stops:** this is a lower bound you can compute at any moment. So an algorithm can stop with a **proof** that its result is within so many percent of the best.
}
# Algoritma Remez ¦ The Remez algorithm
. Parks dan McClellan (1972) memakai ide itu berulang: ¦ Parks and McClellan (1972) apply that idea repeatedly:
* Tebak $L+2$ titik. ¦ Guess $L+2$ points.
* Selesaikan sistem linear $A(\omega_i) + \frac{(-1)^i\delta}{W(\omega_i)} = H_d(\omega_i)$: $L+2$ persamaan untuk $a_0, \dots, a_L$ dan $\delta$. ¦ Solve the linear system $A(\omega_i) + \frac{(-1)^i\delta}{W(\omega_i)} = H_d(\omega_i)$: $L+2$ equations for $a_0, \dots, a_L$ and $\delta$.
* Cari puncak galat yang sebenarnya, pindahkan titiknya ke sana, ulangi. ¦ Find the true peaks of the error, move the points there, repeat.
. $|\delta|$ selalu naik (ia batas bawah), dan galat terbesar turun, sampai keduanya bertemu. ¦ $|\delta|$ always rises (it is a lower bound) and the largest error falls, until the two meet.
$ remez.py
> remez
. Lima putaran. Di putaran ketiga kita sudah tahu hasilnya paling jauh 8% dari optimal, tanpa pernah mengetahui yang optimal. ¦ Five rounds. By the third we already know the result is within 8% of the optimum, without ever having seen the optimum.
& equiripple Galat filter 21 koefisien di pita lolos dan pita henti: optimal melawan jendela Kaiser dengan panjang sama. Pilih $\beta$ terbaik yang bisa kamu temukan. ¦ The error of a 21-coefficient filter in passband and stopband: optimal against a Kaiser window of the same length. Pick the best $\beta$ you can find.
{= Di keluaran program: $L = 10$, 12 alternasi. Sebutkan di mana saja letaknya, dan kenapa nggak mungkin lebih dari $L + 3$ untuk low-pass. ¦ In the program's output: $L = 10$, 12 alternations. Say where they lie, and why a low-pass can never have more than $L + 3$.
. $P(x)$ berderajat $L$, jadi $\frac{dA}{d\omega} = -\sin\omega\,P'(\cos\omega)$ nol di 0, $\pi$, dan paling banyak $L-1$ titik di antaranya: $L+1$ calon. Tepi pita $\omega_p$ dan $\omega_s$ menambah 2, karena di sana galatnya dipotong, bukan melengkung. Total paling banyak $L+3$. ¦ $P(x)$ has degree $L$, so $\frac{dA}{d\omega} = -\sin\omega\,P'(\cos\omega)$ vanishes at 0, $\pi$ and at most $L-1$ points in between: $L+1$ candidates. The band edges $\omega_p$ and $\omega_s$ add 2, since the error is cut off there rather than turning. At most $L+3$ in total.
. Yang wajib hanya $L+2$. Jadi filter optimal paling banyak kehilangan satu calon, dan kedua tepi pita selalu ada di antaranya. ¦ Only $L+2$ are required. So an optimal filter misses at most one candidate, and both band edges are always among them.
}
# Berapa panjangnya ¦ How long it must be
= M \approx \frac{-10\log_{10}(\delta_p\delta_s) - 13}{2.324\,\Delta\omega}
{= Pita lolos boleh meleset 5% ($\delta_p = 0.05$), pita henti 60 dB ($\delta_s = 0.001$), $\Delta\omega = 0.1\pi$. Bandingkan optimal dengan Kaiser. ¦ The passband may be off by 5% ($\delta_p = 0.05$), the stopband needs 60 dB ($\delta_s = 0.001$), $\Delta\omega = 0.1\pi$. Compare optimal with Kaiser.
. Optimal: $-10\log_{10}(5\times10^{-5}) = 43.0$, jadi $M \approx \frac{30.0}{0.7301} = 41$. ¦ Optimal: $-10\log_{10}(5\times10^{-5}) = 43.0$, so $M \approx \frac{30.0}{0.7301} = 41$.
. Kaiser nggak bisa membedakan kedua pita, jadi harus memenuhi 60 dB di mana-mana: $M = 72.4$, jadi 73. Perbedaan terbesarnya datang dari spesifikasi yang nggak seimbang. ¦ Kaiser cannot treat the bands differently, so it must meet 60 dB everywhere: $M = 72.4$, so 73. The biggest gain comes from unbalanced specifications.
. Rumus ini perkiraan. Untuk filter pendek di program di atas ia meramalkan 42 dB, dan yang didapat 38.9. Mulai dari rumusnya, lalu tambah $M$ sampai cukup. ¦ This formula is an estimate. For the short filter in the program above it predicts 42 dB, and 38.9 is what you get. Start from the formula, then raise $M$ until it is enough.
}
# Tantangan ¦ Challenges
{ Cari garis lurus $a + bx$ yang meminimalkan galat terbesar terhadap $x^2$ di $[0, 1]$, dan buktikan optimal. ¦ Find the straight line $a + bx$ that minimises the largest error against $x^2$ on $[0, 1]$, and prove it optimal.
. Derajat 1, jadi butuh 3 alternasi: di 0, di satu titik tengah $t$, dan di 1. $E = x^2 - a - bx$ harus $+\delta, -\delta, +\delta$. ¦ Degree 1, so 3 alternations are needed: at 0, at one interior point $t$, and at 1. $E = x^2 - a - bx$ must be $+\delta, -\delta, +\delta$.
. $E(0) = E(1)$: $-a = 1 - a - b$, jadi $b = 1$. $E' = 2t - 1 = 0$: $t = \tfrac12$. $E(\tfrac12) = -\tfrac14 - a = -E(0) = a$, jadi $a = -\tfrac18$ dan $\delta = \tfrac18$. ¦ $E(0) = E(1)$: $-a = 1 - a - b$, so $b = 1$. $E' = 2t - 1 = 0$: $t = \tfrac12$. $E(\tfrac12) = -\tfrac14 - a = -E(0) = a$, so $a = -\tfrac18$ and $\delta = \tfrac18$.
. Garisnya $x - \tfrac18$, galatnya $\tfrac18$ di tiga titik bergantian: optimal menurut teoremanya. $\blacksquare$ Kuadrat terkecil memberi $x - \tfrac16$ dengan galat terbesar $\tfrac16$. ¦ The line is $x - \tfrac18$ with error $\tfrac18$ alternating at three points: optimal by the theorem. $\blacksquare$ Least squares gives $x - \tfrac16$ with largest error $\tfrac16$.
}
{ Tunjukkan bahwa filter optimal low-pass dengan $M$ **ganjil** bisa dicari dengan mesin yang sama. ¦ Show that the optimal low-pass with **odd** $M$ can be found with the same machinery.
. Untuk $M$ ganjil $A(\omega) = \sum b_k\cos(\omega(k-\tfrac12))$. Tiap suku punya faktor $\cos\frac\omega2$ (karena $\cos(k-\tfrac12)\omega$ nol di $\pi$ dan rumus jumlah kosinus), jadi $A = \cos\frac\omega2\cdot P(\cos\omega)$ dengan $P$ berderajat $\frac{M-1}{2}$. ¦ For odd $M$, $A(\omega) = \sum b_k\cos(\omega(k-\tfrac12))$. Every term has the factor $\cos\frac\omega2$ (since $\cos(k-\tfrac12)\omega$ vanishes at $\pi$, and by the cosine addition formula), so $A = \cos\frac\omega2\cdot P(\cos\omega)$ with $P$ of degree $\frac{M-1}{2}$.
= E = W\left(H_d - \cos\tfrac\omega2\,P\right) = W\cos\tfrac\omega2\left(\frac{H_d}{\cos\frac\omega2} - P\right)
. Itu masalah semula dengan bobot baru $W\cos\frac\omega2$ dan target baru $H_d/\cos\frac\omega2$. Di $\omega = \pi$ bobotnya nol, jadi pita hentinya diambil sampai sedikit di bawah $\pi$. ¦ That is the original problem with a new weight $W\cos\frac\omega2$ and a new target $H_d/\cos\frac\omega2$. At $\omega = \pi$ the weight is zero, so the stopband is taken to just below $\pi$.
}
{ Pelanggan minta redaman pita henti 20 dB lebih baik dan rela pita lolosnya 10 kali lebih buruk. Berapa tambahan panjangnya? ¦ A customer wants 20 dB more stopband attenuation and accepts a passband 10 times worse. How much longer must the filter be?
. Hanya hasil kali $\delta_p\delta_s$ yang muncul di rumusnya. $\delta_s$ turun 10 kali dan $\delta_p$ naik 10 kali: hasil kalinya tetap, jadi $M$ **nggak berubah**. ¦ Only the product $\delta_p\delta_s$ appears in the formula. $\delta_s$ falls 10 times and $\delta_p$ rises 10 times: the product is unchanged, so $M$ **stays the same**.
. Cukup ubah bobotnya: $W = \frac{\delta_s}{\delta_p}$ di pita lolos dan 1 di pita henti. ¦ Just change the weight: $W = \frac{\delta_s}{\delta_p}$ in the passband and 1 in the stopband.
}
? FIR simetris 31 koefisien. Berapa alternasi minimal untuk optimal? ¦ A symmetric 31-coefficient FIR. How many alternations must the optimum have at least?
+ 17
- 15
- 31
- 16
^ $L = 15$, jadi $L + 2$. ¦ $L = 15$, so $L + 2$.
? Apa yang diminimalkan Parks-McClellan? ¦ What does Parks-McClellan minimise?
+ Galat berbobot terbesar ¦ The largest weighted error
- Jumlah kuadrat galat ¦ The sum of squared errors
- Panjang filter ¦ The filter length
- Tunda ¦ The delay
^ Norma maksimum, bukan kuadrat terkecil. ¦ The maximum norm, not least squares.
? Pita transisi di masalah ini... ¦ The transition band in this problem...
+ Nggak ikut dihitung sama sekali ¦ Is not counted at all
- Diberi bobot 1 ¦ Gets weight 1
- Harus lurus ¦ Must be a straight line
- Harus nol ¦ Must be zero
^ Karena itu untuk band-pass kadang muncul puncak aneh di sana. ¦ That is why odd peaks sometimes appear there in band-pass filters.
? $\delta$ di langkah Remez adalah... ¦ In a Remez step, $\delta$ is...
+ Batas bawah untuk galat optimal ¦ A lower bound on the optimal error
- Batas atas ¦ An upper bound
- Galat rata-rata ¦ The mean error
- Selalu galat terbesar ¦ Always the largest error
^ De la Vallée Poussin.
? Jendela Kaiser dibanding optimal dengan panjang sama... ¦ Compared with an optimal filter of the same length, a Kaiser window...
+ Punya galat terbesar yang lebih besar ¦ Has a larger maximum error
- Sama baiknya ¦ Is equally good
- Lebih baik di tepi pita ¦ Is better at the band edge
- Nggak punya fase lurus ¦ Has no linear phase
^ Yang optimal unik, dan galat Kaiser nggak rata. ¦ The optimum is unique, and the Kaiser error is not even.
? $\Delta\omega$ mendekati nol. $M$ yang dibutuhkan... ¦ $\Delta\omega$ approaches zero. The $M$ required...
+ Menuju tak hingga ¦ Goes to infinity
- Menuju konstanta ¦ Goes to a constant
- Menuju nol ¦ Goes to zero
- Hanya bergantung pada redaman ¦ Depends only on attenuation
^ Polinom itu kontinu, jadi nggak bisa meloncat. ¦ A polynomial is continuous, so it cannot jump.
`),
];
