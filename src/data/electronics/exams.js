// Exam problems of the electronics track; format in ../circuits/exam.js. tests/electronics.test.js finds every answer again
// by simulation, numerical integration or search.
import { exam, part, r } from '../circuits/exam.js';
import { ANALOG_OLYMPIAD, BASIC_EXAMS, STAGE_EXAMS, SYSTEM_EXAMS } from './exams-an.js';
import { CIRCUIT_EXAMS, DEVICE_EXAMS, OLYMPIAD_EXAMS, PHYSICS_EXAMS } from './exams-dv.js';
import { FAB_CHIP_EXAMS, FAB_FILM_EXAMS, FAB_HEAT_EXAMS, FAB_PATTERN_EXAMS } from './exams-fb.js';
import { IC_BLOCK_EXAMS, IC_GATE_EXAMS, IC_SYSTEM_EXAMS, IC_TIME_EXAMS } from './exams-ic.js';
import { MS_CONVERT_EXAMS, MS_DESIGN_EXAMS, MS_PRECISION_EXAMS } from './exams-ms.js';
import { NANO_LIMIT_EXAMS, NANO_OLYMPIAD, NANO_TRANSPORT_EXAMS, NANO_WAVE_EXAMS } from './exams-na.js';
import { SOLID_CORE_EXAMS, SOLID_OPAMP_EXAMS, SOLID_SPECIAL_EXAMS } from './exams-ss.js';

const { exp, log, sqrt } = Math;
const YEAR = 3.156e7;
const slower = (0.6 + 0.8 / 3 + sqrt((0.6 + 0.8 / 3) ** 2 - 0.36)) / 2; // (V − 0.3)²/V = 0.8/3

const DIGITAL = [
  exam('el-x-abstraksi', 'el-abstraksi', 35, ['Dari kurva ke laju kesalahan', 'From curve to error rate'],
    [r`Keluaran sebuah inverter 3.2 V untuk masukan sampai 1.0 V, turun lurus ke 0.3 V di masukan 1.6 V, dan tetap 0.3 V setelahnya. Batas masukannya dipilih di kedua sudut itu.`, r`An inverter's output is 3.2 V for inputs up to 1.0 V, falls in a straight line to 0.3 V at an input of 1.6 V, and stays at 0.3 V. The input limits are chosen at those two corners.`], {},
    [r`$Q(x)=\frac1{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}du$, dengan $Q(7)=1.28\cdot10^{-12}$ dan $Q(8.36)\approx3.2\cdot10^{-17}$.`, r`$Q(x)=\frac1{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}du$, with $Q(7)=1.28\cdot10^{-12}$ and $Q(8.36)\approx3.2\cdot10^{-17}$.`],
    part([r`Berapa besar penguatan di bagian curam (tanpa tanda)?`, r`What is the size of the gain in the steep part?`], '', 2.9 / 0.6, [r`$\frac{3.2-0.3}{1.6-1.0}=4.83$.`, r`$\frac{3.2-0.3}{1.6-1.0}=4.83$.`]),
    part([r`$NM_H$?`, r`What is $NM_H$?`], 'V', 1.6, [r`$3.2-1.6$.`, r`$3.2-1.6$.`]),
    part([r`$NM_L$?`, r`What is $NM_L$?`], 'V', 0.7, [r`$1.0-0.3$.`, r`$1.0-0.3$.`]),
    part([r`Derau Gauss di kabel 0.1 V RMS, dan $10^9$ logika 0 lewat tiap detik. Rata-rata berapa detik antara dua pelanggaran margin?`, r`Gaussian noise on the wire is 0.1 V RMS, and $10^9$ logic 0s pass every second. On average how many seconds between two margin violations?`], '', 1 / (1.2798125e-12 * 1e9), [r`$\frac1{Q(7)\cdot10^9}=781$ s, 13 menit.`, r`$\frac1{Q(7)\cdot10^9}=781$ s, 13 minutes.`], 0.03),
    part([r`Berapa derau RMS terbesar supaya itu terjadi paling sering sekali setahun?`, r`What is the largest RMS noise for which this happens at most once a year?`], 'V', 0.0837, [r`$Q(x)=\frac1{3.16\cdot10^{16}}$: $x=8.36$, $\sigma=\frac{0.7}{8.36}=84$ mV. Derau turun 16% saja membuat sekali per 13 menit jadi sekali setahun.`, r`$Q(x)=\frac1{3.16\cdot10^{16}}$: $x=8.36$, $\sigma=\frac{0.7}{8.36}=84$ mV. A mere 16% less noise turns once in 13 minutes into once a year.`]),
    part([r`Sinyal analog lewat 100 penguat berpenguatan 1 yang masing-masing menambah derau 0.1 V RMS yang independen. Derau RMS di ujung?`, r`An analog signal passes 100 unity-gain amplifiers that each add 0.1 V RMS of independent noise. The RMS noise at the end?`], 'V', 1, [r`$0.1\sqrt{100}$. Rantai digital yang sama tetap di 0.1 V.`, r`$0.1\sqrt{100}$. The same digital chain stays at 0.1 V.`])),
  exam('el-x-gerbang', 'el-gerbang', 40, ['Satu gerbang NMOS, lalu CMOS', 'One NMOS gate, then CMOS'],
    [r`Saklar NMOS punya $R_{on}=1$ kΩ. $V_{DD}=5$ V, beban resistor $R_L$, dan gerbang berikutnya butuh $V_{OL}\le0.4$ V. Kapasitansi keluaran 1 pF.`, r`An NMOS switch has $R_{on}=1$ kΩ. $V_{DD}=5$ V, the load is a resistor $R_L$, and the next gate needs $V_{OL}\le0.4$ V. The output capacitance is 1 pF.`], {},
    [r`Saat turun, keluarannya menuju $V_{OL}$ dengan konstanta waktu $(R_L\parallel R_{turun})C$.`, r`When falling, the output heads for $V_{OL}$ with time constant $(R_L\parallel R_{down})C$.`],
    part([r`$R_L$ terkecil untuk inverter?`, r`The smallest $R_L$ for an inverter?`], 'Ω', 11500, [r`$1\,\text k\cdot\frac{5-0.4}{0.4}$.`, r`$1\,\text k\cdot\frac{5-0.4}{0.4}$.`]),
    part([r`$R_L$ terkecil untuk NAND 3 masukan dengan transistor yang sama?`, r`The smallest $R_L$ for a 3-input NAND with the same transistors?`], 'Ω', 34500, [r`Tiga seri: $3\cdot11.5$ kΩ.`, r`Three in series: $3\cdot11.5$ kΩ.`]),
    part([r`Daya diam NAND itu saat keluarannya 0?`, r`The NAND's power at rest while its output is 0?`], 'W', 25 / 37500, [r`$\frac{25}{37.5\,\text k}=0.667$ mW.`, r`$\frac{25}{37.5\,\text k}=0.667$ mW.`]),
    part([r`Waktu keluaran NAND naik dari 0.4 V ke 2.5 V setelah semua transistor mati?`, r`How long does the NAND's output take to rise from 0.4 V to 2.5 V once all transistors are off?`], 's', 34.5e-9 * log(4.6 / 2.5), [r`$\tau=34.5$ ns: $34.5\ln\frac{5-0.4}{5-2.5}=21.0$ ns.`, r`$\tau=34.5$ ns: $34.5\ln\frac{5-0.4}{5-2.5}=21.0$ ns.`]),
    part([r`Waktu turun dari 5 V ke 2.5 V?`, r`The time to fall from 5 V to 2.5 V?`], 's', 2.76e-9 * log(4.6 / 2.1), [r`$34.5\parallel3=2.76$ kΩ, menuju 0.4 V: $2.76\ln\frac{4.6}{2.1}=2.16$ ns. Sepuluh kali lebih cepat dari naiknya.`, r`$34.5\parallel3=2.76$ kΩ, heading for 0.4 V: $2.76\ln\frac{4.6}{2.1}=2.16$ ns. Ten times faster than the rise.`]),
    part([r`Berapa transistor untuk $Y=\overline{(A+B)C+D}$ sebagai satu gerbang CMOS?`, r`How many transistors does $Y=\overline{(A+B)C+D}$ take as a single CMOS gate?`], '', 8, [r`Empat masukan, masing-masing satu NMOS dan satu PMOS.`, r`Four inputs, each with one NMOS and one PMOS.`], 0)),
  exam('el-x-memori', 'el-memori', 40, ['Dari sel DRAM ke sinkroniser', 'From DRAM cell to synchroniser'],
    [r`Sel DRAM: $C_s=30$ fF, diisi 1.2 V. Kabel bitnya 270 fF, diisi dulu ke 0.6 V. Penguat perasa: dua inverter silang dengan penguatan $A=6$ di titik tengah dan $RC=100$ ps.`, r`A DRAM cell: $C_s=30$ fF, charged to 1.2 V. Its bit line is 270 fF, precharged to 0.6 V. The sense amplifier: two cross-coupled inverters with gain $A=6$ at the middle point and $RC=100$ ps.`], {},
    [r`Pakai model linear di dekat titik tengah untuk semua bagian tentang waktu.`, r`Use the linear model near the middle point for all parts about time.`],
    part([r`Bocornya 0.15 pA. Berapa lama sampai tegangan sel turun 0.3 V?`, r`The leakage is 0.15 pA. How long until the cell voltage has fallen by 0.3 V?`], 's', 0.06, [r`$\frac{30\cdot10^{-15}\cdot0.3}{0.15\cdot10^{-12}}=60$ ms.`, r`$\frac{30\cdot10^{-15}\cdot0.3}{0.15\cdot10^{-12}}=60$ ms.`]),
    part([r`Sel yang penuh disambung ke kabel bit. Berapa kenaikan tegangan kabelnya?`, r`A full cell is connected to the bit line. By how much does the line's voltage rise?`], 'V', 0.06, [r`$0.6\cdot\frac{30}{300}=60$ mV.`, r`$0.6\cdot\frac{30}{300}=60$ mV.`]),
    part([r`Konstanta waktu $\tau$ penguat perasa?`, r`The time constant $\tau$ of the sense amplifier?`], 's', 20e-12, [r`$\frac{100}{6-1}=20$ ps.`, r`$\frac{100}{6-1}=20$ ps.`]),
    part([r`Berapa lama sampai selisih 60 mV itu jadi 0.9 V?`, r`How long until those 60 mV of difference become 0.9 V?`], 's', 20e-12 * log(15), [r`$20\ln15=54$ ps.`, r`$20\ln15=54$ ps.`]),
    part([r`Pasangan yang sama dipakai sebagai flip-flop: $T_0=50$ ps, clock 500 MHz, data berubah $2\cdot10^7$ kali per detik, waktu tunggu 0.8 ns. MTBF-nya berapa **ribu tahun** ($3.156\cdot10^7$ s per tahun)?`, r`The same pair serves as a flip-flop: $T_0=50$ ps, a 500 MHz clock, data changing $2\cdot10^7$ times a second, a waiting time of 0.8 ns. What is the MTBF in **thousands of years** ($3.156\cdot10^7$ s per year)?`], '', exp(40) / 5e5 / YEAR / 1000, [r`$\frac{e^{40}}{5\cdot10^5}=4.7\cdot10^{11}$ s.`, r`$\frac{e^{40}}{5\cdot10^5}=4.7\cdot10^{11}$ s.`]),
    part([r`Berapa waktu tunggu **tambahan** supaya MTBF-nya sejuta kali lebih panjang?`, r`How much **extra** waiting time makes the MTBF a million times longer?`], 's', 20e-12 * log(1e6), [r`$\tau\ln10^6=276$ ps.`, r`$\tau\ln10^6=276$ ps.`])),
  exam('el-x-daya', 'el-daya', 40, ['Anggaran daya sebuah chip', "A chip's power budget"],
    [r`Kapasitansi total chip 40 nF, aktivitas 0.1, 0.9 V, 3 GHz. Frekuensi tertingginya $f\propto\frac{(V-V_T)^2}V$ dengan $V_T=0.3$ V, dan 0.9 V tepat cukup untuk 3 GHz.`, r`A chip has 40 nF in total, activity 0.1, 0.9 V, 3 GHz. Its highest frequency is $f\propto\frac{(V-V_T)^2}V$ with $V_T=0.3$ V, and 0.9 V is just enough for 3 GHz.`], {},
    [r`Untuk pengisian dengan tanjakan lurus selama $T$, arusnya $\frac{CV}T(1-e^{-t/RC})$ dan ada sisa kecil setelah $T$.`, r`Under a linear ramp lasting $T$ the current is $\frac{CV}T(1-e^{-t/RC})$, with a small tail after $T$.`],
    part([r`Daya dinamisnya?`, r`Its dynamic power?`], 'W', 9.72, [r`$0.1\cdot40\cdot10^{-9}\cdot0.81\cdot3\cdot10^9$.`, r`$0.1\cdot40\cdot10^{-9}\cdot0.81\cdot3\cdot10^9$.`]),
    part([r`Tegangan terendah untuk 2 GHz?`, r`The lowest voltage for 2 GHz?`], 'V', slower, [r`$\frac{(V-0.3)^2}V=\frac23\cdot0.4$: $V^2-0.8667V+0.09=0$, $V=0.746$.`, r`$\frac{(V-0.3)^2}V=\frac23\cdot0.4$: $V^2-0.8667V+0.09=0$, $V=0.746$.`]),
    part([r`Daya dinamis di 2 GHz dan tegangan itu?`, r`The dynamic power at 2 GHz and that voltage?`], 'W', 0.1 * 40e-9 * slower ** 2 * 2e9, [r`$8\cdot0.746^2=4.45$ W: kurang dari separuh.`, r`$8\cdot0.746^2=4.45$ W: less than half.`]),
    part([r`Energi untuk satu pekerjaan yang sama turun berapa persen?`, r`By how many percent does the energy for the same job fall?`], '%', (1 - (slower / 0.9) ** 2) * 100, [r`$1-\left(\frac{0.746}{0.9}\right)^2=31\%$, walau selesainya 1.5 kali lebih lama.`, r`$1-\left(\frac{0.746}{0.9}\right)^2=31\%$, although it takes 1.5 times as long.`]),
    part([r`Kapasitor 10 pF diisi ke 1 V dalam 4 langkah sama besar. Berapa panasnya (J)?`, r`A 10 pF capacitor is charged to 1 V in 4 equal steps. How much heat (J)?`], 'J', 1.25e-12, [r`$\frac{CV^2}{2\cdot4}=1.25$ pJ, bukan 5 pJ.`, r`$\frac{CV^2}{2\cdot4}=1.25$ pJ instead of 5 pJ.`]),
    part([r`Kapasitor 1 pF diisi lewat 1 kΩ oleh catu yang naik lurus ke 1 V selama 20 ns, lalu tetap. Berapa panasnya (J)?`, r`A 1 pF capacitor is charged through 1 kΩ by a supply that rises linearly to 1 V in 20 ns and then stays. How much heat (J)?`], 'J', 1e-12 * 0.05 * (1 - 0.05 * (1 - exp(-20))), [r`$CV^2\frac{RC}T\left(1-\frac{RC}T\right)=47.5$ fJ. Batas bawahnya 50 fJ kalau harus selesai tepat dalam 20 ns; di sini ada sedikit waktu tambahan.`, r`$CV^2\frac{RC}T\left(1-\frac{RC}T\right)=47.5$ fJ. The bound is 50 fJ if it must finish within 20 ns; here there is a little extra time.`], 0.02)),
];

export const ELECTRONIC_EXAM_TOPICS = [
  { id: 'el-digital', items: DIGITAL },
  { id: 'dv-fisika', items: PHYSICS_EXAMS },
  { id: 'dv-piranti', items: DEVICE_EXAMS },
  { id: 'dv-rangkaian', items: CIRCUIT_EXAMS },
  { id: 'an-dasar', items: BASIC_EXAMS },
  { id: 'an-tahap', items: STAGE_EXAMS },
  { id: 'an-sistem', items: SYSTEM_EXAMS },
  { id: 'ss-inti', items: SOLID_CORE_EXAMS },
  { id: 'ss-opamp', items: SOLID_OPAMP_EXAMS },
  { id: 'ss-khusus', items: SOLID_SPECIAL_EXAMS },
  { id: 'na-gelombang', items: NANO_WAVE_EXAMS },
  { id: 'na-balistik', items: NANO_TRANSPORT_EXAMS },
  { id: 'na-batas', items: NANO_LIMIT_EXAMS },
  { id: 'fb-panas', items: FAB_HEAT_EXAMS },
  { id: 'fb-film', items: FAB_FILM_EXAMS },
  { id: 'fb-pola', items: FAB_PATTERN_EXAMS },
  { id: 'fb-chip', items: FAB_CHIP_EXAMS },
  { id: 'ic-gerbang', items: IC_GATE_EXAMS },
  { id: 'ic-blok', items: IC_BLOCK_EXAMS },
  { id: 'ic-waktu', items: IC_TIME_EXAMS },
  { id: 'ic-sistem', items: IC_SYSTEM_EXAMS },
  { id: 'ms-rancang', items: MS_DESIGN_EXAMS },
  { id: 'ms-teliti', items: MS_PRECISION_EXAMS },
  { id: 'ms-ubah', items: MS_CONVERT_EXAMS },
  { id: 'el-olimpiade', items: [...OLYMPIAD_EXAMS, ...ANALOG_OLYMPIAD, ...NANO_OLYMPIAD] },
];
