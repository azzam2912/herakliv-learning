// Solid-state circuits, part 2: multistage bias, inside the 741, compensation, transimpedance amplifiers.
// Notation: ../notation.js. V_t = 25.85 mV (thermal voltage).
import { lesson } from '../notation.js';

export const SOLID_OPAMP = [
lesson('ss-bias', 'ss-opamp', 'Arus yang nggak peduli catunya ¦ Currents that ignore the supply', 'Bab ini mendefinisikan kepekaan sebuah arus terhadap catunya, lalu membahas rangkaian yang menetapkan arusnya sendiri tanpa bergantung pada catu. ¦ This chapter defines the sensitivity of a current to its supply, and then treats circuits that set their own current independently of the supply.', String.raw`
. Setiap tahap penguat memerlukan arus kerja (arus bias) yang tetap. [Cermin arus](#/electronics/lessons/an-cermin) menyalin sebuah arus acuan ke banyak tempat. Pertanyaannya, dari mana arus acuan itu? ¦ Every amplifier stage needs a steady operating current (a bias current). A [current mirror](#/electronics/lessons/an-cermin) copies a reference current to many places. The question is where that reference current comes from.
. Cara yang paling sederhana adalah sebuah resistor ke catu $V_{CC}$. Tetapi arusnya lalu ikut naik dan turun bersama catunya, misalnya saat baterainya habis. Untuk membandingkan rangkaian acuan, kita memerlukan ukuran seberapa besar pengaruh itu. ¦ The simplest way is a resistor to the supply $V_{CC}$. But its current then rises and falls with the supply, for example as a battery runs down. To compare reference circuits we need a measure of how strong that influence is.
: Kepekaan $S$ ¦ Sensitivity $S$ :: $S = \frac{\partial\ln I}{\partial\ln V_{CC}}$, yaitu perubahan relatif arus dibagi perubahan relatif catunya. $S=0.2$ berarti catu yang naik 1% menaikkan arus 0.2%. ¦ $S = \frac{\partial\ln I}{\partial\ln V_{CC}}$, the relative change in the current divided by the relative change in the supply. $S=0.2$ means that a 1% rise in the supply raises the current by 0.2%.
. Turunan logaritma dipakai karena $d\ln I=\frac{dI}I$ adalah perubahan relatif. Kepekaan rangkaian yang dirangkai berurutan lalu tinggal dikalikan. ¦ The logarithmic derivative is used because $d\ln I=\frac{dI}I$ is a relative change. The sensitivities of circuits connected one after another then simply multiply.
# Cermin Widlar meredam perubahan ¦ The Widlar mirror damps changes
. Cermin Widlar adalah cermin arus dengan resistor $R$ di emitor transistor keluarannya. Resistor itu menurunkan tegangan basis-emitornya, sehingga arus keluaran $I_o$ jauh lebih kecil daripada arus acuan $I_{ref}$. $V_t=25.85$ mV tegangan termal. ¦ The Widlar mirror is a current mirror with a resistor $R$ in the emitter of its output transistor. That resistor lowers its base-emitter voltage, so the output current $I_o$ is much smaller than the reference current $I_{ref}$. $V_t=25.85$ mV is the thermal voltage.
{! Cermin Widlar meredam perubahan arus acuannya: $\frac{\partial\ln I_o}{\partial\ln I_{ref}} = \frac{1}{1+\ln(I_{ref}/I_o)}$. ¦ The Widlar mirror damps changes of its reference current: $\frac{\partial\ln I_o}{\partial\ln I_{ref}} = \frac{1}{1+\ln(I_{ref}/I_o)}$.
. **Asumsi:** kedua transistornya sama, $\beta$ besar sehingga arus basisnya diabaikan, dan tidak ada efek Early. ¦ **Assumption:** the two transistors are equal, $\beta$ is large so that base currents are ignored, and there is no Early effect.
. **Langkah 1: persamaan cerminnya.** Selisih kedua tegangan basis-emitor jatuh di $R$: $I_oR = V_t\ln\frac{I_{ref}}{I_o}$. ¦ **Step 1: the mirror equation.** The difference of the two base-emitter voltages drops across $R$: $I_oR = V_t\ln\frac{I_{ref}}{I_o}$.
. **Langkah 2: turunkan terhadap $\ln I_{ref}$.** Sebut $S$ kepekaan yang dicari. Ruas kirinya menjadi $I_oR\,S$, dan ruas kanannya $V_t(1 - S)$. Jadi $S = \frac{V_t}{V_t + I_oR}$. ¦ **Step 2: differentiate with respect to $\ln I_{ref}$.** Call the wanted sensitivity $S$. The left side becomes $I_oR\,S$, and the right side $V_t(1 - S)$. So $S = \frac{V_t}{V_t + I_oR}$.
. **Langkah 3: ganti $I_oR$.** Menurut langkah 1, $\frac{I_oR}{V_t}=\ln\frac{I_{ref}}{I_o}$. $\blacksquare$ ¦ **Step 3: replace $I_oR$.** By step 1, $\frac{I_oR}{V_t}=\ln\frac{I_{ref}}{I_o}$. $\blacksquare$
. **Artinya.** Untuk menurunkan 1 mA menjadi 20 µA, $S = \frac{1}{1+3.91} = 0.20$. Perubahan arus acuan sebesar 10% hanya mengubah keluarannya sekitar 2%. ¦ **What it means.** Going from 1 mA down to 20 µA, $S = \frac{1}{1+3.91} = 0.20$. A 10% change in the reference current changes the output by only about 2%.
. **Batas berlakunya:** suhu tetap berpengaruh lewat $V_t$ dan $R$. Dan karena logaritma tumbuh sangat lambat, kepekaannya tidak pernah menjadi nol. ¦ **Where it stops:** temperature still acts through $V_t$ and $R$. And since a logarithm grows very slowly, the sensitivity never becomes zero.
}
# Acuan yang membiaskan dirinya sendiri ¦ The self-biased reference
. Keluaran cermin Widlar jauh lebih tenang daripada acuannya. Jadi mengapa tidak memakai keluaran itu sendiri sebagai acuannya? Sebuah cermin kedua di atas menyalin $I_o$ kembali menjadi $I_{ref}$. Tegangan catu lalu tidak lagi muncul di persamaannya. ¦ The output of a Widlar mirror is much calmer than its reference. So why not use that output itself as the reference? A second mirror on top copies $I_o$ back as $I_{ref}$. The supply voltage then no longer appears in the equations.
: Acuan bias sendiri ¦ Self-biased reference :: rangkaian yang arus acuannya disalin dari keluarannya sendiri, sehingga arusnya ditentukan oleh loop itu dan bukan oleh catu. ¦ a circuit whose reference current is copied from its own output, so that the current is set by that loop and not by the supply.
@ skema/ssEkor Cermin PNP di atas (tidak digambar) memberi dua arus yang sama ke Q1 dan Q2. Luas emitor Q2 $n$ kali luas emitor Q1. ¦ A PNP mirror above (not drawn) feeds two equal currents into Q1 and Q2. The emitter area of Q2 is $n$ times that of Q1.
{! Rangkaian itu punya arus $I = \frac{V_t\ln n}{R}$. Versi MOS-nya punya transkonduktansi $g_m = \frac{2}{R}\left(1 - \frac{1}{\sqrt n}\right)$, yang tidak bergantung pada suhu, tegangan ambang, atau mobilitas. ¦ That circuit has the current $I = \frac{V_t\ln n}{R}$. Its MOS version has the transconductance $g_m = \frac{2}{R}\left(1 - \frac{1}{\sqrt n}\right)$, which does not depend on temperature, threshold voltage or mobility.
. **Asumsi:** cermin di atasnya sempurna dan $\beta$ besar. Untuk MOS, berlaku hukum kuadrat tanpa efek badan, dan $k=\mu C_{ox}\frac WL$. ¦ **Assumption:** the mirror above is perfect and $\beta$ is large. For the MOS, the square law holds without body effect, and $k=\mu C_{ox}\frac WL$.
. **Langkah 1: versi bipolar.** Kedua basisnya tersambung. Q2 punya arus jenuh $nI_s$, sehingga tegangan basis-emitornya lebih kecil, dan sisanya jatuh di $R$: $V_t\ln\frac{I}{I_s} = V_t\ln\frac{I}{nI_s} + IR$. Suku $I$ dan $I_s$ saling menghapus, dan tersisa $IR=V_t\ln n$. ¦ **Step 1: the bipolar version.** The two bases are connected. Q2 has the saturation current $nI_s$, so its base-emitter voltage is smaller, and the rest drops across $R$: $V_t\ln\frac{I}{I_s} = V_t\ln\frac{I}{nI_s} + IR$. The terms in $I$ and $I_s$ cancel, leaving $IR=V_t\ln n$.
. **Langkah 2: versi MOS.** Persamaan yang sama untuk tegangan gerbang-source adalah $V_T + \sqrt{\frac{2I}{k}} = V_T + \sqrt{\frac{2I}{nk}} + IR$. Bagi dengan $\sqrt I$: $\sqrt I = \frac1R\sqrt{\frac2k}\left(1-\frac{1}{\sqrt n}\right)$. ¦ **Step 2: the MOS version.** The same equation for the gate-source voltages is $V_T + \sqrt{\frac{2I}{k}} = V_T + \sqrt{\frac{2I}{nk}} + IR$. Divide by $\sqrt I$: $\sqrt I = \frac1R\sqrt{\frac2k}\left(1-\frac{1}{\sqrt n}\right)$.
. **Langkah 3: transkonduktansinya.** ¦ **Step 3: the transconductance.**
= g_m = \sqrt{2kI} = \frac2R\left(1-\frac{1}{\sqrt n}\right) \qquad\blacksquare
. **Artinya.** Satu resistor menentukan $g_m$ semua transistor yang memakai bias ini. Lebar pita filter dan penguat bergantung pada $g_m$, sehingga keduanya menjadi tahan terhadap perubahan suhu. ¦ **What it means.** A single resistor fixes the $g_m$ of every transistor that uses this bias. The bandwidth of filters and amplifiers depends on $g_m$, so both become insensitive to temperature.
. **Batas berlakunya:** $I = 0$ juga memenuhi persamaannya. Karena itu rangkaian ini memerlukan **rangkaian start-up** yang memberi sedikit arus saat catu dinyalakan. Melupakannya adalah kesalahan yang terkenal di rancangan chip pertama. ¦ **Where it stops:** $I = 0$ also satisfies the equation. The circuit therefore needs a **start-up circuit** that supplies a little current when the power is switched on. Forgetting it is a well-known mistake in a first chip design.
}
{= Acuan bipolar punya $n = 8$ dan $R = 1$ kΩ. Berapa arusnya pada 300 K, dan berapa koefisien suhunya kalau $R$ naik 0.1% per kelvin? ¦ A bipolar reference has $n = 8$ and $R = 1$ kΩ. What is its current at 300 K, and what is its temperature coefficient if $R$ rises by 0.1% per kelvin?
. **Arusnya.** $\frac{25.85\ \text{mV}\cdot2.079}{1000\ \Omega} = 53.8$ µA. ¦ **The current.** $\frac{25.85\ \text{mV}\cdot2.079}{1000\ \Omega} = 53.8$ µA.
. **Koefisien suhunya.** $V_t$ sebanding dengan $T$, sehingga naik $\frac1T=0.333\%$ per kelvin. Dikurangi kenaikan $R$: $0.333 - 0.1 = +0.23\%$ per K. ¦ **The temperature coefficient.** $V_t$ is proportional to $T$, so it rises by $\frac1T=0.333\%$ per kelvin. Subtract the rise of $R$: $0.333 - 0.1 = +0.23\%$ per K.
. **Artinya.** Arus yang sebanding dengan suhu mutlak disebut **PTAT** (proportional to absolute temperature). Hampir setiap prosesor mengukur suhunya dengan arus seperti ini. ¦ **What it means.** A current proportional to absolute temperature is called **PTAT**. Nearly every processor measures its temperature with such a current.
}
{= Versi MOS punya $n = 4$ dan $R = 2$ kΩ. Berapa $g_m$-nya? Kalau $k = 2$ mA/V², berapa arusnya? ¦ The MOS version has $n = 4$ and $R = 2$ kΩ. What is its $g_m$? If $k = 2$ mA/V², what is its current?
. **Transkonduktansinya.** $g_m = \frac{2}{2000}\cdot\frac12 = 0.5$ mS, tepat $\frac1R$. ¦ **The transconductance.** $g_m = \frac{2}{2000}\cdot\frac12 = 0.5$ mS, exactly $\frac1R$.
. **Arusnya.** Dari $g_m=\sqrt{2kI}$ diperoleh $I = \frac{g_m^2}{2k} = 62.5$ µA. ¦ **The current.** From $g_m=\sqrt{2kI}$ we get $I = \frac{g_m^2}{2k} = 62.5$ µA.
}
& ss-catu Arus terhadap tegangan catu untuk tiga acuan yang semuanya memberi 50 µA di 5 V. Geser tegangan Early $V_A$ transistornya. ¦ Current against supply voltage for three references that all give 50 µA at 5 V. Slide the Early voltage $V_A$ of the transistors.
# Ringkasan ¦ Summary
| Acuan ¦ Reference | Arusnya ¦ Its current | Kepekaan ¦ Sensitivity |
| Resistor ke catu ¦ Resistor to the supply | $\frac{V_{CC}-0.7}R$ | sedikit di atas 1 ¦ slightly above 1 |
| Cermin Widlar ¦ Widlar mirror | $I_oR=V_t\ln\frac{I_{ref}}{I_o}$ | $\frac1{1+\ln(I_{ref}/I_o)}$ |
| Bias sendiri ¦ Self-biased | $\frac{V_t\ln n}R$ | 0 secara ideal, efek Early menyisakan sedikit ¦ 0 ideally, the Early effect leaves a little |
# Tantangan ¦ Challenges
{ Cermin atas pada acuan bias sendiri punya efek Early. Kalau catunya naik $\Delta V$, arus kedua cabangnya berbeda sebesar bagian $\frac{\Delta V}{V_A}$. Buktikan bahwa arus acuannya berubah $\frac{\Delta I}{I} \approx \frac{1}{\ln n}\cdot\frac{\Delta V}{V_A}$, dan hitung untuk $n = 8$, $V_A = 60$ V, dan $\Delta V = 10$ V. ¦ The upper mirror of the self-biased reference has an Early effect. If the supply rises by $\Delta V$, the two branch currents differ by a fraction $\frac{\Delta V}{V_A}$. Prove that the reference current changes by $\frac{\Delta I}{I} \approx \frac{1}{\ln n}\cdot\frac{\Delta V}{V_A}$, and evaluate it for $n = 8$, $V_A = 60$ V and $\Delta V = 10$ V.
. **Langkah 1.** Tulis $I_1 = (1+\epsilon)I_2$ dengan $\epsilon=\frac{\Delta V}{V_A}$. Persamaan loopnya menjadi $I_2R = V_t\ln[n(1+\epsilon)] \approx V_t(\ln n + \epsilon)$. ¦ **Step 1.** Write $I_1 = (1+\epsilon)I_2$ with $\epsilon=\frac{\Delta V}{V_A}$. The loop equation becomes $I_2R = V_t\ln[n(1+\epsilon)] \approx V_t(\ln n + \epsilon)$.
. **Langkah 2.** Perubahan relatifnya karena itu $\frac\epsilon{\ln n}$. $\blacksquare$ Nilainya $\frac{10/60}{2.08}=8\%$. ¦ **Step 2.** The relative change is therefore $\frac\epsilon{\ln n}$. $\blacksquare$ Its value is $\frac{10/60}{2.08}=8\%$.
. **Artinya.** Cermin atas yang dikaskode punya hambatan keluaran sekitar seratus kali lebih besar, dan perubahannya turun sebanyak itu juga. ¦ **What it means.** A cascoded upper mirror has an output resistance about a hundred times larger, and the change falls by the same factor.
}
{ Pada **sumber arus berpuncak**, resistor $R$ dipasang di kolektor Q1, dan basis Q2 disambung ke ujung bawah resistor itu. Hasilnya $I_o = I_{ref}e^{-I_{ref}R/V_t}$. Cari $I_{ref}$ yang membuat $I_o$ tidak peka sama sekali terhadap $I_{ref}$, dan nilai $I_o$ di sana. ¦ In the **peaking current source** a resistor $R$ sits in the collector of Q1, and the base of Q2 is connected to the lower end of that resistor. The result is $I_o = I_{ref}e^{-I_{ref}R/V_t}$. Find the $I_{ref}$ at which $I_o$ is not sensitive to $I_{ref}$ at all, and the value of $I_o$ there.
. **Langkah 1.** $\ln I_o=\ln I_{ref}-\frac{I_{ref}R}{V_t}$, sehingga $\frac{d\ln I_o}{d\ln I_{ref}} = 1 - \frac{I_{ref}R}{V_t}$. ¦ **Step 1.** $\ln I_o=\ln I_{ref}-\frac{I_{ref}R}{V_t}$, so $\frac{d\ln I_o}{d\ln I_{ref}} = 1 - \frac{I_{ref}R}{V_t}$.
. **Langkah 2.** Nilainya nol pada $I_{ref} = \frac{V_t}{R}$, dan di sana $I_o = \frac{I_{ref}}{e}$. ¦ **Step 2.** This is zero at $I_{ref} = \frac{V_t}{R}$, where $I_o = \frac{I_{ref}}{e}$.
. **Artinya.** $I_o$ berada di puncaknya. Arus acuan yang meleset 20% hanya mengubah $I_o$ sekitar 2%. ¦ **What it means.** $I_o$ is at its peak. A reference current that is off by 20% changes $I_o$ by only about 2%.
}
{ Pandang acuan bias sendiri sebagai sebuah loop. Cermin atas menyalin arus $I$ ke Q1, dan bagian bawahnya mengubahnya menjadi $f(I)$, dengan $f(I)R = V_t\ln\frac{nI}{f(I)}$. Buktikan bahwa keadaan yang diinginkan stabil dan keadaan $I = 0$ tidak stabil. Mengapa rangkaian start-up tetap diperlukan? ¦ See the self-biased reference as a loop. The upper mirror copies the current $I$ into Q1, and the lower part turns it into $f(I)$, with $f(I)R = V_t\ln\frac{nI}{f(I)}$. Prove that the wanted state is stable and the state $I = 0$ is not. Why is a start-up circuit needed all the same?
. **Langkah 1: titik kerjanya.** Penguatan loop untuk perubahan relatif yang kecil adalah kepekaan Widlar. Di titik kerja $f(I)=I$, sehingga nilainya $\frac{1}{1+\ln n} < 1$. Setiap gangguan mengecil setiap kali mengelilingi loop. ¦ **Step 1: the operating point.** The loop gain for small relative changes is the Widlar sensitivity. At the operating point $f(I)=I$, so it is $\frac{1}{1+\ln n} < 1$. Every disturbance shrinks each time it goes around the loop.
. **Langkah 2: di dekat nol.** Tegangan di $R$ lalu hampir nol, sehingga $f(I) \approx nI$. Penguatannya $n > 1$, dan arus yang sangat kecil pun tumbuh. $\blacksquare$ ¦ **Step 2: near zero.** The voltage across $R$ is then almost zero, so $f(I) \approx nI$. The gain is $n > 1$, and even a very small current grows. $\blacksquare$
. **Mengapa tetap perlu.** Di arus pikoampere, arus bocor lebih besar daripada arus transistornya, dan $\beta$ sangat kecil. Penguatan yang sebenarnya di sana bisa di bawah 1, sehingga rangkaiannya tetap mati. ¦ **Why it is still needed.** At picoamperes leakage currents exceed the transistor current, and $\beta$ is very small. The real gain there can be below 1, so the circuit stays off.
}
? Sebuah resistor menghubungkan catu 5 V ke dioda dengan tegangan 0.7 V. Berapa kepekaan arusnya terhadap catu? ¦ A resistor connects a 5 V supply to a diode at 0.7 V. What is the sensitivity of its current to the supply?
+ 1.16
- 1
- 0.86
- 0
^ $S=\frac{V}{V-0.7}=\frac5{4.3}$. ¦ $S=\frac{V}{V-0.7}=\frac5{4.3}$.
? Sebuah cermin Widlar punya $\ln\frac{I_{ref}}{I_o} = 4$. Berapa kepekaannya terhadap arus acuan? ¦ A Widlar mirror has $\ln\frac{I_{ref}}{I_o} = 4$. What is its sensitivity to the reference current?
+ 0.2
- 0.25
- 4
- 0.8
^ Rumusnya memberi $\frac{1}{1+4}$. ¦ The formula gives $\frac{1}{1+4}$.
? Perbandingan luas $n$ pada acuan bipolar dinaikkan dari 8 ke 64. Apa yang terjadi pada arusnya? ¦ The area ratio $n$ of the bipolar reference is raised from 8 to 64. What happens to its current?
+ Arusnya menjadi dua kali ¦ The current doubles
- Arusnya menjadi 8 kali ¦ The current rises eightfold
- Arusnya tetap ¦ The current is unchanged
- Arusnya naik $\sqrt8$ kali ¦ The current rises by $\sqrt8$
^ Arusnya sebanding dengan $\ln n$, dan $\ln64 = 2\ln8$. ¦ The current is proportional to $\ln n$, and $\ln64 = 2\ln8$.
? Sebuah arus PTAT bernilai 100 µA pada 300 K, dan $R$-nya tidak berubah dengan suhu. Berapa arusnya pada 360 K? ¦ A PTAT current is 100 µA at 300 K, and its $R$ does not change with temperature. What is the current at 360 K?
+ 120 µA
- 100 µA
- 83 µA
- 144 µA
^ Arusnya sebanding dengan suhu mutlak, $100\cdot\frac{360}{300}$. ¦ The current is proportional to absolute temperature, $100\cdot\frac{360}{300}$.
? Untuk apa bias dengan $g_m$ yang tetap dipakai? ¦ What is a constant-$g_m$ bias used for?
+ Supaya lebar pita dan margin fase tidak berubah dengan suhu ¦ To keep bandwidth and phase margin independent of temperature
- Supaya arusnya tidak berubah dengan suhu ¦ To keep the current independent of temperature
- Supaya dayanya nol ¦ To bring the power to zero
- Supaya tegangan ambangnya hilang ¦ To remove the threshold voltage
^ Yang tetap adalah $g_m$. Arusnya sendiri justru naik dengan suhu. ¦ What stays constant is $g_m$. The current itself rises with temperature.
? Sebuah acuan bias sendiri tidak mau menyala setelah catunya dinyalakan. Apa penyebab yang paling mungkin? ¦ A self-biased reference does not turn on after the supply is switched on. What is the most likely cause?
+ Rangkaiannya terjebak di keadaan $I = 0$ ¦ The circuit is stuck in the state $I = 0$
- Nilai $R$ terlalu kecil ¦ The value of $R$ is too small
- Tegangan catunya terlalu tinggi ¦ The supply voltage is too high
- Nilai $n$ terlalu besar ¦ The value of $n$ is too large
^ Rangkaian ini memerlukan rangkaian start-up. ¦ It needs a start-up circuit.
`),

lesson('ss-741', 'ss-opamp', 'Membedah 741 ¦ Inside the 741', 'Bab ini membedah op-amp µA741 dari tahun 1968, lalu menghitung arus masukan, penguatan, lebar pita, dan slew rate-nya dari rangkaiannya. ¦ This chapter takes apart the µA741 op-amp of 1968, and computes its input current, gain, bandwidth and slew rate from its circuit.', String.raw`
. Di bab [op-amp](#/circuits/lessons/op-amp), op-amp dianggap sebagai kotak dengan penguatan yang sangat besar. Bab ini membuka kotak itu. Contohnya µA741, sebuah op-amp yang sudah tua tetapi masih dibuat. Rangkaiannya terkenal karena setiap bagiannya sudah pernah kita bahas. ¦ In the chapter on the [op-amp](#/circuits/lessons/op-amp), an op-amp was treated as a box with a very large gain. This chapter opens that box. The example is the µA741, an old op-amp that is still being made. Its circuit is well known because we have already treated each of its parts.
. Isinya sekitar dua puluh transistor bipolar dan satu kapasitor 30 pF, dibagi menjadi empat bagian: ¦ It contains some twenty bipolar transistors and one 30 pF capacitor, divided into four parts:
| Bagian ¦ Part | Isinya ¦ Contents | Tugasnya ¦ Its job |
| Bias | resistor 39 kΩ dan cermin Widlar 5 kΩ ¦ a 39 kΩ resistor and a 5 kΩ Widlar mirror | memberi 19 µA untuk tahap masukan ¦ supplies 19 µA for the input stage |
| Masukan ¦ Input | empat transistor dan sebuah cermin arus ¦ four transistors and a current mirror | mengubah selisih tegangan menjadi satu arus ¦ turns a voltage difference into one current |
| Tengah ¦ Middle | pasangan Darlington dengan beban sumber arus ¦ a Darlington pair with a current-source load | memberi sebagian besar penguatan ¦ gives most of the gain |
| Keluaran ¦ Output | pengikut kelas AB dengan pembatas arus ¦ a class AB follower with a current limit | menggerakkan beban ¦ drives the load |
: Pasangan Darlington ¦ Darlington pair :: dua transistor yang dirangkai berurutan, dengan emitor yang pertama ke basis yang kedua, sehingga penguatan arusnya sekitar $\beta^2$. ¦ two transistors in a row, the emitter of the first feeding the base of the second, which gives a current gain of about $\beta^2$.
: Kapasitor kompensasi $C_c$ ¦ Compensation capacitor $C_c$ :: kapasitor 30 pF antara masukan dan keluaran tahap tengah, yang membuat op-amp stabil saat diberi umpan balik. ¦ a 30 pF capacitor between the input and the output of the middle stage, which keeps the op-amp stable under feedback.
: Transkonduktansi tahap $G_m$ ¦ Stage transconductance $G_m$ :: arus keluaran sebuah tahap dibagi tegangan masukannya. Huruf besar membedakannya dari $g_m$ satu transistor. ¦ the output current of a stage divided by its input voltage. The capital letter distinguishes it from the $g_m$ of a single transistor.
# Titik kerjanya ¦ Its operating point
. Perhitungannya dimulai dari arus searah, karena $g_m$ semua transistor bergantung padanya. ¦ The calculation starts with the direct currents, because the $g_m$ of every transistor depends on them.
{= Catunya ±15 V. Arus acuan mengalir lewat 39 kΩ dan dua dioda, lalu disalin oleh cermin [Widlar](#/electronics/lessons/ss-bias) dengan $R=5$ kΩ. Berapa arus tahap masukannya, dan berapa arus basisnya untuk $\beta=200$? ¦ The supplies are ±15 V. The reference current flows through 39 kΩ and two diodes, and is copied by a [Widlar](#/electronics/lessons/ss-bias) mirror with $R=5$ kΩ. What is the current of the input stage, and what is its base current for $\beta=200$?
. **Arus acuannya.** $I_{ref} = \frac{30 - 1.4}{39\ \text{k}\Omega} = 0.733$ mA. ¦ **The reference current.** $I_{ref} = \frac{30 - 1.4}{39\ \text{k}\Omega} = 0.733$ mA.
. **Arus ekornya.** Persamaan Widlar $5000I = V_t\ln\frac{0.733\ \text{mA}}{I}$ diselesaikan dengan mencoba nilai berulang kali, dan hasilnya $I = 18.9$ µA. Setiap sisi mendapat 9.5 µA. ¦ **The tail current.** The Widlar equation $5000I = V_t\ln\frac{0.733\ \text{mA}}{I}$ is solved by repeated trial, giving $I = 18.9$ µA. Each side gets 9.5 µA.
. **Arus masukannya.** $\frac{9.46\ \mu\text A}{200}=47$ nA. Lembar datanya menyebut 80 nA. ¦ **The input current.** $\frac{9.46\ \mu\text A}{200}=47$ nA. The data sheet says 80 nA.
}
# Penguatannya ¦ Its gain
. Tahap masukannya tidak biasa. Setiap sisi terdiri dari pengikut emitor NPN yang menggerakkan transistor PNP dengan basis bersama. Transistor PNP itu dipasang karena sambungan basis-emitornya tahan 50 V, sehingga kedua masukannya boleh berbeda ±30 V tanpa merusaknya. Sambungan NPN biasa rusak pada sekitar 7 V. ¦ The input stage is unusual. Each side consists of an NPN emitter follower that drives a PNP transistor in common-base connection. The PNPs are there because their base-emitter junctions withstand 50 V, so the two inputs may differ by ±30 V without damage. An ordinary NPN junction breaks down at about 7 V.
{! Tahap masukan 741 (pengikut NPN, lalu PNP basis bersama, lalu cermin) punya $G_{m1} = \frac{g_m}{2} = \frac{I_C}{2V_t}$, setengah dari pasangan diferensial biasa. ¦ The input stage of the 741 (NPN followers, then common-base PNPs, then a mirror) has $G_{m1} = \frac{g_m}{2} = \frac{I_C}{2V_t}$, half that of an ordinary differential pair.
. **Asumsi:** $\beta$ besar, dan keempat transistornya mengalirkan arus $I_C$ yang sama. ¦ **Assumption:** $\beta$ is large, and all four transistors carry the same current $I_C$.
. **Langkah 1: arus sinyalnya.** Dari satu masukan ke masukan lain, tegangan $v_{id}$ melewati empat sambungan basis-emitor yang terpasang seri. Masing-masing punya hambatan sinyal kecil $\frac{1}{g_m}$, sehingga $i = \frac{g_mv_{id}}{4}$. Arusnya bertambah di satu sisi dan berkurang di sisi lain. ¦ **Step 1: the signal current.** From one input to the other the voltage $v_{id}$ crosses four base-emitter junctions in series. Each has a small-signal resistance $\frac{1}{g_m}$, so $i = \frac{g_mv_{id}}{4}$. The current rises on one side and falls on the other.
. **Langkah 2: cerminnya.** Cermin arus menyalin perubahan di satu sisi ke sisi lain, sehingga keduanya dijumlahkan: $i_o = 2i = \frac{g_m}{2}v_{id}$. $\blacksquare$ ¦ **Step 2: the mirror.** The current mirror copies the change on one side to the other, so the two add: $i_o = 2i = \frac{g_m}{2}v_{id}$. $\blacksquare$
. **Artinya.** Perlindungan masukan itu dibayar dengan separuh transkonduktansinya. ¦ **What it means.** That input protection costs half of the transconductance.
. **Batas berlakunya:** $\beta$ transistor PNP lateral di dalam chip ini hanya sekitar 50. Sebuah loop bias tambahan menjaga supaya arusnya tetap benar. ¦ **Where it stops:** the lateral PNP transistors on this chip have a $\beta$ of only about 50. An extra bias loop keeps their current correct.
}
{= Hambatan keluaran tahap masukannya 6.7 MΩ, dan hambatan masuk tahap tengahnya 4 MΩ. Tahap tengah punya $G_{m2} = 6.5$ mS dan hambatan beban total 81 kΩ. Berapa penguatan totalnya? ¦ The input stage has an output resistance of 6.7 MΩ, and the middle stage an input resistance of 4 MΩ. The middle stage has $G_{m2} = 6.5$ mS and a total load resistance of 81 kΩ. What is the total gain?
. **Tahap pertama.** $G_{m1} = \frac{9.46\ \mu\text{A}}{51.7\ \text{mV}} = 183$ µS, dan $6.7\parallel4 = 2.50$ MΩ. Penguatannya 458 kali. ¦ **The first stage.** $G_{m1} = \frac{9.46\ \mu\text{A}}{51.7\ \text{mV}} = 183$ µS, and $6.7\parallel4 = 2.50$ MΩ. Its gain is 458.
. **Tahap kedua.** $6.5\ \text{mS}\cdot81\ \text k\Omega = 527$ kali. ¦ **The second stage.** $6.5\ \text{mS}\cdot81\ \text k\Omega = 527$.
. **Totalnya.** $2.4\cdot10^5$, atau 108 dB. Lembar datanya menyebut $2\cdot10^5$. ¦ **The total.** $2.4\cdot10^5$, or 108 dB. The data sheet says $2\cdot10^5$.
}
# Kecepatannya ¦ Its speed
: Frekuensi penguatan satu $\omega_u$ ¦ Unity-gain frequency $\omega_u$ :: frekuensi sudut tempat penguatan loop terbuka op-amp turun menjadi 1. $f_u=\frac{\omega_u}{2\pi}$. ¦ the angular frequency at which the open-loop gain of the op-amp has fallen to 1. $f_u=\frac{\omega_u}{2\pi}$.
: Slew rate ¦ Slew rate :: laju perubahan tegangan keluaran yang terbesar, biasanya dalam V/µs. ¦ the largest rate at which the output voltage can change, usually in V/µs.
{! Op-amp dengan $C_c$ menyilangi tahap keduanya punya $\omega_u = \frac{G_{m1}}{C_c}$ dan slew rate $SR = \frac{I}{C_c}$, dengan $I$ arus ekor. Jadi $\frac{SR}{\omega_u} = \frac{I}{G_{m1}}$, dan **untuk 741 nilainya $4V_t = 103$ mV**. ¦ An op-amp with $C_c$ across its second stage has $\omega_u = \frac{G_{m1}}{C_c}$ and a slew rate $SR = \frac{I}{C_c}$, with $I$ the tail current. So $\frac{SR}{\omega_u} = \frac{I}{G_{m1}}$, and **for the 741 that is $4V_t = 103$ mV**.
. **Asumsi:** penguatan tahap keduanya begitu besar sehingga tegangan masukannya hampir tidak bergerak (ground semu). ¦ **Assumption:** the gain of the second stage is so large that its input voltage hardly moves (a virtual ground).
. **Langkah 1: sinyal kecil.** Seluruh arus tahap pertama mengalir lewat $C_c$, sehingga $v_o = \frac{G_{m1}v_{id}}{sC_c}$. Besar penguatannya $\frac{G_{m1}}{\omega C_c}$, yang bernilai 1 pada $\omega_u=\frac{G_{m1}}{C_c}$. ¦ **Step 1: small signals.** All the current of the first stage flows through $C_c$, so $v_o = \frac{G_{m1}v_{id}}{sC_c}$. The magnitude of the gain is $\frac{G_{m1}}{\omega C_c}$, which is 1 at $\omega_u=\frac{G_{m1}}{C_c}$.
. **Langkah 2: sinyal besar.** Kalau $v_{id}$ besar, seluruh arus ekor pindah ke satu sisi. Arus terbesar yang tersedia untuk $C_c$ adalah $I$, sehingga $\frac{dv_o}{dt}$ paling besar $\frac I{C_c}$. ¦ **Step 2: large signals.** If $v_{id}$ is large, all of the tail current moves to one side. The largest current available for $C_c$ is $I$, so $\frac{dv_o}{dt}$ is at most $\frac I{C_c}$.
. **Langkah 3: perbandingannya.** Dengan $I = 2I_C$ dan $G_{m1}=\frac{I_C}{2V_t}$, hasilnya $\frac{2I_C}{I_C/2V_t} = 4V_t$. $\blacksquare$ ¦ **Step 3: the ratio.** With $I = 2I_C$ and $G_{m1}=\frac{I_C}{2V_t}$, the result is $\frac{2I_C}{I_C/2V_t} = 4V_t$. $\blacksquare$
. **Angkanya.** $f_u = \frac{183\ \mu\text{S}}{2\pi\cdot30\ \text{pF}} = 0.97$ MHz dan $SR = \frac{18.9\ \mu\text A}{30\ \text{pF}} = 0.63$ V/µs. Lembar datanya menyebut 1 MHz dan 0.5 V/µs. ¦ **The numbers.** $f_u = \frac{183\ \mu\text{S}}{2\pi\cdot30\ \text{pF}} = 0.97$ MHz and $SR = \frac{18.9\ \mu\text A}{30\ \text{pF}} = 0.63$ V/µs. The data sheet says 1 MHz and 0.5 V/µs.
. **Artinya.** Arus yang lebih besar menaikkan $SR$ dan $\omega_u$ **bersama-sama**. Perbandingannya ditentukan oleh jenis transistor masukannya, bukan oleh arusnya. ¦ **What it means.** More current raises $SR$ and $\omega_u$ **together**. Their ratio is set by the kind of input transistor, not by its current.
. **Batas berlakunya:** perbandingan itu berubah kalau emitornya diberi resistor, atau kalau masukannya memakai FET. Untuk pasangan FET, $\frac{I}{G_m} = V_{ov}$, yang jauh lebih besar daripada $4V_t$. ¦ **Where it stops:** the ratio changes if resistors are added to the emitters, or if FETs are used at the input. For a FET pair, $\frac{I}{G_m} = V_{ov}$, much more than $4V_t$.
}
& ss-bode741 Penguatan loop terbuka 741 dan fasenya. Geser $C_c$ dan perhatikan fase yang tersisa di frekuensi tempat penguatannya 1 (0 dB). ¦ Open-loop gain and phase of the 741. Slide $C_c$ and watch the phase left at the frequency where the gain is 1 (0 dB).
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula | Hasil hitungan ¦ Computed | Lembar data ¦ Data sheet |
| Arus masukan ¦ Input current | $\frac{I_C}\beta$ | 47 nA | 80 nA |
| Penguatan ¦ Gain | $G_{m1}R_1G_{m2}R_2$ | $2.4\cdot10^5$ | $2\cdot10^5$ |
| Frekuensi penguatan satu ¦ Unity-gain frequency | $\frac{G_{m1}}{2\pi C_c}$ | 0.97 MHz | 1 MHz |
| Slew rate | $\frac I{C_c}$ | 0.63 V/µs | 0.5 V/µs |
# Tantangan ¦ Challenges
{ Berapa frekuensi tertinggi sinus beramplitudo 14 V yang bisa dikeluarkan 741 tanpa cacat? Bandingkan dengan lebar pita sinyal kecilnya sebagai pengikut tegangan. Lalu buktikan bahwa amplitudo terbesar tanpa pembatasan slew rate di $f_u$ adalah $4V_t$. ¦ What is the highest frequency of a sine of amplitude 14 V that the 741 can deliver undistorted? Compare it with its small-signal bandwidth as a voltage follower. Then prove that the largest amplitude without slew-rate limiting at $f_u$ is $4V_t$.
. **Langkah 1: kemiringan terbesar.** Sinus beramplitudo $A$ punya kemiringan terbesar $A\omega$, yang tidak boleh melebihi $SR$. ¦ **Step 1: the largest slope.** A sine of amplitude $A$ has a largest slope $A\omega$, which must not exceed $SR$.
. **Langkah 2: ayunan penuh.** $\frac{0.63\cdot10^6}{2\pi\cdot14} = 7.2$ kHz, padahal lebar pita sinyal kecilnya 0.97 MHz. ¦ **Step 2: full swing.** $\frac{0.63\cdot10^6}{2\pi\cdot14} = 7.2$ kHz, although the small-signal bandwidth is 0.97 MHz.
. **Langkah 3: di $f_u$.** $A\omega_u \le SR$ memberi $A \le \frac{SR}{\omega_u} = 4V_t$, sekitar 0.1 V. $\blacksquare$ ¦ **Step 3: at $f_u$.** $A\omega_u \le SR$ gives $A \le \frac{SR}{\omega_u} = 4V_t$, about 0.1 V. $\blacksquare$
}
{ Pada frekuensi berapa kutub pertama loop terbuka 741? Hitung dengan dua cara, yaitu dari $f_u$ dan penguatannya, dan dari kapasitansi Miller. ¦ At which frequency is the first open-loop pole of the 741? Compute it two ways, from $f_u$ and the gain, and from the Miller capacitance.
. **Cara 1.** Setelah kutub pertama, penguatannya turun sebanding dengan frekuensi, sehingga $\frac{0.97\ \text{MHz}}{2.41\cdot10^5} = 4.0$ Hz. ¦ **Way 1.** Beyond the first pole the gain falls in proportion to the frequency, so $\frac{0.97\ \text{MHz}}{2.41\cdot10^5} = 4.0$ Hz.
. **Cara 2.** Menurut efek Miller, $C_c$ di masukan tahap kedua tampak sebesar $30\ \text{pF}\cdot528 = 15.8$ nF. Ia melihat 2.50 MΩ, sehingga $\frac{1}{2\pi\cdot0.0396\ \text{s}} = 4.0$ Hz. $\blacksquare$ ¦ **Way 2.** By the Miller effect, $C_c$ looks like $30\ \text{pF}\cdot528 = 15.8$ nF at the input of the second stage. It sees 2.50 MΩ, so $\frac{1}{2\pi\cdot0.0396\ \text{s}} = 4.0$ Hz. $\blacksquare$
. **Artinya.** Kapasitor 15.8 nF yang sebenarnya akan memerlukan lebih banyak silikon daripada seluruh chipnya. ¦ **What it means.** A real 15.8 nF capacitor would need more silicon than the whole chip.
}
{ Resistor $R_E$ ditambahkan di kedua emitor sebuah pasangan BJT biasa dengan arus ekor $I$. Nilai $C_c$ disesuaikan supaya $\omega_u$ tidak berubah. Buktikan bahwa slew rate-nya naik $1 + g_mR_E$ kali. Apa harganya? ¦ Resistors $R_E$ are added in both emitters of an ordinary BJT pair with tail current $I$. The value of $C_c$ is adjusted so that $\omega_u$ stays the same. Prove that the slew rate rises by a factor $1 + g_mR_E$. What is the price?
. **Langkah 1.** Resistor itu menurunkan $G_m$ sebanyak $1+g_mR_E$ kali. Karena $\omega_u=\frac{G_m}{C_c}$ harus tetap, $C_c$ juga turun sebanyak itu. ¦ **Step 1.** The resistors lower $G_m$ by a factor $1+g_mR_E$. Since $\omega_u=\frac{G_m}{C_c}$ must stay the same, $C_c$ falls by the same factor.
. **Langkah 2.** Arus ekornya tidak berubah, sehingga $\frac{I}{C_c}$ naik sebanyak $1+g_mR_E$ kali. $\blacksquare$ ¦ **Step 2.** The tail current does not change, so $\frac{I}{C_c}$ rises by a factor $1+g_mR_E$. $\blacksquare$
. **Harganya.** Kedua resistor menambah derau termal dengan rapat $2\cdot4kTR_E$ di masukan. Ketidakcocokan keduanya juga menambah tegangan offset. ¦ **The price.** The two resistors add thermal noise with a density $2\cdot4kTR_E$ at the input. Their mismatch also adds offset voltage.
}
? Mengapa kapasitor kompensasi 741 cukup sebesar 30 pF? ¦ Why is a compensation capacitor of only 30 pF enough in the 741?
+ Karena penguatan tahap keduanya mengalikan kapasitansinya ¦ Because the gain of the second stage multiplies its capacitance
- Karena frekuensi kerjanya tinggi ¦ Because its operating frequency is high
- Karena catunya 30 V ¦ Because its supply is 30 V
- Karena $\beta$ transistornya besar ¦ Because the $\beta$ of its transistors is large
^ Ini efek Miller, yang di sini dipakai dengan sengaja. ¦ This is the Miller effect, used here on purpose.
? Kapasitor $C_c$ diganti menjadi 15 pF. Apa yang terjadi pada $f_u$ dan slew rate? ¦ The capacitor $C_c$ is changed to 15 pF. What happens to $f_u$ and the slew rate?
+ Keduanya menjadi dua kali ¦ Both double
- Keduanya menjadi setengah ¦ Both halve
- $f_u$ menjadi dua kali dan slew rate tetap ¦ $f_u$ doubles and the slew rate stays the same
- Slew rate menjadi dua kali dan $f_u$ tetap ¦ The slew rate doubles and $f_u$ stays the same
^ Keduanya berbanding terbalik dengan $C_c$. Tetapi margin fasenya berkurang. ¦ Both are inversely proportional to $C_c$. But the phase margin gets smaller.
? Ke mana arus masukan 741 mengalir? ¦ Where does the input current of the 741 go?
+ Ke basis transistor NPN masukannya ¦ Into the bases of its NPN input transistors
- Ke gerbang MOSFET ¦ Into the gates of MOSFETs
- Ke resistor 39 kΩ ¦ Into the 39 kΩ resistor
- Ke kapasitor $C_c$ ¦ Into the capacitor $C_c$
^ Besarnya $\frac{I_C}\beta$. ¦ It equals $\frac{I_C}\beta$.
? Suhu mutlak chip naik 10% sedangkan arus ekornya tetap. Apa yang terjadi pada $f_u$? ¦ The absolute temperature of the chip rises by 10% while the tail current stays constant. What happens to $f_u$?
+ $f_u$ turun sekitar 9% ¦ $f_u$ falls by about 9%
- $f_u$ naik 10% ¦ $f_u$ rises by 10%
- $f_u$ tetap ¦ $f_u$ is unchanged
- $f_u$ turun 20% ¦ $f_u$ falls by 20%
^ $G_m$ sebanding dengan $\frac{I}{T}$, dan $\frac1{1.1}=0.91$. ¦ $G_m$ is proportional to $\frac{I}{T}$, and $\frac1{1.1}=0.91$.
? Sebuah op-amp punya pasangan masukan FET dengan $V_{ov} = 0.4$ V dan $f_u = 1$ MHz. Berapa slew rate-nya? ¦ An op-amp has a FET input pair with $V_{ov} = 0.4$ V and $f_u = 1$ MHz. What is its slew rate?
+ 2.5 V/µs
- 0.4 V/µs
- 0.65 V/µs
- 25 V/µs
^ $SR=\omega_uV_{ov}$. Inilah alasan op-amp dengan masukan JFET lebih cepat untuk sinyal besar. ¦ $SR=\omega_uV_{ov}$. This is why op-amps with JFET inputs are faster for large signals.
? Bagaimana pembatas arus keluaran 741 bekerja? ¦ How does the output current limit of the 741 work?
+ Sebuah resistor kecil menyalakan transistor lain kalau tegangannya mencapai sekitar 0.6 V ¦ A small resistor turns on another transistor when its voltage reaches about 0.6 V
- Sebuah sekring putus ¦ A fuse blows
- Sebuah kapasitor menahan arusnya ¦ A capacitor holds back the current
- Sebuah rangkaian digital mematikan keluarannya ¦ A digital circuit turns the output off
^ Resistornya 27 Ω, sehingga arus sekitar 25 mA memberi $27\cdot0.025 \approx 0.65$ V. ¦ The resistor is 27 Ω, so a current of about 25 mA gives $27\cdot0.025 \approx 0.65$ V.
`),

lesson('ss-kompensasi', 'ss-opamp', 'Kompensasi ¦ Compensation', 'Bab ini merancang kapasitor kompensasi op-amp dua tahap, menghapus nol di setengah bidang kanan dengan sebuah resistor, dan menjelaskan ekor lambat yang tidak terlihat di diagram Bode. ¦ This chapter designs the compensation capacitor of a two-stage op-amp, removes the right-half-plane zero with a resistor, and explains the slow tail that a Bode plot does not show.', String.raw`
. Op-amp hampir selalu dipakai dengan umpan balik. Setiap tahap di dalamnya punya [kutub](#/electronics/lessons/dv-frekuensi), dan setiap kutub memperlambat sinyal, sehingga fasenya tertinggal sampai 90°. Kalau ketertinggalan totalnya mencapai 180° selagi penguatan loopnya masih 1 atau lebih, umpan balik negatifnya berubah menjadi positif, dan rangkaiannya berosilasi. ¦ An op-amp is almost always used with feedback. Each stage inside it has a [pole](#/electronics/lessons/dv-frekuensi), and each pole slows the signal, so that its phase lags by up to 90°. If the total lag reaches 180° while the loop gain is still 1 or more, the negative feedback turns positive, and the circuit oscillates.
: Margin fase $PM$ ¦ Phase margin $PM$ :: 180° dikurangi ketertinggalan fase di frekuensi tempat penguatan loopnya sama dengan 1. Margin yang kecil berarti respons langkahnya berdering, dan margin nol berarti osilasi. Lihat [umpan balik](#/circuits/lessons/umpan-balik). ¦ 180° minus the phase lag at the frequency where the loop gain equals 1. A small margin means that the step response rings, and a zero margin means oscillation. See [feedback](#/circuits/lessons/umpan-balik).
: Kompensasi ¦ Compensation :: pengaturan kutub dan nol sebuah penguat dengan sengaja, supaya margin fasenya cukup saat diberi umpan balik. ¦ the deliberate placing of an amplifier's poles and zeros so that it has enough phase margin under feedback.
. Op-amp dua tahap memakai kapasitor $C_c$ di antara masukan dan keluaran tahap keduanya, seperti di [741](#/electronics/lessons/ss-741). Efek Miller membuat kutub pertama sangat rendah, dan $C_c$ juga mendorong kutub keduanya ke frekuensi yang lebih tinggi. Bab respons frekuensi menamai ini pemisahan kutub. Dengan $g_{m1}$ dan $g_{m2}$ transkonduktansi kedua tahap dan $C_L$ kapasitansi beban, hasilnya: ¦ A two-stage op-amp uses a capacitor $C_c$ between the input and output of its second stage, as in the [741](#/electronics/lessons/ss-741). The Miller effect makes the first pole very low, and $C_c$ also pushes the second pole to a higher frequency. The chapter on frequency response called this pole splitting. With $g_{m1}$ and $g_{m2}$ the transconductances of the two stages and $C_L$ the load capacitance, the result is:
| Besaran ¦ Quantity | Nilai ¦ Value |
| Frekuensi penguatan satu ¦ Unity-gain frequency | $\omega_u = \frac{g_{m1}}{C_c}$ |
| Kutub kedua ¦ Second pole | $p_2 \approx \frac{g_{m2}}{C_L}$ |
| Nol di setengah bidang kanan ¦ Right-half-plane zero | $z = \frac{g_{m2}}{C_c}$ |
# Margin fase ¦ Phase margin
: Nol di setengah bidang kanan ¦ Right-half-plane zero :: faktor $1-\frac sz$ di pembilang fungsi transfer. Besarnya naik dengan frekuensi seperti nol biasa, tetapi fasenya **tertinggal** seperti sebuah kutub. ¦ a factor $1-\frac sz$ in the numerator of a transfer function. Its magnitude rises with frequency like that of an ordinary zero, but its phase **lags** like that of a pole.
. Nol itu muncul karena $C_c$ juga meneruskan sinyal langsung ke depan, dari masukan ke keluaran tahap kedua. Pada $s = z$ arus $sC_cv$ yang lewat kapasitor tepat sama dengan arus transistor $g_{m2}v$ dan menghapusnya. ¦ The zero arises because $C_c$ also passes the signal directly forwards, from the input to the output of the second stage. At $s = z$ the capacitor current $sC_cv$ exactly equals the transistor current $g_{m2}v$ and cancels it.
{! Untuk op-amp yang dipakai sebagai pengikut tegangan, margin fasenya $PM = 90° - \arctan\frac{\omega_u}{p_2} - \arctan\frac{\omega_u}{z}$. ¦ For an op-amp used as a voltage follower, the phase margin is $PM = 90° - \arctan\frac{\omega_u}{p_2} - \arctan\frac{\omega_u}{z}$.
. **Asumsi:** kutub pertamanya jauh di bawah $\omega_u$, dan penguatan loopnya masih hampir tepat 1 di $\omega_u$. ¦ **Assumption:** the first pole lies far below $\omega_u$, and the loop gain is still almost exactly 1 at $\omega_u$.
. **Langkah 1: penguatan loopnya.** Pada pengikut, seluruh keluaran diumpan balik. Jauh di atas kutub pertama, op-amp berperilaku seperti integrator $\frac{\omega_u}s$, sehingga $L = \frac{\omega_u}{s}\cdot\frac{1 - s/z}{1 + s/p_2}$. ¦ **Step 1: the loop gain.** In a follower the whole output is fed back. Far above the first pole the op-amp behaves like an integrator $\frac{\omega_u}s$, so $L = \frac{\omega_u}{s}\cdot\frac{1 - s/z}{1 + s/p_2}$.
. **Langkah 2: jumlahkan fasenya di $\omega_u$.** Integratornya memberi $-90°$. Kutub keduanya memberi $-\arctan\frac{\omega_u}{p_2}$. Faktor $1 - \frac{j\omega_u}{z}$ juga memberi $-\arctan\frac{\omega_u}z$. Tambahkan 180°. $\blacksquare$ ¦ **Step 2: add the phases at $\omega_u$.** The integrator gives $-90°$. The second pole gives $-\arctan\frac{\omega_u}{p_2}$. The factor $1 - \frac{j\omega_u}{z}$ gives $-\arctan\frac{\omega_u}z$ as well. Add 180°. $\blacksquare$
. **Artinya.** Nol di setengah bidang kanan merugikan dua kali. Ia menahan penguatannya tetap besar **dan** mengurangi fasenya. ¦ **What it means.** A right-half-plane zero hurts twice. It keeps the gain large **and** takes away phase.
. **Batas berlakunya:** kalau $p_2$ atau $z$ dekat dengan $\omega_u$, frekuensi tempat $|L|=1$ bergeser dan harus dihitung ulang. ¦ **Where it stops:** if $p_2$ or $z$ is close to $\omega_u$, the frequency at which $|L|=1$ shifts and must be computed again.
}
{= Rancang op-amp dengan $C_L = 2$ pF, $C_c = 1$ pF, $f_u = 100$ MHz, dan $PM = 60°$. Berapa $g_{m1}$ dan $g_{m2}$? ¦ Design an op-amp with $C_L = 2$ pF, $C_c = 1$ pF, $f_u = 100$ MHz and $PM = 60°$. What are $g_{m1}$ and $g_{m2}$?
. **Tahap pertama.** $g_{m1} = \omega_uC_c = 0.628$ mS. ¦ **The first stage.** $g_{m1} = \omega_uC_c = 0.628$ mS.
. **Letak kutub keduanya.** Karena $C_L=2C_c$, $z = 2p_2$. Dengan $r=\frac{p_2}{\omega_u}$, syaratnya $\arctan\frac1r + \arctan\frac{1}{2r} = 30°$, yang memberi $r = 2.78$. ¦ **The position of the second pole.** Since $C_L=2C_c$, $z = 2p_2$. With $r=\frac{p_2}{\omega_u}$, the condition is $\arctan\frac1r + \arctan\frac{1}{2r} = 30°$, which gives $r = 2.78$.
. **Tahap kedua.** $g_{m2} = 2.78\,\omega_uC_L = 3.49$ mS, lebih dari lima kali $g_{m1}$. Sebagian besar arus op-amp ini karena itu dipakai hanya untuk mendorong $p_2$ menjauh. ¦ **The second stage.** $g_{m2} = 2.78\,\omega_uC_L = 3.49$ mS, more than five times $g_{m1}$. Most of the op-amp's current is therefore spent only on pushing $p_2$ away.
}
# Menghapus nolnya ¦ Removing the zero
{! Resistor $R_z$ yang dipasang seri dengan $C_c$ memindahkan nolnya ke $z = \frac{1}{C_c\left(\frac{1}{g_{m2}} - R_z\right)}$. Pada $R_z = \frac{1}{g_{m2}}$ nol itu pergi ke tak hingga. ¦ A resistor $R_z$ in series with $C_c$ moves the zero to $z = \frac{1}{C_c\left(\frac{1}{g_{m2}} - R_z\right)}$. At $R_z = \frac{1}{g_{m2}}$ that zero goes to infinity.
. **Asumsi:** $R_z$ jauh lebih kecil daripada hambatan di kedua ujung $C_c$. ¦ **Assumption:** $R_z$ is much smaller than the resistances at the two ends of $C_c$.
. **Langkah 1: arti sebuah nol.** Pada nolnya, $v_o = 0$ walaupun tegangan masukan tahap kedua $v_1 \ne 0$. Arus lewat $C_c$ dan $R_z$ karena itu harus sama dengan arus transistornya. ¦ **Step 1: what a zero means.** At the zero, $v_o = 0$ although the input voltage of the second stage $v_1 \ne 0$. The current through $C_c$ and $R_z$ must therefore equal the transistor current.
. **Langkah 2: tuliskan dan selesaikan.** $\frac{v_1}{R_z + 1/(sC_c)} = g_{m2}v_1$, sehingga $R_z+\frac1{sC_c}=\frac1{g_{m2}}$. Selesaikan untuk $s$. $\blacksquare$ ¦ **Step 2: write it down and solve.** $\frac{v_1}{R_z + 1/(sC_c)} = g_{m2}v_1$, so $R_z+\frac1{sC_c}=\frac1{g_{m2}}$. Solve for $s$. $\blacksquare$
. **Artinya.** Dalam praktik $R_z$ dibuat dari sebuah transistor di daerah triode dengan bias yang sama. Nilainya lalu mengikuti $\frac{1}{g_{m2}}$ di semua suhu. ¦ **What it means.** In practice $R_z$ is made from a transistor in the triode region on the same bias. Its value then follows $\frac{1}{g_{m2}}$ at all temperatures.
. **Batas berlakunya:** $R_z$ yang lebih besar memindahkan nolnya ke setengah bidang **kiri**, dan nol itu bisa ditaruh tepat di atas $p_2$. Kelihatannya menguntungkan, tetapi kalau keduanya tidak tepat sama, muncul ekor lambat yang dibahas di tantangan pertama. ¦ **Where it stops:** a larger $R_z$ moves the zero to the **left** half-plane, where it can be placed right on top of $p_2$. That looks attractive, but if the two are not exactly equal, the slow tail of the first challenge appears.
}
{= Rancangan tadi diberi $R_z = \frac{1}{g_{m2}}$. Berapa $g_{m2}$ yang diperlukan sekarang? ¦ The design above is given $R_z = \frac{1}{g_{m2}}$. What $g_{m2}$ does it need now?
. **Letak kutubnya.** Tinggal satu suku: $\arctan\frac{\omega_u}{p_2} = 30°$, sehingga $p_2 = 1.73\,\omega_u$. ¦ **The position of the pole.** Only one term is left: $\arctan\frac{\omega_u}{p_2} = 30°$, so $p_2 = 1.73\,\omega_u$.
. **Hasilnya.** $g_{m2} = 1.73\,\omega_uC_L=2.18$ mS dan $R_z = 459$ Ω. Untuk $\frac{g_m}I$ yang sama, satu resistor ini menghemat 38% arus tahap kedua. ¦ **The result.** $g_{m2} = 1.73\,\omega_uC_L=2.18$ mS and $R_z = 459$ Ω. At the same $\frac{g_m}I$, this one resistor saves 38% of the second stage's current.
}
& ss-langkah Respons langkah pengikut dengan $C_L = 2C_c$. Geser perbandingan $\frac{g_{m2}}{g_{m1}}$, dan bandingkan dengan rangkaian yang nolnya dihapus. ¦ Step response of the follower with $C_L = 2C_c$. Slide the ratio $\frac{g_{m2}}{g_{m1}}$, and compare with the circuit whose zero is removed.
# Ringkasan ¦ Summary
| Konsep ¦ Concept | Hasil ¦ Result |
| Margin fase pengikut ¦ Phase margin of a follower | $90° - \arctan\frac{\omega_u}{p_2} - \arctan\frac{\omega_u}{z}$ |
| Resistor penghapus nol ¦ Resistor that removes the zero | $R_z=\frac1{g_{m2}}$ |
| Syarat untuk 60° tanpa nol ¦ Condition for 60° without the zero | $p_2=1.73\,\omega_u$ |
| Pasangan kutub-nol yang berdekatan ¦ Closely spaced pole-zero pair | respons langkah dengan ekor lambat ¦ a step response with a slow tail |
# Tantangan ¦ Challenges
{ **Ekor lambat.** Sebuah loop punya penguatan $\frac{\omega_u}{s}\cdot\frac{1+s/z}{1+s/p}$ dengan nol dan kutub yang berdekatan, $z \approx p \ll \omega_u$. Buktikan bahwa respons langkah loop tertutupnya punya sisa $\approx\frac{z}{\omega_u}\left(1-\frac zp\right)e^{-zt}$. Hitung waktu sampai galatnya 0.01% untuk $f_u = 100$, $f_z = 1$, dan $f_p = 1.1$ MHz, lalu bandingkan dengan loop tanpa pasangan itu. ¦ **The slow tail.** A loop has the gain $\frac{\omega_u}{s}\cdot\frac{1+s/z}{1+s/p}$ with a zero and a pole close together, $z \approx p \ll \omega_u$. Prove that the closed-loop step response has a remainder $\approx\frac{z}{\omega_u}\left(1-\frac zp\right)e^{-zt}$. Find the time to an error of 0.01% for $f_u = 100$, $f_z = 1$ and $f_p = 1.1$ MHz, and compare it with a loop without that pair.
. **Langkah 1: kutub loop tertutup di dekat $-z$.** Persamaannya $s(1+\frac sp) + \omega_u(1+\frac sz) = 0$. Masukkan $s = -z + \delta$ dengan $\delta$ kecil: $\delta \approx \frac{z^2}{\omega_u}\left(1-\frac zp\right)$. ¦ **Step 1: the closed-loop pole near $-z$.** The equation is $s(1+\frac sp) + \omega_u(1+\frac sz) = 0$. Put in $s = -z + \delta$ with small $\delta$: $\delta \approx \frac{z^2}{\omega_u}\left(1-\frac zp\right)$.
. **Langkah 2: besar sukunya.** Residu $\frac{H}{s}$ di kutub itu $\approx\frac{\omega_u\delta/z}{-z\cdot\omega_u/z} = -\frac\delta z$. Itulah koefisien $e^{-zt}$, dengan tanda yang menunjukkan bahwa keluarannya masih kurang. $\blacksquare$ ¦ **Step 2: the size of its term.** The residue of $\frac{H}{s}$ at that pole is $\approx\frac{\omega_u\delta/z}{-z\cdot\omega_u/z} = -\frac\delta z$. That is the coefficient of $e^{-zt}$, and its sign shows that the output is still too low. $\blacksquare$
. **Langkah 3: angkanya.** Sisanya mulai dari $9.1\cdot10^{-4}$ dan harus turun 9.1 kali. Dengan konstanta waktu 159 ns itu memerlukan $\ln9.1$ konstanta waktu, yaitu **0.35 µs**. Tanpa pasangan itu cukup $\frac{\ln10^4}{\omega_u} = 15$ ns. ¦ **Step 3: the numbers.** The remainder starts at $9.1\cdot10^{-4}$ and must fall 9.1 times. With a time constant of 159 ns that takes $\ln9.1$ time constants, **0.35 µs**. Without the pair, $\frac{\ln10^4}{\omega_u} = 15$ ns is enough.
. **Artinya.** Di diagram Bode kedua loop itu hampir tidak bisa dibedakan. ¦ **What it means.** On a Bode plot the two loops can hardly be told apart.
}
{ **Beban kapasitif.** Sebuah 741 sebagai pengikut menggerakkan kabel berkapasitansi 10 nF lewat hambatan keluarannya sendiri, 75 Ω. Di mana kutub tambahannya, dan berapa margin fase yang hilang di 1 MHz? Mengapa resistor 50 Ω yang dipasang seri di keluaran, di luar loop, menolong? ¦ **A capacitive load.** A 741 follower drives a cable of 10 nF through its own output resistance of 75 Ω. Where is the extra pole, and how much phase margin is lost at 1 MHz? Why does a 50 Ω resistor in series with the output, outside the loop, help?
. **Langkah 1: tanpa resistor.** Kutubnya $\frac{1}{2\pi\cdot75\cdot10^{-8}} = 212$ kHz. Di 1 MHz fase yang hilang $\arctan4.7 = 78°$, sehingga rangkaiannya hampir berosilasi. ¦ **Step 1: without the resistor.** The pole is at $\frac{1}{2\pi\cdot75\cdot10^{-8}} = 212$ kHz. At 1 MHz the phase lost is $\arctan4.7 = 78°$, so the circuit almost oscillates.
. **Langkah 2: dengan resistor.** Umpan baliknya kini melihat kutub di $\frac{1}{2\pi\cdot125\ \Omega\cdot C}$, 127 kHz, dan **nol** di $\frac{1}{2\pi\cdot50\ \Omega\cdot C}$, 318 kHz. Fase yang hilang tinggal $\arctan7.9 - \arctan3.1 = 11°$. ¦ **Step 2: with the resistor.** The feedback now sees a pole at $\frac{1}{2\pi\cdot125\ \Omega\cdot C}$, 127 kHz, and a **zero** at $\frac{1}{2\pi\cdot50\ \Omega\cdot C}$, 318 kHz. Only $\arctan7.9 - \arctan3.1 = 11°$ of phase is lost.
. **Artinya.** Di frekuensi tinggi kabel itu praktis hubung singkat, dan resistor seri menjaga supaya keluaran op-amp tetap melihat hambatan. ¦ **What it means.** At high frequencies the cable is practically a short circuit, and the series resistor makes sure that the op-amp output still sees a resistance.
}
{ **Margin fase mana yang tercepat?** Untuk loop $\frac{\omega_u}{s(1+s/p_2)}$, buktikan bahwa faktor redaman loop tertutupnya $\zeta = \frac12\sqrt{\frac{p_2}{\omega_u}}$. Mengapa $\frac{p_2}{\omega_u} = 4$ istimewa, dan mengapa orang tetap memilih $PM$ sekitar 65°? ¦ **Which phase margin is fastest?** For the loop $\frac{\omega_u}{s(1+s/p_2)}$, prove that the closed-loop damping ratio is $\zeta = \frac12\sqrt{\frac{p_2}{\omega_u}}$. Why is $\frac{p_2}{\omega_u} = 4$ special, and why do people still choose a $PM$ of about 65°?
. **Langkah 1: persamaan karakteristiknya.** $s^2 + p_2s + \omega_up_2 = 0$. Bandingkan dengan bentuk baku $s^2+2\zeta\omega_0s+\omega_0^2$: $\omega_0 = \sqrt{\omega_up_2}$ dan $2\zeta\omega_0 = p_2$. $\blacksquare$ ¦ **Step 1: the characteristic equation.** $s^2 + p_2s + \omega_up_2 = 0$. Compare with the standard form $s^2+2\zeta\omega_0s+\omega_0^2$: $\omega_0 = \sqrt{\omega_up_2}$ and $2\zeta\omega_0 = p_2$. $\blacksquare$
. **Langkah 2: perbandingan 4.** Di sana $\zeta=1$, yaitu redaman kritis. Respons langkahnya tidak melewati nilai akhirnya. ¦ **Step 2: the ratio 4.** There $\zeta=1$, which is critical damping. The step response does not overshoot its final value.
. **Langkah 3: mengapa lebih kecil.** Lewatan yang lebih kecil daripada galat yang diizinkan tidak merugikan. Untuk galat 1%, $\zeta = 0.83$, yaitu $\frac{p_2}{\omega_u} = 2.7$, mencapai nilai akhirnya lebih cepat daripada $\zeta=1$. ¦ **Step 3: why smaller.** An overshoot smaller than the allowed error does no harm. For an error of 1%, $\zeta = 0.83$, which is $\frac{p_2}{\omega_u} = 2.7$, reaches the final value sooner than $\zeta=1$.
}
? Sebuah nol di setengah bidang kanan berada tepat di $\omega_u$. Berapa fase yang hilang karenanya? ¦ A right-half-plane zero lies exactly at $\omega_u$. How much phase does it cost?
+ 45°
- 0°
- 90°
- Tidak ada, fasenya bertambah 45° ¦ None, it adds 45° of phase
^ Nilainya $\arctan1$. Nol di setengah bidang **kiri** justru menambah 45°. ¦ It is $\arctan1$. A zero in the **left** half-plane would add 45° instead.
? Kapasitansi beban $C_L$ sebuah op-amp dua tahap digandakan. Apa akibatnya? ¦ The load capacitance $C_L$ of a two-stage op-amp doubles. What is the result?
+ $p_2$ menjadi setengah dan margin fasenya turun ¦ $p_2$ halves and the phase margin falls
- $f_u$ menjadi setengah ¦ $f_u$ halves
- Margin fasenya naik ¦ The phase margin rises
- Tidak ada yang berubah ¦ Nothing changes
^ Di op-amp satu tahap akibatnya terbalik. Beban menurunkan $f_u$ dan menambah margin fasenya. ¦ In a single-stage op-amp the effect is reversed. The load lowers $f_u$ and increases the phase margin.
? Op-amp yang sama dipakai sebagai penguat tak membalik dengan penguatan 10. Bagaimana margin fasenya dibandingkan dengan pengikut? ¦ The same op-amp is used as a non-inverting amplifier with a gain of 10. How does its phase margin compare with that of a follower?
+ Lebih besar ¦ It is larger
- Lebih kecil ¦ It is smaller
- Sama ¦ It is the same
- Nol ¦ It is zero
^ Penguatan loopnya mencapai 1 di sekitar $\frac{f_u}{10}$, jauh di bawah $p_2$. Pengikut adalah kasus yang terburuk. ¦ Its loop gain reaches 1 at about $\frac{f_u}{10}$, far below $p_2$. The follower is the worst case.
? Tahap kedua sebuah op-amp punya $g_{m2} = 4$ mS. Berapa $R_z$ yang menghapus nolnya? ¦ The second stage of an op-amp has $g_{m2} = 4$ mS. Which $R_z$ removes the zero?
+ 250 Ω
- 4 kΩ
- 25 Ω
- 1 kΩ
^ $R_z=\frac{1}{g_{m2}}$. ¦ $R_z=\frac{1}{g_{m2}}$.
? Sebuah loop punya $p_2 = 1.73\omega_u$ dan tidak punya nol. Berapa margin fasenya? ¦ A loop has $p_2 = 1.73\omega_u$ and no zero. What is its phase margin?
+ 60°
- 30°
- 45°
- 76°
^ $90° - \arctan\frac{1}{1.73}=90°-30°$. ¦ $90° - \arctan\frac{1}{1.73}=90°-30°$.
? Sebuah op-amp 100 MHz punya pasangan kutub dan nol yang berdekatan di sekitar 1 MHz. Di pengukuran mana pasangan itu paling jelas terlihat? ¦ A 100 MHz op-amp has a closely spaced pole and zero near 1 MHz. In which measurement does that pair show most clearly?
+ Waktu sampai keluarannya tepat pada 0.01% ¦ The time for the output to settle to 0.01%
- Besar penguatan di diagram Bode ¦ The gain magnitude on a Bode plot
- Arus catunya ¦ The supply current
- Tegangan offsetnya ¦ The offset voltage
^ Ekornya kecil, tetapi hilang dengan sangat lambat. ¦ The tail is small, but it dies away very slowly.
`),

lesson('ss-tia', 'ss-opamp', 'Penguat transimpedansi ¦ Transimpedance amplifiers', 'Bab ini membahas penguat yang mengubah arus kecil dari dioda foto menjadi tegangan, yaitu kestabilannya, lebar pitanya, dan deraunya. ¦ This chapter covers the amplifier that turns the small current of a photodiode into a voltage: its stability, its bandwidth and its noise.', String.raw`
. Dioda foto mengubah cahaya menjadi arus, seperti [sel surya](#/electronics/lessons/dv-surya). Di penerima serat optik, kamera, dan alat pengukur denyut nadi, arus itu sering hanya beberapa nanoampere. Untuk mengolahnya lebih lanjut, kita memerlukan tegangan. ¦ A photodiode turns light into a current, like a [solar cell](#/electronics/lessons/dv-surya). In fibre-optic receivers, cameras and pulse sensors that current is often only a few nanoamperes. To process it further we need a voltage.
. Cara termudah adalah mengalirkannya lewat sebuah resistor. Tetapi dioda itu sendiri punya kapasitansi. Resistor 100 kΩ dengan kapasitansi 10 pF hanya memberi lebar pita $\frac1{2\pi RC}=160$ kHz. Resistor yang lebih kecil lebih cepat, tetapi tegangannya juga lebih kecil. ¦ The easiest way is to send it through a resistor. But the diode itself has capacitance. A 100 kΩ resistor with 10 pF gives a bandwidth of only $\frac1{2\pi RC}=160$ kHz. A smaller resistor is faster, but its voltage is smaller too.
. Op-amp menyelesaikan masalah ini. Masukan pembaliknya hampir tidak bergerak (ground semu), sehingga kapasitansi dioda hampir tidak perlu diisi dan dikosongkan. ¦ An op-amp solves this problem. Its inverting input hardly moves (a virtual ground), so the diode capacitance hardly needs to be charged and discharged.
: Penguat transimpedansi (TIA) ¦ Transimpedance amplifier (TIA) :: penguat yang masukannya arus dan keluarannya tegangan. Perbandingannya, $Z=\frac{v_o}i$, disebut transimpedansi, dalam ohm. ¦ an amplifier whose input is a current and whose output is a voltage. Their ratio, $Z=\frac{v_o}i$, is called the transimpedance, in ohms.
@ skema/ssTia Arus dioda dipaksa mengalir lewat resistor umpan balik $R_F$, sehingga $v_o=-iR_F$. $C_T$ menyatakan semua kapasitansi di simpul masukan. ¦ The diode current is forced through the feedback resistor $R_F$, so that $v_o=-iR_F$. $C_T$ stands for all the capacitance at the input node.
# Kestabilan ¦ Stability
. Umpan balik lewat $R_F$ dan $C_T$ membentuk sebuah kutub di dalam loop. Bersama kutub op-ampnya, loop itu punya dua kutub dan cenderung berdering. Kapasitor kecil $C_F$ yang paralel dengan $R_F$ meredamnya. ¦ The feedback through $R_F$ and $C_T$ forms a pole inside the loop. Together with the op-amp's own pole the loop has two poles and tends to ring. A small capacitor $C_F$ in parallel with $R_F$ damps it.
{! Untuk op-amp dengan penguatan $A = \frac{\omega_u}{s}$, $Z = \frac{-R_F}{1 + s\left(R_FC_F + \frac{1}{\omega_u}\right) + \frac{s^2R_FC_T}{\omega_u}}$, dengan $C_T$ sudah termasuk $C_F$. Frekuensi alaminya $\omega_0 = \sqrt{\frac{\omega_u}{R_FC_T}}$. ¦ For an op-amp with gain $A = \frac{\omega_u}{s}$, $Z = \frac{-R_F}{1 + s\left(R_FC_F + \frac{1}{\omega_u}\right) + \frac{s^2R_FC_T}{\omega_u}}$, where $C_T$ includes $C_F$. The natural frequency is $\omega_0 = \sqrt{\frac{\omega_u}{R_FC_T}}$.
. **Asumsi:** op-ampnya punya satu kutub, sehingga di atasnya penguatannya $\frac{\omega_u}s$. Hambatan dalam diodanya jauh lebih besar daripada $R_F$. ¦ **Assumption:** the op-amp has one pole, above which its gain is $\frac{\omega_u}s$. The internal resistance of the diode is much larger than $R_F$.
. **Langkah 1: hukum arus Kirchhoff di masukan.** Dengan $v_-$ tegangan simpul masukannya, $i = v_-\left(\frac{1}{R_F} + sC_T\right) - v_o\left(\frac{1}{R_F} + sC_F\right)$. ¦ **Step 1: Kirchhoff's current law at the input.** With $v_-$ the voltage of the input node, $i = v_-\left(\frac{1}{R_F} + sC_T\right) - v_o\left(\frac{1}{R_F} + sC_F\right)$.
. **Langkah 2: op-ampnya.** $v_o=-Av_-$, sehingga $v_- = -\frac{sv_o}{\omega_u}$. Masukkan dan kumpulkan suku-sukunya: ¦ **Step 2: the op-amp.** $v_o=-Av_-$, so $v_- = -\frac{sv_o}{\omega_u}$. Insert it and collect the terms:
= i = -\frac{v_o}{R_F}\left[1 + sR_FC_F + \frac{s}{\omega_u}(1 + sR_FC_T)\right] \qquad\blacksquare
. **Artinya.** Tanpa $C_F$, faktor mutu rangkaian [orde dua](#/circuits/lessons/orde-dua) ini adalah $Q = \frac{\omega_u}{\omega_0}$, sering di atas 20. Keluarannya lalu berdering lama, dan sedikit ketertinggalan fase tambahan membuatnya berosilasi. $C_F$ menambah suku $s$ yang meredam deringan itu. ¦ **What it means.** Without $C_F$, the quality factor of this [second-order](#/circuits/lessons/orde-dua) circuit is $Q = \frac{\omega_u}{\omega_0}$, often above 20. The output then rings for a long time, and a little extra phase lag makes it oscillate. $C_F$ adds the $s$ term that damps this ringing.
. **Batas berlakunya:** kutub kedua op-amp mengurangi margin fasenya lagi. Karena itu $C_F$ dalam praktik dipilih sedikit lebih besar daripada hasil hitungannya. ¦ **Where it stops:** the second pole of the op-amp takes away more phase margin. In practice $C_F$ is therefore chosen slightly larger than calculated.
}
{= Diketahui $R_F = 100$ kΩ, $C_T = 10$ pF, dan $f_u = 100$ MHz. Berapa lebar pitanya, dan berapa $C_F$ untuk respons yang paling datar ($Q = \frac{1}{\sqrt2}$, respons Butterworth)? ¦ Given are $R_F = 100$ kΩ, $C_T = 10$ pF and $f_u = 100$ MHz. What is the bandwidth, and which $C_F$ gives the flattest response ($Q = \frac{1}{\sqrt2}$, a Butterworth response)?
. **Lebar pitanya.** $f_0 = \sqrt{\frac{f_u}{2\pi R_FC_T}} = 4.0$ MHz. Untuk $Q = \frac{1}{\sqrt2}$, frekuensi 3 dB sama dengan $f_0$. ¦ **The bandwidth.** $f_0 = \sqrt{\frac{f_u}{2\pi R_FC_T}} = 4.0$ MHz. For $Q = \frac{1}{\sqrt2}$ the 3 dB frequency equals $f_0$.
. **Kapasitornya.** Suku $s$ harus sama dengan $\frac{1}{Q\omega_0}$: $R_FC_F + \frac{1}{\omega_u} = \frac{\sqrt2}{\omega_0}$, sehingga $C_F = 0.55$ pF. Tanpa $C_F$, $Q = 25$. ¦ **The capacitor.** The $s$ term must equal $\frac{1}{Q\omega_0}$: $R_FC_F + \frac{1}{\omega_u} = \frac{\sqrt2}{\omega_0}$, so $C_F = 0.55$ pF. Without $C_F$, $Q = 25$.
. **Artinya.** Rangkaian ini 25 kali lebih cepat daripada resistor saja. Kapasitansi setengah pikofarad itu begitu kecil sehingga dua jalur papan yang berdekatan bisa menghasilkannya. ¦ **What it means.** The circuit is 25 times faster than the resistor alone. That half picofarad is so small that two neighbouring board traces can produce it.
}
. Hasil itu bisa dibaca sebagai batas: $R_F\,f_{3dB}^2 = \frac{f_u}{2\pi C_T}$. Ruas kanannya hanya bergantung pada op-amp dan diodanya. Lebar pita yang dua kali lebih besar karena itu memerlukan $R_F$ yang **empat** kali lebih kecil. ¦ That result can be read as a limit: $R_F\,f_{3dB}^2 = \frac{f_u}{2\pi C_T}$. The right-hand side depends only on the op-amp and the diode. Twice the bandwidth therefore needs an $R_F$ **four** times smaller.
& ss-puncak $|Z|$ rangkaian itu terhadap frekuensi, relatif terhadap $R_F$. Geser $C_F$ dan perhatikan puncaknya mengecil. ¦ $|Z|$ of that circuit against frequency, relative to $R_F$. Slide $C_F$ and watch the peak shrink.
# Derau ¦ Noise
. Arus terkecil yang masih bisa dibaca ditentukan oleh [derau](#/circuits/lessons/derau) rangkaiannya. Supaya sumber derau yang berbeda bisa dibandingkan dengan sinyalnya, semuanya dinyatakan sebagai arus di masukan. ¦ The smallest current that can still be read is set by the [noise](#/circuits/lessons/derau) of the circuit. To compare different noise sources with the signal, all are expressed as a current at the input.
: Derau arus setara masukan $\overline{i^2}$ ¦ Equivalent input current noise $\overline{i^2}$ :: rapat derau sebuah sumber arus di masukan yang akan memberi derau keluaran yang sama dengan rangkaian aslinya, dalam A²/Hz. ¦ the noise density of a current source at the input that would give the same output noise as the real circuit, in A²/Hz.
: Derau tegangan op-amp $e_n$ ¦ Op-amp voltage noise $e_n$ :: rapat derau tegangan yang seolah-olah terpasang seri dengan masukan op-amp, dalam V/√Hz. ¦ the voltage noise density that appears in series with the op-amp's input, in V/√Hz.
{! Derau arus setara di masukan adalah $\overline{i^2} = \frac{4kT}{R_F} + \overline{e_n^2}\left(\frac{1}{R_F^2} + \omega^2C_T^2\right)$. Di frekuensi tinggi, kapasitansi mengubah derau **tegangan** op-amp menjadi derau arus. ¦ The equivalent input current noise is $\overline{i^2} = \frac{4kT}{R_F} + \overline{e_n^2}\left(\frac{1}{R_F^2} + \omega^2C_T^2\right)$. At high frequency, capacitance turns the op-amp's **voltage** noise into current noise.
. **Asumsi:** derau arus op-ampnya diabaikan, dan sumber deraunya tidak saling berhubungan, sehingga kuadratnya dijumlahkan. ¦ **Assumption:** the op-amp's own current noise is ignored, and the noise sources are unrelated, so their squares add.
. **Langkah 1: resistornya.** $R_F$ punya derau termal dengan rapat arus $\frac{4kT}{R_F}$, dan arus itu masuk langsung ke simpul masukan. ¦ **Step 1: the resistor.** $R_F$ has thermal noise with current density $\frac{4kT}{R_F}$, and that current flows straight into the input node.
. **Langkah 2: op-ampnya.** $e_n$ di masukan $+$ memaksa simpul $-$ ikut bergerak. Untuk menggerakkan simpul itu, arus $e_n\left(\frac{1}{R_F} + j\omega C_T\right)$ harus datang dari keluaran lewat $R_F$, sama seperti kalau arus itu berasal dari dioda. Kuadratkan besarnya dan jumlahkan. $\blacksquare$ ¦ **Step 2: the op-amp.** $e_n$ at the $+$ input forces the $-$ node to follow. To move that node, a current $e_n\left(\frac{1}{R_F} + j\omega C_T\right)$ must come from the output through $R_F$, just as if it came from the diode. Square its magnitude and add. $\blacksquare$
. **Artinya.** Memperbesar $R_F$ menolong. Sinyal keluarannya naik sebanding dengan $R_F$, sedangkan derau keluaran resistornya hanya sebanding dengan $\sqrt{R_F}$. ¦ **What it means.** A larger $R_F$ helps. The output signal grows in proportion to $R_F$, while the output noise of the resistor grows only as $\sqrt{R_F}$.
. **Batas berlakunya:** kalau $C_T$ sebagian berasal dari transistor masukan op-amp sendiri, memperbesar transistor itu menurunkan $e_n$ tetapi menaikkan $C_T$. Ada ukuran yang optimal, seperti ditunjukkan tantangan pertama. ¦ **Where it stops:** if part of $C_T$ comes from the op-amp's own input transistor, enlarging that transistor lowers $e_n$ but raises $C_T$. There is an optimal size, as the first challenge shows.
}
{= Rangkaian tadi memakai op-amp dengan $e_n = 5$ nV/√Hz pada 300 K. Derau mana yang lebih besar di 100 kHz dan di 4 MHz, dan berapa arus derau rms totalnya? ¦ The circuit above uses an op-amp with $e_n = 5$ nV/√Hz at 300 K. Which noise is larger at 100 kHz and at 4 MHz, and what is the total rms noise current?
. **Rapat deraunya.** $R_F$ memberi 0.41 pA/√Hz di semua frekuensi. Suku $e_n\omega C_T$ memberi 0.031 pA/√Hz di 100 kHz, dan **1.25** pA/√Hz di 4 MHz. ¦ **The densities.** $R_F$ gives 0.41 pA/√Hz at all frequencies. The term $e_n\omega C_T$ gives 0.031 pA/√Hz at 100 kHz, and **1.25** pA/√Hz at 4 MHz.
. **Jumlahkan sampai $B = 4$ MHz.** $\frac{4kT}{R_F}B$ memberi 0.81 nA rms. Karena $\omega^2$ diintegralkan, $\frac{(2\pi e_nC_T)^2B^3}{3}$ memberi 1.45 nA rms. Akar jumlah kuadratnya 1.7 nA. ¦ **Integrate up to $B = 4$ MHz.** $\frac{4kT}{R_F}B$ gives 0.81 nA rms. Since $\omega^2$ is integrated, $\frac{(2\pi e_nC_T)^2B^3}{3}$ gives 1.45 nA rms. The root of the sum of squares is 1.7 nA.
. **Artinya.** Sinyal sekitar 10 nA, enam kali lebih besar daripada deraunya, bisa dibaca dengan yakin. ¦ **What it means.** A signal of about 10 nA, six times the noise, can be read reliably.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Keluaran di frekuensi rendah ¦ Output at low frequency | $v_o=-iR_F$ |
| Lebar pita Butterworth ¦ Butterworth bandwidth | $\sqrt{\frac{f_u}{2\pi R_FC_T}}$ |
| Faktor mutu tanpa $C_F$ ¦ Quality factor without $C_F$ | $\frac{\omega_u}{\omega_0}$ |
| Derau resistor ¦ Resistor noise | $\frac{4kT}{R_F}$ |
| Derau op-amp di frekuensi tinggi ¦ Op-amp noise at high frequency | $(e_n\omega C_T)^2$ |
# Tantangan ¦ Challenges
{ **Ukuran transistor masukan.** Transistor masukan berukuran relatif $W$ punya $\overline{e_n^2} \propto \frac{1}{W}$, dan arusnya sebanding dengan $W$. Kapasitansi gerbangnya $C_{gs} = cW$, paralel dengan kapasitansi dioda $C_D$. Buktikan bahwa derau frekuensi tingginya terkecil saat $C_{gs} = C_D$. Apa yang berubah kalau arusnya yang dibuat tetap? ¦ **Sizing the input transistor.** An input transistor of relative size $W$ has $\overline{e_n^2} \propto \frac{1}{W}$, with a current proportional to $W$. Its gate capacitance is $C_{gs} = cW$, in parallel with the diode capacitance $C_D$. Prove that the high-frequency noise is smallest when $C_{gs} = C_D$. What changes if the current is kept constant instead?
. **Langkah 1: tuliskan deraunya.** $\overline{e_n^2}C_T^2\propto\frac{(C_D + cW)^2}{W}$. ¦ **Step 1: write down the noise.** $\overline{e_n^2}C_T^2\propto\frac{(C_D + cW)^2}{W}$.
. **Langkah 2: cari minimumnya.** Turunannya nol pada $2cW = C_D + cW$, yaitu $cW = C_D$. $\blacksquare$ ¦ **Step 2: find the minimum.** The derivative is zero at $2cW = C_D + cW$, which is $cW = C_D$. $\blacksquare$
. **Langkah 3: arus yang tetap.** Maka $g_m\propto\sqrt W$, sehingga $\overline{e_n^2} \propto \frac{1}{\sqrt W}$. Perhitungan yang sama memberi $C_{gs} = \frac{C_D}{3}$. ¦ **Step 3: a constant current.** Then $g_m\propto\sqrt W$, so $\overline{e_n^2} \propto \frac{1}{\sqrt W}$. The same calculation gives $C_{gs} = \frac{C_D}{3}$.
}
{ **Penguat muatan.** Hilangkan $R_F$, dan biarkan dioda memberi muatan $Q$ sekaligus. Buktikan bahwa keluarannya melompat sebesar $\frac{Q}{C_F}$ tanpa bergantung pada $C_T$, asalkan penguatan op-ampnya cukup besar. Berapa $A$ yang diperlukan supaya galatnya di bawah 1% untuk $C_F = 0.1$ pF dan $C_T = 10$ pF? ¦ **The charge amplifier.** Remove $R_F$, and let the diode deliver a charge $Q$ all at once. Prove that the output jumps by $\frac{Q}{C_F}$ regardless of $C_T$, provided the op-amp gain is large enough. Which $A$ keeps the error below 1% for $C_F = 0.1$ pF and $C_T = 10$ pF?
. **Langkah 1: muatannya kekal.** $Q = v_-C_T - v_oC_F$, dengan $C_T$ termasuk $C_F$, dan $v_- = -\frac{v_o}{A}$. ¦ **Step 1: charge is conserved.** $Q = v_-C_T - v_oC_F$, with $C_T$ including $C_F$, and $v_- = -\frac{v_o}{A}$.
. **Langkah 2: selesaikan.** $v_o = -\frac{Q}{C_F + C_T/A}$, yang besarnya mendekati $\frac Q{C_F}$ untuk $A$ yang besar. $\blacksquare$ ¦ **Step 2: solve.** $v_o = -\frac{Q}{C_F + C_T/A}$, whose size approaches $\frac Q{C_F}$ for large $A$. $\blacksquare$
. **Langkah 3: syarat 1%.** $\frac{C_T}{A}<0.01C_F$, sehingga $A > \frac{100C_T}{C_F} = 10^4$. ¦ **Step 3: the 1% condition.** $\frac{C_T}{A}<0.01C_F$, so $A > \frac{100C_T}{C_F} = 10^4$.
. **Artinya.** Kamera dan detektor partikel menghitung elektron dengan cara ini. Seribu elektron memberi 1.6 mV. ¦ **What it means.** Cameras and particle detectors count electrons this way. A thousand electrons give 1.6 mV.
}
{ **Batas dari cahayanya sendiri.** Cahaya datang sebagai foton yang acak, sehingga arus diodanya punya derau tembak dengan rapat $2qI$. Dioda dengan **responsivitas** (arus per daya cahaya) 0.9 A/W menerima daya rata-rata $P$, dengan lebar pita 4 MHz. Pada $P$ berapa derau tembaknya sama dengan 1.7 nA rms di contoh? ¦ **The limit set by the light itself.** Light arrives as random photons, so the diode current has shot noise with density $2qI$. A diode with a **responsivity** (current per optical power) of 0.9 A/W receives an average power $P$, with a bandwidth of 4 MHz. At which $P$ does its shot noise equal the 1.7 nA rms of the example?
. **Langkah 1: arusnya.** $2qIB=(1.7\ \text{nA})^2$, sehingga $I = \frac{(1.7\cdot10^{-9})^2}{2q\cdot4\cdot10^6} = 2.3$ µA. ¦ **Step 1: the current.** $2qIB=(1.7\ \text{nA})^2$, so $I = \frac{(1.7\cdot10^{-9})^2}{2q\cdot4\cdot10^6} = 2.3$ µA.
. **Langkah 2: dayanya.** $P=\frac I{0.9}=2.5$ µW. Di atas daya itu, yang membatasi adalah cahayanya sendiri, bukan rangkaiannya. ¦ **Step 2: the power.** $P=\frac I{0.9}=2.5$ µW. Above that power the light itself is the limit, not the circuit.
}
? Resistor $R_F$ sebuah TIA dibuat 4 kali lebih besar, dan $C_F$-nya disesuaikan. Apa yang terjadi pada lebar pita Butterworth-nya? ¦ The resistor $R_F$ of a TIA is made 4 times larger, and its $C_F$ is adjusted. What happens to its Butterworth bandwidth?
+ Lebar pitanya menjadi setengah ¦ The bandwidth halves
- Lebar pitanya menjadi seperempat ¦ The bandwidth falls to a quarter
- Lebar pitanya tetap ¦ The bandwidth is unchanged
- Lebar pitanya menjadi dua kali ¦ The bandwidth doubles
^ Lebar pitanya sebanding dengan $\frac{1}{\sqrt{R_F}}$. ¦ The bandwidth is proportional to $\frac{1}{\sqrt{R_F}}$.
? Apa tugas utama $C_F$ di sebuah TIA? ¦ What is the main job of $C_F$ in a TIA?
+ Meredam deringan ¦ To damp the ringing
- Memperlebar pita ¦ To widen the band
- Menghapus tegangan offset ¦ To remove the offset voltage
- Menyimpan muatan sinyal ¦ To store the signal charge
^ $C_F$ memberi suku $s$ di penyebut $Z$, yaitu suku redamannya. ¦ $C_F$ supplies the $s$ term in the denominator of $Z$, which is the damping term.
? Arus 200 nA mengalir lewat $R_F = 1$ MΩ di sebuah TIA. Berapa $|v_o|$? ¦ A current of 200 nA flows through $R_F = 1$ MΩ in a TIA. What is $|v_o|$?
+ 0.2 V
- 5 V
- 0.2 mV
- 2 V
^ $|v_o|=iR_F$. ¦ $|v_o|=iR_F$.
? Bagaimana arus derau termal $R_F = 1$ MΩ dibandingkan dengan 10 kΩ? ¦ How does the thermal noise current of $R_F = 1$ MΩ compare with that of 10 kΩ?
+ 10 kali lebih kecil ¦ 10 times smaller
- 10 kali lebih besar ¦ 10 times larger
- 100 kali lebih kecil ¦ 100 times smaller
- Sama besar ¦ The same
^ Rapat arusnya $\sqrt{\frac{4kT}{R}}$, dan perbandingan hambatannya 100. ¦ The current density is $\sqrt{\frac{4kT}{R}}$, and the resistance ratio is 100.
? Mengapa dioda foto sering diberi bias mundur? ¦ Why is a photodiode often given a reverse bias?
+ Supaya kapasitansinya turun ¦ To lower its capacitance
- Supaya arus gelapnya hilang ¦ To remove its dark current
- Supaya responsivitasnya menjadi dua kali ¦ To double its responsivity
- Supaya $R_F$ mengecil ¦ To make $R_F$ smaller
^ Daerah deplesinya melebar, sehingga kapasitansinya turun. Arus gelapnya, yaitu arus tanpa cahaya, justru naik. ¦ The depletion region widens, so its capacitance falls. The dark current, the current without light, actually rises.
? Sumber apa yang membuat derau arus masukan sebuah TIA naik di frekuensi tinggi? ¦ Which source makes the input current noise of a TIA rise at high frequency?
+ Derau tegangan op-amp lewat kapasitansi, $e_n\,\omega C_T$ ¦ The op-amp's voltage noise through the capacitance, $e_n\,\omega C_T$
- Derau termal resistor, $\frac{4kT}{R_F}$ ¦ The thermal noise of the resistor, $\frac{4kT}{R_F}$
- Derau $\frac1f$ ¦ The $\frac1f$ noise
- Arus bias op-ampnya ¦ The bias current of the op-amp
^ Suku ini tumbuh sebanding dengan frekuensi, sedangkan derau resistornya tetap. ¦ This term grows in proportion to the frequency, while the noise of the resistor stays constant.
`),
];
