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
    [r`$x = (1, 2, 3, 4, 5)$ dan $h = (1, -1, 2)$. Setelah itu: filter 129 koefisien pada rekaman 100 000 sampel di 48 kHz, overlap-save dengan FFT 1024 titik.`, r`$x = (1, 2, 3, 4, 5)$ and $h = (1, -1, 2)$. After that: a 129-coefficient filter on a recording of 100,000 samples at 48 kHz, by overlap-save with 1024-point FFTs.`], {},
    [r`Konvolusi melingkar adalah konvolusi linear yang ekornya dilipat ke depan.`, r`Circular convolution is linear convolution with its tail folded to the front.`],
    part([r`$x$ dan $h$ dikalikan lewat DFT 5 titik. Berapa $y[0]$?`, r`$x$ and $h$ are multiplied through 5-point DFTs. What is $y[0]$?`], '', 4, [r`Linear: $(1, 1, 3, 5, 7, 3, 10)$. Dua sampel terakhir terlipat: $y[0] = 1 + 3 = 4$.`, r`Linear: $(1, 1, 3, 5, 7, 3, 10)$. The last two samples fold: $y[0] = 1 + 3 = 4$.`], 0),
    part([r`Berapa dari kelima keluaran itu yang benar?`, r`How many of those five outputs are right?`], '', 3, [r`Hanya $P - 1 = 2$ yang pertama yang rusak. Overlap-save hidup dari fakta ini.`, r`Only the first $P - 1 = 2$ are spoiled. Overlap-save lives on this fact.`], 0),
    part([r`Rekaman panjang: berapa blok yang dibutuhkan untuk seluruh keluarannya?`, r`The long recording: how many blocks are needed for the complete output?`], '', 112, [r`Keluarannya $100\,000 + 128$ sampel, tiap blok memberi $1024 - 128 = 896$. $\frac{100\,128}{896} = 111.75$: 112 blok.`, r`The output has $100\,000 + 128$ samples, each block gives $1024 - 128 = 896$. $\frac{100\,128}{896} = 111.75$: 112 blocks.`], 0),
    part([r`Berapa perkalian kompleks per sampel keluaran (blok penuh, $H$ sudah dihitung)?`, r`How many complex multiplications per output sample (full blocks, $H$ precomputed)?`], '', 11264 / 896, [r`$\frac{1024(10 + 1)}{896} = 12.6$, melawan 129 perkalian real secara langsung. Perkalian kompleks setara 4 yang real, jadi menang sekitar 2.6 kali. Untuk masukan real masih bisa dibagi dua.`, r`$\frac{1024(10 + 1)}{896} = 12.6$, against 129 real multiplications directly. A complex one is worth 4 real ones, so the gain is about 2.6 times. For real input it can be halved again.`]),
    part([r`Dipakai langsung di panggung: berapa lama paling sedikit suara tertunda karena menunggu blok penuh?`, r`Used live on stage: what is the least delay caused by waiting for a full block?`], 's', 896 / 48000, [r`896 sampel baru harus terkumpul: $\frac{896}{48\,000} = 18.7$ ms. Musisi mulai terganggu di sekitar 10 ms, jadi untuk panggung bloknya harus lebih pendek walaupun lebih mahal.`, r`896 new samples must be collected: $\frac{896}{48\,000} = 18.7$ ms. Musicians start to be bothered at around 10 ms, so on stage blocks must be shorter even if that costs more.`])),

  exam('ss-hitung-kupu', 'fft-dit', 30, ['Menghitung kupu-kupu', 'Counting butterflies'],
    [r`FFT radix-2 dengan $N = 4096$ dijalankan oleh prosesor yang menyelesaikan satu perkalian kompleks per 10 ns. Penjumlahan dan memori diabaikan.`, r`A radix-2 FFT with $N = 4096$ runs on a processor that finishes one complex multiplication every 10 ns. Ignore additions and memory.`], {},
    [r`Tahap ke-$s$ punya $\frac{N}{2^s}$ kelompok, dan tiap kelompok memakai $W^0$ sekali.`, r`Stage $s$ has $\frac{N}{2^s}$ groups, and each group uses $W^0$ once.`],
    part([r`Berapa kupu-kupu seluruhnya?`, r`How many butterflies in all?`], '', 24576, [r`$\frac N2\log_2N = 2048\cdot12 = 24\,576$.`, r`$\frac N2\log_2N = 2048\cdot12 = 24\,576$.`], 0.001),
    part([r`Berapa yang benar-benar butuh perkalian, kalau faktor $1$ dan $-j$ dilewati?`, r`How many truly need a multiplication if the factors $1$ and $-j$ are skipped?`], '', 18434, [r`$W = 1$: $\sum_{s=1}^{12}\frac{N}{2^s} = N - 1 = 4095$. $W = -j$ ada di tahap 2 ke atas, sekali per kelompok: $\sum_{s=2}^{12}\frac{N}{2^s} = \frac N2 - 1 = 2047$. Sisanya 18 434.`, r`$W = 1$: $\sum_{s=1}^{12}\frac{N}{2^s} = N - 1 = 4095$. $W = -j$ occurs from stage 2 on, once per group: $\sum_{s=2}^{12}\frac{N}{2^s} = \frac N2 - 1 = 2047$. That leaves 18,434.`], 0.001),
    part([r`Di posisi berapa $x[1234]$ ditaruh sebelum tahap pertama?`, r`At which position is $x[1234]$ placed before the first stage?`], '', 1202, [r`$1234 = 010011010010_2$, dibalik $010010110010_2 = 1202$.`, r`$1234 = 010011010010_2$, reversed $010010110010_2 = 1202$.`], 0),
    part([r`Laju sampling kompleks tertinggi yang bisa diikuti terus-menerus (semua kupu-kupu dihitung)?`, r`The highest complex sampling rate it can keep up with continuously (counting every butterfly)?`], 'Hz', 4096 / (24576 * 1e-8), [r`Satu FFT butuh 246 µs untuk 4096 sampel: $\frac{4096}{245.8\ \mu\text{s}} = 16.7$ MHz. Umumnya $f_s = \frac{2}{t\log_2N}$: panjang FFT hampir nggak berpengaruh.`, r`One FFT takes 246 µs for 4096 samples: $\frac{4096}{245.8\ \mu\text{s}} = 16.7$ MHz. In general $f_s = \frac{2}{t\log_2N}$: the length hardly matters.`]),
    part([r`Dalam waktu yang sama, DFT langsung ($N^2$ perkalian) bisa sepanjang berapa paling besar?`, r`In the same time, how long can a direct DFT ($N^2$ multiplications) be at most?`], '', 156, [r`$N^2 \le 24\,576$, jadi $N = 156$. Dengan perangkat yang sama, resolusi frekuensinya 26 kali lebih kasar.`, r`$N^2 \le 24\,576$, so $N = 156$. With the same hardware, the frequency resolution is 26 times coarser.`], 0.003)),

  exam('ss-segitiga-dif', 'fft-dif', 30, ['Delapan titik dengan tangan', 'Eight points by hand'],
    [r`$x = (4, 3, 2, 1, 0, 1, 2, 3)$, diolah dengan FFT pembagian di frekuensi.`, r`$x = (4, 3, 2, 1, 0, 1, 2, 3)$, processed by a decimation-in-frequency FFT.`], {},
    [r`Tahap pertama: $g[n] = x[n] + x[n+4]$ dan $h[n] = (x[n] - x[n+4])W_8^n$.`, r`The first stage: $g[n] = x[n] + x[n+4]$ and $h[n] = (x[n] - x[n+4])W_8^n$.`],
    part([r`Berapa $|h[1]|$ setelah tahap pertama?`, r`What is $|h[1]|$ after the first stage?`], '', 2, [r`$(3 - 1)W_8 = 2e^{-j\pi/4}$. Perkalian putar nggak mengubah besarnya.`, r`$(3 - 1)W_8 = 2e^{-j\pi/4}$. A twiddle does not change the magnitude.`]),
    part([r`Berapa $X[0]$?`, r`What is $X[0]$?`], '', 16, [r`$g = (4, 4, 4, 4)$: konstan. Jadi $X[0] = 16$ dan $X[2] = X[4] = X[6] = 0$ langsung terlihat setelah satu tahap.`, r`$g = (4, 4, 4, 4)$: constant. So $X[0] = 16$ and $X[2] = X[4] = X[6] = 0$ are visible after a single stage.`]),
    part([r`Berapa $X[1]$?`, r`What is $X[1]$?`], '', 4 + 2 * Math.SQRT2, [r`$x$ genap ($x[n] = x[8-n]$), jadi $X$ real. $X[1] = 4 + 2(3\cos45° + 2\cdot0 + \cos135°) = 4 + 2\sqrt2 = 6.83$.`, r`$x$ is even ($x[n] = x[8-n]$), so $X$ is real. $X[1] = 4 + 2(3\cos45° + 2\cdot0 + \cos135°) = 4 + 2\sqrt2 = 6.83$.`]),
    part([r`Berapa $X[3]$?`, r`What is $X[3]$?`], '', 4 - 2 * Math.SQRT2, [r`$4 + 2(3\cos135° + \cos45°) = 4 - 2\sqrt2 = 1.17$. Segitiga adalah konvolusi melingkar dua kotak, jadi semua $X[k] \ge 0$.`, r`$4 + 2(3\cos135° + \cos45°) = 4 - 2\sqrt2 = 1.17$. A triangle is the circular convolution of two rectangles, so every $X[k] \ge 0$.`]),
    part([r`$X$ dimasukkan lagi ke FFT **maju** yang sama. Berapa keluaran di indeks 2?`, r`$X$ is fed into the same **forward** FFT again. What is the output at index 2?`], '', 16, [r`FFT maju dua kali memberi $8\,x[-n \bmod 8]$: $8\,x[6] = 16$. Jadi IFFT cuma FFT maju, dibalik indeksnya, dibagi $N$.`, r`Two forward FFTs give $8\,x[-n \bmod 8]$: $8\,x[6] = 16$. So an inverse FFT is just a forward one, index-reversed, divided by $N$.`])),

  exam('ss-fft-nyata', 'fft-praktik', 35, ['FFT dalam alat ukur', 'The FFT in an instrument'],
    [r`Alat ukur menyampel di 48 kHz dan memakai FFT 4096 titik tanpa jendela. Masukannya sinus 1 kHz beramplitudo 0.5.`, r`An instrument samples at 48 kHz and uses a 4096-point FFT without a window. Its input is a 1 kHz sine of amplitude 0.5.`], {},
    [r`1 kHz jatuh di titik 85.33, bukan di bilangan bulat.`, r`1 kHz falls on bin 85.33, not on a whole number.`],
    part([r`Jarak antar titik frekuensinya?`, r`The spacing between frequency bins?`], 'Hz', 48000 / 4096, [r`$\frac{48\,000}{4096} = 11.7$ Hz.`, r`$\frac{48\,000}{4096} = 11.7$ Hz.`]),
    part([r`Berapa kira-kira $|X[85]|$?`, r`What is $|X[85]|$ approximately?`], '', 1024 * sinc(1 / 3), [r`Tepat di titik: $\frac{AN}{2} = 1024$. Meleset $d = \frac13$: $\frac{\sin(\pi/3)}{\pi/3} = 0.827$, jadi 847.`, r`Exactly on a bin: $\frac{AN}{2} = 1024$. Off by $d = \frac13$: $\frac{\sin(\pi/3)}{\pi/3} = 0.827$, so 847.`]),
    part([r`Datanya ditambah nol sampai 65 536 titik. Berapa galat terbesar kalau frekuensi dibaca dari titik tertinggi?`, r`The data are zero-padded to 65,536 points. What is the largest error when the frequency is read off the highest bin?`], 'Hz', 48000 / 65536 / 2, [r`Setengah jarak titik yang baru: $\frac{0.732}{2} = 0.366$ Hz. Resolusinya (memisahkan dua nada) tetap 11.7 Hz.`, r`Half the new spacing: $\frac{0.732}{2} = 0.366$ Hz. The resolution (separating two tones) is still 11.7 Hz.`]),
    part([r`Sinyalnya real. Berapa perkalian kompleks kalau FFT 4096 titik dihitung lewat satu FFT kompleks 2048 titik ditambah satu tahap pemisahan (2048 perkalian)?`, r`The signal is real. How many complex multiplications if the 4096-point FFT is done with one complex 2048-point FFT plus one separation stage (2048 multiplications)?`], '', 13312, [r`$1024\cdot11 + 2048 = 13\,312$, dibanding 24 576: hemat 46%.`, r`$1024\cdot11 + 2048 = 13\,312$, against 24,576: 46% saved.`]),
    part([r`Alat ini juga memfilter dengan 2000 koefisien secara overlap-save. Untuk ukuran FFT pangkat dua **terbaik**, berapa perkalian kompleks per keluaran?`, r`The instrument also filters with 2000 coefficients by overlap-save. At the **best** power-of-two FFT size, how many complex multiplications per output?`], '', (32768 * 16) / (32768 - 1999), [r`$\frac{N(\log_2N+1)}{N-1999}$: 4096 memberi 25.4, 8192: 18.5, 16 384: 17.08, 32 768: **17.04**, 65 536: 17.5. Minimumnya datar, jadi pilih 16 384: tundanya setengah, biayanya sama.`, r`$\frac{N(\log_2N+1)}{N-1999}$: 4096 gives 25.4, 8192: 18.5, 16,384: 17.08, 32,768: **17.04**, 65,536: 17.5. The minimum is flat, so choose 16,384: half the delay at the same cost.`])),
];

export const SPECTRUM = [
  exam('ss-tombol', 'goertzel', 35, ['Pendeteksi tombol telepon', 'A telephone key detector'],
    [r`Baris 697, 770, 852, 941 Hz dan kolom 1209, 1336, 1477, 1633 Hz, $f_s = 8$ kHz, jendela persegi, $N = 205$ kecuali disebut lain.`, r`Rows 697, 770, 852, 941 Hz and columns 1209, 1336, 1477, 1633 Hz, $f_s = 8$ kHz, rectangular window, $N = 205$ unless stated otherwise.`], {},
    [r`Ukur semua jarak frekuensi dalam titik: $d = \frac{N\,\Delta f}{f_s}$.`, r`Measure every frequency difference in bins: $d = \frac{N\,\Delta f}{f_s}$.`],
    part([r`Koefisien rekursi untuk 770 Hz?`, r`The recursion coefficient for 770 Hz?`], '', 2 * cos((2 * PI * 770) / 8000), [r`$2\cos\frac{2\pi\cdot770}{8000} = 1.645$.`, r`$2\cos\frac{2\pi\cdot770}{8000} = 1.645$.`], 0.004),
    part([r`$N$ terkecil supaya jarak 697 dan 770 Hz sedikitnya satu titik?`, r`The smallest $N$ for which 697 and 770 Hz are at least one bin apart?`], '', 110, [r`$\frac{8000}{73} = 109.6$, jadi 110, yaitu 13.8 ms.`, r`$\frac{8000}{73} = 109.6$, so 110, that is, 13.8 ms.`], 0),
    part([r`Penerima harus menerima nada yang meleset 1.5%. Berapa dB daya 1633 Hz turun kalau nadanya 1.5% terlalu tinggi?`, r`A receiver must accept tones that are 1.5% off. By how many dB does the power at 1633 Hz change if the tone is 1.5% too high?`], 'dB', dB(sinc((1633 * 0.015 * 205) / 8000)), [r`$d = \frac{24.5\cdot205}{8000} = 0.628$. $20\log_{10}\frac{\sin\pi d}{\pi d} = -6.6$ dB. Inilah kenapa $N$ nggak boleh terlalu besar: resolusi yang terlalu tajam menolak telepon yang sah.`, r`$d = \frac{24.5\cdot205}{8000} = 0.628$. $20\log_{10}\frac{\sin\pi d}{\pi d} = -6.6$ dB. This is why $N$ must not be too large: resolution that is too sharp rejects legitimate phones.`]),
    part([r`Nadanya beramplitudo 0.1 dan derau putihnya 0.1 (rms). Berapa dB daya di titik yang tepat berada di atas daya derau rata-rata di titik itu?`, r`The tone has amplitude 0.1 and the white noise 0.1 (rms). How many dB is the power in the right bin above the mean noise power in that bin?`], 'dB', 10 * log10(205 / 4), [r`$\frac{(AN/2)^2}{N\sigma^2} = \frac{N}{4}\cdot\frac{A^2}{\sigma^2} = 51.25$, yaitu 17.1 dB, padahal SNR per sampelnya $-3$ dB.`, r`$\frac{(AN/2)^2}{N\sigma^2} = \frac{N}{4}\cdot\frac{A^2}{\sigma^2} = 51.25$, that is, 17.1 dB, although the SNR per sample is $-3$ dB.`]),
    part([r`Kedelapan pendeteksi berjalan terus. Berapa perkalian real per detik untuk rekursinya saja?`, r`All eight detectors run continuously. How many real multiplications per second for the recursions alone?`], '', 64000, [r`$8\cdot8000 = 64\,000$. Mikrokontroler tahun 1980-an sudah sanggup.`, r`$8\cdot8000 = 64\,000$. A microcontroller from the 1980s could already do it.`], 0.001)),

  exam('ss-nada-lemah', 'analisis-spektrum', 40, ['Retakan di motor', 'A crack in a motor'],
    [r`Arus motor punya komponen 50 Hz yang kuat. Retakan di rotornya menambah nada di 57 Hz yang 40 dB lebih lemah. $f_s = 1$ kHz.`, r`A motor's current has a strong 50 Hz component. A crack in the rotor adds a tone at 57 Hz that is 40 dB weaker. $f_s = 1$ kHz.`], {},
    [r`Jarak 7 Hz adalah $d = 7T$ titik untuk rekaman sepanjang $T$. Respons Hann dibagi puncaknya: $\left|\frac{\sin\pi d}{\pi d(1-d^2)}\right|$.`, r`A gap of 7 Hz is $d = 7T$ bins for a recording of length $T$. The Hann response divided by its peak: $\left|\frac{\sin\pi d}{\pi d(1-d^2)}\right|$.`],
    part([r`Rekaman terpendek supaya jaraknya sampai ke nol pertama jendela **Hann**?`, r`The shortest recording for which the gap reaches the first zero of a **Hann** window?`], 's', 2 / 7, [r`Nol pertamanya di $d = 2$: $T = \frac27 = 286$ ms.`, r`Its first zero is at $d = 2$: $T = \frac27 = 286$ ms.`]),
    part([r`$T = 0.95$ s, jendela persegi. Berapa kebocoran nada 50 Hz di 57 Hz, terhadap puncaknya?`, r`$T = 0.95$ s, rectangular window. What is the leakage of the 50 Hz tone at 57 Hz, relative to its peak?`], 'dB', dB(Math.abs(sinc(6.65))), [r`$d = 6.65$: $\frac{|\sin6.65\pi|}{6.65\pi} = \frac{0.891}{20.9} = 0.0426$, yaitu $-27.4$ dB. Nada retakan di $-40$ dB tenggelam.`, r`$d = 6.65$: $\frac{|\sin6.65\pi|}{6.65\pi} = \frac{0.891}{20.9} = 0.0426$, that is, $-27.4$ dB. The crack at $-40$ dB drowns.`]),
    part([r`Hal yang sama dengan jendela Hann?`, r`The same with a Hann window?`], 'dB', dB(Math.abs(sinc(6.65)) / (6.65 ** 2 - 1)), [r`Dibagi lagi dengan $d^2 - 1 = 43.2$ (32.7 dB): $-60.1$ dB. Retakannya menonjol 20 dB ✓.`, r`Divide again by $d^2 - 1 = 43.2$ (32.7 dB): $-60.1$ dB. The crack stands out by 20 dB ✓.`]),
    part([r`Dengan Hann, titik 47 dan 48 paling tinggi dan $\frac{|X[48]|}{|X[47]|} = 0.8$. Berapa frekuensi jala-jalanya sebenarnya?`, r`With Hann, bins 47 and 48 are the highest and $\frac{|X[48]|}{|X[47]|} = 0.8$. What is the true mains frequency?`], 'Hz', (47 + 1 / 3) / 0.95, [r`$d = \frac{2r-1}{1+r} = \frac{0.6}{1.8} = \frac13$. $f = \frac{47.33}{0.95} = 49.82$ Hz, padahal titiknya berjarak 1.05 Hz.`, r`$d = \frac{2r-1}{1+r} = \frac{0.6}{1.8} = \frac13$. $f = \frac{47.33}{0.95} = 49.82$ Hz, although the bins are 1.05 Hz apart.`], 0.0008),
    part([r`Derau putihnya 1 mA (rms). Dengan Hann dan $N = 950$, berapa amplitudo terkecil yang masih 10 dB di atas lantai derau?`, r`The white noise is 1 mA (rms). With Hann and $N = 950$, what is the smallest amplitude that is still 10 dB above the noise floor?`], 'A', 1e-3 * sqrt(60 / 950), [r`Puncak: $\left(\frac A2\cdot\frac N2\right)^2$. Lantai: $\sigma^2\sum w^2 = \frac38N\sigma^2$. Rasionya $\frac{A^2N}{6\sigma^2} = 10$, jadi $A = \sigma\sqrt{\frac{60}{950}} = 251$ µA. Seperempat dari deraunya.`, r`Peak: $\left(\frac A2\cdot\frac N2\right)^2$. Floor: $\sigma^2\sum w^2 = \frac38N\sigma^2$. The ratio is $\frac{A^2N}{6\sigma^2} = 10$, so $A = \sigma\sqrt{\frac{60}{950}} = 251$ µA. A quarter of the noise.`])),

  exam('ss-kelelawar', 'stft', 35, ['Suara kelelawar', 'The call of a bat'],
    [r`Seekor kelelawar menyapu dari 80 ke 40 kHz dalam 5 ms, garis lurus. Rekaman 1 s di 250 kHz diolah dengan STFT: jendela 512 titik, langkah 128.`, r`A bat sweeps from 80 to 40 kHz in 5 ms, in a straight line. A 1 s recording at 250 kHz is processed with an STFT: 512-point window, hop 128.`], {},
    [r`$\sigma_t\sigma_f \ge \frac{1}{4\pi}$, dan lebar garis kicau kira-kira $\frac1T + |\beta|T$.`, r`$\sigma_t\sigma_f \ge \frac{1}{4\pi}$, and a chirp's line is about $\frac1T + |\beta|T$ wide.`],
    part([r`Jendela Gauss dengan $\sigma_t = 0.1$ ms (dari $|w|^2$). Berapa $\sigma_f$-nya?`, r`A Gaussian window with $\sigma_t = 0.1$ ms (of $|w|^2$). What is its $\sigma_f$?`], 'Hz', 1 / (4 * PI * 1e-4), [r`Gauss mencapai batasnya: $\sigma_f = \frac{1}{4\pi\sigma_t} = 796$ Hz.`, r`A Gaussian reaches the limit: $\sigma_f = \frac{1}{4\pi\sigma_t} = 796$ Hz.`]),
    part([r`Panjang jendela terbaik untuk kicau ini?`, r`The best window length for this chirp?`], 's', 1 / sqrt(8e6), [r`$|\beta| = \frac{40\,000}{0.005} = 8\times10^6$ Hz/s, jadi $T = \frac{1}{\sqrt\beta} = 354$ µs, hanya 88 sampel.`, r`$|\beta| = \frac{40\,000}{0.005} = 8\times10^6$ Hz/s, so $T = \frac{1}{\sqrt\beta} = 354$ µs, only 88 samples.`]),
    part([r`Dengan jendela 512 titik yang dipakai, berapa kali lebih lebar garisnya dari yang terbaik?`, r`With the 512-point window actually used, how many times wider is the line than the best one?`], '', (250000 / 512 + (8e6 * 512) / 250000) / (2 * sqrt(8e6)), [r`$T = 2.05$ ms: $488 + 16\,384 = 16\,872$ Hz, melawan $2\sqrt\beta = 5657$ Hz. Hampir 3 kali: jendelanya terlalu panjang.`, r`$T = 2.05$ ms: $488 + 16\,384 = 16\,872$ Hz, against $2\sqrt\beta = 5657$ Hz. Almost 3 times: the window is too long.`]),
    part([r`Berapa kolom penuh yang dimiliki spektrogramnya?`, r`How many full columns does the spectrogram have?`], '', 1950, [r`$\left\lfloor\frac{250\,000 - 512}{128}\right\rfloor + 1 = 1949 + 1 = 1950$.`, r`$\left\lfloor\frac{250\,000 - 512}{128}\right\rfloor + 1 = 1949 + 1 = 1950$.`], 0.0002),
    part([r`Untuk menyusun kembali, jendela Hann dipakai dua kali (analisis dan sintesis). Berapa $\sum_mw^2[n - 128m]$?`, r`To rebuild the signal, the Hann window is used twice (analysis and synthesis). What is $\sum_mw^2[n - 128m]$?`], '', 1.5, [r`$w^2 = \frac38 - \frac12\cos\phi + \frac18\cos2\phi$. Empat geseran masing-masing 90° menghapus kedua kosinusnya: $4\cdot\frac38 = 1.5$, tetap untuk semua $n$. Dengan langkah 256 suku $\cos2\phi$ tersisa dan rekonstruksinya bergelombang.`, r`$w^2 = \frac38 - \frac12\cos\phi + \frac18\cos2\phi$. Four shifts of 90° cancel both cosines: $4\cdot\frac38 = 1.5$ for every $n$. With a hop of 256 the $\cos2\phi$ term survives and the reconstruction ripples.`])),

  exam('ss-sigma-delta', 'polyphase', 40, ['Dari satu bit ke suara', 'From one bit to sound'],
    [r`Modulator sigma-delta mengeluarkan angka 2 bit di 3.072 MHz. Suaranya diturunkan ke 48 kHz dalam dua tahap: CIC dengan $M = 16$, $K = 3$, lalu FIR 240 koefisien dengan desimasi 4.`, r`A sigma-delta modulator outputs 2-bit numbers at 3.072 MHz. The sound is brought down to 48 kHz in two stages: a CIC with $M = 16$, $K = 3$, then a 240-coefficient FIR decimating by 4.`], {},
    [r`Respons CIC yang dinormalkan: $\left|\frac{\sin(M\pi f/f_s)}{M\sin(\pi f/f_s)}\right|^K$.`, r`The normalised CIC response: $\left|\frac{\sin(M\pi f/f_s)}{M\sin(\pi f/f_s)}\right|^K$.`],
    part([r`Lebar akumulator CIC-nya, dalam bit?`, r`The width of the CIC accumulators, in bits?`], '', 14, [r`$2 + 3\log_216 = 14$.`, r`$2 + 3\log_216 = 14$.`], 0),
    part([r`Berapa dB CIC melemahkan 20 kHz?`, r`By how many dB does the CIC change 20 kHz?`], 'dB', 60 * log10(sin((16 * PI * 20) / 3072) / (16 * sin((PI * 20) / 3072))), [r`$\frac{\pi f}{f_s} = 0.02045$: $\left(\frac{0.3214}{0.3272}\right)^3 = 0.948$, yaitu $-0.46$ dB. FIR sesudahnya bisa membetulkannya.`, r`$\frac{\pi f}{f_s} = 0.02045$: $\left(\frac{0.3214}{0.3272}\right)^3 = 0.948$, that is, $-0.46$ dB. The FIR after it can correct this.`]),
    part([r`Frekuensi terendah yang terlipat ke 20 kHz setelah CIC dilemahkan berapa dB?`, r`By how many dB does the CIC change the lowest frequency that folds onto 20 kHz?`], 'dB', 60 * log10(Math.abs(sin((16 * PI * 172) / 3072)) / (16 * sin((PI * 172) / 3072))), [r`Laju barunya 192 kHz, jadi yang terlipat $192 - 20 = 172$ kHz: $\left(\frac{0.3215}{2.800}\right)^3 = 0.00151$, yaitu $-56.4$ dB. Nol CIC tepat di kelipatan 192 kHz, jadi yang terlipat ke dekat DC jauh lebih teredam.`, r`The new rate is 192 kHz, so what folds is $192 - 20 = 172$ kHz: $\left(\frac{0.3215}{2.800}\right)^3 = 0.00151$, that is, $-56.4$ dB. The CIC's zeros sit exactly at multiples of 192 kHz, so what folds near DC is suppressed far more.`]),
    part([r`Penjumlahan per detik di CIC?`, r`Additions per second in the CIC?`], '', 3 * 3072000 + 3 * 192000, [r`3 akumulator di 3.072 MHz dan 3 pengurang di 192 kHz: 9.79 juta. Nggak ada satu pun perkalian.`, r`3 accumulators at 3.072 MHz and 3 differences at 192 kHz: 9.79 million. Not a single multiplication.`]),
    part([r`Perkalian per detik di FIR polyphase-nya?`, r`Multiplications per second in the polyphase FIR?`], '', 240 * 48000, [r`240 per keluaran di 48 kHz: 11.5 juta. Tanpa polyphase, empat kalinya. Tanpa CIC, filter dengan transisi yang sama di 3.072 MHz butuh 16 kali lebih panjang.`, r`240 per output at 48 kHz: 11.5 million. Without polyphase, four times that. Without the CIC, a filter with the same transition at 3.072 MHz would be 16 times longer.`])),
];
