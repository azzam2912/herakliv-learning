// Exam problems on analogue electronics; format in ../circuits/exam.js, checks in tests/analog.js. V_t = 25.85 mV.
import { exam, part, r } from '../circuits/exam.js';

const { PI, SQRT1_2, SQRT2, acos, exp, log, log10, sqrt } = Math;
const VT = 0.02585;
const HEAT = [r`$V_t=25.85$ mV.`, r`$V_t=25.85$ mV.`];
const peakV = 12 * SQRT2 - 1.8;

export const BASIC_EXAMS = [
  exam('an-x-komponen', 'an-komponen', 40, ['Kapasitor yang diukur di 200 MHz', 'A capacitor measured at 200 MHz'],
    [r`Kapasitor 47 nF punya ESL 0.8 nH dan ESR 30 mΩ. Sebuah pembagi 10:1 memakai 9 kΩ dan 1 kΩ, keduanya 1%.`, r`A 47 nF capacitor has 0.8 nH of ESL and 30 mΩ of ESR. A 10:1 divider uses 9 kΩ and 1 kΩ, both 1%.`], {},
    [r`Rangkaian seri R, L, C. Untuk pembagi, kasus terburuknya kedua resistor meleset berlawanan arah.`, r`A series R, L, C circuit. For the divider the worst case has the resistors off in opposite directions.`],
    part([r`Frekuensi resonansi sendirinya?`, r`Its self-resonant frequency?`], 'Hz', 25.955e6, [r`$\frac1{2\pi\sqrt{0.8\ \text n\cdot47\ \text n}}$.`, r`$\frac1{2\pi\sqrt{0.8\ \text n\cdot47\ \text n}}$.`]),
    part([r`Impedansinya di 200 MHz?`, r`Its impedance at 200 MHz?`], 'Ω', 0.98883, [r`$\omega L=1.005$ Ω dikurangi $\frac1{\omega C}=0.017$ Ω. Tiga puluh kali ESR-nya.`, r`$\omega L=1.005$ Ω minus $\frac1{\omega C}=0.017$ Ω. Over thirty times its ESR.`]),
    part([r`Paling sedikit berapa kapasitor seperti ini secara paralel supaya impedansinya di bawah 0.1 Ω di 200 MHz?`, r`At least how many of these in parallel bring the impedance below 0.1 Ω at 200 MHz?`], '', 10, [r`$\frac{0.989}{0.1}=9.9$.`, r`$\frac{0.989}{0.1}=9.9$.`], 0),
    part([r`Faktor Q-nya di resonansi?`, r`Its Q factor at resonance?`], '', 4.3489, [r`$\frac{1}{r}\sqrt{\frac LC}$.`, r`$\frac{1}{r}\sqrt{\frac LC}$.`]),
    part([r`Galat terburuk keluaran pembagi, dalam persen (yang terbesar ke atas)?`, r`The divider's worst output error, in percent (the largest one upwards)?`], '%', 1.8145, [r`$\frac{1.01}{1.01+8.91}\cdot10-1$. Rumus sensitivitas memberi 1.8.`, r`$\frac{1.01}{1.01+8.91}\cdot10-1$. The sensitivity formula gives 1.8.`]),
    part([r`Induktor 22 µH berresonansi sendiri di 18 MHz. Kapasitansi paralelnya?`, r`A 22 µH inductor resonates with itself at 18 MHz. Its parallel capacitance?`], 'F', 3.5536e-12, [r`$\frac1{\omega^2L}$.`, r`$\frac1{\omega^2L}$.`])),
  exam('an-x-catu', 'an-catu', 45, ['Catu daya 9 V', 'A 9 V power supply'],
    [r`Trafo 12 V RMS, 50 Hz, jembatan dengan dioda 0.9 V, beban arus tetap 0.8 A. Setelah kapasitor ada regulator linear 9 V.`, r`A 12 V RMS, 50 Hz transformer, a bridge of 0.9 V diodes, a constant 0.8 A load. A 9 V linear regulator follows the capacitor.`], {},
    [r`Pakai taksiran $\Delta V=\frac I{2fC}$ kecuali diminta lain, dan rata-rata = puncak dikurangi setengah riak.`, r`Use the estimate $\Delta V=\frac I{2fC}$ unless told otherwise, with average = peak minus half the ripple.`],
    part([r`Tegangan puncak di kapasitor?`, r`The peak voltage on the capacitor?`], 'V', peakV, [r`$16.97-1.8$.`, r`$16.97-1.8$.`]),
    part([r`Kapasitor untuk riak 1.5 V?`, r`The capacitor for 1.5 V of ripple?`], 'F', 0.8 / 150, [r`$\frac{0.8}{100\cdot1.5}=5333$ µF.`, r`$\frac{0.8}{100\cdot1.5}=5333$ µF.`]),
    part([r`Berapa persen waktu diodanya menghantar?`, r`For what percentage of the time do the diodes conduct?`], '%', (acos(1 - 1.5 / peakV) / PI) * 100, [r`$\arccos\left(1-\frac{1.5}{15.17}\right)=0.448$ rad.`, r`$\arccos\left(1-\frac{1.5}{15.17}\right)=0.448$ rad.`]),
    part([r`Arus puncak pengisian kapasitornya (tanpa beban)?`, r`The capacitor's peak charging current (without the load)?`], 'A', 11.02, [r`$2\pi fCV_p\sin\theta$. Empat belas kali beban.`, r`$2\pi fCV_p\sin\theta$. Fourteen times the load.`]),
    part([r`Panas rata-rata di regulatornya?`, r`The average heat in the regulator?`], 'W', (peakV - 9.75) * 0.8, [r`$(15.17-0.75-9)\cdot0.8$.`, r`$(15.17-0.75-9)\cdot0.8$.`]),
    part([r`Zener 6.2 V dari 11 sampai 15 V harus menahan beban 0 sampai 35 mA dengan arus zener minimal 5 mA. Panas terbesarnya kalau $R$ dipilih sebesar mungkin?`, r`A 6.2 V zener from 11 to 15 V must hold a load of 0 to 35 mA with at least 5 mA in the zener. Its largest heat, with $R$ as large as allowed?`], 'W', 0.45467, [r`$R=\frac{4.8}{40\ \text m}=120$ Ω, lalu $6.2\cdot\frac{8.8}{120}$.`, r`$R=\frac{4.8}{40\ \text m}=120$ Ω, then $6.2\cdot\frac{8.8}{120}$.`])),
  exam('an-x-bias', 'an-bias', 40, ['Lolos dari β', 'Escaping β'],
    [r`$V_{CC}=12$ V, $R_1=68$ kΩ, $R_2=15$ kΩ, $R_C=4.7$ kΩ, $R_E=1.5$ kΩ, $\beta=150$, $V_{BE}=0.7$ V.`, r`$V_{CC}=12$ V, $R_1=68$ kΩ, $R_2=15$ kΩ, $R_C=4.7$ kΩ, $R_E=1.5$ kΩ, $\beta=150$, $V_{BE}=0.7$ V.`], {},
    [r`Ganti pembaginya dengan ekuivalen Thévenin.`, r`Replace the divider by its Thévenin equivalent.`],
    part([r`$I_C$?`, r`$I_C$?`], 'A', 0.92258e-3, [r`$V_{BB}=2.169$ V, $R_B=12.29$ kΩ: $\frac{150\cdot1.469}{12290+151\cdot1500}$.`, r`$V_{BB}=2.169$ V, $R_B=12.29$ kΩ: $\frac{150\cdot1.469}{12290+151\cdot1500}$.`]),
    part([r`$V_{CE}$?`, r`$V_{CE}$?`], 'V', 6.2708, [r`$12-4.34-1.39$.`, r`$12-4.34-1.39$.`]),
    part([r`Berapa persen $I_C$ turun kalau $\beta$ hanya 75?`, r`By what percentage does $I_C$ fall if $\beta$ is only 75?`], '%', 5.4594, [r`0.872 mA. $\beta$ turun separuh, arusnya 5.5%.`, r`0.872 mA. Half the $\beta$, 5.5% less current.`]),
    part([r`Berapa persen $I_C$ naik kalau suhunya naik 40 K ($V_{BE}$ turun 2 mV/K, $\beta$ tetap)?`, r`By what percentage does $I_C$ rise when it gets 40 K warmer ($V_{BE}$ falls 2 mV/K, $\beta$ unchanged)?`], '%', 5.4471, [r`$\frac{80\ \text m}{1.469}$.`, r`$\frac{80\ \text m}{1.469}$.`]),
    part([r`$R_C$ terbesar (dengan $\beta=150$) sebelum $V_{CE}$ jatuh ke 0.2 V?`, r`The largest $R_C$ (with $\beta=150$) before $V_{CE}$ drops to 0.2 V?`], 'Ω', 11280, [r`$\frac{12-1.393-0.2}{0.9226\ \text m}$.`, r`$\frac{12-1.393-0.2}{0.9226\ \text m}$.`])),
  exam('an-x-emitor', 'an-emitor', 45, ['Satu tahap, enam angka', 'One stage, six numbers'],
    [r`Emitor bersama: $I_C=0.6$ mA, $\beta=180$, $V_A=100$ V, $R_C=6.8$ kΩ, beban 10 kΩ lewat kapasitor, $R_1\parallel R_2=25$ kΩ, sumber 2 kΩ. Emitornya di ground sinyal.`, r`A common-emitter stage: $I_C=0.6$ mA, $\beta=180$, $V_A=100$ V, $R_C=6.8$ kΩ, a 10 kΩ load through a capacitor, $R_1\parallel R_2=25$ kΩ, a 2 kΩ source. The emitter is at signal ground.`], {}, HEAT,
    part([r`$r_\pi$?`, r`$r_\pi$?`], 'Ω', 7755, [r`$\frac{180\cdot25.85\ \text m}{0.6\ \text m}$.`, r`$\frac{180\cdot25.85\ \text m}{0.6\ \text m}$.`]),
    part([r`Besar penguatan dari basis ke beban?`, r`The size of the gain from base to load?`], '', 91.721, [r`$23.2\,\text m\cdot(6.8\parallel10\parallel167)$ kΩ.`, r`$23.2\,\text m\cdot(6.8\parallel10\parallel167)$ kΩ.`]),
    part([r`Besar penguatan dari sumber terbuka ke beban?`, r`The size of the gain from the open-circuit source to the load?`], '', 68.556, [r`$R_{in}=5.92$ kΩ, jadi dikali 0.747.`, r`$R_{in}=5.92$ kΩ, so times 0.747.`]),
    part([r`Frekuensi −3 dB dari kapasitor masukan 1 µF saja?`, r`The −3 dB frequency due to the 1 µF input capacitor alone?`], 'Hz', 20.098, [r`$\frac1{2\pi\cdot7.92\ \text k\cdot1\ \mu}$.`, r`$\frac1{2\pi\cdot7.92\ \text k\cdot1\ \mu}$.`]),
    part([r`Amplitudo di **basis** dengan distorsi harmonik kedua 2%?`, r`The amplitude at the **base** for 2% second-harmonic distortion?`], 'V', 2.068e-3, [r`$4V_t\cdot0.02$.`, r`$4V_t\cdot0.02$.`], 0.02),
    part([r`Kapasitor bypass emitor untuk sudut 50 Hz, kalau $R_E=1.5$ kΩ?`, r`The emitter bypass capacitor for a 50 Hz corner, with $R_E=1.5$ kΩ?`], 'F', 62.094e-6, [r`Ia melihat $R_E\parallel\frac{r_\pi+2\text k\parallel25\text k}{181}=51.3$ Ω. Enam puluh kali kapasitor masukannya.`, r`It sees $R_E\parallel\frac{r_\pi+2\text k\parallel25\text k}{181}=51.3$ Ω. Sixty times the input capacitor.`])),
];

export const STAGE_EXAMS = [
  exam('an-x-keluaran', 'an-keluaran', 40, ['Penguat 50 watt', 'A 50 watt amplifier'],
    [r`Tahap keluaran kelas B, catu $\pm24$ V, beban 4 Ω, sinus. Tegangan jenuh diabaikan.`, r`A class B output stage, supplies $\pm24$ V, a 4 Ω load, sine signals. Saturation voltages are neglected.`], {},
    [r`$P_s=\frac{2VA}{\pi R_L}$.`, r`$P_s=\frac{2VA}{\pi R_L}$.`],
    part([r`Daya keluaran di amplitudo 20 V?`, r`The output power at an amplitude of 20 V?`], 'W', 50, [r`$\frac{400}{8}$.`, r`$\frac{400}{8}$.`]),
    part([r`Efisiensinya di sana?`, r`The efficiency there?`], '%', 65.45, [r`$\frac\pi4\cdot\frac{20}{24}$.`, r`$\frac\pi4\cdot\frac{20}{24}$.`]),
    part([r`Panas total terburuk untuk amplitudo apa pun?`, r`The worst total heat at any amplitude?`], 'W', 29.18, [r`$\frac{2\cdot576}{\pi^2\cdot4}$, di amplitudo 15.3 V.`, r`$\frac{2\cdot576}{\pi^2\cdot4}$, at an amplitude of 15.3 V.`]),
    part([r`Transistornya mati saat $|v_i|<0.7$ V. Untuk masukan 5 V puncak, berapa persen waktu keluarannya nol?`, r`The transistors are off while $|v_i|<0.7$ V. For a 5 V peak input, for what percentage of the time is the output zero?`], '%', 8.9423, [r`$\frac2\pi\arcsin0.14$.`, r`$\frac2\pi\arcsin0.14$.`]),
    part([r`Distorsi harmonik totalnya di sana, dalam persen dari dasarnya?`, r`The total harmonic distortion there, in percent of the fundamental?`], '%', 8.8529, [r`Dasar $5\left[1-\frac2\pi\left(\arcsin a+a\sqrt{1-a^2}\right)\right]=4.112$ V dengan $a=0.14$, sisanya dari daya total.`, r`The fundamental is $5\left[1-\frac2\pi\left(\arcsin a+a\sqrt{1-a^2}\right)\right]=4.112$ V with $a=0.14$; the rest follows from the total power.`]),
    part([r`Kelas A dengan sumber arus untuk 50 W yang sama (catu $\pm24$ V, arus sekecil mungkin). Panasnya saat diam?`, r`Class A with a current source for the same 50 W (supplies $\pm24$ V, the smallest possible current). Its heat in silence?`], 'W', 240, [r`$I=\frac{20}4=5$ A dari 48 V.`, r`$I=\frac{20}4=5$ A from 48 V.`])),
  exam('an-x-cermin', 'an-cermin', 40, ['Arus dari satu resistor', 'Currents from one resistor'],
    [r`Resistor 22 kΩ ke 12 V memberi acuan untuk cermin NPN: $V_{BE}=0.7$ V, $\beta=80$, $V_A=75$ V.`, r`A 22 kΩ resistor to 12 V sets the reference for an NPN mirror: $V_{BE}=0.7$ V, $\beta=80$, $V_A=75$ V.`], {}, HEAT,
    part([r`Arus acuannya?`, r`The reference current?`], 'A', 11.3 / 22e3, [r`$\frac{11.3}{22\ \text k}$.`, r`$\frac{11.3}{22\ \text k}$.`]),
    part([r`Keluaran satu cermin sederhana (tanpa efek Early)?`, r`The output of one simple mirror (no Early effect)?`], 'A', 0.50111e-3, [r`Dibagi 1.025.`, r`Divided by 1.025.`]),
    part([r`Keluaran itu di $V_{CE}=8$ V dengan efek Early?`, r`That output at $V_{CE}=8$ V with the Early effect?`], 'A', 0.54943e-3, [r`Dikali $\frac{1+8/75}{1+0.7/75}$.`, r`Times $\frac{1+8/75}{1+0.7/75}$.`]),
    part([r`Resistor emitor cermin Widlar untuk 25 µA (acuannya seperti di bagian pertama)?`, r`The emitter resistor of a Widlar mirror for 25 µA (reference as in the first part)?`], 'Ω', 3125.4, [r`$\frac{V_t}{I_o}\ln20.5$.`, r`$\frac{V_t}{I_o}\ln20.5$.`]),
    part([r`Hambatan keluarannya, dengan rumus $r_o\left(1+\ln\frac{I_{ref}}{I_o}\right)$?`, r`Its output resistance, from $r_o\left(1+\ln\frac{I_{ref}}{I_o}\right)$?`], 'Ω', 12.068e6, [r`$3\ \text M\cdot4.02$.`, r`$3\ \text M\cdot4.02$.`]),
    part([r`$V_{BE}$ kedua transistor cermin sederhana berselisih 1.5 mV. Galat arusnya, dalam persen?`, r`The two transistors of a simple mirror differ by 1.5 mV in $V_{BE}$. The current error, in percent?`], '%', (exp(1.5 / 25.85) - 1) * 100, [r`$e^{1.5/25.85}-1$.`, r`$e^{1.5/25.85}-1$.`])),
  exam('an-x-saklar', 'an-saklar', 45, ['Dari sampel ke daya', 'From sampling to power'],
    [r`Sample and hold 14 bit, skala 4 V: $R_{on}=80$ Ω, $C_H=200$ pF, bocor 2 nA. Lalu saklar daya 24 V, 6 A, 200 kHz, gerbang 12 V, dari teknologi dengan $R_{on}Q_g=60$ mΩ·nC.`, r`A 14-bit sample and hold, 4 V scale: $R_{on}=80$ Ω, $C_H=200$ pF, 2 nA of leakage. Then a power switch: 24 V, 6 A, 200 kHz, 12 V gate drive, from a technology with $R_{on}Q_g=60$ mΩ·nC.`], {},
    [r`$k=1.381\cdot10^{-23}$ J/K, 300 K.`, r`$k=1.381\cdot10^{-23}$ J/K, 300 K.`],
    part([r`Waktu sampel terpendek untuk setengah LSB?`, r`The shortest sampling time for half an LSB?`], 's', 1.6636e-7, [r`$15\ln2\cdot16$ ns.`, r`$15\ln2\cdot16$ ns.`]),
    part([r`Berapa lama ia bisa menahan sebelum turun setengah LSB?`, r`How long can it hold before drooping half an LSB?`], 's', 1.2207e-5, [r`$\frac{122\ \mu\cdot200\ \text p}{2\ \text n}$.`, r`$\frac{122\ \mu\cdot200\ \text p}{2\ \text n}$.`]),
    part([r`Derau kT/C-nya, RMS?`, r`Its kT/C noise, RMS?`], 'V', 4.5511e-6, [r`$\sqrt{\frac{kT}C}$, jauh di bawah LSB 244 µV.`, r`$\sqrt{\frac{kT}C}$, far below the 244 µV LSB.`]),
    part([r`Muatan gerbang terbaik saklar daya itu, dalam nC?`, r`The best gate charge for that power switch, in nC?`], '', 30, [r`$6\sqrt{\frac{6\cdot10^{-11}}{12\cdot2\cdot10^5}}$.`, r`$6\sqrt{\frac{6\cdot10^{-11}}{12\cdot2\cdot10^5}}$.`]),
    part([r`Rugi hantar ditambah gerbang di sana?`, r`Conduction plus gate loss there?`], 'W', 0.144, [r`Dua kali 72 mW, $R_{on}=2$ mΩ.`, r`Twice 72 mW, with $R_{on}=2$ mΩ.`]),
    part([r`Rugi perpindahannya kalau naik dan turun masing-masing 12 ns?`, r`Its switching loss if rise and fall take 12 ns each?`], 'W', 0.3456, [r`$\frac12\cdot24\cdot6\cdot24\ \text n\cdot2\cdot10^5$.`, r`$\frac12\cdot24\cdot6\cdot24\ \text n\cdot2\cdot10^5$.`])),
  exam('an-x-opamp', 'an-opamp', 45, ['Anggaran galat penguat 50 kali', 'Error budget of a gain of 50'],
    [r`Penguat membalik $R_1=2$ kΩ, $R_2=100$ kΩ. Op-amp: $A_0=2\cdot10^4$, $V_{OS}=0.8$ mV, $I_B=60$ nA, $I_{OS}=8$ nA, $f_u=1.2$ MHz, slew rate 0.5 V/µs.`, r`An inverting amplifier with $R_1=2$ kΩ, $R_2=100$ kΩ. The op-amp: $A_0=2\cdot10^4$, $V_{OS}=0.8$ mV, $I_B=60$ nA, $I_{OS}=8$ nA, $f_u=1.2$ MHz, slew rate 0.5 V/µs.`], {},
    [r`Penguatan deraunya 51.`, r`Its noise gain is 51.`],
    part([r`Offset keluaran dari $V_{OS}$?`, r`The output offset from $V_{OS}$?`], 'V', 40.8e-3, [r`$51\cdot0.8$ mV.`, r`$51\cdot0.8$ mV.`]),
    part([r`Offset keluaran dari $I_B$ tanpa resistor kompensasi?`, r`The output offset from $I_B$ without a compensation resistor?`], 'V', 6e-3, [r`$I_BR_2$.`, r`$I_BR_2$.`]),
    part([r`Resistor kompensasi di masukan $+$?`, r`The compensation resistor at the $+$ input?`], 'Ω', 1960.8, [r`$2\parallel100$ kΩ. Yang tersisa $8\ \text n\cdot100\ \text k=0.8$ mV.`, r`$2\parallel100$ kΩ. It leaves $8\ \text n\cdot100\ \text k=0.8$ mV.`]),
    part([r`Galat penguatan DC, dalam persen?`, r`The DC gain error, in percent?`], '%', 0.25435, [r`$\frac{51/20000}{1+51/20000}$.`, r`$\frac{51/20000}{1+51/20000}$.`]),
    part([r`Lebar pita sinyal kecilnya?`, r`Its small-signal bandwidth?`], 'Hz', 23529, [r`$\frac{1.2\ \text M}{51}$.`, r`$\frac{1.2\ \text M}{51}$.`]),
    part([r`Amplitudo keluaran terbesar di frekuensi itu sebelum slew rate membatasi?`, r`The largest output amplitude at that frequency before slew rate limits it?`], 'V', 5e5 / (2 * PI * 23529.4), [r`$\frac{SR}{2\pi f}$.`, r`$\frac{SR}{2\pi f}$.`])),
];

export const SYSTEM_EXAMS = [
  exam('an-x-nonlinear', 'an-nonlinear', 40, ['Pembanding, log, dan penyearah', 'Comparator, logarithm and rectifier'],
    [r`Schmitt trigger membalik: keluaran $\pm10$ V, $R_1=4.7$ kΩ, $R_2=47$ kΩ. Penguat log: $R=10$ kΩ, $I_S=2\cdot10^{-15}$ A. Penyearah presisi: op-amp $A=2\cdot10^4$ di 1 kHz ke bawah, slew rate 2 V/µs, jenuh di $-11$ V, dioda 0.65 V.`, r`An inverting Schmitt trigger: outputs $\pm10$ V, $R_1=4.7$ kΩ, $R_2=47$ kΩ. A log amplifier: $R=10$ kΩ, $I_S=2\cdot10^{-15}$ A. A precision rectifier: op-amp $A=2\cdot10^4$ up to 1 kHz, slew rate 2 V/µs, saturating at $-11$ V, diode 0.65 V.`], {}, HEAT,
    part([r`Ambang atas Schmitt?`, r`The upper Schmitt threshold?`], 'V', 0.90909, [r`$10\cdot\frac{4.7}{51.7}$.`, r`$10\cdot\frac{4.7}{51.7}$.`]),
    part([r`Masukannya segitiga $\pm4$ V, 100 Hz. Berapa lama setelah lewat nol naik keluarannya berpindah?`, r`Its input is a $\pm4$ V triangle at 100 Hz. How long after a rising zero crossing does the output switch?`], 's', 0.90909 / 1600, [r`Kemiringan $\frac{8\ \text V}{5\ \text{ms}}=1.6$ V/ms.`, r`Slope $\frac{8\ \text V}{5\ \text{ms}}=1.6$ V/ms.`]),
    part([r`Besar keluaran penguat log untuk 2 V?`, r`The size of the log amplifier's output for 2 V?`], 'V', VT * log(1e11), [r`$25.85\ \text m\cdot\ln\frac{200\ \mu}{2\ \text f}$.`, r`$25.85\ \text m\cdot\ln\frac{200\ \mu}{2\ \text f}$.`]),
    part([r`Masukan log turun ke 5 mV. Keluarannya berubah berapa?`, r`The log input falls to 5 mV. By how much does the output change?`], 'V', VT * log(400), [r`$V_t\ln400$.`, r`$V_t\ln400$.`]),
    part([r`Ambang efektif penyearah presisi?`, r`The effective threshold of the precision rectifier?`], 'V', 32.5e-6, [r`$\frac{0.65}{20000}$.`, r`$\frac{0.65}{20000}$.`]),
    part([r`Berapa lama op-amp butuh dari jenuh sampai diodanya menyala?`, r`How long does the op-amp need from saturation until the diode conducts?`], 's', 5.825e-6, [r`$\frac{11.65}{2}$ µs.`, r`$\frac{11.65}{2}$ µs.`])),
  exam('an-x-osilator', 'an-osilator', 45, ['Tiga cara membuat 1 kHz', 'Three ways to make 1 kHz'],
    [r`Jembatan Wien $R=6.8$ kΩ, $C=22$ nF. Multivibrator $R=33$ kΩ, $C=4.7$ nF, $R_1=10$ kΩ, $R_2=22$ kΩ. 555 dengan $R_1=2.2$ kΩ, $R_2=15$ kΩ, $C=47$ nF.`, r`A Wien bridge with $R=6.8$ kΩ, $C=22$ nF. A multivibrator with $R=33$ kΩ, $C=4.7$ nF, $R_1=10$ kΩ, $R_2=22$ kΩ. A 555 with $R_1=2.2$ kΩ, $R_2=15$ kΩ, $C=47$ nF.`], {},
    [r`$\beta=\frac{R_1}{R_1+R_2}$ di multivibrator.`, r`$\beta=\frac{R_1}{R_1+R_2}$ in the multivibrator.`],
    part([r`Frekuensi osilator Wien?`, r`The Wien oscillator's frequency?`], 'Hz', 1063.9, [r`$\frac1{2\pi RC}$.`, r`$\frac1{2\pi RC}$.`]),
    part([r`Penguatannya diset 3.05. Berapa lama amplitudonya tumbuh 1000 kali?`, r`Its gain is set to 3.05. How long does the amplitude take to grow 1000 times?`], 's', (2 * 6800 * 22e-9 * log(1000)) / 0.05, [r`$\tau=\frac{2RC}{0.05}=5.98$ ms.`, r`$\tau=\frac{2RC}{0.05}=5.98$ ms.`]),
    part([r`Frekuensi multivibratornya?`, r`The multivibrator's frequency?`], 'Hz', 4985.4, [r`$\frac1{2RC\ln\frac{1.3125}{0.6875}}$.`, r`$\frac1{2RC\ln\frac{1.3125}{0.6875}}$.`]),
    part([r`Frekuensi 555-nya?`, r`The 555's frequency?`], 'Hz', 953.28, [r`$\frac{1}{\ln2\cdot32.2\ \text k\cdot47\ \text n}$.`, r`$\frac{1}{\ln2\cdot32.2\ \text k\cdot47\ \text n}$.`]),
    part([r`Duty cycle 555 itu?`, r`That 555's duty cycle?`], '%', 53.416, [r`$\frac{17.2}{32.2}$.`, r`$\frac{17.2}{32.2}$.`]),
    part([r`Osilator geser fase tiga tahap RC lolos **rendah** yang sama ($R$, $C$, tanpa penyangga): $\frac{v_i}{v_o}=1+6x+5x^2+x^3$, $x=j\omega RC$. Dengan $R=6.8$ kΩ, $C=22$ nF, frekuensinya?`, r`A phase-shift oscillator from three equal RC **low-pass** stages ($R$, $C$, no buffers): $\frac{v_i}{v_o}=1+6x+5x^2+x^3$, $x=j\omega RC$. With $R=6.8$ kΩ, $C=22$ nF, its frequency?`], 'Hz', 1063.86 * sqrt(6), [r`Imajiner nol: $(\omega RC)^2=6$. Penguatannya tetap 29.`, r`Zero imaginary part: $(\omega RC)^2=6$. The gain is still 29.`])),
  exam('an-x-regulator', 'an-regulator', 45, ['9 V ke 3.3 V', '9 V to 3.3 V'],
    [r`Beban 3.3 V, 0.6 A dari catu 9 V. Udara 45 °C, sambungan maksimal 125 °C, $\theta_{jc}=3$, $\theta_{cs}=0.5$ K/W. Penguat galat $A=2000$, umpan balik $\beta=0.5$, hambatan keluaran tanpa loop 2 Ω.`, r`A 3.3 V, 0.6 A load from a 9 V supply. Air at 45 °C, junction at most 125 °C, $\theta_{jc}=3$, $\theta_{cs}=0.5$ K/W. Error amplifier $A=2000$, feedback $\beta=0.5$, open-loop output resistance 2 Ω.`], {},
    [r`Acuan celah pita: $V_{BE}$ turun 2 mV/K, $V_t=25.85$ mV di 300 K.`, r`Bandgap reference: $V_{BE}$ falls 2 mV/K, $V_t=25.85$ mV at 300 K.`],
    part([r`Panas regulator linearnya?`, r`The linear regulator's heat?`], 'W', 3.42, [r`$5.7\cdot0.6$.`, r`$5.7\cdot0.6$.`]),
    part([r`Hambatan panas pendingin terbesar, dalam K/W?`, r`The largest heat sink resistance, in K/W?`], '', 19.892, [r`$\frac{80}{3.42}-3.5$.`, r`$\frac{80}{3.42}-3.5$.`]),
    part([r`Hambatan keluaran dengan loop?`, r`The output resistance with the loop?`], 'Ω', 1.998e-3, [r`$\frac2{1001}$.`, r`$\frac2{1001}$.`]),
    part([r`Acuannya memakai perbandingan rapat arus 10. Faktor pengali $K$ untuk $\Delta V_{BE}$?`, r`The reference uses a current density ratio of 10. The factor $K$ for $\Delta V_{BE}$?`], '', 2 / ((log(10) * 25.85) / 300), [r`$\frac{2}{0.1984}$, dengan $\frac{V_t}{T}=0.0862$ mV/K.`, r`$\frac{2}{0.1984}$, with $\frac{V_t}{T}=0.0862$ mV/K.`]),
    part([r`Diganti buck ideal di 1 MHz dengan 10 µH. Riak arus induktornya, puncak ke puncak?`, r`It is replaced by an ideal buck at 1 MHz with 10 µH. The inductor's ripple current, peak to peak?`], 'A', 0.209, [r`$\frac{(9-3.3)\cdot0.3667}{10\ \mu\cdot10^6}$.`, r`$\frac{(9-3.3)\cdot0.3667}{10\ \mu\cdot10^6}$.`]),
    part([r`Arus rata-rata yang diambil buck ideal itu dari 9 V?`, r`The average current that ideal buck draws from 9 V?`], 'A', 0.22, [r`$0.3667\cdot0.6$, bukan 0.6 A.`, r`$0.3667\cdot0.6$ instead of 0.6 A.`])),
  exam('an-x-papan', 'an-papan', 45, ['Timbangan di sebelah motor', 'A scale next to a motor'],
    [r`Jembatan strain gauge 350 Ω, catu 5 V, faktor gauge 2, regangan 800 µε. Penguat instrumentasi dengan $R=20$ kΩ, $R_G=200$ Ω, lalu penguat beda $K=2$ dari resistor 0.1%.`, r`A 350 Ω strain gauge bridge, 5 V supply, gauge factor 2, strain 800 µε. An instrumentation amplifier with $R=20$ kΩ, $R_G=200$ Ω, then a difference amplifier with $K=2$ from 0.1% resistors.`], {},
    [r`$\frac{\Delta R}R=$ faktor gauge kali regangan.`, r`$\frac{\Delta R}R=$ gauge factor times strain.`],
    part([r`Keluaran jembatan dengan satu gauge aktif?`, r`The bridge output with one active gauge?`], 'V', (5 * 0.0016) / 4.0032, [r`$x=0.0016$: $\frac{5x}{4+2x}$.`, r`$x=0.0016$: $\frac{5x}{4+2x}$.`]),
    part([r`Dengan empat gauge aktif?`, r`With four active gauges?`], 'V', 8e-3, [r`$5x$.`, r`$5x$.`]),
    part([r`Penguatan total kedua tahap?`, r`The total gain of both stages?`], '', 402, [r`$201\cdot2$.`, r`$201\cdot2$.`]),
    part([r`CMRR terburuk seluruh penguat, dalam dB?`, r`The worst CMRR of the whole amplifier, in dB?`], 'dB', 20 * log10((201 * 3) / 0.004), [r`$\frac{1+K}{4\delta}=750$, dikali 201.`, r`$\frac{1+K}{4\delta}=750$, times 201.`]),
    part([r`Kabel motor berubah 40 V dalam 50 ns dan punya 0.5 pF ke jalur sinyal, yang dari jembatan berhambatan 350 Ω. Gangguannya?`, r`The motor cable swings 40 V in 50 ns and has 0.5 pF to the signal trace, which the bridge drives with 350 Ω. The interference?`], 'V', 0.14, [r`$350\cdot0.5\ \text p\cdot8\cdot10^8$. Tujuh belas kali sinyal empat gauge.`, r`$350\cdot0.5\ \text p\cdot8\cdot10^8$. Seventeen times the four-gauge signal.`]),
    part([r`Arus motor 3 A lewat jalur ground 15 mΩ yang juga dipakai jembatan. Setara dengan berapa kali sinyal empat gauge?`, r`The motor's 3 A flow through a 15 mΩ ground trace that the bridge also uses. How many times the four-gauge signal is that?`], '', 5.625, [r`45 mV. Karena itu jembatan punya kabel ground sendiri.`, r`45 mV. That is why the bridge gets its own ground wire.`])),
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
