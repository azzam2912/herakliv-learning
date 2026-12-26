// Electronics 15–19: small-signal models, the CMOS inverter, single-stage amplifiers, differential pairs and multistage
// amplifiers, frequency response. Notation: ../notation.js. V_t = 25.85 mV; V_T is a threshold voltage.
import { lesson } from '../notation.js';

export const AMPLIFIERS = [
lesson('dv-model', 'dv-rangkaian', 'Model sinyal kecil ¦ Small-signal models', 'Garis singgung di titik kerja: gm, ro, dan kapasitansi, lalu satu angka yang merangkum kecepatan transistor. ¦ Tangents at the operating point: gm, ro and capacitances, then one number that sums up how fast a transistor is.', String.raw`
. Transistor itu nonlinear, sedangkan penguat yang bagus linear. Jembatannya: pilih titik kerja, lalu **turunkan**. Selama sinyalnya kecil, transistor mana pun jadi sumber arus, beberapa resistor, dan beberapa kapasitor. ¦ A transistor is nonlinear, yet a good amplifier is linear. The bridge: choose an operating point and **differentiate**. While the signal is small, any transistor becomes a current source, a few resistors and a few capacitors.
# Tiga turunan ¦ Three derivatives
| Besaran ¦ Quantity | MOSFET (saturasi) ¦ MOSFET (saturation) | BJT (aktif) ¦ BJT (active) |
| $g_m=\frac{\partial I_{out}}{\partial V_{in}}$ | $\frac{2I_D}{V_{ov}}$ | $\frac{I_C}{V_t}$ |
| $r_o=\left(\frac{\partial I_{out}}{\partial V_{out}}\right)^{-1}$ | $\frac1{\lambda I_D}$ | $\frac{V_A}{I_C}$ |
| Hambatan masuk ¦ Input resistance | $\infty$ | $r_\pi=\frac\beta{g_m}$ |
| Kapasitansi masuk ¦ Input capacitance | $C_{gs}=\frac23WLC_{ox}$ | $C_\pi=g_m\tau_F+C_{jE}$ |
| Umpan balik ¦ Feedback | $C_{gd}=WC_{ov}$ | $C_\mu=C_{jC}$ |
. Untuk arus yang sama, $g_m$ BJT lebih besar $\frac{V_{ov}}{2V_t}$ kali, sekitar 4 kali untuk $V_{ov}=0.2$ V. MOSFET membayarnya dengan masukan yang nggak menarik arus. ¦ For the same current a BJT has $\frac{V_{ov}}{2V_t}$ times the $g_m$, about 4 times for $V_{ov}=0.2$ V. In return a MOSFET's input draws no current.
{= NMOS dengan $\mu C_{ox}=300$ µA/V², $L=0.18$ µm, $C_{ox}=860$ nF/cm², tumpang tindih $C_{ov}=0.3$ fF/µm, $\lambda=0.1$ /V. Kita mau $I_D=0.2$ mA dan $V_{ov}=0.2$ V. Cari ukuran dan modelnya. ¦ An NMOS with $\mu C_{ox}=300$ µA/V², $L=0.18$ µm, $C_{ox}=860$ nF/cm², overlap $C_{ov}=0.3$ fF/µm, $\lambda=0.1$ /V. We want $I_D=0.2$ mA and $V_{ov}=0.2$ V. Find its size and its model.
. $\frac WL=\frac{2I_D}{\mu C_{ox}V_{ov}^2}=33.3$, jadi $W=6$ µm. $g_m=2$ mS, $r_o=50$ kΩ. ¦ $\frac WL=\frac{2I_D}{\mu C_{ox}V_{ov}^2}=33.3$, so $W=6$ µm. $g_m=2$ mS, $r_o=50$ kΩ.
. $C_{gs}=\frac23\cdot6\cdot0.18\cdot8.6=6.2$ fF ($C_{ox}=8.6$ fF/µm²) dan $C_{gd}=1.8$ fF. ¦ $C_{gs}=\frac23\cdot6\cdot0.18\cdot8.6=6.2$ fF ($C_{ox}=8.6$ fF/µm²) and $C_{gd}=1.8$ fF.
}
# Frekuensi transisi ¦ The transition frequency
{! Penguatan arus hubung singkat turun ke 1 di $f_T=\frac{g_m}{2\pi(C_{gs}+C_{gd})}$. ¦ The short-circuit current gain falls to 1 at $f_T=\frac{g_m}{2\pi(C_{gs}+C_{gd})}$.
. **Asumsi:** keluarannya dihubung singkat ke ground sinyal, dan $\omega C_{gd}\ll g_m$. ¦ **Assumption:** the output is shorted to signal ground, and $\omega C_{gd}\ll g_m$.
. Dengan drain di ground, $C_{gs}$ dan $C_{gd}$ sejajar: $i_{in}=j\omega(C_{gs}+C_{gd})v_{gs}$. Keluarannya $i_{out}=(g_m-j\omega C_{gd})v_{gs}\approx g_mv_{gs}$: ¦ With the drain grounded, $C_{gs}$ and $C_{gd}$ are in parallel: $i_{in}=j\omega(C_{gs}+C_{gd})v_{gs}$. The output is $i_{out}=(g_m-j\omega C_{gd})v_{gs}\approx g_mv_{gs}$:
= \left|\frac{i_{out}}{i_{in}}\right|=\frac{g_m}{\omega(C_{gs}+C_{gd})}=1\quad\text{at}\quad\omega_T=\frac{g_m}{C_{gs}+C_{gd}}\qquad\blacksquare
. **Batas berlakunya:** ini milik transistornya, bukan penguatnya. Penguat sungguhan dibatasi hambatan sumber dan bebannya, dan selalu lebih lambat. ¦ **Where it stops:** it belongs to the transistor, not to the amplifier. A real amplifier is limited by its source and load resistance and is always slower.
}
. Contoh tadi: $\frac{2\cdot10^{-3}}{2\pi\cdot8.0\cdot10^{-15}}=40$ GHz. ¦ The example: $\frac{2\cdot10^{-3}}{2\pi\cdot8.0\cdot10^{-15}}=40$ GHz.
{! Tanpa tumpang tindih, $f_T=\frac{3\mu V_{ov}}{4\pi L^2}$: ini kebalikan waktu transit elektron, dan arus maupun lebarnya nggak berpengaruh. ¦ Without overlap $f_T=\frac{3\mu V_{ov}}{4\pi L^2}$: the inverse of the electrons' transit time, and neither current nor width matters.
. **Asumsi:** hukum kuadrat (kanal panjang) dan $C_{gd}\approx0$. ¦ **Assumption:** the square law (long channel) and $C_{gd}\approx0$.
= \omega_T=\frac{\mu C_{ox}\frac WLV_{ov}}{\frac23WLC_{ox}}=\frac32\frac{\mu V_{ov}}{L^2}=\frac{2}{t_{tr}},\qquad t_{tr}=\frac43\frac{L^2}{\mu V_{ov}}
. Waktu transitnya dari [materi MOSFET](#/electronics/lessons/dv-mosfet). $\blacksquare$ ¦ The transit time comes from the [MOSFET lesson](#/electronics/lessons/dv-mosfet). $\blacksquare$
. **Batas berlakunya:** di kecepatan jenuh $f_T\to\frac{v_{sat}}{2\pi L}\cdot\frac32$: hanya $\frac1L$, bukan $\frac1{L^2}$, dan menaikkan $V_{ov}$ nggak lagi menolong. ¦ **Where it stops:** with saturated velocity $f_T\to\frac{v_{sat}}{2\pi L}\cdot\frac32$: only $\frac1L$ rather than $\frac1{L^2}$, and raising $V_{ov}$ no longer helps.
}
# Tukar tambah ¦ The trade
. $V_{ov}$ adalah tombol utama perancang: besar berarti cepat, kecil berarti hemat dan penguatan besar. ¦ $V_{ov}$ is the designer's main knob: large means fast, small means frugal with high gain.
& dv-tombol Tiga sifat satu transistor terhadap $V_{ov}$, masing-masing dibagi nilai terbesarnya. Hasil kali kecepatan dan efisiensi nggak punya puncak di hukum kuadrat, tapi punya di transistor sungguhan. ¦ Three properties of one transistor against $V_{ov}$, each divided by its largest value. The product of speed and efficiency has no peak in the square law, but it has one in real transistors.
{= Berapa besar "sinyal kecil" itu? Hitung distorsi harmonik kedua common-source untuk $V_{ov}=0.2$ V dan amplitudo 10 mV. ¦ How small is "small signal"? Find the second-harmonic distortion of a common-source stage with $V_{ov}=0.2$ V and an amplitude of 10 mV.
. $(V_{ov}+v)^2=V_{ov}^2+2V_{ov}v+v^2$. Dengan $v=A\cos\omega t$, suku $v^2$ memberi $\frac{A^2}2\cos2\omega t$: ¦ $(V_{ov}+v)^2=V_{ov}^2+2V_{ov}v+v^2$. With $v=A\cos\omega t$ the $v^2$ term gives $\frac{A^2}2\cos2\omega t$:
= HD_2=\frac{A^2/2}{2V_{ov}A}=\frac{A}{4V_{ov}}=1.25\%
. BJT memberi $\frac A{4V_t}=9.7\%$ untuk amplitudo yang sama. $g_m$ yang besar datang bersama kelengkungan yang besar. ¦ A BJT gives $\frac A{4V_t}=9.7\%$ for the same amplitude. A large $g_m$ comes with a lot of curvature.
}
# Tantangan ¦ Challenges
{ Buktikan $\frac{g_m}{I_D}\cdot f_T$ dan $g_mr_o\cdot f_T$ keduanya nggak bergantung $V_{ov}$ di hukum kuadrat. Apa artinya buat perancang? ¦ Prove that $\frac{g_m}{I_D}\cdot f_T$ and $g_mr_o\cdot f_T$ are both independent of $V_{ov}$ in the square law. What does that mean for a designer?
. $\frac2{V_{ov}}\cdot\frac{3\mu V_{ov}}{4\pi L^2}=\frac{3\mu}{2\pi L^2}$, dan $\frac2{\lambda V_{ov}}\cdot f_T=\frac{3\mu}{2\pi\lambda L^2}$. $\blacksquare$ ¦ $\frac2{V_{ov}}\cdot\frac{3\mu V_{ov}}{4\pi L^2}=\frac{3\mu}{2\pi L^2}$, and $\frac2{\lambda V_{ov}}\cdot f_T=\frac{3\mu}{2\pi\lambda L^2}$. $\blacksquare$
. Kecepatan bisa dibeli dengan daya atau penguatan pada kurs tetap. Hanya $L$ (teknologinya) yang mengubah kursnya, dan karena $\lambda\propto\frac1L$, hasil kali penguatan dan kecepatan hanya membaik sebanding $\frac1L$. ¦ Speed can be bought with power or with gain at a fixed rate. Only $L$ (the technology) changes the rate, and since $\lambda\propto\frac1L$, the product of gain and speed improves only as $\frac1L$.
}
{ Transistor $L=0.18$ µm bekerja di 5 GHz. Berapa penguatan arusnya, dan bagaimana kamu mengukur $f_T=40$ GHz dengan alat yang hanya sampai 10 GHz? ¦ A transistor of $L=0.18$ µm works at 5 GHz. What is its current gain, and how do you measure $f_T=40$ GHz with equipment that stops at 10 GHz?
. $\frac{f_T}f=8$. Penguatannya turun 20 dB per dekade, jadi ukur di frekuensi mana pun di daerah itu dan kalikan: $f_T=f\cdot|h_{21}|$. Di 10 GHz terbaca 4. ¦ $\frac{f_T}f=8$. The gain falls by 20 dB per decade, so measure anywhere on that slope and multiply: $f_T=f\cdot|h_{21}|$. At 10 GHz you read 4.
}
{ Dua transistor yang sama dipasang sejajar, lalu seri (gerbangnya disatukan). Buktikan keduanya setara satu transistor berukuran $2W$ dan $2L$ menurut hukum kuadrat. ¦ Two equal transistors are placed in parallel, then in series (gates tied together). Prove that they equal one transistor of $2W$ and one of $2L$ under the square law.
. Sejajar: arusnya dijumlahkan. Seri: sebut $F(V)=(V_{ov}V-\frac{V^2}2)$ untuk $V\le V_{ov}$, tetap setelahnya. Dari bukti kanal bertahap, arus antara dua titik kanal berpotensial $V_1,V_2$ adalah $\mu C_{ox}\frac WL[F(V_2)-F(V_1)]$. ¦ Parallel: the currents add. Series: call $F(V)=(V_{ov}V-\frac{V^2}2)$ for $V\le V_{ov}$, constant beyond. By the gradual channel proof the current between two channel points at $V_1,V_2$ is $\mu C_{ox}\frac WL[F(V_2)-F(V_1)]$.
. Arusnya sama di kedua transistor: $I=K[F(V_x)-0]=K[F(V_D)-F(V_x)]$. Jumlahkan: $2I=KF(V_D)$, tepat transistor sepanjang $2L$, jenuh maupun triode. $\blacksquare$ ¦ The current is the same in both: $I=K[F(V_x)-0]=K[F(V_D)-F(V_x)]$. Add: $2I=KF(V_D)$, exactly a transistor of length $2L$, saturated or not. $\blacksquare$
. Karena itu perancang membuat transistor panjang dari potongan yang sama: cocoknya lebih baik. ¦ That is why designers build long transistors from equal pieces: they match better.
}
? $I_D=100$ µA, $V_{ov}=0.25$ V. $g_m$? ¦ $I_D=100$ µA, $V_{ov}=0.25$ V. $g_m$?
+ 0.8 mS
- 0.4 mS
- 25 µS
- 3.9 mS
^ $\frac{2I}{V_{ov}}$.
? $W$ dan $I_D$ sama-sama naik 2 kali. $f_T$? ¦ $W$ and $I_D$ both double. $f_T$?
+ Tetap ¦ Unchanged
- 2 kali ¦ Doubles
- Separuh ¦ Halves
- 4 kali ¦ Rises fourfold
^ $V_{ov}$-nya sama. Dua transistor sejajar nggak lebih cepat dari satu. ¦ $V_{ov}$ is the same. Two transistors side by side are no faster than one.
? $L$ jadi separuh, $V_{ov}$ tetap, kanal panjang. $f_T$? ¦ $L$ halves at the same $V_{ov}$, long channel. $f_T$?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 8 kali ¦ 8 times
- Tetap ¦ Unchanged
^ $\propto\frac1{L^2}$: jaraknya separuh, medannya dua kali. ¦ $\propto\frac1{L^2}$: half the distance, twice the field.
? BJT 1 mA, $\beta=100$. $r_\pi$? ¦ A BJT at 1 mA, $\beta=100$. $r_\pi$?
+ 2.6 kΩ
- 26 Ω
- 100 kΩ
- 260 kΩ
^ $\frac{100}{38.7\ \text{mS}}$.
? Arus MOSFET berukuran tetap naik 4 kali. $g_mr_o$? ¦ The current of a fixed-size MOSFET rises fourfold. $g_mr_o$?
+ Separuh ¦ Halves
- 2 kali ¦ Doubles
- Tetap ¦ Unchanged
- Seperempat ¦ Falls to a quarter
^ $g_m\propto\sqrt I$, $r_o\propto\frac1I$.
? Dan $g_mr_o$ BJT saat arusnya naik 4 kali? ¦ And the $g_mr_o$ of a BJT when its current rises fourfold?
+ Tetap, $\frac{V_A}{V_t}$ ¦ Unchanged, $\frac{V_A}{V_t}$
- Separuh ¦ Halves
- 4 kali ¦ Rises fourfold
- Seperempat ¦ Falls to a quarter
^ Kedua faktornya sebanding dan berbanding terbalik dengan $I_C$. ¦ One factor goes as $I_C$, the other as its inverse.
`),
lesson('dv-inverter', 'dv-rangkaian', 'Inverter CMOS, dengan arus sungguhan ¦ The CMOS inverter with real currents', 'Kurva transfer, tunda, dan daya dari hukum kuadrat, lalu cara tercepat menggerakkan beban besar. ¦ Transfer curve, delay and power from the square law, then the fastest way to drive a large load.', String.raw`
. Di [materi gerbang](#/electronics/lessons/el-gerbang) transistornya resistor. Sekarang arusnya kita kenal, jadi kita bisa menghitung **di mana** inverter berpindah, seberapa curam, dan seberapa cepat. ¦ In the [gates lesson](#/electronics/lessons/el-gerbang) the transistor was a resistor. Now that we know its current we can work out **where** an inverter switches, how steeply, and how fast.
@ skema/elCmos Pada tiap $v_i$, arus PMOS harus sama dengan arus NMOS. ¦ At every $v_i$ the PMOS current must equal the NMOS current.
# Kurva transfer ¦ The transfer curve
. Sebut $k_n=\mu_nC_{ox}\frac{W_n}{L}$ dan $k_p$ sama untuk PMOS. Di tengah perpindahan **keduanya jenuh**, dan kurvanya nyaris tegak. ¦ Call $k_n=\mu_nC_{ox}\frac{W_n}{L}$, and $k_p$ likewise for the PMOS. In mid-transition **both are saturated** and the curve is almost vertical.
{! Titik pindahnya ($v_i=v_o=V_M$) ada di $V_M=\frac{V_{Tn}+r(V_{DD}-|V_{Tp}|)}{1+r}$, $r=\sqrt{\frac{k_p}{k_n}}$. ¦ The switching point ($v_i=v_o=V_M$) is $V_M=\frac{V_{Tn}+r(V_{DD}-|V_{Tp}|)}{1+r}$, $r=\sqrt{\frac{k_p}{k_n}}$.
. **Asumsi:** hukum kuadrat, $\lambda=0$, dan $V_{DD}>V_{Tn}+|V_{Tp}|$. ¦ **Assumption:** the square law, $\lambda=0$, and $V_{DD}>V_{Tn}+|V_{Tp}|$.
. Di $v_i=v_o$ setiap transistor punya $V_{DS}=V_{GS}$, jadi jenuh. Samakan arusnya dan ambil akar: ¦ At $v_i=v_o$ each transistor has $V_{DS}=V_{GS}$, so it is saturated. Equate the currents and take roots:
= \tfrac12k_n(V_M-V_{Tn})^2=\tfrac12k_p(V_{DD}-V_M-|V_{Tp}|)^2\quad\Rightarrow\quad V_M-V_{Tn}=r(V_{DD}-V_M-|V_{Tp}|)\qquad\blacksquare
. **Batas berlakunya:** dengan kecepatan jenuh, $r$ jadi rasio arusnya langsung, bukan akarnya. ¦ **Where it stops:** with velocity saturation $r$ becomes the ratio of currents itself, not its root.
}
{= $V_{DD}=1.8$ V, $V_{Tn}=|V_{Tp}|=0.45$ V. Berapa $V_M$ kalau $W_p=W_n$ dan $\mu_n=3\mu_p$? Bagaimana supaya tepat di tengah? ¦ $V_{DD}=1.8$ V, $V_{Tn}=|V_{Tp}|=0.45$ V. What is $V_M$ for $W_p=W_n$ and $\mu_n=3\mu_p$? How do we centre it?
. $r=\frac1{\sqrt3}=0.577$: $V_M=\frac{0.45+0.577\cdot1.35}{1.577}=0.779$ V. Untuk 0.9 V butuh $r=1$: $W_p=3W_n$. ¦ $r=\frac1{\sqrt3}=0.577$: $V_M=\frac{0.45+0.577\cdot1.35}{1.577}=0.779$ V. For 0.9 V we need $r=1$: $W_p=3W_n$.
. Geserannya hanya 0.12 V, jadi banyak pustaka memakai $W_p\approx1.5$ sampai $2W_n$: sedikit miring, tapi lebih kecil dan rata-rata lebih cepat. ¦ The shift is only 0.12 V, so many libraries use $W_p\approx1.5$ to $2W_n$: slightly lopsided, but smaller and faster on average.
}
. Penguatan di $V_M$ adalah $-(g_{mn}+g_{mp})(r_{on}\parallel r_{op})$, biasanya 10 sampai 50. Itu yang memberi margin derau hampir separuh $V_{DD}$. ¦ The gain at $V_M$ is $-(g_{mn}+g_{mp})(r_{on}\parallel r_{op})$, typically 10 to 50. That is what gives noise margins of nearly half of $V_{DD}$.
& dv-vtc Kurva transfer dan arus yang mengalir dari catu ke ground, dihitung dengan menyamakan kedua arus. Geser $\frac{k_p}{k_n}$. ¦ Transfer curve and the current from supply to ground, found by equating the two currents. Slide $\frac{k_p}{k_n}$.
# Tunda ¦ Delay
{! Masukan melompat ke $V_{DD}$. Waktu keluaran turun ke $\frac{V_{DD}}2$ adalah $t_{HL}=\frac{C}{k_nV_{ov}}\left[\frac{2V_T}{V_{ov}}+\ln\!\left(\frac{4V_{ov}}{V_{DD}}-1\right)\right]$, $V_{ov}=V_{DD}-V_T$. ¦ The input jumps to $V_{DD}$. The output falls to $\frac{V_{DD}}2$ in $t_{HL}=\frac{C}{k_nV_{ov}}\left[\frac{2V_T}{V_{ov}}+\ln\!\left(\frac{4V_{ov}}{V_{DD}}-1\right)\right]$, $V_{ov}=V_{DD}-V_T$.
. **Asumsi:** masukan seketika, PMOS langsung mati, $C$ tetap, hukum kuadrat, $V_T<\frac{V_{DD}}2$. ¦ **Assumption:** an instant input, the PMOS off at once, constant $C$, the square law, $V_T<\frac{V_{DD}}2$.
. Dari $V_{DD}$ ke $V_{ov}$ (turun sebesar $V_T$) NMOS jenuh dengan arus tetap: $t_1=\frac{CV_T}{\frac12k_nV_{ov}^2}$. Dari $V_{ov}$ ke $\frac{V_{DD}}2$ ia triode: ¦ From $V_{DD}$ down to $V_{ov}$ (a drop of $V_T$) the NMOS is saturated with constant current: $t_1=\frac{CV_T}{\frac12k_nV_{ov}^2}$. From $V_{ov}$ to $\frac{V_{DD}}2$ it is in triode:
= t_2=\frac C{k_n}\int_{V_{DD}/2}^{V_{ov}}\frac{dv}{V_{ov}v-\frac12v^2}=\frac{C}{k_nV_{ov}}\left[\ln\frac{v}{2V_{ov}-v}\right]_{V_{DD}/2}^{V_{ov}}
. Batas atasnya memberi $\ln1=0$, batas bawahnya $-\ln\frac{V_{DD}/2}{2V_{ov}-V_{DD}/2}=\ln\left(\frac{4V_{ov}}{V_{DD}}-1\right)$. $\blacksquare$ ¦ The upper limit gives $\ln1=0$, the lower $-\ln\frac{V_{DD}/2}{2V_{ov}-V_{DD}/2}=\ln\left(\frac{4V_{ov}}{V_{DD}}-1\right)$. $\blacksquare$
. **Batas berlakunya:** masukan sungguhan naik bertahap. Itu menambah kira-kira sepertiga waktu naiknya. ¦ **Where it stops:** a real input takes time to rise. That adds roughly a third of its rise time.
}
{= $k_n=1$ mA/V², $V_{DD}=1.8$, $V_T=0.45$ V, $C=50$ fF. Tundanya? Bandingkan dengan taksiran arus tetap. ¦ $k_n=1$ mA/V², $V_{DD}=1.8$, $V_T=0.45$ V, $C=50$ fF. The delay? Compare with the constant-current estimate.
. $\frac{50\cdot10^{-15}}{1.35\cdot10^{-3}}\left[0.667+\ln2\right]=50.4$ ps. Taksiran cepat $\frac{C\,V_{DD}/2}{I_{sat}}=\frac{45\ \text{fC}}{0.911\ \text{mA}}=49.4$ ps. Bagus, karena transistornya jenuh hampir sepanjang waktu. ¦ $\frac{50\cdot10^{-15}}{1.35\cdot10^{-3}}\left[0.667+\ln2\right]=50.4$ ps. The quick estimate $\frac{C\,V_{DD}/2}{I_{sat}}=\frac{45\ \text{fC}}{0.911\ \text{mA}}=49.4$ ps. Good, because the transistor is saturated for most of the time.
. Daya dinamisnya di 1 GHz: $CV_{DD}^2f=0.16$ mW. ¦ Its dynamic power at 1 GHz: $CV_{DD}^2f=0.16$ mW.
}
# Tantangan ¦ Challenges
{ Inverter kecil harus menggerakkan kaki chip dengan $C_L=1000$ kali kapasitansi masukannya. Buktikan rantai yang tiap tahapnya $e$ kali lebih besar paling cepat (abaikan kapasitansi keluaran sendiri). Berapa untungnya? ¦ A small inverter must drive a chip pin with $C_L=1000$ times its input capacitance. Prove that a chain with each stage $e$ times larger is fastest (ignore self-loading). What is the gain?
. $N$ tahap, tiap tahap menggerakkan $f$ kali kapasitansinya, $f^N=F$. Rata-rata aritmetika dan geometri: untuk hasil kali tetap, jumlah tunda paling kecil saat semua $f$ sama. $t=Nf\tau=\tau\ln F\frac{f}{\ln f}$, dan turunannya nol di $\ln f=1$. $\blacksquare$ ¦ $N$ stages, each driving $f$ times its own capacitance, $f^N=F$. By AM-GM, for a fixed product the sum of delays is smallest when every $f$ is equal. $t=Nf\tau=\tau\ln F\frac{f}{\ln f}$, whose derivative vanishes at $\ln f=1$. $\blacksquare$
. $\ln1000=6.9$: pakai 7 tahap, $18.8\tau$ dibanding $1000\tau$ langsung: 53 kali lebih cepat. ¦ $\ln1000=6.9$: use 7 stages, $18.8\tau$ against $1000\tau$ directly: 53 times faster.
. Kalau kapasitansi keluaran sendiri ikut dihitung ($\approx$ sama dengan masukan), optimumnya $f=e^{1+1/f}=3.59$, jadi 5 tahap. Kurvanya datar, dan semua orang memakai 4. ¦ Counting self-loading ($\approx$ equal to the input), the optimum is $f=e^{1+1/f}=3.59$, so 5 stages. The curve is flat, and everyone uses 4.
}
{ Tunda sebagai fungsi $\frac{W_p}{W_n}=x$: naik $\propto\frac{\mu_n}{\mu_p}\frac1x$, turun $\propto1$, dan beban (inverter berikutnya) $\propto1+x$. Rasio berapa yang meminimalkan **rata-rata** tunda? ¦ Delay as a function of $\frac{W_p}{W_n}=x$: rising $\propto\frac{\mu_n}{\mu_p}\frac1x$, falling $\propto1$, load (the next inverter) $\propto1+x$. Which ratio minimises the **average** delay?
. $T\propto(1+x)\left(1+\frac mx\right)=1+m+x+\frac mx$, $m=\frac{\mu_n}{\mu_p}$. Minimum di $x=\sqrt m$: untuk $m=3$, $x=1.73$. Tundanya $(1+\sqrt3)^2=7.46$, sedangkan $x=3$ memberi 8. ¦ $T\propto(1+x)\left(1+\frac mx\right)=1+m+x+\frac mx$, $m=\frac{\mu_n}{\mu_p}$. The minimum is at $x=\sqrt m$: for $m=3$, $x=1.73$. The delay is $(1+\sqrt3)^2=7.46$, while $x=3$ gives 8.
. Jadi inverter tercepat **nggak simetris**: naiknya 1.7 kali lebih lambat dari turunnya. ¦ So the fastest inverter is **not symmetric**: it rises 1.7 times more slowly than it falls.
}
{ Kapan arus hubung singkat bisa nol? Tunjukkan syarat pada $V_{DD}$, lalu taksir daya hubung singkat untuk masukan yang naik lurus selama $t_r$ dengan inverter simetris tanpa beban. ¦ When can the short-circuit current be zero? State the condition on $V_{DD}$, then estimate the short-circuit power for an input rising linearly over $t_r$ into a symmetric unloaded inverter.
. Keduanya menyala hanya untuk $V_{Tn}<v_i<V_{DD}-|V_{Tp}|$. Kalau $V_{DD}<V_{Tn}+|V_{Tp}|$, nggak pernah. ¦ Both conduct only for $V_{Tn}<v_i<V_{DD}-|V_{Tp}|$. With $V_{DD}<V_{Tn}+|V_{Tp}|$, never.
. Tanpa beban, arusnya dibatasi transistor yang lebih lemah dan jenuh: $\frac k2(v_i-V_T)^2$ sampai tengah, lalu simetris. Muatan per tepi: ¦ Unloaded, the weaker transistor is saturated and limits the current: $\frac k2(v_i-V_T)^2$ up to the middle, then mirrored. Charge per edge:
= Q=2\int\tfrac k2(v_i-V_T)^2dt=\frac{k\,t_r}{V_{DD}}\cdot\frac13\left(\frac{V_{DD}}2-V_T\right)^3
. Dua tepi per siklus: $P=\frac{k}{12}(V_{DD}-2V_T)^3t_rf$. Untuk $k=1$ mA/V², 1.8 V, $V_T=0.45$, $t_r=100$ ps, 1 GHz: 6 µW, 4% dari daya dinamis contoh tadi. ¦ Two edges per cycle: $P=\frac{k}{12}(V_{DD}-2V_T)^3t_rf$. For $k=1$ mA/V², 1.8 V, $V_T=0.45$, $t_r=100$ ps, 1 GHz: 6 µW, 4% of the dynamic power above.
}
? $k_n=k_p$ dan $V_{Tn}=|V_{Tp}|$. $V_M$? ¦ $k_n=k_p$ and $V_{Tn}=|V_{Tp}|$. $V_M$?
+ $\frac{V_{DD}}2$
- $V_{Tn}$
- $V_{DD}-V_{Tn}$
- Bergantung beban ¦ It depends on the load
^ Simetri. ¦ Symmetry.
? PMOS dilebarkan. $V_M$? ¦ The PMOS is widened. $V_M$?
+ Naik ¦ Rises
- Turun ¦ Falls
- Tetap ¦ Is unchanged
- Jadi nol ¦ Becomes zero
^ PMOS lebih kuat menahan keluaran di atas, jadi masukan harus naik lebih tinggi. ¦ A stronger PMOS holds the output up, so the input must rise further.
? Daerah kerja kedua transistor di bagian kurva yang paling curam? ¦ In which regions are the two transistors on the steepest part of the curve?
+ Keduanya saturasi ¦ Both saturated
- Keduanya triode ¦ Both in triode
- NMOS mati, PMOS triode ¦ NMOS off, PMOS in triode
- NMOS triode, PMOS mati ¦ NMOS in triode, PMOS off
^ Dua sumber arus saling melawan: keluarannya bertumpu pada $r_o$ saja. ¦ Two current sources fighting: only $r_o$ holds the output.
? $W_n$ dan $W_p$ keduanya dua kali, beban luar yang besar tetap. Tundanya? ¦ $W_n$ and $W_p$ both double, the large external load stays. The delay?
+ Separuh ¦ Halves
- Tetap ¦ Is unchanged
- Dua kali ¦ Doubles
- Seperempat ¦ Falls to a quarter
^ $\frac C{k}$. Tapi tahap **sebelumnya** sekarang memikul beban dua kali. ¦ $\frac C{k}$. But the stage **before** it now carries twice the load.
? $C_L$ 64 kali masukan. Rantai optimum dengan $f=4$ butuh berapa tahap? ¦ $C_L$ is 64 times the input. How many stages does an optimal chain with $f=4$ need?
+ 3
- 4
- 16
- 64
^ $4^3=64$.
? $V_{DD}$ turun mendekati $V_T$. Tundanya? ¦ $V_{DD}$ drops towards $V_T$. The delay?
+ Meledak, karena $V_{ov}\to0$ ¦ Explodes, because $V_{ov}\to0$
- Turun, karena ayunannya kecil ¦ Falls, because the swing is small
- Sebanding $V_{DD}$ ¦ Proportional to $V_{DD}$
- Tetap ¦ Is unchanged
^ $t\propto\frac{V_{DD}}{(V_{DD}-V_T)^2}$, sama dengan yang dipakai di materi energi. ¦ $t\propto\frac{V_{DD}}{(V_{DD}-V_T)^2}$, as used in the energy lesson.
`),
lesson('dv-tahap', 'dv-rangkaian', 'Penguat satu tahap ¦ Single-stage amplifiers', 'Tiga cara memasang satu transistor, dan tabel yang menjawab hampir semua soal penguat. ¦ Three ways to connect one transistor, and the table that answers almost every amplifier problem.', String.raw`
. Transistor punya tiga kaki. Satu jadi masukan, satu keluaran, dan yang ketiga ke ground sinyal. Hanya tiga pilihan yang berguna, dan ketiganya punya kerjaan yang berbeda. ¦ A transistor has three legs. One is the input, one the output, and the third goes to signal ground. Only three choices are useful, and each has a different job.
@ skema/dvTiga Common-source, common-gate, dan common-drain (pengikut source). Bias nggak digambar. ¦ Common-source, common-gate and common-drain (source follower). Bias is not shown.
# Resep umumnya ¦ The general recipe
{! Penguatan tegangan rangkaian linear apa pun adalah $A_v=-G_mR_{out}$, dengan $G_m$ arus yang ditarik keluaran saat dihubung singkat per volt masukan. ¦ The voltage gain of any linear circuit is $A_v=-G_mR_{out}$, with $G_m$ the current the output draws into a short per volt of input.
. **Asumsi:** rangkaian linear dengan satu masukan, dan $R_{out}$ dihitung dengan masukan dimatikan. ¦ **Assumption:** a linear circuit with one input, with $R_{out}$ found with the input turned off.
. Norton: dilihat dari keluaran, rangkaiannya sumber arus $G_mv_{in}$ (menarik ke bawah) sejajar $R_{out}$. Saat terbuka, seluruh arus itu lewat $R_{out}$. $\blacksquare$ ¦ Norton: seen from the output the circuit is a current source $G_mv_{in}$ (pulling down) in parallel with $R_{out}$. With the output open all that current goes through $R_{out}$. $\blacksquare$
. Untungnya: dua hitungan mudah menggantikan satu hitungan simpul yang rumit. ¦ The profit: two easy calculations replace one messy nodal analysis.
. **Batas berlakunya:** kalau $R_{out}$ tak hingga atau $G_m=0$, hasil kalinya nggak tentu dan harus dihitung langsung. ¦ **Where it stops:** with $R_{out}$ infinite or $G_m=0$ the product is undefined and needs a direct calculation.
}
| Tahap ¦ Stage | $A_v$ | $R_{in}$ | $R_{out}$ | Kerjanya ¦ Its job |
| Common-source | $-g_m(r_o\parallel R_D)$ | $\infty$ | $r_o\parallel R_D$ | menguatkan ¦ gain |
| Common-gate | $+g_m(r_o\parallel R_D)$ | $\approx\frac1{g_m}$ | besar $\parallel R_D$ ¦ large $\parallel R_D$ | menerima arus ¦ takes in current |
| Common-drain | $\frac{g_mR_S}{1+g_mR_S}$ | $\infty$ | $\approx\frac1{g_m}$ | menggerakkan beban ¦ drives loads |
{! Pengikut source dengan beban $R_S$ punya $A_v=\frac{g_mR_S}{1+g_mR_S}$ dan $R_{out}=\frac1{g_m}\parallel R_S$. ¦ A source follower with load $R_S$ has $A_v=\frac{g_mR_S}{1+g_mR_S}$ and $R_{out}=\frac1{g_m}\parallel R_S$.
. **Asumsi:** $r_o$ sudah dimasukkan ke $R_S$ (keduanya sejajar, karena drain di ground sinyal), dan badan disambung ke source. ¦ **Assumption:** $r_o$ is included in $R_S$ (they are in parallel, since the drain is at signal ground) and the body is tied to the source.
. $v_o=g_m(v_i-v_o)R_S$, selesaikan untuk $v_o$. Untuk $R_{out}$: matikan masukan dan dorong $v$ ke source. Arus masuk $\frac v{R_S}$ ditambah $g_mv$, karena $v_{gs}=-v$. $\blacksquare$ ¦ $v_o=g_m(v_i-v_o)R_S$; solve for $v_o$. For $R_{out}$: turn off the input and push $v$ into the source. The current is $\frac v{R_S}$ plus $g_mv$, because $v_{gs}=-v$. $\blacksquare$
. Penguatannya nggak sampai 1, tapi keluarannya kuat. Ini umpan balik negatif dengan penguatan loop $g_mR_S$. ¦ Its gain falls short of 1, but its output is strong. It is negative feedback with loop gain $g_mR_S$.
. **Batas berlakunya:** kalau badannya di ground, efek badan menambah $g_{mb}\approx0.2g_m$ dan penguatannya paling besar $\frac{g_m}{g_m+g_{mb}}\approx0.83$. ¦ **Where it stops:** with the body grounded, the body effect adds $g_{mb}\approx0.2g_m$ and the gain is at most $\frac{g_m}{g_m+g_{mb}}\approx0.83$.
}
# Merancang satu tahap ¦ Designing a stage
{= Rancang common-source dengan penguatan 10 di $V_{DD}=1.8$ V dan 0.2 mA, memakai transistor $g_m=2$ mS, $r_o=50$ kΩ, $V_{ov}=0.2$ V. ¦ Design a common-source stage with a gain of 10 from $V_{DD}=1.8$ V at 0.2 mA, using a transistor with $g_m=2$ mS, $r_o=50$ kΩ, $V_{ov}=0.2$ V.
. Butuh $r_o\parallel R_D=5$ kΩ, jadi $R_D=5.56$ kΩ. Tegangan drain diam: $1.8-0.2\cdot5.56=0.69$ V. ¦ We need $r_o\parallel R_D=5$ kΩ, so $R_D=5.56$ kΩ. The resting drain voltage: $1.8-0.2\cdot5.56=0.69$ V.
. Boleh turun sampai $V_{ov}=0.2$ V, jadi ayunannya 0.49 V ke bawah. Masukannya hanya boleh 49 mV puncak, dan $\frac{A}{4V_{ov}}=6\%$ distorsi. Penguat sungguhan memakai umpan balik. ¦ It may fall to $V_{ov}=0.2$ V, so it can swing 0.49 V down. The input can only be 49 mV peak, with $\frac{A}{4V_{ov}}=6\%$ distortion. Real amplifiers use feedback.
}
& dv-ayunan Kurva transfer common-source. Penguatannya kemiringan di titik kerja. $R_D$ yang besar memberi kurva yang curam, dan daerah yang lebih sempit. ¦ Transfer curve of a common-source stage. The gain is the slope at the operating point. A large $R_D$ makes it steeper, over a narrower range.
{= Sensor berhambatan 10 kΩ memberi 10 mV. Bebannya 100 Ω. Bandingkan: disambung langsung, lewat common-source, lalu common-source diikuti pengikut dengan $g_m=20$ mS. ¦ A sensor of 10 kΩ gives 10 mV into a 100 Ω load. Compare: a direct connection, a common-source stage, and a common-source stage followed by a follower with $g_m=20$ mS.
. Langsung: $10\cdot\frac{100}{10100}=0.1$ mV. Common-source tadi: $-2\,\text{mS}\cdot(5000\parallel100)=-0.196$, jadi 2 mV. ¦ Directly: $10\cdot\frac{100}{10100}=0.1$ mV. The stage above: $-2\,\text{mS}\cdot(5000\parallel100)=-0.196$, so 2 mV.
. Dengan pengikut: $-10\cdot\frac{20\cdot0.1}{1+20\cdot0.1}=-6.67$, jadi 67 mV. Satu transistor lagi yang "nggak menguatkan" menaikkan hasilnya 34 kali. ¦ With the follower: $-10\cdot\frac{20\cdot0.1}{1+20\cdot0.1}=-6.67$, so 67 mV. One more transistor that "does not amplify" raises the result 34 times.
}
# Tantangan ¦ Challenges
{ Buktikan penguatan common-source berbeban **resistor** nggak pernah lebih dari $\frac{2V_{DD}}{V_{ov}}$, berapa pun arus dan ukurannya. Bagaimana lolos dari batas itu? ¦ Prove that a common-source stage with a **resistor** load never has a gain above $\frac{2V_{DD}}{V_{ov}}$, whatever its current and size. How do you escape the limit?
. $|A_v|\le g_mR_D=\frac{2I_DR_D}{V_{ov}}$, dan $I_DR_D$ adalah tegangan di resistornya, yang kurang dari $V_{DD}$. $\blacksquare$ Untuk 1.8 V dan 0.2 V: 18. ¦ $|A_v|\le g_mR_D=\frac{2I_DR_D}{V_{ov}}$, and $I_DR_D$ is the voltage across the resistor, below $V_{DD}$. $\blacksquare$ For 1.8 V and 0.2 V: 18.
. Pakai beban yang hambatan **sinyalnya** besar tapi tegangan **DC-nya** kecil: PMOS jenuh, sebuah sumber arus. Sekarang batasnya $g_m(r_{on}\parallel r_{op})=50$, dan dengan kaskode ribuan. ¦ Use a load with a large **signal** resistance but a small **DC** voltage: a saturated PMOS, a current source. Now the limit is $g_m(r_{on}\parallel r_{op})=50$, and thousands with cascodes.
}
{ Kabel koaksial 50 Ω butuh beban tepat 50 Ω. Rancang common-gate yang melakukannya, dan bandingkan dengan cara mudah: resistor 50 Ω di gerbang common-source. ¦ A 50 Ω coaxial cable wants a load of exactly 50 Ω. Design a common-gate stage that provides it, and compare with the easy way: a 50 Ω resistor at the gate of a common-source stage.
. $g_m=20$ mS: dengan $V_{ov}=0.2$ V, $I_D=2$ mA. Semua arus sinyal masuk source dan keluar di drain: penguatannya $\frac{R_D}{50+50}$ dari sumber terbuka. ¦ $g_m=20$ mS: with $V_{ov}=0.2$ V, $I_D=2$ mA. All the signal current enters the source and leaves the drain: the gain is $\frac{R_D}{50+50}$ from the open-circuit source.
. Resistor 50 Ω membuang separuh sinyal dan menambah derau termal sebesar derau sumbernya sendiri: angka derau minimal 3 dB. Common-gate juga punya $\frac1{g_m}=50$ Ω, tapi deraunya $4kT\gamma g_m$ dengan $\gamma\approx\frac23$: $10\log(1+\gamma)=2.2$ dB. ¦ The 50 Ω resistor wastes half the signal and adds as much thermal noise as the source itself: a noise figure of at least 3 dB. The common-gate stage also shows $\frac1{g_m}=50$ Ω, but its noise is $4kT\gamma g_m$ with $\gamma\approx\frac23$: $10\log(1+\gamma)=2.2$ dB.
}
{ Common-source dengan $R_S$ di source. Turunkan $G_m$ dan $R_{out}$-nya, lalu tunjukkan bahwa untuk $R_D$ kecil penguatannya $-\frac{R_D}{R_S+1/g_m}$. ¦ A common-source stage with $R_S$ in the source. Derive its $G_m$ and $R_{out}$, then show that for small $R_D$ the gain is $-\frac{R_D}{R_S+1/g_m}$.
. Keluaran di-short: arus $i$ lewat $R_S$, $v_s=iR_S$, dan $i=g_m(v_i-v_s)-\frac{v_s}{r_o}$. Jadi $G_m=\frac{g_m}{1+g_mR_S+R_S/r_o}$. ¦ Output shorted: the current $i$ goes through $R_S$, $v_s=iR_S$, and $i=g_m(v_i-v_s)-\frac{v_s}{r_o}$. So $G_m=\frac{g_m}{1+g_mR_S+R_S/r_o}$.
. $R_{out}=R_D\parallel\left[r_o(1+g_mR_S)+R_S\right]\approx R_D$. Kalikan, dengan $R_S\ll r_o$: $-\frac{g_mR_D}{1+g_mR_S}$. $\blacksquare$ ¦ $R_{out}=R_D\parallel\left[r_o(1+g_mR_S)+R_S\right]\approx R_D$. Multiply, with $R_S\ll r_o$: $-\frac{g_mR_D}{1+g_mR_S}$. $\blacksquare$
. Bacaan cepatnya: penguatan = hambatan di drain dibagi hambatan total di source, dengan transistor sebagai $\frac1{g_m}$. ¦ The quick reading: gain = resistance at the drain over total resistance at the source, with the transistor counted as $\frac1{g_m}$.
}
? Tahap mana yang membalik sinyal? ¦ Which stage inverts the signal?
+ Common-source
- Common-gate
- Common-drain
- Ketiganya ¦ All three
^ Hanya di sana arus yang naik menurunkan keluaran saat masukan naik. ¦ Only there does a rising input pull the output down.
? Beban speaker 8 Ω. Tahap terakhirnya? ¦ The load is an 8 Ω speaker. The last stage?
+ Common-drain
- Common-gate
- Common-source dengan $R_D$ besar ¦ Common-source with a large $R_D$
- Nggak perlu transistor ¦ No transistor needed
^ Hambatan keluarannya kecil. ¦ Its output resistance is small.
? Fotodioda memberi **arus** dan punya kapasitansi besar. Tahap pertama yang cocok? ¦ A photodiode gives a **current** and has a large capacitance. A suitable first stage?
+ Common-gate: hambatan masuknya kecil ¦ Common-gate: its input resistance is low
- Common-drain
- Common-source
- Dioda lain ¦ Another diode
^ Tegangan di kapasitansinya hampir nggak bergerak. ¦ The voltage across the capacitance hardly moves.
? $g_m=5$ mS, $R_S=1$ kΩ. Penguatan pengikut? ¦ $g_m=5$ mS, $R_S=1$ kΩ. The follower's gain?
+ 0.83
- 5
- 1.0
- 0.2
^ $\frac5{1+5}$.
? Hambatan keluaran pengikut dengan $g_m=5$ mS, $R_S$ besar? ¦ The output resistance of a follower with $g_m=5$ mS and a large $R_S$?
+ 200 Ω
- 5 kΩ
- 5 Ω
- $\infty$
^ $\frac1{g_m}$.
? Kenapa beban sumber arus PMOS lebih baik dari resistor? ¦ Why is a PMOS current-source load better than a resistor?
+ Hambatan sinyal besar tanpa tegangan DC yang besar ¦ A large signal resistance without a large DC voltage
- Arusnya lebih besar ¦ It carries more current
- Nggak berderau ¦ It is noiseless
- Hambatannya tepat nol ¦ Its resistance is exactly zero
^ $r_o=\frac1{\lambda I}$ hanya butuh $V_{ov}$ untuk tetap jenuh. ¦ $r_o=\frac1{\lambda I}$ needs only $V_{ov}$ to stay saturated.
`),
lesson('dv-diferensial', 'dv-rangkaian', 'Pasangan diferensial dan multi-tahap ¦ Differential pairs and multistage amplifiers', 'Menguatkan selisih, menolak yang sama, dan merangkai semuanya jadi op-amp pertamamu. ¦ Amplify the difference, reject what is common, and put it all together into your first op-amp.', String.raw`
. Di chip, catu daya dan substrat bergoyang jauh lebih besar dari sinyalnya. Kirim sinyal sebagai **selisih** dua kabel yang berdampingan: gangguan mengenai keduanya sama besar, dan rangkaian yang hanya melihat selisih nggak merasakannya. ¦ On a chip the supply and the substrate shake far more than the signal. Send the signal as the **difference** of two neighbouring wires: disturbances hit both alike, and a circuit that sees only the difference does not notice.
@ skema/dvPasangan Pasangan diferensial. Sumber arusnya membagi $I_{SS}$ di antara dua cabang. ¦ A differential pair. The tail current $I_{SS}$ is shared between two branches.
# Sinyal besar ¦ Large signals
{! Untuk BJT, $I_1-I_2=I_{EE}\tanh\frac{v_{id}}{2V_t}$. ¦ For BJTs, $I_1-I_2=I_{EE}\tanh\frac{v_{id}}{2V_t}$.
. **Asumsi:** kedua transistor identik dan aktif, sumber ekornya ideal, arus basis diabaikan. ¦ **Assumption:** both transistors identical and active, an ideal tail source, base currents neglected.
. $\frac{I_1}{I_2}=e^{v_{id}/V_t}$ karena emitornya bersama, dan $I_1+I_2=I_{EE}$. Dengan $x=\frac{v_{id}}{V_t}$: ¦ $\frac{I_1}{I_2}=e^{v_{id}/V_t}$ because the emitters are shared, and $I_1+I_2=I_{EE}$. With $x=\frac{v_{id}}{V_t}$:
= \frac{I_1-I_2}{I_{EE}}=\frac{e^x-1}{e^x+1}=\tanh\frac x2\qquad\blacksquare
. $I_S$, suhu $I_S$, dan tegangan emitornya hilang. Fungsinya ganjil, jadi nggak ada harmonik genap. ¦ $I_S$, its temperature and the emitter voltage all drop out. The function is odd, so there are no even harmonics.
. **Batas berlakunya:** transistor yang nggak identik menggeser kurvanya ke samping (offset). ¦ **Where it stops:** transistors that are not identical shift the curve sideways (offset).
}
{! Untuk MOS, $I_1-I_2=\frac{k}2v_{id}\sqrt{\frac{4I_{SS}}{k}-v_{id}^2}$, dan seluruh arus pindah ke satu sisi di $|v_{id}|=\sqrt2V_{ov}$. ¦ For MOS, $I_1-I_2=\frac{k}2v_{id}\sqrt{\frac{4I_{SS}}{k}-v_{id}^2}$, and all the current is on one side at $|v_{id}|=\sqrt2V_{ov}$.
. **Asumsi:** hukum kuadrat, $k=\mu C_{ox}\frac WL$, dan $V_{ov}$ adalah nilai saat seimbang: $\frac{I_{SS}}2=\frac k2V_{ov}^2$. ¦ **Assumption:** the square law, $k=\mu C_{ox}\frac WL$, and $V_{ov}$ is the balanced value: $\frac{I_{SS}}2=\frac k2V_{ov}^2$.
. Sebut $a,b$ tegangan lebih kedua transistor: $a-b=v_{id}$ dan $\frac k2(a^2+b^2)=I_{SS}$. Maka $(a+b)^2=2(a^2+b^2)-(a-b)^2=\frac{4I_{SS}}k-v_{id}^2$, dan ¦ Call the overdrives $a,b$: $a-b=v_{id}$ and $\frac k2(a^2+b^2)=I_{SS}$. Then $(a+b)^2=2(a^2+b^2)-(a-b)^2=\frac{4I_{SS}}k-v_{id}^2$, and
= I_1-I_2=\tfrac k2(a^2-b^2)=\tfrac k2(a-b)(a+b)\qquad\blacksquare
. Sisi yang kalah mati saat $b=0$: $v_{id}^2=\frac{2I_{SS}}k=2V_{ov}^2$. Kemiringan di tengahnya $kV_{ov}=g_m$. ¦ The losing side turns off at $b=0$: $v_{id}^2=\frac{2I_{SS}}k=2V_{ov}^2$. The slope in the middle is $kV_{ov}=g_m$.
. **Batas berlakunya:** di dekat $b=0$ transistornya masuk subthreshold dan ujung kurvanya mulus. ¦ **Where it stops:** near $b=0$ that transistor enters subthreshold and the corner is rounded.
}
& dv-pasangan Bagian arus yang pindah terhadap tegangan selisih. BJT pindah dalam sekitar 100 mV, MOS bisa diatur dengan $V_{ov}$. ¦ The share of current that switches against the difference voltage. A BJT pair switches within about 100 mV, a MOS pair is set by $V_{ov}$.
# Selisih dan rata-rata ¦ Difference and average
. Pecah masukannya: $v_{id}=v_1-v_2$ dan $v_{ic}=\frac{v_1+v_2}2$. Untuk selisih, simpul ekornya diam, jadi tiap sisi common-source biasa: $A_d=-g_m(R_D\parallel r_o)$. Untuk rata-rata, kedua sisi bergerak sama, jadi ekor $R_{SS}$ terlihat sebagai $2R_{SS}$ di tiap sisi: ¦ Split the input: $v_{id}=v_1-v_2$ and $v_{ic}=\frac{v_1+v_2}2$. For the difference the tail node stands still, so each side is an ordinary common-source stage: $A_d=-g_m(R_D\parallel r_o)$. For the average both sides move alike, so the tail $R_{SS}$ looks like $2R_{SS}$ to each:
= A_c=\frac{-g_mR_D}{1+2g_mR_{SS}}\approx-\frac{R_D}{2R_{SS}},\qquad CMRR=\left|\frac{A_d}{A_c}\right|\approx1+2g_mR_{SS}
{= $I_{SS}=100$ µA, $V_{ov}=0.2$ V, $R_D=20$ kΩ, ekornya satu transistor dengan $\lambda=0.1$ /V. Cari $A_d$ dan CMRR (keluaran satu sisi, $r_o$ pasangan diabaikan). ¦ $I_{SS}=100$ µA, $V_{ov}=0.2$ V, $R_D=20$ kΩ, the tail is one transistor with $\lambda=0.1$ /V. Find $A_d$ and the CMRR (one output side, pair $r_o$ neglected).
. Tiap sisi 50 µA: $g_m=0.5$ mS, $A_d=-10$ (separuhnya kalau diambil dari satu sisi). $R_{SS}=\frac1{0.1\cdot10^{-4}}=100$ kΩ. $A_c=-\frac{10}{101}=-0.099$. ¦ Each side has 50 µA: $g_m=0.5$ mS, $A_d=-10$ (half of it if taken from one side). $R_{SS}=\frac1{0.1\cdot10^{-4}}=100$ kΩ. $A_c=-\frac{10}{101}=-0.099$.
. Satu sisi: $\frac{5}{0.099}=50.5$, atau 34 dB. Diambil sebagai selisih, $A_c$ kedua sisi sama dan saling hilang: yang tersisa hanya ketidakcocokan. ¦ One side: $\frac{5}{0.099}=50.5$, or 34 dB. Taken as a difference, $A_c$ is equal on both sides and cancels: only mismatch remains.
}
# Op-amp dua tahap ¦ A two-stage op-amp
{! Beban cermin arus mengubah keluaran selisih jadi satu sisi **tanpa** kehilangan separuh penguatan: $A_v=g_{m1}(r_{o2}\parallel r_{o4})$. ¦ A current-mirror load turns the difference into a single output **without** losing half the gain: $A_v=g_{m1}(r_{o2}\parallel r_{o4})$.
. **Asumsi:** cerminnya ideal selain $r_o$, dan simpul ekornya dianggap diam. ¦ **Assumption:** the mirror is ideal apart from its $r_o$, and the tail node is taken as still.
. Hubung singkat keluarannya. Cabang kiri naik $+g_m\frac{v_{id}}2$, dan cermin menyalinnya ke kanan, **ke dalam** simpul keluaran. Cabang kanan menarik $-g_m\frac{v_{id}}2$ lebih sedikit. Jumlahnya $G_m=g_m$, bukan $\frac{g_m}2$. ¦ Short the output. The left branch rises by $+g_m\frac{v_{id}}2$ and the mirror copies that to the right, **into** the output node. The right branch pulls $g_m\frac{v_{id}}2$ less. Together $G_m=g_m$, not $\frac{g_m}2$.
. $R_{out}$: $r_{o4}$ sejajar cabang kanan. Arus uji yang masuk ke $r_{o2}$ berputar lewat ekor dan kembali lewat cermin, dan hitungan lengkapnya memberi tepat $r_{o2}$. $\blacksquare$ ¦ $R_{out}$: $r_{o4}$ in parallel with the right branch. Test current entering $r_{o2}$ goes round through the tail and returns through the mirror, and the full calculation gives just $r_{o2}$. $\blacksquare$
. **Batas berlakunya:** di frekuensi tinggi separuh sinyal terlambat di cermin, dan itu menambah pasangan kutub dan nol. ¦ **Where it stops:** at high frequency half the signal arrives late through the mirror, adding a pole and a zero.
}
{= Tahap 1: $I_{SS}=100$ µA. Tahap 2: common-source 200 µA. Semua $V_{ov}=0.2$ V dan $\lambda=0.1$ /V. Berapa penguatan totalnya? ¦ Stage 1: $I_{SS}=100$ µA. Stage 2: a common-source stage at 200 µA. All $V_{ov}=0.2$ V and $\lambda=0.1$ /V. What is the total gain?
. $A_1=0.5\,\text{mS}\cdot(200\parallel200)\,\text k=50$. $A_2=2\,\text{mS}\cdot(50\parallel50)\,\text k=50$. Total $2500$, 68 dB, dari tujuh transistor dan 0.3 mA. ¦ $A_1=0.5\,\text{mS}\cdot(200\parallel200)\,\text k=50$. $A_2=2\,\text{mS}\cdot(50\parallel50)\,\text k=50$. A total of $2500$, 68 dB, from seven transistors and 0.3 mA.
}
# Tantangan ¦ Challenges
{ Kapasitor kompensasi $C_c$ dipasang di tahap kedua. Buktikan laju ayunannya $SR=2\pi f_u\cdot V_{ov}$, dengan $f_u$ frekuensi penguatan satu. Hitung untuk $C_c=1$ pF, dan jelaskan kenapa op-amp bipolar lebih lambat berayun. ¦ A compensation capacitor $C_c$ sits across the second stage. Prove that the slew rate is $SR=2\pi f_u\cdot V_{ov}$, with $f_u$ the unity-gain frequency. Evaluate for $C_c=1$ pF, and explain why bipolar op-amps slew more slowly.
. Arus paling besar ke $C_c$ adalah seluruh $I_{SS}$: $SR=\frac{I_{SS}}{C_c}$. Untuk sinyal kecil $v_o=\frac{g_{m1}v_{id}}{sC_c}$, jadi $2\pi f_u=\frac{g_{m1}}{C_c}$. Rasionya $\frac{I_{SS}}{g_{m1}}=V_{ov}$. $\blacksquare$ ¦ The most current that can go into $C_c$ is all of $I_{SS}$: $SR=\frac{I_{SS}}{C_c}$. For small signals $v_o=\frac{g_{m1}v_{id}}{sC_c}$, so $2\pi f_u=\frac{g_{m1}}{C_c}$. Their ratio is $\frac{I_{SS}}{g_{m1}}=V_{ov}$. $\blacksquare$
. $f_u=80$ MHz, $SR=100$ V/µs. Untuk BJT rasionya $2V_t=52$ mV: pada $f_u$ yang sama, empat kali lebih lambat. ¦ $f_u=80$ MHz, $SR=100$ V/µs. For BJTs the ratio is $2V_t=52$ mV: four times slower at the same $f_u$.
}
{ Kedua transistor pasangan berbeda $\Delta V_T$ dan $\frac{\Delta k}k$. Buktikan offsetnya $V_{os}=\Delta V_T+\frac{V_{ov}}2\frac{\Delta k}k$. Kalau $\sigma(\Delta V_T)=\frac{5\ \text{mV µm}}{\sqrt{WL}}$, luas berapa yang memberi 1 mV? ¦ The two transistors of a pair differ by $\Delta V_T$ and $\frac{\Delta k}k$. Prove that the offset is $V_{os}=\Delta V_T+\frac{V_{ov}}2\frac{\Delta k}k$. If $\sigma(\Delta V_T)=\frac{5\ \text{mV µm}}{\sqrt{WL}}$, which area gives 1 mV?
. Offset adalah selisih $V_{GS}=V_T+\sqrt{\frac{2I}k}$ pada arus yang sama. Selisihnya $\Delta V_T$ dan $\left|\frac{\partial V_{ov}}{\partial k}\Delta k\right|=\frac{V_{ov}}{2}\frac{\Delta k}k$. $\blacksquare$ ¦ The offset is the difference of $V_{GS}=V_T+\sqrt{\frac{2I}k}$ at equal currents: $\Delta V_T$ and $\left|\frac{\partial V_{ov}}{\partial k}\Delta k\right|=\frac{V_{ov}}{2}\frac{\Delta k}k$. $\blacksquare$
. $\sqrt{WL}=5$: 25 µm², ribuan kali transistor digital. Menurunkan offset separuh butuh luas **empat** kali. Itu sebabnya bagian analog chip nggak ikut mengecil. ¦ $\sqrt{WL}=5$: 25 µm², thousands of times a digital transistor. Halving the offset takes **four** times the area. That is why the analogue part of a chip does not shrink.
}
{ Cermin arus menyalin 100 µA dengan $\lambda=0.1$ /V. Keluarannya 1 V lebih tinggi dari masukannya. Berapa salahnya, dan bagaimana kaskode memperbaikinya? ¦ A current mirror copies 100 µA with $\lambda=0.1$ /V. Its output sits 1 V above its input. How large is the error, and how does a cascode fix it?
. $\frac{1+\lambda V_{DS2}}{1+\lambda V_{DS1}}\approx1+0.1$: 10%, atau 10 µA lewat $r_o=100$ kΩ. ¦ $\frac{1+\lambda V_{DS2}}{1+\lambda V_{DS1}}\approx1+0.1$: 10%, or 10 µA through $r_o=100$ kΩ.
. Transistor kaskode menahan $V_{DS2}$: hambatan keluarannya $g_mr_o^2=1\,\text{mS}\cdot10^{10}=10$ MΩ, dan salahnya 0.1 µA. Harganya satu $V_{ov}$ lagi dari catu daya. ¦ A cascode transistor holds $V_{DS2}$ still: the output resistance is $g_mr_o^2=1\,\text{mS}\cdot10^{10}=10$ MΩ and the error 0.1 µA. The price is one more $V_{ov}$ of supply.
}
? $v_1=1.01$ V dan $v_2=0.99$ V. $v_{id}$ dan $v_{ic}$? ¦ $v_1=1.01$ V and $v_2=0.99$ V. $v_{id}$ and $v_{ic}$?
+ 20 mV dan 1 V ¦ 20 mV and 1 V
- 10 mV dan 1 V ¦ 10 mV and 1 V
- 1 V dan 20 mV ¦ 1 V and 20 mV
- 2 V dan 0.02 V ¦ 2 V and 0.02 V
^ Selisih dan rata-rata. ¦ Difference and average.
? $R_{SS}$ sumber ekor naik 10 kali. Akibatnya? ¦ The tail's $R_{SS}$ rises tenfold. The effect?
+ CMRR naik 20 dB, $A_d$ tetap ¦ CMRR rises by 20 dB, $A_d$ stays
- $A_d$ naik 10 kali ¦ $A_d$ rises tenfold
- Keduanya tetap ¦ Neither changes
- CMRR turun 20 dB ¦ CMRR falls by 20 dB
^ $CMRR\approx2g_mR_{SS}$.
? Pasangan BJT, $v_{id}=60$ mV. Bagian arus di sisi yang menang? ¦ A BJT pair with $v_{id}=60$ mV. The share of current on the winning side?
+ 91%
- 60%
- 100%
- 76%
^ Rasionya 10 banding 1. ¦ The ratio is 10 to 1.
? Supaya pasangan MOS linear untuk masukan lebih besar? ¦ How do you make a MOS pair linear for larger inputs?
+ Naikkan $V_{ov}$, dengan harga $g_m$ yang lebih kecil ¦ Raise $V_{ov}$, at the price of a smaller $g_m$
- Lebarkan transistornya ¦ Widen the transistors
- Kecilkan $I_{SS}$ ¦ Reduce $I_{SS}$
- Pakai $R_D$ lebih besar ¦ Use a larger $R_D$
^ Rentangnya $\sqrt2V_{ov}$. ¦ The range is $\sqrt2V_{ov}$.
? Kenapa pasangan diferensial nggak punya harmonik kedua? ¦ Why does a differential pair have no second harmonic?
+ Kurvanya ganjil karena simetri ¦ Its curve is odd by symmetry
- Karena arusnya kecil ¦ Because its current is small
- Karena BJT linear ¦ Because BJTs are linear
- Karena ekornya beresistansi nol ¦ Because the tail has zero resistance
^ Tukar kedua masukan, dan tandanya berbalik. ¦ Swap the inputs and the sign flips.
? Dua tahap berpenguatan 50 dirangkai. Totalnya dalam dB? ¦ Two stages with a gain of 50 in a row. The total in dB?
+ 68 dB
- 34 dB
- 100 dB
- 40 dB
^ $20\log_{10}2500$.
`),
lesson('dv-frekuensi', 'dv-rangkaian', 'Respons frekuensi ¦ Frequency response', 'Efek Miller, konstanta waktu rangkaian terbuka, dan kompensasi: di mana lebar pitamu hilang. ¦ The Miller effect, open-circuit time constants and compensation: where your bandwidth goes.', String.raw`
. Transistor 40 GHz bisa membuat penguat 40 MHz. Kapasitornya sama, tapi hambatan yang harus mengisinya ribuan kali lebih besar dari $\frac1{g_m}$, dan satu kapasitor tampak jauh lebih besar dari ukurannya. ¦ A 40 GHz transistor can make a 40 MHz amplifier. The capacitors are the same, but the resistances that charge them are thousands of times $\frac1{g_m}$, and one capacitor looks far larger than it is.
@ skema/dvMiller Model common-source: sumber 5 kΩ, $C_{gs}=100$, $C_{gd}=20$, $C_L=100$ fF, $g_m=2$ mS, $R_L=10$ kΩ. ¦ A common-source model: 5 kΩ source, $C_{gs}=100$, $C_{gd}=20$, $C_L=100$ fF, $g_m=2$ mS, $R_L=10$ kΩ.
# Efek Miller ¦ The Miller effect
{! Kapasitor $C$ antara masukan dan keluaran penguat berpenguatan $-A$ tampak dari masukan sebagai $C(1+A)$. ¦ A capacitor $C$ between the input and the output of an amplifier of gain $-A$ looks from the input like $C(1+A)$.
. **Asumsi:** penguatan $-A$ nggak berubah di frekuensi yang ditinjau, dan arus lewat $C$ nggak membebani keluaran. ¦ **Assumption:** the gain $-A$ is unchanged at the frequencies of interest, and the current through $C$ does not load the output.
. Tegangan di kapasitornya $v-(-Av)=(1+A)v$, jadi arusnya $j\omega C(1+A)v$. $\blacksquare$ ¦ The voltage across it is $v-(-Av)=(1+A)v$, so its current is $j\omega C(1+A)v$. $\blacksquare$
. Ujung kirinya naik 1 mV, ujung kanannya turun 20 mV: sumbermu harus memberi muatan untuk 21 mV. ¦ The left plate rises by 1 mV, the right falls by 20 mV: your source has to supply charge for 21 mV.
. **Batas berlakunya:** di atas kutub pertama penguatannya turun dan kapasitansi itu mengecil. Rumus ini buta terhadap kutub kedua dan nolnya. ¦ **Where it stops:** above the first pole the gain falls and the capacitance shrinks. The formula is blind to the second pole and to the zero.
}
{= Berapa lebar pita model tadi menurut Miller saja? ¦ What bandwidth does Miller alone predict for the model?
. $C_{in}=100+20\cdot21=520$ fF. $f=\frac1{2\pi\cdot5\,\text k\cdot520\,\text f}=61$ MHz. Kapasitor 20 fF itu menyumbang 420 dari 520. ¦ $C_{in}=100+20\cdot21=520$ fF. $f=\frac1{2\pi\cdot5\,\text k\cdot520\,\text f}=61$ MHz. The 20 fF capacitor supplies 420 of the 520.
}
# Konstanta waktu rangkaian terbuka ¦ Open-circuit time constants
{! Untuk rangkaian tanpa nol, $H(s)=\frac{A_0}{1+b_1s+b_2s^2+\dots}$, dan $b_1=\sum_iR_{i0}C_i$, dengan $R_{i0}$ hambatan yang dilihat $C_i$ saat semua kapasitor lain **terbuka**. ¦ For a circuit without zeros, $H(s)=\frac{A_0}{1+b_1s+b_2s^2+\dots}$ with $b_1=\sum_iR_{i0}C_i$, where $R_{i0}$ is the resistance seen by $C_i$ with every other capacitor **open**.
. **Asumsi:** hanya resistor, sumber dependen, dan kapasitor. ¦ **Assumption:** only resistors, dependent sources and capacitors.
. Penyebutnya determinan matriks simpul. Tiap $C_i$ hanya muncul sebagai $sC_i$ di antara dua simpul, jadi determinannya **linear** di setiap $sC_i$. Suku berpangkat satu dalam $s$ karena itu $\sum_i\kappa_iC_i$, dan $\kappa_i$ nggak bergantung kapasitor lain. ¦ The denominator is the determinant of the nodal matrix. Each $C_i$ appears only as $sC_i$ between two nodes, so the determinant is **linear** in each $sC_i$. The first-power term in $s$ is therefore $\sum_i\kappa_iC_i$, where $\kappa_i$ does not depend on the other capacitors.
. Untuk mencari $\kappa_i$, nolkan kapasitor lain. Yang tersisa rangkaian orde satu dengan penyebut $1+sR_{i0}C_i$. $\blacksquare$ ¦ To find $\kappa_i$, set the others to zero. What remains is a first-order circuit with denominator $1+sR_{i0}C_i$. $\blacksquare$
. Kalau satu kutub dominan, $b_1=\sum\frac1{p_i}\approx\frac1{p_1}$, jadi $\omega_{3dB}\approx\frac1{b_1}$. ¦ With one dominant pole $b_1=\sum\frac1{p_i}\approx\frac1{p_1}$, so $\omega_{3dB}\approx\frac1{b_1}$.
. **Batas berlakunya:** kalau kutubnya berdekatan, taksirannya terlalu kecil, sekitar seperlima untuk dua kutub yang sama. Kutub kompleks juga merusaknya. ¦ **Where it stops:** when poles lie close together the estimate is too low, by about a fifth for two equal poles. Complex poles break it as well.
}
{= Hitung ketiga konstanta waktu model tadi. Hambatan yang dilihat $C_{gd}$ adalah $R_s+R_L+g_mR_sR_L$. ¦ Work out the three time constants of the model. $C_{gd}$ sees the resistance $R_s+R_L+g_mR_sR_L$.
| Kapasitor ¦ Capacitor | Hambatan ¦ Resistance | $\tau$ |
| $C_{gs}$, 100 fF | 5 kΩ | 0.5 ns |
| $C_{gd}$, 20 fF | 115 kΩ | 2.3 ns |
| $C_L$, 100 fF | 10 kΩ | 1.0 ns |
. $b_1=3.8$ ns: $f\approx41.9$ MHz. Solusi persisnya **44.0 MHz**. Taksirannya meleset 5%, dan yang lebih berharga: kamu tahu siapa pelakunya. ¦ $b_1=3.8$ ns: $f\approx41.9$ MHz. The exact answer is **44.0 MHz**. The estimate is off by 5% and, more valuable, it names the culprit.
}
& dv-miller Respons persis model tadi. Geser $C_{gd}$ dan bandingkan dengan taksiran konstanta waktu. ¦ The exact response of the model. Slide $C_{gd}$ and compare with the time-constant estimate.
. **Kaskode** memotong efek Miller: transistor common-gate di atas menahan drain, penguatan ke simpul itu hanya sekitar $-1$, dan $C_{gd}$ tampak dua kali, bukan 21 kali. Konstanta waktunya jadi 1.96 ns: 81 MHz, dua kali lebih lebar dengan penguatan yang sama. ¦ A **cascode** cuts the Miller effect: a common-gate transistor on top holds the drain still, the gain to that node is only about $-1$, and $C_{gd}$ looks twice as large instead of 21 times. The time constants fall to 1.96 ns: 81 MHz, twice as wide for the same gain.
# Tantangan ¦ Challenges
{ Turunkan fungsi transfer persisnya, dengan nol dan kedua kutubnya. Kenapa nol itu berbahaya di dalam loop umpan balik? ¦ Derive the exact transfer function, with its zero and both poles. Why is that zero dangerous inside a feedback loop?
. KCL di gerbang dan drain: ¦ KCL at gate and drain:
= H=\frac{-g_mR_L\left(1-\frac{sC_{gd}}{g_m}\right)}{1+b_1s+b_2s^2},\qquad b_2=R_sR_L(C_{gs}C_{gd}+C_{gs}C_L+C_{gd}C_L)
. $b_2=7\cdot10^{-19}$ s²: kutubnya di 44.1 MHz dan 820 MHz. Nolnya $\frac{g_m}{2\pi C_{gd}}=16$ GHz, di mana arus lewat $C_{gd}$ meniadakan arus transistor. ¦ $b_2=7\cdot10^{-19}$ s²: poles at 44.1 MHz and 820 MHz. The zero is at $\frac{g_m}{2\pi C_{gd}}=16$ GHz, where the current through $C_{gd}$ cancels that of the transistor.
. Nolnya di **bidang kanan**: penguatannya ditahan seperti nol biasa, tapi fasenya **turun** seperti kutub. Keduanya memperburuk margin fase. ¦ The zero lies in the **right half-plane**: it holds up the gain like any zero but **lowers** the phase like a pole. Both hurt the phase margin.
}
{ Op-amp dua tahap: $R_1=100$ kΩ, $C_1=50$ fF, $g_{m2}=2$ mS, $R_2=25$ kΩ, $C_2=2$ pF. Pasang $C_c=1$ pF di tahap kedua. Tunjukkan kutubnya **terbelah**, dan hitung keduanya. ¦ A two-stage op-amp: $R_1=100$ kΩ, $C_1=50$ fF, $g_{m2}=2$ mS, $R_2=25$ kΩ, $C_2=2$ pF. Put $C_c=1$ pF across the second stage. Show that the poles **split**, and find both.
. Tanpa $C_c$: 31.8 MHz dan 3.2 MHz, berdekatan, padahal penguatannya 2500: loop umpan baliknya hampir pasti berosilasi. ¦ Without $C_c$: 31.8 MHz and 3.2 MHz, close together, with a gain of 2500: a feedback loop will almost surely oscillate.
. Dengan $C_c$ rumus tadi berlaku. Kalau $p_1\ll p_2$: $p_1\approx\frac1{b_1}$ dan $p_2\approx\frac{b_1}{b_2}$: ¦ With $C_c$ the formula above applies. For $p_1\ll p_2$: $p_1\approx\frac1{b_1}$ and $p_2\approx\frac{b_1}{b_2}$:
= p_1\approx\frac1{g_{m2}R_1R_2C_c},\qquad p_2\approx\frac{g_{m2}C_c}{C_1C_c+C_1C_2+C_cC_2}
. Persisnya 30.7 kHz dan 153 MHz. Satu kutub turun seribu kali, yang lain **naik** 5 sampai 50 kali: $C_c$ membuat tahap kedua tampak seperti hambatan $\frac1{g_{m2}}$ di frekuensi tinggi. Frekuensi penguatan satunya sekitar 80 MHz, di bawah $p_2$. ¦ Exactly: 30.7 kHz and 153 MHz. One pole drops a thousandfold, the other **rises** 5 to 50 times: $C_c$ makes the second stage look like a resistance $\frac1{g_{m2}}$ at high frequency. The unity-gain frequency is about 80 MHz, below $p_2$.
}
{ Kamu butuh penguatan 1000 dari tahap-tahap yang masing-masing punya hasil kali penguatan dan lebar pita 1 GHz. Satu tahap, atau tiga tahap berpenguatan 10? Turunkan lebar pita $n$ tahap yang sama. ¦ You need a gain of 1000 from stages whose gain-bandwidth product is 1 GHz each. One stage, or three with a gain of 10? Derive the bandwidth of $n$ equal stages.
. $\left(\frac1{\sqrt{1+(f/f_1)^2}}\right)^n=\frac1{\sqrt2}$ memberi $f=f_1\sqrt{2^{1/n}-1}$. ¦ $\left(\frac1{\sqrt{1+(f/f_1)^2}}\right)^n=\frac1{\sqrt2}$ gives $f=f_1\sqrt{2^{1/n}-1}$.
. Satu tahap: 1 MHz. Tiga tahap: $100\cdot0.51=51$ MHz. Optimumnya kira-kira $n=2\ln A$, penguatan $\sqrt e$ per tahap: 14 tahap untuk 1000. Kurvanya datar dan tiap tahap menambah derau dan daya, jadi orang berhenti di 4 sampai 6. ¦ One stage: 1 MHz. Three stages: $100\cdot0.51=51$ MHz. The optimum is about $n=2\ln A$, a gain of $\sqrt e$ per stage: 14 stages for 1000. The curve is flat and every stage adds noise and power, so people stop at 4 to 6.
}
? $C_{gd}=10$ fF dan penguatannya $-49$. Kapasitansi Miller di masukan? ¦ $C_{gd}=10$ fF and the gain is $-49$. The Miller capacitance at the input?
+ 500 fF
- 490 fF
- 10 fF
- 0.2 fF
^ $C(1+A)$.
? Pengikut source punya $C_{gs}$ antara masukan dan keluaran, $A_v=0.9$. $C_{gs}$ tampak? ¦ A source follower has $C_{gs}$ between input and output, $A_v=0.9$. $C_{gs}$ looks like?
+ $0.1C_{gs}$
- $1.9C_{gs}$
- $C_{gs}$
- $0.9C_{gs}$
^ $1-0.9$: efek Miller bekerja menguntungkan. ¦ $1-0.9$: the Miller effect works in your favour.
? Konstanta waktu 1, 5, dan 2 ns. Taksiran lebar pita? ¦ Time constants of 1, 5 and 2 ns. The estimated bandwidth?
+ 20 MHz
- 32 MHz
- 125 MHz
- 159 MHz
^ $\frac1{2\pi\cdot8\ \text{ns}}$.
? Di soal tadi, mana yang diperbaiki dulu? ¦ In the previous question, which should be fixed first?
+ Yang 5 ns ¦ The 5 ns one
- Yang 1 ns ¦ The 1 ns one
- Yang 2 ns ¦ The 2 ns one
- Semuanya sama saja ¦ All the same
^ Menghapus yang 1 ns sepenuhnya hanya memberi 14%. ¦ Removing the 1 ns entirely gains only 14%.
? Kenapa kaskode memperlebar pita? ¦ Why does a cascode widen the band?
+ Penguatan di $C_{gd}$ transistor bawah hanya sekitar $-1$ ¦ The gain across the lower transistor's $C_{gd}$ is only about $-1$
- $g_m$-nya dua kali ¦ It doubles $g_m$
- Nggak punya $C_{gs}$ ¦ It has no $C_{gs}$
- Beban $R_L$-nya jadi kecil ¦ It makes $R_L$ small
^ $\frac1{g_m}$ di atasnya menahan simpul tengah. ¦ The $\frac1{g_m}$ above holds the middle node.
? Kompensasi Miller melakukan apa pada kedua kutub? ¦ What does Miller compensation do to the two poles?
+ Yang rendah turun, yang tinggi naik ¦ The low one falls, the high one rises
- Keduanya turun ¦ Both fall
- Keduanya naik ¦ Both rise
- Keduanya bertemu ¦ They meet
^ Pembelahan kutub. ¦ Pole splitting.
`),
];
