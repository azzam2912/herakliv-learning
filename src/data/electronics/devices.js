// Electronics 10–14: bipolar transistor, solar cell and LED, MOS capacitor, MOSFET, subthreshold. Notation: ../notation.js.
// Same constants as semiconductor.js; ε_ox = 0.3453 pF/cm.
import { lesson } from '../notation.js';

export const DEVICES = [
lesson('dv-bjt', 'dv-piranti', 'Transistor bipolar ¦ The bipolar transistor', 'Dua dioda yang berbagi satu basis tipis, dan kenapa ketipisan itu mengubah semuanya. ¦ Two diodes sharing one thin base, and why the thinness changes everything.', String.raw`
. Dua dioda yang disambung kabel bukan transistor. Bedanya ada di jarak: kalau daerah p di tengahnya jauh lebih tipis dari panjang difusi, elektron yang disuntikkan satu sambungan sampai di sambungan satunya **sebelum** sempat hilang. ¦ Two diodes joined by a wire are not a transistor. The difference is distance: when the p region between them is far thinner than a diffusion length, electrons injected by one junction reach the other **before** they can disappear.
@ dv-npn Transistor npn di daerah aktif. Elektron disuntikkan emitor, menyeberangi basis dengan difusi, dan ditarik kolektor. ¦ An npn transistor in the active region. The emitter injects electrons, they diffuse across the base, and the collector pulls them in.
# Segitiga di basis ¦ The triangle in the base
. Daerah aktif: basis-emitor maju, basis-kolektor mundur. Hukum sambungan memberi $n(0)=\frac{n_i^2}{N_B}e^{qV_{BE}/kT}$ di sisi emitor dan $n(W_B)\approx0$ di sisi kolektor, karena medan di sana menyapu habis semua yang datang. ¦ The active region: base-emitter forward, base-collector reverse. The law of the junction gives $n(0)=\frac{n_i^2}{N_B}e^{qV_{BE}/kT}$ at the emitter side and $n(W_B)\approx0$ at the collector side, where the field sweeps away whatever arrives.
{! $J_C=\frac{qD_nn_i^2}{N_BW_B}e^{qV_{BE}/kT}$ dan $\beta=\frac{I_C}{I_B}=\frac{D_n}{D_p}\frac{N_E}{N_B}\frac{W_E}{W_B}$. ¦ $J_C=\frac{qD_nn_i^2}{N_BW_B}e^{qV_{BE}/kT}$ and $\beta=\frac{I_C}{I_B}=\frac{D_n}{D_p}\frac{N_E}{N_B}\frac{W_E}{W_B}$.
. **Asumsi:** $W_B\ll L_n$ dan $W_E\ll L_p$ (tanpa rekombinasi), doping merata, injeksi rendah. ¦ **Assumption:** $W_B\ll L_n$ and $W_E\ll L_p$ (no recombination), uniform doping, low injection.
. Tanpa rekombinasi profil elektron di basis garis lurus dari $n(0)$ ke nol, jadi arus difusinya $qD_n\frac{n(0)}{W_B}$. Semuanya masuk kolektor. ¦ Without recombination the electron profile in the base is a straight line from $n(0)$ to zero, so the diffusion current is $qD_n\frac{n(0)}{W_B}$. All of it enters the collector.
. Tegangan yang sama juga menyuntikkan hole ke emitor: $J_B=\frac{qD_pn_i^2}{N_EW_E}e^{qV_{BE}/kT}$. Hole itulah yang harus dipasok kaki basis. Bagi keduanya: eksponensial dan $n_i^2$ hilang. $\blacksquare$ ¦ The same voltage also injects holes into the emitter: $J_B=\frac{qD_pn_i^2}{N_EW_E}e^{qV_{BE}/kT}$. Those are the holes the base lead must supply. Divide the two: the exponential and $n_i^2$ cancel. $\blacksquare$
. **Batas berlakunya:** emitor yang didoping di atas $10^{19}$ mengalami penyempitan celah pita dan $\beta$ yang nyata lebih kecil. Di arus sangat kecil rekombinasi di deplesi menurunkan $\beta$, di arus sangat besar injeksi tinggi. ¦ **Where it stops:** an emitter doped above $10^{19}$ suffers band gap narrowing and the real $\beta$ is lower. At very low currents recombination in the depletion region reduces $\beta$, at very high ones high injection does.
}
{= $N_E=10^{19}$, $N_B=5\cdot10^{17}$ cm⁻³, $W_E=W_B=0.1$ µm, $D_n=10$, $D_p=2$ cm²/s, luas 1 µm². Cari $\beta$, $I_S$, dan $V_{BE}$ untuk 10 µA. ¦ $N_E=10^{19}$, $N_B=5\cdot10^{17}$ cm⁻³, $W_E=W_B=0.1$ µm, $D_n=10$, $D_p=2$ cm²/s, area 1 µm². Find $\beta$, $I_S$ and $V_{BE}$ for 10 µA.
. $\beta=\frac{10}2\cdot20\cdot1=100$. $I_S=\frac{1.602\cdot10^{-19}\cdot10\cdot10^{20}}{5\cdot10^{17}\cdot10^{-5}}\cdot10^{-8}=3.2\cdot10^{-19}$ A. $V_{BE}=0.02585\ln\frac{10^{-5}}{3.2\cdot10^{-19}}=0.803$ V. ¦ $\beta=\frac{10}2\cdot20\cdot1=100$. $I_S=\frac{1.602\cdot10^{-19}\cdot10\cdot10^{20}}{5\cdot10^{17}\cdot10^{-5}}\cdot10^{-8}=3.2\cdot10^{-19}$ A. $V_{BE}=0.02585\ln\frac{10^{-5}}{3.2\cdot10^{-19}}=0.803$ V.
. Benarkah rekombinasi di basis bisa diabaikan? Dengan $\tau=1$ µs, bagian yang hilang $\frac{W_B^2}{2D_n\tau}=5\cdot10^{-6}$. Aman. ¦ Was it right to neglect recombination in the base? With $\tau=1$ µs the lost share is $\frac{W_B^2}{2D_n\tau}=5\cdot10^{-6}$. Safe.
}
# Empat daerah kerja ¦ Four regions
| Daerah ¦ Region | BE | BC | Dipakai untuk ¦ Used for |
| Aktif ¦ Active | maju ¦ forward | mundur ¦ reverse | penguat ¦ amplifiers |
| Jenuh ¦ Saturation | maju ¦ forward | maju ¦ forward | saklar menyala ¦ switch on |
| Mati ¦ Cut-off | mundur ¦ reverse | mundur ¦ reverse | saklar mati ¦ switch off |
| Aktif terbalik ¦ Reverse active | mundur ¦ reverse | maju ¦ forward | jarang ¦ rarely |
. Persamaannya linear terhadap $n(0)$ dan $n(W_B)$, jadi keempatnya satu rumus, model **transport**: ¦ The equations are linear in $n(0)$ and $n(W_B)$, so one formula covers all four, the **transport** model:
= I_C=I_S\left(e^{V_{BE}/V_t}-e^{V_{BC}/V_t}\right)-\frac{I_S}{\beta_R}e^{V_{BC}/V_t},\qquad I_B=\frac{I_S}{\beta_F}e^{V_{BE}/V_t}+\frac{I_S}{\beta_R}e^{V_{BC}/V_t}
& dv-keluaran Arus kolektor terhadap $V_{CE}$, dihitung dari model transport ditambah efek Early. Geser arus basisnya. ¦ Collector current against $V_{CE}$ from the transport model with the Early effect. Slide the base current.
{= $\beta_F=100$, $\beta_R=1$. Transistor dipaksa menghantar $I_C=1$ mA dengan $I_B=0.1$ mA. Berapa $V_{CE}$? ¦ $\beta_F=100$, $\beta_R=1$. The transistor is made to carry $I_C=1$ mA with $I_B=0.1$ mA. What is $V_{CE}$?
. Sebut $x=I_Se^{V_{BE}/V_t}$ dan $y=I_Se^{V_{BC}/V_t}$ (mA): $1=x-2y$ dan $0.1=0.01x+y$. Jadi $y=0.0882$, $x=1.176$. ¦ Call $x=I_Se^{V_{BE}/V_t}$ and $y=I_Se^{V_{BC}/V_t}$ (mA): $1=x-2y$ and $0.1=0.01x+y$. So $y=0.0882$, $x=1.176$.
. $V_{CE}=V_t\ln\frac xy=67$ mV. Kedua sambungannya maju, tegangannya hampir saling meniadakan: saklar yang bagus, tapi basisnya penuh muatan dan lambat dimatikan. ¦ $V_{CE}=V_t\ln\frac xy=67$ mV. Both junctions are forward and their voltages nearly cancel: a good switch, but the base is full of charge and slow to turn off.
}
# Efek Early dan kecepatan ¦ The Early effect and speed
{! Kalau kurva $I_C$ terhadap $V_{CE}$ punya kemiringan $\frac{I_C}{V_A}$, maka $V_A=\frac{qN_BW_B}{C_{jC}}$. ¦ If the curves of $I_C$ against $V_{CE}$ have slope $\frac{I_C}{V_A}$, then $V_A=\frac{qN_BW_B}{C_{jC}}$.
. **Asumsi:** daerah aktif, basis merata, dan $C_{jC}$ kapasitansi basis-kolektor per luas. ¦ **Assumption:** active region, uniform base, with $C_{jC}$ the base-collector capacitance per area.
. $I_C\propto\frac1{W_B}$. Menaikkan $V_{CB}$ sebesar $dV$ membuka muatan $C_{jC}dV=qN_B\,(-dW_B)$ di tepi basis. Jadi ¦ $I_C\propto\frac1{W_B}$. Raising $V_{CB}$ by $dV$ uncovers a charge $C_{jC}dV=qN_B\,(-dW_B)$ at the edge of the base. So
= \frac{1}{I_C}\frac{dI_C}{dV}=-\frac1{W_B}\frac{dW_B}{dV}=\frac{C_{jC}}{qN_BW_B}\qquad\blacksquare
. Basis yang tipis dan ringan memberi $\beta$ besar **dan** $V_A$ kecil. Hasil kali $\beta V_A$ hampir tetap untuk teknologi tertentu. ¦ A thin, lightly doped base gives a large $\beta$ **and** a small $V_A$. The product $\beta V_A$ is roughly fixed for a given technology.
. **Batas berlakunya:** kalau deplesinya memakan seluruh basis ($W_B\to0$), emitor dan kolektor tersambung langsung (tembus). ¦ **Where it stops:** once depletion eats the whole base ($W_B\to0$), emitter and collector are connected directly (punch-through).
}
. Muatan segitiganya $Q_F=I_C\tau_F$ dengan $\tau_F=\frac{W_B^2}{2D_n}$, di contoh tadi 5 ps. Batas atas frekuensi transisinya $f_T<\frac1{2\pi\tau_F}=32$ GHz. ¦ The triangle holds $Q_F=I_C\tau_F$ with $\tau_F=\frac{W_B^2}{2D_n}$, 5 ps in the example. It caps the transition frequency at $f_T<\frac1{2\pi\tau_F}=32$ GHz.
# Tantangan ¦ Challenges
{ Basis dibuat dari SiGe dengan celah pita 0.1 eV lebih kecil. Berapa kali $\beta$ naik di 300 K, dan apa yang dilakukan perancang dengan kelebihan itu? ¦ The base is made of SiGe with a band gap 0.1 eV smaller. By what factor does $\beta$ rise at 300 K, and what do designers spend it on?
. $n_i^2$ di basis dan di emitor nggak lagi sama: $\beta\propto\frac{n_{iB}^2}{n_{iE}^2}=e^{0.1/0.02585}=48$. ¦ The base and the emitter no longer share the same $n_i^2$: $\beta\propto\frac{n_{iB}^2}{n_{iE}^2}=e^{0.1/0.02585}=48$.
. $\beta=5000$ nggak berguna. Kelebihannya ditukar dengan basis yang didoping 50 kali lebih berat: hambatan basisnya turun dan $V_A$ naik, $\beta$ kembali 100. Itu HBT, dengan $f_T$ ratusan GHz di radar mobil dan serat optik. ¦ A $\beta$ of 5000 is useless. The surplus is traded for a base doped 50 times more heavily: base resistance falls and $V_A$ rises while $\beta$ returns to 100. That is an HBT, with $f_T$ of hundreds of GHz in car radars and fibre links.
}
{ Tanpa rekombinasi di basis, dari mana arus basis datang? Buktikan bahwa kalau rekombinasi **ada** dengan umur $\tau$, $\frac1\beta=\frac1{\beta_0}+\frac{W_B^2}{2D_n\tau}$. ¦ With no recombination in the base, where does the base current come from? Prove that when there **is** recombination with lifetime $\tau$, $\frac1\beta=\frac1{\beta_0}+\frac{W_B^2}{2D_n\tau}$.
. Dari hole yang disuntikkan ke emitor, $\frac{I_C}{\beta_0}$. Rekombinasi menghabiskan $\frac{Q_F}\tau$ hole per detik lagi, dan $Q_F=I_C\frac{W_B^2}{2D_n}$. Jumlahkan dan bagi dengan $I_C$. $\blacksquare$ ¦ From holes injected into the emitter, $\frac{I_C}{\beta_0}$. Recombination uses up another $\frac{Q_F}\tau$ holes per second, and $Q_F=I_C\frac{W_B^2}{2D_n}$. Add and divide by $I_C$. $\blacksquare$
. Dibaca lain: $\frac{\tau}{\tau_F}$ adalah berapa elektron yang lewat sebelum satu hilang. Transistor pertama (1947) hidup dan mati dari angka ini. ¦ Read another way: $\frac{\tau}{\tau_F}$ is how many electrons get through before one is lost. The first transistors lived or died by this number.
}
{ Tunjukkan $I_C$ berlipat 2 untuk tiap 18 mV, dan jelaskan kenapa BJT nggak pernah diberi bias dengan tegangan tetap di $V_{BE}$. ¦ Show that $I_C$ doubles every 18 mV, and explain why nobody biases a BJT with a fixed voltage at $V_{BE}$.
. $V_t\ln2=17.9$ mV. Beda 18 mV antar chip sudah melipatkan arusnya, dan di $V_{BE}$ tetap, pemanasan 10 K melipatkannya lagi. ¦ $V_t\ln2=17.9$ mV. An 18 mV spread between chips already doubles the current, and at a fixed $V_{BE}$ warming by 10 K doubles it again.
. Arus naik, chip makin panas, arus naik lagi: **lari termal**. Obatnya mengatur arus: resistor di emitor, atau cermin arus. Dengan resistor 0.5 V di emitor, kenaikan 20 mV hanya mengubah arus sekitar 4%. ¦ More current, hotter chip, more current: **thermal runaway**. The cure is to set the current: a resistor in the emitter, or a current mirror. With 0.5 V across an emitter resistor, a 20 mV shift changes the current by only about 4%.
}
? Emitor didoping jauh lebih berat dari basis. Untuk apa? ¦ The emitter is doped far more heavily than the base. Why?
+ Supaya arus hole balik ke emitor kecil: $\beta$ besar ¦ To keep the hole current back into the emitter small: a large $\beta$
- Supaya hambatan kolektornya kecil ¦ To lower the collector resistance
- Supaya tahan tegangan mundur ¦ To stand a reverse voltage
- Supaya basisnya melebar ¦ To widen the base
^ $\beta\propto\frac{N_E}{N_B}$.
? $W_B$ dibuat separuh. Pengaruhnya ke $\beta$ dan $\tau_F$? ¦ $W_B$ is halved. The effect on $\beta$ and $\tau_F$?
+ $\beta$ naik 2 kali, $\tau_F$ jadi seperempat ¦ $\beta$ doubles, $\tau_F$ falls to a quarter
- Keduanya naik 2 kali ¦ Both double
- $\beta$ naik 4 kali, $\tau_F$ jadi separuh ¦ $\beta$ rises fourfold, $\tau_F$ halves
- $\beta$ tetap, $\tau_F$ jadi separuh ¦ $\beta$ is unchanged, $\tau_F$ halves
^ $\beta\propto\frac1{W_B}$, $\tau_F\propto W_B^2$.
? Di daerah aktif, kenapa $I_C$ hampir nggak bergantung $V_{CE}$? ¦ In the active region, why does $I_C$ hardly depend on $V_{CE}$?
+ Arusnya ditentukan difusi di basis; kolektor hanya menampung ¦ Diffusion in the base sets the current; the collector only collects
- Karena hambatan kolektornya besar ¦ Because the collector resistance is large
- Karena basisnya terisolasi ¦ Because the base is insulated
- Karena arusnya nol ¦ Because the current is zero
^ $n(W_B)\approx0$ sudah tercapai begitu sambungan BC nggak maju. ¦ $n(W_B)\approx0$ holds as soon as the BC junction is no longer forward.
? $V_{BE}$ naik 60 mV. $I_C$ naik? ¦ $V_{BE}$ rises by 60 mV. $I_C$ grows by?
+ 10 kali ¦ A factor of 10
- 2 kali ¦ A factor of 2
- 60%
- $\beta$ kali ¦ A factor of $\beta$
^ Satu dekade per $V_t\ln10$. ¦ One decade per $V_t\ln10$.
? Transistor jenuh lambat dimatikan karena? ¦ A saturated transistor is slow to turn off because?
+ Muatan minoritas berlebih di basis harus dikuras dulu ¦ The surplus minority charge in the base must be drained first
- $V_{CE}$-nya terlalu besar ¦ Its $V_{CE}$ is too large
- Hambatan bebannya kecil ¦ The load resistance is small
- $\beta$ naik ¦ $\beta$ rises
^ TTL Schottky menjepit $V_{BC}$ supaya nggak pernah jenuh. ¦ Schottky TTL clamps $V_{BC}$ so it never saturates.
? $V_A=50$ V dan $I_C=0.5$ mA. Hambatan keluarannya? ¦ $V_A=50$ V and $I_C=0.5$ mA. The output resistance?
+ 100 kΩ
- 25 kΩ
- 100 Ω
- 1 MΩ
^ $r_o=\frac{V_A}{I_C}$.
`),
lesson('dv-surya', 'dv-piranti', 'Sel surya dan LED ¦ Solar cells and LEDs', 'Satu dioda yang dibaca dari dua arah: cahaya jadi arus, dan arus jadi cahaya. ¦ One diode read in two directions: light into current, and current into light.', String.raw`
. Cahaya dengan $h\nu>E_g$ membuat pasangan elektron-hole. Medan di sambungan memisahkannya: elektron ke n, hole ke p. Hasilnya arus yang mengalir **mundur** di dalam dioda, walau tegangannya maju. Arus kali tegangan negatif: diodanya **memberi** daya. ¦ Light with $h\nu>E_g$ makes electron-hole pairs. The field of the junction separates them: electrons to n, holes to p. The result is a current flowing **backwards** through the diode while its voltage is forward. Current times voltage is negative: the diode **delivers** power.
# Sel surya ¦ The solar cell
= J=J_L-J_0\left(e^{V/V_t}-1\right),\qquad V_{oc}=V_t\ln\!\left(\frac{J_L}{J_0}+1\right)
. $J_L$ arus dari cahaya, sebanding terangnya. Dua ujung kurva ini nggak memberi daya: hubung singkat ($V=0$) dan terbuka ($J=0$). Yang dicari ada di lututnya. ¦ $J_L$ is the light current, proportional to brightness. The two ends of the curve give no power: short circuit ($V=0$) and open circuit ($J=0$). What we want is at the knee.
{! Di titik daya maksimum, $v_m+\ln(1+v_m)=v_{oc}$, dengan $v=\frac V{V_t}$. ¦ At the maximum power point $v_m+\ln(1+v_m)=v_{oc}$, with $v=\frac V{V_t}$.
. **Asumsi:** dioda ideal, tanpa hambatan seri maupun bocor. ¦ **Assumption:** an ideal diode with no series resistance and no leakage.
. $P=V\left[J_L+J_0-J_0e^{v}\right]$, dan $J_L+J_0=J_0e^{v_{oc}}$. Turunannya nol: ¦ $P=V\left[J_L+J_0-J_0e^{v}\right]$ and $J_L+J_0=J_0e^{v_{oc}}$. Setting its derivative to zero:
= e^{v_{oc}}-e^{v}-v\,e^{v}=0\quad\Rightarrow\quad e^{v_m}(1+v_m)=e^{v_{oc}}
. Ruas kirinya naik terhadap $v$, jadi solusinya tepat satu. $\blacksquare$ ¦ The left side increases with $v$, so there is exactly one solution. $\blacksquare$
. **Batas berlakunya:** sel sungguhan punya hambatan seri dan $n>1$, jadi $V_m$-nya harus dicari terus oleh elektronika (MPPT). ¦ **Where it stops:** real cells have series resistance and $n>1$, so the electronics has to keep hunting for $V_m$ (MPPT).
}
{= $J_L=35$ mA/cm², $J_0=10^{-12}$ A/cm², sinar 100 mW/cm². Cari $V_{oc}$, titik daya maksimum, faktor isi, dan efisiensi. ¦ $J_L=35$ mA/cm², $J_0=10^{-12}$ A/cm², sunlight of 100 mW/cm². Find $V_{oc}$, the maximum power point, the fill factor and the efficiency.
. $V_{oc}=0.02585\ln(3.5\cdot10^{10})=0.628$ V, jadi $v_{oc}=24.28$. Iterasi $v\leftarrow24.28-\ln(1+v)$: 21.05, 21.19, 21.18. $V_m=0.547$ V. ¦ $V_{oc}=0.02585\ln(3.5\cdot10^{10})=0.628$ V, so $v_{oc}=24.28$. Iterate $v\leftarrow24.28-\ln(1+v)$: 21.05, 21.19, 21.18. $V_m=0.547$ V.
. $J_m=J_L-J_0e^{21.18}=33.4$ mA/cm². $P=18.3$ mW/cm²: efisiensi 18.3%, dan faktor isi $FF=\frac{P}{V_{oc}J_{sc}}=0.833$. ¦ $J_m=J_L-J_0e^{21.18}=33.4$ mA/cm². $P=18.3$ mW/cm²: 18.3% efficiency, with a fill factor $FF=\frac{P}{V_{oc}J_{sc}}=0.833$.
}
& dv-sel Arus dan daya sel surya. $J_0$ yang lebih kecil berarti bahan yang lebih bersih: arusnya sama, tegangannya naik 60 mV per dekade. ¦ Current and power of a solar cell. A smaller $J_0$ means cleaner material: the same current, 60 mV more voltage per decade.
. Foton di bawah $E_g$ lewat begitu saja, dan kelebihan energi di atas $E_g$ jadi panas. $E_g$ kecil memberi arus besar dan tegangan kecil, $E_g$ besar sebaliknya. Tengahnya, sekitar 1.1 sampai 1.4 eV, memberi batas 33% untuk satu sambungan (Shockley-Queisser). ¦ Photons below $E_g$ pass straight through, and energy above $E_g$ turns into heat. A small $E_g$ gives much current and little voltage, a large one the reverse. The middle, about 1.1 to 1.4 eV, gives the 33% limit for a single junction (Shockley-Queisser).
# LED ¦ LEDs
. Balik arahnya: suntikkan elektron dan hole, biarkan mereka berekombinasi, dan energinya keluar sebagai foton: ¦ Run it the other way: inject electrons and holes, let them recombine, and the energy leaves as a photon:
= \lambda=\frac{hc}{E_g}=\frac{1240\ \text{nm eV}}{E_g}
. Ini butuh bahan bercelah **langsung** (GaAs, GaN). Di silikon elektron dan hole punya momentum yang berbeda, dan foton hampir nggak membawa momentum, jadi pasangannya harus menunggu getaran kristal. Mereka keburu hilang lewat cacat. ¦ That needs a **direct** gap (GaAs, GaN). In silicon electrons and holes have different momenta, and a photon carries hardly any, so a pair has to wait for a lattice vibration. Defects get to it first.
{! Dari permukaan datar bahan berindeks $n$, hanya bagian $\frac12\left(1-\sqrt{1-\frac1{n^2}}\right)$ cahayanya yang bisa keluar. ¦ Through a flat face of a material of index $n$, only the share $\frac12\left(1-\sqrt{1-\frac1{n^2}}\right)$ of the light can escape.
. **Asumsi:** cahaya dipancarkan merata ke segala arah, sisi lainnya menyerap, dan pantulan Fresnel diabaikan. ¦ **Assumption:** light is emitted evenly in all directions, the other faces absorb, and Fresnel reflection is neglected.
. Yang keluar hanya sudut di bawah sudut kritis, $\sin\theta_c=\frac1n$. Bagian sudut ruang kerucut itu: ¦ Only angles below the critical one escape, $\sin\theta_c=\frac1n$. That cone's share of the solid angle is
= \frac1{4\pi}\int_0^{\theta_c}2\pi\sin\theta\,d\theta=\frac{1-\cos\theta_c}2\qquad\blacksquare
. GaN, $n=2.4$: **4.5%**. Sisanya memantul bolak-balik. LED modern permukaannya dikasarkan dan alasnya cermin, supaya cahaya diberi banyak kesempatan, dan lebih dari 80% lolos. ¦ GaN, $n=2.4$: **4.5%**. The rest bounces around. Modern LEDs have a roughened surface and a mirror below, giving the light many chances, and over 80% gets out.
. **Batas berlakunya:** lensa berbentuk kubah atau permukaan kasar mengubah sudutnya, jadi rumus ini hanya untuk permukaan rata. ¦ **Where it stops:** a dome or a rough surface changes the angles, so this holds for flat faces only.
}
{= Sebuah LED biru 450 nm menghasilkan 0.55 W cahaya dari 350 mA di 3.0 V. Berapa efisiensi total, dan berapa foton per elektron? ¦ A 450 nm blue LED gives 0.55 W of light from 350 mA at 3.0 V. What is its efficiency, and how many photons does it give per electron?
. $\frac{0.55}{1.05}=52\%$. Foton 450 nm berenergi 2.76 eV, jadi $\frac{0.55}{2.76}=0.20$ A foton: $\frac{0.20}{0.35}=57\%$ foton per elektron. ¦ $\frac{0.55}{1.05}=52\%$. A 450 nm photon carries 2.76 eV, so $\frac{0.55}{2.76}=0.20$ A of photons: $\frac{0.20}{0.35}=57\%$ photons per electron.
}
# Tantangan ¦ Challenges
{ Cahaya dipusatkan 100 kali dengan lensa. Berapa $V_{oc}$ naik, dan berapa efisiensi idealnya untuk sel tadi? Kenapa hambatan seri jadi musuh utama? ¦ Light is concentrated 100 times with lenses. How much does $V_{oc}$ rise, and what is the ideal efficiency of the cell above? Why does series resistance become the main enemy?
. $V_t\ln100=119$ mV: $V_{oc}=0.747$ V, $v_{oc}=28.9$, $v_m=25.6$, $V_m=0.662$ V. $J_m=3.5\left(1-\frac1{1+v_m}\right)=3.37$ A/cm². $P=2.23$ W dari 10 W: 22.3%. ¦ $V_t\ln100=119$ mV: $V_{oc}=0.747$ V, $v_{oc}=28.9$, $v_m=25.6$, $V_m=0.662$ V. $J_m=3.5\left(1-\frac1{1+v_m}\right)=3.37$ A/cm². $P=2.23$ W out of 10 W: 22.3%.
. Tegangan yang hilang $JR_s$ juga naik 100 kali. Hambatan 1 Ω cm² yang tadinya memakan 33 mV sekarang butuh 3.4 V: mustahil. Sel konsentrator butuh sekitar 0.01 Ω cm². ¦ The lost voltage $JR_s$ rises a hundredfold too. A 1 Ω cm² resistance that used to cost 33 mV would now take 3.4 V: impossible. Concentrator cells need about 0.01 Ω cm².
}
{ Dua puluh sel seri memberi arus 8 A. Satu sel tertutup daun sehingga arusnya hanya 2 A. Apa yang terjadi saat panelnya dihubung singkat, dan apa obatnya? ¦ Twenty cells in series supply 8 A. A leaf covers one cell so that it can give only 2 A. What happens when the panel is short-circuited, and what is the cure?
. Seri berarti arusnya sama, jadi 19 sel lain mendorong sel itu ke tegangan **mundur** sampai arusnya cocok, dan jumlah tegangannya nol. Sel yang teduh menahan sekitar $19\cdot0.6=11$ V mundur sambil dialiri 2 A atau lebih: di atas 20 W panas di satu titik. Ia bisa terbakar. ¦ In series the current is the same, so the other 19 cells push that one into **reverse** until the currents match, with voltages adding to zero. The shaded cell stands about $19\cdot0.6=11$ V in reverse while carrying 2 A or more: over 20 W of heat in one spot. It can burn.
. Dioda **bypass** sejajar tiap kelompok sel membatasi tegangan mundurnya jadi sekitar tegangan kelompok itu, dan membiarkan 8 A lewat. ¦ A **bypass** diode across each group of cells limits the reverse voltage to about that of the group and lets the 8 A pass.
}
{ Dioda yang kehilangan sebagian foton (hanya $\eta$ rekombinasinya memancar) kehilangan $V_t\ln\frac1\eta$ dari $V_{oc}$ idealnya. Buktikan, dan jelaskan kalimat "sel surya yang baik harus jadi LED yang baik". ¦ A diode whose recombination emits light only a share $\eta$ of the time loses $V_t\ln\frac1\eta$ of its ideal $V_{oc}$. Prove it, and explain the saying "a good solar cell must also be a good LED".
. Rekombinasi yang memancar punya $J_{0,rad}$ yang dipaksa termodinamika: dalam gelap dan setimbang ia sama dengan radiasi yang diserap dari sekitar. Totalnya $J_0=\frac{J_{0,rad}}\eta$, jadi ¦ Radiative recombination has a $J_{0,rad}$ dictated by thermodynamics: in the dark at equilibrium it equals the radiation absorbed from the surroundings. The total is $J_0=\frac{J_{0,rad}}\eta$, so
= V_{oc}=V_t\ln\frac{J_L\eta}{J_{0,rad}}=V_{oc,ideal}-V_t\ln\frac1\eta\qquad\blacksquare
. Tiap dekade efisiensi memancar bernilai 60 mV. Silikon biasa dengan $\eta\sim10^{-6}$ kehilangan 0.36 V. Sel GaAs pemegang rekor memang bersinar terang di sirkuit terbuka. ¦ Each decade of emission efficiency is worth 60 mV. Ordinary silicon with $\eta\sim10^{-6}$ gives up 0.36 V. Record GaAs cells do glow brightly at open circuit.
}
? Sinar turun jadi sepersepuluh. $V_{oc}$ dan $J_{sc}$? ¦ The light falls to a tenth. $V_{oc}$ and $J_{sc}$?
+ $V_{oc}$ turun 60 mV, $J_{sc}$ jadi sepersepuluh ¦ $V_{oc}$ drops 60 mV, $J_{sc}$ falls to a tenth
- Keduanya jadi sepersepuluh ¦ Both fall to a tenth
- $V_{oc}$ tetap, $J_{sc}$ turun 60 mA ¦ $V_{oc}$ is unchanged, $J_{sc}$ drops 60 mA
- $V_{oc}$ jadi separuh, $J_{sc}$ tetap ¦ $V_{oc}$ halves, $J_{sc}$ is unchanged
^ Logaritma untuk tegangan, sebanding untuk arus. ¦ A logarithm for the voltage, proportional for the current.
? Sel makin panas. Efisiensinya? ¦ The cell heats up. Its efficiency?
+ Turun, karena $J_0$ naik dan $V_{oc}$ turun ¦ Falls, because $J_0$ rises and $V_{oc}$ drops
- Naik, karena pembawanya lebih banyak ¦ Rises, because there are more carriers
- Tetap ¦ Is unchanged
- Naik, karena $V_t$ naik ¦ Rises, because $V_t$ rises
^ Sekitar $-2$ mV per kelvin per sel, seperti dioda mana pun. ¦ About $-2$ mV per kelvin per cell, like any diode.
? $V_{oc}=0.6$ V, $J_{sc}=40$ mA/cm², $FF=0.8$, sinar 100 mW/cm². Efisiensinya? ¦ $V_{oc}=0.6$ V, $J_{sc}=40$ mA/cm², $FF=0.8$, light 100 mW/cm². The efficiency?
+ 19.2%
- 24%
- 80%
- 15%
^ $0.6\cdot40\cdot0.8=19.2$ mW.
? LED merah ($\lambda=620$ nm). Celah pitanya? ¦ A red LED ($\lambda=620$ nm). Its band gap?
+ 2.0 eV
- 0.62 eV
- 1.12 eV
- 3.1 eV
^ $\frac{1240}{620}$.
? Kenapa LED silikon nggak dijual? ¦ Why are there no silicon LEDs on sale?
+ Celahnya nggak langsung, jadi rekombinasinya jarang memancar ¦ Its gap is indirect, so recombination rarely emits light
- Silikon nggak bisa didoping p ¦ Silicon cannot be doped p-type
- Harganya mahal ¦ It is too expensive
- Cahayanya selalu hijau ¦ Its light is always green
^ Momentum elektron dan holenya nggak cocok. ¦ The momenta of its electrons and holes do not match.
? Di mana titik kerja sel yang memberi daya? ¦ Where does a cell that delivers power operate?
+ $V>0$, arus mengalir keluar dari sisi p ¦ $V>0$, with current flowing out of the p side
- $V<0$, arus mundur ¦ $V<0$, reverse current
- $V>0$, arus maju biasa ¦ $V>0$, ordinary forward current
- $V=0$
^ Dioda biasa menyerap daya di $V>0$; sel surya memberi. ¦ An ordinary diode absorbs power at $V>0$; a solar cell gives it.
`),
lesson('dv-moscap', 'dv-piranti', 'Kapasitor MOS ¦ The MOS capacitor', 'Bagaimana tegangan di atas isolator mengubah permukaan tipe p jadi tipe n, dan pada tegangan berapa. ¦ How a voltage across an insulator turns a p-type surface into n-type, and at what voltage.', String.raw`
. Gerbang, isolator, silikon. Isolatornya nggak mengalirkan arus, jadi silikonnya **selalu setimbang** dan aturan 60 mV berlaku penuh. Yang diubah hanya potensial permukaannya. ¦ Gate, insulator, silicon. The insulator carries no current, so the silicon is **always in equilibrium** and the 60 mV rule holds in full. All we change is the potential of its surface.
. Kita pakai silikon tipe p dengan $\phi_F=\frac{kT}q\ln\frac{N_a}{n_i}$, yaitu seberapa jauh potensial badannya **di bawah** silikon murni. ¦ We use p-type silicon with $\phi_F=\frac{kT}q\ln\frac{N_a}{n_i}$, how far the potential of the body lies **below** pure silicon.
# Tiga keadaan ¦ Three states
| Tegangan gerbang ¦ Gate voltage | Permukaan ¦ Surface | Nama ¦ Name |
| $V_G<V_{FB}$ | hole menumpuk ¦ holes pile up | akumulasi ¦ accumulation |
| $V_{FB}<V_G<V_T$ | kosong, hanya ion $-qN_a$ ¦ empty, only ions $-qN_a$ | deplesi ¦ depletion |
| $V_G>V_T$ | elektron lebih rapat dari $N_a$ ¦ electrons denser than $N_a$ | inversi ¦ inversion |
. $V_{FB}$ adalah tegangan yang meniadakan beda bawaan gerbang dan badan. Untuk gerbang silikon $n^+$ (0.55 V di atas silikon murni): $V_{FB}=-(0.55+\phi_F)$. ¦ $V_{FB}$ cancels the built-in difference between gate and body. For an $n^+$ silicon gate (0.55 V above pure silicon): $V_{FB}=-(0.55+\phi_F)$.
# Tegangan ambang ¦ The threshold voltage
{! $V_T=V_{FB}+2\phi_F+\frac{\sqrt{2q\epsilon_sN_a\cdot2\phi_F}}{C_{ox}}$. ¦ $V_T=V_{FB}+2\phi_F+\frac{\sqrt{2q\epsilon_sN_a\cdot2\phi_F}}{C_{ox}}$.
. **Asumsi:** aproksimasi deplesi, badan merata. Ambang didefinisikan saat elektron di permukaan serapat hole di badan. ¦ **Assumption:** the depletion approximation and a uniform body. Threshold is defined as the point where electrons at the surface are as dense as holes in the body.
. Menurut aturan 60 mV, permukaan seperti itu ada di $+\phi_F$, sedangkan badannya di $-\phi_F$: potensial permukaannya naik $\psi_s=2\phi_F$. ¦ By the 60 mV rule such a surface sits at $+\phi_F$ while the body is at $-\phi_F$: the surface potential has risen by $\psi_s=2\phi_F$.
. Dari sambungan satu sisi, deplesi yang menahan $2\phi_F$ punya lebar $W_m=\sqrt{\frac{4\epsilon_s\phi_F}{qN_a}}$ dan muatan $Q_B=qN_aW_m$. Muatan itu diimbangi di gerbang, jadi tegangan di isolatornya $\frac{Q_B}{C_{ox}}$. Jumlahkan ketiganya. $\blacksquare$ ¦ As in a one-sided junction, a depletion region that holds $2\phi_F$ has width $W_m=\sqrt{\frac{4\epsilon_s\phi_F}{qN_a}}$ and charge $Q_B=qN_aW_m$. The gate balances it, so the insulator drops $\frac{Q_B}{C_{ox}}$. Add the three. $\blacksquare$
. **Batas berlakunya:** muatan terperangkap di isolator menggeser $V_{FB}$, dan di kanal pendek source dan drain ikut memegang sebagian deplesi, jadi $V_T$ turun. ¦ **Where it stops:** charge trapped in the insulator shifts $V_{FB}$, and in short channels source and drain hold part of the depletion region, so $V_T$ drops.
}
{= $N_a=10^{17}$ cm⁻³, oksida 10 nm, gerbang $n^+$. Cari $V_T$. ¦ $N_a=10^{17}$ cm⁻³, 10 nm of oxide, an $n^+$ gate. Find $V_T$.
. $C_{ox}=\frac{3.453\cdot10^{-13}}{10^{-6}}=345$ nF/cm². $\phi_F=0.417$ V, $V_{FB}=-0.967$ V. ¦ $C_{ox}=\frac{3.453\cdot10^{-13}}{10^{-6}}=345$ nF/cm². $\phi_F=0.417$ V, $V_{FB}=-0.967$ V.
. $W_m=0.104$ µm, $Q_B=166$ nC/cm², tegangan isolatornya $0.482$ V. ¦ $W_m=0.104$ µm, $Q_B=166$ nC/cm², so the insulator drops $0.482$ V.
= V_T=-0.967+0.833+0.482=0.348\ \text{V}
}
{! Di atas ambang, muatan elektronnya $Q_n=-C_{ox}(V_G-V_T)$. ¦ Above threshold the electron charge is $Q_n=-C_{ox}(V_G-V_T)$.
. **Asumsi:** potensial permukaan berhenti di $2\phi_F$ setelah inversi. ¦ **Assumption:** the surface potential stops at $2\phi_F$ once inverted.
. Kenapa berhenti? Elektron di permukaan sebanding $e^{\psi_s/V_t}$: menambah 60 mV sudah melipatkannya 10 kali. Jadi $\psi_s$ hanya perlu bergeser sedikit untuk menyediakan elektron berapa pun. Deplesinya ikut berhenti di $W_m$. ¦ Why does it stop? Surface electrons go as $e^{\psi_s/V_t}$: another 60 mV already multiplies them by 10. So $\psi_s$ hardly needs to move to supply any number of electrons. Depletion stops at $W_m$ too.
. Semua tegangan tambahan jatuh di isolator, dan muatan tambahannya $C_{ox}(V_G-V_T)$ harus berupa elektron. $\blacksquare$ ¦ All extra voltage falls across the insulator, and its extra charge $C_{ox}(V_G-V_T)$ has to be electrons. $\blacksquare$
. Inversinya lapisan setipis beberapa nanometer. Di $V_G-V_T=1$ V ada $2.2\cdot10^{12}$ elektron per cm², **tanpa doping n sama sekali**. ¦ The inversion layer is a few nanometres thin. At $V_G-V_T=1$ V it holds $2.2\cdot10^{12}$ electrons per cm², **without any n-type doping**.
. **Batas berlakunya:** di sekitar $V_T$ peralihannya mulus selebar beberapa $V_t$, bukan tajam. ¦ **Where it stops:** around $V_T$ the transition is smooth over several $V_t$, not sharp.
}
# Mengukurnya: kurva C-V ¦ Measuring it: the C-V curve
. Isolator dan silikon adalah dua kapasitor seri: $\frac1C=\frac1{C_{ox}}+\frac{W}{\epsilon_s}$ di deplesi. Di akumulasi dan inversi muatannya menempel di isolator dan $C=C_{ox}$. Lembah di tengahnya memberi tahu doping dan $V_T$. ¦ Insulator and silicon are two capacitors in series: $\frac1C=\frac1{C_{ox}}+\frac{W}{\epsilon_s}$ in depletion. In accumulation and inversion the charge sits right at the insulator and $C=C_{ox}$. The valley in between reveals the doping and $V_T$.
& dv-cv Kapasitansi MOS dari solusi Poisson-Boltzmann yang lengkap. Di frekuensi tinggi elektron inversinya nggak sempat terbentuk dan kurvanya tetap rendah. Geser tebal oksidanya. ¦ MOS capacitance from the full Poisson-Boltzmann solution. At high frequency the inversion electrons cannot form in time and the curve stays low. Slide the oxide thickness.
{= Berapa kapasitansi minimum contoh tadi di frekuensi tinggi? ¦ What is the minimum capacitance of the example at high frequency?
. $\frac{\epsilon_s}{W_m}=99.8$ nF/cm² seri dengan 345: $77.4$ nF/cm², atau 22% dari $C_{ox}$. ¦ $\frac{\epsilon_s}{W_m}=99.8$ nF/cm² in series with 345: $77.4$ nF/cm², or 22% of $C_{ox}$.
}
# Tantangan ¦ Challenges
{ Badannya diberi tegangan $V_{SB}$ di bawah source. Turunkan perubahan $V_T$ dan hitung untuk contoh tadi di $V_{SB}=2$ V. ¦ The body is held $V_{SB}$ below the source. Derive the change of $V_T$ and evaluate it for the example at $V_{SB}=2$ V.
. Elektron di permukaan sekarang mengikuti source, jadi inversi butuh $\psi_s=2\phi_F+V_{SB}$ dan deplesinya lebih lebar: ¦ The surface electrons now follow the source, so inversion needs $\psi_s=2\phi_F+V_{SB}$ and a wider depletion region:
= \Delta V_T=\gamma\left(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F}\right),\qquad\gamma=\frac{\sqrt{2q\epsilon_sN_a}}{C_{ox}}
. $\gamma=0.528\ \sqrt{\text V}$: $\Delta V_T=0.528(1.683-0.913)=0.41$ V. Di gerbang NAND, transistor yang di atas merasakan ini dan lebih lemah. ¦ $\gamma=0.528\ \sqrt{\text V}$: $\Delta V_T=0.528(1.683-0.913)=0.41$ V. In a NAND gate the upper transistor feels this and is weaker for it.
}
{ Oksida setipis 1.2 nm bocor karena penerowongan. Ganti dengan HfO₂ ($\epsilon_r=22$, SiO₂: 3.9) yang kapasitansinya sama. Berapa tebalnya, dan kenapa bocornya turun drastis? ¦ An oxide 1.2 nm thin leaks by tunnelling. Replace it with HfO₂ ($\epsilon_r=22$, SiO₂: 3.9) of the same capacitance. How thick is it, and why does the leakage collapse?
. $C=\frac\epsilon t$: $t=1.2\cdot\frac{22}{3.9}=6.8$ nm. Transistor hanya melihat kapasitansinya, sedangkan [penerowongan](#/quantum/lessons/ku-terobos) turun eksponensial dengan **tebal**. ¦ $C=\frac\epsilon t$: $t=1.2\cdot\frac{22}{3.9}=6.8$ nm. The transistor only sees the capacitance, while [tunnelling](#/quantum/lessons/ku-terobos) falls exponentially with **thickness**.
. Dindingnya lebih rendah di HfO₂ (sekitar 1.5 eV, bukan 3.1 eV), jadi untungnya sebagian hilang, tapi bocornya tetap turun ribuan kali. Semua chip sejak sekitar 2007 memakainya. ¦ The barrier is lower in HfO₂ (about 1.5 eV instead of 3.1 eV), which gives some of the gain back, yet leakage still falls thousands of times. Leading chips have used it since about 2007.
}
{ Buktikan kapasitansi silikon di deplesi adalah $C_{dep}=\frac{\epsilon_s}W$ walaupun muatannya tersebar, dan cari $C$ seri itu langsung sebagai fungsi $V_G$. ¦ Prove that the silicon's capacitance in depletion is $C_{dep}=\frac{\epsilon_s}W$ although its charge is spread out, and find the series $C$ directly as a function of $V_G$.
. $Q=\sqrt{2q\epsilon_sN_a\psi_s}$, jadi $\frac{dQ}{d\psi_s}=\frac{q\epsilon_sN_a}{Q}=\frac{\epsilon_s}W$, karena $Q=qN_aW$. $\blacksquare$ ¦ $Q=\sqrt{2q\epsilon_sN_a\psi_s}$, so $\frac{dQ}{d\psi_s}=\frac{q\epsilon_sN_a}{Q}=\frac{\epsilon_s}W$, because $Q=qN_aW$. $\blacksquare$
. $V_G-V_{FB}=\psi_s+\frac{Q}{C_{ox}}$ dengan $\psi_s=\frac{Q^2}{\gamma^2C_{ox}^2}$: kuadrat dalam $Q$. Turunkan akarnya: ¦ $V_G-V_{FB}=\psi_s+\frac{Q}{C_{ox}}$ with $\psi_s=\frac{Q^2}{\gamma^2C_{ox}^2}$: a quadratic in $Q$. Differentiate its root:
= C=\frac{dQ}{dV_G}=\frac{C_{ox}}{\sqrt{1+\frac{4(V_G-V_{FB})}{\gamma^2}}}
. Untuk contoh tadi tepat di ambang: $\frac{345}{\sqrt{1+4\cdot1.315/0.2784}}=77.4$ nF/cm², sama dengan hitungan seri. ¦ For the example right at threshold: $\frac{345}{\sqrt{1+4\cdot1.315/0.2784}}=77.4$ nF/cm², the same as the series calculation.
}
? Doping badan naik 10 kali. $\phi_F$? ¦ The body doping rises tenfold. $\phi_F$?
+ Naik 60 mV ¦ Rises by 60 mV
- Naik 10 kali ¦ Rises tenfold
- Naik 120 mV ¦ Rises by 120 mV
- Tetap ¦ Is unchanged
^ Satu dekade. $2\phi_F$ naik 120 mV. ¦ One decade. $2\phi_F$ rises by 120 mV.
? Di atas ambang, deplesinya? ¦ Above threshold the depletion region?
+ Hampir berhenti melebar ¦ Almost stops widening
- Terus melebar sebanding $\sqrt{V_G}$ ¦ Keeps widening as $\sqrt{V_G}$
- Hilang ¦ Disappears
- Menyempit cepat ¦ Shrinks quickly
^ Elektron permukaan melindungi badan. ¦ The surface electrons shield the body.
? Oksida dibuat separuh tebalnya. $C_{ox}$ dan $\gamma$? ¦ The oxide is made half as thick. $C_{ox}$ and $\gamma$?
+ $C_{ox}$ dua kali, $\gamma$ separuh ¦ $C_{ox}$ doubles, $\gamma$ halves
- Keduanya dua kali ¦ Both double
- Keduanya separuh ¦ Both halve
- $C_{ox}$ dua kali, $\gamma$ tetap ¦ $C_{ox}$ doubles, $\gamma$ is unchanged
^ $\gamma\propto\frac1{C_{ox}}$.
? Dari mana elektron inversi datang di **transistor**, sehingga nggak perlu menunggu? ¦ Where do the inversion electrons come from in a **transistor**, so that nobody has to wait?
+ Dari source dan drain yang tipe n di sebelahnya ¦ From the n-type source and drain next to it
- Dari gerbangnya ¦ From the gate
- Dari oksidanya ¦ From the oxide
- Dari cahaya ruangan ¦ From the room light
^ Itu sebabnya kapasitansi gerbang transistor tetap $C_{ox}$ di frekuensi GHz. ¦ That is why a transistor's gate capacitance stays $C_{ox}$ at GHz.
? $C_{ox}=1$ µF/cm² dan $V_G-V_T=0.8$ V. Elektron per cm²? ¦ $C_{ox}=1$ µF/cm² and $V_G-V_T=0.8$ V. Electrons per cm²?
+ $5\cdot10^{12}$
- $8\cdot10^{7}$
- $5\cdot10^{18}$
- $1.3\cdot10^{6}$
^ $\frac{8\cdot10^{-7}}{1.602\cdot10^{-19}}$.
? Muatan **positif** terperangkap di oksida. $V_T$ NMOS? ¦ **Positive** charge is trapped in the oxide. The $V_T$ of an NMOS?
+ Turun ¦ Falls
- Naik ¦ Rises
- Tetap ¦ Is unchanged
- Jadi nol ¦ Becomes zero
^ Muatan itu ikut menarik elektron, sebagian kerja gerbang sudah dilakukan. ¦ That charge attracts electrons too, doing part of the gate's work.
`),
lesson('dv-mosfet', 'dv-piranti', 'MOSFET ¦ The MOSFET', 'Dari lapisan inversi ke arus: aproksimasi kanal bertahap, pinch-off, dan apa yang rusak di kanal pendek. ¦ From inversion layer to current: the gradual channel approximation, pinch-off, and what breaks in a short channel.', String.raw`
. Pasang dua daerah $n^+$ di kedua ujung kapasitor MOS. Di bawah ambang, ada dua dioda berlawanan arah di antara keduanya dan arusnya hampir nol. Di atas ambang, lapisan inversi menyambungnya. ¦ Put an $n^+$ region at each end of a MOS capacitor. Below threshold there are two back-to-back diodes between them and almost no current. Above it, the inversion layer connects them.
@ dv-nmos Penampang NMOS. Gerbang mengatur jumlah elektron, drain menariknya. Di saturasi kanalnya berakhir sebelum drain. ¦ Cross-section of an NMOS. The gate sets how many electrons there are, the drain pulls them. In saturation the channel ends before the drain.
# Kanal bertahap ¦ The gradual channel
{! Untuk $V_{DS}\le V_{GS}-V_T$: $I_D=\mu C_{ox}\frac WL\left[(V_{GS}-V_T)V_{DS}-\frac12V_{DS}^2\right]$. ¦ For $V_{DS}\le V_{GS}-V_T$: $I_D=\mu C_{ox}\frac WL\left[(V_{GS}-V_T)V_{DS}-\frac12V_{DS}^2\right]$.
. **Asumsi:** medan sepanjang kanal jauh lebih kecil dari medan tegak lurusnya (kanal bertahap), $\mu$ tetap, arusnya drift saja, dan $V_T$ sama di sepanjang kanal. ¦ **Assumption:** the field along the channel is far smaller than the field across it (gradual channel), $\mu$ is constant, the current is drift only, and $V_T$ is the same all along the channel.
. Di posisi $y$ potensial kanalnya $V(y)$, dari 0 di source ke $V_{DS}$ di drain. Gerbang melihat selisihnya, jadi muatan per luasnya $C_{ox}(V_{GS}-V_T-V)$. Arus = lebar × muatan × kecepatan: ¦ At position $y$ the channel is at potential $V(y)$, from 0 at the source to $V_{DS}$ at the drain. The gate sees the difference, so the charge per area is $C_{ox}(V_{GS}-V_T-V)$. Current = width × charge × velocity:
= I_D=W\,C_{ox}(V_{GS}-V_T-V)\,\mu\frac{dV}{dy}
. Arusnya sama di semua $y$, jadi $\int_0^LI_D\,dy=I_DL$, dan ruas kanan jadi integral terhadap $V$ dari 0 ke $V_{DS}$. $\blacksquare$ ¦ The current is the same at every $y$, so $\int_0^LI_D\,dy=I_DL$ and the right-hand side becomes an integral over $V$ from 0 to $V_{DS}$. $\blacksquare$
. **Batas berlakunya:** di $V_{DS}=V_{GS}-V_T$ muatan di ujung drain nol, kecepatannya harus tak hingga, dan asumsi bertahap runtuh. ¦ **Where it stops:** at $V_{DS}=V_{GS}-V_T$ the charge at the drain end is zero, the velocity would have to be infinite, and the gradual assumption collapses.
}
. Lewat titik itu (**pinch-off**), kanalnya berakhir sedikit sebelum drain. Elektron yang sampai di ujungnya dilempar medan kuat ke drain. Kanal yang tersisa selalu punya $V_{GS}-V_T$ di antara ujungnya, berapa pun $V_{DS}$: ¦ Past that point (**pinch-off**) the channel ends slightly before the drain. Electrons that reach its end are thrown across by a strong field. The channel that remains always has $V_{GS}-V_T$ between its ends, whatever $V_{DS}$:
= I_{D,sat}=\tfrac12\mu C_{ox}\frac WL(V_{GS}-V_T)^2(1+\lambda V_{DS})
. Suku $\lambda$ datang dari kanal yang memendek sebesar $\Delta L$: $\frac1{L-\Delta L}\approx\frac1L\left(1+\frac{\Delta L}L\right)$. Jadi $\lambda\propto\frac1L$: transistor panjang adalah sumber arus yang lebih baik. ¦ The term in $\lambda$ comes from the channel shortening by $\Delta L$: $\frac1{L-\Delta L}\approx\frac1L\left(1+\frac{\Delta L}L\right)$. So $\lambda\propto\frac1L$: long transistors make better current sources.
{= $\mu=500$ cm²/Vs, $C_{ox}=345$ nF/cm², $\frac WL=10$, $V_T=0.35$ V, $V_{GS}=1.35$ V, $\lambda=0$. Arus di $V_{DS}=0.5$ V dan 2 V? Hambatan di $V_{DS}$ kecil? ¦ $\mu=500$ cm²/Vs, $C_{ox}=345$ nF/cm², $\frac WL=10$, $V_T=0.35$ V, $V_{GS}=1.35$ V, $\lambda=0$. The current at $V_{DS}=0.5$ V and at 2 V? The resistance at small $V_{DS}$?
. $\mu C_{ox}=173$ µA/V². Di 0.5 V (triode): $1.73\,(0.5-0.125)=0.647$ mA. Di 2 V (saturasi): $\frac12\cdot1.73=0.863$ mA. $R_{on}=\frac1{1.73\ \text{mS}}=579$ Ω. ¦ $\mu C_{ox}=173$ µA/V². At 0.5 V (triode): $1.73\,(0.5-0.125)=0.647$ mA. At 2 V (saturation): $\frac12\cdot1.73=0.863$ mA. $R_{on}=\frac1{1.73\ \text{mS}}=579$ Ω.
}
& dv-kanal Kurva keluaran transistor contoh. Garis putus-putusnya hukum kuadrat, garis penuhnya dengan kecepatan jenuh. Geser panjang kanalnya. ¦ Output curves of the example transistor. Dashed: the square law. Solid: with velocity saturation. Slide the channel length.
# Bentuk kanalnya ¦ The shape of the channel
{! Di ambang saturasi, potensial kanalnya $V(y)=V_{ov}\left(1-\sqrt{1-\frac yL}\right)$, $V_{ov}=V_{GS}-V_T$. ¦ At the edge of saturation the channel potential is $V(y)=V_{ov}\left(1-\sqrt{1-\frac yL}\right)$, $V_{ov}=V_{GS}-V_T$.
. **Asumsi:** sama seperti bukti sebelumnya, dengan $V_{DS}=V_{ov}$. ¦ **Assumption:** the same as in the previous proof, with $V_{DS}=V_{ov}$.
. Integralkan hanya sampai $y$: $I_Dy=\mu C_{ox}W\left(V_{ov}V-\frac{V^2}2\right)$. Bagi dengan nilai di $y=L$, yaitu $\frac12\mu C_{ox}WV_{ov}^2$: ¦ Integrate only as far as $y$: $I_Dy=\mu C_{ox}W\left(V_{ov}V-\frac{V^2}2\right)$. Divide by the value at $y=L$, which is $\frac12\mu C_{ox}WV_{ov}^2$:
= \frac yL=1-\left(1-\frac V{V_{ov}}\right)^2\qquad\blacksquare
. Muatannya $\propto\sqrt{1-\frac yL}$, jadi totalnya $\frac23C_{ox}WLV_{ov}$. Turunkan terhadap $V_{GS}$: kapasitansi gerbang di saturasi $C_{gs}=\frac23WLC_{ox}$. ¦ The charge goes as $\sqrt{1-\frac yL}$, so it totals $\frac23C_{ox}WLV_{ov}$. Differentiate with respect to $V_{GS}$: the gate capacitance in saturation is $C_{gs}=\frac23WLC_{ox}$.
. **Batas berlakunya:** medannya tak hingga di $y=L$, jadi beberapa nanometer terakhir harus dihitung dua dimensi. ¦ **Where it stops:** the field is infinite at $y=L$, so the last few nanometres need a two-dimensional calculation.
}
{= Berapa lama elektron menyeberangi kanal 1 µm di contoh tadi, saat jenuh? Bandingkan dengan 0.1 µm. ¦ How long does an electron take to cross a 1 µm channel in the example, in saturation? Compare with 0.1 µm.
. Waktu transit = muatan dibagi arus: $\frac{\frac23C_{ox}WLV_{ov}}{\frac12\mu C_{ox}\frac WLV_{ov}^2}=\frac43\frac{L^2}{\mu V_{ov}}=\frac43\cdot\frac{10^{-8}}{500}=27$ ps. ¦ Transit time = charge over current: $\frac{\frac23C_{ox}WLV_{ov}}{\frac12\mu C_{ox}\frac WLV_{ov}^2}=\frac43\frac{L^2}{\mu V_{ov}}=\frac43\cdot\frac{10^{-8}}{500}=27$ ps.
. Kanal sepersepuluhnya memberi 0.27 ps. Itu butuh kecepatan rata-rata $\frac{10^{-5}}{2.7\cdot10^{-13}}=3.7\cdot10^7$ cm/s, padahal elektron jenuh di $10^7$. Hukum kuadratnya sudah gagal. ¦ A tenth of the length would give 0.27 ps. That needs an average velocity of $\frac{10^{-5}}{2.7\cdot10^{-13}}=3.7\cdot10^7$ cm/s, but electrons saturate at $10^7$. The square law has already failed.
}
# Tantangan ¦ Challenges
{ Pakai $v=\frac{\mu E}{1+E/E_c}$ dengan $\mu E_c=v_{sat}$. Turunkan $V_{DS,sat}$ dan arusnya, lalu hitung untuk $L=0.1$ µm, $v_{sat}=10^7$ cm/s, $V_{ov}=1$ V. ¦ Use $v=\frac{\mu E}{1+E/E_c}$ with $\mu E_c=v_{sat}$. Derive $V_{DS,sat}$ and the current, then evaluate for $L=0.1$ µm, $v_{sat}=10^7$ cm/s, $V_{ov}=1$ V.
. Persamaan kanalnya jadi $I_D\left(1+\frac1{E_c}\frac{dV}{dy}\right)=W\mu C_{ox}(V_{ov}-V)\frac{dV}{dy}$. Integralkan: ¦ The channel equation becomes $I_D\left(1+\frac1{E_c}\frac{dV}{dy}\right)=W\mu C_{ox}(V_{ov}-V)\frac{dV}{dy}$. Integrate:
= I_D=\frac{\mu C_{ox}\frac WL\left(V_{ov}V_{DS}-\frac12V_{DS}^2\right)}{1+\frac{V_{DS}}{E_cL}},\qquad V_{DS,sat}=E_cL\left(\sqrt{1+\frac{2V_{ov}}{E_cL}}-1\right)
. $V_{DS,sat}$ dari $\frac{dI_D}{dV_{DS}}=0$, dan di sana $I_D=\frac12\mu C_{ox}\frac WLV_{DS,sat}^2$. $E_cL=0.2$ V: $V_{DS,sat}=0.463$ V dan arusnya hanya **21%** dari hukum kuadrat. ¦ $V_{DS,sat}$ follows from $\frac{dI_D}{dV_{DS}}=0$, and there $I_D=\frac12\mu C_{ox}\frac WLV_{DS,sat}^2$. $E_cL=0.2$ V: $V_{DS,sat}=0.463$ V, and the current is only **21%** of the square law.
. Untuk $L\to0$: $I_D\to WC_{ox}v_{sat}V_{ov}$: linear, dan nggak lagi bergantung $L$. ¦ As $L\to0$: $I_D\to WC_{ox}v_{sat}V_{ov}$: linear, and no longer dependent on $L$.
}
{ (Aturan Dennard) Semua ukuran, tegangan, dan $\frac1{\text{doping}}$ dibagi $s$. Tunjukkan medannya tetap, dan cari pengaruhnya ke tunda, daya per gerbang, dan daya per luas. ¦ (Dennard scaling) Divide every dimension, voltage and $\frac1{\text{doping}}$ by $s$. Show that the fields stay the same, and find the effect on delay, power per gate and power per area.
. $E\sim\frac Vt$ tetap, dan $W_m\propto\sqrt{\frac V{N}}\to\frac{W_m}s$ juga konsisten. $C\propto\frac{WL}t\to\frac Cs$, $I\propto\frac{W}{Lt}V^2\to\frac Is$. ¦ $E\sim\frac Vt$ is unchanged, and $W_m\propto\sqrt{\frac V{N}}\to\frac{W_m}s$ is consistent too. $C\propto\frac{WL}t\to\frac Cs$, $I\propto\frac{W}{Lt}V^2\to\frac Is$.
. Tunda $\frac{CV}I\to\frac1s$, daya per gerbang $VI\to\frac1{s^2}$, luas $\frac1{s^2}$: **daya per luas tetap**. Selama 30 tahun chip makin cepat secara gratis. Berhenti sekitar 2005, karena $V_T$ nggak bisa ikut turun. Alasannya ada di materi berikutnya. ¦ Delay $\frac{CV}I\to\frac1s$, power per gate $VI\to\frac1{s^2}$, area $\frac1{s^2}$: **power per area is unchanged**. For 30 years chips got faster for free. It ended around 2005 because $V_T$ could not come down as well. The next lesson says why.
}
{ Gerbang disambung ke drain. Buktikan transistor yang menyala selalu jenuh, dan cari hambatan sinyal kecilnya. Apa bedanya dengan dioda? ¦ The gate is tied to the drain. Prove that the transistor, when on, is always saturated, and find its small-signal resistance. How does it differ from a diode?
. $V_{DS}=V_{GS}>V_{GS}-V_T$ karena $V_T>0$. $\blacksquare$ $\frac{dI}{dV}=\mu C_{ox}\frac WL(V-V_T)=g_m$, jadi $r=\frac1{g_m}$. ¦ $V_{DS}=V_{GS}>V_{GS}-V_T$ because $V_T>0$. $\blacksquare$ $\frac{dI}{dV}=\mu C_{ox}\frac WL(V-V_T)=g_m$, so $r=\frac1{g_m}$.
. Arusnya kuadratik, bukan eksponensial: di 100 µA dengan $V_{ov}=0.2$ V hambatannya $\frac{0.2}{2\cdot10^{-4}}=1$ kΩ, sedangkan dioda 259 Ω. Ini masukan setiap cermin arus MOS. ¦ Its current is quadratic rather than exponential: at 100 µA with $V_{ov}=0.2$ V the resistance is $\frac{0.2}{2\cdot10^{-4}}=1$ kΩ, against 259 Ω for a diode. It is the input of every MOS current mirror.
}
? $V_{GS}=1.2$, $V_T=0.4$, $V_{DS}=0.5$ V. Daerahnya? ¦ $V_{GS}=1.2$, $V_T=0.4$, $V_{DS}=0.5$ V. The region?
+ Triode
- Saturasi ¦ Saturation
- Mati ¦ Off
- Tepat di batas ¦ Exactly at the edge
^ $0.5<1.2-0.4$.
? $V_{ov}$ naik 2 kali di saturasi (hukum kuadrat). Arusnya? ¦ $V_{ov}$ doubles in saturation (square law). The current?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- $\sqrt2$ kali ¦ $\sqrt2$ times
- 8 kali ¦ 8 times
^ Dua kali muatan, dua kali medan. ¦ Twice the charge, twice the field.
? Dan kalau kecepatannya jenuh penuh? ¦ And with fully saturated velocity?
+ 2 kali ¦ 2 times
- 4 kali ¦ 4 times
- Tetap ¦ Unchanged
- 16 kali ¦ 16 times
^ $I=WC_{ox}v_{sat}V_{ov}$.
? Setelah pinch-off, kenapa arusnya nggak berhenti? ¦ Why does the current not stop after pinch-off?
+ Elektron di ujung kanal disapu medan kuat ke drain ¦ A strong field sweeps electrons from the channel's end into the drain
- Karena menerowong lewat oksida ¦ Because they tunnel through the oxide
- Karena hole mengambil alih ¦ Because holes take over
- Memang berhenti ¦ It does stop
^ Seperti air terjun: debitnya ditentukan sungai di atasnya, bukan tinggi jatuhnya. ¦ Like a waterfall: the river above sets the flow, not the height of the drop.
? PMOS berukuran sama memberi arus sekitar sepertiga NMOS. Kenapa? ¦ A PMOS of the same size gives about a third of an NMOS's current. Why?
+ Mobilitas hole lebih kecil ¦ Holes have a lower mobility
- Oksidanya lebih tebal ¦ Its oxide is thicker
- Hole bermuatan lebih kecil ¦ Holes carry less charge
- PMOS nggak bisa jenuh ¦ A PMOS cannot saturate
^ $450$ dibanding $1400$ di silikon ruah. ¦ $450$ against $1400$ in bulk silicon.
? $L$ jadi dua kali, $W$ juga, sisanya tetap. Yang berubah? ¦ $L$ doubles, $W$ doubles, everything else stays. What changes?
+ $C_{gs}$ naik 4 kali dan $\lambda$ turun, arusnya tetap ¦ $C_{gs}$ rises fourfold and $\lambda$ falls, the current stays
- Arusnya naik 4 kali ¦ The current rises fourfold
- $V_T$ jadi dua kali ¦ $V_T$ doubles
- Nggak ada ¦ Nothing
^ Arus bergantung $\frac WL$, kapasitansi $WL$. ¦ Current depends on $\frac WL$, capacitance on $WL$.
`),
lesson('dv-ambang', 'dv-piranti', 'Di bawah ambang ¦ Below threshold', 'Transistor nggak pernah benar-benar mati. Batas 60 mV per dekade menentukan tegangan semua chip. ¦ A transistor never quite turns off. The limit of 60 mV per decade sets the supply voltage of every chip.', String.raw`
. Hukum kuadrat bilang arusnya nol di $V_{GS}=V_T$. Kenyataannya di sana masih ada sekitar sepersepuluh mikroampere per kotak, dan turun 10 kali setiap 60 sampai 100 mV. Kalikan dengan sepuluh miliar transistor dan itu jadi masalah watt. ¦ The square law says the current is zero at $V_{GS}=V_T$. In reality about a tenth of a microampere per square is still flowing, and it falls tenfold every 60 to 100 mV. Multiply by ten billion transistors and that becomes watts.
# Sebuah BJT di dalam MOSFET ¦ A BJT inside the MOSFET
. Di bawah ambang elektronnya terlalu jarang untuk mengubah medan. Sumber, kanal, dan drain bekerja seperti emitor, basis, dan kolektor: arusnya **difusi**, dan gerbang mengatur potensial "basis" lewat pembagi kapasitif. ¦ Below threshold there are too few electrons to affect the field. Source, channel and drain act like emitter, base and collector: the current is **diffusion**, and the gate sets the potential of the "base" through a capacitive divider.
{! $I_D\propto e^{V_{GS}/nV_t}\left(1-e^{-V_{DS}/V_t}\right)$ dengan $n=1+\frac{C_{dep}}{C_{ox}}$. ¦ $I_D\propto e^{V_{GS}/nV_t}\left(1-e^{-V_{DS}/V_t}\right)$ with $n=1+\frac{C_{dep}}{C_{ox}}$.
. **Asumsi:** muatan elektron jauh lebih kecil dari muatan deplesi, kanalnya panjang, dan $C_{dep}$ dianggap tetap di sekitar titik kerja. ¦ **Assumption:** the electron charge is far below the depletion charge, the channel is long, and $C_{dep}$ is treated as constant around the operating point.
. Tanpa medan sepanjang kanal, elektronnya berdifusi. Hukum sambungan di source memberi $n(0)\propto e^{\psi_s/V_t}$, dan di drain $n(L)\propto e^{(\psi_s-V_{DS})/V_t}$. Arusnya sebanding selisihnya dibagi $L$. ¦ With no field along the channel the electrons diffuse. The law of the junction gives $n(0)\propto e^{\psi_s/V_t}$ at the source and $n(L)\propto e^{(\psi_s-V_{DS})/V_t}$ at the drain. The current is proportional to their difference over $L$.
. Gerbang melihat $C_{ox}$ seri dengan $C_{dep}$, jadi permukaannya hanya mengikuti sebagian: ¦ The gate sees $C_{ox}$ in series with $C_{dep}$, so the surface follows only in part:
= \frac{d\psi_s}{dV_{GS}}=\frac{C_{ox}}{C_{ox}+C_{dep}}=\frac1n\qquad\blacksquare
. **Batas berlakunya:** di atas ambang elektronnya melindungi permukaan dan drift mengambil alih. Di arus sangat kecil, bocor sambungan dan gerbang yang tersisa. ¦ **Where it stops:** above threshold the electrons shield the surface and drift takes over. At very low currents junction and gate leakage are what remains.
}
{! Kemiringannya $S=\frac{dV_{GS}}{d\log_{10}I_D}=n\,V_t\ln10\ge60$ mV per dekade di 300 K, untuk **semua** transistor yang elektronnya melompati bukit. ¦ The swing $S=\frac{dV_{GS}}{d\log_{10}I_D}=n\,V_t\ln10\ge60$ mV per decade at 300 K, for **every** transistor whose electrons go over a hill.
. **Asumsi:** elektron di source berada dalam kesetimbangan termal, dan gerbang hanya bekerja lewat kapasitansi. ¦ **Assumption:** electrons in the source are in thermal equilibrium, and the gate acts only through capacitance.
. Yang bisa melewati bukit setinggi $q\varphi$ sebanding $\int_{q\varphi}^\infty e^{-E/kT}dE\propto e^{-\varphi/V_t}$, apa pun bahan dan bentuk kanalnya. Gerbang paling banyak menurunkan $\varphi$ sebesar perubahan tegangannya sendiri, karena pembagi kapasitif $\le1$. ¦ The number able to pass a hill of height $q\varphi$ goes as $\int_{q\varphi}^\infty e^{-E/kT}dE\propto e^{-\varphi/V_t}$, whatever the material and shape of the channel. At best the gate lowers $\varphi$ by its own change of voltage, because a capacitive divider is $\le1$.
= S=\frac{\ln10}{d\ln I/dV_{GS}}\ge V_t\ln10=59.5\ \text{mV}\qquad\blacksquare
. FinFET dan gerbang keliling memakai kanal tipis tanpa badan: $C_{dep}\approx0$ dan $S$ mendekati 60. Itulah alasan utama bentuknya berubah. ¦ FinFETs and gate-all-around devices use thin bodyless channels: $C_{dep}\approx0$ and $S$ comes close to 60. That is the main reason for the change of shape.
. **Batas berlakunya:** transistor terowongan menyaring elektron panasnya lewat celah pita, dan bahan feroelektrik punya kapasitansi negatif. Keduanya bisa di bawah 60, tapi arusnya belum cukup besar. ¦ **Where it stops:** tunnel transistors filter out the hot electrons with a band gap, and ferroelectrics have negative capacitance. Both can beat 60, but not yet with enough current.
}
& dv-subambang Arus drain di skala logaritma. Geser $n$ dan lihat berapa arus yang tersisa di $V_{GS}=0$. ¦ Drain current on a log scale. Slide $n$ and see how much current is left at $V_{GS}=0$.
# Berapa bocornya? ¦ How much leaks?
{= Transistor dari materi kapasitor MOS ($C_{ox}=345$, $C_{dep}=99.8$ nF/cm², $V_T=0.348$ V) mengalirkan 1 µA di $V_{GS}=V_T$. Berapa arusnya saat mati? ¦ The transistor of the MOS capacitor lesson ($C_{ox}=345$, $C_{dep}=99.8$ nF/cm², $V_T=0.348$ V) carries 1 µA at $V_{GS}=V_T$. What flows when it is off?
. $n=1+\frac{99.8}{345}=1.289$, $S=76.7$ mV per dekade. Dari $V_T$ ke 0 ada $\frac{348}{76.7}=4.54$ dekade: $29$ pA. ¦ $n=1+\frac{99.8}{345}=1.289$, $S=76.7$ mV per decade. From $V_T$ to 0 there are $\frac{348}{76.7}=4.54$ decades: $29$ pA.
. Di 85 °C: $S=91.6$ mV per dekade dan $V_T$ turun sekitar 60 mV, jadi tinggal 3.1 dekade: 0.7 nA. Chip panas bocor 25 kali lebih banyak. ¦ At 85 °C: $S=91.6$ mV per decade and $V_T$ drops by about 60 mV, leaving 3.1 decades: 0.7 nA. A hot chip leaks 25 times as much.
}
{= Sebuah chip punya $10^{10}$ transistor, separuhnya mati, di 0.8 V. Bocornya nggak boleh lebih dari 4 W. $S=70$ mV, dan arus di ambang 100 nA. Berapa $V_T$ terkecil? ¦ A chip has $10^{10}$ transistors, half of them off, at 0.8 V. Leakage may cost at most 4 W. $S=70$ mV and the current at threshold is 100 nA. What is the smallest $V_T$?
. $\frac{4}{0.8\cdot5\cdot10^9}=1$ nA per transistor: 2 dekade di bawah ambang. $V_T\ge140$ mV, belum termasuk cadangan untuk panas dan variasi yang membuatnya jadi 250 sampai 300 mV. ¦ $\frac{4}{0.8\cdot5\cdot10^9}=1$ nA per transistor: 2 decades below threshold. $V_T\ge140$ mV, before allowing for heat and variation, which push it to 250 or 300 mV.
. Supaya cepat, $V_{DD}$ harus beberapa kali $V_T$. Itu sebabnya catu daya berhenti turun di sekitar 0.7 V dan penskalaan Dennard berakhir. ¦ To be fast, $V_{DD}$ must be several times $V_T$. That is why supplies stopped falling near 0.7 V and Dennard scaling ended.
}
# Tantangan ¦ Challenges
{ Buktikan $\frac{g_m}{I_D}$ paling besar di bawah ambang, yaitu $\frac1{nV_t}$, dan hitung penguatan intrinsiknya untuk $\lambda=0.1$ /V dan $n=1.3$. Kenapa alat bantu dengar bekerja di sana? ¦ Prove that $\frac{g_m}{I_D}$ is largest below threshold, equal to $\frac1{nV_t}$, and find the intrinsic gain for $\lambda=0.1$ /V and $n=1.3$. Why do hearing aids work there?
. $\frac{g_m}{I_D}=\frac{d\ln I_D}{dV_{GS}}$. Di bawah ambang $\frac1{nV_t}$, dan itu batas atas dari bukti kedua. Di hukum kuadrat $\frac2{V_{ov}}$, yang lebih kecil begitu $V_{ov}>2nV_t=67$ mV. $\blacksquare$ ¦ $\frac{g_m}{I_D}=\frac{d\ln I_D}{dV_{GS}}$. Below threshold it is $\frac1{nV_t}$, the ceiling from the second proof. In the square law it is $\frac2{V_{ov}}$, smaller as soon as $V_{ov}>2nV_t=67$ mV. $\blacksquare$
. $29.8$ /V, jadi $g_mr_o=\frac{29.8}{0.1}=298$. Penguatan terbesar per mikroampere, dibayar dengan kecepatan: transistornya harus lebar, jadi kapasitansinya besar. Untuk suara 10 kHz itu nggak masalah. ¦ $29.8$ /V, so $g_mr_o=\frac{29.8}{0.1}=298$. The most gain per microampere, paid for in speed: the transistor must be wide, so its capacitance is large. For 10 kHz sound that does not matter.
}
{ Pada $V_{DS}$ berapa arus subthreshold sudah 98% dari nilai penuhnya? Bandingkan dengan syarat saturasi di atas ambang. ¦ At what $V_{DS}$ does the subthreshold current reach 98% of its full value? Compare with the condition for saturation above threshold.
. $1-e^{-V_{DS}/V_t}=0.98$: $V_{DS}=V_t\ln50=101$ mV, nggak bergantung $V_{GS}$. Di atas ambang butuh $V_{DS}>V_{ov}$. Rangkaian bertegangan sangat rendah memanfaatkannya: 4$V_t$ per transistor cukup. ¦ $1-e^{-V_{DS}/V_t}=0.98$: $V_{DS}=V_t\ln50=101$ mV, independent of $V_{GS}$. Above threshold it takes $V_{DS}>V_{ov}$. Very low voltage circuits exploit this: 4$V_t$ per transistor is enough.
}
{ Di kanal pendek drain ikut menurunkan bukitnya: $V_T=V_{T0}-\eta V_{DS}$ (DIBL). Dengan $\eta=0.1$, $S=80$ mV, dan $V_{DD}=1$ V, berapa kali bocornya naik dari $V_{DS}\approx0.05$ ke 1 V? Lalu kenapa dua transistor mati yang **ditumpuk** bocor jauh lebih sedikit? ¦ In a short channel the drain also lowers the hill: $V_T=V_{T0}-\eta V_{DS}$ (DIBL). With $\eta=0.1$, $S=80$ mV and $V_{DD}=1$ V, by what factor does leakage rise from $V_{DS}\approx0.05$ to 1 V? And why do two **stacked** off transistors leak far less?
. $\Delta V_T=95$ mV: $10^{95/80}=15$ kali. ¦ $\Delta V_T=95$ mV: a factor $10^{95/80}=15$.
. Pada tumpukan, simpul tengahnya naik ke $V_x$. Yang atas mendapat $V_{GS}=-V_x$ dan $V_{DS}=1-V_x$, yang bawah hanya $V_{DS}=V_x$. Samakan arusnya: $-V_x+\eta(1-V_x)=\eta V_x$, jadi $V_x=\frac{\eta}{1+2\eta}=83$ mV. ¦ In a stack the middle node rises to $V_x$. The upper device gets $V_{GS}=-V_x$ and $V_{DS}=1-V_x$, the lower only $V_{DS}=V_x$. Equal currents: $-V_x+\eta(1-V_x)=\eta V_x$, so $V_x=\frac{\eta}{1+2\eta}=83$ mV.
. Dibanding satu transistor, eksponennya turun $\eta(1-V_x)=92$ mV: $10^{92/80}=14$ kali lebih kecil. Transistor "kaki" yang mematikan catu blok yang menganggur memakai efek ini. ¦ Compared with a single device the exponent drops by $\eta(1-V_x)=92$ mV: $10^{92/80}=14$ times less. The "footer" transistors that cut power to idle blocks use this effect.
}
? $S=100$ mV per dekade, $V_T=0.3$ V. Arus di $V_{GS}=0$ dibanding di $V_T$? ¦ $S=100$ mV per decade, $V_T=0.3$ V. The current at $V_{GS}=0$ compared with that at $V_T$?
+ $10^{-3}$
- $10^{-5}$
- $0.3$
- $10^{-30}$
^ Tiga dekade. ¦ Three decades.
? Chip didinginkan ke 77 K (nitrogen cair). $S$ idealnya? ¦ A chip is cooled to 77 K (liquid nitrogen). Its ideal $S$?
+ 15 mV per dekade ¦ 15 mV per decade
- 60 mV per dekade ¦ 60 mV per decade
- 230 mV per dekade ¦ 230 mV per decade
- 0
^ $S\propto T$.
? Mana yang menurunkan $n$? ¦ Which one lowers $n$?
+ Isolator gerbang yang kapasitansinya lebih besar ¦ A gate insulator with a larger capacitance
- Doping badan yang lebih berat ¦ A heavier body doping
- Transistor yang lebih lebar ¦ A wider transistor
- $V_{DS}$ yang lebih besar ¦ A larger $V_{DS}$
^ $n=1+\frac{C_{dep}}{C_{ox}}$.
? $V_T$ dinaikkan 80 mV dengan $S=80$ mV. Akibatnya? ¦ $V_T$ is raised by 80 mV with $S=80$ mV. The result?
+ Bocor turun 10 kali, gerbangnya sedikit lebih lambat ¦ Leakage falls tenfold, the gate is slightly slower
- Bocor turun 80 kali, kecepatannya tetap ¦ Leakage falls 80 times, the speed stays
- Bocor dan kecepatan sama-sama naik ¦ Leakage and speed both rise
- Bocor jadi nol ¦ Leakage becomes zero
^ Satu dekade. Chip memakai beberapa $V_T$: rendah di jalur kritis, tinggi di tempat lain. ¦ One decade. Chips mix several $V_T$: low on critical paths, high elsewhere.
? Arus subthreshold adalah arus? ¦ The subthreshold current is?
+ Difusi elektron ¦ Diffusion of electrons
- Drift elektron ¦ Drift of electrons
- Penerowongan lewat oksida ¦ Tunnelling through the oxide
- Arus hole di badan ¦ Hole current in the body
^ Medan sepanjang kanalnya hampir nol. ¦ The field along the channel is almost zero.
? Kenapa FinFET lebih mudah dimatikan? ¦ Why is a FinFET easier to turn off?
+ Gerbangnya mengelilingi kanal tipis, jadi drain kurang berpengaruh ¦ The gate wraps a thin channel, so the drain has less say
- Elektronnya lebih berat ¦ Its electrons are heavier
- Nggak punya source ¦ It has no source
- Oksidanya lebih tebal ¦ Its oxide is thicker
^ $S$ mendekati 60 mV dan DIBL-nya kecil. ¦ $S$ approaches 60 mV and DIBL is small.
`),
];
