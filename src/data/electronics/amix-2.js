// Analogue and mixed-signal IC design 5–7: noise in CMOS, mismatch, switched capacitors. Notation: ../notation.js.
// Example technology: C_ox = 10 fF/µm², A_VT = 3.5 mV·µm, flicker constant K = 10⁻²⁴ V²·F, kT = 4.14·10⁻²¹ J.
import { lesson } from '../notation.js';

export const MS_PRECISION = [
lesson('ms-derau', 'ms-teliti', 'Derau di CMOS ¦ Noise in CMOS', 'Yang putih dibayar dengan arus, yang merah dibayar dengan luas, dan ada dua trik untuk menghindar dari yang merah. ¦ White noise is paid for in current, flicker noise in area, and there are two tricks to dodge the latter.', String.raw`
. Tiap transistor MOS punya dua sumber derau. **Termal:** arus kanal dengan rapat $4kT\gamma g_m$, $\gamma\approx\frac23$ (mendekati 1 di kanal pendek). **Kedip** (1/f): elektron tertangkap dan terlepas di batas oksida, dengan rapat tegangan gerbang $\frac{K}{WLC_{ox}f}$. ¦ Every MOS transistor has two noise sources. **Thermal:** a channel current of density $4kT\gamma g_m$, $\gamma\approx\frac23$ (closer to 1 in short channels). **Flicker** (1/f): electrons caught and released at the oxide interface, with a gate voltage density of $\frac{K}{WLC_{ox}f}$.
# Pasangan dan bebannya ¦ The pair and its load
{! Pasangan diferensial ($g_{m1}$) dengan beban cermin ($g_{m3}$) punya derau termal di masukan sebesar ¦ A differential pair ($g_{m1}$) with a mirror load ($g_{m3}$) has an input-referred thermal noise of
= S_v = \frac{8kT\gamma}{g_{m1}}\left(1+\frac{g_{m3}}{g_{m1}}\right)
. **Asumsi:** keempat sumber deraunya bebas, dan sinyal kecil. Ekornya diabaikan. ¦ **Assumption:** the four noise sources are independent, and signals small. The tail is neglected.
. Tiap transistor menaruh $4kT\gamma g_m$ di arus keluaran hubung singkat, dan daya derau bebas dijumlahkan: $2\cdot4kT\gamma(g_{m1}+g_{m3})$. Sinyalnya $g_{m1}v$, jadi bagi dengan $g_{m1}^2$. $\blacksquare$ ¦ Each transistor puts $4kT\gamma g_m$ into the short-circuit output current, and independent noise powers add: $2\cdot4kT\gamma(g_{m1}+g_{m3})$. The signal is $g_{m1}v$, so divide by $g_{m1}^2$. $\blacksquare$
. **Batas berlakunya:** derau ekor hilang hanya selama pasangannya seimbang. Begitu masukannya miring, ia ikut keluar. ¦ **Where it stops:** tail noise cancels only while the pair is balanced. Once the input tilts, it comes out too.
}
. Pelajarannya: pasangan masukan di $\frac{g_m}I$ **besar**, bebannya di $\frac{g_m}I$ **kecil**. Arus yang sama, peran yang berlawanan. ¦ The lesson: the input pair at a **large** $\frac{g_m}I$, its load at a **small** one. The same current, opposite roles.
{= $g_{m1} = 1$ mS, $g_{m3} = 0.4$ mS, $\gamma = \frac23$. Derau masukannya? ¦ $g_{m1} = 1$ mS, $g_{m3} = 0.4$ mS, $\gamma = \frac23$. The input noise?
. $S_v = \frac{8\cdot4.14\cdot10^{-21}\cdot0.667}{10^{-3}}\cdot1.4 = 3.09\cdot10^{-17}$ V²/Hz, atau 5.56 nV/$\sqrt{\text{Hz}}$. Satu transistor sendirian: 3.32. ¦ $S_v = \frac{8\cdot4.14\cdot10^{-21}\cdot0.667}{10^{-3}}\cdot1.4 = 3.09\cdot10^{-17}$ V²/Hz, or 5.56 nV/$\sqrt{\text{Hz}}$. A single transistor alone: 3.32.
}
{! Di op-amp satu tahap dengan faktor umpan balik $\beta$, derau termal total di keluarannya $\frac{2\gamma}\beta\left(1+\frac{g_{m3}}{g_{m1}}\right)\frac{kT}C$. $g_m$-nya hilang. ¦ In a single-stage op-amp with feedback factor $\beta$ the total thermal noise at the output is $\frac{2\gamma}\beta\left(1+\frac{g_{m3}}{g_{m1}}\right)\frac{kT}C$. The $g_m$ drops out.
. **Asumsi:** satu pole, dari beban $C$ termasuk jaringan umpan baliknya. ¦ **Assumption:** a single pole, from the load $C$ including the feedback network.
. Penguatan loop tertutupnya $\frac1\beta$ dengan pole $\frac{\beta g_m}C$. Lebar pita derau satu pole adalah seperempat pole-nya dalam rad/s: $\frac{\beta g_m}{4C}$. Kalikan: $\frac{S_v}{\beta^2}\cdot\frac{\beta g_m}{4C}$ dengan $S_v$ tadi. $\blacksquare$ ¦ The closed-loop gain is $\frac1\beta$ with a pole at $\frac{\beta g_m}C$. The noise bandwidth of one pole is a quarter of the pole in rad/s: $\frac{\beta g_m}{4C}$. Multiply: $\frac{S_v}{\beta^2}\cdot\frac{\beta g_m}{4C}$ with the $S_v$ above. $\blacksquare$
. $g_m$ yang lebih besar mengecilkan deraunya per hertz tapi membuka lebih banyak hertz. Hanya $C$ yang menolong. ¦ A larger $g_m$ lowers the noise per hertz but opens more hertz. Only $C$ helps.
. **Batas berlakunya:** kalau lebar pitanya dibatasi filter di belakangnya, $g_m$ kembali penting. ¦ **Where it stops:** if a later filter limits the bandwidth, $g_m$ matters again.
}
{= $C = 1$ pF, $\beta = 0.5$, dan transistor di atas. Derau rms-nya? ¦ $C = 1$ pF, $\beta = 0.5$ and the transistors above. The rms noise?
. $\sqrt{\frac{kT}C} = 64.4$ µV, dikali $\sqrt{\frac{2\cdot0.667\cdot1.4}{0.5}} = 1.93$: 124 µV. ¦ $\sqrt{\frac{kT}C} = 64.4$ µV, times $\sqrt{\frac{2\cdot0.667\cdot1.4}{0.5}} = 1.93$: 124 µV.
}
# Sudut 1/f ¦ The 1/f corner
{! Frekuensi tempat derau kedip menyamai yang termal adalah $f_c = \frac{\pi K}{3kT\gamma}f_T$. Lebar transistor nggak ikut menentukan. ¦ The frequency where flicker noise equals thermal noise is $f_c = \frac{\pi K}{3kT\gamma}f_T$. The width has no say.
. **Asumsi:** $f_T = \frac{g_m}{2\pi C_{gs}}$ dengan $C_{gs} = \frac23WLC_{ox}$. ¦ **Assumption:** $f_T = \frac{g_m}{2\pi C_{gs}}$ with $C_{gs} = \frac23WLC_{ox}$.
. Samakan $\frac K{WLC_{ox}f_c} = \frac{4kT\gamma}{g_m}$, jadi $f_c = \frac{K}{4kT\gamma}\cdot\frac{g_m}{WLC_{ox}}$, dan $\frac{g_m}{WLC_{ox}} = \frac{4\pi}3f_T$. $\blacksquare$ ¦ Equate $\frac K{WLC_{ox}f_c} = \frac{4kT\gamma}{g_m}$, so $f_c = \frac{K}{4kT\gamma}\cdot\frac{g_m}{WLC_{ox}}$, and $\frac{g_m}{WLC_{ox}} = \frac{4\pi}3f_T$. $\blacksquare$
. **Batas berlakunya:** transistor kecil hanya punya beberapa perangkap, dan deraunya bukan 1/f mulus tapi loncatan acak dua tingkat. ¦ **Where it stops:** a small transistor has only a few traps, and its noise is not a smooth 1/f but random jumps between two levels.
}
. Transistor yang makin cepat punya sudut yang makin tinggi: 0.9 MHz untuk $20\times0.5$ µm dengan 1 mS. Di teknologi modern sudutnya bisa puluhan MHz. ¦ Faster transistors have higher corners: 0.9 MHz for $20\times0.5$ µm at 1 mS. In modern technology it can be tens of MHz.
& ms-noda Rapat derau masukan satu transistor 1 mS terhadap frekuensi. Geser luas gerbangnya. ¦ Input noise density of one 1 mS transistor against frequency. Move its gate area.
. **Chopping:** balik tanda sinyal dengan gelombang persegi sebelum penguat, dan balik lagi sesudahnya. Sinyalnya pulang ke tempat asal, derau 1/f dan offset-nya terlempar ke frekuensi pembalik dan disaring. **Sampel ganda:** ukur derau sekali tanpa sinyal, lalu kurangi. ¦ **Chopping:** flip the signal's sign with a square wave before the amplifier, and flip it back after. The signal comes home, while the 1/f noise and offset are thrown up to the chopping frequency and filtered away. **Correlated double sampling:** measure the noise once without the signal, then subtract.
# Tantangan ¦ Challenges
{ Buktikan sampel ganda dengan jeda $T$ mengalikan amplitudo derau di frekuensi $f$ dengan $2|\sin\pi fT|$. Apa yang terjadi dengan offset, dengan 1/f, dan dengan derau putih? ¦ Prove that double sampling with a gap $T$ multiplies noise amplitude at frequency $f$ by $2|\sin\pi fT|$. What happens to offset, to 1/f, and to white noise?
. $n(t)-n(t-T)$ punya respons $1-e^{-j2\pi fT}$, besarnya $2|\sin\pi fT|$. $\blacksquare$ Offset: nol. 1/f: rapat dayanya dikali $\approx4\pi^2f^2T^2$, jadi hilang di frekuensi rendah. Derau putih: rata-rata $4\sin^2 = 2$, jadi dayanya **dua kali**. ¦ $n(t)-n(t-T)$ has the response $1-e^{-j2\pi fT}$, of magnitude $2|\sin\pi fT|$. $\blacksquare$ Offset: zero. 1/f: its power density is multiplied by $\approx4\pi^2f^2T^2$, so it vanishes at low frequencies. White noise: $4\sin^2$ averages to 2, so its power **doubles**.
}
{ Derau 1/f berapat 3.16 µV/$\sqrt{\text{Hz}}$ di 1 Hz. Tunjukkan tiap dekade menyumbang sama besar. Berapa rms-nya dari sekali setahun sampai 1 Hz? ¦ A 1/f noise has 3.16 µV/$\sqrt{\text{Hz}}$ at 1 Hz. Show that every decade contributes equally. What is its rms from once a year to 1 Hz?
. $\int_{f_1}^{f_2}\frac{a}f\,df = a\ln\frac{f_2}{f_1}$: hanya perbandingannya yang berarti. Per dekade $3.16\sqrt{\ln10} = 4.80$ µV. $\blacksquare$ Setahun $3.156\cdot10^7$ s: $3.16\sqrt{17.3} = 13.1$ µV. Integralnya divergen, tapi begitu lambat sampai umur alam semesta pun belum terasa. ¦ $\int_{f_1}^{f_2}\frac{a}f\,df = a\ln\frac{f_2}{f_1}$: only the ratio matters. Per decade $3.16\sqrt{\ln10} = 4.80$ µV. $\blacksquare$ A year is $3.156\cdot10^7$ s: $3.16\sqrt{17.3} = 13.1$ µV. The integral diverges, but so slowly that the age of the universe would hardly show.
}
{ (Tahap kedua) Tahap pertama berpenguatan $A_1$, dan rapat derau masukan tahap kedua $S_2$. Buktikan sumbangannya $\frac{S_2}{A_1^2}$. Kenapa itu nggak lagi benar di atas pole tahap pertama? ¦ (The second stage) The first stage has gain $A_1$ and the second stage an input noise density of $S_2$. Prove that it contributes $\frac{S_2}{A_1^2}$. Why is that no longer true above the pole of the first stage?
. Sumber $v_2$ di masukan tahap kedua memberi keluaran yang sama dengan $\frac{v_2}{A_1}$ di masukan pertama, dan rapat daya ikut kuadratnya. $\blacksquare$ Di atas pole-nya $A_1(f)$ turun, jadi sumbangannya **naik** sebesar $f^2$. Di op-amp cepat derau tahap kedua muncul di ujung atas pita. ¦ A source $v_2$ at the second stage's input gives the same output as $\frac{v_2}{A_1}$ at the first, and power densities go as the square. $\blacksquare$ Above its pole $A_1(f)$ falls, so the contribution **rises** as $f^2$. In fast op-amps second-stage noise shows up at the top of the band.
}
? Untuk derau kecil, beban cermin sebaiknya di $\frac{g_m}I$... ¦ For low noise the mirror load should sit at a $\frac{g_m}I$ that is...
+ Kecil ¦ Small
- Besar ¦ Large
- Sama dengan pasangannya ¦ Equal to the pair's
- Nggak berpengaruh ¦ Irrelevant
^ Faktornya $1+\frac{g_{m3}}{g_{m1}}$. ¦ The factor is $1+\frac{g_{m3}}{g_{m1}}$.
? Arus op-amp digandakan, $C$ tetap. Derau total loop tertutupnya? ¦ An op-amp's current doubles at the same $C$. The total closed-loop noise?
+ Tetap ¦ Unchanged
- Separuh ¦ Halves
- Dua kali ¦ Doubles
- Turun $\sqrt2$ ¦ Falls by $\sqrt2$
^ Per hertz turun, jumlah hertz naik. ¦ Less per hertz, but more hertz.
? Cara menurunkan derau 1/f sebuah transistor? ¦ How do you lower a transistor's 1/f noise?
+ Perbesar luas gerbang ¦ Enlarge the gate area
- Perpendek kanal ¦ Shorten the channel
- Naikkan arusnya ¦ Raise the current
- Perkecil $C_{ox}$ ¦ Reduce $C_{ox}$
^ $\frac{K}{WLC_{ox}f}$.
? Derau putih setelah sampel ganda? ¦ White noise after correlated double sampling?
+ Dayanya dua kali ¦ Its power doubles
- Hilang ¦ It vanishes
- Tetap ¦ It is unchanged
- Dayanya separuh ¦ Its power halves
^ Dua sampel bebas dijumlahkan. ¦ Two independent samples are added.
? Offset 3 mV di-chop di 100 kHz. Offset itu jadi apa? ¦ A 3 mV offset is chopped at 100 kHz. What becomes of it?
+ Riak di 100 kHz ¦ Ripple at 100 kHz
- Hilang tanpa sisa ¦ It is gone without trace
- Riak di 200 kHz ¦ Ripple at 200 kHz
- Derau putih ¦ White noise
^ Karena itu perlu filter sesudahnya. ¦ Hence the filter afterwards.
? $C$ dari 1 pF ke 4 pF. $\sqrt{\frac{kT}C}$?
+ 32 µV
- 16 µV
- 64 µV
- 129 µV
^ Separuh dari 64 µV. ¦ Half of 64 µV.
`),

lesson('ms-cocok', 'ms-teliti', 'Ketidakcocokan dan hukum Pelgrom ¦ Mismatch and Pelgrom\'s law', 'Dua transistor kembar nggak pernah sama. Berapa bedanya ditentukan luasnya, dan luas berarti daya. ¦ Twin transistors are never equal. How far apart they are is set by their area, and area means power.', String.raw`
. Analog di chip hidup dari **perbandingan**: nilai mutlak meleset 20%, tapi dua komponen bersebelahan bisa cocok sampai 0.1%. Pertanyaannya, seberapa cocok? ¦ Analogue circuits on chips live on **ratios**: absolute values are off by 20%, but two neighbours can match to 0.1%. The question is how well.
# Luas mengalahkan nasib ¦ Area beats chance
{! (Pelgrom) Simpangan baku selisih ambang dua transistor yang sama adalah $\sigma(\Delta V_T) = \frac{A_{VT}}{\sqrt{WL}}$. ¦ (Pelgrom) The standard deviation of the threshold difference of two equal transistors is $\sigma(\Delta V_T) = \frac{A_{VT}}{\sqrt{WL}}$.
. **Asumsi:** penyebabnya banyak, kecil, dan saling bebas di tempat berbeda, dengan jangkauan jauh di bawah $W$ dan $L$. ¦ **Assumption:** the causes are many, small and independent at different places, with a reach far below $W$ and $L$.
. Potong gerbangnya jadi $N = \frac{WL}{a}$ petak seluas $a$. $V_T$ transistornya rata-rata $V_T$ petaknya, jadi variansinya $\frac{s^2}N = \frac{s^2a}{WL}$. Selisih dua transistor bebas punya variansi dua kali: $A_{VT}^2 = 2s^2a$. $\blacksquare$ ¦ Cut the gate into $N = \frac{WL}{a}$ patches of area $a$. The transistor's $V_T$ is the average over its patches, so its variance is $\frac{s^2}N = \frac{s^2a}{WL}$. The difference of two independent transistors has twice the variance: $A_{VT}^2 = 2s^2a$. $\blacksquare$
. Di gerbang lama petaknya diisi sekian atom dopan yang jumlahnya acak: [hitungan Poisson](#/electronics/lessons/ic-inverter). ¦ In older gates the patches hold a random number of dopant atoms: [Poisson counting](#/electronics/lessons/ic-inverter).
. **Batas berlakunya:** gradien sepanjang wafer bukan acak lokal, dan nggak berkurang dengan luas. Itu urusan [tata letak](#/electronics/lessons/ms-letak). ¦ **Where it stops:** gradients across the wafer are not local chance and do not shrink with area. They are the business of [layout](#/electronics/lessons/ms-letak).
}
{= $A_{VT} = 3.5$ mV·µm. Offset pasangan $20\times0.5$ µm? Luas untuk $\sigma = 0.1$ mV? ¦ $A_{VT} = 3.5$ mV·µm. The offset of a $20\times0.5$ µm pair? The area for $\sigma = 0.1$ mV?
. $\frac{3.5}{\sqrt{10}} = 1.11$ mV, jadi tiga sigmanya 3.3 mV. Untuk 0.1 mV: $35^2 = 1225$ µm² per transistor. Sepuluh kali lebih teliti berarti seratus kali lebih luas. ¦ $\frac{3.5}{\sqrt{10}} = 1.11$ mV, so three sigma is 3.3 mV. For 0.1 mV: $35^2 = 1225$ µm² per transistor. Ten times better means a hundred times the area.
}
{= Cermin arus dengan $WL = 4$ µm². Galat arusnya di $\frac{g_m}I = 15$ dan 5 /V? ¦ A current mirror with $WL = 4$ µm². Its current error at $\frac{g_m}I = 15$ and 5 /V?
. $\sigma(\Delta V_T) = 1.75$ mV. $\frac{\sigma_I}I = \frac{g_m}I\sigma(\Delta V_T)$: 2.6% dan 0.88%. Cermin mau $\frac{g_m}I$ **kecil**, pasangan masukan mau **besar**: kebalikan yang sama seperti di [derau](#/electronics/lessons/ms-derau). ¦ $\sigma(\Delta V_T) = 1.75$ mV. $\frac{\sigma_I}I = \frac{g_m}I\sigma(\Delta V_T)$: 2.6% and 0.88%. Mirrors want a **small** $\frac{g_m}I$, input pairs a **large** one: the same reversal as with [noise](#/electronics/lessons/ms-derau).
}
& ms-luas Offset pasangan terhadap luas gerbang, dengan garis $\frac{kT}C$ sebagai pembanding. Geser $A_{VT}$. ¦ Offset of a pair against gate area, with the $\frac{kT}C$ line for comparison. Move $A_{VT}$.
# Ongkos ketelitian ¦ The price of accuracy
{! Untuk ketelitian $D = \frac V\sigma$, energi mengisi gerbangnya sekali paling sedikit $E = C_{ox}A_{VT}^2D^2$. Untuk rangkaian yang dibatasi derau termal: $E = kT\,D^2$. ¦ For an accuracy $D = \frac V\sigma$ the energy to charge the gate once is at least $E = C_{ox}A_{VT}^2D^2$. For a circuit limited by thermal noise: $E = kT\,D^2$.
. **Asumsi:** gerbang diayun selebar $V$, dan offset-nya nggak dikoreksi. ¦ **Assumption:** the gate swings over $V$, and the offset is not corrected.
. $WL = \frac{A_{VT}^2}{\sigma^2}$, jadi $C = \frac{C_{ox}A_{VT}^2}{\sigma^2}$ dan $CV^2 = C_{ox}A_{VT}^2D^2$. Untuk derau $\sigma^2 = \frac{kT}C$, jadi $CV^2 = kTD^2$. $\blacksquare$ ¦ $WL = \frac{A_{VT}^2}{\sigma^2}$, so $C = \frac{C_{ox}A_{VT}^2}{\sigma^2}$ and $CV^2 = C_{ox}A_{VT}^2D^2$. For noise $\sigma^2 = \frac{kT}C$, so $CV^2 = kTD^2$. $\blacksquare$
. **Batas berlakunya:** offset itu tetap, derau tidak. Kalibrasi bisa menghapus baris pertama, bukan yang kedua. ¦ **Where it stops:** an offset stands still, noise does not. Calibration can erase the first line, never the second.
}
. Dengan $C_{ox} = 10$ fF/µm² perbandingannya $\frac{C_{ox}A_{VT}^2}{kT} = 30$. Ketidakcocokan 30 kali lebih mahal dari derau: itulah kenapa hampir semua ADC modern **mengkalibrasi diri**. ¦ With $C_{ox} = 10$ fF/µm² the ratio is $\frac{C_{ox}A_{VT}^2}{kT} = 30$. Mismatch costs 30 times more than noise: which is why nearly all modern ADCs **calibrate themselves**.
# Tantangan ¦ Challenges
{ (Hasil flash) ADC flash 6 bit, rentang 1 V, punya 63 pembanding. Semua offset harus di bawah $\frac12$ LSB dengan peluang 99%. $\sigma$ dan luas gerbangnya? ¦ (Flash yield) A 6-bit flash ADC with a 1 V range has 63 comparators. All offsets must be below $\frac12$ LSB with 99% probability. The $\sigma$ and the gate area?
. Per pembanding $0.99^{1/63} = 0.99984$, artinya 3.78 sigma. $\frac12$ LSB $= 7.81$ mV: $\sigma = 2.07$ mV, $WL = \left(\frac{3.5}{2.07}\right)^2 = 2.86$ µm². ¦ Per comparator $0.99^{1/63} = 0.99984$, meaning 3.78 sigma. $\frac12$ LSB $= 7.81$ mV: $\sigma = 2.07$ mV, $WL = \left(\frac{3.5}{2.07}\right)^2 = 2.86$ µm².
. Satu bit lagi: separuh $\sigma$, empat kali luas, dua kali jumlahnya. **Delapan kali** kapasitansi masukan per bit. $\blacksquare$ ¦ One more bit: half the $\sigma$, four times the area, twice as many. **Eight times** the input capacitance per bit. $\blacksquare$
}
{ (Trim) Offset pasangan $20\times0.5$ µm dikoreksi DAC kecil yang mencakup $\pm3\sigma$. Berapa bit supaya sisanya di bawah 0.1 mV? Bandingkan luasnya dengan cara Pelgrom. ¦ (Trimming) The offset of a $20\times0.5$ µm pair is corrected by a small DAC covering $\pm3\sigma$. How many bits leave less than 0.1 mV? Compare the area with Pelgrom's way.
. Rentang 6.64 mV, langkah paling besar 0.2 mV: 33.2 langkah, jadi 6 bit. Pelgrom butuh sisa $3\sigma = 0.1$ mV: $\left(\frac{3.5}{0.0333}\right)^2 = 11\,000$ µm² per transistor, 1100 kali lebih luas. $\blacksquare$ Tapi trim sekali di pabrik nggak mengikuti suhu. ¦ A range of 6.64 mV with steps of at most 0.2 mV: 33.2 steps, so 6 bits. Pelgrom needs $3\sigma = 0.1$ mV: $\left(\frac{3.5}{0.0333}\right)^2 = 11\,000$ µm² per transistor, 1100 times the area. $\blacksquare$ But trimming once in the factory does not follow temperature.
}
{ Beban cermin menambah offset. Buktikan $\sigma_{os}^2 = \sigma_1^2+\left(\frac{g_{m3}}{g_{m1}}\right)^2\sigma_3^2$. Kalau luas total $S = (WL)_1+(WL)_3$ tetap, bagaimana membaginya? ¦ The mirror load adds offset. Prove that $\sigma_{os}^2 = \sigma_1^2+\left(\frac{g_{m3}}{g_{m1}}\right)^2\sigma_3^2$. If the total area $S = (WL)_1+(WL)_3$ is fixed, how do you split it?
. Selisih $\Delta V_{T3}$ memberi arus $g_{m3}\Delta V_{T3}$, setara $\frac{g_{m3}}{g_{m1}}\Delta V_{T3}$ di masukan. Bebas, jadi variansinya dijumlahkan. ¦ A difference $\Delta V_{T3}$ gives a current $g_{m3}\Delta V_{T3}$, worth $\frac{g_{m3}}{g_{m1}}\Delta V_{T3}$ at the input. Independent, so the variances add.
. Dengan $\rho = \frac{g_{m3}}{g_{m1}}$ dan $A_{VT}$ sama: minimalkan $\frac1{S_1}+\frac{\rho^2}{S_3}$. Cauchy-Schwarz: $\left(\frac1{S_1}+\frac{\rho^2}{S_3}\right)(S_1+S_3)\ge(1+\rho)^2$, sama kalau $\frac{S_3}{S_1} = \rho$. Jadi $\sigma_{os} = \frac{A_{VT}(1+\rho)}{\sqrt S}$. $\blacksquare$ ¦ With $\rho = \frac{g_{m3}}{g_{m1}}$ and equal $A_{VT}$: minimise $\frac1{S_1}+\frac{\rho^2}{S_3}$. Cauchy-Schwarz: $\left(\frac1{S_1}+\frac{\rho^2}{S_3}\right)(S_1+S_3)\ge(1+\rho)^2$, equal when $\frac{S_3}{S_1} = \rho$. So $\sigma_{os} = \frac{A_{VT}(1+\rho)}{\sqrt S}$. $\blacksquare$
}
? $W$ dan $L$ keduanya digandakan. $\sigma(\Delta V_T)$? ¦ $W$ and $L$ are both doubled. $\sigma(\Delta V_T)$?
+ Separuh ¦ Halves
- Seperempat ¦ Drops to a quarter
- Turun $\sqrt2$ ¦ Falls by $\sqrt2$
- Tetap ¦ Unchanged
^ Luasnya empat kali. ¦ Four times the area.
? Cermin arus yang teliti pada luas tetap memilih... ¦ An accurate mirror of fixed area chooses...
+ $V_{ov}$ besar ¦ A large $V_{ov}$
- Inversi lemah ¦ Weak inversion
- $L$ sependek mungkin ¦ The shortest $L$
- $\frac{g_m}I$ besar ¦ A large $\frac{g_m}I$
^ $\frac{\sigma_I}I = \frac{g_m}I\sigma$.
? Kalibrasi nggak bisa menghapus... ¦ Calibration cannot erase...
+ Derau termal ¦ Thermal noise
- Offset ¦ Offset
- Galat penguatan ¦ Gain error
- Ketidakcocokan kapasitor ¦ Capacitor mismatch
^ Ia berubah tiap saat. ¦ It changes all the time.
? $A_{VT} = 2$ mV·µm, $WL = 16$ µm². $\sigma$?
+ 0.5 mV
- 0.125 mV
- 2 mV
- 8 mV
^ $\frac2{\sqrt{16}}$.
? Flash 6 bit jadi 8 bit pada $V$ yang sama. Kapasitansi masukannya? ¦ A 6-bit flash becomes 8-bit at the same $V$. Its input capacitance?
+ 64 kali ¦ 64 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- 8 kali ¦ 8 times
^ Delapan kali per bit. ¦ Eight times per bit.
? $g_{m3} = 0.25g_{m1}$. Pembagian luas terbaik, beban dibanding pasangan? ¦ $g_{m3} = 0.25g_{m1}$. The best split of area, load to pair?
+ 1 : 4
- 1 : 16
- 1 : 2
- 1 : 1
^ $\frac{S_3}{S_1} = \frac{g_{m3}}{g_{m1}}$.
`),

lesson('ms-kapasitor', 'ms-teliti', 'Kapasitor tersaklar ¦ Switched capacitors', 'Kapasitor yang dibolak-balik berperilaku seperti resistor, tapi ketelitiannya ketelitian perbandingan dan jam kristal. ¦ A capacitor flipped back and forth acts as a resistor, but with the accuracy of a ratio and a crystal clock.', String.raw`
. Resistor dan kapasitor di chip meleset 20% masing-masing, jadi konstanta waktu $RC$ bisa meleset 40%. Filter audio nggak bisa hidup dengan itu. Jawabannya: ganti resistornya dengan kapasitor dan dua saklar. ¦ Resistors and capacitors on a chip are each off by 20%, so an $RC$ time constant can be off by 40%. An audio filter cannot live with that. The answer: replace the resistor with a capacitor and two switches.
# Resistor dari muatan ¦ A resistor made of charge
{! Kapasitor $C_1$ yang disambungkan bergantian ke $V_1$ dan $V_2$ dengan frekuensi $f_s$ mengalirkan arus rata-rata seperti resistor $R = \frac1{f_sC_1}$. ¦ A capacitor $C_1$ connected in turn to $V_1$ and $V_2$ at a rate $f_s$ carries the average current of a resistor $R = \frac1{f_sC_1}$.
. **Asumsi:** ia terisi penuh di tiap fase, dan $V_1$, $V_2$ berubah jauh lebih lambat dari $f_s$. ¦ **Assumption:** it settles fully in each phase, and $V_1$, $V_2$ change far more slowly than $f_s$.
. Tiap siklus ia mengambil $C_1V_1$ dan melepas sampai tersisa $C_1V_2$, jadi memindahkan $C_1(V_1-V_2)$. Kalikan $f_s$. $\blacksquare$ ¦ Each cycle it takes on $C_1V_1$ and lets go until $C_1V_2$ is left, so it moves $C_1(V_1-V_2)$. Multiply by $f_s$. $\blacksquare$
. **Batas berlakunya:** di atas kira-kira $\frac{f_s}{10}$ ia bukan resistor lagi tapi rangkaian waktu diskret, dan harus dihitung dengan [transformasi z](#/signals/lessons/transformasi-z). ¦ **Where it stops:** above some $\frac{f_s}{10}$ it is no longer a resistor but a discrete-time circuit, to be worked out with the [z-transform](#/signals/lessons/transformasi-z).
}
{= Filter pelolos rendah 1 kHz dengan $f_s = 1$ MHz dan $C_1 = 0.1$ pF. $R$ setara dan $C_2$? ¦ A 1 kHz low-pass filter with $f_s = 1$ MHz and $C_1 = 0.1$ pF. The equivalent $R$, and $C_2$?
. $R = 10$ MΩ: sebagai resistor sungguhan itu seluas chip. $C_2 = \frac{1}{2\pi\cdot10^3\cdot10^7} = 15.9$ pF. Frekuensinya $\frac{f_s}{2\pi}\cdot\frac{C_1}{C_2}$: hanya **perbandingan** dan jam. ¦ $R = 10$ MΩ: a real resistor of that size would fill the chip. $C_2 = \frac{1}{2\pi\cdot10^3\cdot10^7} = 15.9$ pF. The frequency is $\frac{f_s}{2\pi}\cdot\frac{C_1}{C_2}$: only a **ratio** and a clock.
}
# Harga satu sampel ¦ The price of one sample
{! Sampel yang ditahan $C$ punya derau $\overline{v^2} = \frac{kT}C$, berapa pun hambatan saklarnya. ¦ A sample held on $C$ carries noise $\overline{v^2} = \frac{kT}C$, whatever the resistance of the switch.
. **Asumsi:** setimbang termal, saklar dibuka jauh lebih cepat dari konstanta waktunya. ¦ **Assumption:** thermal equilibrium, and the switch opens much faster than the time constant.
. Resistor memberi $4kTR$ per hertz lewat satu pole $\frac1{RC}$, yang lebar pita deraunya $\frac1{4RC}$. Hasil kalinya $\frac{kT}C$, $R$-nya hilang. Dari sisi lain: ekuipartisi memberi $\frac12C\overline{v^2} = \frac12kT$. $\blacksquare$ ¦ The resistor gives $4kTR$ per hertz through one pole at $\frac1{RC}$, whose noise bandwidth is $\frac1{4RC}$. The product is $\frac{kT}C$ and $R$ is gone. From the other side: equipartition gives $\frac12C\overline{v^2} = \frac12kT$. $\blacksquare$
. **Batas berlakunya:** kalau saklarnya dibuka pelan-pelan atau penggeraknya penguat aktif, deraunya bisa lebih kecil atau lebih besar. ¦ **Where it stops:** a switch opened slowly, or an active amplifier as driver, can give less or more.
}
{= Kapasitor terkecil supaya $\frac{kT}C$ sama dengan derau kuantisasi $\frac{\Delta^2}{12}$, rentang 1 V, untuk 12 dan 16 bit? Berapa konstanta waktu supaya mapan ke $\frac12$ LSB? ¦ The smallest capacitor for which $\frac{kT}C$ equals the quantisation noise $\frac{\Delta^2}{12}$, 1 V range, at 12 and 16 bits? How many time constants to settle to $\frac12$ LSB?
. $C = 12kT\cdot4^N$: 0.83 pF dan 213 pF. Satu bit lagi berarti empat kali. ¦ $C = 12kT\cdot4^N$: 0.83 pF and 213 pF. One more bit means four times as much.
. $e^{-t/\tau} = 2^{-(N+1)}$: $(N+1)\ln2 = 9.0$ dan 11.8 konstanta waktu. ¦ $e^{-t/\tau} = 2^{-(N+1)}$: $(N+1)\ln2 = 9.0$ and 11.8 time constants.
}
# Integrator yang kebal ¦ The immune integrator
{! Integrator dengan empat saklar di sekitar $C_s$ dan op-amp ideal memberi $H(z) = \frac{C_s}{C_i}\cdot\frac{z^{-1}}{1-z^{-1}}$, dan kapasitansi parasit di kedua pelat $C_s$ nggak ikut masuk. ¦ An integrator with four switches around $C_s$ and an ideal op-amp gives $H(z) = \frac{C_s}{C_i}\cdot\frac{z^{-1}}{1-z^{-1}}$, and the parasitic capacitance at both plates of $C_s$ does not enter.
. **Asumsi:** ground semu tepat 0 V, dan semua mapan. ¦ **Assumption:** the virtual ground is exactly 0 V, and everything settles.
. Fase 1: $C_s$ diisi $x[n-1]$, satu pelat ke masukan, satunya ke ground. Fase 2: pelat kiri ke ground, pelat kanan ke ground semu, jadi seluruh $C_sx[n-1]$ pindah ke $C_i$: $y[n] = y[n-1]+\frac{C_s}{C_i}x[n-1]$. ¦ Phase 1: $C_s$ is charged to $x[n-1]$, one plate at the input, the other at ground. Phase 2: the left plate goes to ground, the right one to the virtual ground, so all of $C_sx[n-1]$ moves to $C_i$: $y[n] = y[n-1]+\frac{C_s}{C_i}x[n-1]$.
. Parasit di pelat kiri diisi sumber dan dibuang ke ground, nggak pernah ke $C_i$. Parasit di pelat kanan berpindah dari 0 V ke 0 V: muatannya nol. $\blacksquare$ ¦ The left plate's parasitic is charged by the source and dumped to ground, never into $C_i$. The right plate's moves from 0 V to 0 V: no charge at all. $\blacksquare$
. **Batas berlakunya:** dengan penguatan terbatas $A$ ground semunya bergerak, dan integratornya bocor. Lihat tantangan. ¦ **Where it stops:** with a finite gain $A$ the virtual ground moves, and the integrator leaks. See the challenge.
}
& ms-integrator Respons langkah integrator dengan op-amp berpenguatan terbatas. Geser penguatannya. ¦ The step response of the integrator with a finite-gain op-amp. Move the gain.
# Tantangan ¦ Challenges
{ (Saklar menyuntik muatan) NMOS saklar $W = 1$ µm, $L = 0.2$ µm, $C_{ox} = 10$ fF/µm² mati dengan muatan kanal $WLC_{ox}(V-v_i-V_T)$, separuhnya jatuh ke $C = 1$ pF. Berapa galatnya untuk $V-v_i-V_T = 0.5$ V? Kenapa ia bukan sekadar offset, dan bagaimana membuka saklar di sisi ground lebih dulu menolong? ¦ (The switch injects charge) An NMOS switch, $W = 1$ µm, $L = 0.2$ µm, $C_{ox} = 10$ fF/µm², turns off with a channel charge $WLC_{ox}(V-v_i-V_T)$, half of which lands on $C = 1$ pF. What is the error for $V-v_i-V_T = 0.5$ V? Why is it not just an offset, and how does opening the ground-side switch first help?
. $\frac{2\ \text{fF}\cdot0.5}{2\cdot1\ \text{pF}} = 0.5$ mV. Ia bergantung $v_i$, dan $V_T$ juga lewat efek badan: ada galat penguatan dan distorsi. ¦ $\frac{2\ \text{fF}\cdot0.5}{2\cdot1\ \text{pF}} = 0.5$ mV. It depends on $v_i$, and $V_T$ does too through the body effect: a gain error plus distortion.
. Saklar di sisi ground selalu melihat 0 V, jadi muatannya **tetap**. Begitu ia terbuka, pelatnya mengambang dan muatan dari saklar masukan nggak bisa masuk lagi. Yang tersisa offset tetap, yang hilang di rangkaian diferensial. $\blacksquare$ ¦ The ground-side switch always sees 0 V, so its charge is **constant**. Once it is open the plate floats and the input switch's charge can no longer enter. What remains is a fixed offset, which a differential circuit cancels. $\blacksquare$
}
{ (Integrator bocor) Dengan penguatan op-amp $A$, buktikan $y[n]\left(1+\frac{1+C_s/C_i}A\right) = y[n-1]\left(1+\frac1A\right)+\frac{C_s}{C_i}x[n-1]$. Penguatan DC-nya jadi berapa? ¦ (A leaky integrator) With op-amp gain $A$, prove that $y[n]\left(1+\frac{1+C_s/C_i}A\right) = y[n-1]\left(1+\frac1A\right)+\frac{C_s}{C_i}x[n-1]$. What does the DC gain become?
. Ground semunya $-\frac yA$. $C_i$ menyimpan $C_iy\left(1+\frac1A\right)$, dan di fase 2 $C_s$ menahan $C_s\frac{y[n]}A$ yang nggak ikut pindah. Kekekalan muatan: $C_i\left(1+\frac1A\right)(y[n]-y[n-1]) = C_sx[n-1]-C_s\frac{y[n]}A$. $\blacksquare$ ¦ The virtual ground sits at $-\frac yA$. $C_i$ stores $C_iy\left(1+\frac1A\right)$, and in phase 2 $C_s$ keeps back $C_s\frac{y[n]}A$. Conservation of charge: $C_i\left(1+\frac1A\right)(y[n]-y[n-1]) = C_sx[n-1]-C_s\frac{y[n]}A$. $\blacksquare$
. DC: $y\cdot\frac{C_s}{C_iA} = \frac{C_s}{C_i}x$, jadi penguatannya tepat $A$, bukan tak hingga. ¦ DC: $y\cdot\frac{C_s}{C_iA} = \frac{C_s}{C_i}x$, so the gain is exactly $A$ rather than infinite.
}
{ (Energi yang hilang) Buktikan mengisi $C$ dari 0 ke $V$ lewat saklar membakar $\frac12CV^2$, berapa pun hambatannya. Kalau dinaikkan dalam $n$ tangga sama besar? ¦ (The lost energy) Prove that charging $C$ from 0 to $V$ through a switch burns $\frac12CV^2$, whatever its resistance. And in $n$ equal steps?
. Sumbernya memberi $QV = CV^2$, kapasitornya menyimpan $\frac12CV^2$. Sisanya jadi panas, $R$ hanya mengatur waktunya. Dalam $n$ tangga tiap langkah membakar $\frac12C\left(\frac Vn\right)^2$: totalnya $\frac{CV^2}{2n}$. $\blacksquare$ Itu dasar pengisian adiabatik. ¦ The source gives $QV = CV^2$, the capacitor stores $\frac12CV^2$. The rest turns to heat, and $R$ sets only the time. With $n$ steps each burns $\frac12C\left(\frac Vn\right)^2$: $\frac{CV^2}{2n}$ in all. $\blacksquare$ That is the basis of adiabatic charging.
}
? $f_s = 2$ MHz, $C = 0.5$ pF. $R$ setara? ¦ $f_s = 2$ MHz, $C = 0.5$ pF. The equivalent $R$?
+ 1 MΩ
- 4 MΩ
- 250 kΩ
- 10 MΩ
^ $\frac1{f_sC}$.
? Jam filter kapasitor tersaklar dipercepat dua kali. Frekuensi potongnya? ¦ The clock of a switched-capacitor filter runs twice as fast. Its corner frequency?
+ Dua kali ¦ Doubles
- Separuh ¦ Halves
- Tetap ¦ Unchanged
- Empat kali ¦ Quadruples
^ $\frac{f_s}{2\pi}\cdot\frac{C_1}{C_2}$.
? Saklar diganti yang hambatannya 10 kali lebih kecil. Derau $\frac{kT}C$? ¦ The switch is replaced by one of 10 times less resistance. The $\frac{kT}C$ noise?
+ Tetap ¦ Unchanged
- 10 kali lebih kecil ¦ 10 times smaller
- 10 kali lebih besar ¦ 10 times larger
- $\sqrt{10}$ kali lebih kecil ¦ $\sqrt{10}$ times smaller
^ Kurang per hertz, tapi lebih banyak hertz. ¦ Less per hertz, but more hertz.
? Naik dari 12 ke 14 bit, dibatasi $\frac{kT}C$. Kapasitornya? ¦ From 12 to 14 bits, limited by $\frac{kT}C$. The capacitor?
+ 16 kali ¦ 16 times
- 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
^ $4^2$.
? Kenapa saklar di sisi ground dibuka lebih dulu? ¦ Why is the ground-side switch opened first?
+ Suntikannya nggak bergantung sinyal ¦ Its injection does not depend on the signal
- Supaya lebih cepat mapan ¦ To settle faster
- Deraunya lebih kecil ¦ Its noise is smaller
- Hambatannya lebih kecil ¦ Its resistance is smaller
^ Ia selalu berada di 0 V. ¦ It always sits at 0 V.
? Op-amp berpenguatan 1000 di integrator. Penguatan DC integratornya? ¦ An op-amp of gain 1000 in the integrator. The DC gain of the integrator?
+ 1000
- Tak hingga ¦ Infinite
- $1000\cdot\frac{C_s}{C_i}$
- 500
^ Ia bocor. ¦ It leaks.
`),
];
