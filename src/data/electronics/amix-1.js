// Analogue and mixed-signal IC design 1–4: the gm/Id method, two-stage op-amps, telescopic and folded cascodes, fully differential circuits.
// Notation: ../notation.js. Example technology: n = 1.3, µC_ox = 300 µA/V² (NMOS), V_T = 0.4 V, V_t = 25.85 mV.
import { lesson } from '../notation.js';

export const MS_DESIGN = [
lesson('ms-gmid', 'ms-rancang', 'Metode gm/Id ¦ The gm/Id method', 'Merancang transistor tanpa hukum kuadrat: satu tabel, satu angka pilihan, dan arus terkecil yang bisa dibuktikan. ¦ Sizing transistors without the square law: one table, one number to choose, and a least current you can prove.', String.raw`
. Di chip modern hukum kuadrat meleset puluhan persen, dan kamu nggak mau menebak-nebak $\frac WL$ di simulator sampai pagi. Jalan keluarnya: simulasikan **satu** transistor, simpan hasilnya jadi tabel, lalu rancang apa saja dari tabel itu. ¦ On a modern chip the square law is off by tens of percent, and you don't want to guess $\frac WL$ in a simulator all night. The way out: simulate **one** transistor, store the result as a table, and design anything from that table.
# Kenapa satu tabel cukup ¦ Why one table is enough
{! Pada panjang $L$ dan tegangan yang sama, $\frac{g_m}I$, penguatan sendiri $\frac{g_m}{g_{ds}}$, dan $f_T$ nggak bergantung lebar $W$. Jadi kalau sumbu tabelnya $\frac{g_m}I$, satu lebar mewakili semuanya. ¦ At the same length $L$ and voltages, $\frac{g_m}I$, the self-gain $\frac{g_m}{g_{ds}}$ and $f_T$ do not depend on the width $W$. So with $\frac{g_m}I$ as the axis of the table, one width stands for all.
. **Asumsi:** transistor selebar $mW$ berperilaku seperti $m$ transistor selebar $W$ yang paralel. ¦ **Assumption:** a transistor of width $mW$ behaves as $m$ transistors of width $W$ in parallel.
. Elemen paralel dengan tegangan yang sama menjumlahkan arusnya: $I\to mI$. Turunannya ikut: $g_m\to mg_m$, $g_{ds}\to mg_{ds}$, $C\to mC$. Tiap perbandingan dari dua besaran itu tetap. $\blacksquare$ ¦ Parallel elements at equal voltages add their currents: $I\to mI$. The derivatives follow: $g_m\to mg_m$, $g_{ds}\to mg_{ds}$, $C\to mC$. Every ratio of two of them stays put. $\blacksquare$
. $\frac{g_m}I$ turun terus saat gerbangnya makin menyala, jadi ia juga menentukan $V_{GS}$ secara tunggal: sumbu yang sah. ¦ $\frac{g_m}I$ falls steadily as the gate turns on harder, so it also fixes $V_{GS}$ uniquely: a valid axis.
. **Batas berlakunya:** transistor yang sangat sempit punya tepi yang ikut bicara, dan FinFET hanya datang dalam lebar bilangan bulat. ¦ **Where it stops:** in very narrow transistors the edges join in, and FinFETs come in whole numbers of fins only.
}
. Tabel dari [rumus EKV](#/electronics/lessons/ss-model) untuk $L = 0.2$ µm dan 1 fF gerbang per µm lebar. Di pekerjaan nyata angkanya datang dari simulator: ¦ A table from the [EKV formula](#/electronics/lessons/ss-model) for $L = 0.2$ µm and 1 fF of gate per µm of width. In real work the numbers come from a simulator:
| $\frac{g_m}I$ (/V) | $IC$ | $\frac I{W/L}$ (µA) | $f_T$ (GHz)
| 5 | 35.2 | 18.4 | 73
| 10 | 7.80 | 4.07 | 32
| 15 | 2.47 | 1.29 | 15
| 20 | 0.73 | 0.38 | 6.1
| 25 | 0.13 | 0.067 | 1.3
* Pilih $g_m$ dari kecepatan atau derau. ¦ Get $g_m$ from speed or noise.
* Pilih $\frac{g_m}I$: besar untuk hemat, kecil untuk cepat. Lalu $I = \frac{g_m}{g_m/I}$. ¦ Choose $\frac{g_m}I$: large to save power, small for speed. Then $I = \frac{g_m}{g_m/I}$.
* Baca kerapatan arusnya di tabel, lalu bagi untuk mendapat $W$. ¦ Read the current density in the table and divide to get $W$.
{= Penguat dengan $f_u = 100$ MHz dan beban 2 pF, $\frac{g_m}I = 15$ /V, $L = 0.2$ µm. Arus, lebar, dan beban dari dirinya sendiri? ¦ An amplifier with $f_u = 100$ MHz and a 2 pF load, $\frac{g_m}I = 15$ /V, $L = 0.2$ µm. Current, width, and the load it adds itself?
. $g_m = 2\pi\cdot10^8\cdot2\cdot10^{-12} = 1.26$ mS. $I = 83.8$ µA. $\frac WL = \frac{83.8}{1.29} = 65$, jadi $W = 13$ µm. ¦ $g_m = 2\pi\cdot10^8\cdot2\cdot10^{-12} = 1.26$ mS. $I = 83.8$ µA. $\frac WL = \frac{83.8}{1.29} = 65$, so $W = 13$ µm.
. Beban sendirinya sekitar 13 fF, 0.65% dari 2 pF. Nggak perlu dihitung ulang. ¦ Its own load is about 13 fF, 0.65% of 2 pF. No need to iterate.
}
# Arus terkecil ¦ The least current
. $\frac{g_m}I$ besar menghemat arus tapi butuh transistor lebar, dan transistor lebar membebani dirinya sendiri. Di antara keduanya ada optimum. ¦ A large $\frac{g_m}I$ saves current but needs a wide transistor, and a wide transistor loads itself. In between lies an optimum.
{! Dengan $u = \sqrt{IC}$, $h(u) = u(1-e^{-u})$, dan $r = \frac{\omega_u}{\omega_1}$, $\omega_1 = \frac{2\mu C_{ox}V_t}{cL}$, arus yang dibutuhkan adalah ¦ With $u = \sqrt{IC}$, $h(u) = u(1-e^{-u})$ and $r = \frac{\omega_u}{\omega_1}$, $\omega_1 = \frac{2\mu C_{ox}V_t}{cL}$, the current needed is
= I = nV_t\,\omega_uC_L\cdot\frac{u}{1-e^{-u}}\cdot\frac1{1-r/h(u)}
. Ia tak hingga di $h(u) = r$ dan di $u\to\infty$, jadi punya minimum di antaranya. ¦ It is infinite at $h(u) = r$ and as $u\to\infty$, so it has a minimum in between.
. **Asumsi:** kapasitansi sendirinya $cW$ di simpul yang sama dengan $C_L$, dan EKV kanal panjang. ¦ **Assumption:** its own capacitance is $cW$ at the same node as $C_L$, and long-channel EKV.
. Dari EKV $g_m = 2\mu C_{ox}V_t\frac WL\,h(u)$, jadi $cW = \frac{g_m}{\omega_1h}$. Masukkan ke $g_m = \omega_u(C_L+cW)$: ¦ From EKV $g_m = 2\mu C_{ox}V_t\frac WL\,h(u)$, so $cW = \frac{g_m}{\omega_1h}$. Put it into $g_m = \omega_u(C_L+cW)$:
= g_m\left(1-\frac{r}{h(u)}\right) = \omega_uC_L
. Bagi dengan $\frac{g_m}I = \frac{1-e^{-u}}{nV_tu}$. Fungsinya kontinu dan positif di antara dua ujung yang tak hingga. $\blacksquare$ ¦ Divide by $\frac{g_m}I = \frac{1-e^{-u}}{nV_tu}$. The function is continuous and positive between two infinite ends. $\blacksquare$
. **Batas berlakunya:** kapasitansi kawat dan drain menambah $c$, dan kecepatan jenuh menggeser optimumnya ke $IC$ yang lebih kecil. ¦ **Where it stops:** wires and drains add to $c$, and velocity saturation pushes the optimum towards smaller $IC$.
}
& ms-arus Arus terhadap $IC$, dibagi batas bawah $nV_t\omega_uC_L$. Geser $r$, kecepatan yang diminta relatif terhadap teknologinya. ¦ Current against $IC$, divided by the floor $nV_t\omega_uC_L$. Move $r$, the speed asked for relative to the technology.
{= $L = 0.2$ µm memberi $f_1 = 12.3$ GHz. Titik terbaik untuk $f_u = 1.23$ GHz dan 12.3 GHz? ¦ $L = 0.2$ µm gives $f_1 = 12.3$ GHz. The best point for $f_u = 1.23$ GHz and 12.3 GHz?
. $r = 0.1$: $IC = 0.79$, arus 1.87 kali batas bawah, dan 19% bebannya transistor itu sendiri. $r = 1$: $IC = 7.2$ dan 4.8 kali. Rangkaian yang diperas kecepatannya boros **dan** membebani diri sendiri. ¦ $r = 0.1$: $IC = 0.79$, 1.87 times the floor, and 19% of the load is the transistor itself. $r = 1$: $IC = 7.2$ and 4.8 times. A circuit squeezed for speed is wasteful **and** loads itself.
}
# Tantangan ¦ Challenges
{ Buktikan untuk $r\ll1$ optimumnya $IC\approx(4r)^{2/3}$. Cek di $r = 0.001$. ¦ Prove that for $r\ll1$ the optimum is $IC\approx(4r)^{2/3}$. Check it at $r = 0.001$.
. Untuk $u$ kecil $\frac u{1-e^{-u}}\approx1+\frac u2$ dan $h\approx u^2$. Jadi $I\propto1+\frac u2+\frac r{u^2}$, turunannya $\frac12-\frac{2r}{u^3} = 0$: $u^3 = 4r$. $\blacksquare$ ¦ For small $u$, $\frac u{1-e^{-u}}\approx1+\frac u2$ and $h\approx u^2$. So $I\propto1+\frac u2+\frac r{u^2}$, whose derivative $\frac12-\frac{2r}{u^3} = 0$ gives $u^3 = 4r$. $\blacksquare$
. $(0.004)^{2/3} = 0.0252$, hitungan penuh 0.0271. Rangkaian lambat bekerja jauh di bawah ambang. ¦ $(0.004)^{2/3} = 0.0252$, the full calculation 0.0271. Slow circuits run far below threshold.
}
{ Penguatan sendiri adalah $\frac{g_m}I\cdot V_EL$ dengan $V_E = 5$ V/µm. Kamu butuh 40 dB dari satu transistor di $\frac{g_m}I = 15$. $L$-nya berapa, dan berapa kali $f_1$ turun dibanding $L = 0.2$ µm? ¦ The self-gain is $\frac{g_m}I\cdot V_EL$ with $V_E = 5$ V/µm. You need 40 dB from one transistor at $\frac{g_m}I = 15$. Which $L$, and by what factor does $f_1$ fall from $L = 0.2$ µm?
. $L = \frac{100}{15\cdot5} = 1.33$ µm. $c = C_{ox}L$, jadi $\omega_1\propto\frac1{L^2}$: $6.67^2 = 44$ kali lebih lambat. Penguatan dan kecepatan dibeli dengan $L$ yang sama, dan harganya kuadrat. Itu alasan [kaskode](#/electronics/lessons/ms-teleskop) ada. ¦ $L = \frac{100}{15\cdot5} = 1.33$ µm. $c = C_{ox}L$, so $\omega_1\propto\frac1{L^2}$: $6.67^2 = 44$ times slower. Gain and speed are bought with the same $L$, at a quadratic price. That is why [cascodes](#/electronics/lessons/ms-teleskop) exist.
}
{ (Bias arus atau tegangan?) $V_T$ meleset 30 mV dari cetakannya. Dibandingkan rancangan $\frac{g_m}I = 15$, berapa kira-kira $I$ dan $g_m$ berubah kalau gerbangnya dibias tegangan tetap? Kalau dibias arus tetap? ¦ (Bias by current or voltage?) $V_T$ comes out 30 mV off. Compared with the design at $\frac{g_m}I = 15$, by how much do $I$ and $g_m$ roughly change if the gate is held at a fixed voltage? And with a fixed current?
. Tegangan tetap: $\frac{\Delta I}I\approx\frac{g_m}I\Delta V_T = 15\cdot0.03 = 45\%$. Arus tetap: $V_{GS}$ ikut bergeser 30 mV, $IC$ tetap, jadi $g_m$ **nggak berubah**. $\blacksquare$ ¦ Fixed voltage: $\frac{\Delta I}I\approx\frac{g_m}I\Delta V_T = 15\cdot0.03 = 45\%$. Fixed current: $V_{GS}$ shifts along by 30 mV, $IC$ stays, so $g_m$ **does not change**. $\blacksquare$
. Karena itu chip analog membagikan **arus**, bukan tegangan gerbang. ¦ That is why analogue chips hand out **currents**, not gate voltages.
}
? Transistor diperlebar dua kali, tegangannya tetap. $\frac{g_m}I$? ¦ A transistor is made twice as wide at the same voltages. $\frac{g_m}I$?
+ Tetap ¦ Unchanged
- Dua kali ¦ Doubles
- Separuh ¦ Halves
- $\sqrt2$ kali ¦ Rises by $\sqrt2$
^ $g_m$ dan $I$ sama-sama berlipat dua. ¦ $g_m$ and $I$ both double.
? Butuh $g_m = 3$ mS di $\frac{g_m}I = 20$. Arusnya? ¦ You need $g_m = 3$ mS at $\frac{g_m}I = 20$. The current?
+ 150 µA
- 60 µA
- 300 µA
- 15 µA
^ $\frac{3\ \text{mS}}{20}$.
? Rangkaian cepat 10 GHz. $\frac{g_m}I$ yang masuk akal? ¦ A fast 10 GHz circuit. Which $\frac{g_m}I$ makes sense?
+ 8 /V
- 25 /V
- 35 /V
- 45 /V
^ $f_T$ di 25 /V hanya 1.3 GHz, dan di atas 30 /V transistornya nggak ada. ¦ $f_T$ at 25 /V is only 1.3 GHz, and above 30 /V no such transistor exists.
? $f_T$ naik kalau... ¦ $f_T$ rises when...
+ $L$ diperpendek ¦ $L$ is made shorter
- $W$ diperlebar ¦ $W$ is made wider
- $\frac{g_m}I$ dibesarkan ¦ $\frac{g_m}I$ is made larger
- Bebannya dikecilkan ¦ The load is made smaller
^ $\propto\frac1{L^2}$. $f_T$ nggak tahu soal beban. ¦ $\propto\frac1{L^2}$. $f_T$ knows nothing of the load.
? Kenapa arus terkecil bukan di $\frac{g_m}I$ terbesar? ¦ Why is the least current not at the largest $\frac{g_m}I$?
+ Transistornya membebani diri sendiri ¦ The transistor loads itself
- Deraunya naik ¦ Its noise rises
- Ambangnya bergeser ¦ Its threshold shifts
- Penguatannya hilang ¦ Its gain vanishes
^ Lebarnya meledak di inversi lemah. ¦ Its width explodes in weak inversion.
? Chip membagikan bias dalam bentuk arus karena... ¦ Chips distribute bias as currents because...
+ $g_m$ lalu tahan terhadap sebaran $V_T$ ¦ $g_m$ then ignores the spread of $V_T$
- Arus nggak bocor ¦ Currents do not leak
- Kabelnya lebih pendek ¦ The wires are shorter
- Catu dayanya lebih kecil ¦ The supply is smaller
^ $\frac{g_m}I$ hanya bergantung $IC$. ¦ $\frac{g_m}I$ depends on $IC$ only.
`),

lesson('ms-dua-tahap', 'ms-rancang', 'Op-amp dua tahap dari spesifikasi ¦ A two-stage op-amp from a specification', 'Dari lembar spesifikasi ke arus tiap cabang, dan kenapa op-amp yang hemat selalu lamban di langkah besar. ¦ From a specification sheet to the current of every branch, and why frugal op-amps are always slow on large steps.', String.raw`
. Pasangan diferensial, cermin arus, satu transistor sumber bersama, dan satu kapasitor $C_c$. [Kompensasinya](#/electronics/lessons/ss-kompensasi) sudah kamu pelajari. Sekarang kita balik arahnya: spesifikasi masuk, arus keluar. ¦ A differential pair, a current mirror, one common-source transistor and one capacitor $C_c$. You know its [compensation](#/electronics/lessons/ss-kompensasi). Now we turn it around: specification in, currents out.
| Spesifikasi ¦ Specification | Yang menentukan ¦ What sets it
| Lebar pita ¦ Bandwidth | $g_{m1} = \omega_uC_c$
| Margin fase ¦ Phase margin | $g_{m2}\approx1.73\,\omega_uC_L$ untuk 60°, dengan $R_z = \frac1{g_{m2}}$ ¦ $g_{m2}\approx1.73\,\omega_uC_L$ for 60°, with $R_z = \frac1{g_{m2}}$
| Slew | $I_{ekor} = SR\cdot C_c$, $I_2\ge SR\,(C_L+C_c)$ ¦ $I_{tail} = SR\cdot C_c$, $I_2\ge SR\,(C_L+C_c)$
| Penguatan ¦ Gain | $\left(\frac{g_m}I\right)_1\left(\frac{g_m}I\right)_2\frac1{(\lambda_n+\lambda_p)^2}$
| Derau ¦ Noise | $C_c$, lewat $\frac{kT}{C_c}$ ¦ $C_c$, through $\frac{kT}{C_c}$
# Hemat berarti lamban ¦ Frugal means slow
{! Slew dan lebar pita terikat: $SR = \frac{2\omega_u}{(g_m/I)_1}$. Op-amp yang ekornya paling hemat punya slew paling kecil. ¦ Slew rate and bandwidth are tied: $SR = \frac{2\omega_u}{(g_m/I)_1}$. The op-amp with the most frugal tail has the least slew rate.
. **Asumsi:** slew ditentukan arus ekor $2I_1$ yang mengisi $C_c$, dan tahap kedua nggak kehabisan arus. ¦ **Assumption:** slewing is set by the tail current $2I_1$ charging $C_c$, and the second stage does not run out of current.
= SR = \frac{2I_1}{C_c} = \frac{2I_1}{g_{m1}}\cdot\frac{g_{m1}}{C_c} = \frac{2\,\omega_u}{(g_m/I)_1} \qquad\blacksquare
. Karena $\frac{g_m}I\le\frac1{nV_t}$, selalu $SR\ge2nV_t\omega_u$: 21 V/µs untuk 50 MHz dan $n = 1.3$. BJT ($n = 1$) lebih parah: itulah slew 0.6 V/µs milik [741](#/electronics/lessons/ss-741). ¦ Since $\frac{g_m}I\le\frac1{nV_t}$, always $SR\ge2nV_t\omega_u$: 21 V/µs at 50 MHz and $n = 1.3$. A BJT ($n = 1$) is worse: hence the 0.6 V/µs of the [741](#/electronics/lessons/ss-741).
. **Batas berlakunya:** rangkaian kelas AB menaikkan arus ekornya sendiri saat masukannya besar, dan lolos dari ikatan ini. ¦ **Where it stops:** class AB circuits raise their own tail current when the input is large, and escape this bond.
}
{! (Offset sistematik) Tahap kedua, transistor 6 dengan beban sumber arus 7, tepat seimbang di masukan nol kalau $\frac{(W/L)_6}{(W/L)_4} = 2\,\frac{(W/L)_7}{(W/L)_5}$, dengan 4 cermin dan 5 ekor. ¦ (Systematic offset) The second stage, transistor 6 with current-source load 7, balances exactly at zero input if $\frac{(W/L)_6}{(W/L)_4} = 2\,\frac{(W/L)_7}{(W/L)_5}$, with 4 the mirror and 5 the tail.
. **Asumsi:** pasangan dan cerminnya simetris sempurna, $L$ sama di tiap pasang yang dibandingkan. ¦ **Assumption:** a perfectly symmetric pair and mirror, equal $L$ within each pair compared.
. Di masukan nol, simetri membuat drain 4 bertegangan sama dengan drain 3, yang tersambung ke gerbangnya sendiri. Jadi $V_{GS6} = V_{GS4}$ dan $I_6 = \frac{(W/L)_6}{(W/L)_4}\cdot\frac{I_5}2$. Bebannya memberi $I_7 = \frac{(W/L)_7}{(W/L)_5}I_5$. Samakan. $\blacksquare$ ¦ At zero input symmetry puts the drain of 4 at the voltage of the drain of 3, which is tied to its own gate. So $V_{GS6} = V_{GS4}$ and $I_6 = \frac{(W/L)_6}{(W/L)_4}\cdot\frac{I_5}2$. The load gives $I_7 = \frac{(W/L)_7}{(W/L)_5}I_5$. Equate them. $\blacksquare$
. **Batas berlakunya:** ini hanya menghapus offset yang **sama di semua chip**. Yang acak datang dari [ketidakcocokan](#/electronics/lessons/ms-cocok). ¦ **Where it stops:** this removes only the offset that is **the same on every chip**. The random part comes from [mismatch](#/electronics/lessons/ms-cocok).
}
{= Rancang: $C_L = 5$ pF, $f_u = 50$ MHz, $SR = 40$ V/µs, $PM = 60°$, penguatan $\ge70$ dB. $\lambda_n = \lambda_p = 0.1$ /V. ¦ Design: $C_L = 5$ pF, $f_u = 50$ MHz, $SR = 40$ V/µs, $PM = 60°$, gain $\ge70$ dB. $\lambda_n = \lambda_p = 0.1$ /V.
. Pilih $C_c = 1.5$ pF. $g_{m1} = 0.471$ mS, ekor $40\cdot1.5 = 60$ µA, jadi $\left(\frac{g_m}I\right)_1 = \frac{0.471}{0.030} = 15.7$ /V: ada di tabel. ¦ Choose $C_c = 1.5$ pF. $g_{m1} = 0.471$ mS, a tail of $40\cdot1.5 = 60$ µA, so $\left(\frac{g_m}I\right)_1 = \frac{0.471}{0.030} = 15.7$ /V: it is in the table.
. $g_{m2} = 1.73\cdot2\pi\cdot5\cdot10^7\cdot5\ \text{pF} = 2.72$ mS. Dengan $\frac{g_m}I = 10$: 272 µA, dan $R_z = 368$ Ω. Slew keluarannya $\frac{272}{6.5} = 42$ V/µs ✓. ¦ $g_{m2} = 1.73\cdot2\pi\cdot5\cdot10^7\cdot5\ \text{pF} = 2.72$ mS. At $\frac{g_m}I = 10$: 272 µA, and $R_z = 368$ Ω. The output slews at $\frac{272}{6.5} = 42$ V/µs ✓.
. Penguatannya $\frac{15.7}{0.2}\cdot\frac{10}{0.2} = 3930$, 71.9 dB ✓. Total 332 µA, 82% di tahap kedua. ¦ The gain is $\frac{15.7}{0.2}\cdot\frac{10}{0.2} = 3930$, 71.9 dB ✓. In all 332 µA, 82% of it in the second stage.
}
# Langkah besar ¦ A large step
{= Op-amp itu sebagai pengikut menerima langkah 1 V. Kapan galatnya 0.1%? ¦ That op-amp, as a follower, gets a 1 V step. When is its error 0.1%?
. Selama galatnya di atas $\frac{SR}{\omega_u} = 0.127$ V, pasangannya jenuh dan keluarannya lurus: $\frac{0.873}{40} = 21.8$ ns. Sisanya eksponensial: $\frac{1}{\omega_u}\ln\frac{0.127}{0.001} = 15.4$ ns. ¦ While the error exceeds $\frac{SR}{\omega_u} = 0.127$ V the pair is saturated and the output is a straight line: $\frac{0.873}{40} = 21.8$ ns. The rest is exponential: $\frac{1}{\omega_u}\ln\frac{0.127}{0.001} = 15.4$ ns.
. Total 37 ns, dibanding 22 ns kalau ia linear. Menggandakan $f_u$ tanpa menaikkan $SR$ hanya memperbaiki bagian yang kecil. ¦ 37 ns in all, against 22 ns if it were linear. Doubling $f_u$ without raising $SR$ improves only the smaller part.
}
& ms-mapan Galat pengikut setelah langkah 1 V, di skala log. Geser slew-nya: garis lurusnya melengkung di skala ini sampai loop-nya mengambil alih. ¦ The error of a follower after a 1 V step, on a log scale. Move the slew rate: the straight ramp bends on this scale until the loop takes over.
# Tantangan ¦ Challenges
{ Buktikan waktu mapan untuk langkah $V>\frac{SR}{\omega_u}$ sampai galat $\varepsilon$ adalah $\frac V{SR}+\frac1{\omega_u}\left(\ln\frac{SR}{\omega_u\varepsilon}-1\right)$, kalau kemiringannya kontinu saat pindah. ¦ Prove that settling after a step $V>\frac{SR}{\omega_u}$ to an error $\varepsilon$ takes $\frac V{SR}+\frac1{\omega_u}\left(\ln\frac{SR}{\omega_u\varepsilon}-1\right)$ if the slope is continuous at the change-over.
. Bagian linear: $\dot e = -\omega_ue$. Kemiringannya sama dengan $SR$ tepat saat $e = \frac{SR}{\omega_u}$. Slew menempuh $V-\frac{SR}{\omega_u}$, butuh $\frac V{SR}-\frac1{\omega_u}$. Lalu $e = \frac{SR}{\omega_u}e^{-\omega_ut}$ mencapai $\varepsilon$ setelah $\frac1{\omega_u}\ln\frac{SR}{\omega_u\varepsilon}$. $\blacksquare$ ¦ The linear part: $\dot e = -\omega_ue$. Its slope equals $SR$ exactly when $e = \frac{SR}{\omega_u}$. Slewing covers $V-\frac{SR}{\omega_u}$ in $\frac V{SR}-\frac1{\omega_u}$. Then $e = \frac{SR}{\omega_u}e^{-\omega_ut}$ reaches $\varepsilon$ after $\frac1{\omega_u}\ln\frac{SR}{\omega_u\varepsilon}$. $\blacksquare$
}
{ ($C_c$ terbaik) Dengan kapasitansi $C_1$ di masukan tahap kedua, $p_2 = \frac{g_{m2}}{C_L+C_1+C_1C_L/C_c}$. Cari $C_c$ yang meminimalkan arus total untuk $p_2 = k\omega_u$. Hitung untuk $k = 1.73$, $\left(\frac{g_m}I\right)_{1,2} = 15, 10$, $C_1 = 0.3$ pF, $C_L = 5$ pF. ¦ (The best $C_c$) With a capacitance $C_1$ at the input of the second stage, $p_2 = \frac{g_{m2}}{C_L+C_1+C_1C_L/C_c}$. Find the $C_c$ with the least total current for $p_2 = k\omega_u$. Work it out for $k = 1.73$, $\left(\frac{g_m}I\right)_{1,2} = 15, 10$, $C_1 = 0.3$ pF, $C_L = 5$ pF.
. $\frac{I}{\omega_u} = \frac{2C_c}{g_1}+\frac k{g_2}\left(C_L+C_1+\frac{C_1C_L}{C_c}\right)$, dengan $g_i = \left(\frac{g_m}I\right)_i$. Turunannya nol di $C_c = \sqrt{\frac{k\,g_1}{2g_2}C_1C_L} = 1.40$ pF. $\blacksquare$ ¦ $\frac{I}{\omega_u} = \frac{2C_c}{g_1}+\frac k{g_2}\left(C_L+C_1+\frac{C_1C_L}{C_c}\right)$ with $g_i = \left(\frac{g_m}I\right)_i$. The derivative vanishes at $C_c = \sqrt{\frac{k\,g_1}{2g_2}C_1C_L} = 1.40$ pF. $\blacksquare$
. Di sekitar minimum kurvanya datar, jadi derau boleh ikut memilih. ¦ The curve is flat around the minimum, so noise may have a say.
}
{ (Beban berlipat dua) Rancangan tadi, $p_2 = 1.73\,\omega_u$, tiba-tiba menggerakkan $2C_L$. Berapa margin fasenya kalau penyilangannya dihitung dengan benar? ¦ (The load doubles) The design above, $p_2 = 1.73\,\omega_u$, suddenly drives $2C_L$. What is its phase margin with the crossing worked out properly?
. $p_2 = 0.866\,\omega_u$. $|L| = 1$: $x\sqrt{1+(x/0.866)^2} = 1$ dengan $x = \frac\omega{\omega_u}$ memberi $x = 0.754$. $PM = 90°-\arctan\frac{0.754}{0.866} = 49°$. ¦ $p_2 = 0.866\,\omega_u$. $|L| = 1$: $x\sqrt{1+(x/0.866)^2} = 1$ with $x = \frac\omega{\omega_u}$ gives $x = 0.754$. $PM = 90°-\arctan\frac{0.754}{0.866} = 49°$.
. Taksiran kasar di $\omega_u$ bilang 41°. Pole kedua memotong penguatan juga, dan itu menolong. Rancangan awalnya pun sebenarnya 62.8°, bukan 60°. ¦ The rough estimate at $\omega_u$ says 41°. The second pole also cuts the gain, and that helps. The original design, too, really has 62.8°, not 60°.
}
? $C_c$ digandakan, arus tetap. Lebar pita dan slew? ¦ $C_c$ is doubled at the same currents. Bandwidth and slew rate?
+ Keduanya separuh ¦ Both halve
- Lebar pita separuh, slew tetap ¦ Bandwidth halves, slew stays
- Slew separuh, lebar pita tetap ¦ Slew halves, bandwidth stays
- Keduanya tetap ¦ Both stay
^ $\frac{g_{m1}}{C_c}$ dan $\frac{2I_1}{C_c}$. ¦ $\frac{g_{m1}}{C_c}$ and $\frac{2I_1}{C_c}$.
? $f_u = 20$ MHz, $\left(\frac{g_m}I\right)_1 = 10$. $SR$?
+ 25 V/µs
- 12.6 V/µs
- 4 V/µs
- 50 V/µs
^ $\frac{2\cdot2\pi\cdot2\cdot10^7}{10}$.
? Bagian mana yang biasanya memakan arus terbanyak? ¦ Which part usually takes the most current?
+ Tahap kedua ¦ The second stage
- Pasangan masukan ¦ The input pair
- Cermin arus ¦ The current mirror
- Rangkaian bias ¦ The bias circuit
^ Ia harus mendorong $p_2$ melewati $\omega_u$ dengan $C_L$ di pundaknya. ¦ It must push $p_2$ past $\omega_u$ with $C_L$ on its shoulders.
? Offset sistematik hilang dengan... ¦ Systematic offset goes away with...
+ Perbandingan ukuran yang tepat ¦ The right ratio of sizes
- Transistor yang lebih besar ¦ Larger transistors
- $C_c$ yang lebih besar ¦ A larger $C_c$
- Arus yang lebih besar ¦ More current
^ Luas hanya mengurangi yang acak. ¦ Area reduces only the random part.
? $SR = 40$ V/µs, $\omega_u = 2\cdot10^8$ rad/s. Langkah terbesar yang masih linear? ¦ $SR = 40$ V/µs, $\omega_u = 2\cdot10^8$ rad/s. The largest step that is still linear?
+ 0.2 V
- 0.1 V
- 0.4 V
- 2 V
^ $\frac{SR}{\omega_u}$.
? Penguatan dua tahap naik kalau arusnya diperkecil karena... ¦ The two-stage gain rises when the current is reduced because...
+ $\frac{g_m}I$ naik dan $r_o\propto\frac1I$ ¦ $\frac{g_m}I$ rises and $r_o\propto\frac1I$
- $g_m$ naik ¦ $g_m$ rises
- $C_c$ mengecil ¦ $C_c$ shrinks
- $V_T$ turun ¦ $V_T$ falls
^ $g_mr_o = \frac{g_m}I\cdot\frac1\lambda$.
`),

lesson('ms-teleskop', 'ms-rancang', 'Teleskopik, terlipat, dan penguat pembantu ¦ Telescopic, folded and gain-boosted', 'Menumpuk transistor memberi penguatan dan mengambil ayunan. Di catu 1 volt, tiap 150 mV diperebutkan. ¦ Stacking transistors gives gain and takes swing. On a 1 volt supply every 150 mV is fought over.', String.raw`
. Op-amp satu tahap punya satu pole dominan di bebannya sendiri, jadi beban besar malah membuatnya **lebih** stabil. Penguatannya datang dari [kaskode](#/electronics/lessons/ss-kaskode), dan harganya dibayar dalam volt. ¦ A single-stage op-amp has its dominant pole at its own load, so a large load makes it **more** stable. Its gain comes from [cascodes](#/electronics/lessons/ss-kaskode), and the price is paid in volts.
# Siapa memakan berapa volt ¦ Who eats how many volts
{! Kalau tiap transistor butuh paling sedikit $V_{ov}$ di antara drain dan source-nya, ayunan keluaran satu sisi adalah $V-5V_{ov}$ untuk teleskopik diferensial, $V-4V_{ov}$ untuk kaskode terlipat, dan $V-2V_{ov}$ untuk tahap kedua sumber bersama. ¦ If each transistor needs at least $V_{ov}$ between drain and source, the swing of one output is $V-5V_{ov}$ for a differential telescopic amplifier, $V-4V_{ov}$ for a folded cascode, and $V-2V_{ov}$ for a common-source second stage.
. **Asumsi:** semua $V_{ov}$ sama, dan tegangan bias kaskodenya ditaruh tepat di tepi. ¦ **Assumption:** all $V_{ov}$ equal, and the cascode bias voltages placed exactly at the edge.
. Hitung transistor dari keluaran ke kedua rel. Teleskopik: ke bawah kaskode, masukan, ekor. Ke atas kaskode dan sumber arus. Lima. Terlipat: masukannya pindah ke cabang lain, tinggal dua di bawah dan dua di atas. Sumber bersama: satu dan satu. Keluaran boleh ada di mana pun di antaranya. $\blacksquare$ ¦ Count transistors from the output to both rails. Telescopic: down through cascode, input, tail. Up through cascode and current source. Five. Folded: the inputs move to another branch, leaving two below and two above. Common source: one and one. The output may be anywhere in between. $\blacksquare$
. **Batas berlakunya:** tepat di tepi jenuh $r_o$ sudah jatuh, jadi rancangan nyata menambah 50 mV sampai 100 mV per transistor. ¦ **Where it stops:** right at the edge of saturation $r_o$ has already collapsed, so real designs add 50 mV to 100 mV per transistor.
}
{= $V = 1.2$ V, $V_{ov} = 0.15$ V, dan rangkaiannya dibatasi derau $\frac{kT}C$. Topologi mana yang paling hemat untuk SNR yang sama? ¦ $V = 1.2$ V, $V_{ov} = 0.15$ V, and the circuit is limited by $\frac{kT}C$ noise. Which topology is the most frugal for the same SNR?
. SNR $\propto CS^2$ dengan $S$ ayunannya, jadi $C\propto\frac1{S^2}$, dan arusnya $\propto C$. Terlipat butuh cabang kedua: arus dua kali. ¦ SNR $\propto CS^2$ with $S$ the swing, so $C\propto\frac1{S^2}$, and the current is $\propto C$. The folded one needs a second branch: twice the current.
| | $S$ (V) | $\frac1{S^2}$ kali cabang ¦ $\frac1{S^2}$ times branches
| Teleskopik ¦ Telescopic | 0.45 | 4.94
| Terlipat ¦ Folded | 0.60 | 5.56
. Hampir seri. Di 1.0 V teleskopik jadi 16 dan terlipat 12.5: catu yang turun memihak yang terlipat. ¦ Almost a tie. At 1.0 V telescopic gives 16 and folded 12.5: a falling supply favours the folded one.
}
& ms-ayunan Daya relatif untuk SNR yang sama terhadap catu daya. Geser $V_{ov}$. ¦ Relative power for the same SNR against the supply. Move $V_{ov}$.
# Penguat pembantu ¦ The helper amplifier
. Menumpuk kaskode ketiga memakan volt lagi. Lebih baik mengatur gerbang kaskode dengan penguat kecil yang menahan simpul di bawahnya tetap diam. ¦ A third cascode would eat more volts. Better to drive the cascode's gate with a small amplifier that holds the node below it still.
{! Dengan penguat pembantu berpenguatan $A$, hambatan keluaran kaskode menjadi $R = r_{o1}+r_{o2}+(A+1)g_{m2}r_{o1}r_{o2}$, kira-kira $A+1$ kali lipat, tanpa memakan ayunan. ¦ With a helper of gain $A$, the output resistance of a cascode becomes $R = r_{o1}+r_{o2}+(A+1)g_{m2}r_{o1}r_{o2}$, about $A+1$ times larger, at no cost in swing.
. **Asumsi:** sinyal kecil, efek badan diabaikan, dan pembantunya jauh lebih cepat dari loop utama. ¦ **Assumption:** small signals, no body effect, and a helper much faster than the main loop.
. Paksa arus uji $i$ ke keluaran. Simpul tengah $v_x = ir_{o1}$. Pembantunya menaruh gerbang di $-Av_x$, jadi $v_{gs2} = -(A+1)v_x$. Arus lewat $r_{o2}$ adalah $i+g_{m2}(A+1)v_x$: ¦ Force a test current $i$ into the output. The middle node is at $v_x = ir_{o1}$. The helper puts the gate at $-Av_x$, so $v_{gs2} = -(A+1)v_x$. The current through $r_{o2}$ is $i+g_{m2}(A+1)v_x$:
= v_o = ir_{o1}+r_{o2}\left[i+(A+1)g_{m2}r_{o1}i\right] \qquad\blacksquare
. **Batas berlakunya:** pembantunya punya frekuensi penguatan satu sendiri. Kalau itu jatuh di dalam pita loop, muncul pasangan pole dan zero dengan [ekor lambat](#/electronics/lessons/ss-kompensasi). Taruh di antara $\beta\omega_u$ dan pole kedua. ¦ **Where it stops:** the helper has a unity-gain frequency of its own. If that falls inside the loop's band, a pole-zero pair with a [slow tail](#/electronics/lessons/ss-kompensasi) appears. Put it between $\beta\omega_u$ and the second pole.
}
{= $\frac{g_m}I = 15$ dan $\lambda = 0.2$ /V di semua transistor. Penguatan teleskopik biasa, dan dengan pembantu $A = 50$ di kedua sisi? ¦ $\frac{g_m}I = 15$ and $\lambda = 0.2$ /V in all transistors. The gain of a plain telescopic amplifier, and with $A = 50$ helpers on both sides?
. $g_mr_o = 75$. Dua kaskode paralel (atas dan bawah): $\frac{75^2}2 = 2810$, 69 dB. Dengan pembantu kira-kira 51 kali lagi: 103 dB, dengan ayunan yang sama. ¦ $g_mr_o = 75$. Two cascodes in parallel (above and below): $\frac{75^2}2 = 2810$, 69 dB. With helpers about 51 times more: 103 dB, at the same swing.
}
# Tantangan ¦ Challenges
{ Buktikan terlipat lebih hemat dari teleskopik tepat saat $V<\frac{5\sqrt2-4}{\sqrt2-1}V_{ov}$. ¦ Prove that the folded amplifier beats the telescopic one exactly when $V<\frac{5\sqrt2-4}{\sqrt2-1}V_{ov}$.
. $\frac2{(V-4v)^2}<\frac1{(V-5v)^2}$, artinya $V-4v>\sqrt2(V-5v)$, jadi $(\sqrt2-1)V<(5\sqrt2-4)v$. $\blacksquare$ Untuk $v = 0.15$ V: 1.11 V, tepat di sekitar catu teknologi 130 nm ke bawah. ¦ $\frac2{(V-4v)^2}<\frac1{(V-5v)^2}$ means $V-4v>\sqrt2(V-5v)$, so $(\sqrt2-1)V<(5\sqrt2-4)v$. $\blacksquare$ For $v = 0.15$ V: 1.11 V, right around the supplies of 130 nm technology and below.
}
{ (Teleskopik sebagai pengikut) Keluaran teleskopik disambung ke masukannya sendiri. Kaskodenya bergerbang tetap $V_b$. Buktikan keluarannya hanya boleh bergerak selebar $V_T-V_{ov}$. ¦ (A telescopic follower) The output of a telescopic amplifier is tied to its own input. Its cascode has a fixed gate $V_b$. Prove that the output may move only over a range of $V_T-V_{ov}$.
. Transistor masukan jenuh: drain-nya $V_b-V_{GS}\ge V_o-V_T$, jadi $V_o\le V_b-V_{GS}+V_T$. Kaskodenya jenuh: $V_o\ge V_b-V_T$. Selisihnya $2V_T-V_{GS} = V_T-V_{ov}$. $\blacksquare$ Untuk 0.4 dan 0.15 V: hanya 0.25 V. ¦ The input transistor is saturated: its drain $V_b-V_{GS}\ge V_o-V_T$, so $V_o\le V_b-V_{GS}+V_T$. The cascode is saturated: $V_o\ge V_b-V_T$. The difference is $2V_T-V_{GS} = V_T-V_{ov}$. $\blacksquare$ For 0.4 and 0.15 V: just 0.25 V.
}
{ (Kenapa arus lipat dua) Di kaskode terlipat, sumber arus $I_P$ di tiap titik lipat memberi makan transistor masukan dan kaskodenya. Saat slew, seluruh ekor $I_{SS}$ pindah ke satu sisi. Tunjukkan kaskode di sisi itu mati kalau $I_P<I_{SS}$, dan hitung arus total terkecil yang aman. ¦ (Why twice the current) In a folded cascode a current source $I_P$ at each folding point feeds the input transistor and the cascode. While slewing the whole tail $I_{SS}$ goes to one side. Show that the cascode there shuts off if $I_P<I_{SS}$, and find the least safe total current.
. Kaskodenya mendapat $I_P-I_{SS}$. Kalau negatif ia mati, simpul lipatnya jatuh sampai sesuatu masuk triode, dan pulihnya butuh waktu lama. Jadi $I_P\ge I_{SS}$ di kedua sisi: total $2I_{SS}$, dua kali teleskopik. $\blacksquare$ ¦ The cascode gets $I_P-I_{SS}$. If that is negative it shuts off, the folding node falls until something enters triode, and recovery is slow. So $I_P\ge I_{SS}$ on both sides: $2I_{SS}$ in all, twice the telescopic one. $\blacksquare$
}
? Op-amp satu tahap diberi beban dua kali lebih besar. Margin fasenya? ¦ A single-stage op-amp gets twice the load. Its phase margin?
+ Naik ¦ Rises
- Turun ¦ Falls
- Tetap ¦ Unchanged
- Jadi nol ¦ Becomes zero
^ $\omega_u$ turun, pole lainnya diam. ¦ $\omega_u$ falls, the other poles stay.
? $V = 1$ V, $V_{ov} = 0.1$ V. Ayunan satu sisi teleskopik diferensial? ¦ $V = 1$ V, $V_{ov} = 0.1$ V. The one-sided swing of a differential telescopic amplifier?
+ 0.5 V
- 0.6 V
- 0.8 V
- 0.4 V
^ $V-5V_{ov}$.
? Apa keuntungan terlipat dibanding teleskopik? ¦ What does folding gain over telescopic?
+ Ayunan dan rentang masukan ¦ Swing and input range
- Arus yang lebih kecil ¦ Less current
- Derau yang lebih kecil ¦ Less noise
- Kecepatan yang lebih tinggi ¦ More speed
^ Ketiga yang lain justru lebih buruk. ¦ The other three get worse.
? Penguat pembantu menaikkan penguatan tanpa... ¦ A helper amplifier raises the gain without...
+ Memakan ayunan ¦ Eating swing
- Memakan daya ¦ Taking power
- Menambah pole ¦ Adding poles
- Menambah transistor ¦ Adding transistors
^ Ia duduk di samping tumpukan, bukan di dalamnya. ¦ It sits beside the stack, not in it.
? Ayunan digandakan pada SNR yang dibatasi $\frac{kT}C$. Kapasitornya boleh jadi... ¦ The swing doubles in a circuit whose SNR is limited by $\frac{kT}C$. The capacitor may become...
+ Seperempat ¦ A quarter
- Separuh ¦ Half
- Tetap ¦ The same
- Dua kali ¦ Double
^ $C\propto\frac1{S^2}$.
? $g_mr_o = 40$ di semua transistor. Penguatan teleskopik kira-kira... ¦ $g_mr_o = 40$ in all transistors. A telescopic gain of about...
+ 800
- 1600
- 40
- 20
^ $\frac{40^2}2$.
`),

lesson('ms-diferensial', 'ms-rancang', 'Diferensial penuh dan CMFB ¦ Fully differential circuits and CMFB', 'Dua keluaran menghapus gangguan dan harmonik genap, lalu memberimu satu masalah baru: siapa yang menentukan rata-ratanya? ¦ Two outputs cancel interference and even harmonics, then hand you one new problem: who sets their average?', String.raw`
. Di samping op-amp kecilmu ada prosesor yang berteriak satu miliar kali per detik. Hampir semua rangkaian presisi di chip menjawabnya dengan cara yang sama: setiap sinyal dikirim sebagai **selisih** dua kawat. ¦ Next to your small op-amp sits a processor shouting a billion times a second. Nearly every precise circuit on a chip answers in the same way: each signal is sent as the **difference** of two wires.
# Yang genap hilang ¦ Even parts vanish
{! Untuk dua jalur identik $f$ yang diberi $+v$ dan $-v$, selisih keluarannya fungsi ganjil dari $v$. Semua harmonik genap dan semua gangguan yang sama di kedua sisi hilang. ¦ For two identical paths $f$ driven by $+v$ and $-v$, the difference of the outputs is an odd function of $v$. All even harmonics, and all interference common to both sides, vanish.
. **Asumsi:** kedua jalur identik, dan gangguan $w$ masuk sama besar di keduanya. ¦ **Assumption:** identical paths, and interference $w$ enters both equally.
. $y(v) = f(v,w)-f(-v,w)$ memenuhi $y(-v) = -y(v)$, jadi deret Taylor-nya hanya berisi pangkat ganjil. Untuk $v = \cos\omega t$ pangkat ganjil hanya memberi harmonik ganjil, dan $y(0) = 0$ untuk setiap $w$. $\blacksquare$ ¦ $y(v) = f(v,w)-f(-v,w)$ satisfies $y(-v) = -y(v)$, so its Taylor series holds odd powers only. For $v = \cos\omega t$ odd powers give odd harmonics only, and $y(0) = 0$ for every $w$. $\blacksquare$
. **Batas berlakunya:** gangguannya hilang kalau sinyalnya nol. Saat $v\ne0$ ia masih bisa **memodulasi** penguatan. Dan jalur yang meleset 1% menyisakan sebagian. ¦ **Where it stops:** interference vanishes when the signal is zero. With $v\ne0$ it can still **modulate** the gain. And paths 1% apart leave a remainder.
}
. Sinyalnya dua kali lebih besar (daya empat kali), deraunya dari dua sisi yang bebas (daya dua kali): SNR naik 3 dB. Tapi daya dan kapasitansinya juga dua kali. ¦ The signal is twice as large (four times the power), the noise comes from two independent sides (twice the power): SNR rises by 3 dB. But power and capacitance double as well.
# Rata-ratanya melayang ¦ The average floats
. Di tiap cabang ada sumber arus di atas dan sumber arus di bawah. Loop umpan balik luar hanya melihat **selisih**. Nggak ada yang menjaga rata-ratanya. ¦ Each branch has a current source above and one below. The outer feedback loop sees the **difference** only. Nobody looks after the average.
{! Kalau sumber atas dan bawah beda $\Delta I$ dan hambatan keluarannya $R_o$, mode bersamanya bergeser $\Delta I\,R_o$. Dengan umpan balik mode bersama bertranskonduktansi $G_c$, pergeserannya tinggal $\frac{\Delta I}{G_c+1/R_o}$. ¦ If the upper and lower sources differ by $\Delta I$ and the output resistance is $R_o$, the common mode moves by $\Delta I\,R_o$. With common-mode feedback of transconductance $G_c$ the shift is just $\frac{\Delta I}{G_c+1/R_o}$.
. **Asumsi:** semua transistor tetap jenuh, dan rangkaian perasanya nggak membebani keluaran. ¦ **Assumption:** all transistors stay saturated, and the sensing circuit does not load the output.
. Hukum arus di keluaran: $\Delta I = \frac{v_c}{R_o}+G_cv_c$, karena CMFB mengembalikan arus $G_cv_c$. $\blacksquare$ ¦ Current law at the output: $\Delta I = \frac{v_c}{R_o}+G_cv_c$, since the CMFB returns a current $G_cv_c$. $\blacksquare$
. **Batas berlakunya:** loop CMFB adalah loop sungguhan dengan margin fase sendiri, dan ia harus kira-kira secepat loop utama supaya gangguan nggak menggoyang ayunannya. ¦ **Where it stops:** the CMFB is a real loop with a phase margin of its own, and it must be about as fast as the main loop or disturbances will eat the swing.
}
{= Sumber 100 µA dengan selisih 1%, $R_o = 1$ MΩ. Tanpa CMFB dan dengan $G_c = 0.5$ mS? ¦ 100 µA sources 1% apart, $R_o = 1$ MΩ. Without CMFB, and with $G_c = 0.5$ mS?
. $1\ \text{µA}\cdot1\ \text{MΩ} = 1$ V: keluarannya menabrak rel. Dengan CMFB: $\frac{1\ \text{µA}}{0.501\ \text{mS}} = 2$ mV. **Tiap** op-amp diferensial penuh berpenguatan tinggi butuh CMFB. ¦ $1\ \text{µA}\cdot1\ \text{MΩ} = 1$ V: the output hits a rail. With CMFB: $\frac{1\ \text{µA}}{0.501\ \text{mS}} = 2$ mV. **Every** high-gain fully differential op-amp needs CMFB.
}
& ms-cmfb Pergeseran mode bersama terhadap selisih arus, dengan rel sebagai batas. Geser $G_c$. ¦ Common-mode shift against the current error, limited by the rails. Move $G_c$.
# Merasakan rata-rata ¦ Sensing the average
{= Dua resistor $R$ dari kedua keluaran bertemu di rata-ratanya. $R_o = 1$ MΩ dan $R = 100$ kΩ. Berapa dB penguatan diferensial yang hilang? ¦ Two resistors $R$ from both outputs meet at the average. $R_o = 1$ MΩ and $R = 100$ kΩ. How many dB of differential gain are lost?
. Untuk sinyal diferensial titik tengahnya ground semu, jadi tiap sisi dibebani $R$: $\frac{100}{100+1000} = \frac1{11}$, hilang 20.8 dB. Rangkaian kapasitor tersaklar merasakan rata-rata tanpa menarik arus searah, jadi itulah pilihan biasa di ADC. ¦ For a differential signal the midpoint is a virtual ground, so each side is loaded by $R$: $\frac{100}{100+1000} = \frac1{11}$, a loss of 20.8 dB. Switched capacitors sense the average without drawing direct current, which is why they are the usual choice in ADCs.
}
# Tantangan ¦ Challenges
{ (Benarkah gratis 3 dB?) Bandingkan rangkaian satu sisi berkapasitansi $C$ dan arus $I$ dengan yang diferensial berkapasitansi **total** $C$ dan arus **total** $I$, ayunan per sisi sama. SNR $\frac{kT}C$-nya? ¦ (Are the 3 dB free?) Compare a single-ended circuit of capacitance $C$ and current $I$ with a differential one of **total** capacitance $C$ and **total** current $I$, with the same swing per side. Their $\frac{kT}C$ SNR?
. Tiap sisi punya $\frac C2$: derau $\frac{2kT}C$, dua sisi $\frac{4kT}C$. Daya sinyal 4 kali. Hasilnya **seri**. $\blacksquare$ Yang kamu beli dengan diferensial bukan derau termal, tapi kekebalan terhadap gangguan dan harmonik genap. ¦ Each side has $\frac C2$: noise $\frac{2kT}C$, both sides $\frac{4kT}C$. The signal power is 4 times larger. It is a **tie**. $\blacksquare$ What differential circuits buy is not thermal noise but immunity to interference and even harmonics.
}
{ Kedua jalur meleset: penguatannya $1\pm\frac\delta2$. Tunjukkan harmonik kedua turun $\frac2\delta$ kali dibanding satu jalur. Berapa dB untuk 1%? ¦ The two paths differ: their gains are $1\pm\frac\delta2$. Show that the second harmonic is $\frac2\delta$ times lower than in one path. How many dB for 1%?
. $\left(1+\frac\delta2\right)(a_1v+a_2v^2)-\left(1-\frac\delta2\right)(-a_1v+a_2v^2) = 2a_1v+\delta a_2v^2$. Perbandingan genap ke ganjil $\frac{\delta}2\cdot\frac{a_2v}{a_1}$. $\blacksquare$ 1%: 200 kali, 46 dB. ¦ $\left(1+\frac\delta2\right)(a_1v+a_2v^2)-\left(1-\frac\delta2\right)(-a_1v+a_2v^2) = 2a_1v+\delta a_2v^2$. The ratio of even to odd is $\frac{\delta}2\cdot\frac{a_2v}{a_1}$. $\blacksquare$ 1%: 200 times, 46 dB.
}
{ (CMFB kapasitor tersaklar) Kapasitor tetap $C_1$ menyimpan selisih antara rata-rata dan tegangan gerbang. Tiap siklus $C_2$ yang diisi ke nilai idealnya disambungkan paralel. Berapa siklus sampai galat awalnya tinggal 0.1% kalau $C_1 = 4C_2$? ¦ (Switched-capacitor CMFB) A fixed capacitor $C_1$ stores the difference between the average and the gate voltage. Each cycle a $C_2$ charged to the ideal value is connected in parallel. How many cycles until 0.1% of the initial error is left if $C_1 = 4C_2$?
. Pembagian muatan: galat baru $= \frac{C_1}{C_1+C_2}$ kali galat lama $= 0.8$. $0.8^n<10^{-3}$: $n = \frac{\ln1000}{\ln1.25} = 30.96$, jadi 31 siklus. $C_2$ lebih besar lebih cepat, tapi membebani op-amp. $\blacksquare$ ¦ Charge sharing: the new error is $\frac{C_1}{C_1+C_2} = 0.8$ times the old one. $0.8^n<10^{-3}$: $n = \frac{\ln1000}{\ln1.25} = 30.96$, so 31 cycles. A larger $C_2$ is faster but loads the op-amp. $\blacksquare$
}
? Harmonik mana yang tersisa di rangkaian diferensial ideal? ¦ Which harmonics remain in an ideal differential circuit?
+ Hanya yang ganjil ¦ Odd ones only
- Hanya yang genap ¦ Even ones only
- Semua, lebih kecil ¦ All, but smaller
- Nggak ada ¦ None
^ Selisihnya fungsi ganjil. ¦ The difference is an odd function.
? Umpan balik luar nggak bisa menjaga mode bersama karena... ¦ The outer feedback cannot hold the common mode because...
+ Ia hanya merasakan selisih ¦ It senses only the difference
- Ia terlalu lambat ¦ It is too slow
- Penguatannya terlalu kecil ¦ Its gain is too small
- Ia dari resistor ¦ It is made of resistors
^ Karena itu butuh loop kedua. ¦ Hence a second loop.
? $\Delta I = 2$ µA, $G_c = 1$ mS, $R_o$ sangat besar. Pergeserannya? ¦ $\Delta I = 2$ µA, $G_c = 1$ mS, $R_o$ very large. The shift?
+ 2 mV
- 0.5 mV
- 20 mV
- 2 V
^ $\frac{\Delta I}{G_c}$.
? Dengan daya dan kapasitansi total sama, SNR termal diferensial dibanding satu sisi? ¦ At equal total power and capacitance, thermal SNR of differential against single-ended?
+ Sama ¦ The same
- 3 dB lebih baik ¦ 3 dB better
- 6 dB lebih baik ¦ 6 dB better
- 3 dB lebih buruk ¦ 3 dB worse
^ Sinyal 4 kali, derau 4 kali. ¦ Signal 4 times, noise 4 times.
? Kenapa CMFB resistif sering dihindari? ¦ Why is resistive CMFB often avoided?
+ Ia menurunkan penguatan ¦ It lowers the gain
- Ia menambah harmonik genap ¦ It adds even harmonics
- Ia butuh clock ¦ It needs a clock
- Ia membalik fase ¦ It inverts the phase
^ Hambatannya paralel dengan $R_o$. ¦ Its resistance is in parallel with $R_o$.
? Gangguan 50 mV masuk ke kedua kawat, dengan selisih 0.4%. Sisa di selisihnya? ¦ 50 mV of interference enters both wires, 0.4% apart. What remains in the difference?
+ 0.2 mV
- 50 mV
- 2 mV
- 0 mV
^ $50\cdot0.004$.
`),
];
