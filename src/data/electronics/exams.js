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
    [r`Sebuah inverter mengubah logika 0 menjadi 1 dan sebaliknya. Kurva alihnya, yaitu tegangan keluaran terhadap tegangan masukan, terdiri dari tiga garis lurus. Untuk masukan sampai 1.0 V keluarannya 3.2 V. Di antara 1.0 V dan 1.6 V keluarannya turun secara lurus dari 3.2 V ke 0.3 V. Di atas 1.6 V keluarannya tetap 0.3 V.

Perancangnya memilih batas masukan tepat di kedua sudut kurva itu: $V_{IL}=1.0$ V adalah masukan tertinggi yang masih dianggap 0, dan $V_{IH}=1.6$ V masukan terendah yang sudah dianggap 1. Tegangan keluarannya $V_{OL}=0.3$ V untuk 0 dan $V_{OH}=3.2$ V untuk 1.

Margin derau adalah gangguan terbesar yang masih boleh ditambahkan pada sebuah sinyal di kabel di antara dua gerbang: $NM_L=V_{IL}-V_{OL}$ untuk logika 0, dan $NM_H=V_{OH}-V_{IH}$ untuk logika 1.`,
    r`An inverter turns a logic 0 into a 1 and a 1 into a 0. Its transfer curve, the output voltage against the input voltage, consists of three straight lines. For inputs up to 1.0 V the output is 3.2 V. Between 1.0 V and 1.6 V the output falls in a straight line from 3.2 V to 0.3 V. Above 1.6 V the output stays at 0.3 V.

The designer places the input limits exactly at the two corners of this curve: $V_{IL}=1.0$ V is the highest input still taken as a 0, and $V_{IH}=1.6$ V the lowest input already taken as a 1. The output voltages are $V_{OL}=0.3$ V for a 0 and $V_{OH}=3.2$ V for a 1.

The noise margin is the largest disturbance that may be added to a signal on the wire between two gates: $NM_L=V_{IL}-V_{OL}$ for a logic 0, and $NM_H=V_{OH}-V_{IH}$ for a logic 1.`], {},
    [r`Untuk derau Gauss dengan nilai RMS $\sigma$, peluang bahwa derau itu melebihi $x\sigma$ di satu arah adalah $Q(x)=\frac1{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}du$. Pakai $Q(7)=1.28\cdot10^{-12}$ dan $Q(8.36)\approx3.2\cdot10^{-17}$.`, r`For Gaussian noise of RMS value $\sigma$, the probability that the noise exceeds $x\sigma$ in one direction is $Q(x)=\frac1{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}du$. Use $Q(7)=1.28\cdot10^{-12}$ and $Q(8.36)\approx3.2\cdot10^{-17}$.`],
    part([r`Berapa besar penguatan inverter itu, tanpa memperhatikan tandanya, di bagian kurva yang curam?`, r`What is the size of the inverter's gain, ignoring its sign, in the steep part of the curve?`], '', 2.9 / 0.6,
      [r`Penguatan adalah perubahan keluaran dibagi perubahan masukan: $\frac{3.2-0.3}{1.6-1.0}=4.83$. Nilainya lebih besar dari 1, dan itulah syarat supaya sebuah gerbang bisa membersihkan sinyal.`, r`The gain is the change of the output divided by the change of the input: $\frac{3.2-0.3}{1.6-1.0}=4.83$. It exceeds 1, which is the condition for a gate to be able to clean up a signal.`]),
    part([r`Berapa margin derau $NM_H$ untuk logika 1?`, r`What is the noise margin $NM_H$ for a logic 1?`], 'V', 1.6, [r`$NM_H=V_{OH}-V_{IH}=3.2-1.6=1.6$ V.`, r`$NM_H=V_{OH}-V_{IH}=3.2-1.6=1.6$ V.`]),
    part([r`Berapa margin derau $NM_L$ untuk logika 0?`, r`What is the noise margin $NM_L$ for a logic 0?`], 'V', 0.7, [r`$NM_L=V_{IL}-V_{OL}=1.0-0.3=0.7$ V.`, r`$NM_L=V_{IL}-V_{OL}=1.0-0.3=0.7$ V.`]),
    part([r`Kabel di antara dua gerbang menerima derau Gauss dengan nilai RMS 0.1 V. Setiap detik $10^9$ logika 0 dikirim lewat kabel itu, dan derau setiap kiriman saling bebas. Rata-rata berapa detik di antara dua kiriman yang melanggar marginnya?`, r`The wire between two gates picks up Gaussian noise of 0.1 V RMS. Every second $10^9$ logic 0s are sent over the wire, each with independent noise. On average how many seconds pass between two that violate the margin?`], '', 1 / (1.2798125e-12 * 1e9),
      [r`Sebuah logika 0 terganggu kalau deraunya melebihi $NM_L=0.7$ V, yaitu $x=\frac{0.7}{0.1}=7$ kali nilai RMS-nya.

Peluangnya $Q(7)=1.28\cdot10^{-12}$ per kiriman, sehingga ada $Q(7)\cdot10^9$ pelanggaran per detik. Waktu rata-ratanya $\frac1{Q(7)\cdot10^9}=781$ s, atau 13 menit.`, r`A logic 0 is disturbed when the noise exceeds $NM_L=0.7$ V, which is $x=\frac{0.7}{0.1}=7$ times its RMS value.

The probability is $Q(7)=1.28\cdot10^{-12}$ per transfer, so there are $Q(7)\cdot10^9$ violations a second. The average time is $\frac1{Q(7)\cdot10^9}=781$ s, or 13 minutes.`], 0.03),
    part([r`Berapa derau RMS terbesar supaya pelanggaran itu terjadi rata-rata paling banyak satu kali per tahun ($3.156\cdot10^7$ s)?`, r`What is the largest RMS noise for which such a violation happens on average at most once a year ($3.156\cdot10^7$ s)?`], 'V', 0.0837,
      [r`Dalam satu tahun ada $3.16\cdot10^{16}$ kiriman, sehingga peluangnya harus $Q(x)=\frac1{3.16\cdot10^{16}}=3.2\cdot10^{-17}$. Itu tercapai di $x=8.36$.

Jadi $\sigma=\frac{0.7}{8.36}=84$ mV. Derau yang hanya 16% lebih kecil sudah mengubah satu kesalahan per 13 menit menjadi satu per tahun.`, r`A year holds $3.16\cdot10^{16}$ transfers, so the probability must be $Q(x)=\frac1{3.16\cdot10^{16}}=3.2\cdot10^{-17}$. That is reached at $x=8.36$.

So $\sigma=\frac{0.7}{8.36}=84$ mV. Noise that is only 16% smaller turns one error in 13 minutes into one a year.`]),
    part([r`Sebagai pembanding, sebuah sinyal analog melewati 100 penguat berurutan dengan penguatan 1. Setiap penguat menambah derau 0.1 V RMS yang saling bebas. Berapa derau RMS di ujungnya?`, r`For comparison, an analogue signal passes 100 amplifiers in a row, each with a gain of 1. Every amplifier adds independent noise of 0.1 V RMS. What is the RMS noise at the end?`], 'V', 1,
      [r`Daya derau yang saling bebas dijumlahkan, sehingga nilai RMS-nya tumbuh sebagai akar banyaknya tahap: $0.1\sqrt{100}=1$ V.

Di rantai digital setiap gerbang membuat sinyalnya baru lagi. Deraunya tetap 0.1 V, berapa pun panjang rantainya.`, r`Independent noise powers add, so the RMS value grows as the square root of the number of stages: $0.1\sqrt{100}=1$ V.

In a digital chain every gate makes the signal afresh. Its noise stays at 0.1 V, however long the chain is.`])),
  exam('el-x-gerbang', 'el-gerbang', 40, ['Satu gerbang NMOS, lalu CMOS', 'One NMOS gate, then CMOS'],
    [r`Gerbang logika yang paling sederhana terdiri dari sebuah resistor beban $R_L$ di antara catu $V_{DD}=5$ V dan keluaran, dan saklar NMOS di antara keluaran dan ground. Kalau semua saklar di jalur itu menyala, keluarannya ditarik ke dekat 0 V. Kalau jalurnya terputus, $R_L$ menarik keluaran ke 5 V.

Setiap saklar NMOS yang menyala bekerja seperti resistor $R_{on}=1$ kΩ. Yang mati tidak mengalirkan arus. Gerbang berikutnya hanya membaca logika 0 dengan benar kalau tegangan keluaran rendahnya $V_{OL}\le0.4$ V. Kapasitansi di keluaran, termasuk masukan gerbang berikutnya, adalah 1 pF.

Inverter punya satu saklar. Gerbang NAND 3 masukan punya tiga saklar yang seri.`,
    r`The simplest logic gate consists of a load resistor $R_L$ between the supply $V_{DD}=5$ V and the output, and NMOS switches between the output and ground. If all switches along that path are on, the output is pulled close to 0 V. If the path is broken, $R_L$ pulls the output up to 5 V.

Each NMOS switch that is on behaves like a resistor $R_{on}=1$ kΩ. One that is off carries no current. The next gate reads a logic 0 correctly only if the low output voltage is $V_{OL}\le0.4$ V. The capacitance at the output, including the input of the next gate, is 1 pF.

An inverter has one switch. A 3-input NAND gate has three switches in series.`], {},
    [r`Saat keluarannya rendah, $R_L$ dan saklarnya membentuk pembagi tegangan. Saat keluarannya turun, tegangannya menuju $V_{OL}$ dengan tetapan waktu $(R_L\parallel R_{turun})C$, dengan $R_{turun}$ hambatan seluruh jalur ke ground.`, r`When the output is low, $R_L$ and the switches form a voltage divider. When the output falls, its voltage heads for $V_{OL}$ with a time constant $(R_L\parallel R_{down})C$, with $R_{down}$ the resistance of the whole path to ground.`],
    part([r`Berapa $R_L$ terkecil yang masih memenuhi syarat $V_{OL}$ untuk sebuah inverter?`, r`What is the smallest $R_L$ that still meets the condition on $V_{OL}$ for an inverter?`], 'Ω', 11500,
      [r`Pembagi tegangannya memberi $V_{OL}=V_{DD}\frac{R_{on}}{R_{on}+R_L}\le0.4$ V. Jadi $R_L\ge R_{on}\frac{V_{DD}-V_{OL}}{V_{OL}}=1\,\text k\cdot\frac{5-0.4}{0.4}=11.5$ kΩ.`, r`The voltage divider gives $V_{OL}=V_{DD}\frac{R_{on}}{R_{on}+R_L}\le0.4$ V. So $R_L\ge R_{on}\frac{V_{DD}-V_{OL}}{V_{OL}}=1\,\text k\cdot\frac{5-0.4}{0.4}=11.5$ kΩ.`]),
    part([r`Berapa $R_L$ terkecil untuk gerbang NAND 3 masukan dengan transistor yang sama?`, r`What is the smallest $R_L$ for a 3-input NAND gate with the same transistors?`], 'Ω', 34500,
      [r`Tiga saklar seri punya hambatan 3 kΩ. Perbandingan yang sama memerlukan $R_L=3\cdot11.5=34.5$ kΩ.`, r`Three switches in series have a resistance of 3 kΩ. The same ratio requires $R_L=3\cdot11.5=34.5$ kΩ.`]),
    part([r`Gerbang NAND itu memakai $R_L$ terkecil tadi. Berapa daya yang dipakainya terus-menerus selama keluarannya 0?`, r`The NAND gate uses that smallest $R_L$. What power does it draw continuously while its output is 0?`], 'W', 25 / 37500,
      [r`Arus mengalir dari catu ke ground lewat $34.5+3=37.5$ kΩ. Dayanya $\frac{V_{DD}^2}R=\frac{25}{37.5\,\text k}=0.667$ mW, walaupun tidak ada yang berubah.`, r`Current flows from the supply to ground through $34.5+3=37.5$ kΩ. The power is $\frac{V_{DD}^2}R=\frac{25}{37.5\,\text k}=0.667$ mW, although nothing is changing.`]),
    part([r`Salah satu masukan NAND itu menjadi 0, sehingga jalurnya terputus. Berapa lama keluarannya naik dari 0.4 V ke 2.5 V?`, r`One input of the NAND becomes 0, so the path is broken. How long does its output take to rise from 0.4 V to 2.5 V?`], 's', 34.5e-9 * log(4.6 / 2.5),
      [r`Hanya $R_L$ yang mengisi kapasitornya, dengan $\tau=34.5\ \text{kΩ}\cdot1\ \text{pF}=34.5$ ns. Tegangannya menuju 5 V, sehingga jarak ke tujuannya berkurang dari 4.6 V menjadi 2.5 V:

$$t=\tau\ln\frac{5-0.4}{5-2.5}=21.0\ \text{ns}$$`, r`Only $R_L$ charges the capacitor, with $\tau=34.5\ \text{kΩ}\cdot1\ \text{pF}=34.5$ ns. The voltage heads for 5 V, so the distance to its goal shrinks from 4.6 V to 2.5 V:

$$t=\tau\ln\frac{5-0.4}{5-2.5}=21.0\ \text{ns}$$`]),
    part([r`Kemudian ketiga masukannya menjadi 1. Berapa lama keluarannya turun dari 5 V ke 2.5 V?`, r`Then all three inputs become 1. How long does the output take to fall from 5 V to 2.5 V?`], 's', 2.76e-9 * log(4.6 / 2.1),
      [r`Dilihat dari kapasitornya, $R_L$ dan jalur ke ground bekerja paralel: $34.5\parallel3=2.76$ kΩ, sehingga $\tau=2.76$ ns. Tegangannya menuju 0.4 V, bukan 0 V:

$$t=\tau\ln\frac{5-0.4}{2.5-0.4}=2.76\ln\frac{4.6}{2.1}=2.16\ \text{ns}$$

Keluarannya turun sekitar sepuluh kali lebih cepat daripada naik.`, r`Seen from the capacitor, $R_L$ and the path to ground work in parallel: $34.5\parallel3=2.76$ kΩ, so $\tau=2.76$ ns. The voltage heads for 0.4 V, not 0 V:

$$t=\tau\ln\frac{5-0.4}{2.5-0.4}=2.76\ln\frac{4.6}{2.1}=2.16\ \text{ns}$$

The output falls about ten times faster than it rises.`]),
    part([r`Di teknologi CMOS resistor bebannya diganti jaringan PMOS, sehingga tidak ada arus saat keluarannya diam. Berapa transistor yang diperlukan untuk $Y=\overline{(A+B)C+D}$ sebagai satu gerbang CMOS?`, r`In CMOS technology the load resistor is replaced by a network of PMOS transistors, so that no current flows while the output is at rest. How many transistors does $Y=\overline{(A+B)C+D}$ take as a single CMOS gate?`], '', 8,
      [r`Setiap masukan menggerakkan satu NMOS di jaringan bawah dan satu PMOS di jaringan atas. Empat masukan memerlukan $4\cdot2=8$ transistor.`, r`Every input drives one NMOS in the lower network and one PMOS in the upper network. Four inputs take $4\cdot2=8$ transistors.`], 0)),
  exam('el-x-memori', 'el-memori', 40, ['Dari sel DRAM ke sinkroniser', 'From DRAM cell to synchroniser'],
    [r`Sebuah sel DRAM menyimpan satu bit sebagai muatan di kapasitor kecil $C_s=30$ fF. Logika 1 berarti kapasitornya terisi 1.2 V. Untuk membacanya, sebuah transistor menghubungkan kapasitor itu ke kabel bit yang panjang, dengan kapasitansi $C_b=270$ fF. Kabel itu lebih dahulu diisi ke 0.6 V lalu dilepas.

Perubahan kecil di kabel bit diperbesar oleh penguat perasa. Penguat ini terdiri dari dua inverter yang saling menyilang. Di titik tengah kurvanya setiap inverter punya penguatan $A=6$, dan setiap simpulnya punya $RC=100$ ps. Selisih tegangan $d$ di antara kedua simpul tumbuh sebagai $d(t)=d_0e^{t/\tau}$ dengan $\tau=\frac{RC}{A-1}$.

Pasangan inverter yang sama kemudian dipakai di sebuah flip-flop yang menangkap sinyal asinkron.`,
    r`A DRAM cell stores one bit as a charge on a small capacitor $C_s=30$ fF. A logic 1 means that the capacitor is charged to 1.2 V. To read it, a transistor connects the capacitor to a long bit line of capacitance $C_b=270$ fF. That line is first charged to 0.6 V and then released.

The small change on the bit line is enlarged by a sense amplifier. It consists of two cross-coupled inverters. At the middle point of its curve each inverter has a gain $A=6$, and each node has $RC=100$ ps. The voltage difference $d$ between the two nodes grows as $d(t)=d_0e^{t/\tau}$ with $\tau=\frac{RC}{A-1}$.

The same pair of inverters is then used in a flip-flop that catches an asynchronous signal.`], {},
    [r`Pakai model linear di dekat titik tengah untuk semua bagian tentang waktu. Untuk flip-flop, waktu rata-rata di antara dua kegagalan adalah $MTBF=\frac{e^{t_w/\tau}}{T_0f_cf_d}$, dengan $t_w$ waktu tunggunya.`, r`Use the linear model near the middle point for all parts about time. For the flip-flop, the mean time between failures is $MTBF=\frac{e^{t_w/\tau}}{T_0f_cf_d}$, with $t_w$ the waiting time.`],
    part([r`Kapasitor selnya bocor dengan arus tetap 0.15 pA. Berapa lama sampai tegangannya turun 0.3 V?`, r`The cell's capacitor leaks with a constant current of 0.15 pA. How long does it take until its voltage has fallen by 0.3 V?`], 's', 0.06,
      [r`Muatan yang hilang $C_s\Delta V$ dibagi arusnya: $\frac{30\cdot10^{-15}\cdot0.3}{0.15\cdot10^{-12}}=60$ ms. Karena itu DRAM harus disegarkan setiap beberapa puluh milidetik.`, r`The lost charge $C_s\Delta V$ divided by the current: $\frac{30\cdot10^{-15}\cdot0.3}{0.15\cdot10^{-12}}=60$ ms. This is why DRAM has to be refreshed every few tens of milliseconds.`]),
    part([r`Sebuah sel yang terisi 1.2 V dihubungkan ke kabel bit. Berapa kenaikan tegangan kabel itu?`, r`A cell charged to 1.2 V is connected to the bit line. By how much does the voltage of the line rise?`], 'V', 0.06,
      [r`Muatan totalnya tetap, sehingga tegangan akhirnya $\frac{C_s\cdot1.2+C_b\cdot0.6}{C_s+C_b}$. Kenaikannya di atas 0.6 V adalah $(1.2-0.6)\frac{C_s}{C_s+C_b}=0.6\cdot\frac{30}{300}=60$ mV.`, r`The total charge is conserved, so the final voltage is $\frac{C_s\cdot1.2+C_b\cdot0.6}{C_s+C_b}$. Its rise above 0.6 V is $(1.2-0.6)\frac{C_s}{C_s+C_b}=0.6\cdot\frac{30}{300}=60$ mV.`]),
    part([r`Berapa tetapan waktu $\tau$ penguat perasanya?`, r`What is the time constant $\tau$ of the sense amplifier?`], 's', 20e-12, [r`$\tau=\frac{RC}{A-1}=\frac{100}{6-1}=20$ ps.`, r`$\tau=\frac{RC}{A-1}=\frac{100}{6-1}=20$ ps.`]),
    part([r`Berapa lama sampai selisih 60 mV itu menjadi 0.9 V?`, r`How long does it take until the difference of 60 mV has become 0.9 V?`], 's', 20e-12 * log(15), [r`Dari $d(t)=d_0e^{t/\tau}$ didapat $t=\tau\ln\frac{0.9}{0.06}=20\ln15=54$ ps.`, r`From $d(t)=d_0e^{t/\tau}$ we get $t=\tau\ln\frac{0.9}{0.06}=20\ln15=54$ ps.`]),
    part([r`Sebagai flip-flop pasangan itu punya jendela bahaya $T_0=50$ ps. Clocknya $f_c=500$ MHz, datanya berubah $f_d=2\cdot10^7$ kali per detik, dan waktu tunggunya $t_w=0.8$ ns. Berapa MTBF-nya dalam **ribu tahun** ($3.156\cdot10^7$ s per tahun)?`, r`As a flip-flop the pair has a danger window of $T_0=50$ ps. Its clock is $f_c=500$ MHz, the data changes $f_d=2\cdot10^7$ times a second, and the waiting time is $t_w=0.8$ ns. What is the MTBF in **thousands of years** ($3.156\cdot10^7$ s per year)?`], '', exp(40) / 5e5 / YEAR / 1000,
      [r`Penyebutnya $T_0f_cf_d=50\cdot10^{-12}\cdot5\cdot10^8\cdot2\cdot10^7=5\cdot10^5$ per detik. Eksponennya $\frac{0.8\ \text{ns}}{20\ \text{ps}}=40$.

Jadi $MTBF=\frac{e^{40}}{5\cdot10^5}=4.7\cdot10^{11}$ s, sekitar 15 ribu tahun.`, r`The denominator is $T_0f_cf_d=50\cdot10^{-12}\cdot5\cdot10^8\cdot2\cdot10^7=5\cdot10^5$ per second. The exponent is $\frac{0.8\ \text{ns}}{20\ \text{ps}}=40$.

So $MTBF=\frac{e^{40}}{5\cdot10^5}=4.7\cdot10^{11}$ s, about 15 thousand years.`]),
    part([r`Berapa waktu tunggu **tambahan** yang membuat MTBF itu sejuta kali lebih panjang?`, r`How much **extra** waiting time makes that MTBF a million times longer?`], 's', 20e-12 * log(1e6), [r`Kita memerlukan $e^{\Delta t/\tau}=10^6$, sehingga $\Delta t=\tau\ln10^6=276$ ps.`, r`We need $e^{\Delta t/\tau}=10^6$, so $\Delta t=\tau\ln10^6=276$ ps.`])),
  exam('el-x-daya', 'el-daya', 40, ['Anggaran daya sebuah chip', "A chip's power budget"],
    [r`Sebuah chip punya kapasitansi total $C=40$ nF. Aktivitasnya $\alpha=0.1$: rata-rata sepersepuluh dari kapasitansi itu diisi dari catu di setiap siklus clock. Chip itu bekerja pada $V=0.9$ V dan $f=3$ GHz.

Frekuensi clock tertinggi bergantung pada tegangan catunya. Untuk transistor dengan ambang $V_T=0.3$ V berlaku

$$f_{maks}\propto\frac{(V-V_T)^2}V$$

dan pada 0.9 V frekuensi tertingginya tepat 3 GHz. Bocornya diabaikan.

Dua bagian terakhir membahas panas saat satu kapasitor diisi secara bertahap atau perlahan, bukan dengan satu lompatan.`,
    r`A chip has a total capacitance of $C=40$ nF. Its activity is $\alpha=0.1$: on average a tenth of that capacitance is charged from the supply in every clock cycle. The chip runs at $V=0.9$ V and $f=3$ GHz.

The highest clock frequency depends on the supply voltage. For transistors with a threshold $V_T=0.3$ V

$$f_{max}\propto\frac{(V-V_T)^2}V$$

and at 0.9 V the highest frequency is exactly 3 GHz. Leakage is neglected.

The last two parts deal with the heat when a single capacitor is charged in steps or slowly, rather than in one jump.`], {},
    [r`Kalau catunya naik secara lurus ke $V$ selama waktu $T$, arus yang mengisi kapasitornya $\frac{CV}T(1-e^{-t/RC})$. Setelah $T$ masih ada sisa arus yang kecil.`, r`If the supply rises in a straight line to $V$ during a time $T$, the current charging the capacitor is $\frac{CV}T(1-e^{-t/RC})$. After $T$ a small current remains.`],
    part([r`Berapa daya dinamis chip itu?`, r`What is the dynamic power of the chip?`], 'W', 9.72, [r`$P=\alpha CV^2f=0.1\cdot40\cdot10^{-9}\cdot0.81\cdot3\cdot10^9=9.72$ W.`, r`$P=\alpha CV^2f=0.1\cdot40\cdot10^{-9}\cdot0.81\cdot3\cdot10^9=9.72$ W.`]),
    part([r`Clocknya diturunkan ke 2 GHz. Berapa tegangan catu terendah yang masih cukup?`, r`The clock is lowered to 2 GHz. What is the lowest supply voltage that is still enough?`], 'V', slower,
      [r`Pada 0.9 V nilai $\frac{(V-V_T)^2}V$ adalah $\frac{0.36}{0.9}=0.4$. Untuk 2 GHz diperlukan $\frac23$ dari itu: $\frac{(V-0.3)^2}V=\frac23\cdot0.4$.

Itu persamaan kuadrat $V^2-0.8667V+0.09=0$. Akar yang lebih besar daripada $V_T$ adalah $V=0.746$ V.`, r`At 0.9 V the value of $\frac{(V-V_T)^2}V$ is $\frac{0.36}{0.9}=0.4$. For 2 GHz we need $\frac23$ of that: $\frac{(V-0.3)^2}V=\frac23\cdot0.4$.

This is the quadratic equation $V^2-0.8667V+0.09=0$. The root larger than $V_T$ is $V=0.746$ V.`]),
    part([r`Berapa daya dinamisnya pada 2 GHz dan tegangan terendah itu?`, r`What is its dynamic power at 2 GHz and that lowest voltage?`], 'W', 0.1 * 40e-9 * slower ** 2 * 2e9, [r`$\alpha Cf=8$ W/V², sehingga $8\cdot0.746^2=4.45$ W. Itu kurang dari setengah daya semula.`, r`$\alpha Cf=8$ W/V², so $8\cdot0.746^2=4.45$ W. That is less than half the original power.`]),
    part([r`Sebuah pekerjaan memerlukan jumlah siklus yang sama di kedua keadaan. Berapa persen energinya berkurang?`, r`A job takes the same number of cycles in both cases. By how many percent does its energy fall?`], '%', (1 - (slower / 0.9) ** 2) * 100,
      [r`Energi per siklus $\alpha CV^2$ tidak bergantung pada frekuensi. Jadi penghematannya $1-\left(\frac{0.746}{0.9}\right)^2=31\%$, walaupun pekerjaannya selesai 1.5 kali lebih lama.`, r`The energy per cycle, $\alpha CV^2$, does not depend on the frequency. So the saving is $1-\left(\frac{0.746}{0.9}\right)^2=31\%$, although the job takes 1.5 times as long.`]),
    part([r`Sebuah kapasitor 10 pF diisi dari 0 ke 1 V dalam 4 langkah tegangan yang sama besar, dan setiap langkah ditunggu sampai selesai. Berapa joule yang menjadi panas?`, r`A capacitor of 10 pF is charged from 0 to 1 V in 4 equal voltage steps, each allowed to finish. How many joules turn into heat?`], 'J', 1.25e-12,
      [r`Satu langkah sebesar $\frac Vn$ membuang $\frac12C\left(\frac Vn\right)^2$. Untuk $n$ langkah totalnya $\frac{CV^2}{2n}=\frac{10}{2\cdot4}=1.25$ pJ. Dengan satu lompatan panasnya 5 pJ.`, r`One step of $\frac Vn$ loses $\frac12C\left(\frac Vn\right)^2$. For $n$ steps the total is $\frac{CV^2}{2n}=\frac{10}{2\cdot4}=1.25$ pJ. With a single jump the heat is 5 pJ.`]),
    part([r`Sebuah kapasitor 1 pF diisi lewat resistor 1 kΩ. Catunya naik secara lurus dari 0 ke 1 V selama $T=20$ ns, lalu tetap di 1 V. Berapa joule yang menjadi panas?`, r`A capacitor of 1 pF is charged through a resistor of 1 kΩ. The supply rises in a straight line from 0 to 1 V during $T=20$ ns, and then stays at 1 V. How many joules turn into heat?`], 'J', 1e-12 * 0.05 * (1 - 0.05 * (1 - exp(-20))),
      [r`Selama tanjakannya $i=\frac{CV}T(1-e^{-t/RC})$, dan sesudahnya arusnya meluruh dengan tetapan waktu $RC=1$ ns. Mengintegralkan $i^2R$ untuk kedua bagian memberi

$$E=CV^2\frac{RC}T\left(1-\frac{RC}T\right)=47.5\ \text{fJ}$$

dengan mengabaikan $e^{-20}$. Kalau kapasitornya harus terisi penuh tepat dalam 20 ns, batas bawahnya $CV^2\frac{RC}T=50$ fJ. Di sini panasnya sedikit lebih kecil karena pengisiannya boleh berlanjut sesudah $T$.`, r`During the ramp $i=\frac{CV}T(1-e^{-t/RC})$, and after it the current decays with a time constant $RC=1$ ns. Integrating $i^2R$ over both parts gives

$$E=CV^2\frac{RC}T\left(1-\frac{RC}T\right)=47.5\ \text{fJ}$$

neglecting $e^{-20}$. If the capacitor had to be fully charged within exactly 20 ns, the lower bound would be $CV^2\frac{RC}T=50$ fJ. Here the heat is a little less because charging may go on after $T$.`], 0.02)),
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
