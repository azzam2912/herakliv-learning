// Solid-state circuits, part 1: transistor models for design, cascodes, open- and short-circuit time constants.
// Notation: ../notation.js. V_t = 25.85 mV (thermal voltage).
import { lesson } from '../notation.js';

export const SOLID_CORE = [
lesson('ss-model', 'ss-inti', 'Berapa gm dari satu ampere? ¦ How much gm from one ampere?', 'Bab ini menurunkan batas atas transkonduktansi per ampere untuk semua transistor biasa, lalu satu rumus MOSFET yang berlaku dari nanoampere sampai miliampere. ¦ This chapter derives the upper limit on transconductance per ampere for all ordinary transistors, and then one MOSFET formula that holds from nanoamperes to milliamperes.', String.raw`
. Bab [model sinyal kecil](#/electronics/lessons/dv-model) mendefinisikan transkonduktansi $g_m$, yaitu perubahan arus keluaran sebuah transistor per perubahan tegangan kendalinya, dalam siemens (A/V). Penguatan, lebar pita, dan derau sebuah penguat semuanya membaik kalau $g_m$ lebih besar. ¦ The chapter on [small-signal models](#/electronics/lessons/dv-model) defined the transconductance $g_m$, the change in a transistor's output current per change in its control voltage, in siemens (A/V). The gain, the bandwidth and the noise of an amplifier all improve when $g_m$ is larger.
. Untuk mendapatkan $g_m$, transistor harus dialiri arus searah $I$, dan arus itu memakan daya dari catu. Pertanyaan pertama seorang perancang karena itu adalah berapa $g_m$ yang ia peroleh untuk setiap ampere. ¦ To obtain $g_m$, a transistor must carry a direct current $I$, and that current takes power from the supply. The first question of a designer is therefore how much $g_m$ each ampere buys.
: Efisiensi transkonduktansi ¦ Transconductance efficiency :: perbandingan $\frac{g_m}{I}$ antara transkonduktansi dan arus kerja transistor. Satuannya 1/V. ¦ the ratio $\frac{g_m}{I}$ of a transistor's transconductance to its operating current. Its unit is 1/V.
: Tegangan termal $V_t$ ¦ Thermal voltage $V_t$ :: $V_t=\frac{k_BT}q$, dengan $k_B$ konstanta Boltzmann, $T$ suhu mutlak, dan $q$ muatan elektron. Nilainya 25.85 mV pada 300 K. ¦ $V_t=\frac{k_BT}q$, with $k_B$ Boltzmann's constant, $T$ the absolute temperature and $q$ the electron charge. It is 25.85 mV at 300 K.
# Batas atasnya ¦ The upper limit
. Di dalam transistor, pembawa muatan (elektron atau lubang) harus melewati **dinding energi**, yaitu daerah dengan energi potensial yang lebih tinggi. Hanya pembawa yang energi panasnya cukup besar yang bisa melewatinya. Tegangan kendali menurunkan dinding itu, sehingga lebih banyak pembawa yang lewat. ¦ Inside a transistor, the charge carriers (electrons or holes) must pass an **energy barrier**, a region of higher potential energy. Only carriers with enough thermal energy can get over it. The control voltage lowers the barrier, so that more carriers pass.
{! Untuk setiap transistor yang arusnya berupa pembawa yang meloncati dinding energi, $\frac{g_m}{I} \le \frac{q}{k_BT} = 38.7$ /V di suhu kamar. ¦ For every transistor whose current is carriers climbing over an energy barrier, $\frac{g_m}{I} \le \frac{q}{k_BT} = 38.7$ /V at room temperature.
. **Asumsi:** pembawanya jarang, sehingga energinya mengikuti sebaran Boltzmann, dan tegangan kendali $v$ menurunkan dinding paling banyak sebesar $q\,v$. ¦ **Assumption:** the carriers are dilute, so their energies follow the Boltzmann distribution, and a control voltage $v$ lowers the barrier by at most $q\,v$.
. **Langkah 1: berapa bagian yang lewat.** Menurut sebaran Boltzmann, bagian pembawa yang energinya di atas dinding setinggi $U$ sebanding dengan $e^{-U/k_BT}$. ¦ **Step 1: which share passes.** By the Boltzmann distribution, the share of carriers whose energy exceeds a barrier of height $U$ is proportional to $e^{-U/k_BT}$.
. **Langkah 2: pengaruh tegangan kendali.** Dindingnya turun sebesar $\eta qv$, dengan $\eta \le 1$, karena sebagian tegangan kendali bisa jatuh di kapasitor lain. Jadi $I = I_0e^{\eta v/V_t}$, dengan $I_0$ sebuah tetapan. ¦ **Step 2: the effect of the control voltage.** The barrier falls by $\eta qv$, with $\eta \le 1$, because part of the control voltage may drop across other capacitors. So $I = I_0e^{\eta v/V_t}$, with $I_0$ a constant.
. **Langkah 3: turunkan terhadap $v$.** ¦ **Step 3: differentiate with respect to $v$.**
= g_m = \frac{dI}{dv} = \frac{\eta I}{V_t} \le \frac{I}{V_t} \qquad\blacksquare
. **Artinya.** Transistor bipolar mencapai batas ini, $\eta = 1$, karena tegangan basisnya bekerja langsung pada dinding itu. Gerbang MOSFET bekerja lewat oksida. Kapasitansi oksida $C_{ox}$ dan kapasitansi daerah deplesi $C_{dep}$ membentuk pembagi tegangan, sehingga $\eta = \frac1n = \frac{C_{ox}}{C_{ox}+C_{dep}}$. Angka $n$ disebut faktor kemiringan, biasanya 1.2 sampai 1.5. ¦ **What it means.** A bipolar transistor reaches this limit, $\eta = 1$, because its base voltage acts directly on the barrier. The gate of a MOSFET acts through the oxide. The oxide capacitance $C_{ox}$ and the capacitance of the depletion region $C_{dep}$ form a voltage divider, so $\eta = \frac1n = \frac{C_{ox}}{C_{ox}+C_{dep}}$. The number $n$ is called the slope factor, usually 1.2 to 1.5.
. **Batas berlakunya:** transistor yang pembawanya **menembus** dinding secara kuantum, bukan melompatinya, tidak tunduk pada batas ini. Contohnya TFET (transistor efek medan terobosan), yang masih diteliti. ¦ **Where it stops:** a transistor whose carriers **tunnel** through the barrier, rather than climb over it, is not bound by this limit. An example is the TFET (tunnel field-effect transistor), which is still being researched.
}
# Satu rumus untuk semua arus ¦ One formula for every current
. Bab [MOSFET](#/electronics/lessons/dv-mosfet) memakai dua rumus yang berbeda. Di atas tegangan ambang $V_T$ arusnya mengikuti hukum kuadrat. Jauh di bawahnya arusnya eksponensial, seperti di bab [arus bawah ambang](#/electronics/lessons/dv-ambang). Di antara keduanya tidak satu pun tepat, padahal banyak rancangan hemat daya bekerja justru di sana. ¦ The chapter on the [MOSFET](#/electronics/lessons/dv-mosfet) used two different formulas. Above the threshold voltage $V_T$ the current follows the square law. Far below it the current is exponential, as in the chapter on [subthreshold current](#/electronics/lessons/dv-ambang). Between the two neither is right, yet many low-power designs work exactly there.
: Arus spesifik $I_S$ ¦ Specific current $I_S$ :: $I_S = 2n\mu C_{ox}\frac WLV_t^2$, arus tempat transistor berpindah dari perilaku eksponensial ke hukum kuadrat. Di sini $\mu$ mobilitas pembawa, $C_{ox}$ kapasitansi oksida per luas, $W$ lebar dan $L$ panjang kanalnya. ¦ $I_S = 2n\mu C_{ox}\frac WLV_t^2$, the current at which a transistor passes from exponential behaviour to the square law. Here $\mu$ is the carrier mobility, $C_{ox}$ the oxide capacitance per area, $W$ the width and $L$ the length of the channel.
: Koefisien inversi $IC$ ¦ Inversion coefficient $IC$ :: perbandingan $IC=\frac I{I_S}$. Di bawah sekitar 0.1 transistornya dalam **inversi lemah** (eksponensial), di atas sekitar 10 dalam **inversi kuat** (hukum kuadrat), dan di antaranya dalam **inversi sedang**. ¦ the ratio $IC=\frac I{I_S}$. Below about 0.1 the transistor is in **weak inversion** (exponential), above about 10 in **strong inversion** (square law), and between them in **moderate inversion**.
. Rumus EKV, dinamai menurut penyusunnya Enz, Krummenacher, dan Vittoz, menyambung kedua daerah itu dengan mulus. $V_{GS}$ tegangan antara gerbang dan source: ¦ The EKV formula, named after its authors Enz, Krummenacher and Vittoz, joins the two regions smoothly. $V_{GS}$ is the voltage between gate and source:
= I = I_S\ln^2\!\left(1 + e^{\frac{V_{GS}-V_T}{2nV_t}}\right), \qquad IC = \frac{I}{I_S}
. Kalau $V_{GS}$ jauh di bawah $V_T$, eksponensialnya kecil dan $\ln(1+e^x)\approx e^x$, sehingga arusnya eksponensial. Kalau $V_{GS}$ jauh di atas $V_T$, $\ln(1+e^x)\approx x$, sehingga arusnya kuadrat. ¦ If $V_{GS}$ is far below $V_T$, the exponential is small and $\ln(1+e^x)\approx e^x$, so the current is exponential. If $V_{GS}$ is far above $V_T$, $\ln(1+e^x)\approx x$, so the current is quadratic.
{! Dengan **koefisien inversi** $IC$, $\frac{g_m}{I} = \frac{1}{nV_t}\cdot\frac{1 - e^{-\sqrt{IC}}}{\sqrt{IC}}$. Ukuran transistor, tegangan ambang, dan mobilitasnya tidak lagi muncul. ¦ With the **inversion coefficient** $IC$, $\frac{g_m}{I} = \frac{1}{nV_t}\cdot\frac{1 - e^{-\sqrt{IC}}}{\sqrt{IC}}$. The size of the transistor, its threshold voltage and its mobility no longer appear.
. **Asumsi:** transistornya jenuh dan kanalnya panjang. ¦ **Assumption:** the transistor is saturated and its channel is long.
. **Langkah 1: ganti variabel.** Sebut $x = \frac{V_{GS}-V_T}{2nV_t}$ dan $u = \ln(1+e^x)$. Maka $I=I_Su^2$ dan $u=\sqrt{IC}$. ¦ **Step 1: change variables.** Call $x = \frac{V_{GS}-V_T}{2nV_t}$ and $u = \ln(1+e^x)$. Then $I=I_Su^2$ and $u=\sqrt{IC}$.
. **Langkah 2: turunan $u$.** $\frac{du}{dx} = \frac{e^x}{1+e^x}$. Karena $1+e^x=e^u$, ini sama dengan $1 - e^{-u}$. ¦ **Step 2: the derivative of $u$.** $\frac{du}{dx} = \frac{e^x}{1+e^x}$. Since $1+e^x=e^u$, this equals $1 - e^{-u}$.
. **Langkah 3: aturan rantai.** $g_m=\frac{dI}{dV_{GS}}=2I_Su\,\frac{du}{dx}\cdot\frac1{2nV_t}$. Bagi dengan $I=I_Su^2$: ¦ **Step 3: the chain rule.** $g_m=\frac{dI}{dV_{GS}}=2I_Su\,\frac{du}{dx}\cdot\frac1{2nV_t}$. Divide by $I=I_Su^2$:
= \frac{g_m}{I} = \frac{1}{u^2}\cdot2u\,\frac{du}{dx}\cdot\frac{1}{2nV_t} = \frac{1-e^{-u}}{u}\cdot\frac{1}{nV_t} \qquad\blacksquare
. **Periksa kedua ujungnya.** Untuk $IC \ll 1$ hasilnya batas eksponensial $\frac{1}{nV_t}$. Untuk $IC \gg 1$ hasilnya $\frac{1}{nV_t\sqrt{IC}} = \frac{2}{V_{ov}}$, yaitu hukum kuadrat, dengan tegangan lebih $V_{ov}=V_{GS}-V_T$. ¦ **Check both ends.** For $IC \ll 1$ the result is the exponential limit $\frac{1}{nV_t}$. For $IC \gg 1$ it is $\frac{1}{nV_t\sqrt{IC}} = \frac{2}{V_{ov}}$, the square law, with the overdrive voltage $V_{ov}=V_{GS}-V_T$.
. **Artinya.** Perancang cukup memilih satu angka, $IC$. Dari angka itu ia tahu berapa $g_m$ yang diperoleh per ampere, di teknologi mana pun. ¦ **What it means.** A designer only needs to choose one number, $IC$. From that number the $g_m$ per ampere follows, in any technology.
. **Batas berlakunya:** di kanal yang pendek, kecepatan pembawanya tidak lagi bertambah (kecepatan jenuh). $\frac{g_m}{I}$ lalu turun lebih cepat, sebanding dengan $\frac{1}{IC}$. ¦ **Where it stops:** in a short channel the carriers no longer gain speed (velocity saturation). $\frac{g_m}{I}$ then falls faster, as $\frac{1}{IC}$.
}
& ss-kurs $\frac{g_m}{I}$ sebuah MOSFET terhadap $IC$, dengan kedua garis batasnya, dan garis BJT di atasnya. Geser faktor kemiringan $n$. ¦ $\frac{g_m}{I}$ of a MOSFET against $IC$, with its two limiting lines, and the line of the BJT above. Slide the slope factor $n$.
{= Sebuah penguat memerlukan hasil kali penguatan dan lebar pita 50 MHz dengan beban 2 pF. Diketahui $n = 1.3$ dan $\mu C_{ox} = 300$ µA/V². Berapa arus dan $\frac WL$ yang diperlukan untuk $IC = 0.1$, 1, 10, dan 100? ¦ An amplifier needs a gain-bandwidth product of 50 MHz with a 2 pF load. Given are $n = 1.3$ and $\mu C_{ox} = 300$ µA/V². Which current and which $\frac WL$ are needed for $IC = 0.1$, 1, 10 and 100?
. **Langkah 1: $g_m$ yang diperlukan.** Hasil kali itu sama dengan $\frac{g_m}{2\pi C}$, sehingga $g_m = 2\pi\cdot50\cdot10^6\cdot2\cdot10^{-12} = 0.628$ mS. ¦ **Step 1: the $g_m$ needed.** That product equals $\frac{g_m}{2\pi C}$, so $g_m = 2\pi\cdot50\cdot10^6\cdot2\cdot10^{-12} = 0.628$ mS.
. **Langkah 2: arus dan ukurannya.** Untuk setiap $IC$, rumus di atas memberi $\frac{g_m}I$, lalu $I$. Dari $I_S=\frac I{IC}$ kita memperoleh $\frac WL$. ¦ **Step 2: the current and the size.** For each $IC$, the formula above gives $\frac{g_m}I$, and then $I$. From $I_S=\frac I{IC}$ we obtain $\frac WL$.
| $IC$ | $\frac{g_m}{I}$ (/V) | $I$ (µA) | $\frac WL$ |
| 0.1 | 25.5 | 24.6 | 473 |
| 1 | 18.8 | 33.4 | 64 |
| 10 | 9.0 | 69.7 | 13.4 |
| 100 | 3.0 | 211 | 4.1 |
. **Artinya.** Dari $IC=0.1$ ke 1 arusnya bertambah 36%, tetapi luas transistornya menyusut 7 kali. Karena itu $IC \approx 1$ menjadi titik awal kebanyakan rancangan hemat daya. ¦ **What it means.** From $IC=0.1$ to 1 the current grows by 36%, but the transistor's area shrinks 7 times. This is why $IC \approx 1$ is the starting point of most low-power designs.
}
{= Sebuah BJT dan sebuah MOSFET ($n = 1.3$, $IC = 1$) masing-masing harus memberi $g_m=10$ mS. Berapa arus yang diperlukan? ¦ A BJT and a MOSFET ($n = 1.3$, $IC = 1$) must each give $g_m=10$ mS. How much current does each need?
. **BJT.** $I=g_mV_t=10\ \text{mS}\cdot25.85\ \text{mV} = 0.26$ mA. ¦ **BJT.** $I=g_mV_t=10\ \text{mS}\cdot25.85\ \text{mV} = 0.26$ mA.
. **MOSFET.** $I=\frac{10\ \text{mS}}{18.8\ /\text V} = 0.53$ mA. ¦ **MOSFET.** $I=\frac{10\ \text{mS}}{18.8\ /\text V} = 0.53$ mA.
. **Artinya.** BJT memerlukan separuh arusnya. Sebagai gantinya, BJT menarik arus basis dari sumber sinyalnya, sedangkan gerbang MOSFET tidak. ¦ **What it means.** The BJT needs half the current. In exchange it draws base current from the signal source, while the gate of a MOSFET does not.
}
# Ringkasan ¦ Summary
| Daerah ¦ Region | $IC$ | $\frac{g_m}{I}$ |
| Batas semua transistor (BJT) ¦ Limit of all transistors (BJT) | – | $\frac1{V_t}=38.7$ /V |
| Inversi lemah ¦ Weak inversion | di bawah 0.1 ¦ below 0.1 | $\frac1{nV_t}$ |
| Inversi sedang ¦ Moderate inversion | 0.1 sampai 10 ¦ 0.1 to 10 | $\frac{1}{nV_t}\cdot\frac{1 - e^{-\sqrt{IC}}}{\sqrt{IC}}$ |
| Inversi kuat ¦ Strong inversion | di atas 10 ¦ above 10 | $\frac2{V_{ov}}$ |
# Tantangan ¦ Challenges
{ Frekuensi transisi $f_T$ adalah frekuensi tempat penguatan arus sebuah transistor turun menjadi 1. Kapasitansi gerbang sebanding dengan $\frac WL$, sehingga $f_T \propto \frac{g_m}{W/L} \propto \sqrt{IC}\left(1-e^{-\sqrt{IC}}\right)$. Kalikan $f_T$ dengan $\frac{g_m}{I}$. Bagaimana perilaku hasil kalinya, dan pada $IC$ berapa ia mencapai 90% nilai akhirnya? ¦ The transition frequency $f_T$ is the frequency at which a transistor's current gain falls to 1. The gate capacitance is proportional to $\frac WL$, so $f_T \propto \frac{g_m}{W/L} \propto \sqrt{IC}\left(1-e^{-\sqrt{IC}}\right)$. Multiply $f_T$ by $\frac{g_m}{I}$. How does the product behave, and at which $IC$ does it reach 90% of its final value?
. **Langkah 1: hasil kalinya.** Faktor $\sqrt{IC}$ saling menghapus, sehingga hasil kalinya sebanding dengan $\left(1-e^{-\sqrt{IC}}\right)^2$. Fungsi ini naik terus menuju 1, tanpa puncak. ¦ **Step 1: the product.** The factors $\sqrt{IC}$ cancel, so the product is proportional to $\left(1-e^{-\sqrt{IC}}\right)^2$. This function keeps rising towards 1, without a peak.
. **Langkah 2: titik 90%.** $1-e^{-u} = \sqrt{0.9}=0.949$, sehingga $u = 2.97$ dan $IC = 8.8$. ¦ **Step 2: the 90% point.** $1-e^{-u} = \sqrt{0.9}=0.949$, so $u = 2.97$ and $IC = 8.8$.
. **Artinya.** Dengan kecepatan jenuh, hasil kalinya turun lagi setelah itu. Puncaknya karena itu ada di sekitar $IC=10$, titik kerja yang sering dipilih untuk rangkaian radio. ¦ **What it means.** With velocity saturation the product falls again beyond that. Its peak is therefore around $IC=10$, an operating point often chosen for radio circuits.
}
{ Mobilitas $\mu$ sebanding dengan $T^{-3/2}$, dan $V_T$ turun 1 mV per kelvin. Buktikan dari hukum kuadrat bahwa ada satu $V_{ov}$ yang arusnya tidak bergantung pada suhu, dan hitung nilainya pada 300 K. ¦ The mobility $\mu$ is proportional to $T^{-3/2}$, and $V_T$ falls by 1 mV per kelvin. Prove from the square law that there is one $V_{ov}$ at which the current does not depend on temperature, and compute it at 300 K.
. **Langkah 1: turunan logaritmanya.** Dari $I\propto\mu V_{ov}^2$, perubahan relatifnya $\frac{1}{I}\frac{dI}{dT} = -\frac{3}{2T} + \frac{2}{V_{ov}}\cdot1\ \text{mV/K}$. Suku pertama berasal dari mobilitas yang turun, suku kedua dari $V_{ov}$ yang bertambah karena $V_T$ turun. ¦ **Step 1: the logarithmic derivative.** From $I\propto\mu V_{ov}^2$, the relative change is $\frac{1}{I}\frac{dI}{dT} = -\frac{3}{2T} + \frac{2}{V_{ov}}\cdot1\ \text{mV/K}$. The first term comes from the falling mobility, the second from $V_{ov}$ growing as $V_T$ falls.
. **Langkah 2: samakan dengan nol.** $V_{ov} = \frac{4T}{3}\cdot1\ \text{mV/K} = 0.4$ V. $\blacksquare$ ¦ **Step 2: set it to zero.** $V_{ov} = \frac{4T}{3}\cdot1\ \text{mV/K} = 0.4$ V. $\blacksquare$
. **Artinya.** Di bawah nilai itu, arusnya **naik** dengan suhu. Chip modern bekerja di sana, sehingga chip yang panas bisa lebih cepat, tetapi juga lebih bocor. ¦ **What it means.** Below that value the current **rises** with temperature. Modern chips work there, so a hot chip can be faster, but it also leaks more.
}
{ Buktikan bahwa saklar yang tunduk pada batas di atas memerlukan paling sedikit $V_t\ln10 = 60$ mV per dekade arus (satu dekade berarti sepuluh kali). Berapa tegangan catu terkecil sebuah gerbang yang perbandingan arus nyala dan arus matinya harus $\frac{I_{on}}{I_{off}} = 10^4$? ¦ Prove that a switch bound by the limit above needs at least $V_t\ln10 = 60$ mV per decade of current (a decade means a factor of ten). What is the smallest supply voltage of a gate whose ratio of on current to off current must be $\frac{I_{on}}{I_{off}} = 10^4$?
. **Langkah 1: integralkan batasnya.** $\frac{g_m}I=\frac{d\ln I}{dv} \le \frac{1}{V_t}$. Dari keadaan mati ke nyala, dengan perubahan tegangan $\Delta v$, $\ln\frac{I_{on}}{I_{off}} \le \frac{\Delta v}{V_t}$. ¦ **Step 1: integrate the limit.** $\frac{g_m}I=\frac{d\ln I}{dv} \le \frac{1}{V_t}$. From off to on, over a voltage change $\Delta v$, $\ln\frac{I_{on}}{I_{off}} \le \frac{\Delta v}{V_t}$.
. **Langkah 2: masukkan angkanya.** Untuk satu dekade $\Delta v\ge V_t\ln10=60$ mV. Untuk $10^4$, empat dekade, diperlukan 0.24 V. $\blacksquare$ ¦ **Step 2: insert the numbers.** For one decade $\Delta v\ge V_t\ln10=60$ mV. For $10^4$, four decades, 0.24 V is needed. $\blacksquare$
. **Artinya.** Transistor sungguhan memerlukan lebih banyak karena $n>1$ dan karena arus nyalanya harus besar. Inilah salah satu alasan catu prosesor bertahan di sekitar 0.7 V selama hampir dua puluh tahun. ¦ **What it means.** Real transistors need more, because $n>1$ and because the on current must be large. This is one reason why processor supplies have stayed around 0.7 V for almost twenty years.
}
? Sebuah BJT bekerja pada 0.5 mA. Berapa $g_m$-nya? ¦ A BJT operates at 0.5 mA. What is its $g_m$?
+ 19.3 mS
- 38.7 mS
- 5 mS
- 0.5 mS
^ Untuk BJT, $g_m=\frac{I}{V_t}=\frac{0.5}{25.85}$ S. ¦ For a BJT, $g_m=\frac{I}{V_t}=\frac{0.5}{25.85}$ S.
? Sebuah MOSFET bekerja pada $IC = 0.01$. Arusnya digandakan tanpa mengubah ukurannya. Apa yang terjadi pada $g_m$? ¦ A MOSFET operates at $IC = 0.01$. Its current is doubled without changing its size. What happens to $g_m$?
+ $g_m$ menjadi hampir dua kali ¦ $g_m$ almost doubles
- $g_m$ naik $\sqrt2$ kali ¦ $g_m$ rises by a factor $\sqrt2$
- $g_m$ tetap ¦ $g_m$ is unchanged
- $g_m$ naik empat kali ¦ $g_m$ rises fourfold
^ Di inversi lemah, $g_m$ sebanding dengan $I$. ¦ In weak inversion, $g_m$ is proportional to $I$.
? Sebuah MOSFET bekerja pada $IC = 100$. Arusnya digandakan tanpa mengubah ukurannya. Apa yang terjadi pada $g_m$? ¦ A MOSFET operates at $IC = 100$. Its current is doubled without changing its size. What happens to $g_m$?
+ $g_m$ naik $\sqrt2$ kali ¦ $g_m$ rises by a factor $\sqrt2$
- $g_m$ menjadi dua kali ¦ $g_m$ doubles
- $g_m$ tetap ¦ $g_m$ is unchanged
- $g_m$ naik empat kali ¦ $g_m$ rises fourfold
^ Di inversi kuat berlaku hukum kuadrat, sehingga $g_m\propto\sqrt I$. ¦ In strong inversion the square law holds, so $g_m\propto\sqrt I$.
? Sebuah transistor didinginkan ke 77 K. Berapa batas $\frac{g_m}{I}$ sekarang? ¦ A transistor is cooled to 77 K. What is the limit on $\frac{g_m}{I}$ now?
+ 151 /V
- 38.7 /V
- 9.9 /V
- 76 /V
^ Batasnya $\frac q{k_BT}$, sebanding dengan $\frac1T$: $38.7\cdot\frac{300}{77}$. ¦ The limit is $\frac q{k_BT}$, proportional to $\frac1T$: $38.7\cdot\frac{300}{77}$.
? Sebuah MOSFET punya $n = 1.5$. Berapa tegangan gerbang terkecil untuk mengubah arusnya sepuluh kali? ¦ A MOSFET has $n = 1.5$. What is the smallest gate voltage that changes its current tenfold?
+ 89 mV
- 60 mV
- 40 mV
- 134 mV
^ Nilainya $nV_t\ln10=1.5\cdot59.5$ mV. ¦ It is $nV_t\ln10=1.5\cdot59.5$ mV.
? Untuk $g_m$ yang sama, apa artinya memilih $IC$ yang kecil? ¦ For the same $g_m$, what does choosing a small $IC$ mean?
+ Arusnya kecil dan transistornya besar ¦ The current is small and the transistor is large
- Arusnya kecil dan transistornya kecil ¦ The current is small and the transistor is small
- Arusnya besar dan transistornya besar ¦ The current is large and the transistor is large
- Arusnya besar dan transistornya kecil ¦ The current is large and the transistor is small
^ Tabel di contoh pertama menunjukkan pertukaran ini. ¦ The table in the first example shows this trade.
`),

lesson('ss-kaskode', 'ss-inti', 'Kaskode sampai batasnya ¦ Cascodes to their limit', 'Bab ini menghitung hambatan keluaran transistor yang ditumpuk, menunjukkan mengapa BJT punya batas yang tidak dimiliki MOS, dan cara menaikkannya tanpa memakan tegangan. ¦ This chapter computes the output resistance of stacked transistors, shows why a BJT has a limit that a MOS does not, and how to raise it without using up voltage.', String.raw`
. Penguatan tegangan sebuah tahap adalah $g_mR_{out}$, dengan $R_{out}$ hambatan yang terlihat di keluarannya. Bab [sebelumnya](#/electronics/lessons/ss-model) menunjukkan bahwa $g_m$ dibatasi oleh arusnya. Untuk menaikkan penguatan, kita harus menaikkan $R_{out}$. ¦ The voltage gain of a stage is $g_mR_{out}$, with $R_{out}$ the resistance seen at its output. The [previous chapter](#/electronics/lessons/ss-model) showed that $g_m$ is limited by the current. To raise the gain we must raise $R_{out}$.
. Hambatan keluaran satu transistor adalah $r_o=\frac{V_A}I$, dengan $V_A$ [tegangan Early](#/electronics/lessons/dv-model). Ia terbatas karena tegangan kolektor sedikit mengubah arusnya. Kalau tegangan kolektor itu dibuat tidak bergerak, arusnya juga tidak berubah. ¦ The output resistance of one transistor is $r_o=\frac{V_A}I$, with $V_A$ the [Early voltage](#/electronics/lessons/dv-model). It is finite because the collector voltage slightly changes the current. If that collector voltage is kept still, the current does not change either.
: Kaskode ¦ Cascode :: transistor kedua (Q2) yang dipasang di atas transistor masukan (Q1), dengan basis atau gerbang pada tegangan tetap. Q2 meneruskan arus Q1 ke keluaran dan menahan tegangan kolektor Q1. ¦ a second transistor (Q2) placed on top of the input transistor (Q1), with its base or gate at a fixed voltage. Q2 passes the current of Q1 to the output and holds the collector voltage of Q1.
@ skema/ssKaskode Q1 mengubah tegangan masukan menjadi arus. Q2 menahan kolektor Q1 pada tegangan yang hampir tetap. ¦ Q1 turns the input voltage into a current. Q2 holds the collector of Q1 at an almost constant voltage.
# Hambatan keluaran ¦ Output resistance
. Dari sudut pandang Q2, transistor Q1 tampak sebagai sebuah hambatan $R$ di emitornya. Jadi kita menghitung hambatan keluaran sebuah transistor yang emitornya dipasangi hambatan. Untuk BJT, $r_\pi=\frac\beta{g_m}$ adalah hambatan sinyal kecil antara basis dan emitor, dan $\beta$ penguatan arusnya. ¦ From the point of view of Q2, transistor Q1 looks like a resistance $R$ in its emitter. So we compute the output resistance of a transistor with a resistance in its emitter. For a BJT, $r_\pi=\frac\beta{g_m}$ is the small-signal resistance between base and emitter, and $\beta$ its current gain.
{! Transistor dengan hambatan $R$ di emitornya punya $R_{out} = r_o + (1 + g_mr_o)(R\parallel r_\pi)$. Untuk BJT nilainya tidak pernah melebihi $\approx\beta r_o$. Untuk MOS ($r_\pi = \infty$) tidak ada batasnya. ¦ A transistor with resistance $R$ in its emitter has $R_{out} = r_o + (1 + g_mr_o)(R\parallel r_\pi)$. For a BJT this never exceeds $\approx\beta r_o$. For a MOS ($r_\pi = \infty$) there is no limit.
. **Asumsi:** sinyalnya kecil, dan basisnya pada tegangan tetap, sehingga tegangan sinyalnya nol. ¦ **Assumption:** the signals are small, and the base is at a fixed voltage, so its signal voltage is zero.
. **Langkah 1: beri arus uji.** Masukkan arus $i$ ke kolektor dan cari tegangan $v$ yang timbul. Hambatan keluarannya $\frac vi$. ¦ **Step 1: apply a test current.** Push a current $i$ into the collector and find the voltage $v$ that appears. The output resistance is $\frac vi$.
. **Langkah 2: tegangan emitornya.** Seluruh arus $i$ keluar lewat $R$ dan $r_\pi$, yang keduanya menuju ground sinyal. Jadi emitornya naik $v_e = i(R\parallel r_\pi)$. ¦ **Step 2: the emitter voltage.** All of the current $i$ leaves through $R$ and $r_\pi$, which both lead to signal ground. So the emitter rises by $v_e = i(R\parallel r_\pi)$.
. **Langkah 3: arus lewat $r_o$.** Karena basisnya diam, $v_{be}=-v_e$, dan sumber arus transistornya $g_mv_{be} = -g_mv_e$. Hukum arus Kirchhoff di kolektor memberi arus lewat $r_o$ sebesar $i + g_mv_e$: ¦ **Step 3: the current through $r_o$.** Since the base is still, $v_{be}=-v_e$, and the transistor's current source is $g_mv_{be} = -g_mv_e$. Kirchhoff's current law at the collector gives a current $i + g_mv_e$ through $r_o$:
= v = v_e + r_o(i + g_mv_e) = i\left[r_o + (1+g_mr_o)(R\parallel r_\pi)\right]
. **Langkah 4: nilai terbesarnya.** Untuk $R\to\infty$ hasilnya $r_o(1 + g_mr_\pi) + r_\pi \approx (\beta+1)r_o$, karena $g_mr_\pi=\beta$. $\blacksquare$ ¦ **Step 4: its largest value.** For $R\to\infty$ it is $r_o(1 + g_mr_\pi) + r_\pi \approx (\beta+1)r_o$, because $g_mr_\pi=\beta$. $\blacksquare$
. **Artinya.** Arus uji selalu bisa keluar lewat basis BJT, berapa pun hambatan di bawahnya. Karena itu kaskode kedua pada BJT hampir tidak menambah apa-apa. Gerbang MOS tidak dilewati arus, sehingga jalur ini tidak ada. ¦ **What it means.** The test current can always leave through the base of a BJT, whatever resistance lies below. A second cascode on a BJT therefore adds almost nothing. No current flows through the gate of a MOS, so this path does not exist.
. **Batas berlakunya:** pada tegangan drain yang tinggi, pembawa yang cepat melepaskan pembawa baru (ionisasi tumbukan). Arus tambahan ini mengalir ke substrat dan menurunkan $R_{out}$ MOS juga. ¦ **Where it stops:** at a high drain voltage fast carriers free new ones (impact ionisation). This extra current flows into the substrate and lowers the $R_{out}$ of a MOS too.
}
{= Sebuah BJT dengan arus 1 mA, $\beta = 150$, dan $V_A = 80$ V dikaskode dengan transistor yang sama. Berapa $R_{out}$ dan penguatannya dengan beban sumber arus ideal? ¦ A BJT with a current of 1 mA, $\beta = 150$ and $V_A = 80$ V is cascoded with an identical one. What are $R_{out}$ and the gain with an ideal current-source load?
. **Parameternya.** $r_o = \frac{80}{1\ \text{mA}}=80$ kΩ, $g_m = \frac{1\ \text{mA}}{25.85\ \text{mV}}=38.7$ mS, dan $r_\pi = \frac{150}{38.7\ \text{mS}}=3.88$ kΩ. ¦ **The parameters.** $r_o = \frac{80}{1\ \text{mA}}=80$ kΩ, $g_m = \frac{1\ \text{mA}}{25.85\ \text{mV}}=38.7$ mS and $r_\pi = \frac{150}{38.7\ \text{mS}}=3.88$ kΩ.
. **Hambatan keluarannya.** Di sini $R=r_o$, sehingga $r_o\parallel r_\pi = 3.70$ kΩ dan $R_{out} = 80 + 3096\cdot3.70$ kΩ, yaitu 11.5 MΩ. ¦ **The output resistance.** Here $R=r_o$, so $r_o\parallel r_\pi = 3.70$ kΩ and $R_{out} = 80 + 3096\cdot3.70$ kΩ, which is 11.5 MΩ.
. **Penguatannya.** Satu transistor memberi $g_mr_o=3095$. Dengan kaskode menjadi $446\,000$, atau 113 dB. Beban sungguhan harus punya hambatan yang sama besarnya, sehingga bebannya juga dikaskode. ¦ **The gain.** One transistor gives $g_mr_o=3095$. With the cascode it becomes $446\,000$, or 113 dB. A real load must have an equally large resistance, so the load is cascoded too.
}
& ss-tumpuk $R_{out}$ sebuah BJT dan sebuah MOS terhadap hambatan $R$ di emitor atau source. Kurva BJT mendatar, kurva MOS naik terus. Geser $\beta$. ¦ $R_{out}$ of a BJT and of a MOS against the resistance $R$ in the emitter or source. The BJT curve levels off, the MOS curve keeps rising. Slide $\beta$.
# Kaskode dengan penguat bantu ¦ The cascode with a helper amplifier
. Setiap transistor yang ditumpuk memerlukan tegangan paling sedikit $V_{ov}$ supaya tetap jenuh. Di catu yang rendah, tidak ada tempat untuk tumpukan yang tinggi. Ada cara lain untuk menaikkan $R_{out}$, yaitu menggerakkan gerbang Q2 dengan sebuah penguat. ¦ Each stacked transistor needs at least a voltage $V_{ov}$ to stay saturated. With a low supply there is no room for a tall stack. There is another way to raise $R_{out}$, which is to drive the gate of Q2 with an amplifier.
: Penguatan yang ditingkatkan ¦ Gain boosting :: penguat bantu berpenguatan $A$ yang mengukur tegangan source transistor kaskode dan menggerakkan gerbangnya ke arah yang berlawanan, supaya source itu makin sulit bergerak. ¦ a helper amplifier of gain $A$ that senses the source voltage of the cascode transistor and drives its gate the opposite way, so that the source becomes even harder to move.
{! Kalau gerbang kaskode digerakkan penguat $A$ yang mengukur source-nya, $R_{out} \approx g_mr_o^2(1+A)$. ¦ If the gate of the cascode is driven by an amplifier $A$ that senses its source, $R_{out} \approx g_mr_o^2(1+A)$.
. **Asumsi:** kedua MOS-nya sama, $g_mr_o\gg1$, dan $A$ tetap dari frekuensi nol sampai jauh di bawah $f_T$. ¦ **Assumption:** the two MOS are equal, $g_mr_o\gg1$, and $A$ is constant from zero frequency to far below $f_T$.
. **Langkah 1: tegangan gerbang-source.** Kalau source naik $v_s$, gerbangnya turun $Av_s$. Jadi $v_{gs} = -(1+A)v_s$, sedangkan tanpa penguat bantu nilainya hanya $-v_s$. ¦ **Step 1: the gate-source voltage.** If the source rises by $v_s$, the gate falls by $Av_s$. So $v_{gs} = -(1+A)v_s$, while without the helper it is only $-v_s$.
. **Langkah 2: pakai rumus tadi.** Transistornya bertindak seolah transkonduktansinya $g_m(1+A)$. Masukkan $R = r_o$ dan $r_\pi=\infty$, lalu ambil suku terbesarnya. $\blacksquare$ ¦ **Step 2: use the earlier formula.** The transistor acts as if its transconductance were $g_m(1+A)$. Insert $R = r_o$ and $r_\pi=\infty$, and keep the largest term. $\blacksquare$
. **Artinya.** Hambatan keluarannya naik $1+A$ kali tanpa memakan tegangan sama sekali, berbeda dengan menumpuk transistor ketiga. ¦ **What it means.** The output resistance rises by a factor $1+A$ without using any voltage, unlike stacking a third transistor.
. **Batas berlakunya:** penguat bantu itu punya lebar pita sendiri. Kalau terlalu sempit, muncul sepasang kutub dan nol yang berdekatan. Keluarannya lalu mendekati nilai akhirnya dengan sangat lambat. Bab [kompensasi](#/electronics/lessons/ss-kompensasi) membahas ekor lambat ini. ¦ **Where it stops:** the helper amplifier has a bandwidth of its own. If it is too narrow, a closely spaced pole and zero appear. The output then approaches its final value very slowly. The chapter on [compensation](#/electronics/lessons/ss-kompensasi) treats this slow tail.
}
{= Setiap MOS punya $g_m = 2$ mS, $r_o = 50$ kΩ, dan $V_{ov} = 0.2$ V, dan catunya 1.8 V. Berapa penguatan sebuah kaskode NMOS dengan beban kaskode PMOS yang sama, dan berapa ayunan keluarannya? ¦ Each MOS has $g_m = 2$ mS, $r_o = 50$ kΩ and $V_{ov} = 0.2$ V, and the supply is 1.8 V. What is the gain of an NMOS cascode with an equal PMOS cascode load, and what is its output swing?
. **Penguatannya.** Setiap sisi memberi $R_{out} = 50 + 101\cdot50$ kΩ, yaitu 5.1 MΩ. Keduanya paralel di keluaran, sehingga 2.55 MΩ. Penguatannya $2\ \text{mS}\cdot2.55\ \text M\Omega=5100$, atau 74 dB dalam satu tahap. ¦ **The gain.** Each side gives $R_{out} = 50 + 101\cdot50$ kΩ, which is 5.1 MΩ. They are in parallel at the output, so 2.55 MΩ. The gain is $2\ \text{mS}\cdot2.55\ \text M\Omega=5100$, or 74 dB in a single stage.
. **Ayunannya.** Keempat transistornya harus tetap jenuh, sehingga yang tersisa $1.8 - 4\cdot0.2 = 1.0$ V. ¦ **The swing.** All four transistors must stay saturated, so $1.8 - 4\cdot0.2 = 1.0$ V is left.
. **Artinya.** Dengan catu 0.8 V tidak ada yang tersisa. Karena itu kaskode sulit dipakai di teknologi terbaru yang catunya rendah. ¦ **What it means.** With a 0.8 V supply nothing is left. The cascode is therefore hard to use in the latest technologies with their low supplies.
}
# Ringkasan ¦ Summary
| Rangkaian ¦ Circuit | $R_{out}$ | Harganya ¦ Its price |
| Satu transistor ¦ One transistor | $r_o$ | – |
| Kaskode BJT ¦ BJT cascode | paling besar $\beta r_o$ ¦ at most $\beta r_o$ | satu transistor lagi di tumpukan ¦ one more transistor in the stack |
| Kaskode MOS ¦ MOS cascode | $\approx g_mr_o^2$ | tegangan $V_{ov}$ ¦ a voltage $V_{ov}$ |
| Kaskode MOS dengan penguat bantu ¦ MOS cascode with a helper | $\approx g_mr_o^2(1+A)$ | daya dan lebar pita penguat bantu ¦ power and bandwidth of the helper |
# Tantangan ¦ Challenges
{ **Rumus Blackman.** Sebuah rangkaian berumpan balik punya satu sumber terkendali. Buktikan bahwa impedansi di sepasang titiknya adalah $Z = Z_0\frac{1+T_{sc}}{1+T_{oc}}$. Di sini $T_{sc}$ dan $T_{oc}$ penguatan loop saat pasangan titik itu dihubung singkat dan dibuka, dan $Z_0$ impedansinya saat sumber terkendali itu dimatikan. ¦ **Blackman's formula.** A feedback circuit has one dependent source. Prove that the impedance at a pair of its terminals is $Z = Z_0\frac{1+T_{sc}}{1+T_{oc}}$. Here $T_{sc}$ and $T_{oc}$ are the loop gains with that pair shorted and open, and $Z_0$ is the impedance with the dependent source turned off.
. **Langkah 1: tuliskan kelinearannya.** Sumber terkendalinya $s = g\,x$, dengan $x$ besaran pengendalinya. Karena rangkaiannya linear, $x = as + bi$ dan $v = cs + Z_0i$, dengan $i$ dan $v$ arus dan tegangan di pasangan titik itu dan $a,b,c$ tetapan. ¦ **Step 1: write down linearity.** The dependent source is $s = g\,x$, with $x$ its controlling quantity. Because the circuit is linear, $x = as + bi$ and $v = cs + Z_0i$, with $i$ and $v$ the current and voltage at that pair and $a,b,c$ constants.
. **Langkah 2: kedua penguatan loopnya.** Terbuka berarti $i = 0$, sehingga $T_{oc} = -ga$. Hubung singkat berarti $v = 0$, sehingga $i = -\frac{cs}{Z_0}$ dan $T_{sc} = -g\left(a - \frac{bc}{Z_0}\right)$. ¦ **Step 2: the two loop gains.** Open means $i = 0$, so $T_{oc} = -ga$. Shorted means $v = 0$, so $i = -\frac{cs}{Z_0}$ and $T_{sc} = -g\left(a - \frac{bc}{Z_0}\right)$.
. **Langkah 3: impedansinya.** Dari $s=g(as+bi)$ diperoleh $s = \frac{gbi}{1-ga}$. Masukkan ke $v$: $\frac vi = Z_0 + \frac{gbc}{1-ga} = Z_0\frac{1 - ga + gbc/Z_0}{1-ga}$, yang sama dengan rumusnya. $\blacksquare$ ¦ **Step 3: the impedance.** From $s=g(as+bi)$ we get $s = \frac{gbi}{1-ga}$. Insert it in $v$: $\frac vi = Z_0 + \frac{gbc}{1-ga} = Z_0\frac{1 - ga + gbc/Z_0}{1-ga}$, which is the formula. $\blacksquare$
. **Contohnya.** Untuk kaskode, $T_{oc} = 0$, dan rumus $R_{out}$ di atas muncul dalam satu baris. ¦ **An example.** For the cascode, $T_{oc} = 0$, and the formula for $R_{out}$ above appears in one line.
}
{ Sebuah [pasangan diferensial](#/electronics/lessons/dv-diferensial) BJT diberi resistor $R_E$ di setiap emitornya. Arus kedua transistornya $I_1$ dan $I_2$, dan tegangan masukan diferensialnya $v_{id}$. Buktikan bahwa $v_{id} = V_t\ln\frac{I_1}{I_2} + R_E(I_1 - I_2)$. Lalu, untuk arus ekor (jumlah kedua arus) 1 mA, hitung $v_{id}$ yang membuat 90% arusnya mengalir di satu sisi, dengan $R_E = 0$ dan 200 Ω. ¦ A BJT [differential pair](#/electronics/lessons/dv-diferensial) has a resistor $R_E$ in each emitter. The currents of its two transistors are $I_1$ and $I_2$, and its differential input voltage is $v_{id}$. Prove that $v_{id} = V_t\ln\frac{I_1}{I_2} + R_E(I_1 - I_2)$. Then, for a tail current (the sum of both) of 1 mA, compute the $v_{id}$ that puts 90% of the current on one side, with $R_E = 0$ and 200 Ω.
. **Langkah 1: loop emitornya.** Dari satu masukan ke masukan lain, tegangannya $V_{BE1}+R_EI_1-R_EI_2-V_{BE2}$. Karena $V_{BE}=V_t\ln\frac I{I_0}$ dengan $I_0$ yang sama, selisih kedua $V_{BE}$ adalah $V_t\ln\frac{I_1}{I_2}$. $\blacksquare$ ¦ **Step 1: the emitter loop.** From one input to the other, the voltage is $V_{BE1}+R_EI_1-R_EI_2-V_{BE2}$. Since $V_{BE}=V_t\ln\frac I{I_0}$ with the same $I_0$, the two $V_{BE}$ differ by $V_t\ln\frac{I_1}{I_2}$. $\blacksquare$
. **Langkah 2: angkanya.** $I_1 = 0.9$ mA dan $I_2 = 0.1$ mA. Tanpa resistor $V_t\ln9 = 56.8$ mV. Dengan 200 Ω, $56.8 + 200\cdot0.8 = 217$ mV. ¦ **Step 2: the numbers.** $I_1 = 0.9$ mA and $I_2 = 0.1$ mA. Without resistors $V_t\ln9 = 56.8$ mV. With 200 Ω, $56.8 + 200\cdot0.8 = 217$ mV.
. **Artinya.** Resistor itu melebarkan daerah kerja yang hampir linear. Harganya, $g_m$ pasangan itu turun $1 + g_mR_E$ kali. ¦ **What it means.** The resistors widen the nearly linear operating range. The price is that the $g_m$ of the pair falls by a factor $1 + g_mR_E$.
}
{ Pada **kaskode lipat** (folded cascode), arus sinyal pasangan NMOS dibelokkan ke transistor kaskode PMOS di cabang lain. Pada **kaskode teleskop**, semua transistornya bertumpuk di satu cabang. Buktikan bahwa kaskode lipat memakai daya sekitar dua kali kaskode teleskop dengan hasil kali penguatan dan lebar pita (GBW) yang sama. Apa yang diperoleh sebagai gantinya? ¦ In a **folded cascode** the signal current of an NMOS pair is bent into PMOS cascode transistors in another branch. In a **telescopic cascode** all transistors are stacked in one branch. Prove that a folded cascode burns about twice the power of a telescopic one with the same gain-bandwidth product (GBW). What is gained in return?
. **Langkah 1: arus pasangan masukannya.** GBW $= \frac{g_m}{2\pi C_L}$, dengan $C_L$ kapasitansi beban. Jadi GBW menentukan $g_m$, dan $g_m$ menentukan arus $I$ pasangan masukannya, sama di kedua rangkaian. ¦ **Step 1: the current of the input pair.** GBW $= \frac{g_m}{2\pi C_L}$, with $C_L$ the load capacitance. So GBW fixes $g_m$, and $g_m$ fixes the current $I$ of the input pair, the same in both circuits.
. **Langkah 2: arus cabang kaskodenya.** Saat masukannya berubah besar, seluruh arus $I$ bisa berpindah ke satu sisi. Cabang kaskodenya harus tetap punya arus, jadi ia memerlukan arusnya sendiri paling sedikit sebesar $I$. Totalnya $2I$. $\blacksquare$ ¦ **Step 2: the current of the cascode branch.** When the input changes a lot, all of the current $I$ can move to one side. The cascode branch must still carry current, so it needs a current of its own of at least $I$. The total is $2I$. $\blacksquare$
. **Gantinya.** Tegangan masukannya bisa mendekati salah satu catu. Ayunan keluarannya juga bertambah satu $V_{ov}$, karena sumber arus ekornya tidak lagi berada di tumpukan yang sama dengan keluarannya. ¦ **The return.** The input voltage can come close to one supply rail. The output swing also grows by one $V_{ov}$, because the tail current source is no longer in the same stack as the output.
}
? Sebuah kaskode MOS punya $g_mr_o = 40$. Kira-kira berapa $R_{out}$-nya? ¦ A MOS cascode has $g_mr_o = 40$. What is its approximate $R_{out}$?
+ $42r_o$
- $2r_o$
- $1600r_o$
- $80r_o$
^ Dengan $R=r_o$ hasilnya $r_o + (1+40)r_o$. ¦ With $R=r_o$ it is $r_o + (1+40)r_o$.
? Sebuah BJT punya $\beta = 200$ dan $r_o = 100$ kΩ. Berapa $R_{out}$ terbesar yang bisa dicapai kaskodenya? ¦ A BJT has $\beta = 200$ and $r_o = 100$ kΩ. What is the largest $R_{out}$ its cascode can reach?
+ 20 MΩ
- 100 kΩ
- 400 MΩ
- Tidak ada batasnya ¦ There is no limit
^ Batasnya $(\beta+1)r_o$, karena arus uji bisa keluar lewat basisnya. ¦ The limit is $(\beta+1)r_o$, because the test current can leave through the base.
? Selain menaikkan $R_{out}$, apa manfaat lain sebuah kaskode? ¦ Besides raising $R_{out}$, what else does a cascode do?
+ Kaskode hampir menghapus efek Miller ¦ It almost removes the Miller effect
- Kaskode menggandakan $g_m$ ¦ It doubles $g_m$
- Kaskode menghilangkan derau termal ¦ It removes thermal noise
- Kaskode menghemat tegangan ¦ It saves voltage
^ Kolektor Q1 hampir diam, sehingga kapasitansi $C_\mu$-nya hanya melihat penguatan sekitar 1. ¦ The collector of Q1 hardly moves, so its capacitance $C_\mu$ sees a gain of only about 1.
? Sebuah kaskode MOS diberi penguat bantu dengan $A = 50$. Berapa kali $R_{out}$-nya naik? ¦ A MOS cascode is given a helper amplifier with $A = 50$. By what factor does its $R_{out}$ rise?
+ 51 kali ¦ 51 times
- 2500 kali ¦ 2500 times
- 2 kali ¦ 2 times
- 25 kali ¦ 25 times
^ Faktornya $1+A$. ¦ The factor is $1+A$.
? Transistor mana yang menyumbang derau terbesar di sebuah kaskode? ¦ Which transistor contributes most of the noise in a cascode?
+ Transistor masukannya ¦ The input transistor
- Transistor kaskodenya ¦ The cascode transistor
- Keduanya sama besar ¦ Both contribute equally
- Tidak satu pun, deraunya hanya dari kapasitor beban ¦ Neither, the noise comes only from the load capacitor
^ Arus derau transistor kaskode berputar di dalam transistor itu sendiri, karena di bawahnya hanya ada hambatan $r_o$ yang besar. ¦ The noise current of the cascode transistor circulates within that transistor, because only a large resistance $r_o$ lies below it.
? Tiga MOS ditumpuk, masing-masing dengan $V_{ov} = 0.15$ V. Berapa tegangan keluaran terendah yang masih membuat semuanya jenuh? ¦ Three MOS are stacked, each with $V_{ov} = 0.15$ V. What is the lowest output voltage that keeps all of them saturated?
+ 0.45 V
- 0.15 V
- 0.30 V
- 1.05 V
^ Setiap transistor memerlukan $V_{ov}$, asalkan gerbangnya diberi tegangan yang tepat. ¦ Each transistor needs $V_{ov}$, provided the gates are biased correctly.
`),

lesson('ss-oct', 'ss-inti', 'Cari simpul paling lambat ¦ Find the slowest node', 'Bab ini memakai konstanta waktu rangkaian terbuka untuk menaksir batas atas pita sebuah penguat, membuktikan bahwa taksirannya aman, dan memakai cara yang sama untuk tunda dan waktu naik. ¦ This chapter uses open-circuit time constants to estimate the upper band limit of an amplifier, proves that the estimate is on the safe side, and uses the same idea for delay and rise time.', String.raw`
. Setiap transistor dan setiap jalur logam punya kapasitansi. Sebuah penguat dengan sepuluh kapasitor punya penyebut fungsi transfer berorde sepuluh, dan menghitungnya dengan tangan tidak masuk akal. Yang diperlukan perancang adalah taksiran cepat lebar pitanya, dan petunjuk kapasitor mana yang membuatnya lambat. ¦ Every transistor and every metal trace has capacitance. An amplifier with ten capacitors has a tenth-order transfer-function denominator, and working that out by hand is unreasonable. What a designer needs is a quick estimate of the bandwidth, and a hint as to which capacitor makes it slow.
: Konstanta waktu rangkaian terbuka (OCT) ¦ Open-circuit time constant (OCT) :: hasil kali $R_{i0}C_i$ untuk kapasitor ke-$i$. $R_{i0}$ adalah hambatan yang dilihat kapasitor itu saat semua kapasitor lain dilepas (dibuka) dan semua sumber sinyalnya dimatikan. ¦ the product $R_{i0}C_i$ for the $i$-th capacitor. $R_{i0}$ is the resistance that capacitor sees with all other capacitors removed (open) and all signal sources turned off.
. Bab [respons frekuensi](#/electronics/lessons/dv-frekuensi) membuktikan bahwa koefisien $s$ di penyebut fungsi transfer, yang disebut $b_1$, sama dengan jumlah semua konstanta waktu ini, $b_1 = \sum R_{i0}C_i$. Taksiran lebar pitanya $\omega_{3dB}\approx\frac1{b_1}$. Di sini $\omega_{3dB}$ adalah frekuensi sudut tempat penguatannya turun menjadi $\frac1{\sqrt2}$ nilai awalnya. Seberapa bisa dipercaya taksiran ini? ¦ The chapter on [frequency response](#/electronics/lessons/dv-frekuensi) proved that the coefficient of $s$ in the denominator of the transfer function, called $b_1$, equals the sum of all these time constants, $b_1 = \sum R_{i0}C_i$. The estimated bandwidth is $\omega_{3dB}\approx\frac1{b_1}$. Here $\omega_{3dB}$ is the angular frequency at which the gain has fallen to $\frac1{\sqrt2}$ of its initial value. How far can this estimate be trusted?
# Seberapa tepat taksirannya? ¦ How accurate is the estimate?
{! Kalau semua kutubnya nyata dan tidak ada nol, $\frac{1}{b_1} \le \omega_{3dB} \le p_1$, dengan $p_1$ kutub yang paling lambat. Jadi taksiran $\frac{1}{b_1}$ tidak pernah lebih besar daripada lebar pita sebenarnya. ¦ If all poles are real and there are no zeros, $\frac{1}{b_1} \le \omega_{3dB} \le p_1$, with $p_1$ the slowest pole. So the estimate $\frac{1}{b_1}$ is never larger than the true bandwidth.
. **Asumsi:** $H = \frac{A_0}{\prod(1+s\tau_i)}$ dengan semua $\tau_i > 0$. Mengalikan penyebutnya menunjukkan $b_1 = \sum\tau_i$. ¦ **Assumption:** $H = \frac{A_0}{\prod(1+s\tau_i)}$ with all $\tau_i > 0$. Multiplying out the denominator shows $b_1 = \sum\tau_i$.
. **Langkah 1: ketaksamaan untuk dua faktor.** Untuk $a, b \ge 0$ dengan $ab \le 2$, $(1+a^2)(1+b^2) = 1 + a^2 + b^2 + a^2b^2$. Karena $a^2b^2 \le 2ab$, ini paling besar $1 + (a+b)^2$. ¦ **Step 1: an inequality for two factors.** For $a, b \ge 0$ with $ab \le 2$, $(1+a^2)(1+b^2) = 1 + a^2 + b^2 + a^2b^2$. Since $a^2b^2 \le 2ab$, this is at most $1 + (a+b)^2$.
. **Langkah 2: gabungkan semuanya.** Ambil frekuensi $\omega = \frac{1}{b_1}$ dan sebut $a_i = \omega\tau_i$. Jumlah semua $a_i$ adalah 1, sehingga syarat langkah 1 selalu terpenuhi. Gabungkan faktornya satu per satu: ¦ **Step 2: merge them all.** Take the frequency $\omega = \frac{1}{b_1}$ and call $a_i = \omega\tau_i$. The $a_i$ add up to 1, so the condition of step 1 always holds. Merge the factors one by one:
= \prod(1+a_i^2) \le 1 + \left(\sum a_i\right)^2 = 2
. **Langkah 3: batas bawahnya.** Jadi pada $\omega=\frac1{b_1}$, $|H| \ge \frac{A_0}{\sqrt2}$. Penguatannya belum turun 3 dB, sehingga $\omega_{3dB}\ge\frac1{b_1}$. ¦ **Step 3: the lower bound.** So at $\omega=\frac1{b_1}$, $|H| \ge \frac{A_0}{\sqrt2}$. The gain has not yet fallen by 3 dB, so $\omega_{3dB}\ge\frac1{b_1}$.
. **Langkah 4: batas atasnya.** Pada $\omega=p_1$ kutub yang paling lambat saja sudah menurunkan $|H|$ sebanyak $\sqrt2$ kali. Faktor lain hanya memperkecilnya lagi. $\blacksquare$ ¦ **Step 4: the upper bound.** At $\omega=p_1$ the slowest pole alone already lowers $|H|$ by $\sqrt2$. The other factors only reduce it further. $\blacksquare$
. **Artinya.** Kalau taksirannya memenuhi spesifikasi, rangkaian yang sebenarnya juga memenuhinya. ¦ **What it means.** If the estimate meets the specification, the real circuit does too.
. **Batas berlakunya:** kutub kompleks atau nol merusak kedua batas ini. Taksirannya juga bisa jauh terlalu kecil. Untuk $N$ kutub yang sama besar $p$, taksirannya $\frac{p}{N}$, sedangkan yang sebenarnya $p\sqrt{2^{1/N}-1}$. Untuk $N = 3$ itu 0.33 dibandingkan dengan 0.51. ¦ **Where it stops:** complex poles or zeros break both bounds. The estimate can also be far too small. For $N$ equal poles $p$ the estimate is $\frac{p}{N}$, while the truth is $p\sqrt{2^{1/N}-1}$. For $N = 3$ that is 0.33 against 0.51.
}
. Kegunaan yang lebih penting adalah daftarnya. Setiap suku $R_{i0}C_i$ menunjukkan sumbangan satu kapasitor, sehingga suku terbesar menunjukkan simpul mana yang harus diperbaiki dulu. ¦ The more important use is the list itself. Each term $R_{i0}C_i$ shows the share of one capacitor, so the largest term shows which node to repair first.
{= Sebuah tahap emitor bersama bekerja pada 1 mA dengan $\beta = 100$. Hambatan sumbernya $R_s = 1$ kΩ, bebannya $R_L = 3$ kΩ. Kapasitansinya $C_\pi = 20$ pF (basis-emitor), $C_\mu = 2$ pF (basis-kolektor), dan $C_L = 5$ pF (beban). Mana yang paling lambat? ¦ A common-emitter stage runs at 1 mA with $\beta = 100$. The source resistance is $R_s = 1$ kΩ and the load $R_L = 3$ kΩ. The capacitances are $C_\pi = 20$ pF (base-emitter), $C_\mu = 2$ pF (base-collector) and $C_L = 5$ pF (load). Which is the slowest?
. **Hambatan di basis.** $g_m=38.7$ mS dan $r_\pi=2.585$ kΩ, sehingga $R_s\parallel r_\pi = 721$ Ω. ¦ **The resistance at the base.** $g_m=38.7$ mS and $r_\pi=2.585$ kΩ, so $R_s\parallel r_\pi = 721$ Ω.
. **Ketiga suku.** $C_\pi$ memberi 14.4 ns. $C_\mu$ terpasang di antara masukan dan keluaran, sehingga melihat $721 + 3000 + 38.7\ \text{mS}\cdot721\cdot3000$ Ω, yaitu 87.4 kΩ. Sukunya **175 ns**. $C_L$ memberi 15 ns. ¦ **The three terms.** $C_\pi$ gives 14.4 ns. $C_\mu$ sits between input and output, so it sees $721 + 3000 + 38.7\ \text{mS}\cdot721\cdot3000$ Ω, which is 87.4 kΩ. Its term is **175 ns**. $C_L$ gives 15 ns.
. **Taksirannya.** Jumlahnya 204 ns, yaitu 0.78 MHz. Sebanyak 86% berasal dari kapasitor yang terkecil. ¦ **The estimate.** The sum is 204 ns, or 0.78 MHz. Of it, 86% comes from the smallest capacitor.
. **Perbaikannya.** Dengan [kaskode](#/electronics/lessons/ss-kaskode), $C_\mu$ hanya melihat 1.47 kΩ. Jumlahnya turun menjadi 38.9 ns, yaitu **4.1 MHz**. ¦ **The repair.** With a [cascode](#/electronics/lessons/ss-kaskode), $C_\mu$ sees only 1.47 kΩ. The sum falls to 38.9 ns, or **4.1 MHz**.
}
& ss-taksir Penguat dengan dua kutub nyata: $|H|$ yang sebenarnya, dan taksiran satu kutub di $\frac{1}{b_1}$. Geser perbandingan kedua kutubnya. ¦ An amplifier with two real poles: the true $|H|$, and the one-pole estimate at $\frac{1}{b_1}$. Slide the ratio of the two poles.
# Tunda dan waktu naik ¦ Delay and rise time
. Rangkaian digital tidak menanyakan lebar pita, melainkan kapan sebuah sinyal sampai. Ternyata $b_1$ yang sama juga menjawabnya. ¦ A digital circuit does not ask about bandwidth, but about when a signal arrives. The same $b_1$ turns out to answer that as well.
: Tunda Elmore ¦ Elmore delay :: rata-rata waktu tiba sebuah pulsa pendek di keluaran, kalau bentuk pulsa itu dianggap sebagai sebaran waktu tiba. ¦ the mean arrival time of a short pulse at the output, treating the shape of that pulse as a distribution of arrival times.
: Waktu naik $t_r$ ¦ Rise time $t_r$ :: waktu yang diperlukan sebuah tepi sinyal untuk naik dari 10% sampai 90%. Untuk satu kutub berfrekuensi $f$, $t_r\approx\frac{0.35}f$. ¦ the time a signal edge needs to rise from 10% to 90%. For a single pole of frequency $f$, $t_r\approx\frac{0.35}f$.
{! Anggap respons impuls $h(t) \ge 0$ sebagai sebaran waktu tiba. Rata-ratanya tepat $b_1$. Untuk tahap yang dipasang seri, tundanya dijumlahkan, dan **kuadrat** lebarnya juga dijumlahkan. ¦ Treat an impulse response $h(t) \ge 0$ as a distribution of arrival times. Its mean is exactly $b_1$. For stages in series the delays add, and the **squares** of the widths add too.
. **Asumsi:** $h \ge 0$, artinya respons langkahnya tidak pernah melewati nilai akhirnya. Penguatan awalnya dinormalkan menjadi 1, dan tidak ada nol, sehingga $H = \frac{1}{1 + b_1s + b_2s^2 + \dots}$. ¦ **Assumption:** $h \ge 0$, meaning that the step response never overshoots its final value. The gain at zero frequency is normalised to 1, and there are no zeros, so $H = \frac{1}{1 + b_1s + b_2s^2 + \dots}$.
. **Langkah 1: kembangkan $H$ dengan dua cara.** Dari definisi transformasi Laplace, $H(s) = \int h\,e^{-st}dt = 1 - s\,\overline t + \frac{s^2}{2}\overline{t^2} - \dots$, dengan $\overline t$ rata-rata waktu dan $\overline{t^2}$ rata-rata kuadratnya. Dari bentuk pecahannya, $H = 1 - b_1s + (b_1^2 - b_2)s^2 - \dots$ ¦ **Step 1: expand $H$ in two ways.** From the definition of the Laplace transform, $H(s) = \int h\,e^{-st}dt = 1 - s\,\overline t + \frac{s^2}{2}\overline{t^2} - \dots$, with $\overline t$ the mean time and $\overline{t^2}$ the mean of its square. From the fraction, $H = 1 - b_1s + (b_1^2 - b_2)s^2 - \dots$
. **Langkah 2: samakan sukunya.** $\overline t = b_1$. Ragamnya, yaitu ukuran kuadrat lebar sebarannya, $\sigma^2 = \overline{t^2} - \overline t^2 = b_1^2 - 2b_2$. ¦ **Step 2: match the terms.** $\overline t = b_1$. The variance, a measure of the squared width of the distribution, is $\sigma^2 = \overline{t^2} - \overline t^2 = b_1^2 - 2b_2$.
. **Langkah 3: tahap yang seri.** Fungsi transfernya dikalikan, sehingga $\ln H$ dijumlahkan. Suku $s$ dan $s^2$ dari $\ln H$ adalah $-\overline t$ dan $\frac{\sigma^2}{2}$, jadi keduanya juga dijumlahkan. $\blacksquare$ ¦ **Step 3: stages in series.** The transfer functions multiply, so $\ln H$ adds. The $s$ and $s^2$ terms of $\ln H$ are $-\overline t$ and $\frac{\sigma^2}{2}$, so these add as well. $\blacksquare$
. **Artinya.** Waktu naik sebanding dengan lebar sebarannya. Karena itu $t_r \approx \sqrt{t_{r1}^2 + t_{r2}^2 + \dots}$. Rumus tundanya dipakai untuk menaksir jalur logam di setiap chip digital. ¦ **What it means.** Rise time is proportional to the width of the distribution. Therefore $t_r \approx \sqrt{t_{r1}^2 + t_{r2}^2 + \dots}$. The delay formula is used to estimate the metal wires in every digital chip.
. **Batas berlakunya:** rata-rata tidak sama dengan titik tengah. Untuk satu RC, waktu sampai 50% adalah $0.69RC$, bukan $RC$. ¦ **Where it stops:** a mean is not the same as a midpoint. For one RC the time to reach 50% is $0.69RC$, not $RC$.
}
{= Sebuah osiloskop dengan lebar pita 100 MHz mengukur pulsa yang tepinya naik dalam 2 ns, lewat probe 200 MHz. Berapa waktu naik yang terbaca? ¦ An oscilloscope with a bandwidth of 100 MHz measures a pulse whose edge rises in 2 ns, through a 200 MHz probe. What rise time does it show?
. **Waktu naik alatnya.** $t_r = \frac{0.35}{f}$ memberi 3.5 ns untuk osiloskop dan 1.75 ns untuk probe. ¦ **The rise times of the instruments.** $t_r = \frac{0.35}{f}$ gives 3.5 ns for the oscilloscope and 1.75 ns for the probe.
. **Yang terbaca.** $\sqrt{2^2 + 3.5^2 + 1.75^2} = 4.4$ ns. Lebih dari separuh angka itu berasal dari alat ukurnya sendiri. ¦ **What is shown.** $\sqrt{2^2 + 3.5^2 + 1.75^2} = 4.4$ ns. More than half of that number comes from the instruments themselves.
}
# Ringkasan ¦ Summary
| Pertanyaan ¦ Question | Jawaban ¦ Answer |
| Taksiran lebar pita ¦ Estimated bandwidth | $\omega_{3dB}\approx\frac1{\sum R_{i0}C_i}$, batas bawah untuk kutub nyata ¦ $\omega_{3dB}\approx\frac1{\sum R_{i0}C_i}$, a lower bound for real poles |
| Kapasitor yang diperbaiki dulu ¦ Capacitor to repair first | yang $R_{i0}C_i$-nya terbesar ¦ the one with the largest $R_{i0}C_i$ |
| Tunda rata-rata ¦ Mean delay | $b_1$, dijumlahkan ¦ $b_1$, which adds |
| Waktu naik gabungan ¦ Combined rise time | $\sqrt{t_{r1}^2+t_{r2}^2+\dots}$ |
# Tantangan ¦ Challenges
{ **Koefisien kedua.** Buktikan bahwa untuk dua kapasitor $b_2 = R_{10}C_1\cdot R_{2}^{(1)}C_2$, dengan $R_2^{(1)}$ hambatan yang dilihat $C_2$ saat $C_1$ **dihubung singkat**. Lalu tunjukkan bahwa $R_{10}R_2^{(1)} = R_{20}R_1^{(2)}$. ¦ **The second coefficient.** Prove that for two capacitors $b_2 = R_{10}C_1\cdot R_{2}^{(1)}C_2$, with $R_2^{(1)}$ the resistance seen by $C_2$ with $C_1$ **shorted**. Then show that $R_{10}R_2^{(1)} = R_{20}R_1^{(2)}$.
. **Langkah 1: bentuk penyebutnya.** $C_i$ hanya muncul sebagai $sC_i$, dan setiap kapasitor masuk secara linear. Jadi penyebutnya $1 + s(R_{10}C_1 + R_{20}C_2) + s^2kC_1C_2$, dengan $k$ yang harus dicari. ¦ **Step 1: the form of the denominator.** $C_i$ appears only as $sC_i$, and each capacitor enters linearly. So the denominator is $1 + s(R_{10}C_1 + R_{20}C_2) + s^2kC_1C_2$, with $k$ to be found.
. **Langkah 2: biarkan $C_1\to\infty$.** Kapasitor itu lalu menjadi hubung singkat, dan penyebutnya mendekati $sC_1(R_{10} + skC_2)$. Konstanta waktunya $\frac{kC_2}{R_{10}}$, yang harus sama dengan $R_2^{(1)}C_2$. Jadi $k = R_{10}R_2^{(1)}$. ¦ **Step 2: let $C_1\to\infty$.** That capacitor then becomes a short, and the denominator approaches $sC_1(R_{10} + skC_2)$. Its time constant is $\frac{kC_2}{R_{10}}$, which must equal $R_2^{(1)}C_2$. So $k = R_{10}R_2^{(1)}$.
. **Langkah 3: tukar perannya.** Dengan $C_2\to\infty$ kita memperoleh $k = R_{20}R_1^{(2)}$ untuk $k$ yang sama. $\blacksquare$ ¦ **Step 3: swap the roles.** With $C_2\to\infty$ we obtain $k = R_{20}R_1^{(2)}$ for the same $k$. $\blacksquare$
}
{ **Netralisasi.** Di sebuah penguat diferensial, sebuah kapasitor $C_N$ dipasang dari setiap keluaran ke masukan yang **berlawanan**. Buktikan bahwa $C_N = C_{gd}$ menghapus efek Miller. Apa yang terjadi kalau $C_N$ 20% terlalu besar dan penguatannya $A=30$? ¦ **Neutralisation.** In a differential amplifier a capacitor $C_N$ is connected from each output to the **opposite** input. Prove that $C_N = C_{gd}$ removes the Miller effect. What happens if $C_N$ is 20% too large and the gain is $A=30$?
. **Langkah 1: arus di masukan.** Misalkan tegangan masukannya $v$. Keluaran di sisi yang sama bergerak $-Av$, dan keluaran di sisi lain $+Av$. Arus lewat $C_{gd}$ adalah $s C_{gd}(1+A)v$, dan lewat $C_N$ adalah $sC_N(1-A)v$. ¦ **Step 1: the current at the input.** Let the input voltage be $v$. The output on the same side moves by $-Av$, and the output on the other side by $+Av$. The current through $C_{gd}$ is $s C_{gd}(1+A)v$, and through $C_N$ it is $sC_N(1-A)v$.
. **Langkah 2: jumlahkan.** $s\left[(C_{gd}+C_N) + A(C_{gd}-C_N)\right]v$. Untuk $C_N=C_{gd}$ hasilnya $2sC_{gd}v$, dan penguatannya tidak lagi muncul. $\blacksquare$ ¦ **Step 2: add them.** $s\left[(C_{gd}+C_N) + A(C_{gd}-C_N)\right]v$. For $C_N=C_{gd}$ this is $2sC_{gd}v$, and the gain no longer appears. $\blacksquare$
. **Langkah 3: 20% terlalu besar.** Kapasitansi masukannya $C_{gd}(2.2 - 30\cdot0.2) = -3.8C_{gd}$, yang negatif. Kapasitansi negatif bisa ikut menghapus $C_{gs}$, tetapi juga bisa membuat rangkaiannya berosilasi. ¦ **Step 3: 20% too large.** The input capacitance is $C_{gd}(2.2 - 30\cdot0.2) = -3.8C_{gd}$, which is negative. A negative capacitance can also cancel $C_{gs}$, but it can make the circuit oscillate as well.
}
{ **Kawat RC.** Sebuah kawat berhambatan total $R$ dan berkapasitansi total $C$ dibagi menjadi $N$ potong yang sama. Buktikan bahwa tunda Elmore-nya $\frac{RC}{2}\left(1+\frac1N\right)$. Mengapa kawat yang dua kali lebih panjang empat kali lebih lambat, dan bagaimana mengatasinya? ¦ **The RC wire.** A wire of total resistance $R$ and total capacitance $C$ is cut into $N$ equal pieces. Prove that its Elmore delay is $\frac{RC}{2}\left(1+\frac1N\right)$. Why is a wire twice as long four times as slow, and how can that be avoided?
. **Langkah 1: setiap potong.** Kapasitor potongan ke-$k$ sebesar $\frac CN$, dan hambatan dari sumber sampai ke sana $\frac{kR}N$. ¦ **Step 1: each piece.** The capacitor of the $k$-th piece is $\frac CN$, and the resistance from the source up to it is $\frac{kR}N$.
. **Langkah 2: jumlahkan.** $\sum_{k=1}^N\frac{kR}{N}\cdot\frac CN = \frac{RC}{N^2}\cdot\frac{N(N+1)}{2}$. $\blacksquare$ ¦ **Step 2: add.** $\sum_{k=1}^N\frac{kR}{N}\cdot\frac CN = \frac{RC}{N^2}\cdot\frac{N(N+1)}{2}$. $\blacksquare$
. **Artinya.** $R$ dan $C$ sama-sama sebanding dengan panjang kawatnya, sehingga tundanya sebanding dengan kuadrat panjang. Kalau inverter penguat disisipkan setiap beberapa ratus mikrometer, setiap potongan punya tunda yang tetap, dan tunda totalnya kembali sebanding dengan panjang. ¦ **What it means.** Both $R$ and $C$ are proportional to the length of the wire, so the delay goes as the square of the length. If inverters are inserted as repeaters every few hundred micrometres, each section has a fixed delay, and the total delay is proportional to the length again.
}
? Sebuah penguat punya tiga konstanta waktu rangkaian terbuka, yaitu 2, 3, dan 5 ns. Berapa taksiran lebar pitanya? ¦ An amplifier has three open-circuit time constants, 2, 3 and 5 ns. What is its estimated bandwidth?
+ 16 MHz
- 32 MHz
- 100 MHz
- 53 MHz
^ Jumlahnya 10 ns, sehingga $\frac{1}{2\pi\cdot10\ \text{ns}}=16$ MHz. ¦ The sum is 10 ns, so $\frac{1}{2\pi\cdot10\ \text{ns}}=16$ MHz.
? Semua kutub sebuah penguat nyata dan tidak ada nol. Bagaimana lebar pita sebenarnya dibandingkan dengan taksiran OCT? ¦ All poles of an amplifier are real and there are no zeros. How does its true bandwidth compare with the OCT estimate?
+ Paling sedikit sebesar taksirannya ¦ It is at least the estimate
- Paling banyak sebesar taksirannya ¦ It is at most the estimate
- Tepat sama dengan taksirannya ¦ It equals the estimate exactly
- Keduanya tidak bisa dibandingkan ¦ The two cannot be compared
^ Taksiran $\frac1{b_1}$ adalah batas bawah. ¦ The estimate $\frac1{b_1}$ is a lower bound.
? Kapasitor mana yang sebaiknya diperbaiki dulu untuk mempercepat sebuah penguat? ¦ Which capacitor should be improved first to speed up an amplifier?
+ Kapasitor yang $R_{i0}C_i$-nya terbesar ¦ The capacitor with the largest $R_{i0}C_i$
- Kapasitor yang kapasitansinya terbesar ¦ The capacitor with the largest capacitance
- Kapasitor yang ada di keluaran ¦ The capacitor at the output
- Kapasitor yang melihat hambatan terbesar ¦ The capacitor that sees the largest resistance
^ Suku terbesar menyumbang bagian terbesar dari $b_1$. ¦ The largest term contributes the largest share of $b_1$.
? Apakah setiap $R_{i0}C_i$ sama dengan kebalikan satu kutub? ¦ Does each $R_{i0}C_i$ equal the inverse of one pole?
+ Tidak, hanya jumlahnya yang sama dengan jumlah kebalikan kutubnya ¦ No, only their sum equals the sum of the inverse poles
- Ya, selalu ¦ Yes, always
- Ya, kalau rangkaiannya punya nol ¦ Yes, if the circuit has zeros
- Hanya untuk suku yang terbesar ¦ Only for the largest term
^ Yang berlaku adalah $\sum R_{i0}C_i = \sum\frac{1}{p_i}$. ¦ What holds is $\sum R_{i0}C_i = \sum\frac{1}{p_i}$.
? Dua tahap dengan waktu naik 3 ns dan 4 ns dipasang seri. Berapa waktu naik gabungannya? ¦ Two stages with rise times of 3 ns and 4 ns are connected in series. What is their combined rise time?
+ 5 ns
- 7 ns
- 4 ns
- 3.5 ns
^ Kuadratnya dijumlahkan: $\sqrt{9+16}$. ¦ The squares add: $\sqrt{9+16}$.
? Apakah kapasitor kopling 10 µF ikut dijumlahkan saat menaksir batas **atas** pita dengan OCT? ¦ Is a 10 µF coupling capacitor included when estimating the **upper** band limit with OCT?
+ Tidak, kapasitor itu dianggap hubung singkat ¦ No, it is treated as a short circuit
- Ya, dan sukunya yang terbesar ¦ Yes, and its term is the largest
- Ya, tetapi dibagi dengan $\beta$ ¦ Yes, but divided by $\beta$
- Hanya kalau terpasang di emitor ¦ Only if it is in the emitter
^ Kapasitor kopling menentukan batas **bawah** pita, yang dibahas di bab berikutnya. ¦ The coupling capacitor sets the **lower** band limit, which the next chapter treats.
`),

lesson('ss-sct', 'ss-inti', 'Ujung bawah pita ¦ The lower end of the band', 'Bab ini menaksir batas bawah pita sebuah penguat dengan konstanta waktu hubung singkat, lalu membagi kapasitansi di antara kapasitornya dengan jumlah terkecil. ¦ This chapter estimates the lower band limit of an amplifier with short-circuit time constants, and then shares capacitance among its capacitors with the smallest total.', String.raw`
. Sebuah penguat dari komponen terpisah memakai dua jenis kapasitor besar. **Kapasitor kopling** meneruskan sinyal dari satu tahap ke tahap berikutnya tetapi menahan arus searahnya, sehingga bias kedua tahapnya terpisah. **Kapasitor bypass** menghubungkan emitor ke ground untuk sinyal, sehingga resistor emitornya tidak menurunkan penguatan. ¦ An amplifier made of separate components uses two kinds of large capacitor. A **coupling capacitor** passes the signal from one stage to the next but blocks its direct current, so the bias of the two stages stays separate. A **bypass capacitor** connects the emitter to ground for signals, so that the emitter resistor does not lower the gain.
. Impedansi kapasitor $\frac1{\omega C}$ membesar kalau frekuensinya turun. Di frekuensi yang cukup rendah, kedua jenis kapasitor ini berhenti bekerja dan penguatannya turun. Bab ini mencari frekuensi itu. ¦ The impedance $\frac1{\omega C}$ of a capacitor grows as the frequency falls. At a low enough frequency both kinds stop working and the gain drops. This chapter finds that frequency.
: Batas bawah pita $\omega_L$ ¦ Lower band limit $\omega_L$ :: frekuensi sudut tempat penguatannya turun menjadi $\frac1{\sqrt2}$ nilai pita tengahnya, di sisi frekuensi rendah. $f_L=\frac{\omega_L}{2\pi}$. ¦ the angular frequency at which the gain has fallen to $\frac1{\sqrt2}$ of its midband value, on the low-frequency side. $f_L=\frac{\omega_L}{2\pi}$.
: Konstanta waktu hubung singkat (SCT) ¦ Short-circuit time constant (SCT) :: hasil kali $R_{is}C_i$. $R_{is}$ adalah hambatan yang dilihat kapasitor ke-$i$ saat semua kapasitor besar lain **dihubung singkat** dan sumber sinyalnya dimatikan. ¦ the product $R_{is}C_i$. $R_{is}$ is the resistance seen by the $i$-th capacitor with all other large capacitors **shorted** and the signal source turned off.
# Menaksir batas bawahnya ¦ Estimating the lower limit
. Bab [sebelumnya](#/electronics/lessons/ss-oct) melepas semua kapasitor lain, karena di dekat batas **atas** pita kapasitor kecil baru mulai menghantar. Di dekat batas **bawah**, kapasitor yang lain sudah menghantar penuh, sehingga kita menghubung singkatnya. ¦ The [previous chapter](#/electronics/lessons/ss-oct) removed all other capacitors, because near the **upper** band limit the small capacitors only begin to conduct. Near the **lower** limit the other capacitors already conduct fully, so we short them.
{! Penyebut fungsi transfer rangkaian dengan $n$ kapasitor adalah $s^n + s^{n-1}\sum\frac{1}{R_{is}C_i} + \dots$, dengan $R_{is}$ hambatan yang dilihat $C_i$ saat semua kapasitor lain **dihubung singkat**. Karena itu $\omega_L \approx \sum\frac{1}{R_{is}C_i}$. ¦ The transfer-function denominator of a circuit with $n$ capacitors is $s^n + s^{n-1}\sum\frac{1}{R_{is}C_i} + \dots$, with $R_{is}$ the resistance seen by $C_i$ with all the others **shorted**. Therefore $\omega_L \approx \sum\frac{1}{R_{is}C_i}$.
. **Asumsi:** kapasitornya saling bebas, artinya tidak ada loop yang hanya berisi kapasitor. ¦ **Assumption:** the capacitors are independent, meaning that no loop consists of capacitors alone.
. **Langkah 1: ganti variabel.** Tulis $q = \frac1s$. Impedansi kapasitor $\frac{1}{sC} = q\cdot\frac1C$. Dalam variabel $q$ kapasitor berperilaku seperti **induktor** sebesar $L = \frac1C$, dan pada $q = 0$ semuanya hubung singkat. ¦ **Step 1: change the variable.** Write $q = \frac1s$. The impedance of a capacitor is $\frac{1}{sC} = q\cdot\frac1C$. In the variable $q$ a capacitor behaves like an **inductor** $L = \frac1C$, and at $q = 0$ all of them are short circuits.
. **Langkah 2: pakai bukti OCT.** Bukti untuk konstanta waktu rangkaian terbuka juga berlaku dengan $\frac{L_i}{R_{is}}$ sebagai ganti $R_{i0}C_i$. Penyebutnya karena itu $1 + q\sum\frac{L_i}{R_{is}} + \dots$ ¦ **Step 2: use the OCT proof.** The proof for open-circuit time constants also works with $\frac{L_i}{R_{is}}$ in place of $R_{i0}C_i$. The denominator is therefore $1 + q\sum\frac{L_i}{R_{is}} + \dots$
. **Langkah 3: kembali ke $s$.** Kalikan dengan $s^n$ dan masukkan $L_i=\frac1{C_i}$. $\blacksquare$ ¦ **Step 3: return to $s$.** Multiply by $s^n$ and insert $L_i=\frac1{C_i}$. $\blacksquare$
. **Artinya.** Untuk kutub yang nyata dengan semua nol di frekuensi nol, ketaksamaan di bab sebelumnya memberi $p_{max} \le \omega_L \le \sum\frac{1}{R_{is}C_i}$, dengan $p_{max}$ kutub terbesar. Jadi batas bawah yang sebenarnya tidak pernah lebih tinggi daripada taksirannya. Taksiran ini sekali lagi berada di sisi yang aman. ¦ **What it means.** For real poles with all zeros at zero frequency, the inequality of the previous chapter gives $p_{max} \le \omega_L \le \sum\frac{1}{R_{is}C_i}$, with $p_{max}$ the largest pole. So the true lower limit is never higher than the estimate. Once again the estimate is on the safe side.
. **Batas berlakunya:** kapasitor bypass memberi nol di $\frac{1}{R_EC_E}$, bukan di frekuensi nol. Kalau nol itu dekat dengan kutubnya, taksirannya terlalu tinggi. ¦ **Where it stops:** a bypass capacitor gives a zero at $\frac{1}{R_EC_E}$, not at zero frequency. If that zero is near its pole, the estimate is too high.
}
{= Sebuah tahap emitor bersama bekerja pada 1 mA dengan $\beta = 150$. Hambatan sumbernya 1 kΩ, bias basisnya 8 kΩ, $R_E = 1.3$ kΩ, $R_C = 4.7$ kΩ, dan bebannya 10 kΩ. Berapa hambatan yang dilihat kapasitor kopling masukan, kapasitor kopling keluaran, dan kapasitor bypass? ¦ A common-emitter stage runs at 1 mA with $\beta = 150$. The source resistance is 1 kΩ, the base bias 8 kΩ, $R_E = 1.3$ kΩ, $R_C = 4.7$ kΩ, and the load 10 kΩ. What resistance is seen by the input coupling capacitor, the output coupling capacitor and the bypass capacitor?
. **Masukan.** $r_\pi = 3.88$ kΩ. Dengan emitor di ground, kapasitornya melihat $1 + (8\parallel3.88) = 3.61$ kΩ. ¦ **Input.** $r_\pi = 3.88$ kΩ. With the emitter at ground the capacitor sees $1 + (8\parallel3.88) = 3.61$ kΩ.
. **Keluaran.** Kapasitornya melihat $4.7 + 10 = 14.7$ kΩ. ¦ **Output.** The capacitor sees $4.7 + 10 = 14.7$ kΩ.
. **Emitor.** Hambatan di sisi basis tampak $\beta+1$ kali lebih kecil dari emitor, sehingga $1.3\ \text{k}\Omega\parallel\frac{r_\pi + (1\parallel8)\ \text{k}\Omega}{151}$ memberi **30.8 Ω**. ¦ **Emitter.** Resistance on the base side looks $\beta+1$ times smaller from the emitter, so $1.3\ \text{k}\Omega\parallel\frac{r_\pi + (1\parallel8)\ \text{k}\Omega}{151}$ gives **30.8 Ω**.
. **Artinya.** Hambatan di emitor lebih dari seratus kali lebih kecil daripada yang lain. Untuk konstanta waktu yang sama, kapasitor bypass harus lebih dari seratus kali lebih besar. ¦ **What it means.** The resistance at the emitter is more than a hundred times smaller than the others. For the same time constant the bypass capacitor must be more than a hundred times larger.
}
# Membagi kapasitansinya ¦ Sharing out the capacitance
. Untuk $\omega_L$ yang ditentukan, banyak pilihan $C_1,C_2,C_3$ yang memenuhinya. Mana yang jumlah kapasitansinya, jadi juga harga dan ukurannya, paling kecil? ¦ For a given $\omega_L$, many choices of $C_1,C_2,C_3$ meet it. Which has the smallest total capacitance, and so the smallest cost and size?
{! Untuk $\omega_L = \sum\frac{1}{R_iC_i}$ yang ditentukan, jumlah kapasitansi terkecil adalah $\frac{1}{\omega_L}\left(\sum\frac{1}{\sqrt{R_i}}\right)^2$, yang dicapai dengan $C_i \propto \frac{1}{\sqrt{R_i}}$. ¦ For a given $\omega_L = \sum\frac{1}{R_iC_i}$, the smallest total capacitance is $\frac{1}{\omega_L}\left(\sum\frac{1}{\sqrt{R_i}}\right)^2$, reached with $C_i \propto \frac{1}{\sqrt{R_i}}$.
. **Asumsi:** harga dan luas sebanding dengan kapasitansi, dan taksiran SCT dianggap tepat. ¦ **Assumption:** cost and area are proportional to capacitance, and the SCT estimate is taken as exact.
. **Langkah 1: ketaksamaan Cauchy-Schwarz.** Untuk dua daftar bilangan, $\left(\sum a_i^2\right)\left(\sum b_i^2\right)\ge\left(\sum a_ib_i\right)^2$. Ambil $a_i=\sqrt{C_i}$ dan $b_i=\frac1{\sqrt{R_iC_i}}$: ¦ **Step 1: the Cauchy–Schwarz inequality.** For two lists of numbers, $\left(\sum a_i^2\right)\left(\sum b_i^2\right)\ge\left(\sum a_ib_i\right)^2$. Take $a_i=\sqrt{C_i}$ and $b_i=\frac1{\sqrt{R_iC_i}}$:
= \left(\sum C_i\right)\left(\sum\frac{1}{R_iC_i}\right) \ge \left(\sum\sqrt{C_i}\cdot\frac{1}{\sqrt{R_iC_i}}\right)^2 = \left(\sum\frac{1}{\sqrt{R_i}}\right)^2
. **Langkah 2: baca hasilnya.** Faktor kedua di kiri adalah $\omega_L$, jadi jumlah kapasitansinya paling sedikit seperti pernyataannya. Kesamaan terjadi kalau $a_i\propto b_i$, yaitu $C_i\propto\frac1{\sqrt{R_i}}$. $\blacksquare$ ¦ **Step 2: read the result.** The second factor on the left is $\omega_L$, so the total capacitance is at least as stated. Equality holds when $a_i\propto b_i$, which is $C_i\propto\frac1{\sqrt{R_i}}$. $\blacksquare$
. **Artinya.** Simpul berhambatan kecil mendapat kapasitor lebih besar, tetapi hanya sebanding dengan akar perbandingannya. ¦ **What it means.** A node with a small resistance gets a larger capacitor, but only in proportion to the square root of the ratio.
. **Batas berlakunya:** kapasitor hanya dijual dalam beberapa nilai per dekade, dan kapasitor elektrolit bisa meleset 20%. Karena itu bulatkan nilainya ke atas. ¦ **Where it stops:** capacitors are sold in only a few values per decade, and electrolytic ones can be off by 20%. Round the values up.
}
{= Rancang penguat tadi untuk $f_L = 100$ Hz. Bandingkan pembagian yang optimal dengan pembagian rata, yaitu setiap kapasitor menyumbang sepertiga $\omega_L$. ¦ Design the amplifier above for $f_L = 100$ Hz. Compare the optimal sharing with an equal one, in which each capacitor contributes a third of $\omega_L$.
. **Optimal.** Masukan 5.4 µF, emitor 58.8 µF, dan keluaran 2.7 µF. Jumlahnya **66.9 µF**. ¦ **Optimal.** Input 5.4 µF, emitter 58.8 µF and output 2.7 µF. The total is **66.9 µF**.
. **Rata.** 1.3, 155, dan 0.32 µF. Jumlahnya 157 µF, lebih dari dua kali lipat. ¦ **Equal.** 1.3, 155 and 0.32 µF. The total is 157 µF, more than twice as much.
. **Artinya.** Biarkan kapasitor emitor menyumbang hampir seluruh $\omega_L$, dan besarkan sedikit kedua kapasitor yang lain. ¦ **What it means.** Let the emitter capacitor contribute nearly all of $\omega_L$, and make the other two a little larger.
}
& ss-bawah Penguatan emitor bersama tadi di frekuensi rendah. Geser $C_E$. Kutub dan nolnya bergerak bersama, dan perbandingan keduanya tetap. ¦ The gain of that common emitter at low frequencies. Slide $C_E$. Its pole and zero move together, and their ratio stays the same.
# Ringkasan ¦ Summary
| Sifat ¦ Property | Batas atas (OCT) ¦ Upper limit (OCT) | Batas bawah (SCT) ¦ Lower limit (SCT) |
| Kapasitor lain ¦ Other capacitors | dilepas ¦ removed | dihubung singkat ¦ shorted |
| Taksiran ¦ Estimate | $\omega_H\approx\frac1{\sum R_{i0}C_i}$ | $\omega_L\approx\sum\frac1{R_{is}C_i}$ |
| Kapasitor yang dihitung ¦ Capacitors counted | kapasitansi kecil di dalam transistor ¦ small capacitances inside the transistors | kopling dan bypass ¦ coupling and bypass |
# Tantangan ¦ Challenges
{ Buktikan bahwa perbandingan kutub dan nol akibat kapasitor bypass $C_E$ sama persis dengan perbandingan penguatan dengan dan tanpa bypass. Mengapa memang harus begitu? ¦ Prove that the ratio of pole to zero due to the bypass capacitor $C_E$ is exactly the ratio of the gain with and without the bypass. Why must it be so?
. **Langkah 1: bentuknya.** Dengan satu kapasitor, $H = H_\infty\frac{s + z}{s + p}$, dengan $z$ nolnya, $p$ kutubnya, dan $H_\infty$ penguatan saat $C_E$ menghantar penuh. Di frekuensi nol $C_E$ tidak bekerja, dan $H(0) = H_\infty\frac zp$. Jadi $\frac{H_\infty}{H(0)}=\frac pz$. $\blacksquare$ ¦ **Step 1: the form.** With one capacitor, $H = H_\infty\frac{s + z}{s + p}$, with $z$ the zero, $p$ the pole and $H_\infty$ the gain when $C_E$ conducts fully. At zero frequency $C_E$ does nothing, and $H(0) = H_\infty\frac zp$. So $\frac{H_\infty}{H(0)}=\frac pz$. $\blacksquare$
. **Langkah 2: letak keduanya.** Nolnya berada di tempat impedansi $R_E\parallel C_E$ menjadi tak hingga, sehingga tidak ada arus sinyal: $z=\frac{1}{R_EC_E}$. Kutubnya $p=\frac{1}{(R_E\parallel R_e)C_E}$, dengan $R_e$ hambatan yang terlihat ke arah emitor. Jadi $\frac pz = 1 + \frac{R_E}{R_e}$. ¦ **Step 2: where they lie.** The zero is where the impedance of $R_E\parallel C_E$ becomes infinite, so that no signal current flows: $z=\frac{1}{R_EC_E}$. The pole is $p=\frac{1}{(R_E\parallel R_e)C_E}$, with $R_e$ the resistance looking into the emitter. So $\frac pz = 1 + \frac{R_E}{R_e}$.
. **Mengapa harus begitu.** Di antara $z$ dan $p$ penguatannya naik sebanding dengan frekuensi, sehingga kenaikan seluruhnya sama dengan perbandingan kedua frekuensi itu. ¦ **Why it must be so.** Between $z$ and $p$ the gain rises in proportion to the frequency, so the total rise equals the ratio of those two frequencies.
}
{ Sebuah penguat dengan satu kutub di $f_L$ dilewati gelombang kotak berfrekuensi $f \gg f_L$. Buktikan bahwa puncak gelombangnya turun sebesar bagian $\approx\frac{\pi f_L}{f}$ dalam setengah periode. Berapa $f_L$ terbesar supaya penurunannya di bawah 2% untuk gelombang 50 Hz? ¦ An amplifier with one pole at $f_L$ passes a square wave of frequency $f \gg f_L$. Prove that the tops of the wave droop by a fraction $\approx\frac{\pi f_L}{f}$ in half a period. What is the largest $f_L$ for a droop below 2% at 50 Hz?
. **Langkah 1: peluruhannya.** Tegangan yang diteruskan meluruh dengan konstanta waktu $\frac1{2\pi f_L}$. Setengah periode lamanya $\frac1{2f}$. ¦ **Step 1: the decay.** The voltage passed on decays with a time constant $\frac1{2\pi f_L}$. Half a period lasts $\frac1{2f}$.
. **Langkah 2: penurunannya.** $1 - e^{-2\pi f_L/(2f)} \approx \frac{\pi f_L}{f}$, karena pangkatnya kecil. $\blacksquare$ ¦ **Step 2: the droop.** $1 - e^{-2\pi f_L/(2f)} \approx \frac{\pi f_L}{f}$, because the exponent is small. $\blacksquare$
. **Langkah 3: angkanya.** $f_L \le \frac{0.02\cdot50}{\pi} = 0.32$ Hz. ¦ **Step 3: the number.** $f_L \le \frac{0.02\cdot50}{\pi} = 0.32$ Hz.
. **Artinya.** Batas 20 Hz terdengar cukup untuk audio, tetapi ia mengubah **bentuk** gelombang jauh di atas 20 Hz. ¦ **What it means.** A limit of 20 Hz sounds enough for audio, but it changes the **shape** of waves far above 20 Hz.
}
{ Di dalam chip tidak ada tempat untuk kapasitor 59 µF. Sebagai gantinya, sebuah penguat berpenguatan $A$ diberi umpan balik negatif lewat integrator $\frac{\omega_i}{s}$ dari keluaran ke masukannya. Rangkaian ini disebut **servo DC**. Buktikan bahwa hasilnya lolos-tinggi dengan $\omega_L = A\omega_i$. Lalu hitung hambatan yang diperlukan integrator berkapasitor 10 pF untuk $f_L = 10$ Hz dan $A = 100$. ¦ A chip has no room for a 59 µF capacitor. Instead, an amplifier of gain $A$ gets negative feedback through an integrator $\frac{\omega_i}{s}$ from its output to its input. This circuit is called a **DC servo**. Prove that the result is high-pass with $\omega_L = A\omega_i$. Then find the resistance that an integrator with a 10 pF capacitor needs for $f_L = 10$ Hz and $A = 100$.
. **Langkah 1: loop tertutupnya.** $H = \frac{A}{1 + A\omega_i/s} = \frac{As}{s + A\omega_i}$. Ini fungsi lolos-tinggi dengan kutub di $A\omega_i$. $\blacksquare$ ¦ **Step 1: the closed loop.** $H = \frac{A}{1 + A\omega_i/s} = \frac{As}{s + A\omega_i}$. This is a high-pass function with its pole at $A\omega_i$. $\blacksquare$
. **Langkah 2: hambatannya.** $\omega_L=62.8$ rad/s, sehingga $\omega_i = \frac{62.8}{100}=0.628$ rad/s, dan $R = \frac{1}{0.628\cdot10^{-11}} = 160$ GΩ. ¦ **Step 2: the resistance.** $\omega_L=62.8$ rad/s, so $\omega_i = \frac{62.8}{100}=0.628$ rad/s, and $R = \frac{1}{0.628\cdot10^{-11}} = 160$ GΩ.
. **Artinya.** Hambatan sebesar itu dibuat dari MOS yang hampir mati. Penguat sinyal otak memakai rangkaian seperti ini. ¦ **What it means.** Such a resistance is made from a MOS transistor that is almost off. Amplifiers for brain signals use this kind of circuit.
}
? Saat menaksir $\omega_L$, dengan apa kapasitor besar yang lain diganti? ¦ When estimating $\omega_L$, what replaces the other large capacitors?
+ Hubung singkat ¦ Short circuits
- Rangkaian terbuka ¦ Open circuits
- Nilai aslinya ¦ Their own values
- Sumber arus ¦ Current sources
^ Di dekat pita tengah kapasitor itu sudah menghantar penuh. ¦ Near midband those capacitors already conduct fully.
? Satu-satunya kapasitor besar sebuah penguat adalah $C = 1$ µF, yang melihat $R = 5$ kΩ. Berapa $f_L$? ¦ The only large capacitor of an amplifier is $C = 1$ µF, which sees $R = 5$ kΩ. What is $f_L$?
+ 32 Hz
- 200 Hz
- 5 Hz
- 320 Hz
^ $f_L=\frac{1}{2\pi RC}$, dan $RC=5$ ms. ¦ $f_L=\frac{1}{2\pi RC}$, and $RC=5$ ms.
? Mengapa $C_E$ hampir selalu menjadi kapasitor terbesar? ¦ Why is $C_E$ nearly always the largest capacitor?
+ Karena hambatan yang terlihat ke emitor hanya $\approx\frac{1}{g_m}$ ¦ Because the resistance looking into the emitter is only $\approx\frac{1}{g_m}$
- Karena arus searahnya terbesar ¦ Because its direct current is the largest
- Karena tegangannya terbesar ¦ Because its voltage is the largest
- Karena efek Miller ¦ Because of the Miller effect
^ Untuk konstanta waktu yang sama, hambatan yang kecil memerlukan kapasitor yang besar. ¦ For the same time constant, a small resistance needs a large capacitor.
? Sebuah penguat punya dua kutub nyata di 30 dan 40 Hz, dan semua nolnya di frekuensi nol. Di antara nilai mana $f_L$ berada? ¦ An amplifier has two real poles at 30 and 40 Hz, and all its zeros at zero frequency. Between which values does $f_L$ lie?
+ 40 dan 70 Hz ¦ 40 and 70 Hz
- 30 dan 40 Hz ¦ 30 and 40 Hz
- 0 dan 30 Hz ¦ 0 and 30 Hz
- 70 dan 120 Hz ¦ 70 and 120 Hz
^ $p_{max} \le \omega_L \le \sum p$. Nilai sebenarnya 55 Hz. ¦ $p_{max} \le \omega_L \le \sum p$. The true value is 55 Hz.
? Semua kapasitor besar sebuah penguat digandakan. Apa yang terjadi pada $\omega_L$? ¦ Every large capacitor of an amplifier is doubled. What happens to $\omega_L$?
+ $\omega_L$ menjadi setengahnya ¦ $\omega_L$ halves
- $\omega_L$ menjadi dua kali ¦ $\omega_L$ doubles
- $\omega_L$ menjadi seperempatnya ¦ $\omega_L$ falls to a quarter
- $\omega_L$ tetap ¦ $\omega_L$ is unchanged
^ Setiap kutub dan nolnya menjadi setengahnya, sehingga seluruh kurvanya bergeser. ¦ Every pole and zero halves, so the whole curve shifts.
? Dua kapasitor melihat $R_1 = 100$ Ω dan $R_2 = 10$ kΩ. Berapa perbandingan $\frac{C_1}{C_2}$ yang optimal? ¦ Two capacitors see $R_1 = 100$ Ω and $R_2 = 10$ kΩ. What is the optimal ratio $\frac{C_1}{C_2}$?
+ 10
- 100
- 1
- 1000
^ Karena $C\propto\frac1{\sqrt R}$, perbandingannya $\sqrt{\frac{R_2}{R_1}}$. ¦ Since $C\propto\frac1{\sqrt R}$, the ratio is $\sqrt{\frac{R_2}{R_1}}$.
`),
];
