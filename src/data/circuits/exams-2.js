// Exam problems: op-amps and feedback, devices, ports, lines and noise.
import { VT } from '../../lib/mna.js';
import { dots, el, exam, gnd, part, r, w } from './exam.js';

const { PI, sqrt, exp, log, log10, atan } = Math;
const par = (a, b) => (a * b) / (a + b);
/** Root of an increasing function between a and b, by bisection. */
const root = (f, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(m) > 0) b = m; else a = m; } return (a + b) / 2; };

// Transimpedance amplifier: GBW 10 MHz, 1 MΩ, 10 pF.
const wt = 2 * PI * 1e7; const tauIn = 1e-5;
const wi = sqrt(wt / tauIn);
const cf = 1 / (1e6 * wi);
const bare = (x) => x * sqrt(1 + (x * tauIn) ** 2) - wt;
const tiaPm = (() => {
  const t = 1e6 * (1e-11 + cf);
  const x = root((y) => (y * sqrt(1 + (y * t) ** 2)) / sqrt(1 + (y / wi) ** 2) - wt, 1, 1e9);
  return ((PI / 2 - atan(x * t) + atan(x / wi)) * 180) / PI;
})();
const wBare = root(bare, 1, 1e9);

const comp = root((x) => x * 1.1 - (1 - x * x * 0.1), 0, 3); // MHz

export const OPAMPS = [
  exam('induktor-tiruan', 'filter-aktif', 35, ['Induktor yang dibuat dari kapasitor', 'An inductor made from a capacitor'],
    [r`Induktor besar itu mahal, berat, dan sulit dibuat di dalam chip. Rangkaian ini meniru sebuah induktor dengan op-amp, dua resistor, dan satu kapasitor.

Terminal masukan bertegangan $V$ terhadap ground. Dari terminal itu ada dua jalan: resistor $R_L=100$ Ω menuju keluaran op-amp, dan kapasitor $C=100$ nF menuju masukan non-inverting op-amp, yang tegangannya kita sebut $V_p$. Dari titik itu resistor $R=100$ kΩ menuju ground. Keluaran op-amp dihubungkan langsung ke masukan inverting, jadi op-ampnya bekerja sebagai **penyangga**: keluarannya selalu bertegangan $V_p$.

Op-ampnya ideal. **Impedansi masukan** $Z(s)=\frac VI$ adalah perbandingan tegangan terminal dan arus $I$ yang masuk ke terminal, dengan $s=j\omega$ untuk sinus.

Induktor nyata punya hambatan kawat yang seri. **Faktor kualitas** $Q=\frac{\text{Im}\,Z}{\text{Re}\,Z}$ menyatakan seberapa mirip sebuah komponen dengan induktor murni: makin besar makin baik.`,
    r`Large inductors are expensive, heavy and hard to make inside a chip. This circuit imitates an inductor with an op-amp, two resistors and one capacitor.

The input terminal is at $V$ relative to ground. From it there are two paths: a resistor $R_L=100$ Ω to the output of the op-amp, and a capacitor $C=100$ nF to the non-inverting input of the op-amp, whose voltage we call $V_p$. From that point a resistor $R=100$ kΩ goes to ground. The op-amp output is connected straight to the inverting input, so the op-amp works as a **buffer**: its output is always at $V_p$.

The op-amp is ideal. The **input impedance** $Z(s)=\frac VI$ is the ratio of the terminal voltage to the current $I$ entering the terminal, with $s=j\omega$ for sine waves.

A real inductor has the resistance of its wire in series. The **quality factor** $Q=\frac{\text{Im}\,Z}{\text{Re}\,Z}$ says how close a component comes to a pure inductor: the larger the better.`],
    { els: [{ k: 'term', at: [0, 1] }, ...w([0, 1], [0.8, 1], [0.8, -0.4]), el('R', [0.8, -0.4], [6.4, -0.4], 'R_L', '100 Ω'), ...w([6.4, -0.4], [6.4, 1.5], [5.8, 1.5]), el('C', [0.8, 1], [3, 1], 'C', '100 nF'), ...w([3, 1], [3.8, 1]), el('R', [3, 1], [3, 3.6], 'R', '100 kΩ', { side: -1 }), ...gnd([3, 3.6]), { k: 'O', at: [3.8, 1], flip: true }, ...w([3.8, 2], [3.8, 3], [6.4, 3], [6.4, 1.5]), ...dots([0.8, 1], [3, 1], [6.4, 1.5])],
      netlist: 'I1 0 in 1\nRL in o 100\nC1 in p 100n\nR1 p 0 100k\nO1 o p o', omega: 3162 },
    [r`Kedua jalan dari terminal berakhir di titik yang sama-sama bertegangan $V_p$. Cari $V-V_p$ dari pembagi tegangan $C$ dan $R$, lalu kalikan dengan jumlah admitansi $R_L$ dan $C$.`, r`Both paths from the terminal end at points that are at the same voltage $V_p$. Find $V-V_p$ from the voltage divider of $C$ and $R$, then multiply by the sum of the admittances of $R_L$ and $C$.`],
    part([r`Pada frekuensi rendah impedansinya mendekati $R_L+sL$, yaitu resistor seri dengan induktor. Berapa $L$?`, r`At low frequency the impedance approaches $R_L+sL$, a resistor in series with an inductor. What is $L$?`], 'H', 0.999, [r`**Langkah 1.** $C$ dan $R$ membentuk pembagi tegangan, karena masukan op-amp tidak menarik arus:
$$V-V_p=V\,\frac{\frac1{sC}}{\frac1{sC}+R}=\frac V{1+sRC}$$

**Langkah 2.** Arus masukannya lewat $R_L$ dan $C$, yang keduanya bertegangan $V-V_p$: $I=(V-V_p)\left(\frac1{R_L}+sC\right)$.

**Langkah 3.** Bagi:
$$Z=\frac VI=R_L\,\frac{1+sRC}{1+sR_LC}$$

**Langkah 4.** Untuk $s$ kecil, $\frac1{1+sR_LC}\approx1-sR_LC$, jadi $Z\approx R_L+sR_LC(R-R_L)$. Maka
$$L=R_LC(R-R_L)=100\cdot10^{-7}\cdot99\,900=0.999\ \text{H}$$`, r`**Step 1.** $C$ and $R$ form a voltage divider, as the op-amp input draws no current:
$$V-V_p=V\,\frac{\frac1{sC}}{\frac1{sC}+R}=\frac V{1+sRC}$$

**Step 2.** The input current passes through $R_L$ and $C$, both of which have the voltage $V-V_p$: $I=(V-V_p)\left(\frac1{R_L}+sC\right)$.

**Step 3.** Divide:
$$Z=\frac VI=R_L\,\frac{1+sRC}{1+sR_LC}$$

**Step 4.** For small $s$, $\frac1{1+sR_LC}\approx1-sR_LC$, so $Z\approx R_L+sR_LC(R-R_L)$. Hence
$$L=R_LC(R-R_L)=100\cdot10^{-7}\cdot99\,900=0.999\ \text{H}$$`]),
    part([r`Pada frekuensi berapa faktor kualitasnya paling besar?`, r`At which frequency is the quality factor largest?`], 'Hz', 1e7 / sqrt(1e7) / (2 * PI), [r`**Langkah 1.** Masukkan $s=j\omega$ dan kalikan pembilang dan penyebut dengan $1-j\omega R_LC$. Pembilangnya menjadi $1+\omega^2C^2RR_L+j\omega C(R-R_L)$. Faktor lainnya nyata, jadi hilang dalam perbandingan:
$$Q=\frac{\omega C(R-R_L)}{1+\omega^2C^2RR_L}$$

**Langkah 2.** Bentuk $\frac x{1+ax^2}$ paling besar pada $x=\frac1{\sqrt a}$. Jadi $\omega=\frac1{C\sqrt{RR_L}}=\frac1{10^{-7}\cdot3162}=3162$ rad/s, atau 503 Hz.`, r`**Step 1.** Insert $s=j\omega$ and multiply numerator and denominator by $1-j\omega R_LC$. The numerator becomes $1+\omega^2C^2RR_L+j\omega C(R-R_L)$. The other factor is real, so it drops out of the ratio:
$$Q=\frac{\omega C(R-R_L)}{1+\omega^2C^2RR_L}$$

**Step 2.** The form $\frac x{1+ax^2}$ is largest at $x=\frac1{\sqrt a}$. So $\omega=\frac1{C\sqrt{RR_L}}=\frac1{10^{-7}\cdot3162}=3162$ rad/s, or 503 Hz.`]),
    part([r`Berapa faktor kualitas terbesar itu?`, r`What is that largest quality factor?`], '', 99900 / (2 * sqrt(1e7)), [r`Pada frekuensi itu penyebutnya $1+1=2$, dan $\omega C=\frac1{\sqrt{RR_L}}$. Jadi
$$Q_{max}=\frac{R-R_L}{2\sqrt{RR_L}}=\frac{99\,900}{6325}=15.8$$`, r`At that frequency the denominator is $1+1=2$, and $\omega C=\frac1{\sqrt{RR_L}}$. So
$$Q_{max}=\frac{R-R_L}{2\sqrt{RR_L}}=\frac{99\,900}{6325}=15.8$$`]),
    part([r`Sebuah kapasitor $C_s$ dipasang seri dengan terminal masukan. Berapa nilainya supaya rangkaian beresonansi, yaitu bagian imajiner impedansi totalnya nol, tepat pada frekuensi bagian (b)?`, r`A capacitor $C_s$ is connected in series with the input terminal. What value makes the circuit resonate, that is, makes the imaginary part of the total impedance zero, exactly at the frequency of part (b)?`], 'F', 1.001 / (1e7 * 0.999), [r`**Langkah 1.** Bagian imajiner yang tepat adalah $X=\frac{\omega R_LC(R-R_L)}{1+(\omega R_LC)^2}=\frac{\omega L}{1+(\omega R_LC)^2}$. Pada frekuensi ini $(\omega R_LC)^2=\frac{R_L}R=0.001$.

**Langkah 2.** Resonansi berarti $\frac1{\omega C_s}=X$:
$$C_s=\frac{1.001}{\omega^2L}=\frac{1.001}{10^7\cdot0.999}=100\ \text{nF}$$

Pada frekuensi itu $\text{Re}\,Z=\frac{2R_L}{1.001}\approx200$ Ω, dua kali nilainya pada frekuensi rendah. Kenaikan itulah yang membatasi $Q$.`, r`**Step 1.** The exact imaginary part is $X=\frac{\omega R_LC(R-R_L)}{1+(\omega R_LC)^2}=\frac{\omega L}{1+(\omega R_LC)^2}$. At this frequency $(\omega R_LC)^2=\frac{R_L}R=0.001$.

**Step 2.** Resonance means $\frac1{\omega C_s}=X$:
$$C_s=\frac{1.001}{\omega^2L}=\frac{1.001}{10^7\cdot0.999}=100\ \text{nF}$$

At that frequency $\text{Re}\,Z=\frac{2R_L}{1.001}\approx200$ Ω, twice its low-frequency value. This rise is what limits $Q$.`])),

  exam('twin-t', 'filter-aktif', 35, ['Filter takik twin-T yang dipertajam', 'A sharpened twin-T notch filter'],
    [r`**Filter takik** (notch) menghapus satu frekuensi dan meloloskan yang lain, misalnya untuk membuang dengung listrik 50 Hz dari rekaman. Rangkaian **twin-T** melakukannya dengan dua jalan berbentuk huruf T dari masukan ke keluaran.

**T pertama:** dua resistor $R$ seri, dan dari titik tengahnya, a, kapasitor $2C$ ke bawah. **T kedua:** dua kapasitor $C$ seri, dan dari titik tengahnya, b, resistor $\frac R2$ ke bawah. Di sini $R=10$ kΩ dan $C=10$ nF. Masukannya digerakkan sumber ideal, dan keluarannya tidak dibebani.

Pada bagian (a) sampai (c) ujung bawah kedua kaki itu di ground, seperti di gambar. Pada bagian (d) kedua kaki dilepas dari ground dan dihubungkan ke sebuah penyangga yang memberi tegangan $kV_{out}$, dengan $0\le k<1$. Untuk $k=0$ rangkaiannya kembali seperti semula.

Fungsi alihnya adalah $H=\frac{V_{out}}{V_{in}}$. Frekuensi takik $f_0$ adalah frekuensi saat $H=0$. **Lebar pita −3 dB** adalah selisih kedua frekuensi, di bawah dan di atas takik, saat $|H|=\frac1{\sqrt2}$.`,
    r`A **notch filter** removes one frequency and passes the others, for example to take the 50 Hz mains hum out of a recording. The **twin-T** circuit does this with two T-shaped paths from input to output.

**First T:** two resistors $R$ in series, and from their midpoint, a, a capacitor $2C$ downward. **Second T:** two capacitors $C$ in series, and from their midpoint, b, a resistor $\frac R2$ downward. Here $R=10$ kΩ and $C=10$ nF. The input is driven by an ideal source and the output is not loaded.

In parts (a) to (c) the lower ends of these two legs are grounded, as in the drawing. In part (d) both legs are taken off ground and connected to a buffer that supplies the voltage $kV_{out}$, with $0\le k<1$. For $k=0$ the circuit is as before.

The transfer function is $H=\frac{V_{out}}{V_{in}}$. The notch frequency $f_0$ is the one at which $H=0$. The **−3 dB bandwidth** is the difference of the two frequencies, below and above the notch, at which $|H|=\frac1{\sqrt2}$.`],
    { els: [{ k: 'term', at: [0, 1.6], t: 'V_{in}' }, ...w([0, 1.6], [0.8, 1.6]), ...w([0.8, 0], [0.8, 3.2]), el('R', [0.8, 0], [3.4, 0], 'R'), el('R', [3.4, 0], [6, 0], 'R'), el('C', [3.4, 0], [3.4, 1.7], '2C'), ...gnd([3.4, 1.7]), el('C', [0.8, 3.2], [3.4, 3.2], 'C'), el('C', [3.4, 3.2], [6, 3.2], 'C'), el('R', [3.4, 3.2], [3.4, 5.2], 'R/2'), ...gnd([3.4, 5.2]), ...w([6, 0], [6, 3.2]), ...w([6, 1.6], [6.8, 1.6]), { k: 'term', at: [6.8, 1.6], t: 'V_{out}' }, ...dots([0.8, 1.6], [3.4, 0], [3.4, 3.2], [6, 1.6])],
      netlist: 'V1 in 0 1\nR1 in a 10k\nR2 a out 10k\nC3 a 0 20n\nC1 in b 10n\nC2 b out 10n\nR3 b 0 5k', omega: 2e4 },
    [r`Tulis KCL di titik a, di titik b, dan di keluaran, langsung untuk $k$ sembarang. Dengan $u=sRC$ hasilnya $H=\dfrac{1+u^2}{1+u^2+4(1-k)u}$.`, r`Write KCL at point a, at point b and at the output, for any $k$ at once. With $u=sRC$ the result is $H=\dfrac{1+u^2}{1+u^2+4(1-k)u}$.`],
    part([r`Turunkan fungsi alihnya. Berapa frekuensi takiknya?`, r`Derive the transfer function. What is the notch frequency?`], 'Hz', 1e4 / (2 * PI), [r`**Langkah 1.** KCL di a, dikalikan $R$: $2(1+u)V_a=V_{in}+V_{out}+2u\,kV_{out}$. KCL di b, dikalikan $R$: $2(1+u)V_b=u(V_{in}+V_{out})+2kV_{out}$.

**Langkah 2.** Keluarannya tidak dibebani, jadi arus dari a dan dari b berjumlah nol: $V_a+uV_b=(1+u)V_{out}$. Masukkan langkah 1 dan kalikan dengan $2(1+u)$:
$$(1+u^2)(V_{in}+V_{out})+4ku\,V_{out}=2(1+u)^2V_{out}$$

**Langkah 3.** Kumpulkan $V_{out}$. Karena $2(1+u)^2-(1+u^2)=1+u^2+4u$,
$$H=\frac{1+u^2}{1+u^2+4(1-k)u}$$

**Langkah 4.** Pembilangnya nol pada $u=j$, yaitu $\omega RC=1$. Jadi $f_0=\frac1{2\pi RC}=\frac{10^4}{2\pi}=1592$ Hz. Di sana arus dari kedua jalan saling menghapus di keluaran.`, r`**Step 1.** KCL at a, multiplied by $R$: $2(1+u)V_a=V_{in}+V_{out}+2u\,kV_{out}$. KCL at b, multiplied by $R$: $2(1+u)V_b=u(V_{in}+V_{out})+2kV_{out}$.

**Step 2.** The output is not loaded, so the currents from a and from b add to zero: $V_a+uV_b=(1+u)V_{out}$. Insert step 1 and multiply by $2(1+u)$:
$$(1+u^2)(V_{in}+V_{out})+4ku\,V_{out}=2(1+u)^2V_{out}$$

**Step 3.** Collect $V_{out}$. As $2(1+u)^2-(1+u^2)=1+u^2+4u$,
$$H=\frac{1+u^2}{1+u^2+4(1-k)u}$$

**Step 4.** The numerator is zero at $u=j$, that is $\omega RC=1$. So $f_0=\frac1{2\pi RC}=\frac{10^4}{2\pi}=1592$ Hz. There the currents of the two paths cancel at the output.`]),
    part([r`Untuk $k=0$, berapa $|H|$ pada frekuensi $2f_0$?`, r`For $k=0$, what is $|H|$ at the frequency $2f_0$?`], '', 3 / sqrt(73), [r`$u=2j$, jadi $u^2=-4$ dan $H=\frac{-3}{-3+8j}$. Besarnya $\frac3{\sqrt{9+64}}=0.351$.

Bahkan pada frekuensi dua kali takik, hampir dua pertiga sinyalnya masih hilang. Filter ini terlalu lebar untuk kebanyakan pemakaian.`, r`$u=2j$, so $u^2=-4$ and $H=\frac{-3}{-3+8j}$. Its magnitude is $\frac3{\sqrt{9+64}}=0.351$.

Even at twice the notch frequency almost two thirds of the signal is still lost. This filter is too wide for most uses.`]),
    part([r`Berapa lebar pita −3 dB untuk $k=0$?`, r`What is the −3 dB bandwidth for $k=0$?`], 'Hz', 4e4 / (2 * PI), [r`Tulis $x=\frac f{f_0}$, jadi $u=jx$ dan $|H|=\frac{|1-x^2|}{\sqrt{(1-x^2)^2+16x^2}}$. Nilai ini $\frac1{\sqrt2}$ kalau $|1-x^2|=4x$.

Untuk $x>1$: $x^2-4x-1=0$, jadi $x=\sqrt5+2$. Untuk $x<1$: $x^2+4x-1=0$, jadi $x=\sqrt5-2$. Selisihnya 4, jadi lebar pitanya $4f_0=6366$ Hz.`, r`Write $x=\frac f{f_0}$, so $u=jx$ and $|H|=\frac{|1-x^2|}{\sqrt{(1-x^2)^2+16x^2}}$. This equals $\frac1{\sqrt2}$ when $|1-x^2|=4x$.

For $x>1$: $x^2-4x-1=0$, so $x=\sqrt5+2$. For $x<1$: $x^2+4x-1=0$, so $x=\sqrt5-2$. They differ by 4, so the bandwidth is $4f_0=6366$ Hz.`]),
    part([r`Lebar pitanya harus 100 Hz. Berapa $1-k$ yang dibutuhkan, dalam persen?`, r`The bandwidth must be 100 Hz. What $1-k$ is needed, in percent?`], '%', (100 * 100 * 2 * PI) / 4e4, [r`Dalam fungsi alih, 4 diganti $4(1-k)$, jadi hitungan bagian (c) memberi lebar $4(1-k)f_0$:
$$1-k=\frac{100}{4\cdot1592}=1.57\%$$

Jadi $k=0.984$. Kesalahan 0,5% saja pada $k$ sudah mengubah lebar pitanya sekitar sepertiga. Kalau $k$ melewati 1, tanda suku $u$ di penyebut berbalik dan rangkaiannya berosilasi.`, r`In the transfer function 4 is replaced by $4(1-k)$, so the calculation of part (c) gives the width $4(1-k)f_0$:
$$1-k=\frac{100}{4\cdot1592}=1.57\%$$

So $k=0.984$. An error of only 0.5% in $k$ already changes the bandwidth by about a third. If $k$ passes 1, the sign of the $u$ term in the denominator flips and the circuit oscillates.`])),

  exam('wien', 'umpan-balik', 35, ['Osilator Wien dengan resistor yang berbeda', 'A Wien oscillator with unequal resistors'],
    [r`**Osilator** menghasilkan sinus tanpa sinyal masukan. Osilator jembatan Wien melakukannya dengan mengembalikan sebagian keluaran sebuah penguat ke masukannya sendiri.

Keluaran op-amp $V_{out}$ dikembalikan ke masukan non-inverting lewat $R_1=10$ kΩ seri dengan $C_1=10$ nF. Dari masukan itu ke ground terpasang $R_2=20$ kΩ paralel dengan $C_2=10$ nF. Tegangan di masukan non-inverting disebut $V_+$, dan bagian yang dikembalikan $\beta(s)=\frac{V_+}{V_{out}}$.

Resistor $R_f$ dan $R_g$ membuat penguat non-inverting, jadi $V_{out}=AV_+$ dengan $A=1+\frac{R_f}{R_g}$. Op-ampnya ideal.

Supaya kedua hubungan itu berlaku bersamaan dengan $V_{out}\ne0$, harus dipenuhi $1-A\beta(s)=0$. Akar $s$ persamaan ini menentukan perilaku rangkaian: bagian nyata yang negatif berarti osilasi yang meluruh, bagian nyata nol berarti amplitudo tetap, dan bagian nyata positif berarti amplitudo yang tumbuh.`,
    r`An **oscillator** produces a sine without any input signal. The Wien-bridge oscillator does so by returning part of an amplifier's output to its own input.

The op-amp output $V_{out}$ is returned to the non-inverting input through $R_1=10$ kΩ in series with $C_1=10$ nF. From that input to ground there is $R_2=20$ kΩ in parallel with $C_2=10$ nF. The voltage at the non-inverting input is called $V_+$, and the fraction returned $\beta(s)=\frac{V_+}{V_{out}}$.

The resistors $R_f$ and $R_g$ make a non-inverting amplifier, so $V_{out}=AV_+$ with $A=1+\frac{R_f}{R_g}$. The op-amp is ideal.

For both relations to hold at once with $V_{out}\ne0$, we need $1-A\beta(s)=0$. The roots $s$ of this equation determine the behaviour: a negative real part means an oscillation that dies out, a zero real part a constant amplitude, and a positive real part a growing amplitude.`],
    { els: [...gnd([1.6, 2]), el('R', [1.6, 2], [4.2, 2], 'R_g'), ...w([4.2, 2], [5, 2]), ...w([4.2, 2], [4.2, 0.7]), el('R', [4.2, 0.7], [7.8, 0.7], 'R_f'), ...w([7.8, 0.7], [7.8, 4.4]), { k: 'O', at: [5, 2] }, ...w([7, 2.5], [7.8, 2.5]), ...w([5, 3], [4.2, 3], [4.2, 4.4]), el('R', [7.8, 4.4], [6, 4.4], 'R_1', '10 kΩ', { side: -1 }), el('C', [6, 4.4], [4.2, 4.4], 'C_1'), el('R', [4.2, 4.4], [4.2, 6.4], 'R_2', '20 kΩ'), ...w([4.2, 4.4], [2.6, 4.4]), el('C', [2.6, 4.4], [2.6, 6.4], 'C_2'), ...w([2.6, 6.4], [4.2, 6.4]), ...gnd([3.4, 6.4]), ...dots([4.2, 2], [7.8, 2.5], [4.2, 4.4])] },
    [r`Tulis $\beta(s)$ sebagai pembagi tegangan dari impedansi seri dan impedansi paralel. Kalikan $1-A\beta(s)=0$ sampai menjadi persamaan kuadrat dalam $s$, lalu perhatikan koefisien $s$.`, r`Write $\beta(s)$ as a voltage divider of the series impedance and the parallel impedance. Multiply out $1-A\beta(s)=0$ to a quadratic equation in $s$, then look at the coefficient of $s$.`],
    part([r`Berapa penguatan $A$ yang tepat membuat amplitudonya tetap?`, r`Which gain $A$ makes the amplitude exactly constant?`], '', 2.5, [r`**Langkah 1.** Impedansi serinya $Z_1=R_1+\frac1{sC_1}$, dan admitansi paralelnya $Y_2=\frac1{R_2}+sC_2$. Pembagi tegangan: $\beta=\frac1{1+Z_1Y_2}$.

**Langkah 2.** $1-A\beta=0$ berarti $1+Z_1Y_2=A$. Kalikan keluar:
$$1+\frac{R_1}{R_2}+\frac{C_2}{C_1}+sR_1C_2+\frac1{sR_2C_1}=A$$

**Langkah 3.** Kalikan dengan $\frac s{R_1C_2}$:
$$s^2+\frac{1+\frac{R_1}{R_2}+\frac{C_2}{C_1}-A}{R_1C_2}\,s+\frac1{R_1R_2C_1C_2}=0$$

**Langkah 4.** Akarnya imajiner murni kalau koefisien $s$ nol: $A=1+\frac{R_1}{R_2}+\frac{C_2}{C_1}=1+0.5+1=2.5$. Untuk komponen yang sama besar hasilnya nilai yang terkenal, 3.`, r`**Step 1.** The series impedance is $Z_1=R_1+\frac1{sC_1}$ and the parallel admittance $Y_2=\frac1{R_2}+sC_2$. Voltage divider: $\beta=\frac1{1+Z_1Y_2}$.

**Step 2.** $1-A\beta=0$ means $1+Z_1Y_2=A$. Multiply out:
$$1+\frac{R_1}{R_2}+\frac{C_2}{C_1}+sR_1C_2+\frac1{sR_2C_1}=A$$

**Step 3.** Multiply by $\frac s{R_1C_2}$:
$$s^2+\frac{1+\frac{R_1}{R_2}+\frac{C_2}{C_1}-A}{R_1C_2}\,s+\frac1{R_1R_2C_1C_2}=0$$

**Step 4.** The roots are purely imaginary when the coefficient of $s$ is zero: $A=1+\frac{R_1}{R_2}+\frac{C_2}{C_1}=1+0.5+1=2.5$. For equal components the result is the well-known value 3.`]),
    part([r`Berapa frekuensi osilasinya dengan penguatan itu?`, r`What is the oscillation frequency with that gain?`], 'Hz', sqrt(5e7) / (2 * PI), [r`Dengan koefisien $s$ nol, $s=\pm j\omega_0$ dengan
$$\omega_0=\frac1{\sqrt{R_1R_2C_1C_2}}=\frac1{\sqrt{10^4\cdot2\times10^4\cdot10^{-16}}}=7071\ \text{rad/s}$$
Jadi $f_0=1125$ Hz.`, r`With a zero coefficient of $s$, $s=\pm j\omega_0$ with
$$\omega_0=\frac1{\sqrt{R_1R_2C_1C_2}}=\frac1{\sqrt{10^4\cdot2\times10^4\cdot10^{-16}}}=7071\ \text{rad/s}$$
So $f_0=1125$ Hz.`]),
    part([r`Supaya osilasinya pasti mulai, $A$ disetel sedikit lebih besar, 2,6. Berapa lama sampai amplitudonya menjadi dua kali lipat?`, r`To make sure the oscillation starts, $A$ is set slightly higher, to 2.6. How long until the amplitude has doubled?`], 's', log(2) / 500, [r`Koefisien $s$ sekarang $\frac{2.5-2.6}{R_1C_2}=-0.1\cdot10^4=-1000$ s⁻¹. Bagian nyata akar persamaan $s^2+bs+c=0$ adalah $-\frac b2$, jadi $\sigma=+500$ s⁻¹ dan amplitudonya tumbuh sebagai $e^{500t}$.

Menjadi dua kali lipat berarti $e^{500t}=2$, jadi $t=\frac{\ln2}{500}=1.39$ ms. Dalam rangkaian nyata pertumbuhan itu harus dibatasi, misalnya dengan lampu atau dioda yang mengurangi $A$ pada amplitudo besar.`, r`The coefficient of $s$ is now $\frac{2.5-2.6}{R_1C_2}=-0.1\cdot10^4=-1000$ s⁻¹. The real part of the roots of $s^2+bs+c=0$ is $-\frac b2$, so $\sigma=+500$ s⁻¹ and the amplitude grows as $e^{500t}$.

Doubling means $e^{500t}=2$, so $t=\frac{\ln2}{500}=1.39$ ms. In a real circuit this growth must be limited, for example with a lamp or diodes that reduce $A$ at large amplitude.`])),

  exam('cmrr', 'op-amp', 25, ['Kesalahan satu persen pada penguat selisih', 'A one percent error in a difference amplifier'],
    [r`Sebuah sensor memberi dua tegangan, $v_1$ dan $v_2$. Informasinya hanya ada di **selisihnya**, $v_d=v_2-v_1=5$ mV. Kedua kabel juga membawa **tegangan bersama** (common mode), yaitu rata-ratanya, $v_{cm}=\frac{v_1+v_2}2=5$ V. Tegangan bersama itu tidak berguna dan harus dibuang.

Penguat selisih di gambar melakukannya dengan op-amp ideal. $v_1$ masuk lewat $R_1=10$ kΩ ke masukan inverting, dan $R_2=100$ kΩ menghubungkan masukan itu dengan keluaran. $v_2$ masuk lewat $R_3=10$ kΩ ke masukan non-inverting, dan $R_4$ menghubungkan masukan itu dengan ground.

Kalau $R_4$ tepat 100 kΩ, keluarannya $10v_d$ dan tegangan bersama hilang sepenuhnya. Tetapi resistor nyata tidak pernah tepat: di sini $R_4$ 1% terlalu kecil, yaitu 99 kΩ.

Keluarannya selalu bisa ditulis $v_{out}=A_dv_d+A_{cm}v_{cm}$. **CMRR** (common-mode rejection ratio) adalah $\left|\frac{A_d}{A_{cm}}\right|$, biasanya dalam desibel, $20\log_{10}$ dari perbandingan itu.`,
    r`A sensor supplies two voltages, $v_1$ and $v_2$. The information is only in their **difference**, $v_d=v_2-v_1=5$ mV. Both wires also carry a **common-mode voltage**, their average, $v_{cm}=\frac{v_1+v_2}2=5$ V. This common part is of no use and must be removed.

The difference amplifier in the drawing does this with an ideal op-amp. $v_1$ enters through $R_1=10$ kΩ at the inverting input, and $R_2=100$ kΩ connects that input to the output. $v_2$ enters through $R_3=10$ kΩ at the non-inverting input, and $R_4$ connects that input to ground.

If $R_4$ is exactly 100 kΩ, the output is $10v_d$ and the common mode vanishes completely. But real resistors are never exact: here $R_4$ is 1% too small, 99 kΩ.

The output can always be written $v_{out}=A_dv_d+A_{cm}v_{cm}$. The **CMRR** (common-mode rejection ratio) is $\left|\frac{A_d}{A_{cm}}\right|$, usually in decibels, $20\log_{10}$ of that ratio.`],
    { els: [{ k: 'term', at: [0, 1], t: 'v_1' }, el('R', [0, 1], [2.6, 1], 'R_1', '10 kΩ'), ...w([2.6, 1], [3.4, 1]), ...w([2.6, 1], [2.6, -0.3]), el('R', [2.6, -0.3], [6.2, -0.3], 'R_2', '100 kΩ'), ...w([6.2, -0.3], [6.2, 1.5]), { k: 'O', at: [3.4, 1] }, ...w([5.4, 1.5], [6.8, 1.5]), { k: 'term', at: [6.8, 1.5], t: 'v_{out}' }, { k: 'term', at: [0, 2], t: 'v_2' }, el('R', [0, 2], [2.6, 2], 'R_3', '10 kΩ', { side: -1 }), ...w([2.6, 2], [3.4, 2]), el('R', [2.6, 2], [2.6, 4.2], 'R_4', '99 kΩ'), ...gnd([2.6, 4.2]), ...dots([2.6, 1], [2.6, 2], [6.2, 1.5])],
      netlist: 'V1 a 0 4.9975\nV2 b 0 5.0025\nR1 a n 10k\nR2 n out 100k\nR3 b p 10k\nR4 p 0 99k\nO1 out p n' },
    [r`Cari dulu $v_{out}$ untuk $v_1$ dan $v_2$ sembarang dengan superposisi. Lalu masukkan $v_1=v_{cm}-\tfrac{v_d}2$ dan $v_2=v_{cm}+\tfrac{v_d}2$.`, r`First find $v_{out}$ for any $v_1$ and $v_2$ by superposition. Then insert $v_1=v_{cm}-\tfrac{v_d}2$ and $v_2=v_{cm}+\tfrac{v_d}2$.`],
    part([r`Berapa keluaran yang disebabkan oleh tegangan bersama 5 V saja, dengan tandanya?`, r`What output does the 5 V common mode alone cause, with its sign?`], 'V', 5 * ((99 / 109) * 11 - 10), [r`**Langkah 1.** Dari $v_1$ saja rangkaiannya penguat inverting: $-\frac{R_2}{R_1}v_1=-10v_1$. Dari $v_2$ saja, pembagi $R_3$–$R_4$ memberi $\frac{99}{109}v_2$ di masukan non-inverting, yang diperkuat $1+\frac{R_2}{R_1}=11$ kali:
$$v_{out}=\frac{99}{109}\cdot11\,v_2-10\,v_1=9.99083\,v_2-10\,v_1$$

**Langkah 2.** Untuk $v_1=v_2=v_{cm}$: $A_{cm}=9.99083-10=-0.00917$. Dikali 5 V hasilnya $-45.9$ mV.`, r`**Step 1.** For $v_1$ alone the circuit is an inverting amplifier: $-\frac{R_2}{R_1}v_1=-10v_1$. For $v_2$ alone, the divider $R_3$–$R_4$ gives $\frac{99}{109}v_2$ at the non-inverting input, which is amplified by $1+\frac{R_2}{R_1}=11$:
$$v_{out}=\frac{99}{109}\cdot11\,v_2-10\,v_1=9.99083\,v_2-10\,v_1$$

**Step 2.** For $v_1=v_2=v_{cm}$: $A_{cm}=9.99083-10=-0.00917$. Times 5 V this gives $-45.9$ mV.`]),
    part([r`Berapa CMRR rangkaian ini dalam dB?`, r`What is the CMRR of this circuit in dB?`], 'dB', 20 * log10((0.5 * (10 + (99 / 109) * 11)) / (10 - (99 / 109) * 11)), [r`Untuk $v_{cm}=0$, $v_2=\frac{v_d}2$ dan $v_1=-\frac{v_d}2$, jadi $A_d=\frac12(9.99083+10)=9.995$. Maka
$$\text{CMRR}=20\log\frac{9.995}{0.00917}=60.7\ \text{dB}$$
Op-ampnya ideal, jadi batas ini seluruhnya berasal dari resistornya.`, r`For $v_{cm}=0$, $v_2=\frac{v_d}2$ and $v_1=-\frac{v_d}2$, so $A_d=\frac12(9.99083+10)=9.995$. Hence
$$\text{CMRR}=20\log\frac{9.995}{0.00917}=60.7\ \text{dB}$$
The op-amp is ideal, so this limit comes entirely from the resistors.`]),
    part([r`Berapa keluaran totalnya?`, r`What is the total output?`], 'V', 5 * ((99 / 109) * 11 - 10) + 0.0025 * (10 + (99 / 109) * 11), [r`$v_{out}=9.995\cdot5\ \text{mV}-45.9\ \text{mV}=4.1$ mV. Seharusnya 50 mV.

Lebih dari 90% sinyalnya tertutup oleh kesalahan 1% pada satu resistor. Karena itu penguat instrumentasi memakai resistor yang disetel dengan laser di dalam satu chip.`, r`$v_{out}=9.995\cdot5\ \text{mV}-45.9\ \text{mV}=4.1$ mV. It should be 50 mV.

More than 90% of the signal is hidden by a 1% error in one resistor. This is why instrumentation amplifiers use laser-trimmed resistors inside a single chip.`], 0.01)),

  exam('fotodioda', 'umpan-balik', 40, ['Penguat fotodioda yang hampir berosilasi', 'A photodiode amplifier close to oscillation'],
    [r`Fotodioda mengubah cahaya menjadi arus yang sangat kecil, $I_{ph}$. **Penguat transimpedansi** mengubah arus itu menjadi tegangan: arusnya dipaksa lewat resistor $R_f=1$ MΩ di antara keluaran dan masukan inverting op-amp. Masukan non-inverting dihubungkan ke ground.

Fotodioda dan masukan op-amp punya kapasitansi. Jumlahnya digambarkan sebagai $C_{in}=10$ pF dari masukan inverting ke ground. Kapasitansi ini bisa membuat rangkaiannya tidak stabil.

Op-ampnya tidak ideal: penguatannya turun dengan frekuensi sebagai $A(s)=\frac{\omega_t}s$. Di sini $\frac{\omega_t}{2\pi}=10$ MHz, yang disebut hasil kali penguatan dan lebar pita (**GBW**).

**Penguatan loop** $T(s)$ adalah penguatan yang dialami sinyal setelah satu kali mengelilingi loop, dari masukan op-amp ke keluaran dan kembali lewat $R_f$. **Margin fase** adalah 180° dikurangi ketertinggalan fase $T$ pada frekuensi saat $|T|=1$. Margin yang dekat nol berarti rangkaiannya hampir berosilasi; sekitar 45° ke atas dianggap baik.

Pada bagian (a) dan (b) $C_f$ belum terpasang. Pada bagian (c) dan (d) kapasitor kecil $C_f$ dipasang paralel dengan $R_f$.`,
    r`A photodiode turns light into a very small current, $I_{ph}$. A **transimpedance amplifier** turns this current into a voltage: the current is forced through a resistor $R_f=1$ MΩ between the output and the inverting input of an op-amp. The non-inverting input is grounded.

The photodiode and the op-amp input have capacitance. Their sum is drawn as $C_{in}=10$ pF from the inverting input to ground. This capacitance can make the circuit unstable.

The op-amp is not ideal: its gain falls with frequency as $A(s)=\frac{\omega_t}s$. Here $\frac{\omega_t}{2\pi}=10$ MHz, which is called the gain-bandwidth product (**GBW**).

The **loop gain** $T(s)$ is the gain a signal experiences after going round the loop once, from the op-amp input to the output and back through $R_f$. The **phase margin** is 180° minus the phase lag of $T$ at the frequency where $|T|=1$. A margin near zero means that the circuit is close to oscillating; about 45° or more is considered good.

In parts (a) and (b) $C_f$ is not yet present. In parts (c) and (d) a small capacitor $C_f$ is connected in parallel with $R_f$.`],
    { els: [el('I', [0, 1], [0, 3], 'I_{ph}'), el('C', [1.6, 1], [1.6, 3], 'C_{in}', '10 pF'), ...w([0, 1], [3.6, 1]), ...w([0, 3], [1.6, 3]), ...gnd([0.8, 3]), ...w([2.8, 1], [2.8, -1.5]), el('R', [2.8, -0.3], [6.4, -0.3], 'R_f', '1 MΩ'), el('C', [2.8, -1.5], [6.4, -1.5], 'C_f'), ...w([6.4, -1.5], [6.4, 1.5]), { k: 'O', at: [3.6, 1] }, ...w([3.6, 2], [3.2, 2], [3.2, 3]), ...gnd([3.2, 3]), ...w([5.6, 1.5], [7, 1.5]), { k: 'term', at: [7, 1.5], t: 'v_{out}' }, ...dots([1.6, 1], [2.8, 1], [2.8, -0.3], [6.4, -0.3], [6.4, 1.5])] },
    [r`Bagian keluaran yang kembali ke masukan diberikan pembagi tegangan dari $R_f\parallel C_f$ dan $C_{in}$. Hasilnya $T(s)=\dfrac{\omega_t}s\cdot\dfrac{1+sR_fC_f}{1+sR_f(C_{in}+C_f)}$.`, r`The part of the output that returns to the input is given by the voltage divider of $R_f\parallel C_f$ and $C_{in}$. The result is $T(s)=\dfrac{\omega_t}s\cdot\dfrac{1+sR_fC_f}{1+sR_f(C_{in}+C_f)}$.`],
    part([r`Tanpa $C_f$, pada frekuensi berapa $|T|=1$?`, r`Without $C_f$, at which frequency is $|T|=1$?`], 'Hz', wBare / (2 * PI), [r`**Langkah 1.** Dengan $C_f=0$: $|T|=\frac{\omega_t}{\omega\sqrt{1+(\omega R_fC_{in})^2}}$, dengan $R_fC_{in}=10^{-5}$ s dan $\omega_t=6.28\times10^7$ rad/s.

**Langkah 2.** Dugaan $\omega R_fC_{in}\gg1$ menyederhanakannya menjadi $\omega^2R_fC_{in}=\omega_t$:
$$\omega_i=\sqrt{\frac{\omega_t}{R_fC_{in}}}=2.51\times10^6\ \text{rad/s}$$

**Langkah 3.** Periksa: $\omega_iR_fC_{in}=25.1$, memang jauh lebih besar daripada 1. Frekuensinya $\frac{\omega_i}{2\pi}=399$ kHz.`, r`**Step 1.** With $C_f=0$: $|T|=\frac{\omega_t}{\omega\sqrt{1+(\omega R_fC_{in})^2}}$, with $R_fC_{in}=10^{-5}$ s and $\omega_t=6.28\times10^7$ rad/s.

**Step 2.** The guess $\omega R_fC_{in}\gg1$ simplifies this to $\omega^2R_fC_{in}=\omega_t$:
$$\omega_i=\sqrt{\frac{\omega_t}{R_fC_{in}}}=2.51\times10^6\ \text{rad/s}$$

**Step 3.** Check: $\omega_iR_fC_{in}=25.1$, indeed much larger than 1. The frequency is $\frac{\omega_i}{2\pi}=399$ kHz.`]),
    part([r`Berapa margin fasenya tanpa $C_f$?`, r`What is the phase margin without $C_f$?`], '°', ((PI / 2 - atan(wBare * tauIn)) * 180) / PI, [r`Faktor $\frac{\omega_t}s$ memberi ketertinggalan 90°, dan kutub di masukan memberi $\arctan(25.1)=87.7°$. Marginnya $180°-90°-87.7°=2.3°$. Rangkaian ini praktis sebuah osilator: gangguan kecil membuatnya berdering lama.`, r`The factor $\frac{\omega_t}s$ contributes a lag of 90°, and the pole at the input $\arctan(25.1)=87.7°$. The margin is $180°-90°-87.7°=2.3°$. This circuit is practically an oscillator: a small disturbance makes it ring for a long time.`], 0.03),
    part([r`$C_f$ menambah sebuah nol di $\omega=\frac1{R_fC_f}$. Berapa $C_f$ supaya nol itu tepat di $\omega_i$, yaitu frekuensi sudut dari bagian (a)?`, r`$C_f$ adds a zero at $\omega=\frac1{R_fC_f}$. What $C_f$ puts this zero exactly at $\omega_i$, the angular frequency from part (a)?`], 'F', cf, [r`$C_f=\frac1{\omega_iR_f}=\frac1{2.51\times10^6\cdot10^6}=0.399$ pF. Nilai ini sangat kecil. Kapasitansi yang tidak disengaja di antara dua jalur papan rangkaian bisa sebesar itu juga, jadi tata letaknya harus hati-hati.`, r`$C_f=\frac1{\omega_iR_f}=\frac1{2.51\times10^6\cdot10^6}=0.399$ pF. This is very small. The unintended capacitance between two tracks of a circuit board can be just as large, so the layout needs care.`]),
    part([r`Berapa margin fasenya dengan $C_f$ itu?`, r`What is the phase margin with that $C_f$?`], '°', tiaPm, [r`**Langkah 1.** Nolnya memberi tambahan fase 45° di $\omega_i$, tetapi juga menaikkan $|T|$, jadi frekuensi saat $|T|=1$ ikut bergeser. Tulis $y=\left(\frac\omega{\omega_i}\right)^2$. Karena $C_f\ll C_{in}$, syarat $|T|=1$ kira-kira
$$y=\sqrt{1+y}\quad\Rightarrow\quad y^2-y-1=0\quad\Rightarrow\quad y=1.618$$
Jadi $\omega\approx1.27\,\omega_i$.

**Langkah 2.** Marginnya $90°+\arctan1.27-\arctan\left(\omega R_f(C_{in}+C_f)\right)\approx90°+51.8°-88.3°=53.6°$.

Dengan syarat yang lengkap, dihitung secara numerik, hasilnya 52,8°.`, r`**Step 1.** The zero adds 45° of phase at $\omega_i$, but it also raises $|T|$, so the frequency at which $|T|=1$ shifts too. Write $y=\left(\frac\omega{\omega_i}\right)^2$. As $C_f\ll C_{in}$, the condition $|T|=1$ is roughly
$$y=\sqrt{1+y}\quad\Rightarrow\quad y^2-y-1=0\quad\Rightarrow\quad y=1.618$$
So $\omega\approx1.27\,\omega_i$.

**Step 2.** The margin is $90°+\arctan1.27-\arctan\left(\omega R_f(C_{in}+C_f)\right)\approx90°+51.8°-88.3°=53.6°$.

With the full condition, solved numerically, the result is 52.8°.`], 0.03)),

  exam('tiga-kutub', 'umpan-balik', 35, ['Menstabilkan penguat dengan tiga kutub', 'Stabilising an amplifier with three poles'],
    [r`Sebuah penguat punya penguatan $A_0=10^4$ pada frekuensi rendah. Setiap tahap di dalamnya menambah satu **kutub**, yaitu frekuensi di mana penguatannya mulai turun dan fasenya mulai tertinggal. Ketiga kutubnya di $f_1=100$ kHz, $f_2=1$ MHz, dan $f_3=10$ MHz:
$$A(jf)=\frac{A_0}{\left(1+j\frac f{f_1}\right)\left(1+j\frac f{f_2}\right)\left(1+j\frac f{f_3}\right)}$$

Bagian $\beta$ dari keluarannya dikembalikan ke masukan inverting lewat dua resistor. **Penguatan loop** $T=\beta A$, dan pada frekuensi rendah penguatan seluruh rangkaian mendekati $\frac1\beta$.

Umpan balik yang seharusnya negatif menjadi positif kalau penguat menambah ketertinggalan 180°. Kalau pada frekuensi itu $|T|\ge1$, rangkaiannya berosilasi. **Margin fase** adalah 180° dikurangi ketertinggalan fase $T$ pada frekuensi saat $|T|=1$.

**Kompensasi kutub dominan** berarti menurunkan kutub pertama dengan sengaja, sehingga $|T|$ sudah turun sampai 1 sebelum kedua kutub lain menambah banyak ketertinggalan.`,
    r`An amplifier has a gain of $A_0=10^4$ at low frequency. Each of its stages adds a **pole**, a frequency at which the gain starts to fall and the phase to lag. The three poles are at $f_1=100$ kHz, $f_2=1$ MHz and $f_3=10$ MHz:
$$A(jf)=\frac{A_0}{\left(1+j\frac f{f_1}\right)\left(1+j\frac f{f_2}\right)\left(1+j\frac f{f_3}\right)}$$

A fraction $\beta$ of its output is returned to the inverting input through two resistors. The **loop gain** is $T=\beta A$, and at low frequency the gain of the whole circuit approaches $\frac1\beta$.

Feedback that should be negative becomes positive if the amplifier adds a lag of 180°. If $|T|\ge1$ at that frequency, the circuit oscillates. The **phase margin** is 180° minus the phase lag of $T$ at the frequency where $|T|=1$.

**Dominant-pole compensation** means lowering the first pole on purpose, so that $|T|$ has fallen to 1 before the other two poles add much lag.`],
    { netlist: 'V1 in 0 1\nR1 in a 1k\nC1 a 0 1.591549n\nE2 b 0 a 0 1\nR2 b c 1k\nC2 c 0 159.1549p\nE3 d 0 c 0 1\nR3 d e 1k\nC3 e 0 15.91549p', omega: 2 * PI * sqrt(11.1) * 1e6 },
    [r`Kalikan ketiga faktor $\left(1+j\frac f{f_i}\right)$. Ketertinggalan 180° berarti hasil kalinya nyata dan negatif, jadi bagian imajinernya nol.`, r`Multiply out the three factors $\left(1+j\frac f{f_i}\right)$. A lag of 180° means that the product is real and negative, so its imaginary part is zero.`],
    part([r`Pada frekuensi berapa ketertinggalan fasenya tepat 180°?`, r`At which frequency is the phase lag exactly 180°?`], 'Hz', sqrt(11.1) * 1e6, [r`Bagian imajiner hasil kali itu adalah $f\left(\frac1{f_1}+\frac1{f_2}+\frac1{f_3}\right)-\frac{f^3}{f_1f_2f_3}$. Samakan dengan nol dan bagi dengan $f$:
$$f^2=f_1f_2+f_1f_3+f_2f_3=0.1+1+10=11.1\ \text{MHz}^2$$
Jadi $f=3.33$ MHz.`, r`The imaginary part of this product is $f\left(\frac1{f_1}+\frac1{f_2}+\frac1{f_3}\right)-\frac{f^3}{f_1f_2f_3}$. Set it to zero and divide by $f$:
$$f^2=f_1f_2+f_1f_3+f_2f_3=0.1+1+10=11.1\ \text{MHz}^2$$
So $f=3.33$ MHz.`]),
    part([r`Berapa nilai $\beta$ terbesar yang masih stabil?`, r`What is the largest $\beta$ that is still stable?`], '', (11.1 * 11.1 - 1) / 1e4, [r`Bagian nyata hasil kalinya pada frekuensi itu, dalam MHz:
$$1-f^2\,\frac{f_1+f_2+f_3}{f_1f_2f_3}=1-11.1\cdot11.1=-122.2$$
Jadi $|A|=\frac{10^4}{122.2}$, dan syarat $\beta|A|<1$ memberi $\beta<0.01222$.

Artinya penguat ini tidak bisa dipakai untuk penguatan di bawah $\frac1\beta=82$ tanpa kompensasi.`, r`The real part of the product at that frequency, in MHz:
$$1-f^2\,\frac{f_1+f_2+f_3}{f_1f_2f_3}=1-11.1\cdot11.1=-122.2$$
So $|A|=\frac{10^4}{122.2}$, and the condition $\beta|A|<1$ gives $\beta<0.01222$.

This means that the amplifier cannot be used for gains below $\frac1\beta=82$ without compensation.`]),
    part([r`Kita membutuhkan $\beta=0.1$ dengan margin fase 45°. Ke frekuensi berapa kutub pertama harus diturunkan? Kedua kutub lain tidak berubah.`, r`We need $\beta=0.1$ with a phase margin of 45°. To what frequency must the first pole be lowered? The other two poles do not change.`], 'Hz', (comp * 1e6 * sqrt(1 + comp ** 2) * sqrt(1 + comp ** 2 / 100)) / 1000, [r`**Langkah 1.** Kutub yang baru, $f_d$, jauh di bawah frekuensi saat $|T|=1$, jadi ia menyumbang 90°. Untuk margin 45° kedua kutub lain boleh menyumbang 45°, dengan $f$ dalam MHz:
$$\arctan f+\arctan\frac f{10}=45°$$

**Langkah 2.** Ambil tangen kedua ruas: $\frac{1.1f}{1-0.1f^2}=1$, jadi $0.1f^2+1.1f-1=0$ dan $f=0.844$ MHz.

**Langkah 3.** Pada frekuensi itu $|T|=1$. $\beta A_0=1000$, dan faktor pertama kira-kira $\frac f{f_d}$:
$$\frac{1000\,f_d}{f}\cdot\frac1{\sqrt{1+f^2}\sqrt{1+f^2/100}}=1\quad\Rightarrow\quad f_d=\frac{0.844\cdot1.309\cdot1.004}{1000}\ \text{MHz}=1.11\ \text{kHz}$$

Kutub pertama turun 90 kali. Itu harga kestabilannya.`, r`**Step 1.** The new pole $f_d$ is far below the frequency at which $|T|=1$, so it contributes 90°. For a margin of 45° the other two poles may contribute 45°, with $f$ in MHz:
$$\arctan f+\arctan\frac f{10}=45°$$

**Step 2.** Take the tangent of both sides: $\frac{1.1f}{1-0.1f^2}=1$, so $0.1f^2+1.1f-1=0$ and $f=0.844$ MHz.

**Step 3.** At that frequency $|T|=1$. $\beta A_0=1000$, and the first factor is about $\frac f{f_d}$:
$$\frac{1000\,f_d}{f}\cdot\frac1{\sqrt{1+f^2}\sqrt{1+f^2/100}}=1\quad\Rightarrow\quad f_d=\frac{0.844\cdot1.309\cdot1.004}{1000}\ \text{MHz}=1.11\ \text{kHz}$$

The first pole drops by a factor of 90. That is the price of stability.`])),

  exam('relaksasi', 'nonlinear', 30, ['Osilator relaksasi dengan catu daya yang tidak sama', 'A relaxation oscillator with unequal supplies'],
    [r`Op-amp di sini dipakai sebagai **pembanding**. Keluarannya hanya punya dua nilai: $+12$ V kalau masukan non-inverting lebih tinggi daripada masukan inverting, dan $-6$ V kalau lebih rendah. Kedua nilai itu tidak sama besar karena catu dayanya tidak sama.

Keluaran $v_{out}$ mengisi kapasitor $C=100$ nF lewat $R=10$ kΩ. Tegangan kapasitor $v_C$ masuk ke masukan inverting. Masukan non-inverting mendapat sebagian dari keluaran lewat pembagi $R_1=20$ kΩ dan $R_2=10$ kΩ ke ground, jadi $\frac{v_{out}}3$. Nilai itu menjadi **ambang**: begitu $v_C$ melewatinya, keluarannya berpindah, dan ambangnya ikut berpindah.

Dengan cara ini keluarannya terus berpindah-pindah tanpa sinyal masukan. Anggap perpindahannya seketika, masukan op-amp tidak menarik arus, dan osilasinya sudah berlangsung lama.`,
    r`Here the op-amp is used as a **comparator**. Its output has only two values: $+12$ V when the non-inverting input is higher than the inverting one, and $-6$ V when it is lower. The two values are unequal because the supplies are.

The output $v_{out}$ charges a capacitor $C=100$ nF through $R=10$ kΩ. The capacitor voltage $v_C$ goes to the inverting input. The non-inverting input receives part of the output through the divider $R_1=20$ kΩ and $R_2=10$ kΩ to ground, so $\frac{v_{out}}3$. That value is the **threshold**: as soon as $v_C$ passes it, the output switches, and the threshold switches with it.

In this way the output keeps switching without any input signal. Take the switching as instantaneous, the op-amp inputs as drawing no current, and the oscillation as having gone on for a long time.`],
    { els: [el('C', [1.8, 1], [1.8, 3], 'C', '100 nF', { side: -1 }), ...gnd([1.8, 3]), ...w([1.8, 1], [3.8, 1]), ...w([2.6, 1], [2.6, -0.3]), el('R', [2.6, -0.3], [6.4, -0.3], 'R', '10 kΩ'), ...w([6.4, -0.3], [6.4, 3.2]), { k: 'O', at: [3.8, 1] }, ...w([5.8, 1.5], [7, 1.5]), { k: 'term', at: [7, 1.5], t: 'v_{out}' }, ...w([3.8, 2], [3.4, 2], [3.4, 3.2]), el('R', [3.4, 3.2], [6.4, 3.2], 'R_1', '20 kΩ'), el('R', [3.4, 3.2], [3.4, 5.2], 'R_2', '10 kΩ'), ...gnd([3.4, 5.2]), ...dots([2.6, 1], [6.4, 1.5], [3.4, 3.2])] },
    [r`Ambangnya $+4$ V dan $-2$ V. Hitung waktu naik dan waktu turun kapasitor secara terpisah, dengan $v(t)=v_\infty+(v_0-v_\infty)e^{-t/RC}$.`, r`The thresholds are $+4$ V and $-2$ V. Compute the rising and the falling time of the capacitor separately, with $v(t)=v_\infty+(v_0-v_\infty)e^{-t/RC}$.`],
    part([r`Berapa frekuensi osilasinya?`, r`What is the oscillation frequency?`], 'Hz', 1000 / (log(14 / 8) + log(2.5)), [r`**Langkah 1.** $RC=1$ ms. Selama keluaran $+12$ V, kapasitor naik dari $-2$ V menuju 12 V dan berhenti di $+4$ V. Jaraknya ke tujuan mengecil dari 14 V menjadi 8 V:
$$t_H=RC\ln\frac{14}8=0.560\ \text{ms}$$

**Langkah 2.** Selama keluaran $-6$ V, kapasitor turun dari $+4$ V menuju $-6$ V dan berhenti di $-2$ V. Jaraknya mengecil dari 10 V menjadi 4 V:
$$t_L=RC\ln\frac{10}4=0.916\ \text{ms}$$

**Langkah 3.** $T=1.476$ ms, jadi $f=678$ Hz.`, r`**Step 1.** $RC=1$ ms. While the output is $+12$ V, the capacitor rises from $-2$ V towards 12 V and stops at $+4$ V. Its distance to the target shrinks from 14 V to 8 V:
$$t_H=RC\ln\frac{14}8=0.560\ \text{ms}$$

**Step 2.** While the output is $-6$ V, the capacitor falls from $+4$ V towards $-6$ V and stops at $-2$ V. The distance shrinks from 10 V to 4 V:
$$t_L=RC\ln\frac{10}4=0.916\ \text{ms}$$

**Step 3.** $T=1.476$ ms, so $f=678$ Hz.`]),
    part([r`Berapa **siklus kerja** keluarannya, yaitu bagian waktu, dalam persen, saat keluarannya $+12$ V?`, r`What is the **duty cycle** of the output, the fraction of time, in percent, during which it is $+12$ V?`], '%', (100 * log(14 / 8)) / (log(14 / 8) + log(2.5)), [r`$D=\frac{t_H}{t_H+t_L}=\frac{0.560}{1.476}=37.9\%$. Catu daya positif yang lebih besar mengisi kapasitor lebih cepat, jadi keluarannya lebih sebentar di $+12$ V.`, r`$D=\frac{t_H}{t_H+t_L}=\frac{0.560}{1.476}=37.9\%$. The larger positive supply charges the capacitor faster, so the output spends less time at $+12$ V.`]),
    part([r`Berapa tegangan rata-rata kapasitor?`, r`What is the average capacitor voltage?`], 'V', (18 * log(14 / 8)) / (log(14 / 8) + log(2.5)) - 6, [r`Dalam keadaan periodik, muatan kapasitor sama di awal dan akhir setiap periode, jadi arus rata-ratanya nol. Arus itu juga arus di $R$, jadi tegangan rata-rata $R$ nol. Maka rata-rata $v_C$ sama dengan rata-rata $v_{out}$:
$$\bar v_C=12D-6(1-D)=12\cdot0.379-6\cdot0.621=0.825\ \text{V}$$
Tidak ada integral yang dibutuhkan.`, r`In the periodic state the charge of the capacitor is the same at the beginning and the end of every period, so its average current is zero. That current is also the current in $R$, so the average voltage of $R$ is zero. Hence the average of $v_C$ equals the average of $v_{out}$:
$$\bar v_C=12D-6(1-D)=12\cdot0.379-6\cdot0.621=0.825\ \text{V}$$
No integral is needed.`])),
];

const rw = (VT * log(100)) / 10e-6;
const io2 = root((i) => i * rw - VT * log(2e-3 / i), 1e-7, 1e-3);
const vb = (12 * 10) / 57; const rb = par(47e3, 10e3);
const ib = (vb - 0.7) / (rb + 101e3); const ic = 100 * ib;
const rpi = (100 * VT) / ic;
const rin = par(rb, rpi + 101 * 100);
const a1 = 200e-15 * 1e4 + 20e-15 * (1e4 * 21 + 5e3) + 5e3 * 100e-15;
const a2 = 5e7 * (200e-15 * 20e-15 + 200e-15 * 100e-15 + 20e-15 * 100e-15);
const pole = (sign) => (a1 + sign * sqrt(a1 * a1 - 4 * a2)) / (2 * a2) / (2 * PI);

export const DEVICES = [
  exam('widlar', 'transistor', 30, ['Sumber arus Widlar', 'The Widlar current source'],
    [r`Di dalam chip kita sering membutuhkan arus tetap yang sangat kecil, di sini $I_o=10$ µA. **Cermin arus** biasa menyalin arus acuan, tetapi untuk arus sekecil itu dibutuhkan resistor yang sangat besar. Widlar menemukan cara memakai resistor yang jauh lebih kecil.

Arus acuan $I_{ref}=1$ mA masuk ke transistor $Q_1$, yang kolektornya disambung ke basisnya. Basis $Q_2$ terhubung ke basis yang sama. Emitor $Q_1$ langsung di ground, sedangkan emitor $Q_2$ ke ground lewat resistor $R_E$. Arus keluarannya $I_o$, yaitu arus kolektor $Q_2$.

Kedua transistor identik dan bekerja aktif, jadi arus kolektornya mengikuti
$$I_C=I_Se^{V_{BE}/V_T}$$
dengan $I_S$ yang sama untuk keduanya dan $V_T=25.85$ mV tegangan termal. Arus basis diabaikan.`,
    r`Inside a chip we often need a very small constant current, here $I_o=10$ µA. An ordinary **current mirror** copies a reference current, but for such a small current it needs a very large resistor. Widlar found a way to use a much smaller one.

The reference current $I_{ref}=1$ mA enters transistor $Q_1$, whose collector is joined to its base. The base of $Q_2$ is connected to the same base. The emitter of $Q_1$ is directly at ground, while the emitter of $Q_2$ goes to ground through a resistor $R_E$. The output current is $I_o$, the collector current of $Q_2$.

The two transistors are identical and active, so their collector currents follow
$$I_C=I_Se^{V_{BE}/V_T}$$
with the same $I_S$ for both and $V_T=25.85$ mV the thermal voltage. Base currents are neglected.`],
    { els: [el('I', [1, -1.4], [1, 1], 'I_{ref}'), { k: 'Q', at: [2, 2], flip: true, t: 'Q_1' }, ...w([1, 1], [2, 1], [2, 2], [3.2, 2]), ...gnd([1, 3]), { k: 'Q', at: [3.2, 2], t: 'Q_2' }, ...w([4.2, 1], [4.2, -0.6]), { k: 'i', at: [4.2, 0], dir: 'd', t: 'I_o' }, el('R', [4.2, 3], [4.2, 5], 'R_E'), ...gnd([4.2, 5]), ...dots([1, 1], [2, 2])],
      netlist: 'I1 0 x 1m\nD1 x 0\nE1 y 0 x 0 1\nD2 y z\nRE z 0 11.9044k' },
    [r`Tulis KVL dari ground lewat kedua sambungan basis-emitor: $V_{BE1}=V_{BE2}+I_oR_E$. Nyatakan kedua $V_{BE}$ dengan logaritma, maka $I_S$ hilang.`, r`Write KVL from ground through both base-emitter junctions: $V_{BE1}=V_{BE2}+I_oR_E$. Express both $V_{BE}$ with logarithms, and $I_S$ drops out.`],
    part([r`Berapa $R_E$ yang dibutuhkan?`, r`What $R_E$ is needed?`], 'Ω', rw, [r`**Langkah 1.** Dari rumus arusnya $V_{BE}=V_T\ln\frac{I_C}{I_S}$. Maka
$$I_oR_E=V_{BE1}-V_{BE2}=V_T\ln\frac{I_{ref}}{I_o}$$

**Langkah 2.** $R_E=\frac{25.85\ \text{mV}\cdot\ln100}{10\ \text{µA}}=11.9$ kΩ.

Sebagai pembanding, cermin arus biasa dengan catu daya beberapa volt membutuhkan resistor ratusan kilo-ohm untuk arus acuan 10 µA.`, r`**Step 1.** From the current formula $V_{BE}=V_T\ln\frac{I_C}{I_S}$. Hence
$$I_oR_E=V_{BE1}-V_{BE2}=V_T\ln\frac{I_{ref}}{I_o}$$

**Step 2.** $R_E=\frac{25.85\ \text{mV}\cdot\ln100}{10\ \text{µA}}=11.9$ kΩ.

For comparison, an ordinary mirror with a supply of a few volts needs a resistor of hundreds of kilo-ohms for a 10 µA reference.`]),
    part([r`$I_{ref}$ naik menjadi 2 mA, sedangkan $R_E$ tetap. Berapa $I_o$ sekarang?`, r`$I_{ref}$ rises to 2 mA while $R_E$ stays the same. What is $I_o$ now?`], 'A', io2, [r`Persamaannya $I_oR_E=V_T\ln\frac{2\ \text{mA}}{I_o}$. $I_o$ muncul di dalam dan di luar logaritma, jadi tidak ada rumus sederhana. Selesaikan dengan **iterasi**: masukkan dugaan di ruas kanan, hitung $I_o$, dan ulangi.

Mulai dari 10 µA hasilnya 11,5, lalu 11,20, lalu 11,26, dan mendekati 11,25 µA. Arus acuannya naik 100%, tetapi keluarannya hanya 12,5%.`, r`The equation is $I_oR_E=V_T\ln\frac{2\ \text{mA}}{I_o}$. $I_o$ appears inside and outside the logarithm, so there is no simple formula. Solve it by **iteration**: insert a guess on the right, compute $I_o$, and repeat.

Starting from 10 µA the results are 11.5, then 11.20, then 11.26, approaching 11.25 µA. The reference rises by 100%, but the output by only 12.5%.`]),
    part([r`**Sensitivitas** $\dfrac{dI_o/I_o}{dI_{ref}/I_{ref}}$ menyatakan berapa persen $I_o$ berubah untuk setiap persen perubahan $I_{ref}$. Berapa nilainya pada titik kerja semula?`, r`The **sensitivity** $\dfrac{dI_o/I_o}{dI_{ref}/I_{ref}}$ says by how many percent $I_o$ changes for each percent of change in $I_{ref}$. What is it at the original operating point?`], '', 1 / (1 + log(100)), [r`Turunkan $I_oR_E=V_T(\ln I_{ref}-\ln I_o)$:
$$R_E\,dI_o=V_T\left(\frac{dI_{ref}}{I_{ref}}-\frac{dI_o}{I_o}\right)\quad\Rightarrow\quad\frac{dI_o}{I_o}\left(1+\frac{I_oR_E}{V_T}\right)=\frac{dI_{ref}}{I_{ref}}$$
Pada titik kerja semula $\frac{I_oR_E}{V_T}=\ln100=4.605$, jadi sensitivitasnya $\frac1{5.605}=0.178$.`, r`Differentiate $I_oR_E=V_T(\ln I_{ref}-\ln I_o)$:
$$R_E\,dI_o=V_T\left(\frac{dI_{ref}}{I_{ref}}-\frac{dI_o}{I_o}\right)\quad\Rightarrow\quad\frac{dI_o}{I_o}\left(1+\frac{I_oR_E}{V_T}\right)=\frac{dI_{ref}}{I_{ref}}$$
At the original operating point $\frac{I_oR_E}{V_T}=\ln100=4.605$, so the sensitivity is $\frac1{5.605}=0.178$.`]),
    part([r`Sumber arus yang baik punya hambatan keluaran yang besar. Berapa hambatan yang terlihat di kolektor $Q_2$ pada titik kerja semula? Tegangan Early $V_A=100$ V, $\beta$ sangat besar, dan basisnya dianggap bertegangan tetap.`, r`A good current source has a large output resistance. What resistance is seen at the collector of $Q_2$ at the original operating point? The Early voltage is $V_A=100$ V, $\beta$ is very large, and the base is taken to be at a constant voltage.`], 'Ω', 1e7 * (1 + log(100)) + rw, [r`**Langkah 1.** Model sinyal kecilnya punya $r_o=\frac{V_A}{I_o}=10$ MΩ dan $g_m=\frac{I_o}{V_T}$, jadi $g_mR_E=\ln100=4.605$.

**Langkah 2.** Masukkan arus uji $i$ di kolektor. Arus itu lewat $R_E$, jadi emitornya naik $iR_E$ dan $v_{be}=-iR_E$. Sumber $g_mv_{be}$ mendorong $g_mR_Ei$ ke atas, sehingga $r_o$ harus membawa $i(1+g_mR_E)$.

**Langkah 3.** Jumlah tegangannya
$$R_{out}=r_o(1+g_mR_E)+R_E=10\ \text{MΩ}\cdot5.605+0.012\ \text{MΩ}=56.1\ \text{MΩ}$$`, r`**Step 1.** The small-signal model has $r_o=\frac{V_A}{I_o}=10$ MΩ and $g_m=\frac{I_o}{V_T}$, so $g_mR_E=\ln100=4.605$.

**Step 2.** Feed a test current $i$ into the collector. It passes through $R_E$, so the emitter rises by $iR_E$ and $v_{be}=-iR_E$. The source $g_mv_{be}$ pushes $g_mR_Ei$ upward, so $r_o$ must carry $i(1+g_mR_E)$.

**Step 3.** The sum of the voltages gives
$$R_{out}=r_o(1+g_mR_E)+R_E=10\ \text{MΩ}\cdot5.605+0.012\ \text{MΩ}=56.1\ \text{MΩ}$$`])),

  exam('common-emitter', 'transistor', 40, ['Penguat common-emitter dari titik kerja sampai penguatan', 'A common-emitter amplifier from bias to gain'],
    [r`Sebuah penguat dengan satu transistor bipolar mendapat catu daya 12 V. Basisnya mendapat tegangan dari pembagi $R_1=47$ kΩ (ke 12 V) dan $R_2=10$ kΩ (ke ground). Kolektornya ke 12 V lewat $R_C=4.7$ kΩ. Emitornya ke ground lewat dua resistor seri, $R_{E1}=100$ Ω di atas dan $R_{E2}=900$ Ω di bawah. Kapasitor $C_E$ terpasang paralel dengan $R_{E2}$ saja.

Sinyal $v_s$ datang dari sumber dengan hambatan dalam $R_s=1$ kΩ lewat $C_1$ ke basis. Keluarannya diambil dari kolektor lewat $C_2$ ke beban $R_L=10$ kΩ, dan tegangan beban disebut $v_o$.

Semua kapasitor cukup besar: untuk DC mereka rangkaian terbuka, dan untuk sinyal mereka seperti kawat. Transistornya punya $\beta=100$ dan $V_{BE}=0.7$ V, dengan $V_T=25.85$ mV. Pengaruh $r_o$ diabaikan.

Rangkaiannya dianalisis dalam dua langkah: dulu **titik kerja** DC tanpa sinyal, lalu sinyal kecil di sekitar titik kerja itu, dengan catu daya sebagai ground.`,
    r`An amplifier with one bipolar transistor runs from a 12 V supply. Its base gets its voltage from the divider $R_1=47$ kΩ (to 12 V) and $R_2=10$ kΩ (to ground). The collector goes to 12 V through $R_C=4.7$ kΩ. The emitter goes to ground through two resistors in series, $R_{E1}=100$ Ω above and $R_{E2}=900$ Ω below. The capacitor $C_E$ is in parallel with $R_{E2}$ only.

The signal $v_s$ comes from a source of internal resistance $R_s=1$ kΩ through $C_1$ to the base. The output is taken from the collector through $C_2$ to a load $R_L=10$ kΩ, and the load voltage is called $v_o$.

All capacitors are large enough: for DC they are open circuits, and for the signal they are like wires. The transistor has $\beta=100$ and $V_{BE}=0.7$ V, with $V_T=25.85$ mV. The effect of $r_o$ is neglected.

The circuit is analysed in two steps: first the DC **operating point** without a signal, then small signals around that point, with the supply acting as ground.`],
    { els: [{ k: 'dot', at: [2.6, -2.2], t: '12 V' }, ...w([2.6, -2.2], [5, -2.2]), el('R', [2.6, -2.2], [2.6, 0], 'R_1', '47 kΩ', { side: -1 }), el('R', [2.6, 0], [2.6, 3.2], 'R_2', '10 kΩ', { side: -1 }), ...gnd([2.6, 3.2]), ...w([2.6, 0], [4, 0]), { k: 'Q', at: [4, 0] }, el('R', [5, -2.2], [5, -1], 'R_C', '4.7 kΩ'), el('R', [5, 1], [5, 2.6], 'R_{E1}', '100 Ω', { side: -1 }), el('R', [5, 2.6], [5, 4.4], 'R_{E2}', '900 Ω', { side: -1 }), ...w([5, 2.6], [6.4, 2.6]), el('C', [6.4, 2.6], [6.4, 4.4], 'C_E'), ...w([5, 4.4], [6.4, 4.4]), ...gnd([5.7, 4.4]), el('C', [2.6, 0], [0.8, 0], 'C_1', null, { side: -1 }), el('R', [0.8, 0], [-1.2, 0], 'R_s', '1 kΩ'), { k: 'term', at: [-1.2, 0], t: 'v_s' }, ...w([5, -1], [6, -1]), el('C', [6, -1], [7.6, -1], 'C_2'), el('R', [7.6, -1], [7.6, 1], 'R_L', '10 kΩ'), ...gnd([7.6, 1]), ...dots([2.6, 0], [5, -1], [5, 2.6], [7.6, -1])] },
    [r`Untuk titik kerja, ganti pembagi di basis dengan rangkaian Thévenin. Dilihat dari basis, resistor emitor tampak $(\beta+1)$ kali lebih besar. Untuk sinyal, $C_E$ menghubung singkat $R_{E2}$, jadi hanya $R_{E1}$ yang tersisa di emitor.`, r`For the operating point, replace the divider at the base by its Thévenin circuit. Seen from the base, the emitter resistor looks $(\beta+1)$ times larger. For signals, $C_E$ shorts $R_{E2}$, so only $R_{E1}$ remains at the emitter.`],
    part([r`Berapa arus kolektor DC-nya?`, r`What is the DC collector current?`], 'A', ic, [r`**Langkah 1.** Thévenin di basis: $V_{th}=12\cdot\frac{10}{57}=2.105$ V dan $R_{th}=47\parallel10=8.25$ kΩ.

**Langkah 2.** KVL lewat basis dan emitor, dengan $I_E=(\beta+1)I_B$ di $R_{E1}+R_{E2}=1$ kΩ:
$$I_B=\frac{2.105-0.7}{8.25\ \text{kΩ}+101\cdot1\ \text{kΩ}}=12.9\ \text{µA}$$

**Langkah 3.** $I_C=100I_B=1.29$ mA.`, r`**Step 1.** Thévenin at the base: $V_{th}=12\cdot\frac{10}{57}=2.105$ V and $R_{th}=47\parallel10=8.25$ kΩ.

**Step 2.** KVL through base and emitter, with $I_E=(\beta+1)I_B$ in $R_{E1}+R_{E2}=1$ kΩ:
$$I_B=\frac{2.105-0.7}{8.25\ \text{kΩ}+101\cdot1\ \text{kΩ}}=12.9\ \text{µA}$$

**Step 3.** $I_C=100I_B=1.29$ mA.`]),
    part([r`Berapa tegangan kolektor-emitor DC, $V_{CE}$? Apakah transistornya benar-benar aktif?`, r`What is the DC collector-emitter voltage $V_{CE}$? Is the transistor really active?`], 'V', 12 - 4700 * ic - 101 * ib * 1000, [r`Tegangan kolektor $12-4.7\ \text{kΩ}\cdot I_C=5.95$ V dan tegangan emitor $1\ \text{kΩ}\cdot I_E=1.30$ V. Jadi $V_{CE}=4.65$ V. Nilai ini jauh di atas sekitar 0,2 V, batas jenuhnya, jadi transistornya aktif dan anggapan $I_C=\beta I_B$ benar.`, r`The collector is at $12-4.7\ \text{kΩ}\cdot I_C=5.95$ V and the emitter at $1\ \text{kΩ}\cdot I_E=1.30$ V. So $V_{CE}=4.65$ V. This is far above about 0.2 V, the limit of saturation, so the transistor is active and the assumption $I_C=\beta I_B$ was right.`]),
    part([r`Berapa hambatan masukan untuk sinyal, dilihat dari titik sesudah $R_s$?`, r`What is the input resistance for the signal, seen from the point after $R_s$?`], 'Ω', rin, [r`**Langkah 1.** $r_\pi=\frac{\beta V_T}{I_C}=\frac{100\cdot25.85\ \text{mV}}{1.29\ \text{mA}}=2.01$ kΩ.

**Langkah 2.** Dilihat dari basis, $R_{E1}$ tampak $\beta+1$ kali lebih besar: $r_\pi+101\cdot100\ \text{Ω}=12.1$ kΩ.

**Langkah 3.** Untuk sinyal $R_1$ dan $R_2$ paralel dengannya, karena catu daya adalah ground:
$$R_{in}=8.25\parallel12.1=4.91\ \text{kΩ}$$`, r`**Step 1.** $r_\pi=\frac{\beta V_T}{I_C}=\frac{100\cdot25.85\ \text{mV}}{1.29\ \text{mA}}=2.01$ kΩ.

**Step 2.** Seen from the base, $R_{E1}$ looks $\beta+1$ times larger: $r_\pi+101\cdot100\ \text{Ω}=12.1$ kΩ.

**Step 3.** For signals $R_1$ and $R_2$ are in parallel with it, as the supply acts as ground:
$$R_{in}=8.25\parallel12.1=4.91\ \text{kΩ}$$`]),
    part([r`Berapa penguatan total $\dfrac{v_o}{v_s}$, dengan tandanya?`, r`What is the overall gain $\dfrac{v_o}{v_s}$, with its sign?`], '', ((-100 * par(4700, 1e4)) / (rpi + 10100)) * (rin / (rin + 1000)), [r`**Langkah 1.** Arus basis sinyal $i_b=\frac{v_b}{12.1\ \text{kΩ}}$. Arus kolektor $100i_b$ lewat $R_C\parallel R_L=3.20$ kΩ, dengan arah yang menurunkan tegangan:
$$\frac{v_o}{v_b}=-\frac{100\cdot3.20}{12.1}=-26.4$$

**Langkah 2.** Di masukan, $R_s$ dan $R_{in}$ membagi tegangan: $\frac{v_b}{v_s}=\frac{4.91}{5.91}=0.831$.

**Langkah 3.** Totalnya $-26.4\cdot0.831=-21.9$.`, r`**Step 1.** The signal base current is $i_b=\frac{v_b}{12.1\ \text{kΩ}}$. The collector current $100i_b$ passes through $R_C\parallel R_L=3.20$ kΩ, in the direction that lowers the voltage:
$$\frac{v_o}{v_b}=-\frac{100\cdot3.20}{12.1}=-26.4$$

**Step 2.** At the input, $R_s$ and $R_{in}$ divide the voltage: $\frac{v_b}{v_s}=\frac{4.91}{5.91}=0.831$.

**Step 3.** The total is $-26.4\cdot0.831=-21.9$.`])),

  exam('miller', 'transistor', 40, ['Kapan hampiran Miller menyesatkan', 'When the Miller approximation misleads'],
    [r`Pada frekuensi tinggi, kapasitansi kecil di dalam MOSFET membatasi penguatannya. Gambar adalah model sinyal kecil penguat common-source.

Sumber $v_s$ dengan hambatan $R_s=10$ kΩ terhubung ke gate g. Dari gate ke ground ada $C_{gs}=200$ fF, dan dari gate ke drain d ada $C_{gd}=20$ fF. Transistornya digambarkan sebagai sumber arus $g_mv_{gs}$ dari drain ke ground, dengan $g_m=4$ mS dan $v_{gs}$ tegangan gate. Dari drain ke ground ada juga $R_D=5$ kΩ dan kapasitansi beban $C_L=100$ fF. Keluarannya $v_o$ di drain. (1 fF adalah $10^{-15}$ F.)

Fungsi alihnya berbentuk
$$\frac{v_o}{v_s}=-g_mR_D\,\frac{1-s/\omega_z}{1+a_1s+a_2s^2}$$
**Kutub** adalah akar penyebut, dan **nol** adalah akar pembilang. Frekuensi yang ditanyakan adalah besar akar itu dibagi $2\pi$. Kutub dengan frekuensi terendah disebut **dominan**, karena ia yang menentukan lebar pita.

**Hampiran Miller** adalah cara cepat: $C_{gd}$ diganti kapasitor $C_{gd}(1+g_mR_D)$ dari gate ke ground, dan setiap simpul dihitung sendiri. Kita akan membandingkannya dengan hasil lengkap.`,
    r`At high frequency the small capacitances inside a MOSFET limit its gain. The drawing is the small-signal model of a common-source amplifier.

A source $v_s$ with resistance $R_s=10$ kΩ is connected to the gate g. From gate to ground there is $C_{gs}=200$ fF, and from gate to drain d there is $C_{gd}=20$ fF. The transistor is represented by a current source $g_mv_{gs}$ from drain to ground, with $g_m=4$ mS and $v_{gs}$ the gate voltage. From drain to ground there are also $R_D=5$ kΩ and the load capacitance $C_L=100$ fF. The output is $v_o$ at the drain. (1 fF is $10^{-15}$ F.)

The transfer function has the form
$$\frac{v_o}{v_s}=-g_mR_D\,\frac{1-s/\omega_z}{1+a_1s+a_2s^2}$$
The **poles** are the roots of the denominator, and the **zero** is the root of the numerator. The frequency asked for is the size of that root divided by $2\pi$. The pole with the lowest frequency is called **dominant**, because it sets the bandwidth.

The **Miller approximation** is a quick method: $C_{gd}$ is replaced by a capacitor $C_{gd}(1+g_mR_D)$ from gate to ground, and each node is treated on its own. We will compare it with the full result.`],
    { els: [el('AC', [0, 0], [0, 2.4], 'v_s'), el('R', [0, 0], [2.4, 0], 'R_s', '10 kΩ'), el('C', [2.4, 0], [2.4, 2.4], 'C_{gs}'), el('C', [2.4, 0], [5, 0], 'C_{gd}'), el('ID', [5, 0], [5, 2.4], 'g_mv_{gs}'), ...w([5, 0], [9.2, 0]), el('R', [7.4, 0], [7.4, 2.4], 'R_D'), el('C', [9.2, 0], [9.2, 2.4], 'C_L'), ...w([0, 2.4], [9.2, 2.4]), ...gnd([1.2, 2.4]), ...dots([2.4, 0], [2.4, 2.4], [5, 0], [5, 2.4], [7.4, 0], [7.4, 2.4])],
      netlist: 'V1 s 0 1\nRs s g 10k\nCgs g 0 200f\nCgd g d 20f\nG1 d 0 g 0 4m\nRD d 0 5k\nCL d 0 100f', omega: 1.5e8 },
    [r`Tulis KCL di gate dan di drain, lengkap dengan arus $sC_{gd}(v_g-v_o)$. Dari KCL di drain nyatakan $v_g$ dengan $v_o$, lalu masukkan ke KCL di gate.`, r`Write KCL at the gate and at the drain, including the current $sC_{gd}(v_g-v_o)$. From KCL at the drain express $v_g$ through $v_o$, then insert it into KCL at the gate.`],
    part([r`Berapa frekuensi kutub dominan dari penyebut yang lengkap?`, r`What is the frequency of the dominant pole from the full denominator?`], 'Hz', pole(-1), [r`**Langkah 1.** KCL di drain: $sC_{gd}(v_g-v_o)=g_mv_g+\frac{v_o}{R_D}+sC_Lv_o$. KCL di gate: $\frac{v_s-v_g}{R_s}=sC_{gs}v_g+sC_{gd}(v_g-v_o)$.

**Langkah 2.** Hilangkan $v_g$ dan kumpulkan pangkat $s$ di penyebut:
$$a_1=R_sC_{gs}+C_{gd}\left[R_s(1+g_mR_D)+R_D\right]+R_DC_L=2+4.3+0.5=6.8\ \text{ns}$$
$$a_2=R_sR_D(C_{gs}C_{gd}+C_{gs}C_L+C_{gd}C_L)=1.3\times10^{-18}\ \text{s}^2$$

**Langkah 3.** Akar terkecilnya, sebagai frekuensi sudut:
$$\omega_1=\frac{a_1-\sqrt{a_1^2-4a_2}}{2a_2}=1.52\times10^8\ \text{rad/s}$$
Jadi $f_1=24.1$ MHz. Hampiran Miller, $\frac1{2\pi R_s[C_{gs}+C_{gd}(1+g_mR_D)]}$, memberi 25,7 MHz. Untuk kutub ini hampirannya cukup baik.`, r`**Step 1.** KCL at the drain: $sC_{gd}(v_g-v_o)=g_mv_g+\frac{v_o}{R_D}+sC_Lv_o$. KCL at the gate: $\frac{v_s-v_g}{R_s}=sC_{gs}v_g+sC_{gd}(v_g-v_o)$.

**Step 2.** Eliminate $v_g$ and collect the powers of $s$ in the denominator:
$$a_1=R_sC_{gs}+C_{gd}\left[R_s(1+g_mR_D)+R_D\right]+R_DC_L=2+4.3+0.5=6.8\ \text{ns}$$
$$a_2=R_sR_D(C_{gs}C_{gd}+C_{gs}C_L+C_{gd}C_L)=1.3\times10^{-18}\ \text{s}^2$$

**Step 3.** The smallest root, as an angular frequency:
$$\omega_1=\frac{a_1-\sqrt{a_1^2-4a_2}}{2a_2}=1.52\times10^8\ \text{rad/s}$$
So $f_1=24.1$ MHz. The Miller approximation, $\frac1{2\pi R_s[C_{gs}+C_{gd}(1+g_mR_D)]}$, gives 25.7 MHz. For this pole it is quite good.`]),
    part([r`Berapa frekuensi kutub kedua?`, r`What is the frequency of the second pole?`], 'Hz', pole(1), [r`Akar yang besar: $\omega_2=\frac{a_1+\sqrt{a_1^2-4a_2}}{2a_2}=5.08\times10^9$ rad/s, jadi $f_2=808$ MHz.

Hampiran Miller akan memberi $\frac1{2\pi R_D(C_L+C_{gd})}=265$ MHz, tiga kali terlalu kecil. Penyebabnya $C_{gd}$: pada frekuensi tinggi ia menghubungkan drain dengan gate, dan transistor itu sendiri lalu bekerja seperti resistor kecil di keluaran. Akibatnya kedua kutub saling menjauh (**pole splitting**).`, r`The large root: $\omega_2=\frac{a_1+\sqrt{a_1^2-4a_2}}{2a_2}=5.08\times10^9$ rad/s, so $f_2=808$ MHz.

The Miller approximation would give $\frac1{2\pi R_D(C_L+C_{gd})}=265$ MHz, three times too small. The reason is $C_{gd}$: at high frequency it connects drain and gate, and the transistor itself then acts like a small resistor at the output. As a result the two poles move apart (**pole splitting**).`]),
    part([r`Fungsi alihnya juga punya sebuah nol, di setengah bidang kanan ($s$ positif). Berapa frekuensinya?`, r`The transfer function also has a zero, in the right half-plane ($s$ positive). What is its frequency?`], 'Hz', 4e-3 / 20e-15 / (2 * PI), [r`Keluarannya nol kalau tidak ada arus yang tersisa untuk $R_D$ dan $C_L$, jadi seluruh arus transistor datang lewat $C_{gd}$: $sC_{gd}v_g=g_mv_g$. Jadi $\omega_z=\frac{g_m}{C_{gd}}=2\times10^{11}$ rad/s dan $f_z=31.8$ GHz.

Nol ini menaikkan penguatan tetapi menambah ketertinggalan fase, jadi merugikan kestabilan dalam umpan balik. Di sini letaknya terlalu tinggi untuk terasa. Dalam op-amp dua tahap, dengan kapasitor kompensasi yang jauh lebih besar, letaknya jauh lebih rendah.`, r`The output is zero when no current is left for $R_D$ and $C_L$, so that the whole transistor current arrives through $C_{gd}$: $sC_{gd}v_g=g_mv_g$. So $\omega_z=\frac{g_m}{C_{gd}}=2\times10^{11}$ rad/s and $f_z=31.8$ GHz.

This zero raises the gain but adds phase lag, so it harms stability in feedback. Here it lies too high to be felt. In a two-stage op-amp, with a much larger compensation capacitor, it lies much lower.`])),
];

const bd = atan(3); // βd of the stub
const g11 = (() => { // |Γ| at 1.1 f0
  const c = (re, im) => ({ re, im });
  const div = (a, b) => { const d = b.re ** 2 + b.im ** 2; return c((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
  const t = Math.tan(1.1 * bd);
  const yl = div(c(1, 0), c(2, 1));
  const y = div(c(yl.re, yl.im + t), c(1 - yl.im * t, yl.re * t));
  const yt = c(y.re, y.im - 1 / Math.tan((1.1 * PI) / 4));
  const g = div(c(1 - yt.re, -yt.im), c(1 + yt.re, yt.im));
  return Math.hypot(g.re, g.im);
})();
const kT4 = 4 * 1.380649e-23 * 300;
const enTot = sqrt(4e-9 ** 2 + (2e-12 * 1e3) ** 2 + (2e-12 * par(100, 1e4)) ** 2 + kT4 * (1e3 + par(100, 1e4)));

export const LINES = [
  exam('minimum-loss', 'dua-port', 25, ['Penyesuai dari 75 Ω ke 50 Ω', 'A matching pad from 75 Ω to 50 Ω'],
    [r`Peralatan televisi memakai kabel 75 Ω, sedangkan kebanyakan alat ukur memakai 50 Ω. Kalau keduanya disambung langsung, sebagian gelombang memantul. Sambungannya **tersesuai** kalau setiap sisi melihat tepat hambatan yang diharapkannya.

Penyesuai sederhana hanya memakai dua resistor. Dari terminal 75 Ω, resistor $R_1$ terpasang seri menuju terminal 50 Ω. Di terminal 50 Ω, resistor $R_2$ terpasang ke ground.

Kedua syarat ini harus berlaku sekaligus. Dari sisi 75 Ω, dengan 50 Ω terpasang di sisi lain, hambatan masukannya harus 75 Ω. Dari sisi 50 Ω, dengan 75 Ω terpasang di sisi lain, harus 50 Ω.

Resistor menyerap daya. **Redaman** dalam desibel adalah $10\log_{10}$ dari perbandingan daya yang masuk dan daya yang sampai di beban.

Kalau sebuah hambatan $R$ dipasang pada sistem $Z_0$, bagian tegangan yang memantul adalah $\Gamma=\frac{R-Z_0}{R+Z_0}$. **Return loss** adalah $-20\log_{10}|\Gamma|$, jadi makin besar berarti makin sedikit pantulan.`,
    r`Television equipment uses 75 Ω cable, while most measuring instruments use 50 Ω. If the two are joined directly, part of the wave is reflected. The connection is **matched** when each side sees exactly the resistance it expects.

A simple pad uses only two resistors. From the 75 Ω terminal, a resistor $R_1$ is in series towards the 50 Ω terminal. At the 50 Ω terminal, a resistor $R_2$ goes to ground.

These two conditions must hold at once. From the 75 Ω side, with 50 Ω connected at the other side, the input resistance must be 75 Ω. From the 50 Ω side, with 75 Ω connected at the other side, it must be 50 Ω.

Resistors absorb power. The **loss** in decibels is $10\log_{10}$ of the ratio of the power going in to the power reaching the load.

If a resistance $R$ is connected to a system of $Z_0$, the reflected fraction of the voltage is $\Gamma=\frac{R-Z_0}{R+Z_0}$. The **return loss** is $-20\log_{10}|\Gamma|$, so a larger value means less reflection.`],
    { els: [{ k: 'term', at: [0, 0], t: '75 Ω' }, { k: 'term', at: [0, 2.2] }, el('R', [0, 0], [3, 0], 'R_1'), el('R', [3, 0], [3, 2.2], 'R_2'), ...w([3, 0], [5, 0]), ...w([0, 2.2], [5, 2.2]), { k: 'term', at: [5, 0], t: '50 Ω' }, { k: 'term', at: [5, 2.2] }, ...dots([3, 0], [3, 2.2])], netlist: 'V1 s 0 2\nRs s a 75\nR1 a b 43.3013\nR2 b 0 86.6025\nRL b 0 50' },
    [r`Kedua syaratnya: $R_1+R_2\parallel50=75$ dan $R_2\parallel(R_1+75)=50$. Dari syarat pertama $R_2\parallel50=75-R_1$.`, r`The two conditions: $R_1+R_2\parallel50=75$ and $R_2\parallel(R_1+75)=50$. From the first, $R_2\parallel50=75-R_1$.`],
    part([r`Berapa $R_1$?`, r`What is $R_1$?`], 'Ω', sqrt(75 * 25), [r`**Langkah 1.** Tulis $Z_1=75$ dan $Z_2=50$, dan ubah kedua syarat menjadi admitansi:
$$\frac1{R_2}+\frac1{Z_2}=\frac1{Z_1-R_1}\qquad\frac1{R_2}+\frac1{Z_1+R_1}=\frac1{Z_2}$$

**Langkah 2.** Kurangkan, supaya $R_2$ hilang:
$$\frac2{Z_2}=\frac1{Z_1-R_1}+\frac1{Z_1+R_1}=\frac{2Z_1}{Z_1^2-R_1^2}$$

**Langkah 3.** Jadi $R_1^2=Z_1^2-Z_1Z_2$ dan $R_1=\sqrt{Z_1(Z_1-Z_2)}=\sqrt{75\cdot25}=43.3$ Ω.`, r`**Step 1.** Write $Z_1=75$ and $Z_2=50$, and turn both conditions into admittances:
$$\frac1{R_2}+\frac1{Z_2}=\frac1{Z_1-R_1}\qquad\frac1{R_2}+\frac1{Z_1+R_1}=\frac1{Z_2}$$

**Step 2.** Subtract, so that $R_2$ drops out:
$$\frac2{Z_2}=\frac1{Z_1-R_1}+\frac1{Z_1+R_1}=\frac{2Z_1}{Z_1^2-R_1^2}$$

**Step 3.** So $R_1^2=Z_1^2-Z_1Z_2$ and $R_1=\sqrt{Z_1(Z_1-Z_2)}=\sqrt{75\cdot25}=43.3$ Ω.`]),
    part([r`Berapa $R_2$?`, r`What is $R_2$?`], 'Ω', 50 * sqrt(3), [r`Dari syarat kedua: $\frac1{R_2}=\frac1{50}-\frac1{75+43.3}=0.02-0.00845=0.01155$ S, jadi $R_2=86.6$ Ω. Secara umum $R_2=Z_2\sqrt{\frac{Z_1}{Z_1-Z_2}}=50\sqrt3$, dan hasil kalinya rapi: $R_1R_2=Z_1Z_2$.`, r`From the second condition: $\frac1{R_2}=\frac1{50}-\frac1{75+43.3}=0.02-0.00845=0.01155$ S, so $R_2=86.6$ Ω. In general $R_2=Z_2\sqrt{\frac{Z_1}{Z_1-Z_2}}=50\sqrt3$, and the product is neat: $R_1R_2=Z_1Z_2$.`]),
    part([r`Berapa redamannya, dari sisi 75 Ω ke beban 50 Ω, dalam dB?`, r`What is the loss, from the 75 Ω side to the 50 Ω load, in dB?`], 'dB', 20 * log10(sqrt(1.5) + sqrt(0.5)), [r`**Langkah 1.** Misalkan tegangan di masukan $V$. Hambatan masukannya 75 Ω, dan $R_2\parallel50=75-43.3=31.7$ Ω. Tegangan bebannya $\frac{31.7}{75}V=0.4226V$.

**Langkah 2.** Daya masuk $\frac{V^2}{75}$ dan daya beban $\frac{(0.4226V)^2}{50}$. Perbandingannya $\frac{50}{75\cdot0.1786}=3.73$, jadi redamannya $10\log3.73=5.72$ dB.

Hasil umumnya $20\log\left(\sqrt{\frac{Z_1}{Z_2}}+\sqrt{\frac{Z_1}{Z_2}-1}\right)$. Ini redaman terkecil yang mungkin untuk penyesuai yang hanya berisi resistor, dan dari situ namanya **minimum-loss pad**.`, r`**Step 1.** Let the input voltage be $V$. The input resistance is 75 Ω, and $R_2\parallel50=75-43.3=31.7$ Ω. The load voltage is $\frac{31.7}{75}V=0.4226V$.

**Step 2.** The input power is $\frac{V^2}{75}$ and the load power $\frac{(0.4226V)^2}{50}$. Their ratio is $\frac{50}{75\cdot0.1786}=3.73$, so the loss is $10\log3.73=5.72$ dB.

The general result is $20\log\left(\sqrt{\frac{Z_1}{Z_2}}+\sqrt{\frac{Z_1}{Z_2}-1}\right)$. This is the smallest loss possible for a pad made of resistors only, hence the name **minimum-loss pad**.`]),
    part([r`Sisi 75 Ω dibiarkan terbuka. Berapa return loss yang terukur di sisi 50 Ω?`, r`The 75 Ω side is left open. What return loss is measured on the 50 Ω side?`], 'dB', -20 * log10((50 * sqrt(3) - 50) / (50 * sqrt(3) + 50)), [r`Tidak ada arus di $R_1$, jadi dari sisi 50 Ω hanya $R_2$ yang terlihat:
$$\Gamma=\frac{86.6-50}{86.6+50}=0.268\quad\Rightarrow\quad-20\log0.268=11.4\ \text{dB}$$

Ini tepat dua kali redaman dari bagian (c). Gelombang yang memantul seluruhnya di ujung terbuka melewati penyesuai dua kali, pergi dan pulang.`, r`There is no current in $R_1$, so from the 50 Ω side only $R_2$ is visible:
$$\Gamma=\frac{86.6-50}{86.6+50}=0.268\quad\Rightarrow\quad-20\log0.268=11.4\ \text{dB}$$

This is exactly twice the loss of part (c). The wave that is fully reflected at the open end passes the pad twice, there and back.`])),

  exam('pantulan', 'saluran-transmisi', 30, ['Gelombang yang memantul bolak-balik di kabel', 'A wave bouncing back and forth in a cable'],
    [r`Sebuah sumber dengan hambatan dalam $R_s=25$ Ω terhubung ke pangkal kabel tanpa rugi dengan impedansi karakteristik $Z_0=50$ Ω. Di ujung kabel terpasang beban $R_L=150$ Ω. Gelombang membutuhkan waktu $T$ untuk melewati kabel sekali. Mula-mula semua tegangan nol, dan pada $t=0$ tegangan sumber naik mendadak menjadi 10 V dan tetap di sana.

Selama belum ada pantulan yang kembali, kabel terlihat dari sumber sebagai resistor $Z_0$. Jadi gelombang pertama ditentukan oleh pembagi tegangan $R_s$ dan $Z_0$.

Di setiap ujung dengan hambatan $R$, gelombang yang tiba dengan tegangan $V$ memantul sebagai $\Gamma V$, dengan **koefisien pantulan** $\Gamma=\frac{R-Z_0}{R+Z_0}$. Tegangan di suatu titik adalah jumlah semua gelombang yang sudah melewatinya, termasuk yang sedang memantul di sana.

Bagian (d) memakai susunan lain, yang dijelaskan di sana.`,
    r`A source with internal resistance $R_s=25$ Ω is connected to the start of a lossless cable of characteristic impedance $Z_0=50$ Ω. At the end of the cable there is a load $R_L=150$ Ω. A wave needs the time $T$ to cross the cable once. At first all voltages are zero, and at $t=0$ the source voltage jumps to 10 V and stays there.

As long as no reflection has returned, the cable looks from the source like a resistor $Z_0$. So the first wave is set by the voltage divider of $R_s$ and $Z_0$.

At each end with resistance $R$, a wave arriving with voltage $V$ is reflected as $\Gamma V$, with the **reflection coefficient** $\Gamma=\frac{R-Z_0}{R+Z_0}$. The voltage at a point is the sum of all waves that have passed it, including the one just being reflected there.

Part (d) uses a different arrangement, which is described there.`],
    { els: [el('V', [0, 0], [0, 2], 'V_1', '10 V'), el('S', [0, 0], [1.6, 0], 't = 0'), el('R', [1.6, 0], [3.8, 0], 'R_s', '25 Ω'), el('box', [3.8, 0], [7, 0], 'Z_0', '50 Ω, T'), el('R', [7, 0], [7, 2], 'R_L', '150 Ω'), ...w([0, 2], [7, 2])] },
    [r`Gambar diagram pantulan: jarak ke kanan, waktu ke bawah, dan setiap gelombang sebagai garis miring dengan nilainya. $\Gamma_L=\tfrac12$ di beban dan $\Gamma_s=-\tfrac13$ di sumber.`, r`Draw a bounce diagram: distance to the right, time downward, and each wave as a slanted line with its value. $\Gamma_L=\tfrac12$ at the load and $\Gamma_s=-\tfrac13$ at the source.`],
    part([r`Berapa tegangan beban tepat setelah $3T$?`, r`What is the load voltage just after $3T$?`], 'V', 25 / 3, [r`**Langkah 1.** Gelombang pertama $10\cdot\frac{50}{75}=\frac{20}3$ V. Ia tiba di beban pada $T$ dan memantul sebagai $\frac12\cdot\frac{20}3$, jadi tegangan beban menjadi $\frac{20}3\cdot\frac32=10$ V.

**Langkah 2.** Pantulan $\frac{10}3$ V tiba di sumber pada $2T$ dan memantul lagi sebagai $-\frac13\cdot\frac{10}3=-\frac{10}9$ V.

**Langkah 3.** Gelombang itu tiba di beban pada $3T$ dan menambah $-\frac{10}9\cdot\frac32=-\frac53$ V. Jadi tegangan beban $10-1.67=8.33$ V.`, r`**Step 1.** The first wave is $10\cdot\frac{50}{75}=\frac{20}3$ V. It reaches the load at $T$ and is reflected as $\frac12\cdot\frac{20}3$, so the load voltage becomes $\frac{20}3\cdot\frac32=10$ V.

**Step 2.** The reflection of $\frac{10}3$ V reaches the source at $2T$ and is reflected again as $-\frac13\cdot\frac{10}3=-\frac{10}9$ V.

**Step 3.** That wave reaches the load at $3T$ and adds $-\frac{10}9\cdot\frac32=-\frac53$ V. So the load voltage is $10-1.67=8.33$ V.`]),
    part([r`Berapa tegangan di pangkal kabel tepat setelah $2T$?`, r`What is the voltage at the start of the cable just after $2T$?`], 'V', 80 / 9, [r`Jumlahkan ketiga gelombang yang ada di sana: gelombang pertama, pantulan dari beban, dan pantulan ulangnya di sumber:
$$\frac{20}3+\frac{10}3-\frac{10}9=\frac{80}9=8.89\ \text{V}$$`, r`Add the three waves present there: the first wave, the reflection from the load, and its re-reflection at the source:
$$\frac{20}3+\frac{10}3-\frac{10}9=\frac{80}9=8.89\ \text{V}$$`]),
    part([r`Setelah berapa lama tegangan beban **tetap** berada dalam 1% dari nilai akhirnya? Jawab dalam kelipatan $T$.`, r`After how long does the load voltage **stay** within 1% of its final value? Answer in multiples of $T$.`], '', 5, [r`**Langkah 1.** Setelah lama sekali kabel seperti kawat biasa, jadi nilai akhirnya $10\cdot\frac{150}{175}=8.571$ V.

**Langkah 2.** Setiap bolak-balik mengalikan gelombang dengan $\Gamma_L\Gamma_s=-\frac16$, jadi simpangan dari nilai akhir juga dikalikan $-\frac16$. Setelah $T$ simpangan relatifnya $\frac{10}{8.571}-1=\frac16$. Setelah $3T$: $-\frac1{36}$, yaitu 2,8%. Setelah $5T$: $\frac1{216}$, yaitu 0,46%.

Jadi jawabannya $5T$.`, r`**Step 1.** After a very long time the cable is like ordinary wire, so the final value is $10\cdot\frac{150}{175}=8.571$ V.

**Step 2.** Every round trip multiplies the wave by $\Gamma_L\Gamma_s=-\frac16$, so the deviation from the final value is multiplied by $-\frac16$ too. After $T$ the relative deviation is $\frac{10}{8.571}-1=\frac16$. After $3T$: $-\frac1{36}$, that is 2.8%. After $5T$: $\frac1{216}$, that is 0.46%.

So the answer is $5T$.`]),
    part([r`Sekarang $R_s$ diganti 50 Ω, dan bebannya diganti kapasitor 100 pF yang mula-mula kosong. Sumbernya kembali melompat dari 0 ke 10 V. Berapa tegangan kapasitor 5 ns setelah gelombang tiba di sana?`, r`Now $R_s$ is replaced by 50 Ω, and the load by a 100 pF capacitor that is initially empty. The source again jumps from 0 to 10 V. What is the capacitor voltage 5 ns after the wave arrives there?`], 'V', 10 * (1 - exp(-1)), [r`**Langkah 1.** Gelombang yang datang $V^+=10\cdot\frac{50}{100}=5$ V. Dilihat dari beban, kabel berperilaku seperti sumber Thévenin: tegangan terbukanya $2V^+=10$ V, karena ujung terbuka memantulkan seluruh gelombang, dan hambatannya $Z_0=50$ Ω.

**Langkah 2.** Jadi kapasitor terisi dengan $\tau=Z_0C=50\cdot10^{-10}=5$ ns: $v=10(1-e^{-t/\tau})$. Setelah 5 ns: $10(1-e^{-1})=6.32$ V.

Pantulan dari kapasitor diserap $R_s=Z_0$, jadi tidak ada gelombang yang kembali lagi.`, r`**Step 1.** The incoming wave is $V^+=10\cdot\frac{50}{100}=5$ V. Seen from the load, the cable behaves like a Thévenin source: its open-circuit voltage is $2V^+=10$ V, because an open end reflects the whole wave, and its resistance is $Z_0=50$ Ω.

**Step 2.** So the capacitor charges with $\tau=Z_0C=50\cdot10^{-10}=5$ ns: $v=10(1-e^{-t/\tau})$. After 5 ns: $10(1-e^{-1})=6.32$ V.

The reflection from the capacitor is absorbed by $R_s=Z_0$, so no wave comes back again.`])),

  exam('stub', 'saluran-transmisi', 40, ['Menghilangkan pantulan dengan satu stub', 'Removing reflections with a single stub'],
    [r`Sebuah antena berimpedansi $Z_L=100+50j$ Ω terpasang di ujung kabel tanpa rugi dengan $Z_0=50$ Ω. Karena $Z_L\ne Z_0$, sebagian gelombang memantul. Kita ingin menghilangkan pantulan itu tanpa resistor, supaya tidak ada daya yang terbuang.

Caranya memakai **stub**: potongan kabel pendek dengan impedansi yang sama, 50 Ω, yang ujung jauhnya dihubung singkat. Pangkalnya disambung **paralel** dengan kabel utama, sejauh $d$ dari beban. Panjang stub $\ell$. Kita boleh memilih $d$ dan $\ell$.

Gunakan admitansi yang dibagi $\frac1{Z_0}$, disebut **admitansi ternormalisasi** $y=\frac{Z_0}Z$. Dengan $\beta=\frac{2\pi}\lambda$ dan $\lambda$ panjang gelombang di kabel:

Pada jarak $d$ dari beban $y_L$, $y(d)=\frac{y_L+j\tan\beta d}{1+jy_L\tan\beta d}$.

Stub hubung singkat sepanjang $\ell$ punya $y_s=-j\cot\beta\ell$.

Kabelnya tersesuai kalau jumlah kedua admitansi di titik sambungan tepat 1. **VSWR** (perbandingan gelombang berdiri) adalah amplitudo tegangan terbesar dibagi yang terkecil di sepanjang kabel, $\frac{1+|\Gamma|}{1-|\Gamma|}$, dengan $\Gamma=\frac{Z_L-Z_0}{Z_L+Z_0}$. Nilainya 1 kalau tidak ada pantulan.`,
    r`An antenna of impedance $Z_L=100+50j$ Ω is connected to the end of a lossless cable with $Z_0=50$ Ω. As $Z_L\ne Z_0$, part of the wave is reflected. We want to remove this reflection without resistors, so that no power is wasted.

For this we use a **stub**: a short piece of cable of the same impedance, 50 Ω, whose far end is shorted. Its start is connected **in parallel** with the main cable, at a distance $d$ from the load. The length of the stub is $\ell$. We may choose $d$ and $\ell$.

Use admittances divided by $\frac1{Z_0}$, called **normalised admittances** $y=\frac{Z_0}Z$. With $\beta=\frac{2\pi}\lambda$ and $\lambda$ the wavelength in the cable:

At distance $d$ from a load $y_L$, $y(d)=\frac{y_L+j\tan\beta d}{1+jy_L\tan\beta d}$.

A shorted stub of length $\ell$ has $y_s=-j\cot\beta\ell$.

The cable is matched when the sum of the two admittances at the junction is exactly 1. The **VSWR** (voltage standing wave ratio) is the largest voltage amplitude along the cable divided by the smallest, $\frac{1+|\Gamma|}{1-|\Gamma|}$, with $\Gamma=\frac{Z_L-Z_0}{Z_L+Z_0}$. It is 1 when there is no reflection.`],
    {},
    [r`Stub hanya bisa menambah bagian imajiner. Jadi pilih $d$ supaya $\text{Re}\,y(d)=1$, lalu pilih $\ell$ supaya stub menghapus bagian imajinernya.`, r`A stub can only add an imaginary part. So choose $d$ such that $\text{Re}\,y(d)=1$, then choose $\ell$ such that the stub cancels the imaginary part.`],
    part([r`Berapa VSWR sebelum stub dipasang?`, r`What is the VSWR before the stub is fitted?`], '', (1 + sqrt(0.2)) / (1 - sqrt(0.2)), [r`$$|\Gamma|=\left|\frac{50+50j}{150+50j}\right|=\sqrt{\frac{5000}{25\,000}}=\sqrt{0.2}=0.447$$
Jadi VSWR $=\frac{1.447}{0.553}=2.62$.`, r`$$|\Gamma|=\left|\frac{50+50j}{150+50j}\right|=\sqrt{\frac{5000}{25\,000}}=\sqrt{0.2}=0.447$$
So the VSWR is $\frac{1.447}{0.553}=2.62$.`]),
    part([r`Berapa $d$ terpendek yang memenuhi $\text{Re}\,y(d)=1$, dalam panjang gelombang?`, r`What is the shortest $d$ with $\text{Re}\,y(d)=1$, in wavelengths?`], 'λ', bd / (2 * PI), [r`**Langkah 1.** $y_L=\frac{50}{100+50j}=0.4-0.2j$. Tulis $t=\tan\beta d$:
$$y(d)=\frac{0.4+j(t-0.2)}{(1+0.2t)+0.4jt}$$

**Langkah 2.** Bagian nyatanya $\frac{0.4(1+0.2t)+0.4t(t-0.2)}{(1+0.2t)^2+0.16t^2}=\frac{0.4(1+t^2)}{1+0.4t+0.2t^2}$. Samakan dengan 1:
$$0.2t^2-0.4t-0.6=0\quad\Rightarrow\quad t^2-2t-3=0\quad\Rightarrow\quad t=3\text{ atau }t=-1$$

**Langkah 3.** $t=3$ memberi $\beta d=71.6°$, dan $t=-1$ memberi $135°$. Yang terpendek $d=\frac{71.6}{360}\lambda=0.199\lambda$.`, r`**Step 1.** $y_L=\frac{50}{100+50j}=0.4-0.2j$. Write $t=\tan\beta d$:
$$y(d)=\frac{0.4+j(t-0.2)}{(1+0.2t)+0.4jt}$$

**Step 2.** Its real part is $\frac{0.4(1+0.2t)+0.4t(t-0.2)}{(1+0.2t)^2+0.16t^2}=\frac{0.4(1+t^2)}{1+0.4t+0.2t^2}$. Set it to 1:
$$0.2t^2-0.4t-0.6=0\quad\Rightarrow\quad t^2-2t-3=0\quad\Rightarrow\quad t=3\text{ or }t=-1$$

**Step 3.** $t=3$ gives $\beta d=71.6°$, and $t=-1$ gives $135°$. The shortest is $d=\frac{71.6}{360}\lambda=0.199\lambda$.`]),
    part([r`Berapa panjang stub $\ell$ terpendek untuk $d$ itu, dalam panjang gelombang?`, r`What is the shortest stub length $\ell$ for that $d$, in wavelengths?`], 'λ', 0.125, [r`Pada $t=3$: $y=\frac{0.4+2.8j}{1.6+1.2j}$. Kalikan dengan sekawan penyebutnya: $\frac{(0.4+2.8j)(1.6-1.2j)}4=\frac{4+4j}4=1+j$.

Stub harus memberi $-j$: $-j\cot\beta\ell=-j$, jadi $\cot\beta\ell=1$, $\beta\ell=45°$, dan $\ell=\frac{45}{360}\lambda=0.125\lambda$.`, r`At $t=3$: $y=\frac{0.4+2.8j}{1.6+1.2j}$. Multiply by the conjugate of the denominator: $\frac{(0.4+2.8j)(1.6-1.2j)}4=\frac{4+4j}4=1+j$.

The stub must supply $-j$: $-j\cot\beta\ell=-j$, so $\cot\beta\ell=1$, $\beta\ell=45°$ and $\ell=\frac{45}{360}\lambda=0.125\lambda$.`]),
    part([r`Frekuensinya naik 10%, sedangkan $d$ dan $\ell$ dalam meter tetap dan $Z_L$ dianggap tidak berubah. Berapa $|\Gamma|$ di titik sambungan sekarang?`, r`The frequency rises by 10%, while $d$ and $\ell$ in metres stay the same and $Z_L$ is taken as unchanged. What is $|\Gamma|$ at the junction now?`], '', g11, [r`**Langkah 1.** Panjang gelombangnya mengecil, jadi semua sudut dikali 1,1: $\beta d=78.7°$ dan $\beta\ell=49.5°$. Maka $\tan\beta d=5.01$ dan $\cot\beta\ell=0.854$.

**Langkah 2.** $y(d)=\frac{0.4+4.81j}{2.00+2.00j}$, yang kira-kira $1.30+1.10j$. Setelah ditambah stub: $y\approx1.30+0.25j$.

**Langkah 3.** Dengan admitansi, $\Gamma=\frac{1-y}{1+y}$:
$$|\Gamma|=\frac{|{-0.30}-0.25j|}{|2.30+0.25j|}\approx0.17$$

Penyesuaian ini hanya sempurna pada satu frekuensi, dan memburuk dengan cepat di sekitarnya.`, r`**Step 1.** The wavelength shrinks, so all angles are multiplied by 1.1: $\beta d=78.7°$ and $\beta\ell=49.5°$. Then $\tan\beta d=5.01$ and $\cot\beta\ell=0.854$.

**Step 2.** $y(d)=\frac{0.4+4.81j}{2.00+2.00j}$, which is about $1.30+1.10j$. With the stub added: $y\approx1.30+0.25j$.

**Step 3.** With admittances, $\Gamma=\frac{1-y}{1+y}$:
$$|\Gamma|=\frac{|{-0.30}-0.25j|}{|2.30+0.25j|}\approx0.17$$

The match is perfect at one frequency only, and gets worse quickly around it.`], 0.03)),

  exam('derau-penguat', 'derau', 30, ['Menghitung derau sebuah penguat', 'Adding up the noise of an amplifier'],
    [r`Sebuah sensor dengan hambatan dalam $R_s=1$ kΩ terhubung ke masukan non-inverting op-amp. Resistor $R_g=100$ Ω dari masukan inverting ke ground dan $R_f=10$ kΩ dari keluaran ke masukan inverting memberi penguatan $1+\frac{R_f}{R_g}=101$.

Setiap bagian rangkaian ini menghasilkan **derau**, yaitu tegangan acak yang kecil. Derau putih digambarkan dengan **kerapatan derau**, dalam V/√Hz: nilai efektifnya dalam pita selebar $B$ adalah kerapatan itu dikali $\sqrt B$.

**Data:**

| Sumber | Kerapatan |
|---|---|
| Tegangan derau op-amp, $e_n$ | 4 nV/√Hz |
| Arus derau di setiap masukan op-amp, $i_n$ | 2 pA/√Hz |
| Resistor $R$ | $\sqrt{4kTR}$, dengan $T=300$ K |

$k=1.38\times10^{-23}$ J/K adalah konstanta Boltzmann. Arus derau menjadi tegangan ketika melewati hambatan di masukannya. Semua sumber itu tidak saling bergantung, jadi yang dijumlahkan adalah **kuadratnya**.

**Derau setara di masukan** adalah derau di masukan yang menghasilkan derau keluaran yang sama kalau penguatnya sendiri bebas derau.

**Noise figure** adalah $10\log_{10}$ dari perbandingan total derau itu (dalam kuadrat) dan bagian yang berasal dari $R_s$ sendiri. Nilai 0 dB berarti penguatnya tidak menambah derau apa pun.`,
    r`A sensor of internal resistance $R_s=1$ kΩ is connected to the non-inverting input of an op-amp. A resistor $R_g=100$ Ω from the inverting input to ground and $R_f=10$ kΩ from the output to the inverting input give the gain $1+\frac{R_f}{R_g}=101$.

Every part of this circuit produces **noise**, a small random voltage. White noise is described by its **noise density**, in V/√Hz: its effective value in a band of width $B$ is this density times $\sqrt B$.

**Data:**

| Source | Density |
|---|---|
| Noise voltage of the op-amp, $e_n$ | 4 nV/√Hz |
| Noise current at each op-amp input, $i_n$ | 2 pA/√Hz |
| Resistor $R$ | $\sqrt{4kTR}$, with $T=300$ K |

$k=1.38\times10^{-23}$ J/K is Boltzmann's constant. A noise current becomes a voltage when it passes through the resistance at its input. All these sources are independent, so it is their **squares** that add.

The **input-referred noise** is the noise at the input that would give the same output noise if the amplifier itself were free of noise.

The **noise figure** is $10\log_{10}$ of the ratio of this total noise (squared) to the part that comes from $R_s$ itself. A value of 0 dB means that the amplifier adds no noise at all.`],
    { els: [{ k: 'term', at: [0, 2], t: 'v_s' }, el('R', [0, 2], [2.8, 2], 'R_s', '1 kΩ', { side: -1 }), ...w([2.8, 2], [3.6, 2]), { k: 'O', at: [3.6, 1] }, ...w([3.6, 1], [2.8, 1], [2.8, -0.3]), el('R', [2.8, -0.3], [6.4, -0.3], 'R_f', '10 kΩ'), el('R', [0.2, -0.3], [2.8, -0.3], 'R_g', '100 Ω'), ...gnd([0.2, -0.3]), ...w([6.4, -0.3], [6.4, 1.5]), ...w([5.6, 1.5], [7, 1.5]), { k: 'term', at: [7, 1.5], t: 'v_{out}' }, ...dots([2.8, -0.3], [6.4, 1.5])] },
    [r`Pindahkan semua sumber ke masukan non-inverting. Hambatan yang terlihat dari masukan inverting adalah $R_g\parallel R_f$, dan deraunya mendapat penguatan yang sama, 101.`, r`Refer every source to the non-inverting input. The resistance seen from the inverting input is $R_g\parallel R_f$, and its noise receives the same gain, 101.`],
    part([r`Berapa kerapatan total derau setara di masukan, dalam volt per √Hz?`, r`What is the total input-referred noise density, in volts per √Hz?`], 'V', enTot, [r`Tulis $R_p=R_g\parallel R_f=99$ Ω. Jumlahkan kuadratnya, dalam satuan $10^{-18}$ V²/Hz:

| Sumber | Rumus | Nilai |
|---|---|---|
| Tegangan op-amp | $e_n^2$ | 16 |
| Arus lewat $R_s$ | $(i_nR_s)^2$ | 4 |
| Arus lewat $R_p$ | $(i_nR_p)^2$ | 0.04 |
| Panas di $R_s$ dan $R_p$ | $4kT(R_s+R_p)$ | 18.2 |

Jumlahnya 38,2, jadi $e=\sqrt{38.2\times10^{-18}}=6.18$ nV/√Hz. Hampir separuhnya berasal dari resistor.`, r`Write $R_p=R_g\parallel R_f=99$ Ω. Add the squares, in units of $10^{-18}$ V²/Hz:

| Source | Formula | Value |
|---|---|---|
| Op-amp voltage | $e_n^2$ | 16 |
| Current through $R_s$ | $(i_nR_s)^2$ | 4 |
| Current through $R_p$ | $(i_nR_p)^2$ | 0.04 |
| Heat in $R_s$ and $R_p$ | $4kT(R_s+R_p)$ | 18.2 |

The sum is 38.2, so $e=\sqrt{38.2\times10^{-18}}=6.18$ nV/√Hz. Almost half of it comes from the resistors.`]),
    part([r`Penguatannya turun dengan satu kutub di $f_c=100$ kHz. Berapa nilai efektif derau di keluaran?`, r`The gain falls with a single pole at $f_c=100$ kHz. What is the effective value of the noise at the output?`], 'V', 101 * enTot * sqrt((PI / 2) * 1e5), [r`Filter satu kutub masih meloloskan sebagian derau di atas $f_c$. Pita deraunya
$$B=\int_0^\infty\frac{df}{1+(f/f_c)^2}=\frac\pi2f_c=157\ \text{kHz}$$
Jadi $101\cdot6.18\ \text{nV}\cdot\sqrt{1.57\times10^5}=248$ µV.`, r`A one-pole filter still passes part of the noise above $f_c$. Its noise bandwidth is
$$B=\int_0^\infty\frac{df}{1+(f/f_c)^2}=\frac\pi2f_c=157\ \text{kHz}$$
So $101\cdot6.18\ \text{nV}\cdot\sqrt{1.57\times10^5}=248$ µV.`]),
    part([r`Berapa noise figure penguat ini dengan sumber 1 kΩ?`, r`What is the noise figure of this amplifier with the 1 kΩ source?`], 'dB', 10 * log10(enTot ** 2 / (kT4 * 1e3)), [r`Bagian dari $R_s$ sendiri $4kTR_s=16.6\times10^{-18}$ V²/Hz. Jadi $10\log\frac{38.2}{16.6}=3.6$ dB: penguat ini membuat daya deraunya lebih dari dua kali lipat.`, r`The part from $R_s$ itself is $4kTR_s=16.6\times10^{-18}$ V²/Hz. So $10\log\frac{38.2}{16.6}=3.6$ dB: this amplifier more than doubles the noise power.`]),
    part([r`Untuk hambatan sumber $R_s$ berapa noise figure penguat ini paling kecil?`, r`For which source resistance $R_s$ is the noise figure of this amplifier smallest?`], 'Ω', sqrt(enTot ** 2 - (2e-9) ** 2 - kT4 * 1e3) / 2e-12, [r`**Langkah 1.** Kumpulkan semua yang tidak bergantung pada $R_s$: $E^2=e_n^2+(i_nR_p)^2+4kTR_p=17.7\times10^{-18}$ V²/Hz. Perbandingan deraunya
$$F=1+\frac{E^2+(i_nR_s)^2}{4kTR_s}=1+\frac1{4kT}\left(\frac{E^2}{R_s}+i_n^2R_s\right)$$

**Langkah 2.** Jumlah dalam kurung paling kecil kalau kedua sukunya sama: $i_nR_s=E$. Jadi $R_s=\frac E{i_n}=\frac{4.2\ \text{nV}}{2\ \text{pA}}=2.1$ kΩ.

Hati-hati dengan artinya. Menambah resistor seri pada sensor 1 kΩ tidak membantu, karena resistor itu sendiri menambah derau. Hasil ini berguna untuk memilih sensor atau trafo yang cocok.`, r`**Step 1.** Collect everything that does not depend on $R_s$: $E^2=e_n^2+(i_nR_p)^2+4kTR_p=17.7\times10^{-18}$ V²/Hz. The noise ratio is
$$F=1+\frac{E^2+(i_nR_s)^2}{4kTR_s}=1+\frac1{4kT}\left(\frac{E^2}{R_s}+i_n^2R_s\right)$$

**Step 2.** The sum in brackets is smallest when its two terms are equal: $i_nR_s=E$. So $R_s=\frac E{i_n}=\frac{4.2\ \text{nV}}{2\ \text{pA}}=2.1$ kΩ.

Be careful about what this means. Adding a resistor in series with the 1 kΩ sensor does not help, because that resistor adds noise itself. The result is useful for choosing a suitable sensor or transformer.`])),
];
