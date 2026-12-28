// Analogue and mixed-signal IC design 1–4: the gm/Id method, two-stage op-amps, telescopic and folded cascodes, fully differential circuits.
// Notation: ../notation.js. Example technology: n = 1.3, µC_ox = 300 µA/V² (NMOS), V_T = 0.4 V, V_t = 25.85 mV.
import { lesson } from '../notation.js';

export const MS_DESIGN = [
lesson('ms-gmid', 'ms-rancang', 'Metode gm/Id ¦ The gm/Id method', 'Bab ini menjelaskan cara merancang ukuran transistor dari satu tabel tanpa hukum kuadrat, dan membuktikan berapa arus terkecil untuk kecepatan yang diminta. ¦ This chapter explains how to size transistors from a single table without the square law, and proves the least current for a required speed.', String.raw`
. Merancang sebuah penguat berarti memilih arus, lebar, dan panjang setiap transistor. Di bab [model transistor](#/electronics/lessons/dv-model) kita memakai hukum kuadrat untuk itu. Pada transistor yang modern hukum itu meleset puluhan persen, terutama di dekat ambang. ¦ Designing an amplifier means choosing the current, width and length of each transistor. In the chapter on [transistor models](#/electronics/lessons/dv-model) we used the square law for this. For modern transistors that law is off by tens of percent, especially near threshold.
. Ada cara yang lebih baik daripada mencoba-coba $\frac WL$ di simulator. Kita menyimulasikan **satu** transistor, menyimpan hasilnya sebagai tabel, lalu merancang semua transistor dari tabel itu. ¦ There is a better way than trying values of $\frac WL$ in a simulator. We simulate **one** transistor, store the result as a table, and then design all transistors from that table.
: Efisiensi transkonduktansi $\frac{g_m}I$ ¦ Transconductance efficiency $\frac{g_m}I$ :: transkonduktansi yang didapat per arus yang dipakai, dalam satuan 1/V. ¦ the transconductance obtained per unit of current spent, in units of 1/V.
: Koefisien inversi $IC$ ¦ Inversion coefficient $IC$ :: ukuran seberapa kuat sebuah transistor menyala. Jauh di bawah 1 transistornya di inversi lemah (di bawah ambang), jauh di atas 1 di inversi kuat. ¦ a measure of how strongly a transistor is turned on. Far below 1 the transistor is in weak inversion (below threshold), far above 1 in strong inversion.
: $f_T$ :: frekuensi saat penguatan arus sebuah transistor turun menjadi satu, $\frac{g_m}{2\pi C}$ dengan $C$ kapasitansi gerbangnya. ¦ the frequency at which the current gain of a transistor falls to one, $\frac{g_m}{2\pi C}$ with $C$ its gate capacitance.
# Mengapa satu tabel cukup ¦ Why one table is enough
{! Pada panjang $L$ dan tegangan yang sama, $\frac{g_m}I$, penguatan intrinsik $\frac{g_m}{g_{ds}}$, dan $f_T$ tidak bergantung pada lebar $W$. Kalau tabelnya disusun menurut $\frac{g_m}I$, satu lebar karena itu mewakili semua lebar. ¦ At the same length $L$ and the same voltages, $\frac{g_m}I$, the intrinsic gain $\frac{g_m}{g_{ds}}$ and $f_T$ do not depend on the width $W$. If the table is arranged by $\frac{g_m}I$, one width therefore stands for all widths.
. **Asumsi:** transistor dengan lebar $mW$ bekerja seperti $m$ transistor dengan lebar $W$ yang paralel. $g_{ds}=\frac1{r_o}$ adalah konduktansi keluarannya. ¦ **Assumption:** a transistor of width $mW$ works like $m$ transistors of width $W$ in parallel. $g_{ds}=\frac1{r_o}$ is its output conductance.
. **Langkah 1: arusnya.** Elemen yang paralel punya tegangan yang sama dan arusnya dijumlahkan: $I\to mI$. ¦ **Step 1: the current.** Elements in parallel have the same voltage, and their currents add: $I\to mI$.
. **Langkah 2: turunannya.** Turunan terhadap tegangan ikut dikalikan: $g_m\to mg_m$, $g_{ds}\to mg_{ds}$, dan $C\to mC$. Setiap perbandingan dari dua besaran itu tetap. $\blacksquare$ ¦ **Step 2: the derivatives.** Derivatives with respect to voltage are multiplied as well: $g_m\to mg_m$, $g_{ds}\to mg_{ds}$ and $C\to mC$. Every ratio of two of these stays the same. $\blacksquare$
. **Artinya.** $\frac{g_m}I$ turun terus kalau transistornya dinyalakan makin kuat. Satu nilai $\frac{g_m}I$ karena itu berpasangan dengan satu nilai $V_{GS}$, dan boleh dipakai sebagai sumbu tabel. ¦ **What it means.** $\frac{g_m}I$ falls steadily as the transistor is turned on more strongly. One value of $\frac{g_m}I$ therefore belongs to one value of $V_{GS}$, and it may serve as the axis of the table.
. **Batas berlakunya:** di transistor yang sangat sempit pengaruh tepinya tidak lagi kecil. [FinFET](#/electronics/lessons/fb-finfet) juga hanya bisa dibuat dengan banyaknya sirip yang bulat. ¦ **Where it stops:** in very narrow transistors the effect of the edges is no longer small. [FinFETs](#/electronics/lessons/fb-finfet) can also only be made with a whole number of fins.
}
. Tabel berikut dihitung dari [rumus EKV](#/electronics/lessons/ss-model) untuk $L = 0.2$ µm dan kapasitansi gerbang 1 fF per µm lebar. Kolom $\frac I{W/L}$ adalah arus transistor dengan $W=L$. Dalam pekerjaan yang sesungguhnya angka-angka ini datang dari simulator. ¦ The following table is computed from the [EKV formula](#/electronics/lessons/ss-model) for $L = 0.2$ µm and a gate capacitance of 1 fF per µm of width. The column $\frac I{W/L}$ is the current of a transistor with $W=L$. In real work these numbers come from a simulator.
| $\frac{g_m}I$ (/V) | $IC$ | $\frac I{W/L}$ (µA) | $f_T$ (GHz) |
| 5 | 35.2 | 18.4 | 73 |
| 10 | 7.80 | 4.07 | 32 |
| 15 | 2.47 | 1.29 | 15 |
| 20 | 0.73 | 0.38 | 6.1 |
| 25 | 0.13 | 0.067 | 1.3 |
. Perancangannya lalu berjalan dalam tiga langkah. ¦ The design then runs in three steps.
* Tentukan $g_m$ dari kecepatan atau derau yang diminta. ¦ Find $g_m$ from the required speed or noise.
* Pilih $\frac{g_m}I$: besar untuk menghemat arus, kecil untuk kecepatan. Arusnya lalu $I = \frac{g_m}{g_m/I}$. ¦ Choose $\frac{g_m}I$: large to save current, small for speed. The current is then $I = \frac{g_m}{g_m/I}$.
* Baca $\frac I{W/L}$ di tabel. Bagi arusnya dengan nilai itu untuk mendapat $\frac WL$. ¦ Read $\frac I{W/L}$ in the table. Divide the current by it to get $\frac WL$.
{= Sebuah penguat memerlukan [frekuensi penguatan satu](#/electronics/lessons/ss-kompensasi) $f_u = 100$ MHz dengan beban 2 pF. Kita memilih $\frac{g_m}I = 15$ /V dan $L = 0.2$ µm. Berapa arus dan lebarnya, dan berapa kapasitansi yang ditambahkan transistor itu sendiri? ¦ An amplifier needs a [unity-gain frequency](#/electronics/lessons/ss-kompensasi) of $f_u = 100$ MHz with a load of 2 pF. We choose $\frac{g_m}I = 15$ /V and $L = 0.2$ µm. What are its current and width, and how much capacitance does the transistor itself add?
. **Transkonduktansinya.** $g_m = 2\pi f_uC_L = 2\pi\cdot10^8\cdot2\cdot10^{-12} = 1.26$ mS. ¦ **The transconductance.** $g_m = 2\pi f_uC_L = 2\pi\cdot10^8\cdot2\cdot10^{-12} = 1.26$ mS.
. **Arus dan lebarnya.** $I = \frac{1.26\ \text{mS}}{15} = 83.8$ µA. Dari tabel $\frac WL = \frac{83.8}{1.29} = 65$, sehingga $W = 13$ µm. ¦ **Current and width.** $I = \frac{1.26\ \text{mS}}{15} = 83.8$ µA. From the table $\frac WL = \frac{83.8}{1.29} = 65$, so $W = 13$ µm.
. **Kapasitansinya sendiri.** Sekitar 13 fF, yaitu 0.65% dari 2 pF. Perhitungannya tidak perlu diulang. ¦ **Its own capacitance.** About 13 fF, which is 0.65% of 2 pF. There is no need to repeat the calculation.
}
# Arus yang terkecil ¦ The least current
. $\frac{g_m}I$ yang besar menghemat arus, tetapi memerlukan transistor yang lebar. Transistor yang lebar menambah kapasitansi, dan kapasitansi itu memerlukan $g_m$ yang lebih besar lagi. Karena itu ada titik terbaik di antaranya. ¦ A large $\frac{g_m}I$ saves current but needs a wide transistor. A wide transistor adds capacitance, and that capacitance calls for a still larger $g_m$. So there is a best point in between.
. Untuk menuliskannya kita memakai beberapa singkatan. $\omega_u=2\pi f_u$ adalah kecepatan yang diminta, dan $c$ kapasitansi transistornya per lebar. Tulis $u = \sqrt{IC}$ dan $h(u) = u(1-e^{-u})$. Frekuensi $\omega_1 = \frac{2\mu C_{ox}V_t}{cL}$ mencirikan teknologinya, dan $r = \frac{\omega_u}{\omega_1}$ adalah kecepatan yang diminta dibandingkan dengan teknologi itu. ¦ To write this down we use some abbreviations. $\omega_u=2\pi f_u$ is the required speed, and $c$ the capacitance of the transistor per width. Write $u = \sqrt{IC}$ and $h(u) = u(1-e^{-u})$. The frequency $\omega_1 = \frac{2\mu C_{ox}V_t}{cL}$ characterises the technology, and $r = \frac{\omega_u}{\omega_1}$ is the required speed compared with that technology.
{! Arus yang diperlukan untuk beban $C_L$ adalah $I = nV_t\,\omega_uC_L\cdot\frac{u}{1-e^{-u}}\cdot\frac1{1-r/h(u)}$. Nilainya tak hingga di $h(u) = r$ dan untuk $u\to\infty$, sehingga ada minimum di antaranya. ¦ The current needed for a load $C_L$ is $I = nV_t\,\omega_uC_L\cdot\frac{u}{1-e^{-u}}\cdot\frac1{1-r/h(u)}$. It is infinite at $h(u) = r$ and for $u\to\infty$, so there is a minimum in between.
. **Asumsi:** kapasitansi transistornya sendiri, $cW$, berada di simpul yang sama dengan $C_L$. Model EKV untuk kanal yang panjang berlaku. ¦ **Assumption:** the transistor's own capacitance, $cW$, sits at the same node as $C_L$. The EKV model for a long channel holds.
. **Langkah 1: kapasitansinya sendiri.** Dari EKV $g_m = 2\mu C_{ox}V_t\frac WL\,h(u)$, sehingga $cW = \frac{g_m}{\omega_1h}$. ¦ **Step 1: its own capacitance.** From EKV $g_m = 2\mu C_{ox}V_t\frac WL\,h(u)$, so $cW = \frac{g_m}{\omega_1h}$.
. **Langkah 2: syarat kecepatannya.** Masukkan ke $g_m = \omega_u(C_L+cW)$: ¦ **Step 2: the speed condition.** Put this into $g_m = \omega_u(C_L+cW)$:
= g_m\left(1-\frac{r}{h(u)}\right) = \omega_uC_L
. **Langkah 3: arusnya.** Bagi dengan $\frac{g_m}I = \frac{1-e^{-u}}{nV_tu}$. Hasilnya adalah rumus tadi. Fungsinya kontinu dan positif di antara dua ujung yang tak hingga, sehingga minimumnya ada. $\blacksquare$ ¦ **Step 3: the current.** Divide by $\frac{g_m}I = \frac{1-e^{-u}}{nV_tu}$. The result is the formula above. The function is continuous and positive between two infinite ends, so the minimum exists. $\blacksquare$
. **Artinya.** Faktor $nV_t\omega_uC_L$ adalah batas bawah yang tidak bisa dilewati transistor mana pun. ¦ **What it means.** The factor $nV_t\omega_uC_L$ is a floor that no transistor can get below.
. **Batas berlakunya:** kapasitansi kawat dan drain memperbesar $c$. Kecepatan jenuh menggeser titik terbaiknya ke $IC$ yang lebih kecil. ¦ **Where it stops:** the capacitance of wires and drains increases $c$. Velocity saturation shifts the best point to a smaller $IC$.
}
& ms-arus Arus terhadap $IC$, dibagi dengan batas bawah $nV_t\omega_uC_L$. Geser $r$, kecepatan yang diminta dibandingkan dengan teknologinya. ¦ Current against $IC$, divided by the floor $nV_t\omega_uC_L$. Slide $r$, the required speed compared with the technology.
{= Panjang $L = 0.2$ µm memberi $f_1 = \frac{\omega_1}{2\pi} = 12.3$ GHz. Di mana titik terbaik untuk $f_u = 1.23$ GHz, dan di mana untuk 12.3 GHz? ¦ A length of $L = 0.2$ µm gives $f_1 = \frac{\omega_1}{2\pi} = 12.3$ GHz. Where is the best point for $f_u = 1.23$ GHz, and where for 12.3 GHz?
. **Yang pertama.** $r = 0.1$ memberi $IC = 0.79$. Arusnya 1.87 kali batas bawah, dan 19% dari bebannya adalah transistor itu sendiri. ¦ **The first.** $r = 0.1$ gives $IC = 0.79$. The current is 1.87 times the floor, and 19% of the load is the transistor itself.
. **Yang kedua.** $r = 1$ memberi $IC = 7.2$, dengan arus 4.8 kali batas bawah. ¦ **The second.** $r = 1$ gives $IC = 7.2$, with a current of 4.8 times the floor.
. **Artinya.** Rangkaian yang bekerja di dekat batas kecepatan teknologinya memakai jauh lebih banyak arus per hertz. ¦ **What it means.** A circuit that runs near the speed limit of its technology uses far more current per hertz.
}
# Ringkasan ¦ Summary
| Lambang ¦ Symbol | Arti ¦ Meaning | Hubungan ¦ Relation |
| $\frac{g_m}I$ | transkonduktansi per arus ¦ transconductance per current | paling besar $\frac1{nV_t}$ ¦ at most $\frac1{nV_t}$ |
| $IC$ | seberapa kuat transistornya menyala ¦ how strongly the transistor is on | $\frac{g_m}I=\frac{1-e^{-\sqrt{IC}}}{nV_t\sqrt{IC}}$ |
| $I$ | arus yang diperlukan ¦ the current needed | $\frac{g_m}{g_m/I}$ |
| $g_m$ | untuk kecepatan $\omega_u$ ¦ for a speed $\omega_u$ | $\omega_uC_L$ |
# Tantangan ¦ Challenges
{ **Rangkaian yang lambat.** Buktikan bahwa untuk $r\ll1$ titik terbaiknya $IC\approx(4r)^{2/3}$. Periksa di $r = 0.001$. ¦ **Slow circuits.** Prove that for $r\ll1$ the best point is $IC\approx(4r)^{2/3}$. Check it at $r = 0.001$.
. **Langkah 1: sederhanakan.** Untuk $u$ yang kecil $\frac u{1-e^{-u}}\approx1+\frac u2$ dan $h\approx u^2$. Jadi $I\propto1+\frac u2+\frac r{u^2}$. ¦ **Step 1: simplify.** For small $u$, $\frac u{1-e^{-u}}\approx1+\frac u2$ and $h\approx u^2$. So $I\propto1+\frac u2+\frac r{u^2}$.
. **Langkah 2: minimumnya.** $\frac12-\frac{2r}{u^3} = 0$ memberi $u^3 = 4r$, dan $IC=u^2$. $\blacksquare$ ¦ **Step 2: the minimum.** $\frac12-\frac{2r}{u^3} = 0$ gives $u^3 = 4r$, and $IC=u^2$. $\blacksquare$
. **Langkah 3: periksa.** $(0.004)^{2/3} = 0.0252$, sedangkan perhitungan lengkapnya memberi 0.0271. Rangkaian yang lambat sebaiknya bekerja jauh di bawah ambang. ¦ **Step 3: check.** $(0.004)^{2/3} = 0.0252$, while the full calculation gives 0.0271. Slow circuits should run far below threshold.
}
{ **Penguatan atau kecepatan.** Penguatan intrinsik sebuah transistor adalah $\frac{g_m}I\cdot V_EL$ dengan $V_E = 5$ V/µm. Kita memerlukan 40 dB dari satu transistor pada $\frac{g_m}I = 15$ /V. Berapa $L$-nya, dan berapa kali $f_1$ turun dibandingkan dengan $L = 0.2$ µm? ¦ **Gain or speed.** The intrinsic gain of a transistor is $\frac{g_m}I\cdot V_EL$ with $V_E = 5$ V/µm. We need 40 dB from one transistor at $\frac{g_m}I = 15$ /V. What is $L$, and by what factor does $f_1$ fall compared with $L = 0.2$ µm?
. **Langkah 1: panjangnya.** 40 dB berarti 100 kali, sehingga $L = \frac{100}{15\cdot5} = 1.33$ µm. ¦ **Step 1: the length.** 40 dB means 100 times, so $L = \frac{100}{15\cdot5} = 1.33$ µm.
. **Langkah 2: kecepatannya.** Kapasitansi per lebar $c = C_{ox}L$, sehingga $\omega_1\propto\frac1{L^2}$. $f_1$ turun $6.67^2 = 44$ kali. $\blacksquare$ ¦ **Step 2: the speed.** The capacitance per width is $c = C_{ox}L$, so $\omega_1\propto\frac1{L^2}$. $f_1$ falls $6.67^2 = 44$ times. $\blacksquare$
. **Artinya.** Penguatan yang didapat dari $L$ dibayar dengan kecepatan secara kuadrat. Karena itu dipakai [kaskode](#/electronics/lessons/ms-teleskop). ¦ **What it means.** Gain obtained from $L$ is paid for with speed, quadratically. This is why [cascodes](#/electronics/lessons/ms-teleskop) are used.
}
{ **Bias arus atau bias tegangan?** Pada sebuah chip $V_T$ meleset 30 mV dari nilai yang diharapkan. Transistornya dirancang dengan $\frac{g_m}I = 15$ /V. Kira-kira berapa perubahan $I$ dan $g_m$ kalau gerbangnya diberi tegangan tetap? Bagaimana kalau transistornya diberi arus tetap? ¦ **Bias by current or by voltage?** On one chip $V_T$ is 30 mV off its expected value. The transistor was designed with $\frac{g_m}I = 15$ /V. Roughly how much do $I$ and $g_m$ change if the gate is held at a fixed voltage? What if the transistor is given a fixed current?
. **Langkah 1: tegangan tetap.** $\frac{\Delta I}I\approx\frac{g_m}I\Delta V_T = 15\cdot0.03 = 45\%$. ¦ **Step 1: fixed voltage.** $\frac{\Delta I}I\approx\frac{g_m}I\Delta V_T = 15\cdot0.03 = 45\%$.
. **Langkah 2: arus tetap.** $V_{GS}$ ikut bergeser 30 mV, sedangkan $IC$ tetap. $g_m$ karena itu **tidak berubah**. $\blacksquare$ ¦ **Step 2: fixed current.** $V_{GS}$ shifts by 30 mV as well, while $IC$ stays the same. So $g_m$ **does not change**. $\blacksquare$
. **Artinya.** Inilah alasan chip analog membagikan **arus** ke seluruh chip, bukan tegangan gerbang. ¦ **What it means.** This is why analogue chips distribute **currents** across the chip rather than gate voltages.
}
? Sebuah transistor dibuat dua kali lebih lebar pada tegangan yang sama. Apa yang terjadi pada $\frac{g_m}I$? ¦ A transistor is made twice as wide at the same voltages. What happens to $\frac{g_m}I$?
+ Tetap ¦ It stays the same
- Menjadi dua kali ¦ It doubles
- Menjadi setengah ¦ It halves
- Naik $\sqrt2$ kali ¦ It rises by $\sqrt2$
^ $g_m$ dan $I$ keduanya menjadi dua kali. ¦ $g_m$ and $I$ both double.
? Kita memerlukan $g_m = 3$ mS pada $\frac{g_m}I = 20$ /V. Berapa arusnya? ¦ We need $g_m = 3$ mS at $\frac{g_m}I = 20$ /V. What is the current?
+ 150 µA
- 60 µA
- 300 µA
- 15 µA
^ $\frac{3\ \text{mS}}{20}$.
? Nilai $\frac{g_m}I$ mana yang masuk akal untuk rangkaian yang bekerja pada 10 GHz? ¦ Which value of $\frac{g_m}I$ makes sense for a circuit that works at 10 GHz?
+ 8 /V
- 25 /V
- 35 /V
- 45 /V
^ Pada 25 /V $f_T$ hanya 1.3 GHz, dan di atas 30 /V tidak ada transistor seperti itu. ¦ At 25 /V $f_T$ is only 1.3 GHz, and above 30 /V no such transistor exists.
? Apa yang menaikkan $f_T$ sebuah transistor? ¦ What raises the $f_T$ of a transistor?
+ $L$ yang lebih pendek ¦ A shorter $L$
- $W$ yang lebih lebar ¦ A wider $W$
- $\frac{g_m}I$ yang lebih besar ¦ A larger $\frac{g_m}I$
- Beban yang lebih kecil ¦ A smaller load
^ $f_T\propto\frac1{L^2}$, dan nilainya tidak bergantung pada beban. ¦ $f_T\propto\frac1{L^2}$, and it does not depend on the load.
? Mengapa arus terkecil tidak dicapai di $\frac{g_m}I$ yang terbesar? ¦ Why is the least current not reached at the largest $\frac{g_m}I$?
+ Karena kapasitansi transistornya sendiri menjadi beban ¦ Because the transistor's own capacitance becomes the load
- Karena deraunya naik ¦ Because its noise rises
- Karena ambangnya bergeser ¦ Because its threshold shifts
- Karena penguatannya hilang ¦ Because its gain disappears
^ Di inversi lemah lebar yang diperlukan menjadi sangat besar. ¦ In weak inversion the width needed becomes very large.
? Mengapa chip membagikan bias dalam bentuk arus? ¦ Why do chips distribute bias in the form of currents?
+ Karena $g_m$ lalu tidak bergantung pada sebaran $V_T$ ¦ Because $g_m$ then does not depend on the spread of $V_T$
- Karena arus tidak bocor ¦ Because currents do not leak
- Karena kawatnya lebih pendek ¦ Because the wires are shorter
- Karena catunya lebih kecil ¦ Because the supply is smaller
^ $\frac{g_m}I$ hanya bergantung pada $IC$. ¦ $\frac{g_m}I$ depends only on $IC$.
`),

lesson('ms-dua-tahap', 'ms-rancang', 'Op-amp dua tahap dari spesifikasi ¦ A two-stage op-amp from a specification', 'Bab ini menunjukkan bagaimana arus setiap cabang sebuah op-amp dihitung dari spesifikasinya, dan mengapa op-amp yang hemat arus lambat pada langkah yang besar. ¦ This chapter shows how the current of each branch of an op-amp is computed from its specification, and why op-amps that save current are slow on large steps.', String.raw`
. Op-amp CMOS yang paling umum punya dua tahap. Tahap pertama adalah sebuah [pasangan diferensial](#/electronics/lessons/dv-diferensial) dengan cermin arus sebagai beban. Tahap kedua adalah satu transistor sumber bersama. Kapasitor $C_c$ di antara masukan dan keluaran tahap kedua membuatnya stabil. ¦ The most common CMOS op-amp has two stages. The first is a [differential pair](#/electronics/lessons/dv-diferensial) with a current mirror as its load. The second is one common-source transistor. A capacitor $C_c$ between the input and the output of the second stage makes it stable.
. Di bab [kompensasi](#/electronics/lessons/ss-kompensasi) kita menganalisis rangkaian ini. Sekarang arahnya dibalik: spesifikasinya diketahui, dan kita mencari arus setiap cabangnya. ¦ In the chapter on [compensation](#/electronics/lessons/ss-kompensasi) we analysed this circuit. Now we go the other way: the specification is given, and we look for the current of every branch.
: Arus ekor $I_{ekor}$ ¦ Tail current $I_{tail}$ :: arus tetap yang memberi makan pasangan diferensialnya. Tanpa sinyal setiap transistor mendapat setengahnya, $I_1$. ¦ the constant current that feeds the differential pair. Without a signal each transistor gets half of it, $I_1$.
: Slew rate $SR$ :: kecepatan perubahan terbesar tegangan keluaran, dalam V/µs. ¦ the fastest rate of change of the output voltage, in V/µs.
. Tabel berikut mengumpulkan apa yang menentukan setiap spesifikasi. Indeks 1 berarti pasangan masukan, 2 tahap kedua. $R_z$ adalah hambatan seri dengan $C_c$, dan $\lambda$ menyatakan [modulasi panjang kanal](#/electronics/lessons/dv-model). ¦ The following table collects what sets each specification. Index 1 stands for the input pair, 2 for the second stage. $R_z$ is the resistance in series with $C_c$, and $\lambda$ describes [channel-length modulation](#/electronics/lessons/dv-model).
| Spesifikasi ¦ Specification | Yang menentukan ¦ What sets it |
| Lebar pita ¦ Bandwidth | $g_{m1} = \omega_uC_c$ |
| Margin fase ¦ Phase margin | $g_{m2}\approx1.73\,\omega_uC_L$ untuk 60°, dengan $R_z = \frac1{g_{m2}}$ ¦ $g_{m2}\approx1.73\,\omega_uC_L$ for 60°, with $R_z = \frac1{g_{m2}}$ |
| Slew rate | $I_{ekor} = SR\cdot C_c$, $I_2\ge SR\,(C_L+C_c)$ ¦ $I_{tail} = SR\cdot C_c$, $I_2\ge SR\,(C_L+C_c)$ |
| Penguatan ¦ Gain | $\left(\frac{g_m}I\right)_1\left(\frac{g_m}I\right)_2\frac1{(\lambda_n+\lambda_p)^2}$ |
| Derau ¦ Noise | $C_c$, lewat $\frac{kT}{C_c}$ ¦ $C_c$, through $\frac{kT}{C_c}$ |
# Hubungan slew rate dan lebar pita ¦ How slew rate and bandwidth are tied
{! Slew rate dan lebar pita saling terikat: $SR = \frac{2\omega_u}{(g_m/I)_1}$. Op-amp dengan pasangan masukan yang paling hemat arus karena itu punya slew rate yang paling kecil. ¦ Slew rate and bandwidth are tied together: $SR = \frac{2\omega_u}{(g_m/I)_1}$. The op-amp whose input pair uses current most efficiently therefore has the smallest slew rate.
. **Asumsi:** pada langkah yang besar seluruh arus ekor $2I_1$ mengisi $C_c$, dan tahap keduanya tidak kekurangan arus. ¦ **Assumption:** on a large step the whole tail current $2I_1$ charges $C_c$, and the second stage does not run short of current.
. **Langkah 1.** Tegangan $C_c$ berubah dengan kecepatan $\frac{2I_1}{C_c}$. Kalikan dan bagi dengan $g_{m1}$, lalu pakai $\omega_u=\frac{g_{m1}}{C_c}$: ¦ **Step 1.** The voltage of $C_c$ changes at a rate $\frac{2I_1}{C_c}$. Multiply and divide by $g_{m1}$, and use $\omega_u=\frac{g_{m1}}{C_c}$:
= SR = \frac{2I_1}{C_c} = \frac{2I_1}{g_{m1}}\cdot\frac{g_{m1}}{C_c} = \frac{2\,\omega_u}{(g_m/I)_1} \qquad\blacksquare
. **Artinya.** Karena $\frac{g_m}I\le\frac1{nV_t}$, slew rate-nya selalu sekurang-kurangnya $2nV_t\omega_u$, yaitu 21 V/µs untuk 50 MHz dan $n = 1.3$. Dengan BJT ($n = 1$) nilainya lebih kecil lagi. Itulah asal slew rate 0.6 V/µs dari [741](#/electronics/lessons/ss-741). ¦ **What it means.** Because $\frac{g_m}I\le\frac1{nV_t}$, the slew rate is always at least $2nV_t\omega_u$, which is 21 V/µs at 50 MHz and $n = 1.3$. With a BJT ($n = 1$) it is smaller still. That is where the 0.6 V/µs of the [741](#/electronics/lessons/ss-741) comes from.
. **Batas berlakunya:** rangkaian kelas AB menaikkan arus ekornya sendiri kalau masukannya besar, sehingga tidak terikat oleh hubungan ini. ¦ **Where it stops:** class AB circuits raise their own tail current when the input is large, so they are not bound by this relation.
}
# Offset sistematik ¦ Systematic offset
: Offset sistematik ¦ Systematic offset :: tegangan masukan yang diperlukan supaya keluarannya seimbang, dan yang sama besar di semua chip karena berasal dari rancangannya. ¦ the input voltage needed to balance the output, equal on all chips because it comes from the design.
{! Tahap kedua terdiri dari transistor 6 dengan sumber arus 7 sebagai beban. Ia seimbang tepat di masukan nol kalau $\frac{(W/L)_6}{(W/L)_4} = 2\,\frac{(W/L)_7}{(W/L)_5}$. Transistor 4 adalah keluaran cermin tahap pertama, dan 5 sumber arus ekornya. ¦ The second stage consists of transistor 6 with current source 7 as its load. It balances exactly at zero input if $\frac{(W/L)_6}{(W/L)_4} = 2\,\frac{(W/L)_7}{(W/L)_5}$. Transistor 4 is the output of the mirror in the first stage, and 5 the source of the tail current.
. **Asumsi:** pasangan dan cerminnya benar-benar simetris, dan transistor yang dibandingkan punya $L$ yang sama. ¦ **Assumption:** the pair and the mirror are perfectly symmetric, and transistors that are compared have the same $L$.
. **Langkah 1: gerbang transistor 6.** Di masukan nol kedua sisi tahap pertama sama. Drain transistor 4 karena itu bertegangan sama dengan drain transistor 3, yang tersambung ke gerbangnya sendiri. Jadi $V_{GS6} = V_{GS4}$. ¦ **Step 1: the gate of transistor 6.** At zero input both sides of the first stage are alike. The drain of transistor 4 therefore has the same voltage as the drain of transistor 3, which is tied to its own gate. So $V_{GS6} = V_{GS4}$.
. **Langkah 2: kedua arusnya.** $I_6 = \frac{(W/L)_6}{(W/L)_4}\cdot\frac{I_5}2$, dan sumber arusnya memberi $I_7 = \frac{(W/L)_7}{(W/L)_5}I_5$. Samakan keduanya. $\blacksquare$ ¦ **Step 2: the two currents.** $I_6 = \frac{(W/L)_6}{(W/L)_4}\cdot\frac{I_5}2$, and the current source gives $I_7 = \frac{(W/L)_7}{(W/L)_5}I_5$. Set them equal. $\blacksquare$
. **Artinya.** Offset ini hilang hanya dengan memilih perbandingan ukuran yang benar. ¦ **What it means.** This offset disappears simply by choosing the right ratio of sizes.
. **Batas berlakunya:** bagian offset yang acak dan berbeda di setiap chip tetap ada. Bagian itu berasal dari [ketidakcocokan](#/electronics/lessons/ms-cocok) transistor. ¦ **Where it stops:** the random part of the offset, which differs from chip to chip, remains. That part comes from the [mismatch](#/electronics/lessons/ms-cocok) of the transistors.
}
{= Rancang op-amp dengan $C_L = 5$ pF, $f_u = 50$ MHz, $SR = 40$ V/µs, margin fase 60°, dan penguatan sekurang-kurangnya 70 dB. Teknologinya punya $\lambda_n = \lambda_p = 0.1$ /V. ¦ Design an op-amp with $C_L = 5$ pF, $f_u = 50$ MHz, $SR = 40$ V/µs, a phase margin of 60° and a gain of at least 70 dB. The technology has $\lambda_n = \lambda_p = 0.1$ /V.
. **Tahap pertama.** Pilih $C_c = 1.5$ pF. Maka $g_{m1} = 0.471$ mS, dan arus ekornya $40\cdot1.5 = 60$ µA. Setiap sisi mendapat 30 µA, sehingga $\left(\frac{g_m}I\right)_1 = \frac{0.471}{0.030} = 15.7$ /V. Nilai itu ada di [tabel](#/electronics/lessons/ms-gmid). ¦ **The first stage.** Choose $C_c = 1.5$ pF. Then $g_{m1} = 0.471$ mS, and the tail current is $40\cdot1.5 = 60$ µA. Each side gets 30 µA, so $\left(\frac{g_m}I\right)_1 = \frac{0.471}{0.030} = 15.7$ /V. That value is in the [table](#/electronics/lessons/ms-gmid).
. **Tahap kedua.** $g_{m2} = 1.73\cdot2\pi\cdot5\cdot10^7\cdot5\ \text{pF} = 2.72$ mS. Dengan $\frac{g_m}I = 10$ /V arusnya 272 µA, dan $R_z = 368$ Ω. Slew rate keluarannya $\frac{272}{6.5} = 42$ V/µs, yang cukup. ¦ **The second stage.** $g_{m2} = 1.73\cdot2\pi\cdot5\cdot10^7\cdot5\ \text{pF} = 2.72$ mS. At $\frac{g_m}I = 10$ /V its current is 272 µA, and $R_z = 368$ Ω. The output slews at $\frac{272}{6.5} = 42$ V/µs, which is enough.
. **Penguatannya.** $\frac{15.7}{0.2}\cdot\frac{10}{0.2} = 3930$, atau 71.9 dB, yang juga cukup. ¦ **The gain.** $\frac{15.7}{0.2}\cdot\frac{10}{0.2} = 3930$, or 71.9 dB, which is enough as well.
. **Artinya.** Totalnya 332 µA, dan 82% dari itu dipakai tahap kedua. ¦ **What it means.** The total is 332 µA, and 82% of it goes to the second stage.
}
# Langkah yang besar ¦ A large step
: Waktu mapan ¦ Settling time :: waktu sampai keluaran tetap berada di dalam galat yang diizinkan setelah masukannya melompat. ¦ the time until the output stays within the allowed error after the input jumps.
{= Op-amp tadi dipakai sebagai pengikut dan menerima langkah 1 V. Berapa lama sampai galatnya 0.1%, yaitu 1 mV? ¦ The op-amp above is used as a follower and receives a step of 1 V. How long does it take until its error is 0.1%, that is 1 mV?
. **Bagian yang lurus.** Selama galatnya di atas $\frac{SR}{\omega_u} = 0.127$ V, pasangan masukannya jenuh dan keluarannya naik dengan kemiringan tetap. Itu memerlukan $\frac{0.873}{40} = 21.8$ ns. ¦ **The straight part.** As long as the error exceeds $\frac{SR}{\omega_u} = 0.127$ V, the input pair is saturated and the output rises at a constant slope. That takes $\frac{0.873}{40} = 21.8$ ns.
. **Bagian yang eksponensial.** Sesudah itu $\frac{1}{\omega_u}\ln\frac{0.127}{0.001} = 15.4$ ns. ¦ **The exponential part.** After that, $\frac{1}{\omega_u}\ln\frac{0.127}{0.001} = 15.4$ ns.
. **Artinya.** Totalnya 37 ns, dibandingkan dengan 22 ns kalau op-ampnya linear untuk semua langkah. Menggandakan $f_u$ tanpa menaikkan $SR$ hanya memperbaiki bagian yang lebih kecil. ¦ **What it means.** The total is 37 ns, compared with 22 ns if the op-amp were linear for all steps. Doubling $f_u$ without raising $SR$ improves only the smaller part.
}
& ms-mapan Galat sebuah pengikut setelah langkah 1 V, di skala logaritma. Geser slew rate-nya. Garis yang lurus terlihat melengkung di skala ini, sampai umpan baliknya bekerja secara linear. ¦ The error of a follower after a 1 V step, on a logarithmic scale. Slide the slew rate. The straight ramp looks curved on this scale, until the feedback works linearly.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Lebar pita ¦ Bandwidth | $\omega_u=\frac{g_{m1}}{C_c}$ |
| Slew rate | $\frac{2\omega_u}{(g_m/I)_1}$ |
| Tanpa offset sistematik ¦ No systematic offset | $\frac{(W/L)_6}{(W/L)_4} = 2\,\frac{(W/L)_7}{(W/L)_5}$ |
| Batas langkah yang linear ¦ Limit of a linear step | $\frac{SR}{\omega_u}$ |
# Tantangan ¦ Challenges
{ **Waktu mapan.** Buktikan bahwa untuk langkah $V>\frac{SR}{\omega_u}$ waktu sampai galat $\varepsilon$ adalah $\frac V{SR}+\frac1{\omega_u}\left(\ln\frac{SR}{\omega_u\varepsilon}-1\right)$, kalau kemiringannya kontinu di titik peralihannya. ¦ **Settling time.** Prove that for a step $V>\frac{SR}{\omega_u}$ the time to an error $\varepsilon$ is $\frac V{SR}+\frac1{\omega_u}\left(\ln\frac{SR}{\omega_u\varepsilon}-1\right)$, if the slope is continuous at the change-over.
. **Langkah 1: titik peralihannya.** Di bagian yang linear $\dot e = -\omega_ue$. Kemiringannya sama dengan $SR$ tepat saat $e = \frac{SR}{\omega_u}$. ¦ **Step 1: the change-over.** In the linear part $\dot e = -\omega_ue$. Its slope equals $SR$ exactly when $e = \frac{SR}{\omega_u}$.
. **Langkah 2: bagian yang lurus.** Keluarannya menempuh $V-\frac{SR}{\omega_u}$ dalam waktu $\frac V{SR}-\frac1{\omega_u}$. ¦ **Step 2: the straight part.** The output covers $V-\frac{SR}{\omega_u}$ in a time $\frac V{SR}-\frac1{\omega_u}$.
. **Langkah 3: bagian yang eksponensial.** $e = \frac{SR}{\omega_u}e^{-\omega_ut}$ mencapai $\varepsilon$ setelah $\frac1{\omega_u}\ln\frac{SR}{\omega_u\varepsilon}$. Jumlahkan keduanya. $\blacksquare$ ¦ **Step 3: the exponential part.** $e = \frac{SR}{\omega_u}e^{-\omega_ut}$ reaches $\varepsilon$ after $\frac1{\omega_u}\ln\frac{SR}{\omega_u\varepsilon}$. Add the two. $\blacksquare$
}
{ **Memilih $C_c$.** Kalau ada kapasitansi $C_1$ di masukan tahap kedua, pole keduanya $p_2 = \frac{g_{m2}}{C_L+C_1+C_1C_L/C_c}$. Cari $C_c$ dengan arus total terkecil untuk $p_2 = k\omega_u$. Hitung untuk $k = 1.73$, $\left(\frac{g_m}I\right)_1=15$ /V, $\left(\frac{g_m}I\right)_2 = 10$ /V, $C_1 = 0.3$ pF, dan $C_L = 5$ pF. ¦ **Choosing $C_c$.** With a capacitance $C_1$ at the input of the second stage, the second pole is $p_2 = \frac{g_{m2}}{C_L+C_1+C_1C_L/C_c}$. Find the $C_c$ with the least total current for $p_2 = k\omega_u$. Compute it for $k = 1.73$, $\left(\frac{g_m}I\right)_1=15$ /V, $\left(\frac{g_m}I\right)_2 = 10$ /V, $C_1 = 0.3$ pF and $C_L = 5$ pF.
. **Langkah 1: arus totalnya.** Tulis $g_i = \left(\frac{g_m}I\right)_i$. Maka $\frac{I}{\omega_u} = \frac{2C_c}{g_1}+\frac k{g_2}\left(C_L+C_1+\frac{C_1C_L}{C_c}\right)$. ¦ **Step 1: the total current.** Write $g_i = \left(\frac{g_m}I\right)_i$. Then $\frac{I}{\omega_u} = \frac{2C_c}{g_1}+\frac k{g_2}\left(C_L+C_1+\frac{C_1C_L}{C_c}\right)$.
. **Langkah 2: minimumnya.** Turunannya nol di $C_c = \sqrt{\frac{k\,g_1}{2g_2}C_1C_L} = 1.40$ pF. $\blacksquare$ ¦ **Step 2: the minimum.** The derivative vanishes at $C_c = \sqrt{\frac{k\,g_1}{2g_2}C_1C_L} = 1.40$ pF. $\blacksquare$
. **Artinya.** Kurvanya datar di sekitar minimum itu, sehingga $C_c$ masih boleh disesuaikan dengan syarat deraunya. ¦ **What it means.** The curve is flat around that minimum, so $C_c$ can still be adjusted to meet the noise requirement.
}
{ **Beban menjadi dua kali.** Rancangan tadi, dengan $p_2 = 1.73\,\omega_u$, harus menggerakkan $2C_L$. Berapa margin fasenya kalau frekuensi penyilangannya dihitung dengan teliti? ¦ **The load doubles.** The design above, with $p_2 = 1.73\,\omega_u$, has to drive $2C_L$. What is its phase margin if the crossover frequency is computed exactly?
. **Langkah 1: pole yang baru.** $p_2 = 0.866\,\omega_u$. ¦ **Step 1: the new pole.** $p_2 = 0.866\,\omega_u$.
. **Langkah 2: penyilangannya.** Tulis $x = \frac\omega{\omega_u}$. Penguatan loopnya satu kalau $x\sqrt{1+(x/0.866)^2} = 1$, yang memberi $x = 0.754$. ¦ **Step 2: the crossover.** Write $x = \frac\omega{\omega_u}$. The loop gain is one when $x\sqrt{1+(x/0.866)^2} = 1$, which gives $x = 0.754$.
. **Langkah 3: marginnya.** $90°-\arctan\frac{0.754}{0.866} = 49°$. $\blacksquare$ ¦ **Step 3: the margin.** $90°-\arctan\frac{0.754}{0.866} = 49°$. $\blacksquare$
. **Artinya.** Taksiran kasar di $\omega_u$ memberi 41°. Pole kedua juga menurunkan penguatannya, dan itu menolong. Rancangan semula karena itu sebenarnya punya 62.8°, bukan 60°. ¦ **What it means.** The rough estimate at $\omega_u$ gives 41°. The second pole also lowers the gain, and that helps. The original design therefore really has 62.8°, not 60°.
}
? $C_c$ dibuat dua kali lebih besar dengan arus yang sama. Apa yang terjadi pada lebar pita dan slew rate? ¦ $C_c$ is made twice as large at the same currents. What happens to the bandwidth and the slew rate?
+ Keduanya menjadi setengah ¦ Both halve
- Lebar pita menjadi setengah, slew rate tetap ¦ The bandwidth halves, the slew rate stays
- Slew rate menjadi setengah, lebar pita tetap ¦ The slew rate halves, the bandwidth stays
- Keduanya tetap ¦ Both stay the same
^ Rumusnya $\frac{g_{m1}}{C_c}$ dan $\frac{2I_1}{C_c}$. ¦ The formulas are $\frac{g_{m1}}{C_c}$ and $\frac{2I_1}{C_c}$.
? Sebuah op-amp punya $f_u = 20$ MHz dan $\left(\frac{g_m}I\right)_1 = 10$ /V. Berapa slew rate-nya? ¦ An op-amp has $f_u = 20$ MHz and $\left(\frac{g_m}I\right)_1 = 10$ /V. What is its slew rate?
+ 25 V/µs
- 12.6 V/µs
- 4 V/µs
- 50 V/µs
^ $\frac{2\cdot2\pi\cdot2\cdot10^7}{10}$.
? Bagian mana dari op-amp dua tahap yang biasanya memakai arus terbanyak? ¦ Which part of a two-stage op-amp usually uses the most current?
+ Tahap kedua ¦ The second stage
- Pasangan masukannya ¦ The input pair
- Cermin arusnya ¦ The current mirror
- Rangkaian biasnya ¦ The bias circuit
^ Tahap ini harus menempatkan $p_2$ di atas $\omega_u$ dengan beban $C_L$. ¦ This stage has to place $p_2$ above $\omega_u$ with the load $C_L$.
? Bagaimana offset sistematik dihilangkan? ¦ How is systematic offset removed?
+ Dengan perbandingan ukuran yang tepat ¦ With the right ratio of sizes
- Dengan transistor yang lebih besar ¦ With larger transistors
- Dengan $C_c$ yang lebih besar ¦ With a larger $C_c$
- Dengan arus yang lebih besar ¦ With more current
^ Luas yang lebih besar hanya mengurangi bagian yang acak. ¦ A larger area only reduces the random part.
? Sebuah op-amp punya $SR = 40$ V/µs dan $\omega_u = 2\cdot10^8$ rad/s. Berapa langkah terbesar yang masih ditanggapi secara linear? ¦ An op-amp has $SR = 40$ V/µs and $\omega_u = 2\cdot10^8$ rad/s. What is the largest step to which it still responds linearly?
+ 0.2 V
- 0.1 V
- 0.4 V
- 2 V
^ $\frac{SR}{\omega_u}$.
? Mengapa penguatan dua tahap naik kalau arusnya diperkecil? ¦ Why does the gain of two stages rise when the current is reduced?
+ Karena $\frac{g_m}I$ naik dan $r_o\propto\frac1I$ ¦ Because $\frac{g_m}I$ rises and $r_o\propto\frac1I$
- Karena $g_m$ naik ¦ Because $g_m$ rises
- Karena $C_c$ mengecil ¦ Because $C_c$ shrinks
- Karena $V_T$ turun ¦ Because $V_T$ falls
^ $g_mr_o = \frac{g_m}I\cdot\frac1\lambda$.
`),

lesson('ms-teleskop', 'ms-rancang', 'Teleskopik, terlipat, dan penguat pembantu ¦ Telescopic, folded and gain-boosted', 'Bab ini membandingkan tiga cara mendapat penguatan yang tinggi dari satu tahap, dan menghitung berapa ayunan tegangan yang harus dikorbankan untuk masing-masing. ¦ This chapter compares three ways of getting a high gain from a single stage, and computes how much voltage swing each of them costs.', String.raw`
. Op-amp dua tahap memerlukan kapasitor kompensasi, dan beban yang besar mengurangi margin fasenya. Op-amp dengan **satu** tahap tidak punya kesulitan itu. Pole dominannya berada di bebannya sendiri, sehingga beban yang lebih besar membuatnya **lebih** stabil. ¦ A two-stage op-amp needs a compensation capacitor, and a large load reduces its phase margin. An op-amp with a **single** stage does not have that difficulty. Its dominant pole lies at its own load, so a larger load makes it **more** stable.
. Satu transistor hanya memberi penguatan sekitar $g_mr_o$, yang tidak cukup. Karena itu dipakai [kaskode](#/electronics/lessons/ss-kaskode): transistor yang ditumpuk di atas transistor lain, sehingga hambatan keluarannya naik $g_mr_o$ kali. Harganya adalah tegangan, karena setiap transistor di tumpukan itu memerlukan sebagian dari catunya. ¦ One transistor gives a gain of only about $g_mr_o$, which is not enough. So [cascodes](#/electronics/lessons/ss-kaskode) are used: transistors stacked on top of others, which raises the output resistance by a factor $g_mr_o$. The price is voltage, because every transistor in the stack needs a part of the supply.
: Teleskopik ¦ Telescopic :: penguat diferensial dengan kaskode yang ditumpuk langsung di atas transistor masukannya, di cabang yang sama. ¦ a differential amplifier whose cascodes are stacked directly on the input transistors, in the same branch.
: Kaskode terlipat ¦ Folded cascode :: penguat dengan transistor masukan di satu cabang dan kaskodenya di cabang lain. Arus sinyalnya "dilipat" ke cabang yang kedua itu. ¦ an amplifier with the input transistors in one branch and the cascodes in another. The signal current is "folded" into that second branch.
: Ayunan ¦ Swing :: selisih antara tegangan keluaran tertinggi dan terendah yang masih membiarkan semua transistor di daerah jenuh. ¦ the difference between the highest and the lowest output voltage at which all transistors are still in saturation.
# Berapa volt yang dipakai setiap transistor ¦ How many volts each transistor takes
{! Kalau setiap transistor memerlukan sekurang-kurangnya $V_{ov}$ di antara drain dan source, ayunan satu keluarannya $V-5V_{ov}$ untuk teleskopik diferensial, $V-4V_{ov}$ untuk kaskode terlipat, dan $V-2V_{ov}$ untuk tahap kedua sumber bersama. ¦ If each transistor needs at least $V_{ov}$ between drain and source, the swing of one output is $V-5V_{ov}$ for a differential telescopic amplifier, $V-4V_{ov}$ for a folded cascode, and $V-2V_{ov}$ for a common-source second stage.
. **Asumsi:** semua transistor punya tegangan lebih $V_{ov}$ yang sama, dan bias kaskodenya diatur tepat di batas daerah jenuh. $V$ adalah tegangan catunya. ¦ **Assumption:** all transistors have the same overdrive $V_{ov}$, and the cascode bias is set exactly at the edge of saturation. $V$ is the supply voltage.
. **Langkah 1: teleskopik.** Dari keluaran ke bawah ada kaskode, transistor masukan, dan sumber arus ekor. Ke atas ada kaskode dan sumber arus. Seluruhnya lima. ¦ **Step 1: telescopic.** From the output downwards there are the cascode, the input transistor and the tail current source. Upwards there are a cascode and a current source. That is five in all.
. **Langkah 2: terlipat.** Transistor masukannya ada di cabang lain. Tersisa dua di bawah dan dua di atas. ¦ **Step 2: folded.** The input transistors are in another branch. That leaves two below and two above.
. **Langkah 3: sumber bersama.** Satu di bawah dan satu di atas. Di setiap kasus keluarannya boleh berada di mana pun di antara kedua batas itu. $\blacksquare$ ¦ **Step 3: common source.** One below and one above. In each case the output may be anywhere between those two limits. $\blacksquare$
. **Artinya.** Setiap transistor tambahan di tumpukan mengurangi ayunan sebesar $V_{ov}$, biasanya 0.1 sampai 0.2 V. ¦ **What it means.** Each extra transistor in the stack reduces the swing by $V_{ov}$, usually 0.1 to 0.2 V.
. **Batas berlakunya:** tepat di batas daerah jenuh $r_o$ sudah turun banyak. Rancangan yang sesungguhnya karena itu menambah 50 mV sampai 100 mV per transistor. ¦ **Where it stops:** right at the edge of saturation $r_o$ has already dropped a lot. Real designs therefore add 50 mV to 100 mV per transistor.
}
{= Sebuah rangkaian punya $V = 1.2$ V dan $V_{ov} = 0.15$ V, dan deraunya ditentukan oleh [derau kapasitor](#/circuits/lessons/derau) $\frac{kT}C$. Topologi mana yang memakai daya paling sedikit untuk perbandingan sinyal terhadap derau (SNR) yang sama? ¦ A circuit has $V = 1.2$ V and $V_{ov} = 0.15$ V, and its noise is set by the [capacitor noise](#/circuits/lessons/derau) $\frac{kT}C$. Which topology uses the least power for the same signal-to-noise ratio (SNR)?
. **Hubungannya.** Dengan ayunan $S$ daya sinyalnya sebanding dengan $S^2$, sehingga SNR $\propto CS^2$. Untuk SNR yang sama $C\propto\frac1{S^2}$, dan arusnya sebanding dengan $C$. Kaskode terlipat punya cabang kedua, sehingga arusnya dua kali. ¦ **The relation.** With a swing $S$ the signal power goes as $S^2$, so SNR $\propto CS^2$. For the same SNR $C\propto\frac1{S^2}$, and the current is proportional to $C$. The folded cascode has a second branch, so its current is doubled.
| Topologi ¦ Topology | $S$ (V) | $\frac1{S^2}$ kali banyaknya cabang ¦ $\frac1{S^2}$ times the number of branches |
| Teleskopik ¦ Telescopic | 0.45 | 4.94 |
| Terlipat ¦ Folded | 0.60 | 5.56 |
. **Artinya.** Pada 1.2 V keduanya hampir sama. Pada 1.0 V nilainya 16 untuk teleskopik dan 12.5 untuk yang terlipat. Catu yang lebih rendah menguntungkan yang terlipat. ¦ **What it means.** At 1.2 V the two are almost equal. At 1.0 V the values are 16 for the telescopic one and 12.5 for the folded one. A lower supply favours the folded cascode.
}
& ms-ayunan Daya relatif untuk SNR yang sama terhadap tegangan catu. Geser $V_{ov}$. ¦ Relative power for the same SNR against the supply voltage. Slide $V_{ov}$.
# Penguat pembantu ¦ The auxiliary amplifier
. Kalau penguatannya masih kurang, menambah kaskode ketiga memakan tegangan lagi. Ada cara lain. Kaskode bekerja karena ia menahan tegangan di simpul bawahnya hampir tetap. Sebuah penguat kecil yang mengatur gerbang kaskode bisa menahannya jauh lebih baik. ¦ If the gain is still too low, adding a third cascode takes more voltage. There is another way. A cascode works because it keeps the voltage at the node below it nearly constant. A small amplifier that drives the gate of the cascode can hold it far better.
: Penguat pembantu ¦ Auxiliary amplifier :: penguat kecil dengan penguatan $A$ yang merasakan simpul di bawah kaskode dan mengatur gerbang kaskode itu. Teknik ini disebut gain boosting. ¦ a small amplifier of gain $A$ that senses the node below a cascode and drives the gate of that cascode. The technique is called gain boosting.
{! Dengan penguat pembantu berpenguatan $A$, hambatan keluaran sebuah kaskode menjadi $R = r_{o1}+r_{o2}+(A+1)g_{m2}r_{o1}r_{o2}$. Itu kira-kira $A+1$ kali lebih besar, tanpa mengurangi ayunan. ¦ With an auxiliary amplifier of gain $A$, the output resistance of a cascode becomes $R = r_{o1}+r_{o2}+(A+1)g_{m2}r_{o1}r_{o2}$. That is about $A+1$ times larger, without reducing the swing.
. **Asumsi:** sinyalnya kecil, efek badan diabaikan, dan penguat pembantunya jauh lebih cepat daripada loop utamanya. Transistor 1 berada di bawah, dan 2 adalah kaskodenya. ¦ **Assumption:** the signals are small, the body effect is neglected, and the auxiliary amplifier is much faster than the main loop. Transistor 1 is at the bottom, and 2 is the cascode.
. **Langkah 1: arus uji.** Alirkan arus uji $i$ ke keluaran. Arus yang sama melewati transistor 1, sehingga simpul tengahnya $v_x = ir_{o1}$. ¦ **Step 1: a test current.** Send a test current $i$ into the output. The same current flows through transistor 1, so the middle node is at $v_x = ir_{o1}$.
. **Langkah 2: gerbang kaskodenya.** Penguat pembantu menaruh gerbang itu di $-Av_x$, sehingga $v_{gs2} = -(A+1)v_x$. ¦ **Step 2: the gate of the cascode.** The auxiliary amplifier puts that gate at $-Av_x$, so $v_{gs2} = -(A+1)v_x$.
. **Langkah 3: keluarannya.** Arus lewat $r_{o2}$ adalah $i+g_{m2}(A+1)v_x$. Jadi ¦ **Step 3: the output.** The current through $r_{o2}$ is $i+g_{m2}(A+1)v_x$. So
= v_o = ir_{o1}+r_{o2}\left[i+(A+1)g_{m2}r_{o1}i\right] \qquad\blacksquare
. **Artinya.** Penguatannya naik $A+1$ kali, sedangkan banyaknya transistor di tumpukan tetap. ¦ **What it means.** The gain rises $A+1$ times, while the number of transistors in the stack stays the same.
. **Batas berlakunya:** penguat pembantunya punya frekuensi penguatan satu sendiri. Kalau frekuensi itu jatuh di dalam pita loop utamanya, muncul pasangan pole dan zero dengan [ekor yang lambat](#/electronics/lessons/ss-kompensasi). Karena itu frekuensinya diletakkan di antara $\beta\omega_u$ (lebar pita loop dengan faktor umpan balik $\beta$) dan pole kedua. ¦ **Where it stops:** the auxiliary amplifier has a unity-gain frequency of its own. If that falls inside the band of the main loop, a pole-zero pair with a [slow tail](#/electronics/lessons/ss-kompensasi) appears. So it is placed between $\beta\omega_u$ (the loop bandwidth with feedback factor $\beta$) and the second pole.
}
{= Semua transistor punya $\frac{g_m}I = 15$ /V dan $\lambda = 0.2$ /V. Berapa penguatan teleskopik biasa, dan berapa dengan penguat pembantu $A = 50$ di sisi atas dan bawah? ¦ All transistors have $\frac{g_m}I = 15$ /V and $\lambda = 0.2$ /V. What is the gain of a plain telescopic amplifier, and what with auxiliary amplifiers of $A = 50$ on the upper and lower side?
. **Yang biasa.** $g_mr_o = \frac{15}{0.2}=75$. Kaskode atas dan bawah paralel di keluarannya: $\frac{75^2}2 = 2810$, atau 69 dB. ¦ **The plain one.** $g_mr_o = \frac{15}{0.2}=75$. The upper and lower cascodes are in parallel at the output: $\frac{75^2}2 = 2810$, or 69 dB.
. **Dengan pembantu.** Kira-kira 51 kali lebih besar: 103 dB, dengan ayunan yang sama. ¦ **With auxiliary amplifiers.** About 51 times more: 103 dB, at the same swing.
}
# Ringkasan ¦ Summary
| Topologi ¦ Topology | Ayunan satu sisi ¦ One-sided swing | Penguatan ¦ Gain | Cabang arus ¦ Current branches |
| Teleskopik ¦ Telescopic | $V-5V_{ov}$ | $\approx\frac{(g_mr_o)^2}2$ | 1 |
| Kaskode terlipat ¦ Folded cascode | $V-4V_{ov}$ | sedikit lebih kecil ¦ slightly less | 2 |
| Dua tahap ¦ Two stages | $V-2V_{ov}$ | $\approx\frac{(g_mr_o)^2}4$ | 2 |
| Dengan penguat pembantu ¦ With auxiliary amplifiers | tidak berubah ¦ unchanged | $A+1$ kali ¦ $A+1$ times | tidak berubah ¦ unchanged |
# Tantangan ¦ Challenges
{ **Kapan yang terlipat lebih hemat.** Buktikan bahwa kaskode terlipat memakai daya lebih sedikit daripada teleskopik tepat kalau $V<\frac{5\sqrt2-4}{\sqrt2-1}V_{ov}$. ¦ **When folding saves power.** Prove that the folded cascode uses less power than the telescopic amplifier exactly when $V<\frac{5\sqrt2-4}{\sqrt2-1}V_{ov}$.
. **Langkah 1.** Syaratnya $\frac2{(V-4V_{ov})^2}<\frac1{(V-5V_{ov})^2}$, atau $V-4V_{ov}>\sqrt2(V-5V_{ov})$. ¦ **Step 1.** The condition is $\frac2{(V-4V_{ov})^2}<\frac1{(V-5V_{ov})^2}$, or $V-4V_{ov}>\sqrt2(V-5V_{ov})$.
. **Langkah 2.** Jadi $(\sqrt2-1)V<(5\sqrt2-4)V_{ov}$. $\blacksquare$ ¦ **Step 2.** So $(\sqrt2-1)V<(5\sqrt2-4)V_{ov}$. $\blacksquare$
. **Artinya.** Untuk $V_{ov} = 0.15$ V batasnya 1.11 V, di sekitar catu teknologi 130 nm dan yang lebih baru. ¦ **What it means.** For $V_{ov} = 0.15$ V the limit is 1.11 V, around the supplies of 130 nm technology and newer.
}
{ **Teleskopik sebagai pengikut.** Keluaran sebuah penguat teleskopik dihubungkan ke masukannya sendiri. Gerbang kaskodenya bertegangan tetap $V_b$. Buktikan bahwa keluarannya hanya boleh bergerak selebar $V_T-V_{ov}$. ¦ **A telescopic follower.** The output of a telescopic amplifier is connected to its own input. The gate of its cascode has a fixed voltage $V_b$. Prove that the output may move only over a range of $V_T-V_{ov}$.
. **Langkah 1: transistor masukannya jenuh.** Drainnya $V_b-V_{GS}$ harus sekurang-kurangnya $V_o-V_T$, sehingga $V_o\le V_b-V_{GS}+V_T$. ¦ **Step 1: the input transistor is saturated.** Its drain $V_b-V_{GS}$ must be at least $V_o-V_T$, so $V_o\le V_b-V_{GS}+V_T$.
. **Langkah 2: kaskodenya jenuh.** $V_o\ge V_b-V_T$. ¦ **Step 2: the cascode is saturated.** $V_o\ge V_b-V_T$.
. **Langkah 3.** Selisih kedua batasnya $2V_T-V_{GS} = V_T-V_{ov}$. $\blacksquare$ Untuk 0.4 V dan 0.15 V rentangnya hanya 0.25 V. ¦ **Step 3.** The difference between the two limits is $2V_T-V_{GS} = V_T-V_{ov}$. $\blacksquare$ For 0.4 V and 0.15 V the range is just 0.25 V.
}
{ **Mengapa arusnya dua kali.** Di kaskode terlipat sumber arus $I_P$ di setiap titik lipat memberi makan transistor masukan dan kaskodenya. Pada langkah yang besar seluruh arus ekor $I_{SS}$ berpindah ke satu sisi. Tunjukkan bahwa kaskode di sisi itu mati kalau $I_P<I_{SS}$, dan hitung arus total terkecil yang aman. ¦ **Why the current doubles.** In a folded cascode a current source $I_P$ at each folding point feeds the input transistor and the cascode. On a large step the whole tail current $I_{SS}$ moves to one side. Show that the cascode on that side turns off if $I_P<I_{SS}$, and compute the smallest safe total current.
. **Langkah 1.** Kaskodenya mendapat sisanya, $I_P-I_{SS}$. Kalau nilainya negatif, kaskodenya mati dan tegangan titik lipatnya jatuh sampai sebuah transistor masuk ke daerah triode. Pemulihannya lama. ¦ **Step 1.** The cascode gets what is left, $I_P-I_{SS}$. If that is negative, the cascode turns off and the voltage of the folding point falls until a transistor enters the triode region. Recovery takes long.
. **Langkah 2.** Jadi $I_P\ge I_{SS}$ di kedua sisi. Totalnya $2I_{SS}$, dua kali penguat teleskopik. $\blacksquare$ ¦ **Step 2.** So $I_P\ge I_{SS}$ on both sides. The total is $2I_{SS}$, twice that of the telescopic amplifier. $\blacksquare$
}
? Sebuah op-amp satu tahap mendapat beban dua kali lebih besar. Apa yang terjadi pada margin fasenya? ¦ A single-stage op-amp gets twice the load. What happens to its phase margin?
+ Naik ¦ It rises
- Turun ¦ It falls
- Tetap ¦ It stays the same
- Menjadi nol ¦ It becomes zero
^ $\omega_u$ turun, sedangkan pole yang lain tetap di tempatnya. ¦ $\omega_u$ falls, while the other poles stay where they are.
? Berapa ayunan satu sisi penguat teleskopik diferensial dengan $V = 1$ V dan $V_{ov} = 0.1$ V? ¦ What is the one-sided swing of a differential telescopic amplifier with $V = 1$ V and $V_{ov} = 0.1$ V?
+ 0.5 V
- 0.6 V
- 0.8 V
- 0.4 V
^ $V-5V_{ov}$.
? Apa keuntungan kaskode terlipat dibandingkan dengan teleskopik? ¦ What is the advantage of the folded cascode over the telescopic amplifier?
+ Ayunan dan rentang masukan yang lebih besar ¦ A larger swing and input range
- Arus yang lebih kecil ¦ Less current
- Derau yang lebih kecil ¦ Less noise
- Kecepatan yang lebih tinggi ¦ A higher speed
^ Arus, derau, dan kecepatannya justru lebih buruk. ¦ Its current, noise and speed are in fact worse.
? Apa yang tidak dikorbankan kalau penguatan dinaikkan dengan penguat pembantu? ¦ What is not sacrificed when the gain is raised with an auxiliary amplifier?
+ Ayunan ¦ Swing
- Daya ¦ Power
- Kesederhanaan loopnya ¦ The simplicity of the loop
- Banyaknya transistor ¦ The number of transistors
^ Penguat itu berada di samping tumpukan, bukan di dalamnya. ¦ The amplifier sits beside the stack, not inside it.
? SNR sebuah rangkaian dibatasi oleh $\frac{kT}C$, dan ayunannya menjadi dua kali. Menjadi berapa kapasitor yang diperlukan? ¦ The SNR of a circuit is limited by $\frac{kT}C$, and its swing doubles. What becomes of the capacitor needed?
+ Seperempat ¦ A quarter
- Setengah ¦ Half
- Tetap ¦ The same
- Dua kali ¦ Double
^ $C\propto\frac1{S^2}$.
? Semua transistor punya $g_mr_o = 40$. Kira-kira berapa penguatan sebuah penguat teleskopik? ¦ All transistors have $g_mr_o = 40$. Roughly what is the gain of a telescopic amplifier?
+ 800
- 1600
- 40
- 20
^ $\frac{40^2}2$.
`),

lesson('ms-diferensial', 'ms-rancang', 'Diferensial penuh dan CMFB ¦ Fully differential circuits and CMFB', 'Bab ini menjelaskan mengapa rangkaian presisi memakai dua keluaran, dan bagaimana rata-rata kedua keluaran itu dijaga tetap. ¦ This chapter explains why precise circuits use two outputs, and how the average of those two outputs is held in place.', String.raw`
. Di satu chip sebuah op-amp yang kecil bisa berada di samping prosesor yang beralih miliaran kali per detik. Gangguan dari prosesor itu masuk lewat catu, substrat, dan kapasitansi antarkawat. Hampir semua rangkaian yang teliti mengatasinya dengan cara yang sama. ¦ On one chip a small op-amp may sit next to a processor that switches billions of times a second. Interference from the processor enters through the supply, the substrate and the capacitance between wires. Nearly all precise circuits deal with it in the same way.
: Sinyal diferensial ¦ Differential signal :: sinyal yang dibawa sebagai selisih tegangan dua kawat, $v_+-v_-$. ¦ a signal carried as the difference between the voltages of two wires, $v_+-v_-$.
: Mode bersama ¦ Common mode :: rata-rata tegangan kedua kawat itu, $\frac{v_++v_-}2$. Nilainya tidak membawa sinyal. ¦ the average voltage of the two wires, $\frac{v_++v_-}2$. It carries no signal.
. Gangguan yang masuk sama besar ke kedua kawat hanya mengubah mode bersama. Selisihnya, yaitu sinyalnya, tidak berubah. ¦ Interference that enters both wires equally changes only the common mode. The difference, which is the signal, does not change.
# Harmonik genap hilang ¦ Even harmonics vanish
. Keuntungan kedua menyangkut distorsi. Penguat yang tidak persis linear menambahkan harmonik, yaitu kelipatan frekuensi masukannya. Setengah dari harmonik itu hilang dengan sendirinya. ¦ The second advantage concerns distortion. An amplifier that is not exactly linear adds harmonics, multiples of the input frequency. Half of those harmonics disappear by themselves.
{! Untuk dua jalur $f$ yang identik, dengan masukan $+v$ dan $-v$, selisih keluarannya adalah fungsi ganjil dari $v$. Semua harmonik genap hilang, dan begitu juga semua gangguan yang sama di kedua jalur kalau sinyalnya nol. ¦ For two identical paths $f$, with inputs $+v$ and $-v$, the difference of the outputs is an odd function of $v$. All even harmonics vanish, and so does all interference common to both paths when the signal is zero.
. **Asumsi:** kedua jalurnya identik, dan gangguan $w$ masuk sama besar ke keduanya. ¦ **Assumption:** the two paths are identical, and the interference $w$ enters both equally.
. **Langkah 1.** Tulis $y(v) = f(v,w)-f(-v,w)$. Menukar tanda $v$ menukar kedua sukunya, sehingga $y(-v) = -y(v)$. ¦ **Step 1.** Write $y(v) = f(v,w)-f(-v,w)$. Changing the sign of $v$ swaps the two terms, so $y(-v) = -y(v)$.
. **Langkah 2.** Deret Taylor fungsi ganjil hanya berisi pangkat ganjil. Untuk $v = \cos\omega t$ pangkat ganjil hanya memberi harmonik ganjil. Selain itu $y(0) = 0$ untuk setiap $w$. $\blacksquare$ ¦ **Step 2.** The Taylor series of an odd function contains only odd powers. For $v = \cos\omega t$ odd powers give only odd harmonics. Also $y(0) = 0$ for every $w$. $\blacksquare$
. **Artinya.** Harmonik kedua, yang biasanya paling besar, tidak muncul di selisihnya. ¦ **What it means.** The second harmonic, usually the largest, does not appear in the difference.
. **Batas berlakunya:** saat $v\ne0$ gangguannya masih bisa mengubah **penguatan** rangkaiannya. Selain itu dua jalur yang berbeda 1% menyisakan sebagian harmonik dan gangguannya. ¦ **Where it stops:** with $v\ne0$ the interference can still change the **gain** of the circuit. Also, two paths that differ by 1% leave part of the harmonics and interference behind.
}
. Bagaimana dengan derau acak? Sinyal selisihnya dua kali lebih besar, sehingga dayanya empat kali. Derau kedua sisi saling bebas, sehingga dayanya hanya dua kali. SNR-nya naik 3 dB. Tetapi arus dan kapasitansi rangkaiannya juga menjadi dua kali. ¦ What about random noise? The difference signal is twice as large, so its power is four times as large. The noise of the two sides is independent, so its power only doubles. The SNR rises by 3 dB. But the current and capacitance of the circuit double as well.
# Siapa yang menentukan mode bersama? ¦ What sets the common mode?
. Di setiap cabang keluaran ada sumber arus di atas dan sumber arus di bawah. Kalau keduanya tidak persis sama, selisih arusnya mendorong **kedua** keluaran ke arah yang sama. Umpan balik di luar op-amp hanya merasakan selisih kedua keluaran, sehingga tidak memperbaikinya. ¦ Every output branch has a current source above and one below. If the two are not exactly equal, the difference in current pushes **both** outputs in the same direction. The feedback around the op-amp senses only the difference between the outputs, so it does not correct this.
: CMFB :: common-mode feedback, loop kedua yang merasakan rata-rata kedua keluaran dan mengatur salah satu sumber arusnya supaya rata-rata itu tetap. ¦ common-mode feedback, a second loop that senses the average of the two outputs and adjusts one of the current sources to hold that average in place.
{! Kalau sumber atas dan bawah berbeda $\Delta I$, dan hambatan keluarannya $R_o$, mode bersamanya bergeser sejauh $\Delta I\,R_o$. Dengan CMFB yang bertranskonduktansi $G_c$ pergeserannya hanya $\frac{\Delta I}{G_c+1/R_o}$. ¦ If the upper and lower sources differ by $\Delta I$, and the output resistance is $R_o$, the common mode shifts by $\Delta I\,R_o$. With a CMFB of transconductance $G_c$ the shift is only $\frac{\Delta I}{G_c+1/R_o}$.
. **Asumsi:** semua transistor tetap di daerah jenuh, dan rangkaian yang merasakan rata-ratanya tidak membebani keluaran. ¦ **Assumption:** all transistors stay in saturation, and the circuit that senses the average does not load the output.
. **Langkah 1.** Sebut $v_c$ pergeseran mode bersamanya. Selisih arus $\Delta I$ harus mengalir lewat $R_o$ atau dikembalikan oleh CMFB: $\Delta I = \frac{v_c}{R_o}+G_cv_c$. $\blacksquare$ ¦ **Step 1.** Call $v_c$ the shift of the common mode. The current difference $\Delta I$ must flow through $R_o$ or be taken back by the CMFB: $\Delta I = \frac{v_c}{R_o}+G_cv_c$. $\blacksquare$
. **Artinya.** CMFB bekerja seperti hambatan kecil $\frac1{G_c}$ yang hanya dirasakan oleh mode bersama. ¦ **What it means.** The CMFB acts like a small resistance $\frac1{G_c}$ that only the common mode feels.
. **Batas berlakunya:** CMFB adalah sebuah loop dengan margin fasenya sendiri. Loop itu harus kira-kira secepat loop utamanya, supaya gangguan tidak menggeser keluaran terlalu lama. ¦ **Where it stops:** the CMFB is a loop with a phase margin of its own. It has to be about as fast as the main loop, so that a disturbance does not shift the outputs for too long.
}
{= Dua sumber arus 100 µA berbeda 1%, dan $R_o = 1$ MΩ. Berapa pergeseran mode bersamanya tanpa CMFB, dan berapa dengan $G_c = 0.5$ mS? ¦ Two current sources of 100 µA differ by 1%, and $R_o = 1$ MΩ. What is the shift of the common mode without CMFB, and what with $G_c = 0.5$ mS?
. **Tanpa CMFB.** $1\ \text{µA}\cdot1\ \text{MΩ} = 1$ V. Keluarannya terdorong sampai ke catu atau ground. ¦ **Without CMFB.** $1\ \text{µA}\cdot1\ \text{MΩ} = 1$ V. The output is pushed all the way to the supply or to ground.
. **Dengan CMFB.** $\frac{1\ \text{µA}}{0.501\ \text{mS}} = 2$ mV. ¦ **With CMFB.** $\frac{1\ \text{µA}}{0.501\ \text{mS}} = 2$ mV.
. **Artinya.** **Setiap** op-amp diferensial penuh dengan penguatan yang tinggi memerlukan CMFB. ¦ **What it means.** **Every** fully differential op-amp with a high gain needs CMFB.
}
& ms-cmfb Pergeseran mode bersama terhadap selisih arus, dibatasi oleh catu dan ground. Geser $G_c$. ¦ Shift of the common mode against the current error, limited by the supply and ground. Slide $G_c$.
# Merasakan rata-ratanya ¦ Sensing the average
. Cara yang paling sederhana memakai dua resistor yang sama, dari setiap keluaran ke satu titik tengah. Tegangan titik tengah itu adalah rata-rata kedua keluaran. ¦ The simplest way uses two equal resistors, from each output to one midpoint. The voltage of that midpoint is the average of the two outputs.
{= Dua resistor $R=100$ kΩ dipasang di keluaran sebuah op-amp dengan $R_o = 1$ MΩ. Berapa dB penguatan diferensial yang hilang? ¦ Two resistors $R=100$ kΩ are placed at the outputs of an op-amp with $R_o = 1$ MΩ. How many dB of differential gain are lost?
. **Bebannya.** Untuk sinyal diferensial titik tengahnya tidak bergerak, seperti ground. Setiap sisi karena itu dibebani $R$. ¦ **The load.** For a differential signal the midpoint does not move, like a ground. Each side is therefore loaded by $R$.
. **Kerugiannya.** $\frac{100}{100+1000} = \frac1{11}$, atau 20.8 dB. ¦ **The loss.** $\frac{100}{100+1000} = \frac1{11}$, or 20.8 dB.
. **Artinya.** Rangkaian [kapasitor tersaklar](#/electronics/lessons/ss-muatan) merasakan rata-ratanya tanpa menarik arus searah. Karena itu cara ini biasa dipakai di pengubah analog ke digital. ¦ **What it means.** [Switched-capacitor](#/electronics/lessons/ss-muatan) circuits sense the average without drawing direct current. This is why they are common in analogue-to-digital converters.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Hasil ¦ Result |
| Sinyal ¦ Signal | $v_+-v_-$ |
| Mode bersama ¦ Common mode | $\frac{v_++v_-}2$ |
| Pergeseran tanpa CMFB ¦ Shift without CMFB | $\Delta I\,R_o$ |
| Pergeseran dengan CMFB ¦ Shift with CMFB | $\frac{\Delta I}{G_c+1/R_o}$ |
| Harmonik genap kalau jalurnya berbeda $\delta$ ¦ Even harmonics if the paths differ by $\delta$ | $\frac\delta2$ kali satu jalur ¦ $\frac\delta2$ times one path |
# Tantangan ¦ Challenges
{ **Apakah 3 dB itu gratis?** Bandingkan rangkaian satu sisi dengan kapasitansi $C$ dan arus $I$ dengan rangkaian diferensial yang kapasitansi **totalnya** $C$ dan arus **totalnya** $I$. Ayunan setiap sisinya sama. Bagaimana SNR keduanya kalau deraunya $\frac{kT}C$? ¦ **Are the 3 dB free?** Compare a single-ended circuit of capacitance $C$ and current $I$ with a differential circuit whose **total** capacitance is $C$ and whose **total** current is $I$. The swing of each side is the same. How do their SNRs compare if the noise is $\frac{kT}C$?
. **Langkah 1: deraunya.** Setiap sisi punya $\frac C2$, dengan derau $\frac{2kT}C$. Dua sisi memberi $\frac{4kT}C$, empat kali rangkaian satu sisi. ¦ **Step 1: the noise.** Each side has $\frac C2$, with noise $\frac{2kT}C$. Two sides give $\frac{4kT}C$, four times that of the single-ended circuit.
. **Langkah 2: sinyalnya.** Daya sinyalnya juga empat kali. SNR keduanya **sama**. $\blacksquare$ ¦ **Step 2: the signal.** The signal power is four times as large too. The two SNRs are **equal**. $\blacksquare$
. **Artinya.** Yang didapat dari rangkaian diferensial bukan derau termal yang lebih kecil, melainkan ketahanan terhadap gangguan dan harmonik genap. ¦ **What it means.** What a differential circuit gives is not less thermal noise, but resistance to interference and even harmonics.
}
{ **Dua jalur yang tidak sama.** Penguatan kedua jalurnya $1\pm\frac\delta2$. Tunjukkan bahwa harmonik keduanya $\frac2\delta$ kali lebih kecil daripada di satu jalur. Berapa dB untuk perbedaan 1%? ¦ **Two unequal paths.** The gains of the two paths are $1\pm\frac\delta2$. Show that the second harmonic is $\frac2\delta$ times smaller than in one path. How many dB is that for a difference of 1%?
. **Langkah 1: kurangkan.** Untuk $f=a_1v+a_2v^2$: ¦ **Step 1: subtract.** For $f=a_1v+a_2v^2$:
= \left(1+\tfrac\delta2\right)(a_1v+a_2v^2)-\left(1-\tfrac\delta2\right)(-a_1v+a_2v^2) = 2a_1v+\delta a_2v^2
. **Langkah 2: perbandingannya.** Bagian genap dibagi bagian ganjil adalah $\frac{\delta}2\cdot\frac{a_2v}{a_1}$. Satu jalur punya $\frac{a_2v}{a_1}$. $\blacksquare$ ¦ **Step 2: the ratio.** The even part over the odd part is $\frac{\delta}2\cdot\frac{a_2v}{a_1}$. One path has $\frac{a_2v}{a_1}$. $\blacksquare$
. **Langkah 3.** Untuk 1% harmoniknya 200 kali lebih kecil, atau 46 dB. ¦ **Step 3.** For 1% the harmonic is 200 times smaller, or 46 dB.
}
{ **CMFB dengan kapasitor tersaklar.** Kapasitor $C_1$ menyimpan selisih antara rata-rata keluaran dan tegangan gerbang sumber arusnya. Di setiap siklus sebuah kapasitor $C_2$, yang sudah diisi ke nilai idealnya, dihubungkan paralel dengannya. Berapa siklus sampai galat awalnya tinggal 0.1%, kalau $C_1 = 4C_2$? ¦ **Switched-capacitor CMFB.** A capacitor $C_1$ stores the difference between the output average and the gate voltage of the current source. In every cycle a capacitor $C_2$, charged to the ideal value, is connected in parallel with it. How many cycles does it take until 0.1% of the initial error is left, if $C_1 = 4C_2$?
. **Langkah 1: satu siklus.** Muatan keduanya terbagi, sehingga galat yang baru $\frac{C_1}{C_1+C_2} = 0.8$ kali galat yang lama. ¦ **Step 1: one cycle.** The two share their charge, so the new error is $\frac{C_1}{C_1+C_2} = 0.8$ times the old one.
. **Langkah 2: banyaknya siklus.** $0.8^n<10^{-3}$ memberi $n = \frac{\ln1000}{\ln1.25} = 30.96$, sehingga 31 siklus. $\blacksquare$ ¦ **Step 2: the number of cycles.** $0.8^n<10^{-3}$ gives $n = \frac{\ln1000}{\ln1.25} = 30.96$, so 31 cycles. $\blacksquare$
. **Artinya.** $C_2$ yang lebih besar mempercepatnya, tetapi juga membebani op-ampnya. ¦ **What it means.** A larger $C_2$ makes this faster, but it also loads the op-amp.
}
? Harmonik mana yang tersisa di rangkaian diferensial yang ideal? ¦ Which harmonics remain in an ideal differential circuit?
+ Hanya yang ganjil ¦ Only the odd ones
- Hanya yang genap ¦ Only the even ones
- Semuanya, tetapi lebih kecil ¦ All of them, but smaller
- Tidak ada ¦ None
^ Selisih kedua keluarannya adalah fungsi ganjil. ¦ The difference of the two outputs is an odd function.
? Mengapa umpan balik di luar op-amp tidak bisa menjaga mode bersamanya? ¦ Why can the feedback around the op-amp not hold the common mode?
+ Karena ia hanya merasakan selisih kedua keluaran ¦ Because it senses only the difference of the outputs
- Karena ia terlalu lambat ¦ Because it is too slow
- Karena penguatannya terlalu kecil ¦ Because its gain is too small
- Karena ia dibuat dari resistor ¦ Because it is made of resistors
^ Karena itu diperlukan loop yang kedua. ¦ This is why a second loop is needed.
? Selisih arusnya $\Delta I = 2$ µA, $G_c = 1$ mS, dan $R_o$ sangat besar. Berapa pergeseran mode bersamanya? ¦ The current error is $\Delta I = 2$ µA, $G_c = 1$ mS, and $R_o$ is very large. What is the shift of the common mode?
+ 2 mV
- 0.5 mV
- 20 mV
- 2 V
^ $\frac{\Delta I}{G_c}$.
? Rangkaian diferensial dan rangkaian satu sisi punya daya dan kapasitansi total yang sama. Bagaimana SNR termal keduanya? ¦ A differential and a single-ended circuit have the same total power and capacitance. How do their thermal SNRs compare?
+ Sama ¦ They are equal
- Diferensial 3 dB lebih baik ¦ Differential is 3 dB better
- Diferensial 6 dB lebih baik ¦ Differential is 6 dB better
- Diferensial 3 dB lebih buruk ¦ Differential is 3 dB worse
^ Daya sinyal dan daya deraunya sama-sama empat kali. ¦ Signal power and noise power are both four times larger.
? Mengapa CMFB dengan resistor sering dihindari? ¦ Why is CMFB with resistors often avoided?
+ Karena menurunkan penguatannya ¦ Because it lowers the gain
- Karena menambah harmonik genap ¦ Because it adds even harmonics
- Karena memerlukan clock ¦ Because it needs a clock
- Karena membalik fasenya ¦ Because it inverts the phase
^ Hambatannya paralel dengan $R_o$. ¦ Its resistance is in parallel with $R_o$.
? Gangguan 50 mV masuk ke kedua kawat, dengan perbedaan 0.4%. Berapa yang tersisa di selisihnya? ¦ Interference of 50 mV enters both wires, with a difference of 0.4%. How much remains in the difference signal?
+ 0.2 mV
- 50 mV
- 2 mV
- 0 mV
^ $50\cdot0.004$.
`),
];
