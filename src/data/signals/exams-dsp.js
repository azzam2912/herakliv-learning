// Exam problems of the digital signal processing lessons; format in ../circuits/exam.js.
// tests/signals.test.js works out every answer a second way.
import { exam, part, r } from '../circuits/exam.js';

const { PI, acos, acosh, asinh, cos, cosh, log10, sin, sinh, sqrt, tan } = Math;
const deg = PI / 180;
const dB = (v) => 20 * log10(v);
const sinc = (d) => sin(PI * d) / (PI * d);

// Shared numbers.
const adc = { q: 2 ** -13 / sqrt(12), jitter: (PI * 1e6 * 2e-12) ** 2 / 2, heat: 50e-6 ** 2 };
const eps2 = 10 ** 0.05 - 1; const ratio = tan(0.2 * PI) / tan(PI / 8); const bend = asinh(1 / sqrt(eps2)) / 6;

export const DSP = [
  exam('ss-adc', 'kuantisasi', 35, ['Anggaran derau ADC', 'The noise budget of an ADC'],
    [r`Sebuah pengubah analog ke digital (ADC) 14 bit menyampel tegangan sebanyak 10 juta kali per detik. Rentangnya dari $-1$ V sampai $+1$ V, dibagi menjadi $2^{14}$ langkah yang sama lebarnya, $\Delta$. Masukannya sinus $f=1$ MHz dengan amplitudo $A=0.5$ V.

Ada tiga sumber derau:

**Kuantisasi.** Setiap nilai dibulatkan ke langkah terdekat. Galatnya kita anggap bersebaran rata di $\pm\frac\Delta2$, jadi nilai rms-nya $\frac\Delta{\sqrt{12}}$.

**Getaran jam (jitter).** Saat pengambilan sampel meleset secara acak, dengan simpangan baku $\sigma_t = 2$ ps. Selama selang itu masukannya berubah, dan itu memberi galat tegangan dengan daya $\frac{(2\pi fA\sigma_t)^2}{2}$.

**Penguat.** Penguat di depan ADC menambah derau putih sebesar 50 µV rms.

Ketiganya tidak saling berkorelasi, dan tersebar rata di pita dari 0 sampai $\frac{f_s}2=5$ MHz. SNR adalah daya sinus $\frac{A^2}2$ dibagi daya derau total, dalam $10\log_{10}$. Sebuah ADC ideal dengan $b$ bit punya SNR $6.02b+1.76$ dB untuk sinus skala penuh. Untuk ADC yang nyata, $b$ yang dihitung dari rumus itu disebut **jumlah bit efektif**.`, r`A 14-bit analogue-to-digital converter (ADC) samples a voltage 10 million times per second. Its range runs from $-1$ V to $+1$ V, divided into $2^{14}$ steps of equal width $\Delta$. The input is a sinusoid of $f=1$ MHz with amplitude $A=0.5$ V.

There are three sources of noise:

**Quantisation.** Every value is rounded to the nearest step. We take the error as uniform over $\pm\frac\Delta2$, so its rms value is $\frac\Delta{\sqrt{12}}$.

**Clock jitter.** The sampling instant is off at random, with standard deviation $\sigma_t = 2$ ps. During that interval the input changes, which gives a voltage error of power $\frac{(2\pi fA\sigma_t)^2}{2}$.

**The amplifier.** The amplifier in front of the ADC adds white noise of 50 µV rms.

The three are uncorrelated, and are spread evenly over the band from 0 to $\frac{f_s}2=5$ MHz. The SNR is the power of the sinusoid $\frac{A^2}2$ divided by the total noise power, in $10\log_{10}$. An ideal ADC with $b$ bits has an SNR of $6.02b+1.76$ dB for a full-scale sinusoid. For a real ADC, the $b$ computed from that formula is called the **effective number of bits**.`], {},
    [r`Untuk sumber derau yang tidak berkorelasi yang dijumlahkan adalah **dayanya**, bukan nilai rms-nya.`, r`For uncorrelated noise sources it is the **powers** that add, not the rms values.`],
    part([r`Berapa nilai rms derau kuantisasinya?`, r`What is the rms value of the quantisation noise?`], 'V', adc.q, [r`$\Delta = \frac{2}{2^{14}} = 122$ µV, jadi $\frac{\Delta}{\sqrt{12}} = 35.2$ µV.`, r`$\Delta = \frac{2}{2^{14}} = 122$ µV, so $\frac{\Delta}{\sqrt{12}} = 35.2$ µV.`]),
    part([r`Berapa SNR dengan ketiga sumber derau itu bersama-sama, dalam dB?`, r`What is the SNR with all three noise sources together, in dB?`], 'dB', 10 * log10(0.125 / (adc.q ** 2 + adc.jitter + adc.heat)),
      [r`Hitung dayanya satu per satu:

| Sumber | Daya (V²) |
| Jitter | $1.97\times10^{-11}$ |
| Kuantisasi | $1.24\times10^{-9}$ |
| Penguat | $2.5\times10^{-9}$ |

Jumlahnya $3.76\times10^{-9}$ V². Daya sinusnya $\frac{0.5^2}2 = 0.125$ V², jadi SNR-nya $10\log_{10}\frac{0.125}{3.76\times10^{-9}} = 75.2$ dB.`, r`Compute the powers one by one:

| Source | Power (V²) |
| Jitter | $1.97\times10^{-11}$ |
| Quantisation | $1.24\times10^{-9}$ |
| Amplifier | $2.5\times10^{-9}$ |

The sum is $3.76\times10^{-9}$ V². The power of the sinusoid is $\frac{0.5^2}2 = 0.125$ V², so the SNR is $10\log_{10}\frac{0.125}{3.76\times10^{-9}} = 75.2$ dB.`]),
    part([r`Berapa jumlah bit efektifnya? Pakailah sinus skala penuh (amplitudo 1 V) dengan daya derau yang sama.`, r`What is the effective number of bits? Use a full-scale sinusoid (amplitude 1 V) with the same noise power.`], '', (10 * log10(0.5 / (adc.q ** 2 + adc.jitter + adc.heat)) - 10 * log10(1.5)) / (20 * log10(2)),
      [r`Sinus skala penuh punya amplitudo dua kali lebih besar, jadi SNR-nya 6.02 dB lebih tinggi: 81.2 dB. Maka $b = \frac{81.2 - 1.76}{6.02} = 13.2$ bit.

Derau penguat dan jitter memakan hampir satu dari 14 bitnya.`, r`A full-scale sinusoid has twice the amplitude, so its SNR is 6.02 dB higher: 81.2 dB. Hence $b = \frac{81.2 - 1.76}{6.02} = 13.2$ bits.

The noise of the amplifier and the jitter eat almost one of the 14 bits.`], 0.01),
    part([r`Frekuensi masukannya sekarang boleh diubah, dengan amplitudo tetap 0.5 V. Pada frekuensi berapa daya derau jitter sama besar dengan daya kedua sumber yang lain digabung?`, r`The input frequency may now be changed, with the amplitude kept at 0.5 V. At what frequency does the power of the jitter noise equal the power of the other two sources combined?`], 'Hz', sqrt(2 * (adc.q ** 2 + adc.heat)) / (PI * 2e-12),
      [r`Kedua sumber yang lain berdaya $3.74\times10^{-9}$ V². Dari $\frac{(2\pi fA\sigma_t)^2}{2} = 3.74\times10^{-9}$ didapat $f = \frac{\sqrt{7.48\times10^{-9}}}{2\pi\cdot0.5\cdot2\times10^{-12}} = 13.8$ MHz.

Frekuensi itu di atas $\frac{f_s}{2}=5$ MHz, tetapi tetap ada gunanya. Penerima radio sengaja menyampel pita yang tinggi dan membiarkannya terlipat ke bawah, dan di sana jitter yang menentukan mutunya.`, r`The other two sources have the power $3.74\times10^{-9}$ V². From $\frac{(2\pi fA\sigma_t)^2}{2} = 3.74\times10^{-9}$ we get $f = \frac{\sqrt{7.48\times10^{-9}}}{2\pi\cdot0.5\cdot2\times10^{-12}} = 13.8$ MHz.

That frequency is above $\frac{f_s}{2}=5$ MHz, but it is still useful to know. Radio receivers sample a high band on purpose and let it fold down, and there it is the jitter that decides the quality.`]),
    part([r`Masukannya diganti sinus 50 kHz beramplitudo 0.5 V. Di belakang ADC dipasang filter lolos rendah digital yang ideal dengan batas 100 kHz. Berapa SNR sesudah filter itu, dalam dB? Jitter boleh diabaikan.`, r`The input is replaced by a sinusoid of 50 kHz and amplitude 0.5 V. An ideal digital low-pass filter with its limit at 100 kHz follows the ADC. What is the SNR after that filter, in dB? Jitter may be ignored.`], 'dB', 10 * log10((0.125 * 50) / (adc.q ** 2 + adc.heat)),
      [r`Deraunya tersebar rata dari 0 sampai 5 MHz, dan filter hanya meneruskan 100 kHz, yaitu $\frac{1}{50}$ bagian. Sinusnya lewat tanpa berubah.

SNR-nya $10\log_{10}\frac{0.125\cdot50}{3.74\times10^{-9}} = 92.2$ dB, 17 dB lebih tinggi. Itu setara dengan hampir 3 bit tambahan, yang dibayar dengan pita yang lebih sempit.`, r`The noise is spread evenly from 0 to 5 MHz, and the filter passes only 100 kHz, a fraction $\frac{1}{50}$. The sinusoid passes unchanged.

The SNR is $10\log_{10}\frac{0.125\cdot50}{3.74\times10^{-9}} = 92.2$ dB, 17 dB higher. That is worth almost 3 extra bits, paid for with a narrower band.`])),

  exam('ss-segitiga', 'ubah-laju', 30, ['Segitiga yang terlipat', 'A folded triangle'],
    [r`Sebuah barisan real $x[n]$ punya spektrum berbentuk segitiga. Untuk $|\omega| < 0.4\pi$ berlaku $X(e^{j\omega}) = 1 - \frac{|\omega|}{0.4\pi}$, dan untuk $0.4\pi\le|\omega|\le\pi$ spektrumnya nol. $\omega$ dalam radian per sampel, dan $X$ periodik dengan periode $2\pi$.

**Desimasi** dengan faktor $M$ hanya menyimpan setiap sampel ke-$M$: $x_d[n] = x[Mn]$. Spektrumnya menjadi rata-rata dari $M$ salinan yang direntangkan dan digeser:

$$X_d(e^{j\omega}) = \frac1M\sum_{k=0}^{M-1}X\left(e^{j(\omega-2\pi k)/M}\right)$$

Kalau salinan-salinan itu bertumpuk, terjadilah aliasing.

**Interpolasi ideal** dengan faktor $L$ menyisipkan $L-1$ sampel di antara setiap dua sampel, tepat di kurva mulus yang melewati sampel-sampel lama. Spektrumnya $L\,X(e^{jL\omega})$ untuk $|\omega|<\frac\pi L$, dan nol sampai $\pi$.

Energi sebuah barisan adalah $\sum_n|x[n]|^2 = \frac1{2\pi}\int_{-\pi}^{\pi}|X|^2d\omega$ (Parseval).`, r`A real sequence $x[n]$ has a spectrum shaped like a triangle. For $|\omega| < 0.4\pi$ we have $X(e^{j\omega}) = 1 - \frac{|\omega|}{0.4\pi}$, and for $0.4\pi\le|\omega|\le\pi$ the spectrum is zero. $\omega$ is in radians per sample, and $X$ is periodic with period $2\pi$.

**Decimation** by a factor $M$ keeps only every $M$-th sample: $x_d[n] = x[Mn]$. Its spectrum becomes the mean of $M$ copies, stretched and shifted:

$$X_d(e^{j\omega}) = \frac1M\sum_{k=0}^{M-1}X\left(e^{j(\omega-2\pi k)/M}\right)$$

If these copies overlap, there is aliasing.

**Ideal interpolation** by a factor $L$ inserts $L-1$ samples between every two samples, exactly on the smooth curve through the old samples. Its spectrum is $L\,X(e^{jL\omega})$ for $|\omega|<\frac\pi L$, and zero up to $\pi$.

The energy of a sequence is $\sum_n|x[n]|^2 = \frac1{2\pi}\int_{-\pi}^{\pi}|X|^2d\omega$ (Parseval).`], {},
    [r`Gambarlah dulu salinan-salinannya pada sumbu $\frac\omega M$, lalu rentangkan sumbunya.`, r`First draw the copies on the axis $\frac\omega M$, and then stretch the axis.`],
    part([r`Berapa faktor desimasi $M$ terbesar yang tidak menimbulkan aliasing?`, r`What is the largest decimation factor $M$ that causes no aliasing?`], '', 2, [r`Setelah direntangkan spektrumnya mencapai $M\cdot0.4\pi$. Itu tidak boleh melebihi $\pi$, jadi $M \le 2.5$. Bilangan bulat terbesar adalah 2.`, r`After stretching, the spectrum reaches up to $M\cdot0.4\pi$. That must not exceed $\pi$, so $M \le 2.5$. The largest integer is 2.`], 0),
    part([r`$x$ didesimasi dengan $M=4$ tanpa filter lebih dulu. Hitung $X_d$ di $\omega=\pi$.`, r`$x$ is decimated by $M=4$ without a filter first. Compute $X_d$ at $\omega=\pi$.`], '', 0.1875, [r`Keempat salinan dihitung di $\frac{\pi-2\pi k}4$, yaitu di $\frac\pi4,\ -\frac\pi4,\ -\frac{3\pi}4,\ -\frac{5\pi}4$. Spektrumnya hanya tidak nol di dua yang pertama, dan nilainya masing-masing $1 - \frac{0.25}{0.4} = 0.375$.

Jadi $X_d(e^{j\pi}) = \frac14\cdot0.75 = 0.1875$.`, r`The four copies are evaluated at $\frac{\pi-2\pi k}4$, that is at $\frac\pi4,\ -\frac\pi4,\ -\frac{3\pi}4,\ -\frac{5\pi}4$. The spectrum is nonzero only at the first two, where it is $1 - \frac{0.25}{0.4} = 0.375$ each.

So $X_d(e^{j\pi}) = \frac14\cdot0.75 = 0.1875$.`]),
    part([r`Hitung energi barisan yang didesimasi itu, $\sum_n|x[4n]|^2$.`, r`Compute the energy of that decimated sequence, $\sum_n|x[4n]|^2$.`], '', 0.25 * ((1 - 0.75 ** 3) / 7.5 + 0.15 * 0.5625),
      [r`Tulis $v = \frac{\omega}{4\pi}$, jadi $0<\omega<\pi$ menjadi $0<v<0.25$. Di sana jumlah salinannya $S(v)$ terdiri dari salinan utama $1-2.5v$, dan salinan tetangga yang naik $1-2.5(0.5-v)$ mulai $v=0.1$.

Untuk $v < 0.1$ jadi $S=1-2.5v$. Untuk $0.1<v<0.25$ yang satu turun secepat yang lain naik, dan $S=0.75$ tetap.

Energinya $\frac{1}{\pi}\int_0^\pi\frac{S^2}{16}d\omega = \frac14\int_0^{0.25}S^2dv = \frac14(0.0771 + 0.0844) = 0.0404$.`, r`Write $v = \frac{\omega}{4\pi}$, so $0<\omega<\pi$ becomes $0<v<0.25$. There the sum of the copies $S(v)$ consists of the main copy $1-2.5v$, and of the rising neighbouring copy $1-2.5(0.5-v)$ from $v=0.1$ on.

For $v < 0.1$ therefore $S=1-2.5v$. For $0.1<v<0.25$ one falls as fast as the other rises, and $S=0.75$ is constant.

The energy is $\frac{1}{\pi}\int_0^\pi\frac{S^2}{16}d\omega = \frac14\int_0^{0.25}S^2dv = \frac14(0.0771 + 0.0844) = 0.0404$.`]),
    part([r`Berapa persen energi itu lebih besar dari seperempat energi $x$?`, r`By what percentage does that energy exceed one quarter of the energy of $x$?`], '%', 100 * (((1 - 0.75 ** 3) / 7.5 + 0.15 * 0.5625) / (0.4 / 3) - 1),
      [r`Energi $x$ adalah $\frac1\pi\int_0^{0.4\pi}\left(1-\frac{\omega}{0.4\pi}\right)^2d\omega = \frac{0.4}{3} = 0.1333$, dan seperempatnya 0.0333. Maka $\frac{0.0404}{0.0333}-1 = 21.1\%$.

Tanpa aliasing, desimasi selalu memberi tepat $\frac1M$ dari energinya. Kelebihannya berasal dari suku silang antara salinan-salinan yang bertumpuk.`, r`The energy of $x$ is $\frac1\pi\int_0^{0.4\pi}\left(1-\frac{\omega}{0.4\pi}\right)^2d\omega = \frac{0.4}{3} = 0.1333$, and a quarter of it is 0.0333. Hence $\frac{0.0404}{0.0333}-1 = 21.1\%$.

Without aliasing, decimation always gives exactly $\frac1M$ of the energy. The excess comes from the cross term between the overlapping copies.`]),
    part([r`Sekarang $x$ yang asli diinterpolasi secara ideal dengan $L=3$. Berapa energi hasilnya?`, r`Now the original $x$ is ideally interpolated by $L=3$. What is the energy of the result?`], '', 0.4, [r`Spektrumnya $3X(e^{j3\omega})$. Kuadrat tingginya 9 kali, dan lebarnya $\frac13$ kali, jadi energinya $3\cdot0.1333 = 0.4$.

Itu masuk akal, karena sampelnya menjadi tiga kali lebih banyak dari kurva yang sama.`, r`Its spectrum is $3X(e^{j3\omega})$. The squared height is 9 times as large, and the width $\frac13$ as large, so the energy is $3\cdot0.1333 = 0.4$.

That makes sense, because there are now three times as many samples of the same curve.`])),

  exam('ss-ekualiser', 'tunda-grup', 40, ['Kanal yang tidak bisa dibalik', 'A channel that cannot be inverted'],
    [r`Kabel telepon mengubah sinyal yang lewat. Setelah disampel, perubahan itu berlaku seperti filter

$$H(z) = (1 - 1.6z^{-1})(1 - 0.5z^{-1})$$

Penerima ingin membatalkannya dengan sebuah **ekualiser**. Kebalikan yang tepat, $\frac1{H(z)}$, punya kutub di $z=1.6$. Kutub itu di luar lingkaran satuan, jadi filter kausalnya tidak stabil.

Karena itu $H$ dipecah menjadi $H = H_{min}H_{ap}$. $H_{min}$ punya fase minimum: semua nolnya di dalam lingkaran satuan, dan $|H_{min}|=|H|$ di semua frekuensi. $H_{ap}$ adalah filter **all-pass**: besarnya 1 di semua frekuensi, jadi ia hanya mengubah fase. Ekualisernya $\frac1{H_{min}}$, yang stabil.

**Tunda grup** $\tau(\omega) = -\frac{d}{d\omega}\angle H$ adalah tunda yang dialami selubung sebuah kelompok frekuensi di sekitar $\omega$, dalam sampel. Untuk faktor $1-cz^{-1}$ dengan $c$ real berlaku $\tau = \frac{c^2 - c\cos\omega}{1 - 2c\cos\omega + c^2}$.`, r`A telephone cable changes the signal that passes through it. After sampling, that change acts like the filter

$$H(z) = (1 - 1.6z^{-1})(1 - 0.5z^{-1})$$

The receiver wants to undo it with an **equaliser**. The exact inverse, $\frac1{H(z)}$, has a pole at $z=1.6$. That pole is outside the unit circle, so the causal filter is unstable.

Therefore $H$ is split as $H = H_{min}H_{ap}$. $H_{min}$ has minimum phase: all its zeros are inside the unit circle, and $|H_{min}|=|H|$ at all frequencies. $H_{ap}$ is an **all-pass** filter: its magnitude is 1 at all frequencies, so it changes only the phase. The equaliser is $\frac1{H_{min}}$, which is stable.

The **group delay** $\tau(\omega) = -\frac{d}{d\omega}\angle H$ is the delay of the envelope of a group of frequencies around $\omega$, in samples. For a factor $1-cz^{-1}$ with real $c$ it is $\tau = \frac{c^2 - c\cos\omega}{1 - 2c\cos\omega + c^2}$.`], {},
    [r`Pantulkan nol yang di luar lingkaran ke dalam: $1 - 1.6z^{-1} = 1.6(1 - 0.625z^{-1})\cdot\frac{0.625 - z^{-1}}{1 - 0.625z^{-1}}$.`, r`Reflect the zero outside the circle to the inside: $1 - 1.6z^{-1} = 1.6(1 - 0.625z^{-1})\cdot\frac{0.625 - z^{-1}}{1 - 0.625z^{-1}}$.`],
    part([r`Cari $H_{min}(z)$. Berapa besar koefisien pertamanya, $|h_{min}[0]|$?`, r`Find $H_{min}(z)$. What is the size of its first coefficient, $|h_{min}[0]|$?`], '', 1.6, [r`Dari petunjuk, faktor pecahannya all-pass, karena pembilangnya adalah penyebut dengan koefisien yang dibalik urutannya. Yang tersisa $H_{min} = 1.6(1 - 0.625z^{-1})(1 - 0.5z^{-1})$.

Koefisien pertamanya 1.6, sedangkan koefisien pertama $h$ hanya 1.`, r`In the hint, the fraction is an all-pass, because its numerator is the denominator with the coefficients in reverse order. What remains is $H_{min} = 1.6(1 - 0.625z^{-1})(1 - 0.5z^{-1})$.

Its first coefficient is 1.6, whereas the first coefficient of $h$ is only 1.`]),
    part([r`Berapa persen dari energi $h_{min}$ berada di koefisien pertamanya?`, r`What percentage of the energy of $h_{min}$ is in its first coefficient?`], '%', (100 * 2.56) / 6.05, [r`Karena $|H_{min}|=|H|$, menurut Parseval energinya sama dengan energi $h = (1, -2.1, 0.8)$, yaitu $1 + 4.41 + 0.64 = 6.05$.

Bagiannya $\frac{1.6^2}{6.05} = 42.3\%$. Di $h$ bagian itu hanya 16.5%. Fase minimum memusatkan energinya di awal.`, r`Because $|H_{min}|=|H|$, by Parseval its energy equals that of $h = (1, -2.1, 0.8)$, which is $1 + 4.41 + 0.64 = 6.05$.

The share is $\frac{1.6^2}{6.05} = 42.3\%$. In $h$ it is only 16.5%. Minimum phase concentrates the energy at the start.`]),
    part([r`Berapa tunda grup kanal $H$ di $\omega = \pi$, dalam sampel?`, r`What is the group delay of the channel $H$ at $\omega = \pi$, in samples?`], '', 1.6 / 2.6 + 0.5 / 1.5, [r`Di $\omega=\pi$ rumusnya menjadi $\frac{c^2+c}{(1+c)^2} = \frac c{1+c}$. Tunda grup dua faktor dijumlahkan: $\frac{1.6}{2.6} + \frac{0.5}{1.5} = 0.949$ sampel.`, r`At $\omega=\pi$ the formula becomes $\frac{c^2+c}{(1+c)^2} = \frac c{1+c}$. The group delays of the two factors add up: $\frac{1.6}{2.6} + \frac{0.5}{1.5} = 0.949$ samples.`]),
    part([r`Kanal itu diikuti ekualiser $\frac{1}{H_{min}}$. Berapa tunda grup keduanya bersama-sama di $\omega = 0$, dalam sampel?`, r`The channel is followed by the equaliser $\frac{1}{H_{min}}$. What is the group delay of the two together at $\omega = 0$, in samples?`], '', 1.625 / 0.375, [r`Yang tersisa adalah all-pass $H_{ap} = \frac{a-z^{-1}}{1-az^{-1}}$ dengan $a = 0.625$. Tunda grupnya $\frac{1-a^2}{1-2a\cos\omega+a^2}$.

Di $\omega=0$ itu $\frac{1-a^2}{(1-a)^2} = \frac{1+a}{1-a} = 4.33$ sampel. Besarnya sudah rata, tetapi frekuensi rendah datang terlambat.`, r`What remains is the all-pass $H_{ap} = \frac{a-z^{-1}}{1-az^{-1}}$ with $a = 0.625$. Its group delay is $\frac{1-a^2}{1-2a\cos\omega+a^2}$.

At $\omega=0$ this is $\frac{1-a^2}{(1-a)^2} = \frac{1+a}{1-a} = 4.33$ samples. The magnitude is flat now, but the low frequencies arrive late.`]),
    part([r`Sebuah impuls satuan melewati kanal dan ekualisernya. Berapa persen dari energinya keluar di dua sampel yang pertama?`, r`A unit impulse passes through the channel and the equaliser. What percentage of its energy comes out in the first two samples?`], '%', 100 * (0.625 ** 2 + (1 - 0.625 ** 2) ** 2), [r`Uraikan $H_{ap}$ menjadi deret: $h_{ap} = a,\ -(1-a^2),\ -a(1-a^2),\dots$ Energi totalnya 1, karena $|H_{ap}|=1$.

Dua sampel pertama membawa $0.625^2 + (1-0.625^2)^2 = 0.3906 + 0.3713 = 76.2\%$. Sisanya datang sesudahnya, sebagai gema yang pendek.`, r`Expand $H_{ap}$ as a series: $h_{ap} = a,\ -(1-a^2),\ -a(1-a^2),\dots$ The total energy is 1, because $|H_{ap}|=1$.

The first two samples carry $0.625^2 + (1-0.625^2)^2 = 0.3906 + 0.3713 = 76.2\%$. The rest arrives afterwards, as a short echo.`])),

  exam('ss-pembulatan', 'struktur-filter', 35, ['Resonator enam bit', 'A six-bit resonator'],
    [r`Sebuah resonator digital dihitung dalam bentuk langsung:

$$y[n] = a_1y[n-1] - a_2y[n-2] + x[n]$$

Ia dirancang dengan kutub $re^{\pm j\theta}$, dengan $r=0.95$ dan $\theta=30°$. Dari $(1-re^{j\theta}z^{-1})(1-re^{-j\theta}z^{-1})$ didapat $a_1=2r\cos\theta$ dan $a_2=r^2$. Sudut $\theta$ menentukan frekuensi resonansinya, dan $r$ menentukan seberapa lama ia berdengung.

Prosesornya hanya menyimpan 6 bit di belakang koma untuk setiap koefisien, jadi $a_1$ dan $a_2$ harus dibulatkan ke kelipatan $\frac1{64}$ yang terdekat.

Untuk bagian terakhir, setiap hasil kali juga dibulatkan, dengan langkah $\Delta$. Pembulatan seperti itu berlaku seperti derau putih bervariansi $\frac{\Delta^2}{12}$ yang ditambahkan ke masukannya. Di keluaran variansinya dikalikan $\sum h^2$, dengan $h$ respons impuls resonatornya.`, r`A digital resonator is computed in direct form:

$$y[n] = a_1y[n-1] - a_2y[n-2] + x[n]$$

It is designed with poles $re^{\pm j\theta}$, with $r=0.95$ and $\theta=30°$. From $(1-re^{j\theta}z^{-1})(1-re^{-j\theta}z^{-1})$ we get $a_1=2r\cos\theta$ and $a_2=r^2$. The angle $\theta$ sets the resonance frequency, and $r$ sets how long it rings.

The processor stores only 6 fractional bits for each coefficient, so $a_1$ and $a_2$ must be rounded to the nearest multiple of $\frac1{64}$.

For the last part, every product is rounded as well, with step $\Delta$. Such a rounding acts like white noise of variance $\frac{\Delta^2}{12}$ added at the input. At the output its variance is multiplied by $\sum h^2$, with $h$ the impulse response of the resonator.`], {},
    [r`Bulatkan $64a_1$ dan $64a_2$ ke bilangan bulat, lalu hitung kembali $r$ dan $\theta$.`, r`Round $64a_1$ and $64a_2$ to integers, and then compute $r$ and $\theta$ again.`],
    part([r`Berapa jari-jari kutubnya $r$ setelah pembulatan? Berikan paling sedikit 4 angka.`, r`What is the pole radius $r$ after rounding? Give at least 4 digits.`], '', sqrt(58 / 64), [r`$a_2 = 0.9025 = \frac{57.76}{64}$, dibulatkan menjadi $\frac{58}{64}$. Jadi $r = \sqrt{0.90625} = 0.9520$.`, r`$a_2 = 0.9025 = \frac{57.76}{64}$, rounded to $\frac{58}{64}$. So $r = \sqrt{0.90625} = 0.9520$.`], 0.001),
    part([r`Berapa sudut kutubnya $\theta$ setelah pembulatan?`, r`What is the pole angle $\theta$ after rounding?`], '°', acos(105 / 128 / sqrt(58 / 64)) / deg, [r`$a_1 = 2\cdot0.95\cos30° = 1.6454 = \frac{105.3}{64}$, dibulatkan menjadi $\frac{105}{64} = 1.6406$.

$\cos\theta = \frac{a_1}{2r} = \frac{1.6406}{2\cdot0.9520} = 0.8617$, jadi $\theta=30.49°$. Frekuensi resonansinya meleset 1.6%, lebih dari seperempat dari setengah nada.`, r`$a_1 = 2\cdot0.95\cos30° = 1.6454 = \frac{105.3}{64}$, rounded to $\frac{105}{64} = 1.6406$.

$\cos\theta = \frac{a_1}{2r} = \frac{1.6406}{2\cdot0.9520} = 0.8617$, so $\theta=30.49°$. The resonance frequency is off by 1.6%, which is more than a quarter of a semitone.`], 0.004),
    part([r`$a_2$ tetap $\frac{58}{64}$. Berapa sudut $\theta$ **terkecil** yang bisa dibuat dengan kutub yang masih kompleks?`, r`$a_2$ stays $\frac{58}{64}$. What is the **smallest** angle $\theta$ that can be made with poles that are still complex?`], '°', acos(121 / 128 / sqrt(58 / 64)) / deg, [r`Kutubnya kompleks kalau $a_1 < 2r = 1.9039 = \frac{121.9}{64}$. Kelipatan terbesar yang boleh adalah $\frac{121}{64}$, jadi $\cos\theta = 0.9930$ dan $\theta = 6.78°$.

Di antara 0 dan 6.78° tidak ada sudut lain. Dengan $f_s = 48$ kHz berarti resonansi di bawah 900 Hz tidak bisa dibuat. Untuk nada bas karena itu dipakai struktur yang lain, atau bit yang lebih banyak.`, r`The poles are complex if $a_1 < 2r = 1.9039 = \frac{121.9}{64}$. The largest multiple allowed is $\frac{121}{64}$, so $\cos\theta = 0.9930$ and $\theta = 6.78°$.

There is no other angle between 0 and 6.78°. With $f_s = 48$ kHz this means that resonances below 900 Hz cannot be made. For bass one therefore uses another structure, or more bits.`]),
    part([r`Kembali ke kutub rancangannya ($r=0.95$, $\theta=30°$). Berapa penguatan $|H|$ terbesar di antara semua frekuensi?`, r`Back to the designed poles ($r=0.95$, $\theta=30°$). What is the largest gain $|H|$ over all frequencies?`], '', 1 / ((1 - 0.9025) * 0.5), [r`Tulis penyebutnya $D(e^{j\omega})$. $|D|^2$ adalah fungsi kuadrat dari $\cos\omega$. Minimumnya di $\cos\omega = \frac{1+r^2}{2r}\cos\theta$, dan nilainya di sana $(1-r^2)^2\sin^2\theta$.

Penguatan terbesarnya jadi $\frac{1}{(1-r^2)\sin\theta} = \frac1{0.0975\cdot0.5} = 20.5$.`, r`Call the denominator $D(e^{j\omega})$. $|D|^2$ is a quadratic function of $\cos\omega$. Its minimum is at $\cos\omega = \frac{1+r^2}{2r}\cos\theta$, where its value is $(1-r^2)^2\sin^2\theta$.

The largest gain is therefore $\frac{1}{(1-r^2)\sin\theta} = \frac1{0.0975\cdot0.5} = 20.5$.`]),
    part([r`Masih dengan kutub rancangannya, kedua hasil kali $a_1y[n-1]$ dan $a_2y[n-2]$ dibulatkan sendiri-sendiri. Berapa dB variansi derau di keluaran di atas $\frac{\Delta^2}{12}$?`, r`Still with the designed poles, the two products $a_1y[n-1]$ and $a_2y[n-2]$ are rounded separately. How many dB is the noise variance at the output above $\frac{\Delta^2}{12}$?`], 'dB', 10 * log10((2 * 1.9025) / (0.0975 * (1 - 2 * 0.9025 * 0.5 + 0.9025 ** 2))),
      [r`Untuk resonator ini $\sum h^2 = \frac{1+r^2}{(1-r^2)(1 - 2r^2\cos2\theta + r^4)} = \frac{1.9025}{0.0975\cdot0.9120} = 21.4$.

Ada dua sumber derau yang sama besar, jadi faktornya 42.8, yaitu 16.3 dB. Karena satu bit bernilai 6.02 dB, resonator ini kehilangan 2.7 bit.`, r`For this resonator $\sum h^2 = \frac{1+r^2}{(1-r^2)(1 - 2r^2\cos2\theta + r^4)} = \frac{1.9025}{0.0975\cdot0.9120} = 21.4$.

There are two equal noise sources, so the factor is 42.8, which is 16.3 dB. Because one bit is worth 6.02 dB, this resonator loses 2.7 bits.`])),

  exam('ss-chebyshev', 'desain-iir', 40, ['Satu spesifikasi, dua keluarga', 'One specification, two families'],
    [r`Sebuah filter lolos rendah digital bekerja dengan $f_s = 8$ kHz. Sampai $f_p=1$ kHz redamannya paling besar 0.5 dB. Mulai 1.6 kHz redamannya paling kecil 40 dB. Kita membandingkan dua keluarga filter yang memenuhi syarat itu.

Filter digitalnya dibuat dari filter analog dengan **transformasi bilinear**. Frekuensi digital $f$ menjadi frekuensi analog $\Omega \propto \tan\frac{\pi f}{f_s}$. Tepi-tepi pitanya menjadi $\Omega_p$ dan $\Omega_s$, dan hanya perbandingannya yang penting. Orde $N$ adalah banyaknya kutub, dan harus bilangan bulat.

**Butterworth:** $|H|^2 = \frac1{1+\varepsilon^2(\Omega/\Omega_p)^{2N}}$. Redamannya terus naik.

**Chebyshev:** $|H|^2 = \frac1{1+\varepsilon^2T_N^2(\Omega/\Omega_p)}$, dengan $T_N(x) = \cosh(N\,\mathrm{arccosh}\,x)$ untuk $x\ge1$. Di pita lolos redamannya berayun di antara 0 dan sebuah nilai tetap, yang disebut **riak**.

Untuk keduanya redaman di $\Omega_p$ adalah $10\log_{10}(1+\varepsilon^2)$. Untuk 0.5 dB jadi $\varepsilon^2 = 10^{0.05}-1 = 0.1220$.`, r`A digital low-pass filter runs at $f_s = 8$ kHz. Up to $f_p=1$ kHz its loss is at most 0.5 dB. From 1.6 kHz on its loss is at least 40 dB. We compare two families of filters that meet this specification.

The digital filter is made from an analogue one with the **bilinear transform**. The digital frequency $f$ becomes the analogue frequency $\Omega \propto \tan\frac{\pi f}{f_s}$. The band edges become $\Omega_p$ and $\Omega_s$, and only their ratio matters. The order $N$ is the number of poles, and it must be an integer.

**Butterworth:** $|H|^2 = \frac1{1+\varepsilon^2(\Omega/\Omega_p)^{2N}}$. Its loss keeps rising.

**Chebyshev:** $|H|^2 = \frac1{1+\varepsilon^2T_N^2(\Omega/\Omega_p)}$, with $T_N(x) = \cosh(N\,\mathrm{arccosh}\,x)$ for $x\ge1$. In the passband its loss swings between 0 and a fixed value, called the **ripple**.

For both the loss at $\Omega_p$ is $10\log_{10}(1+\varepsilon^2)$. For 0.5 dB therefore $\varepsilon^2 = 10^{0.05}-1 = 0.1220$.`], {},
    [r`Syarat 40 dB di $\Omega_s$ berarti $\varepsilon^2(\cdot)^2\ge10^4-1$. Kutub Chebyshev terletak di $-\sinh v\sin\phi_k + j\cosh v\cos\phi_k$, dengan $v = \frac1N\mathrm{arcsinh}\frac1\varepsilon$ dan $\phi_k = \frac{(2k-1)\pi}{2N}$, kalau $\Omega_p=1$.`, r`The 40 dB condition at $\Omega_s$ means $\varepsilon^2(\cdot)^2\ge10^4-1$. The Chebyshev poles lie at $-\sinh v\sin\phi_k + j\cosh v\cos\phi_k$, with $v = \frac1N\mathrm{arcsinh}\frac1\varepsilon$ and $\phi_k = \frac{(2k-1)\pi}{2N}$, when $\Omega_p=1$.`],
    part([r`Berapa perbandingan kedua tepi pita filter analognya, $\frac{\Omega_s}{\Omega_p}$?`, r`What is the ratio of the two band edges of the analogue filter, $\frac{\Omega_s}{\Omega_p}$?`], '', ratio, [r`$\frac{\tan(\pi\cdot1.6/8)}{\tan(\pi\cdot1/8)} = \frac{0.7265}{0.4142} = 1.754$.

Itu lebih longgar dari 1.6. Transformasi bilinear menjauhkan kedua tepinya, dan itu memudahkan rancangannya.`, r`$\frac{\tan(\pi\cdot1.6/8)}{\tan(\pi\cdot1/8)} = \frac{0.7265}{0.4142} = 1.754$.

That is wider than 1.6. The bilinear transform moves the two edges apart, which makes the design easier.`]),
    part([r`Berapa orde terkecil untuk filter Butterworth?`, r`What is the lowest order for a Butterworth filter?`], '', 11, [r`Kita membutuhkan $1.754^N \ge \sqrt{\frac{9999}{0.1220}} = 286$, jadi $N\ge\frac{\ln286}{\ln1.754} = 10.07$. Ordenya **11**, karena selisih yang hanya 0.07.`, r`We need $1.754^N \ge \sqrt{\frac{9999}{0.1220}} = 286$, so $N\ge\frac{\ln286}{\ln1.754} = 10.07$. The order is **11**, because of a margin of only 0.07.`], 0),
    part([r`Berapa orde terkecil untuk filter Chebyshev dengan riak 0.5 dB?`, r`What is the lowest order for a Chebyshev filter with 0.5 dB of ripple?`], '', 6, [r`Sekarang $T_N(1.754)\ge286$, jadi $N\ge\frac{\mathrm{arccosh}\,286}{\mathrm{arccosh}\,1.754} = \frac{6.35}{1.16} = 5.47$, dan $N=6$. Riak di pita lolos menghemat hampir separuh kutubnya.`, r`Now $T_N(1.754)\ge286$, so $N\ge\frac{\mathrm{arccosh}\,286}{\mathrm{arccosh}\,1.754} = \frac{6.35}{1.16} = 5.47$, and $N=6$. Ripple in the passband saves almost half of the poles.`], 0),
    part([r`Berapa redaman filter Chebyshev orde 6 itu di 1.6 kHz, dengan riak tetap 0.5 dB?`, r`What is the loss of that sixth-order Chebyshev filter at 1.6 kHz, with the ripple kept at 0.5 dB?`], 'dB', 10 * log10(1 + eps2 * cosh(6 * acosh(ratio)) ** 2), [r`$T_6(1.754) = \cosh(6\cdot1.162) = 532$, jadi redamannya $10\log_{10}(1 + 0.1220\cdot532^2) = 45.4$ dB. Itu 5.4 dB lebih dari yang diminta.`, r`$T_6(1.754) = \cosh(6\cdot1.162) = 532$, so the loss is $10\log_{10}(1 + 0.1220\cdot532^2) = 45.4$ dB. That is 5.4 dB more than required.`], 0.01),
    part([r`Kelebihan itu dipakai untuk mengecilkan riaknya. Berapa riak terkecil untuk orde 6 yang masih memberi 40 dB di 1.6 kHz?`, r`That surplus is used to make the ripple smaller. What is the smallest ripple for order 6 that still gives 40 dB at 1.6 kHz?`], 'dB', 10 * log10(1 + 9999 / cosh(6 * acosh(ratio)) ** 2), [r`Pilih $\varepsilon$ supaya syarat 40 dB terpenuhi tepat: $\varepsilon^2 = \frac{9999}{532^2} = 0.0353$. Riaknya menjadi $10\log_{10}1.0353 = 0.151$ dB, tanpa kutub tambahan.`, r`Choose $\varepsilon$ so that the 40 dB condition is met exactly: $\varepsilon^2 = \frac{9999}{532^2} = 0.0353$. The ripple becomes $10\log_{10}1.0353 = 0.151$ dB, without any extra poles.`]),
    part([r`Faktor kualitas sepasang kutub $s$ adalah $Q = \frac{|s|}{2|\mathrm{Re}\,s|}$. Berapa $Q$ pasangan kutub analog yang paling tajam dari filter Chebyshev orde 6 dengan riak 0.5 dB?`, r`The quality factor of a pole pair $s$ is $Q = \frac{|s|}{2|\mathrm{Re}\,s|}$. What is $Q$ of the sharpest analogue pole pair of the sixth-order Chebyshev filter with 0.5 dB of ripple?`], '', Math.hypot(sinh(bend) * sin(PI / 12), cosh(bend) * cos(PI / 12)) / (2 * sinh(bend) * sin(PI / 12)),
      [r`$v = \frac16\mathrm{arcsinh}\frac{1}{0.3493} = 0.2955$. Pasangan yang paling dekat dengan sumbu imajiner punya $\phi_1=15°$: $s=-\sinh v\sin15° + j\cosh v\cos15° = -0.0776 + j1.008$.

$Q = \frac{1.011}{2\cdot0.0776} = 6.51$. Di filter digitalnya pasangan inilah yang membutuhkan koefisien paling teliti.`, r`$v = \frac16\mathrm{arcsinh}\frac{1}{0.3493} = 0.2955$. The pair closest to the imaginary axis has $\phi_1=15°$: $s=-\sinh v\sin15° + j\cosh v\cos15° = -0.0776 + j1.008$.

$Q = \frac{1.011}{2\cdot0.0776} = 6.51$. In the digital filter it is this pair that needs the most precise coefficients.`])),

  exam('ss-tujuh-koefisien', 'fir-jendela', 30, ['Tujuh koefisien', 'Seven coefficients'],
    [r`Kita merancang filter lolos rendah FIR yang kecil dengan metode jendela. Filter idealnya meneruskan $|\omega|<\omega_c=\frac\pi2$ dan ditunda 3 sampel supaya bisa dibuat kausal. Respons impulsnya

$$h_d[n] = \frac{\sin\left(\pi(n-3)/2\right)}{\pi(n-3)},\qquad h_d[3]=\tfrac12$$

Barisan itu tak hingga panjangnya. Kita hanya menyimpan $n=0,\dots,6$, dan mengalikannya dengan jendela Hamming

$$w[n] = 0.54 - 0.46\cos\frac{2\pi n}{6}$$

Filternya $h[n]=h_d[n]w[n]$, dengan 7 koefisien yang simetris terhadap $n=3$. Ia bekerja pada 8000 sampel per detik. Responsnya $H(e^{j\omega}) = \sum_{n=0}^6h[n]e^{-j\omega n}$, dan dalam dB $20\log_{10}|H|$.`, r`We design a small FIR low-pass filter with the window method. The ideal filter passes $|\omega|<\omega_c=\frac\pi2$ and is delayed by 3 samples so that it can be made causal. Its impulse response is

$$h_d[n] = \frac{\sin\left(\pi(n-3)/2\right)}{\pi(n-3)},\qquad h_d[3]=\tfrac12$$

That sequence is infinitely long. We keep only $n=0,\dots,6$, and multiply it by the Hamming window

$$w[n] = 0.54 - 0.46\cos\frac{2\pi n}{6}$$

The filter is $h[n]=h_d[n]w[n]$, with 7 coefficients that are symmetric about $n=3$. It runs at 8000 samples per second. Its response is $H(e^{j\omega}) = \sum_{n=0}^6h[n]e^{-j\omega n}$, and in dB $20\log_{10}|H|$.`], {},
    [r`$h_d[1]=h_d[5]=0$, jadi hanya ada tiga nilai yang berbeda: $h[0]$, $h[2]$ dan $h[3]$.`, r`$h_d[1]=h_d[5]=0$, so there are only three different values: $h[0]$, $h[2]$ and $h[3]$.`],
    part([r`Hitung koefisien $h[2]$.`, r`Compute the coefficient $h[2]$.`], '', 0.77 / PI, [r`$h_d[2] = \frac{\sin(-\pi/2)}{-\pi} = \frac1\pi$. Jendelanya $w[2] = 0.54 - 0.46\cos\frac{2\pi}3 = 0.54 + 0.23 = 0.77$.

Jadi $h[2] = \frac{0.77}\pi = 0.2451$.`, r`$h_d[2] = \frac{\sin(-\pi/2)}{-\pi} = \frac1\pi$. The window is $w[2] = 0.54 - 0.46\cos\frac{2\pi}3 = 0.54 + 0.23 = 0.77$.

So $h[2] = \frac{0.77}\pi = 0.2451$.`]),
    part([r`Berapa penguatan filter ini untuk masukan yang tetap ($\omega=0$)?`, r`What is the gain of this filter for a constant input ($\omega=0$)?`], '', 0.5 + (2 * 0.77) / PI - (2 * 0.08) / (3 * PI), [r`Penguatannya jumlah semua koefisien. $h[0] = -\frac1{3\pi}\cdot0.08 = -0.00849$ dan $h[3]=\tfrac12$.

Jumlahnya $0.5 + 2(0.2451) - 2(0.00849) = 0.973$, bukan tepat 1. Dalam praktik semua koefisien dibagi dengan bilangan ini.`, r`The gain is the sum of all coefficients. $h[0] = -\frac1{3\pi}\cdot0.08 = -0.00849$ and $h[3]=\tfrac12$.

The sum is $0.5 + 2(0.2451) - 2(0.00849) = 0.973$, not exactly 1. In practice all coefficients are divided by this number.`], 0.005),
    part([r`Berapa $|H|$ di frekuensi tertinggi, $\omega = \pi$, dalam dB?`, r`What is $|H|$ at the highest frequency, $\omega = \pi$, in dB?`], 'dB', dB(0.5 - (2 * 0.77) / PI + (2 * 0.08) / (3 * PI)), [r`Di $\omega=\pi$ suku-suku yang berjarak ganjil dari tengah berganti tanda: $|H| = 0.5 - 0.4902 + 0.0170 = 0.0268$, yaitu $-31.4$ dB.

Penguatan di 0 dan di $\pi$ berjumlah tepat 1. Filter dengan sifat itu disebut filter setengah pita.`, r`At $\omega=\pi$ the terms at an odd distance from the middle change sign: $|H| = 0.5 - 0.4902 + 0.0170 = 0.0268$, which is $-31.4$ dB.

The gains at 0 and at $\pi$ add up to exactly 1. A filter with this property is called a half-band filter.`]),
    part([r`Berapa detik filter ini menunda sinyalnya?`, r`By how many seconds does this filter delay the signal?`], 's', 3 / 8000, [r`Koefisiennya simetris terhadap $n=3$, jadi fasenya lurus dan semua frekuensi tertunda 3 sampel: $\frac3{8000} = 375$ µs.`, r`The coefficients are symmetric about $n=3$, so the phase is linear and all frequencies are delayed by 3 samples: $\frac3{8000} = 375$ µs.`]),
    part([r`Sekarang ketujuh koefisiennya boleh dipilih bebas. Berapa nilai terkecil dari galat kuadrat rata-rata $\frac{1}{2\pi}\int_{-\pi}^{\pi}|H_d - H|^2d\omega$, dengan $H_d$ respons filter idealnya?`, r`Now the seven coefficients may be chosen freely. What is the smallest value of the mean square error $\frac{1}{2\pi}\int_{-\pi}^{\pi}|H_d - H|^2d\omega$, with $H_d$ the response of the ideal filter?`], '', 0.25 - 2 / PI ** 2 - 2 / (9 * PI ** 2),
      [r`Menurut Parseval galat itu sama dengan $\sum_n(h_d[n]-h[n])^2$. Yang terkecil dicapai kalau ketujuh koefisien itu sama dengan $h_d$, tanpa jendela. Sisanya adalah jumlah kuadrat koefisien yang dibuang.

$\sum_nh_d^2 = \frac{\omega_c}{\pi} = \tfrac12$, dan yang disimpan $\frac14 + \frac{2}{\pi^2} + \frac{2}{9\pi^2} = 0.4752$. Jadi galatnya 0.0248.

Jendela Hamming memberi galat rata-rata yang lebih besar, tetapi riaknya di pita henti jauh lebih kecil.`, r`By Parseval that error equals $\sum_n(h_d[n]-h[n])^2$. It is smallest when the seven coefficients equal $h_d$, without a window. What is left is the sum of the squares of the dropped coefficients.

$\sum_nh_d^2 = \frac{\omega_c}{\pi} = \tfrac12$, and the kept ones give $\frac14 + \frac{2}{\pi^2} + \frac{2}{9\pi^2} = 0.4752$. So the error is 0.0248.

The Hamming window gives a larger mean error, but its ripple in the stopband is much smaller.`])),

  exam('ss-optimal-tangan', 'fir-optimal', 40, ['Filter optimal dengan tangan', 'An optimal filter by hand'],
    [r`Filter FIR dengan koefisien yang simetris punya respons $e^{-j\omega M/2}A(\omega)$, dengan $A$ real. Untuk $2L+1$ koefisien $A(\omega) = \sum_{k=0}^{L}c_k\cos k\omega$. Koefisien tengahnya $c_0$, dan koefisien yang berjarak $k$ dari tengah adalah $\frac{c_k}2$.

Kita menginginkan filter lolos rendah: $A=1$ di pita lolos $0 \le \omega \le \frac\pi3$, dan $A=0$ di pita henti $\frac\pi2 \le \omega \le \pi$. Di antara keduanya $A$ boleh apa saja. Filter yang **optimal** adalah yang galat terbesarnya, $\delta$, di kedua pita itu sekecil mungkin.

Dengan $x = \cos\omega$, $A$ menjadi polinom berderajat $L$ dalam $x$. Teorema alternasi mengatakan: polinom itu optimal kalau, dan hanya kalau, galatnya mencapai $\pm\delta$ dengan tanda berselang-seling di paling sedikit $L+2$ titik.`, r`An FIR filter with symmetric coefficients has the response $e^{-j\omega M/2}A(\omega)$, with $A$ real. For $2L+1$ coefficients $A(\omega) = \sum_{k=0}^{L}c_k\cos k\omega$. The middle coefficient is $c_0$, and the coefficient a distance $k$ from the middle is $\frac{c_k}2$.

We want a low-pass filter: $A=1$ in the passband $0 \le \omega \le \frac\pi3$, and $A=0$ in the stopband $\frac\pi2 \le \omega \le \pi$. Between the two $A$ may be anything. The **optimal** filter is the one whose largest error, $\delta$, over both bands is as small as possible.

With $x = \cos\omega$, $A$ becomes a polynomial of degree $L$ in $x$. The alternation theorem says: that polynomial is optimal if, and only if, its error reaches $\pm\delta$ with alternating signs at no fewer than $L+2$ points.`], {},
    [r`Pita lolosnya menjadi $\frac12 \le x \le 1$, dan pita hentinya $-1 \le x \le 0$. Tepi-tepi pita hampir selalu termasuk titik alternasi.`, r`The passband becomes $\frac12 \le x \le 1$, and the stopband $-1 \le x \le 0$. The band edges are almost always alternation points.`],
    part([r`Untuk filter dengan 3 koefisien ($L=1$), berapa $\delta$ terkecil yang mungkin?`, r`For a filter with 3 coefficients ($L=1$), what is the smallest possible $\delta$?`], '', 1 / 3, [r`$A = a + bx$ membutuhkan 3 alternasi. Pilih $x = -1,\ 0,\ \tfrac12$ dengan galat $-\delta,\ +\delta,\ -\delta$: $a - b = -\delta$, $a = \delta$, dan $a + \tfrac b2 = 1 - \delta$.

Dari dua yang pertama $b = 2\delta$, dan yang ketiga memberi $2\delta = 1 - \delta$, jadi $\delta = \tfrac13$. Periksa di $x = 1$: $A=1$, galatnya 0, jadi tidak ada galat yang lebih besar ✓.`, r`$A = a + bx$ needs 3 alternations. Choose $x = -1,\ 0,\ \tfrac12$ with the errors $-\delta,\ +\delta,\ -\delta$: $a - b = -\delta$, $a = \delta$, and $a + \tfrac b2 = 1 - \delta$.

The first two give $b = 2\delta$, and the third gives $2\delta = 1 - \delta$, so $\delta = \tfrac13$. Check at $x = 1$: $A=1$, the error is 0, so no error is larger ✓.`]),
    part([r`Berapa koefisien tengah dari filter 3 koefisien itu?`, r`What is the middle coefficient of that 3-coefficient filter?`], '', 1 / 3, [r`$A = \tfrac13 + \tfrac23\cos\omega$, jadi koefisien tengahnya $\tfrac13$, dan kedua koefisien di sebelahnya $\tfrac12\cdot\tfrac23 = \tfrac13$.

Filternya $\left(\tfrac13, \tfrac13, \tfrac13\right)$. Rata-rata bergerak ternyata optimal untuk syarat ini.`, r`$A = \tfrac13 + \tfrac23\cos\omega$, so the middle coefficient is $\tfrac13$, and the two beside it are $\tfrac12\cdot\tfrac23 = \tfrac13$.

The filter is $\left(\tfrac13, \tfrac13, \tfrac13\right)$. The moving average turns out to be optimal for this specification.`]),
    part([r`Untuk filter dengan 5 koefisien ($L=2$), berapa $\delta$ terkecil yang mungkin?`, r`For a filter with 5 coefficients ($L=2$), what is the smallest possible $\delta$?`], '', 5 / 18, [r`$A = a + bx + cx^2$ membutuhkan 4 alternasi. Pilih keempat tepi pitanya, $x=-1,\ 0,\ \tfrac12,\ 1$, dengan galat $-\delta,\ +\delta,\ -\delta,\ +\delta$.

$A(0) = \delta$, $A(\tfrac12) = 1 - \delta$ dan $A(1) = 1 + \delta$ memberi $a=\delta$, $b = 3 - 8\delta$ dan $c = 8\delta - 2$. Lalu $A(-1) = 17\delta - 5 = -\delta$, jadi $\delta = \tfrac{5}{18}$.

$A$ naik terus di kedua pita, jadi tidak ada galat yang lebih besar di tengahnya ✓.`, r`$A = a + bx + cx^2$ needs 4 alternations. Choose the four band edges, $x=-1,\ 0,\ \tfrac12,\ 1$, with the errors $-\delta,\ +\delta,\ -\delta,\ +\delta$.

$A(0) = \delta$, $A(\tfrac12) = 1 - \delta$ and $A(1) = 1 + \delta$ give $a=\delta$, $b = 3 - 8\delta$ and $c = 8\delta - 2$. Then $A(-1) = 17\delta - 5 = -\delta$, so $\delta = \tfrac{5}{18}$.

$A$ keeps rising in both bands, so there is no larger error inside them ✓.`]),
    part([r`Berapa koefisien pertama $h[0]$ dari filter 5 koefisien itu?`, r`What is the first coefficient $h[0]$ of that 5-coefficient filter?`], '', 1 / 18, [r`$c = \tfrac{40}{18} - 2 = \tfrac29$. Karena $x^2=\cos^2\omega = \tfrac12(1+\cos2\omega)$, koefisien di depan $\cos2\omega$ adalah $\tfrac c2$.

$h[0]$ berjarak 2 dari tengah, jadi nilainya separuh dari itu: $\tfrac c4 = \tfrac1{18}$.`, r`$c = \tfrac{40}{18} - 2 = \tfrac29$. Because $x^2=\cos^2\omega = \tfrac12(1+\cos2\omega)$, the coefficient in front of $\cos2\omega$ is $\tfrac c2$.

$h[0]$ is a distance 2 from the middle, so it is half of that: $\tfrac c4 = \tfrac1{18}$.`]),
    part([r`Kembali ke 3 koefisien, tetapi sekarang galat di pita henti dihitung 10 kali lebih berat daripada galat di pita lolos. Berapa galat terbesar di pita hentinya?`, r`Back to 3 coefficients, but now an error in the stopband counts 10 times as much as one in the passband. What is the largest error in the stopband?`], '', 1 / 12, [r`Titik alternasinya sama, tetapi galat di pita lolos menjadi $\delta_p = 10\delta_s$. Maka $a = \delta_s$, $b = 2\delta_s$ dan $a+\tfrac b2 = 2\delta_s = 1 - 10\delta_s$, jadi $\delta_s = \tfrac1{12}$.

Harganya, di pita lolos $A$ hanya antara $\tfrac16$ dan $\tfrac14$. Bobot hanya memindahkan galat dari satu pita ke pita lain.`, r`The alternation points are the same, but the error in the passband becomes $\delta_p = 10\delta_s$. Hence $a = \delta_s$, $b = 2\delta_s$ and $a+\tfrac b2 = 2\delta_s = 1 - 10\delta_s$, so $\delta_s = \tfrac1{12}$.

The price is that in the passband $A$ lies only between $\tfrac16$ and $\tfrac14$. Weights merely move the error from one band to the other.`])),
];

export const FFT = [
  exam('ss-spektrum-sebagian', 'dft', 30, ['Lima angka cukup', 'Five numbers suffice'],
    [r`Transformasi Fourier diskrit (DFT) dari barisan $x[0],\dots,x[N-1]$ adalah

$$X[k] = \sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N},\qquad x[n] = \frac1N\sum_{k=0}^{N-1}X[k]e^{j2\pi kn/N}$$

Untuk barisan yang real berlaku $X[N-k]=\overline{X[k]}$. Karena itu separuh dari nilai-nilainya sudah cukup.

Sebuah barisan **real** $x[n]$ sepanjang $N=8$ punya DFT

| $X[0]$ | $X[1]$ | $X[2]$ | $X[3]$ | $X[4]$ |
| $12$ | $1-3j$ | $-2j$ | $2+j$ | $4$ |`, r`The discrete Fourier transform (DFT) of a sequence $x[0],\dots,x[N-1]$ is

$$X[k] = \sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N},\qquad x[n] = \frac1N\sum_{k=0}^{N-1}X[k]e^{j2\pi kn/N}$$

For a real sequence $X[N-k]=\overline{X[k]}$. That is why half of the values are already enough.

A **real** sequence $x[n]$ of length $N=8$ has the DFT

| $X[0]$ | $X[1]$ | $X[2]$ | $X[3]$ | $X[4]$ |
| $12$ | $1-3j$ | $-2j$ | $2+j$ | $4$ |`], {},
    [r`Semua bagian bisa dijawab langsung dari $X[k]$, tanpa menghitung $x[n]$ satu per satu.`, r`Every part can be answered directly from $X[k]$, without computing $x[n]$ one by one.`],
    part([r`Hitung $x[4]$.`, r`Compute $x[4]$.`], '', 1.25, [r`Untuk $n=4$ eksponensialnya $e^{j\pi k}=(-1)^k$. Pasangan $k$ dan $8-k$ berjumlah $2\,\mathrm{Re}X[k]$:

$x[4] = \frac18(12 - 2\cdot1 + 2\cdot0 - 2\cdot2 + 4) = 1.25$.`, r`For $n=4$ the exponential is $e^{j\pi k}=(-1)^k$. The pair $k$ and $8-k$ adds up to $2\,\mathrm{Re}X[k]$:

$x[4] = \frac18(12 - 2\cdot1 + 2\cdot0 - 2\cdot2 + 4) = 1.25$.`]),
    part([r`Hitung energinya, $\sum_{n=0}^7x[n]^2$.`, r`Compute the energy, $\sum_{n=0}^7x[n]^2$.`], '', 24.75, [r`Menurut Parseval energinya $\frac18\sum|X[k]|^2$. Nilai $|X[k]|^2$ adalah 144, 10, 4, 5 dan 16, dan yang di tengah masing-masing muncul dua kali.

$\frac18(144 + 2\cdot10 + 2\cdot4 + 2\cdot5 + 16) = 24.75$.`, r`By Parseval the energy is $\frac18\sum|X[k]|^2$. The values of $|X[k]|^2$ are 144, 10, 4, 5 and 16, and the middle ones each occur twice.

$\frac18(144 + 2\cdot10 + 2\cdot4 + 2\cdot5 + 16) = 24.75$.`]),
    part([r`Hitung $\sum_{n=0}^7x[n]\,x[(n+1) \bmod 8]$, yaitu korelasi barisan itu dengan dirinya sendiri yang digeser melingkar satu langkah.`, r`Compute $\sum_{n=0}^7x[n]\,x[(n+1) \bmod 8]$, the correlation of the sequence with itself shifted circularly by one step.`], '', (128 + 10 * Math.SQRT1_2 * 2 - 10 * Math.SQRT1_2) / 8, [r`Korelasi melingkar punya DFT $|X[k]|^2$, jadi nilainya untuk pergeseran 1 adalah $\frac18\sum|X[k]|^2\cos\frac{2\pi k}{8}$:

$\frac18(144 + 20\cdot0.707 + 0 - 10\cdot0.707 - 16) = 16.9$.`, r`The circular correlation has the DFT $|X[k]|^2$, so its value for a shift of 1 is $\frac18\sum|X[k]|^2\cos\frac{2\pi k}{8}$:

$\frac18(144 + 20\cdot0.707 + 0 - 10\cdot0.707 - 16) = 16.9$.`]),
    part([r`Barisan baru dibuat dengan $z[n] = x[n]\cos\frac{\pi n}{4}$. Hitung $|Z[1]|$.`, r`A new sequence is made by $z[n] = x[n]\cos\frac{\pi n}{4}$. Compute $|Z[1]|$.`], '', sqrt(37), [r`$\cos\frac{2\pi n}8$ adalah jumlah dua eksponensial, yang menggeser spektrumnya satu titik ke kiri dan ke kanan: $Z[k] = \frac12(X[k-1] + X[k+1])$.

$Z[1] = \frac12(X[0]+X[2]) = \frac12(12 - 2j) = 6 - j$, dan besarnya $\sqrt{37} = 6.08$.`, r`$\cos\frac{2\pi n}8$ is a sum of two exponentials, which shift the spectrum by one bin to the left and to the right: $Z[k] = \frac12(X[k-1] + X[k+1])$.

$Z[1] = \frac12(X[0]+X[2]) = \frac12(12 - 2j) = 6 - j$, and its size is $\sqrt{37} = 6.08$.`]),
    part([r`Di belakang $x$ ditambahkan 8 nol, lalu dihitung DFT 16 titik. Berapa bagian real nilainya di $k = 2$?`, r`Eight zeros are appended to $x$, and a 16-point DFT is computed. What is the real part of its value at $k = 2$?`], '', 1, [r`$X_{16}[2] = \sum_nx[n]e^{-j2\pi\cdot2n/16} = \sum_nx[n]e^{-j2\pi n/8} = X[1] = 1 - 3j$. Bagian realnya 1.

Nol tambahan hanya mengisi titik-titik di antara titik yang lama. Keterangan baru tidak bertambah.`, r`$X_{16}[2] = \sum_nx[n]e^{-j2\pi\cdot2n/16} = \sum_nx[n]e^{-j2\pi n/8} = X[1] = 1 - 3j$. Its real part is 1.

The extra zeros only fill in points between the old ones. They add no new information.`])),


  exam('ss-blok', 'konvolusi-melingkar', 30, ['Filter panjang, blok demi blok', 'A long filter, block by block'],
    [r`Mengalikan dua DFT dengan panjang $N$ menghasilkan **konvolusi melingkar**: sampel hasil yang seharusnya jatuh di indeks $n\ge N$ terlipat kembali ke indeks $n-N$. Hasilnya sama dengan konvolusi biasa (linear) hanya kalau tidak ada yang terlipat.

Dua bagian pertama memakai barisan yang pendek: $x = (1, 2, 3, 4, 5)$ dan $h = (1, -1, 2)$, dengan DFT 5 titik.

Bagian-bagian sesudahnya membahas sebuah filter FIR dengan $P=129$ koefisien, yang dikenakan pada rekaman sepanjang 100 000 sampel dengan 48 000 sampel per detik. Kita memakai metode **overlap-save** dengan FFT $N=1024$ titik. Setiap blok berisi $N$ sampel masukan, dan $P-1$ sampel pertamanya diulang dari akhir blok sebelumnya. $P-1$ keluaran pertama dari setiap blok rusak karena terlipat, dan dibuang.

Sebuah FFT $N$ titik membutuhkan $\frac N2\log_2N$ perkalian kompleks. Setiap blok membutuhkan satu FFT, $N$ perkalian dengan $H[k]$ yang sudah dihitung sebelumnya, dan satu FFT balik.`, r`Multiplying two DFTs of length $N$ gives a **circular convolution**: samples of the result that should fall at an index $n\ge N$ fold back to the index $n-N$. The result equals the ordinary (linear) convolution only if nothing folds.

The first two parts use short sequences: $x = (1, 2, 3, 4, 5)$ and $h = (1, -1, 2)$, with 5-point DFTs.

The later parts deal with an FIR filter of $P=129$ coefficients, applied to a recording of 100,000 samples at 48,000 samples per second. We use the **overlap-save** method with FFTs of $N=1024$ points. Every block holds $N$ input samples, and its first $P-1$ samples repeat the end of the previous block. The first $P-1$ outputs of every block are spoiled by folding, and are thrown away.

An FFT of $N$ points needs $\frac N2\log_2N$ complex multiplications. Every block needs one FFT, $N$ multiplications by the precomputed $H[k]$, and one inverse FFT.`], {},
    [r`Hitung dulu konvolusi linearnya, lalu lipat ekornya ke depan.`, r`First compute the linear convolution, and then fold its tail to the front.`],
    part([r`$x$ dan $h$ dikonvolusikan lewat DFT 5 titik. Berapa keluaran $y[0]$?`, r`$x$ and $h$ are convolved through 5-point DFTs. What is the output $y[0]$?`], '', 4, [r`Konvolusi linearnya $(1, 1, 3, 5, 7, 3, 10)$, sepanjang $5+3-1=7$. Dua sampel terakhir terlipat ke indeks 0 dan 1, jadi $y[0] = 1 + 3 = 4$.`, r`The linear convolution is $(1, 1, 3, 5, 7, 3, 10)$, of length $5+3-1=7$. The last two samples fold to the indices 0 and 1, so $y[0] = 1 + 3 = 4$.`], 0),
    part([r`Berapa dari kelima keluaran itu yang sama dengan konvolusi linearnya?`, r`How many of those five outputs equal the linear convolution?`], '', 3, [r`Panjang $h$ adalah $P=3$, jadi $P - 1 = 2$ keluaran pertama rusak. Tiga yang lain benar. Metode overlap-save memakai kenyataan ini.`, r`The length of $h$ is $P=3$, so the first $P - 1 = 2$ outputs are spoiled. The other three are right. The overlap-save method uses this fact.`], 0),
    part([r`Untuk rekaman yang panjang: berapa blok yang dibutuhkan untuk mendapat seluruh keluarannya, termasuk ekornya?`, r`For the long recording: how many blocks are needed to get the whole output, including its tail?`], '', 112, [r`Keluarannya sepanjang $100\,000 + 129 - 1 = 100\,128$ sampel. Setiap blok memberi $1024 - 128 = 896$ keluaran yang benar.

$\frac{100\,128}{896} = 111.75$, jadi 112 blok.`, r`The output has $100\,000 + 129 - 1 = 100\,128$ samples. Every block gives $1024 - 128 = 896$ correct outputs.

$\frac{100\,128}{896} = 111.75$, so 112 blocks.`], 0),
    part([r`Berapa perkalian kompleks yang dibutuhkan untuk setiap sampel keluaran, kalau semua bloknya penuh?`, r`How many complex multiplications are needed for each output sample, if all blocks are full?`], '', 11264 / 896, [r`Dua FFT membutuhkan $1024\cdot10$ perkalian, dan perkalian dengan $H$ 1024 lagi: $\frac{1024(10 + 1)}{896} = 12.6$ per keluaran.

Cara langsung membutuhkan 129 perkalian real. Satu perkalian kompleks setara dengan 4 yang real, jadi overlap-save sekitar 2.6 kali lebih murah.`, r`Two FFTs need $1024\cdot10$ multiplications, and the product with $H$ another 1024: $\frac{1024(10 + 1)}{896} = 12.6$ per output.

The direct way needs 129 real multiplications. One complex multiplication is worth 4 real ones, so overlap-save is about 2.6 times cheaper.`]),
    part([r`Filter itu dipakai langsung di panggung. Berapa detik suara tertunda karena harus menunggu sampai cukup sampel baru terkumpul untuk satu blok?`, r`The filter is used live on stage. By how many seconds is the sound delayed because it must wait until enough new samples for one block have been collected?`], 's', 896 / 48000, [r`Setiap blok membutuhkan 896 sampel baru: $\frac{896}{48\,000} = 18.7$ ms.

Pemusik mulai terganggu oleh tunda sekitar 10 ms. Untuk panggung bloknya harus lebih pendek, walaupun hitungannya lebih mahal.`, r`Every block needs 896 new samples: $\frac{896}{48\,000} = 18.7$ ms.

Musicians start to be disturbed by a delay of around 10 ms. On stage the blocks must be shorter, even though that costs more computation.`])),

  exam('ss-hitung-kupu', 'fft-dit', 30, ['Menghitung kupu-kupu', 'Counting butterflies'],
    [r`FFT radix-2 menghitung DFT dengan $N=2^m$ titik dalam $m$ tahap. Setiap tahap terdiri dari $\frac N2$ **kupu-kupu**. Satu kupu-kupu mengambil dua bilangan $a,b$ dan menghasilkan $a+Wb$ dan $a-Wb$, dengan satu perkalian kompleks. Faktor putarnya $W=W_N^k=e^{-j2\pi k/N}$.

Di tahap ke-$s$ kupu-kupunya terbagi dalam $\frac N{2^s}$ kelompok. Setiap kelompok memakai faktor-faktor $e^{-j2\pi k/2^s}$ untuk $k=0,\dots,2^{s-1}-1$, masing-masing sekali. Dalam versi pembagian di waktu, masukan $x[n]$ harus ditaruh lebih dulu di posisi yang didapat dengan membalik urutan $m$ bit dari $n$.

Di sini $N = 4096=2^{12}$. Prosesornya menyelesaikan satu perkalian kompleks setiap 10 ns. Waktu untuk penjumlahan dan untuk memori diabaikan.`, r`A radix-2 FFT computes a DFT of $N=2^m$ points in $m$ stages. Every stage consists of $\frac N2$ **butterflies**. One butterfly takes two numbers $a,b$ and produces $a+Wb$ and $a-Wb$, with one complex multiplication. The twiddle factor is $W=W_N^k=e^{-j2\pi k/N}$.

In stage $s$ the butterflies fall into $\frac N{2^s}$ groups. Every group uses the factors $e^{-j2\pi k/2^s}$ for $k=0,\dots,2^{s-1}-1$, each once. In the decimation-in-time version, the input $x[n]$ must first be placed at the position found by reversing the order of the $m$ bits of $n$.

Here $N = 4096=2^{12}$. The processor finishes one complex multiplication every 10 ns. The time for additions and for memory is ignored.`], {},
    [r`Perkalian dengan 1 tidak perlu dikerjakan, dan perkalian dengan $-j$ hanya menukar bagian real dan imajiner.`, r`A multiplication by 1 need not be done, and one by $-j$ only swaps the real and imaginary parts.`],
    part([r`Berapa kupu-kupu yang dikerjakan seluruhnya?`, r`How many butterflies are computed in all?`], '', 24576, [r`Ada 12 tahap dengan $\frac N2=2048$ kupu-kupu: $2048\cdot12 = 24\,576$.`, r`There are 12 stages of $\frac N2=2048$ butterflies: $2048\cdot12 = 24\,576$.`], 0.001),
    part([r`Berapa di antaranya yang benar-benar membutuhkan perkalian, kalau faktor $W=1$ dan $W=-j$ dilewati?`, r`How many of them truly need a multiplication, if the factors $W=1$ and $W=-j$ are skipped?`], '', 18434, [r`$W = 1$ muncul sekali di setiap kelompok: $\sum_{s=1}^{12}\frac{N}{2^s} = N - 1 = 4095$ kali.

$W = -j$ muncul sekali di setiap kelompok mulai dari tahap 2: $\sum_{s=2}^{12}\frac{N}{2^s} = \frac N2 - 1 = 2047$ kali.

Sisanya $24\,576 - 4095 - 2047 = 18\,434$.`, r`$W = 1$ occurs once in every group: $\sum_{s=1}^{12}\frac{N}{2^s} = N - 1 = 4095$ times.

$W = -j$ occurs once in every group from stage 2 on: $\sum_{s=2}^{12}\frac{N}{2^s} = \frac N2 - 1 = 2047$ times.

What remains is $24\,576 - 4095 - 2047 = 18\,434$.`], 0.001),
    part([r`Di posisi berapa sampel $x[1234]$ harus ditaruh sebelum tahap yang pertama?`, r`At which position must the sample $x[1234]$ be placed before the first stage?`], '', 1202, [r`Tulis 1234 dengan 12 bit: $010011010010_2$. Kalau urutannya dibalik didapat $010010110010_2 = 1202$.`, r`Write 1234 with 12 bits: $010011010010_2$. Reversing the order gives $010010110010_2 = 1202$.`], 0),
    part([r`Sinyal kompleks datang terus-menerus dan diolah blok demi blok. Berapa laju sampling tertinggi yang masih bisa diikuti prosesor ini, kalau semua kupu-kupu dihitung?`, r`A complex signal arrives without a pause and is processed block by block. What is the highest sampling rate this processor can keep up with, counting every butterfly?`], 'Hz', 4096 / (24576 * 1e-8), [r`Satu FFT memakan $24\,576\cdot10$ ns $=245.8$ µs, dan dalam waktu itu datang 4096 sampel baru: $\frac{4096}{245.8\ \mu\text{s}} = 16.7$ MHz.

Secara umum $f_s = \frac{2}{t\log_2N}$, dengan $t$ waktu satu perkalian. Panjang FFT-nya jadi hampir tidak berpengaruh.`, r`One FFT takes $24\,576\cdot10$ ns $=245.8$ µs, and in that time 4096 new samples arrive: $\frac{4096}{245.8\ \mu\text{s}} = 16.7$ MHz.

In general $f_s = \frac{2}{t\log_2N}$, with $t$ the time of one multiplication. So the length of the FFT hardly matters.`]),
    part([r`DFT yang dihitung langsung dari definisinya membutuhkan $N^2$ perkalian. Berapa $N$ terbesar yang selesai dalam waktu yang sama dengan FFT 4096 titik tadi?`, r`A DFT computed directly from its definition needs $N^2$ multiplications. What is the largest $N$ that finishes in the same time as the 4096-point FFT above?`], '', 156, [r`$N^2 \le 24\,576$, jadi $N = 156$. Dengan perangkat yang sama ketajaman frekuensinya 26 kali lebih kasar.`, r`$N^2 \le 24\,576$, so $N = 156$. With the same hardware the frequency resolution is 26 times coarser.`], 0.003)),

  exam('ss-segitiga-dif', 'fft-dif', 30, ['Delapan titik dengan tangan', 'Eight points by hand'],
    [r`Barisan $x = (4, 3, 2, 1, 0, 1, 2, 3)$, dengan $n=0,\dots,7$, diolah dengan FFT 8 titik versi **pembagian di frekuensi**. Faktor putarnya $W_8=e^{-j2\pi/8}$.

Tahap pertama versi itu menggabungkan sampel yang berjarak 4, untuk $n=0,\dots,3$:

$$g[n] = x[n] + x[n+4],\qquad h[n] = (x[n] - x[n+4])\,W_8^n$$

DFT 4 titik dari $g$ memberi nilai-nilai genap $X[0],X[2],X[4],X[6]$. DFT 4 titik dari $h$ memberi nilai-nilai ganjil $X[1],X[3],X[5],X[7]$.`, r`The sequence $x = (4, 3, 2, 1, 0, 1, 2, 3)$, with $n=0,\dots,7$, is processed by an 8-point FFT of the **decimation-in-frequency** kind. The twiddle factor is $W_8=e^{-j2\pi/8}$.

The first stage of that version combines samples a distance 4 apart, for $n=0,\dots,3$:

$$g[n] = x[n] + x[n+4],\qquad h[n] = (x[n] - x[n+4])\,W_8^n$$

The 4-point DFT of $g$ gives the even values $X[0],X[2],X[4],X[6]$. The 4-point DFT of $h$ gives the odd values $X[1],X[3],X[5],X[7]$.`], {},
    [r`Barisan itu genap dalam arti melingkar, $x[n]=x[8-n]$, jadi semua $X[k]$ real.`, r`The sequence is even in the circular sense, $x[n]=x[8-n]$, so every $X[k]$ is real.`],
    part([r`Berapa besar $|h[1]|$ setelah tahap pertama?`, r`What is the size $|h[1]|$ after the first stage?`], '', 2, [r`$h[1] = (3 - 1)W_8 = 2e^{-j\pi/4}$. Faktor putar punya besar 1, jadi $|h[1]|=2$.`, r`$h[1] = (3 - 1)W_8 = 2e^{-j\pi/4}$. A twiddle factor has size 1, so $|h[1]|=2$.`]),
    part([r`Berapa $X[0]$?`, r`What is $X[0]$?`], '', 16, [r`$g = (4+0,\ 3+1,\ 2+2,\ 1+3) = (4, 4, 4, 4)$. DFT dari barisan yang tetap hanya punya satu nilai yang tidak nol.

Jadi $X[0] = 16$ dan $X[2] = X[4] = X[6] = 0$. Setelah satu tahap saja separuh hasilnya sudah terlihat.`, r`$g = (4+0,\ 3+1,\ 2+2,\ 1+3) = (4, 4, 4, 4)$. The DFT of a constant sequence has only one nonzero value.

So $X[0] = 16$ and $X[2] = X[4] = X[6] = 0$. After a single stage half of the result is already visible.`]),
    part([r`Berapa $X[1]$?`, r`What is $X[1]$?`], '', 4 + 2 * Math.SQRT2, [r`Pasangan $n$ dan $8-n$ memberi kosinus: $X[1] = 4 + 2(3\cos45° + 2\cos90° + \cos135°) + 0 = 4 + 2\sqrt2 = 6.83$.`, r`The pairs $n$ and $8-n$ give cosines: $X[1] = 4 + 2(3\cos45° + 2\cos90° + \cos135°) + 0 = 4 + 2\sqrt2 = 6.83$.`]),
    part([r`Berapa $X[3]$?`, r`What is $X[3]$?`], '', 4 - 2 * Math.SQRT2, [r`$X[3] = 4 + 2(3\cos135° + 2\cos270° + \cos405°) = 4 - 2\sqrt2 = 1.17$.

Segitiga ini adalah konvolusi melingkar sebuah kotak dengan kotak yang dibalik. Transformasinya jadi sebuah kuadrat, dan karena itu tidak ada $X[k]$ yang negatif.`, r`$X[3] = 4 + 2(3\cos135° + 2\cos270° + \cos405°) = 4 - 2\sqrt2 = 1.17$.

This triangle is the circular convolution of a rectangle with the reversed rectangle. Its transform is therefore a square, and that is why no $X[k]$ is negative.`]),
    part([r`Kedelapan nilai $X[k]$ dimasukkan lagi ke FFT **maju** yang sama. Berapa keluaran di indeks 2?`, r`The eight values $X[k]$ are fed into the same **forward** FFT again. What is the output at index 2?`], '', 16, [r`DFT balik hanya berbeda tanda di eksponennya dan faktor $\frac1N$. DFT maju dua kali karena itu memberi $8\,x[-n \bmod 8]$.

Di indeks 2: $8\,x[6] = 8\cdot2=16$. FFT balik jadi bisa dibuat dari FFT maju: balik urutan indeksnya, dan bagi dengan $N$.`, r`The inverse DFT differs only by the sign in the exponent and a factor $\frac1N$. Two forward DFTs therefore give $8\,x[-n \bmod 8]$.

At index 2: $8\,x[6] = 8\cdot2=16$. So an inverse FFT can be made from a forward one: reverse the order of the indices, and divide by $N$.`])),

  exam('ss-fft-nyata', 'fft-praktik', 35, ['FFT dalam alat ukur', 'The FFT in an instrument'],
    [r`Sebuah alat ukur menyampel tegangan 48 000 kali per detik dan menampilkan spektrumnya dari FFT $N=4096$ titik, tanpa jendela. Masukannya sinus 1 kHz dengan amplitudo $A=0.5$ (tanpa satuan).

Titik ke-$k$ dari FFT terletak di frekuensi $\frac{kf_s}N$. Kalau frekuensi sinusnya tepat di sebuah titik, besarnya di titik itu $\frac{AN}2$. Kalau meleset sebesar $d$ titik, besarnya dikalikan

$$\left|\frac{\sin\pi d}{\pi d}\right|$$

FFT kompleks $N$ titik membutuhkan $\frac N2\log_2N$ perkalian kompleks. Untuk bagian terakhir: filter FIR dengan $P$ koefisien yang dikerjakan dengan overlap-save dan FFT $N$ titik memberi $N-P+1$ keluaran per blok, dan setiap blok membutuhkan $N(\log_2N+1)$ perkalian.`, r`An instrument samples a voltage 48,000 times per second and shows its spectrum from an FFT of $N=4096$ points, without a window. The input is a 1 kHz sinusoid of amplitude $A=0.5$ (no unit).

Bin $k$ of the FFT lies at the frequency $\frac{kf_s}N$. If the frequency of the sinusoid is exactly on a bin, the magnitude there is $\frac{AN}2$. If it is off by $d$ bins, the magnitude is multiplied by

$$\left|\frac{\sin\pi d}{\pi d}\right|$$

A complex FFT of $N$ points needs $\frac N2\log_2N$ complex multiplications. For the last part: an FIR filter of $P$ coefficients done by overlap-save with $N$-point FFTs gives $N-P+1$ outputs per block, and every block needs $N(\log_2N+1)$ multiplications.`], {},
    [r`1 kHz jatuh di titik $\frac{1000\cdot4096}{48\,000} = 85.33$, bukan di bilangan bulat.`, r`1 kHz falls on bin $\frac{1000\cdot4096}{48\,000} = 85.33$, not on a whole number.`],
    part([r`Berapa jarak antara dua titik frekuensi yang bersebelahan?`, r`What is the spacing between two neighbouring frequency bins?`], 'Hz', 48000 / 4096, [r`$\frac{f_s}N = \frac{48\,000}{4096} = 11.7$ Hz.`, r`$\frac{f_s}N = \frac{48\,000}{4096} = 11.7$ Hz.`]),
    part([r`Berapa kira-kira besarnya $|X[85]|$, titik yang tertinggi?`, r`What is, approximately, the magnitude $|X[85]|$ of the highest bin?`], '', 1024 * sinc(1 / 3), [r`Tepat di sebuah titik besarnya akan $\frac{0.5\cdot4096}{2} = 1024$. Di sini melesetnya $d = \frac13$ titik: $\frac{\sin(\pi/3)}{\pi/3} = 0.827$, jadi $|X[85]| = 847$.

Kalau alat itu membaca amplitudo dari titik tertinggi, hasilnya 17% terlalu kecil.`, r`Exactly on a bin the magnitude would be $\frac{0.5\cdot4096}{2} = 1024$. Here it is off by $d = \frac13$ of a bin: $\frac{\sin(\pi/3)}{\pi/3} = 0.827$, so $|X[85]| = 847$.

If the instrument reads the amplitude from the highest bin, the result is 17% too small.`]),
    part([r`Di belakang 4096 sampel itu ditambahkan nol sampai panjangnya 65 536, lalu FFT-nya dihitung. Frekuensinya dibaca dari titik yang tertinggi. Berapa galat terbesarnya?`, r`Zeros are appended to those 4096 samples up to a length of 65,536, and the FFT is computed. The frequency is read off the highest bin. What is its largest error?`], 'Hz', 48000 / 65536 / 2, [r`Jarak titik yang baru $\frac{48\,000}{65\,536} = 0.732$ Hz. Puncaknya paling jauh setengah jarak dari titik terdekat: 0.366 Hz.

Kemampuan memisahkan **dua** nada tidak membaik. Untuk itu jaraknya tetap harus sekitar 11.7 Hz, karena rekamannya tidak lebih panjang.`, r`The new spacing is $\frac{48\,000}{65\,536} = 0.732$ Hz. The peak is at most half a spacing from the nearest bin: 0.366 Hz.

The ability to separate **two** tones does not improve. For that they must still be about 11.7 Hz apart, because the recording is no longer than before.`]),
    part([r`Karena sinyalnya real, FFT 4096 titik bisa dihitung dengan satu FFT kompleks 2048 titik, ditambah satu tahap pemisahan dengan 2048 perkalian kompleks. Berapa jumlah perkalian kompleksnya?`, r`Because the signal is real, the 4096-point FFT can be computed with one complex 2048-point FFT, plus one separation stage of 2048 complex multiplications. What is the total number of complex multiplications?`], '', 13312, [r`FFT 2048 titik membutuhkan $1024\cdot11 = 11\,264$ perkalian. Ditambah 2048 menjadi 13 312.

FFT kompleks 4096 titik membutuhkan 24 576, jadi yang dihemat 46%.`, r`The 2048-point FFT needs $1024\cdot11 = 11\,264$ multiplications. With the extra 2048 that makes 13,312.

A complex 4096-point FFT needs 24,576, so 46% is saved.`]),
    part([r`Alat itu juga memfilter dengan $P=2000$ koefisien memakai overlap-save. Untuk $N$ pangkat dua yang **terbaik**, berapa perkalian kompleks per sampel keluaran?`, r`The instrument also filters with $P=2000$ coefficients by overlap-save. For the **best** power of two $N$, how many complex multiplications are needed per output sample?`], '', (32768 * 16) / (32768 - 1999), [r`Hitung $\frac{N(\log_2N+1)}{N-1999}$ untuk beberapa $N$:

| $N$ | Perkalian per keluaran |
| 4096 | 25.4 |
| 8192 | 18.5 |
| 16 384 | 17.08 |
| 32 768 | 17.04 |
| 65 536 | 17.5 |

Yang terkecil 17.04, pada $N=32\,768$. Dalam praktik orang akan memilih 16 384, karena tundanya hanya separuh dan biayanya hampir sama.`, r`Compute $\frac{N(\log_2N+1)}{N-1999}$ for several $N$:

| $N$ | Multiplications per output |
| 4096 | 25.4 |
| 8192 | 18.5 |
| 16,384 | 17.08 |
| 32,768 | 17.04 |
| 65,536 | 17.5 |

The smallest is 17.04, at $N=32{,}768$. In practice one would choose 16,384, because its delay is only half and its cost almost the same.`])),
];

export const SPECTRUM = [
  exam('ss-tombol', 'goertzel', 35, ['Pendeteksi tombol telepon', 'A telephone key detector'],
    [r`Setiap tombol telepon mengirim dua nada sekaligus, satu untuk barisnya dan satu untuk kolomnya. Baris memakai 697, 770, 852 atau 941 Hz, dan kolom memakai 1209, 1336, 1477 atau 1633 Hz.

Penerimanya menyampel dengan $f_s = 8$ kHz dan mengukur daya di kedelapan frekuensi itu dengan **algoritma Goertzel**. Untuk setiap frekuensi $f$ ia menjalankan rekursi

$$s[n] = x[n] + 2\cos\frac{2\pi f}{f_s}\,s[n-1] - s[n-2]$$

selama $N$ sampel. Dari dua nilai terakhir ia mendapat satu titik DFT, $|X|^2$, di frekuensi $f$.

Kalau tidak disebut lain $N=205$, tanpa jendela. Jarak frekuensi diukur dalam titik, $d = \frac{N\,\Delta f}{f_s}$. Nada yang berjarak $d$ titik dari $f$ terukur dengan amplitudo $\left|\frac{\sin\pi d}{\pi d}\right|$ kali nilai penuhnya. Nada beramplitudo $A$ tepat di $f$ memberi $|X| = \frac{AN}2$, dan derau putih bervariansi $\sigma^2$ memberi rata-rata $|X|^2=N\sigma^2$.`, r`Every telephone key sends two tones at once, one for its row and one for its column. Rows use 697, 770, 852 or 941 Hz, and columns use 1209, 1336, 1477 or 1633 Hz.

The receiver samples at $f_s = 8$ kHz and measures the power at those eight frequencies with the **Goertzel algorithm**. For each frequency $f$ it runs the recursion

$$s[n] = x[n] + 2\cos\frac{2\pi f}{f_s}\,s[n-1] - s[n-2]$$

for $N$ samples. From the last two values it gets one DFT point, $|X|^2$, at the frequency $f$.

Unless stated otherwise $N=205$, without a window. Frequency distances are measured in bins, $d = \frac{N\,\Delta f}{f_s}$. A tone at a distance of $d$ bins from $f$ is measured with $\left|\frac{\sin\pi d}{\pi d}\right|$ times its full amplitude. A tone of amplitude $A$ exactly at $f$ gives $|X| = \frac{AN}2$, and white noise of variance $\sigma^2$ gives a mean $|X|^2=N\sigma^2$.`], {},
    [r`Ubahlah setiap selisih frekuensi menjadi $d$ lebih dulu.`, r`First turn every frequency difference into $d$.`],
    part([r`Berapa koefisien $2\cos\frac{2\pi f}{f_s}$ di rekursi untuk 770 Hz?`, r`What is the coefficient $2\cos\frac{2\pi f}{f_s}$ in the recursion for 770 Hz?`], '', 2 * cos((2 * PI * 770) / 8000), [r`$2\cos\frac{2\pi\cdot770}{8000} = 2\cos0.6048 = 1.645$. Hanya bilangan ini yang harus disimpan untuk setiap nada.`, r`$2\cos\frac{2\pi\cdot770}{8000} = 2\cos0.6048 = 1.645$. This is the only number that must be stored for each tone.`], 0.004),
    part([r`Dua nada baris yang paling rapat adalah 697 dan 770 Hz. Berapa $N$ terkecil supaya jaraknya paling sedikit satu titik?`, r`The two closest row tones are 697 and 770 Hz. What is the smallest $N$ for which they are at least one bin apart?`], '', 110, [r`$\frac{N\cdot73}{8000}\ge1$, jadi $N\ge109.6$, dan $N=110$. Itu membutuhkan 13.8 ms suara.`, r`$\frac{N\cdot73}{8000}\ge1$, so $N\ge109.6$, and $N=110$. That needs 13.8 ms of sound.`], 0),
    part([r`Penerima harus tetap menerima nada yang frekuensinya meleset 1.5%. Dengan $N=205$, berapa dB perubahan daya yang terukur di 1633 Hz kalau nadanya 1.5% terlalu tinggi?`, r`The receiver must still accept tones whose frequency is 1.5% off. With $N=205$, by how many dB does the power measured at 1633 Hz change if the tone is 1.5% too high?`], 'dB', dB(sinc((1633 * 0.015 * 205) / 8000)), [r`Nadanya meleset 24.5 Hz, jadi $d = \frac{24.5\cdot205}{8000} = 0.628$. Dayanya berubah $20\log_{10}\frac{\sin\pi d}{\pi d} = -6.6$ dB.

Karena itu $N$ tidak boleh terlalu besar. Pengukuran yang terlalu tajam akan menolak telepon yang sah.`, r`The tone is off by 24.5 Hz, so $d = \frac{24.5\cdot205}{8000} = 0.628$. The power changes by $20\log_{10}\frac{\sin\pi d}{\pi d} = -6.6$ dB.

That is why $N$ must not be too large. A measurement that is too sharp would reject legitimate telephones.`]),
    part([r`Sebuah nada beramplitudo 0.1 terkubur dalam derau putih dengan nilai rms 0.1. Berapa dB daya di titik yang tepat berada di atas daya derau rata-rata di titik itu?`, r`A tone of amplitude 0.1 is buried in white noise of rms value 0.1. How many dB is the power in the right bin above the mean noise power in that bin?`], 'dB', 10 * log10(205 / 4), [r`$\frac{(AN/2)^2}{N\sigma^2} = \frac{N}{4}\cdot\frac{A^2}{\sigma^2} = \frac{205}4 = 51.25$, yaitu 17.1 dB.

Di setiap sampel daya nadanya $\frac{A^2}2$, 3 dB **di bawah** derau. Penjumlahan 205 sampel yang sefase mengangkat nada itu ke atasnya.`, r`$\frac{(AN/2)^2}{N\sigma^2} = \frac{N}{4}\cdot\frac{A^2}{\sigma^2} = \frac{205}4 = 51.25$, which is 17.1 dB.

In each sample the power of the tone is $\frac{A^2}2$, 3 dB **below** the noise. Adding 205 samples in phase lifts the tone above it.`]),
    part([r`Kedelapan pendeteksi berjalan terus-menerus. Berapa perkalian real per detik yang dibutuhkan rekursinya?`, r`All eight detectors run without a pause. How many real multiplications per second do the recursions need?`], '', 64000, [r`Setiap rekursi membutuhkan satu perkalian per sampel: $8\cdot8000 = 64\,000$ per detik. Mikrokontroler dari tahun 1980-an sudah sanggup mengerjakannya.`, r`Every recursion needs one multiplication per sample: $8\cdot8000 = 64\,000$ per second. A microcontroller from the 1980s could already do this.`], 0.001)),

  exam('ss-nada-lemah', 'analisis-spektrum', 40, ['Retakan di motor', 'A crack in a motor'],
    [r`Arus sebuah motor listrik punya komponen kuat di 50 Hz. Kalau rotornya retak, muncul nada tambahan di 57 Hz yang amplitudonya 40 dB lebih kecil. Teknisi merekam arusnya dengan $f_s = 1$ kHz selama $T$ detik dan mencari nada kecil itu di spektrumnya.

Untuk rekaman sepanjang $T$ jarak antara dua titik DFT adalah $\frac1T$, jadi jarak 7 Hz sama dengan $d = 7T$ titik. Sebuah nada **bocor** ke frekuensi lain menurut transformasi jendelanya. Terhadap puncaknya sendiri, amplitudonya pada jarak $d$ titik adalah

| Jendela | Kebocoran |
| Persegi | $\left\lvert\frac{\sin\pi d}{\pi d}\right\rvert$ |
| Hann | $\left\lvert\frac{\sin\pi d}{\pi d(1-d^2)}\right\rvert$ |

Jendela Hann adalah $w[n]=\tfrac12\left(1-\cos\frac{2\pi n}N\right)$. Untuk $N$ sampel jumlahnya $\sum w=\frac N2$ dan $\sum w^2=\frac{3N}8$. Transformasinya pertama kali nol di $d=2$.`, r`The current of an electric motor has a strong component at 50 Hz. If its rotor is cracked, an extra tone appears at 57 Hz, with an amplitude 40 dB smaller. A technician records the current at $f_s = 1$ kHz for $T$ seconds and looks for the small tone in its spectrum.

For a recording of length $T$ the spacing of the DFT bins is $\frac1T$, so a gap of 7 Hz equals $d = 7T$ bins. A tone **leaks** to other frequencies according to the transform of the window. Relative to its own peak, its amplitude at a distance of $d$ bins is

| Window | Leakage |
| Rectangular | $\left\lvert\frac{\sin\pi d}{\pi d}\right\rvert$ |
| Hann | $\left\lvert\frac{\sin\pi d}{\pi d(1-d^2)}\right\rvert$ |

The Hann window is $w[n]=\tfrac12\left(1-\cos\frac{2\pi n}N\right)$. For $N$ samples its sums are $\sum w=\frac N2$ and $\sum w^2=\frac{3N}8$. Its transform is first zero at $d=2$.`], {},
    [r`Di jendela Hann, dua titik tertinggi di kedua sisi puncak memberi letak puncaknya: kalau perbandingannya $\rho=\frac{|X[k+1]|}{|X[k]|}$, puncaknya di $k+\frac{2\rho-1}{1+\rho}$.`, r`With a Hann window, the two highest bins on either side of the peak give its position: if their ratio is $\rho=\frac{|X[k+1]|}{|X[k]|}$, the peak is at $k+\frac{2\rho-1}{1+\rho}$.`],
    part([r`Berapa panjang rekaman terpendek supaya nada 57 Hz terletak paling sedikit di nol pertama dari jendela **Hann** yang berpusat di 50 Hz?`, r`What is the shortest recording for which the 57 Hz tone lies at least at the first zero of a **Hann** window centred at 50 Hz?`], 's', 2 / 7, [r`Nol pertamanya di $d = 2$, jadi $7T=2$ dan $T = \frac27 = 286$ ms.`, r`The first zero is at $d = 2$, so $7T=2$ and $T = \frac27 = 286$ ms.`]),
    part([r`Rekamannya $T = 0.95$ s, tanpa jendela (persegi). Berapa kebocoran nada 50 Hz di 57 Hz, dalam dB terhadap puncaknya?`, r`The recording lasts $T = 0.95$ s, without a window (rectangular). What is the leakage of the 50 Hz tone at 57 Hz, in dB relative to its peak?`], 'dB', dB(Math.abs(sinc(6.65))), [r`$d = 7\cdot0.95 = 6.65$, jadi kebocorannya $\frac{|\sin6.65\pi|}{6.65\pi} = \frac{0.891}{20.9} = 0.0426$, yaitu $-27.4$ dB.

Nada retakan hanya $-40$ dB, jadi ia tenggelam di dalam kebocoran itu.`, r`$d = 7\cdot0.95 = 6.65$, so the leakage is $\frac{|\sin6.65\pi|}{6.65\pi} = \frac{0.891}{20.9} = 0.0426$, which is $-27.4$ dB.

The tone of the crack is only $-40$ dB, so it drowns in that leakage.`]),
    part([r`Berapa kebocoran itu kalau dipakai jendela Hann, dalam dB?`, r`What is that leakage if a Hann window is used, in dB?`], 'dB', dB(Math.abs(sinc(6.65)) / (6.65 ** 2 - 1)), [r`Hasil yang tadi dibagi lagi dengan $d^2 - 1 = 43.2$, yaitu 32.7 dB. Kebocorannya menjadi $-60.1$ dB.

Nada retakan sekarang menonjol 20 dB di atasnya ✓.`, r`The previous result is divided once more by $d^2 - 1 = 43.2$, which is 32.7 dB. The leakage becomes $-60.1$ dB.

The tone of the crack now stands out 20 dB above it ✓.`]),
    part([r`Dengan jendela Hann dan $T=0.95$ s, titik 47 dan 48 adalah yang tertinggi, dengan $\frac{|X[48]|}{|X[47]|} = 0.8$. Berapa frekuensi listriknya yang sebenarnya?`, r`With the Hann window and $T=0.95$ s, bins 47 and 48 are the highest, with $\frac{|X[48]|}{|X[47]|} = 0.8$. What is the true mains frequency?`], 'Hz', (47 + 1 / 3) / 0.95, [r`Pergeserannya $\frac{2\rho-1}{1+\rho} = \frac{0.6}{1.8} = \frac13$ titik. Frekuensinya $f = \frac{47.33}{0.95} = 49.82$ Hz.

Titik-titiknya berjarak 1.05 Hz, tetapi frekuensi satu nada bisa diketahui jauh lebih teliti dari itu.`, r`The offset is $\frac{2\rho-1}{1+\rho} = \frac{0.6}{1.8} = \frac13$ of a bin. The frequency is $f = \frac{47.33}{0.95} = 49.82$ Hz.

The bins are 1.05 Hz apart, but the frequency of a single tone can be known far more precisely than that.`], 0.0008),
    part([r`Arusnya juga memuat derau putih dengan nilai rms 1 mA. Dengan jendela Hann dan $N = 950$, berapa amplitudo nada terkecil yang puncaknya masih 10 dB di atas daya derau rata-rata di satu titik?`, r`The current also contains white noise of rms value 1 mA. With the Hann window and $N = 950$, what is the smallest amplitude of a tone whose peak is still 10 dB above the mean noise power in one bin?`], 'A', 1e-3 * sqrt(60 / 950), [r`Puncak nada beramplitudo $A$: $|X| = \frac A2\sum w$, jadi $|X|^2 = \left(\frac{AN}4\right)^2$. Derau di satu titik: $\sigma^2\sum w^2 = \frac38N\sigma^2$.

Perbandingannya $\frac{A^2N}{6\sigma^2}$, dan 10 dB berarti faktor 10. Jadi $A = \sigma\sqrt{\frac{60}{950}} = 251$ µA, seperempat dari nilai rms deraunya.`, r`The peak of a tone of amplitude $A$: $|X| = \frac A2\sum w$, so $|X|^2 = \left(\frac{AN}4\right)^2$. The noise in one bin: $\sigma^2\sum w^2 = \frac38N\sigma^2$.

The ratio is $\frac{A^2N}{6\sigma^2}$, and 10 dB means a factor 10. So $A = \sigma\sqrt{\frac{60}{950}} = 251$ µA, a quarter of the rms value of the noise.`])),

  exam('ss-kelelawar', 'stft', 35, ['Suara kelelawar', 'The call of a bat'],
    [r`Seekor kelelawar memancarkan kicauan yang frekuensinya turun menurut garis lurus dari 80 kHz ke 40 kHz dalam 5 ms. Kecepatan turunnya $\beta$ (hertz per detik). Suaranya direkam selama 1 detik dengan $f_s=250$ kHz.

Gambar frekuensi terhadap waktu dibuat dengan **transformasi Fourier waktu pendek** (STFT). Sebuah jendela sepanjang 512 sampel digeser 128 sampel setiap kali, dan dari setiap potongan dihitung spektrumnya. Setiap spektrum menjadi satu kolom **spektrogram**.

Ada batas ketelitian yang tidak bisa dihindari. Kalau $\sigma_t$ dan $\sigma_f$ adalah simpangan baku $|w|^2$ di waktu dan $|W|^2$ di frekuensi, maka $\sigma_t\sigma_f \ge \frac{1}{4\pi}$. Hanya jendela Gauss yang mencapai batas itu.

Untuk kicauan, lebar garisnya di spektrogram kira-kira $\frac1T + |\beta|T$ hertz, dengan $T$ panjang jendelanya. Suku pertama adalah ketajaman jendelanya, dan suku kedua adalah perubahan frekuensi selama jendela itu.`, r`A bat emits a call whose frequency falls along a straight line from 80 kHz to 40 kHz in 5 ms. Its rate of fall is $\beta$ (hertz per second). The sound is recorded for 1 second at $f_s=250$ kHz.

A picture of frequency against time is made with the **short-time Fourier transform** (STFT). A window of 512 samples is moved by 128 samples each time, and the spectrum of each piece is computed. Every spectrum becomes one column of the **spectrogram**.

There is a limit of precision that cannot be avoided. If $\sigma_t$ and $\sigma_f$ are the standard deviations of $|w|^2$ in time and of $|W|^2$ in frequency, then $\sigma_t\sigma_f \ge \frac{1}{4\pi}$. Only a Gaussian window reaches that limit.

For a chirp, the width of its line in the spectrogram is about $\frac1T + |\beta|T$ hertz, with $T$ the length of the window. The first term is the resolution of the window, and the second is the change of frequency during that window.`], {},
    [r`Lebar garis paling kecil kalau kedua sukunya sama besar.`, r`The line is narrowest when the two terms are equal.`],
    part([r`Sebuah jendela Gauss punya $\sigma_t = 0.1$ ms. Berapa $\sigma_f$-nya?`, r`A Gaussian window has $\sigma_t = 0.1$ ms. What is its $\sigma_f$?`], 'Hz', 1 / (4 * PI * 1e-4), [r`Jendela Gauss mencapai batasnya: $\sigma_f = \frac{1}{4\pi\sigma_t} = \frac1{4\pi\cdot10^{-4}} = 796$ Hz.`, r`A Gaussian window reaches the limit: $\sigma_f = \frac{1}{4\pi\sigma_t} = \frac1{4\pi\cdot10^{-4}} = 796$ Hz.`]),
    part([r`Berapa panjang jendela $T$ yang memberi garis kicauan paling tipis?`, r`Which window length $T$ gives the thinnest line for this call?`], 's', 1 / sqrt(8e6), [r`$|\beta| = \frac{40\,000}{0.005} = 8\times10^6$ Hz/s. Turunan dari $\frac1T+|\beta|T$ nol kalau $T = \frac{1}{\sqrt{|\beta|}} = 354$ µs. Itu hanya 88 sampel.`, r`$|\beta| = \frac{40\,000}{0.005} = 8\times10^6$ Hz/s. The derivative of $\frac1T+|\beta|T$ is zero when $T = \frac{1}{\sqrt{|\beta|}} = 354$ µs. That is only 88 samples.`]),
    part([r`Jendela yang dipakai sepanjang 512 sampel. Berapa kali lebih lebar garisnya dibandingkan dengan yang paling tipis tadi?`, r`The window actually used has 512 samples. How many times wider is its line than the thinnest one above?`], '', (250000 / 512 + (8e6 * 512) / 250000) / (2 * sqrt(8e6)), [r`$T = \frac{512}{250\,000} = 2.05$ ms, jadi lebarnya $488 + 16\,384 = 16\,872$ Hz. Yang paling tipis $2\sqrt{|\beta|} = 5657$ Hz.

Perbandingannya 2.98. Jendelanya terlalu panjang untuk suara yang berubah secepat ini.`, r`$T = \frac{512}{250\,000} = 2.05$ ms, so the width is $488 + 16\,384 = 16\,872$ Hz. The thinnest is $2\sqrt{|\beta|} = 5657$ Hz.

The ratio is 2.98. The window is too long for a sound that changes this fast.`]),
    part([r`Berapa kolom yang dimiliki spektrogram rekaman 1 detik itu, kalau hanya jendela yang terisi penuh yang dihitung?`, r`How many columns does the spectrogram of that 1-second recording have, counting only completely filled windows?`], '', 1950, [r`Rekamannya 250 000 sampel. Jendela pertama mulai di 0, dan yang terakhir harus selesai sebelum rekamannya habis:

$\left\lfloor\frac{250\,000 - 512}{128}\right\rfloor + 1 = 1949 + 1 = 1950$.`, r`The recording has 250,000 samples. The first window starts at 0, and the last must end before the recording does:

$\left\lfloor\frac{250\,000 - 512}{128}\right\rfloor + 1 = 1949 + 1 = 1950$.`], 0.0002),
    part([r`Untuk menyusun kembali suaranya, jendela Hann $w[n]=\tfrac12\left(1-\cos\frac{2\pi n}{512}\right)$ dipakai dua kali: sekali sebelum FFT, dan sekali sesudah FFT balik. Berapa nilai $\sum_mw^2[n - 128m]$?`, r`To rebuild the sound, the Hann window $w[n]=\tfrac12\left(1-\cos\frac{2\pi n}{512}\right)$ is used twice: once before the FFT, and once after the inverse FFT. What is the value of $\sum_mw^2[n - 128m]$?`], '', 1.5, [r`Dengan $\phi=\frac{2\pi n}{512}$: $w^2 = \frac38 - \frac12\cos\phi + \frac18\cos2\phi$. Di setiap $n$ ada empat jendela yang bertumpuk, dengan fase yang berbeda $90°$.

Jumlah empat kosinus seperti itu nol, untuk $\cos\phi$ maupun $\cos2\phi$. Yang tersisa $4\cdot\frac38 = 1.5$, sama untuk semua $n$, jadi suaranya kembali dengan tepat.

Dengan langkah 256 sampel suku $\cos2\phi$ tidak hilang, dan hasilnya bergelombang.`, r`With $\phi=\frac{2\pi n}{512}$: $w^2 = \frac38 - \frac12\cos\phi + \frac18\cos2\phi$. At every $n$ four windows overlap, with phases $90°$ apart.

The sum of four such cosines is zero, for $\cos\phi$ as well as for $\cos2\phi$. What remains is $4\cdot\frac38 = 1.5$, the same for all $n$, so the sound is recovered exactly.

With a hop of 256 samples the term $\cos2\phi$ does not vanish, and the result ripples.`])),

  exam('ss-sigma-delta', 'polyphase', 40, ['Dari satu bit ke suara', 'From one bit to sound'],
    [r`ADC jenis sigma-delta menyampel suara jauh lebih cepat dari yang perlu, tetapi hanya dengan beberapa bit. Di soal ini ia mengeluarkan bilangan 2 bit sebanyak 3.072 juta kali per detik. Lajunya harus diturunkan 64 kali menjadi 48 kHz, dan derau di frekuensi tinggi harus dibuang.

Itu dikerjakan dalam dua tahap. Tahap pertama adalah filter **CIC** dengan $K=3$ tingkat dan penurunan laju $M = 16$. Filter ini terdiri dari $K$ akumulator di laju yang tinggi, dan $K$ pengurang di laju yang rendah, tanpa perkalian. Responsnya, dibuat bernilai 1 di frekuensi nol, adalah

$$\left|\frac{\sin(M\pi f/f_s)}{M\sin(\pi f/f_s)}\right|^K,\qquad f_s=3.072\text{ MHz}$$

Supaya tidak meluap, akumulatornya membutuhkan $K\log_2M$ bit lebih banyak daripada masukannya.

Tahap kedua adalah filter FIR dengan 240 koefisien, yang menurunkan laju 4 kali lagi, dari 192 kHz ke 48 kHz. Dalam bentuk **polyphase** hanya keluaran yang disimpan yang dihitung.`, r`An ADC of the sigma-delta kind samples sound much faster than needed, but with only a few bits. In this problem it puts out 2-bit numbers 3.072 million times per second. The rate must be lowered 64 times to 48 kHz, and the noise at high frequencies must be removed.

This is done in two stages. The first stage is a **CIC** filter with $K=3$ sections and a rate reduction of $M = 16$. It consists of $K$ accumulators at the high rate, and $K$ differences at the low rate, without any multiplications. Its response, scaled to 1 at frequency zero, is

$$\left|\frac{\sin(M\pi f/f_s)}{M\sin(\pi f/f_s)}\right|^K,\qquad f_s=3.072\text{ MHz}$$

To avoid overflow, its accumulators need $K\log_2M$ more bits than the input.

The second stage is an FIR filter of 240 coefficients, which lowers the rate 4 times more, from 192 kHz to 48 kHz. In **polyphase** form only the outputs that are kept are computed.`], {},
    [r`Sesudah CIC lajunya 192 kHz, jadi frekuensi $f$ dan $192\text{ kHz}-f$ menjadi satu.`, r`After the CIC the rate is 192 kHz, so the frequencies $f$ and $192\text{ kHz}-f$ become one.`],
    part([r`Berapa bit lebar akumulator CIC-nya?`, r`How many bits wide are the accumulators of the CIC?`], '', 14, [r`$2 + K\log_2M = 2+3\log_216 = 14$ bit.`, r`$2 + K\log_2M = 2+3\log_216 = 14$ bits.`], 0),
    part([r`Berapa dB penguatan CIC di 20 kHz, batas atas pendengaran?`, r`What is the gain of the CIC in dB at 20 kHz, the upper limit of hearing?`], 'dB', 60 * log10(sin((16 * PI * 20) / 3072) / (16 * sin((PI * 20) / 3072))), [r`$\frac{\pi f}{f_s} = 0.02045$, jadi responsnya $\left(\frac{\sin0.3272}{16\sin0.02045}\right)^3 = \left(\frac{0.3214}{0.3272}\right)^3 = 0.948$, yaitu $-0.46$ dB. Filter FIR sesudahnya bisa membetulkan penurunan kecil ini.`, r`$\frac{\pi f}{f_s} = 0.02045$, so the response is $\left(\frac{\sin0.3272}{16\sin0.02045}\right)^3 = \left(\frac{0.3214}{0.3272}\right)^3 = 0.948$, which is $-0.46$ dB. The FIR filter that follows can correct this small loss.`]),
    part([r`Setelah CIC, derau di suatu frekuensi terlipat ke 20 kHz. Cari frekuensi terendah yang terlipat ke sana. Berapa dB penguatan CIC di frekuensi itu?`, r`After the CIC, noise at some frequency folds onto 20 kHz. Find the lowest frequency that folds there. What is the gain of the CIC at that frequency, in dB?`], 'dB', 60 * log10(Math.abs(sin((16 * PI * 172) / 3072)) / (16 * sin((PI * 172) / 3072))), [r`Laju barunya 192 kHz, jadi frekuensinya $192 - 20 = 172$ kHz. Responsnya $\left(\frac{0.3215}{2.800}\right)^3 = 0.00151$, yaitu $-56.4$ dB.

Nol-nol CIC terletak tepat di kelipatan 192 kHz. Derau yang terlipat ke frekuensi yang lebih rendah karena itu jauh lebih teredam.`, r`The new rate is 192 kHz, so the frequency is $192 - 20 = 172$ kHz. The response is $\left(\frac{0.3215}{2.800}\right)^3 = 0.00151$, which is $-56.4$ dB.

The zeros of the CIC lie exactly at multiples of 192 kHz. Noise that folds onto lower frequencies is therefore suppressed far more.`]),
    part([r`Berapa penjumlahan (dan pengurangan) per detik yang dikerjakan CIC?`, r`How many additions (and subtractions) per second does the CIC perform?`], '', 3 * 3072000 + 3 * 192000, [r`Tiga akumulator bekerja di 3.072 MHz, dan tiga pengurang di 192 kHz: $3\cdot3.072+3\cdot0.192 = 9.79$ juta per detik. Tidak ada satu pun perkalian.`, r`Three accumulators run at 3.072 MHz, and three differences at 192 kHz: $3\cdot3.072+3\cdot0.192 = 9.79$ million per second. There is not a single multiplication.`]),
    part([r`Berapa perkalian per detik di filter FIR polyphase-nya?`, r`How many multiplications per second are done in the polyphase FIR filter?`], '', 240 * 48000, [r`Setiap keluaran membutuhkan 240 perkalian, dan ada 48 000 keluaran per detik: 11.5 juta.

Tanpa bentuk polyphase jumlahnya empat kali lipat. Tanpa CIC, filter dengan pita transisi yang sama di 3.072 MHz harus 16 kali lebih panjang.`, r`Every output needs 240 multiplications, and there are 48,000 outputs per second: 11.5 million.

Without the polyphase form the number would be four times as large. Without the CIC, a filter with the same transition band at 3.072 MHz would have to be 16 times as long.`])),
];
