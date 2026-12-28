// Digital IC design 1–6: the CMOS inverter, delay, power, static gates, pass transistors, dynamic logic. Notation: ../notation.js.
// Example technology of the course: 1 V supply, V_T = 0.3 V; a unit inverter (NMOS 1, PMOS 2) has τ = 3RC = 3 ps.
import { lesson } from '../notation.js';

export const IC_GATES = [
lesson('ic-inverter', 'ic-gerbang', 'Inverter CMOS sampai ke kurvanya ¦ The CMOS inverter down to its curve', 'Bab ini menghitung kurva inverter dari kedua transistornya: di mana ia beralih, berapa margin deraunya, dan serendah apa tegangan catunya boleh dibuat. ¦ This chapter computes the curve of an inverter from its two transistors: where it switches, how much noise margin it has, and how low its supply may be.', String.raw`
. Inverter adalah gerbang logika yang paling sederhana: masukan 0 menjadi 1, dan masukan 1 menjadi 0. Di bab [abstraksi digital](#/electronics/lessons/el-abstraksi) kita menerima kurvanya begitu saja. Sekarang kita menghitungnya dari dua transistor. ¦ An inverter is the simplest logic gate: an input 0 becomes 1, and an input 1 becomes 0. In the chapter on [the digital abstraction](#/electronics/lessons/el-abstraksi) we accepted its curve as given. Now we compute it from two transistors.
. Kita mengingat kembali tiga hal tentang [MOSFET](#/electronics/lessons/dv-mosfet). Transistor NMOS menghantar kalau tegangan gerbang ke source $v_{GS}$ melebihi **tegangan ambang** $V_T$. Dalam keadaan **jenuh** (drain cukup tinggi, $v_{DS}\ge v_{GS}-V_T$) arusnya $\frac k2(v_{GS}-V_T)^2$. Di daerah **triode** (drain rendah) arusnya $k\left[(v_{GS}-V_T)v_{DS}-\frac{v_{DS}^2}2\right]$. Tetapan $k$ sebanding dengan lebar transistor dan mobilitas pembawanya. PMOS bekerja sama dengan semua tanda dibalik. ¦ We recall three facts about the [MOSFET](#/electronics/lessons/dv-mosfet). An NMOS conducts when its gate-to-source voltage $v_{GS}$ exceeds the **threshold voltage** $V_T$. In **saturation** (a drain high enough, $v_{DS}\ge v_{GS}-V_T$) its current is $\frac k2(v_{GS}-V_T)^2$. In the **triode** region (a low drain) it is $k\left[(v_{GS}-V_T)v_{DS}-\frac{v_{DS}^2}2\right]$. The constant $k$ is proportional to the width of the transistor and the mobility of its carriers. A PMOS works the same with all signs reversed.
. Di seluruh bagian ini kita memakai teknologi contoh yang sama: tegangan catu $V = 1$ V dan $V_T = 0.3$ V, baik untuk NMOS maupun untuk PMOS (nilai mutlaknya). ¦ Throughout this part we use the same example technology: a supply voltage $V = 1$ V and $V_T = 0.3$ V, for the NMOS as well as for the PMOS (in absolute value).
@ skema/elCmos Inverter CMOS. NMOS menarik keluaran ke bawah, PMOS menariknya ke atas. Dalam keadaan diam arus keduanya harus sama. ¦ The CMOS inverter. The NMOS pulls the output down, the PMOS pulls it up. At rest their currents must be equal.
# Titik ambang ¦ The switching threshold
: Kurva transfer ¦ Transfer curve :: grafik tegangan keluaran $v_o$ terhadap tegangan masukan $v_i$ dalam keadaan diam. ¦ the graph of the output voltage $v_o$ against the input voltage $v_i$ at rest.
: Titik ambang $V_M$ ¦ Switching threshold $V_M$ :: tegangan masukan yang membuat keluaran sama dengan masukannya, $v_o=v_i=V_M$. Di bawahnya keluarannya tinggi, di atasnya rendah. ¦ the input voltage at which the output equals the input, $v_o=v_i=V_M$. Below it the output is high, above it low.
{! Dengan hukum kuadrat, titik ambang inverter CMOS adalah $V_M = \frac{V_T + r(V - V_T)}{1+r}$ dengan $r = \sqrt{k_p/k_n}$, yaitu akar perbandingan kekuatan PMOS dan NMOS. ¦ With the square law, the switching threshold of a CMOS inverter is $V_M = \frac{V_T + r(V - V_T)}{1+r}$ with $r = \sqrt{k_p/k_n}$, the root of the ratio of PMOS to NMOS strength.
. **Asumsi:** kanalnya panjang, $V > 2V_T$, dan pengaruh $v_{DS}$ pada arus jenuh diabaikan. ¦ **Assumption:** long channels, $V > 2V_T$, and no effect of $v_{DS}$ on the saturation current.
. **Langkah 1: daerah kerja.** Di $v_o = v_i$ drain setiap transistor bertegangan sama dengan gerbangnya. Jadi $v_{DS}=v_{GS}$, yang lebih besar daripada $v_{GS}-V_T$, dan keduanya **jenuh**. ¦ **Step 1: the region of operation.** At $v_o = v_i$ the drain of each transistor is at the voltage of its gate. So $v_{DS}=v_{GS}$, which exceeds $v_{GS}-V_T$, and both are **saturated**.
. **Langkah 2: samakan arusnya.** Tidak ada arus yang keluar ke beban, sehingga arus PMOS sama dengan arus NMOS: ¦ **Step 2: equate the currents.** No current leaves for the load, so the PMOS current equals the NMOS current:
= \tfrac{k_n}2(V_M-V_T)^2 = \tfrac{k_p}2(V-V_M-V_T)^2\ \Rightarrow\ V_M - V_T = r\,(V-V_M-V_T)
. **Langkah 3.** Persamaan ini linear dalam $V_M$. Selesaikan. $\blacksquare$ ¦ **Step 3.** This equation is linear in $V_M$. Solve it. $\blacksquare$
. **Artinya.** Kalau kedua transistor sama kuat, $r=1$ dan $V_M=\frac V2$. PMOS yang lebih kuat menggeser $V_M$ ke atas. ¦ **What it means.** If the two are equally strong, $r=1$ and $V_M=\frac V2$. A stronger PMOS shifts $V_M$ upwards.
. **Batas berlakunya:** di kanal pendek kecepatan pembawanya jenuh, dan arusnya sebanding dengan $(v-V_T)^{\alpha}$ dengan $\alpha\approx1.3$. Rumusnya tetap berlaku dengan $r = (k_p/k_n)^{1/\alpha}$, sehingga $V_M$ lebih peka terhadap lebar transistornya. ¦ **Where it stops:** in short channels the carrier velocity saturates and the current goes as $(v-V_T)^{\alpha}$ with $\alpha\approx1.3$. The formula still holds with $r = (k_p/k_n)^{1/\alpha}$, so $V_M$ is more sensitive to the widths.
}
{= Sebuah PMOS dibuat selebar NMOS, padahal mobilitas hole setengah dari mobilitas elektron. Di mana $V_M$? ¦ A PMOS is made as wide as the NMOS, although the mobility of holes is half that of electrons. Where is $V_M$?
. **Hitungannya.** $r = \sqrt{0.5} = 0.707$, sehingga $V_M = \frac{0.3+0.707\cdot0.7}{1.707} = 0.466$ V. ¦ **The calculation.** $r = \sqrt{0.5} = 0.707$, so $V_M = \frac{0.3+0.707\cdot0.7}{1.707} = 0.466$ V.
. **Artinya.** Titik ambangnya hanya bergeser 34 mV dari tengah, karena pengaruh kekuatannya melewati akar kuadrat. Banyak pustaka sel memang memakai PMOS yang sempit untuk menghemat kapasitansi. ¦ **What it means.** The threshold is only 34 mV off centre, because the strengths enter through a square root. Many cell libraries do use narrow PMOS transistors to save capacitance.
}
& ic-vtc Kurva transfer dan arus yang mengalir dari catu ke ground. Geser kekuatan PMOS terhadap NMOS. ¦ The transfer curve and the current that flows from supply to ground. Slide the strength of the PMOS relative to the NMOS.
# Margin derau ¦ Noise margins
. Tegangan di kawat tidak pernah tepat 0 atau $V$. Kita ingin tahu berapa besar gangguan yang masih boleh ada sebelum gerbang berikutnya salah membaca. ¦ The voltage on a wire is never exactly 0 or $V$. We want to know how large a disturbance may be before the next gate reads it wrongly.
: $V_{IL}$ dan $V_{IH}$ ¦ $V_{IL}$ and $V_{IH}$ :: masukan tertinggi yang masih dibaca sebagai 0, dan masukan terendah yang masih dibaca sebagai 1. Keduanya diambil di titik kurva transfer yang kemiringannya $-1$, karena di antaranya gangguan diperkuat. ¦ the highest input still read as 0, and the lowest input still read as 1. Both are taken where the slope of the transfer curve is $-1$, because between them disturbances are amplified.
: Margin derau $NM$ ¦ Noise margin $NM$ :: gangguan terbesar yang masih boleh ditambahkan: $NM_L=V_{IL}-V_{OL}$ untuk 0 dan $NM_H=V_{OH}-V_{IH}$ untuk 1. $V_{OL}$ dan $V_{OH}$ adalah keluaran rendah dan tinggi. ¦ the largest disturbance that may still be added: $NM_L=V_{IL}-V_{OL}$ for a 0 and $NM_H=V_{OH}-V_{IH}$ for a 1. $V_{OL}$ and $V_{OH}$ are the low and high outputs.
{! Inverter setangkup ($k_n = k_p$) punya $V_{IL} = \frac{3V+2V_T}8$ dan $V_{IH} = V - V_{IL}$. ¦ A symmetric inverter ($k_n = k_p$) has $V_{IL} = \frac{3V+2V_T}8$ and $V_{IH} = V - V_{IL}$.
. **Asumsi:** hukum kuadrat berlaku. Di dekat $V_{IL}$ keluarannya masih tinggi, sehingga NMOS jenuh dan PMOS berada di daerah triode. ¦ **Assumption:** the square law holds. Near $V_{IL}$ the output is still high, so the NMOS is saturated and the PMOS is in triode.
. **Langkah 1: samakan arusnya.** Tulis $y = V - v_o$, yaitu tegangan di PMOS. Maka ¦ **Step 1: equate the currents.** Write $y = V - v_o$, the voltage across the PMOS. Then
= \tfrac12(v_i-V_T)^2 = (V-v_i-V_T)\,y - \tfrac12y^2
. **Langkah 2: pakai kemiringannya.** Turunkan kedua ruas terhadap $v_i$. Kemiringan $-1$ berarti $\frac{dy}{dv_i} = 1$. Hasilnya $v_i - V_T = -y + (V-v_i-V_T) - y$, sehingga $y = \frac V2 - v_i$. ¦ **Step 2: use the slope.** Differentiate both sides by $v_i$. A slope of $-1$ means $\frac{dy}{dv_i} = 1$. The result is $v_i - V_T = -y + (V-v_i-V_T) - y$, so $y = \frac V2 - v_i$.
. **Langkah 3: masukkan kembali.** Suku kuadratnya saling menghapus, dan tersisa $v_i(V-2V_T) = \frac18(3V+2V_T)(V-2V_T)$. Bagi dengan $V-2V_T$. ¦ **Step 3: substitute back.** The squares cancel, leaving $v_i(V-2V_T) = \frac18(3V+2V_T)(V-2V_T)$. Divide by $V-2V_T$.
. **Langkah 4: $V_{IH}$.** Kalau peran kedua transistor ditukar, setiap tegangan $v$ menjadi $V-v$. Jadi $V_{IH}=V-V_{IL}$. $\blacksquare$ ¦ **Step 4: $V_{IH}$.** Exchanging the roles of the two transistors turns every voltage $v$ into $V-v$. So $V_{IH}=V-V_{IL}$. $\blacksquare$
. **Artinya.** Ambang yang lebih tinggi menaikkan $V_{IL}$, sehingga marginnya lebih besar. ¦ **What it means.** A higher threshold raises $V_{IL}$, and so the margin grows.
. **Batas berlakunya:** untuk $V < 2V_T$ kedua transistor tidak pernah menghantar bersama, dan kurvanya punya langkah yang tegak. Hukum kuadrat juga memberi penguatan tak hingga di tengah. Penguatan yang sebenarnya $-g_m r_o$, dengan $g_m$ transkonduktansi dan $r_o$ hambatan keluaran kedua transistor bersama-sama. ¦ **Where it stops:** for $V < 2V_T$ the two transistors never conduct together, and the curve has a vertical step. The square law also gives infinite gain in the middle. The true gain is $-g_m r_o$, with $g_m$ the transconductance and $r_o$ the output resistance of the two transistors together.
}
{= Berapa margin derau untuk $V = 1$ V dan $V_T = 0.3$ V, kalau keluarannya dihitung di titik berkemiringan $-1$ yang sama? ¦ What are the noise margins for $V = 1$ V and $V_T = 0.3$ V, with the outputs taken at the same points of slope $-1$?
. **Masukannya.** $V_{IL} = 0.45$ V dan $V_{IH} = 0.55$ V. ¦ **The inputs.** $V_{IL} = 0.45$ V and $V_{IH} = 0.55$ V.
. **Keluarannya.** Di $V_{IL}$ $v_o = v_i + \frac V2 = 0.95$ V. Jadi $V_{OH} = 0.95$ V, dan karena simetri $V_{OL} = 0.05$ V. ¦ **The outputs.** At $V_{IL}$ $v_o = v_i + \frac V2 = 0.95$ V. So $V_{OH} = 0.95$ V, and by symmetry $V_{OL} = 0.05$ V.
. **Marginnya.** $0.45-0.05=0.95-0.55 = 0.40$ V di kedua sisi. ¦ **The margins.** $0.45-0.05=0.95-0.55 = 0.40$ V on both sides.
. **Artinya.** Gangguan sampai 40% dari tegangan catu masih diperbaiki. Ambang yang lebih tinggi memperbesar margin ini, tetapi memperkecil arus, sehingga gerbangnya lebih lambat. ¦ **What it means.** Disturbances of up to 40% of the supply are still repaired. A higher threshold widens this margin, but it reduces the current, so the gate is slower.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Titik ambang ¦ Switching threshold | $V_M = \frac{V_T + r(V - V_T)}{1+r}$, $r=\sqrt{k_p/k_n}$ |
| Batas masukan rendah ¦ Limit of a low input | $V_{IL} = \frac{3V+2V_T}8$ |
| Batas masukan tinggi ¦ Limit of a high input | $V_{IH}=V-V_{IL}$ |
| Margin derau ¦ Noise margins | $V_{IL}-V_{OL}$, $V_{OH}-V_{IH}$ |
# Tantangan ¦ Challenges
{ **Tegangan catu terendah.** Di bawah tegangan ambang arus transistor adalah $I_0e^{v_{gs}/nU}(1-e^{-v_{ds}/U})$, dengan $U = \frac{kT}q$ dan $n$ faktor di atas 1 yang menyatakan kelemahan kendali gerbang. Untuk inverter setangkup, buktikan bahwa besar penguatan di $v_i = v_o = \frac V2$ adalah $\frac{e^{V/2U}-1}n$. Berapa $V$ terkecil yang masih memberi gerbang digital? ¦ **The lowest supply.** Below threshold the current of a transistor is $I_0e^{v_{gs}/nU}(1-e^{-v_{ds}/U})$, with $U = \frac{kT}q$ and $n$ a factor above 1 that describes the weakness of the gate's control. For a symmetric inverter, prove that the size of the gain at $v_i = v_o = \frac V2$ is $\frac{e^{V/2U}-1}n$. What is the smallest $V$ that still gives a digital gate?
. **Langkah 1: pengaruh masukan.** Kalau masukannya naik $dv_i$, logaritma arus NMOS naik $\frac{dv_i}{nU}$ dan logaritma arus PMOS turun sama besar. Selisihnya $\frac{2dv_i}{nU}$. ¦ **Step 1: the effect of the input.** If the input rises by $dv_i$, the logarithm of the NMOS current rises by $\frac{dv_i}{nU}$ and that of the PMOS falls as much. The mismatch is $\frac{2dv_i}{nU}$.
. **Langkah 2: pengaruh keluaran.** Keluarannya harus menutup selisih itu. Logaritma arus setiap transistor berubah $\frac{e^{-V/2U}}{U(1-e^{-V/2U})}dv_o = \frac{dv_o}{U(e^{V/2U}-1)}$, dan ada dua transistor. ¦ **Step 2: the effect of the output.** The output has to close that mismatch. The logarithm of each transistor's current changes by $\frac{e^{-V/2U}}{U(1-e^{-V/2U})}dv_o = \frac{dv_o}{U(e^{V/2U}-1)}$, and there are two transistors.
. **Langkah 3.** Samakan keduanya dan bagi: besarnya $\frac{dv_o}{dv_i}=\frac{e^{V/2U}-1}n$. $\blacksquare$ ¦ **Step 3.** Set the two equal and divide: the size of $\frac{dv_o}{dv_i}$ is $\frac{e^{V/2U}-1}n$. $\blacksquare$
. **Langkah 4: syaratnya.** Gerbang digital memerlukan penguatan di atas 1, sehingga $V > 2U\ln(1+n)$. Untuk $n = 1$ pada 300 K batasnya $2U\ln2 = 36$ mV, yang ditemukan Swanson dan Meindl. Dengan $n = 1.4$ dan penguatan 4 diperlukan 98 mV. ¦ **Step 4: the condition.** A digital gate needs a gain above 1, so $V > 2U\ln(1+n)$. For $n = 1$ at 300 K the limit is $2U\ln2 = 36$ mV, found by Swanson and Meindl. With $n = 1.4$ and a gain of 4 one needs 98 mV.
}
{ **Transistor yang tidak kembar.** Tegangan ambang setiap transistor kecil menyebar secara acak dengan simpangan baku $\sigma = 30$ mV. Berapa simpangan baku $V_M$ sebuah inverter setangkup? Margin 0.40 V di atas setara dengan berapa simpangan baku? ¦ **Transistors that are not twins.** The threshold voltage of each small transistor scatters at random with a standard deviation $\sigma = 30$ mV. What is the standard deviation of $V_M$ of a symmetric inverter? How many standard deviations is the 0.40 V margin above?
. **Langkah 1.** Dengan $r = 1$ dan ambang yang berbeda berlaku $V_M = \frac{V_{Tn}+V-V_{Tp}}2$. Variansi kedua ambang dijumlahkan: $\sigma_M = \frac{\sqrt2\cdot30}2 = 21$ mV. ¦ **Step 1.** With $r = 1$ and different thresholds, $V_M = \frac{V_{Tn}+V-V_{Tp}}2$. The variances of the two thresholds add: $\sigma_M = \frac{\sqrt2\cdot30}2 = 21$ mV.
. **Langkah 2.** $\frac{400}{21}$ kira-kira 19 simpangan baku. Sebuah inverter karena itu aman. ¦ **Step 2.** $\frac{400}{21}$ is about 19 standard deviations. An inverter is therefore safe.
. **Artinya.** Yang bermasalah adalah [sel SRAM](#/electronics/lessons/ic-memori). Marginnya jauh lebih kecil, dan jumlahnya di sebuah chip miliaran. ¦ **What it means.** The trouble is the [SRAM cell](#/electronics/lessons/ic-memori). Its margin is much smaller, and a chip contains billions of them.
}
{ **Ambang yang sengaja digeser.** Sinyal dari sebuah chip lama hanya mencapai 0.6 V, sehingga kita menginginkan $V_M = 0.35$ V. Berapa $\frac{k_n}{k_p}$ yang diperlukan? Apa kerugiannya? ¦ **A threshold shifted on purpose.** The signal from an older chip reaches only 0.6 V, so we want $V_M = 0.35$ V. Which $\frac{k_n}{k_p}$ is needed? What does it cost?
. **Langkah 1.** $r = \frac{V_M-V_T}{V-V_M-V_T} = \frac{0.05}{0.35} = \frac17$, sehingga $\frac{k_n}{k_p} = 49$. ¦ **Step 1.** $r = \frac{V_M-V_T}{V-V_M-V_T} = \frac{0.05}{0.35} = \frac17$, so $\frac{k_n}{k_p} = 49$.
. **Langkah 2: kerugiannya.** PMOS-nya sangat lemah, sehingga keluarannya naik sangat lambat. Selain itu pada masukan 0.6 V PMOS masih $V-0.6-V_T = 0.1$ V di atas ambangnya. Kedua transistor lalu menghantar terus, dan arus statis mengalir. ¦ **Step 2: the cost.** The PMOS is very weak, so the output rises very slowly. Also, at an input of 0.6 V the PMOS is still $V-0.6-V_T = 0.1$ V above its threshold. Both transistors then conduct all the time, and a static current flows.
. **Artinya.** Karena itu orang memakai rangkaian penggeser level, bukan inverter yang tidak setangkup. ¦ **What it means.** This is why level shifter circuits are used instead of skewed inverters.
}
? PMOS sebuah inverter setangkup diperlebar 4 kali. Berapa $V_M$ untuk $V = 1$ V dan $V_T = 0.3$ V? ¦ The PMOS of a symmetric inverter is made 4 times wider. What is $V_M$ for $V = 1$ V and $V_T = 0.3$ V?
+ 0.567 V
- 0.5 V
- 0.433 V
- 0.8 V
^ $r = 2$: $\frac{0.3+1.4}3$.
? Di daerah kerja mana kedua transistor berada saat $v_i = v_o= V_M$? ¦ In which region are both transistors when $v_i = v_o= V_M$?
+ Jenuh ¦ Saturation
- Triode
- Mati ¦ Cut-off
- NMOS di triode, PMOS mati ¦ NMOS in triode, PMOS cut off
^ $v_{DS} = v_{GS} > v_{GS}-V_T$.
? Sebuah inverter setangkup punya $V = 1.2$ V dan $V_T = 0.4$ V. Berapa $V_{IL}$? ¦ A symmetric inverter has $V = 1.2$ V and $V_T = 0.4$ V. What is $V_{IL}$?
+ 0.55 V
- 0.60 V
- 0.40 V
- 0.45 V
^ $\frac{3.6+0.8}8$.
? Kapan arus langsung dari catu ke ground paling besar? ¦ When is the direct current from supply to ground largest?
+ Saat masukannya di $V_M$ ¦ When the input is at $V_M$
- Saat masukannya 0 ¦ When the input is 0
- Saat masukannya $V$ ¦ When the input is $V$
- Arusnya selalu sama ¦ It is always the same
^ Pada masukan 0 dan $V$ salah satu transistornya mati. ¦ At an input of 0 or $V$ one of the transistors is off.
? Sebuah inverter dipakai dengan $V < 2V_T$. Berapa arus langsungnya menurut hukum kuadrat? ¦ An inverter is used with $V < 2V_T$. What is its direct current by the square law?
+ Nol untuk semua masukan ¦ Zero for every input
- Paling besar di tengah ¦ Largest in the middle
- Tak hingga ¦ Infinite
- Sama dengan arus nyalanya ¦ Equal to the on current
^ Tidak ada masukan yang membuat kedua transistor menghantar bersama. ¦ No input makes both transistors conduct together.
? Mengapa inverter yang bekerja di bawah ambang memerlukan $V$ sebesar beberapa kali $\frac{kT}q$? ¦ Why does an inverter working below threshold need a $V$ of several times $\frac{kT}q$?
+ Supaya penguatannya di atas 1 ¦ To have a gain above 1
- Supaya kecepatan pembawanya jenuh ¦ To saturate the carrier velocity
- Supaya oksidanya tidak bocor ¦ To keep the oxide from leaking
- Supaya kapasitansinya turun ¦ To lower the capacitance
^ Tanpa penguatan tidak ada [pemulihan level](#/electronics/lessons/el-abstraksi). ¦ Without gain there is no [level restoration](#/electronics/lessons/el-abstraksi).
`),
lesson('ic-tunda', 'ic-gerbang', 'Tunda dan rantai inverter ¦ Delay and the inverter chain', 'Bab ini mengganti transistor dengan satu hambatan supaya tundanya mudah dihitung, lalu mencari cara tercepat untuk menggerakkan beban yang seribu kali lebih besar. ¦ This chapter replaces the transistor by a single resistance so that its delay is easy to compute, then finds the fastest way to drive a load a thousand times larger.', String.raw`
. Keluaran sebuah gerbang tidak berubah seketika. Ia terhubung ke kapasitansi, yaitu gerbang transistor berikutnya dan kawat di antaranya, dan kapasitansi itu harus diisi atau dikosongkan oleh arus transistor yang terbatas. ¦ The output of a gate does not change at once. It is connected to capacitance, namely the gates of the next transistors and the wires in between, and that capacitance has to be charged or emptied by the limited current of a transistor.
: Tunda $t_p$ ¦ Delay $t_p$ :: waktu dari saat masukan mencapai 50% ayunannya sampai keluaran mencapai 50% ayunannya. ¦ the time from the moment the input reaches 50% of its swing until the output reaches 50% of its swing.
. Untuk rangkaian RC tunda itu $0.69RC$ ([transien](#/circuits/lessons/transien)). Transistor bukan resistor, tetapi kita bisa mencari resistor yang memberi tunda yang sama. ¦ For an RC circuit this delay is $0.69RC$ ([transients](#/circuits/lessons/transien)). A transistor is not a resistor, but we can look for the resistor that gives the same delay.
# Satu hambatan pengganti ¦ One equivalent resistance
{! Transistor dengan arus jenuh $I(1+\lambda v)$ yang mengosongkan sebuah simpul dari $V$ ke $\frac V2$ punya hambatan rata-rata $R\approx\frac34\frac VI\left(1-\frac79\lambda V\right)$. Tetapan $\lambda$ menyatakan seberapa kuat arusnya naik dengan tegangan drain $v$. ¦ A transistor with saturation current $I(1+\lambda v)$ that empties a node from $V$ to $\frac V2$ has an average resistance $R\approx\frac34\frac VI\left(1-\frac79\lambda V\right)$. The constant $\lambda$ says how strongly the current rises with the drain voltage $v$.
. **Asumsi:** masukannya berubah seketika, transistornya jenuh sampai $\frac V2$, dan $\lambda V$ kecil. ¦ **Assumption:** the input changes at once, the transistor stays saturated down to $\frac V2$, and $\lambda V$ is small.
. **Langkah 1: rata-ratakan.** Pada tegangan $v$ transistor itu setara dengan hambatan $\frac vi$. Kita mengambil rata-ratanya sepanjang ayunan dari $\frac V2$ sampai $V$, dengan pendekatan $\frac1{1+\lambda v}\approx1-\lambda v$: ¦ **Step 1: average.** At a voltage $v$ the transistor is equivalent to a resistance $\frac vi$. We take its average over the swing from $\frac V2$ to $V$, with the approximation $\frac1{1+\lambda v}\approx1-\lambda v$:
= R = \frac2V\int_{V/2}^V\frac{v\,(1-\lambda v)}I\,dv = \frac2{VI}\left[\frac38V^2-\frac7{24}\lambda V^3\right] = \frac34\frac VI\left(1-\frac79\lambda V\right)\qquad\blacksquare
. **Artinya.** Dengan $R$ ini tundanya $t_p = 0.69\,RC$, seperti rangkaian RC biasa. Hambatan itu sebanding dengan $\frac1I$, sehingga transistor yang dua kali lebih lebar punya $R$ setengahnya. ¦ **What it means.** With this $R$ the delay is $t_p = 0.69\,RC$, as for an ordinary RC circuit. The resistance goes as $\frac1I$, so a transistor twice as wide has half the $R$.
. **Batas berlakunya:** ini sebuah rata-rata, bukan persamaan geraknya. Masukan yang berubah perlahan menambah tunda. Untuk beberapa transistor yang seri kita memerlukan [tunda Elmore](#/electronics/lessons/ic-statis). ¦ **Where it stops:** this is an average, not the equation of motion. An input that changes slowly adds delay. For several transistors in series we need the [Elmore delay](#/electronics/lessons/ic-statis).
}
{= Sebuah transistor punya $V = 1$ V, $I = 60$ µA, dan $\lambda = 0.1$ /V, dengan beban $C = 2$ fF. Bandingkan perkiraan ini dengan integral yang tepat. ¦ A transistor has $V = 1$ V, $I = 60$ µA and $\lambda = 0.1$ /V, with a load $C = 2$ fF. Compare this estimate with the exact integral.
. **Perkiraannya.** $R = \frac{0.75}{60\ \mu}\cdot0.922 = 11.5$ kΩ, sehingga $t_p = 15.9$ ps. ¦ **The estimate.** $R = \frac{0.75}{60\ \mu}\cdot0.922 = 11.5$ kΩ, so $t_p = 15.9$ ps.
. **Yang tepat.** $t_p = C\int\frac{dv}i = 15.5$ ps. ¦ **The exact value.** $t_p = C\int\frac{dv}i = 15.5$ ps.
. **Artinya.** Bedanya 3%, cukup teliti untuk memilih ukuran transistor dengan tangan. ¦ **What it means.** The two differ by 3%, which is precise enough to choose transistor sizes by hand.
}
# Satuan $\tau$ ¦ The unit $\tau$
. Sekarang perbesar sebuah inverter $s$ kali, dengan melebarkan semua transistornya. $R$ dibagi $s$, dan semua kapasitansinya dikalikan $s$. Kapasitansi itu ada dua: kapasitansi masukan $C_{in}$ dan kapasitansi keluarannya sendiri. Tundanya lalu hanya bergantung pada **perbandingan** beban dengan kapasitansi masukannya: ¦ Now enlarge an inverter $s$ times by widening all its transistors. $R$ is divided by $s$, and all its capacitances are multiplied by $s$. There are two of these: the input capacitance $C_{in}$ and the inverter's own output capacitance. The delay then depends only on the **ratio** of the load to the input capacitance:
= t = \tau\,(f + p),\qquad f=\frac{C_L}{C_{in}},\quad \tau = 3RC
: Fanout elektris $f$ ¦ Electrical fanout $f$ :: perbandingan kapasitansi beban $C_L$ dengan kapasitansi masukan gerbangnya. ¦ the ratio of the load capacitance $C_L$ to the input capacitance of the gate.
: Tunda parasitik $p$ ¦ Parasitic delay $p$ :: tunda yang tetap ada tanpa beban, karena kapasitansi keluaran gerbang itu sendiri, dalam satuan $\tau$. ¦ the delay that remains without any load, due to the output capacitance of the gate itself, in units of $\tau$.
. Di rumus itu $R$ dan $C$ milik NMOS berukuran satu, dan faktor 0.69 sudah dimasukkan ke dalam $R$. **Inverter satuan** punya NMOS selebar 1 dan PMOS selebar 2, karena hole kira-kira dua kali lebih lambat. Jadi $C_{in} = 3C$. Kapasitansi keluarannya kira-kira sama besar, sehingga $p = 1$. ¦ In that formula $R$ and $C$ belong to an NMOS of size one, with the factor 0.69 already absorbed in $R$. A **unit inverter** has an NMOS of width 1 and a PMOS of width 2, because holes are about twice as slow. So $C_{in} = 3C$. Its output capacitance is about the same, so $p = 1$.
. Teknologi contoh kita punya $\tau = 3$ ps. Inverter yang menggerakkan empat inverter yang sama (disebut FO4, fanout of 4) memerlukan $3(4+1) = 15$ ps. FO4 sering dipakai sebagai satuan untuk membandingkan kecepatan rangkaian. ¦ Our example technology has $\tau = 3$ ps. An inverter driving four copies of itself (called FO4, fanout of 4) needs $3(4+1) = 15$ ps. FO4 is often used as a unit to compare the speed of circuits.
# Rantai terbaik ¦ The best chain
. Kadang satu gerbang kecil harus menggerakkan beban yang sangat besar, misalnya kabel ke luar chip. Kalau dilakukan langsung, tundanya sangat lama. Lebih baik kita memasang beberapa inverter berturut-turut yang makin besar. Berapa inverter, dan sebesar apa? ¦ Sometimes one small gate has to drive a very large load, for example a wire leaving the chip. Doing this directly takes very long. It is better to insert several inverters in a row, each larger than the last. How many, and how large?
{! Untuk beban $F$ kali kapasitansi masukan, rantai $N$ inverter yang tercepat membesar dengan perbandingan yang **tetap**, $f = F^{1/N}$. Perbandingan terbaiknya memenuhi $f(\ln f - 1) = p$. ¦ For a load $F$ times the input capacitance, the fastest chain of $N$ inverters grows by a **constant** ratio, $f = F^{1/N}$. The best ratio satisfies $f(\ln f - 1) = p$.
. **Asumsi:** setiap tahap punya tunda $\tau(f+p)$, dan $N$ boleh berupa pecahan untuk sementara. ¦ **Assumption:** every stage has a delay $\tau(f+p)$, and $N$ may be fractional for the moment.
. **Langkah 1: perbandingan yang sama.** Hasil kali $f_1f_2\cdots f_N = F$ tetap. Menurut ketaksamaan rata-rata aritmetika dan geometri $\sum f_i\ge N F^{1/N}$, dan keduanya sama hanya kalau semua $f_i$ sama. ¦ **Step 1: equal ratios.** The product $f_1f_2\cdots f_N = F$ is fixed. By the inequality of arithmetic and geometric means $\sum f_i\ge N F^{1/N}$, with equality only if all $f_i$ are equal.
. **Langkah 2: banyaknya tahap.** Dengan $N = \frac{\ln F}{\ln f}$ tundanya $\tau\ln F\,\frac{f+p}{\ln f}$. Turunannya terhadap $f$ nol kalau $\ln f = \frac{f+p}f$, yaitu $f(\ln f-1) = p$. $\blacksquare$ ¦ **Step 2: the number of stages.** With $N = \frac{\ln F}{\ln f}$ the delay is $\tau\ln F\,\frac{f+p}{\ln f}$. Its derivative with respect to $f$ vanishes when $\ln f = \frac{f+p}f$, that is $f(\ln f-1) = p$. $\blacksquare$
. **Artinya.** Untuk $p = 0$ perbandingan terbaiknya $f = e$, dan untuk $p = 1$ $f = 3.59$. Minimumnya landai, sehingga orang memakai 4. ¦ **What it means.** For $p = 0$ the best ratio is $f = e$, and for $p = 1$ it is $f = 3.59$. The minimum is flat, so people use 4.
. **Batas berlakunya:** kawat di antara tahap menambah beban yang tidak ikut membesar. Selain itu yang dicari di sini hanya waktu terpendek, bukan energi terkecil. ¦ **Where it stops:** the wires between stages add load that does not scale. Also, only the shortest time is sought here, not the least energy.
}
& ic-rantai Tunda terhadap banyaknya tahap. Geser perbandingan bebannya. ¦ Delay against the number of stages. Slide the load ratio.
{= Inverter satuan harus menggerakkan beban 1000 kali kapasitansi masukannya. Berapa tahap yang terbaik, dan berapa tundanya? ¦ A unit inverter must drive a load 1000 times its input capacitance. How many stages are best, and what is the delay?
. **Banyaknya tahap.** $\frac{\ln1000}{\ln3.59} = 5.4$, sehingga kita mencoba 5 dan 6. ¦ **The number of stages.** $\frac{\ln1000}{\ln3.59} = 5.4$, so we try 5 and 6.
. **Tundanya.** $N = 5$: $5(3.98+1) = 24.9$, yaitu 74.7 ps. $N = 6$: 74.9 ps. ¦ **The delay.** $N = 5$: $5(3.98+1) = 24.9$, which is 74.7 ps. $N = 6$: 74.9 ps.
. **Artinya.** Tanpa rantai tundanya $1001\tau = 3$ ns, empat puluh kali lebih lama. ¦ **What it means.** Without a chain the delay is $1001\tau = 3$ ns, forty times longer.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Hambatan pengganti ¦ Equivalent resistance | $\frac34\frac VI\left(1-\frac79\lambda V\right)$ |
| Tunda satu inverter ¦ Delay of one inverter | $\tau(f+p)$, $\tau=3RC$ |
| Perbandingan antartahap ¦ Ratio between stages | $F^{1/N}$ |
| Perbandingan terbaik ¦ Best ratio | $f(\ln f-1)=p$ |
# Tantangan ¦ Challenges
{ **Harga kecepatan.** Bandingkan rantai 5 tahap dan 3 tahap untuk $F = 1000$. Hitung waktunya, dan jumlah kapasitansi masukan semua inverternya sebagai ukuran luas dan energi. Mana yang sebaiknya dipakai? ¦ **The price of speed.** Compare chains of 5 and 3 stages for $F = 1000$. Compute their delays, and the total input capacitance of all inverters as a measure of area and energy. Which one should be used?
. **Langkah 1: kapasitansinya.** Kapasitansi masukannya membentuk deret geometri dengan jumlah $\frac{F-1}{f-1}$. Lima tahap: $\frac{999}{2.98} = 335$. Tiga tahap, dengan $f = 10$: $\frac{999}9 = 111$. ¦ **Step 1: the capacitance.** The input capacitances form a geometric series with sum $\frac{F-1}{f-1}$. Five stages: $\frac{999}{2.98} = 335$. Three stages, with $f = 10$: $\frac{999}9 = 111$.
. **Langkah 2: tundanya.** 74.7 ps dan 99 ps. ¦ **Step 2: the delays.** 74.7 ps and 99 ps.
. **Langkah 3: pilihannya.** Tiga tahap memakai sepertiga kapasitansi dan hanya 32% lebih lambat. Kecuali jalur ini menentukan frekuensi clock, pilih tiga. $\blacksquare$ ¦ **Step 3: the choice.** Three stages use a third of the capacitance and are only 32% slower. Unless this path sets the clock frequency, choose three. $\blacksquare$
. **Artinya.** Titik tercepat hampir selalu boros energi. Di sana turunan tundanya nol, sehingga tambahan energi terakhir hampir tidak mempercepat apa pun. ¦ **What it means.** The fastest point almost always wastes energy. There the derivative of the delay is zero, so the last bit of energy hardly speeds up anything.
}
{ **Tegangan catu dan tunda.** Arus transistor sebanding dengan $(V-V_T)^{1.3}$. Berapa kali lebih lambat sebuah gerbang pada 0.8 V dan 0.6 V dibandingkan dengan pada 1 V? Mengapa tundanya menjadi sangat besar di dekat $V_T$? ¦ **Supply voltage and delay.** The current of a transistor goes as $(V-V_T)^{1.3}$. How many times slower is a gate at 0.8 V and at 0.6 V than at 1 V? Why does the delay become very large near $V_T$?
. **Langkah 1.** Muatannya $CV$ dan arusnya $(V-V_T)^{1.3}$, sehingga $t\propto\frac V{(V-V_T)^{1.3}}$. Hasilnya 1.24 kali dan 1.81 kali. ¦ **Step 1.** The charge is $CV$ and the current goes as $(V-V_T)^{1.3}$, so $t\propto\frac V{(V-V_T)^{1.3}}$. This gives 1.24 and 1.81 times.
. **Langkah 2.** Di dekat $V_T$ arusnya sebanding dengan pangkat dari sebuah **selisih** yang menuju nol, sedangkan muatan yang harus dipindahkan tidak menuju nol. Di bawah $V_T$ arusnya turun secara eksponensial, dan setiap 100 mV memperlambat gerbang kira-kira sepuluh kali. $\blacksquare$ ¦ **Step 2.** Near $V_T$ the current goes as a power of a **difference** that tends to zero, while the charge to be moved does not. Below $V_T$ the current falls exponentially, and every 100 mV slows the gate about ten times. $\blacksquare$
}
{ **Osilator cincin.** Sejumlah $N$ inverter ($N$ ganjil) disambung melingkar. Buktikan bahwa rangkaian ini berosilasi dengan frekuensi $\frac1{2N\tau(1+p)}$, dan hitung untuk $N = 101$. Untuk apa pabrik menaruh rangkaian seperti ini di setiap wafer? ¦ **The ring oscillator.** $N$ inverters ($N$ odd) are connected in a loop. Prove that this circuit oscillates at a frequency $\frac1{2N\tau(1+p)}$, and evaluate it for $N = 101$. Why do factories put such a circuit on every wafer?
. **Langkah 1.** Satu perubahan memerlukan $N$ tunda untuk kembali ke titik asalnya, dan karena $N$ ganjil ia kembali terbalik. Satu periode penuh karena itu memerlukan dua putaran. Setiap inverter menggerakkan satu inverter yang sama, sehingga $f = 1$. $\blacksquare$ ¦ **Step 1.** A change takes $N$ delays to return to where it started, and since $N$ is odd it returns inverted. One full period therefore takes two laps. Each inverter drives one equal inverter, so $f = 1$. $\blacksquare$
. **Langkah 2.** $\frac1{202\cdot6\ \text{ps}} = 825$ MHz. ¦ **Step 2.** $\frac1{202\cdot6\ \text{ps}} = 825$ MHz.
. **Artinya.** Setelah dibagi dengan pencacah, frekuensi itu bisa diukur dengan alat yang murah. Hasilnya langsung menunjukkan apakah transistor di wafer itu cepat atau lambat. ¦ **What it means.** After division by a counter, that frequency can be measured with cheap equipment. It shows at once whether the transistors on that wafer are fast or slow.
}
? Semua transistor sebuah inverter diperlebar dua kali, dengan beban yang sama. Apa yang terjadi pada $f$ dan $p$? ¦ All transistors of an inverter are made twice as wide, with the same load. What happens to $f$ and $p$?
+ $f$ menjadi setengah, $p$ tetap ¦ $f$ halves, $p$ is unchanged
- Keduanya menjadi setengah ¦ Both halve
- $f$ tetap, $p$ menjadi setengah ¦ $f$ is unchanged, $p$ halves
- Keduanya menjadi dua kali ¦ Both double
^ Kapasitansi keluarannya sendiri ikut membesar. ¦ Its own output capacitance grows along.
? Dengan $\tau = 3$ ps dan $p = 1$, berapa tunda inverter yang menggerakkan 9 inverter yang sama besar? ¦ With $\tau = 3$ ps and $p = 1$, what is the delay of an inverter driving 9 copies of itself?
+ 30 ps
- 27 ps
- 12 ps
- 9 ps
^ $3(9+1)$.
? Sebuah rantai punya $F = 64$ dan $N = 3$. Berapa perbandingan terbaik di setiap tahap? ¦ A chain has $F = 64$ and $N = 3$. What is the best ratio per stage?
+ 4
- 21.3
- 8
- 2.67
^ $64^{1/3}$.
? Tunda parasitik $p$ lebih besar. Apa yang terjadi pada rantai terbaiknya? ¦ The parasitic delay $p$ is larger. What happens to the best chain?
+ $f$ lebih besar dan tahapnya lebih sedikit ¦ $f$ is larger and there are fewer stages
- $f$ lebih kecil dan tahapnya lebih banyak ¦ $f$ is smaller and there are more stages
- $f$ tetap $e$ ¦ $f$ stays at $e$
- $f$ tetap 1 ¦ $f$ stays at 1
^ Setiap tahap tambahan menambah $p$. ¦ Every extra stage adds another $p$.
? Rantai terbaik punya 5 tahap, tetapi sinyalnya tidak boleh terbalik. Berapa tahap yang sebaiknya dipakai? ¦ The best chain has 5 stages, but the signal must not be inverted. How many stages should be used?
+ 4 atau 6 tahap ¦ 4 or 6 stages
- Tetap 5 tahap ¦ Still 5 stages
- 1 tahap ¦ 1 stage
- 10 tahap ¦ 10 stages
^ Minimumnya landai, sehingga kerugiannya kecil. ¦ The minimum is flat, so the loss is small.
? Arus jenuh transistor naik 20%, dengan $V$ dan $C$ yang tetap. Apa yang terjadi pada tundanya? ¦ The saturation current of a transistor rises 20%, with $V$ and $C$ unchanged. What happens to the delay?
+ Turun 17% ¦ It falls 17%
- Turun 20% ¦ It falls 20%
- Turun 31% ¦ It falls 31%
- Tetap ¦ It is unchanged
^ $\frac1{1.2}$.
`),
lesson('ic-daya', 'ic-gerbang', 'Daya: ke mana energinya pergi ¦ Power: where the energy goes', 'Bab ini memisahkan daya sebuah chip menjadi tiga bagian, yaitu pengalihan, hubung singkat, dan bocor, lalu mencari tegangan yang memberi energi terkecil per operasi. ¦ This chapter splits the power of a chip into three parts, switching, short-circuit and leakage, and finds the voltage with the least energy per operation.', String.raw`
. Daya menentukan berapa lama baterai bertahan dan seberapa panas chipnya. Di bab [energi komputasi](#/electronics/lessons/el-daya) kita membuktikan bahwa setiap kali sebuah keluaran naik, catu memberikan energi $CV^2$, dengan $C$ kapasitansi yang diisi dan $V$ tegangan catu. Sekarang kita menghitung daya untuk seluruh chip. ¦ Power decides how long a battery lasts and how hot a chip gets. In the chapter on [the energy of computing](#/electronics/lessons/el-daya) we proved that every time an output rises, the supply delivers an energy $CV^2$, with $C$ the capacitance charged and $V$ the supply voltage. Now we compute the power of a whole chip.
: Aktivitas $\alpha$ ¦ Activity $\alpha$ :: peluang bahwa sebuah simpul **naik** dari 0 ke 1 dalam satu siklus clock. ¦ the probability that a node **rises** from 0 to 1 in one clock cycle.
: Daya pengalihan ¦ Switching power :: daya untuk mengisi dan mengosongkan kapasitansi, $\alpha\,CV^2f$, dengan $f$ frekuensi clock. ¦ the power to charge and empty the capacitances, $\alpha\,CV^2f$, with $f$ the clock frequency.
: Daya hubung singkat $P_{hs}$ ¦ Short-circuit power $P_{hs}$ :: daya yang terbuang saat masukan sedang berubah, ketika kedua transistor sejenak menghantar bersama. ¦ the power wasted while the input is changing, when both transistors conduct together for a moment.
: Arus bocor $I_{b}$ ¦ Leakage current $I_{b}$ :: arus kecil yang tetap mengalir lewat transistor yang mati. ¦ the small current that keeps flowing through transistors that are off.
. Daya totalnya jumlah dari ketiganya: ¦ The total power is the sum of the three:
= P = \alpha\,CV^2f + P_{hs} + V\,I_{b}
# Aktivitas ¦ Activity
{= Masukan sebuah gerbang acak dan bebas, masing-masing 1 dengan peluang $\frac12$. Berapa aktivitas NAND 2 masukan dan XOR 2 masukan? ¦ The inputs of a gate are random and independent, each 1 with probability $\frac12$. What is the activity of a 2-input NAND and of a 2-input XOR?
. **Rumusnya.** Sebut $p$ peluang keluarannya 1. Simpulnya naik kalau sekarang 0 dan di siklus berikutnya 1. Karena siklusnya bebas, $\alpha = (1-p)p$. ¦ **The formula.** Call $p$ the probability that the output is 1. The node rises if it is 0 now and 1 in the next cycle. Since cycles are independent, $\alpha = (1-p)p$.
. **NAND.** Keluarannya 0 hanya kalau kedua masukan 1, sehingga $p = \frac34$ dan $\alpha = \frac3{16}$. ¦ **NAND.** Its output is 0 only if both inputs are 1, so $p = \frac34$ and $\alpha = \frac3{16}$.
. **XOR.** $p = \frac12$ dan $\alpha = \frac14$, nilai terbesar yang mungkin. ¦ **XOR.** $p = \frac12$ and $\alpha = \frac14$, the largest possible value.
. **Artinya.** Penjumlah dan pengali penuh dengan XOR. Karena itu keduanya memakai banyak daya. ¦ **What it means.** Adders and multipliers are full of XORs. That is why they use a lot of power.
}
# Daya hubung singkat ¦ Short-circuit power
{! Inverter setangkup **tanpa beban**, yang masukannya naik lurus dalam waktu $t_r$, membuang energi $\frac\beta{12}(V-2V_T)^3t_r$ per siklus lewat jalan langsung dari catu ke ground. Di sini $\beta$ tetapan kekuatan kedua transistor. ¦ A symmetric inverter **without load**, whose input rises in a straight line during a time $t_r$, wastes an energy $\frac\beta{12}(V-2V_T)^3t_r$ per cycle through the direct path from supply to ground. Here $\beta$ is the strength constant of both transistors.
. **Asumsi:** hukum kuadrat dengan $k_n = k_p = \beta$, dan $V > 2V_T$. ¦ **Assumption:** the square law with $k_n = k_p = \beta$, and $V > 2V_T$.
. **Langkah 1: siapa yang membatasi.** Arus mengalir selama masukannya di antara $V_T$ dan $V-V_T$. Dari $V_T$ sampai $\frac V2$ arusnya dibatasi NMOS yang jenuh, $\frac\beta2(v-V_T)^2$. Dari $\frac V2$ sampai $V-V_T$ keadaannya adalah cerminnya. ¦ **Step 1: who sets the current.** Current flows while the input is between $V_T$ and $V-V_T$. From $V_T$ to $\frac V2$ it is set by the saturated NMOS, $\frac\beta2(v-V_T)^2$. From $\frac V2$ to $V-V_T$ the situation is the mirror image.
. **Langkah 2: muatan per perubahan.** Masukannya naik lurus, sehingga $dt = \frac{t_r}Vdv$: ¦ **Step 2: the charge per change.** The input rises in a straight line, so $dt = \frac{t_r}Vdv$:
= Q = 2\cdot\frac{t_r}V\int_{V_T}^{V/2}\frac\beta2(v-V_T)^2dv = \frac{\beta t_r}{3V}\left(\frac V2-V_T\right)^3 = \frac{\beta t_r}{24V}(V-2V_T)^3
. **Langkah 3: energinya.** Kalikan dengan $V$, dan dengan dua perubahan per siklus. $\blacksquare$ ¦ **Step 3: the energy.** Multiply by $V$ and by two changes per cycle. $\blacksquare$
. **Artinya.** Makin cepat masukannya berubah, makin sedikit yang terbuang. ¦ **What it means.** The faster the input changes, the less is wasted.
. **Batas berlakunya:** ini batas atas. Dengan beban yang besar keluarannya hampir belum bergerak saat masukannya selesai berubah. Tegangan pada transistor yang sedang dimatikan lalu hampir nol, sehingga arusnya jauh lebih kecil. ¦ **Where it stops:** this is an upper bound. With a large load the output has hardly moved when the input has finished changing. The voltage across the transistor being turned off is then almost zero, so the current is far smaller.
}
{= Sebuah inverter punya $\beta = 200$ µA/V², $t_r = 50$ ps, $V = 1$ V, $V_T = 0.3$ V, dan beban 5 fF. Seberapa penting daya hubung singkatnya? ¦ An inverter has $\beta = 200$ µA/V², $t_r = 50$ ps, $V = 1$ V, $V_T = 0.3$ V and a 5 fF load. How much does the short-circuit power matter?
. **Energinya.** $\frac{200\ \mu}{12}\cdot0.4^3\cdot50\ \text{ps} = 0.053$ fJ. ¦ **The energy.** $\frac{200\ \mu}{12}\cdot0.4^3\cdot50\ \text{ps} = 0.053$ fJ.
. **Bandingkan.** Energi pengalihannya $CV^2 = 5$ fJ, sehingga bagian ini hanya sekitar 1%. ¦ **Compare.** The switching energy is $CV^2 = 5$ fJ, so this part is only about 1%.
. **Artinya.** Biasanya daya hubung singkat boleh diabaikan. Untuk $V < 2V_T$ ia bahkan hilang sama sekali. ¦ **What it means.** Short-circuit power can usually be neglected. For $V < 2V_T$ it even vanishes altogether.
}
# Titik energi minimum ¦ The minimum-energy point
. Kalau $V$ diturunkan, energi pengalihannya turun sebagai $V^2$. Tetapi gerbangnya juga menjadi lebih lambat, sehingga satu operasi berlangsung lebih lama. Selama itu **semua** gerbang bocor. Di antara kedua pengaruh ini ada tegangan yang terbaik. ¦ If $V$ is lowered, the switching energy falls as $V^2$. But the gates also become slower, so one operation takes longer. During that time **all** gates leak. Between these two effects there is a best voltage.
{! Di bawah tegangan ambang, energi per operasi adalah $E = NCV^2\left(\alpha + L\,e^{-V/nU}\right)$, dengan $N$ banyaknya gerbang dan $L$ banyaknya gerbang di jalur terpanjang. Energi itu minimum di $V = x\,nU$ dengan $(x-2)e^{-x} = \frac{2\alpha}L$, dan hasilnya **tidak bergantung pada $V_T$**. ¦ Below threshold the energy per operation is $E = NCV^2\left(\alpha + L\,e^{-V/nU}\right)$, with $N$ the number of gates and $L$ the number of gates in the longest path. It is smallest at $V = x\,nU$ with $(x-2)e^{-x} = \frac{2\alpha}L$, and the result does **not depend on $V_T$**.
. **Asumsi:** satu operasi berlangsung selama jalur terpanjangnya. Arus transistor $I_0e^{(v_{gs}-V_T)/nU}$ dengan $U=\frac{kT}q$, dan $v_{ds}\gg U$. ¦ **Assumption:** one operation takes as long as the longest path. The transistor current is $I_0e^{(v_{gs}-V_T)/nU}$ with $U=\frac{kT}q$, and $v_{ds}\gg U$.
. **Langkah 1: lamanya satu operasi.** Tunda satu gerbang adalah muatan dibagi arus nyala, $\frac{CV}{I_0}e^{(V_T-V)/nU}$. Satu operasi berlangsung $L$ kali itu. ¦ **Step 1: how long one operation takes.** The delay of one gate is charge over on current, $\frac{CV}{I_0}e^{(V_T-V)/nU}$. One operation takes $L$ times that.
. **Langkah 2: energi bocornya.** Arus bocor semua gerbang $NI_0e^{-V_T/nU}$. Dikalikan $V$ dan waktunya: $NLCV^2e^{-V/nU}$. **$V_T$ hilang.** Ambang yang lebih rendah membuat bocornya lebih besar, tetapi waktunya lebih singkat dengan faktor yang sama persis. ¦ **Step 2: the leakage energy.** The leakage of all gates is $NI_0e^{-V_T/nU}$. Times $V$ and the time: $NLCV^2e^{-V/nU}$. **$V_T$ drops out.** A lower threshold leaks more, but for a time shorter by exactly the same factor.
. **Langkah 3: minimumnya.** $\frac d{dx}\left[x^2(\alpha+Le^{-x})\right] = 0$ memberi $2\alpha + 2Le^{-x} = xLe^{-x}$. $\blacksquare$ ¦ **Step 3: the minimum.** $\frac d{dx}\left[x^2(\alpha+Le^{-x})\right] = 0$ gives $2\alpha + 2Le^{-x} = xLe^{-x}$. $\blacksquare$
. **Artinya.** Tegangan terbaiknya hanya ditentukan oleh aktivitas, panjang jalurnya, dan suhu. ¦ **What it means.** The best voltage is set only by the activity, the length of the path and the temperature.
. **Batas berlakunya:** $(x-2)e^{-x}$ paling besar $e^{-3}$, di $x = 3$. Kalau $\frac{2\alpha}L$ lebih besar daripada itu, tidak ada minimum. Tegangannya lalu diturunkan sampai gerbangnya hampir tidak bekerja lagi. Sebaran tegangan ambang juga memperpanjang jalur yang paling lambat. ¦ **Where it stops:** $(x-2)e^{-x}$ is at most $e^{-3}$, at $x = 3$. If $\frac{2\alpha}L$ is larger, there is no minimum. The voltage is then lowered until the gates barely work. The scatter of threshold voltages also stretches the slowest path.
}
& ic-energi Energi per operasi terhadap tegangan catu, relatif terhadap $NCV^2$ pada 1 V. Geser aktivitasnya. ¦ Energy per operation against the supply voltage, relative to $NCV^2$ at 1 V. Slide the activity.
{= Sebuah rangkaian punya $\alpha = 0.1$, $L = 50$, dan $n = 1.5$ pada 300 K. Berapa tegangan terbaiknya, dan berapa hematnya dibandingkan dengan 1 V? ¦ A circuit has $\alpha = 0.1$, $L = 50$ and $n = 1.5$ at 300 K. What is its best voltage, and how much does it save compared with 1 V?
. **Tegangannya.** $(x-2)e^{-x} = 0.004$ memberi $x = 7.16$, sehingga $V = 278$ mV. ¦ **The voltage.** $(x-2)e^{-x} = 0.004$ gives $x = 7.16$, so $V = 278$ mV.
. **Energinya.** Bocornya menambah $50e^{-7.16} = 0.039$ pada 0.1, sehingga $E = 0.139\cdot0.278^2 = 0.0107$. Pada 1 V energinya $0.1$. ¦ **The energy.** Leakage adds $50e^{-7.16} = 0.039$ to 0.1, so $E = 0.139\cdot0.278^2 = 0.0107$. At 1 V the energy is $0.1$.
. **Artinya.** Energinya 9.3 kali lebih kecil. Harganya adalah kecepatan: beberapa megahertz, bukan gigahertz. Cara ini cocok untuk sensor yang bekerja bertahun-tahun dengan satu baterai. ¦ **What it means.** The energy is 9.3 times smaller. The price is speed: a few megahertz rather than gigahertz. This suits sensors that run for years on one battery.
}
# Ringkasan ¦ Summary
| Bagian daya ¦ Part of the power | Rumus ¦ Formula | Dikurangi dengan ¦ Reduced by |
| Pengalihan ¦ Switching | $\alpha CV^2f$ | $V$, $\alpha$, dan $C$ yang lebih kecil ¦ smaller $V$, $\alpha$ and $C$ |
| Hubung singkat ¦ Short-circuit | paling banyak $\frac\beta{12}(V-2V_T)^3t_r$ per siklus ¦ at most $\frac\beta{12}(V-2V_T)^3t_r$ per cycle | masukan yang berubah cepat ¦ inputs that change quickly |
| Bocor ¦ Leakage | $VI_b$ | $V_T$ yang lebih tinggi ¦ a higher $V_T$ |
# Tantangan ¦ Challenges
{ **Urutan gerbang.** AND dengan 4 masukan acak dibuat dari tiga AND 2 masukan, sebagai rantai atau sebagai pohon yang seimbang. Berapa jumlah aktivitasnya di kedua susunan? Mengapa pohon tetap sering dipakai? ¦ **The order of gates.** A 4-input AND of random inputs is made of three 2-input ANDs, as a chain or as a balanced tree. What is the total activity of each arrangement? Why are trees often used anyway?
. **Langkah 1: peluangnya.** Peluang keluaran 1 adalah $\frac14,\frac18,\frac1{16}$ di rantai dan $\frac14,\frac14,\frac1{16}$ di pohon. ¦ **Step 1: the probabilities.** The probability of an output 1 is $\frac14,\frac18,\frac1{16}$ in the chain and $\frac14,\frac14,\frac1{16}$ in the tree.
. **Langkah 2: jumlahkan $(1-p)p$.** Rantai: $\frac3{16}+\frac7{64}+\frac{15}{256} = 0.355$. Pohon: $\frac6{16}+\frac{15}{256} = 0.434$. ¦ **Step 2: add up $(1-p)p$.** The chain: $\frac3{16}+\frac7{64}+\frac{15}{256} = 0.355$. The tree: $\frac6{16}+\frac{15}{256} = 0.434$.
. **Langkah 3: yang tidak terhitung.** Hitungan itu menganggap setiap gerbang berubah paling banyak sekali per siklus. Di rantai masukan gerbangnya datang pada waktu yang berbeda, sehingga keluarannya bisa berubah bolak-balik sebelum tenang (**glitch**). Di pohon yang seimbang hal itu hampir tidak terjadi. $\blacksquare$ ¦ **Step 3: what is not counted.** That count assumes that each gate changes at most once per cycle. In a chain the inputs of a gate arrive at different times, so its output may change back and forth before it settles (a **glitch**). In a balanced tree this hardly happens. $\blacksquare$
}
{ **Bus yang dibalik.** Sebuah bus dengan delapan kabel panjang membawa byte yang acak. Kita menambah satu kabel yang berarti "isi bus ini dibalik", dan membalik isinya kalau lebih dari 4 kabel akan berubah. Berapa rata-rata kabel yang berubah? ¦ **The inverted bus.** A bus of eight long wires carries random bytes. We add one wire that means "the contents of this bus are inverted", and invert the contents whenever more than 4 wires would change. How many wires change on average?
. **Langkah 1: biayanya.** Kalau $k$ dari 8 bit berbeda, yang berubah $\min(k,\,9-k)$ kabel, termasuk kabel tambahannya. ¦ **Step 1: the cost.** If $k$ of the 8 bits differ, $\min(k,\,9-k)$ wires change, including the extra one.
. **Langkah 2: rata-ratanya.** Banyaknya byte dengan $k$ bit berbeda adalah $\binom8k$: ¦ **Step 2: the average.** The number of bytes with $k$ differing bits is $\binom8k$:
= \frac1{256}\sum_{k=0}^8\binom8k\min(k,9-k) = \frac{837}{256} = 3.27
. **Artinya.** Tanpa cara ini rata-ratanya 4. Hematnya 18%, dan kasus terburuknya turun dari 8 menjadi 4. Memori DDR4 memakai cara ini. $\blacksquare$ ¦ **What it means.** Without this the average is 4. The saving is 18%, and the worst case drops from 8 to 4. DDR4 memory uses this method. $\blacksquare$
}
{ **Dua tegangan ambang.** Hanya 10% gerbang sebuah chip berada di jalur yang kritis. Transistor dengan $V_T$ yang tinggi bocor 20 kali lebih sedikit, tetapi 20% lebih lambat. Kalau semua gerbang lainnya memakai transistor itu, berapa bagian bocornya yang tersisa? ¦ **Two threshold voltages.** Only 10% of the gates of a chip are on critical paths. Transistors with a high $V_T$ leak 20 times less but are 20% slower. If all the other gates use them, what share of the leakage remains?
. **Langkah 1.** $0.1 + \frac{0.9}{20} = 14.5\%$. Frekuensi clocknya tidak berubah, asalkan jalur yang lain punya kelonggaran waktu 20%. ¦ **Step 1.** $0.1 + \frac{0.9}{20} = 14.5\%$. The clock frequency does not change, provided that the other paths have 20% of time to spare.
. **Artinya.** Yang tersisa terutama berasal dari 10% gerbang yang cepat. Karena itu program sintesis mengganti sel satu per satu sampai kelonggaran waktunya habis. $\blacksquare$ ¦ **What it means.** What remains comes mostly from the 10% of fast gates. This is why synthesis programs replace cells one by one until the spare time is used up. $\blacksquare$
}
? Tegangan catu diturunkan 10% pada frekuensi yang sama. Apa yang terjadi pada daya pengalihannya? ¦ The supply voltage is lowered by 10% at the same frequency. What happens to the switching power?
+ Turun 19% ¦ It falls 19%
- Turun 10% ¦ It falls 10%
- Turun 27% ¦ It falls 27%
- Tetap ¦ It is unchanged
^ $0.9^2$.
? Berapa aktivitas NOR 2 masukan dengan masukan yang acak? ¦ What is the activity of a 2-input NOR with random inputs?
+ $\frac3{16}$
- $\frac14$
- $\frac34$
- $\frac1{16}$
^ $\frac14\cdot\frac34$, sama dengan NAND. ¦ $\frac14\cdot\frac34$, the same as for a NAND.
? Sebuah chip dipakai dua kali lebih jarang, tetapi catunya tetap menyala. Apa yang menjadi setengahnya? ¦ A chip is used half as often, but its supply stays on. What halves?
+ Hanya daya pengalihannya ¦ Only the switching power
- Hanya daya bocornya ¦ Only the leakage power
- Keduanya ¦ Both
- Energi per operasinya ¦ The energy per operation
^ Bocornya terus berlangsung, sehingga energi per operasi bahkan naik. ¦ Leakage goes on all the time, so the energy per operation even rises.
? Aktivitas sebuah rangkaian naik. Apa yang terjadi pada tegangan dengan energi minimumnya? ¦ The activity of a circuit rises. What happens to its minimum-energy voltage?
+ Turun ¦ It falls
- Naik ¦ It rises
- Tetap ¦ It is unchanged
- Menjadi sama dengan $V_T$ ¦ It becomes equal to $V_T$
^ Bagian bocornya menjadi kurang penting. ¦ The leakage part matters less.
? $V_T$ diturunkan 60 mV, dan $nU\ln10 = 90$ mV per dekade. Berapa kali arus bocornya naik? ¦ $V_T$ is lowered by 60 mV, and $nU\ln10 = 90$ mV per decade. By what factor does the leakage current rise?
+ 4.6 kali ¦ 4.6 times
- 1.7 kali ¦ 1.7 times
- 10 kali ¦ 10 times
- 60 kali ¦ 60 times
^ $10^{60/90}$.
? Kapan daya hubung singkat hilang sama sekali? ¦ When does the short-circuit power vanish altogether?
+ Kalau $V < 2V_T$ ¦ When $V < 2V_T$
- Kalau $V > 2V_T$ ¦ When $V > 2V_T$
- Kalau tidak ada beban ¦ When there is no load
- Kalau $k_n = k_p$ ¦ When $k_n = k_p$
^ Kedua transistornya tidak pernah menghantar bersama. ¦ The two transistors never conduct together.
`),
lesson('ic-statis', 'ic-gerbang', 'Gerbang statis dan tunda Elmore ¦ Static gates and the Elmore delay', 'Bab ini menghitung tunda gerbang yang punya beberapa transistor seri, dan membuktikan mengapa NAND dengan banyak masukan menjadi lambat secara kuadrat. ¦ This chapter computes the delay of gates with several transistors in series, and proves why a NAND with many inputs slows down quadratically.', String.raw`
. Di gerbang dengan banyak masukan, misalnya NAND, keluarannya dikosongkan lewat beberapa NMOS yang seri. Setiap sambungan di antara dua transistor punya kapasitansinya sendiri. Jadi kita tidak lagi punya satu $R$ dan satu $C$, melainkan sebuah jaringan. Kita memerlukan satu angka tunda untuk jaringan seperti itu. ¦ In a gate with many inputs, such as a NAND, the output is emptied through several NMOS transistors in series. Each joint between two transistors has a capacitance of its own. So we no longer have one $R$ and one $C$ but a network. We need one delay figure for such a network.
: CMOS statis ¦ Static CMOS :: gerbang dengan jaringan NMOS ke ground dan jaringan PMOS ke catu, yang selalu tepat salah satunya menghantar. Keluarannya karena itu selalu dipegang kuat oleh catu atau ground ([gerbang](#/electronics/lessons/el-gerbang)). ¦ gates with an NMOS network to ground and a PMOS network to the supply, exactly one of which conducts at any time. The output is therefore always held firmly by the supply or by ground ([gates](#/electronics/lessons/el-gerbang)).
: Difusi ¦ Diffusion :: daerah source atau drain sebuah transistor. Daerah itu punya kapasitansi terhadap badan chip, sebanding dengan lebar transistornya. ¦ the source or drain region of a transistor. It has a capacitance to the body of the chip, proportional to the width of the transistor.
# Tunda Elmore ¦ The Elmore delay
: Pohon RC ¦ RC tree :: jaringan resistor yang bercabang dari satu sumber tanpa lingkaran tertutup, dengan kapasitor dari setiap simpul ke ground. ¦ a network of resistors that branches out from one source without closed loops, with a capacitor from each node to ground.
{! Di pohon RC yang masukannya melompat dari 0 ke 1, luas di antara 1 dan tegangan simpul $k$ tepat sama dengan $T_k = \sum_iR_{ki}C_i$. Di sini $C_i$ kapasitansi simpul $i$, dan $R_{ki}$ hambatan yang **dipakai bersama** oleh jalur dari sumber ke $k$ dan jalur dari sumber ke $i$. ¦ In an RC tree whose input jumps from 0 to 1, the area between 1 and the voltage of node $k$ equals exactly $T_k = \sum_iR_{ki}C_i$. Here $C_i$ is the capacitance of node $i$, and $R_{ki}$ the resistance **shared** by the path from the source to $k$ and the path from the source to $i$.
. **Asumsi:** resistor dan kapasitornya linear, semua kapasitor terhubung ke ground, dan semua tegangan mulai dari nol. ¦ **Assumption:** the resistors and capacitors are linear, all capacitors go to ground, and all voltages start at zero.
. **Langkah 1: tegangan yang hilang di jalan.** Arus $C_i\dot v_i$ mengalir dari sumber ke simpul $i$. Arus itu mengurangi tegangan di $k$ hanya lewat hambatan yang dipakai bersama. Jumlahkan untuk semua simpul: ¦ **Step 1: the voltage lost on the way.** The current $C_i\dot v_i$ flows from the source to node $i$. It lowers the voltage at $k$ only through the shared resistance. Sum over all nodes:
= 1 - v_k(t) = \sum_iR_{ki}C_i\dot v_i
. **Langkah 2: integralkan terhadap waktu.** Setiap simpul naik dari 0 ke 1: ¦ **Step 2: integrate over time.** Every node rises from 0 to 1:
= \int_0^\infty(1-v_k)\,dt = \sum_iR_{ki}C_i\,[v_i(\infty)-v_i(0)] = \sum_iR_{ki}C_i\qquad\blacksquare
. **Artinya.** $T_k$ bisa dihitung hanya dengan menjumlahkan hasil kali. Tegangan di pohon RC selalu naik, sehingga $\dot v_k$ bisa dibaca sebagai sebaran peluang. $T_k$ adalah rata-rata sebaran itu, dan titik 50% adalah **mediannya**. ¦ **What it means.** $T_k$ can be computed just by adding up products. The voltages in an RC tree always rise, so $\dot v_k$ can be read as a probability density. $T_k$ is the mean of that density, and the 50% point is its **median**.
. **Batas berlakunya:** untuk satu RC mediannya $0.69T$. Untuk pohon RC mediannya tidak pernah lebih besar daripada $T_k$ (dibuktikan Gupta dan Pileggi). Tetapi simpul di dekat sumbernya bisa jauh lebih cepat daripada yang dikatakan rumusnya. ¦ **Where it stops:** for a single RC the median is $0.69T$. For RC trees the median never exceeds $T_k$ (proved by Gupta and Pileggi). But nodes close to the source can be far faster than the formula says.
}
{= Sebuah sumber terhubung lewat 1 kΩ ke simpul A (2 fF). Dari A ada dua cabang: 2 kΩ ke B (3 fF) dan 3 kΩ ke C (4 fF). Berapa tunda Elmore untuk B dan C? ¦ A source is connected through 1 kΩ to node A (2 fF). From A there are two branches: 2 kΩ to B (3 fF) and 3 kΩ to C (4 fF). What are the Elmore delays of B and C?
. **Simpul B.** Hambatan bersamanya dengan A 1 kΩ, dengan B sendiri 3 kΩ, dan dengan C 1 kΩ: $1\cdot2+(1+2)\cdot3+1\cdot4 = 15$ ps. ¦ **Node B.** The resistance it shares with A is 1 kΩ, with itself 3 kΩ, and with C 1 kΩ: $1\cdot2+(1+2)\cdot3+1\cdot4 = 15$ ps.
. **Simpul C.** $1\cdot2+1\cdot3+(1+3)\cdot4 = 21$ ps. ¦ **Node C.** $1\cdot2+1\cdot3+(1+3)\cdot4 = 21$ ps.
. **Artinya.** Cabang yang lain hanya berpengaruh lewat 1 kΩ yang dipakai bersama. ¦ **What it means.** The other branch counts only through the shared 1 kΩ.
}
# Masukan yang terlalu banyak ¦ Too many inputs
{! NAND $n$ masukan yang dibuat sekuat inverter satuan punya tunda tanpa beban sebesar $\frac{n^2+5n}2RC$, sehingga $p = \frac{n^2+5n}6$ dalam satuan $\tau=3RC$. Tundanya **kuadrat** dalam $n$. ¦ An $n$-input NAND made as strong as a unit inverter has a delay without load of $\frac{n^2+5n}2RC$, so $p = \frac{n^2+5n}6$ in units of $\tau=3RC$. It is **quadratic** in $n$.
. **Asumsi:** setiap NMOS yang seri selebar $n$, sehingga hambatannya $\frac Rn$. PMOS yang paralel selebar 2. Setiap difusi punya kapasitansi $C$ per satuan lebar, dan difusi di antara dua NMOS yang seri dipakai bersama. ¦ **Assumption:** every series NMOS has width $n$, so its resistance is $\frac Rn$. The parallel PMOS have width 2. Every diffusion has a capacitance $C$ per unit width, and the diffusion between two series NMOS is shared.
. **Langkah 1: simpul-simpulnya.** Simpul dalam ke-$k$ dari bawah punya kapasitansi $nC$ dan dikosongkan lewat $k$ transistor, $\frac{kR}n$. Keluarannya punya $nC + n\cdot2C = 3nC$ dan dikosongkan lewat seluruh tumpukan, $R$. ¦ **Step 1: the nodes.** The $k$-th inner node from the bottom has a capacitance $nC$ and is emptied through $k$ transistors, $\frac{kR}n$. The output has $nC + n\cdot2C = 3nC$ and is emptied through the whole stack, $R$.
. **Langkah 2: jumlahkan.** ¦ **Step 2: add up.**
= T = \sum_{k=1}^{n-1}\frac{kR}n\,nC + 3nRC = \left[\frac{n(n-1)}2+3n\right]RC = \frac{n^2+5n}2RC\qquad\blacksquare
. **Artinya.** NAND 2 punya $p=\frac{14}6$, NAND 4 punya $p=6$, dan NAND 8 sudah $p=\frac{104}6$. ¦ **What it means.** A NAND2 has $p=\frac{14}6$, a NAND4 has $p=6$, and a NAND8 already has $p=\frac{104}6$.
. **Batas berlakunya:** simpul dalamnya terisi penuh hanya dalam kasus terburuk. Dalam praktik gerbang jarang punya lebih dari 4 masukan. ¦ **Where it stops:** the inner nodes are fully charged only in the worst case. In practice gates rarely have more than 4 inputs.
}
& ic-elmore Tumpukan NMOS yang mengosongkan keluarannya: tegangan yang sebenarnya, dan perkiraan satu eksponensial dari Elmore. Geser banyaknya transistor. ¦ A stack of NMOS emptying its output: the true voltage, and the single exponential estimated from Elmore. Slide the number of transistors.
{= AND 8 masukan harus menggerakkan beban $30C$ (10 inverter satuan), dengan $RC = 1$ ps. Mana yang lebih cepat: NAND 8 yang diikuti inverter, atau dua NAND 4 yang diikuti NOR 2? ¦ An 8-input AND must drive a load of $30C$ (10 unit inverters), with $RC = 1$ ps. Which is faster: a NAND8 followed by an inverter, or two NAND4 followed by a NOR2?
. **Cara pertama.** NAND 8: $\frac{64+40}2=52$, ditambah masukan inverternya 3, menjadi 55 ps. Inverter: $3+30 = 33$ ps. Totalnya 88 ps. ¦ **The first way.** The NAND8: $\frac{64+40}2=52$, plus the inverter's input 3, makes 55 ps. The inverter: $3+30 = 33$ ps. The total is 88 ps.
. **Cara kedua.** NAND 4: 18, ditambah masukan NOR ($1+4=5$), menjadi 23 ps. NOR 2 menarik ke atas lewat dua PMOS selebar 4. Simpul tengahnya memberi $4C\cdot\frac R2 = 2$, dan keluarannya $6C+30C$, sehingga 38 ps. Totalnya **61 ps**. $\blacksquare$ ¦ **The second way.** The NAND4: 18, plus the NOR's input ($1+4=5$), makes 23 ps. The NOR2 pulls up through two PMOS of width 4. Its middle node gives $4C\cdot\frac R2 = 2$ and its output $6C+30C$, so 38 ps. The total is **61 ps**. $\blacksquare$
}
# Logika berasio ¦ Ratioed logic
. Jaringan PMOS memakan banyak tempat dan kapasitansi. Kita bisa menggantinya dengan satu PMOS saja. ¦ The PMOS network takes much space and capacitance. We can replace it by a single PMOS.
: Pseudo-NMOS :: gerbang dengan jaringan NMOS biasa dan satu PMOS yang selalu menghantar sebagai penariknya ke atas. ¦ a gate with an ordinary NMOS network and one PMOS that always conducts to pull the output up.
. NOR 16 masukan lalu hanya memerlukan 17 transistor tanpa tumpukan. Kerugiannya ada dua. Keluaran rendah $V_{OL}$ tidak tepat nol, karena NMOS dan PMOS saling melawan. Selain itu arus mengalir terus selama keluarannya rendah. ¦ A 16-input NOR then needs only 17 transistors without any stack. There are two drawbacks. The low output $V_{OL}$ is not exactly zero, because the NMOS and the PMOS fight each other. Also, current flows for as long as the output is low.
{= Sebuah gerbang pseudo-NMOS punya $u = V-V_T = 0.7$ V dan $k_n = 4k_p$ dengan $k_p = 50$ µA/V². Berapa $V_{OL}$ dan daya statisnya? ¦ A pseudo-NMOS gate has $u = V-V_T = 0.7$ V and $k_n = 4k_p$ with $k_p = 50$ µA/V². What are $V_{OL}$ and the static power?
. **Samakan arusnya.** Keluarannya rendah, sehingga PMOS jenuh dan NMOS di triode: $\frac{k_p}2u^2 = k_n\left(uv-\frac{v^2}2\right)$. Penyelesaiannya $v = u\left(1-\sqrt{1-\frac{k_p}{k_n}}\right) = 94$ mV. ¦ **Equate the currents.** The output is low, so the PMOS is saturated and the NMOS in triode: $\frac{k_p}2u^2 = k_n\left(uv-\frac{v^2}2\right)$. The solution is $v = u\left(1-\sqrt{1-\frac{k_p}{k_n}}\right) = 94$ mV.
. **Dayanya.** Arusnya $\frac{50}2\cdot0.49 = 12$ µA, sehingga dayanya 12 µW untuk setiap gerbang yang keluarannya 0. ¦ **The power.** The current is $\frac{50}2\cdot0.49 = 12$ µA, so the power is 12 µW for every gate whose output is 0.
. **Artinya.** Untuk seribu gerbang itu masih bisa diterima (12 mW). Untuk sejuta gerbang tidak (12 W). ¦ **What it means.** For a thousand gates that is acceptable (12 mW). For a million it is not (12 W).
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Tunda Elmore ¦ Elmore delay | $T_k=\sum_iR_{ki}C_i$ |
| Titik 50% satu RC ¦ 50% point of a single RC | $0.69T$ |
| Tunda parasitik NAND $n$ ¦ Parasitic delay of an $n$-input NAND | $\frac{n^2+5n}6$ |
| $V_{OL}$ pseudo-NMOS | $u\left(1-\sqrt{1-\frac{k_p}{k_n}}\right)$ |
# Tantangan ¦ Challenges
{ **Masukan yang datang terakhir.** Di NAND 2, transistor mana yang sebaiknya menerima sinyal yang **paling lambat**: yang di dekat keluaran atau yang di dekat ground? Hitung kedua tundanya tanpa beban luar. ¦ **The input that comes last.** In a NAND2, which transistor should receive the **slowest** signal: the one near the output or the one near ground? Compute both delays without outside load.
. **Langkah 1: yang di dekat ground terakhir.** Transistor atas sudah menghantar, sehingga simpul tengahnya terisi dan harus dikosongkan juga: $\frac R2\cdot2C+R\cdot6C = 7RC$. ¦ **Step 1: the one near ground is last.** The upper transistor already conducts, so the middle node is charged and has to be emptied too: $\frac R2\cdot2C+R\cdot6C = 7RC$.
. **Langkah 2: yang di dekat keluaran terakhir.** Transistor bawah sudah mengosongkan simpul tengahnya, sehingga tersisa $6RC$. ¦ **Step 2: the one near the output is last.** The lower transistor has already emptied the middle node, so only $6RC$ remains.
. **Artinya.** Sinyal yang lambat masuk ke transistor di dekat keluaran. Program sintesis menukar masukan seperti ini tanpa biaya. $\blacksquare$ ¦ **What it means.** The slow signal goes to the transistor near the output. Synthesis programs swap inputs like this at no cost. $\blacksquare$
}
{ **Median dan rata-rata.** Dua RC yang sama disusun berantai (R, C, R, C). Hitung $T$ di ujungnya, dan bandingkan titik 50%-nya dengan $0.69T$. Tegangan di ujungnya $1-1.171e^{-0.382t}+0.171e^{-2.618t}$, dengan $t$ dalam satuan $RC$. ¦ **Median and mean.** Two equal RC sections are placed in a row (R, C, R, C). Compute $T$ at the end, and compare its 50% point with $0.69T$. The voltage at the end is $1-1.171e^{-0.382t}+0.171e^{-2.618t}$, with $t$ in units of $RC$.
. **Langkah 1: $T$.** $T = R\cdot C+2R\cdot C = 3RC$. Luas di bawah kurvanya memberi hasil yang sama: $\frac{1.171}{0.382}-\frac{0.171}{2.618} = 3.00$. ¦ **Step 1: $T$.** $T = R\cdot C+2R\cdot C = 3RC$. The area gives the same: $\frac{1.171}{0.382}-\frac{0.171}{2.618} = 3.00$.
. **Langkah 2: titik 50%.** Suku kedua sudah hampir hilang, sehingga $e^{-0.382t}\approx\frac{0.5}{1.171}$ dan $t = 2.23RC$. Perkiraannya $0.69\cdot3 = 2.08$. ¦ **Step 2: the 50% point.** The second term has almost vanished, so $e^{-0.382t}\approx\frac{0.5}{1.171}$ and $t = 2.23RC$. The estimate is $0.69\cdot3 = 2.08$.
. **Artinya.** Bedanya 7%, dan titik 50%-nya memang di bawah 3. $\blacksquare$ ¦ **What it means.** They differ by 7%, and the 50% point is indeed below 3. $\blacksquare$
}
{ **NOR 16 masukan.** Bandingkan kapasitansi per masukan NOR 16 dalam CMOS statis dan dalam pseudo-NMOS, keduanya sekuat inverter satuan. Kapan yang kedua sebaiknya dipakai? ¦ **A 16-input NOR.** Compare the capacitance per input of a NOR16 in static CMOS and in pseudo-NMOS, both as strong as a unit inverter. When should the second be used?
. **Langkah 1: CMOS statis.** Ada 16 PMOS yang seri. Supaya bersama-sama sekuat satu PMOS selebar 2, masing-masing harus selebar 32. Kapasitansinya $1+32 = 33C$ per masukan, sebelas kali inverter satuan. ¦ **Step 1: static CMOS.** There are 16 PMOS in series. To be as strong together as one PMOS of width 2, each must be 32 wide. The capacitance is $1+32 = 33C$ per input, eleven times a unit inverter.
. **Langkah 2: pseudo-NMOS.** Hanya $1C$ per masukan, atau $\frac43C$ kalau arus PMOS yang harus dilawan ikut diperhitungkan. ¦ **Step 2: pseudo-NMOS.** Only $1C$ per input, or $\frac43C$ if the PMOS current that has to be overcome is counted.
. **Artinya.** Pseudo-NMOS cocok kalau gerbang seperti ini sedikit dan keluarannya jarang 0, misalnya di dekoder dan ROM. Yang lebih baik lagi adalah [logika dinamis](#/electronics/lessons/ic-dinamis), yang tidak punya arus statis. $\blacksquare$ ¦ **What it means.** Pseudo-NMOS suits cases where such gates are few and their output is rarely 0, as in decoders and ROMs. Better still is [dynamic logic](#/electronics/lessons/ic-dinamis), which has no static current. $\blacksquare$
}
? Sebuah tangga RC terdiri dari tiga ruas yang sama. Berapa tunda Elmore di ujungnya? ¦ An RC ladder consists of three equal sections. What is the Elmore delay at its end?
+ $6RC$
- $3RC$
- $9RC$
- $4.5RC$
^ $1+2+3$.
? Apa arti $R_{ki}$ dalam rumus Elmore? ¦ What does $R_{ki}$ mean in Elmore's formula?
+ Hambatan yang dipakai bersama oleh jalur ke $k$ dan ke $i$ ¦ The resistance shared by the paths to $k$ and to $i$
- Hambatan di antara $k$ dan $i$ ¦ The resistance between $k$ and $i$
- Seluruh hambatan pohonnya ¦ The whole resistance of the tree
- Hambatan setelah $k$ ¦ The resistance beyond $k$
^ Hanya di bagian itu arus ke $i$ mengubah tegangan di $k$. ¦ Only there does the current to $i$ change the voltage at $k$.
? Berapa $p$ untuk NAND 4 menurut rumus di atas? ¦ What is $p$ of a NAND4 by the formula above?
+ 6
- 4
- 2
- 9
^ $\frac{16+20}6$.
? Bagaimana titik 50% di pohon RC dibandingkan dengan tunda Elmore $T_k$? ¦ How does the 50% point in an RC tree compare with the Elmore delay $T_k$?
+ Tidak pernah lebih besar ¦ It is never larger
- Selalu lebih besar ¦ It is always larger
- Selalu sama ¦ It is always equal
- Selalu tepat $0.69$ kali ¦ It is always exactly $0.69$ times
^ $T_k$ adalah rata-rata sebuah sebaran yang ekornya ke kanan. ¦ $T_k$ is the mean of a density with a tail to the right.
? PMOS sebuah gerbang pseudo-NMOS dibuat lebih kuat. Apa akibatnya? ¦ The PMOS of a pseudo-NMOS gate is made stronger. What is the effect?
+ $V_{OL}$ naik, dan keluarannya naik lebih cepat ¦ $V_{OL}$ rises, and the output rises faster
- $V_{OL}$ turun, dan keluarannya naik lebih cepat ¦ $V_{OL}$ falls, and the output rises faster
- $V_{OL}$ naik, dan keluarannya naik lebih lambat ¦ $V_{OL}$ rises, and the output rises more slowly
- Keduanya tetap ¦ Both stay the same
^ PMOS yang lebih kuat mengisi lebih cepat, tetapi juga lebih melawan NMOS. ¦ A stronger PMOS charges faster, but it also fights the NMOS more.
? Mengapa NOR 4 dalam CMOS statis lebih buruk daripada NAND 4? ¦ Why is a NOR4 in static CMOS worse than a NAND4?
+ Karena yang seri adalah PMOS yang lebih lambat ¦ Because the slower PMOS are the ones in series
- Karena transistornya lebih banyak ¦ Because it has more transistors
- Karena keluarannya tidak penuh ¦ Because its output does not swing fully
- Karena ia memerlukan arus statis ¦ Because it needs static current
^ PMOS-nya harus selebar $2n$, sedangkan NMOS di NAND cukup $n$. ¦ Its PMOS must be $2n$ wide, while the NMOS of a NAND need only $n$.
`),
lesson('ic-pass', 'ic-gerbang', 'Pass transistor dan gerbang transmisi ¦ Pass transistors and transmission gates', 'Bab ini membahas logika yang melewatkan sinyal lewat transistor: hemat, tetapi sinyalnya bisa kehilangan satu tegangan ambang dan rantainya melambat secara kuadrat. ¦ This chapter treats logic that passes signals through transistors: cheap, but a signal can lose a threshold voltage, and chains slow down quadratically.', String.raw`
. Di semua gerbang sebelumnya sinyal hanya mengendalikan gerbang transistor. Sinyal juga bisa **dilewatkan** dari source ke drain, seperti lewat sebuah saklar. ¦ In all earlier gates a signal only controlled the gate of a transistor. A signal can also be **passed** from source to drain, as through a switch.
: Multiplekser (mux) ¦ Multiplexer (mux) :: rangkaian yang memilih salah satu dari beberapa masukan data menurut sebuah sinyal pemilih. ¦ a circuit that selects one of several data inputs according to a select signal.
: Pass transistor :: transistor yang dipakai sebagai saklar di jalan sinyal. ¦ a transistor used as a switch in the path of a signal.
. Mux 2 masukan dalam CMOS statis memerlukan sekitar 12 transistor. Dengan cara melewatkan sinyal cukup 4 transistor, ditambah pemilih yang dibalik. Masalahnya sudah kita lihat di bab [saklar MOS](#/electronics/lessons/el-gerbang): NMOS tidak bisa meneruskan 1 secara penuh. ¦ A 2-input mux in static CMOS takes about 12 transistors. By passing signals it takes only 4, plus the inverted select. We met the problem in the chapter on [MOS switches](#/electronics/lessons/el-gerbang): an NMOS cannot pass a full 1.
# Tegangan 1 yang tidak pernah sampai ¦ A 1 that never fully arrives
. NMOS meneruskan 1 dengan menaikkan source-nya. Makin tinggi source-nya, makin kecil $v_{GS}$, dan makin lemah transistornya. Ia berhenti menghantar kalau source-nya mencapai $V-V_T$. ¦ An NMOS passes a 1 by raising its source. The higher the source, the smaller $v_{GS}$ and the weaker the transistor. It stops conducting when the source reaches $V-V_T$.
{! NMOS yang gerbang dan drainnya di $V$ mengisi kapasitansi $C$ dari 0 menurut $v(t) = u - \frac1{\frac1u+\frac{k}{2C}t}$ dengan $u = V-V_T$. Kekurangannya terhadap $u$ berkurang sebagai $\frac1t$, bukan secara eksponensial. ¦ An NMOS with its gate and drain at $V$ charges a capacitance $C$ from 0 as $v(t) = u - \frac1{\frac1u+\frac{k}{2C}t}$ with $u = V-V_T$. The shortfall from $u$ decreases as $\frac1t$, not exponentially.
. **Asumsi:** hukum kuadrat berlaku, dan $V_T$ tetap. ¦ **Assumption:** the square law holds, and $V_T$ is constant.
. **Langkah 1: persamaannya.** Drain dan gerbangnya bertegangan sama, sehingga transistornya selalu jenuh: $C\dot v = \frac k2(u-v)^2$. ¦ **Step 1: the equation.** Drain and gate have the same voltage, so the transistor is always saturated: $C\dot v = \frac k2(u-v)^2$.
. **Langkah 2: selesaikan.** Untuk kekurangannya $w = u-v$ berlaku $\dot w = -\frac k{2C}w^2$. Itu berarti $\frac d{dt}\frac1w=\frac k{2C}$, sehingga $\frac1w = \frac1u+\frac k{2C}t$. $\blacksquare$ ¦ **Step 2: solve.** For the shortfall $w = u-v$ we have $\dot w = -\frac k{2C}w^2$. That means $\frac d{dt}\frac1w=\frac k{2C}$, so $\frac1w = \frac1u+\frac k{2C}t$. $\blacksquare$
. **Artinya.** Bagian awalnya cepat, tetapi mendekati $u$ makin lama makin lambat. ¦ **What it means.** The first part is quick, but the approach to $u$ becomes slower and slower.
. **Batas berlakunya:** setelah $w$ tinggal beberapa puluh milivolt, arus di bawah ambang yang mengisi, dan $v$ terus naik sangat pelan secara logaritmik. Kalau NMOS meneruskan 0, atau PMOS meneruskan 1, transistornya berakhir di daerah triode, dan pengisiannya memang eksponensial. ¦ **Where it stops:** once $w$ is only tens of millivolts, subthreshold current does the charging, and $v$ keeps rising very slowly, logarithmically. If an NMOS passes a 0, or a PMOS a 1, the transistor ends in the triode region, and the change is indeed exponential.
}
{= Sebuah NMOS punya $k = 200$ µA/V², $C = 10$ fF, dan $u = 0.7$ V. Berapa waktu sampai 50% dan 90% dari $u$? ¦ An NMOS has $k = 200$ µA/V², $C = 10$ fF and $u = 0.7$ V. How long does it take to reach 50% and 90% of $u$?
. **Lajunya.** $\frac k{2C} = 10$ per V·ns. ¦ **The rate.** $\frac k{2C} = 10$ per V·ns.
. **Waktunya.** Sampai 50%: $\frac{1/0.35-1/0.7}{10} = 0.143$ ns. Sampai 90%: $\frac{1/0.07-1/0.7}{10} = 1.29$ ns. ¦ **The times.** To 50%: $\frac{1/0.35-1/0.7}{10} = 0.143$ ns. To 90%: $\frac{1/0.07-1/0.7}{10} = 1.29$ ns.
. **Artinya.** Yang kedua **9 kali** lebih lama. Untuk rangkaian RC perbandingannya hanya 3.3. ¦ **What it means.** The second takes **9 times** as long. For an RC circuit the ratio is only 3.3.
}
& ic-lewat Pengisian sebuah kapasitor lewat NMOS saja, dan lewat NMOS bersama PMOS. Geser tegangan ambangnya. ¦ Charging a capacitor through an NMOS alone, and through an NMOS together with a PMOS. Slide the threshold voltage.
: Gerbang transmisi ¦ Transmission gate :: NMOS dan PMOS yang dipasang paralel di jalan sinyal, dengan sinyal gerbang yang berlawanan, sehingga keduanya menghantar bersama atau mati bersama. ¦ an NMOS and a PMOS in parallel in the path of a signal, with opposite gate signals, so that both conduct together or are off together.
. NMOS meneruskan 0 dengan baik, dan PMOS meneruskan 1 dengan baik. Bersama-sama keduanya meneruskan seluruh ayunan tegangan, dengan hambatan yang hampir tetap. ¦ The NMOS passes a 0 well, and the PMOS passes a 1 well. Together they pass the whole voltage swing, with a nearly constant resistance.
# Rantai yang melambat ¦ Chains slow down
{! $N$ gerbang transmisi yang berantai punya tunda $\frac{N(N+1)}2RC$. Kalau setelah setiap $m$ gerbang dipasang buffer bertunda $t_b$, pilihan terbaiknya $m = \sqrt{\frac{2t_b}{RC}}$. ¦ A chain of $N$ transmission gates has a delay of $\frac{N(N+1)}2RC$. If a buffer of delay $t_b$ is inserted after every $m$ gates, the best choice is $m = \sqrt{\frac{2t_b}{RC}}$.
. **Asumsi:** setiap gerbang punya hambatan $R$ dan setiap simpul kapasitansi $C$. Kita memakai [tunda Elmore](#/electronics/lessons/ic-statis), dan $t_b$ sudah mencakup beban buffernya. ¦ **Assumption:** each gate has a resistance $R$ and each node a capacitance $C$. We use the [Elmore delay](#/electronics/lessons/ic-statis), and $t_b$ includes the load of the buffer.
. **Langkah 1: tanpa buffer.** Simpul ke-$k$ diisi lewat $kR$. Jumlahnya $RC(1+2+\dots+N)=\frac{N(N+1)}2RC$. ¦ **Step 1: without buffers.** Node $k$ is charged through $kR$. The sum is $RC(1+2+\dots+N)=\frac{N(N+1)}2RC$.
. **Langkah 2: dengan buffer.** Ada $\frac Nm$ kelompok: $\frac Nm\left[\frac{m(m+1)}2RC+t_b\right] = N\left[\frac{m+1}2RC+\frac{t_b}m\right]$. Turunannya terhadap $m$ nol kalau $\frac{RC}2 = \frac{t_b}{m^2}$. $\blacksquare$ ¦ **Step 2: with buffers.** There are $\frac Nm$ groups: $\frac Nm\left[\frac{m(m+1)}2RC+t_b\right] = N\left[\frac{m+1}2RC+\frac{t_b}m\right]$. The derivative with respect to $m$ vanishes when $\frac{RC}2 = \frac{t_b}{m^2}$. $\blacksquare$
. **Artinya.** Dengan buffer tundanya **linear** dalam $N$. Ini sama dengan [penguat ulang di kawat](#/electronics/lessons/fb-kawat). ¦ **What it means.** With buffers the delay is **linear** in $N$. This is the same as [repeaters on a wire](#/electronics/lessons/fb-kawat).
. **Batas berlakunya:** $m$ harus bilangan bulat. Buffer berupa satu inverter juga membalik sinyalnya, sehingga kelompoknya sering dipasang berpasangan. ¦ **Where it stops:** $m$ must be an integer. A buffer made of a single inverter also inverts the signal, so groups often come in pairs.
}
{= Sebuah rantai punya 16 gerbang transmisi dengan $RC = 2$ ps, dan buffernya punya $t_b = 15$ ps. Berapa tundanya tanpa dan dengan buffer? ¦ A chain has 16 transmission gates with $RC = 2$ ps, and the buffers have $t_b = 15$ ps. What is the delay without and with buffers?
. **Tanpa buffer.** $136\cdot2 = 272$ ps. ¦ **Without.** $136\cdot2 = 272$ ps.
. **Dengan buffer.** $m = \sqrt{15} = 3.9$, dan kita memakai 4: $4(10\cdot2+15) = 140$ ps. ¦ **With.** $m = \sqrt{15} = 3.9$, and we use 4: $4(10\cdot2+15) = 140$ ps.
}
# Semua fungsi dari mux ¦ Every function from muxes
. Setiap fungsi Boolean bisa dipecah menurut salah satu variabelnya: $f(x,\dots) = \bar x\,f(0,\dots)+x\,f(1,\dots)$. Ini disebut **ekspansi Shannon**, dan bentuknya persis sebuah mux dengan $x$ sebagai pemilihnya. Kalau pemecahan itu diulang untuk setiap variabel, fungsinya menjadi pohon mux dengan tetapan 0 dan 1 di ujung-ujungnya. ¦ Every Boolean function can be split by one of its variables: $f(x,\dots) = \bar x\,f(0,\dots)+x\,f(1,\dots)$. This is called **Shannon's expansion**, and it has exactly the form of a mux with $x$ as its select. Repeating the split for every variable turns the function into a tree of muxes with constants 0 and 1 at the ends.
. Tabel di dalam sebuah [FPGA](#/chips/lessons/fpga-uart) dibuat dengan cara ini: 64 bit memori dan pohon mux 6 tingkat bisa membentuk fungsi apa pun dari 6 variabel. ¦ The tables inside an [FPGA](#/chips/lessons/fpga-uart) are built this way: 64 bits of memory and a mux tree of 6 levels can form any function of 6 variables.
# Ringkasan ¦ Summary
| Saklar ¦ Switch | Meneruskan 0 sampai ¦ Passes a 0 down to | Meneruskan 1 sampai ¦ Passes a 1 up to |
| NMOS | 0 | $V-V_T$ |
| PMOS | $\lvert V_T\rvert$ | $V$ |
| Gerbang transmisi ¦ Transmission gate | 0 | $V$ |
. Rantai $N$ gerbang punya tunda $\frac{N(N+1)}2RC$, dan jarak terbaik di antara buffer $m = \sqrt{\frac{2t_b}{RC}}$. ¦ A chain of $N$ gates has a delay of $\frac{N(N+1)}2RC$, and the best distance between buffers is $m = \sqrt{\frac{2t_b}{RC}}$.
# Tantangan ¦ Challenges
{ **Pengaruh badan.** Kalau source NMOS naik terhadap badannya, tegangan ambangnya ikut naik: $V_T = 0.3+0.3(\sqrt{0.8+v}-\sqrt{0.8})$, dengan $v$ tegangan source dalam volt. Sampai berapa volt keluarannya naik kalau gerbang dan drainnya di 1 V? ¦ **The body effect.** When the source of an NMOS rises above its body, the threshold voltage rises with it: $V_T = 0.3+0.3(\sqrt{0.8+v}-\sqrt{0.8})$, with $v$ the source voltage in volts. How far does the output rise if gate and drain are at 1 V?
. **Langkah 1.** Transistornya berhenti kalau $v = 1-V_T(v)$. Kita menyelesaikannya dengan iterasi, mulai dari $v=0.7$: $V_T = 0.399$, lalu $0.387$, dan seterusnya. ¦ **Step 1.** The transistor stops when $v = 1-V_T(v)$. We solve this by iteration, starting from $v=0.7$: $V_T = 0.399$, then $0.387$, and so on.
. **Langkah 2.** Hasilnya $v = 0.612$ V, bukan 0.7 V. Hampir 40% ayunannya hilang. $\blacksquare$ ¦ **Step 2.** The result is $v = 0.612$ V, not 0.7 V. Almost 40% of the swing is lost. $\blacksquare$
}
{ **Inverter sesudahnya.** Tegangan 0.612 V itu masuk ke sebuah inverter dengan $k_p = 100$ µA/V² dan $|V_{Tp}| = 0.3$ V. Berapa arus statisnya, dan bagaimana cara mencegahnya? ¦ **The inverter after it.** That voltage of 0.612 V drives an inverter with $k_p = 100$ µA/V² and $|V_{Tp}| = 0.3$ V. How large is the static current, and how can it be prevented?
. **Langkah 1.** PMOS-nya masih $1-0.612-0.3 = 0.088$ V di atas ambang, sehingga mengalir $\frac{100}2\cdot0.088^2 = 0.39$ µA, puluhan kali arus bocor biasa. ¦ **Step 1.** The PMOS is still $1-0.612-0.3 = 0.088$ V above threshold, so $\frac{100}2\cdot0.088^2 = 0.39$ µA flows, tens of times the usual leakage.
. **Langkah 2: pencegahannya.** Pakai gerbang transmisi. Atau pasang PMOS kecil dari catu ke masukan inverter itu, yang gerbangnya dikendalikan keluaran inverternya. Begitu keluarannya mulai turun, PMOS itu menarik masukannya sampai $V$ penuh. $\blacksquare$ ¦ **Step 2: prevention.** Use a transmission gate. Or add a small PMOS from the supply to the inverter's input, with its gate controlled by the inverter's output. As soon as that output starts to fall, the PMOS pulls the input up to the full $V$. $\blacksquare$
}
{ **XOR yang hemat.** Buat XOR dengan 8 transistor, dari dua gerbang transmisi dan dua inverter. Mengapa keluarannya tidak boleh menggerakkan beban yang besar? ¦ **An economical XOR.** Build an XOR with 8 transistors, from two transmission gates and two inverters. Why must its output not drive a large load?
. **Langkah 1: susunannya.** $A\oplus B = \bar B\,A+B\,\bar A$. Ini mux yang dipilih oleh $B$, dengan data $A$ dan $\bar A$. Dua gerbang transmisi memerlukan 4 transistor, dan inverter untuk $\bar A$ dan $\bar B$ 4 lagi. $\blacksquare$ ¦ **Step 1: the structure.** $A\oplus B = \bar B\,A+B\,\bar A$. This is a mux selected by $B$, with data $A$ and $\bar A$. Two transmission gates need 4 transistors, and the inverters for $\bar A$ and $\bar B$ another 4. $\blacksquare$
. **Langkah 2: bebannya.** Gerbang transmisi tidak punya jalan ke catu. Bebannya digerakkan oleh rangkaian yang membuat $A$, lewat hambatan tambahan. Karena tidak ada penguatan, level tegangannya juga tidak dipulihkan. ¦ **Step 2: the load.** A transmission gate has no path to the supply. The load is driven by the circuit that makes $A$, through an extra resistance. As there is no gain, the voltage levels are not restored either.
}
? Sebuah NMOS punya gerbang dan drain di 0.8 V, dan $V_T = 0.25$ V. Di sekitar berapa keluarannya berhenti naik? ¦ An NMOS has its gate and drain at 0.8 V, and $V_T = 0.25$ V. Near which voltage does its output stop rising?
+ 0.55 V
- 0.8 V
- 0.25 V
- 0.3 V
^ $V-V_T$.
? Sampai berapa PMOS sendirian bisa menurunkan sebuah simpul kalau meneruskan 0? ¦ How far down can a PMOS alone pull a node when passing a 0?
+ Sampai $|V_T|$ ¦ To $|V_T|$
- Sampai 0 ¦ To 0
- Sampai $V-|V_T|$ ¦ To $V-|V_T|$
- Sampai $V$ ¦ To $V$
^ Ini cermin dari NMOS yang meneruskan 1. ¦ This is the mirror image of an NMOS passing a 1.
? Rantai gerbang transmisi diperpanjang dari 4 menjadi 8 gerbang. Berapa kali tundanya naik? ¦ A chain of transmission gates grows from 4 to 8 gates. By what factor does its delay rise?
+ 3.6 kali ¦ 3.6 times
- 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- 8 kali ¦ 8 times
^ $\frac{36}{10}$.
? Berapa mux 2 masukan yang diperlukan untuk fungsi umum dari 4 variabel, dengan tetapan di ujung-ujung pohonnya? ¦ How many 2-input muxes make a general function of 4 variables, with constants at the ends of the tree?
+ 15
- 16
- 8
- 4
^ $8+4+2+1$.
? Kedua gerbang transmisi sebuah mux sejenak menghantar bersama. Apa yang terjadi? ¦ Both transmission gates of a mux conduct together for a moment. What happens?
+ Kedua sumber datanya saling melawan ¦ The two data sources fight each other
- Keluarannya menjadi XOR kedua data ¦ The output becomes the XOR of the two data
- Tidak terjadi apa-apa ¦ Nothing happens
- Keduanya mati ¦ Both turn off
^ Terbentuk jalan berhambatan rendah di antara sebuah 0 dan sebuah 1. ¦ A path of low resistance forms between a 0 and a 1.
? Mengapa hambatan gerbang transmisi hampir tetap di seluruh ayunan tegangan? ¦ Why is the resistance of a transmission gate nearly constant over the whole swing?
+ Karena saat yang satu melemah, yang lain menguat ¦ Because as one weakens, the other strengthens
- Karena keduanya selalu jenuh ¦ Because both are always saturated
- Karena tegangan ambangnya nol ¦ Because their thresholds are zero
- Karena arusnya nol ¦ Because the current is zero
^ Konduktansi keduanya dijumlahkan. ¦ Their conductances add.
`),
lesson('ic-dinamis', 'ic-gerbang', 'Logika dinamis dan domino ¦ Dynamic logic and domino', 'Bab ini menjelaskan gerbang yang menyimpan hasilnya sebagai muatan: cepat dan kecil, tetapi muatannya bisa hilang karena beberapa sebab. ¦ This chapter explains gates that hold their result as charge: fast and small, but the charge can be lost in several ways.', String.raw`
. Gerbang [pseudo-NMOS](#/electronics/lessons/ic-statis) membuang arus karena PMOS-nya selalu menghantar. Bagaimana kalau PMOS itu hanya dinyalakan **sebelum** gerbangnya menghitung? ¦ A [pseudo-NMOS](#/electronics/lessons/ic-statis) gate wastes current because its PMOS always conducts. What if that PMOS is turned on only **before** the gate computes?
: Precharge :: fase saat clock 0. PMOS menghantar dan mengisi simpul keluaran sampai $V$. ¦ the phase in which the clock is 0. The PMOS conducts and charges the output node to $V$.
: Evaluate :: fase saat clock 1. PMOS mati, dan jaringan NMOS mengosongkan simpulnya kalau masukannya membuat jalan ke ground. Kalau tidak, muatannya dibiarkan. ¦ the phase in which the clock is 1. The PMOS is off, and the NMOS network empties the node if the inputs make a path to ground. If not, the charge is left there.
: Logika dinamis ¦ Dynamic logic :: gerbang yang bekerja dengan kedua fase itu. Simpul keluarannya disebut simpul dinamis. ¦ gates that work with these two phases. Their output node is called the dynamic node.
. Setiap masukan hanya menggerakkan **satu** NMOS. Kapasitansinya sepertiga dari inverter satuan, dan tidak ada PMOS yang harus dilawan. Karena itu gerbang ini cepat. Tetapi nilai 1-nya hanyalah muatan yang tidak dipegang oleh apa pun. ¦ Every input drives just **one** NMOS. Its capacitance is a third of a unit inverter's, and there is no PMOS to fight. That makes these gates fast. But their 1 is only a charge that nothing holds in place.
# Sekali turun tidak kembali ¦ Once down, never back
. Misalkan sebuah masukan sempat bernilai 1 lalu turun ke 0 selama evaluate. Muatannya sudah hilang, dan PMOS baru mengisinya lagi di siklus berikutnya. Keluarannya karena itu salah. ¦ Suppose an input is briefly 1 and then falls to 0 during evaluate. The charge is already gone, and the PMOS refills it only in the next cycle. The output is therefore wrong.
. Ini pasti terjadi kalau sebuah gerbang dinamis disambung langsung ke gerbang dinamis lain, karena keluaran gerbang pertama **mulai** dari 1. ¦ This is bound to happen if one dynamic gate is connected straight to another, because the output of the first **starts** at 1.
: Logika domino ¦ Domino logic :: logika dinamis dengan inverter statis setelah setiap gerbang dinamis. Namanya berasal dari kepingan domino yang jatuh berurutan dan tidak bisa berdiri lagi sendiri. ¦ dynamic logic with a static inverter after every dynamic gate. The name comes from dominoes that fall one after the other and cannot stand up again by themselves.
{! Kalau setiap gerbang dinamis diikuti inverter statis, dan semua masukan dari luar hanya bisa naik selama evaluate, maka semua sinyal di dalamnya juga hanya bisa naik, dan tidak ada muatan yang hilang secara salah. ¦ If every dynamic gate is followed by a static inverter, and all inputs from outside can only rise during evaluate, then all signals inside can only rise too, and no charge is lost by mistake.
. **Asumsi:** jaringannya tidak punya lingkaran tertutup. Bocor dan pembagian muatan diabaikan. ¦ **Assumption:** the network has no closed loops. Leakage and charge sharing are neglected.
. **Langkah 1: keadaan awal.** Setelah precharge semua simpul dinamis 1, sehingga semua keluaran inverter 0. ¦ **Step 1: the initial state.** After precharge every dynamic node is 1, so every inverter output is 0.
. **Langkah 2: induksi menurut urutan gerbang.** Misalkan semua masukan sebuah gerbang mulai dari 0 dan hanya naik. Jaringan NMOS-nya lalu hanya bisa berubah dari putus menjadi menghantar. Simpul dinamisnya turun paling banyak sekali, sehingga inverternya naik paling banyak sekali. ¦ **Step 2: induction along the order of gates.** Suppose all inputs of a gate start at 0 and only rise. Its NMOS network can then only change from open to conducting. Its dynamic node falls at most once, so its inverter rises at most once.
. **Langkah 3: keputusannya benar.** Gerbang mengosongkan muatannya hanya kalau jaringannya sempat menghantar. Karena masukannya tidak pernah turun lagi, jaringan itu masih menghantar di akhir. $\blacksquare$ ¦ **Step 3: the decision is right.** A gate loses its charge only if its network conducted at some moment. Since its inputs never fall again, that network still conducts at the end. $\blacksquare$
. **Artinya.** Dengan satu inverter tambahan, gerbang dinamis bisa disusun berurutan dengan aman. ¦ **What it means.** With one extra inverter, dynamic gates can safely be placed in sequence.
. **Batas berlakunya:** domino hanya bisa membuat fungsi yang **monoton naik**, yaitu fungsi yang keluarannya tidak pernah turun kalau masukannya naik. AND dan OR bisa, tetapi NOT di tengah tidak. Untuk XOR kedua polaritas sinyal harus tersedia sejak awal, sehingga rangkaiannya harus digandakan (dual-rail). ¦ **Where it stops:** domino can make only **increasing** functions, whose output never falls when an input rises. AND and OR are possible, a NOT in the middle is not. An XOR needs both polarities of its signals from the start, so the circuit has to be doubled (dual-rail).
}
# Muatan yang terbagi ¦ Charge that is shared
. Ada cara lain untuk kehilangan muatan. Kalau transistor yang paling atas menghantar tetapi yang di bawahnya tidak, simpul dinamis tersambung ke simpul di dalam tumpukan. Muatannya lalu terbagi, walaupun tidak ada jalan ke ground. ¦ There is another way to lose charge. If the topmost transistor conducts but those below do not, the dynamic node is connected to a node inside the stack. The charge is then shared, although there is no path to ground.
{! Simpul keluaran berkapasitansi $C_L$ pada tegangan $V$, yang tersambung ke simpul dalam kosong berkapasitansi $C_a$ lewat NMOS bergerbang $V$, turun sebesar $\Delta V=\frac{C_a}{C_L}(V-V_T)$ kalau $\frac{C_a}{C_L}\le\frac{V_T}{V-V_T}$, dan sebesar $\Delta V=\frac{C_a}{C_a+C_L}V$ kalau perbandingannya lebih besar. ¦ An output node of capacitance $C_L$ at voltage $V$, connected to an empty inner node of capacitance $C_a$ through an NMOS with its gate at $V$, drops by $\Delta V=\frac{C_a}{C_L}(V-V_T)$ if $\frac{C_a}{C_L}\le\frac{V_T}{V-V_T}$, and by $\Delta V=\frac{C_a}{C_a+C_L}V$ if the ratio is larger.
. **Asumsi:** tidak ada jalan ke ground, sehingga muatannya kekal, dan $V_T$ tetap. ¦ **Assumption:** there is no path to ground, so charge is conserved, and $V_T$ is constant.
. **Langkah 1: NMOS berhenti lebih dahulu.** NMOS berhenti menghantar kalau simpul dalamnya mencapai $V-V_T$. Muatan yang sudah berpindah $C_a(V-V_T)$, dan keluarannya turun sebesar muatan itu dibagi $C_L$. Ini terjadi kalau keluarannya masih di atas simpul dalam, $V-\Delta V\ge V-V_T$, yaitu $\Delta V\le V_T$. ¦ **Step 1: the NMOS stops first.** The NMOS stops conducting when the inner node reaches $V-V_T$. The charge moved is then $C_a(V-V_T)$, and the output drops by that charge divided by $C_L$. This happens if the output is still above the inner node, $V-\Delta V\ge V-V_T$, that is $\Delta V\le V_T$.
. **Langkah 2: kalau tidak.** Kedua simpul bertemu di tegangan yang sama, $\frac{C_LV}{C_a+C_L}$. Di perbatasannya kedua rumus memberi $V_T$. $\blacksquare$ ¦ **Step 2: otherwise.** The two nodes meet at the same voltage, $\frac{C_LV}{C_a+C_L}$. At the border both formulas give $V_T$. $\blacksquare$
. **Artinya.** Yang menentukan adalah perbandingan kapasitansi simpul dalam dengan simpul keluarannya. ¦ **What it means.** What matters is the ratio of the inner capacitance to the output capacitance.
. **Batas berlakunya:** sinyal di kawat tetangga juga bisa menaikkan atau menurunkan tegangannya. Untuk mencegah pembagian muatan, simpul dalamnya ikut diisi selama precharge, atau dipasang sebuah penjaga (lihat di bawah). ¦ **Where it stops:** signals on neighbouring wires can also raise or lower the voltage. To prevent charge sharing, the inner nodes are charged during precharge too, or a keeper is added (see below).
}
& ic-bagi Penurunan tegangan terhadap perbandingan kapasitansinya. Geser tegangan ambangnya. ¦ The voltage drop against the ratio of the capacitances. Slide the threshold voltage.
{= Sebuah simpul dinamis punya $V = 1$ V, $V_T = 0.3$ V, dan $C_L = 8$ fF. Berapa $\Delta V$ untuk $C_a = 2$ fF dan 4 fF? Apakah aman kalau inverter sesudahnya beralih di 0.6 V? ¦ A dynamic node has $V = 1$ V, $V_T = 0.3$ V and $C_L = 8$ fF. What is $\Delta V$ for $C_a = 2$ fF and 4 fF? Is it safe if the inverter after it switches at 0.6 V?
. **Batasnya.** $\frac{V_T}{V-V_T}=\frac{0.3}{0.7} = 0.43$. ¦ **The border.** $\frac{V_T}{V-V_T}=\frac{0.3}{0.7} = 0.43$.
. **2 fF.** Perbandingannya 0.25, di bawah batas: $0.25\cdot0.7 = 0.175$ V. ¦ **2 fF.** The ratio is 0.25, below the border: $0.25\cdot0.7 = 0.175$ V.
. **4 fF.** Perbandingannya 0.5, di atas batas: $\frac4{12} = 0.33$ V, sehingga tersisa 0.67 V. ¦ **4 fF.** The ratio is 0.5, above the border: $\frac4{12} = 0.33$ V, leaving 0.67 V.
. **Artinya.** Nilainya masih terbaca 1, tetapi tinggal 70 mV dari batasnya, dan bocornya belum dihitung. ¦ **What it means.** The value still reads as 1, but only 70 mV from the limit, and leakage has not been counted yet.
}
: Penjaga ¦ Keeper :: PMOS kecil yang terus menahan simpul dinamis di $V$ selama inverter sesudahnya bernilai 0. ¦ a small PMOS that keeps holding the dynamic node at $V$ as long as the inverter after it is 0.
{= OR 16 masukan membocorkan $16 \times 50$ nA dari simpul 10 fF, yang boleh turun paling banyak 0.2 V. Berapa lama evaluate boleh berlangsung? Bagaimana kalau ada penjaga 5 µA? ¦ A 16-input OR leaks $16 \times 50$ nA from a 10 fF node, which may drop by at most 0.2 V. How long may evaluate last? What if there is a 5 µA keeper?
. **Tanpa penjaga.** $\frac{10\ \text{fF}\cdot0.2}{0.8\ \mu\text{A}} = 2.5$ ns. Kalau evaluate setengah siklus, chipnya salah menghitung di bawah sekitar 200 MHz. ¦ **Without a keeper.** $\frac{10\ \text{fF}\cdot0.2}{0.8\ \mu\text{A}} = 2.5$ ns. If evaluate is half a cycle, the chip computes wrongly below some 200 MHz.
. **Dengan penjaga.** 5 µA selalu mengalahkan bocor 0.8 µA. Tetapi NMOS yang mengosongkan simpulnya harus mengalahkan penjaga itu. Dari arusnya yang misalnya 60 µA hilang 8%. ¦ **With a keeper.** 5 µA always beats the leakage of 0.8 µA. But the NMOS that empties the node must beat the keeper. Of its current of, say, 60 µA, 8% is lost.
}
# Ringkasan ¦ Summary
| Bahaya ¦ Danger | Penyebab ¦ Cause | Pencegahan ¦ Prevention |
| Muatan hilang secara salah ¦ Charge lost by mistake | masukan turun selama evaluate ¦ an input falls during evaluate | domino |
| Pembagian muatan ¦ Charge sharing | simpul dalam yang kosong ¦ empty inner nodes | precharge simpul dalam ¦ precharging the inner nodes |
| Bocor ¦ Leakage | clock yang terlalu lambat ¦ a clock that is too slow | penjaga ¦ a keeper |
# Tantangan ¦ Challenges
{ **Daya domino.** Sebuah OR punya 8 masukan yang acak. Bandingkan aktivitas simpul dinamisnya dengan aktivitas OR statis. ¦ **The power of domino.** An OR has 8 random inputs. Compare the activity of its dynamic node with that of a static OR.
. **Langkah 1: dinamis.** Simpulnya harus diisi lagi setiap kali dikosongkan, dan itu terjadi kalau sekurang-kurangnya satu masukan 1: $\alpha = 1-2^{-8} = 0.996$. ¦ **Step 1: dynamic.** The node must be recharged every time it was emptied, which happens if at least one input is 1: $\alpha = 1-2^{-8} = 0.996$.
. **Langkah 2: statis.** $\alpha=2^{-8}(1-2^{-8}) = 0.0039$. Perbandingannya tepat $2^8 = 256$. $\blacksquare$ ¦ **Step 2: static.** $\alpha=2^{-8}(1-2^{-8}) = 0.0039$. The ratio is exactly $2^8 = 256$. $\blacksquare$
. **Artinya.** Selain itu clocknya menggerakkan setiap gerbang di setiap siklus. Karena itu domino hampir tidak dipakai lagi di chip modern, kecuali di memori. ¦ **What it means.** In addition, the clock drives every gate in every cycle. This is why domino is hardly used in modern chips any more, except in memories.
}
{ **Dua rel.** Dalam domino dua rel setiap sinyal $x$ dibawa oleh dua kabel, $x$ dan $\bar x$, yang keduanya mulai dari 0. Buktikan bahwa semua fungsi Boolean bisa dibuat dengan cara ini. Berapa kali lebih banyak gerbangnya? ¦ **Dual-rail.** In dual-rail domino every signal $x$ is carried by two wires, $x$ and $\bar x$, both starting at 0. Prove that every Boolean function can be made this way. How many times more gates are needed?
. **Langkah 1.** Dengan hukum De Morgan semua NOT bisa dipindahkan ke masukan. Yang tersisa hanya AND dan OR dari $x$ dan $\bar x$, dan keduanya monoton naik terhadap semua kabel. ¦ **Step 1.** With De Morgan's laws every NOT can be moved to the inputs. What remains are only ANDs and ORs of $x$ and $\bar x$, which are increasing in all the wires.
. **Langkah 2.** NOT sendiri hanya menukar kedua kabel. Setiap gerbang memerlukan pasangannya untuk $\bar x$, sehingga gerbangnya dua kali lebih banyak. $\blacksquare$ ¦ **Step 2.** A NOT itself just swaps the two wires. Every gate needs its partner for $\bar x$, so there are twice as many gates. $\blacksquare$
. **Artinya.** Ada satu keuntungan. Begitu salah satu dari kedua kabel naik, hasilnya pasti sudah selesai. Dengan cara itu orang membuat rangkaian yang bekerja tanpa clock. ¦ **What it means.** There is one benefit. As soon as one of the two wires rises, the result is certain to be finished. This is used to build circuits that work without a clock.
}
{ **Gangguan dari clock dan tetangga.** Saat precharge selesai clock naik 1 V, dan lewat kapasitansi gerbang ke drain 0.4 fF ia mendorong simpul 8 fF **ke atas**. Berapa besarnya? Bagaimana kalau sebuah kawat tetangga turun 1 V dengan kapasitansi 0.8 fF? ¦ **Disturbance from clock and neighbour.** When precharge ends the clock rises by 1 V, and through a gate-to-drain capacitance of 0.4 fF it pushes the 8 fF node **up**. By how much? What if a neighbouring wire falls by 1 V, with a capacitance of 0.8 fF?
. **Langkah 1: clock.** Kedua kapasitansi membentuk pembagi: $\frac{0.4}{8.4} = 48$ mV ke atas. Tegangan simpulnya lalu melebihi catu, dan sambungan drain PMOS bisa mulai menghantar ke badannya. ¦ **Step 1: the clock.** The two capacitances form a divider: $\frac{0.4}{8.4} = 48$ mV up. The node is then above the supply, and the drain junction of the PMOS may start to conduct into its body.
. **Langkah 2: tetangganya.** $\frac{0.8}{8.8} = 91$ mV ke bawah, yang ditambahkan pada pembagian muatan. ¦ **Step 2: the neighbour.** $\frac{0.8}{8.8} = 91$ mV down, in addition to charge sharing.
. **Artinya.** Dalam kasus terburuk semua gangguan ini dijumlahkan. $\blacksquare$ ¦ **What it means.** In the worst case all these disturbances add up. $\blacksquare$
}
? Kapan simpul dinamis diisi? ¦ When is the dynamic node charged?
+ Saat clock 0 ¦ While the clock is 0
- Saat clock 1 ¦ While the clock is 1
- Saat masukannya 1 ¦ While its input is 1
- Terus-menerus ¦ All the time
^ Gerbang PMOS-nya dikendalikan oleh clock. ¦ The clock controls the gate of its PMOS.
? Fungsi mana yang **tidak** bisa dibuat dengan domino satu rel? ¦ Which function can **not** be made with single-rail domino?
+ $A\oplus B$
- $AB$
- $A+B$
- $A(B+C)$
^ XOR tidak monoton. ¦ XOR is not monotonic.
? Sebuah simpul punya $C_L = 10$ fF, $C_a = 1$ fF, $V = 1$ V, dan $V_T = 0.3$ V. Berapa $\Delta V$? ¦ A node has $C_L = 10$ fF, $C_a = 1$ fF, $V = 1$ V and $V_T = 0.3$ V. What is $\Delta V$?
+ 70 mV
- 91 mV
- 100 mV
- 300 mV
^ Perbandingannya di bawah 0.43, sehingga $0.1\cdot0.7$. ¦ The ratio is below 0.43, so $0.1\cdot0.7$.
? Mengapa kapasitansi masukan gerbang dinamis lebih kecil daripada CMOS statis? ¦ Why is the input capacitance of a dynamic gate smaller than that of static CMOS?
+ Karena masukannya tidak menggerakkan PMOS ¦ Because its input drives no PMOS
- Karena oksidanya lebih tebal ¦ Because its oxide is thicker
- Karena tegangannya lebih kecil ¦ Because its voltage is smaller
- Karena NMOS-nya lebih sempit ¦ Because its NMOS is narrower
^ Di inverter satuan PMOS memberi dua pertiga kapasitansinya. ¦ In a unit inverter the PMOS gives two thirds of the capacitance.
? Chip domino tanpa penjaga dijalankan sangat lambat untuk pengujian. Apa yang terjadi? ¦ A domino chip without keepers is run very slowly for testing. What happens?
+ Nilai 1-nya bocor dan hasilnya salah ¦ Its 1s leak away and the results are wrong
- Hasilnya selalu benar ¦ The results are always right
- Dayanya nol ¦ Its power is zero
- Gerbangnya menjadi statis ¦ The gates become static
^ Rangkaian seperti ini punya frekuensi **minimum**. ¦ Such a circuit has a **minimum** frequency.
? Penjaga sebuah gerbang dinamis diperbesar. Apa akibatnya? ¦ The keeper of a dynamic gate is made larger. What is the effect?
+ Gerbangnya lebih tahan derau, tetapi lebih lambat ¦ The gate is more robust against noise, but slower
- Gerbangnya lebih tahan derau dan lebih cepat ¦ The gate is more robust against noise and faster
- Gerbangnya kurang tahan derau, tetapi lebih cepat ¦ The gate is less robust against noise, but faster
- Hanya dayanya yang berubah ¦ Only its power changes
^ NMOS harus melawan penjaga itu untuk mengosongkan simpulnya. ¦ The NMOS has to fight the keeper to empty the node.
`),
];
