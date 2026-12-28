// Analogue and mixed-signal IC design 5–7: noise in CMOS, mismatch, switched capacitors. Notation: ../notation.js.
// Example technology: C_ox = 10 fF/µm², A_VT = 3.5 mV·µm, flicker constant K = 10⁻²⁴ V²·F, kT = 4.14·10⁻²¹ J.
import { lesson } from '../notation.js';

export const MS_PRECISION = [
lesson('ms-derau', 'ms-teliti', 'Derau di CMOS ¦ Noise in CMOS', 'Bab ini menghitung derau termal dan derau kedip di rangkaian CMOS, dan menjelaskan dua cara untuk menghilangkan derau kedip. ¦ This chapter computes the thermal noise and the flicker noise of CMOS circuits, and explains two ways of removing flicker noise.', String.raw`
. Derau adalah perubahan acak arus dan tegangan yang tidak bisa dihindari. Derau menentukan sinyal terkecil yang masih bisa diolah sebuah rangkaian. Dasarnya ada di bab [derau](#/circuits/lessons/derau) dan [derau di rangkaian solid-state](#/electronics/lessons/ss-derau). Di sini kita menerapkannya pada transistor MOS. ¦ Noise is the random variation of currents and voltages that cannot be avoided. It sets the smallest signal a circuit can still process. The basics are in the chapters on [noise](#/circuits/lessons/derau) and [noise in solid-state circuits](#/electronics/lessons/ss-derau). Here we apply them to MOS transistors.
: Rapat daya derau $S(f)$ ¦ Noise power density $S(f)$ :: daya derau per hertz di frekuensi $f$, dalam V²/Hz untuk tegangan atau A²/Hz untuk arus. ¦ the noise power per hertz at a frequency $f$, in V²/Hz for a voltage or A²/Hz for a current.
: Derau termal ¦ Thermal noise :: derau dari gerak acak elektron karena suhu. Di sebuah transistor MOS ia berupa arus kanal dengan rapat $4kT\gamma g_m$. Faktor $\gamma\approx\frac23$, dan mendekati 1 di kanal yang pendek. ¦ noise from the random motion of electrons due to temperature. In a MOS transistor it is a channel current of density $4kT\gamma g_m$. The factor $\gamma\approx\frac23$, and approaches 1 in short channels.
: Derau kedip ¦ Flicker noise :: derau dari elektron yang tertangkap dan terlepas lagi di batas oksida gerbang. Sebagai tegangan gerbang rapatnya $\frac{K}{WLC_{ox}f}$, sehingga disebut juga derau 1/f. $K$ adalah tetapan prosesnya. ¦ noise from electrons that are trapped and released again at the interface of the gate oxide. As a gate voltage its density is $\frac{K}{WLC_{ox}f}$, so it is also called 1/f noise. $K$ is a constant of the process.
: Derau masukan ¦ Input-referred noise :: derau yang, kalau dipasang di masukan rangkaian tanpa derau, memberi derau keluaran yang sama. ¦ the noise that, placed at the input of a noiseless circuit, would give the same output noise.
# Pasangan diferensial dan bebannya ¦ The differential pair and its load
{! Sebuah pasangan diferensial (transkonduktansi $g_{m1}$) dengan cermin arus sebagai beban ($g_{m3}$) punya derau termal masukan $S_v = \frac{8kT\gamma}{g_{m1}}\left(1+\frac{g_{m3}}{g_{m1}}\right)$. ¦ A differential pair (transconductance $g_{m1}$) with a current mirror as its load ($g_{m3}$) has an input-referred thermal noise of $S_v = \frac{8kT\gamma}{g_{m1}}\left(1+\frac{g_{m3}}{g_{m1}}\right)$.
. **Asumsi:** derau keempat transistornya saling bebas, dan sinyalnya kecil. Derau sumber arus ekornya diabaikan. ¦ **Assumption:** the noise of the four transistors is independent, and the signals are small. The noise of the tail current source is neglected.
. **Langkah 1: di keluaran.** Setiap transistor memberi $4kT\gamma g_m$ ke arus keluaran. Daya derau yang saling bebas dijumlahkan: $2\cdot4kT\gamma(g_{m1}+g_{m3})$. ¦ **Step 1: at the output.** Each transistor contributes $4kT\gamma g_m$ to the output current. Independent noise powers add: $2\cdot4kT\gamma(g_{m1}+g_{m3})$.
. **Langkah 2: ke masukan.** Sinyal $v$ di masukan memberi arus $g_{m1}v$. Rapat dayanya karena itu dibagi dengan $g_{m1}^2$. $\blacksquare$ ¦ **Step 2: to the input.** A signal $v$ at the input gives a current $g_{m1}v$. So the power density is divided by $g_{m1}^2$. $\blacksquare$
. **Artinya.** Pasangan masukan harus punya $g_m$ yang besar, dan bebannya $g_m$ yang kecil. Pada arus yang sama itu berarti [$\frac{g_m}I$](#/electronics/lessons/ms-gmid) yang besar untuk pasangannya dan yang kecil untuk bebannya. ¦ **What it means.** The input pair needs a large $g_m$, and its load a small one. At the same current that means a large [$\frac{g_m}I$](#/electronics/lessons/ms-gmid) for the pair and a small one for the load.
. **Batas berlakunya:** derau ekor hanya saling menghapus selama pasangannya seimbang. Kalau masukannya tidak seimbang, derau itu ikut muncul di keluaran. ¦ **Where it stops:** the tail noise cancels only while the pair is balanced. If the input is unbalanced, that noise appears at the output too.
}
{= Sebuah pasangan punya $g_{m1} = 1$ mS, $g_{m3} = 0.4$ mS, dan $\gamma = \frac23$ pada 300 K. Berapa derau masukannya? ¦ A pair has $g_{m1} = 1$ mS, $g_{m3} = 0.4$ mS and $\gamma = \frac23$ at 300 K. What is its input noise?
. **Rapat dayanya.** $S_v = \frac{8\cdot4.14\cdot10^{-21}\cdot0.667}{10^{-3}}\cdot1.4 = 3.09\cdot10^{-17}$ V²/Hz. ¦ **The power density.** $S_v = \frac{8\cdot4.14\cdot10^{-21}\cdot0.667}{10^{-3}}\cdot1.4 = 3.09\cdot10^{-17}$ V²/Hz.
. **Akarnya.** 5.56 nV/$\sqrt{\text{Hz}}$. Satu transistor sendirian punya 3.32 nV/$\sqrt{\text{Hz}}$. ¦ **Its root.** 5.56 nV/$\sqrt{\text{Hz}}$. A single transistor by itself has 3.32 nV/$\sqrt{\text{Hz}}$.
}
# Derau total sebuah op-amp ¦ The total noise of an op-amp
. Rapat derau hanya menyatakan derau per hertz. Yang menentukan ketelitian adalah derau totalnya, yaitu rapat itu dijumlahkan di semua frekuensi yang lolos. ¦ The density gives only the noise per hertz. What decides accuracy is the total noise, the density summed over all frequencies that pass.
{! Di op-amp satu tahap dengan faktor umpan balik $\beta$ dan beban $C$, derau termal total di keluarannya $\frac{2\gamma}\beta\left(1+\frac{g_{m3}}{g_{m1}}\right)\frac{kT}C$. Hasilnya hanya bergantung pada perbandingan kedua $g_m$, bukan pada besarnya. ¦ In a single-stage op-amp with feedback factor $\beta$ and load $C$, the total thermal noise at the output is $\frac{2\gamma}\beta\left(1+\frac{g_{m3}}{g_{m1}}\right)\frac{kT}C$. It depends only on the ratio of the two $g_m$, not on their size.
. **Asumsi:** hanya ada satu pole, dari beban $C$ yang sudah mencakup jaringan umpan baliknya. ¦ **Assumption:** there is only one pole, from the load $C$, which includes the feedback network.
. **Langkah 1: loop tertutup.** Penguatannya $\frac1\beta$, dengan pole di $\frac{\beta g_{m1}}C$. ¦ **Step 1: the closed loop.** Its gain is $\frac1\beta$, with a pole at $\frac{\beta g_{m1}}C$.
. **Langkah 2: lebar pita deraunya.** Untuk satu pole lebar pita derau (dalam hertz) adalah seperempat pole-nya dalam rad/s, $\frac{\beta g_{m1}}{4C}$. ¦ **Step 2: the noise bandwidth.** For one pole the noise bandwidth (in hertz) is a quarter of the pole in rad/s, $\frac{\beta g_{m1}}{4C}$.
. **Langkah 3: kalikan.** $\frac{S_v}{\beta^2}\cdot\frac{\beta g_{m1}}{4C}$ dengan $S_v$ dari bukti sebelumnya. $g_{m1}$ di depan saling menghapus. $\blacksquare$ ¦ **Step 3: multiply.** $\frac{S_v}{\beta^2}\cdot\frac{\beta g_{m1}}{4C}$ with the $S_v$ of the previous proof. The $g_{m1}$ in front cancels. $\blacksquare$
. **Artinya.** $g_m$ yang lebih besar mengurangi derau per hertz, tetapi memperlebar pitanya dengan faktor yang sama. Hanya $C$ yang lebih besar yang menolong. ¦ **What it means.** A larger $g_m$ reduces the noise per hertz, but widens the band by the same factor. Only a larger $C$ helps.
. **Batas berlakunya:** kalau lebar pitanya dibatasi oleh filter lain di belakangnya, $g_m$ kembali berpengaruh. ¦ **Where it stops:** if another filter behind it limits the bandwidth, $g_m$ matters again.
}
{= Op-amp dengan transistor tadi punya $C = 1$ pF dan $\beta = 0.5$. Berapa derau rms di keluarannya? ¦ An op-amp with the transistors above has $C = 1$ pF and $\beta = 0.5$. What is the rms noise at its output?
. **Dasarnya.** $\sqrt{\frac{kT}C} = 64.4$ µV. ¦ **The basis.** $\sqrt{\frac{kT}C} = 64.4$ µV.
. **Faktornya.** $\sqrt{\frac{2\cdot0.667\cdot1.4}{0.5}} = 1.93$, sehingga totalnya 124 µV. ¦ **The factor.** $\sqrt{\frac{2\cdot0.667\cdot1.4}{0.5}} = 1.93$, so the total is 124 µV.
}
# Derau kedip ¦ Flicker noise
. Di frekuensi rendah derau kedip lebih besar daripada derau termal, karena rapatnya naik sebagai $\frac1f$. Di frekuensi tinggi derau termal yang menang. ¦ At low frequencies flicker noise is larger than thermal noise, because its density rises as $\frac1f$. At high frequencies thermal noise wins.
: Frekuensi sudut $f_c$ ¦ Corner frequency $f_c$ :: frekuensi saat derau kedip dan derau termal sama besar. ¦ the frequency at which flicker noise and thermal noise are equal.
{! Frekuensi sudutnya $f_c = \frac{\pi K}{3kT\gamma}f_T$, dengan $f_T$ frekuensi penguatan arus satu transistor itu. Lebarnya tidak berpengaruh secara langsung. ¦ The corner frequency is $f_c = \frac{\pi K}{3kT\gamma}f_T$, with $f_T$ the unity-current-gain frequency of the transistor. Its width has no direct effect.
. **Asumsi:** $f_T = \frac{g_m}{2\pi C_{gs}}$ dengan $C_{gs} = \frac23WLC_{ox}$, seperti di daerah jenuh. ¦ **Assumption:** $f_T = \frac{g_m}{2\pi C_{gs}}$ with $C_{gs} = \frac23WLC_{ox}$, as in saturation.
. **Langkah 1: samakan.** $\frac K{WLC_{ox}f_c} = \frac{4kT\gamma}{g_m}$, sehingga $f_c = \frac{K}{4kT\gamma}\cdot\frac{g_m}{WLC_{ox}}$. ¦ **Step 1: equate.** $\frac K{WLC_{ox}f_c} = \frac{4kT\gamma}{g_m}$, so $f_c = \frac{K}{4kT\gamma}\cdot\frac{g_m}{WLC_{ox}}$.
. **Langkah 2: ganti dengan $f_T$.** $\frac{g_m}{WLC_{ox}} = \frac{4\pi}3f_T$. $\blacksquare$ ¦ **Step 2: bring in $f_T$.** $\frac{g_m}{WLC_{ox}} = \frac{4\pi}3f_T$. $\blacksquare$
. **Artinya.** Transistor yang lebih cepat punya frekuensi sudut yang lebih tinggi. Untuk transistor $20\times0.5$ µm dengan 1 mS nilainya 0.9 MHz. Di teknologi modern nilainya bisa puluhan MHz. ¦ **What it means.** Faster transistors have a higher corner frequency. For a transistor of $20\times0.5$ µm with 1 mS it is 0.9 MHz. In modern technology it can be tens of MHz.
. **Batas berlakunya:** transistor yang sangat kecil hanya punya beberapa perangkap elektron. Deraunya lalu tidak berbentuk 1/f yang halus, melainkan loncatan acak di antara dua nilai. ¦ **Where it stops:** a very small transistor has only a few electron traps. Its noise is then not a smooth 1/f but random jumps between two values.
}
& ms-noda Rapat derau masukan satu transistor 1 mS terhadap frekuensi. Geser luas gerbangnya. ¦ The input noise density of one 1 mS transistor against frequency. Slide its gate area.
# Menghilangkan derau kedip ¦ Removing flicker noise
. Gerbang yang lebih luas mengurangi derau kedip, tetapi juga memperlambat rangkaiannya. Ada dua cara lain, yang memanfaatkan bahwa derau kedip berubah dengan lambat. ¦ A larger gate reduces flicker noise, but it also slows the circuit down. There are two other ways, which use the fact that flicker noise changes slowly.
: Chopping :: tanda sinyalnya dibalik berulang kali dengan gelombang persegi sebelum penguat, lalu dibalik lagi sesudahnya. ¦ the sign of the signal is flipped again and again by a square wave before the amplifier, and flipped back after it.
: Pengambilan sampel ganda ¦ Correlated double sampling :: deraunya diukur satu kali tanpa sinyal, lalu dikurangkan dari pengukuran dengan sinyal. ¦ the noise is measured once without the signal and then subtracted from the measurement with the signal.
. Pada chopping sinyalnya dibalik dua kali, sehingga kembali seperti semula. Offset dan derau 1/f dari penguatnya hanya dibalik satu kali. Keduanya dipindahkan ke frekuensi pembaliknya, lalu dibuang oleh filter. ¦ With chopping the signal is flipped twice and so returns to its original form. The offset and the 1/f noise of the amplifier are flipped only once. They are moved to the chopping frequency and then removed by a filter.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Derau termal kanal ¦ Thermal channel noise | $4kT\gamma g_m$ (A²/Hz) |
| Derau kedip di gerbang ¦ Flicker noise at the gate | $\frac K{WLC_{ox}f}$ (V²/Hz) |
| Derau masukan pasangan ¦ Input noise of a pair | $\frac{8kT\gamma}{g_{m1}}\left(1+\frac{g_{m3}}{g_{m1}}\right)$ |
| Derau total op-amp ¦ Total noise of an op-amp | $\frac{2\gamma}\beta\left(1+\frac{g_{m3}}{g_{m1}}\right)\frac{kT}C$ |
| Frekuensi sudut ¦ Corner frequency | $\frac{\pi K}{3kT\gamma}f_T$ |
# Tantangan ¦ Challenges
{ **Sampel ganda.** Buktikan bahwa pengambilan sampel ganda dengan jeda $T$ mengalikan amplitudo derau di frekuensi $f$ dengan $2|\sin\pi fT|$. Apa pengaruhnya pada offset, derau 1/f, dan derau putih (derau dengan rapat yang sama di semua frekuensi)? ¦ **Double sampling.** Prove that correlated double sampling with a gap $T$ multiplies the amplitude of noise at frequency $f$ by $2|\sin\pi fT|$. What does it do to offset, to 1/f noise and to white noise (noise with the same density at all frequencies)?
. **Langkah 1: responsnya.** Selisih $n(t)-n(t-T)$ punya respons $1-e^{-j2\pi fT}$, dengan besar $2|\sin\pi fT|$. $\blacksquare$ ¦ **Step 1: the response.** The difference $n(t)-n(t-T)$ has the response $1-e^{-j2\pi fT}$, of magnitude $2|\sin\pi fT|$. $\blacksquare$
. **Langkah 2: offset dan 1/f.** Offset ada di $f=0$, sehingga hilang. Rapat daya derau 1/f dikalikan $\approx4\pi^2f^2T^2$, sehingga hilang di frekuensi rendah. ¦ **Step 2: offset and 1/f.** Offset lies at $f=0$, so it vanishes. The power density of 1/f noise is multiplied by $\approx4\pi^2f^2T^2$, so it vanishes at low frequencies.
. **Langkah 3: derau putih.** Rata-rata $4\sin^2$ adalah 2, sehingga dayanya menjadi **dua kali**. ¦ **Step 3: white noise.** The average of $4\sin^2$ is 2, so its power **doubles**.
}
{ **Berapa lama mengukur.** Sebuah derau 1/f punya 3.16 µV/$\sqrt{\text{Hz}}$ di 1 Hz. Tunjukkan bahwa setiap dekade frekuensi memberi sumbangan yang sama. Berapa rms-nya dari frekuensi satu kali per tahun sampai 1 Hz? ¦ **How long to measure.** A 1/f noise has 3.16 µV/$\sqrt{\text{Hz}}$ at 1 Hz. Show that every decade of frequency contributes equally. What is its rms from a frequency of once a year to 1 Hz?
. **Langkah 1: per dekade.** $\int_{f_1}^{f_2}\frac{a}f\,df = a\ln\frac{f_2}{f_1}$, yang hanya bergantung pada perbandingannya. Per dekade $3.16\sqrt{\ln10} = 4.80$ µV. $\blacksquare$ ¦ **Step 1: per decade.** $\int_{f_1}^{f_2}\frac{a}f\,df = a\ln\frac{f_2}{f_1}$, which depends only on the ratio. Per decade $3.16\sqrt{\ln10} = 4.80$ µV. $\blacksquare$
. **Langkah 2: satu tahun.** Setahun adalah $3.156\cdot10^7$ s: $3.16\sqrt{17.3} = 13.1$ µV. ¦ **Step 2: one year.** A year is $3.156\cdot10^7$ s: $3.16\sqrt{17.3} = 13.1$ µV.
. **Artinya.** Integralnya divergen di $f\to0$, tetapi sangat lambat. Menunggu lebih lama hampir tidak menambah deraunya. ¦ **What it means.** The integral diverges as $f\to0$, but very slowly. Waiting longer adds almost nothing to the noise.
}
{ **Derau tahap kedua.** Tahap pertama punya penguatan $A_1$, dan tahap kedua punya rapat derau masukan $S_2$. Buktikan bahwa sumbangannya $\frac{S_2}{A_1^2}$. Mengapa sumbangan itu lebih besar di atas pole tahap pertama? ¦ **Noise of the second stage.** The first stage has a gain $A_1$, and the second an input noise density $S_2$. Prove that its contribution is $\frac{S_2}{A_1^2}$. Why is that contribution larger above the pole of the first stage?
. **Langkah 1.** Tegangan $v_2$ di masukan tahap kedua memberi keluaran yang sama dengan $\frac{v_2}{A_1}$ di masukan pertama. Rapat dayanya mengikuti kuadratnya. $\blacksquare$ ¦ **Step 1.** A voltage $v_2$ at the input of the second stage gives the same output as $\frac{v_2}{A_1}$ at the first input. The power density follows the square. $\blacksquare$
. **Langkah 2.** Di atas pole-nya $A_1(f)$ turun sebagai $\frac1f$, sehingga sumbangan itu naik sebagai $f^2$. Di op-amp yang cepat derau tahap kedua terlihat di ujung atas pitanya. ¦ **Step 2.** Above its pole $A_1(f)$ falls as $\frac1f$, so the contribution rises as $f^2$. In fast op-amps the noise of the second stage shows at the upper end of the band.
}
? Bagaimana $\frac{g_m}I$ beban cermin sebaiknya dipilih untuk derau yang kecil? ¦ How should the $\frac{g_m}I$ of the mirror load be chosen for low noise?
+ Kecil ¦ Small
- Besar ¦ Large
- Sama dengan pasangan masukannya ¦ Equal to that of the input pair
- Tidak berpengaruh ¦ It has no effect
^ Faktornya $1+\frac{g_{m3}}{g_{m1}}$. ¦ The factor is $1+\frac{g_{m3}}{g_{m1}}$.
? Semua arus sebuah op-amp digandakan, dengan $C$ yang sama. Apa yang terjadi pada derau total loop tertutupnya? ¦ All currents of an op-amp are doubled, with the same $C$. What happens to the total closed-loop noise?
+ Tetap ¦ It stays the same
- Menjadi setengah ¦ It halves
- Menjadi dua kali ¦ It doubles
- Turun $\sqrt2$ kali ¦ It falls by $\sqrt2$
^ Derau per hertznya turun, tetapi pitanya menjadi lebih lebar. ¦ The noise per hertz falls, but the band gets wider.
? Bagaimana derau 1/f sebuah transistor diturunkan? ¦ How is the 1/f noise of a transistor reduced?
+ Dengan memperbesar luas gerbangnya ¦ By enlarging its gate area
- Dengan memperpendek kanalnya ¦ By shortening its channel
- Dengan menaikkan arusnya ¦ By raising its current
- Dengan mengurangi $C_{ox}$ ¦ By reducing $C_{ox}$
^ $\frac{K}{WLC_{ox}f}$.
? Apa yang terjadi pada derau putih setelah pengambilan sampel ganda? ¦ What happens to white noise after correlated double sampling?
+ Dayanya menjadi dua kali ¦ Its power doubles
- Derau itu hilang ¦ It vanishes
- Derau itu tetap ¦ It stays the same
- Dayanya menjadi setengah ¦ Its power halves
^ Dua sampel yang saling bebas dijumlahkan dayanya. ¦ The powers of two independent samples add.
? Sebuah penguat dengan offset 3 mV memakai chopping pada 100 kHz. Menjadi apa offset itu di keluarannya? ¦ An amplifier with an offset of 3 mV uses chopping at 100 kHz. What does that offset become at the output?
+ Riak pada 100 kHz ¦ Ripple at 100 kHz
- Hilang tanpa sisa ¦ It disappears without a trace
- Riak pada 200 kHz ¦ Ripple at 200 kHz
- Derau putih ¦ White noise
^ Karena itu diperlukan filter di belakangnya. ¦ This is why a filter is needed behind it.
? Kapasitor sebuah rangkaian dinaikkan dari 1 pF, dengan derau 64 µV, menjadi 4 pF. Menjadi berapa $\sqrt{\frac{kT}C}$? ¦ The capacitor of a circuit is raised from 1 pF, with 64 µV of noise, to 4 pF. What does $\sqrt{\frac{kT}C}$ become?
+ 32 µV
- 16 µV
- 64 µV
- 129 µV
^ Akar dari perbandingan 4 adalah 2. ¦ The root of the ratio 4 is 2.
`),

lesson('ms-cocok', 'ms-teliti', 'Ketidakcocokan dan hukum Pelgrom ¦ Mismatch and Pelgrom\'s law', 'Bab ini membuktikan seberapa mirip dua transistor yang dirancang sama, dan berapa luas serta energi yang diperlukan untuk ketelitian tertentu. ¦ This chapter proves how alike two transistors of the same design are, and how much area and energy a given accuracy requires.', String.raw`
. Nilai mutlak sebuah resistor atau transistor di chip bisa meleset 20% dari rancangannya. Tetapi dua komponen yang sama dan bersebelahan meleset ke arah yang hampir sama. Perbandingannya bisa benar sampai 0.1%. Rangkaian analog di chip karena itu dirancang supaya hanya **perbandingan** yang penting. ¦ The absolute value of a resistor or transistor on a chip can be 20% off its design. But two equal components side by side are off in nearly the same direction. Their ratio can be right to 0.1%. Analogue circuits on chips are therefore designed so that only **ratios** matter.
: Ketidakcocokan ¦ Mismatch :: perbedaan acak antara dua komponen yang dirancang sama dan diletakkan bersebelahan. ¦ the random difference between two components of the same design placed side by side.
: Offset :: tegangan masukan yang diperlukan untuk menyeimbangkan sebuah pasangan yang seharusnya sudah seimbang di nol. ¦ the input voltage needed to balance a pair that should already balance at zero.
. Sebaran sebuah besaran acak dinyatakan dengan simpangan bakunya, $\sigma$. Sekitar 68% dari nilainya berada di dalam $\pm\sigma$, dan 99.7% di dalam $\pm3\sigma$. ¦ The spread of a random quantity is given by its standard deviation, $\sigma$. About 68% of the values lie within $\pm\sigma$, and 99.7% within $\pm3\sigma$.
# Hukum Pelgrom ¦ Pelgrom's law
{! Simpangan baku selisih ambang dua transistor yang sama adalah $\sigma(\Delta V_T) = \frac{A_{VT}}{\sqrt{WL}}$, dengan $A_{VT}$ tetapan prosesnya. Ini disebut hukum Pelgrom. ¦ The standard deviation of the threshold difference of two equal transistors is $\sigma(\Delta V_T) = \frac{A_{VT}}{\sqrt{WL}}$, with $A_{VT}$ a constant of the process. This is called Pelgrom's law.
. **Asumsi:** penyebabnya banyak, kecil, dan saling bebas di tempat yang berbeda. Jangkauan setiap penyebab jauh lebih kecil daripada $W$ dan $L$. ¦ **Assumption:** the causes are many, small, and independent at different places. The reach of each is far smaller than $W$ and $L$.
. **Langkah 1: bagi gerbangnya.** Potong gerbang menjadi $N = \frac{WL}{a}$ petak dengan luas $a$. $V_T$ transistor itu adalah rata-rata $V_T$ petak-petaknya, yang masing-masing punya variansi $s^2$. ¦ **Step 1: divide the gate.** Cut the gate into $N = \frac{WL}{a}$ patches of area $a$. The $V_T$ of the transistor is the average over its patches, each of which has a variance $s^2$.
. **Langkah 2: variansinya.** Rata-rata $N$ nilai yang saling bebas punya variansi $\frac{s^2}N = \frac{s^2a}{WL}$. ¦ **Step 2: the variance.** The average of $N$ independent values has a variance $\frac{s^2}N = \frac{s^2a}{WL}$.
. **Langkah 3: selisihnya.** Selisih dua transistor yang saling bebas punya variansi dua kali lebih besar. Jadi $A_{VT}^2 = 2s^2a$. $\blacksquare$ ¦ **Step 3: the difference.** The difference of two independent transistors has twice the variance. So $A_{VT}^2 = 2s^2a$. $\blacksquare$
. **Artinya.** Ketelitian dibeli dengan luas: dua kali lebih teliti memerlukan empat kali luas. Di transistor lama penyebab utamanya adalah banyaknya atom dopan di setiap petak, yang [berubah secara acak](#/electronics/lessons/ic-inverter). ¦ **What it means.** Accuracy is bought with area: twice the accuracy takes four times the area. In older transistors the main cause is the number of dopant atoms in each patch, which [varies at random](#/electronics/lessons/ic-inverter).
. **Batas berlakunya:** perubahan yang perlahan di sepanjang wafer bukan kebetulan setempat, dan tidak berkurang dengan luas. Perubahan itu diatasi dengan [tata letak](#/electronics/lessons/ms-letak). ¦ **Where it stops:** slow changes across the wafer are not local chance, and they do not shrink with area. They are dealt with by the [layout](#/electronics/lessons/ms-letak).
}
{= Sebuah proses punya $A_{VT} = 3.5$ mV·µm. Berapa sebaran offset pasangan $20\times0.5$ µm? Berapa luas yang diperlukan untuk $\sigma = 0.1$ mV? ¦ A process has $A_{VT} = 3.5$ mV·µm. What is the spread of the offset of a $20\times0.5$ µm pair? What area is needed for $\sigma = 0.1$ mV?
. **Sebarannya.** $\frac{3.5}{\sqrt{10}} = 1.11$ mV, sehingga $3\sigma = 3.3$ mV. ¦ **The spread.** $\frac{3.5}{\sqrt{10}} = 1.11$ mV, so $3\sigma = 3.3$ mV.
. **Luasnya.** $\left(\frac{3.5}{0.1}\right)^2=35^2 = 1225$ µm² per transistor. ¦ **The area.** $\left(\frac{3.5}{0.1}\right)^2=35^2 = 1225$ µm² per transistor.
. **Artinya.** Sepuluh kali lebih teliti berarti seratus kali lebih luas. ¦ **What it means.** Ten times more accurate means a hundred times the area.
}
{= Sebuah cermin arus punya $WL = 4$ µm² per transistor. Berapa galat arusnya pada $\frac{g_m}I = 15$ /V dan pada 5 /V? ¦ A current mirror has $WL = 4$ µm² per transistor. What is its current error at $\frac{g_m}I = 15$ /V and at 5 /V?
. **Ambangnya.** $\sigma(\Delta V_T) = \frac{3.5}{2}=1.75$ mV. ¦ **The threshold.** $\sigma(\Delta V_T) = \frac{3.5}{2}=1.75$ mV.
. **Arusnya.** Selisih gerbang $\Delta V_T$ mengubah arus sebesar $g_m\Delta V_T$, sehingga $\frac{\sigma_I}I = \frac{g_m}I\sigma(\Delta V_T)$: 2.6% dan 0.88%. ¦ **The current.** A gate difference $\Delta V_T$ changes the current by $g_m\Delta V_T$, so $\frac{\sigma_I}I = \frac{g_m}I\sigma(\Delta V_T)$: 2.6% and 0.88%.
. **Artinya.** Cermin arus memerlukan $\frac{g_m}I$ yang **kecil**, dan pasangan masukan yang **besar**. Itu pilihan yang sama seperti untuk [derau](#/electronics/lessons/ms-derau). ¦ **What it means.** A current mirror needs a **small** $\frac{g_m}I$, and an input pair a **large** one. That is the same choice as for [noise](#/electronics/lessons/ms-derau).
}
& ms-luas Sebaran offset sebuah pasangan terhadap luas gerbangnya, dengan garis derau $\frac{kT}C$ sebagai pembanding. Geser $A_{VT}$. ¦ The spread of the offset of a pair against its gate area, with the line of $\frac{kT}C$ noise for comparison. Slide $A_{VT}$.
# Harga ketelitian ¦ The price of accuracy
. Luas gerbang yang besar berarti kapasitansi yang besar, dan mengisinya memerlukan energi. Jadi ketelitian punya harga dalam energi. ¦ A large gate area means a large capacitance, and charging it takes energy. So accuracy has a price in energy.
{! Untuk ketelitian $D = \frac V\sigma$ energi untuk mengisi gerbangnya satu kali sekurang-kurangnya $E = C_{ox}A_{VT}^2D^2$. Untuk rangkaian yang dibatasi oleh derau termal energinya $E = kT\,D^2$. ¦ For an accuracy $D = \frac V\sigma$ the energy to charge the gate once is at least $E = C_{ox}A_{VT}^2D^2$. For a circuit limited by thermal noise the energy is $E = kT\,D^2$.
. **Asumsi:** gerbangnya diayun sebesar $V$, dan offsetnya tidak dikoreksi. ¦ **Assumption:** the gate swings by $V$, and the offset is not corrected.
. **Langkah 1: ketidakcocokan.** Dari hukum Pelgrom $WL = \frac{A_{VT}^2}{\sigma^2}$, sehingga $C = \frac{C_{ox}A_{VT}^2}{\sigma^2}$ dan $CV^2 = C_{ox}A_{VT}^2D^2$. ¦ **Step 1: mismatch.** From Pelgrom's law $WL = \frac{A_{VT}^2}{\sigma^2}$, so $C = \frac{C_{ox}A_{VT}^2}{\sigma^2}$ and $CV^2 = C_{ox}A_{VT}^2D^2$.
. **Langkah 2: derau.** Di sini $\sigma^2 = \frac{kT}C$, sehingga $CV^2 = kTD^2$. $\blacksquare$ ¦ **Step 2: noise.** Here $\sigma^2 = \frac{kT}C$, so $CV^2 = kTD^2$. $\blacksquare$
. **Artinya.** Dengan $C_{ox} = 10$ fF/µm² perbandingan keduanya $\frac{C_{ox}A_{VT}^2}{kT} = 30$. Ketidakcocokan memerlukan energi 30 kali lebih besar daripada derau. ¦ **What it means.** With $C_{ox} = 10$ fF/µm² the ratio of the two is $\frac{C_{ox}A_{VT}^2}{kT} = 30$. Mismatch takes 30 times more energy than noise.
. **Batas berlakunya:** offset tidak berubah dengan waktu, sedangkan derau berubah. Kalibrasi karena itu bisa menghapus galat yang pertama, tetapi tidak yang kedua. Inilah alasan hampir semua ADC modern **mengalibrasi dirinya sendiri**. ¦ **Where it stops:** an offset does not change with time, while noise does. Calibration can therefore remove the first error, but never the second. This is why almost all modern ADCs **calibrate themselves**.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Sebaran selisih ambang ¦ Spread of the threshold difference | $\frac{A_{VT}}{\sqrt{WL}}$ |
| Galat cermin arus ¦ Error of a current mirror | $\frac{g_m}I\sigma(\Delta V_T)$ |
| Energi karena ketidakcocokan ¦ Energy due to mismatch | $C_{ox}A_{VT}^2D^2$ |
| Energi karena derau ¦ Energy due to noise | $kT\,D^2$ |
# Tantangan ¦ Challenges
{ **Hasil produksi sebuah ADC flash.** ADC flash membandingkan masukannya dengan semua batas sekaligus. Untuk 6 bit dan rentang 1 V diperlukan 63 pembanding. Semua offset harus di bawah $\frac12$ LSB dengan peluang 99% (satu LSB adalah langkah terkecil, $\frac{1\ \text V}{2^6}$). Berapa $\sigma$ dan luas gerbang yang diperlukan? ¦ **The yield of a flash ADC.** A flash ADC compares its input with all limits at once. For 6 bits and a range of 1 V it needs 63 comparators. All offsets must be below $\frac12$ LSB with a probability of 99% (one LSB is the smallest step, $\frac{1\ \text V}{2^6}$). What $\sigma$ and what gate area are needed?
. **Langkah 1: per pembanding.** Setiap pembanding harus lolos dengan peluang $0.99^{1/63} = 0.99984$, yang berarti batasnya 3.78 sigma. ¦ **Step 1: per comparator.** Each comparator must pass with a probability of $0.99^{1/63} = 0.99984$, which means a limit of 3.78 sigma.
. **Langkah 2: luasnya.** $\frac12$ LSB $= 7.81$ mV, sehingga $\sigma = 2.07$ mV dan $WL = \left(\frac{3.5}{2.07}\right)^2 = 2.86$ µm². ¦ **Step 2: the area.** $\frac12$ LSB $= 7.81$ mV, so $\sigma = 2.07$ mV and $WL = \left(\frac{3.5}{2.07}\right)^2 = 2.86$ µm².
. **Langkah 3: satu bit lagi.** $\sigma$ harus menjadi setengah, sehingga luasnya empat kali. Banyaknya pembanding juga dua kali. Kapasitansi masukannya naik **delapan kali** per bit. $\blacksquare$ ¦ **Step 3: one more bit.** $\sigma$ has to halve, so the area is four times as large. The number of comparators doubles too. The input capacitance grows **eight times** per bit. $\blacksquare$
}
{ **Koreksi dengan DAC.** Offset pasangan $20\times0.5$ µm dikoreksi oleh sebuah DAC kecil yang mencakup $\pm3\sigma$. Berapa bit yang diperlukan supaya sisanya di bawah 0.1 mV? Bandingkan luasnya dengan memperbesar transistor. ¦ **Correction with a DAC.** The offset of a $20\times0.5$ µm pair is corrected by a small DAC that covers $\pm3\sigma$. How many bits are needed so that less than 0.1 mV remains? Compare the area with that of larger transistors.
. **Langkah 1: banyaknya bit.** Rentangnya 6.64 mV, dan langkahnya paling banyak 0.2 mV. Itu 33.2 langkah, sehingga diperlukan 6 bit. ¦ **Step 1: the number of bits.** The range is 6.64 mV, and the step at most 0.2 mV. That is 33.2 steps, so 6 bits are needed.
. **Langkah 2: dengan luas.** $3\sigma = 0.1$ mV memerlukan $\left(\frac{3.5}{0.0333}\right)^2 = 11\,000$ µm² per transistor, 1100 kali lebih luas. $\blacksquare$ ¦ **Step 2: with area.** $3\sigma = 0.1$ mV requires $\left(\frac{3.5}{0.0333}\right)^2 = 11\,000$ µm² per transistor, 1100 times the area. $\blacksquare$
. **Artinya.** Koreksi jauh lebih murah. Tetapi koreksi yang dilakukan sekali di pabrik tidak mengikuti perubahan suhu. ¦ **What it means.** Correction is far cheaper. But a correction made once in the factory does not follow changes in temperature.
}
{ **Membagi luas.** Beban cermin menambah offset pada pasangan masukannya. Buktikan bahwa $\sigma_{os}^2 = \sigma_1^2+\left(\frac{g_{m3}}{g_{m1}}\right)^2\sigma_3^2$. Kalau luas totalnya $S = S_1+S_3$ tetap, bagaimana sebaiknya dibagi? ¦ **Dividing the area.** The mirror load adds offset to the input pair. Prove that $\sigma_{os}^2 = \sigma_1^2+\left(\frac{g_{m3}}{g_{m1}}\right)^2\sigma_3^2$. If the total area $S = S_1+S_3$ is fixed, how should it be divided?
. **Langkah 1: offsetnya.** Selisih $\Delta V_{T3}$ di beban memberi arus $g_{m3}\Delta V_{T3}$, yang setara dengan $\frac{g_{m3}}{g_{m1}}\Delta V_{T3}$ di masukan. Keduanya saling bebas, sehingga variansinya dijumlahkan. ¦ **Step 1: the offset.** A difference $\Delta V_{T3}$ in the load gives a current $g_{m3}\Delta V_{T3}$, equivalent to $\frac{g_{m3}}{g_{m1}}\Delta V_{T3}$ at the input. The two are independent, so the variances add.
. **Langkah 2: yang diminimalkan.** Tulis $\rho = \frac{g_{m3}}{g_{m1}}$, dengan $A_{VT}$ yang sama. Kita meminimalkan $\frac1{S_1}+\frac{\rho^2}{S_3}$. ¦ **Step 2: what to minimise.** Write $\rho = \frac{g_{m3}}{g_{m1}}$, with equal $A_{VT}$. We minimise $\frac1{S_1}+\frac{\rho^2}{S_3}$.
. **Langkah 3: ketaksamaan Cauchy-Schwarz.** $\left(\frac1{S_1}+\frac{\rho^2}{S_3}\right)(S_1+S_3)\ge(1+\rho)^2$, dengan persamaan kalau $\frac{S_3}{S_1} = \rho$. Jadi $\sigma_{os} = \frac{A_{VT}(1+\rho)}{\sqrt S}$. $\blacksquare$ ¦ **Step 3: the Cauchy-Schwarz inequality.** $\left(\frac1{S_1}+\frac{\rho^2}{S_3}\right)(S_1+S_3)\ge(1+\rho)^2$, with equality when $\frac{S_3}{S_1} = \rho$. So $\sigma_{os} = \frac{A_{VT}(1+\rho)}{\sqrt S}$. $\blacksquare$
}
? $W$ dan $L$ sebuah pasangan keduanya digandakan. Menjadi berapa $\sigma(\Delta V_T)$? ¦ Both $W$ and $L$ of a pair are doubled. What becomes of $\sigma(\Delta V_T)$?
+ Setengah ¦ Half
- Seperempat ¦ A quarter
- $\sqrt2$ kali lebih kecil ¦ $\sqrt2$ times smaller
- Tetap ¦ Unchanged
^ Luasnya menjadi empat kali. ¦ The area becomes four times as large.
? Bagaimana cermin arus yang teliti dirancang kalau luasnya sudah ditentukan? ¦ How is an accurate current mirror designed when its area is fixed?
+ Dengan $V_{ov}$ yang besar ¦ With a large $V_{ov}$
- Di inversi lemah ¦ In weak inversion
- Dengan $L$ yang sependek mungkin ¦ With the shortest possible $L$
- Dengan $\frac{g_m}I$ yang besar ¦ With a large $\frac{g_m}I$
^ $\frac{\sigma_I}I = \frac{g_m}I\sigma$.
? Galat mana yang tidak bisa dihapus dengan kalibrasi? ¦ Which error cannot be removed by calibration?
+ Derau termal ¦ Thermal noise
- Offset
- Galat penguatan ¦ Gain error
- Ketidakcocokan kapasitor ¦ Capacitor mismatch
^ Derau berubah setiap saat. ¦ Noise changes all the time.
? Berapa $\sigma(\Delta V_T)$ untuk $A_{VT} = 2$ mV·µm dan $WL = 16$ µm²? ¦ What is $\sigma(\Delta V_T)$ for $A_{VT} = 2$ mV·µm and $WL = 16$ µm²?
+ 0.5 mV
- 0.125 mV
- 2 mV
- 8 mV
^ $\frac2{\sqrt{16}}$.
? Sebuah ADC flash 6 bit dikembangkan menjadi 8 bit pada rentang yang sama. Berapa kali kapasitansi masukannya naik? ¦ A 6-bit flash ADC is extended to 8 bits at the same range. By what factor does its input capacitance grow?
+ 64 kali ¦ 64 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- 8 kali ¦ 8 times
^ Delapan kali untuk setiap bit. ¦ Eight times for each bit.
? Sebuah op-amp punya $g_{m3} = 0.25g_{m1}$. Bagaimana pembagian luas terbaik antara beban dan pasangannya? ¦ An op-amp has $g_{m3} = 0.25g_{m1}$. What is the best division of area between the load and the pair?
+ 1 : 4
- 1 : 16
- 1 : 2
- 1 : 1
^ $\frac{S_3}{S_1} = \frac{g_{m3}}{g_{m1}}$.
`),

lesson('ms-kapasitor', 'ms-teliti', 'Kapasitor tersaklar ¦ Switched capacitors', 'Bab ini menjelaskan bagaimana sebuah kapasitor dengan dua saklar menggantikan resistor, dan berapa derau serta galat yang ditimbulkannya. ¦ This chapter explains how a capacitor with two switches replaces a resistor, and what noise and errors it brings.', String.raw`
. Sebuah filter memerlukan tetapan waktu $RC$. Di chip $R$ dan $C$ masing-masing bisa meleset 20%, dan tidak saling mengikuti. Hasil kalinya karena itu bisa meleset 40%. Filter untuk suara, misalnya, tidak bisa dibuat dengan cara itu. ¦ A filter needs a time constant $RC$. On a chip $R$ and $C$ can each be off by 20%, and they do not follow each other. Their product can therefore be off by 40%. A filter for sound, for example, cannot be made that way.
. Penyelesaiannya adalah mengganti resistor itu dengan sebuah kapasitor kecil dan dua saklar. Tetapan waktunya lalu hanya bergantung pada **perbandingan** dua kapasitor dan pada frekuensi clock. Keduanya teliti. ¦ The solution is to replace the resistor with a small capacitor and two switches. The time constant then depends only on the **ratio** of two capacitors and on the clock frequency. Both are accurate.
: Kapasitor tersaklar ¦ Switched capacitor :: kapasitor yang dihubungkan bergantian ke dua simpul oleh saklar yang digerakkan clock. Dasarnya ada di bab [rangkaian muatan](#/electronics/lessons/ss-muatan). ¦ a capacitor connected in turn to two nodes by switches driven by a clock. The basics are in the chapter on [charge circuits](#/electronics/lessons/ss-muatan).
# Resistor dari muatan ¦ A resistor made of charge
{! Kapasitor $C_1$ yang dihubungkan bergantian ke $V_1$ dan $V_2$ dengan frekuensi $f_s$ mengalirkan arus rata-rata yang sama dengan resistor $R = \frac1{f_sC_1}$. ¦ A capacitor $C_1$ connected in turn to $V_1$ and $V_2$ at a frequency $f_s$ carries the same average current as a resistor $R = \frac1{f_sC_1}$.
. **Asumsi:** kapasitornya terisi penuh di setiap fase, dan $V_1$ dan $V_2$ berubah jauh lebih lambat daripada $f_s$. ¦ **Assumption:** the capacitor charges fully in each phase, and $V_1$ and $V_2$ change far more slowly than $f_s$.
. **Langkah 1: satu siklus.** Di $V_1$ kapasitornya berisi $C_1V_1$, dan di $V_2$ tersisa $C_1V_2$. Muatan yang dipindahkan adalah $C_1(V_1-V_2)$. ¦ **Step 1: one cycle.** At $V_1$ the capacitor holds $C_1V_1$, and at $V_2$ it is left with $C_1V_2$. The charge moved is $C_1(V_1-V_2)$.
. **Langkah 2: arusnya.** Hal itu terjadi $f_s$ kali per detik, sehingga $I = f_sC_1(V_1-V_2)$. $\blacksquare$ ¦ **Step 2: the current.** This happens $f_s$ times a second, so $I = f_sC_1(V_1-V_2)$. $\blacksquare$
. **Artinya.** Kapasitor yang kecil dan clock yang lambat memberi hambatan yang sangat besar. ¦ **What it means.** A small capacitor and a slow clock give a very large resistance.
. **Batas berlakunya:** di atas kira-kira $\frac{f_s}{10}$ rangkaian itu tidak lagi seperti resistor. Ia adalah rangkaian waktu diskret, dan dihitung dengan [transformasi z](#/signals/lessons/transformasi-z). ¦ **Where it stops:** above roughly $\frac{f_s}{10}$ the circuit no longer behaves like a resistor. It is a discrete-time circuit, and is worked out with the [z-transform](#/signals/lessons/transformasi-z).
}
{= Rancang filter lolos rendah 1 kHz dengan $f_s = 1$ MHz dan $C_1 = 0.1$ pF. Berapa resistor setaranya, dan berapa kapasitor filternya $C_2$? ¦ Design a 1 kHz low-pass filter with $f_s = 1$ MHz and $C_1 = 0.1$ pF. What is the equivalent resistor, and what is the filter capacitor $C_2$?
. **Resistornya.** $R = \frac1{10^6\cdot10^{-13}}=10$ MΩ. Sebagai resistor yang sesungguhnya nilai itu memerlukan luas yang sangat besar. ¦ **The resistor.** $R = \frac1{10^6\cdot10^{-13}}=10$ MΩ. As a real resistor that would take a very large area.
. **Kapasitornya.** $C_2 = \frac{1}{2\pi\cdot10^3\cdot10^7} = 15.9$ pF. ¦ **The capacitor.** $C_2 = \frac{1}{2\pi\cdot10^3\cdot10^7} = 15.9$ pF.
. **Artinya.** Frekuensinya $\frac{f_s}{2\pi}\cdot\frac{C_1}{C_2}$, yang hanya berisi sebuah **perbandingan** dan frekuensi clock. ¦ **What it means.** The frequency is $\frac{f_s}{2\pi}\cdot\frac{C_1}{C_2}$, which contains only a **ratio** and the clock frequency.
}
# Derau sebuah sampel ¦ The noise of a sample
{! Sampel yang disimpan di kapasitor $C$ punya derau $\overline{v^2} = \frac{kT}C$, berapa pun hambatan saklarnya. ¦ A sample stored on a capacitor $C$ has a noise of $\overline{v^2} = \frac{kT}C$, whatever the resistance of the switch.
. **Asumsi:** rangkaiannya di kesetimbangan termal, dan saklarnya dibuka jauh lebih cepat daripada tetapan waktu $RC$. ¦ **Assumption:** the circuit is in thermal equilibrium, and the switch opens much faster than the time constant $RC$.
. **Langkah 1: rapat dan lebar pita.** Saklar yang menyala adalah resistor $R$ dengan derau $4kTR$ per hertz. Derau itu melewati satu pole di $\frac1{RC}$, yang lebar pita deraunya $\frac1{4RC}$. ¦ **Step 1: density and bandwidth.** A closed switch is a resistor $R$ with noise $4kTR$ per hertz. That noise passes a single pole at $\frac1{RC}$, whose noise bandwidth is $\frac1{4RC}$.
. **Langkah 2: kalikan.** Hasilnya $\frac{kT}C$, dan $R$ menghilang. $\blacksquare$ ¦ **Step 2: multiply.** The result is $\frac{kT}C$, and $R$ drops out. $\blacksquare$
. **Langkah 3: cara kedua.** Teorema ekuipartisi memberi setiap penyimpan energi rata-rata $\frac12kT$. Jadi $\frac12C\overline{v^2} = \frac12kT$, hasil yang sama. ¦ **Step 3: a second way.** The equipartition theorem gives every energy store an average of $\frac12kT$. So $\frac12C\overline{v^2} = \frac12kT$, the same result.
. **Artinya.** Satu-satunya cara untuk mengurangi derau sebuah sampel adalah kapasitor yang lebih besar. ¦ **What it means.** The only way to reduce the noise of a sample is a larger capacitor.
. **Batas berlakunya:** kalau saklarnya dibuka perlahan, atau kapasitornya digerakkan sebuah penguat, deraunya bisa lebih kecil atau lebih besar. ¦ **Where it stops:** if the switch opens slowly, or an amplifier drives the capacitor, the noise can be smaller or larger.
}
{= Sebuah pengubah analog ke digital punya rentang 1 V. Berapa kapasitor terkecil supaya $\frac{kT}C$ sama dengan derau kuantisasi $\frac{\Delta^2}{12}$, untuk 12 dan untuk 16 bit? Berapa tetapan waktu yang diperlukan supaya sampelnya mapan sampai $\frac12$ LSB? ¦ An analogue-to-digital converter has a range of 1 V. What is the smallest capacitor for which $\frac{kT}C$ equals the quantisation noise $\frac{\Delta^2}{12}$, at 12 and at 16 bits? How many time constants are needed for the sample to settle to $\frac12$ LSB?
. **Kapasitornya.** Langkahnya $\Delta=2^{-N}$ V, sehingga $C = 12kT\cdot4^N$: 0.83 pF dan 213 pF. ¦ **The capacitor.** The step is $\Delta=2^{-N}$ V, so $C = 12kT\cdot4^N$: 0.83 pF and 213 pF.
. **Waktunya.** $e^{-t/\tau} = 2^{-(N+1)}$ memberi $\frac t\tau=(N+1)\ln2$: 9.0 dan 11.8. ¦ **The time.** $e^{-t/\tau} = 2^{-(N+1)}$ gives $\frac t\tau=(N+1)\ln2$: 9.0 and 11.8.
. **Artinya.** Setiap bit tambahan memerlukan kapasitor empat kali lebih besar, dan juga lebih banyak waktu. ¦ **What it means.** Each extra bit takes a capacitor four times as large, and more time as well.
}
# Integrator yang tidak terpengaruh kapasitansi parasit ¦ An integrator that ignores parasitic capacitance
. Setiap kapasitor di chip punya kapasitansi yang tidak diinginkan dari kedua pelatnya ke ground. Nilainya bisa puluhan persen dari kapasitor itu sendiri. Rangkaian berikut dirancang supaya kapasitansi itu tidak ikut menentukan hasilnya. ¦ Every capacitor on a chip has an unwanted capacitance from both its plates to ground. It can be tens of percent of the capacitor itself. The following circuit is designed so that this capacitance does not affect the result.
: Ground semu ¦ Virtual ground :: masukan negatif sebuah [op-amp](#/circuits/lessons/op-amp) dengan umpan balik, yang tegangannya dijaga hampir 0 V tanpa tersambung ke ground. ¦ the negative input of an [op-amp](#/circuits/lessons/op-amp) with feedback, whose voltage is held near 0 V without being connected to ground.
{! Integrator dengan empat saklar di sekitar $C_s$, op-amp yang ideal, dan kapasitor umpan balik $C_i$ memberi $H(z) = \frac{C_s}{C_i}\cdot\frac{z^{-1}}{1-z^{-1}}$. Kapasitansi parasit di kedua pelat $C_s$ tidak muncul di dalamnya. ¦ An integrator with four switches around $C_s$, an ideal op-amp and a feedback capacitor $C_i$ gives $H(z) = \frac{C_s}{C_i}\cdot\frac{z^{-1}}{1-z^{-1}}$. The parasitic capacitance at the two plates of $C_s$ does not appear in it.
. **Asumsi:** ground semunya tepat 0 V, dan semua tegangannya mapan di setiap fase. ¦ **Assumption:** the virtual ground is at exactly 0 V, and all voltages settle in each phase.
. **Langkah 1: fase 1.** Satu pelat $C_s$ terhubung ke masukan dan yang lain ke ground. Kapasitornya terisi $C_sx[n-1]$. ¦ **Step 1: phase 1.** One plate of $C_s$ is connected to the input and the other to ground. The capacitor charges to $C_sx[n-1]$.
. **Langkah 2: fase 2.** Pelat kiri terhubung ke ground dan pelat kanan ke ground semu. Seluruh muatannya berpindah ke $C_i$, sehingga $y[n] = y[n-1]+\frac{C_s}{C_i}x[n-1]$. Transformasi z-nya adalah $H(z)$ tadi. ¦ **Step 2: phase 2.** The left plate is connected to ground and the right one to the virtual ground. All the charge moves to $C_i$, so $y[n] = y[n-1]+\frac{C_s}{C_i}x[n-1]$. Its z-transform is the $H(z)$ above.
. **Langkah 3: parasitnya.** Parasit di pelat kiri diisi oleh sumbernya lalu dibuang ke ground, dan tidak pernah sampai ke $C_i$. Parasit di pelat kanan berpindah dari 0 V ke 0 V, sehingga tidak membawa muatan. $\blacksquare$ ¦ **Step 3: the parasitics.** The parasitic at the left plate is charged by the source and then discharged to ground, and never reaches $C_i$. The parasitic at the right plate goes from 0 V to 0 V, so it carries no charge. $\blacksquare$
. **Artinya.** Penguatan integratornya hanya ditentukan oleh $\frac{C_s}{C_i}$. ¦ **What it means.** The gain of the integrator is set by $\frac{C_s}{C_i}$ alone.
. **Batas berlakunya:** kalau penguatan op-ampnya $A$ terbatas, ground semunya bergerak dan integratornya perlahan kehilangan isinya. Tantangan kedua menghitungnya. ¦ **Where it stops:** if the op-amp has a finite gain $A$, the virtual ground moves and the integrator slowly loses its content. The second challenge computes this.
}
& ms-integrator Respons langkah integrator dengan op-amp yang penguatannya terbatas. Geser penguatannya. ¦ The step response of the integrator with an op-amp of finite gain. Slide the gain.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Resistor setara ¦ Equivalent resistor | $\frac1{f_sC_1}$ |
| Frekuensi potong filter ¦ Corner frequency of the filter | $\frac{f_s}{2\pi}\cdot\frac{C_1}{C_2}$ |
| Derau satu sampel ¦ Noise of one sample | $\overline{v^2}=\frac{kT}C$ |
| Waktu untuk $N$ bit ¦ Time for $N$ bits | $(N+1)\ln2$ tetapan waktu ¦ $(N+1)\ln2$ time constants |
| Integrator | $y[n] = y[n-1]+\frac{C_s}{C_i}x[n-1]$ |
# Tantangan ¦ Challenges
{ **Muatan dari saklar.** Sebuah saklar NMOS punya $W = 1$ µm, $L = 0.2$ µm, dan $C_{ox} = 10$ fF/µm². Saat mati ia melepaskan muatan kanalnya, $WLC_{ox}(V-v_i-V_T)$, dan setengahnya jatuh ke $C = 1$ pF. Di sini $V$ tegangan gerbang dan $v_i$ sinyalnya. Berapa galatnya untuk $V-v_i-V_T = 0.5$ V? Mengapa galat itu bukan sekadar offset? Mengapa membuka saklar di sisi ground lebih dahulu menolong? ¦ **Charge from the switch.** An NMOS switch has $W = 1$ µm, $L = 0.2$ µm and $C_{ox} = 10$ fF/µm². When it turns off it releases its channel charge, $WLC_{ox}(V-v_i-V_T)$, and half of it lands on $C = 1$ pF. Here $V$ is the gate voltage and $v_i$ the signal. What is the error for $V-v_i-V_T = 0.5$ V? Why is that error not simply an offset? Why does it help to open the switch on the ground side first?
. **Langkah 1: besarnya.** $\frac{2\ \text{fF}\cdot0.5\ \text V}{2\cdot1\ \text{pF}} = 0.5$ mV. ¦ **Step 1: its size.** $\frac{2\ \text{fF}\cdot0.5\ \text V}{2\cdot1\ \text{pF}} = 0.5$ mV.
. **Langkah 2: bergantung pada sinyal.** Muatannya bergantung pada $v_i$, dan lewat efek badan $V_T$ juga berubah. Hasilnya adalah galat penguatan dan distorsi. ¦ **Step 2: it depends on the signal.** The charge depends on $v_i$, and through the body effect $V_T$ changes as well. The result is a gain error and distortion.
. **Langkah 3: sisi ground lebih dahulu.** Saklar di sisi ground selalu melihat 0 V, sehingga muatannya **tetap**. Setelah saklar itu terbuka, pelatnya mengambang dan muatan dari saklar masukan tidak bisa masuk lagi. Yang tersisa adalah offset yang tetap, dan rangkaian diferensial menghapusnya. $\blacksquare$ ¦ **Step 3: ground side first.** The switch on the ground side always sees 0 V, so its charge is **constant**. Once it is open the plate floats, and the charge from the input switch can no longer enter. What remains is a constant offset, which a differential circuit cancels. $\blacksquare$
}
{ **Integrator yang bocor.** Untuk op-amp dengan penguatan $A$ buktikan bahwa $y[n]\left(1+\frac{1+C_s/C_i}A\right) = y[n-1]\left(1+\frac1A\right)+\frac{C_s}{C_i}x[n-1]$. Menjadi berapa penguatannya untuk sinyal yang tetap (DC)? ¦ **A leaky integrator.** For an op-amp of gain $A$ prove that $y[n]\left(1+\frac{1+C_s/C_i}A\right) = y[n-1]\left(1+\frac1A\right)+\frac{C_s}{C_i}x[n-1]$. What does its gain for a constant signal (DC) become?
. **Langkah 1: muatannya.** Ground semunya ada di $-\frac yA$. $C_i$ menyimpan $C_iy\left(1+\frac1A\right)$. Di fase 2 $C_s$ menahan $C_s\frac{y[n]}A$ yang tidak ikut berpindah. ¦ **Step 1: the charges.** The virtual ground lies at $-\frac yA$. $C_i$ stores $C_iy\left(1+\frac1A\right)$. In phase 2 $C_s$ keeps back $C_s\frac{y[n]}A$, which does not move.
. **Langkah 2: kekekalan muatan.** $C_i\left(1+\frac1A\right)(y[n]-y[n-1]) = C_sx[n-1]-C_s\frac{y[n]}A$. Kumpulkan $y[n]$ di satu ruas. $\blacksquare$ ¦ **Step 2: conservation of charge.** $C_i\left(1+\frac1A\right)(y[n]-y[n-1]) = C_sx[n-1]-C_s\frac{y[n]}A$. Collect $y[n]$ on one side. $\blacksquare$
. **Langkah 3: DC.** Kalau $y[n]=y[n-1]$, $y\cdot\frac{C_s}{C_iA} = \frac{C_s}{C_i}x$. Penguatannya tepat $A$, bukan tak hingga. ¦ **Step 3: DC.** If $y[n]=y[n-1]$, $y\cdot\frac{C_s}{C_iA} = \frac{C_s}{C_i}x$. The gain is exactly $A$, not infinite.
}
{ **Energi yang hilang.** Buktikan bahwa mengisi $C$ dari 0 ke $V$ lewat sebuah saklar membuang $\frac12CV^2$, berapa pun hambatan saklarnya. Berapa yang terbuang kalau tegangannya dinaikkan dalam $n$ langkah yang sama besar? ¦ **The lost energy.** Prove that charging $C$ from 0 to $V$ through a switch loses $\frac12CV^2$, whatever the resistance of the switch. How much is lost if the voltage is raised in $n$ equal steps?
. **Langkah 1: satu langkah.** Sumbernya memberi $QV = CV^2$, dan kapasitornya menyimpan $\frac12CV^2$. Sisanya menjadi panas. $R$ hanya menentukan seberapa cepat. ¦ **Step 1: one step.** The source gives $QV = CV^2$, and the capacitor stores $\frac12CV^2$. The rest becomes heat. $R$ only sets how fast.
. **Langkah 2: $n$ langkah.** Setiap langkah membuang $\frac12C\left(\frac Vn\right)^2$, sehingga totalnya $\frac{CV^2}{2n}$. $\blacksquare$ Ini dasar dari pengisian adiabatik. ¦ **Step 2: $n$ steps.** Each step loses $\frac12C\left(\frac Vn\right)^2$, so the total is $\frac{CV^2}{2n}$. $\blacksquare$ This is the basis of adiabatic charging.
}
? Sebuah kapasitor 0.5 pF disaklar pada $f_s = 2$ MHz. Berapa resistor setaranya? ¦ A capacitor of 0.5 pF is switched at $f_s = 2$ MHz. What is the equivalent resistor?
+ 1 MΩ
- 4 MΩ
- 250 kΩ
- 10 MΩ
^ $\frac1{f_sC}$.
? Clock sebuah filter kapasitor tersaklar dipercepat dua kali. Apa yang terjadi pada frekuensi potongnya? ¦ The clock of a switched-capacitor filter is made twice as fast. What happens to its corner frequency?
+ Menjadi dua kali ¦ It doubles
- Menjadi setengah ¦ It halves
- Tetap ¦ It stays the same
- Menjadi empat kali ¦ It becomes four times as large
^ $\frac{f_s}{2\pi}\cdot\frac{C_1}{C_2}$.
? Sebuah saklar diganti dengan saklar yang hambatannya 10 kali lebih kecil. Apa yang terjadi pada derau sampelnya? ¦ A switch is replaced by one with 10 times less resistance. What happens to the noise of the sample?
+ Tetap ¦ It stays the same
- 10 kali lebih kecil ¦ It becomes 10 times smaller
- 10 kali lebih besar ¦ It becomes 10 times larger
- $\sqrt{10}$ kali lebih kecil ¦ It becomes $\sqrt{10}$ times smaller
^ Derau per hertznya lebih kecil, tetapi pitanya lebih lebar. ¦ The noise per hertz is smaller, but the band is wider.
? Sebuah pengubah yang dibatasi oleh $\frac{kT}C$ ditingkatkan dari 12 ke 14 bit. Berapa kali kapasitornya harus lebih besar? ¦ A converter limited by $\frac{kT}C$ is improved from 12 to 14 bits. How many times larger must its capacitor be?
+ 16 kali ¦ 16 times
- 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
^ Empat kali untuk setiap bit: $4^2$. ¦ Four times for each bit: $4^2$.
? Mengapa saklar di sisi ground dibuka lebih dahulu? ¦ Why is the switch on the ground side opened first?
+ Supaya muatan yang masuk tidak bergantung pada sinyalnya ¦ So that the injected charge does not depend on the signal
- Supaya rangkaiannya lebih cepat mapan ¦ So that the circuit settles faster
- Supaya deraunya lebih kecil ¦ So that the noise is smaller
- Supaya hambatannya lebih kecil ¦ So that the resistance is smaller
^ Saklar itu selalu berada di 0 V. ¦ That switch is always at 0 V.
? Sebuah integrator memakai op-amp dengan penguatan 1000. Berapa penguatan DC integrator itu? ¦ An integrator uses an op-amp with a gain of 1000. What is the DC gain of the integrator?
+ 1000
- Tak hingga ¦ Infinite
- $1000\cdot\frac{C_s}{C_i}$
- 500
^ Penguatan yang terbatas membuat integratornya bocor. ¦ The finite gain makes the integrator leaky.
`),
];
