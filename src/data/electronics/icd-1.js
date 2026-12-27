// Digital IC design 1–6: the CMOS inverter, delay, power, static gates, pass transistors, dynamic logic. Notation: ../notation.js.
// Example technology of the course: 1 V supply, V_T = 0.3 V; a unit inverter (NMOS 1, PMOS 2) has τ = 3RC = 3 ps.
import { lesson } from '../notation.js';

export const IC_GATES = [
lesson('ic-inverter', 'ic-gerbang', 'Inverter CMOS sampai ke kurvanya ¦ The CMOS inverter down to its curve', 'Di mana ia beralih, berapa margin deraunya, dan seberapa rendah catu dayanya boleh turun. ¦ Where it switches, how much noise margin it has, and how low its supply may go.', String.raw`
. Di [abstraksi digital](#/electronics/lessons/el-abstraksi) inverter adalah kurva yang kita terima begitu saja. Sekarang kurvanya kita hitung dari dua transistor. Teknologi contoh di seluruh bagian ini: $V = 1$ V, $V_T = 0.3$ V untuk NMOS dan PMOS (besarnya). ¦ In [the digital abstraction](#/electronics/lessons/el-abstraksi) the inverter was a curve we simply accepted. Now we compute that curve from two transistors. The example technology throughout: $V = 1$ V, $V_T = 0.3$ V for NMOS and PMOS (in size).
@ skema/elCmos NMOS menarik ke bawah, PMOS ke atas. Arus keduanya harus sama di keadaan diam. ¦ The NMOS pulls down, the PMOS pulls up. At rest their currents must match.
# Titik ambang ¦ The switching threshold
. **Titik ambang** $V_M$ adalah masukan yang membuat keluaran sama dengan masukannya. ¦ The **switching threshold** $V_M$ is the input at which the output equals the input.
{! Dengan hukum kuadrat, $V_M = \frac{V_T + r(V - V_T)}{1+r}$ dengan $r = \sqrt{k_p/k_n}$. ¦ With the square law, $V_M = \frac{V_T + r(V - V_T)}{1+r}$ where $r = \sqrt{k_p/k_n}$.
. **Asumsi:** kanal panjang, $V > 2V_T$, dan panjang kanal yang termodulasi diabaikan. ¦ **Assumption:** long channels, $V > 2V_T$, and channel-length modulation neglected.
. Di $v_o = v_i$ drain setiap transistor sama dengan gerbangnya, jadi keduanya **jenuh**. Samakan arusnya: ¦ At $v_o = v_i$ each drain sits at its gate's voltage, so both are **saturated**. Equate the currents:
= \tfrac{k_n}2(V_M-V_T)^2 = \tfrac{k_p}2(V-V_M-V_T)^2\ \Rightarrow\ V_M - V_T = r\,(V-V_M-V_T)
. Selesaikan untuk $V_M$. $\blacksquare$ ¦ Solve for $V_M$. $\blacksquare$
. **Batas berlakunya:** di kanal pendek kecepatan elektron jenuh, dan arusnya sebanding $(v-V_T)^{\alpha}$ dengan $\alpha\approx1.3$. Rumusnya tetap, tapi $r = (k_p/k_n)^{1/\alpha}$, jadi $V_M$ lebih peka terhadap lebar. ¦ **Where it stops:** in short channels carrier velocity saturates and the current goes as $(v-V_T)^{\alpha}$ with $\alpha\approx1.3$. The formula stays, but $r = (k_p/k_n)^{1/\alpha}$, so $V_M$ depends more on the widths.
}
{= PMOS dibuat selebar NMOS, padahal lubang dua kali lebih lambat. Di mana $V_M$? ¦ The PMOS is made as wide as the NMOS, though holes are twice as slow. Where is $V_M$?
. $r = \sqrt{0.5} = 0.707$: $V_M = \frac{0.3+0.707\cdot0.7}{1.707} = 0.466$ V. Hanya bergeser 34 mV dari tengah. Akar kuadratnya membuat inverter pemaaf, dan banyak pustaka sel memang memakai PMOS yang sempit untuk menghemat kapasitansi. ¦ $r = \sqrt{0.5} = 0.707$: $V_M = \frac{0.3+0.707\cdot0.7}{1.707} = 0.466$ V. Only 34 mV off centre. The square root makes the inverter forgiving, and many cell libraries do use narrow PMOS to save capacitance.
}
& ic-vtc Kurva transfer dan arus yang lewat. Geser kekuatan PMOS terhadap NMOS. ¦ The transfer curve and the through current. Move the strength of the PMOS relative to the NMOS.
# Margin derau ¦ Noise margins
{! Inverter setangkup ($k_n = k_p$) punya $V_{IL} = \frac{3V+2V_T}8$ dan $V_{IH} = V - V_{IL}$ di titik berkemiringan $-1$. ¦ A symmetric inverter ($k_n = k_p$) has $V_{IL} = \frac{3V+2V_T}8$ and $V_{IH} = V - V_{IL}$ at the points of slope $-1$.
. **Asumsi:** hukum kuadrat. Di dekat $V_{IL}$ keluarannya masih tinggi: NMOS jenuh, PMOS di daerah triode. ¦ **Assumption:** the square law. Near $V_{IL}$ the output is still high: the NMOS is saturated, the PMOS in triode.
. Tulis $y = V - v_o$ dan samakan arusnya: ¦ Write $y = V - v_o$ and equate the currents:
= \tfrac12(v_i-V_T)^2 = (V-v_i-V_T)\,y - \tfrac12y^2
. Turunkan terhadap $v_i$ dan pakai $\frac{dy}{dv_i} = 1$ (kemiringan $-1$): $v_i - V_T = -y + (V-v_i-V_T) - y$, jadi $y = \frac V2 - v_i$. ¦ Differentiate by $v_i$ and use $\frac{dy}{dv_i} = 1$ (slope $-1$): $v_i - V_T = -y + (V-v_i-V_T) - y$, so $y = \frac V2 - v_i$.
. Masukkan kembali. Suku kuadratnya saling hapus, dan tersisa $v_i(V-2V_T) = \frac18(3V+2V_T)(V-2V_T)$. Untuk $V_{IH}$ tukar peran kedua transistor. $\blacksquare$ ¦ Substitute back. The squares cancel, leaving $v_i(V-2V_T) = \frac18(3V+2V_T)(V-2V_T)$. For $V_{IH}$ swap the roles of the two transistors. $\blacksquare$
. **Batas berlakunya:** untuk $V < 2V_T$ kedua transistor nggak pernah menyala bersama dan kurvanya punya tangga vertikal. Hukum kuadrat juga memberi penguatan tak hingga di tengah; yang sungguhan $-g_m r_o$. ¦ **Where it stops:** for $V < 2V_T$ the two never conduct together and the curve has a vertical step. The square law also gives infinite gain in the middle; the real one is $-g_m r_o$.
}
{= Margin untuk $V = 1$, $V_T = 0.3$, kalau keluarannya dihitung di titik yang sama? ¦ The margins for $V = 1$, $V_T = 0.3$, with the outputs taken at the same points?
. $V_{IL} = 0.45$ dan di sana $v_o = v_i + \frac V2 = 0.95$. Jadi $V_{OH} = 0.95$, $V_{OL} = 0.05$, $V_{IH} = 0.55$, dan $NM = 0.40$ V di kedua sisi. Ambang yang **tinggi** memperbesar margin, tapi memperlambat gerbangnya. ¦ $V_{IL} = 0.45$, where $v_o = v_i + \frac V2 = 0.95$. So $V_{OH} = 0.95$, $V_{OL} = 0.05$, $V_{IH} = 0.55$, and $NM = 0.40$ V on both sides. A **high** threshold widens the margin but slows the gate.
}
# Tantangan ¦ Challenges
{ (Catu daya terendah) Di bawah ambang arusnya $I_0e^{v_{gs}/nU}(1-e^{-v_{ds}/U})$ dengan $U = \frac{kT}q$. Untuk inverter setangkup, buktikan penguatan di $v_i = v_o = \frac V2$ adalah $\frac{e^{V/2U}-1}n$. Berapa $V$ terkecil yang masih memberi gerbang digital? ¦ (The lowest supply) Below threshold the current is $I_0e^{v_{gs}/nU}(1-e^{-v_{ds}/U})$ with $U = \frac{kT}q$. For a symmetric inverter prove that the gain at $v_i = v_o = \frac V2$ is $\frac{e^{V/2U}-1}n$. What is the smallest $V$ that still makes a digital gate?
. Logaritma arus NMOS naik $\frac{dv_i}{nU}$, PMOS turun sama besar: beda $\frac{2dv_i}{nU}$. Keluarannya harus menutup itu: tiap transistor berubah $\frac{e^{-V/2U}}{U(1-e^{-V/2U})}dv_o = \frac{dv_o}{U(e^{V/2U}-1)}$, dua kali. Bagi: $\frac{e^{V/2U}-1}n$. $\blacksquare$ ¦ The logarithm of the NMOS current rises by $\frac{dv_i}{nU}$, the PMOS one falls as much: a mismatch of $\frac{2dv_i}{nU}$. The output has to close it: each transistor changes by $\frac{e^{-V/2U}}{U(1-e^{-V/2U})}dv_o = \frac{dv_o}{U(e^{V/2U}-1)}$, twice. Divide: $\frac{e^{V/2U}-1}n$. $\blacksquare$
. Penguatan harus di atas 1: $V > 2U\ln(1+n)$. Untuk $n = 1$ di 300 K itu $2U\ln2 = 36$ mV, batas yang ditemukan Swanson dan Meindl. Dengan $n = 1.4$ dan penguatan 4 butuh 98 mV. ¦ The gain must exceed 1: $V > 2U\ln(1+n)$. For $n = 1$ at 300 K that is $2U\ln2 = 36$ mV, the limit found by Swanson and Meindl. With $n = 1.4$ and a gain of 4 you need 98 mV.
}
{ (Transistor nggak ada yang kembar) Ambang tiap transistor kecil menyebar acak dengan $\sigma = 30$ mV. Berapa sebaran $V_M$ inverter setangkup? Berapa simpangan baku margin 0.40 V tadi? ¦ (No two transistors are alike) The threshold of each small transistor scatters at random with $\sigma = 30$ mV. How much does $V_M$ of a symmetric inverter scatter? How many standard deviations is the 0.40 V margin?
. Dengan $r = 1$: $V_M = \frac{V_{Tn}+V-V_{Tp}}2$, jadi $\sigma_M = \frac{\sqrt2\cdot30}2 = 21$ mV. Marginnya sekitar 19 simpangan baku: inverter sendirian aman. Yang bermasalah adalah [sel SRAM](#/electronics/lessons/ic-memori), yang marginnya jauh lebih kecil dan jumlahnya miliaran. ¦ With $r = 1$: $V_M = \frac{V_{Tn}+V-V_{Tp}}2$, so $\sigma_M = \frac{\sqrt2\cdot30}2 = 21$ mV. The margin is some 19 standard deviations: an inverter on its own is safe. The trouble is the [SRAM cell](#/electronics/lessons/ic-memori), with a much smaller margin and billions of copies.
}
{ (Ambang yang sengaja dimiringkan) Masukan dari chip lama hanya mencapai 0.6 V. Kamu mau $V_M = 0.35$ V. Berapa $\frac{k_n}{k_p}$? Apa harganya? ¦ (A threshold skewed on purpose) An input from an older chip reaches only 0.6 V. You want $V_M = 0.35$ V. What is $\frac{k_n}{k_p}$? What does it cost?
. $r = \frac{V_M-V_T}{V-V_M-V_T} = \frac{0.05}{0.35} = \frac17$, jadi $\frac{k_n}{k_p} = 49$. Naiknya jadi sangat lambat, dan pada masukan 0.6 V PMOS-nya masih punya $V-0.6-V_T = 0.1$ V: arus statis mengalir. Karena itu orang memakai penggeser level, bukan inverter miring. ¦ $r = \frac{V_M-V_T}{V-V_M-V_T} = \frac{0.05}{0.35} = \frac17$, so $\frac{k_n}{k_p} = 49$. Rising edges become very slow, and at an input of 0.6 V the PMOS still has $V-0.6-V_T = 0.1$ V: static current flows. That is why people use level shifters, not skewed inverters.
}
? PMOS diperlebar 4 kali dari keadaan setangkup. $V_M$ untuk $V = 1$, $V_T = 0.3$? ¦ The PMOS is made 4 times wider than in the symmetric case. $V_M$ for $V = 1$, $V_T = 0.3$?
+ 0.567 V
- 0.5 V
- 0.433 V
- 0.8 V
^ $r = 2$: $\frac{0.3+1.4}3$.
? Di $v_i = V_M$ kedua transistor ada di daerah? ¦ At $v_i = V_M$ both transistors are in?
+ Jenuh ¦ Saturation
- Triode
- Mati ¦ Cut-off
- NMOS triode, PMOS mati ¦ NMOS triode, PMOS cut-off
^ $v_{DS} = v_{GS} > v_{GS}-V_T$.
? $V = 1.2$ V, $V_T = 0.4$ V, setangkup. $V_{IL}$? ¦ $V = 1.2$ V, $V_T = 0.4$ V, symmetric. $V_{IL}$?
+ 0.55 V
- 0.60 V
- 0.40 V
- 0.45 V
^ $\frac{3.6+0.8}8$.
? Kapan arus dari catu ke ground paling besar? ¦ When is the current from supply to ground largest?
+ Saat masukan di $V_M$ ¦ With the input at $V_M$
- Saat masukan 0 ¦ With the input at 0
- Saat masukan $V$ ¦ With the input at $V$
- Selalu sama ¦ It is always the same
^ Di kedua ujung salah satu transistor mati. ¦ At both ends one transistor is off.
? $V < 2V_T$. Arus tembusnya (hukum kuadrat)? ¦ $V < 2V_T$. The through current (square law)?
+ Nol di semua masukan ¦ Zero at every input
- Paling besar di tengah ¦ Largest in the middle
- Tak hingga ¦ Infinite
- Sama dengan arus nyala ¦ Equal to the on current
^ Nggak ada masukan yang menyalakan keduanya. ¦ No input turns both on.
? Kenapa inverter bawah ambang butuh $V$ beberapa kali $\frac{kT}q$? ¦ Why does a subthreshold inverter need a $V$ of several $\frac{kT}q$?
+ Supaya penguatannya di atas 1 ¦ To have a gain above 1
- Supaya transistornya jenuh kecepatan ¦ To reach velocity saturation
- Supaya oksidanya nggak bocor ¦ To keep the oxide from leaking
- Supaya kapasitansinya turun ¦ To lower the capacitance
^ Tanpa penguatan nggak ada [pemulihan level](#/electronics/lessons/el-abstraksi). ¦ Without gain there is no [level restoration](#/electronics/lessons/el-abstraksi).
`),
lesson('ic-tunda', 'ic-gerbang', 'Tunda dan rantai inverter ¦ Delay and the inverter chain', 'Transistor jadi satu angka hambatan, lalu cara tercepat menggerakkan beban seribu kali lebih besar. ¦ The transistor as a single resistance, then the fastest way to drive a load a thousand times larger.', String.raw`
. **Tunda** $t_p$ diukur dari 50% masukan sampai 50% keluaran. Transistor bukan resistor, tapi kita bisa mencari resistor yang memberi tunda yang sama. ¦ The **delay** $t_p$ is measured from 50% of the input to 50% of the output. A transistor is not a resistor, but we can look for the resistor that gives the same delay.
# Satu hambatan pengganti ¦ One equivalent resistance
{! Transistor dengan arus jenuh $I(1+\lambda v)$ yang membuang muatan dari $V$ ke $\frac V2$ punya hambatan rata-rata $R\approx\frac34\frac VI\left(1-\frac79\lambda V\right)$. ¦ A transistor with saturation current $I(1+\lambda v)$ that discharges a node from $V$ to $\frac V2$ has an average resistance $R\approx\frac34\frac VI\left(1-\frac79\lambda V\right)$.
. **Asumsi:** masukannya melompat, transistornya jenuh sampai $\frac V2$, dan $\lambda V$ kecil. ¦ **Assumption:** the input is a step, the transistor stays saturated down to $\frac V2$, and $\lambda V$ is small.
. Rata-ratakan $\frac vi$ sepanjang ayunannya, dengan $\frac1{1+\lambda v}\approx1-\lambda v$: ¦ Average $\frac vi$ over the swing, with $\frac1{1+\lambda v}\approx1-\lambda v$:
= R = \frac2V\int_{V/2}^V\frac{v\,(1-\lambda v)}I\,dv = \frac2{VI}\left[\frac38V^2-\frac7{24}\lambda V^3\right] = \frac34\frac VI\left(1-\frac79\lambda V\right)\qquad\blacksquare
. Lalu $t_p = 0.69\,RC$, seperti rangkaian RC. ¦ Then $t_p = 0.69\,RC$, as for an RC circuit.
. **Batas berlakunya:** ini rata-rata, bukan persamaan geraknya. Masukan yang miring menambah tunda, dan tumpukan transistor dibahas dengan [tunda Elmore](#/electronics/lessons/ic-statis). ¦ **Where it stops:** this is an average, not the equation of motion. A sloping input adds delay, and stacks of transistors need the [Elmore delay](#/electronics/lessons/ic-statis).
}
{= $V = 1$ V, $I = 60$ µA, $\lambda = 0.1$ /V, $C = 2$ fF. Bandingkan dengan integral tepatnya. ¦ $V = 1$ V, $I = 60$ µA, $\lambda = 0.1$ /V, $C = 2$ fF. Compare with the exact integral.
. $R = \frac{0.75}{60\ \mu}\cdot0.922 = 11.5$ kΩ, $t_p = 15.9$ ps. Tepatnya $t_p = C\int\frac{dv}i = 15.5$ ps. Meleset 3%, cukup untuk memilih ukuran dengan tangan. ¦ $R = \frac{0.75}{60\ \mu}\cdot0.922 = 11.5$ kΩ, $t_p = 15.9$ ps. Exactly, $t_p = C\int\frac{dv}i = 15.5$ ps. Off by 3%, good enough to choose sizes by hand.
}
# Satuan $\tau$ ¦ The unit $\tau$
. Besarkan inverter $s$ kali: $R$ dibagi $s$, semua kapasitansinya dikali $s$. Tundanya jadi hanya bergantung **perbandingan** beban ke kapasitansi masukannya: ¦ Scale an inverter up $s$ times: $R$ is divided by $s$, all its capacitances multiplied by $s$. The delay then depends only on the **ratio** of the load to its input capacitance:
= t = \tau\,(f + p),\qquad f=\frac{C_{beban}}{C_{in}},\quad \tau = 3RC
. $R$ dan $C$ milik NMOS satuan, dan faktor 0.69 dimasukkan ke $R$. Inverter satuan (NMOS 1, PMOS 2) punya $C_{in} = 3C$ dan kapasitansi keluaran sendiri kira-kira sama besar, jadi $p = 1$. Teknologi contoh: $\tau = 3$ ps. Inverter yang menggerakkan empat saudaranya (FO4) butuh $3(4+1) = 15$ ps. ¦ $R$ and $C$ belong to a unit NMOS, with the factor 0.69 absorbed in $R$. A unit inverter (NMOS 1, PMOS 2) has $C_{in} = 3C$ and an output capacitance of its own of about the same size, so $p = 1$. Example technology: $\tau = 3$ ps. An inverter driving four copies of itself (FO4) takes $3(4+1) = 15$ ps.
# Rantai terbaik ¦ The best chain
{! Untuk beban $F$ kali masukan, rantai $N$ inverter tercepat membesar dengan perbandingan **tetap** $f = F^{1/N}$, dan perbandingan terbaiknya memenuhi $f(\ln f - 1) = p$. ¦ For a load $F$ times the input, the fastest chain of $N$ inverters grows by a **constant** ratio $f = F^{1/N}$, and the best ratio satisfies $f(\ln f - 1) = p$.
. **Asumsi:** $t = \tau(f+p)$ untuk tiap tahap, dan $N$ boleh pecahan dulu. ¦ **Assumption:** $t = \tau(f+p)$ for every stage, and $N$ may be fractional at first.
. Hasil kali $f_1f_2\cdots f_N = F$ tetap. Menurut AM-GM $\sum f_i\ge N F^{1/N}$, sama persis saat semuanya sama. ¦ The product $f_1f_2\cdots f_N = F$ is fixed. By AM-GM $\sum f_i\ge N F^{1/N}$, with equality when all are equal.
. Dengan $N = \frac{\ln F}{\ln f}$ tundanya $\tau\ln F\,\frac{f+p}{\ln f}$. Turunannya nol saat $\ln f = \frac{f+p}f$, yaitu $f(\ln f-1) = p$. $\blacksquare$ ¦ With $N = \frac{\ln F}{\ln f}$ the delay is $\tau\ln F\,\frac{f+p}{\ln f}$. Its derivative vanishes at $\ln f = \frac{f+p}f$, that is $f(\ln f-1) = p$. $\blacksquare$
. $p = 0$ memberi $f = e$. $p = 1$ memberi $f = 3.59$. Minimumnya landai, jadi orang memakai 4. ¦ $p = 0$ gives $f = e$. $p = 1$ gives $f = 3.59$. The minimum is flat, so people use 4.
. **Batas berlakunya:** kawat di antara tahap menambah beban yang nggak ikut membesar, dan yang dioptimalkan hanya waktu, bukan energi. ¦ **Where it stops:** wires between stages add load that does not scale, and only time is optimised here, not energy.
}
& ic-rantai Tunda terhadap jumlah tahap. Geser perbandingan bebannya. ¦ Delay against the number of stages. Move the load ratio.
{= Inverter satuan harus menggerakkan beban 1000 kali masukannya. Berapa tahap, berapa lama? ¦ A unit inverter must drive a load 1000 times its input. How many stages, and how long?
. $\frac{\ln1000}{\ln3.59} = 5.4$. $N = 5$: $5(3.98+1) = 24.9$, jadi 74.7 ps. $N = 6$: 74.9 ps. Tanpa rantai: $1001\tau = 3$ ns, empat puluh kali lebih lama. ¦ $\frac{\ln1000}{\ln3.59} = 5.4$. $N = 5$: $5(3.98+1) = 24.9$, so 74.7 ps. $N = 6$: 74.9 ps. Without a chain: $1001\tau = 3$ ns, forty times longer.
}
# Tantangan ¦ Challenges
{ (Harga kecepatan) Bandingkan rantai 5 tahap dan 3 tahap untuk $F = 1000$: waktu, dan jumlah kapasitansi masukan semua inverternya (ukuran luas dan energi). Mana yang kamu pakai? ¦ (The price of speed) Compare chains of 5 and 3 stages for $F = 1000$: time, and the total input capacitance of all inverters (a measure of area and energy). Which would you use?
. Deret geometri: jumlahnya $\frac{F-1}{f-1}$. Lima tahap: $\frac{999}{2.98} = 335$. Tiga tahap ($f = 10$): $\frac{999}9 = 111$. Tundanya 74.7 lawan 99 ps. ¦ A geometric series: the sum is $\frac{F-1}{f-1}$. Five stages: $\frac{999}{2.98} = 335$. Three ($f = 10$): $\frac{999}9 = 111$. Their delays are 74.7 and 99 ps.
. Sepertiga kapasitansi untuk 32% lebih lambat. Kecuali jalur itu menentukan clock, pilih tiga. Titik optimum waktu hampir selalu boros energi, karena di sana turunannya nol: energi tambahan membeli nyaris nggak ada waktu. $\blacksquare$ ¦ A third of the capacitance for 32% more delay. Unless this path sets the clock, take three. The time optimum almost always wastes energy, because its derivative is zero there: the last energy buys almost no time. $\blacksquare$
}
{ (Catu daya dan tunda) Dengan $I\propto(V-V_T)^{1.3}$, berapa kali lebih lambat gerbangnya di 0.8 V dan 0.6 V dibanding 1 V? Kenapa tunda meledak di dekat $V_T$? ¦ (Supply and delay) With $I\propto(V-V_T)^{1.3}$, how many times slower is the gate at 0.8 V and 0.6 V than at 1 V? Why does the delay blow up near $V_T$?
. $t\propto\frac V{(V-V_T)^{1.3}}$: 1.24 kali dan 1.81 kali. Arusnya sebanding dengan pangkat dari **selisih** yang menuju nol, sementara muatan yang dipindahkan tetap terhingga. Di bawah $V_T$ arus eksponensial mengambil alih, dan tiap 100 mV berharga satu dekade. $\blacksquare$ ¦ $t\propto\frac V{(V-V_T)^{1.3}}$: 1.24 and 1.81 times. The current goes as a power of a **difference** that shrinks to zero while the charge to be moved stays finite. Below $V_T$ the exponential current takes over, and every 100 mV costs a decade. $\blacksquare$
}
{ (Osilator cincin) $N$ inverter ganjil disambung melingkar. Buktikan frekuensinya $\frac1{2N\tau(1+p)}$, dan hitung untuk $N = 101$. Untuk apa pabrik menaruhnya di tiap wafer? ¦ (Ring oscillator) An odd number $N$ of inverters is connected in a loop. Prove that the frequency is $\frac1{2N\tau(1+p)}$ and work it out for $N = 101$. Why do fabs put one on every wafer?
. Satu tepi butuh $N$ tunda untuk kembali, terbalik. Satu periode butuh dua putaran. Tiap inverter menggerakkan satu inverter: $f = 1$. $\blacksquare$ $\frac1{202\cdot6\ \text{ps}} = 825$ MHz. ¦ An edge takes $N$ delays to return, inverted. A period takes two laps. Each inverter drives one inverter: $f = 1$. $\blacksquare$ $\frac1{202\cdot6\ \text{ps}} = 825$ MHz.
. Dibagi turun, frekuensinya bisa diukur dengan alat murah, dan langsung memberi tahu apakah wafer itu cepat atau lambat. ¦ Divided down, the frequency can be measured with cheap equipment, and it tells at once whether the wafer came out fast or slow.
}
? Semua transistor sebuah inverter diperlebar dua kali, bebannya tetap. $f$ dan $p$? ¦ All transistors of an inverter are made twice as wide, the load stays. $f$ and $p$?
+ $f$ separuh, $p$ tetap ¦ $f$ halves, $p$ stays
- Keduanya separuh ¦ Both halve
- $f$ tetap, $p$ separuh ¦ $f$ stays, $p$ halves
- Keduanya dua kali ¦ Both double
^ Beban sendirinya ikut membesar. ¦ Its own load grows along.
? $\tau = 3$ ps, $p = 1$. Tunda inverter yang menggerakkan 9 inverter sama besar? ¦ $\tau = 3$ ps, $p = 1$. The delay of an inverter driving 9 copies of itself?
+ 30 ps
- 27 ps
- 12 ps
- 9 ps
^ $3(9+1)$.
? $F = 64$ dan $N = 3$. Perbandingan tiap tahap? ¦ $F = 64$ and $N = 3$. The ratio per stage?
+ 4
- 21.3
- 8
- 2.67
^ $64^{1/3}$.
? Kalau $p$ lebih besar, $f$ terbaik? ¦ If $p$ is larger, the best $f$?
+ Lebih besar, tahapnya lebih sedikit ¦ Is larger, with fewer stages
- Lebih kecil, tahapnya lebih banyak ¦ Is smaller, with more stages
- Tetap $e$ ¦ Stays at $e$
- Tetap 1 ¦ Stays at 1
^ Tiap tahap tambahan membayar $p$. ¦ Every extra stage pays $p$.
? Rantai terbaik butuh 5 tahap, tapi sinyalnya nggak boleh terbalik. Pilihanmu? ¦ The best chain has 5 stages, but the signal must not be inverted. Your choice?
+ 4 atau 6 tahap ¦ 4 or 6 stages
- Tetap 5 ¦ Still 5
- 1 tahap ¦ 1 stage
- 10 tahap ¦ 10 stages
^ Minimumnya landai, jadi ruginya kecil. ¦ The minimum is flat, so the loss is small.
? Arus jenuh naik 20%, $V$ dan $C$ tetap. Tundanya? ¦ The saturation current rises 20%, $V$ and $C$ stay. The delay?
+ Turun 17% ¦ Falls 17%
- Turun 20% ¦ Falls 20%
- Turun 31% ¦ Falls 31%
- Tetap ¦ Is unchanged
^ $\frac1{1.2}$.
`),
lesson('ic-daya', 'ic-gerbang', 'Daya: ke mana energinya pergi ¦ Power: where the energy goes', 'Pengalihan, hubung singkat, dan bocor, lalu tegangan yang memberi energi terkecil per operasi. ¦ Switching, short-circuit and leakage, then the voltage with the least energy per operation.', String.raw`
. [Energi komputasi](#/electronics/lessons/el-daya) membuktikan tiap kenaikan keluaran mengambil $CV^2$ dari catu. Untuk satu chip: ¦ [The energy of computing](#/electronics/lessons/el-daya) proved that every rise of an output takes $CV^2$ from the supply. For a whole chip:
= P = \alpha\,CV^2f + P_{hs} + V\,I_{bocor}
. $\alpha$ adalah peluang sebuah simpul **naik** dalam satu siklus. $P_{hs}$ adalah daya hubung singkat. ¦ $\alpha$ is the chance that a node **rises** in a cycle. $P_{hs}$ is the short-circuit power, and $I_{bocor}$ the leakage current.
# Aktivitas ¦ Activity
{= Masukan acak dan bebas, masing-masing 1 dengan peluang $\frac12$. Aktivitas NAND 2 dan XOR 2? ¦ Independent random inputs, each 1 with probability $\frac12$. The activity of a 2-input NAND and XOR?
. Kalau keluaran 1 dengan peluang $p$ dan siklus berikutnya bebas, $\alpha = (1-p)p$. NAND: $p = \frac34$, $\alpha = \frac3{16}$. XOR: $p = \frac12$, $\alpha = \frac14$, yang terbesar. Karena itu penjumlah dan pengali haus daya. ¦ If the output is 1 with probability $p$ and the next cycle is independent, $\alpha = (1-p)p$. NAND: $p = \frac34$, $\alpha = \frac3{16}$. XOR: $p = \frac12$, $\alpha = \frac14$, the largest possible. That is why adders and multipliers are hungry.
}
# Hubung singkat ¦ Short circuit
{! Inverter setangkup **tanpa beban** dengan masukan yang naik lurus selama $t_r$ membuang $\frac\beta{12}(V-2V_T)^3t_r$ per siklus lewat jalan langsung dari catu ke ground. ¦ A symmetric inverter **without load** whose input ramps for $t_r$ wastes $\frac\beta{12}(V-2V_T)^3t_r$ per cycle through the direct path from supply to ground.
. **Asumsi:** hukum kuadrat dengan $k_n = k_p = \beta$, dan $V > 2V_T$. ¦ **Assumption:** the square law with $k_n = k_p = \beta$, and $V > 2V_T$.
. Dari $V_T$ sampai $\frac V2$ arusnya dibatasi NMOS yang jenuh, $\frac\beta2(v-V_T)^2$. Sisanya cerminnya. Dengan $dt = \frac{t_r}Vdv$: ¦ From $V_T$ to $\frac V2$ the current is set by the saturated NMOS, $\frac\beta2(v-V_T)^2$. The rest is the mirror image. With $dt = \frac{t_r}Vdv$:
= Q = 2\cdot\frac{t_r}V\int_{V_T}^{V/2}\frac\beta2(v-V_T)^2dv = \frac{\beta t_r}{3V}\left(\frac V2-V_T\right)^3 = \frac{\beta t_r}{24V}(V-2V_T)^3
. Kalikan $V$ dan dua tepi per siklus. $\blacksquare$ ¦ Multiply by $V$ and two edges per cycle. $\blacksquare$
. **Batas berlakunya:** ini batas atas. Beban yang besar membuat keluarannya belum bergerak saat masukannya selesai, jadi $v_{DS}$ transistor yang hampir mati nyaris nol dan arusnya jauh lebih kecil. ¦ **Where it stops:** this is an upper bound. With a large load the output has hardly moved when the input is done, so $v_{DS}$ of the transistor turning off is near zero and the current far smaller.
}
{= $\beta = 200$ µA/V², $t_r = 50$ ps, $V = 1$, $V_T = 0.3$, beban 5 fF. Seberapa penting? ¦ $\beta = 200$ µA/V², $t_r = 50$ ps, $V = 1$, $V_T = 0.3$, a 5 fF load. How much does it matter?
. $\frac{200\ \mu}{12}\cdot0.4^3\cdot50\ \text{ps} = 0.053$ fJ, sekitar 1% dari $CV^2 = 5$ fJ. Dan untuk $V < 2V_T$ hilang sama sekali. ¦ $\frac{200\ \mu}{12}\cdot0.4^3\cdot50\ \text{ps} = 0.053$ fJ, about 1% of $CV^2 = 5$ fJ. For $V < 2V_T$ it is gone altogether.
}
# Titik energi minimum ¦ The minimum-energy point
. Turunkan $V$ dan energi pengalihan turun. Tapi gerbangnya makin lambat, dan selama menunggu **semua** gerbang bocor. ¦ Lower $V$ and the switching energy falls. But the gates get slower, and **all** of them leak while you wait.
{! Di bawah ambang, energi per operasi $E = NCV^2\left(\alpha + L\,e^{-V/nU}\right)$ minimum di $V = x\,nU$ dengan $(x-2)e^{-x} = \frac{2\alpha}L$. Hasilnya **nggak bergantung $V_T$**. ¦ Below threshold the energy per operation $E = NCV^2\left(\alpha + L\,e^{-V/nU}\right)$ has its minimum at $V = x\,nU$ with $(x-2)e^{-x} = \frac{2\alpha}L$. It does **not depend on $V_T$**.
. **Asumsi:** $N$ gerbang, jalur terpanjang $L$ gerbang, satu operasi per jalur itu, arus $I_0e^{(v_{gs}-V_T)/nU}$ dan $v_{ds}\gg U$. ¦ **Assumption:** $N$ gates, a longest path of $L$ gates, one operation per pass, current $I_0e^{(v_{gs}-V_T)/nU}$ and $v_{ds}\gg U$.
. Tunda satu gerbang $\frac{CV}{I_0}e^{(V_T-V)/nU}$, jadi satu operasi berlangsung $L$ kali itu. Arus bocor $NI_0e^{-V_T/nU}$. Kalikan dengan $V$ dan waktunya: $NLCV^2e^{-V/nU}$. **$V_T$ hilang**: ambang yang lebih rendah bocor lebih banyak selama waktu yang lebih singkat, sama persis. ¦ One gate takes $\frac{CV}{I_0}e^{(V_T-V)/nU}$, so an operation lasts $L$ times that. The leakage is $NI_0e^{-V_T/nU}$. Multiply by $V$ and the time: $NLCV^2e^{-V/nU}$. **$V_T$ drops out**: a lower threshold leaks more for a shorter time, by exactly the same factor.
. $\frac d{dx}\left[x^2(\alpha+Le^{-x})\right] = 0$ memberi $2\alpha + 2Le^{-x} = xLe^{-x}$. $\blacksquare$ ¦ $\frac d{dx}\left[x^2(\alpha+Le^{-x})\right] = 0$ gives $2\alpha + 2Le^{-x} = xLe^{-x}$. $\blacksquare$
. **Batas berlakunya:** $(x-2)e^{-x}$ paling besar $e^{-3}$ di $x = 3$. Kalau $\frac{2\alpha}L$ lebih dari itu, nggak ada minimum di dalam: turunkan saja sampai batas gerbangnya bekerja. Sebaran ambang juga memperpanjang jalur terlambat. ¦ **Where it stops:** $(x-2)e^{-x}$ is at most $e^{-3}$, at $x = 3$. If $\frac{2\alpha}L$ exceeds that there is no interior minimum: go down until the gates stop working. Threshold scatter also stretches the slowest path.
}
& ic-energi Energi per operasi terhadap catu daya, relatif terhadap $NCV^2$ di 1 V. Geser aktivitasnya. ¦ Energy per operation against the supply, relative to $NCV^2$ at 1 V. Move the activity.
{= $\alpha = 0.1$, $L = 50$, $n = 1.5$, 300 K. Tegangan terbaiknya, dan hematnya terhadap 1 V? ¦ $\alpha = 0.1$, $L = 50$, $n = 1.5$, 300 K. The best voltage, and the saving against 1 V?
. $(x-2)e^{-x} = 0.004$: $x = 7.16$, $V = 278$ mV. Bocornya $50e^{-7.16} = 0.039$ di samping 0.1, jadi $E = 0.139\cdot0.278^2 = 0.0107$: 9.3 kali lebih hemat dari $0.1$ di 1 V. Harganya: kecepatan megahertz, bukan gigahertz. ¦ $(x-2)e^{-x} = 0.004$: $x = 7.16$, $V = 278$ mV. Leakage adds $50e^{-7.16} = 0.039$ to 0.1, so $E = 0.139\cdot0.278^2 = 0.0107$: 9.3 times less than $0.1$ at 1 V. The price: megahertz, not gigahertz.
}
# Tantangan ¦ Challenges
{ (Urutan gerbang) AND 4 masukan acak dibuat dari tiga AND 2: berantai atau pohon seimbang. Jumlah aktivitasnya? Kenapa pohon tetap sering dipakai? ¦ (The order of gates) A 4-input AND of random inputs is made of three 2-input ANDs: a chain or a balanced tree. Their total activity? Why are trees often used anyway?
. Peluang keluaran 1: $\frac14,\frac18,\frac1{16}$ di rantai, $\frac14,\frac14,\frac1{16}$ di pohon. $\alpha$ total: $\frac3{16}+\frac7{64}+\frac{15}{256} = 0.355$ dan $\frac6{16}+\frac{15}{256} = 0.434$. ¦ The chance of a 1: $\frac14,\frac18,\frac1{16}$ in the chain, $\frac14,\frac14,\frac1{16}$ in the tree. Total $\alpha$: $\frac3{16}+\frac7{64}+\frac{15}{256} = 0.355$ and $\frac6{16}+\frac{15}{256} = 0.434$.
. Hitungan itu menganggap tiap gerbang berubah paling banyak sekali. Di rantai masukan datang di waktu berbeda, jadi keluarannya berkedip (**glitch**) sebelum tenang. Pohon seimbang nyaris nggak berkedip. $\blacksquare$ ¦ That count assumes each gate changes at most once. In a chain the inputs arrive at different times, so outputs flicker (**glitch**) before they settle. A balanced tree hardly glitches. $\blacksquare$
}
{ (Bus yang dibalik) Delapan kabel bus panjang membawa byte acak. Tambah satu kabel yang berarti "ini dibalik", dan balik kalau lebih dari 4 kabel akan berubah. Berapa rata-rata kabel yang berubah? ¦ (The inverted bus) Eight long bus wires carry random bytes. Add a wire that says "this is inverted", and invert whenever more than 4 wires would change. How many wires change on average?
. Kalau $k$ dari 8 bit berbeda, ongkosnya $\min(k,\,9-k)$ termasuk kabel tambahan. ¦ If $k$ of the 8 bits differ, the cost is $\min(k,\,9-k)$ including the extra wire.
= \frac1{256}\sum_{k=0}^8\binom8k\min(k,9-k) = \frac{837}{256} = 3.27
. Tanpa itu 4: hemat 18%, dan kasus terburuknya turun dari 8 ke 4. Memori DDR4 memakai cara ini. $\blacksquare$ ¦ Without it, 4: an 18% saving, and the worst case drops from 8 to 4. DDR4 memory uses this. $\blacksquare$
}
{ (Dua ambang) Jalur kritis hanya 10% gerbang. Transistor ber-$V_T$ tinggi bocor 20 kali lebih sedikit tapi 20% lebih lambat. Kalau semua gerbang di luar jalur kritis memakainya, bocornya tinggal berapa? ¦ (Two thresholds) Only 10% of the gates are on critical paths. High-$V_T$ transistors leak 20 times less but are 20% slower. If every other gate uses them, how much leakage is left?
. $0.1 + \frac{0.9}{20} = 14.5\%$, tanpa mengubah clock, asal jalur lainnya punya kelonggaran 20%. Yang tersisa didominasi 10% gerbang cepat itu. Karena itu alat sintesis mengganti sel satu per satu sampai kelonggarannya habis. $\blacksquare$ ¦ $0.1 + \frac{0.9}{20} = 14.5\%$, with the clock unchanged, provided the other paths have 20% of slack. What is left comes mostly from the 10% of fast gates. That is why synthesis tools swap cells one by one until the slack is used up. $\blacksquare$
}
? Catu daya diturunkan 10%, frekuensi tetap. Daya pengalihan? ¦ The supply is lowered by 10% at the same frequency. The switching power?
+ Turun 19% ¦ Falls 19%
- Turun 10% ¦ Falls 10%
- Turun 27% ¦ Falls 27%
- Tetap ¦ Is unchanged
^ $0.9^2$.
? NOR 2 masukan acak. $\alpha$? ¦ A 2-input NOR with random inputs. $\alpha$?
+ $\frac3{16}$
- $\frac14$
- $\frac34$
- $\frac1{16}$
^ $\frac14\cdot\frac34$, sama dengan NAND. ¦ $\frac14\cdot\frac34$, the same as NAND.
? Chip dipakai dua kali lebih jarang, tapi catunya tetap menyala. Yang turun separuh? ¦ A chip is used half as often, but its supply stays on. What halves?
+ Daya pengalihan saja ¦ Switching power only
- Daya bocor saja ¦ Leakage power only
- Keduanya ¦ Both
- Energi per operasi ¦ Energy per operation
^ Bocornya jalan terus, jadi energi per operasi malah naik. ¦ Leakage goes on, so the energy per operation even rises.
? Aktivitas rangkaian naik. Tegangan energi minimumnya? ¦ The activity of a circuit rises. Its minimum-energy voltage?
+ Turun ¦ Falls
- Naik ¦ Rises
- Tetap ¦ Is unchanged
- Jadi $V_T$ ¦ Becomes $V_T$
^ Bocornya jadi kurang penting. ¦ Leakage matters less.
? $V_T$ diturunkan 60 mV pada $nU\ln10 = 90$ mV per dekade. Bocornya naik? ¦ $V_T$ drops by 60 mV at $nU\ln10 = 90$ mV per decade. The leakage rises?
+ 4.6 kali ¦ 4.6 times
- 1.7 kali ¦ 1.7 times
- 10 kali ¦ 10 times
- 60 kali ¦ 60 times
^ $10^{60/90}$.
? Kapan hubung singkat menghilang sama sekali? ¦ When does short-circuit power vanish altogether?
+ $V < 2V_T$
- $V > 2V_T$
- Kalau bebannya nol ¦ With no load
- Kalau $k_n = k_p$ ¦ When $k_n = k_p$
^ Kedua transistor nggak pernah menyala bersama. ¦ The two are never on together.
`),
lesson('ic-statis', 'ic-gerbang', 'Gerbang statis dan tunda Elmore ¦ Static gates and the Elmore delay', 'Tumpukan transistor adalah tangga RC. Kenapa NAND dengan banyak masukan jadi lambat secara kuadrat. ¦ A stack of transistors is an RC ladder. Why a NAND with many inputs slows down quadratically.', String.raw`
. Di gerbang bermasukan banyak, keluarannya dibuang lewat beberapa transistor seri, dan tiap sambungan di antaranya punya kapasitansi sendiri. Kita butuh satu angka tunda untuk jaringan seperti itu. ¦ In a gate with many inputs the output discharges through several transistors in series, and each joint between them has a capacitance of its own. We need one delay figure for such a network.
# Tunda Elmore ¦ The Elmore delay
{! Di pohon RC yang didorong satu sumber, luas di antara 1 dan respons langkah simpul $k$ tepat $T_k = \sum_iR_{ki}C_i$, dengan $R_{ki}$ hambatan jalur yang **dipakai bersama** dari sumber ke $k$ dan ke $i$. ¦ In an RC tree driven by one source, the area between 1 and the step response of node $k$ is exactly $T_k = \sum_iR_{ki}C_i$, where $R_{ki}$ is the resistance **shared** by the paths from the source to $k$ and to $i$.
. **Asumsi:** resistor dan kapasitor linear, kapasitor semuanya ke ground, mulai dari nol. ¦ **Assumption:** linear resistors and capacitors, all capacitors to ground, starting from zero.
. Arus $C_i\dot v_i$ mengalir dari sumber ke simpul $i$ dan menurunkan tegangan di $k$ hanya lewat hambatan bersama: ¦ The current $C_i\dot v_i$ flows from the source to node $i$ and drops voltage on the way to $k$ only across the shared resistance:
= 1 - v_k(t) = \sum_iR_{ki}C_i\dot v_i\ \Rightarrow\ \int_0^\infty(1-v_k)\,dt = \sum_iR_{ki}C_i\,[v_i(\infty)-v_i(0)] = \sum_iR_{ki}C_i\qquad\blacksquare
. Respons langkah di pohon RC naik terus, jadi $\dot v_k$ adalah sebuah sebaran peluang dan $T_k$ rata-ratanya. Titik 50% adalah **median**-nya. ¦ The step response in an RC tree only rises, so $\dot v_k$ is a probability density and $T_k$ its mean. The 50% point is its **median**.
. **Batas berlakunya:** untuk satu RC mediannya $0.69T$. Untuk pohon RC mediannya nggak pernah lebih dari $T_k$ (Gupta dan Pileggi), tapi simpul di dekat sumber bisa jauh lebih cepat dari rumusnya. ¦ **Where it stops:** for a single RC the median is $0.69T$. For RC trees the median never exceeds $T_k$ (Gupta and Pileggi), but nodes near the source can be far faster than the formula says.
}
{= Sumber, 1 kΩ, simpul A (2 fF). Dari A bercabang: 2 kΩ ke B (3 fF) dan 3 kΩ ke C (4 fF). Elmore untuk B dan C? ¦ Source, 1 kΩ, node A (2 fF). From A it branches: 2 kΩ to B (3 fF) and 3 kΩ to C (4 fF). Elmore delays of B and C?
. B: $1\cdot2+(1+2)\cdot3+1\cdot4 = 15$ ps. C: $1\cdot2+1\cdot3+(1+3)\cdot4 = 21$ ps. Cabang lain hanya terhitung lewat 1 kΩ yang dipakai bersama. ¦ B: $1\cdot2+(1+2)\cdot3+1\cdot4 = 15$ ps. C: $1\cdot2+1\cdot3+(1+3)\cdot4 = 21$ ps. The other branch counts only through the shared 1 kΩ.
}
# Masukan yang terlalu banyak ¦ Too many inputs
{! NAND $n$ masukan yang diukur supaya sekuat inverter satuan punya tunda sendiri $\frac{n^2+5n}2RC$, jadi $p = \frac{n^2+5n}6$. Ia **kuadrat** dalam $n$. ¦ An $n$-input NAND sized to be as strong as a unit inverter has an own delay of $\frac{n^2+5n}2RC$, so $p = \frac{n^2+5n}6$. It is **quadratic** in $n$.
. **Asumsi:** NMOS seri masing-masing selebar $n$ (hambatan $\frac Rn$), PMOS paralel selebar 2, tiap difusi berkapasitansi $C$ per satuan lebar, dan difusi di antara dua NMOS seri dipakai bersama. ¦ **Assumption:** series NMOS of width $n$ each (resistance $\frac Rn$), parallel PMOS of width 2, every diffusion has capacitance $C$ per unit width, and the diffusion between two series NMOS is shared.
. Simpul dalam ke-$k$ dari bawah berkapasitansi $nC$ dan dibuang lewat $\frac{kR}n$. Keluarannya $nC + n\cdot2C = 3nC$ lewat $R$: ¦ The $k$-th inner node from the bottom has capacitance $nC$ and discharges through $\frac{kR}n$. The output has $nC + n\cdot2C = 3nC$ through $R$:
= T = \sum_{k=1}^{n-1}\frac{kR}n\,nC + 3nRC = \left[\frac{n(n-1)}2+3n\right]RC = \frac{n^2+5n}2RC\qquad\blacksquare
. **Batas berlakunya:** simpul dalam diisi penuh hanya di kasus terburuk. Di praktiknya gerbang berhenti di 4 masukan. ¦ **Where it stops:** the inner nodes are fully charged only in the worst case. In practice gates stop at 4 inputs.
}
& ic-elmore Tumpukan NMOS membuang muatannya: tegangan keluaran sebenarnya dan perkiraan satu eksponensial dari Elmore. Geser jumlah transistornya. ¦ A stack of NMOS discharging: the true output voltage and the single exponential from Elmore. Move the number of transistors.
{= AND 8 masukan ke beban $30C$ (10 inverter satuan), $RC = 1$ ps. NAND 8 + inverter, atau dua NAND 4 + NOR 2? ¦ An 8-input AND into a load of $30C$ (10 unit inverters), $RC = 1$ ps. A NAND8 plus an inverter, or two NAND4 plus a NOR2?
. NAND 8: $52$, ditambah masukan inverter 3: 55 ps. Inverter: $3+30 = 33$ ps. Total 88 ps. ¦ NAND8: $52$, plus the inverter's input 3: 55 ps. The inverter: $3+30 = 33$ ps. Total 88 ps.
. NAND 4: $18$ ditambah masukan NOR 5 ($1+4$): 23 ps. NOR 2 menarik ke atas lewat dua PMOS selebar 4: simpul tengah $4C\cdot\frac R2 = 2$, keluaran $6C+30C$: 38 ps. Total **61 ps**. $\blacksquare$ ¦ NAND4: $18$ plus the NOR's input 5 ($1+4$): 23 ps. The NOR2 pulls up through two PMOS of width 4: inner node $4C\cdot\frac R2 = 2$, output $6C+30C$: 38 ps. Total **61 ps**. $\blacksquare$
}
# Logika berasio ¦ Ratioed logic
. Ganti seluruh jaringan PMOS dengan satu PMOS yang selalu menyala (*pseudo-NMOS*). NOR 16 masukan jadi 17 transistor tanpa tumpukan. Harganya: $V_{OL}$ nggak nol, dan arus mengalir selama keluarannya rendah. ¦ Replace the whole PMOS network by one PMOS that is always on (*pseudo-NMOS*). A 16-input NOR becomes 17 transistors without any stack. The price: $V_{OL}$ is not zero, and current flows while the output is low.
{= $u = V-V_T = 0.7$ V dan $k_n = 4k_p$ dengan $k_p = 50$ µA/V². $V_{OL}$ dan daya statisnya? ¦ $u = V-V_T = 0.7$ V and $k_n = 4k_p$ with $k_p = 50$ µA/V². $V_{OL}$ and the static power?
. PMOS jenuh, NMOS triode: $\frac{k_p}2u^2 = k_n\left(uv-\frac{v^2}2\right)$, jadi $v = u\left(1-\sqrt{1-\frac{k_p}{k_n}}\right) = 94$ mV. Arus $\frac{50}2\cdot0.49 = 12$ µA: 12 µW per gerbang yang keluarannya 0. Seribu boleh, sejuta nggak. ¦ The PMOS is saturated, the NMOS in triode: $\frac{k_p}2u^2 = k_n\left(uv-\frac{v^2}2\right)$, so $v = u\left(1-\sqrt{1-\frac{k_p}{k_n}}\right) = 94$ mV. The current is $\frac{50}2\cdot0.49 = 12$ µA: 12 µW for every gate at 0. Fine for a thousand, not for a million.
}
# Tantangan ¦ Challenges
{ (Siapa yang datang terakhir?) Di NAND 2, masukan mana yang harus disambung ke sinyal yang **paling lambat**: transistor dekat keluaran atau dekat ground? Hitung kedua tundanya tanpa beban luar. ¦ (Who comes last?) In a NAND2, which input should get the **slowest** signal: the transistor near the output or the one near ground? Work out both delays without outside load.
. Kalau yang di dekat ground menyala terakhir, simpul tengahnya sudah terisi: $\frac R2\cdot2C+R\cdot6C = 7RC$. Kalau yang di dekat keluaran menyala terakhir, simpul tengah sudah dibuang lebih dulu: tinggal $6RC$. ¦ If the one near ground turns on last, the inner node is charged: $\frac R2\cdot2C+R\cdot6C = 7RC$. If the one near the output turns on last, the inner node has been emptied already: only $6RC$.
. Sinyal lambat ke transistor dekat keluaran. Alat sintesis menukar pin seperti ini gratis. $\blacksquare$ ¦ The slow signal goes near the output. Synthesis tools swap pins like this for free. $\blacksquare$
}
{ (Median dan rata-rata) Dua RC sama berantai (R, C, R, C). Hitung $T$ di ujungnya, dan bandingkan titik 50%-nya dengan $0.69T$. Respons ujungnya $1-1.171e^{-0.382t}+0.171e^{-2.618t}$ ($t$ dalam $RC$). ¦ (Median and mean) Two equal RC sections in a row (R, C, R, C). Find $T$ at the end and compare its 50% point with $0.69T$. The response at the end is $1-1.171e^{-0.382t}+0.171e^{-2.618t}$ ($t$ in units of $RC$).
. $T = R\cdot C+2R\cdot C = 3RC$. Cek dengan luasnya: $\frac{1.171}{0.382}-\frac{0.171}{2.618} = 3.00$ ✓. Titik 50%: $e^{-0.382t}\approx\frac{0.5}{1.171}$, $t = 2.23RC$. Sedangkan $0.69\cdot3 = 2.08$. Beda 7%, dan memang di bawah 3. $\blacksquare$ ¦ $T = R\cdot C+2R\cdot C = 3RC$. Check by the area: $\frac{1.171}{0.382}-\frac{0.171}{2.618} = 3.00$ ✓. The 50% point: $e^{-0.382t}\approx\frac{0.5}{1.171}$, $t = 2.23RC$. While $0.69\cdot3 = 2.08$. Off by 7%, and indeed below 3. $\blacksquare$
}
{ (NOR 16) Bandingkan kapasitansi per masukan NOR 16 CMOS dan pseudo-NMOS yang sama kuat menarik ke bawah dengan inverter satuan. Kapan yang kedua masuk akal? ¦ (NOR16) Compare the capacitance per input of a CMOS NOR16 and a pseudo-NMOS one, both as strong pulling down as a unit inverter. When does the second make sense?
. CMOS: 16 PMOS seri harus selebar 32 masing-masing: $1+32 = 33C$ per masukan, sebelas kali inverter. Pseudo-NMOS: $1C$ (atau $\frac43C$ kalau arus PMOS yang melawan ikut dihitung). ¦ CMOS: 16 series PMOS must be 32 wide each: $1+32 = 33C$ per input, eleven times an inverter. Pseudo-NMOS: $1C$ (or $\frac43C$ if you count the PMOS current it fights).
. Masuk akal kalau gerbangnya sedikit dan jarang bernilai 0, misalnya dekoder dan ROM. Lebih baik lagi: [logika dinamis](#/electronics/lessons/ic-dinamis), yang membuang arus statisnya. $\blacksquare$ ¦ It makes sense when such gates are few and rarely at 0, as in decoders and ROMs. Better still: [dynamic logic](#/electronics/lessons/ic-dinamis), which removes the static current. $\blacksquare$
}
? Tangga RC tiga ruas sama. Elmore di ujungnya? ¦ An RC ladder of three equal sections. The Elmore delay at the end?
+ $6RC$
- $3RC$
- $9RC$
- $4.5RC$
^ $1+2+3$.
? Apa yang dihitung $R_{ki}$? ¦ What does $R_{ki}$ count?
+ Hambatan jalur bersama ke $k$ dan $i$ ¦ The resistance shared by the paths to $k$ and $i$
- Hambatan antara $k$ dan $i$ ¦ The resistance between $k$ and $i$
- Seluruh hambatan pohon ¦ The whole resistance of the tree
- Hambatan setelah $k$ ¦ The resistance beyond $k$
^ Hanya itu yang membuat arus $i$ terasa di $k$. ¦ Only there does the current of $i$ matter to $k$.
? $p$ NAND 4 dengan rumus tadi? ¦ $p$ of a NAND4 by the formula?
+ 6
- 4
- 2
- 9
^ $\frac{16+20}6$.
? Ambang median terhadap Elmore di pohon RC? ¦ How does the 50% point compare with the Elmore delay in an RC tree?
+ Nggak pernah lebih besar ¦ Never larger
- Selalu lebih besar ¦ Always larger
- Selalu sama ¦ Always equal
- Selalu tepat $0.69$ kali ¦ Always exactly $0.69$ times
^ Rata-rata sebaran yang ekornya ke kanan. ¦ The mean of a density with a tail to the right.
? Pseudo-NMOS: PMOS-nya diperkuat. $V_{OL}$ dan waktu naiknya? ¦ Pseudo-NMOS: the PMOS is made stronger. $V_{OL}$ and the rise time?
+ $V_{OL}$ naik, lebih cepat naik ¦ $V_{OL}$ rises, faster rise
- $V_{OL}$ turun, lebih cepat naik ¦ $V_{OL}$ falls, faster rise
- $V_{OL}$ naik, lebih lambat naik ¦ $V_{OL}$ rises, slower rise
- Keduanya tetap ¦ Both stay the same
^ Itulah pertukarannya. ¦ That is the trade-off.
? Kenapa NOR 4 CMOS lebih buruk dari NAND 4? ¦ Why is a CMOS NOR4 worse than a NAND4?
+ PMOS yang lambat ada di tumpukan ¦ The slow PMOS are in the stack
- Transistornya lebih banyak ¦ It has more transistors
- Keluarannya nggak penuh ¦ Its output does not swing fully
- Ia butuh arus statis ¦ It needs static current
^ Lebar yang dibutuhkan $2n$, bukan $n$. ¦ They need width $2n$, not $n$.
`),
lesson('ic-pass', 'ic-gerbang', 'Pass transistor dan gerbang transmisi ¦ Pass transistors and transmission gates', 'Sinyal yang lewat transistor, bukan mengaturnya. Hemat, tapi kehilangan satu ambang dan melambat kuadrat. ¦ Signals that go through a transistor instead of controlling it. Cheap, but they lose a threshold and slow down quadratically.', String.raw`
. Mux 2 masukan dalam CMOS statis butuh sekitar 12 transistor. Dengan sinyal yang **dilewatkan**, cukup 4 (dan pilihan yang terbalik). Masalahnya sudah muncul di [saklar MOS](#/electronics/lessons/el-gerbang): NMOS nggak bisa meneruskan 1 yang penuh. ¦ A 2-input mux in static CMOS takes about 12 transistors. By **passing** signals it takes 4 (and the inverted select). The trouble showed up in [MOS switches](#/electronics/lessons/el-gerbang): an NMOS cannot pass a full 1.
# Satu yang nggak pernah sampai ¦ A one that never arrives
{! NMOS bergerbang $V$ yang mengisi $C$ dari drain $V$ memberi $v(t) = u - \frac1{\frac1u+\frac{k}{2C}t}$ dengan $u = V-V_T$. Kekurangannya turun sebagai $\frac1t$, bukan eksponensial. ¦ An NMOS with its gate at $V$ charging $C$ from a drain at $V$ gives $v(t) = u - \frac1{\frac1u+\frac{k}{2C}t}$ with $u = V-V_T$. The shortfall drops as $\frac1t$, not exponentially.
. **Asumsi:** hukum kuadrat, $V_T$ tetap, mulai dari 0. ¦ **Assumption:** the square law, constant $V_T$, starting from 0.
. Drain dan gerbangnya sama-sama $V$, jadi transistornya selalu jenuh: $C\dot v = \frac k2(u-v)^2$. Untuk $w = u-v$: $\dot w = -\frac k{2C}w^2$, jadi $\frac1w = \frac1u+\frac k{2C}t$. $\blacksquare$ ¦ Drain and gate both sit at $V$, so the transistor is always saturated: $C\dot v = \frac k2(u-v)^2$. For $w = u-v$: $\dot w = -\frac k{2C}w^2$, so $\frac1w = \frac1u+\frac k{2C}t$. $\blacksquare$
. **Batas berlakunya:** setelah $w$ tinggal beberapa puluh milivolt, arus bawah ambang mengambil alih dan $v$ terus merayap naik secara logaritmik. Yang meneruskan 0 (NMOS) atau 1 (PMOS) berakhir di daerah triode dan memang eksponensial. ¦ **Where it stops:** once $w$ is down to tens of millivolts, subthreshold current takes over and $v$ keeps creeping up logarithmically. Passing a 0 (NMOS) or a 1 (PMOS) ends in triode and is exponential after all.
}
{= $k = 200$ µA/V², $C = 10$ fF, $u = 0.7$ V. Waktu sampai 50% dan 90% dari $u$? ¦ $k = 200$ µA/V², $C = 10$ fF, $u = 0.7$ V. The time to 50% and 90% of $u$?
. $\frac k{2C} = 10$ per V·ns. 50%: $\frac{1/0.35-1/0.7}{10} = 0.143$ ns. 90%: $\frac{1/0.07-1/0.7}{10} = 1.29$ ns, **9 kali** lebih lama. Untuk RC perbandingannya hanya 3.3. ¦ $\frac k{2C} = 10$ per V·ns. 50%: $\frac{1/0.35-1/0.7}{10} = 0.143$ ns. 90%: $\frac{1/0.07-1/0.7}{10} = 1.29$ ns, **9 times** as long. For an RC the ratio is only 3.3.
}
& ic-lewat Mengisi kapasitor lewat NMOS saja, dan lewat NMOS bersama PMOS. Geser ambangnya. ¦ Charging a capacitor through an NMOS alone, and through an NMOS together with a PMOS. Move the threshold.
. Pasang PMOS paralel dengan gerbang yang berlawanan: **gerbang transmisi**. NMOS meneruskan 0 dengan baik, PMOS meneruskan 1, dan hambatan gabungannya hampir tetap sepanjang ayunan. ¦ Add a PMOS in parallel with the opposite gate signal: a **transmission gate**. The NMOS passes 0 well, the PMOS passes 1, and their combined resistance is nearly constant over the swing.
# Rantai yang melambat ¦ Chains slow down
{! $N$ gerbang transmisi berantai butuh $\frac{N(N+1)}2RC$. Dengan buffer bertunda $t_b$ tiap $m$ gerbang, yang terbaik $m = \sqrt{\frac{2t_b}{RC}}$. ¦ $N$ transmission gates in a chain take $\frac{N(N+1)}2RC$. With a buffer of delay $t_b$ after every $m$ gates, the best choice is $m = \sqrt{\frac{2t_b}{RC}}$.
. **Asumsi:** tiap gerbang $R$ dan simpul $C$, tunda Elmore, dan $t_b$ sudah termasuk beban buffernya. ¦ **Assumption:** each gate is $R$ with a node $C$, Elmore delays, and $t_b$ includes the buffer's load.
. $\frac Nm$ kelompok: $\frac Nm\left[\frac{m(m+1)}2RC+t_b\right] = N\left[\frac{m+1}2RC+\frac{t_b}m\right]$. Turunan terhadap $m$: $\frac{RC}2 = \frac{t_b}{m^2}$. $\blacksquare$ ¦ $\frac Nm$ groups: $\frac Nm\left[\frac{m(m+1)}2RC+t_b\right] = N\left[\frac{m+1}2RC+\frac{t_b}m\right]$. Derivative by $m$: $\frac{RC}2 = \frac{t_b}{m^2}$. $\blacksquare$
. Tundanya jadi **linear** dalam $N$, persis cerita [penguat ulang di kawat](#/electronics/lessons/fb-kawat). ¦ The delay becomes **linear** in $N$, exactly the story of [repeaters on a wire](#/electronics/lessons/fb-kawat).
. **Batas berlakunya:** $m$ harus bilangan bulat, dan buffer inverter membalik sinyalnya, jadi kelompoknya sering dipasangkan. ¦ **Where it stops:** $m$ must be an integer, and an inverting buffer flips the signal, so groups often come in pairs.
}
{= 16 gerbang transmisi, $RC = 2$ ps, $t_b = 15$ ps. Tanpa dan dengan buffer? ¦ 16 transmission gates, $RC = 2$ ps, $t_b = 15$ ps. Without and with buffers?
. Tanpa: $136\cdot2 = 272$ ps. $m = \sqrt{15} = 3.9$, pakai 4: $4(10\cdot2+15) = 140$ ps. ¦ Without: $136\cdot2 = 272$ ps. $m = \sqrt{15} = 3.9$, use 4: $4(10\cdot2+15) = 140$ ps.
}
# Mux adalah segalanya ¦ A mux is everything
. Ekspansi Shannon: $f(x,\dots) = \bar x\,f(0,\dots)+x\,f(1,\dots)$, dan itu sebuah mux dengan $x$ sebagai pemilih. Ulangi, dan tiap fungsi jadi pohon mux. Tabel di dalam [FPGA](#/chips/lessons/fpga-uart) persis itu: 64 bit memori dan pohon mux 6 tingkat. ¦ Shannon's expansion: $f(x,\dots) = \bar x\,f(0,\dots)+x\,f(1,\dots)$, which is a mux with $x$ as its select. Repeat it and every function becomes a tree of muxes. The tables inside an [FPGA](#/chips/lessons/fpga-uart) are just that: 64 bits of memory and a 6-level mux tree.
# Tantangan ¦ Challenges
{ (Badan ikut campur) Source NMOS yang naik juga menaikkan ambangnya: $V_T = 0.3+0.3(\sqrt{0.8+v}-\sqrt{0.8})$. Sampai berapa volt keluarannya naik dari catu 1 V? ¦ (The body joins in) A rising NMOS source also raises its threshold: $V_T = 0.3+0.3(\sqrt{0.8+v}-\sqrt{0.8})$. How far does the output climb from a 1 V supply?
. $v = 1-V_T(v)$. Iterasi dari 0.7: $V_T = 0.399$, $0.387$, ... berhenti di $v = 0.612$ V, bukan 0.7 V. Hilang hampir 40% ayunan. $\blacksquare$ ¦ $v = 1-V_T(v)$. Iterate from 0.7: $V_T = 0.399$, $0.387$, ... it settles at $v = 0.612$ V, not 0.7 V. Almost 40% of the swing is lost. $\blacksquare$
}
{ (Inverter setelahnya) Masukan 0.612 V itu masuk ke inverter dengan $k_p = 100$ µA/V², $|V_{Tp}| = 0.3$ V. Berapa arus statisnya, dan apa obatnya? ¦ (The inverter after it) That 0.612 V drives an inverter with $k_p = 100$ µA/V², $|V_{Tp}| = 0.3$ V. How much static current flows, and what is the cure?
. PMOS punya $1-0.612-0.3 = 0.088$ V di atas ambang: $\frac{100}2\cdot0.088^2 = 0.39$ µA, puluhan kali lebih dari bocor biasa. Obatnya: gerbang transmisi, atau PMOS kecil dari catu ke masukan itu yang dikendalikan keluaran inverternya. Begitu keluarannya mulai turun, ia menarik masukannya sampai penuh. $\blacksquare$ ¦ The PMOS is $1-0.612-0.3 = 0.088$ V above threshold: $\frac{100}2\cdot0.088^2 = 0.39$ µA, tens of times the usual leakage. The cure: a transmission gate, or a small PMOS from the supply to that input, controlled by the inverter's output. Once the output starts to fall it pulls the input up all the way. $\blacksquare$
}
{ (XOR hemat) Buat XOR dengan 8 transistor dari dua gerbang transmisi dan dua inverter. Kenapa keluarannya nggak boleh menggerakkan beban panjang? ¦ (A cheap XOR) Build an XOR with 8 transistors from two transmission gates and two inverters. Why must its output not drive a long load?
. $A\oplus B = \bar B\,A+B\,\bar A$: mux yang dipilih $B$ dengan data $A$ dan $\bar A$. Dua gerbang transmisi (4) dan inverter untuk $\bar A$ dan $\bar B$ (4). $\blacksquare$ ¦ $A\oplus B = \bar B\,A+B\,\bar A$: a mux selected by $B$ with data $A$ and $\bar A$. Two transmission gates (4) and inverters for $\bar A$ and $\bar B$ (4). $\blacksquare$
. Gerbang transmisi nggak punya jalan ke catu: bebannya digerakkan oleh siapa pun yang membuat $A$, lewat hambatan tambahan. Nggak ada penguatan, jadi levelnya juga nggak dipulihkan. ¦ A transmission gate has no path to the supply: the load is driven by whoever makes $A$, through extra resistance. No gain, so no level restoration either.
}
? NMOS bergerbang 0.8 V, $V_T = 0.25$, drain 0.8 V. Keluarannya berhenti di sekitar? ¦ An NMOS with its gate at 0.8 V, $V_T = 0.25$, drain at 0.8 V. Its output stops near?
+ 0.55 V
- 0.8 V
- 0.25 V
- 0.3 V
^ $V-V_T$.
? PMOS sendirian meneruskan 0 sampai? ¦ A PMOS alone passes a 0 down to?
+ $|V_T|$
- 0
- $V-|V_T|$
- $V$
^ Cermin dari NMOS yang meneruskan 1. ¦ The mirror image of an NMOS passing a 1.
? Rantai gerbang transmisi diperpanjang dari 4 ke 8. Tundanya naik? ¦ A chain of transmission gates grows from 4 to 8. Its delay rises by?
+ 3.6 kali ¦ 3.6 times
- 2 kali ¦ Twice
- 4 kali ¦ 4 times
- 8 kali ¦ 8 times
^ $\frac{36}{10}$.
? Berapa mux 2 masukan untuk fungsi umum 4 variabel, dengan tabel di daunnya? ¦ How many 2-input muxes make a general function of 4 variables with a table at the leaves?
+ 15
- 16
- 8
- 4
^ $8+4+2+1$.
? Apa yang terjadi kalau dua gerbang transmisi sebuah mux menyala bersama sesaat? ¦ What happens if both transmission gates of a mux conduct for a moment?
+ Dua sumbernya saling melawan ¦ The two sources fight each other
- Keluarannya jadi XOR ¦ The output becomes the XOR
- Nggak ada apa-apa ¦ Nothing at all
- Keduanya mati ¦ Both turn off
^ Jalan rendah hambatan antara 0 dan 1. ¦ A low-resistance path between a 0 and a 1.
? Kenapa hambatan gerbang transmisi hampir tetap? ¦ Why is the resistance of a transmission gate nearly constant?
+ Saat yang satu melemah, yang lain menguat ¦ As one weakens the other strengthens
- Keduanya selalu jenuh ¦ Both are always saturated
- Ambangnya nol ¦ Their thresholds are zero
- Arusnya nol ¦ The current is zero
^ Konduktansi keduanya dijumlahkan. ¦ Their conductances add.
`),
lesson('ic-dinamis', 'ic-gerbang', 'Logika dinamis dan domino ¦ Dynamic logic and domino', 'Isi dulu, lalu biarkan jaringan NMOS memutuskan. Cepat, dan penuh jebakan. ¦ Charge first, then let the NMOS network decide. Fast, and full of traps.', String.raw`
. Pseudo-NMOS membuang arus karena PMOS-nya selalu menyala. Nyalakan ia hanya **sebelum** menghitung: selama clock 0, keluarannya diisi ke $V$ (*precharge*). Saat clock 1, PMOS mati, dan jaringan NMOS boleh membuang muatannya (*evaluate*) atau membiarkannya. ¦ Pseudo-NMOS wastes current because its PMOS is always on. Turn it on only **before** computing: while the clock is 0 the output is charged to $V$ (precharge). When the clock is 1 the PMOS is off, and the NMOS network may empty the output (evaluate) or leave it.
. Tiap masukan hanya melihat **satu** NMOS: kapasitansi sepertiga inverter, tanpa perlawanan. Bit 1-nya hanyalah muatan yang nggak dijaga siapa pun. ¦ Every input sees just **one** NMOS: a third of an inverter's capacitance, and nothing to fight. The 1 is nothing but a charge that nobody guards.
# Sekali jatuh, nggak kembali ¦ Once down, never back
. Kalau masukannya sempat 1 lalu turun ke 0 saat evaluate, muatannya sudah hilang dan keluarannya salah sampai siklus berikutnya. Gerbang dinamis yang langsung disambung ke gerbang dinamis lain pasti kena: keluarannya **mulai** dari 1. ¦ If an input is briefly 1 and then falls to 0 during evaluate, the charge is gone and the output is wrong until the next cycle. A dynamic gate wired straight to another is bound to suffer: its output **starts** at 1.
{! (Domino) Kalau tiap gerbang dinamis diikuti inverter statis, dan semua masukan luar hanya bisa naik selama evaluate, maka semua sinyal di dalam hanya bisa naik dan nggak ada muatan yang hilang salah. ¦ (Domino) If every dynamic gate is followed by a static inverter, and all outside inputs can only rise during evaluate, then all inner signals can only rise and no charge is lost by mistake.
. **Asumsi:** jaringan tanpa putaran, dan bocor serta pembagian muatan diabaikan. ¦ **Assumption:** a network without loops; leakage and charge sharing neglected.
. Setelah precharge semua keluaran inverter 0. Induksi menurut urutan gerbang: kalau semua masukan sebuah gerbang mulai dari 0 dan hanya naik, jaringan NMOS-nya hanya bisa berubah dari putus ke menghantar. Simpul dinamisnya jadi paling banyak turun sekali, dan inverternya naik paling banyak sekali. ¦ After precharge every inverter output is 0. Induct along the order of gates: if all inputs of a gate start at 0 and only rise, its NMOS network can only go from open to conducting. Its dynamic node falls at most once, and its inverter rises at most once.
. Gerbang membuang muatan hanya kalau masukannya sempat menghantar, dan karena masukan nggak pernah turun lagi, ia masih menghantar di akhir: keputusannya benar. $\blacksquare$ ¦ A gate loses its charge only if its inputs conducted at some moment, and since inputs never fall back they still conduct at the end: the decision was right. $\blacksquare$
. **Batas berlakunya:** domino hanya membuat fungsi yang **monoton naik**: AND dan OR, tanpa NOT di tengah. XOR butuh kedua polaritas dari awal (*dual-rail*), jadi rangkaiannya digandakan. ¦ **Where it stops:** domino makes only **increasing** functions: AND and OR, with no NOT in the middle. XOR needs both polarities from the start (dual-rail), so the circuit is doubled.
}
# Muatan yang terbagi ¦ Charge that gets shared
{! Simpul keluaran $C_L$ di $V$ yang tersambung ke simpul dalam kosong $C_a$ lewat NMOS bergerbang $V$ turun sebesar ¦ An output node $C_L$ at $V$ that gets connected to an empty inner node $C_a$ through an NMOS with its gate at $V$ drops by
= \Delta V = \begin{cases}\dfrac{C_a}{C_L}(V-V_T) & \dfrac{C_a}{C_L}\le\dfrac{V_T}{V-V_T}\\[2mm]\dfrac{C_a}{C_a+C_L}V & \text{selebihnya / otherwise}\end{cases}
. **Asumsi:** nggak ada jalan ke ground, muatan kekal, $V_T$ tetap. ¦ **Assumption:** no path to ground, charge conserved, constant $V_T$.
. NMOS berhenti menghantar kalau simpul dalam mencapai $V-V_T$. Kalau itu terjadi sebelum keduanya sama, muatan yang pindah $C_a(V-V_T)$: baris pertama. Syaratnya keluaran masih di atas simpul dalam, $V-\Delta V\ge V-V_T$, jadi $\Delta V\le V_T$. ¦ The NMOS stops conducting when the inner node reaches $V-V_T$. If that happens before the two are equal, the charge moved is $C_a(V-V_T)$: the first line. It requires the output to stay above the inner node, $V-\Delta V\ge V-V_T$, so $\Delta V\le V_T$.
. Kalau nggak, keduanya bertemu di $\frac{C_LV}{C_a+C_L}$: baris kedua. Di perbatasan keduanya memberi $V_T$. $\blacksquare$ ¦ Otherwise the two meet at $\frac{C_LV}{C_a+C_L}$: the second line. At the border both give $V_T$. $\blacksquare$
. **Batas berlakunya:** kopling dari simpul lain menambah atau mengurangi. Obatnya mengisi simpul dalam ikut precharge, atau memasang penjaga. ¦ **Where it stops:** coupling from other nodes adds or subtracts. The cures: precharge the inner nodes too, or add a keeper.
}
& ic-bagi Penurunan tegangan terhadap perbandingan kapasitansinya. Geser ambangnya. ¦ The voltage drop against the ratio of capacitances. Move the threshold.
{= $V = 1$, $V_T = 0.3$, $C_L = 8$ fF. Berapa $\Delta V$ untuk $C_a = 2$ fF dan 4 fF? Aman kalau inverter setelahnya beralih di 0.6 V? ¦ $V = 1$, $V_T = 0.3$, $C_L = 8$ fF. What is $\Delta V$ for $C_a = 2$ fF and 4 fF? Is it safe if the next inverter switches at 0.6 V?
. Batasnya $\frac{0.3}{0.7} = 0.43$. 2 fF: $0.25\cdot0.7 = 0.175$ V. 4 fF: $\frac4{12} = 0.33$ V, tersisa 0.67 V. Masih 1, tapi hanya 70 mV lagi, dan bocor belum dihitung. ¦ The border is $\frac{0.3}{0.7} = 0.43$. 2 fF: $0.25\cdot0.7 = 0.175$ V. 4 fF: $\frac4{12} = 0.33$ V, leaving 0.67 V. Still a 1, but by 70 mV, and leakage has not been counted.
}
{= (Penjaga) OR 16 masukan membocorkan 16 × 50 nA dari simpul 10 fF, dan turunnya boleh 0.2 V. Clock paling lambat? Bagaimana kalau ada PMOS kecil 5 µA yang menahan simpulnya? ¦ (Keeper) A 16-input OR leaks 16 × 50 nA from a 10 fF node that may drop by 0.2 V. The slowest clock? And with a small 5 µA PMOS holding the node?
. $\frac{10\ \text{fF}\cdot0.2}{0.8\ \mu\text{A}} = 2.5$ ns: di bawah sekitar 200 MHz chipnya salah hitung. Penjaga 5 µA mengalahkan bocor 0.8 µA selamanya, tapi NMOS yang mengevaluasi harus mengalahkan penjaganya: arusnya, misalnya 60 µA, berkurang 8%. ¦ $\frac{10\ \text{fF}\cdot0.2}{0.8\ \mu\text{A}} = 2.5$ ns: below some 200 MHz the chip computes wrongly. A 5 µA keeper beats the 0.8 µA leakage for ever, but the evaluating NMOS has to beat the keeper: its current of, say, 60 µA loses 8%.
}
# Tantangan ¦ Challenges
{ (Daya domino) OR 8 masukan acak. Bandingkan aktivitas simpul dinamis dengan OR statis. ¦ (The power of domino) An 8-input OR with random inputs. Compare the activity of the dynamic node with a static OR.
. Simpul dinamis harus diisi ulang tiap kali ia dibuang: $\alpha = 1-2^{-8} = 0.996$. Statis: $2^{-8}(1-2^{-8}) = 0.0039$. Perbandingannya tepat $2^8 = 256$. Ditambah clock yang menggerakkan tiap gerbang di tiap siklus. Karena itu domino nyaris hilang dari chip modern, kecuali di memori. $\blacksquare$ ¦ The dynamic node must be recharged every time it was emptied: $\alpha = 1-2^{-8} = 0.996$. Static: $2^{-8}(1-2^{-8}) = 0.0039$. The ratio is exactly $2^8 = 256$. Add a clock that drives every gate every cycle. That is why domino has almost vanished from modern chips, except in memories. $\blacksquare$
}
{ (Dua rel) Buktikan dengan domino dua rel ($x$ dan $\bar x$ keduanya mulai dari 0) semua fungsi Boolean bisa dibuat. Berapa kali lebih banyak gerbangnya? ¦ (Dual-rail) Prove that with dual-rail domino ($x$ and $\bar x$ both start at 0) every Boolean function can be made. How many times more gates?
. Dorong semua NOT ke masukan dengan De Morgan. Yang tersisa AND dan OR dari $x$ dan $\bar x$, dan itu monoton naik di semua masukan rel. NOT sendiri hanya menukar kedua kabel. Tiap gerbang butuh dualnya: dua kali. $\blacksquare$ ¦ Push every NOT to the inputs with De Morgan. What is left are ANDs and ORs of $x$ and $\bar x$, increasing in all the rails. A NOT itself just swaps the two wires. Every gate needs its dual: twice as many. $\blacksquare$
. Bonusnya: saat salah satu rel naik, hasilnya **pasti sudah selesai**. Dari situ lahir rangkaian tanpa clock. ¦ A bonus: once one of the rails rises, the result is **surely done**. Clockless circuits grow from that.
}
{ (Kopling clock) Saat precharge selesai clock naik 1 V dan lewat kapasitansi gerbang-drain 0.4 fF mendorong simpul 8 fF **ke atas**. Berapa? Bagaimana kalau simpul tetangga turun 1 V lewat 0.8 fF? ¦ (Clock coupling) When precharge ends the clock rises by 1 V and pushes the 8 fF node **up** through a 0.4 fF gate-drain capacitance. By how much? And if a neighbour falls 1 V through 0.8 fF?
. $\frac{0.4}{8.4} = 48$ mV ke atas, di atas catu: sambungan drain PMOS bisa mulai menghantar ke badan. Tetangganya: $\frac{0.8}{8.8} = 91$ mV ke bawah, dan itu menambah pembagian muatan. Semua gangguan ini dijumlahkan dalam kasus terburuk. $\blacksquare$ ¦ $\frac{0.4}{8.4} = 48$ mV up, above the supply: the PMOS drain junction may start conducting into the body. The neighbour: $\frac{0.8}{8.8} = 91$ mV down, on top of charge sharing. The worst case adds all of these up. $\blacksquare$
}
? Kapan simpul dinamis diisi? ¦ When is a dynamic node charged?
+ Saat clock 0 ¦ While the clock is 0
- Saat clock 1 ¦ While the clock is 1
- Saat masukannya 1 ¦ While its input is 1
- Terus-menerus ¦ All the time
^ PMOS-nya dikendalikan clock. ¦ The clock drives its PMOS.
? Fungsi mana yang **nggak** bisa dibuat domino satu rel? ¦ Which function can single-rail domino **not** make?
+ $A\oplus B$
- $AB$
- $A+B$
- $A(B+C)$
^ XOR nggak monoton. ¦ XOR is not monotonic.
? $C_L = 10$ fF, $C_a = 1$ fF, $V = 1$, $V_T = 0.3$. $\Delta V$?
+ 70 mV
- 91 mV
- 100 mV
- 300 mV
^ $0.1\cdot0.7$; perbandingannya di bawah 0.43. ¦ $0.1\cdot0.7$; the ratio is below 0.43.
? Kenapa masukan gerbang dinamis lebih ringan dari CMOS statis? ¦ Why is a dynamic gate's input lighter than static CMOS?
+ Ia nggak menggerakkan PMOS ¦ It drives no PMOS
- Oksidanya lebih tebal ¦ Its oxide is thicker
- Tegangannya lebih kecil ¦ Its voltage is smaller
- NMOS-nya lebih sempit ¦ Its NMOS is narrower
^ PMOS memegang dua pertiga kapasitansinya. ¦ The PMOS holds two thirds of the capacitance.
? Chip domino tanpa penjaga dijalankan sangat lambat untuk dites. Yang terjadi? ¦ A domino chip without keepers is run very slowly for testing. What happens?
+ Bit 1-nya bocor dan hasilnya salah ¦ Its 1s leak away and results are wrong
- Hasilnya selalu benar ¦ Results are always right
- Dayanya nol ¦ Its power is zero
- Ia jadi statis ¦ It becomes static
^ Ada frekuensi **minimum**. ¦ There is a **minimum** frequency.
? Penjaga diperbesar. Akibatnya? ¦ The keeper is made larger. The effect?
+ Lebih tahan derau, lebih lambat ¦ More robust, slower
- Lebih tahan derau, lebih cepat ¦ More robust, faster
- Kurang tahan derau, lebih cepat ¦ Less robust, faster
- Hanya dayanya yang berubah ¦ Only the power changes
^ NMOS harus melawannya. ¦ The NMOS has to fight it.
`),
];
