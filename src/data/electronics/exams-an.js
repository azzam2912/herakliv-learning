// Exam problems on analogue electronics; format in ../circuits/exam.js, checks in tests/analog.js. V_t = 25.85 mV.
import { exam, part, r } from '../circuits/exam.js';

const { PI, SQRT1_2, SQRT2, acos, exp, log, log10, sqrt } = Math;
const VT = 0.02585;
const HEAT = [r`$V_t=25.85$ mV.`, r`$V_t=25.85$ mV.`];
const peakV = 12 * SQRT2 - 1.8;

export const BASIC_EXAMS = [
  exam('an-x-komponen', 'an-komponen', 40, ['Kapasitor yang diukur di 200 MHz', 'A capacitor measured at 200 MHz'],
    [r`Komponen yang nyata tidak pernah hanya punya satu sifat. Kaki dan lapisan sebuah kapasitor punya induktansi kecil yang disebut ESL dan hambatan kecil yang disebut ESR. Keduanya seri dengan kapasitansinya. Kapasitor di soal ini punya $C=47$ nF, ESL $L=0.8$ nH, dan ESR $r=30$ mΩ.

Resistor yang nyata tidak tepat senilai tulisannya. Sebuah pembagi tegangan 10:1 dibuat dari $R_1=9$ kΩ di atas dan $R_2=1$ kΩ di bawah. Keduanya punya toleransi 1%, jadi masing-masing bisa sampai 1% lebih besar atau lebih kecil. Keluarannya diambil dari $R_2$.

Bagian terakhir membahas sebuah induktor. Lilitan-lilitannya punya kapasitansi kecil di antara mereka, yang bekerja paralel dengan induktansinya.`,
    r`A real component never has only one property. The leads and layers of a capacitor have a small inductance called ESL and a small resistance called ESR. Both are in series with the capacitance. The capacitor in this problem has $C=47$ nF, ESL $L=0.8$ nH and ESR $r=30$ mΩ.

A real resistor does not have exactly the value printed on it. A 10:1 voltage divider is made of $R_1=9$ kΩ at the top and $R_2=1$ kΩ at the bottom. Both have a tolerance of 1%, so each may be up to 1% larger or smaller. The output is taken across $R_2$.

The last part deals with an inductor. Its turns have a small capacitance between them, which acts in parallel with the inductance.`], {},
    [r`Impedansi rangkaian seri itu $Z=r+j\left(\omega L-\frac1{\omega C}\right)$. Untuk pembagi, kasus terburuknya terjadi kalau kedua resistor meleset ke arah yang berlawanan.`, r`The impedance of this series circuit is $Z=r+j\left(\omega L-\frac1{\omega C}\right)$. For the divider, the worst case occurs when the two resistors are off in opposite directions.`],
    part([r`Pada frekuensi berapa kapasitor itu beresonansi dengan ESL-nya sendiri?`, r`At what frequency does the capacitor resonate with its own ESL?`], 'Hz', 25.955e6, [r`Resonansi terjadi saat $\omega L=\frac1{\omega C}$, sehingga $f_0=\frac1{2\pi\sqrt{LC}}=\frac1{2\pi\sqrt{0.8\ \text n\cdot47\ \text n}}=26.0$ MHz. Di atas frekuensi ini "kapasitor" itu bekerja sebagai induktor.`, r`Resonance occurs when $\omega L=\frac1{\omega C}$, so $f_0=\frac1{2\pi\sqrt{LC}}=\frac1{2\pi\sqrt{0.8\ \text n\cdot47\ \text n}}=26.0$ MHz. Above this frequency the "capacitor" acts as an inductor.`]),
    part([r`Berapa besar impedansinya di 200 MHz?`, r`What is the size of its impedance at 200 MHz?`], 'Ω', 0.98883, [r`$\omega L=1.005$ Ω dan $\frac1{\omega C}=0.017$ Ω, sehingga reaktansinya 0.988 Ω. Bersama ESR-nya $\lvert Z\rvert=\sqrt{0.03^2+0.988^2}=0.989$ Ω. Itu lebih dari tiga puluh kali ESR-nya.`, r`$\omega L=1.005$ Ω and $\frac1{\omega C}=0.017$ Ω, so the reactance is 0.988 Ω. Together with the ESR, $\lvert Z\rvert=\sqrt{0.03^2+0.988^2}=0.989$ Ω. That is more than thirty times the ESR.`]),
    part([r`Beberapa kapasitor yang sama dipasang paralel. Paling sedikit berapa yang diperlukan supaya impedansinya di 200 MHz di bawah 0.1 Ω?`, r`Several equal capacitors are placed in parallel. At least how many are needed to bring the impedance at 200 MHz below 0.1 Ω?`], '', 10, [r`$n$ impedansi yang sama secara paralel memberi $\frac{\lvert Z\rvert}n$. Jadi $n\ge\frac{0.989}{0.1}=9.9$, dibulatkan ke atas menjadi 10.`, r`$n$ equal impedances in parallel give $\frac{\lvert Z\rvert}n$. So $n\ge\frac{0.989}{0.1}=9.9$, rounded up to 10.`], 0),
    part([r`Berapa faktor Q kapasitor itu di resonansinya?`, r`What is the Q factor of the capacitor at its resonance?`], '', 4.3489, [r`Untuk rangkaian seri $Q=\frac{\omega_0L}r=\frac1r\sqrt{\frac LC}=\frac{0.1305}{0.03}=4.35$.`, r`For a series circuit $Q=\frac{\omega_0L}r=\frac1r\sqrt{\frac LC}=\frac{0.1305}{0.03}=4.35$.`]),
    part([r`Berapa persen keluaran pembagi itu paling banyak bisa lebih besar daripada nilai yang diharapkan?`, r`By at most how many percent can the output of the divider exceed the expected value?`], '%', 1.8145, [r`Keluaran terbesar didapat dengan $R_2=1.01$ kΩ dan $R_1=8.91$ kΩ: $\frac{1.01}{1.01+8.91}=0.10181$, sedangkan seharusnya 0.1. Kelebihannya 1.81%.

Taksiran dengan turunan memberi $\frac{R_1}{R_1+R_2}(1\%+1\%)=1.8\%$, hampir sama.`, r`The largest output comes from $R_2=1.01$ kΩ and $R_1=8.91$ kΩ: $\frac{1.01}{1.01+8.91}=0.10181$, where 0.1 is expected. The excess is 1.81%.

An estimate with derivatives gives $\frac{R_1}{R_1+R_2}(1\%+1\%)=1.8\%$, nearly the same.`]),
    part([r`Sebuah induktor 22 µH ternyata beresonansi sendiri di 18 MHz. Berapa kapasitansi yang paralel dengannya?`, r`An inductor of 22 µH turns out to resonate with itself at 18 MHz. What is the capacitance in parallel with it?`], 'F', 3.5536e-12, [r`Dari $\omega^2LC=1$: $C=\frac1{\omega^2L}=\frac1{(2\pi\cdot18\cdot10^6)^2\cdot22\cdot10^{-6}}=3.55$ pF.`, r`From $\omega^2LC=1$: $C=\frac1{\omega^2L}=\frac1{(2\pi\cdot18\cdot10^6)^2\cdot22\cdot10^{-6}}=3.55$ pF.`])),
  exam('an-x-catu', 'an-catu', 45, ['Catu daya 9 V', 'A 9 V power supply'],
    [r`Sebuah catu daya mengubah tegangan jala-jala menjadi 9 V DC. Trafonya memberi 12 V RMS di 50 Hz. Sebuah jembatan empat dioda membalik setengah gelombang yang negatif, sehingga arusnya selalu lewat dua dioda, masing-masing dengan tegangan maju 0.9 V.

Sebuah kapasitor besar menyimpan muatan di antara dua puncak. Regulator linear sesudahnya membuat 9 V yang tetap dan mengambil arus tetap 0.8 A dari kapasitor itu. Setiap setengah periode kapasitornya diisi di dekat puncak lalu dikosongkan oleh beban. Turunnya tegangan di antara dua puncak disebut riak $\Delta V$.

Bagian terakhir membahas catu yang lebih sederhana dengan dioda zener, yang menjaga tegangannya sendiri selama arusnya cukup besar.`,
    r`A power supply turns the mains voltage into 9 V DC. Its transformer provides 12 V RMS at 50 Hz. A bridge of four diodes turns the negative half-waves around, so that the current always passes two diodes, each with a forward voltage of 0.9 V.

A large capacitor stores charge between two peaks. The linear regulator after it makes a constant 9 V and draws a constant current of 0.8 A from the capacitor. In every half period the capacitor is charged near the peak and then discharged by the load. The fall of the voltage between two peaks is called the ripple $\Delta V$.

The last part deals with a simpler supply using a zener diode, which holds its own voltage constant as long as its current is large enough.`], {},
    [r`Pakai taksiran $\Delta V=\frac I{2fC}$, yang menganggap kapasitornya dikosongkan selama setengah periode penuh. Tegangan rata-ratanya adalah puncak dikurangi setengah riak.`, r`Use the estimate $\Delta V=\frac I{2fC}$, which assumes that the capacitor is discharged for a full half period. The average voltage is the peak minus half the ripple.`],
    part([r`Berapa tegangan puncak di kapasitor?`, r`What is the peak voltage on the capacitor?`], 'V', peakV, [r`Puncak sinusnya $12\sqrt2=16.97$ V. Dua dioda mengurangi 1.8 V, sehingga tersisa 15.17 V.`, r`The peak of the sine is $12\sqrt2=16.97$ V. Two diodes take off 1.8 V, which leaves 15.17 V.`]),
    part([r`Berapa kapasitansi yang diperlukan untuk riak 1.5 V?`, r`What capacitance is needed for a ripple of 1.5 V?`], 'F', 0.8 / 150, [r`$C=\frac I{2f\Delta V}=\frac{0.8}{100\cdot1.5}=5333$ µF.`, r`$C=\frac I{2f\Delta V}=\frac{0.8}{100\cdot1.5}=5333$ µF.`]),
    part([r`Selama berapa persen waktu diodanya menghantar? Anggap dioda menyala saat tegangan sinusnya kembali mencapai tegangan kapasitor dan mati di puncak.`, r`For what percentage of the time do the diodes conduct? Assume that they turn on when the sine reaches the capacitor voltage again and turn off at the peak.`], '%', (acos(1 - 1.5 / peakV) / PI) * 100, [r`Sebelum puncak tegangannya $V_p\cos\theta$. Dioda menyala saat $V_p\cos\theta=V_p-\Delta V$, sehingga $\theta=\arccos\left(1-\frac{1.5}{15.17}\right)=0.448$ rad. Setiap setengah periode panjangnya $\pi$ rad, jadi diodanya menghantar selama $\frac{0.448}\pi=14.3\%$ dari waktu.`, r`Before the peak the voltage is $V_p\cos\theta$. The diodes turn on when $V_p\cos\theta=V_p-\Delta V$, so $\theta=\arccos\left(1-\frac{1.5}{15.17}\right)=0.448$ rad. Every half period is $\pi$ rad long, so the diodes conduct for $\frac{0.448}\pi=14.3\%$ of the time.`]),
    part([r`Berapa arus terbesar yang mengisi kapasitornya, tanpa menghitung arus beban?`, r`What is the largest current charging the capacitor, not counting the load current?`], 'A', 11.02, [r`$i=C\frac{dV}{dt}=2\pi fCV_p\sin\theta$, paling besar saat dioda baru menyala: $2\pi\cdot50\cdot5.333\cdot10^{-3}\cdot15.17\cdot0.4336=11.0$ A. Itu empat belas kali arus beban, karena seluruh muatannya harus diisi dalam waktu yang singkat.`, r`$i=C\frac{dV}{dt}=2\pi fCV_p\sin\theta$, largest when the diodes have just turned on: $2\pi\cdot50\cdot5.333\cdot10^{-3}\cdot15.17\cdot0.4336=11.0$ A. That is fourteen times the load current, because all the charge has to be delivered in a short time.`]),
    part([r`Berapa daya rata-rata yang menjadi panas di regulatornya?`, r`What average power turns into heat in the regulator?`], 'W', (peakV - 9.75) * 0.8, [r`Tegangan rata-rata di masukannya $15.17-0.75=14.42$ V. Selisihnya dengan 9 V dikali arusnya: $5.42\cdot0.8=4.34$ W.`, r`The average voltage at its input is $15.17-0.75=14.42$ V. The difference from 9 V times the current: $5.42\cdot0.8=4.34$ W.`]),
    part([r`Catu lain memakai dioda zener 6.2 V yang paralel dengan beban, dan sebuah resistor $R$ dari masukannya. Masukannya berubah dari 11 sampai 15 V, dan arus bebannya dari 0 sampai 35 mA. Arus zenernya tidak boleh kurang dari 5 mA. $R$ dipilih sebesar mungkin. Berapa daya terbesar yang menjadi panas di zenernya?`, r`Another supply uses a 6.2 V zener diode in parallel with the load, and a resistor $R$ from the input. The input varies from 11 to 15 V, and the load current from 0 to 35 mA. The zener current must not fall below 5 mA. $R$ is chosen as large as possible. What is the largest power that turns into heat in the zener diode?`], 'W', 0.45467, [r`Keadaan yang paling sulit adalah masukan 11 V dengan beban 35 mA. Resistornya harus mengalirkan $35+5=40$ mA, sehingga $R=\frac{11-6.2}{40\ \text{mA}}=120$ Ω.

Zenernya paling panas di 15 V tanpa beban. Arusnya $\frac{15-6.2}{120}=73.3$ mA, dan dayanya $6.2\cdot73.3\ \text{mA}=0.455$ W.`, r`The hardest case is an 11 V input with a 35 mA load. The resistor must carry $35+5=40$ mA, so $R=\frac{11-6.2}{40\ \text{mA}}=120$ Ω.

The zener diode is hottest at 15 V without a load. Its current is $\frac{15-6.2}{120}=73.3$ mA, and its power $6.2\cdot73.3\ \text{mA}=0.455$ W.`])),
  exam('an-x-bias', 'an-bias', 40, ['Lolos dari β', 'Escaping β'],
    [r`Penguatan arus $\beta$ dua transistor dengan tipe yang sama bisa berbeda dua kali lipat. Karena itu titik kerja sebuah penguat tidak boleh bergantung pada $\beta$. Rangkaian bias dengan empat resistor mencapai hal ini.

Dari catu $V_{CC}=12$ V, resistor $R_1=68$ kΩ menuju basis transistor npn, dan $R_2=15$ kΩ menghubungkan basis ke ground. Resistor $R_C=4.7$ kΩ menghubungkan catu ke kolektor, dan $R_E=1.5$ kΩ menghubungkan emitor ke ground.

Transistornya punya $\beta=\frac{I_C}{I_B}=150$ dan tegangan basis-emitor $V_{BE}=0.7$ V, kecuali kalau soalnya menyebut nilai lain. Ia tetap di daerah aktif selama $V_{CE}$ di atas 0.2 V.`,
    r`The current gain $\beta$ of two transistors of the same type can differ by a factor of two. The operating point of an amplifier must therefore not depend on $\beta$. The bias circuit with four resistors achieves this.

From the supply $V_{CC}=12$ V, a resistor $R_1=68$ kΩ leads to the base of an npn transistor, and $R_2=15$ kΩ connects the base to ground. A resistor $R_C=4.7$ kΩ connects the supply to the collector, and $R_E=1.5$ kΩ connects the emitter to ground.

The transistor has $\beta=\frac{I_C}{I_B}=150$ and a base-emitter voltage $V_{BE}=0.7$ V, unless the question states other values. It stays in the active region as long as $V_{CE}$ is above 0.2 V.`], {},
    [r`Ganti pembagi $R_1$, $R_2$ dengan ekuivalen Thévenin-nya: sebuah sumber $V_{BB}$ dengan hambatan $R_B$.`, r`Replace the divider $R_1$, $R_2$ by its Thévenin equivalent: a source $V_{BB}$ with a resistance $R_B$.`],
    part([r`Berapa arus kolektor $I_C$?`, r`What is the collector current $I_C$?`], 'A', 0.92258e-3,
      [r`$V_{BB}=12\cdot\frac{15}{83}=2.169$ V dan $R_B=68\parallel15=12.29$ kΩ. Arus basis mengalir lewat $R_B$, dan arus emitor $(\beta+1)I_B$ lewat $R_E$:

$$I_C=\beta\frac{V_{BB}-V_{BE}}{R_B+(\beta+1)R_E}=\frac{150\cdot1.469}{12\,290+151\cdot1500}=0.923\ \text{mA}$$`, r`$V_{BB}=12\cdot\frac{15}{83}=2.169$ V and $R_B=68\parallel15=12.29$ kΩ. The base current flows through $R_B$, and the emitter current $(\beta+1)I_B$ through $R_E$:

$$I_C=\beta\frac{V_{BB}-V_{BE}}{R_B+(\beta+1)R_E}=\frac{150\cdot1.469}{12\,290+151\cdot1500}=0.923\ \text{mA}$$`]),
    part([r`Berapa tegangan $V_{CE}$ di antara kolektor dan emitor?`, r`What is the voltage $V_{CE}$ between collector and emitter?`], 'V', 6.2708, [r`Di $R_C$ jatuh $0.923\cdot4.7=4.34$ V, dan di $R_E$ jatuh $\frac{151}{150}\cdot0.923\cdot1.5=1.39$ V. Jadi $V_{CE}=12-4.34-1.39=6.27$ V.`, r`Across $R_C$ falls $0.923\cdot4.7=4.34$ V, and across $R_E$ $\frac{151}{150}\cdot0.923\cdot1.5=1.39$ V. So $V_{CE}=12-4.34-1.39=6.27$ V.`]),
    part([r`Transistornya diganti dengan yang lain, dan $\beta$-nya hanya 75. Berapa persen $I_C$ turun?`, r`The transistor is replaced by another whose $\beta$ is only 75. By how many percent does $I_C$ fall?`], '%', 5.4594, [r`Rumus yang sama memberi $\frac{75\cdot1.469}{12\,290+76\cdot1500}=0.872$ mA. $\beta$ turun separuh, tetapi arusnya hanya turun 5.5%, karena $(\beta+1)R_E$ jauh lebih besar daripada $R_B$.`, r`The same formula gives $\frac{75\cdot1.469}{12\,290+76\cdot1500}=0.872$ mA. $\beta$ is halved, but the current falls by only 5.5%, because $(\beta+1)R_E$ is much larger than $R_B$.`]),
    part([r`Dengan $\beta=150$ lagi, suhunya naik 40 K. $V_{BE}$ turun 2 mV untuk setiap kelvin, dan $\beta$ dianggap tetap. Berapa persen $I_C$ naik?`, r`With $\beta=150$ again, the temperature rises by 40 K. $V_{BE}$ falls by 2 mV for every kelvin, and $\beta$ is taken as unchanged. By how many percent does $I_C$ rise?`], '%', 5.4471, [r`$V_{BE}$ turun 80 mV, sehingga pembilang $V_{BB}-V_{BE}$ naik dari 1.469 V sebesar $\frac{0.080}{1.469}=5.4\%$. Arusnya naik sebanyak itu juga.`, r`$V_{BE}$ falls by 80 mV, so the numerator $V_{BB}-V_{BE}$ rises from 1.469 V by $\frac{0.080}{1.469}=5.4\%$. The current rises by the same percentage.`]),
    part([r`Berapa $R_C$ terbesar yang membuat $V_{CE}$ tepat turun ke 0.2 V ($\beta=150$)?`, r`What is the largest $R_C$, at which $V_{CE}$ just drops to 0.2 V ($\beta=150$)?`], 'Ω', 11280, [r`Tegangan emitornya tetap 1.393 V. Yang boleh jatuh di $R_C$ adalah $12-1.393-0.2=10.41$ V, sehingga $R_C=\frac{10.41}{0.9226\ \text{mA}}=11.3$ kΩ.`, r`The emitter voltage stays at 1.393 V. Across $R_C$ at most $12-1.393-0.2=10.41$ V may fall, so $R_C=\frac{10.41}{0.9226\ \text{mA}}=11.3$ kΩ.`])),
  exam('an-x-emitor', 'an-emitor', 45, ['Satu tahap, enam angka', 'One stage, six numbers'],
    [r`Sebuah penguat emitor bersama memakai transistor npn dengan $\beta=180$ dan tegangan Early $V_A=100$ V, yang bekerja di $I_C=0.6$ mA. Sinyalnya datang dari sumber dengan hambatan dalam $R_s=2$ kΩ dan masuk ke basis lewat kapasitor. Kedua resistor bias di basis bersama-sama bernilai $R_1\parallel R_2=25$ kΩ.

Kolektornya dihubungkan ke catu lewat $R_C=6.8$ kΩ, dan ke beban $R_L=10$ kΩ lewat kapasitor kedua. Emitornya dihubungkan ke ground lewat resistor $R_E=1.5$ kΩ yang paralel dengan kapasitor bypass. Untuk sinyal, kapasitor itu bekerja sebagai hubung singkat, sehingga emitornya ada di ground sinyal.

Untuk sinyal kecil transistornya punya $g_m=\frac{I_C}{V_t}$, hambatan masukan $r_\pi=\frac\beta{g_m}$, dan hambatan keluaran $r_o=\frac{V_A}{I_C}$.`,
    r`A common-emitter amplifier uses an npn transistor with $\beta=180$ and an Early voltage $V_A=100$ V, working at $I_C=0.6$ mA. The signal comes from a source with an internal resistance $R_s=2$ kΩ and enters the base through a capacitor. The two bias resistors at the base together amount to $R_1\parallel R_2=25$ kΩ.

The collector is connected to the supply through $R_C=6.8$ kΩ, and to a load $R_L=10$ kΩ through a second capacitor. The emitter is connected to ground through a resistor $R_E=1.5$ kΩ in parallel with a bypass capacitor. For signals this capacitor acts as a short circuit, so the emitter is at signal ground.

For small signals the transistor has $g_m=\frac{I_C}{V_t}$, an input resistance $r_\pi=\frac\beta{g_m}$, and an output resistance $r_o=\frac{V_A}{I_C}$.`], {}, HEAT,
    part([r`Berapa hambatan masukan transistor $r_\pi$?`, r`What is the input resistance $r_\pi$ of the transistor?`], 'Ω', 7755, [r`$g_m=\frac{0.6}{25.85}=23.2$ mS, sehingga $r_\pi=\frac{180}{23.2\ \text{mS}}=7.76$ kΩ.`, r`$g_m=\frac{0.6}{25.85}=23.2$ mS, so $r_\pi=\frac{180}{23.2\ \text{mS}}=7.76$ kΩ.`]),
    part([r`Berapa besar penguatan dari basis ke beban?`, r`What is the size of the gain from the base to the load?`], '', 91.721, [r`$r_o=\frac{100}{0.6\ \text{mA}}=167$ kΩ. Untuk sinyal $R_C$, $R_L$, dan $r_o$ paralel: $6.8\parallel10\parallel167=3.95$ kΩ. Penguatannya $23.2\ \text{mS}\cdot3.95\ \text{kΩ}=91.7$.`, r`$r_o=\frac{100}{0.6\ \text{mA}}=167$ kΩ. For signals $R_C$, $R_L$ and $r_o$ are in parallel: $6.8\parallel10\parallel167=3.95$ kΩ. The gain is $23.2\ \text{mS}\cdot3.95\ \text{kΩ}=91.7$.`]),
    part([r`Berapa besar penguatan dari tegangan sumber, diukur sebelum $R_s$, ke beban?`, r`What is the size of the gain from the source voltage, measured before $R_s$, to the load?`], '', 68.556, [r`Hambatan masukan penguatnya $25\parallel7.755=5.92$ kΩ. Bersama $R_s$ itu membentuk pembagi $\frac{5.92}{5.92+2}=0.747$. Jadi penguatannya $0.747\cdot91.7=68.6$.`, r`The input resistance of the amplifier is $25\parallel7.755=5.92$ kΩ. Together with $R_s$ this forms a divider $\frac{5.92}{5.92+2}=0.747$. So the gain is $0.747\cdot91.7=68.6$.`]),
    part([r`Kapasitor masukannya 1 µF. Di frekuensi berapa kapasitor ini sendiri menurunkan penguatannya 3 dB?`, r`The input capacitor is 1 µF. At what frequency does this capacitor by itself lower the gain by 3 dB?`], 'Hz', 20.098, [r`Kapasitornya melihat $R_s$ dan hambatan masukan yang seri, 7.92 kΩ. $f=\frac1{2\pi\cdot7.92\ \text{kΩ}\cdot1\ \mu\text F}=20.1$ Hz.`, r`The capacitor sees $R_s$ in series with the input resistance, 7.92 kΩ. $f=\frac1{2\pi\cdot7.92\ \text{kΩ}\cdot1\ \mu\text F}=20.1$ Hz.`]),
    part([r`Pada amplitudo sinyal berapa di **basis** harmonik kedua di arus kolektornya mencapai 2% dari dasarnya?`, r`At what signal amplitude at the **base** does the second harmonic in the collector current reach 2% of the fundamental?`], 'V', 2.068e-3, [r`$e^{v/V_t}=1+\frac v{V_t}+\frac{v^2}{2V_t^2}+\dots$ dengan $v=a\cos\omega t$. Suku kuadratnya mengandung $\frac{a^2}{4V_t^2}\cos2\omega t$, sehingga perbandingannya dengan dasar $\frac a{V_t}$ adalah $\frac a{4V_t}$. Jadi $a=0.02\cdot4\cdot25.85=2.07$ mV.`, r`$e^{v/V_t}=1+\frac v{V_t}+\frac{v^2}{2V_t^2}+\dots$ with $v=a\cos\omega t$. The quadratic term contains $\frac{a^2}{4V_t^2}\cos2\omega t$, so its ratio to the fundamental $\frac a{V_t}$ is $\frac a{4V_t}$. So $a=0.02\cdot4\cdot25.85=2.07$ mV.`], 0.02),
    part([r`Berapa kapasitor bypass di emitor yang diperlukan supaya frekuensi sudutnya 50 Hz?`, r`What emitter bypass capacitor is needed for a corner frequency of 50 Hz?`], 'F', 62.094e-6, [r`Dilihat dari emitor, semua hambatan di basis dibagi $\beta+1$: $\frac{r_\pi+R_s\parallel25\ \text k}{181}=\frac{7755+1852}{181}=53.1$ Ω. Paralel dengan $R_E$ hasilnya 51.3 Ω.

Jadi $C=\frac1{2\pi\cdot50\cdot51.3}=62$ µF. Kapasitor ini jauh lebih besar daripada kapasitor masukannya, karena hambatan yang dilihatnya kecil.`, r`Seen from the emitter, every resistance at the base is divided by $\beta+1$: $\frac{r_\pi+R_s\parallel25\ \text k}{181}=\frac{7755+1852}{181}=53.1$ Ω. In parallel with $R_E$ this becomes 51.3 Ω.

So $C=\frac1{2\pi\cdot50\cdot51.3}=62$ µF. This capacitor is much larger than the one at the input, because the resistance it sees is small.`])),
];

export const STAGE_EXAMS = [
  exam('an-x-keluaran', 'an-keluaran', 40, ['Penguat 50 watt', 'A 50 watt amplifier'],
    [r`Tahap keluaran sebuah penguat audio harus mengalirkan arus besar ke pengeras suara dengan hambatan $R_L=4$ Ω. Catunya dua, $+24$ V dan $-24$ V. Di tahap kelas B sebuah transistor npn mengalirkan arus saat keluarannya positif, dan sebuah transistor pnp saat keluarannya negatif. Tanpa sinyal keduanya mati.

Semua sinyal di soal ini sinus. $A$ adalah amplitudo tegangan keluarannya, dan $V=24$ V catu di setiap sisi. Kita anggap transistornya bisa menyala sampai tegangan catu penuh, jadi tegangan jenuhnya diabaikan.

Bagian d dan e memakai model yang lebih teliti untuk daerah di dekat nol: setiap transistor baru menyala kalau masukannya lebih dari 0.7 V, dan sesudah itu keluarannya masukan dikurangi 0.7 V. Kerusakan bentuk gelombang di sana disebut distorsi crossover.`,
    r`The output stage of an audio amplifier has to deliver a large current to a loudspeaker with a resistance $R_L=4$ Ω. There are two supplies, $+24$ V and $-24$ V. In a class B stage an npn transistor delivers the current while the output is positive, and a pnp transistor while it is negative. Without a signal both are off.

All signals in this problem are sines. $A$ is the amplitude of the output voltage, and $V=24$ V the supply on each side. We assume that the transistors can drive the output up to the full supply voltage, so their saturation voltages are neglected.

Parts d and e use a more careful model for the region near zero: each transistor only turns on when the input exceeds 0.7 V, and from then on the output is the input minus 0.7 V. The damage to the waveform there is called crossover distortion.`], {},
    [r`Setiap catu mengalirkan setengah gelombang sinus dengan rata-rata $\frac A{\pi R_L}$. Daya dari kedua catu bersama $P_s=\frac{2VA}{\pi R_L}$.`, r`Each supply delivers half a sine wave with an average of $\frac A{\pi R_L}$. The power from both supplies together is $P_s=\frac{2VA}{\pi R_L}$.`],
    part([r`Berapa daya keluaran pada amplitudo $A=20$ V?`, r`What is the output power at an amplitude of $A=20$ V?`], 'W', 50, [r`Daya rata-rata sebuah sinus $\frac{A^2}{2R_L}=\frac{400}8=50$ W.`, r`The average power of a sine is $\frac{A^2}{2R_L}=\frac{400}8=50$ W.`]),
    part([r`Berapa persen dari daya catunya sampai ke beban pada amplitudo itu?`, r`What percentage of the supply power reaches the load at that amplitude?`], '%', 65.45, [r`$\eta=\frac{A^2/2R_L}{2VA/\pi R_L}=\frac\pi4\cdot\frac AV=0.785\cdot\frac{20}{24}=65.5\%$.`, r`$\eta=\frac{A^2/2R_L}{2VA/\pi R_L}=\frac\pi4\cdot\frac AV=0.785\cdot\frac{20}{24}=65.5\%$.`]),
    part([r`Berapa panas terbesar yang bisa timbul di kedua transistor bersama, untuk amplitudo berapa pun?`, r`What is the largest heat that both transistors together can produce, at any amplitude?`], 'W', 29.18, [r`Panasnya $P=\frac{2VA}{\pi R_L}-\frac{A^2}{2R_L}$. Turunannya nol di $A=\frac{2V}\pi=15.3$ V, dan di sana $P=\frac{2V^2}{\pi^2R_L}=\frac{2\cdot576}{\pi^2\cdot4}=29.2$ W. Jadi panas terbesarnya bukan di daya keluaran penuh.`, r`The heat is $P=\frac{2VA}{\pi R_L}-\frac{A^2}{2R_L}$. Its derivative vanishes at $A=\frac{2V}\pi=15.3$ V, and there $P=\frac{2V^2}{\pi^2R_L}=\frac{2\cdot576}{\pi^2\cdot4}=29.2$ W. So the heat is not largest at full output power.`]),
    part([r`Masukannya sinus dengan puncak 5 V. Selama berapa persen waktu kedua transistor mati, sehingga keluarannya nol?`, r`The input is a sine with a peak of 5 V. For what percentage of the time are both transistors off, so that the output is zero?`], '%', 8.9423, [r`Keduanya mati selama $\lvert5\sin\theta\rvert<0.7$, yaitu $\lvert\theta\rvert<\arcsin0.14$ di sekitar setiap persilangan nol. Bagiannya $\frac{2\arcsin0.14}\pi=8.9\%$.`, r`Both are off while $\lvert5\sin\theta\rvert<0.7$, that is, for $\lvert\theta\rvert<\arcsin0.14$ around every zero crossing. The fraction is $\frac{2\arcsin0.14}\pi=8.9\%$.`]),
    part([r`Distorsi harmonik total adalah nilai RMS semua harmonik di atas dasar dibagi nilai RMS dasarnya. Berapa nilainya untuk sinyal itu, dalam persen?`, r`The total harmonic distortion is the RMS value of all harmonics above the fundamental divided by the RMS value of the fundamental. What is it for that signal, in percent?`], '%', 8.8529,
      [r`Keluarannya $5(\sin\theta-a)$ dengan $a=0.14$ selama transistornya menyala. Koefisien Fourier dasarnya

$$b_1=5\left[1-\frac2\pi\left(\arcsin a+a\sqrt{1-a^2}\right)\right]=4.112\ \text V$$

Daya total dihitung dari rata-rata kuadratnya:

$$\overline{v^2}=25\cdot\frac2\pi\left[\left(\tfrac12+a^2\right)\left(\tfrac\pi2-\arcsin a\right)-\tfrac32a\sqrt{1-a^2}\right]=8.519\ \text V^2$$

Dasarnya menyumbang $\frac{b_1^2}2=8.453$, dan sisanya milik harmonik lain. Jadi distorsinya $\sqrt{\frac{\overline{v^2}}{b_1^2/2}-1}=8.9\%$.`, r`While a transistor is on, the output is $5(\sin\theta-a)$ with $a=0.14$. The Fourier coefficient of the fundamental is

$$b_1=5\left[1-\frac2\pi\left(\arcsin a+a\sqrt{1-a^2}\right)\right]=4.112\ \text V$$

The total power follows from the mean square:

$$\overline{v^2}=25\cdot\frac2\pi\left[\left(\tfrac12+a^2\right)\left(\tfrac\pi2-\arcsin a\right)-\tfrac32a\sqrt{1-a^2}\right]=8.519\ \text V^2$$

The fundamental accounts for $\frac{b_1^2}2=8.453$, and the rest belongs to the other harmonics. So the distortion is $\sqrt{\frac{\overline{v^2}}{b_1^2/2}-1}=8.9\%$.`]),
    part([r`Sebagai pembanding, tahap kelas A memakai satu transistor yang selalu menyala dan sebuah sumber arus tetap ke $-24$ V. Tahap ini harus memberi 50 W yang sama dengan arus sekecil mungkin. Berapa panasnya saat tidak ada sinyal?`, r`For comparison, a class A stage uses one transistor that is always on and a constant current source to $-24$ V. It has to deliver the same 50 W with the smallest possible current. How much heat does it produce when there is no signal?`], 'W', 240, [r`Di puncak negatif sumber arusnya sendiri harus mengalirkan arus beban $\frac{20}4=5$ A. Arus itu mengalir terus dari $+24$ V ke $-24$ V, sehingga panasnya $48\cdot5=240$ W.`, r`At the negative peak the current source alone has to deliver the load current of $\frac{20}4=5$ A. That current flows all the time from $+24$ V to $-24$ V, so the heat is $48\cdot5=240$ W.`])),
  exam('an-x-cermin', 'an-cermin', 40, ['Arus dari satu resistor', 'Currents from one resistor'],
    [r`Cermin arus menyalin satu arus acuan ke banyak tempat di sebuah rangkaian. Transistor npn pertama punya kolektor yang disambungkan ke basisnya sendiri. Arus acuan mengalir ke sana lewat resistor 22 kΩ dari catu 12 V. Basis dan emitor transistor kedua dihubungkan ke basis dan emitor transistor pertama, sehingga $V_{BE}$ keduanya sama dan arus kolektornya hampir sama.

Kedua transistor punya $V_{BE}=0.7$ V, $\beta=80$, dan tegangan Early $V_A=75$ V, sehingga $I_C=I_Se^{V_{BE}/V_t}\left(1+\frac{V_{CE}}{V_A}\right)$.

Cermin Widlar punya tambahan sebuah resistor di emitor transistor kedua. Resistor itu mengurangi $V_{BE}$-nya, sehingga arus keluarannya jauh lebih kecil daripada arus acuannya.`,
    r`A current mirror copies one reference current to many places in a circuit. The first npn transistor has its collector connected to its own base. The reference current flows into it through a 22 kΩ resistor from a 12 V supply. The base and emitter of the second transistor are connected to those of the first, so both have the same $V_{BE}$ and nearly the same collector current.

Both transistors have $V_{BE}=0.7$ V, $\beta=80$, and an Early voltage $V_A=75$ V, so that $I_C=I_Se^{V_{BE}/V_t}\left(1+\frac{V_{CE}}{V_A}\right)$.

A Widlar mirror has an additional resistor at the emitter of the second transistor. It reduces that transistor's $V_{BE}$, so the output current becomes much smaller than the reference current.`], {}, HEAT,
    part([r`Berapa arus acuan yang mengalir lewat resistor 22 kΩ?`, r`What reference current flows through the 22 kΩ resistor?`], 'A', 11.3 / 22e3, [r`$I_{ref}=\frac{12-0.7}{22\ \text{kΩ}}=0.514$ mA.`, r`$I_{ref}=\frac{12-0.7}{22\ \text{kΩ}}=0.514$ mA.`]),
    part([r`Berapa arus keluaran cermin sederhana itu kalau efek Early diabaikan?`, r`What is the output current of the simple mirror, neglecting the Early effect?`], 'A', 0.50111e-3, [r`Arus acuannya juga memasok basis kedua transistor: $I_{ref}=I_C+\frac{2I_C}\beta$. Jadi $I_C=\frac{I_{ref}}{1+2/80}=\frac{0.5136}{1.025}=0.501$ mA.`, r`The reference current also supplies the bases of both transistors: $I_{ref}=I_C+\frac{2I_C}\beta$. So $I_C=\frac{I_{ref}}{1+2/80}=\frac{0.5136}{1.025}=0.501$ mA.`]),
    part([r`Kolektor transistor kedua ada di $V_{CE}=8$ V, sedangkan kolektor transistor pertama di 0.7 V. Berapa arus keluarannya dengan efek Early?`, r`The collector of the second transistor is at $V_{CE}=8$ V, while that of the first is at 0.7 V. What is the output current with the Early effect?`], 'A', 0.54943e-3, [r`Kedua arus berbanding seperti faktor Early-nya: $0.5011\cdot\frac{1+8/75}{1+0.7/75}=0.549$ mA. Salinannya hampir 10% terlalu besar.`, r`The two currents are in the ratio of their Early factors: $0.5011\cdot\frac{1+8/75}{1+0.7/75}=0.549$ mA. The copy is almost 10% too large.`]),
    part([r`Resistor emitor berapa yang membuat cermin Widlar mengeluarkan 25 µA dari arus acuan yang sama? Abaikan arus basis dan efek Early.`, r`What emitter resistor makes a Widlar mirror deliver 25 µA from the same reference current? Neglect base currents and the Early effect.`], 'Ω', 3125.4, [r`Selisih $V_{BE}$ kedua transistor jatuh di resistor itu: $I_oR=V_t\ln\frac{I_{ref}}{I_o}$. Jadi $R=\frac{25.85\ \text{mV}}{25\ \mu\text A}\ln20.5=3.13$ kΩ.`, r`The difference of the two $V_{BE}$ falls across that resistor: $I_oR=V_t\ln\frac{I_{ref}}{I_o}$. So $R=\frac{25.85\ \text{mV}}{25\ \mu\text A}\ln20.5=3.13$ kΩ.`]),
    part([r`Berapa hambatan keluaran cermin Widlar itu? Pakai pendekatan $r_o(1+g_mR)$.`, r`What is the output resistance of that Widlar mirror? Use the approximation $r_o(1+g_mR)$.`], 'Ω', 12.068e6, [r`$g_mR=\frac{I_o}{V_t}\cdot\frac{V_t}{I_o}\ln\frac{I_{ref}}{I_o}=\ln20.5=3.02$, dan $r_o=\frac{75\ \text V}{25\ \mu\text A}=3$ MΩ. Hasilnya $3\cdot4.02=12.1$ MΩ.`, r`$g_mR=\frac{I_o}{V_t}\cdot\frac{V_t}{I_o}\ln\frac{I_{ref}}{I_o}=\ln20.5=3.02$, and $r_o=\frac{75\ \text V}{25\ \mu\text A}=3$ MΩ. The result is $3\cdot4.02=12.1$ MΩ.`]),
    part([r`Kedua transistor cermin sederhana tidak pernah benar-benar sama. Berapa persen arusnya meleset kalau untuk arus yang sama $V_{BE}$ keduanya berbeda 1.5 mV?`, r`The two transistors of a simple mirror are never exactly equal. By how many percent is the current off if their $V_{BE}$ for equal currents differ by 1.5 mV?`], '%', (exp(1.5 / 25.85) - 1) * 100, [r`Di cermin keduanya mendapat $V_{BE}$ yang sama, sehingga perbandingan arusnya $e^{1.5/25.85}=1.0598$. Galatnya 6.0%.`, r`In the mirror both receive the same $V_{BE}$, so the ratio of the currents is $e^{1.5/25.85}=1.0598$. The error is 6.0%.`])),
  exam('an-x-saklar', 'an-saklar', 45, ['Dari sampel ke daya', 'From sampling to power'],
    [r`Transistor MOS dipakai sebagai saklar di dua dunia yang sangat berbeda.

**Sample and hold.** Tiga bagian pertama membahas rangkaian yang menyimpan nilai sesaat sebuah sinyal untuk pengubah analog ke digital 14 bit dengan skala penuh 4 V. Saat saklarnya menyala, dengan hambatan $R_{on}=80$ Ω, kapasitor $C_H=200$ pF mengikuti sinyalnya. Saat saklarnya mati, kapasitor itu menahan tegangannya, tetapi arus bocor 2 nA perlahan mengosongkannya. Satu LSB adalah skala penuh dibagi $2^{14}$, yaitu 244 µV.

**Saklar daya.** Tiga bagian terakhir membahas transistor yang menyalakan dan mematikan arus 6 A dari 24 V sebanyak 200 000 kali per detik. Gerbangnya digerakkan dengan 12 V. Transistor yang lebih lebar punya $R_{on}$ yang lebih kecil tetapi muatan gerbang $Q_g$ yang lebih besar. Untuk teknologi ini hasil kalinya tetap: $R_{on}Q_g=60$ mΩ·nC. Untuk rugi hantarnya, anggap arus 6 A mengalir terus-menerus.`,
    r`MOS transistors serve as switches in two very different worlds.

**Sample and hold.** The first three parts deal with a circuit that stores the momentary value of a signal for a 14-bit analogue-to-digital converter with a full scale of 4 V. While the switch is on, with a resistance $R_{on}=80$ Ω, the capacitor $C_H=200$ pF follows the signal. While it is off, the capacitor holds its voltage, but a leakage current of 2 nA slowly discharges it. One LSB is the full scale divided by $2^{14}$, which is 244 µV.

**Power switch.** The last three parts deal with a transistor that turns a current of 6 A from 24 V on and off 200,000 times a second. Its gate is driven with 12 V. A wider transistor has a smaller $R_{on}$ but a larger gate charge $Q_g$. For this technology their product is fixed: $R_{on}Q_g=60$ mΩ·nC. For the conduction loss, assume that the 6 A flow continuously.`], {},
    [r`Konstanta Boltzmann $k=1.381\cdot10^{-23}$ J/K, dan suhunya 300 K. Setiap kali gerbangnya diisi dan dikosongkan, energi $Q_gV_g$ terbuang.`, r`Boltzmann's constant is $k=1.381\cdot10^{-23}$ J/K, and the temperature is 300 K. Every time the gate is charged and discharged, the energy $Q_gV_g$ is lost.`],
    part([r`Dalam kasus terburuk masukannya melompat sebesar skala penuh. Paling sedikit berapa lama saklarnya harus menyala supaya galat di kapasitornya tinggal setengah LSB?`, r`In the worst case the input jumps by the full scale. For at least how long must the switch be on to bring the error on the capacitor down to half an LSB?`], 's', 1.6636e-7, [r`Galatnya meluruh sebagai $e^{-t/\tau}$ dengan $\tau=80\cdot200\ \text{pF}=16$ ns. Setengah LSB adalah $2^{-15}$ dari skala penuh, sehingga $t=\tau\ln2^{15}=15\ln2\cdot16=166$ ns.`, r`The error decays as $e^{-t/\tau}$ with $\tau=80\cdot200\ \text{pF}=16$ ns. Half an LSB is $2^{-15}$ of the full scale, so $t=\tau\ln2^{15}=15\ln2\cdot16=166$ ns.`]),
    part([r`Berapa lama kapasitornya bisa menahan nilai itu sebelum turun setengah LSB?`, r`How long can the capacitor hold the value before it has drooped by half an LSB?`], 's', 1.2207e-5, [r`Arus yang tetap menurunkan tegangannya secara lurus: $t=\frac{C\Delta V}I=\frac{200\ \text{pF}\cdot122\ \mu\text V}{2\ \text{nA}}=12.2$ µs.`, r`A constant current lowers the voltage in a straight line: $t=\frac{C\Delta V}I=\frac{200\ \text{pF}\cdot122\ \mu\text V}{2\ \text{nA}}=12.2$ µs.`]),
    part([r`Derau termal di $R_{on}$ ikut tersimpan saat saklarnya mati. Berapa nilai RMS-nya di kapasitor?`, r`The thermal noise of $R_{on}$ is stored along with the signal when the switch turns off. What is its RMS value on the capacitor?`], 'V', 4.5511e-6, [r`Energi rata-rata derau di kapasitor $\frac12C\overline{v^2}=\frac12kT$, sehingga $v=\sqrt{\frac{kT}C}=4.55$ µV, berapa pun $R_{on}$-nya. Ini jauh di bawah satu LSB.`, r`The average noise energy on the capacitor is $\frac12C\overline{v^2}=\frac12kT$, so $v=\sqrt{\frac{kT}C}=4.55$ µV, whatever $R_{on}$ is. This is far below one LSB.`]),
    part([r`Muatan gerbang berapa yang membuat rugi hantar ditambah rugi gerbang saklar daya itu paling kecil, dalam nC?`, r`What gate charge makes the sum of conduction loss and gate loss of the power switch the smallest, in nC?`], '', 30,
      [r`Dengan $K=R_{on}Q_g=6\cdot10^{-11}$ Ω C ruginya $P=\frac{I^2K}{Q_g}+Q_gV_gf$. Turunannya nol di

$$Q_g=I\sqrt{\frac K{V_gf}}=6\sqrt{\frac{6\cdot10^{-11}}{12\cdot2\cdot10^5}}=30\ \text{nC}$$`, r`With $K=R_{on}Q_g=6\cdot10^{-11}$ Ω C the loss is $P=\frac{I^2K}{Q_g}+Q_gV_gf$. Its derivative vanishes at

$$Q_g=I\sqrt{\frac K{V_gf}}=6\sqrt{\frac{6\cdot10^{-11}}{12\cdot2\cdot10^5}}=30\ \text{nC}$$`]),
    part([r`Berapa jumlah rugi hantar dan rugi gerbang di titik terbaik itu?`, r`What is the sum of conduction and gate loss at that best point?`], 'W', 0.144, [r`$R_{on}=\frac{60}{30}=2$ mΩ, sehingga rugi hantarnya $36\cdot0.002=72$ mW. Rugi gerbangnya $30\ \text{nC}\cdot12\cdot2\cdot10^5=72$ mW juga: di titik terbaik keduanya sama. Jumlahnya 144 mW.`, r`$R_{on}=\frac{60}{30}=2$ mΩ, so the conduction loss is $36\cdot0.002=72$ mW. The gate loss is $30\ \text{nC}\cdot12\cdot2\cdot10^5=72$ mW as well: at the best point the two are equal. The sum is 144 mW.`]),
    part([r`Saat berpindah, transistornya untuk sesaat membawa arus dan tegangan sekaligus. Menyala dan mati masing-masing memakan 12 ns, dan daya sesaatnya selama itu rata-rata $\frac12VI$. Berapa rugi perpindahannya?`, r`While switching, the transistor carries current and voltage at the same time for a moment. Turning on and turning off take 12 ns each, with an average power of $\frac12VI$ during that time. What is the switching loss?`], 'W', 0.3456, [r`$\frac12VI(t_{naik}+t_{turun})f=\frac12\cdot24\cdot6\cdot24\ \text{ns}\cdot2\cdot10^5=0.346$ W. Ini lebih besar daripada kedua rugi yang lain bersama-sama.`, r`$\frac12VI(t_{on}+t_{off})f=\frac12\cdot24\cdot6\cdot24\ \text{ns}\cdot2\cdot10^5=0.346$ W. This is more than the other two losses together.`])),
  exam('an-x-opamp', 'an-opamp', 45, ['Anggaran galat penguat 50 kali', 'Error budget of a gain of 50'],
    [r`Sebuah penguat membalik dibuat dari op-amp dengan $R_1=2$ kΩ di antara sinyal dan masukan $-$, dan $R_2=100$ kΩ di antara keluaran dan masukan $-$. Masukan $+$ dihubungkan ke ground. Dengan op-amp yang ideal penguatannya tepat $-\frac{R_2}{R_1}=-50$.

Op-amp yang nyata punya beberapa kekurangan:

| Besaran | Lambang | Nilai |
| penguatan DC tanpa umpan balik | $A_0$ | $2\cdot10^4$ |
| tegangan offset di antara kedua masukan | $V_{OS}$ | 0.8 mV |
| arus bias rata-rata kedua masukan | $I_B$ | 60 nA |
| selisih arus bias kedua masukan | $I_{OS}$ | 8 nA |
| frekuensi saat penguatannya 1 | $f_u$ | 1.2 MHz |
| perubahan keluaran tercepat (slew rate) | $SR$ | 0.5 V/µs |

Kita hitung akibat setiap kekurangan itu satu per satu.`,
    r`An inverting amplifier is built from an op-amp with $R_1=2$ kΩ between the signal and the $-$ input, and $R_2=100$ kΩ between the output and the $-$ input. The $+$ input is connected to ground. With an ideal op-amp the gain is exactly $-\frac{R_2}{R_1}=-50$.

A real op-amp has several shortcomings:

| Quantity | Symbol | Value |
| DC gain without feedback | $A_0$ | $2\cdot10^4$ |
| offset voltage between the inputs | $V_{OS}$ | 0.8 mV |
| average bias current of the inputs | $I_B$ | 60 nA |
| difference of the two bias currents | $I_{OS}$ | 8 nA |
| frequency at which its gain is 1 | $f_u$ | 1.2 MHz |
| fastest change of the output (slew rate) | $SR$ | 0.5 V/µs |

We calculate the effect of each shortcoming separately.`], {},
    [r`Galat yang muncul di antara kedua masukan op-amp diperkuat dengan penguatan derau $1+\frac{R_2}{R_1}=51$, bukan 50.`, r`An error that appears between the inputs of the op-amp is amplified by the noise gain $1+\frac{R_2}{R_1}=51$, not by 50.`],
    part([r`Berapa besar tegangan keluaran yang disebabkan oleh $V_{OS}$ tanpa sinyal?`, r`What is the size of the output voltage caused by $V_{OS}$ without a signal?`], 'V', 40.8e-3, [r`$V_{OS}$ bekerja seperti sumber di masukan $+$, sehingga keluarannya $51\cdot0.8=40.8$ mV.`, r`$V_{OS}$ acts like a source at the $+$ input, so the output is $51\cdot0.8=40.8$ mV.`]),
    part([r`Berapa besar tegangan keluaran yang disebabkan oleh $I_B$?`, r`What is the size of the output voltage caused by $I_B$?`], 'V', 6e-3, [r`Masukan $-$ tetap di 0 V, sehingga tidak ada arus lewat $R_1$. Seluruh $I_B$ mengalir lewat $R_2$: $60\ \text{nA}\cdot100\ \text{kΩ}=6$ mV.`, r`The $-$ input stays at 0 V, so no current flows through $R_1$. All of $I_B$ flows through $R_2$: $60\ \text{nA}\cdot100\ \text{kΩ}=6$ mV.`]),
    part([r`Resistor berapa di antara masukan $+$ dan ground yang menghapus akibat $I_B$?`, r`What resistor between the $+$ input and ground cancels the effect of $I_B$?`], 'Ω', 1960.8, [r`Kedua masukan harus melihat hambatan yang sama: $R_1\parallel R_2=2\parallel100=1.96$ kΩ. Yang tersisa hanya selisih kedua arusnya, $I_{OS}R_2=0.8$ mV.`, r`Both inputs must see the same resistance: $R_1\parallel R_2=2\parallel100=1.96$ kΩ. Only the difference of the two currents remains, $I_{OS}R_2=0.8$ mV.`]),
    part([r`Berapa persen penguatan DC-nya lebih kecil daripada 50 karena $A_0$ tidak tak hingga?`, r`By how many percent is the DC gain smaller than 50 because $A_0$ is not infinite?`], '%', 0.25435, [r`Penguatannya $-50\cdot\frac1{1+51/A_0}$. Galatnya $\frac{51/20000}{1+51/20000}=0.254\%$.`, r`The gain is $-50\cdot\frac1{1+51/A_0}$. The error is $\frac{51/20000}{1+51/20000}=0.254\%$.`]),
    part([r`Berapa lebar pita penguat ini untuk sinyal kecil?`, r`What is the bandwidth of this amplifier for small signals?`], 'Hz', 23529, [r`Penguatan op-ampnya turun sebagai $\frac{f_u}f$. Penguatan deraunya 51 tercapai di $\frac{1.2\ \text{MHz}}{51}=23.5$ kHz, dan itulah lebar pitanya.`, r`The gain of the op-amp falls as $\frac{f_u}f$. It reaches the noise gain of 51 at $\frac{1.2\ \text{MHz}}{51}=23.5$ kHz, and that is the bandwidth.`]),
    part([r`Berapa amplitudo keluaran terbesar di frekuensi itu sebelum slew rate-nya membatasi?`, r`What is the largest output amplitude at that frequency before the slew rate limits it?`], 'V', 5e5 / (2 * PI * 23529.4), [r`Kemiringan terbesar sebuah sinus $2\pi fA$, dan nilainya tidak boleh melebihi $SR$. Jadi $A=\frac{5\cdot10^5}{2\pi\cdot23\,529}=3.38$ V.`, r`The steepest slope of a sine is $2\pi fA$, which may not exceed $SR$. So $A=\frac{5\cdot10^5}{2\pi\cdot23\,529}=3.38$ V.`])),
];

export const SYSTEM_EXAMS = [
  exam('an-x-nonlinear', 'an-nonlinear', 40, ['Pembanding, log, dan penyearah', 'Comparator, logarithm and rectifier'],
    [r`Soal ini membahas tiga rangkaian op-amp yang sengaja dibuat tidak linear.

**Schmitt trigger membalik** (bagian a dan b). Sinyalnya masuk ke masukan $-$. Keluarannya hanya bisa $+10$ V atau $-10$ V. Resistor $R_2=47$ kΩ menghubungkan keluaran ke masukan $+$, dan $R_1=4.7$ kΩ menghubungkan masukan $+$ ke ground. Karena itu ambangnya bergantung pada keadaan keluarannya.

**Penguat logaritma** (bagian c dan d). Sinyal positif $v$ mendorong arus lewat $R=10$ kΩ ke masukan $-$ sebuah op-amp. Arus itu diteruskan lewat transistor di jalur umpan baliknya, dengan arus $I=I_Se^{V_{BE}/V_t}$ dan $I_S=2\cdot10^{-15}$ A. Besar keluarannya sama dengan $V_{BE}$.

**Penyearah presisi** (bagian e dan f). Sebuah dioda dengan tegangan maju 0.65 V ada di dalam loop umpan balik, di antara keluaran op-amp dan keluaran rangkaian. Untuk masukan positif keluaran rangkaian mengikuti masukannya. Untuk masukan negatif diodanya mati, dan op-ampnya jenuh di $-11$ V. Penguatan op-ampnya $2\cdot10^4$, dan slew rate-nya 2 V/µs.`,
    r`This problem deals with three op-amp circuits that are made nonlinear on purpose.

**Inverting Schmitt trigger** (parts a and b). The signal enters the $-$ input. The output can only be $+10$ V or $-10$ V. A resistor $R_2=47$ kΩ connects the output to the $+$ input, and $R_1=4.7$ kΩ connects the $+$ input to ground. The threshold therefore depends on the state of the output.

**Logarithmic amplifier** (parts c and d). A positive signal $v$ drives a current through $R=10$ kΩ to the $-$ input of an op-amp. That current continues through a transistor in the feedback path, with a current $I=I_Se^{V_{BE}/V_t}$ and $I_S=2\cdot10^{-15}$ A. The size of the output equals $V_{BE}$.

**Precision rectifier** (parts e and f). A diode with a forward voltage of 0.65 V sits inside the feedback loop, between the op-amp's output and the output of the circuit. For positive inputs the output of the circuit follows the input. For negative inputs the diode is off, and the op-amp saturates at $-11$ V. The gain of the op-amp is $2\cdot10^4$, and its slew rate 2 V/µs.`], {}, HEAT,
    part([r`Berapa ambang atas Schmitt trigger itu?`, r`What is the upper threshold of the Schmitt trigger?`], 'V', 0.90909, [r`Selama keluarannya $+10$ V, masukan $+$ ada di $10\cdot\frac{R_1}{R_1+R_2}=10\cdot\frac{4.7}{51.7}=0.909$ V. Keluarannya baru berpindah kalau sinyalnya naik melewati nilai ini.`, r`While the output is at $+10$ V, the $+$ input is at $10\cdot\frac{R_1}{R_1+R_2}=10\cdot\frac{4.7}{51.7}=0.909$ V. The output only switches when the signal rises past this value.`]),
    part([r`Masukannya gelombang segitiga antara $-4$ dan $+4$ V dengan frekuensi 100 Hz. Berapa lama setelah masukannya melewati nol sambil naik keluarannya berpindah?`, r`The input is a triangle wave between $-4$ and $+4$ V with a frequency of 100 Hz. How long after the input passes zero while rising does the output switch?`], 's', 0.90909 / 1600, [r`Masukannya naik 8 V dalam setengah periode, 5 ms. Kemiringannya 1.6 V/ms, sehingga ambangnya tercapai setelah $\frac{0.909}{1.6}=0.568$ ms.`, r`The input rises by 8 V in half a period, 5 ms. The slope is 1.6 V/ms, so the threshold is reached after $\frac{0.909}{1.6}=0.568$ ms.`]),
    part([r`Berapa besar keluaran penguat logaritma untuk masukan 2 V?`, r`What is the size of the logarithmic amplifier's output for an input of 2 V?`], 'V', VT * log(1e11), [r`Arusnya $\frac{2\ \text V}{10\ \text{kΩ}}=200$ µA, sehingga $V_{BE}=V_t\ln\frac{200\ \mu\text A}{2\ \text{fA}}=25.85\ \text{mV}\cdot\ln10^{11}=0.655$ V.`, r`The current is $\frac{2\ \text V}{10\ \text{kΩ}}=200$ µA, so $V_{BE}=V_t\ln\frac{200\ \mu\text A}{2\ \text{fA}}=25.85\ \text{mV}\cdot\ln10^{11}=0.655$ V.`]),
    part([r`Masukan penguat logaritma itu turun dari 2 V ke 5 mV. Berapa besar perubahan keluarannya?`, r`The input of the logarithmic amplifier falls from 2 V to 5 mV. By how much does its output change?`], 'V', VT * log(400), [r`Hanya perbandingannya yang penting: $V_t\ln\frac2{0.005}=V_t\ln400=0.155$ V. Rentang 400 kali dimampatkan menjadi 155 mV.`, r`Only the ratio matters: $V_t\ln\frac2{0.005}=V_t\ln400=0.155$ V. A range of 400 times is compressed into 155 mV.`]),
    part([r`Dioda biasa baru menyala di sekitar 0.65 V. Berapa masukan yang diperlukan supaya penyearah presisi ini menyala?`, r`An ordinary diode only turns on at about 0.65 V. What input is needed to turn on this precision rectifier?`], 'V', 32.5e-6, [r`Op-ampnya harus mengeluarkan 0.65 V, dan untuk itu selisih masukannya cukup $\frac{0.65}{20\,000}=32.5$ µV. Tegangan dioda dibagi dengan penguatan op-amp.`, r`The op-amp has to deliver 0.65 V, for which an input difference of $\frac{0.65}{20\,000}=32.5$ µV is enough. The diode voltage is divided by the gain of the op-amp.`]),
    part([r`Masukannya tiba-tiba berubah dari negatif ke positif. Berapa lama sampai diodanya menyala?`, r`The input suddenly changes from negative to positive. How long does it take until the diode conducts?`], 's', 5.825e-6, [r`Keluaran op-ampnya harus naik dari $-11$ V ke $+0.65$ V, sejauh 11.65 V. Dengan 2 V/µs itu memakan 5.83 µs. Selama waktu itu penyearahnya tidak bekerja.`, r`The op-amp's output has to rise from $-11$ V to $+0.65$ V, a distance of 11.65 V. At 2 V/µs this takes 5.83 µs. During that time the rectifier does not work.`])),
  exam('an-x-osilator', 'an-osilator', 45, ['Tiga cara membuat 1 kHz', 'Three ways to make 1 kHz'],
    [r`Osilator adalah rangkaian yang membuat sinyal berulang tanpa masukan. Soal ini membandingkan beberapa jenisnya.

**Jembatan Wien** (bagian a dan b). Penguat dengan penguatan $K$ memberi keluarannya kembali ke masukannya lewat $R$ dan $C$ yang seri, lalu $R$ dan $C$ yang paralel ke ground, dengan $R=6.8$ kΩ dan $C=22$ nF. Osilasinya bertahan tepat di $K=3$.

**Multivibrator** (bagian c). Sebuah op-amp dengan keluaran $\pm V$ mengisi kapasitor $C=4.7$ nF lewat $R=33$ kΩ. Keluarannya berpindah setiap kali tegangan kapasitornya mencapai $\pm\beta V$ dengan $\beta=\frac{R_1}{R_1+R_2}$, $R_1=10$ kΩ, dan $R_2=22$ kΩ.

**Pewaktu 555** (bagian d dan e). Kapasitor $C=47$ nF diisi lewat $R_1+R_2$ dan dikosongkan lewat $R_2$ saja, selalu di antara $\frac13$ dan $\frac23$ tegangan catu. Di sini $R_1=2.2$ kΩ dan $R_2=15$ kΩ. Keluarannya tinggi selama pengisian.

**Osilator geser fase** (bagian f) memakai tiga tahap $RC$ yang sama secara berurutan, tanpa penyangga di antaranya.`,
    r`An oscillator is a circuit that makes a repeating signal without an input. This problem compares several kinds.

**Wien bridge** (parts a and b). An amplifier of gain $K$ feeds its output back to its input through $R$ and $C$ in series, followed by $R$ and $C$ in parallel to ground, with $R=6.8$ kΩ and $C=22$ nF. The oscillation is sustained at exactly $K=3$.

**Multivibrator** (part c). An op-amp with outputs $\pm V$ charges a capacitor $C=4.7$ nF through $R=33$ kΩ. The output switches every time the capacitor voltage reaches $\pm\beta V$ with $\beta=\frac{R_1}{R_1+R_2}$, $R_1=10$ kΩ and $R_2=22$ kΩ.

**The 555 timer** (parts d and e). A capacitor $C=47$ nF is charged through $R_1+R_2$ and discharged through $R_2$ alone, always between $\frac13$ and $\frac23$ of the supply voltage. Here $R_1=2.2$ kΩ and $R_2=15$ kΩ. The output is high during charging.

**A phase-shift oscillator** (part f) uses three equal $RC$ stages in a row, without buffers between them.`], {},
    [r`Untuk jembatan Wien dengan $K$ sedikit di atas 3, amplitudonya tumbuh sebagai $e^{t/\tau}$ dengan $\tau=\frac{2RC}{K-3}$.`, r`For a Wien bridge with $K$ slightly above 3, the amplitude grows as $e^{t/\tau}$ with $\tau=\frac{2RC}{K-3}$.`],
    part([r`Pada frekuensi berapa osilator Wien itu berosilasi?`, r`At what frequency does the Wien oscillator oscillate?`], 'Hz', 1063.9, [r`Jaringannya tidak menggeser fase hanya saat $\omega RC=1$. Jadi $f=\frac1{2\pi RC}=\frac1{2\pi\cdot6800\cdot22\ \text{nF}}=1064$ Hz.`, r`The network shifts no phase only when $\omega RC=1$. So $f=\frac1{2\pi RC}=\frac1{2\pi\cdot6800\cdot22\ \text{nF}}=1064$ Hz.`]),
    part([r`Penguatannya diatur ke $K=3.05$. Berapa lama amplitudonya tumbuh 1000 kali?`, r`The gain is set to $K=3.05$. How long does the amplitude take to grow 1000 times?`], 's', (2 * 6800 * 22e-9 * log(1000)) / 0.05, [r`Persamaan lingkarnya $(sRC)^2+(3-K)sRC+1=0$ punya akar dengan bagian nyata $\frac{K-3}{2RC}$. Jadi $\tau=\frac{2RC}{0.05}=5.98$ ms, dan $t=\tau\ln1000=41$ ms.`, r`The loop equation $(sRC)^2+(3-K)sRC+1=0$ has roots with a real part $\frac{K-3}{2RC}$. So $\tau=\frac{2RC}{0.05}=5.98$ ms, and $t=\tau\ln1000=41$ ms.`]),
    part([r`Berapa frekuensi multivibratornya?`, r`What is the frequency of the multivibrator?`], 'Hz', 4985.4, [r`Kapasitornya berjalan dari $-\beta V$ menuju $+V$ dan berhenti di $+\beta V$, sehingga setengah periodenya $RC\ln\frac{1+\beta}{1-\beta}$. Dengan $\beta=0.3125$: $f=\frac1{2RC\ln\frac{1.3125}{0.6875}}=4985$ Hz.`, r`The capacitor goes from $-\beta V$ towards $+V$ and stops at $+\beta V$, so half a period is $RC\ln\frac{1+\beta}{1-\beta}$. With $\beta=0.3125$: $f=\frac1{2RC\ln\frac{1.3125}{0.6875}}=4985$ Hz.`]),
    part([r`Berapa frekuensi pewaktu 555 itu?`, r`What is the frequency of the 555 timer?`], 'Hz', 953.28, [r`Baik mengisi dari $\frac13$ ke $\frac23$ maupun mengosongkannya kembali memakan $RC\ln2$. Periodenya $\ln2\cdot(R_1+2R_2)C$, sehingga $f=\frac1{\ln2\cdot32.2\ \text{kΩ}\cdot47\ \text{nF}}=953$ Hz.`, r`Both charging from $\frac13$ to $\frac23$ and discharging back take $RC\ln2$. The period is $\ln2\cdot(R_1+2R_2)C$, so $f=\frac1{\ln2\cdot32.2\ \text{kΩ}\cdot47\ \text{nF}}=953$ Hz.`]),
    part([r`Selama berapa persen dari setiap periode keluaran 555 itu tinggi?`, r`For what percentage of every period is the output of the 555 high?`], '%', 53.416, [r`Pengisiannya lewat $R_1+R_2$ dan pengosongannya lewat $R_2$, sehingga bagiannya $\frac{R_1+R_2}{R_1+2R_2}=\frac{17.2}{32.2}=53.4\%$.`, r`Charging goes through $R_1+R_2$ and discharging through $R_2$, so the fraction is $\frac{R_1+R_2}{R_1+2R_2}=\frac{17.2}{32.2}=53.4\%$.`]),
    part([r`Osilator geser fase itu memakai tiga tahap lolos **rendah** dengan $R=6.8$ kΩ dan $C=22$ nF. Perbandingan masukan dan keluaran jaringannya $\frac{v_i}{v_o}=1+6x+5x^2+x^3$ dengan $x=j\omega RC$. Pada frekuensi berapa ia berosilasi?`, r`The phase-shift oscillator uses three **low-pass** stages with $R=6.8$ kΩ and $C=22$ nF. The ratio of input to output of the network is $\frac{v_i}{v_o}=1+6x+5x^2+x^3$ with $x=j\omega RC$. At what frequency does it oscillate?`], 'Hz', 1063.86 * sqrt(6), [r`Penguatnya membalik tanda, sehingga jaringannya harus memberi perbandingan yang nyata dan negatif. Bagian imajinernya $6\omega RC-(\omega RC)^3$ nol di $\omega RC=\sqrt6$. Jadi $f=1064\sqrt6=2606$ Hz.

Di sana $1-5\cdot6=-29$, sehingga penguatannya harus paling sedikit 29.`, r`The amplifier inverts, so the network must give a ratio that is real and negative. The imaginary part $6\omega RC-(\omega RC)^3$ vanishes at $\omega RC=\sqrt6$. So $f=1064\sqrt6=2606$ Hz.

There $1-5\cdot6=-29$, so the gain has to be at least 29.`])),
  exam('an-x-regulator', 'an-regulator', 45, ['9 V ke 3.3 V', '9 V to 3.3 V'],
    [r`Sebuah rangkaian memerlukan 3.3 V dengan arus 0.6 A, tetapi catunya 9 V. Kita bandingkan dua cara menurunkan tegangannya.

**Regulator linear.** Sebuah transistor di antara catu dan keluaran menahan selisih tegangannya, dan seluruh arus beban mengalir lewatnya. Penguat galat dengan penguatan $A=2000$ membandingkan bagian $\beta=0.5$ dari keluaran dengan sebuah acuan. Tanpa loop ini hambatan keluarannya 2 Ω.

Udaranya 45 °C, dan sambungan transistornya tidak boleh melebihi 125 °C. Panas mengalir dari sambungan ke kotak ($\theta_{jc}=3$ K/W), dari kotak ke pendingin ($\theta_{cs}=0.5$ K/W), lalu dari pendingin ke udara. Hambatan panas $\theta$ menyatakan kenaikan suhu per watt.

**Buck.** Saklar menghubungkan induktor 10 µH bergantian ke 9 V dan ke ground, sebanyak $10^6$ kali per detik. Komponennya dianggap ideal.

Acuan celah pita menjumlahkan $V_{BE}$, yang turun 2 mV/K, dengan $K\,\Delta V_{BE}$, yang naik dengan suhu. $\Delta V_{BE}=V_t\ln10$ adalah selisih $V_{BE}$ dua transistor dengan rapat arus yang berbanding 10.`,
    r`A circuit needs 3.3 V at a current of 0.6 A, but the supply is 9 V. We compare two ways of lowering the voltage.

**Linear regulator.** A transistor between supply and output takes up the voltage difference, and the whole load current flows through it. An error amplifier of gain $A=2000$ compares a fraction $\beta=0.5$ of the output with a reference. Without this loop the output resistance is 2 Ω.

The air is at 45 °C, and the junction of the transistor may not exceed 125 °C. Heat flows from the junction to the case ($\theta_{jc}=3$ K/W), from the case to a heat sink ($\theta_{cs}=0.5$ K/W), and from the heat sink to the air. The thermal resistance $\theta$ states the rise in temperature per watt.

**Buck converter.** A switch connects an inductor of 10 µH alternately to 9 V and to ground, $10^6$ times a second. The components are taken as ideal.

The bandgap reference adds $V_{BE}$, which falls by 2 mV/K, and $K\,\Delta V_{BE}$, which rises with temperature. $\Delta V_{BE}=V_t\ln10$ is the difference of the $V_{BE}$ of two transistors whose current densities are in the ratio 10.`], {},
    [r`$V_t=25.85$ mV di 300 K, sehingga $V_t$ naik $\frac{25.85}{300}=0.0862$ mV per kelvin.`, r`$V_t=25.85$ mV at 300 K, so $V_t$ rises by $\frac{25.85}{300}=0.0862$ mV per kelvin.`],
    part([r`Berapa daya yang menjadi panas di regulator linearnya?`, r`What power turns into heat in the linear regulator?`], 'W', 3.42, [r`$(9-3.3)\cdot0.6=3.42$ W. Bebannya sendiri hanya memakai $3.3\cdot0.6=1.98$ W.`, r`$(9-3.3)\cdot0.6=3.42$ W. The load itself uses only $3.3\cdot0.6=1.98$ W.`]),
    part([r`Berapa hambatan panas terbesar dari pendingin ke udara yang masih boleh, dalam K/W?`, r`What is the largest allowed thermal resistance from the heat sink to the air, in K/W?`], '', 19.892, [r`Suhunya boleh naik $125-45=80$ K dengan 3.42 W, sehingga seluruh hambatan panasnya paling besar $\frac{80}{3.42}=23.4$ K/W. Dikurangi $3+0.5$ tersisa 19.9 K/W.`, r`The temperature may rise by $125-45=80$ K with 3.42 W, so the total thermal resistance is at most $\frac{80}{3.42}=23.4$ K/W. Subtracting $3+0.5$ leaves 19.9 K/W.`]),
    part([r`Berapa hambatan keluaran regulator itu dengan loopnya?`, r`What is the output resistance of the regulator with its loop?`], 'Ω', 1.998e-3, [r`Umpan balik membagi hambatan keluaran dengan $1+A\beta=1001$: $\frac2{1001}=2.0$ mΩ.`, r`Feedback divides the output resistance by $1+A\beta=1001$: $\frac2{1001}=2.0$ mΩ.`]),
    part([r`Berapa pengali $K$ yang membuat acuannya tidak berubah dengan suhu?`, r`What factor $K$ makes the reference independent of temperature?`], '', 2 / ((log(10) * 25.85) / 300), [r`$\Delta V_{BE}$ naik $\ln10\cdot0.0862=0.198$ mV/K. Kenaikan $K$ kali itu harus menghapus penurunan 2 mV/K, sehingga $K=\frac2{0.198}=10.1$.`, r`$\Delta V_{BE}$ rises by $\ln10\cdot0.0862=0.198$ mV/K. $K$ times this must cancel the fall of 2 mV/K, so $K=\frac2{0.198}=10.1$.`]),
    part([r`Regulatornya diganti buck. Berapa riak arus induktornya, dari puncak ke puncak?`, r`The regulator is replaced by the buck converter. What is the ripple of the inductor current, peak to peak?`], 'A', 0.209, [r`Rata-rata tegangan induktor nol, sehingga bagian waktu saklarnya di 9 V adalah $D=\frac{3.3}9=0.3667$. Selama $D\cdot1$ µs induktornya mendapat $9-3.3=5.7$ V, dan arusnya naik $\frac{5.7\cdot0.3667\ \mu\text s}{10\ \mu\text H}=0.209$ A.`, r`The average inductor voltage is zero, so the fraction of time that the switch is at 9 V is $D=\frac{3.3}9=0.3667$. For $D\cdot1$ µs the inductor receives $9-3.3=5.7$ V, and its current rises by $\frac{5.7\cdot0.3667\ \mu\text s}{10\ \mu\text H}=0.209$ A.`]),
    part([r`Berapa arus rata-rata yang diambil buck ideal itu dari catu 9 V?`, r`What average current does this ideal buck converter draw from the 9 V supply?`], 'A', 0.22, [r`Tidak ada daya yang hilang, sehingga $9I=3.3\cdot0.6$ dan $I=0.22$ A. Regulator linear mengambil seluruh 0.6 A.`, r`No power is lost, so $9I=3.3\cdot0.6$ and $I=0.22$ A. The linear regulator draws the full 0.6 A.`])),
  exam('an-x-papan', 'an-papan', 45, ['Timbangan di sebelah motor', 'A scale next to a motor'],
    [r`Sebuah timbangan mengukur lenturan batang logam dengan strain gauge, yaitu resistor tipis yang ditempel di batang itu. Kalau batangnya meregang sebesar $\varepsilon$ (perubahan panjang dibagi panjang), hambatannya berubah $\frac{\Delta R}R=2\varepsilon$. Angka 2 itu disebut faktor gauge. Di sini $R=350$ Ω dan $\varepsilon=800\cdot10^{-6}$.

Gauge itu menjadi bagian dari jembatan empat resistor 350 Ω yang diberi 5 V. Keluarannya selisih tegangan di antara kedua titik tengah jembatan.

Selisih kecil itu diperkuat oleh penguat instrumentasi. Tahap pertamanya dua op-amp dengan resistor umpan balik $R=20$ kΩ masing-masing dan satu resistor bersama $R_G=200$ Ω, sehingga penguatannya $1+\frac{2R}{R_G}$. Tahap keduanya penguat beda dengan penguatan $K=2$, dibuat dari resistor dengan toleransi 0.1%.

CMRR menyatakan berapa kali lebih kuat selisih kedua masukan diperkuat daripada tegangan yang sama di keduanya. Di sebelah timbangan ada sebuah motor yang mengganggu sinyalnya.`,
    r`A scale measures the bending of a metal beam with strain gauges, thin resistors glued to the beam. When the beam stretches by $\varepsilon$ (change of length divided by length), the resistance changes by $\frac{\Delta R}R=2\varepsilon$. The number 2 is called the gauge factor. Here $R=350$ Ω and $\varepsilon=800\cdot10^{-6}$.

The gauge is part of a bridge of four 350 Ω resistors supplied with 5 V. Its output is the voltage difference between the two midpoints of the bridge.

This small difference is amplified by an instrumentation amplifier. Its first stage has two op-amps with a feedback resistor $R=20$ kΩ each and one shared resistor $R_G=200$ Ω, so its gain is $1+\frac{2R}{R_G}$. Its second stage is a difference amplifier with a gain $K=2$, made of resistors with a tolerance of 0.1%.

The CMRR states how many times more strongly the difference of the inputs is amplified than a voltage common to both. Next to the scale is a motor that disturbs the signal.`], {},
    [r`CMRR terburuk penguat beda dengan toleransi resistor $\delta$ adalah $\frac{1+K}{4\delta}$. Tahap pertama hanya memperkuat selisihnya, sehingga ia mengalikan CMRR itu dengan penguatannya.`, r`The worst CMRR of a difference amplifier with resistor tolerance $\delta$ is $\frac{1+K}{4\delta}$. The first stage amplifies only the difference, so it multiplies this CMRR by its gain.`],
    part([r`Hanya satu dari empat resistor itu sebuah gauge. Berapa keluaran jembatannya?`, r`Only one of the four resistors is a gauge. What is the output of the bridge?`], 'V', (5 * 0.0016) / 4.0032, [r`Dengan $x=\frac{\Delta R}R=0.0016$ satu titik tengah ada di $5\cdot\frac{1+x}{2+x}$ dan yang lain di 2.5 V. Selisihnya $\frac{5x}{4+2x}=2.00$ mV.`, r`With $x=\frac{\Delta R}R=0.0016$ one midpoint is at $5\cdot\frac{1+x}{2+x}$ and the other at 2.5 V. The difference is $\frac{5x}{4+2x}=2.00$ mV.`]),
    part([r`Sekarang keempatnya gauge: dua di sisi yang meregang, dua di sisi yang tertekan, dan dipasang supaya semuanya saling menguatkan. Berapa keluarannya?`, r`Now all four are gauges: two on the side that is stretched, two on the side that is compressed, and arranged so that they reinforce each other. What is the output?`], 'V', 8e-3, [r`Satu titik tengah ada di $5\cdot\frac{1+x}2$ dan yang lain di $5\cdot\frac{1-x}2$. Selisihnya $5x=8$ mV, empat kali lebih besar dan tepat linear.`, r`One midpoint is at $5\cdot\frac{1+x}2$ and the other at $5\cdot\frac{1-x}2$. The difference is $5x=8$ mV, four times larger and exactly linear.`]),
    part([r`Berapa penguatan total kedua tahap penguat instrumentasi itu?`, r`What is the total gain of both stages of the instrumentation amplifier?`], '', 402, [r`Tahap pertama memberi $1+\frac{40}{0.2}=201$, dan yang kedua 2. Totalnya 402.`, r`The first stage gives $1+\frac{40}{0.2}=201$, and the second 2. The total is 402.`]),
    part([r`Berapa CMRR terburuk seluruh penguat, dalam dB?`, r`What is the worst CMRR of the whole amplifier, in dB?`], 'dB', 20 * log10((201 * 3) / 0.004), [r`Penguat bedanya sendiri $\frac{1+2}{4\cdot0.001}=750$. Tahap pertama mengalikannya dengan 201, sehingga menjadi $1.51\cdot10^5$, yaitu 103.6 dB.`, r`The difference amplifier alone has $\frac{1+2}{4\cdot0.001}=750$. The first stage multiplies it by 201, which makes $1.51\cdot10^5$, or 103.6 dB.`]),
    part([r`Tegangan di kabel motor berubah 40 V dalam 50 ns. Di antara kabel itu dan jalur sinyal ada kapasitansi 0.5 pF, dan jalur sinyalnya punya hambatan 350 Ω ke ground lewat jembatan. Berapa tegangan gangguan yang timbul?`, r`The voltage on the motor cable changes by 40 V in 50 ns. There is a capacitance of 0.5 pF between that cable and the signal trace, and the signal trace has a resistance of 350 Ω to ground through the bridge. What interference voltage arises?`], 'V', 0.14, [r`Arus lewat kapasitansi itu $C\frac{dV}{dt}=0.5\ \text{pF}\cdot8\cdot10^8\ \text{V/s}=0.4$ mA. Lewat 350 Ω arus itu menjadi 0.14 V, tujuh belas kali sinyal keempat gauge.`, r`The current through this capacitance is $C\frac{dV}{dt}=0.5\ \text{pF}\cdot8\cdot10^8\ \text{V/s}=0.4$ mA. Through 350 Ω it becomes 0.14 V, seventeen times the signal of the four gauges.`]),
    part([r`Arus motor sebesar 3 A kembali ke catu lewat jalur ground 15 mΩ yang juga dipakai jembatan. Berapa kali sinyal keempat gauge tegangan yang timbul di jalur itu?`, r`The motor current of 3 A returns to the supply through a ground trace of 15 mΩ that the bridge also uses. How many times the signal of the four gauges is the voltage that arises along that trace?`], '', 5.625, [r`$3\ \text A\cdot15\ \text{mΩ}=45$ mV, dan $\frac{45}8=5.6$. Karena itu jembatannya harus punya kabel ground sendiri.`, r`$3\ \text A\cdot15\ \text{mΩ}=45$ mV, and $\frac{45}8=5.6$. This is why the bridge needs a ground wire of its own.`])),
];

export const ANALOG_OLYMPIAD = [
  exam('an-o-opamp', 'an-opamp', 50, ['Kotak yang membandingkan', 'A box that compares'],
    [r`Sebuah kotak punya dua masukan, $a$ dan $b$, dan dua keluaran, $o$ dan $g$. Di antara kedua masukannya hanya ada hambatan yang luar biasa besar, jadi **tidak ada arus** yang masuk ke $a$ atau $b$. Di antara keluarannya ada sumber tegangan sempurna dengan nilai

$$E=G\,(V_a-V_b)$$

$V_a$ dan $V_b$ adalah tegangan di kedua masukan terhadap ground. $G$ adalah **penguatan** kotak itu, sebuah bilangan positif yang sangat besar. Terminal $g$ selalu dihubungkan ke ground, jadi tegangan di $o$ terhadap ground sama dengan $E$. Kotak ini adalah model sebuah **op-amp**.

Kotak itu dipakai di tiga rangkaian.

Rangkaian 1 (bagian a, b, dan f): sinyal $V_{in}$ masuk ke $a$. Sebuah resistor $R_1$ menghubungkan $o$ ke $b$, dan sebuah resistor $R_2$ menghubungkan $b$ ke ground.

Rangkaian 2 (bagian c): ada empat resistor yang sama besar. Satu menghubungkan sumber $V_1$ ke $b$, satu menghubungkan $o$ ke $b$, satu menghubungkan sumber $V_2$ ke $a$, dan satu menghubungkan $a$ ke ground.

Rangkaian 3 (bagian d dan e): $a$ dihubungkan langsung ke ground. Sebuah kapasitor $C=50$ nF menghubungkan masukan $V_{in}$ ke $b$, dan sebuah resistor $R=20$ kΩ menghubungkan $o$ ke $b$.

Di setiap rangkaian, tentukan tegangan keluarannya.`, r`A box has two inputs, $a$ and $b$, and two outputs, $o$ and $g$. Between its two inputs there is only an enormously large resistance, so **no current** flows into $a$ or $b$. Between its outputs there is a perfect voltage source of the value

$$E=G\,(V_a-V_b)$$

$V_a$ and $V_b$ are the voltages at the two inputs relative to ground. $G$ is the **gain** of the box, a very large positive number. Terminal $g$ is always connected to ground, so the voltage at $o$ relative to ground equals $E$. This box is a model of an **op-amp**.

The box is used in three circuits.

Circuit 1 (parts a, b and f): the signal $V_{in}$ enters at $a$. A resistor $R_1$ connects $o$ to $b$, and a resistor $R_2$ connects $b$ to ground.

Circuit 2 (part c): there are four equal resistors. One connects the source $V_1$ to $b$, one connects $o$ to $b$, one connects the source $V_2$ to $a$, and one connects $a$ to ground.

Circuit 3 (parts d and e): $a$ is connected directly to ground. A capacitor $C=50$ nF connects the input $V_{in}$ to $b$, and a resistor $R=20$ kΩ connects $o$ to $b$.

In each circuit, find the output voltage.`],
    { source: { name: 'USAPhO 2016, soal A2 (ditulis ulang, dengan angka lain; (b) dan (e) ditambahkan)', url: 'https://www.aapt.org/physicsteam/upload/USAPhO-2016-Solutions.pdf' } },
    [r`Sebagian keluaran kembali ke $b$. Kalau $V_b$ terlalu kecil, keluarannya naik dan ikut menaikkan $V_b$. Jadi umpan balik ini menahan $V_b\approx V_a$, sejauh $G$ mengizinkan. Setelah itu yang diperlukan hanya hukum arus di $b$.`, r`Part of the output returns to $b$. If $V_b$ is too small, the output rises and raises $V_b$ with it. So this feedback holds $V_b\approx V_a$, as far as $G$ allows. After that you only need the current law at $b$.`],
    part([r`Rangkaian 1 dengan $R_1=9$ kΩ, $R_2=1$ kΩ, dan $G=1000$ yang belum tak hingga. Berapa penguatannya, $\frac{V_o}{V_{in}}$?`, r`Circuit 1 with $R_1=9$ kΩ, $R_2=1$ kΩ and $G=1000$, which is not yet infinite. What is its gain, $\frac{V_o}{V_{in}}$?`], '', 10 / 1.01, [r`Tidak ada arus yang masuk ke $b$, jadi $R_1$ dan $R_2$ membentuk pembagi tegangan: $V_b=\beta V_o$ dengan

$$\beta=\frac{R_2}{R_1+R_2}=\frac1{10}$$

Masukkan ke aturan kotaknya, $V_o=G(V_{in}-\beta V_o)$, dan selesaikan untuk $V_o$:

$$\frac{V_o}{V_{in}}=\frac G{1+\beta G}=\frac1{\frac1G+\beta}=\frac1{0.001+0.1}=9.90$$

Untuk $G\to\infty$ hasilnya $\frac1\beta=1+\frac{R_1}{R_2}=10$. Hanya perbandingan resistornya yang masih berperan.`, r`No current flows into $b$, so $R_1$ and $R_2$ form a voltage divider: $V_b=\beta V_o$ with

$$\beta=\frac{R_2}{R_1+R_2}=\frac1{10}$$

Insert this into the rule of the box, $V_o=G(V_{in}-\beta V_o)$, and solve for $V_o$:

$$\frac{V_o}{V_{in}}=\frac G{1+\beta G}=\frac1{\frac1G+\beta}=\frac1{0.001+0.1}=9.90$$

For $G\to\infty$ the result is $\frac1\beta=1+\frac{R_1}{R_2}=10$. Only the ratio of the resistors still matters.`], 0.002),
    part([r`Berapa $G$ terkecil supaya penguatan rangkaian itu meleset paling banyak 0.1% dari 10?`, r`What is the smallest $G$ for which the gain of this circuit is within 0.1% of 10?`], '', 9990, [r`Dibandingkan dengan nilai idealnya $\frac1\beta$, penguatan itu lebih kecil sebesar bagian

$$1-\frac{\beta G}{1+\beta G}=\frac1{1+\beta G}$$

Ini harus paling besar 0.001. Jadi $1+\frac G{10}=1000$, dan $G=9990$. Op-amp yang nyata mencapai $G=10^5$ atau lebih pada frekuensi rendah.`, r`Compared with its ideal value $\frac1\beta$, the gain is smaller by the fraction

$$1-\frac{\beta G}{1+\beta G}=\frac1{1+\beta G}$$

This must be at most 0.001. So $1+\frac G{10}=1000$, and $G=9990$. Real op-amps reach $G=10^5$ or more at low frequency.`], 0.002),
    part([r`Rangkaian 2 dengan $V_1=2.3$ V, $V_2=5.1$ V, dan $G\to\infty$. Berapa keluarannya?`, r`Circuit 2 with $V_1=2.3$ V, $V_2=5.1$ V and $G\to\infty$. What is its output?`], 'V', 2.8, [r`**Di $a$.** Dua resistor yang sama membagi $V_2$ menjadi separuh: $V_a=\frac{V_2}2$.

**Di $b$.** Arus dari $V_1$ harus sama dengan arus yang terus ke $o$: $\frac{V_1-V_b}R=\frac{V_b-V_o}R$. Jadi $V_b=\frac{V_1+V_o}2$.

**Umpan balik.** Untuk $G\to\infty$ berlaku $V_a=V_b$. Maka

$$V_o=V_2-V_1=5.1-2.3=2.8\text{ V}$$

Rangkaian ini mengurangkan dua tegangan. Nilai $R$ tidak muncul di hasilnya.`, r`**At $a$.** Two equal resistors divide $V_2$ in half: $V_a=\frac{V_2}2$.

**At $b$.** The current from $V_1$ must equal the current that goes on to $o$: $\frac{V_1-V_b}R=\frac{V_b-V_o}R$. So $V_b=\frac{V_1+V_o}2$.

**The feedback.** For $G\to\infty$ we have $V_a=V_b$. Hence

$$V_o=V_2-V_1=5.1-2.3=2.8\text{ V}$$

This circuit subtracts two voltages. The value of $R$ does not appear in the result.`]),
    part([r`Rangkaian 3, dengan $G\to\infty$. Masukannya naik 3 V setiap milidetik. Berapa besar tegangan keluarannya, tanpa tanda?`, r`Circuit 3, with $G\to\infty$. The input rises 3 V every millisecond. What is the size of the output voltage, without its sign?`], 'V', 3, [r`Terminal $a$ ada di ground, jadi $V_b=V_a=0$. Tegangan di kapasitor karena itu sama dengan $V_{in}$, dan arusnya $C\frac{dV_{in}}{dt}$. Arus ini tidak bisa masuk ke kotak, jadi semuanya lewat $R$ menuju $o$:

$$V_o=-RC\,\frac{dV_{in}}{dt}$$

Dengan $RC=20\text{ kΩ}\cdot50\text{ nF}=1$ ms hasilnya $V_o=-3$ V, dan besarnya 3 V. Rangkaian ini menghitung turunan masukannya.`, r`Terminal $a$ is at ground, so $V_b=V_a=0$. The voltage across the capacitor is therefore $V_{in}$, and its current is $C\frac{dV_{in}}{dt}$. This current cannot enter the box, so all of it flows through $R$ towards $o$:

$$V_o=-RC\,\frac{dV_{in}}{dt}$$

With $RC=20\text{ kΩ}\cdot50\text{ nF}=1$ ms the result is $V_o=-3$ V, and its size is 3 V. This circuit computes the derivative of its input.`]),
    part([r`Rangkaian 3 sekarang mendapat masukan sinus. Pada frekuensi berapa amplitudo keluarannya sama dengan amplitudo masukannya?`, r`Circuit 3 now receives a sine as its input. At which frequency is the amplitude of the output equal to that of the input?`], 'Hz', 159.15, [r`Turunan dari $A\sin\omega t$ punya amplitudo $\omega A$. Jadi penguatannya $\omega RC$, dan itu 1 kalau

$$f=\frac1{2\pi RC}=\frac1{2\pi\cdot10^{-3}}=159\text{ Hz}$$

Di atas frekuensi ini penguatannya terus naik. Itu sebabnya pengambil turunan memperkuat derau yang berfrekuensi tinggi, dan di praktik ditambahkan sebuah resistor kecil seri dengan kapasitornya.`, r`The derivative of $A\sin\omega t$ has the amplitude $\omega A$. So the gain is $\omega RC$, and this is 1 if

$$f=\frac1{2\pi RC}=\frac1{2\pi\cdot10^{-3}}=159\text{ Hz}$$

Above this frequency the gain keeps rising. That is why a differentiator amplifies high-frequency noise, and why in practice a small resistor is added in series with the capacitor.`]),
    part([r`Soal aslinya memakai rangkaian 1 dengan 8.2 kΩ dari $o$ ke $b$ dan 560 Ω dari $b$ ke ground, dan $G\to\infty$. Berapa $\frac{V_o}{V_{in}}$?`, r`The original problem uses circuit 1 with 8.2 kΩ from $o$ to $b$ and 560 Ω from $b$ to ground, and $G\to\infty$. What is $\frac{V_o}{V_{in}}$?`], '', 1 + 8200 / 560, [r`Menurut (a) untuk $G\to\infty$ penguatannya

$$1+\frac{R_1}{R_2}=1+\frac{8200}{560}=15.6$$`, r`By (a), for $G\to\infty$ the gain is

$$1+\frac{R_1}{R_2}=1+\frac{8200}{560}=15.6$$`])),
];
