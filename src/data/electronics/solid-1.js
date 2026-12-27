// Solid-state circuits, part 1: transistor models for design, cascodes, open- and short-circuit time constants.
// Notation: ../notation.js. V_t = 25.85 mV (thermal voltage).
import { lesson } from '../notation.js';

export const SOLID_CORE = [
lesson('ss-model', 'ss-inti', 'Berapa gm dari satu ampere? ¦ How much gm from one ampere?', 'Batas yang nggak bisa dilewati transistor mana pun, dan satu rumus MOSFET yang berlaku dari nanoampere sampai miliampere. ¦ A limit no transistor can beat, and one MOSFET formula that holds from nanoamperes to milliamperes.', String.raw`
. Perancang analog membeli kecepatan dan ketelitian dengan $g_m$, dan membayarnya dengan arus. Jadi angka terpenting sebuah transistor adalah **kursnya**: $\frac{g_m}{I}$. ¦ An analogue designer buys speed and accuracy with $g_m$ and pays in current. So the most important number of a transistor is its **exchange rate**, $\frac{g_m}{I}$.
# Batas atasnya ¦ The upper limit
{! Untuk setiap transistor yang arusnya berupa pembawa yang meloncati dinding energi, $\frac{g_m}{I} \le \frac{q}{k_BT} = 38.7$ /V di suhu kamar. ¦ For every transistor whose current is carriers climbing over an energy barrier, $\frac{g_m}{I} \le \frac{q}{k_BT} = 38.7$ /V at room temperature.
. **Asumsi:** pembawanya jarang (Boltzmann), dan tegangan kendali $v$ menurunkan dinding paling banyak $q\,v$. ¦ **Assumption:** dilute carriers (Boltzmann), and a control voltage $v$ lowers the barrier by at most $q\,v$.
. Bagian pembawa yang energinya di atas dinding $U$ sebanding $e^{-U/k_BT}$. Dinding itu diturunkan $\eta qv$ dengan $\eta \le 1$, karena sebagian tegangan jatuh di kapasitor lain: $I = I_0e^{\eta v/V_t}$. ¦ The share of carriers with energy above a barrier $U$ goes as $e^{-U/k_BT}$. The barrier falls by $\eta qv$ with $\eta \le 1$, since part of the voltage drops across other capacitors: $I = I_0e^{\eta v/V_t}$.
= g_m = \frac{dI}{dv} = \frac{\eta I}{V_t} \le \frac{I}{V_t} \qquad\blacksquare
. BJT punya $\eta = 1$ karena basisnya menyentuh dinding itu langsung. Gerbang MOSFET menggerakkannya lewat pembagi kapasitor $\eta = \frac1n = \frac{C_{ox}}{C_{ox}+C_{dep}}$. ¦ A BJT has $\eta = 1$ because its base touches the barrier directly. A MOSFET's gate moves it through a capacitive divider, $\eta = \frac1n = \frac{C_{ox}}{C_{ox}+C_{dep}}$.
. **Batas berlakunya:** transistor yang arusnya **menembus** dinding (TFET) nggak tunduk padanya. Itulah alasan orang masih menelitinya. ¦ **Where it stops:** a transistor whose current **tunnels** through the barrier (TFET) is not bound by it. That is why people still research them.
}
# Satu rumus untuk semua arus ¦ One formula for every current
. Hukum kuadrat salah di arus kecil, eksponensial salah di arus besar. Rumus EKV menyambung keduanya, dengan arus spesifik $I_S = 2n\mu C_{ox}\frac WLV_t^2$: ¦ The square law fails at small currents and the exponential at large ones. The EKV formula joins them, with a specific current $I_S = 2n\mu C_{ox}\frac WLV_t^2$:
= I = I_S\ln^2\!\left(1 + e^{\frac{V_{GS}-V_T}{2nV_t}}\right), \qquad IC = \frac{I}{I_S}
{! Dengan **koefisien inversi** $IC$, $\frac{g_m}{I} = \frac{1}{nV_t}\cdot\frac{1 - e^{-\sqrt{IC}}}{\sqrt{IC}}$: ukuran, ambang, dan teknologinya hilang. ¦ With the **inversion coefficient** $IC$, $\frac{g_m}{I} = \frac{1}{nV_t}\cdot\frac{1 - e^{-\sqrt{IC}}}{\sqrt{IC}}$: size, threshold and technology drop out.
. **Asumsi:** jenuh, kanal panjang. ¦ **Assumption:** saturation, a long channel.
. Sebut $x = \frac{V_{GS}-V_T}{2nV_t}$ dan $u = \ln(1+e^x) = \sqrt{IC}$. Maka $\frac{du}{dx} = \frac{e^x}{1+e^x} = 1 - e^{-u}$. ¦ Call $x = \frac{V_{GS}-V_T}{2nV_t}$ and $u = \ln(1+e^x) = \sqrt{IC}$. Then $\frac{du}{dx} = \frac{e^x}{1+e^x} = 1 - e^{-u}$.
= \frac{g_m}{I} = \frac{1}{u^2}\cdot2u\,\frac{du}{dx}\cdot\frac{1}{2nV_t} = \frac{1-e^{-u}}{u}\cdot\frac{1}{nV_t} \qquad\blacksquare
. $IC \ll 1$ memberi batas eksponensial $\frac{1}{nV_t}$. $IC \gg 1$ memberi $\frac{1}{nV_t\sqrt{IC}} = \frac{2}{V_{ov}}$, hukum kuadrat. ¦ $IC \ll 1$ gives the exponential limit $\frac{1}{nV_t}$. $IC \gg 1$ gives $\frac{1}{nV_t\sqrt{IC}} = \frac{2}{V_{ov}}$, the square law.
. **Batas berlakunya:** di kanal pendek, kecepatan jenuh membuat $\frac{g_m}{I}$ jatuh lebih cepat, seperti $\frac{1}{IC}$. ¦ **Where it stops:** in short channels velocity saturation makes $\frac{g_m}{I}$ fall faster, as $\frac{1}{IC}$.
}
& ss-kurs $\frac{g_m}{I}$ MOSFET terhadap $IC$, dengan kedua batasnya dan BJT di atasnya. Geser $n$. ¦ $\frac{g_m}{I}$ of a MOSFET against $IC$, with both limits and the BJT above. Move $n$.
{= Sebuah penguat butuh hasil kali penguatan dan lebar pita 50 MHz dengan beban 2 pF. $n = 1.3$, $\mu C_{ox} = 300$ µA/V². Berapa arus dan $\frac WL$ untuk $IC = 0.1$, 1, 10, 100? ¦ An amplifier needs a gain-bandwidth product of 50 MHz with a 2 pF load. $n = 1.3$, $\mu C_{ox} = 300$ µA/V². Which current and $\frac WL$ for $IC = 0.1$, 1, 10, 100?
. $g_m = 2\pi\cdot50\cdot10^6\cdot2\cdot10^{-12} = 0.628$ mS. ¦ $g_m = 2\pi\cdot50\cdot10^6\cdot2\cdot10^{-12} = 0.628$ mS.
| $IC$ | $\frac{g_m}{I}$ (/V) | $I$ (µA) | $\frac WL$
| 0.1 | 25.5 | 24.6 | 473
| 1 | 18.8 | 33.4 | 64
| 10 | 9.0 | 69.7 | 13.4
| 100 | 3.0 | 211 | 4.1
. Dari 0.1 ke 1 kamu membayar 36% arus dan menghemat 7 kali luas. Itu sebabnya $IC \approx 1$ jadi titik awal kebanyakan rancangan hemat daya. ¦ From 0.1 to 1 you pay 36% more current and save 7 times the area. That is why $IC \approx 1$ is where most low-power designs start.
}
{= BJT dan MOSFET ($n = 1.3$, $IC = 1$) harus memberi 10 mS. Berapa arus masing-masing? ¦ A BJT and a MOSFET ($n = 1.3$, $IC = 1$) must give 10 mS. How much current does each need?
. BJT: $10\ \text{mS}\cdot25.85\ \text{mV} = 0.26$ mA. MOSFET: $\frac{10}{18.8} = 0.53$ mA. BJT-nya menarik arus basis, MOSFET-nya nggak. ¦ The BJT: $10\ \text{mS}\cdot25.85\ \text{mV} = 0.26$ mA. The MOSFET: $\frac{10}{18.8} = 0.53$ mA. The BJT draws base current, the MOSFET does not.
}
# Tantangan ¦ Challenges
{ Kapasitansi gerbang $\propto\frac WL$, jadi $f_T \propto \frac{g_m}{W/L} \propto \sqrt{IC}\left(1-e^{-\sqrt{IC}}\right)$. Kalikan dengan $\frac{g_m}{I}$. Bagaimana perilaku hasil kalinya, dan $IC$ mana yang memberi 90% nilai akhirnya? ¦ The gate capacitance is $\propto\frac WL$, so $f_T \propto \frac{g_m}{W/L} \propto \sqrt{IC}\left(1-e^{-\sqrt{IC}}\right)$. Multiply by $\frac{g_m}{I}$. How does the product behave, and which $IC$ gives 90% of its final value?
. $\left(1-e^{-\sqrt{IC}}\right)^2$: naik terus ke 1, tanpa puncak. $1-e^{-u} = 0.949$: $u = 2.97$, $IC = 8.8$. Dengan kecepatan jenuh ia turun lagi setelah itu, jadi puncaknya ada di sekitar 10: titik kerja favorit rangkaian radio. ¦ $\left(1-e^{-\sqrt{IC}}\right)^2$: it rises towards 1 without a peak. $1-e^{-u} = 0.949$: $u = 2.97$, $IC = 8.8$. Velocity saturation makes it fall again beyond, so the peak lies around 10: the favourite operating point of radio circuits.
}
{ (Titik suhu nol) $\mu \propto T^{-3/2}$ dan $V_T$ turun 1 mV/K. Buktikan menurut hukum kuadrat ada satu $V_{ov}$ yang arusnya nggak bergantung suhu, dan hitung di 300 K. ¦ (The zero-temperature point) $\mu \propto T^{-3/2}$ and $V_T$ falls by 1 mV/K. Prove from the square law that there is one $V_{ov}$ whose current does not depend on temperature, and find it at 300 K.
. $\frac{1}{I}\frac{dI}{dT} = -\frac{3}{2T} + \frac{2}{V_{ov}}\cdot1\ \text{mV/K} = 0$: $V_{ov} = \frac{4T}{3}\cdot1\ \text{mV/K} = 0.4$ V. $\blacksquare$ ¦ $\frac{1}{I}\frac{dI}{dT} = -\frac{3}{2T} + \frac{2}{V_{ov}}\cdot1\ \text{mV/K} = 0$: $V_{ov} = \frac{4T}{3}\cdot1\ \text{mV/K} = 0.4$ V. $\blacksquare$
. Di bawahnya arus **naik** dengan suhu. Chip modern bekerja di sana, jadi chip panas bisa lebih cepat, dan lebih bocor. ¦ Below it the current **rises** with temperature. Modern chips work there, so a hot chip can be faster, and leakier.
}
{ Buktikan saklar yang tunduk pada batas tadi butuh paling sedikit $V_t\ln10 = 60$ mV per dekade arus. Berapa catu daya terkecil sebuah gerbang yang harus punya $\frac{I_{on}}{I_{off}} = 10^4$? ¦ Prove that a switch bound by the limit above needs at least $V_t\ln10 = 60$ mV per decade of current. What is the smallest supply of a gate that must have $\frac{I_{on}}{I_{off}} = 10^4$?
. $\frac{d\ln I}{dv} \le \frac{1}{V_t}$, integralkan: $\ln\frac{I_{on}}{I_{off}} \le \frac{\Delta v}{V_t}$. Untuk $10^4$: 0.24 V. $\blacksquare$ ¦ $\frac{d\ln I}{dv} \le \frac{1}{V_t}$, integrate: $\ln\frac{I_{on}}{I_{off}} \le \frac{\Delta v}{V_t}$. For $10^4$: 0.24 V. $\blacksquare$
. Ini alasan catu daya prosesor macet di sekitar 0.7 V selama dua puluh tahun. ¦ This is why processor supplies have been stuck around 0.7 V for twenty years.
}
? BJT dengan 0.5 mA. $g_m$? ¦ A BJT at 0.5 mA. $g_m$?
+ 19.3 mS
- 38.7 mS
- 5 mS
- 0.5 mS
^ $\frac{I}{V_t}$.
? MOSFET dengan $IC = 0.01$. Arusnya digandakan pada ukuran sama, $g_m$? ¦ A MOSFET at $IC = 0.01$. Its current doubles at the same size, $g_m$?
+ Hampir dua kali ¦ Almost doubles
- $\sqrt2$ kali ¦ Rises by $\sqrt2$
- Tetap ¦ Unchanged
- Empat kali ¦ Rises fourfold
^ Di inversi lemah $g_m \propto I$. ¦ In weak inversion $g_m \propto I$.
? Dan di $IC = 100$? ¦ And at $IC = 100$?
+ $\sqrt2$ kali ¦ Rises by $\sqrt2$
- Dua kali ¦ Doubles
- Tetap ¦ Unchanged
- Empat kali ¦ Rises fourfold
^ Hukum kuadrat. ¦ The square law.
? Didinginkan ke 77 K, batas $\frac{g_m}{I}$ jadi? ¦ Cooled to 77 K, the limit on $\frac{g_m}{I}$ becomes?
+ 151 /V
- 38.7 /V
- 9.9 /V
- 76 /V
^ $\propto\frac1T$.
? $n = 1.5$. Kemiringan bawah ambangnya paling baik? ¦ $n = 1.5$. Its best subthreshold slope?
+ 89 mV/dekade ¦ 89 mV/decade
- 60 mV/dekade ¦ 60 mV/decade
- 40 mV/dekade ¦ 40 mV/decade
- 134 mV/dekade ¦ 134 mV/decade
^ $nV_t\ln10$.
? Untuk $g_m$ yang sama, $IC$ kecil berarti? ¦ For the same $g_m$, a small $IC$ means?
+ Arus kecil, transistor besar ¦ Little current, a large transistor
- Arus kecil, transistor kecil ¦ Little current, a small transistor
- Arus besar, transistor besar ¦ Much current, a large transistor
- Arus besar, transistor kecil ¦ Much current, a small transistor
^ Lihat tabel contohnya. ¦ See the table of the example.
`),

lesson('ss-kaskode', 'ss-inti', 'Kaskode sampai batasnya ¦ Cascodes to their limit', 'Menumpuk transistor mengalikan hambatan keluarannya. Di BJT ada batasnya, di MOS yang habis duluan adalah tegangannya. ¦ Stacking transistors multiplies their output resistance. A BJT has a limit, a MOS runs out of voltage first.', String.raw`
. Penguatan satu tahap adalah $g_mR_{out}$, dan $g_m$ sudah dibatasi arusnya. Sisanya permainan $R_{out}$. ¦ The gain of a stage is $g_mR_{out}$, and $g_m$ is limited by its current. What is left is a game of $R_{out}$.
@ skema/ssKaskode Q1 mengubah tegangan jadi arus, Q2 menahan kolektor Q1 tetap diam. ¦ Q1 turns voltage into current, Q2 keeps Q1's collector still.
# Hambatan keluaran ¦ Output resistance
{! Transistor dengan hambatan $R$ di emitornya punya $R_{out} = r_o + (1 + g_mr_o)(R\parallel r_\pi)$. Untuk BJT ini nggak pernah melewati $\approx\beta r_o$, untuk MOS ($r_\pi = \infty$) nggak ada batasnya. ¦ A transistor with resistance $R$ in its emitter has $R_{out} = r_o + (1 + g_mr_o)(R\parallel r_\pi)$. For a BJT this never exceeds $\approx\beta r_o$, for a MOS ($r_\pi = \infty$) there is no limit.
. **Asumsi:** sinyal kecil, basis di tegangan tetap. ¦ **Assumption:** small signals, the base at a fixed voltage.
. Dorong arus uji $i$ ke kolektor. Semuanya keluar lewat $R\parallel r_\pi$, jadi emitornya naik $v_e = i(R\parallel r_\pi)$. Sumber $g_mv_{be} = -g_mv_e$, maka lewat $r_o$ mengalir $i + g_mv_e$: ¦ Push a test current $i$ into the collector. All of it leaves through $R\parallel r_\pi$, so the emitter rises by $v_e = i(R\parallel r_\pi)$. The source is $g_mv_{be} = -g_mv_e$, so $r_o$ carries $i + g_mv_e$:
= v = v_e + r_o(i + g_mv_e) = i\left[r_o + (1+g_mr_o)(R\parallel r_\pi)\right]
. Terbesar saat $R\to\infty$: $r_o(1 + g_mr_\pi) + r_\pi \approx (\beta+1)r_o$. $\blacksquare$ ¦ Greatest for $R\to\infty$: $r_o(1 + g_mr_\pi) + r_\pi \approx (\beta+1)r_o$. $\blacksquare$
. Artinya: arus basis adalah lubang yang nggak bisa ditutup dengan kaskode. Kaskode kedua pada BJT percuma. ¦ In words: base current is a leak that no cascode can close. A second cascode on a BJT is useless.
. **Batas berlakunya:** di tegangan tinggi, ionisasi tumbukan menambah arus ke substrat dan memotong $R_{out}$ MOS juga. ¦ **Where it stops:** at high voltage impact ionisation adds a current into the substrate and cuts the $R_{out}$ of a MOS too.
}
{= BJT 1 mA, $\beta = 150$, $V_A = 80$ V, dikaskode dengan transistor yang sama. $R_{out}$ dan penguatannya dengan beban sumber arus ideal? ¦ A 1 mA BJT, $\beta = 150$, $V_A = 80$ V, cascoded with an identical one. $R_{out}$ and the gain with an ideal current source load?
. $r_o = 80$ kΩ, $g_m = 38.7$ mS, $r_\pi = 3.88$ kΩ: $r_o\parallel r_\pi = 3.70$ kΩ, $R_{out} = 80 + 3096\cdot3.70 = 11.5$ MΩ. ¦ $r_o = 80$ kΩ, $g_m = 38.7$ mS, $r_\pi = 3.88$ kΩ: $r_o\parallel r_\pi = 3.70$ kΩ, $R_{out} = 80 + 3096\cdot3.70 = 11.5$ MΩ.
. Penguatan $3095$ jadi $446\,000$, 113 dB dari dua transistor. Beban sungguhan harus sama bagusnya, jadi ia pun dikaskode. ¦ A gain of $3095$ becomes $446\,000$, 113 dB from two transistors. A real load must be just as good, so it is cascoded too.
}
# Memperkuat penahannya ¦ Boosting the guard
{! (Penguatan ditingkatkan) Kalau gerbang kaskode digerakkan penguat $A$ yang mengukur source-nya, $R_{out} \approx g_mr_o^2(1+A)$. ¦ (Gain boosting) If the gate of the cascode is driven by an amplifier $A$ that senses its source, $R_{out} \approx g_mr_o^2(1+A)$.
. **Asumsi:** dua MOS yang sama, $A$ dari frekuensi nol sampai jauh di bawah $f_T$. ¦ **Assumption:** two equal MOS, $A$ constant from zero to far below $f_T$.
. Source naik $v_s$, gerbang turun $Av_s$: $v_{gs} = -(1+A)v_s$. Di rumus tadi $g_m$ jadi $g_m(1+A)$, dan $R = r_o$. $\blacksquare$ ¦ The source rises by $v_s$, the gate falls by $Av_s$: $v_{gs} = -(1+A)v_s$. In the formula above $g_m$ becomes $g_m(1+A)$, and $R = r_o$. $\blacksquare$
. Yang istimewa: ini nggak memakan tegangan sama sekali, berbeda dari menumpuk transistor ketiga. ¦ What is special: it costs no voltage at all, unlike stacking a third transistor.
. **Batas berlakunya:** $A$ punya pita sendiri. Kalau pitanya terlalu sempit, muncul pasangan pole dan zero berdekatan yang membuat ekor lambat saat *settling*. Lihat [kompensasi](#/electronics/lessons/ss-kompensasi). ¦ **Where it stops:** $A$ has a bandwidth of its own. If too narrow, a closely spaced pole and zero appear and leave a slow tail in the settling. See [compensation](#/electronics/lessons/ss-kompensasi).
}
{= MOS: $g_m = 2$ mS, $r_o = 50$ kΩ, $V_{ov} = 0.2$ V, catu 1.8 V. Penguatan kaskode NMOS dengan beban kaskode PMOS yang sama, dan ayunan keluarannya? ¦ MOS: $g_m = 2$ mS, $r_o = 50$ kΩ, $V_{ov} = 0.2$ V, a 1.8 V supply. The gain of an NMOS cascode with an equal PMOS cascode load, and its output swing?
. $R_{out} = 50 + 101\cdot50 = 5.1$ MΩ tiap sisi, berdua 2.55 MΩ: penguatan 5100, 74 dB dalam **satu** tahap. ¦ $R_{out} = 50 + 101\cdot50 = 5.1$ MΩ per side, 2.55 MΩ together: a gain of 5100, 74 dB in **one** stage.
. Empat transistor harus tetap jenuh: $1.8 - 4\cdot0.2 = 1.0$ V. Di catu 0.8 V nggak ada yang tersisa, dan itu yang mematikan kaskode di teknologi terbaru. ¦ Four transistors must stay saturated: $1.8 - 4\cdot0.2 = 1.0$ V. At a 0.8 V supply nothing is left, and that is what kills the cascode in the latest technologies.
}
& ss-tumpuk $R_{out}$ BJT dan MOS terhadap hambatan $R$ di emitor atau source. Geser $\beta$. ¦ $R_{out}$ of a BJT and a MOS against the resistance $R$ in the emitter or source. Move $\beta$.
# Tantangan ¦ Challenges
{ (Rumus Blackman) Buktikan impedansi di sebuah pasangan titik dalam rangkaian berumpan balik adalah $Z = Z_0\frac{1+T_{sc}}{1+T_{oc}}$, dengan $T_{sc}$ dan $T_{oc}$ penguatan loop saat pasangan itu dihubung singkat dan dibuka, dan $Z_0$ impedansi saat sumber terkendalinya dimatikan. ¦ (Blackman's formula) Prove that the impedance at a pair of terminals in a feedback circuit is $Z = Z_0\frac{1+T_{sc}}{1+T_{oc}}$, with $T_{sc}$ and $T_{oc}$ the loop gains with that pair shorted and open, and $Z_0$ the impedance with the dependent source turned off.
. Sumber terkendali $s = g\,x$, dan karena linear $x = as + bi$, $v = cs + Z_0i$. Terbuka ($i = 0$): $T_{oc} = -ga$. Hubung singkat ($v = 0$): $i = -\frac{cs}{Z_0}$, $T_{sc} = -g\left(a - \frac{bc}{Z_0}\right)$. ¦ The dependent source is $s = g\,x$, and by linearity $x = as + bi$, $v = cs + Z_0i$. Open ($i = 0$): $T_{oc} = -ga$. Shorted ($v = 0$): $i = -\frac{cs}{Z_0}$, $T_{sc} = -g\left(a - \frac{bc}{Z_0}\right)$.
. Dengan $s = \frac{gbi}{1-ga}$: $\frac vi = Z_0 + \frac{gbc}{1-ga} = Z_0\frac{1 - ga + gbc/Z_0}{1-ga}$. $\blacksquare$ ¦ With $s = \frac{gbi}{1-ga}$: $\frac vi = Z_0 + \frac{gbc}{1-ga} = Z_0\frac{1 - ga + gbc/Z_0}{1-ga}$. $\blacksquare$
. Untuk kaskode: $T_{oc} = 0$ dan rumus $R_{out}$ di atas muncul dalam satu baris. ¦ For the cascode $T_{oc} = 0$, and the $R_{out}$ formula above appears in one line.
}
{ (Pasangan dengan degenerasi) Pasangan BJT dengan $R_E$ di tiap emitor. Buktikan $v_{id} = V_t\ln\frac{I_1}{I_2} + R_E(I_1 - I_2)$, dan hitung lebar daerah linearnya (sampai 90% arus pindah) untuk ekor 1 mA, $R_E = 0$ dan 200 Ω. ¦ (A degenerated pair) A BJT pair with $R_E$ in each emitter. Prove that $v_{id} = V_t\ln\frac{I_1}{I_2} + R_E(I_1 - I_2)$, and work out its range (until 90% of the current is on one side) for a 1 mA tail, $R_E = 0$ and 200 Ω.
. Jumlahkan tegangan di loop emitor. $I_1 = 0.9$, $I_2 = 0.1$ mA: $V_t\ln9 = 56.8$ mV, dan $56.8 + 200\cdot0.8 = 217$ mV. $\blacksquare$ ¦ Add the voltages around the emitter loop. $I_1 = 0.9$, $I_2 = 0.1$ mA: $V_t\ln9 = 56.8$ mV, and $56.8 + 200\cdot0.8 = 217$ mV. $\blacksquare$
. Harganya $g_m$ yang turun $1 + g_mR_E$ kali. ¦ The price is a $g_m$ lower by a factor $1 + g_mR_E$.
}
{ (Kaskode lipat) Arus sinyal NMOS dibelokkan ke kaskode PMOS. Buktikan daya listriknya kira-kira dua kali kaskode teleskop dengan GBW sama, dan sebutkan apa yang didapat sebagai gantinya. ¦ (The folded cascode) The signal current of an NMOS is bent into a PMOS cascode. Prove that it burns about twice the power of a telescopic cascode of the same GBW, and say what you get in return.
. GBW $= \frac{g_m}{2\pi C_L}$ menetapkan arus $I$ pasangan masukan. Cabang kaskodenya harus menampung seluruh $I$ saat *slewing*, jadi butuh arus sendiri $\ge I$: total $2I$. $\blacksquare$ ¦ GBW $= \frac{g_m}{2\pi C_L}$ fixes the current $I$ of the input pair. The cascode branch must absorb all of $I$ while slewing, so it needs its own current $\ge I$: $2I$ in total. $\blacksquare$
. Gantinya: masukan bisa menyentuh salah satu catu, dan ayunannya bertambah satu $V_{ov}$ karena ekornya nggak lagi satu tumpukan dengan keluaran. ¦ In return, the input can reach one supply rail, and the swing grows by one $V_{ov}$ because the tail is no longer in the same stack as the output.
}
? Kaskode MOS, $g_mr_o = 40$. $R_{out}$ sekitar? ¦ A MOS cascode with $g_mr_o = 40$. $R_{out}$ is about?
+ $42r_o$
- $2r_o$
- $1600r_o$
- $80r_o$
^ $r_o + (1+40)r_o$.
? BJT $\beta = 200$, $r_o = 100$ kΩ. $R_{out}$ paling besar? ¦ A BJT with $\beta = 200$, $r_o = 100$ kΩ. The greatest $R_{out}$?
+ 20 MΩ
- 100 kΩ
- 400 MΩ
- $\infty$
^ $(\beta+1)r_o$.
? Selain $R_{out}$, kaskode juga? ¦ Besides $R_{out}$, a cascode also?
+ Menghapus efek Miller ¦ Removes the Miller effect
- Menggandakan $g_m$ ¦ Doubles $g_m$
- Menurunkan derau termal jadi nol ¦ Brings thermal noise to zero
- Menghemat tegangan ¦ Saves voltage
^ Kolektor Q1 diam, jadi $C_\mu$-nya hanya melihat penguatan sekitar 1. ¦ Q1's collector stands still, so its $C_\mu$ sees a gain of only about 1.
? Penguat bantu $A = 50$. $R_{out}$ kaskode MOS naik? ¦ A helper amplifier with $A = 50$. The $R_{out}$ of a MOS cascode rises by?
+ 51 kali ¦ 51 times
- 2500 kali ¦ 2500 times
- 2 kali ¦ 2 times
- 25 kali ¦ 25 times
^ $1+A$.
? Dari mana derau kaskode terutama datang? ¦ Where does the noise of a cascode mainly come from?
+ Transistor masukan ¦ The input transistor
- Transistor kaskode ¦ The cascode transistor
- Keduanya sama ¦ Both equally
- Kapasitor beban ¦ The load capacitor
^ Arus derau kaskodenya berputar lewat dirinya sendiri: di emitornya hanya ada $r_o$ yang besar. ¦ The cascode's noise current circulates within itself: its emitter sees only a large $r_o$.
? Tiga MOS ditumpuk, masing-masing $V_{ov} = 0.15$ V. Tegangan keluaran terendahnya paling baik? ¦ Three stacked MOS, $V_{ov} = 0.15$ V each. The lowest output voltage at best?
+ 0.45 V
- 0.15 V
- 0.30 V
- 1.05 V
^ $3V_{ov}$ dengan bias yang pas. ¦ $3V_{ov}$ with just the right bias.
`),

lesson('ss-oct', 'ss-inti', 'Cari simpul paling lambat ¦ Find the slowest node', 'Konstanta waktu rangkaian terbuka: batas bawah lebar pita dari penjumlahan, sekaligus daftar tersangka. ¦ Open-circuit time constants: a lower bound on bandwidth by addition, and a list of suspects.', String.raw`
. Di [respons frekuensi](#/electronics/lessons/dv-frekuensi) kamu membuktikan $b_1 = \sum R_{i0}C_i$. Sekarang pertanyaan perancang: seberapa bisa dipercaya, dan apa yang harus diperbaiki? ¦ In [frequency response](#/electronics/lessons/dv-frekuensi) you proved $b_1 = \sum R_{i0}C_i$. Now the designer's question: how far can you trust it, and what should you fix?
# Berapa salahnya? ¦ How wrong is it?
{! Kalau semua pole nyata dan nggak ada zero, $\frac{1}{b_1} \le \omega_{3dB} \le p_1$ dengan $p_1$ pole paling lambat. Taksiran $\frac{1}{b_1}$ selalu **pesimis**. ¦ If all poles are real and there are no zeros, $\frac{1}{b_1} \le \omega_{3dB} \le p_1$, with $p_1$ the slowest pole. The estimate $\frac{1}{b_1}$ is always **pessimistic**.
. **Asumsi:** $H = \frac{A_0}{\prod(1+s\tau_i)}$ dengan $\tau_i > 0$, jadi $b_1 = \sum\tau_i$. ¦ **Assumption:** $H = \frac{A_0}{\prod(1+s\tau_i)}$ with $\tau_i > 0$, so $b_1 = \sum\tau_i$.
. Untuk $a, b \ge 0$ dan $ab \le 2$: $(1+a^2)(1+b^2) = 1 + a^2 + b^2 + a^2b^2 \le 1 + (a+b)^2$, karena $a^2b^2 \le 2ab$. Gabungkan satu per satu di $\omega = \frac{1}{b_1}$, dengan $a_i = \omega\tau_i$ yang berjumlah 1: ¦ For $a, b \ge 0$ with $ab \le 2$: $(1+a^2)(1+b^2) = 1 + a^2 + b^2 + a^2b^2 \le 1 + (a+b)^2$, since $a^2b^2 \le 2ab$. Merge them one by one at $\omega = \frac{1}{b_1}$, with $a_i = \omega\tau_i$ adding up to 1:
= \prod(1+a_i^2) \le 1 + \left(\sum a_i\right)^2 = 2
. Jadi di sana $|H| \ge \frac{A_0}{\sqrt2}$: pitanya belum habis. Batas atasnya jelas, karena faktor lain hanya memperkecil $|H|$. $\blacksquare$ ¦ So there $|H| \ge \frac{A_0}{\sqrt2}$: the band has not ended yet. The upper bound is clear, since the other factors only reduce $|H|$. $\blacksquare$
. **Batas berlakunya:** pole kompleks atau zero merusak keduanya. $N$ pole sama: taksirannya $\frac{p}{N}$, sebenarnya $p\sqrt{2^{1/N}-1}$, untuk $N = 3$ 0.33 lawan 0.51. ¦ **Where it stops:** complex poles or zeros break both bounds. For $N$ equal poles the estimate is $\frac{p}{N}$, the truth $p\sqrt{2^{1/N}-1}$: for $N = 3$, 0.33 against 0.51.
}
{= Emitor bersama 1 mA: $R_s = 1$ kΩ, $\beta = 100$, $C_\pi = 20$ pF, $C_\mu = 2$ pF, $R_L = 3$ kΩ, $C_L = 5$ pF. Siapa yang paling lambat? ¦ A common emitter at 1 mA: $R_s = 1$ kΩ, $\beta = 100$, $C_\pi = 20$ pF, $C_\mu = 2$ pF, $R_L = 3$ kΩ, $C_L = 5$ pF. Which node is the slowest?
. $R_s\parallel r_\pi = 721$ Ω. $C_\pi$: 14.4 ns. $C_\mu$ melihat $721 + 3000 + 38.7\ \text{mS}\cdot721\cdot3000 = 87.4$ kΩ: **175 ns**. $C_L$: 15 ns. ¦ $R_s\parallel r_\pi = 721$ Ω. $C_\pi$: 14.4 ns. $C_\mu$ sees $721 + 3000 + 38.7\ \text{mS}\cdot721\cdot3000 = 87.4$ kΩ: **175 ns**. $C_L$: 15 ns.
. Jumlahnya 204 ns, 0.78 MHz, dan 86%-nya dari kapasitor terkecil. Tambah kaskode: $C_\mu$ hanya melihat 1.47 kΩ, dan totalnya turun ke 38.9 ns, **4.1 MHz**. ¦ The sum is 204 ns, 0.78 MHz, and 86% of it comes from the smallest capacitor. Add a cascode: $C_\mu$ sees only 1.47 kΩ, and the total falls to 38.9 ns, **4.1 MHz**.
}
& ss-taksir Penguat dengan dua pole nyata: $|H|$ sesungguhnya, dan taksiran satu pole di $\frac{1}{b_1}$. Geser perbandingan polenya. ¦ An amplifier with two real poles: the true $|H|$, and the one-pole estimate at $\frac{1}{b_1}$. Move the ratio of the poles.
# Tunda dan waktu naik ¦ Delay and rise time
{! (Elmore) Anggap respons impuls $h(t) \ge 0$ sebagai sebaran waktu tiba. Rata-ratanya tepat $b_1$, dan untuk tahap yang diseri, tunda dijumlahkan dan **kuadrat** lebarnya dijumlahkan. ¦ (Elmore) Treat an impulse response $h(t) \ge 0$ as a distribution of arrival times. Its mean is exactly $b_1$, and for stages in series the delays add and the **squares** of the widths add.
. **Asumsi:** $h \ge 0$ (respons langkah nggak melewati batas) dan $H = \frac{1 + 0\cdot s}{1 + b_1s + b_2s^2 + \dots}$. ¦ **Assumption:** $h \ge 0$ (no overshoot in the step response) and $H = \frac{1 + 0\cdot s}{1 + b_1s + b_2s^2 + \dots}$.
. $H(s) = \int h\,e^{-st}dt = 1 - s\,\overline t + \frac{s^2}{2}\overline{t^2} - \dots$, dan $\frac{1}{1+b_1s+b_2s^2} = 1 - b_1s + (b_1^2 - b_2)s^2 - \dots$ Samakan: $\overline t = b_1$ dan ragamnya $\sigma^2 = \overline{t^2} - \overline t^2 = b_1^2 - 2b_2$. ¦ $H(s) = \int h\,e^{-st}dt = 1 - s\,\overline t + \frac{s^2}{2}\overline{t^2} - \dots$, and $\frac{1}{1+b_1s+b_2s^2} = 1 - b_1s + (b_1^2 - b_2)s^2 - \dots$ Match: $\overline t = b_1$, and the variance is $\sigma^2 = \overline{t^2} - \overline t^2 = b_1^2 - 2b_2$.
. Tahap seri: $H$ dikalikan, jadi $\ln H$ dijumlahkan, dan suku $s$ serta $s^2$ dari $\ln H$ adalah $-\overline t$ dan $\frac{\sigma^2}{2}$. $\blacksquare$ ¦ In series the $H$ multiply, so $\ln H$ add, and the $s$ and $s^2$ terms of $\ln H$ are $-\overline t$ and $\frac{\sigma^2}{2}$. $\blacksquare$
. Dari situ aturan $t_r \approx \sqrt{t_{r1}^2 + t_{r2}^2 + \dots}$, dan taksiran tunda jalur logam di setiap chip digital. ¦ Hence the rule $t_r \approx \sqrt{t_{r1}^2 + t_{r2}^2 + \dots}$, and the delay estimate of the metal wires in every digital chip.
. **Batas berlakunya:** rata-rata bukan titik tengah. Untuk satu RC, tunda 50% adalah $0.69RC$, bukan $RC$. ¦ **Where it stops:** a mean is not a midpoint. For one RC the 50% delay is $0.69RC$, not $RC$.
}
{= Osiloskop 100 MHz mengukur pulsa bertepi 2 ns lewat probe 200 MHz. Yang terbaca? ¦ A 100 MHz oscilloscope measures a 2 ns edge through a 200 MHz probe. What does it read?
. $t_r = \frac{0.35}{f}$: 3.5 ns dan 1.75 ns. $\sqrt{2^2 + 3.5^2 + 1.75^2} = 4.4$ ns. Yang kamu ukur terutama alatmu sendiri. ¦ $t_r = \frac{0.35}{f}$: 3.5 ns and 1.75 ns. $\sqrt{2^2 + 3.5^2 + 1.75^2} = 4.4$ ns. You are mostly measuring your own instruments.
}
# Tantangan ¦ Challenges
{ (Koefisien kedua) Buktikan untuk dua kapasitor $b_2 = R_{10}C_1\cdot R_{2}^{(1)}C_2$, dengan $R_2^{(1)}$ hambatan yang dilihat $C_2$ saat $C_1$ **dihubung singkat**. Lalu tunjukkan $R_{10}R_2^{(1)} = R_{20}R_1^{(2)}$. ¦ (The second coefficient) Prove that for two capacitors $b_2 = R_{10}C_1\cdot R_{2}^{(1)}C_2$, with $R_2^{(1)}$ the resistance seen by $C_2$ with $C_1$ **shorted**. Then show that $R_{10}R_2^{(1)} = R_{20}R_1^{(2)}$.
. $C_i$ hanya muncul sebagai $sC_i$, dan tiap kapasitor masuk linear: penyebutnya $1 + s(R_{10}C_1 + R_{20}C_2) + s^2kC_1C_2$. Biarkan $C_1\to\infty$ (hubung singkat): penyebutnya jadi $sC_1(R_{10} + skC_2)$, dengan konstanta waktu $\frac{kC_2}{R_{10}}$ yang harus sama dengan $R_2^{(1)}C_2$. Jadi $k = R_{10}R_2^{(1)}$. Tukar perannya dan dapatkan yang kedua. $\blacksquare$ ¦ $C_i$ appears only as $sC_i$, and each capacitor enters linearly: the denominator is $1 + s(R_{10}C_1 + R_{20}C_2) + s^2kC_1C_2$. Let $C_1\to\infty$ (a short): it becomes $sC_1(R_{10} + skC_2)$, whose time constant $\frac{kC_2}{R_{10}}$ must equal $R_2^{(1)}C_2$. So $k = R_{10}R_2^{(1)}$. Swap the roles for the second. $\blacksquare$
}
{ (Netralisasi) Di penguat diferensial, pasang $C_N$ dari tiap keluaran ke masukan yang **berlawanan**. Buktikan $C_N = C_{gd}$ menghapus efek Miller. Apa yang terjadi kalau $C_N$ 20% terlalu besar dan penguatannya 30? ¦ (Neutralisation) In a differential amplifier connect $C_N$ from each output to the **opposite** input. Prove that $C_N = C_{gd}$ removes the Miller effect. What happens if $C_N$ is 20% too large and the gain is 30?
. Arus lewat $C_{gd}$: $s C_{gd}(1+A)v$, lewat $C_N$: $sC_N(1-A)v$. Jumlahnya $s\left[(C_{gd}+C_N) + A(C_{gd}-C_N)\right]v = 2sC_{gd}v$. $\blacksquare$ ¦ Current through $C_{gd}$: $s C_{gd}(1+A)v$, through $C_N$: $sC_N(1-A)v$. Their sum is $s\left[(C_{gd}+C_N) + A(C_{gd}-C_N)\right]v = 2sC_{gd}v$. $\blacksquare$
. 20% kelebihan: $C_{gd}(2.2 - 6) = -3.8C_{gd}$. Kapasitansi negatif: bisa menghapus $C_{gs}$ juga, atau membuatnya berosilasi. ¦ 20% too much: $C_{gd}(2.2 - 6) = -3.8C_{gd}$. A negative capacitance: it can cancel $C_{gs}$ too, or make the circuit oscillate.
}
{ (Jalur RC) Kawat berhambatan total $R$ dan kapasitansi $C$ dibagi jadi $N$ potong. Buktikan tunda Elmore-nya $\frac{RC}{2}\left(1+\frac1N\right)$. Kenapa kawat dua kali lebih panjang empat kali lebih lambat, dan apa obatnya? ¦ (The RC wire) A wire of total resistance $R$ and capacitance $C$ is cut into $N$ pieces. Prove that its Elmore delay is $\frac{RC}{2}\left(1+\frac1N\right)$. Why is a wire twice as long four times as slow, and what is the cure?
. $\sum_{k=1}^N\frac{kR}{N}\cdot\frac CN = \frac{RC}{N^2}\cdot\frac{N(N+1)}{2}$. $\blacksquare$ ¦ $\sum_{k=1}^N\frac{kR}{N}\cdot\frac CN = \frac{RC}{N^2}\cdot\frac{N(N+1)}{2}$. $\blacksquare$
. $R$ dan $C$ sama-sama $\propto\ell$. Sisipkan inverter penguat tiap beberapa ratus mikrometer dan tundanya kembali linear terhadap $\ell$. ¦ Both $R$ and $C$ are $\propto\ell$. Insert repeaters every few hundred micrometres and the delay is linear in $\ell$ again.
}
? Tiga konstanta waktu 2, 3, dan 5 ns. Taksiran pitanya? ¦ Three time constants of 2, 3 and 5 ns. The estimated bandwidth?
+ 16 MHz
- 32 MHz
- 100 MHz
- 53 MHz
^ $\frac{1}{2\pi\cdot10\ \text{ns}}$.
? Pita sesungguhnya (pole nyata, tanpa zero)? ¦ The true bandwidth (real poles, no zeros)?
+ Paling sedikit segitu ¦ At least that much
- Paling banyak segitu ¦ At most that much
- Tepat segitu ¦ Exactly that much
- Nggak bisa dibandingkan ¦ Cannot be compared
^ Taksirannya batas bawah. ¦ The estimate is a lower bound.
? Kapasitor mana yang diperbaiki dulu? ¦ Which capacitor do you fix first?
+ Yang $R_{i0}C_i$-nya terbesar ¦ The one with the largest $R_{i0}C_i$
- Yang $C$-nya terbesar ¦ The one with the largest $C$
- Yang di keluaran ¦ The one at the output
- Yang $R$-nya terbesar ¦ The one with the largest $R$
^ Daftarnya adalah daftar tersangka. ¦ The list is a list of suspects.
? Apakah tiap $R_{i0}C_i$ sebuah pole? ¦ Is every $R_{i0}C_i$ a pole?
+ Nggak, hanya jumlahnya yang bermakna ¦ No, only their sum has meaning
- Ya, selalu ¦ Yes, always
- Ya, kalau ada zero ¦ Yes, if there are zeros
- Hanya yang terbesar ¦ Only the largest
^ $\sum R_{i0}C_i = \sum\frac{1}{p_i}$, jumlah lawan jumlah. ¦ $\sum R_{i0}C_i = \sum\frac{1}{p_i}$, sum against sum.
? Dua tahap bertepi 3 ns dan 4 ns diseri. Waktu naiknya? ¦ Two stages with 3 ns and 4 ns edges in series. The rise time?
+ 5 ns
- 7 ns
- 4 ns
- 3.5 ns
^ Kuadratnya dijumlahkan. ¦ The squares add.
? Kapasitor kopling 10 µF ikut dijumlahkan di OCT? ¦ Does a 10 µF coupling capacitor count in the OCT sum?
+ Nggak, ia dianggap hubung singkat ¦ No, it is treated as a short
- Ya, dan ia menang ¦ Yes, and it dominates
- Ya, tapi dibagi $\beta$ ¦ Yes, but divided by $\beta$
- Hanya kalau di emitor ¦ Only if in the emitter
^ Ia menentukan batas **bawah** pita. Itu materi berikutnya. ¦ It sets the **lower** end of the band. That is the next lesson.
`),

lesson('ss-sct', 'ss-inti', 'Ujung bawah pita ¦ The lower end of the band', 'Konstanta waktu hubung singkat, kembaran OCT untuk kapasitor besar, dan cara membagi mikrofarad dengan adil. ¦ Short-circuit time constants, the twin of OCT for the large capacitors, and how to share out microfarads fairly.', String.raw`
. Kapasitor kopling memisahkan bias antar tahap, kapasitor bypass mengembalikan penguatan. Keduanya mati di frekuensi rendah. Di mana? ¦ Coupling capacitors separate the bias of the stages, bypass capacitors restore the gain. Both give up at low frequency. Where?
# Kembarannya ¦ The twin
{! Penyebut rangkaian berkapasitor $n$ buah adalah $s^n + s^{n-1}\sum\frac{1}{R_{is}C_i} + \dots$, dengan $R_{is}$ hambatan yang dilihat $C_i$ saat semua kapasitor lain **dihubung singkat**. Maka $\omega_L \approx \sum\frac{1}{R_{is}C_i}$. ¦ The denominator of a circuit with $n$ capacitors is $s^n + s^{n-1}\sum\frac{1}{R_{is}C_i} + \dots$, with $R_{is}$ the resistance seen by $C_i$ with all the others **shorted**. So $\omega_L \approx \sum\frac{1}{R_{is}C_i}$.
. **Asumsi:** kapasitornya bebas satu sama lain (nggak ada loop yang hanya berisi kapasitor). ¦ **Assumption:** independent capacitors (no loop made of capacitors alone).
. Tulis $q = \frac1s$. Impedansi kapasitor $\frac{1}{sC} = q\cdot\frac1C$: di variabel $q$ ia berperilaku seperti **induktor** $L = \frac1C$. Di $q = 0$ semua induktor itu hubung singkat. ¦ Write $q = \frac1s$. A capacitor's impedance $\frac{1}{sC} = q\cdot\frac1C$ behaves in the variable $q$ like an **inductor** $L = \frac1C$. At $q = 0$ all those inductors are shorts.
. Bukti OCT, dengan $L$ sebagai ganti $C$, memberi penyebut $1 + q\sum\frac{L_i}{R_{is}} + \dots$ Kalikan dengan $s^n$. $\blacksquare$ ¦ The OCT proof, with $L$ in place of $C$, gives the denominator $1 + q\sum\frac{L_i}{R_{is}} + \dots$ Multiply by $s^n$. $\blacksquare$
. Dan untuk pole nyata dengan semua zero di nol, ketaksamaan yang sama memberi $p_{max} \le \omega_L \le \sum\frac{1}{R_{is}C_i}$: taksirannya lagi-lagi di sisi aman. ¦ And for real poles with all zeros at the origin the same inequality gives $p_{max} \le \omega_L \le \sum\frac{1}{R_{is}C_i}$: once again the estimate is on the safe side.
. **Batas berlakunya:** kapasitor bypass membawa zero di $\frac{1}{R_EC_E}$, bukan nol. Kalau zero itu dekat polenya, taksirannya terlalu pesimis. ¦ **Where it stops:** a bypass capacitor brings a zero at $\frac{1}{R_EC_E}$, not at the origin. If that zero is near its pole, the estimate is too pessimistic.
}
{= Emitor bersama 1 mA, $\beta = 150$: sumber 1 kΩ, bias basis 8 kΩ, $R_E = 1.3$ kΩ, $R_C = 4.7$ kΩ, beban 10 kΩ. Hambatan tiap kapasitor? ¦ A common emitter at 1 mA, $\beta = 150$: source 1 kΩ, base bias 8 kΩ, $R_E = 1.3$ kΩ, $R_C = 4.7$ kΩ, load 10 kΩ. The resistance seen by each capacitor?
. $r_\pi = 3.88$ kΩ. Masukan: $1 + (8\parallel3.88) = 3.61$ kΩ. Keluaran: $4.7 + 10 = 14.7$ kΩ. ¦ $r_\pi = 3.88$ kΩ. Input: $1 + (8\parallel3.88) = 3.61$ kΩ. Output: $4.7 + 10 = 14.7$ kΩ.
. Emitor: $1.3\ \text{k}\Omega\parallel\frac{r_\pi + (1\parallel8)\ \text{k}\Omega}{151} = $ **30.8 Ω**. Seratus kali lebih kecil dari yang lain, jadi kapasitornya harus seratus kali lebih besar. ¦ Emitter: $1.3\ \text{k}\Omega\parallel\frac{r_\pi + (1\parallel8)\ \text{k}\Omega}{151} = $ **30.8 Ω**. A hundred times less than the others, so its capacitor must be a hundred times larger.
}
# Membagi mikrofarad ¦ Sharing out the microfarads
{! Untuk $\omega_L = \sum\frac{1}{R_iC_i}$ yang ditentukan, jumlah kapasitansi terkecil adalah $\frac{1}{\omega_L}\left(\sum\frac{1}{\sqrt{R_i}}\right)^2$, dengan $C_i \propto \frac{1}{\sqrt{R_i}}$. ¦ For a given $\omega_L = \sum\frac{1}{R_iC_i}$ the smallest total capacitance is $\frac{1}{\omega_L}\left(\sum\frac{1}{\sqrt{R_i}}\right)^2$, with $C_i \propto \frac{1}{\sqrt{R_i}}$.
. **Asumsi:** harga dan luas sebanding kapasitansi, dan taksiran SCT dipakai apa adanya. ¦ **Assumption:** cost and area proportional to capacitance, and the SCT estimate taken as it is.
. Cauchy-Schwarz: ¦ Cauchy–Schwarz:
= \left(\sum C_i\right)\left(\sum\frac{1}{R_iC_i}\right) \ge \left(\sum\sqrt{C_i}\cdot\frac{1}{\sqrt{R_iC_i}}\right)^2 = \left(\sum\frac{1}{\sqrt{R_i}}\right)^2
. dengan kesamaan saat $\sqrt{C_i} \propto \frac{1}{\sqrt{R_iC_i}}$. $\blacksquare$ ¦ with equality when $\sqrt{C_i} \propto \frac{1}{\sqrt{R_iC_i}}$. $\blacksquare$
. **Batas berlakunya:** nilai yang dijual hanya beberapa per dekade, dan elektrolit bisa meleset 20%. Bulatkan ke atas. ¦ **Where it stops:** only a few values per decade are sold, and electrolytics can be off by 20%. Round up.
}
{= Rancang penguat tadi untuk $f_L = 100$ Hz. Bandingkan pembagian optimal dengan pembagian rata (tiap kapasitor sepertiga $\omega_L$). ¦ Design the amplifier above for $f_L = 100$ Hz. Compare the optimal sharing with an equal one (each capacitor a third of $\omega_L$).
. Optimal: 5.4, 58.8, dan 2.7 µF, jumlahnya **66.9 µF**. Rata: 1.3, 155, dan 0.32 µF, jumlahnya 157 µF. ¦ Optimal: 5.4, 58.8 and 2.7 µF, **66.9 µF** in total. Equal: 1.3, 155 and 0.32 µF, 157 µF in total.
. Biarkan kapasitor emitor memakan hampir seluruh jatah $\omega_L$, dan besarkan sedikit yang murah. ¦ Let the emitter capacitor use up nearly all of $\omega_L$, and make the cheap ones a little larger.
}
& ss-bawah Penguatan emitor bersama tadi di frekuensi rendah. Geser $C_E$: pole dan zero-nya bergerak bersama, jarak keduanya tetap. ¦ The gain of that common emitter at low frequency. Move $C_E$: its pole and zero move together, their distance stays.
# Tantangan ¦ Challenges
{ (Bypass) Buktikan rasio pole terhadap zero dari $C_E$ sama persis dengan rasio penguatan dengan dan tanpa bypass. Kenapa memang harus begitu? ¦ (Bypass) Prove that the ratio of pole to zero due to $C_E$ is exactly the ratio of the gain with and without the bypass. Why must it be so?
. $H = H_\infty\frac{s + z}{s + p}$, $H(0) = H_\infty\frac zp$. $\blacksquare$ Zero-nya di tempat $R_E\parallel C_E$ jadi tak hingga, $\frac{1}{R_EC_E}$. Polenya di $\frac{1}{(R_E\parallel R_e)C_E}$ dengan $R_e$ hambatan yang dilihat ke arah emitor, jadi $\frac pz = 1 + \frac{R_E}{R_e}$. ¦ $H = H_\infty\frac{s + z}{s + p}$, $H(0) = H_\infty\frac zp$. $\blacksquare$ The zero is where $R_E\parallel C_E$ becomes infinite, $\frac{1}{R_EC_E}$. The pole is $\frac{1}{(R_E\parallel R_e)C_E}$ with $R_e$ the resistance looking into the emitter, so $\frac pz = 1 + \frac{R_E}{R_e}$.
}
{ (Gelombang kotak yang miring) Sebuah penguat dengan $f_L$ (satu pole) dilewati gelombang kotak berfrekuensi $f \gg f_L$. Buktikan puncaknya turun $\approx\frac{\pi f_L}{f}$ dalam setengah periode. Berapa $f_L$ paling besar supaya kemiringannya di bawah 2% untuk 50 Hz? ¦ (A tilted square wave) An amplifier with $f_L$ (one pole) passes a square wave of frequency $f \gg f_L$. Prove that its tops droop by $\approx\frac{\pi f_L}{f}$ in half a period. What is the greatest $f_L$ for a tilt below 2% at 50 Hz?
. $1 - e^{-2\pi f_L/(2f)} \approx \frac{\pi f_L}{f}$. $\blacksquare$ $f_L \le \frac{0.02\cdot50}{\pi} = 0.32$ Hz. "Sampai 20 Hz" terdengar cukup untuk audio, tapi merusak **bentuk** jauh di atas 20 Hz. ¦ $1 - e^{-2\pi f_L/(2f)} \approx \frac{\pi f_L}{f}$. $\blacksquare$ $f_L \le \frac{0.02\cdot50}{\pi} = 0.32$ Hz. "Down to 20 Hz" sounds enough for audio, yet it spoils the **shape** far above 20 Hz.
}
{ (Servo DC) Di chip nggak ada 59 µF. Sebuah penguat $A$ diberi umpan balik lewat integrator $\frac{\omega_i}{s}$ dari keluaran ke masukan. Buktikan hasilnya lolos-tinggi dengan $\omega_L = A\omega_i$, dan hitung hambatan yang dibutuhkan integrator 10 pF untuk $f_L = 10$ Hz dengan $A = 100$. ¦ (The DC servo) A chip has no 59 µF. An amplifier $A$ gets feedback through an integrator $\frac{\omega_i}{s}$ from output to input. Prove that the result is high-pass with $\omega_L = A\omega_i$, and find the resistance a 10 pF integrator needs for $f_L = 10$ Hz with $A = 100$.
. $H = \frac{A}{1 + A\omega_i/s} = \frac{As}{s + A\omega_i}$. $\blacksquare$ $\omega_i = \frac{62.8}{100}$, $R = \frac{1}{0.628\cdot10^{-11}} = 160$ GΩ. Orang membuatnya dari MOS yang nyaris mati. Penguat sinyal otak bekerja begini. ¦ $H = \frac{A}{1 + A\omega_i/s} = \frac{As}{s + A\omega_i}$. $\blacksquare$ $\omega_i = \frac{62.8}{100}$, $R = \frac{1}{0.628\cdot10^{-11}} = 160$ GΩ. People make it from MOS devices that are almost off. Amplifiers for brain signals work this way.
}
? Untuk $\omega_L$, kapasitor lain diganti dengan? ¦ For $\omega_L$, the other capacitors are replaced by?
+ Hubung singkat ¦ Short circuits
- Rangkaian terbuka ¦ Open circuits
- Nilai aslinya ¦ Their own values
- Sumber arus ¦ Current sources
^ Di dekat pita tengah mereka sudah menghantar. ¦ Near midband they already conduct.
? $R = 5$ kΩ, $C = 1$ µF, satu-satunya kapasitor. $f_L$? ¦ $R = 5$ kΩ, $C = 1$ µF, the only capacitor. $f_L$?
+ 32 Hz
- 200 Hz
- 5 Hz
- 320 Hz
^ $\frac{1}{2\pi RC}$.
? Kenapa $C_E$ hampir selalu yang terbesar? ¦ Why is $C_E$ nearly always the largest?
+ Emitor terlihat sebagai $\approx\frac{1}{g_m}$ ¦ The emitter looks like $\approx\frac{1}{g_m}$
- Arus DC-nya terbesar ¦ Its DC current is the largest
- Tegangannya terbesar ¦ Its voltage is the largest
- Karena efek Miller ¦ Because of the Miller effect
^ Hambatan kecil butuh kapasitor besar. ¦ A small resistance needs a large capacitor.
? Dua pole nyata di 30 dan 40 Hz, zero di nol. $f_L$ ada di antara? ¦ Two real poles at 30 and 40 Hz, zeros at the origin. $f_L$ lies between?
+ 40 dan 70 Hz ¦ 40 and 70 Hz
- 30 dan 40 Hz ¦ 30 and 40 Hz
- 0 dan 30 Hz ¦ 0 and 30 Hz
- 70 dan 120 Hz ¦ 70 and 120 Hz
^ $p_{max} \le \omega_L \le \sum p$. Sebenarnya 55 Hz. ¦ $p_{max} \le \omega_L \le \sum p$. In fact 55 Hz.
? Semua $C$ digandakan. $\omega_L$? ¦ Every $C$ is doubled. $\omega_L$?
+ Setengah ¦ Halves
- Dua kali ¦ Doubles
- Seperempat ¦ Falls to a quarter
- Tetap ¦ Unchanged
^ Setiap suku setengahnya, persis. ¦ Every term halves, exactly.
? $R_1 = 100$ Ω, $R_2 = 10$ kΩ. Pembagian optimal $\frac{C_1}{C_2}$? ¦ $R_1 = 100$ Ω, $R_2 = 10$ kΩ. The optimal $\frac{C_1}{C_2}$?
+ 10
- 100
- 1
- 1000
^ $\sqrt{\frac{R_2}{R_1}}$.
`),
];
