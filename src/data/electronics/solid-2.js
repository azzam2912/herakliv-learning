// Solid-state circuits, part 2: multistage bias, inside the 741, compensation, transimpedance amplifiers.
// Notation: ../notation.js. V_t = 25.85 mV (thermal voltage).
import { lesson } from '../notation.js';

export const SOLID_OPAMP = [
lesson('ss-bias', 'ss-opamp', 'Arus yang nggak peduli catunya ¦ Currents that ignore the supply', 'Kepekaan sebagai turunan logaritma, dan rangkaian yang menetapkan arusnya sendiri. ¦ Sensitivity as a logarithmic derivative, and circuits that set their own current.', String.raw`
. [Cermin arus](#/electronics/lessons/an-cermin) menyalin arus. Tapi dari mana arus acuannya? Resistor ke catu memberi arus yang ikut naik turun dengan baterai. ¦ A [current mirror](#/electronics/lessons/an-cermin) copies a current. But where does the reference come from? A resistor to the supply gives a current that moves with the battery.
. Ukurannya **kepekaan**, $S = \frac{\partial\ln I}{\partial\ln V_{CC}}$: berapa persen arusnya berubah kalau catunya berubah 1%. ¦ The measure is **sensitivity**, $S = \frac{\partial\ln I}{\partial\ln V_{CC}}$: by how many percent the current changes when the supply changes by 1%.
# Dari linear ke logaritma ¦ From linear to logarithmic
{! Cermin Widlar meredam: $\frac{\partial\ln I_o}{\partial\ln I_{ref}} = \frac{1}{1+\ln(I_{ref}/I_o)}$. ¦ The Widlar mirror damps: $\frac{\partial\ln I_o}{\partial\ln I_{ref}} = \frac{1}{1+\ln(I_{ref}/I_o)}$.
. **Asumsi:** transistor sama, $\beta$ besar, tanpa efek Early. ¦ **Assumption:** equal transistors, large $\beta$, no Early effect.
. $I_oR = V_t\ln\frac{I_{ref}}{I_o}$. Turunkan terhadap $\ln I_{ref}$: $I_oR\,S = V_t(1 - S)$, jadi $S = \frac{V_t}{V_t + I_oR}$, dan $\frac{I_oR}{V_t}$ adalah logaritma itu sendiri. $\blacksquare$ ¦ $I_oR = V_t\ln\frac{I_{ref}}{I_o}$. Differentiate with respect to $\ln I_{ref}$: $I_oR\,S = V_t(1 - S)$, so $S = \frac{V_t}{V_t + I_oR}$, and $\frac{I_oR}{V_t}$ is that very logarithm. $\blacksquare$
. Dari 1 mA ke 20 µA: $S = \frac{1}{1+3.91} = 0.20$. Lima kali lebih tenang, gratis. ¦ From 1 mA to 20 µA: $S = \frac{1}{1+3.91} = 0.20$. Five times calmer, for free.
. **Batas berlakunya:** suhunya tetap masuk lewat $V_t$ dan $R$, dan logaritma nggak pernah sampai nol. ¦ **Where it stops:** temperature still enters through $V_t$ and $R$, and a logarithm never reaches zero.
}
# Menggigit ekor sendiri ¦ Biting its own tail
. Kalau keluaran Widlar dicerminkan kembali jadi acuannya, catu hilang dari persamaan. ¦ If the output of the Widlar mirror is copied back as its reference, the supply drops out of the equation.
@ skema/ssEkor Dua arus sama (dari cermin PNP di atas) masuk ke Q1 dan Q2, dan emitor Q2 $n$ kali lebih luas. ¦ Two equal currents (from a PNP mirror above) enter Q1 and Q2, and Q2 has $n$ times the emitter area.
{! Rangkaian itu punya $I = \frac{V_t\ln n}{R}$. Versi MOS-nya memberi $g_m = \frac{2}{R}\left(1 - \frac{1}{\sqrt n}\right)$, apa pun suhu, ambang, dan mobilitasnya. ¦ That circuit has $I = \frac{V_t\ln n}{R}$. Its MOS version gives $g_m = \frac{2}{R}\left(1 - \frac{1}{\sqrt n}\right)$, whatever the temperature, threshold and mobility.
. **Asumsi:** cermin di atas sempurna, $\beta$ besar. MOS: hukum kuadrat, tanpa efek badan. ¦ **Assumption:** a perfect mirror above, large $\beta$. MOS: the square law, no body effect.
. BJT: $V_t\ln\frac{I}{I_s} = V_t\ln\frac{I}{nI_s} + IR$. $\blacksquare$ ¦ BJT: $V_t\ln\frac{I}{I_s} = V_t\ln\frac{I}{nI_s} + IR$. $\blacksquare$
. MOS: $V_T + \sqrt{\frac{2I}{k}} = V_T + \sqrt{\frac{2I}{nk}} + IR$, jadi $\sqrt I = \frac1R\sqrt{\frac2k}\left(1-\frac{1}{\sqrt n}\right)$, dan ¦ MOS: $V_T + \sqrt{\frac{2I}{k}} = V_T + \sqrt{\frac{2I}{nk}} + IR$, so $\sqrt I = \frac1R\sqrt{\frac2k}\left(1-\frac{1}{\sqrt n}\right)$, and
= g_m = \sqrt{2kI} = \frac2R\left(1-\frac{1}{\sqrt n}\right) \qquad\blacksquare
. Hanya satu resistor yang menentukan $g_m$ di seluruh chip. Filter dan kompensasi jadi tahan suhu. ¦ A single resistor fixes $g_m$ across the whole chip. Filters and compensation become immune to temperature.
. **Batas berlakunya:** $I = 0$ juga solusi. Rangkaian ini butuh *start-up*, dan lupa memasangnya adalah kesalahan chip pertama yang klasik. ¦ **Where it stops:** $I = 0$ is a solution too. The circuit needs a start-up, and forgetting it is the classic mistake of a first chip.
}
{= $n = 8$, $R = 1$ kΩ. Arusnya di 300 K, dan koefisien suhunya kalau $R$ naik 0.1%/K? ¦ $n = 8$, $R = 1$ kΩ. The current at 300 K, and its temperature coefficient if $R$ rises by 0.1%/K?
. $\frac{25.85\cdot2.079}{1000} = 53.8$ µA. $\frac1T - 0.1\% = 0.333 - 0.1 = +0.23\%$ per K. Arus seperti ini disebut PTAT dan dipakai mengukur suhu di hampir setiap prosesor. ¦ $\frac{25.85\cdot2.079}{1000} = 53.8$ µA. $\frac1T - 0.1\% = 0.333 - 0.1 = +0.23\%$ per K. Such a current is called PTAT, and nearly every processor measures its temperature with one.
}
{= Versi MOS dengan $n = 4$, $R = 2$ kΩ. $g_m$? Kalau $k = 2$ mA/V², arusnya? ¦ The MOS version with $n = 4$, $R = 2$ kΩ. Its $g_m$? If $k = 2$ mA/V², its current?
. $g_m = \frac{2}{2000}\cdot\frac12 = 0.5$ mS, tepat $\frac1R$. $I = \frac{g_m^2}{2k} = 62.5$ µA. ¦ $g_m = \frac{2}{2000}\cdot\frac12 = 0.5$ mS, exactly $\frac1R$. $I = \frac{g_m^2}{2k} = 62.5$ µA.
}
& ss-catu Arus terhadap catu untuk tiga acuan yang sama-sama 50 µA di 5 V. Geser $V_A$ transistornya. ¦ Current against supply for three references that all give 50 µA at 5 V. Move the $V_A$ of the transistors.
# Tantangan ¦ Challenges
{ (Kaki yang tersisa) Cermin atas punya efek Early: selisih arus kedua cabang $\frac{\Delta V}{V_A}$ saat catu naik $\Delta V$. Buktikan arusnya berubah $\frac{\Delta I}{I} \approx \frac{1}{\ln n}\cdot\frac{\Delta V}{V_A}$. Hitung untuk $n = 8$, $V_A = 60$ V, $\Delta V = 10$ V. ¦ (What remains) The upper mirror has an Early effect: the two branch currents differ by $\frac{\Delta V}{V_A}$ when the supply rises by $\Delta V$. Prove that the current changes by $\frac{\Delta I}{I} \approx \frac{1}{\ln n}\cdot\frac{\Delta V}{V_A}$. Evaluate for $n = 8$, $V_A = 60$ V, $\Delta V = 10$ V.
. Dengan $I_1 = (1+\epsilon)I_2$: $I_2R = V_t\ln[n(1+\epsilon)] \approx V_t(\ln n + \epsilon)$. $\blacksquare$ 8%. Kaskode di atas menurunkannya seratus kali. ¦ With $I_1 = (1+\epsilon)I_2$: $I_2R = V_t\ln[n(1+\epsilon)] \approx V_t(\ln n + \epsilon)$. $\blacksquare$ 8%. A cascode above cuts it a hundredfold.
}
{ (Sumber berpuncak) Resistor $R$ dipasang di **kolektor** Q1, dan basis Q2 di ujung bawahnya: $I_o = I_{ref}e^{-I_{ref}R/V_t}$. Cari $I_{ref}$ yang membuat $I_o$ nggak peka sama sekali, dan $I_o$ di sana. ¦ (The peaking source) A resistor $R$ sits in the **collector** of Q1, with Q2's base at its lower end: $I_o = I_{ref}e^{-I_{ref}R/V_t}$. Find the $I_{ref}$ at which $I_o$ is not sensitive at all, and $I_o$ there.
. $\frac{d\ln I_o}{d\ln I_{ref}} = 1 - \frac{I_{ref}R}{V_t} = 0$: $I_{ref} = \frac{V_t}{R}$, $I_o = \frac{I_{ref}}{e}$. $I_{ref}$ melenceng 20% hanya mengubah $I_o$ sekitar 2%. ¦ $\frac{d\ln I_o}{d\ln I_{ref}} = 1 - \frac{I_{ref}R}{V_t} = 0$: $I_{ref} = \frac{V_t}{R}$, $I_o = \frac{I_{ref}}{e}$. An $I_{ref}$ off by 20% changes $I_o$ by only about 2%.
}
{ (Dua keadaan) Anggap rangkaian ekor sebagai loop: cermin atas menyalin $I$, bagian bawah memetakannya jadi $f(I)$ dengan $f(I)R = V_t\ln\frac{nI}{f(I)}$. Buktikan keadaan yang diinginkan stabil dan $I = 0$ nggak stabil. Lalu kenapa start-up tetap perlu? ¦ (Two states) See the circuit as a loop: the upper mirror copies $I$, the lower part maps it to $f(I)$ with $f(I)R = V_t\ln\frac{nI}{f(I)}$. Prove that the wanted state is stable and $I = 0$ is not. Why is a start-up needed all the same?
. Penguatan loop adalah kepekaan Widlar. Di titik kerja $\frac{1}{1+\ln n} < 1$: gangguan mengecil. Di dekat nol $f(I) \approx nI$: penguatannya $n > 1$, gangguan membesar. $\blacksquare$ ¦ The loop gain is the Widlar sensitivity. At the operating point $\frac{1}{1+\ln n} < 1$: disturbances shrink. Near zero $f(I) \approx nI$: the gain is $n > 1$ and disturbances grow. $\blacksquare$
. Tapi di arus pikoampere kebocoran lebih besar dan $\beta$ jatuh, jadi penguatan sungguhannya di sana bisa di bawah 1. ¦ But at picoamperes leakage dominates and $\beta$ collapses, so the real gain there can be below 1.
}
? Resistor dari 5 V ke dioda 0.7 V. Kepekaan arusnya? ¦ A resistor from 5 V to a 0.7 V diode. The sensitivity of its current?
+ 1.16
- 1
- 0.86
- 0
^ $\frac{V}{V-0.7}$.
? $\ln\frac{I_{ref}}{I_o} = 4$. Kepekaan Widlar? ¦ $\ln\frac{I_{ref}}{I_o} = 4$. The Widlar sensitivity?
+ 0.2
- 0.25
- 4
- 0.8
^ $\frac{1}{1+4}$.
? $n$ naik dari 8 ke 64. Arus ekornya? ¦ $n$ goes from 8 to 64. The current?
+ Dua kali ¦ Doubles
- 8 kali ¦ Rises eightfold
- Tetap ¦ Unchanged
- $\sqrt8$ kali ¦ Rises by $\sqrt8$
^ $\ln64 = 2\ln8$.
? Arus PTAT di 300 K 100 µA. Di 360 K ($R$ tetap)? ¦ A PTAT current is 100 µA at 300 K. At 360 K (constant $R$)?
+ 120 µA
- 100 µA
- 83 µA
- 144 µA
^ $\propto T$.
? Bias $g_m$ tetap dipakai supaya? ¦ Constant-$g_m$ bias is used so that?
+ GBW dan margin fase nggak berubah dengan suhu ¦ GBW and phase margin do not change with temperature
- Arusnya tetap ¦ The current is constant
- Dayanya nol ¦ The power is zero
- $V_T$-nya hilang ¦ $V_T$ vanishes
^ Yang tetap $g_m$. Arusnya justru naik dengan suhu. ¦ What stays is $g_m$. The current itself rises with temperature.
? Rangkaian ekor nggak mau menyala. Penyebab paling mungkin? ¦ The circuit does not turn on. The most likely cause?
+ Terjebak di $I = 0$ ¦ Stuck at $I = 0$
- $R$ terlalu kecil ¦ $R$ too small
- Catu terlalu besar ¦ Supply too high
- $n$ terlalu besar ¦ $n$ too large
^ Butuh rangkaian start-up. ¦ It needs a start-up circuit.
`),

lesson('ss-741', 'ss-opamp', 'Membedah 741 ¦ Inside the 741', 'Dua puluhan transistor dari 1968, dan hampir setiap angka di lembar datanya bisa kamu hitung sendiri. ¦ Some twenty transistors from 1968, and you can work out nearly every number on its data sheet.', String.raw`
. µA741 bukan op-amp terbaik lagi, tapi ia rangkaian yang paling banyak mengajarkan sesuatu. Blok-bloknya sudah kamu kenal semua: pasangan diferensial, cermin, Widlar, Darlington, kelas AB, dan satu kapasitor 30 pF. ¦ The µA741 is no longer the best op-amp, but it is the circuit that teaches the most. You know all its blocks already: differential pair, mirrors, Widlar, Darlington, class AB, and one 30 pF capacitor.
| Tahap ¦ Stage | Isi ¦ Content | Tugas ¦ Job
| Bias | Resistor 39 kΩ, Widlar 5 kΩ ¦ 39 kΩ resistor, 5 kΩ Widlar | 19 µA untuk masukan ¦ 19 µA for the input
| Masukan ¦ Input | 4 transistor + cermin ¦ 4 transistors + a mirror | $G_{m1}$, beda jadi satu ujung ¦ $G_{m1}$, difference to single-ended
| Tengah ¦ Middle | Darlington, beban sumber arus ¦ Darlington, current source load | Penguatan, $C_c$ menyilanginya ¦ Gain, with $C_c$ across it
| Keluaran ¦ Output | Kelas AB dengan pembatas arus ¦ Class AB with current limit | Menggerakkan beban ¦ Drive the load
# Titik kerjanya ¦ Its operating point
{= Catu ±15 V. Arus acuan lewat 39 kΩ, lalu Widlar dengan 5 kΩ. Berapa arus masukannya? ¦ ±15 V supplies. The reference current flows through 39 kΩ, then a Widlar mirror with 5 kΩ. What is the input stage current?
. $I_{ref} = \frac{30 - 1.4}{39\ \text{k}\Omega} = 0.733$ mA. $5000I = V_t\ln\frac{0.733\ \text{mA}}{I}$ memberi $I = 18.9$ µA, jadi 9.5 µA tiap sisi. ¦ $I_{ref} = \frac{30 - 1.4}{39\ \text{k}\Omega} = 0.733$ mA. $5000I = V_t\ln\frac{0.733\ \text{mA}}{I}$ gives $I = 18.9$ µA, so 9.5 µA per side.
. Dengan $\beta = 200$ arus basisnya 47 nA. Lembar data: 80 nA. ¦ With $\beta = 200$ the base current is 47 nA. The data sheet says 80 nA.
}
# Penguatannya ¦ Its gain
{! Tahap masukan 741 (pengikut NPN, lalu PNP basis bersama, lalu cermin) punya $G_{m1} = \frac{g_m}{2} = \frac{I_C}{2V_t}$, setengah dari pasangan biasa. ¦ The input stage of the 741 (NPN followers, then common-base PNPs, then a mirror) has $G_{m1} = \frac{g_m}{2} = \frac{I_C}{2V_t}$, half that of an ordinary pair.
. **Asumsi:** $\beta$ besar, semua empat transistor berarus sama. ¦ **Assumption:** large $\beta$, the same current in all four transistors.
. Dari satu masukan ke masukan lain, sinyal $v_{id}$ melewati empat sambungan basis-emitor yang diseri, masing-masing $\frac{1}{g_m}$. Arusnya $i = \frac{g_mv_{id}}{4}$, ke atas di satu sisi, ke bawah di sisi lain. ¦ From one input to the other the signal $v_{id}$ crosses four base-emitter junctions in series, $\frac{1}{g_m}$ each. Its current is $i = \frac{g_mv_{id}}{4}$, up on one side, down on the other.
. Cermin menyalin yang satu ke yang lain: $i_o = 2i = \frac{g_m}{2}v_{id}$. $\blacksquare$ ¦ The mirror copies one onto the other: $i_o = 2i = \frac{g_m}{2}v_{id}$. $\blacksquare$
. PNP itu dipasang karena sambungan emitornya tahan 50 V, jadi masukannya boleh berbeda ±30 V tanpa rusak. NPN biasa mati di 7 V. ¦ The PNPs are there because their emitter junctions withstand 50 V, so the inputs may differ by ±30 V unharmed. An ordinary NPN dies at 7 V.
. **Batas berlakunya:** $\beta$ PNP lateral hanya sekitar 50, dan loop bias tambahanlah yang menjaga arusnya. ¦ **Where it stops:** the lateral PNPs have a $\beta$ of only about 50, and an extra bias loop keeps their current in place.
}
{= Hambatan keluaran tahap masukan 6.7 MΩ, hambatan masuk tahap tengah 4 MΩ, $G_{m2} = 6.5$ mS, dan bebannya 81 kΩ. Penguatan totalnya? ¦ The input stage has an output resistance of 6.7 MΩ, the middle stage an input resistance of 4 MΩ, $G_{m2} = 6.5$ mS, and a load of 81 kΩ. The total gain?
. $G_{m1} = \frac{9.46\ \mu\text{A}}{51.7\ \text{mV}} = 183$ µS, $6.7\parallel4 = 2.50$ MΩ: tahap 1 458 kali. Tahap 2: $6.5\cdot81 = 527$ kali. Totalnya $2.4\cdot10^5$, 108 dB. Lembar data: $2\cdot10^5$. ¦ $G_{m1} = \frac{9.46\ \mu\text{A}}{51.7\ \text{mV}} = 183$ µS, $6.7\parallel4 = 2.50$ MΩ: 458 times in stage 1. Stage 2: $6.5\cdot81 = 527$ times. In total $2.4\cdot10^5$, 108 dB. The data sheet says $2\cdot10^5$.
}
# Kecepatannya ¦ Its speed
{! Op-amp dengan $C_c$ menyilangi tahap kedua punya $\omega_u = \frac{G_{m1}}{C_c}$ dan slew rate $SR = \frac{I}{C_c}$, dengan $I$ arus ekor. Maka $\frac{SR}{\omega_u} = \frac{I}{G_{m1}}$, dan **untuk 741 itu $4V_t = 103$ mV**. ¦ An op-amp with $C_c$ across its second stage has $\omega_u = \frac{G_{m1}}{C_c}$ and a slew rate $SR = \frac{I}{C_c}$, with $I$ the tail current. So $\frac{SR}{\omega_u} = \frac{I}{G_{m1}}$, and **for the 741 that is $4V_t = 103$ mV**.
. **Asumsi:** tahap kedua cukup kuat sehingga masukannya ground semu. ¦ **Assumption:** a second stage strong enough for its input to be a virtual ground.
. Semua arus tahap pertama mengalir lewat $C_c$: $v_o = \frac{G_{m1}v_{id}}{sC_c}$, besarnya 1 di $\omega_u$. Kalau $v_{id}$ besar, seluruh ekor pindah ke satu sisi, dan paling banyak $I$ yang tersedia. Dengan $I = 2I_C$: $\frac{2I_C}{I_C/2V_t} = 4V_t$. $\blacksquare$ ¦ All of the first stage's current flows through $C_c$: $v_o = \frac{G_{m1}v_{id}}{sC_c}$, of size 1 at $\omega_u$. For large $v_{id}$ the whole tail goes to one side, and at most $I$ is available. With $I = 2I_C$: $\frac{2I_C}{I_C/2V_t} = 4V_t$. $\blacksquare$
. 741: $f_u = \frac{183\ \mu\text{S}}{2\pi\cdot30\ \text{pF}} = 0.97$ MHz dan $SR = \frac{18.9}{30} = 0.63$ V/µs. Lembar data: 1 MHz dan 0.5 V/µs. ¦ The 741: $f_u = \frac{183\ \mu\text{S}}{2\pi\cdot30\ \text{pF}} = 0.97$ MHz and $SR = \frac{18.9}{30} = 0.63$ V/µs. The data sheet: 1 MHz and 0.5 V/µs.
. **Batas berlakunya:** menambah arus menaikkan keduanya **bersama**, jadi rasionya milik transistornya. Yang mengubahnya hanya degenerasi emitor atau FET di masukan, dengan $\frac{I}{G_m} = V_{ov}$. ¦ **Where it stops:** more current raises both **together**, so the ratio belongs to the transistor. Only emitter degeneration or FETs at the input change it, with $\frac{I}{G_m} = V_{ov}$.
}
& ss-bode741 Penguatan loop terbuka 741 dan fasenya. Geser $C_c$ dan lihat fase yang tersisa di penguatan 1 (0 dB). ¦ Open-loop gain and phase of the 741. Move $C_c$ and watch the phase left where the gain is 1 (0 dB).
# Tantangan ¦ Challenges
{ Berapa frekuensi tertinggi ayunan penuh ±14 V dari 741? Bandingkan dengan pita sinyal kecilnya sebagai pengikut, dan buktikan amplitudo terbesar tanpa slewing di $f_u$ adalah $4V_t$. ¦ What is the highest frequency at which the 741 swings a full ±14 V? Compare with its small-signal bandwidth as a follower, and prove that the greatest amplitude without slewing at $f_u$ is $4V_t$.
. $\frac{0.63\cdot10^6}{2\pi\cdot14} = 7.2$ kHz, lawan 0.97 MHz. $A\omega_u \le SR$ memberi $A \le \frac{SR}{\omega_u} = 4V_t$. $\blacksquare$ ¦ $\frac{0.63\cdot10^6}{2\pi\cdot14} = 7.2$ kHz, against 0.97 MHz. $A\omega_u \le SR$ gives $A \le \frac{SR}{\omega_u} = 4V_t$. $\blacksquare$
}
{ Pole pertama loop terbukanya di berapa Hz? Turunkan dua cara: dari GBW, dan dari kapasitansi Miller. ¦ At how many Hz is its first open-loop pole? Derive it two ways: from the GBW, and from the Miller capacitance.
. $\frac{0.97\ \text{MHz}}{2.41\cdot10^5} = 4.0$ Hz. Miller: $30\ \text{pF}\cdot528 = 15.8$ nF melihat 2.50 MΩ: $\frac{1}{2\pi\cdot0.0396\ \text{s}} = 4.0$ Hz. $\blacksquare$ Kapasitor 15.8 nF butuh lebih banyak silikon daripada seluruh chip. ¦ $\frac{0.97\ \text{MHz}}{2.41\cdot10^5} = 4.0$ Hz. Miller: $30\ \text{pF}\cdot528 = 15.8$ nF seeing 2.50 MΩ: $\frac{1}{2\pi\cdot0.0396\ \text{s}} = 4.0$ Hz. $\blacksquare$ A 15.8 nF capacitor would need more silicon than the whole chip.
}
{ Tambahkan $R_E$ di kedua emitor pasangan BJT biasa berekor $I$. Buktikan pada $C_c$ yang disesuaikan supaya $\omega_u$ tetap, slew rate naik $1 + g_mR_E$ kali. Apa harganya? ¦ Add $R_E$ in both emitters of an ordinary BJT pair with tail $I$. Prove that with $C_c$ adjusted for the same $\omega_u$, the slew rate rises by $1 + g_mR_E$. What is the price?
. $G_m$ turun $1+g_mR_E$ kali, jadi $C_c$ boleh turun sebanyak itu, dan $\frac{I}{C_c}$ naik. $\blacksquare$ ¦ $G_m$ falls by $1+g_mR_E$, so $C_c$ may fall by the same factor, and $\frac{I}{C_c}$ rises. $\blacksquare$
. Harganya derau termal $2\cdot4kTR_E$ di masukan dan offset dari ketidakcocokan $R_E$. ¦ The price is thermal noise $2\cdot4kTR_E$ at the input, and offset from the mismatch of the $R_E$.
}
? Kenapa $C_c$ hanya 30 pF? ¦ Why is $C_c$ only 30 pF?
+ Penguatan tahap kedua mengalikannya ¦ The gain of the second stage multiplies it
- Karena frekuensinya tinggi ¦ Because the frequency is high
- Karena catunya 30 V ¦ Because the supply is 30 V
- Karena $\beta$ besar ¦ Because $\beta$ is large
^ Efek Miller, kali ini disengaja. ¦ The Miller effect, this time on purpose.
? $C_c$ dijadikan 15 pF. $f_u$ dan SR? ¦ $C_c$ is made 15 pF. $f_u$ and SR?
+ Dua-duanya dua kali ¦ Both double
- Dua-duanya setengah ¦ Both halve
- $f_u$ dua kali, SR tetap ¦ $f_u$ doubles, SR stays
- SR dua kali, $f_u$ tetap ¦ SR doubles, $f_u$ stays
^ Tapi margin fasenya hilang. ¦ But the phase margin goes.
? Arus masukan 741 mengalir ke? ¦ The input current of the 741 goes into?
+ Basis transistor NPN ¦ The bases of the NPN transistors
- Gerbang MOSFET ¦ MOSFET gates
- Resistor 39 kΩ ¦ The 39 kΩ resistor
- Kapasitor $C_c$ ¦ The capacitor $C_c$
^ $\frac{I_C}\beta$.
? Suhu naik 10%, arus ekor tetap. $f_u$? ¦ Temperature rises by 10% with a constant tail current. $f_u$?
+ Turun sekitar 9% ¦ Falls by about 9%
- Naik 10% ¦ Rises by 10%
- Tetap ¦ Unchanged
- Turun 20% ¦ Falls by 20%
^ $G_m \propto \frac{I}{T}$.
? Pasangan FET dengan $V_{ov} = 0.4$ V dan $f_u = 1$ MHz. SR? ¦ A FET pair with $V_{ov} = 0.4$ V and $f_u = 1$ MHz. SR?
+ 2.5 V/µs
- 0.4 V/µs
- 0.65 V/µs
- 25 V/µs
^ $\omega_uV_{ov}$. Itu alasan op-amp JFET lebih gesit. ¦ $\omega_uV_{ov}$. That is why JFET op-amps are nimbler.
? Pembatas arus keluarannya bekerja dengan? ¦ How does its output current limit work?
+ Resistor kecil yang menyalakan transistor di 0.6 V ¦ A small resistor that turns on a transistor at 0.6 V
- Sekring ¦ A fuse
- Kapasitor ¦ A capacitor
- Loop digital ¦ A digital loop
^ 27 Ω dan sekitar 25 mA: $27\cdot0.025 \approx 0.65$ V. ¦ 27 Ω and about 25 mA: $27\cdot0.025 \approx 0.65$ V.
`),

lesson('ss-kompensasi', 'ss-opamp', 'Kompensasi ¦ Compensation', 'Zero di sisi yang salah, resistor yang menghapusnya, dan ekor lambat yang nggak kelihatan di diagram Bode. ¦ A zero on the wrong side, the resistor that removes it, and the slow tail that no Bode plot shows.', String.raw`
. Tantangan di [respons frekuensi](#/electronics/lessons/dv-frekuensi) menunjukkan $C_c$ memisahkan kedua pole. Sekarang kita merancang dengannya. ¦ A challenge in [frequency response](#/electronics/lessons/dv-frekuensi) showed that $C_c$ splits the two poles. Now we design with it.
| Besaran ¦ Quantity | Nilai ¦ Value
| Frekuensi penguatan 1 ¦ Unity-gain frequency | $\omega_u = \frac{g_{m1}}{C_c}$
| Pole kedua ¦ Second pole | $p_2 \approx \frac{g_{m2}}{C_L}$
| Zero kanan ¦ Right-half-plane zero | $z = \frac{g_{m2}}{C_c}$
# Margin fase ¦ Phase margin
{! Untuk pengikut, margin fasenya $PM = 90° - \arctan\frac{\omega_u}{p_2} - \arctan\frac{\omega_u}{z}$. Zero kanan memperkeras penguatan **dan** memakan fase. ¦ For a follower the phase margin is $PM = 90° - \arctan\frac{\omega_u}{p_2} - \arctan\frac{\omega_u}{z}$. The right-half-plane zero boosts the gain **and** eats phase.
. **Asumsi:** pole pertama jauh di bawah $\omega_u$, dan $|L(j\omega_u)| \approx 1$ masih ditentukan integratornya. ¦ **Assumption:** a first pole far below $\omega_u$, and $|L(j\omega_u)| \approx 1$ still set by the integrator.
. $L = \frac{\omega_u}{s}\cdot\frac{1 - s/z}{1 + s/p_2}$. Fase integrator $-90°$, pole $-\arctan\frac{\omega}{p_2}$, dan $1 - \frac{j\omega}{z}$ juga $-\arctan\frac\omega z$. $\blacksquare$ ¦ $L = \frac{\omega_u}{s}\cdot\frac{1 - s/z}{1 + s/p_2}$. The integrator has phase $-90°$, the pole $-\arctan\frac{\omega}{p_2}$, and $1 - \frac{j\omega}{z}$ also $-\arctan\frac\omega z$. $\blacksquare$
. Dari mana zero itu? $C_c$ juga jalan pintas **ke depan**: di $s = z$ arusnya $sC_cv$ tepat menghapus $g_{m2}v$. ¦ Where does the zero come from? $C_c$ is also a shortcut **forwards**: at $s = z$ its current $sC_cv$ exactly cancels $g_{m2}v$.
. **Batas berlakunya:** kalau $p_2$ atau $z$ dekat $\omega_u$, penyilangannya bergeser dan harus dihitung ulang. ¦ **Where it stops:** if $p_2$ or $z$ is near $\omega_u$ the crossing moves and must be worked out again.
}
{= $C_L = 2$ pF, $C_c = 1$ pF, $f_u = 100$ MHz, $PM = 60°$. Berapa $g_{m1}$ dan $g_{m2}$? ¦ $C_L = 2$ pF, $C_c = 1$ pF, $f_u = 100$ MHz, $PM = 60°$. What are $g_{m1}$ and $g_{m2}$?
. $g_{m1} = \omega_uC_c = 0.628$ mS. Dengan $z = 2p_2$: $\arctan\frac1r + \arctan\frac{1}{2r} = 30°$ memberi $r = \frac{p_2}{\omega_u} = 2.78$. ¦ $g_{m1} = \omega_uC_c = 0.628$ mS. With $z = 2p_2$: $\arctan\frac1r + \arctan\frac{1}{2r} = 30°$ gives $r = \frac{p_2}{\omega_u} = 2.78$.
. $g_{m2} = 2.78\,\omega_uC_L = 3.49$ mS. Tahap kedua memakan hampir seluruh arus op-amp, hanya untuk mendorong $p_2$ menjauh. ¦ $g_{m2} = 2.78\,\omega_uC_L = 3.49$ mS. The second stage takes nearly all of the op-amp's current, just to push $p_2$ away.
}
{! Resistor $R_z$ seri dengan $C_c$ memindahkan zero ke $z = \frac{1}{C_c\left(\frac{1}{g_{m2}} - R_z\right)}$. Di $R_z = \frac{1}{g_{m2}}$ ia hilang ke tak hingga. ¦ A resistor $R_z$ in series with $C_c$ moves the zero to $z = \frac{1}{C_c\left(\frac{1}{g_{m2}} - R_z\right)}$. At $R_z = \frac{1}{g_{m2}}$ it vanishes to infinity.
. **Asumsi:** $R_z$ jauh lebih kecil dari hambatan kedua simpulnya. ¦ **Assumption:** $R_z$ much smaller than the resistances of the two nodes.
. Zero berarti $v_o = 0$ dengan $v_1 \ne 0$. Maka arus lewat $C_c$ dan $R_z$ harus sama dengan arus transistornya: $\frac{v_1}{R_z + 1/(sC_c)} = g_{m2}v_1$. Selesaikan untuk $s$. $\blacksquare$ ¦ A zero means $v_o = 0$ with $v_1 \ne 0$. So the current through $C_c$ and $R_z$ must equal that of the transistor: $\frac{v_1}{R_z + 1/(sC_c)} = g_{m2}v_1$. Solve for $s$. $\blacksquare$
. $R_z$ dari transistor triode dengan bias yang sama mengikuti $\frac{1}{g_{m2}}$ di segala suhu. ¦ An $R_z$ made of a triode transistor on the same bias tracks $\frac{1}{g_{m2}}$ at every temperature.
. **Batas berlakunya:** $R_z$ yang lebih besar menaruh zero **kiri** di atas $p_2$. Kelihatannya gratis, tapi lihat ekornya di bawah. ¦ **Where it stops:** a larger $R_z$ puts a **left** zero on top of $p_2$. It looks free, but see the tail below.
}
{= Rancangan tadi dengan $R_z = \frac{1}{g_{m2}}$. Berapa $g_{m2}$ sekarang? ¦ The design above with $R_z = \frac{1}{g_{m2}}$. What is $g_{m2}$ now?
. $\arctan\frac{\omega_u}{p_2} = 30°$: $p_2 = 1.73\,\omega_u$, $g_{m2} = 2.18$ mS, dan $R_z = 459$ Ω. Satu resistor menghemat 38% arus tahap kedua. ¦ $\arctan\frac{\omega_u}{p_2} = 30°$: $p_2 = 1.73\,\omega_u$, $g_{m2} = 2.18$ mS, and $R_z = 459$ Ω. One resistor saves 38% of the second stage's current.
}
& ss-langkah Respons langkah pengikut dengan $C_L = 2C_c$. Geser $\frac{g_{m2}}{g_{m1}}$, dan bandingkan dengan zero yang dihapus. ¦ Step response of the follower with $C_L = 2C_c$. Move $\frac{g_{m2}}{g_{m1}}$ and compare with the zero removed.
# Tantangan ¦ Challenges
{ (Ekor lambat) Loop $\frac{\omega_u}{s}\cdot\frac{1+s/z}{1+s/p}$ dengan $z \approx p \ll \omega_u$. Buktikan respons langkahnya punya sisa $\approx\frac{z}{\omega_u}\left(1-\frac zp\right)e^{-zt}$. Hitung waktu sampai galat 0.01% untuk $f_u = 100$, $f_z = 1$, $f_p = 1.1$ MHz, dibanding tanpa pasangan itu. ¦ (The slow tail) A loop $\frac{\omega_u}{s}\cdot\frac{1+s/z}{1+s/p}$ with $z \approx p \ll \omega_u$. Prove that its step response has a remainder $\approx\frac{z}{\omega_u}\left(1-\frac zp\right)e^{-zt}$. Find the time to 0.01% for $f_u = 100$, $f_z = 1$, $f_p = 1.1$ MHz, compared with no such pair.
. Pole tertutup di dekat $-z$: tulis $s = -z + \delta$ di $s(1+\frac sp) + \omega_u(1+\frac sz) = 0$, $\delta \approx \frac{z^2}{\omega_u}\left(1-\frac zp\right)$. Residu $\frac{H}{s}$ di sana $\approx\frac{\omega_u\delta/z}{-z\cdot\omega_u/z} = -\frac\delta z$. $\blacksquare$ ¦ The closed-loop pole near $-z$: put $s = -z + \delta$ into $s(1+\frac sp) + \omega_u(1+\frac sz) = 0$, $\delta \approx \frac{z^2}{\omega_u}\left(1-\frac zp\right)$. The residue of $\frac{H}{s}$ there is $\approx\frac{\omega_u\delta/z}{-z\cdot\omega_u/z} = -\frac\delta z$. $\blacksquare$
. Sisanya $9.1\cdot10^{-4}$, dan $\ln9.1$ konstanta waktu 159 ns: **0.35 µs**, lawan $\frac{\ln10^4}{\omega_u} = 15$ ns. Di diagram Bode kedua rangkaian terlihat sama. ¦ The remainder is $9.1\cdot10^{-4}$, and $\ln9.1$ time constants of 159 ns: **0.35 µs**, against $\frac{\ln10^4}{\omega_u} = 15$ ns. On a Bode plot the two circuits look the same.
}
{ (Beban yang merusak) 741 sebagai pengikut menggerakkan kabel 10 nF lewat hambatan keluaran 75 Ω. Pole tambahannya di mana, dan berapa margin fase yang hilang di 1 MHz? Kenapa 50 Ω seri di keluaran menolong? ¦ (The load that ruins it) A 741 follower drives a 10 nF cable through its 75 Ω output resistance. Where is the extra pole, and how much phase margin is lost at 1 MHz? Why does 50 Ω in series with the output help?
. $\frac{1}{2\pi\cdot75\cdot10^{-8}} = 212$ kHz: $\arctan4.7 = 78°$ hilang. Hampir osilator. ¦ $\frac{1}{2\pi\cdot75\cdot10^{-8}} = 212$ kHz: $\arctan4.7 = 78°$ lost. Almost an oscillator.
. Dengan $R = 50$ Ω di luar loop, umpan baliknya melihat pole di $\frac{1}{125\ \Omega\cdot C}$ dan **zero** di $\frac{1}{50\ \Omega\cdot C}$, 318 kHz. Yang hilang tinggal $\arctan7.9 - \arctan3.1 = 11°$. ¦ With $R = 50$ Ω outside the loop the feedback sees a pole at $\frac{1}{125\ \Omega\cdot C}$ and a **zero** at $\frac{1}{50\ \Omega\cdot C}$, 318 kHz. Only $\arctan7.9 - \arctan3.1 = 11°$ is lost.
}
{ (Fase mana yang tercepat?) Untuk loop $\frac{\omega_u}{s(1+s/p_2)}$ buktikan $\zeta = \frac12\sqrt{\frac{p_2}{\omega_u}}$. Kenapa $\frac{p_2}{\omega_u} = 4$ istimewa, dan kenapa orang tetap memilih $PM$ sekitar 65°? ¦ (Which phase is fastest?) For the loop $\frac{\omega_u}{s(1+s/p_2)}$ prove that $\zeta = \frac12\sqrt{\frac{p_2}{\omega_u}}$. Why is $\frac{p_2}{\omega_u} = 4$ special, and why do people still choose a $PM$ of about 65°?
. $s^2 + p_2s + \omega_up_2 = 0$: $\omega_0 = \sqrt{\omega_up_2}$, $2\zeta\omega_0 = p_2$. $\blacksquare$ Di 4 redamannya kritis, nggak ada lewatan. ¦ $s^2 + p_2s + \omega_up_2 = 0$: $\omega_0 = \sqrt{\omega_up_2}$, $2\zeta\omega_0 = p_2$. $\blacksquare$ At 4 the damping is critical, with no overshoot.
. Tapi lewatan yang **lebih kecil dari galat yang boleh** nggak merugikan. Untuk 1%, $\zeta = 0.83$ ($\frac{p_2}{\omega_u} = 2.7$) sampai lebih cepat daripada 1. ¦ But an overshoot **smaller than the allowed error** costs nothing. For 1%, $\zeta = 0.83$ ($\frac{p_2}{\omega_u} = 2.7$) gets there sooner than 1.
}
? Zero kanan di frekuensi $\omega_u$. Fase yang hilang olehnya? ¦ A right-half-plane zero at $\omega_u$. The phase it costs?
+ 45°
- 0°
- 90°
- −45° (malah menambah) ¦ −45° (it adds phase)
^ $\arctan1$. Zero kiri akan **menambah** 45°. ¦ $\arctan1$. A left zero would **add** 45°.
? $C_L$ digandakan pada op-amp dua tahap. Akibatnya? ¦ $C_L$ doubles in a two-stage op-amp. The result?
+ $p_2$ setengah, margin fase turun ¦ $p_2$ halves, phase margin falls
- $f_u$ setengah ¦ $f_u$ halves
- Margin fase naik ¦ Phase margin rises
- Nggak ada ¦ Nothing
^ Di op-amp satu tahap justru sebaliknya: beban menurunkan $f_u$ dan menambah margin. ¦ In a single-stage op-amp it is the reverse: load lowers $f_u$ and adds margin.
? Penguat non-pembalik dengan penguatan 10 dari op-amp yang sama. Margin fasenya? ¦ A non-inverting gain of 10 with the same op-amp. Its phase margin?
+ Lebih besar dari pengikut ¦ Larger than the follower's
- Lebih kecil ¦ Smaller
- Sama ¦ The same
- Nol ¦ Zero
^ Penyilangannya di $\frac{f_u}{10}$. Pengikut adalah kasus terburuk. ¦ It crosses at $\frac{f_u}{10}$. The follower is the worst case.
? $g_{m2} = 4$ mS. $R_z$ yang menghapus zero? ¦ $g_{m2} = 4$ mS. The $R_z$ that removes the zero?
+ 250 Ω
- 4 kΩ
- 25 Ω
- 1 kΩ
^ $\frac{1}{g_{m2}}$.
? $p_2 = 1.73\omega_u$, tanpa zero. $PM$? ¦ $p_2 = 1.73\omega_u$, no zero. $PM$?
+ 60°
- 30°
- 45°
- 76°
^ $90° - \arctan\frac{1}{1.73}$.
? Pasangan pole-zero di 1 MHz pada op-amp 100 MHz terlihat jelas di? ¦ A pole-zero pair at 1 MHz in a 100 MHz op-amp shows clearly in?
+ Settling presisi ¦ Precision settling
- Besar diagram Bode ¦ The Bode magnitude
- Arus catu ¦ The supply current
- Offset
^ Ekornya kecil tapi lambat. ¦ The tail is small but slow.
`),

lesson('ss-tia', 'ss-opamp', 'Penguat transimpedansi ¦ Transimpedance amplifiers', 'Dari nanoampere cahaya ke volt: kapasitansi diodanya, bukan resistornya, yang menentukan kecepatan dan derau. ¦ From nanoamperes of light to volts: the capacitance of the diode, not the resistor, sets speed and noise.', String.raw`
. Dioda foto memberi arus. Resistor sederhana mengubahnya jadi tegangan, tapi 100 kΩ dan 10 pF hanya memberi 160 kHz. Op-amp membuat simpul dioda diam. ¦ A photodiode gives a current. A plain resistor turns it into a voltage, but 100 kΩ and 10 pF allow only 160 kHz. An op-amp keeps the diode's node still.
@ skema/ssTia Arus dioda dipaksa lewat $R_F$. $C_T$ adalah semua kapasitansi di masukan. ¦ The diode current is forced through $R_F$. $C_T$ is all the capacitance at the input.
# Kestabilan ¦ Stability
{! Dengan op-amp $A = \frac{\omega_u}{s}$, $Z = \frac{-R_F}{1 + s\left(R_FC_F + \frac{1}{\omega_u}\right) + \frac{s^2R_FC_T}{\omega_u}}$, dengan $C_T$ termasuk $C_F$. Jadi $\omega_0 = \sqrt{\frac{\omega_u}{R_FC_T}}$. ¦ With an op-amp $A = \frac{\omega_u}{s}$, $Z = \frac{-R_F}{1 + s\left(R_FC_F + \frac{1}{\omega_u}\right) + \frac{s^2R_FC_T}{\omega_u}}$, where $C_T$ includes $C_F$. So $\omega_0 = \sqrt{\frac{\omega_u}{R_FC_T}}$.
. **Asumsi:** op-amp satu pole, hambatan dioda jauh lebih besar dari $R_F$. ¦ **Assumption:** a one-pole op-amp, a diode resistance much larger than $R_F$.
. Di masukan: $i = v_-\left(\frac{1}{R_F} + sC_T\right) - v_o\left(\frac{1}{R_F} + sC_F\right)$, dan $v_- = -\frac{sv_o}{\omega_u}$. ¦ At the input: $i = v_-\left(\frac{1}{R_F} + sC_T\right) - v_o\left(\frac{1}{R_F} + sC_F\right)$, and $v_- = -\frac{sv_o}{\omega_u}$.
= i = -\frac{v_o}{R_F}\left[1 + sR_FC_F + \frac{s}{\omega_u}(1 + sR_FC_T)\right] \qquad\blacksquare
. Tanpa $C_F$: $Q = \frac{\omega_u}{\omega_0}$, sering di atas 20. Rangkaiannya berdering seperti lonceng, dan sedikit fase ekstra membuatnya berosilasi. ¦ Without $C_F$: $Q = \frac{\omega_u}{\omega_0}$, often above 20. The circuit rings like a bell, and a little extra phase makes it oscillate.
. **Batas berlakunya:** pole kedua op-amp memakan margin yang tersisa, jadi pakai $C_F$ sedikit lebih besar. ¦ **Where it stops:** the op-amp's second pole eats what margin is left, so use a slightly larger $C_F$.
}
{= $R_F = 100$ kΩ, $C_T = 10$ pF, $f_u = 100$ MHz. Pita dan $C_F$ untuk respons paling datar ($Q = \frac{1}{\sqrt2}$)? ¦ $R_F = 100$ kΩ, $C_T = 10$ pF, $f_u = 100$ MHz. The bandwidth and $C_F$ for the flattest response ($Q = \frac{1}{\sqrt2}$)?
. $f_0 = \sqrt{\frac{f_u}{2\pi R_FC_T}} = 4.0$ MHz, dan untuk $Q = \frac{1}{\sqrt2}$ itu juga $f_{3dB}$. $R_FC_F + \frac{1}{\omega_u} = \frac{\sqrt2}{\omega_0}$: $C_F = 0.55$ pF. Tanpa $C_F$, $Q = 25$. ¦ $f_0 = \sqrt{\frac{f_u}{2\pi R_FC_T}} = 4.0$ MHz, and for $Q = \frac{1}{\sqrt2}$ that is $f_{3dB}$ as well. $R_FC_F + \frac{1}{\omega_u} = \frac{\sqrt2}{\omega_0}$: $C_F = 0.55$ pF. Without $C_F$, $Q = 25$.
. 25 kali lebih cepat daripada resistor saja. Dan $\frac12$ pF itu bisa jadi hanya dua jalur PCB yang berdekatan. ¦ 25 times faster than the resistor alone. And that half picofarad may be no more than two neighbouring PCB traces.
}
. Baca hasilnya sebagai batas: $R_F\,f_{3dB}^2 = \frac{f_u}{2\pi C_T}$. Pita dua kali lebih lebar berarti $R_F$ **empat** kali lebih kecil. ¦ Read the result as a limit: $R_F\,f_{3dB}^2 = \frac{f_u}{2\pi C_T}$. Twice the bandwidth means an $R_F$ **four** times smaller.
& ss-puncak $|Z|$ rangkaian itu terhadap frekuensi, dibanding $R_F$. Geser $C_F$. ¦ $|Z|$ of that circuit against frequency, relative to $R_F$. Move $C_F$.
# Derau ¦ Noise
{! Derau arus setara di masukan adalah $\overline{i^2} = \frac{4kT}{R_F} + \overline{e_n^2}\left(\frac{1}{R_F^2} + \omega^2C_T^2\right)$: di frekuensi tinggi kapasitansi mengubah derau **tegangan** op-amp jadi derau arus. ¦ The equivalent input current noise is $\overline{i^2} = \frac{4kT}{R_F} + \overline{e_n^2}\left(\frac{1}{R_F^2} + \omega^2C_T^2\right)$: at high frequency capacitance turns the op-amp's **voltage** noise into current noise.
. **Asumsi:** derau arus op-amp diabaikan, sumbernya nggak berkorelasi. ¦ **Assumption:** the op-amp's current noise ignored, uncorrelated sources.
. Resistor menyuntik $\frac{4kT}{R_F}$ langsung ke simpulnya. $e_n$ di masukan $+$ memaksa simpul $-$ ikut bergerak, dan untuk itu arus $e_n\left(\frac{1}{R_F} + j\omega C_T\right)$ harus datang dari $v_o$ lewat $R_F$, tepat seolah dioda yang mengirimnya. $\blacksquare$ ¦ The resistor injects $\frac{4kT}{R_F}$ straight into the node. $e_n$ at the $+$ input forces the $-$ node to follow, which takes a current $e_n\left(\frac{1}{R_F} + j\omega C_T\right)$ from $v_o$ through $R_F$, exactly as if the diode had sent it. $\blacksquare$
. Jadi memperbesar $R_F$ menolong dua kali: sinyalnya naik $\propto R_F$, deraunya hanya $\propto\sqrt{R_F}$. ¦ So a larger $R_F$ helps twice: the signal grows $\propto R_F$, its noise only $\propto\sqrt{R_F}$.
. **Batas berlakunya:** kalau $C_T$-nya milik transistor masukan sendiri, ada ukuran optimalnya. Lihat tantangan. ¦ **Where it stops:** if $C_T$ belongs to the input transistor itself, there is an optimum size. See the challenges.
}
{= Contoh tadi dengan $e_n = 5$ nV/√Hz, 300 K. Derau mana yang menang di 100 kHz dan di 4 MHz? Dan arus rms totalnya? ¦ The example above with $e_n = 5$ nV/√Hz, 300 K. Which noise wins at 100 kHz and at 4 MHz? And the total rms current?
. $R_F$: 0.41 pA/√Hz. $e_n\omega C_T$: 0.031 pA/√Hz di 100 kHz, **1.25** di 4 MHz. ¦ $R_F$: 0.41 pA/√Hz. $e_n\omega C_T$: 0.031 pA/√Hz at 100 kHz, **1.25** at 4 MHz.
. Integralkan sampai $B = 4$ MHz: $\frac{4kT}{R_F}B$ memberi 0.81 nA, $\frac{(2\pi e_nC_T)^2B^3}{3}$ memberi 1.45 nA. Totalnya 1.7 nA: penerima ini melihat sekitar 10 nA cahaya dengan yakin. ¦ Integrate up to $B = 4$ MHz: $\frac{4kT}{R_F}B$ gives 0.81 nA, $\frac{(2\pi e_nC_T)^2B^3}{3}$ gives 1.45 nA. In total 1.7 nA: this receiver sees some 10 nA of light with confidence.
}
# Tantangan ¦ Challenges
{ (Ukuran masukan) Transistor masukan berukuran relatif $W$ punya $\overline{e_n^2} \propto \frac{1}{W}$ dan $C_{gs} = cW$, paralel dengan dioda $C_D$. Buktikan derau frekuensi tinggi terkecil saat $C_{gs} = C_D$ (arus sebanding $W$). ¦ (Sizing the input) An input transistor of relative size $W$ has $\overline{e_n^2} \propto \frac{1}{W}$ and $C_{gs} = cW$, in parallel with the diode's $C_D$. Prove that high-frequency noise is smallest when $C_{gs} = C_D$ (current proportional to $W$).
. $\frac{(C_D + cW)^2}{W}$, turunannya nol di $2cW = C_D + cW$. $\blacksquare$ Kalau arusnya yang tetap, $\overline{e_n^2} \propto \frac{1}{\sqrt W}$ dan optimalnya $C_{gs} = \frac{C_D}{3}$. ¦ $\frac{(C_D + cW)^2}{W}$ has zero derivative at $2cW = C_D + cW$. $\blacksquare$ If the current is fixed instead, $\overline{e_n^2} \propto \frac{1}{\sqrt W}$ and the optimum is $C_{gs} = \frac{C_D}{3}$.
}
{ (Penguat muatan) Hilangkan $R_F$. Dioda memberi paket muatan $Q$ sekaligus. Buktikan keluarannya melompat $\frac{Q}{C_F}$ apa pun $C_T$-nya, asal penguatan op-amp cukup. Berapa $A$ supaya ralatnya di bawah 1% untuk $C_F = 0.1$ pF, $C_T = 10$ pF? ¦ (The charge amplifier) Remove $R_F$. The diode delivers a packet of charge $Q$ at once. Prove that the output jumps by $\frac{Q}{C_F}$ whatever $C_T$, provided the op-amp has enough gain. Which $A$ keeps the error below 1% for $C_F = 0.1$ pF, $C_T = 10$ pF?
. $Q = v_-C_T - v_oC_F$ dengan $v_- = -\frac{v_o}{A}$ ($C_T$ termasuk $C_F$): $v_o = -\frac{Q}{C_F + C_T/A}$. $\blacksquare$ $A > \frac{100C_T}{C_F} = 10^4$. Beginilah kamera dan detektor partikel menghitung elektron: seribu elektron jadi 1.6 mV. ¦ $Q = v_-C_T - v_oC_F$ with $v_- = -\frac{v_o}{A}$ ($C_T$ includes $C_F$): $v_o = -\frac{Q}{C_F + C_T/A}$. $\blacksquare$ $A > \frac{100C_T}{C_F} = 10^4$. This is how cameras and particle detectors count electrons: a thousand electrons become 1.6 mV.
}
{ (Batas cahaya) Dioda dengan responsivitas 0.9 A/W menerima daya rata-rata $P$ di pita 4 MHz. Di $P$ berapa derau tembaknya $2qI$ menyamai 1.7 nA rms tadi? ¦ (The light limit) A diode of responsivity 0.9 A/W receives an average power $P$ in a 4 MHz band. At which $P$ does its shot noise $2qI$ equal the 1.7 nA rms above?
. $I = \frac{(1.7\cdot10^{-9})^2}{2q\cdot4\cdot10^6} = 2.3$ µA, $P = 2.5$ µW. Di atasnya yang membatasi adalah cahayanya sendiri, bukan rangkaianmu. ¦ $I = \frac{(1.7\cdot10^{-9})^2}{2q\cdot4\cdot10^6} = 2.3$ µA, $P = 2.5$ µW. Above that the light itself is the limit, not your circuit.
}
? $R_F$ jadi 4 kali. Pita Butterworth-nya? ¦ $R_F$ becomes 4 times larger. Its Butterworth bandwidth?
+ Setengah ¦ Halves
- Seperempat ¦ A quarter
- Tetap ¦ Unchanged
- Dua kali ¦ Doubles
^ $\propto\frac{1}{\sqrt{R_F}}$.
? Tugas utama $C_F$? ¦ The main job of $C_F$?
+ Meredam dering ¦ Damping the ringing
- Memperlebar pita ¦ Widening the band
- Menghapus offset ¦ Removing the offset
- Menyimpan muatan sinyal ¦ Storing the signal charge
^ Ia memberi suku $s$ yang hilang. ¦ It supplies the missing $s$ term.
? 200 nA lewat $R_F = 1$ MΩ. $|v_o|$? ¦ 200 nA through $R_F = 1$ MΩ. $|v_o|$?
+ 0.2 V
- 5 V
- 0.2 mV
- 2 V
^ $iR_F$.
? Derau termal arus $R_F = 1$ MΩ dibanding 10 kΩ? ¦ The thermal current noise of $R_F = 1$ MΩ compared with 10 kΩ?
+ 10 kali lebih kecil ¦ 10 times less
- 10 kali lebih besar ¦ 10 times more
- 100 kali lebih kecil ¦ 100 times less
- Sama ¦ The same
^ $\sqrt{\frac{4kT}{R}}$.
? Memberi bias mundur pada dioda foto berguna karena? ¦ Reverse bias on a photodiode helps because?
+ Kapasitansinya turun ¦ Its capacitance falls
- Arus gelapnya hilang ¦ Its dark current vanishes
- Responsivitasnya dua kali ¦ Its responsivity doubles
- $R_F$ mengecil ¦ $R_F$ shrinks
^ $C_j$ turun dengan lebar deplesi. Arus gelapnya justru naik. ¦ $C_j$ falls as the depletion region widens. The dark current actually rises.
? Di frekuensi tinggi derau masukan naik karena? ¦ At high frequency the input noise rises because of?
+ $e_n\,\omega C_T$
- $\frac{4kT}{R_F}$
- Derau $\frac1f$ ¦ $\frac1f$ noise
- Arus bias ¦ Bias current
^ Derau tegangan op-amp yang lewat kapasitansi. ¦ The op-amp's voltage noise across the capacitance.
`),
];
