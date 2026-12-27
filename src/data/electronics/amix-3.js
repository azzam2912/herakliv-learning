// Analogue and mixed-signal IC design 8–12: comparators, Nyquist converters, sigma-delta, PLLs, layout. Notation: ../notation.js.
// The programs dsp/adc.py and dsp/sigmadelta.py print what the lessons show.
import { lesson } from '../notation.js';

export const MS_CONVERT = [
lesson('ms-pembanding', 'ms-ubah', 'Pembanding ¦ Comparators', 'Menguatkan satu milivolt jadi satu volt secepatnya. Umpan balik positif menang, dan itu bisa dibuktikan dengan satu deret. ¦ Turning a millivolt into a volt as fast as possible. Positive feedback wins, and one series proves it.', String.raw`
. Pembanding adalah ADC satu bit, dan setiap ADC lain dibangun di sekitarnya. Ia harus cepat, teliti, dan nggak mengganggu yang diukurnya. ¦ A comparator is a one-bit ADC, and every other ADC is built around one. It must be fast, accurate, and leave alone what it measures.
# Kenapa latch ¦ Why a latch
{! Dengan transistor yang sama, latch mencapai penguatan $G$ dalam $\frac{\ln G}\omega$, dan $n$ tahap penguat berantai butuh $\frac{(n!\,G)^{1/n}}\omega$. Latch selalu lebih cepat, untuk setiap $n$ dan setiap $G$. ¦ With the same transistors a latch reaches a gain $G$ in $\frac{\ln G}\omega$, while $n$ amplifier stages in a row need $\frac{(n!\,G)^{1/n}}\omega$. The latch is always faster, for every $n$ and every $G$.
. **Asumsi:** tiap tahap integrator murni $\dot v_{k} = \omega v_{k-1}$, $\omega = \frac{g_m}C$. Latch adalah tahap yang menggerakkan dirinya sendiri, $\dot v = \omega v$. ¦ **Assumption:** each stage is a pure integrator $\dot v_{k} = \omega v_{k-1}$, $\omega = \frac{g_m}C$. A latch is a stage that drives itself, $\dot v = \omega v$.
. Rantainya diberi langkah $v_0$: mengintegralkan $n$ kali memberi $v_n = v_0\frac{(\omega t)^n}{n!}$. Latch: $v = v_0e^{\omega t}$. ¦ Give the chain a step $v_0$: integrating $n$ times gives $v_n = v_0\frac{(\omega t)^n}{n!}$. The latch: $v = v_0e^{\omega t}$.
= e^{\omega t} = \sum_{k=0}^\infty\frac{(\omega t)^k}{k!} > \frac{(\omega t)^n}{n!}
. Jadi di setiap saat latch-nya sudah lebih jauh dari rantai mana pun. $\blacksquare$ ¦ So at every moment the latch is ahead of any chain. $\blacksquare$
. **Batas berlakunya:** latch harus direset dulu, dan ia nggak pernah berubah pikiran. Offset dan deraunya sendiri biasanya besar. ¦ **Where it stops:** a latch must be reset first, and it never changes its mind. Its own offset and noise are usually large.
}
& ms-adu Waktu untuk mencapai penguatan $G$: latch lawan rantai $n$ tahap. Geser $G$. ¦ Time to reach a gain $G$: a latch against a chain of $n$ stages. Move $G$.
{= $\tau = \frac1\omega = 20$ ps, keluaran 1 V. Waktu dari masukan 1 mV dan 1 µV? ¦ $\tau = \frac1\omega = 20$ ps, a 1 V output. The time from an input of 1 mV and 1 µV?
. $20\ln10^3 = 138$ ps dan $20\ln10^6 = 276$ ps. Masukan seribu kali lebih kecil hanya butuh dua kali lebih lama. ¦ $20\ln10^3 = 138$ ps and $20\ln10^6 = 276$ ps. An input a thousand times smaller takes just twice as long.
}
{! Kalau waktunya hanya $t$ dan masukannya tersebar rata di dalam satu LSB $\Delta$, peluang pembanding belum memutuskan adalah $P = \frac{2V_o}{\Delta}e^{-t/\tau}$. ¦ If only a time $t$ is allowed and the input is spread evenly over one LSB $\Delta$, the chance that the comparator is still undecided is $P = \frac{2V_o}{\Delta}e^{-t/\tau}$.
. **Asumsi:** "memutuskan" berarti mencapai $\pm V_o$, dan $P\ll1$. ¦ **Assumption:** "decided" means reaching $\pm V_o$, and $P\ll1$.
. Yang gagal adalah masukan dengan $|v|e^{t/\tau}<V_o$: jendela selebar $2V_oe^{-t/\tau}$ dari lebar $\Delta$. $\blacksquare$ Ini [metastabilitas](#/electronics/lessons/ic-meta) yang sama dengan flip-flop. ¦ The inputs that fail have $|v|e^{t/\tau}<V_o$: a window of $2V_oe^{-t/\tau}$ out of $\Delta$. $\blacksquare$ It is the same [metastability](#/electronics/lessons/ic-meta) as in a flip-flop.
. **Batas berlakunya:** derau mengaburkan jendelanya, tapi rata-rata nggak mengubah peluangnya. ¦ **Where it stops:** noise blurs the window but on average leaves the probability alone.
}
{= $t = 400$ ps, $\tau = 20$ ps, $V_o = 1$ V, $\Delta = 15.6$ mV, satu miliar keputusan per detik. Berapa kegagalan per detik? ¦ $t = 400$ ps, $\tau = 20$ ps, $V_o = 1$ V, $\Delta = 15.6$ mV, a billion decisions a second. How many failures per second?
. $\frac{2}{0.0156}e^{-20} = 2.6\cdot10^{-7}$: 264 per detik. Menambah 100 ps menguranginya 148 kali. ¦ $\frac{2}{0.0156}e^{-20} = 2.6\cdot10^{-7}$: 264 a second. Another 100 ps cuts that by 148.
}
# Penguat depan ¦ The preamplifier
. Latch kecil punya offset puluhan milivolt. Penguat depan berpenguatan $A$ membaginya: 20 mV di belakang $A = 10$ jadi 2 mV di masukan. Ia juga menahan **tendangan balik**: ayunan 1 V di latch lewat 1 fF menyuntikkan 1 fC, dan itu 5 mV di kapasitor sampel 200 fF. ¦ A small latch has tens of millivolts of offset. A preamplifier of gain $A$ divides it: 20 mV behind $A = 10$ is 2 mV at the input. It also blocks **kickback**: a 1 V swing in the latch through 1 fF injects 1 fC, which is 5 mV on a 200 fF sampling capacitor.
# Tantangan ¦ Challenges
{ (Berapa tahap?) Kalau kamu tetap mau memakai rantai penguat, tunjukkan jumlah tahap terbaiknya kira-kira $\ln G$. Berapa rugi waktunya dibanding latch untuk $G = 1000$? ¦ (How many stages?) If you insist on a chain of amplifiers, show that the best number of stages is about $\ln G$. How much time does it lose against a latch at $G = 1000$?
. Dengan Stirling $(n!)^{1/n}\approx\frac ne(2\pi n)^{1/2n}$. Abaikan faktor terakhir: $\ln\left(\frac neG^{1/n}\right) = \ln n-1+\frac{\ln G}n$, turunannya nol di $n = \ln G$. $\blacksquare$ ¦ By Stirling $(n!)^{1/n}\approx\frac ne(2\pi n)^{1/2n}$. Neglect the last factor: $\ln\left(\frac neG^{1/n}\right) = \ln n-1+\frac{\ln G}n$, whose derivative vanishes at $n = \ln G$. $\blacksquare$
. $\ln1000 = 6.9$. Hitungan tepat: terbaik di $n = 8$, 8.93 lawan 6.91: 29% lebih lama, dengan delapan kali perangkatnya. ¦ $\ln1000 = 6.9$. The exact calculation: best at $n = 8$, 8.93 against 6.91: 29% longer, with eight times the hardware.
}
{ (Derau sebagai alat ukur) Pembanding dengan derau Gauss $\sigma$ diberi masukan tetap $v$ berkali-kali, dan menjawab "1" di 84% percobaan. Berapa $v$? Kenapa cara ini nggak jalan tanpa derau? ¦ (Noise as an instrument) A comparator with Gaussian noise $\sigma$ sees the same input $v$ many times and answers "1" in 84% of the trials. What is $v$? Why does this fail without noise?
. $P = 1-Q\left(\frac v\sigma\right) = 0.84$ memberi $v = \sigma$. Tanpa derau jawabannya selalu sama, dan kamu hanya tahu tandanya. Itu cara standar mengukur derau pembanding, dan prinsip dither. $\blacksquare$ ¦ $P = 1-Q\left(\frac v\sigma\right) = 0.84$ gives $v = \sigma$. Without noise the answer is always the same and you know only the sign. This is the standard way to measure comparator noise, and the idea behind dither. $\blacksquare$
}
{ (Auto-zero) Penguat berpenguatan $A$ dan offset $V_{os}$ dipasang sebagai pengikut, dan tegangannya disimpan di kapasitor masukan. Buktikan offset yang tersisa $\frac{V_{os}}{1+A}$. ¦ (Auto-zero) An amplifier of gain $A$ and offset $V_{os}$ is connected as a follower, and its voltage is stored on the input capacitor. Prove that the remaining offset is $\frac{V_{os}}{1+A}$.
. Sebagai pengikut: $v = A(V_{os}-v)$, jadi $v = \frac A{1+A}V_{os}$ tersimpan. Saat dipakai, masukan efektifnya $V_{os}-v = \frac{V_{os}}{1+A}$. $\blacksquare$ Yang dibayar: satu fase clock dan derau $\frac{kT}C$. ¦ As a follower: $v = A(V_{os}-v)$, so $v = \frac A{1+A}V_{os}$ is stored. In use the effective input is $V_{os}-v = \frac{V_{os}}{1+A}$. $\blacksquare$ The price: a clock phase and $\frac{kT}C$ noise.
}
? Masukan latch dikecilkan 10 kali. Waktunya bertambah? ¦ A latch's input shrinks 10 times. Its time grows by?
+ $2.3\tau$
- $10\tau$
- $\tau$
- $0.1\tau$
^ $\tau\ln10$.
? Latch lebih cepat dari rantai penguat karena... ¦ A latch beats a chain of amplifiers because...
+ Eksponensial mengalahkan tiap pangkat ¦ An exponential beats every power
- Transistornya lebih besar ¦ Its transistors are larger
- Ia nggak punya kapasitansi ¦ It has no capacitance
- Ia bekerja di tegangan lebih tinggi ¦ It runs at a higher voltage
^ $e^x>\frac{x^n}{n!}$.
? $\tau = 10$ ps. Tambahan waktu supaya kegagalan turun 1000 kali? ¦ $\tau = 10$ ps. Extra time for 1000 times fewer failures?
+ 69 ps
- 30 ps
- 100 ps
- 10 ns
^ $10\ln1000$.
? Penguat depan terutama mengurangi... ¦ The preamplifier mainly reduces...
+ Offset yang terlihat di masukan ¦ The offset seen at the input
- Waktu regenerasi ¦ The regeneration time
- Daya ¦ Power
- Kapasitansi masukan ¦ Input capacitance
^ Offset latch dibagi $A$. ¦ The latch's offset is divided by $A$.
? Tendangan balik paling mengganggu kalau... ¦ Kickback hurts most when...
+ Sumbernya kapasitor sampel yang kecil ¦ The source is a small sampling capacitor
- Sumbernya berhambatan rendah ¦ The source has a low resistance
- Clock-nya lambat ¦ The clock is slow
- Masukannya besar ¦ The input is large
^ $\Delta v = \frac QC$.
? Offset 10 mV, auto-zero dengan $A = 99$. Sisanya? ¦ A 10 mV offset, auto-zeroed with $A = 99$. What remains?
+ 0.1 mV
- 1 mV
- 9.9 mV
- 0 mV
^ $\frac{10}{100}$.
`),

lesson('ms-nyquist', 'ms-ubah', 'DAC dan ADC: SAR, flash, pipeline ¦ DACs and ADCs: SAR, flash, pipeline', 'Tiga cara menebak bilangan, dan kenapa ukuran kapasitor di tengah kode menentukan segalanya. ¦ Three ways to guess a number, and why the capacitors at mid-code decide everything.', String.raw`
. [Kuantisasi](#/signals/lessons/kuantisasi) sudah kamu kenal dari sisi sinyal: 6.02 dB per bit. Di sini kita membuat mesinnya, dan mesinnya nggak pernah rata. ¦ You know [quantisation](#/signals/lessons/kuantisasi) from the signal side: 6.02 dB per bit. Here we build the machine, and the machine is never even.
| | Cara ¦ Method | Pembanding ¦ Comparators | Cocok untuk ¦ Good for
| Flash | semua tingkat sekaligus ¦ all levels at once | $2^N-1$ | $\ge1$ GHz, sampai 6 bit ¦ $\ge1$ GHz, up to 6 bits
| SAR | cari biner, satu bit per langkah ¦ binary search, a bit per step | 1 | 8 sampai 16 bit, hemat ¦ 8 to 16 bits, frugal
| Pipeline | sisa diperbesar dan dioper ¦ the remainder is amplified and passed on | sekitar $2N$ ¦ about $2N$ | 10 sampai 14 bit, ratusan MHz ¦ 10 to 14 bits, hundreds of MHz
. **DNL:** seberapa jauh satu langkah dari 1 LSB. **INL:** seberapa jauh kurvanya dari garis lurus. DNL di bawah $-1$ berarti DAC-nya mundur, dan ADC-nya kehilangan kode. ¦ **DNL:** how far one step is from 1 LSB. **INL:** how far the curve is from a straight line. A DNL below $-1$ means the DAC goes backwards, and the ADC loses a code.
# Biner lawan satuan ¦ Binary against unary
{! DAC $N$ bit dari $2^N$ unsur satuan dengan sebaran $\sigma_u$. Langkah di tengah kode punya $\sigma_{DNL} = \sigma_u\sqrt{2^N-1}$ kalau dikelompokkan biner, dan $\sigma_u$ kalau dinyalakan satu-satu. INL tengahnya sama untuk keduanya: $\frac{\sigma_u}2\sqrt{2^N}$. ¦ An $N$-bit DAC of $2^N$ unit elements with spread $\sigma_u$. The step at mid-code has $\sigma_{DNL} = \sigma_u\sqrt{2^N-1}$ in binary groups, and $\sigma_u$ if switched on one by one. The INL at mid-code is the same for both: $\frac{\sigma_u}2\sqrt{2^N}$.
. **Asumsi:** galat unsurnya bebas, dan $\sigma_u\ll1$. ¦ **Assumption:** independent element errors, and $\sigma_u\ll1$.
. Dari 0111... ke 1000... biner mematikan $2^{N-1}-1$ unsur dan menyalakan $2^{N-1}$ yang **lain**: $2^N-1$ galat bebas ikut. Cara satuan hanya menambah satu. ¦ From 0111... to 1000... binary turns off $2^{N-1}-1$ elements and turns on $2^{N-1}$ **others**: $2^N-1$ independent errors take part. The unary way just adds one.
. INL di kode $k$ setelah garis ujung ke ujung dikurangi: $\left(1-\frac kM\right)\sum_{\text{nyala}}-\frac kM\sum_{\text{mati}}$ dengan $M = 2^N$, variansinya $\sigma_u^2\frac{k(M-k)}M$. Terbesar di $k = \frac M2$: $\frac{\sigma_u^2M}4$. $\blacksquare$ ¦ The INL at code $k$ with the end-to-end line removed: $\left(1-\frac kM\right)\sum_{\text{on}}-\frac kM\sum_{\text{off}}$ with $M = 2^N$, of variance $\sigma_u^2\frac{k(M-k)}M$. Largest at $k = \frac M2$: $\frac{\sigma_u^2M}4$. $\blacksquare$
. **Batas berlakunya:** gradien bukan galat bebas, dan urutan menyalakan unsur menentukan seberapa besar ia menumpuk. ¦ **Where it stops:** gradients are not independent errors, and the order of switching decides how they add up.
}
. Program ini membuat 200 chip 10 bit dengan $\sigma_u = 1\%$: ¦ This program builds 200 chips of 10 bits with $\sigma_u = 1\%$:
$ adc.py
> adc
. Karena itu DAC nyata bersegmen: beberapa bit teratas satuan, sisanya biner. ¦ That is why real DACs are segmented: a few top bits unary, the rest binary.
& ms-inl INL satu chip 8 bit yang sama, dinyalakan biner dan satuan. Geser sebaran unsurnya. ¦ The INL of the same 8-bit chip switched in binary and in unary. Move the spread of its elements.
{= SAR 12 bit dari kapasitor biner. $\sigma_u$ supaya $3\sigma_{DNL}<\frac12$ LSB? Kalau kecocokannya 0.5% untuk 1 µm², seberapa luas satu kapasitor? ¦ A 12-bit SAR with binary capacitors. Which $\sigma_u$ gives $3\sigma_{DNL}<\frac12$ LSB? With matching of 0.5% at 1 µm², how large is a unit capacitor?
. $\frac{0.5}{3\sqrt{4095}} = 0.26\%$. Luas $\left(\frac{0.5}{0.26}\right)^2 = 3.7$ µm², dan 4096 buah: 0.015 mm². ¦ $\frac{0.5}{3\sqrt{4095}} = 0.26\%$. Area $\left(\frac{0.5}{0.26}\right)^2 = 3.7$ µm², times 4096: 0.015 mm².
}
{= Tiap langkah SAR 12 bit harus mapan ke $\frac12$ LSB. Berapa konstanta waktu untuk seluruh konversi? ¦ Every step of a 12-bit SAR must settle to $\frac12$ LSB. How many time constants for the whole conversion?
. $12\cdot13\ln2 = 108$. Langkah pertama yang tersulit, tapi yang lain dapat jatah sama. ¦ $12\cdot13\ln2 = 108$. The first step is the hardest, but all get the same share.
}
# Pipeline yang memaafkan ¦ A forgiving pipeline
{! (1.5 bit per tahap) Tiap tahap memilih $d\in\{-1,0,1\}$ dengan ambang $\pm\frac14$ dan mengoper $r' = 2r-d$. Hasilnya tepat walau ambangnya meleset sampai $\frac14$. ¦ (1.5 bits per stage) Each stage picks $d\in\{-1,0,1\}$ with thresholds $\pm\frac14$ and passes on $r' = 2r-d$. The result is exact even if the thresholds are off by up to $\frac14$.
. **Asumsi:** masukan $|r|\le1$ (dalam satuan referensi), dan pengali duanya tepat. ¦ **Assumption:** an input $|r|\le1$ (in units of the reference), and an exact gain of two.
. Dari rekursinya $r = \sum_{i=1}^nd_i2^{-i}+r_n2^{-n}$, **berapa pun** $d_i$ yang dipilih. Yang perlu hanya $|r_n|\le1$. ¦ From the recursion $r = \sum_{i=1}^nd_i2^{-i}+r_n2^{-n}$ **whatever** $d_i$ were chosen. All that is needed is $|r_n|\le1$.
. Ambang di $a,b$ dengan $-\frac12\le a\le0\le b\le\frac12$. Kalau $d = 0$: $|2r|\le1$ ✓. Kalau $d = 1$: $r\ge b\ge0$, jadi $2r-1\in[-1,1]$ ✓, dan simetris untuk $-1$. $\blacksquare$ ¦ Thresholds at $a,b$ with $-\frac12\le a\le0\le b\le\frac12$. If $d = 0$: $|2r|\le1$ ✓. If $d = 1$: $r\ge b\ge0$, so $2r-1\in[-1,1]$ ✓, and symmetrically for $-1$. $\blacksquare$
. **Batas berlakunya:** galat **penguatan** (bukan 2 tepat) langsung masuk ke hasil. Itu yang dikalibrasi. ¦ **Where it stops:** a **gain** error (not exactly 2) goes straight into the result. That is what gets calibrated.
}
# Tantangan ¦ Challenges
{ Buktikan DAC satuan selalu monoton, dan DAC biner bisa punya DNL $<-1$. Berapa peluangnya di tengah kode untuk 12 bit dan $\sigma_u = 1\%$? ¦ Prove that a unary DAC is always monotonic, and that a binary one can have a DNL $<-1$. How likely is it at mid-code for 12 bits and $\sigma_u = 1\%$?
. Satuan: tiap kode menambah satu unsur positif. Biner di tengah: langkahnya $1+$ galat bersimpangan $0.01\sqrt{4095} = 0.64$ LSB. $P = Q\left(\frac1{0.64}\right) = Q(1.56) = 5.9\%$. $\blacksquare$ ¦ Unary: each code adds one positive element. Binary at the middle: the step is $1+$ an error of deviation $0.01\sqrt{4095} = 0.64$ LSB. $P = Q\left(\frac1{0.64}\right) = Q(1.56) = 5.9\%$. $\blacksquare$
}
{ (Dua ADC bergantian) Dua ADC mengambil sampel bergantian, dan yang kedua terlambat $\delta$. Tunjukkan sinus $f$ mendapat bayangan di $\frac{f_s}2-f$ dengan amplitudo relatif $\pi f\delta$. Hitung untuk 100 MHz dan 1 ps. ¦ (Two ADCs taking turns) Two ADCs sample in turn, and the second is late by $\delta$. Show that a sine at $f$ gets an image at $\frac{f_s}2-f$ of relative amplitude $\pi f\delta$. Work it out for 100 MHz and 1 ps.
. Galat waktunya $\frac\delta2+\frac\delta2(-1)^{n+1}$. Bagian tetapnya hanya tunda. Yang bolak-balik memberi galat $x'(t)\cdot\frac\delta2(-1)^{n+1}$: amplitudo $2\pi f\cdot\frac\delta2 = \pi f\delta$, digeser $\frac{f_s}2$. $\blacksquare$ $3.1\cdot10^{-4}$, yaitu $-70$ dB: satu pikodetik sudah membatasi ke 11 bit. ¦ The timing error is $\frac\delta2+\frac\delta2(-1)^{n+1}$. The constant part is only a delay. The alternating part gives an error $x'(t)\cdot\frac\delta2(-1)^{n+1}$: amplitude $2\pi f\cdot\frac\delta2 = \pi f\delta$, shifted by $\frac{f_s}2$. $\blacksquare$ $3.1\cdot10^{-4}$, that is $-70$ dB: one picosecond already limits it to 11 bits.
}
{ (Harga satu langkah) ADC sering dibandingkan dengan $F = \frac{P}{2^{ENOB}f_s}$. Hitung untuk 10 mW, 50 MHz, ENOB 11. Kenapa ukuran ini nggak adil untuk ADC yang dibatasi $\frac{kT}C$? ¦ (The price of a step) ADCs are often compared by $F = \frac{P}{2^{ENOB}f_s}$. Work it out for 10 mW, 50 MHz, ENOB 11. Why is it unfair to ADCs limited by $\frac{kT}C$?
. $\frac{10^{-2}}{2048\cdot5\cdot10^7} = 98$ fJ per langkah. ¦ $\frac{10^{-2}}{2048\cdot5\cdot10^7} = 98$ fJ per step.
. Dibatasi derau termal, daya naik **empat** kali per bit, sedangkan ukuran ini hanya memberi kredit dua. Untuk resolusi tinggi dipakai $SNDR+10\log\frac{f_s/2}P$, yang menganggap 6 dB seharga empat kali daya. $\blacksquare$ ¦ When limited by thermal noise power rises **four**fold per bit, while this measure gives credit for two. High resolutions are compared by $SNDR+10\log\frac{f_s/2}P$, which counts 6 dB as worth four times the power. $\blacksquare$
}
? Flash 7 bit butuh berapa pembanding? ¦ How many comparators does a 7-bit flash need?
+ 127
- 7
- 64
- 14
^ $2^7-1$.
? DAC biner 8 bit, $\sigma_u = 1\%$. $\sigma_{DNL}$ di tengah? ¦ An 8-bit binary DAC, $\sigma_u = 1\%$. $\sigma_{DNL}$ at the middle?
+ 0.16 LSB
- 0.01 LSB
- 0.08 LSB
- 2.55 LSB
^ $0.01\sqrt{255}$.
? Kalau unsurnya sama, INL tengah biner dibanding satuan? ¦ With the same elements, mid-code INL of binary against unary?
+ Sama ¦ The same
- Lebih besar ¦ Larger
- Lebih kecil ¦ Smaller
- Nol ¦ Zero
^ Separuh unsur yang menyala, siapa pun mereka. ¦ Half the elements are on, whichever they are.
? Offset pembanding di pipeline 1.5 bit boleh sampai... ¦ Comparator offset in a 1.5-bit pipeline may be up to...
+ $\frac14$ referensi ¦ $\frac14$ of the reference
- $\frac12$ LSB
- 1 mV
- Berapa pun ¦ Anything at all
^ Sisanya tetap di dalam $\pm1$. ¦ The remainder stays within $\pm1$.
? Kode mana yang paling rawan di SAR biner? ¦ Which code is most at risk in a binary SAR?
+ Tengah ¦ The middle
- Nol ¦ Zero
- Yang terbesar ¦ The largest
- Semuanya sama ¦ All the same
^ Hampir semua unsur berganti di sana. ¦ Nearly all elements swap there.
? ADC yang kehilangan satu kode punya DNL... ¦ An ADC that is missing a code has a DNL of...
+ $-1$ di kode itu ¦ $-1$ at that code
- $+1$ di kode itu ¦ $+1$ at that code
- 0 di mana-mana ¦ 0 everywhere
- Tak hingga ¦ Infinity
^ Langkahnya selebar nol. ¦ Its step has zero width.
`),

lesson('ms-sigma-delta', 'ms-ubah', 'ADC sigma-delta ¦ Sigma-delta ADCs', 'Enam belas bit dari pembanding satu bit. Deraunya nggak dikurangi, tapi diusir ke frekuensi yang nggak kamu dengar. ¦ Sixteen bits from a one-bit comparator. The noise is not reduced, just chased to frequencies you do not hear.', String.raw`
. Mengambil sampel lebih cepat dari perlu hanya memberi [setengah bit per pelipatan](#/signals/lessons/kuantisasi). Tapi kalau galat kuantisasinya dimasukkan lagi ke masukan, galat berikutnya bisa membatalkannya. ¦ Sampling faster than needed gives just [half a bit per doubling](#/signals/lessons/kuantisasi). But if the quantisation error is fed back to the input, the next error can cancel it.
# Mengusir derau ¦ Chasing noise away
. Orde satu: $u[n+1] = u[n]+x[n]-y[n]$, $y = \operatorname{sgn}u$. Tulis $y = u+e$ dengan $e$ galat kuantisasi: ¦ First order: $u[n+1] = u[n]+x[n]-y[n]$, $y = \operatorname{sgn}u$. Write $y = u+e$ with $e$ the quantisation error:
= Y = z^{-1}X+(1-z^{-1})E
{! Dengan pembentuk derau $(1-z^{-1})^L$ dan pengambilan sampel berlebih $M$, derau di pita sinyal adalah $\frac{\Delta^2}{12}\cdot\frac{\pi^{2L}}{(2L+1)M^{2L+1}}$. Tiap pelipatan $M$ memberi $L+\frac12$ bit. ¦ With a noise shaper $(1-z^{-1})^L$ and an oversampling ratio $M$ the noise in the signal band is $\frac{\Delta^2}{12}\cdot\frac{\pi^{2L}}{(2L+1)M^{2L+1}}$. Each doubling of $M$ gives $L+\frac12$ bits.
. **Asumsi:** $e$ putih dengan daya $\frac{\Delta^2}{12}$, $M\gg1$, dan sesudahnya filter ideal. ¦ **Assumption:** $e$ is white with power $\frac{\Delta^2}{12}$, $M\gg1$, and an ideal filter follows.
. $|1-e^{-j\omega}| = 2\sin\frac\omega2\approx\omega$ di dalam pita $|\omega|<\frac\pi M$: ¦ $|1-e^{-j\omega}| = 2\sin\frac\omega2\approx\omega$ within the band $|\omega|<\frac\pi M$:
= \frac{\Delta^2}{12}\cdot\frac1{2\pi}\int_{-\pi/M}^{\pi/M}\omega^{2L}d\omega = \frac{\Delta^2}{12}\cdot\frac{\pi^{2L}}{(2L+1)M^{2L+1}} \qquad\blacksquare
. **Batas berlakunya:** pembulat satu bit penuh sesak, dan $e$ sama sekali nggak putih. Simulasi di bawah menunjukkan selisihnya. ¦ **Where it stops:** a one-bit quantiser is overloaded, and $e$ is anything but white. The simulation below shows the difference.
}
& ms-bentuk Pembentuk derau orde 1, 2, dan 3 terhadap frekuensi, dengan pita sinyal. Geser $M$. ¦ Noise shaping of order 1, 2 and 3 against frequency, with the signal band. Move $M$.
{= Pembulat satu bit, sinus penuh. $M$ untuk 98 dB (16 bit) dengan $L = 1, 2, 3$? ¦ A one-bit quantiser, a full-scale sine. Which $M$ gives 98 dB (16 bits) for $L = 1, 2, 3$?
. $SNR = 7.78-10\log\frac{\pi^{2L}}{2L+1}+(2L+1)10\log M$: 1520, 116, dan 39. Orde satu untuk audio butuh clock 73 MHz, orde dua 5.6 MHz. ¦ $SNR = 7.78-10\log\frac{\pi^{2L}}{2L+1}+(2L+1)10\log M$: 1520, 116 and 39. First order for audio needs a 73 MHz clock, second order 5.6 MHz.
}
# Apakah ia lari? ¦ Does it run away?
{! Modulator orde satu dengan $|x|\le1$ selalu punya $|u|\le2$ begitu mulai di sana. Akibatnya rata-rata $N$ keluaran berbeda dari rata-rata masukan paling banyak $\frac4N$. ¦ A first-order modulator with $|x|\le1$ keeps $|u|\le2$ once it starts there. As a result the mean of $N$ outputs differs from the mean input by at most $\frac4N$.
. **Asumsi:** integrator ideal. ¦ **Assumption:** an ideal integrator.
. Kalau $0\le u\le2$: $u' = u+x-1$, dan $-2\le x-1\le0$, jadi $u'\in[-2,2]$. Kalau $u<0$ simetris. Lalu jumlahkan rekursinya: $\sum(x-y) = u[N]-u[0]$, paling besar 4. $\blacksquare$ ¦ If $0\le u\le2$: $u' = u+x-1$, and $-2\le x-1\le0$, so $u'\in[-2,2]$. For $u<0$ by symmetry. Then sum the recursion: $\sum(x-y) = u[N]-u[0]$, at most 4. $\blacksquare$
. **Batas berlakunya:** nggak ada bukti semudah itu untuk orde dua ke atas. Orde tiga satu bit dengan $(1-z^{-1})^3$ polos memang **lari**, jadi pembentuknya harus dijinakkan (aturan Lee: penguatan terbesar sekitar 1.5). ¦ **Where it stops:** there is no such easy proof from second order up. A one-bit third-order loop with a plain $(1-z^{-1})^3$ does **run away**, so its shaper must be tamed (Lee's rule: a largest gain of about 1.5).
}
$ sigmadelta.py
> sigmadelta
. Untuk $M = 128$ rumusnya menjanjikan 94 dB di orde dua, dan simulasinya memberi 85: galat satu bit nggak seputih anggapan kita. Kemiringannya tetap sekitar 15 dB per pelipatan. ¦ At $M = 128$ the formula promises 94 dB for second order and the simulation gives 85: a one-bit error is not as white as assumed. The slope is still about 15 dB per doubling.
{= Berapa kapasitor sampel untuk 16 bit di $M = 128$, dibanding 213 pF di ADC Nyquist? ¦ How large is the sampling capacitor for 16 bits at $M = 128$, against 213 pF in a Nyquist ADC?
. Derau $\frac{kT}C$ putih, jadi hanya $\frac1M$ yang jatuh di pita: $\frac{213}{128} = 1.7$ pF. Itu alasan kedua ADC presisi hampir selalu sigma-delta. ¦ $\frac{kT}C$ noise is white, so only $\frac1M$ falls in the band: $\frac{213}{128} = 1.7$ pF. That is the second reason why precision ADCs are nearly always sigma-delta.
}
# Tantangan ¦ Challenges
{ (Nada yang malas) Masukan orde satu tetap $x = \frac pq$, pecahan paling sederhana dengan $p$ dan $q$ ganjil. Buktikan pola keluarannya berulang tiap $q$ sampel. Di mana nadanya untuk $x = \frac1{101}$ dan $f_s = 5$ MHz? ¦ (Idle tones) A first-order modulator gets a constant $x = \frac pq$, in lowest terms with $p$ and $q$ odd. Prove that its output pattern repeats every $q$ samples. Where is the tone for $x = \frac1{101}$ and $f_s = 5$ MHz?
. Setelah awal, $u$ tinggal di selang $[x-1,x+1)$ selebar 2, dan tiap langkah menambah $x-1$ atau $x+1$: keduanya sama modulo 2. Jadi $u$ berputar di lingkaran keliling 2 dengan langkah tetap $x-1$, atau $\frac{(p-q)/2}q$ putaran. Pecahan itu sudah paling sederhana ($q$ ganjil), jadi ia kembali tepat setelah $q$ langkah. $\blacksquare$ ¦ After the start $u$ lives in the interval $[x-1,x+1)$ of width 2, and each step adds $x-1$ or $x+1$: the same modulo 2. So $u$ goes round a circle of circumference 2 in fixed steps of $x-1$, or $\frac{(p-q)/2}q$ of a turn. That fraction is in lowest terms ($q$ is odd), so it returns after exactly $q$ steps. $\blacksquare$
. $\frac{5\ \text{MHz}}{101} = 49.5$ kHz. Untuk $x$ yang lebih kecil nadanya turun ke pita suara dan terdengar. Obatnya dither. ¦ $\frac{5\ \text{MHz}}{101} = 49.5$ kHz. For smaller $x$ the tone drops into the audio band and can be heard. The cure is dither.
}
{ (Menggilir unsur) DAC umpan balik multi-bit punya unsur yang nggak cocok, dan galatnya langsung masuk ke sinyal. Pakai unsurnya bergiliran melingkar. Buktikan galatnya terbentuk orde satu. ¦ (Rotating the elements) A multi-bit feedback DAC has mismatched elements, and its error goes straight into the signal. Use the elements in circular rotation. Prove that the error is shaped to first order.
. Jumlah semua galat unsur (terhadap rata-ratanya) nol. Sesudah $n$ sampel, penunjuknya sudah berputar sekian kali penuh plus sebagian: jumlah galat kumulatifnya $E[n]$ = galat unsur dari awal sampai penunjuk, yang **terbatas**. Galat tiap sampel $E[n]-E[n-1]$, yaitu $(1-z^{-1})$ dikali sinyal terbatas. $\blacksquare$ ¦ The element errors, taken from their mean, sum to zero. After $n$ samples the pointer has gone round some whole number of times plus a part: the cumulative error $E[n]$ is the error of the elements from the start to the pointer, which is **bounded**. Each sample's error is $E[n]-E[n-1]$, that is $(1-z^{-1})$ times a bounded signal. $\blacksquare$
}
{ (Filter sesudahnya) Orde $L$ butuh filter penurun laju $\left(\frac{1-z^{-M}}{M(1-z^{-1})}\right)^{L+1}$, bukan pangkat $L$. Kenapa? ¦ (The filter after it) Order $L$ needs a decimation filter $\left(\frac{1-z^{-M}}{M(1-z^{-1})}\right)^{L+1}$, not the power $L$. Why?
. Setelah penurunan laju, derau di sekitar tiap $\frac{k f_s}M$ terlipat ke pita. Di sana filter berpangkat $K$ punya nol berorde $K$. Pangkat $K$ mengalikan derau dengan $\frac{|1-z^{-M}|^{2K}}{|1-z^{-1}|^{2K}}|1-z^{-1}|^{2L}$. Untuk $K = L$ suku $|1-z^{-1}|$ habis dan semua $M$ lipatan menyumbang sama: derau terlipatnya $M$ kali yang di pita. Dengan $K = L+1$ tersisa $\frac1{|1-z^{-1}|^2}$, dan jumlah lipatannya konvergen. $\blacksquare$ ¦ After decimation the noise around every $\frac{k f_s}M$ folds into the band. There a filter of power $K$ has zeros of order $K$. It multiplies the noise by $\frac{|1-z^{-M}|^{2K}}{|1-z^{-1}|^{2K}}|1-z^{-1}|^{2L}$. For $K = L$ the $|1-z^{-1}|$ terms cancel and all $M$ folds contribute equally: the folded noise is $M$ times that in the band. With $K = L+1$ a $\frac1{|1-z^{-1}|^2}$ is left, and the sum over folds converges. $\blacksquare$
}
? $M$ digandakan di orde dua. SNR naik? ¦ $M$ is doubled at second order. SNR rises by?
+ 15 dB
- 3 dB
- 9 dB
- 6 dB
^ $2.5$ bit. ¦ $2.5$ bits.
? Derau kuantisasi total setelah pembentukan dibanding sebelumnya? ¦ Total quantisation noise after shaping, against before?
+ Lebih besar, tapi di luar pita ¦ Larger, but out of band
- Lebih kecil di mana-mana ¦ Smaller everywhere
- Sama persis ¦ Exactly equal
- Nol ¦ Zero
^ $\frac1{2\pi}\int|1-e^{-j\omega}|^2 = 2$.
? Kenapa DAC umpan balik satu bit begitu disukai? ¦ Why is a one-bit feedback DAC so popular?
+ Dua titik selalu di satu garis lurus ¦ Two points always lie on a line
- Deraunya paling kecil ¦ It has the least noise
- Ia nggak butuh referensi ¦ It needs no reference
- Ia paling cepat ¦ It is the fastest
^ Ia linear dengan sendirinya. ¦ It is linear by nature.
? Galat DAC umpan balik... ¦ An error in the feedback DAC...
+ Nggak ikut dibentuk ¦ Is not shaped
- Dibentuk seperti $e$ ¦ Is shaped like $e$
- Dibagi $M$ ¦ Is divided by $M$
- Hilang di integrator ¦ Vanishes in the integrator
^ Ia dijumlahkan langsung dengan masukannya. ¦ It adds directly to the input.
? Modulator orde satu, $x = 0.5$ tetap. Berapa bagian keluarannya $+1$? ¦ First order, constant $x = 0.5$. What share of its outputs is $+1$?
+ 75%
- 50%
- 25%
- 100%
^ $2p-1 = 0.5$.
? Kapasitor sampel di $M = 64$ dibanding ADC Nyquist setingkat? ¦ The sampling capacitor at $M = 64$ against an equal Nyquist ADC?
+ 64 kali lebih kecil ¦ 64 times smaller
- 8 kali lebih kecil ¦ 8 times smaller
- Sama ¦ The same
- 64 kali lebih besar ¦ 64 times larger
^ Derau putihnya hanya $\frac1M$ yang tersisa. ¦ Only $\frac1M$ of the white noise is left.
`),

lesson('ms-pll', 'ms-ubah', 'PLL ¦ Phase-locked loops', 'Dari kristal 20 MHz ke clock 2.4 GHz: loop yang mengatur fase, dan bandwidth terbaiknya. ¦ From a 20 MHz crystal to a 2.4 GHz clock: a loop that controls phase, and its best bandwidth.', String.raw`
. Kristal teliti tapi lambat, osilator di chip cepat tapi ngawur. PLL membagi keluaran osilator dengan $N$, membandingkan fasenya dengan kristal, dan mengoreksi. Hasilnya $f_o = Nf_{ref}$ dengan ketelitian kristal. ¦ A crystal is accurate but slow, an on-chip oscillator fast but wild. A PLL divides the oscillator by $N$, compares its phase with the crystal, and corrects. The result is $f_o = Nf_{ref}$ with the crystal's accuracy.
# Model fase ¦ The phase model
. Yang kita kendalikan adalah **fase**, bukan tegangan. Pompa muatan memberi $\frac{I_p}{2\pi}$ ampere per radian. Filternya $R$ seri $C_1$, paralel $C_2$. Osilatornya mengintegralkan: $\frac{K_v}s$. ¦ What we control is **phase**, not voltage. The charge pump gives $\frac{I_p}{2\pi}$ amperes per radian. The filter is $R$ in series with $C_1$, in parallel with $C_2$. The oscillator integrates: $\frac{K_v}s$.
= L(s) = \frac{I_pK_v}{2\pi N}\cdot\frac{1+s/z}{s^2(C_1+C_2)(1+s/p)}, \qquad z = \frac1{RC_1},\quad p = z\left(1+\frac{C_1}{C_2}\right)
{! Margin fasenya paling besar kalau penyilangannya di $\omega_c = \sqrt{zp}$, dan nilainya $\arctan\frac{b-1}{2\sqrt b}$ dengan $b = \frac pz$. ¦ The phase margin is greatest when the crossing sits at $\omega_c = \sqrt{zp}$, where it equals $\arctan\frac{b-1}{2\sqrt b}$ with $b = \frac pz$.
. **Asumsi:** $\omega_c$ jauh di bawah $\omega_{ref}$ (sepersepuluh atau kurang), jadi pencupliknya boleh dianggap kontinu. ¦ **Assumption:** $\omega_c$ is far below $\omega_{ref}$ (a tenth or less), so its sampling may be treated as continuous.
. $\frac1{s^2}$ memberi $-180°$. Sisanya $\varphi(\omega) = \arctan\frac\omega z-\arctan\frac\omega p$. Turunannya nol kalau $\frac{1/z}{1+\omega^2/z^2} = \frac{1/p}{1+\omega^2/p^2}$, yaitu $\omega^2 = zp$. ¦ $\frac1{s^2}$ gives $-180°$. What remains is $\varphi(\omega) = \arctan\frac\omega z-\arctan\frac\omega p$. Its derivative vanishes if $\frac{1/z}{1+\omega^2/z^2} = \frac{1/p}{1+\omega^2/p^2}$, that is $\omega^2 = zp$.
. Di sana $\varphi = \arctan\sqrt b-\arctan\frac1{\sqrt b}$, dan $\tan\varphi = \frac{\sqrt b-1/\sqrt b}{2}$. $\blacksquare$ ¦ There $\varphi = \arctan\sqrt b-\arctan\frac1{\sqrt b}$, and $\tan\varphi = \frac{\sqrt b-1/\sqrt b}{2}$. $\blacksquare$
. **Batas berlakunya:** tanpa $R$ nggak ada zero, dan dua integrator murni berosilasi. $R$ bukan aksesori. ¦ **Where it stops:** without $R$ there is no zero, and two bare integrators oscillate. $R$ is not an accessory.
}
{= Rancang 2.4 GHz dari 20 MHz: $I_p = 100$ µA, $K_v = 2\pi\cdot50$ MHz/V, $f_c = 200$ kHz, $b = 9$. ¦ Design 2.4 GHz from 20 MHz: $I_p = 100$ µA, $K_v = 2\pi\cdot50$ MHz/V, $f_c = 200$ kHz, $b = 9$.
. $N = 120$. $PM = \arctan\frac86 = 53°$, zero di 66.7 kHz, pole di 600 kHz. Di $\omega_c$ faktor $\left|\frac{1+j3}{1+j/3}\right| = 3$, jadi ¦ $N = 120$. $PM = \arctan\frac86 = 53°$, a zero at 66.7 kHz and a pole at 600 kHz. At $\omega_c$ the factor $\left|\frac{1+j3}{1+j/3}\right| = 3$, so
= C_1+C_2 = \frac{3I_pK_v}{2\pi N\omega_c^2} = 79.2\ \text{pF}
. $C_2 = \frac{79.2}9 = 8.80$ pF, $C_1 = 70.4$ pF, $R = \frac1{zC_1} = 33.9$ kΩ. Kapasitornya sering lebih luas dari seluruh sisanya. ¦ $C_2 = \frac{79.2}9 = 8.80$ pF, $C_1 = 70.4$ pF, $R = \frac1{zC_1} = 33.9$ kΩ. The capacitor is often larger than everything else together.
}
# Bandwidth terbaik ¦ The best bandwidth
. Derau referensi, pembagi, dan pompa lewat ke keluaran **di dalam** pita, dikali $N^2$ (41.6 dB untuk 120). Derau osilator, yang turun seperti $\frac1{f^2}$, ditekan di dalam pita dan lolos **di luar**. ¦ Noise of the reference, divider and pump reaches the output **inside** the band, multiplied by $N^2$ (41.6 dB for 120). The oscillator's noise, falling as $\frac1{f^2}$, is suppressed inside the band and passes **outside**.
{! Kalau rapat di dalam pita $a$ dan osilatornya $\frac b{f^2}$, derau fase total $\sigma^2 = 2\left(af_c+\frac b{f_c}\right)$ paling kecil di $f_c = \sqrt{\frac ba}$, tempat kedua kurva berpotongan. Di sana keduanya menyumbang sama besar, dan $\sigma^2 = 4\sqrt{ab}$. ¦ If the in-band density is $a$ and the oscillator's $\frac b{f^2}$, the total phase noise $\sigma^2 = 2\left(af_c+\frac b{f_c}\right)$ is least at $f_c = \sqrt{\frac ba}$, where the two curves cross. There both contribute equally, and $\sigma^2 = 4\sqrt{ab}$.
. **Asumsi:** pitanya terpotong tajam di $f_c$, $a$ dan $b$ rapat satu sisi pembawa ($\mathcal L$), jadi faktor 2 untuk kedua sisi. ¦ **Assumption:** a sharp edge at $f_c$, with $a$ and $b$ densities on one side of the carrier ($\mathcal L$), hence the factor 2 for both sides.
. $\int_0^{f_c}a\,df+\int_{f_c}^\infty\frac b{f^2}df = af_c+\frac b{f_c}\ge2\sqrt{ab}$ menurut AM-GM, sama kalau $af_c = \frac b{f_c}$. $\blacksquare$ ¦ $\int_0^{f_c}a\,df+\int_{f_c}^\infty\frac b{f^2}df = af_c+\frac b{f_c}\ge2\sqrt{ab}$ by AM-GM, equal when $af_c = \frac b{f_c}$. $\blacksquare$
. **Batas berlakunya:** loop nyata punya puncak di sekitar $f_c$, jadi margin fase yang tipis menaikkan totalnya. ¦ **Where it stops:** a real loop peaks around $f_c$, so a thin phase margin raises the total.
}
& ms-fase Derau fase keluaran dari kedua sumber dengan loop sungguhan. Geser $f_c$ dan lihat jitter totalnya di judul. ¦ Output phase noise from both sources with a real loop. Move $f_c$ and watch the total jitter in the title.
{= Di dalam pita $-100$ dBc/Hz, osilator $-120$ dBc/Hz di 1 MHz. $f_c$ terbaik, dan jitter di 2.4 GHz? ¦ $-100$ dBc/Hz in band, an oscillator of $-120$ dBc/Hz at 1 MHz. The best $f_c$, and the jitter at 2.4 GHz?
. $a = 10^{-10}$, $b = 10^{-12}\cdot10^{12} = 1$: $f_c = 100$ kHz. $\sigma^2 = 4\cdot10^{-5}$, jadi 6.32 mrad, atau $\frac{0.00632}{2\pi\cdot2.4\cdot10^9} = 0.42$ ps. ¦ $a = 10^{-10}$, $b = 10^{-12}\cdot10^{12} = 1$: $f_c = 100$ kHz. $\sigma^2 = 4\cdot10^{-5}$, so 6.32 mrad, or $\frac{0.00632}{2\pi\cdot2.4\cdot10^9} = 0.42$ ps.
}
# Tantangan ¦ Challenges
{ (Osilator tanpa penjaga) Osilator bebas dengan $\mathcal L = \frac b{f^2}$. Buktikan galat fasenya setelah waktu $t$ punya variansi $4\pi^2bt$. Berapa untuk $b = 1$ Hz setelah 1 µs? ¦ (An unguarded oscillator) A free oscillator with $\mathcal L = \frac b{f^2}$. Prove that its phase error after a time $t$ has variance $4\pi^2bt$. What is it for $b = 1$ Hz after 1 µs?
. $\varphi(t_0+t)-\varphi(t_0)$ mengalikan rapat $\frac{2b}{f^2}$ dengan $4\sin^2\pi ft$. $\int_0^\infty\frac{\sin^2\pi ft}{f^2}df = \frac{\pi^2t}2$, jadi $2b\cdot4\cdot\frac{\pi^2t}2 = 4\pi^2bt$. $\blacksquare$ ¦ $\varphi(t_0+t)-\varphi(t_0)$ multiplies the density $\frac{2b}{f^2}$ by $4\sin^2\pi ft$. $\int_0^\infty\frac{\sin^2\pi ft}{f^2}df = \frac{\pi^2t}2$, so $2b\cdot4\cdot\frac{\pi^2t}2 = 4\pi^2bt$. $\blacksquare$
. 6.28 mrad: gerak Brown. Simpangannya tumbuh $\sqrt t$, dan tugas loop adalah mengulanginya dari nol tiap $\frac1{\omega_c}$. ¦ 6.28 mrad: Brownian motion. The deviation grows as $\sqrt t$, and the loop's job is to start it over every $\frac1{\omega_c}$.
}
{ (Dua integrator) Buktikan loop dengan $\frac1{s^2}$ mengejar loncatan **frekuensi** dengan galat fase akhir nol, sedangkan loop dengan satu integrator menyisakan galat. ¦ (Two integrators) Prove that a loop with $\frac1{s^2}$ follows a jump in **frequency** with zero final phase error, while a loop with a single integrator leaves one.
. Loncatan frekuensi $\Delta\omega$ adalah fase $\frac{\Delta\omega}{s^2}$. Galatnya $\frac{\Delta\omega/s^2}{1+L}$, nilai akhirnya $\lim_{s\to0}\frac{\Delta\omega}{s+sL}$. $L\sim\frac K{s^2}$: nol. $L\sim\frac Ks$: $\frac{\Delta\omega}K$. $\blacksquare$ Ini [tipe sistem](#/signals/lessons/ko-galat) yang sama dengan kontrol. ¦ A frequency jump $\Delta\omega$ is a phase $\frac{\Delta\omega}{s^2}$. The error is $\frac{\Delta\omega/s^2}{1+L}$, with final value $\lim_{s\to0}\frac{\Delta\omega}{s+sL}$. $L\sim\frac K{s^2}$: zero. $L\sim\frac Ks$: $\frac{\Delta\omega}K$. $\blacksquare$ It is the same [system type](#/signals/lessons/ko-galat) as in control.
}
{ ($N$ pecahan) Kamu mau $N = 120.25$, tapi pembagi hanya mengenal bilangan bulat. Bagi 121 sekali tiap empat siklus. Kenapa muncul nada di $\frac{f_{ref}}4$, dan bagaimana [sigma-delta](#/electronics/lessons/ms-sigma-delta) menolong? ¦ (A fractional $N$) You want $N = 120.25$, but a divider knows only whole numbers. Divide by 121 once every four cycles. Why does a tone appear at $\frac{f_{ref}}4$, and how does [sigma-delta](#/electronics/lessons/ms-sigma-delta) help?
. Galat fasenya menumpuk $\frac14$ siklus osilator tiap langkah lalu melompat balik: gergaji berperiode empat. Pilihan pembaginya **adalah** modulator orde satu dengan masukan 0.25, dan itu nada malasnya. ¦ The phase error builds up by $\frac14$ of an oscillator cycle each step, then jumps back: a sawtooth of period four. The choice of divider **is** a first-order modulator with input 0.25, and this is its idle tone.
. Pilih pembaginya dengan modulator orde dua atau tiga: rata-ratanya tetap 120.25, tapi galatnya terdorong ke frekuensi tinggi, tempat loop-nya sendiri menyaringnya. $\blacksquare$ ¦ Choose the divider with a second- or third-order modulator: the mean stays 120.25, but the error is pushed to high frequencies, where the loop itself filters it. $\blacksquare$
}
? $f_{ref} = 25$ MHz, keluaran 3 GHz. $N$? ¦ $f_{ref} = 25$ MHz, a 3 GHz output. $N$?
+ 120
- 75
- 12
- 1200
^ $\frac{3000}{25}$.
? Tanpa resistor di filternya, PLL... ¦ Without the resistor in its filter a PLL...
+ Berosilasi ¦ Oscillates
- Lebih stabil ¦ Is more stable
- Terkunci lebih cepat ¦ Locks faster
- Berhenti ¦ Stops
^ Margin fasenya nol. ¦ Its phase margin is zero.
? Osilatornya diganti yang lebih berderau. Bandwidth terbaik? ¦ The oscillator is replaced by a noisier one. The best bandwidth?
+ Naik ¦ Rises
- Turun ¦ Falls
- Tetap ¦ Is unchanged
- Jadi nol ¦ Becomes zero
^ $\sqrt{\frac ba}$.
? $N$ digandakan, derau referensi di keluaran naik? ¦ $N$ is doubled. Reference noise at the output rises by?
+ 6 dB
- 3 dB
- 0 dB
- 12 dB
^ $20\log2$.
? $b = 16$. Margin fase terbesar? ¦ $b = 16$. The greatest phase margin?
+ 62°
- 53°
- 45°
- 90°
^ $\arctan\frac{15}8$.
? Jitter osilator bebas setelah waktu 4 kali lebih lama? ¦ The jitter of a free oscillator after 4 times the time?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- 16 kali ¦ 16 times
- Tetap ¦ Unchanged
^ $\sqrt t$.
`),

lesson('ms-letak', 'ms-ubah', 'Tata letak analog ¦ Analogue layout', 'Skematiknya sama, chip-nya beda. Pola ABBA, barisan Thue-Morse, dan kabel 5 ohm yang merusak segalanya. ¦ The same schematic, a different chip. The ABBA pattern, the Thue-Morse sequence, and a 5 ohm wire that ruins everything.', String.raw`
. [Hukum Pelgrom](#/electronics/lessons/ms-cocok) mengurus yang acak. Yang tersisa sistematik: tebal oksida yang miring, suhu yang nggak rata, tepi yang tergerus. Itu semua diurus gambar, bukan rumus rangkaian. ¦ [Pelgrom's law](#/electronics/lessons/ms-cocok) takes care of chance. What is left is systematic: oxide that slopes, heat that is uneven, edges that are eaten away. All of it is handled in the drawing, not in the circuit equations.
# Titik berat yang sama ¦ A common centre
{! Dua komponen yang dipotong jadi potongan sama besar kebal terhadap **setiap** gradien linear tepat kalau titik berat potongannya berimpit. ¦ Two components cut into equal pieces are immune to **every** linear gradient exactly when the centres of mass of their pieces coincide.
. **Asumsi:** galat potongan hanya bergantung tempatnya, $g(\mathbf r) = g_0+\mathbf G\cdot\mathbf r$, dan galat komponen adalah rata-rata potongannya. ¦ **Assumption:** the error of a piece depends only on its place, $g(\mathbf r) = g_0+\mathbf G\cdot\mathbf r$, and a component's error is the mean over its pieces.
. Selisihnya $\mathbf G\cdot(\bar{\mathbf r}_A-\bar{\mathbf r}_B)$. Ia nol untuk semua $\mathbf G$ tepat kalau $\bar{\mathbf r}_A = \bar{\mathbf r}_B$. $\blacksquare$ ¦ The difference is $\mathbf G\cdot(\bar{\mathbf r}_A-\bar{\mathbf r}_B)$. It vanishes for all $\mathbf G$ exactly when $\bar{\mathbf r}_A = \bar{\mathbf r}_B$. $\blacksquare$
. **Batas berlakunya:** gradien yang melengkung lolos. Untuk itu butuh pola yang lebih panjang. ¦ **Where it stops:** a curved gradient slips through. That takes a longer pattern.
}
@ ms-abba Pasangan ABBA di atas BAAB: titik beratnya berimpit di tengah, dan unsur mati di pinggir memberi tiap potongan tetangga yang sama. ¦ A pair laid out as ABBA above BAAB: the centres coincide in the middle, and dummies at the edge give every piece the same neighbours.
{= Potongan berjarak 20 µm, dan $V_T$ miring 5 µV/µm. Offset untuk AABB, ABAB, dan ABBA? ¦ Pieces 20 µm apart, and a $V_T$ slope of 5 µV/µm. The offset of AABB, ABAB and ABBA?
. Titik beratnya berjarak 40, 20, dan 0 µm: 200 µV, 100 µV, 0. Untuk pasangan bersigma 0.1 mV, AABB membuang semua luas yang sudah kamu bayar. ¦ The centres are 40, 20 and 0 µm apart: 200 µV, 100 µV, 0. For a pair with a sigma of 0.1 mV, AABB throws away all the area you paid for.
}
{! (Prouhet) Beri tanda $t_i = \pm1$ pada $2^k$ potongan berjarak sama menurut barisan Thue-Morse ABBABAAB... Maka $\sum t_i\,q(i) = 0$ untuk setiap polinom $q$ berderajat di bawah $k$. ¦ (Prouhet) Give $2^k$ equally spaced pieces the signs $t_i = \pm1$ of the Thue-Morse sequence ABBABAAB... Then $\sum t_i\,q(i) = 0$ for every polynomial $q$ of degree below $k$.
. **Asumsi:** potongannya sama dan berjarak sama di satu garis. ¦ **Assumption:** equal pieces, equally spaced on a line.
. Barisan itu dibangun dengan menyalin dan membalik: $t_{i+2^{k-1}} = -t_i$. Fungsi pembangkitnya karena itu ¦ The sequence is built by copying and flipping: $t_{i+2^{k-1}} = -t_i$. Its generating function is therefore
= \sum_it_iz^i = \prod_{j=0}^{k-1}\left(1-z^{2^j}\right)
. Tiap faktor habis dibagi $1-z$, jadi hasil kalinya punya nol berorde $k$ di $z = 1$. Turunan ke-0 sampai ke-$(k-1)$ di sana nol, dan itu artinya $\sum t_ii^m = 0$ untuk $m<k$. $\blacksquare$ ¦ Every factor is divisible by $1-z$, so the product has a zero of order $k$ at $z = 1$. Its derivatives 0 to $k-1$ vanish there, which says $\sum t_ii^m = 0$ for $m<k$. $\blacksquare$
. **Batas berlakunya:** potongan lebih banyak berarti kabel lebih banyak dan jarak lebih jauh. Lebih dari 8 jarang untung. ¦ **Where it stops:** more pieces mean more wires and larger distances. Beyond 8 it rarely pays.
}
& ms-gradien Selisih A dan B untuk empat pola terhadap kelengkungan gradien. Geser kemiringannya. ¦ The difference between A and B for four patterns against the curvature of the gradient. Move its slope.
# Tepi yang tergerus ¦ Eaten edges
{= Etsa memakan 0.05 µm di tiap sisi. Perbandingan 2.25 dibuat sebagai persegi $15\times15$ lawan $10\times10$ µm. Galatnya? ¦ Etching eats 0.05 µm from each side. A ratio of 2.25 is made as a $15\times15$ against a $10\times10$ µm square. The error?
. $\frac{14.9^2}{9.9^2} = 2.265$: galat 0.67%, jauh di atas ketelitian acaknya. Dengan perbandingan bulat, pakai kapasitor satuan yang sama: tiap satuan rugi sama besar, dan perbandingannya tepat. ¦ $\frac{14.9^2}{9.9^2} = 2.265$: an error of 0.67%, far above the random one. With whole-number ratios use identical units: each loses the same, and the ratio is exact.
}
# Kabel bukan garis ¦ Wires are not lines
{= Kabel ground 100 persegi $\times$ 0.05 Ω membawa 1 mA di antara dua transistor cermin arus ber-$\frac{g_m}I = 15$. Galat arusnya? ¦ A ground wire of 100 squares $\times$ 0.05 Ω carries 1 mA between the two transistors of a current mirror at $\frac{g_m}I = 15$. The current error?
. $5\ \Omega\cdot1\ \text{mA} = 5$ mV langsung mengurangi $V_{GS}$: $15\cdot5\ \text{mV} = 7.5\%$. Kirim **arus** ke tempat yang jauh, dan taruh cerminnya di sana dengan ground bersama. ¦ $5\ \Omega\cdot1\ \text{mA} = 5$ mV comes straight off $V_{GS}$: $15\cdot5\ \text{mV} = 7.5\%$. Send the **current** to the far place, and put the mirror there with a shared ground.
}
# Tantangan ¦ Challenges
{ (Perbandingan pecahan) Kapasitor bernilai $\kappa$ satuan, $1\le\kappa<2$, dari persegi satuan bersisi $s$. Buktikan ada persegi panjang dengan perbandingan keliling ke luas yang sama, berisi $s\left(\kappa\pm\sqrt{\kappa^2-\kappa}\right)$. Bagaimana membuat 2.25? ¦ (A fractional ratio) A capacitor of $\kappa$ units, $1\le\kappa<2$, with unit squares of side $s$. Prove that there is a rectangle with the same ratio of perimeter to area, with sides $s\left(\kappa\pm\sqrt{\kappa^2-\kappa}\right)$. How do you make 2.25?
. Etsa mengambil keliling $\times\delta$, jadi perbandingan luasnya tetap (orde satu) kalau $\frac{keliling}{luas}$ sama: $\frac{2(w+h)}{wh} = \frac4s$ dengan $wh = \kappa s^2$. Jadi $w+h = 2\kappa s$: akar-akar $w^2-2\kappa sw+\kappa s^2 = 0$. $\blacksquare$ ¦ Etching takes perimeter $\times\delta$, so the area ratio survives (to first order) if perimeter over area is equal: $\frac{2(w+h)}{wh} = \frac4s$ with $wh = \kappa s^2$. So $w+h = 2\kappa s$: the roots of $w^2-2\kappa sw+\kappa s^2 = 0$. $\blacksquare$
. $2.25 = 1+1.25$: satu persegi $10\times10$ dan satu persegi panjang $18.09\times6.91$ µm. ¦ $2.25 = 1+1.25$: one $10\times10$ square and one rectangle of $18.09\times6.91$ µm.
}
{ (Sepuluh cermin di satu kabel) $m$ cermin masing-masing berarus $I$ duduk di satu kabel ground, hambatan $r$ di antara tetangga, dan arusnya keluar di satu ujung. Beda ground antara yang terdekat dan terjauh? Kalau keluarnya di kedua ujung? ¦ (Ten mirrors on one wire) $m$ mirrors of current $I$ each sit on one ground wire, with resistance $r$ between neighbours, and the current leaves at one end. The ground difference between nearest and farthest? And if it leaves at both ends?
. Ruas ke-$k$ dari ujung jauh membawa $kI$: $\sum_{k=1}^{m-1}kIr = \frac{m(m-1)}2Ir$. Untuk $m = 10$: $45Ir$. ¦ Segment $k$ from the far end carries $kI$: $\sum_{k=1}^{m-1}kIr = \frac{m(m-1)}2Ir$. For $m = 10$: $45Ir$.
. Dua ujung: simetris, masing-masing sisi seperti $\frac m2$ cermin: $\frac{5\cdot4}2 = 10Ir$, 4.5 kali lebih kecil. $\blacksquare$ Pohon bercabang simetris membuatnya nol. ¦ Both ends: by symmetry each side is like $\frac m2$ mirrors: $\frac{5\cdot4}2 = 10Ir$, 4.5 times less. $\blacksquare$ A symmetric branching tree makes it zero.
}
{ (Panas) Transistor daya memanaskan sekitarnya. Pasangan masukannya berjarak 100 µm, dan suhunya turun 0.01 K per µm di sana. Berapa offset-nya kalau $V_{GS}$ berubah $-1$ mV/K dan jarak kedua transistor 20 µm searah gradien? Dua cara menghapusnya? ¦ (Heat) A power transistor warms its surroundings. The input pair is 100 µm away, where the temperature falls by 0.01 K per µm. What is the offset if $V_{GS}$ changes by $-1$ mV/K and the two transistors are 20 µm apart along the gradient? Two ways to remove it?
. $20\cdot0.01\cdot1\ \text{mV} = 0.2$ mV, dan ia berubah mengikuti keluarannya: umpan balik lewat panas. Taruh pasangannya di garis **sama panas** (simetris terhadap sumbernya), atau pakai titik berat bersama. $\blacksquare$ ¦ $20\cdot0.01\cdot1\ \text{mV} = 0.2$ mV, and it changes with the output: feedback through heat. Put the pair on a line of **equal temperature** (symmetric about the source), or use a common centroid. $\blacksquare$
}
? Pola satu baris mana yang kebal gradien linear? ¦ Which one-row pattern is immune to a linear gradient?
+ ABBA
- AABB
- ABAB
- AAAB
^ Titik beratnya berimpit. ¦ The centres coincide.
? ABBABAAB menghapus gradien sampai derajat... ¦ ABBABAAB removes gradients up to degree...
+ 2
- 1
- 3
- 8
^ $2^3$ potongan, derajat di bawah 3. ¦ $2^3$ pieces, degrees below 3.
? Guna unsur mati di tepi? ¦ What are dummies at the edge for?
+ Menyamakan tetangga tiap potongan ¦ To give every piece the same neighbours
- Menambah arus ¦ To add current
- Mengurangi derau termal ¦ To cut thermal noise
- Menghapus gradien ¦ To cancel gradients
^ Etsa dan regangan bergantung sekitarnya. ¦ Etching and stress depend on the surroundings.
? Perbandingan kapasitor 1:4 paling teliti dibuat dari... ¦ A capacitor ratio of 1:4 is most accurate made of...
+ Lima satuan yang sama ¦ Five identical units
- Persegi bersisi $s$ dan $2s$ ¦ Squares of side $s$ and $2s$
- Dua persegi panjang ¦ Two rectangles
- Dua lapisan yang berbeda ¦ Two different layers
^ Tepinya tergerus sebanding. ¦ Edges are eaten in proportion.
? Bias dikirim ke seberang chip sebaiknya sebagai... ¦ Bias is best sent across the chip as...
+ Arus ¦ A current
- Tegangan gerbang ¦ A gate voltage
- Daya ¦ Power
- Clock ¦ A clock
^ Arus nggak peduli beda ground. ¦ Currents do not care about ground differences.
? Beda ground 2 mV, $\frac{g_m}I = 20$. Galat cerminnya? ¦ A 2 mV ground difference at $\frac{g_m}I = 20$. The mirror's error?
+ 4%
- 2%
- 10%
- 0.4%
^ $20\cdot0.002$.
`),
];
