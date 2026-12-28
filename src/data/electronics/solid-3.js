// Solid-state circuits, part 3: translinear circuits, bandgap references, stored charge and switching, noise and distortion.
// Notation: ../notation.js. V_t = 25.85 mV (thermal voltage).
import { lesson } from '../notation.js';

export const SOLID_SPECIAL = [
lesson('ss-translinear', 'ss-khusus', 'Loop translinear ¦ Translinear loops', 'Bab ini menunjukkan bagaimana sebuah loop sambungan basis-emitor mengalikan dan membagi arus dengan tepat, tanpa bergantung pada suhu. ¦ This chapter shows how a loop of base-emitter junctions multiplies and divides currents exactly, independently of temperature.', String.raw`
. Kebanyakan rangkaian di jalur ini berusaha menghindari sifat eksponensial transistor bipolar. Bab ini justru memakainya. Karena tegangan basis-emitor sebanding dengan logaritma arus, menjumlahkan tegangan sama dengan mengalikan arus. ¦ Most circuits in this track try to avoid the exponential behaviour of the bipolar transistor. This chapter makes use of it. Because the base-emitter voltage is proportional to the logarithm of the current, adding voltages is the same as multiplying currents.
. Hubungan itu $V_{BE} = V_t\ln\frac{I_C}{I_s}$. $I_C$ arus kolektornya, $V_t=\frac{kT}q$ tegangan termal, dan $I_s$ arus jenuh transistor, yang sebanding dengan luas emitornya. Sebuah contoh kecil sudah muncul di bab [rangkaian nonlinear](#/electronics/lessons/an-nonlinear). Di sini kita menurunkan hukum umumnya. ¦ The relation is $V_{BE} = V_t\ln\frac{I_C}{I_s}$. $I_C$ is the collector current, $V_t=\frac{kT}q$ the thermal voltage, and $I_s$ the saturation current of the transistor, which is proportional to its emitter area. A small example already appeared in the chapter on [nonlinear circuits](#/electronics/lessons/an-nonlinear). Here we derive the general law.
: Loop translinear ¦ Translinear loop :: lintasan tertutup yang seluruhnya terdiri dari sambungan basis-emitor. Sebagian dilewati dari basis ke emitor searah jarum jam (CW, clockwise), sebagian lagi berlawanan arah (CCW, counterclockwise). ¦ a closed path made up entirely of base-emitter junctions. Some are crossed from base to emitter clockwise (CW), the others counterclockwise (CCW).
: Rapat arus ¦ Current density :: arus kolektor dibagi luas emitor, $\frac{I_C}A$. ¦ the collector current divided by the emitter area, $\frac{I_C}A$.
# Hukum translinear ¦ The translinear law
{! Di loop tertutup sambungan basis-emitor yang jumlah searah jarum jam (CW) dan berlawanannya (CCW) sama, $\prod_{CW}\frac{I_C}{A} = \prod_{CCW}\frac{I_C}{A}$, dengan $A$ luas emitor. Lambang $\prod$ berarti hasil kali semua sukunya. ¦ In a closed loop of base-emitter junctions with as many clockwise (CW) as counterclockwise (CCW), $\prod_{CW}\frac{I_C}{A} = \prod_{CCW}\frac{I_C}{A}$, with $A$ the emitter areas. The symbol $\prod$ means the product of all its terms.
. **Asumsi:** semua sambungannya bersuhu sama, $\beta$ besar sehingga arus basisnya diabaikan, dan hambatan basis serta emitornya nol. ¦ **Assumption:** all junctions are at one temperature, $\beta$ is large so that base currents are ignored, and the base and emitter resistances are zero.
. **Langkah 1: hukum tegangan Kirchhoff.** Jumlah tegangan yang searah sama dengan jumlah tegangan yang berlawanan. Tulis $I_s=AJ_s$, dengan $J_s$ arus jenuh per luas: $\sum_{CW}V_t\ln\frac{I_C}{AJ_s} = \sum_{CCW}V_t\ln\frac{I_C}{AJ_s}$. ¦ **Step 1: Kirchhoff's voltage law.** The clockwise voltages add up to the same as the counterclockwise ones. Write $I_s=AJ_s$, with $J_s$ the saturation current per area: $\sum_{CW}V_t\ln\frac{I_C}{AJ_s} = \sum_{CCW}V_t\ln\frac{I_C}{AJ_s}$.
. **Langkah 2: buang $V_t$.** Semua sambungan bersuhu sama, sehingga $V_t$ bisa dibagi dari kedua ruas. Jumlah logaritma adalah logaritma hasil kali, jadi hasil kali kedua ruasnya sama. ¦ **Step 2: remove $V_t$.** All junctions share one temperature, so $V_t$ divides out of both sides. A sum of logarithms is the logarithm of a product, so the products on both sides are equal.
. **Langkah 3: buang $J_s$.** Karena jumlah sambungannya sama, $J_s$ muncul sama banyak di kedua ruas dan saling menghapus. $\blacksquare$ ¦ **Step 3: remove $J_s$.** Because the numbers of junctions match, $J_s$ appears equally often on both sides and cancels. $\blacksquare$
. **Artinya.** Hasil perhitungannya tidak bergantung pada suhu maupun pada proses pembuatannya, walaupun setiap tegangan di dalam loop sangat bergantung pada keduanya. ¦ **What it means.** The result of the calculation depends neither on temperature nor on the fabrication process, although every voltage inside the loop depends strongly on both.
. **Batas berlakunya:** tegangan tambahan sekecil 1 mV di dalam loop, misalnya karena ketidakcocokan, sudah memberi galat 4% di hasil kalinya, karena $e^{1/25.85} = 1.04$. ¦ **Where it stops:** an extra voltage of only 1 mV in the loop, for example from mismatch, already gives a 4% error in the product, because $e^{1/25.85} = 1.04$.
}
{= Sebuah loop punya dua transistor CW dengan arus $I_1$ dan $I_2$, dan dua transistor CCW yang keduanya mengalirkan arus keluaran $I_o$. Semua luasnya sama. Apa yang dihitung rangkaian ini, dan berapa hasilnya untuk 100 µA dan 400 µA? ¦ A loop has two CW transistors with currents $I_1$ and $I_2$, and two CCW transistors that both carry the output current $I_o$. All areas are equal. What does this circuit compute, and what is the result for 100 µA and 400 µA?
. **Hukumnya.** $I_o^2 = I_1I_2$, sehingga $I_o=\sqrt{I_1I_2}$. Ini **rata-rata geometris**, dan nilainya 200 µA. ¦ **The law.** $I_o^2 = I_1I_2$, so $I_o=\sqrt{I_1I_2}$. This is the **geometric mean**, and its value is 200 µA.
. **Kegunaan lain.** Kalau $I_2$ dibuat tetap, rangkaian yang sama menghitung akar kuadrat $I_1$. ¦ **Another use.** If $I_2$ is held constant, the same circuit computes the square root of $I_1$.
}
{= **Panjang vektor.** Dua transistor CW mengalirkan arus $x$. Dua transistor CCW mengalirkan $I_o + y$ dan $I_o - y$. Cari $I_o$ untuk $x = 3$ dan $y = 4$, dalam satuan 100 µA. ¦ **The length of a vector.** Two CW transistors carry the current $x$. Two CCW transistors carry $I_o + y$ and $I_o - y$. Find $I_o$ for $x = 3$ and $y = 4$, in units of 100 µA.
. **Hukumnya.** $x^2 =(I_o+y)(I_o-y)= I_o^2 - y^2$. ¦ **The law.** $x^2 =(I_o+y)(I_o-y)= I_o^2 - y^2$.
. **Hasilnya.** $I_o = \sqrt{x^2+y^2} = 5$, yaitu 500 µA. Empat transistor menghitung rumus Pythagoras dalam beberapa nanodetik. ¦ **The result.** $I_o = \sqrt{x^2+y^2} = 5$, which is 500 µA. Four transistors compute Pythagoras' formula within a few nanoseconds.
}
# Pengali yang tepat ¦ An exact multiplier
. [Pasangan diferensial](#/electronics/lessons/dv-diferensial) membagi arus ekornya $I_Y$ di antara dua transistor, tetapi pembagiannya mengikuti $\tanh$ dari tegangan masukannya. Hasilnya linear hanya untuk beberapa milivolt. Loop translinear menghapus kelengkungan ini sepenuhnya. ¦ A [differential pair](#/electronics/lessons/dv-diferensial) divides its tail current $I_Y$ between two transistors, but the split follows the $\tanh$ of its input voltage. It is linear only for a few millivolts. A translinear loop removes this curvature completely.
{! Kalau tegangan masukan pasangan diferensial dibuat oleh dua dioda berarus $\frac{(1\pm x)I_X}{2}$, arus keluarannya terbagi menjadi $\frac{(1\pm x)I_Y}{2}$, **tepat** untuk semua $|x| < 1$. ¦ If the input voltage of a differential pair is made by two diodes carrying $\frac{(1\pm x)I_X}{2}$, its output current splits into $\frac{(1\pm x)I_Y}{2}$, **exactly** for all $|x| < 1$.
. **Asumsi:** semua asumsi hukum translinear berlaku, dan luas emitornya sama. ¦ **Assumption:** all assumptions of the translinear law hold, and the emitter areas are equal.
. **Langkah 1: loopnya.** Kedua dioda dan kedua transistor pasangan membentuk satu loop. Hukum translinear memberi $\frac{1+x}{1-x} = \frac{I_{C1}}{I_{C2}}$. ¦ **Step 1: the loop.** The two diodes and the two transistors of the pair form one loop. The translinear law gives $\frac{1+x}{1-x} = \frac{I_{C1}}{I_{C2}}$.
. **Langkah 2: jumlah arusnya.** $I_{C1} + I_{C2} = I_Y$. Kedua persamaan ini hanya punya satu penyelesaian, yaitu $I_{C1} = \frac{(1+x)I_Y}{2}$ dan $I_{C2} = \frac{(1-x)I_Y}{2}$. $\blacksquare$ ¦ **Step 2: the sum of the currents.** $I_{C1} + I_{C2} = I_Y$. These two equations have only one solution, $I_{C1} = \frac{(1+x)I_Y}{2}$ and $I_{C2} = \frac{(1-x)I_Y}{2}$. $\blacksquare$
. **Artinya.** Kedua dioda menghitung $\text{artanh}$, dan pasangannya menghitung $\tanh$, sehingga keduanya saling menghapus. Selisih arus keluarannya $xI_Y$, yaitu hasil kali dua sinyal. Dua pasangan yang disilangkan memberi pengali untuk semua tanda $x$ dan $y$, yang disebut **sel Gilbert**. Rangkaian ini dipakai sebagai pencampur frekuensi di hampir setiap radio. ¦ **What it means.** The two diodes compute $\text{artanh}$ and the pair computes $\tanh$, so the two cancel. The difference of the output currents is $xI_Y$, a product of two signals. Two cross-coupled pairs give a multiplier for all signs of $x$ and $y$, called the **Gilbert cell**. It is used as a frequency mixer in almost every radio.
. **Batas berlakunya:** hambatan emitor yang kecil mengembalikan kelengkungannya. Hambatan 1 Ω pada 2 mA sudah menambah 2 mV ke dalam loop. ¦ **Where it stops:** a small emitter resistance brings the curvature back. A resistance of 1 Ω at 2 mA already adds 2 mV to the loop.
}
& ss-gilbert Pembagian arus sebuah pasangan diferensial terhadap masukannya, tanpa dan dengan dioda pralinearisasi. Geser hambatan emitornya. ¦ The current split of a differential pair against its input, without and with the linearising diodes. Slide the emitter resistance.
# Ringkasan ¦ Summary
| Susunan loop ¦ Loop arrangement | Yang dihitung ¦ What it computes |
| CW: $I_1,I_2$; CCW: $I_o,I_o$ | $I_o=\sqrt{I_1I_2}$ |
| CW: $x,x$; CCW: $I_o+y,\ I_o-y$ | $I_o=\sqrt{x^2+y^2}$ |
| dua dioda dan pasangan diferensial ¦ two diodes and a differential pair | $xI_Y$, sebuah hasil kali ¦ $xI_Y$, a product |
| syarat bebas suhu ¦ condition for temperature independence | jumlah CW sama dengan jumlah CCW ¦ as many CW as CCW |
# Tantangan ¦ Challenges
{ Di loop rata-rata geometris, setiap transistor kehilangan arus basis $\frac{I}{\beta}$, sehingga setiap faktor di hukum translinear meleset paling banyak sebesar bagian $\epsilon = \frac1\beta$. Buktikan bahwa galat relatif $I_o$ paling besar $2\epsilon$. Lalu jelaskan mengapa galat luas emitor tidak menghasilkan distorsi. ¦ In the geometric-mean loop each transistor loses a base current $\frac I\beta$, so each factor in the translinear law is off by at most a fraction $\epsilon = \frac1\beta$. Prove that the relative error of $I_o$ is at most $2\epsilon$. Then explain why errors in the emitter areas do not cause distortion.
. **Langkah 1: ambil logaritmanya.** $2\ln I_o = \ln I_1 + \ln I_2$ ditambah empat galat, masing-masing paling besar $\epsilon$. ¦ **Step 1: take logarithms.** $2\ln I_o = \ln I_1 + \ln I_2$ plus four errors, each at most $\epsilon$.
. **Langkah 2: bagi dua.** Galat $\ln I_o$, yaitu galat relatif $I_o$, paling besar $\frac{4\epsilon}{2}=2\epsilon$. $\blacksquare$ ¦ **Step 2: halve it.** The error in $\ln I_o$, which is the relative error of $I_o$, is at most $\frac{4\epsilon}{2}=2\epsilon$. $\blacksquare$
. **Luas emitornya.** Luas hanya mengalikan hasilnya dengan tetapan $\sqrt{\frac{A_3A_4}{A_1A_2}}$, dengan $A_1,A_2$ luas transistor CW dan $A_3,A_4$ luas transistor CCW. Tetapan itu sama untuk semua sinyal, sehingga bentuk sinyalnya tidak berubah. ¦ **The emitter areas.** Areas only multiply the result by a constant $\sqrt{\frac{A_3A_4}{A_1A_2}}$, with $A_1,A_2$ the areas of the CW transistors and $A_3,A_4$ those of the CCW ones. That constant is the same for every signal, so the shape of the signal does not change.
}
{ Tahap keluaran [kelas AB](#/electronics/lessons/an-keluaran) dengan bias dioda membentuk loop translinear $I_NI_P = I_Q^2$. Di sini $I_N$ dan $I_P$ arus transistor NPN dan PNP-nya, dan $I_Q$ arus diamnya. Beban menarik $I_N - I_P = I_L$. Cari $I_N$ dan $I_P$ untuk $I_Q = 1$ mA dan $I_L = 10$ mA. ¦ A [class AB](#/electronics/lessons/an-keluaran) output stage with diode bias forms a translinear loop $I_NI_P = I_Q^2$. Here $I_N$ and $I_P$ are the currents of its NPN and PNP transistors, and $I_Q$ is the quiescent current. The load draws $I_N - I_P = I_L$. Find $I_N$ and $I_P$ for $I_Q = 1$ mA and $I_L = 10$ mA.
. **Langkah 1: satu persamaan.** Masukkan $I_P=I_N-I_L$: $I_N^2-I_LI_N-I_Q^2=0$. ¦ **Step 1: one equation.** Insert $I_P=I_N-I_L$: $I_N^2-I_LI_N-I_Q^2=0$.
. **Langkah 2: selesaikan.** $I_N = \frac{I_L}{2} + \sqrt{\frac{I_L^2}{4} + I_Q^2} = 10.1$ mA, dan $I_P = 0.099$ mA. ¦ **Step 2: solve.** $I_N = \frac{I_L}{2} + \sqrt{\frac{I_L^2}{4} + I_Q^2} = 10.1$ mA, and $I_P = 0.099$ mA.
. **Artinya.** Transistor yang tampaknya mati tidak pernah berarus tepat nol. Karena itu peralihan di antara kedua transistor berlangsung mulus, tanpa cacat silang. ¦ **What it means.** The transistor that seems off never carries exactly zero current. The handover between the two transistors is therefore smooth, without crossover distortion.
}
{ **Filter domain log.** Sebuah kapasitor $C$ dipasang di basis transistor keluaran, dan loopnya memenuhi $I_{in}I_0 = I_o(I_0 + I_{cap})$, dengan $I_0$ arus tetap dan $I_{cap}$ arus kapasitor. Buktikan bahwa $I_o$ adalah versi lolos-rendah **linear** dari $I_{in}$. Hitung frekuensi sudutnya untuk $I_0 = 10$ µA dan $C = 10$ pF. ¦ **The log-domain filter.** A capacitor $C$ sits at the base of the output transistor, and the loop satisfies $I_{in}I_0 = I_o(I_0 + I_{cap})$, with $I_0$ a constant current and $I_{cap}$ the capacitor current. Prove that $I_o$ is a **linear** low-pass version of $I_{in}$. Compute its corner frequency for $I_0 = 10$ µA and $C = 10$ pF.
. **Langkah 1: arus kapasitornya.** Tegangan kapasitor sama dengan $V_{BE}$ transistor keluaran, ditambah sebuah tetapan. Jadi $I_{cap} = C\dot V_{BE} = CV_t\frac{\dot I_o}{I_o}$, dengan titik berarti turunan terhadap waktu. ¦ **Step 1: the capacitor current.** The capacitor voltage equals the $V_{BE}$ of the output transistor, plus a constant. So $I_{cap} = C\dot V_{BE} = CV_t\frac{\dot I_o}{I_o}$, where the dot means the time derivative.
. **Langkah 2: masukkan.** Pembagi $I_o$ hilang: $I_{in} = I_o + \frac{CV_t}{I_0}\dot I_o$. Ini persamaan filter RC biasa. $\blacksquare$ ¦ **Step 2: insert it.** The divisor $I_o$ disappears: $I_{in} = I_o + \frac{CV_t}{I_0}\dot I_o$. This is the equation of an ordinary RC filter. $\blacksquare$
. **Langkah 3: frekuensi sudutnya.** $\frac{I_0}{2\pi CV_t} = 6.2$ MHz, yang bisa disetel dengan arus $I_0$. ¦ **Step 3: the corner frequency.** $\frac{I_0}{2\pi CV_t} = 6.2$ MHz, which can be tuned with the current $I_0$.
. **Artinya.** Setiap tegangan di dalam rangkaian ini nonlinear, tetapi hubungan arus masukan ke arus keluarannya linear sepenuhnya. ¦ **What it means.** Every voltage inside this circuit is nonlinear, yet the relation from input current to output current is perfectly linear.
}
? Sebuah loop rata-rata geometris punya $I_1 = 9$ µA dan $I_2 = 4$ µA. Berapa $I_o$? ¦ A geometric-mean loop has $I_1 = 9$ µA and $I_2 = 4$ µA. What is $I_o$?
+ 6 µA
- 6.5 µA
- 36 µA
- 13 µA
^ $I_o=\sqrt{9\cdot4}$. ¦ $I_o=\sqrt{9\cdot4}$.
? Suhu seluruh loop translinear naik 50 K. Apa yang terjadi pada hasil kalinya? ¦ The whole translinear loop warms by 50 K. What happens to its product?
+ Hasilnya tidak berubah ¦ It does not change
- Hasilnya naik 17% ¦ It rises by 17%
- Hasilnya turun 17% ¦ It falls by 17%
- Hasilnya menjadi dua kali ¦ It doubles
^ $V_t$ dan $J_s$ saling menghapus di persamaannya. ¦ $V_t$ and $J_s$ cancel in the equation.
? Sebuah loop punya 3 sambungan CW dan 1 sambungan CCW. Apa akibatnya? ¦ A loop has 3 CW junctions and 1 CCW junction. What is the consequence?
+ $J_s$ tidak saling menghapus, sehingga hasilnya bergantung pada suhu ¦ $J_s$ does not cancel, so the result depends on temperature
- Hasilnya tetap bebas suhu ¦ The result is still independent of temperature
- Rangkaiannya menghitung pangkat tiga dengan tepat ¦ The circuit computes an exact cube
- Loop seperti itu mustahil dibuat ¦ Such a loop cannot be built
^ Faktor $J_s^2$ tersisa, dan $J_s$ sangat bergantung pada suhu. ¦ A factor $J_s^2$ is left over, and $J_s$ depends strongly on temperature.
? Tanpa dioda pralinearisasi, keluaran sebuah pasangan diferensial BJT sebanding dengan apa? ¦ Without linearising diodes, what is the output of a BJT differential pair proportional to?
+ $\tanh\frac{v}{2V_t}$
- $v$
- $v^2$
- $\ln v$
^ Hubungan itu hampir linear hanya untuk $v \ll 2V_t$. ¦ That relation is nearly linear only for $v \ll 2V_t$.
? Ada tegangan offset 0.5 mV di dalam sebuah loop translinear. Kira-kira berapa galat hasil kalinya? ¦ There is an offset voltage of 0.5 mV in a translinear loop. What is the approximate error of the product?
+ 2%
- 0.5%
- 10%
- 50%
^ Galat relatifnya $\frac{0.5}{25.85}$. ¦ The relative error is $\frac{0.5}{25.85}$.
? Mengapa MOSFET yang bekerja di bawah ambang juga bisa dipakai di loop translinear? ¦ Why can MOSFETs operating below threshold also be used in a translinear loop?
+ Karena arusnya eksponensial terhadap $V_{GS}$ ¦ Because their current is exponential in $V_{GS}$
- Karena arusnya kuadratik terhadap $V_{GS}$ ¦ Because their current is quadratic in $V_{GS}$
- Karena gerbangnya mengalirkan arus ¦ Because their gate carries current
- Pernyataan itu salah, MOSFET tidak bisa dipakai ¦ The claim is wrong, MOSFETs cannot be used
^ Hukumnya sama, dengan $nV_t$ sebagai ganti $V_t$. ¦ The law is the same, with $nV_t$ in place of $V_t$.
`),

lesson('ss-bandgap', 'ss-khusus', 'Acuan bandgap, dengan teliti ¦ Bandgap references, carefully', 'Bab ini menurunkan bentuk $V_{BE}$ terhadap suhu yang sebenarnya, menjelaskan mengapa acuan bandgap selalu mendekati 1.2 V, dan merancang sel Brokaw. ¦ This chapter derives the true dependence of $V_{BE}$ on temperature, explains why a bandgap reference always comes out near 1.2 V, and designs the Brokaw cell.', String.raw`
. Di bab [regulator](#/electronics/lessons/an-regulator) kita menjumlahkan $V_{BE}$, yang turun dengan suhu, dan tegangan yang sebanding dengan $V_t=\frac{kT}q$, yang naik. Jumlahnya hampir tetap, sekitar 1.2 V. Di sana kita menganggap $V_{BE}$ turun menurut garis lurus. ¦ In the chapter on [regulators](#/electronics/lessons/an-regulator) we added $V_{BE}$, which falls with temperature, and a voltage proportional to $V_t=\frac{kT}q$, which rises. The sum was nearly constant, about 1.2 V. There we took $V_{BE}$ to fall in a straight line.
. Untuk konverter data 12 bit, anggapan itu tidak cukup teliti. Bab ini mencari bentuk $V_{BE}$ yang sebenarnya, dan dari sana tahu seberapa datar sebuah acuan bisa dibuat. ¦ For a 12-bit data converter that assumption is not accurate enough. This chapter finds the true shape of $V_{BE}$, and from it how flat a reference can be made.
: PTAT ¦ PTAT :: sebanding dengan suhu mutlak (proportional to absolute temperature), seperti $V_t$ dan $\Delta V_{BE}$. ¦ proportional to absolute temperature, like $V_t$ and $\Delta V_{BE}$.
: Selisih $\Delta V_{BE}$ ¦ The difference $\Delta V_{BE}$ :: $\Delta V_{BE}=V_t\ln n$, beda tegangan basis-emitor dua transistor dengan arus yang sama dan luas emitor yang berbeda $n$ kali. ¦ $\Delta V_{BE}=V_t\ln n$, the difference in base-emitter voltage of two transistors with the same current and emitter areas that differ by a factor $n$.
# Bentuk sebenarnya ¦ The true shape
. Arus jenuh $I_s$ sebuah transistor naik sangat cepat dengan suhu, karena makin banyak elektron yang bisa melewati celah pita. Bentuk yang cocok dengan pengukuran adalah $I_s \propto T^\eta e^{-qV_{G0}/kT}$. $V_{G0}\approx1.205$ V adalah celah pita silikon dalam volt, diperpanjang lurus ke 0 K. $\eta\approx3.8$ adalah pangkat yang menampung perubahan mobilitas dan jumlah keadaan elektron dengan suhu. Arus kolektornya dibuat berubah sebagai $T^x$, dengan $x=0$ untuk arus tetap dan $x=1$ untuk arus PTAT. ¦ The saturation current $I_s$ of a transistor rises very fast with temperature, because more electrons can cross the band gap. A form that fits measurements is $I_s \propto T^\eta e^{-qV_{G0}/kT}$. $V_{G0}\approx1.205$ V is the band gap of silicon in volts, extended in a straight line to 0 K. $\eta\approx3.8$ is an exponent that accounts for the change of mobility and of the number of electron states with temperature. The collector current is made to vary as $T^x$, with $x=0$ for a constant current and $x=1$ for a PTAT one.
{! $V_{BE}(T) = V_{G0} - (V_{G0} - V_{BE0})\frac{T}{T_0} - (\eta - x)\frac{kT}{q}\ln\frac{T}{T_0}$, dengan $V_{BE0}$ nilai $V_{BE}$ pada suhu acuan $T_0$. ¦ $V_{BE}(T) = V_{G0} - (V_{G0} - V_{BE0})\frac{T}{T_0} - (\eta - x)\frac{kT}{q}\ln\frac{T}{T_0}$, with $V_{BE0}$ the value of $V_{BE}$ at a reference temperature $T_0$.
. **Asumsi:** $I_s \propto T^\eta e^{-qV_{G0}/kT}$ dan $I_C \propto T^x$, dengan $V_{G0}$ dan $\eta$ tetap. ¦ **Assumption:** $I_s \propto T^\eta e^{-qV_{G0}/kT}$ and $I_C \propto T^x$, with constant $V_{G0}$ and $\eta$.
. **Langkah 1: mulai dari hukum dioda.** $V_{BE} = \frac{kT}{q}\ln\frac{I_C}{I_s}$. Tetapan di depan $I_C$ dan $I_s$ tidak diketahui. ¦ **Step 1: start from the diode law.** $V_{BE} = \frac{kT}{q}\ln\frac{I_C}{I_s}$. The prefactors of $I_C$ and $I_s$ are not known.
. **Langkah 2: kurangkan nilai di $T_0$.** Tetapan itu saling menghapus kalau kita mengurangkan $\frac{T}{T_0}V_{BE0}$: ¦ **Step 2: subtract the value at $T_0$.** Those prefactors cancel if we subtract $\frac{T}{T_0}V_{BE0}$:
= V_{BE} - \frac{T}{T_0}V_{BE0} = \frac{kT}{q}\left[(x-\eta)\ln\frac{T}{T_0} + \frac{qV_{G0}}{kT} - \frac{qV_{G0}}{kT_0}\right] \qquad\blacksquare
. **Artinya.** Bacalah sukunya satu per satu: sebuah tetapan, lalu garis lurus yang turun, lalu lengkungan $T\ln T$. Tegangan PTAT bisa menghapus garis lurusnya, tetapi tidak lengkungannya. ¦ **What it means.** Read the terms one by one: a constant, then a falling straight line, then a $T\ln T$ curve. A PTAT voltage can cancel the straight line, but not the curve.
. **Batas berlakunya:** pada suhu yang rendah, celah pitanya sendiri tidak lagi berubah lurus dengan suhu. ¦ **Where it stops:** at low temperatures the band gap itself no longer changes linearly with temperature.
}
# Mengapa selalu sekitar 1.2 V ¦ Why it is always about 1.2 V
{! Kalau $V_{ref} = V_{BE} + K\,V_t$ dibuat datar di $T_0$, nilainya di sana **pasti** $V_{G0} + (\eta - x)V_{t0}$, apa pun ukuran transistor dan arusnya. Di sini $V_{t0}$ adalah $V_t$ pada $T_0$. ¦ If $V_{ref} = V_{BE} + K\,V_t$ is made flat at $T_0$, its value there **must** be $V_{G0} + (\eta - x)V_{t0}$, whatever the transistor size and current. Here $V_{t0}$ is $V_t$ at $T_0$.
. **Asumsi:** bentuk $V_{BE}(T)$ di atas, dan $K$ tidak berubah dengan suhu. ¦ **Assumption:** the shape of $V_{BE}(T)$ above, and a $K$ that does not change with temperature.
. **Langkah 1: kemiringannya.** Turunan $V_{ref}$ di $T_0$ adalah $-\frac{V_{G0} - V_{BE0}}{T_0} - (\eta-x)\frac{V_{t0}}{T_0} + K\frac{V_{t0}}{T_0}$. ¦ **Step 1: the slope.** The derivative of $V_{ref}$ at $T_0$ is $-\frac{V_{G0} - V_{BE0}}{T_0} - (\eta-x)\frac{V_{t0}}{T_0} + K\frac{V_{t0}}{T_0}$.
. **Langkah 2: samakan dengan nol.** $KV_{t0} = V_{G0} - V_{BE0} + (\eta-x)V_{t0}$. ¦ **Step 2: set it to zero.** $KV_{t0} = V_{G0} - V_{BE0} + (\eta-x)V_{t0}$.
. **Langkah 3: tambahkan $V_{BE0}$.** Nilai $V_{BE0}$, satu-satunya bagian yang bergantung pada ukuran dan arus, saling menghapus. $\blacksquare$ ¦ **Step 3: add $V_{BE0}$.** The value $V_{BE0}$, the only part that depends on size and current, cancels. $\blacksquare$
. **Artinya.** Pabrik cukup menyetel **tegangannya** ke nilai ini di satu suhu, dan kemiringannya otomatis menjadi nol. Mengukur setiap chip di dua suhu akan jauh lebih mahal. ¦ **What it means.** The factory only needs to trim the **voltage** to this value at one temperature, and the slope is then zero automatically. Measuring each chip at two temperatures would cost far more.
. **Batas berlakunya:** itu hanya berlaku kalau galatnya berasal dari sebaran $V_{BE}$. Tegangan offset op-amp punya perubahannya sendiri dengan suhu. ¦ **Where it stops:** this holds only if the error comes from the spread of $V_{BE}$. The offset voltage of an op-amp has its own change with temperature.
}
{= Diketahui $V_{BE0} = 0.65$ V, $x = 1$, $\eta = 3.8$, dan $T_0 = 300$ K. Berapa $V_{ref}$ dan $K$, dan berapa simpangannya di −40 °C dan 125 °C? ¦ Given are $V_{BE0} = 0.65$ V, $x = 1$, $\eta = 3.8$ and $T_0 = 300$ K. What are $V_{ref}$ and $K$, and what is the deviation at −40 °C and 125 °C?
. **Nilainya.** $V_{ref} = 1.205 + 2.8\cdot0.02585 = 1.277$ V, dan $K = \frac{1.277 - 0.65}{0.02585} = 24.3$. ¦ **The value.** $V_{ref} = 1.205 + 2.8\cdot0.02585 = 1.277$ V, and $K = \frac{1.277 - 0.65}{0.02585} = 24.3$.
. **Simpangannya.** Hanya lengkungannya yang tersisa: $\Delta V = 2.8\,V_{t0}\left(\frac{T}{T_0} - 1 - \frac{T}{T_0}\ln\frac{T}{T_0}\right)$. Nilainya −2.0 mV di 233 K dan −3.5 mV di 398 K. ¦ **The deviation.** Only the curvature remains: $\Delta V = 2.8\,V_{t0}\left(\frac{T}{T_0} - 1 - \frac{T}{T_0}\ln\frac{T}{T_0}\right)$. It is −2.0 mV at 233 K and −3.5 mV at 398 K.
. **Artinya.** Perubahan 3.5 mV dalam 165 K sama dengan sekitar 17 ppm/K, dengan ppm berarti sepersejuta. Itu sudah baik untuk rangkaian dengan beberapa transistor saja. ¦ **What it means.** A change of 3.5 mV over 165 K is about 17 ppm/K, where ppm means parts per million. That is already good for a circuit of only a few transistors.
}
& ss-lengkung $V_{ref}$ terhadap suhu, dalam mV dari nilainya di 300 K. Geser galat setelan $K$ dan perhatikan lengkungannya berubah menjadi garis miring. ¦ $V_{ref}$ against temperature, in mV from its value at 300 K. Slide the trim error of $K$ and watch the curve turn into a sloping line.
# Sel Brokaw ¦ The Brokaw cell
. Salah satu rangkaian acuan yang terkenal adalah sel Brokaw. Transistor Q1 dan Q2 punya basis yang sama. Sebuah op-amp mengatur basis itu supaya arus kolektor keduanya sama. Emitor Q2 $n$ kali lebih luas, dengan resistor $R_1$ di bawahnya. Kedua arus lalu mengalir bersama lewat $R_2$. ¦ One well-known reference circuit is the Brokaw cell. Transistors Q1 and Q2 share a base. An op-amp adjusts that base so that their collector currents are equal. Q2 has $n$ times the emitter area, with a resistor $R_1$ below it. Both currents then flow together through $R_2$.
@ skema/ssBrokaw $R_1$ menahan $\Delta V_{BE}$, dan $R_2$ mengalirkan arus dua kali lipat. Tegangan acuannya ada di basis kedua transistor. ¦ $R_1$ holds $\Delta V_{BE}$, and $R_2$ carries twice the current. The reference voltage is at the base of both transistors.
. Tegangan di $R_1$ adalah $V_t\ln n$, sehingga setiap transistor berarus $\frac{V_t\ln n}{R_1}$. Di $R_2$ mengalir dua kali arus itu. Tegangan basisnya karena itu: ¦ The voltage across $R_1$ is $V_t\ln n$, so each transistor carries $\frac{V_t\ln n}{R_1}$. Twice that current flows in $R_2$. The base voltage is therefore:
= V_{ref} = V_{BE1} + \frac{2R_2}{R_1}V_t\ln n
{= Rancang sel Brokaw dengan $n = 8$, arus 50 µA di setiap sisi, dan $K = 24.3$. Berapa $R_1$ dan $R_2$? ¦ Design a Brokaw cell with $n = 8$, a current of 50 µA on each side, and $K = 24.3$. What are $R_1$ and $R_2$?
. **Resistor pertama.** $R_1 = \frac{25.85\ \text{mV}\cdot2.079}{50\ \mu\text{A}} = 1.075$ kΩ. ¦ **The first resistor.** $R_1 = \frac{25.85\ \text{mV}\cdot2.079}{50\ \mu\text{A}} = 1.075$ kΩ.
. **Resistor kedua.** $K=\frac{2R_2}{R_1}\ln n$, sehingga $\frac{2R_2}{R_1} = \frac{24.3}{2.079} = 11.7$ dan $R_2 = 6.28$ kΩ. ¦ **The second resistor.** $K=\frac{2R_2}{R_1}\ln n$, so $\frac{2R_2}{R_1} = \frac{24.3}{2.079} = 11.7$ and $R_2 = 6.28$ kΩ.
. **Artinya.** Hanya **perbandingan** kedua resistor yang menentukan tegangannya. Di dalam chip, perbandingan bisa dibuat jauh lebih tepat daripada nilai mutlaknya. ¦ **What it means.** Only the **ratio** of the two resistors sets the voltage. On a chip a ratio can be made far more precisely than an absolute value.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula | Contoh ¦ Example |
| Nilai yang datar ¦ Flat value | $V_{G0}+(\eta-x)V_{t0}$ | 1.277 V |
| Pengali PTAT ¦ PTAT multiplier | $K=\frac{V_{ref}-V_{BE0}}{V_{t0}}$ | 24.3 |
| Sisa lengkungan ¦ Remaining curvature | $-(\eta-x)V_t\ln\frac T{T_0}$ dan garis lurusnya ¦ $-(\eta-x)V_t\ln\frac T{T_0}$ and its linear part | beberapa mV ¦ a few mV |
| Sel Brokaw ¦ Brokaw cell | $V_{BE1}+\frac{2R_2}{R_1}V_t\ln n$ | $\frac{2R_2}{R_1}=11.7$ |
# Tantangan ¦ Challenges
{ Tegangan offset $V_{os}$ op-amp ikut dijumlahkan ke $\Delta V_{BE}$. Berapa galat $V_{ref}$ untuk setiap milivolt offset, dengan $n = 8$ dan $K = 24.3$? Mengapa $n = 64$ tidak membuatnya delapan kali lebih baik? ¦ The offset voltage $V_{os}$ of the op-amp adds to $\Delta V_{BE}$. How large is the error of $V_{ref}$ for each millivolt of offset, with $n = 8$ and $K = 24.3$? Why does $n = 64$ not make it eight times better?
. **Langkah 1: pengalinya.** $\Delta V_{BE}=V_t\ln n$ dikalikan dengan $\frac{K}{\ln n} = 11.7$ untuk menjadi $KV_t$. Offsetnya dikalikan dengan angka yang sama, sehingga 1 mV menjadi 11.7 mV, hampir 1% dari $V_{ref}$. ¦ **Step 1: the multiplier.** $\Delta V_{BE}=V_t\ln n$ is multiplied by $\frac{K}{\ln n} = 11.7$ to give $KV_t$. The offset is multiplied by the same number, so 1 mV becomes 11.7 mV, nearly 1% of $V_{ref}$.
. **Langkah 2: $n=64$.** Pengalinya 5.8, hanya separuhnya, karena $\ln64=2\ln8$. ¦ **Step 2: $n=64$.** The multiplier is 5.8, only half, because $\ln64=2\ln8$.
}
{ **Acuan di bawah 1 V.** Chip modern bercatu 0.9 V, lebih rendah daripada 1.2 V. Kita bisa menjumlahkan arus sebagai ganti tegangan: $I = \frac{V_{BE}}{R_A} + \frac{V_t\ln n}{R_B}$ dialirkan ke $R_C$. Cari syarat supaya keluarannya datar, lalu rancang keluaran 0.6 V dengan $n = 8$ dan $R_B = 10$ kΩ. ¦ **A reference below 1 V.** Modern chips run from 0.9 V, less than 1.2 V. We can add currents instead of voltages: $I = \frac{V_{BE}}{R_A} + \frac{V_t\ln n}{R_B}$ flows into $R_C$. Find the condition for a flat output, then design an output of 0.6 V with $n = 8$ and $R_B = 10$ kΩ.
. **Langkah 1: keluarkan faktornya.** $V_o = \frac{R_C}{R_A}\left(V_{BE} + \frac{R_A}{R_B}V_t\ln n\right)$. Isi kurungnya acuan bandgap biasa, yang datar kalau $\frac{R_A}{R_B}\ln n=K$. ¦ **Step 1: take out the factor.** $V_o = \frac{R_C}{R_A}\left(V_{BE} + \frac{R_A}{R_B}V_t\ln n\right)$. The bracket is an ordinary bandgap reference, which is flat if $\frac{R_A}{R_B}\ln n=K$.
. **Langkah 2: nilainya.** $R_A = \frac{24.27}{2.079}R_B = 117$ kΩ, dan $R_C = \frac{0.6}{1.277}R_A = 54.8$ kΩ. $\blacksquare$ ¦ **Step 2: the values.** $R_A = \frac{24.27}{2.079}R_B = 117$ kΩ, and $R_C = \frac{0.6}{1.277}R_A = 54.8$ kΩ. $\blacksquare$
}
{ **Termometer.** Satu transistor dialiri arus $I$ dan $16I$ secara bergantian, dan selisih $\Delta V_{BE}$-nya diukur. Berapa mikrovolt per kelvin yang diperoleh? Berapa galat suhunya kalau perbandingan arusnya meleset 0.5%? Mengapa cara ini tidak memerlukan kalibrasi $I_s$? ¦ **A thermometer.** One transistor carries the currents $I$ and $16I$ in turn, and the difference $\Delta V_{BE}$ is measured. How many microvolts per kelvin does this give? What is the temperature error if the current ratio is off by 0.5%? Why does this method need no calibration of $I_s$?
. **Langkah 1: kepekaannya.** $\frac{d\Delta V_{BE}}{dT}=\frac kq\ln16 = 239$ µV/K. ¦ **Step 1: the sensitivity.** $\frac{d\Delta V_{BE}}{dT}=\frac kq\ln16 = 239$ µV/K.
. **Langkah 2: galatnya.** Perbandingan yang meleset 0.5% mengubah logaritmanya 0.005, sehingga $\frac{\Delta T}{T} = \frac{0.005}{\ln16} = 0.18\%$, yaitu 0.54 K pada 300 K. ¦ **Step 2: the error.** A ratio off by 0.5% changes the logarithm by 0.005, so $\frac{\Delta T}{T} = \frac{0.005}{\ln16} = 0.18\%$, which is 0.54 K at 300 K.
. **Langkah 3: $I_s$.** Kedua pengukuran memakai transistor yang sama, sehingga $I_s$-nya sama dan hilang saat dikurangkan. $\blacksquare$ ¦ **Step 3: $I_s$.** Both measurements use the same transistor, so $I_s$ is the same and drops out in the subtraction. $\blacksquare$
}
? Mengapa keluaran acuan bandgap mendekati celah pita silikon? ¦ Why is the output of a bandgap reference close to the band gap of silicon?
+ Kemiringan nol memaksa $V_{BE} + KV_t$ ke nilai $V_{BE}$ yang diperpanjang ke 0 K ¦ Zero slope forces $V_{BE} + KV_t$ to the value of $V_{BE}$ extended to 0 K
- Tegangan catunya 1.2 V ¦ Its supply voltage is 1.2 V
- Nilai resistornya kebetulan cocok ¦ The resistor values happen to fit
- Penguatan arus $\beta$ menentukannya ¦ The current gain $\beta$ determines it
^ Pada 0 K suku PTAT-nya nol, sehingga yang tersisa hanya $V_{G0}$. ¦ At 0 K the PTAT term is zero, so only $V_{G0}$ is left.
? Pengali $K$ dibuat terlalu besar. Bagaimana $V_{ref}$ berubah dengan suhu? ¦ The multiplier $K$ is made too large. How does $V_{ref}$ change with temperature?
+ $V_{ref}$ naik ¦ $V_{ref}$ rises
- $V_{ref}$ turun ¦ $V_{ref}$ falls
- $V_{ref}$ tetap datar ¦ $V_{ref}$ stays flat
- $V_{ref}$ berosilasi ¦ $V_{ref}$ oscillates
^ Bagian PTAT, yang naik dengan suhu, menjadi lebih besar daripada penurunan $V_{BE}$. ¦ The PTAT part, which rises with temperature, exceeds the fall of $V_{BE}$.
? Berapa $\Delta V_{BE}$ untuk $n = 8$ pada 300 K? ¦ What is $\Delta V_{BE}$ for $n = 8$ at 300 K?
+ 53.8 mV
- 25.85 mV
- 207 mV
- 6.7 mV
^ $\Delta V_{BE}=V_t\ln8=25.85\cdot2.079$ mV. ¦ $\Delta V_{BE}=V_t\ln8=25.85\cdot2.079$ mV.
? Setelah kemiringan di $T_0$ dibuat nol, seperti apa bentuk sisa perubahan $V_{ref}$ terhadap suhu? ¦ Once the slope at $T_0$ is made zero, what shape does the remaining change of $V_{ref}$ with temperature have?
+ Seperti bukit yang turun di kedua ujungnya ¦ Like a hill that falls at both ends
- Seperti garis lurus ¦ Like a straight line
- Seperti lembah yang naik di kedua ujungnya ¦ Like a valley that rises at both ends
- Seperti gelombang sinus ¦ Like a sine wave
^ Suku $-T\ln T$ berbentuk cekung ke bawah. ¦ The term $-T\ln T$ is concave downwards.
? Semua resistor di sebuah chip meleset +15% **bersama-sama**. Apa yang terjadi pada $V_{ref}$ sel Brokaw? ¦ All resistors on a chip are off by +15% **together**. What happens to the $V_{ref}$ of a Brokaw cell?
+ Hampir tidak berubah ¦ It hardly changes
- Naik 15% ¦ It rises by 15%
- Turun 15% ¦ It falls by 15%
- Naik 30% ¦ It rises by 30%
^ Perbandingan resistornya tetap. Hanya arusnya yang turun, sehingga $V_{BE}$ bergeser $V_t\ln1.15=3.6$ mV. ¦ The resistor ratio stays the same. Only the current falls, which shifts $V_{BE}$ by $V_t\ln1.15=3.6$ mV.
? Bagaimana kelengkungan dengan arus kolektor PTAT ($x = 1$) dibandingkan dengan arus tetap ($x = 0$)? ¦ How does the curvature with a PTAT collector current ($x = 1$) compare with that of a constant current ($x = 0$)?
+ Lebih kecil ¦ It is smaller
- Lebih besar ¦ It is larger
- Sama besar ¦ It is the same
- Nol ¦ It is zero
^ Kelengkungannya sebanding dengan $\eta - x$, yaitu 2.8 dibandingkan dengan 3.8. ¦ The curvature is proportional to $\eta - x$, which is 2.8 against 3.8.
`),

lesson('ss-muatan', 'ss-khusus', 'Muatan tersimpan dan pensaklaran ¦ Stored charge and switching', 'Bab ini menghitung berapa lama transistor bipolar yang jenuh tetap menghantar setelah basisnya dimatikan, dan bagaimana keluarga gerbang logika menghindari kelambatan itu. ¦ This chapter computes how long a saturated bipolar transistor keeps conducting after its base is switched off, and how families of logic gates avoid that delay.', String.raw`
. Di bab [saklar](#/electronics/lessons/an-saklar), transistor dipakai untuk menyalakan dan mematikan beban. Transistor bipolar punya satu sifat yang mengganggu di sana. Kalau ia sudah jenuh, ia tidak langsung mati ketika arus basisnya dihentikan. ¦ In the chapter on [switches](#/electronics/lessons/an-saklar) a transistor turned loads on and off. The bipolar transistor has one troublesome property there. Once it is saturated, it does not switch off at once when its base current stops.
. Model sinyal kecil tidak bisa menjelaskannya, karena transistornya berpindah dari satu keadaan ekstrem ke keadaan lain. Yang tetap berlaku adalah menghitung muatan. Fisikanya, yaitu bagaimana muatan tersimpan di basis, dibahas di bab [BJT](#/electronics/lessons/dv-bjt). ¦ Small-signal models cannot explain it, because the transistor moves from one extreme state to the other. What still holds is counting charge. The physics, how charge is stored in the base, is in the chapter on the [BJT](#/electronics/lessons/dv-bjt).
# Persamaan kendali muatan ¦ The charge control equation
: Muatan basis $Q$ ¦ Base charge $Q$ :: muatan total pembawa minoritas yang tersimpan di daerah basis. Muatan inilah yang membuat arus kolektor mengalir. ¦ the total charge of the minority carriers stored in the base region. It is this charge that makes the collector current flow.
: Umur pembawa $\tau$ ¦ Carrier lifetime $\tau$ :: waktu rata-rata sebelum sebuah pembawa minoritas hilang karena bertemu pembawa mayoritas (rekombinasi). ¦ the mean time before a minority carrier disappears by meeting a majority carrier (recombination).
: Waktu transit $\tau_F$ ¦ Transit time $\tau_F$ :: waktu rata-rata sebuah pembawa melintasi basis dari emitor ke kolektor. ¦ the mean time a carrier takes to cross the base from emitter to collector.
. Arus basis $i_B$ menambah muatan, dan rekombinasi mengurangi muatan sebesar $\frac Q\tau$ per detik. Di daerah aktif, arus kolektor $i_C$ adalah muatan itu dibagi waktu transitnya: ¦ The base current $i_B$ adds charge, and recombination removes $\frac Q\tau$ per second. In the active region the collector current $i_C$ is that charge divided by the transit time:
= \frac{dQ}{dt} = i_B - \frac{Q}{\tau}, \qquad i_C = \frac{Q}{\tau_F}, \qquad \beta = \frac{\tau}{\tau_F}
. Bayangkan sebuah ember yang bocor. Arus basis mengisi ember itu, dan arus kolektor hanya membaca tinggi airnya. Rangkaian luar membatasi arus kolektor di $I_{C,sat}$. Kalau airnya lebih tinggi daripada yang diperlukan untuk arus itu, transistornya jenuh, dan kelebihannya disebut **muatan jenuh**. ¦ Picture a leaking bucket. The base current fills it, and the collector current merely reads the water level. The outside circuit limits the collector current to $I_{C,sat}$. If the water is higher than that current needs, the transistor is saturated, and the excess is called the **saturation charge**.
: Waktu simpan $t_s$ ¦ Storage time $t_s$ :: waktu antara dimatikannya arus basis dan saat arus kolektor mulai turun. ¦ the time between switching off the base current and the moment the collector current begins to fall.
{! Transistor jenuh yang arus basisnya $I_{B1}$ tiba-tiba dibalik menjadi $-I_{B2}$ tetap menghantar penuh selama $t_s = \tau\ln\frac{I_{B1} + I_{B2}}{I_{C,sat}/\beta + I_{B2}}$. ¦ A saturated transistor whose base current $I_{B1}$ is suddenly reversed to $-I_{B2}$ keeps conducting fully for $t_s = \tau\ln\frac{I_{B1} + I_{B2}}{I_{C,sat}/\beta + I_{B2}}$.
. **Asumsi:** satu konstanta waktu $\tau$ berlaku saat aktif maupun jenuh, kapasitansi sambungannya diabaikan, dan transistornya sudah lama menyala. ¦ **Assumption:** one time constant $\tau$ holds both when active and when saturated, the junction capacitances are ignored, and the transistor has been on for a long time.
. **Langkah 1: muatan awalnya.** Dalam keadaan tunak $\frac{dQ}{dt}=0$, sehingga $Q = \tau I_{B1}$. ¦ **Step 1: the initial charge.** In the steady state $\frac{dQ}{dt}=0$, so $Q = \tau I_{B1}$.
. **Langkah 2: setelah dibalik.** Muatannya menuju $-\tau I_{B2}$ secara eksponensial: $Q = \tau\left[-I_{B2} + (I_{B1} + I_{B2})e^{-t/\tau}\right]$. ¦ **Step 2: after the reversal.** The charge heads exponentially for $-\tau I_{B2}$: $Q = \tau\left[-I_{B2} + (I_{B1} + I_{B2})e^{-t/\tau}\right]$.
. **Langkah 3: kapan jenuhnya selesai.** Itu terjadi saat $\frac{Q}{\tau_F} = I_{C,sat}$, yaitu $Q = \frac{\tau I_{C,sat}}{\beta}$. Selesaikan untuk $t$. $\blacksquare$ ¦ **Step 3: when saturation ends.** That is when $\frac{Q}{\tau_F} = I_{C,sat}$, which means $Q = \frac{\tau I_{C,sat}}{\beta}$. Solve for $t$. $\blacksquare$
. **Artinya.** Arus basis yang besar mempercepat menyala, tetapi menyimpan lebih banyak muatan yang nanti harus dibuang. ¦ **What it means.** A large base current speeds up turning on, but it stores more charge that must be removed later.
. **Batas berlakunya:** di transistor sungguhan, $\tau$ saat jenuh berbeda dari saat aktif. Sambungan basis-kolektornya lalu ikut memberi muatan ke daerah kolektor. ¦ **Where it stops:** in a real transistor $\tau$ in saturation differs from that in the active region. The base-collector junction then also injects charge into the collector region.
}
{= Sebuah transistor punya $\tau = 500$ ns, $\beta = 50$, $I_{C,sat} = 10$ mA, dan $I_{B1} = 1$ mA. Berapa waktu simpannya dengan $I_{B2} = 1$ mA, dan berapa kalau basisnya hanya dilepas? ¦ A transistor has $\tau = 500$ ns, $\beta = 50$, $I_{C,sat} = 10$ mA and $I_{B1} = 1$ mA. What is its storage time with $I_{B2} = 1$ mA, and what is it if the base is simply left open?
. **Dibalik.** $\frac{I_{C,sat}}\beta=0.2$ mA, sehingga $t_s=500\ln\frac{2}{1.2} = 255$ ns. ¦ **Reversed.** $\frac{I_{C,sat}}\beta=0.2$ mA, so $t_s=500\ln\frac{2}{1.2} = 255$ ns.
. **Dilepas.** $I_{B2}=0$, sehingga $t_s=500\ln\frac{1}{0.2} = 805$ ns. ¦ **Left open.** $I_{B2}=0$, so $t_s=500\ln\frac{1}{0.2} = 805$ ns.
. **Artinya.** Hampir satu mikrodetik lamanya transistor itu tetap menyala walaupun sudah diperintahkan mati. ¦ **What it means.** For almost a microsecond the transistor stays on although it has been told to turn off.
}
& ss-simpan Arus kolektor setelah basisnya dimatikan. Bagian datar di awal adalah waktu simpannya. Geser arus basis balik $I_{B2}$. ¦ Collector current after the base is switched off. The flat part at the start is the storage time. Slide the reverse base current $I_{B2}$.
# Kapasitor percepatan ¦ The speed-up capacitor
. Idealnya arus basis besar hanya pada saat perpindahan, dan kecil selebihnya. Sebuah kapasitor yang paralel dengan resistor basis $R_B$ melakukannya, karena kapasitor meneruskan perubahan tegangan yang cepat. ¦ Ideally the base current is large only during the transition and small otherwise. A capacitor in parallel with the base resistor $R_B$ does this, because a capacitor passes fast voltage changes.
{! Kapasitor $C$ yang paralel dengan resistor basis $R_B$ membuang muatan basis dalam sekejap kalau $C\,\Delta V = Q$, dengan $\Delta V$ lompatan tegangan masukannya. Dengan $C = \frac{\tau}{R_B}$, arus kolektor mengikuti masukannya **tanpa** ekor. ¦ A capacitor $C$ in parallel with the base resistor $R_B$ removes the base charge at once if $C\,\Delta V = Q$, with $\Delta V$ the jump of the input voltage. With $C = \frac{\tau}{R_B}$ the collector current follows the input with **no** tail.
. **Asumsi:** $V_{BE}$ tetap, dan sumber tegangannya tidak punya hambatan. ¦ **Assumption:** $V_{BE}$ is constant, and the voltage source has no resistance.
. **Langkah 1: arus basisnya.** Dengan $v$ tegangan di $R_B$, $i_B = \frac{v}{R_B} + C\dot v$, dan titik berarti turunan terhadap waktu. ¦ **Step 1: the base current.** With $v$ the voltage across $R_B$, $i_B = \frac{v}{R_B} + C\dot v$, where the dot means the time derivative.
. **Langkah 2: muatannya di domain $s$.** Persamaan kendali muatan memberi $Q = \frac{\tau}{1+s\tau}\cdot\frac{1 + sR_BC}{R_B}v$. ¦ **Step 2: the charge in the $s$ domain.** The charge control equation gives $Q = \frac{\tau}{1+s\tau}\cdot\frac{1 + sR_BC}{R_B}v$.
. **Langkah 3: kutub dan nolnya.** Keduanya saling menghapus kalau $R_BC = \tau$. Maka $Q=\frac\tau{R_B}v$ pada setiap saat. $\blacksquare$ ¦ **Step 3: the pole and the zero.** They cancel if $R_BC = \tau$. Then $Q=\frac\tau{R_B}v$ at every moment. $\blacksquare$
. **Artinya.** Kapasitor itu memberi muatan yang tepat diperlukan saat menyala, dan mengambilnya kembali saat mati. ¦ **What it means.** The capacitor supplies exactly the charge needed for turning on, and takes it back when turning off.
. **Batas berlakunya:** lonjakan arusnya dibatasi oleh hambatan sumber dan hambatan basis. Kapasitor yang terlalu besar menarik muatan terlalu banyak dan menimbulkan ekornya sendiri. ¦ **Where it stops:** the surge of current is limited by the source and base resistances. Too large a capacitor moves too much charge and creates a tail of its own.
}
# Dari TTL ke ECL ¦ From TTL to ECL
. Sebelum CMOS, gerbang logika dibuat dari transistor bipolar. Keluarga-keluarganya berbeda terutama dalam cara mengatasi waktu simpan. ¦ Before CMOS, logic gates were made of bipolar transistors. The families differ mainly in how they deal with the storage time.
| Keluarga ¦ Family | Caranya ¦ Its method | Tundaan ¦ Delay |
| TTL (logika transistor-transistor) ¦ TTL (transistor-transistor logic) | transistor masukan menarik keluar muatan basis ¦ the input transistor pulls out the base charge | ≈ 10 ns |
| Schottky TTL | dioda 0.3 V dari basis ke kolektor mencegah keadaan jenuh ¦ a 0.3 V diode from base to collector prevents saturation | ≈ 3 ns |
| ECL (logika berkopel emitor) ¦ ECL (emitter-coupled logic) | pasangan diferensial memindahkan arus yang tetap ¦ a differential pair steers a constant current | < 1 ns |
{= **Dioda penjepit.** Basis sebuah transistor berada di 0.75 V, dan sebuah dioda Schottky dengan tegangan 0.35 V terpasang dari basis ke kolektor. Berapa $V_{CE}$-nya, dan ke mana arus basis yang berlebih mengalir? ¦ **The clamp diode.** The base of a transistor is at 0.75 V, and a Schottky diode with a voltage of 0.35 V runs from base to collector. What is $V_{CE}$, and where does the excess base current flow?
. **Tegangannya.** $V_{CE} = 0.75-0.35=0.40$ V, lebih tinggi daripada $V_{CE,sat} \approx 0.2$ V. ¦ **The voltage.** $V_{CE} = 0.75-0.35=0.40$ V, higher than $V_{CE,sat} \approx 0.2$ V.
. **Akibatnya.** Sambungan basis-kolektornya hanya mendapat 0.35 V maju, sehingga hampir tidak memberi muatan. Arus yang berlebih mengalir lewat dioda langsung ke kolektor, dan tidak menjadi muatan jenuh. ¦ **The consequence.** The base-collector junction gets only 0.35 V of forward voltage, so it hardly injects any charge. The excess current flows through the diode straight to the collector, and does not become saturation charge.
}
{= **ECL.** Sebuah pasangan diferensial punya arus ekor 4 mA dan beban 220 Ω di setiap sisi. Berapa ayunan keluarannya, dan berapa arus yang tersisa di sisi yang mati kalau kedua masukannya berbeda 0.4 V? ¦ **ECL.** A differential pair has a tail current of 4 mA and a load of 220 Ω on each side. What is its output swing, and how much current is left on the off side when the inputs differ by 0.4 V?
. **Ayunannya.** $4\ \text{mA}\cdot220\ \Omega=0.88$ V. ¦ **The swing.** $4\ \text{mA}\cdot220\ \Omega=0.88$ V.
. **Arus sisanya.** $\frac{4\ \text{mA}}{1 + e^{400/25.85}} = 0.76$ nA. ¦ **The remaining current.** $\frac{4\ \text{mA}}{1 + e^{400/25.85}} = 0.76$ nA.
. **Artinya.** Ayunannya kecil dan tidak ada transistor yang jenuh, sehingga ECL sangat cepat. Tetapi arus 4 mA itu mengalir terus-menerus. Karena itulah [CMOS](#/electronics/lessons/el-gerbang), yang hampir tidak berarus saat diam, akhirnya menggantikannya. ¦ **What it means.** The swing is small and no transistor saturates, so ECL is very fast. But those 4 mA flow all the time. This is why [CMOS](#/electronics/lessons/el-gerbang), which carries almost no current at rest, eventually replaced it.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Kendali muatan ¦ Charge control | $\frac{dQ}{dt}=i_B-\frac Q\tau$ |
| Waktu simpan ¦ Storage time | $\tau\ln\frac{I_{B1} + I_{B2}}{I_{C,sat}/\beta + I_{B2}}$ |
| Kapasitor percepatan ¦ Speed-up capacitor | $C=\frac\tau{R_B}$ |
| Cara menghindari kejenuhan ¦ Avoiding saturation | dioda Schottky, atau pasangan diferensial ¦ a Schottky diode, or a differential pair |
# Tantangan ¦ Challenges
{ **Menyala.** Faktor penggerak berlebih didefinisikan sebagai $m = \frac{\beta I_{B1}}{I_{C,sat}}$. Buktikan bahwa waktu dari mati sampai jenuh adalah $t_r = \tau\ln\frac{1}{1 - 1/m}$. Lalu buktikan bahwa untuk $m$ yang besar $t_r \approx \frac\tau m$, sedangkan waktu simpan dengan basis yang dilepas $t_s = \tau\ln m$. Apa komprominya? ¦ **Turning on.** The overdrive factor is defined as $m = \frac{\beta I_{B1}}{I_{C,sat}}$. Prove that the time from off to saturation is $t_r = \tau\ln\frac{1}{1 - 1/m}$. Then prove that for large $m$, $t_r \approx \frac\tau m$, while the storage time with an open base is $t_s = \tau\ln m$. What is the compromise?
. **Langkah 1: mengisi muatannya.** $Q = \tau I_{B1}(1 - e^{-t/\tau})$, dan keadaan jenuh tercapai pada $Q=\frac{\tau I_{C,sat}}{\beta}$, sehingga $1-e^{-t_r/\tau}=\frac1m$. ¦ **Step 1: filling the charge.** $Q = \tau I_{B1}(1 - e^{-t/\tau})$, and saturation is reached at $Q=\frac{\tau I_{C,sat}}{\beta}$, so $1-e^{-t_r/\tau}=\frac1m$.
. **Langkah 2: $m$ yang besar.** $-\ln(1-\frac1m) \approx \frac1m$. Rumus waktu simpan dengan $I_{B2} = 0$ memberi $\tau\ln\frac{\beta I_{B1}}{I_{C,sat}}=\tau\ln m$. $\blacksquare$ ¦ **Step 2: large $m$.** $-\ln(1-\frac1m) \approx \frac1m$. The storage-time formula with $I_{B2} = 0$ gives $\tau\ln\frac{\beta I_{B1}}{I_{C,sat}}=\tau\ln m$. $\blacksquare$
. **Komprominya.** Penggerak yang lebih kuat membuat transistor menyala lebih cepat tetapi mati lebih lambat. Kapasitor percepatan memberi keuntungan keduanya, karena penggeraknya kuat hanya saat berpindah. ¦ **The compromise.** A stronger drive makes the transistor turn on faster but off more slowly. The speed-up capacitor gives the advantage of both, because the drive is strong only during the change.
}
{ **Waktu turun.** Buktikan bahwa setelah keadaan jenuh berakhir, arus kolektor turun ke nol dalam waktu $t_f = \tau\ln\left(1 + \frac{I_{C,sat}}{\beta I_{B2}}\right)$. Hitung untuk contoh di atas. Lalu tunjukkan bahwa seluruh proses mematikan memerlukan $\tau\ln\left(1 + \frac{I_{B1}}{I_{B2}}\right)$. ¦ **The fall time.** Prove that after saturation ends, the collector current falls to zero within $t_f = \tau\ln\left(1 + \frac{I_{C,sat}}{\beta I_{B2}}\right)$. Evaluate it for the example above. Then show that the whole turn-off takes $\tau\ln\left(1 + \frac{I_{B1}}{I_{B2}}\right)$.
. **Langkah 1: turunnya.** Muatannya mulai dari $\tau\frac{I_{C,sat}}{\beta}$ dan menuju $-\tau I_{B2}$. Ia mencapai nol setelah $\tau\ln\frac{I_{C,sat}/\beta + I_{B2}}{I_{B2}}$. $\blacksquare$ ¦ **Step 1: the fall.** The charge starts at $\tau\frac{I_{C,sat}}{\beta}$ and heads for $-\tau I_{B2}$. It reaches zero after $\tau\ln\frac{I_{C,sat}/\beta + I_{B2}}{I_{B2}}$. $\blacksquare$
. **Langkah 2: angkanya.** $500\ln1.2 = 91$ ns. ¦ **Step 2: the number.** $500\ln1.2 = 91$ ns.
. **Langkah 3: totalnya.** Saat $t_s$ dan $t_f$ dijumlahkan, faktor $\frac{I_{C,sat}}\beta+I_{B2}$ saling menghapus. Hasilnya $500\ln2 = 347$ ns, tanpa bergantung pada $I_{C,sat}$. ¦ **Step 3: the total.** When $t_s$ and $t_f$ are added, the factor $\frac{I_{C,sat}}\beta+I_{B2}$ cancels. The result is $500\ln2 = 347$ ns, independent of $I_{C,sat}$.
}
{ **Daya yang terbuang.** Sebuah saklar memutus arus 10 A dari 400 V. Selama $t_f = 100$ ns arusnya turun lurus ke nol, sementara tegangannya sudah penuh. Buktikan bahwa energi setiap pemutusan $\frac12VIt_f$, dan hitung dayanya di 50 kHz. Mengapa waktu simpan sendiri hampir tidak menghasilkan panas? ¦ **Lost power.** A switch interrupts a current of 10 A from 400 V. During $t_f = 100$ ns the current falls linearly to zero, while the voltage is already full. Prove that the energy of each turn-off is $\frac12VIt_f$, and compute the power at 50 kHz. Why does the storage time itself produce hardly any heat?
. **Langkah 1: energinya.** $\int_0^{t_f}VI\left(1 - \frac{t}{t_f}\right)dt = \frac12VIt_f = 0.2$ mJ. $\blacksquare$ ¦ **Step 1: the energy.** $\int_0^{t_f}VI\left(1 - \frac{t}{t_f}\right)dt = \frac12VIt_f = 0.2$ mJ. $\blacksquare$
. **Langkah 2: dayanya.** $0.2\ \text{mJ}\cdot50\,000\ \text{/s}=10$ W. ¦ **Step 2: the power.** $0.2\ \text{mJ}\cdot50\,000\ \text{/s}=10$ W.
. **Waktu simpannya.** Selama $t_s$ tegangan transistornya masih rendah, sehingga dayanya kecil. Tetapi $t_s$ berubah dengan suhu dan arus. Kalau tidak diperhitungkan, dua saklar yang bergantian bisa menyala bersamaan dan menghubung singkat catunya. ¦ **The storage time.** During $t_s$ the transistor's voltage is still low, so the power is small. But $t_s$ varies with temperature and current. If that is not allowed for, two alternating switches can be on together and short the supply.
}
? Arus basis $I_{B1}$ sebuah transistor jenuh digandakan, lalu basisnya dilepas. Apa yang terjadi pada waktu simpannya? ¦ The base current $I_{B1}$ of a saturated transistor is doubled, and then the base is left open. What happens to its storage time?
+ Bertambah sebesar $\tau\ln2$ ¦ It grows by $\tau\ln2$
- Menjadi dua kali ¦ It doubles
- Tetap ¦ It is unchanged
- Menjadi setengah ¦ It halves
^ Dengan basis yang dilepas $t_s=\tau\ln\frac{\beta I_{B1}}{I_{C,sat}}$. ¦ With an open base, $t_s=\tau\ln\frac{\beta I_{B1}}{I_{C,sat}}$.
? Apa arti $Q = \tau I_B$ dalam keadaan tunak? ¦ What does $Q = \tau I_B$ in the steady state mean?
+ Arus basis tepat menggantikan muatan yang hilang karena rekombinasi ¦ The base current exactly replaces the charge lost by recombination
- Muatannya terus bertambah ¦ The charge keeps growing
- Arus kolektornya nol ¦ The collector current is zero
- Penguatan arusnya $\beta = 1$ ¦ The current gain is $\beta = 1$
^ Keadaan tunak berarti $\frac{dQ}{dt} = 0$. ¦ The steady state means $\frac{dQ}{dt} = 0$.
? Mengapa MOSFET daya tidak punya waktu simpan seperti ini? ¦ Why does a power MOSFET have no such storage time?
+ Karena MOSFET tidak menyimpan pembawa minoritas ¦ Because it does not store minority carriers
- Karena gerbangnya tebal ¦ Because its gate is thick
- Karena tegangan kerjanya rendah ¦ Because its operating voltage is low
- Karena $\beta$-nya besar ¦ Because its $\beta$ is large
^ Yang harus dipindahkan hanya muatan di kapasitansi gerbangnya. ¦ Only the charge on its gate capacitance has to be moved.
? Sebuah transistor punya $\tau = 100$ ns dan $R_B = 10$ kΩ. Berapa kapasitor percepatan yang tepat? ¦ A transistor has $\tau = 100$ ns and $R_B = 10$ kΩ. Which speed-up capacitor is right?
+ 10 pF
- 100 pF
- 1 nF
- 1 pF
^ $C=\frac{\tau}{R_B}=\frac{10^{-7}}{10^4}$ F. ¦ $C=\frac{\tau}{R_B}=\frac{10^{-7}}{10^4}$ F.
? Bagaimana dioda Schottky mencegah transistor menjadi jenuh? ¦ How does a Schottky diode prevent a transistor from saturating?
+ Dengan menahan tegangan maju sambungan basis-kolektor di bawah 0.5 V ¦ By holding the forward voltage of the base-collector junction below 0.5 V
- Dengan menambah $\beta$ ¦ By raising $\beta$
- Dengan menurunkan tegangan catu ¦ By lowering the supply voltage
- Dengan menyimpan muatannya sendiri ¦ By storing the charge itself
^ Dioda Schottky sendiri juga tidak menyimpan pembawa minoritas. ¦ The Schottky diode itself stores no minority carriers either.
? Mengapa ECL cepat? ¦ Why is ECL fast?
+ Transistornya tidak pernah jenuh, dan ayunannya kecil ¦ Its transistors never saturate, and its swing is small
- Tegangan catunya tinggi ¦ Its supply voltage is high
- Dayanya rendah ¦ Its power is low
- Rangkaiannya memakai MOSFET ¦ It uses MOSFETs
^ Harganya adalah arus yang mengalir terus-menerus. ¦ The price is a current that flows all the time.
`),

lesson('ss-derau', 'ss-khusus', 'Merancang untuk derau dan distorsi ¦ Designing for noise and distortion', 'Bab ini mencari arus kolektor dengan derau terkecil untuk sebuah sumber sinyal, menghitung distorsi pasangan diferensial, dan menggabungkan keduanya menjadi rentang dinamis. ¦ This chapter finds the collector current with the least noise for a given signal source, computes the distortion of a differential pair, and combines the two into the dynamic range.', String.raw`
. Sinyal terkecil yang bisa dikuatkan ditentukan oleh derau. Sinyal terbesar ditentukan oleh distorsi, yaitu perubahan bentuk sinyal karena penguatnya tidak linear. Perancang harus memperhatikan keduanya, dan arus kerja transistor memengaruhi kedua batas itu. ¦ The smallest signal that can be amplified is set by noise. The largest is set by distortion, the change of the signal's shape because the amplifier is not linear. A designer must watch both, and the operating current of the transistor affects both limits.
: Rentang dinamis ¦ Dynamic range :: perbandingan antara sinyal terbesar dan sinyal terkecil yang masih bisa diolah dengan mutu yang ditentukan, biasanya dalam desibel. ¦ the ratio of the largest to the smallest signal that can still be handled at a given quality, usually in decibels.
# Arus dengan derau terkecil ¦ The current with the least noise
. Bab [derau](#/circuits/lessons/derau) menyatakan derau sebuah penguat dengan dua sumber di masukannya: derau tegangan $e_n$ (dalam V/√Hz) yang terpasang seri, dan derau arus $i_n$ (dalam A/√Hz) yang mengalir lewat hambatan sumber $R_s$. ¦ The chapter on [noise](#/circuits/lessons/derau) described the noise of an amplifier by two sources at its input: a voltage noise $e_n$ (in V/√Hz) in series, and a current noise $i_n$ (in A/√Hz) that flows through the source resistance $R_s$.
: Angka derau $F$ ¦ Noise figure $F$ :: derau total di masukan dibagi derau dari hambatan sumbernya sendiri, sebagai perbandingan daya. $F=1$, atau 0 dB, berarti penguatnya tidak menambah derau. ¦ the total input noise divided by the noise of the source resistance alone, as a power ratio. $F=1$, or 0 dB, means that the amplifier adds no noise.
{! Penguat dengan derau $e_n$ dan $i_n$ yang tidak saling berhubungan punya angka derau terkecil pada $R_s = \frac{e_n}{i_n}$, yaitu $F_{min} = 1 + \frac{e_ni_n}{2kT}$. ¦ An amplifier with unrelated noise sources $e_n$ and $i_n$ has its lowest noise figure at $R_s = \frac{e_n}{i_n}$, namely $F_{min} = 1 + \frac{e_ni_n}{2kT}$.
. **Asumsi:** sumbernya resistif, dan $R_s$ diubah tanpa rugi, misalnya dengan transformator ideal. ¦ **Assumption:** the source is resistive, and $R_s$ is changed without loss, for example with an ideal transformer.
. **Langkah 1: tulis $F$.** Derau sumbernya punya rapat $4kTR_s$, sehingga $F = 1 + \frac{e_n^2 + i_n^2R_s^2}{4kTR_s}$. ¦ **Step 1: write $F$.** The noise of the source has the density $4kTR_s$, so $F = 1 + \frac{e_n^2 + i_n^2R_s^2}{4kTR_s}$.
. **Langkah 2: cari yang terkecil.** Rata-rata aritmetik selalu paling sedikit sama dengan rata-rata geometrik, sehingga $\frac{e_n^2}{R_s} + i_n^2R_s \ge 2e_ni_n$. Kesamaan terjadi kalau kedua sukunya sama, yaitu $R_s=\frac{e_n}{i_n}$. $\blacksquare$ ¦ **Step 2: find the smallest.** An arithmetic mean is always at least the geometric mean, so $\frac{e_n^2}{R_s} + i_n^2R_s \ge 2e_ni_n$. Equality holds when the two terms are equal, which is $R_s=\frac{e_n}{i_n}$. $\blacksquare$
. **Artinya.** Untuk sumber dengan hambatan yang kecil, $e_n$ yang harus kecil. Untuk sumber dengan hambatan besar, $i_n$ yang harus kecil. ¦ **What it means.** For a source with a small resistance, $e_n$ must be small. For a source with a large resistance, $i_n$ must be small.
. **Batas berlakunya:** jangan menambah **resistor** supaya $R_s$ "cocok". Itu selalu memperburuk sinyalnya. $F$ hanya mengecil karena derau resistor itu ikut dihitung sebagai derau sumber. ¦ **Where it stops:** never add a **resistor** to make $R_s$ "match". That always makes the signal worse. $F$ only gets smaller because the noise of that resistor is then counted as noise of the source.
}
. Untuk transistor bipolar, $e_n$ dan $i_n$ bergantung pada arus kolektornya. Jadi, daripada mengubah sumbernya, kita bisa memilih arusnya. ¦ For a bipolar transistor, $e_n$ and $i_n$ depend on the collector current. So rather than change the source, we can choose the current.
{! Untuk BJT, arus dengan derau terkecil adalah $I_C = \frac{V_t\sqrt\beta}{R_s}$, dan di sana $F = 1 + \frac{1}{\sqrt\beta}$, apa pun $R_s$. ¦ For a BJT, the current with the least noise is $I_C = \frac{V_t\sqrt\beta}{R_s}$, and there $F = 1 + \frac{1}{\sqrt\beta}$, whatever $R_s$.
. **Asumsi:** hambatan basis $r_b$ dan derau $\frac1f$ diabaikan. Hubungan kecil antara $e_n$ dan $i_n$, yang memberi suku $\frac1\beta$ di $F$, juga diabaikan. ¦ **Assumption:** the base resistance $r_b$ and the $\frac1f$ noise are ignored. The small relation between $e_n$ and $i_n$, which gives a term $\frac1\beta$ in $F$, is ignored too.
. **Langkah 1: kedua deraunya.** Keduanya berasal dari derau tembak. Derau arus kolektor $2qI_C$ dibagi $g_m^2$ memberi $e_n^2 = \frac{2qI_C}{g_m^2} = \frac{2kTV_t}{I_C}$. Derau arus basisnya $i_n^2 = \frac{2qI_C}{\beta}$. ¦ **Step 1: the two noises.** Both come from shot noise. The collector current noise $2qI_C$ divided by $g_m^2$ gives $e_n^2 = \frac{2qI_C}{g_m^2} = \frac{2kTV_t}{I_C}$. The noise of the base current is $i_n^2 = \frac{2qI_C}{\beta}$.
. **Langkah 2: hasil kali dan hasil baginya.** $e_ni_n = \frac{2kT}{\sqrt\beta}$, dan arusnya saling menghapus. $\frac{e_n}{i_n} = \frac{V_t\sqrt\beta}{I_C}$, yang harus sama dengan $R_s$. $\blacksquare$ ¦ **Step 2: their product and quotient.** $e_ni_n = \frac{2kT}{\sqrt\beta}$, and the current cancels. $\frac{e_n}{i_n} = \frac{V_t\sqrt\beta}{I_C}$, which must equal $R_s$. $\blacksquare$
. **Artinya.** Sumber berhambatan kecil memerlukan arus yang besar, dan sebaliknya. Kalau arusnya tepat, BJT menambah derau yang sangat sedikit. ¦ **What it means.** A source with a small resistance needs a large current, and the other way round. With the right current, a BJT adds very little noise.
. **Batas berlakunya:** untuk sumber beberapa ohm saja, derau termal $r_b$ yang menentukan. Karena itu penguat untuk pemutar piringan hitam memasang banyak transistor paralel. ¦ **Where it stops:** for sources of only a few ohms, the thermal noise of $r_b$ decides. This is why amplifiers for record players put many transistors in parallel.
}
{= Sebuah transistor dengan $\beta = 200$ menguatkan sinyal dari sumber 1 kΩ. Berapa arus terbaik dan angka deraunya, dan berapa angka deraunya kalau arusnya 4 mA? ¦ A transistor with $\beta = 200$ amplifies the signal of a 1 kΩ source. What are the best current and its noise figure, and what is the noise figure at 4 mA?
. **Yang terbaik.** $I_C = \frac{25.85\ \text{mV}\cdot14.1}{1\ \text{k}\Omega} = 366$ µA, dan $F = 1.071$, yaitu **0.30 dB**. ¦ **The best.** $I_C = \frac{25.85\ \text{mV}\cdot14.1}{1\ \text{k}\Omega} = 366$ µA, and $F = 1.071$, which is **0.30 dB**.
. **Pada 4 mA.** Arusnya 10.9 kali terlalu besar. Suku $e_n^2$ mengecil dan suku $i_n^2$ membesar sebanyak itu: $F = 1 + \frac{0.0707}{2}\left(10.9 + \frac{1}{10.9}\right) = 1.39$, yaitu 1.4 dB. ¦ **At 4 mA.** The current is 10.9 times too large. The $e_n^2$ term shrinks and the $i_n^2$ term grows by that factor: $F = 1 + \frac{0.0707}{2}\left(10.9 + \frac{1}{10.9}\right) = 1.39$, which is 1.4 dB.
. **Artinya.** Minimumnya landai. Arus yang meleset dua kali hanya memberi 0.37 dB. ¦ **What it means.** The minimum is shallow. A current off by a factor of two gives only 0.37 dB.
}
& ss-nf Angka derau sebuah BJT terhadap arus kolektornya, untuk tiga hambatan sumber. Geser $\beta$. ¦ The noise figure of a BJT against its collector current, for three source resistances. Slide $\beta$.
# Distorsi pasangan diferensial ¦ The distortion of a differential pair
. Pasangan diferensial BJT mengubah tegangan masukan $v$ menjadi selisih arus yang sebanding dengan $\tanh\frac v{2V_t}$. Untuk $v$ yang kecil fungsi ini hampir lurus, tetapi tidak sepenuhnya. Sinus yang masuk karena itu keluar dengan tambahan frekuensi yang lain. ¦ A BJT differential pair turns its input voltage $v$ into a current difference proportional to $\tanh\frac v{2V_t}$. For small $v$ this function is almost straight, but not entirely. A sine that goes in therefore comes out with other frequencies added.
: Distorsi harmonik ketiga $HD_3$ ¦ Third harmonic distortion $HD_3$ :: amplitudo komponen berfrekuensi tiga kali dibagi amplitudo sinyal pokoknya. ¦ the amplitude of the component at three times the frequency divided by the amplitude of the fundamental.
: Intermodulasi orde tiga $IM_3$ ¦ Third-order intermodulation $IM_3$ :: untuk dua sinus berfrekuensi $f_1$ dan $f_2$, amplitudo komponen di $2f_1-f_2$ dan $2f_2-f_1$ dibagi amplitudo sinyalnya. ¦ for two sines at frequencies $f_1$ and $f_2$, the amplitude of the components at $2f_1-f_2$ and $2f_2-f_1$ divided by the signal amplitude.
: Titik potong orde tiga $A_{IP3}$ ¦ Third-order intercept $A_{IP3}$ :: amplitudo masukan tempat $IM_3$, diteruskan dengan rumus sinyal kecilnya, akan mencapai 1. ¦ the input amplitude at which $IM_3$, continued with its small-signal formula, would reach 1.
{! Pasangan diferensial BJT dengan masukan $A\cos\omega t$ punya $HD_3 = \frac{A^2}{48V_t^2}$, dan titik potong orde tiganya $A_{IP3} = 4V_t = 103$ mV. ¦ A BJT differential pair with input $A\cos\omega t$ has $HD_3 = \frac{A^2}{48V_t^2}$, and its third-order intercept is $A_{IP3} = 4V_t = 103$ mV.
. **Asumsi:** pasangannya seimbang, dan $A \ll 2V_t$. ¦ **Assumption:** the pair is balanced, and $A \ll 2V_t$.
. **Langkah 1: deretnya.** $\tanh x = x - \frac{x^3}{3} + \dots$ dengan $x = \frac{v}{2V_t}$. ¦ **Step 1: the series.** $\tanh x = x - \frac{x^3}{3} + \dots$ with $x = \frac{v}{2V_t}$.
. **Langkah 2: satu sinus.** $\cos^3\omega t = \frac{3\cos\omega t + \cos3\omega t}{4}$. Bagian di $3\omega$ dibagi bagian di $\omega$ memberi $HD_3 = \frac13\cdot\frac14\cdot\frac{A^2}{4V_t^2}$. ¦ **Step 2: one sine.** $\cos^3\omega t = \frac{3\cos\omega t + \cos3\omega t}{4}$. The part at $3\omega$ divided by the part at $\omega$ gives $HD_3 = \frac13\cdot\frac14\cdot\frac{A^2}{4V_t^2}$.
. **Langkah 3: dua sinus beramplitudo $A$.** $(\cos a + \cos b)^3$ memuat $\frac34\cos(2a - b)$, tiga kali lebih besar daripada $\frac14$ tadi. Jadi $IM_3 = 3HD_3=\frac{A^2}{16V_t^2}$, yang mencapai 1 di $A=4V_t$. $\blacksquare$ ¦ **Step 3: two sines of amplitude $A$.** $(\cos a + \cos b)^3$ contains $\frac34\cos(2a - b)$, three times larger than the $\frac14$ above. So $IM_3 = 3HD_3=\frac{A^2}{16V_t^2}$, which reaches 1 at $A=4V_t$. $\blacksquare$
. **Artinya.** Harmonik ketiga berada jauh dari sinyal dan bisa disaring. Komponen di $2f_1-f_2$ jatuh **tepat di sebelah** sinyalnya, sehingga tidak ada filter yang bisa membuangnya. Karena itu radio dinilai dengan $IM_3$. ¦ **What it means.** The third harmonic lies far from the signal and can be filtered out. The component at $2f_1-f_2$ falls **right beside** the signal, so no filter can remove it. This is why radios are judged by $IM_3$.
. **Batas berlakunya:** deret itu tidak lagi tepat jauh sebelum $4V_t$. Titik potong adalah hasil perpanjangan garis, bukan titik kerja yang sebenarnya. ¦ **Where it stops:** the series stops being accurate long before $4V_t$. The intercept is the result of extending a line, not a real operating point.
}
{= Pada amplitudo berapa $HD_3$ sebuah pasangan BJT mencapai 1%, dan berapa $HD_3$ pada 10 mV? ¦ At which amplitude does the $HD_3$ of a BJT pair reach 1%, and what is $HD_3$ at 10 mV?
. **Untuk 1%.** $A = V_t\sqrt{48\cdot0.01} = 17.9$ mV. ¦ **For 1%.** $A = V_t\sqrt{48\cdot0.01} = 17.9$ mV.
. **Pada 10 mV.** $HD_3=0.31\%$. ¦ **At 10 mV.** $HD_3=0.31\%$.
. **Artinya.** Pasangan BJT hanya cukup linear untuk beberapa milivolt. Di dalam op-amp hal itu tidak masalah, karena umpan balik membuat tegangan masukan diferensialnya jauh lebih kecil lagi. ¦ **What it means.** A BJT pair is linear enough for only a few millivolts. Inside an op-amp this is no problem, because feedback keeps the differential input voltage far smaller still.
}
& ss-im3 Sinyal dan $IM_3$ terhadap amplitudo masukan, relatif terhadap 1 V. Geser derau setara masukannya. Rentang dinamis adalah jarak dari lantai derau sampai $IM_3$ muncul. ¦ Signal and $IM_3$ against input amplitude, relative to 1 V. Slide the equivalent input noise. The dynamic range is the distance from the noise floor to where $IM_3$ appears.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Sumber yang cocok ¦ Matching source | $R_s=\frac{e_n}{i_n}$ |
| Arus BJT terbaik ¦ Best BJT current | $I_C=\frac{V_t\sqrt\beta}{R_s}$ |
| Angka derau di sana ¦ Noise figure there | $1+\frac1{\sqrt\beta}$ |
| Distorsi pasangan BJT ¦ Distortion of a BJT pair | $HD_3=\frac{A^2}{48V_t^2}$, $IM_3=\frac{A^2}{16V_t^2}$ |
| Titik potong orde tiga ¦ Third-order intercept | $4V_t=103$ mV |
# Tantangan ¦ Challenges
{ **Rentang bebas gangguan.** Rentang ini dihitung dari lantai derau $P_n$ sampai sinyal yang $IM_3$-nya tepat setinggi lantai itu. Buktikan bahwa dalam dB besarnya $\frac23(P_{IP3} - P_n)$, dan hitung untuk $A_{IP3} = 103$ mV dan derau 10 µV. ¦ **The spurious-free range.** This range runs from the noise floor $P_n$ to the signal whose $IM_3$ is exactly as high as that floor. Prove that in dB it equals $\frac23(P_{IP3} - P_n)$, and evaluate it for $A_{IP3} = 103$ mV and a noise of 10 µV.
. **Langkah 1: garis intermodulasinya.** Amplitudo komponen orde tiga sebanding dengan $A^3$, sehingga naik 3 dB untuk setiap 1 dB sinyal. Kedua garis berpotongan di $P_{IP3}$, jadi tingginya $3P - 2P_{IP3}$. ¦ **Step 1: the intermodulation line.** The amplitude of the third-order components is proportional to $A^3$, so it rises 3 dB for every 1 dB of signal. The two lines cross at $P_{IP3}$, so its level is $3P - 2P_{IP3}$.
. **Langkah 2: samakan dengan lantai deraunya.** $3P-2P_{IP3}=P_n$ memberi $P = \frac{P_n + 2P_{IP3}}{3}$, sehingga $P - P_n = \frac23(P_{IP3} - P_n)$. $\blacksquare$ ¦ **Step 2: set it equal to the noise floor.** $3P-2P_{IP3}=P_n$ gives $P = \frac{P_n + 2P_{IP3}}{3}$, so $P - P_n = \frac23(P_{IP3} - P_n)$. $\blacksquare$
. **Langkah 3: angkanya.** $20\log\frac{103\ \text{mV}}{10\ \mu\text V}=80.3$ dB, dan $\frac23\cdot80.3 = 53.5$ dB. ¦ **Step 3: the number.** $20\log\frac{103\ \text{mV}}{10\ \mu\text V}=80.3$ dB, and $\frac23\cdot80.3 = 53.5$ dB.
}
{ **Resistor emitor.** Pasang $R_E$ di setiap emitor, dan sebut $T = g_mR_E$. Buktikan bahwa $HD_3$ untuk masukan yang sama turun $(1+T)^3$ kali, sampai orde terendah. Berapa kali derau masukannya naik untuk $T = 4$, kalau $r_b$ dan arus basis diabaikan? ¦ **Emitter resistors.** Put $R_E$ in each emitter, and call $T = g_mR_E$. Prove that $HD_3$ for the same input falls by a factor $(1+T)^3$, to lowest order. By what factor does the input noise rise for $T = 4$, if $r_b$ and base currents are ignored?
. **Langkah 1: tuliskan umpan baliknya.** $i = a_1u + a_3u^3$, dengan $u = v - R'i$ tegangan yang tersisa untuk transistornya dan $a_1R' = T$. ¦ **Step 1: write down the feedback.** $i = a_1u + a_3u^3$, with $u = v - R'i$ the voltage left for the transistors and $a_1R' = T$.
. **Langkah 2: orde pertama.** $i_1 = \frac{a_1v}{1+T}$, dan $u_1=\frac v{1+T}$. ¦ **Step 2: first order.** $i_1 = \frac{a_1v}{1+T}$, and $u_1=\frac v{1+T}$.
. **Langkah 3: orde ketiga.** $i_3(1+T) = a_3\left(\frac{v}{1+T}\right)^3$. Perbandingan $\frac{i_3}{i_1}=\frac{a_3v^2}{a_1(1+T)^3}$. $\blacksquare$ ¦ **Step 3: third order.** $i_3(1+T) = a_3\left(\frac{v}{1+T}\right)^3$. The ratio is $\frac{i_3}{i_1}=\frac{a_3v^2}{a_1(1+T)^3}$. $\blacksquare$
. **Langkah 4: deraunya.** Dengan $T_a$ suhu, rapat derau setiap sisi naik dari $\frac{2kT_a}{g_m}$ menjadi $\frac{2kT_a}{g_m} + 4kT_aR_E$, yaitu $1 + 2T = 9$ kali. Tegangan deraunya naik 3 kali, sedangkan distorsinya turun 125 kali. ¦ **Step 4: the noise.** With $T_a$ the temperature, the noise density of each side rises from $\frac{2kT_a}{g_m}$ to $\frac{2kT_a}{g_m} + 4kT_aR_E$, a factor $1 + 2T = 9$. The noise voltage rises 3 times, while the distortion falls 125 times.
}
{ **Tanpa orde tiga.** Sebuah BJT tunggal punya resistor emitor $R_E$, dan $V_{BE} = V_t\ln\frac{I}{I_s}$. Buktikan bahwa koefisien orde tiga dari arusnya terhadap tegangan masukan $v$ tepat nol pada $g_mR_E = \frac12$. ¦ **No third order.** A single BJT has an emitter resistor $R_E$, and $V_{BE} = V_t\ln\frac{I}{I_s}$. Prove that the third-order coefficient of its current against the input voltage $v$ is exactly zero at $g_mR_E = \frac12$.
. **Langkah 1: tegangan sebagai fungsi arus.** Dengan $y = \frac{i}{I_C}$ dan $T=g_mR_E$, $\frac{v}{V_t} = \ln(1+y) + Ty = (1+T)y - \frac{y^2}{2} + \frac{y^3}{3} - \dots$ Sebut koefisiennya $b_1=1+T$, $b_2=-\frac12$, $b_3=\frac13$. ¦ **Step 1: voltage as a function of current.** With $y = \frac{i}{I_C}$ and $T=g_mR_E$, $\frac{v}{V_t} = \ln(1+y) + Ty = (1+T)y - \frac{y^2}{2} + \frac{y^3}{3} - \dots$ Call the coefficients $b_1=1+T$, $b_2=-\frac12$, $b_3=\frac13$.
. **Langkah 2: balikkan deretnya.** Kalau deret itu dibalik menjadi $y$ sebagai fungsi $v$, koefisien orde tiganya sebanding dengan $2b_2^2 - b_1b_3 = \frac{2}{4} - \frac{1+T}{3}$. Nilainya nol pada $T = \frac12$. $\blacksquare$ ¦ **Step 2: invert the series.** If the series is inverted to give $y$ as a function of $v$, its third-order coefficient is proportional to $2b_2^2 - b_1b_3 = \frac{2}{4} - \frac{1+T}{3}$. This is zero at $T = \frac12$. $\blacksquare$
. **Artinya.** Perancang radio memakai titik ini, dengan tegangan searah $\frac{V_t}2=12.9$ mV di $R_E$. Distorsi orde kelimanya tetap ada. ¦ **What it means.** Radio designers use this point, with a direct voltage of $\frac{V_t}2=12.9$ mV across $R_E$. The fifth-order distortion is still there.
}
? Sebuah sumber 100 Ω dihubungkan ke BJT dengan $\beta = 100$. Pada arus berapa deraunya terkecil? ¦ A 100 Ω source is connected to a BJT with $\beta = 100$. At which current is the noise lowest?
+ 2.6 mA
- 0.26 mA
- 26 µA
- 26 mA
^ $I_C=\frac{V_t\sqrt\beta}{R_s}=\frac{25.85\cdot10}{100}$ mA. ¦ $I_C=\frac{V_t\sqrt\beta}{R_s}=\frac{25.85\cdot10}{100}$ mA.
? Amplitudo dua sinyal masukan naik 10 dB. Apa yang terjadi pada komponen orde tiga, relatif terhadap sinyalnya? ¦ The amplitude of two input signals rises by 10 dB. What happens to the third-order components, relative to the signal?
+ Naik 20 dB ¦ They rise by 20 dB
- Naik 10 dB ¦ They rise by 10 dB
- Naik 30 dB ¦ They rise by 30 dB
- Tetap ¦ They stay the same
^ Komponen itu sendiri naik 30 dB, sedangkan sinyalnya naik 10 dB. ¦ The components themselves rise by 30 dB, while the signal rises by 10 dB.
? Mengapa pasangan diferensial yang seimbang hampir tidak punya distorsi harmonik kedua? ¦ Why does a balanced differential pair have almost no second harmonic distortion?
+ Karena $\tanh$ adalah fungsi ganjil ¦ Because $\tanh$ is an odd function
- Karena umpan baliknya kuat ¦ Because its feedback is strong
- Karena arusnya kecil ¦ Because its current is small
- Karena $\beta$-nya besar ¦ Because its $\beta$ is large
^ Fungsi ganjil tidak punya suku kuadrat. Ketidakseimbangan kedua sisinya memunculkannya kembali. ¦ An odd function has no square term. An imbalance between the two sides brings it back.
? Masukan apa yang cocok untuk sumber dengan hambatan 10 MΩ? ¦ Which input suits a source with a resistance of 10 MΩ?
+ Sebuah FET ¦ A FET
- Sebuah BJT dengan arus 1 mA ¦ A BJT at 1 mA
- Sebuah BJT dengan arus 10 mA ¦ A BJT at 10 mA
- Sebuah tahap basis bersama ¦ A common-base stage
^ Arus BJT yang optimal hanya puluhan nanoampere, sedangkan derau arus FET hampir nol. ¦ The optimal BJT current is only tens of nanoamperes, while the current noise of a FET is almost zero.
? Satu transistor diganti dengan empat transistor paralel dengan arus **total** yang sama. Apa yang terjadi pada tegangan derau dari $r_b$? ¦ One transistor is replaced by four in parallel with the same **total** current. What happens to the noise voltage of $r_b$?
+ Menjadi setengah ¦ It halves
- Tetap ¦ It stays the same
- Menjadi dua kali ¦ It doubles
- Menjadi seperempat ¦ It falls to a quarter
^ $r_b$ gabungannya seperempat, dan tegangan deraunya sebanding dengan akar hambatannya. ¦ The combined $r_b$ is a quarter, and the noise voltage goes as the square root of the resistance.
? Dua sinyal berada di 900 dan 901 MHz. Di mana komponen intermodulasi orde tiga yang paling mengganggu muncul? ¦ Two signals are at 900 and 901 MHz. Where do the most troublesome third-order intermodulation components appear?
+ Di 899 dan 902 MHz ¦ At 899 and 902 MHz
- Di 1 MHz ¦ At 1 MHz
- Di 1801 MHz ¦ At 1801 MHz
- Hanya di 2700 MHz ¦ Only at 2700 MHz
^ Frekuensinya $2f_1 - f_2$ dan $2f_2 - f_1$, tepat di sebelah sinyalnya. ¦ Their frequencies are $2f_1 - f_2$ and $2f_2 - f_1$, right beside the signals.
`),
];
