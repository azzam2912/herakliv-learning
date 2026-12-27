// Chip fabrication, part 2: vacuum, CVD, evaporation and sputtering, lithography, etching. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FAB_FILMS = [
lesson('fb-vakum', 'fb-film', 'Vakum ¦ Vacuum', 'Kenapa hampir semua mesin pabrik bekerja di ruang hampa: supaya permukaan bersih tetap bersih. ¦ Why almost every tool in a fab works in vacuum: so that a clean surface stays clean.', String.raw`
. Udara di sekitarmu menabrak setiap cm² permukaan $3\cdot10^{23}$ kali per detik. Lapisan satu atom terbentuk dalam nanodetik. Kalau kamu mau mengendapkan aluminium murni, udaranya harus pergi dulu. ¦ The air around you hits every cm² of surface $3\cdot10^{23}$ times a second. One atomic layer forms within nanoseconds. To deposit pure aluminium, the air has to go first.
# Dua angka dari teori kinetik ¦ Two numbers from kinetic theory
{! Gas bertekanan $p$ menabrak dinding dengan fluks $J = \frac{p}{\sqrt{2\pi mkT}}$. ¦ A gas at pressure $p$ hits a wall with a flux $J = \frac{p}{\sqrt{2\pi mkT}}$.
. **Asumsi:** gas ideal setimbang, kecepatan Maxwell. ¦ **Assumption:** an ideal gas in equilibrium, Maxwell's velocities.
. Molekul berkecepatan $v_x > 0$ di dalam jarak $v_xdt$ akan tiba: $J = n\int_0^\infty v_xg(v_x)dv_x$ dengan $g = \sqrt{\frac{m}{2\pi kT}}e^{-mv_x^2/2kT}$. Integralnya $\sqrt{\frac{kT}{2\pi m}}$, dan $n = \frac p{kT}$. $\blacksquare$ ¦ Molecules with $v_x > 0$ within a distance $v_xdt$ will arrive: $J = n\int_0^\infty v_xg(v_x)dv_x$ with $g = \sqrt{\frac{m}{2\pi kT}}e^{-mv_x^2/2kT}$. The integral is $\sqrt{\frac{kT}{2\pi m}}$, and $n = \frac p{kT}$. $\blacksquare$
. **Batas berlakunya:** berkas atau plasma, yang kecepatannya nggak Maxwell. ¦ **Where it stops:** beams and plasmas, whose velocities are not Maxwell's.
}
{! Jarak rata-rata antar tumbukan adalah $\lambda = \frac{kT}{\sqrt2\,\pi d^2p}$, dengan $d$ garis tengah molekul. ¦ The mean distance between collisions is $\lambda = \frac{kT}{\sqrt2\,\pi d^2p}$, with $d$ the diameter of a molecule.
. **Asumsi:** bola keras, satu jenis gas. ¦ **Assumption:** hard spheres, one kind of gas.
. Molekul menyapu tabung berpenampang $\pi d^2$ dan menabrak semua yang pusatnya di dalam: $n\pi d^2v_{rel}$ kali per detik. Kecepatan relatif dua molekul acak rata-rata $\sqrt2$ kali kecepatan masing-masing, karena variansinya menjumlah. Jadi $\lambda = \frac{\bar v}{n\pi d^2\sqrt2\bar v}$. $\blacksquare$ ¦ A molecule sweeps out a tube of cross-section $\pi d^2$ and hits everything whose centre is inside: $n\pi d^2v_{rel}$ times a second. The relative speed of two random molecules is on average $\sqrt2$ times their own, since variances add. So $\lambda = \frac{\bar v}{n\pi d^2\sqrt2\bar v}$. $\blacksquare$
. **Batas berlakunya:** kalau $\lambda$ lebih besar dari ruangnya, molekul hanya menabrak dinding. Kata "aliran" kehilangan arti seperti di pipa air. ¦ **Where it stops:** once $\lambda$ exceeds the chamber, molecules hit only walls. The word "flow" loses the meaning it has in a water pipe.
}
{= Nitrogen ($d = 0.37$ nm) di 300 K dan $10^{-4}$ Pa. $\lambda$, dan waktu satu lapis ($10^{19}$ tempat per m², semua menempel)? ¦ Nitrogen ($d = 0.37$ nm) at 300 K and $10^{-4}$ Pa. $\lambda$, and the time for one layer ($10^{19}$ sites per m², all sticking)?
. $\lambda = 68$ m (di 1 atm: 66 nm). $J = 2.9\cdot10^{18}$ /m²s: **3.5 detik**. Untuk permukaan yang bersih selama satu jam perlu $10^{-7}$ Pa. ¦ $\lambda = 68$ m (at 1 atm: 66 nm). $J = 2.9\cdot10^{18}$ /m²s: **3.5 seconds**. A surface that stays clean for an hour needs $10^{-7}$ Pa.
}
& fb-vakum Lintasan bebas dan waktu satu lapis terhadap tekanan (log₁₀). Geser suhu gasnya. ¦ Mean free path and time for one layer against pressure (log₁₀). Move the gas temperature.
# Memompa ¦ Pumping
. Pompa berlaju $S$ (liter per detik) membuang volume, bukan massa: $V\frac{dp}{dt} = -Sp + Q$, dengan $Q$ kebocoran dan gas yang lepas dari dinding. ¦ A pump of speed $S$ (litres a second) removes volume, not mass: $V\frac{dp}{dt} = -Sp + Q$, with $Q$ the leaks and the gas coming off the walls.
{= Ruang 100 liter, pompa 50 L/s. Berapa lama dari 1 atm ke 1 Pa tanpa bocor? Dengan $Q = 0.05$ Pa·L/s, tekanan akhirnya? ¦ A 100 litre chamber, a 50 L/s pump. How long from 1 atm to 1 Pa without leaks? With $Q = 0.05$ Pa·L/s, the final pressure?
. $\frac VS\ln\frac{101\,325}1 = 2\cdot11.5 = 23$ s. Lalu berhenti di $\frac QS = 10^{-3}$ Pa. Sesudah menit pertama lawanmu bukan lagi udaranya, tapi air yang menempel di dinding. ¦ $\frac VS\ln\frac{101\,325}1 = 2\cdot11.5 = 23$ s. Then it stops at $\frac QS = 10^{-3}$ Pa. After the first minute you are no longer fighting the air but the water stuck to the walls.
}
# Tantangan ¦ Challenges
{ (Leher botol) Pompa $S_p$ tersambung lewat pipa berkonduktansi $C$ (aliran $= C\Delta p$). Buktikan laju efektifnya $\frac1S = \frac1{S_p}+\frac1C$. Pompa 500 L/s lewat pipa 200 L/s? ¦ (The bottleneck) A pump $S_p$ is connected through a pipe of conductance $C$ (flow $= C\Delta p$). Prove that its effective speed is $\frac1S = \frac1{S_p}+\frac1C$. A 500 L/s pump through a 200 L/s pipe?
. Aliran sama di semua tempat: $Q = Sp = C(p-p_p) = S_pp_p$. Jadi $p = \frac QC + \frac Q{S_p}$. $\blacksquare$ 143 L/s. Membeli pompa dua kali lebih besar hanya memberi 167. ¦ The flow is the same everywhere: $Q = Sp = C(p-p_p) = S_pp_p$. So $p = \frac QC + \frac Q{S_p}$. $\blacksquare$ 143 L/s. Buying a pump twice as big yields only 167.
}
{ (Garis lurus) Buktikan bagian molekul yang menempuh jarak $L$ tanpa tumbukan adalah $e^{-L/\lambda}$. Berapa tekanan supaya 99% atom logam lewat lurus sejauh 0.5 m (pakai $\lambda$ nitrogen, 6.8 mm di 1 Pa)? ¦ (Straight lines) Prove that the share of molecules covering a distance $L$ without a collision is $e^{-L/\lambda}$. At which pressure do 99% of metal atoms go straight for 0.5 m (use nitrogen's $\lambda$, 6.8 mm at 1 Pa)?
. Peluang menabrak di $dx$ adalah $\frac{dx}\lambda$: $dP = -P\frac{dx}\lambda$. $\blacksquare$ $\lambda = \frac{0.5}{0.01005} = 50$ m: $1.4\cdot10^{-4}$ Pa. ¦ The chance to collide within $dx$ is $\frac{dx}\lambda$: $dP = -P\frac{dx}\lambda$. $\blacksquare$ $\lambda = \frac{0.5}{0.01005} = 50$ m: $1.4\cdot10^{-4}$ Pa.
}
{ (Seberapa kotor filmnya?) Aluminium ($2.7$ g/cm³, 27 u) diendapkan 1 nm/s sementara ada oksigen $10^{-4}$ Pa, dan setiap molekul O₂ yang menabrak menempel. Berapa atom O per atom Al? Apa dua cara memperbaikinya? ¦ (How dirty is the film?) Aluminium ($2.7$ g/cm³, 27 u) is deposited at 1 nm/s with $10^{-4}$ Pa of oxygen around, and every O₂ that hits sticks. How many O atoms per Al atom? What are two ways to improve that?
. Al: $6.0\cdot10^{19}$ /m²s. O₂: $2.7\cdot10^{18}$, dua atom: **9%**. Turunkan tekanannya, atau endapkan lebih cepat: yang penting hanya rasio kedua fluksnya. ¦ Al: $6.0\cdot10^{19}$ /m²s. O₂: $2.7\cdot10^{18}$, two atoms: **9%**. Lower the pressure or deposit faster: only the ratio of the two fluxes matters.
}
? Tekanan turun 100 kali. $\lambda$? ¦ The pressure falls 100 times. $\lambda$?
+ Naik 100 kali ¦ Rises 100 times
- Naik 10 kali ¦ Rises 10 times
- Turun 100 kali ¦ Falls 100 times
- Tetap ¦ Unchanged
^ $\propto\frac1p$.
? Satu lapis terbentuk dalam 2 detik di $2\cdot10^{-4}$ Pa. Di $10^{-6}$ Pa? ¦ One layer forms in 2 seconds at $2\cdot10^{-4}$ Pa. At $10^{-6}$ Pa?
+ 400 s
- 200 s
- 0.01 s
- 20 s
^ Fluksnya 200 kali lebih kecil. ¦ The flux is 200 times smaller.
? Hidrogen dan nitrogen di tekanan dan suhu sama. Fluks hidrogen? ¦ Hydrogen and nitrogen at the same pressure and temperature. The flux of hydrogen?
+ 3.7 kali lebih besar ¦ 3.7 times larger
- 14 kali lebih besar ¦ 14 times larger
- Sama ¦ The same
- 3.7 kali lebih kecil ¦ 3.7 times smaller
^ $\sqrt{\frac{28}2}$.
? Pompa dilepas dan tekanannya naik 1 Pa per menit di ruang 60 L. $Q$? ¦ With the pump closed off, the pressure rises 1 Pa a minute in 60 L. $Q$?
+ 1 Pa·L/s
- 60 Pa·L/s
- $\frac1{60}$ Pa·L/s
- 3600 Pa·L/s
^ $V\frac{dp}{dt}$.
? Faktor $\sqrt2$ di $\lambda$ datang dari? ¦ The factor $\sqrt2$ in $\lambda$ comes from?
+ Gerak molekul yang lain ¦ The motion of the other molecules
- Bentuk molekulnya ¦ The shape of the molecules
- Dinding ruangnya ¦ The chamber walls
- Suhu yang nggak rata ¦ Uneven temperature
^ Sasaran yang diam memberi $\frac{1}{n\pi d^2}$. ¦ Targets at rest would give $\frac{1}{n\pi d^2}$.
? Tekanan akhir sebuah ruang ditentukan oleh? ¦ The final pressure of a chamber is set by?
+ Kebocoran dibagi laju pompa ¦ The gas load over the pumping speed
- Volumenya ¦ Its volume
- Tekanan awalnya ¦ The initial pressure
- Bentuknya ¦ Its shape
^ $\frac QS$. Volume hanya mengatur waktunya. ¦ $\frac QS$. The volume only sets the time.
`),

lesson('fb-cvd', 'fb-film', 'CVD ¦ Chemical vapour deposition', 'Gas yang bereaksi di permukaan panas meninggalkan lapisan padat. Siapa yang paling lambat, dia yang menentukan. ¦ Gases that react on a hot surface leave a solid film. Whoever is slowest decides the rate.', String.raw`
. Alirkan silana, SiH₄, di atas wafer 620 °C dan ia terurai menjadi silikon polikristal. Dengan gas lain kamu dapat oksida, nitrida, tungsten. Reaksinya terjadi **di permukaan**, jadi filmnya mengikuti bentuknya, termasuk dinding lubang. ¦ Pass silane, SiH₄, over a wafer at 620 °C and it decomposes into polycrystalline silicon. Other gases give oxide, nitride, tungsten. The reaction happens **at the surface**, so the film follows its shape, walls of holes included.
# Dua hambatan lagi ¦ Two resistances again
{! Laju tumbuhnya $R = \frac{C_g}{N}\cdot\frac{k_sh}{k_s+h}$, dengan $k_s$ laju reaksi permukaan dan $h$ koefisien angkut gas. ¦ The growth rate is $R = \frac{C_g}{N}\cdot\frac{k_sh}{k_s+h}$, with $k_s$ the surface reaction rate and $h$ the gas transport coefficient.
. **Asumsi:** reaksi orde satu, gas sumbernya nggak habis di sepanjang wafer. ¦ **Assumption:** a first-order reaction, a source gas that does not run out along the wafer.
. Tunak: $h(C_g-C_s) = k_sC_s$, jadi $C_s = \frac{hC_g}{h+k_s}$. Bagi alirannya dengan $N$, atom per volume film. $\blacksquare$ ¦ Steady state: $h(C_g-C_s) = k_sC_s$, so $C_s = \frac{hC_g}{h+k_s}$. Divide the flow by $N$, the atoms per volume of film. $\blacksquare$
. Ini model Deal-Grove tanpa oksidanya. $k_s = k_0e^{-E_a/kT}$ curam terhadap suhu, $h$ hampir datar. ¦ It is the Deal-Grove model without the oxide. $k_s = k_0e^{-E_a/kT}$ is steep in temperature, $h$ almost flat.
. **Batas berlakunya:** di tekanan tinggi reaksinya bisa terjadi di dalam gas dan menghujani wafer dengan butiran. ¦ **Where it stops:** at high pressure the reaction can happen in the gas itself and rain grains on the wafer.
}
& fb-cvd Laju tumbuh terhadap suhu (log₁₀, relatif). Geser koefisien angkut $h$. ¦ Growth rate against temperature (log₁₀, relative). Move the transport coefficient $h$.
{= $k_s = 10^7e^{-1.9\text{ eV}/kT}$ cm/s dan $h = 1$ cm/s. Di suhu berapa keduanya sama? Seberapa peka lajunya terhadap suhu di 800 °C? ¦ $k_s = 10^7e^{-1.9\text{ eV}/kT}$ cm/s and $h = 1$ cm/s. At which temperature are they equal? How sensitive is the rate to temperature at 800 °C?
. $T = \frac{1.9}{k\ln10^7} = 1368$ K, 1095 °C. Di 800 °C $k_s = 0.012$: dibatasi reaksi, dan $\frac{E_a}{kT^2} = 1.9\%$ **per derajat**. Tungkunya harus rata sampai pecahan derajat. ¦ $T = \frac{1.9}{k\ln10^7} = 1368$ K, 1095 °C. At 800 °C $k_s = 0.012$: reaction-limited, and $\frac{E_a}{kT^2} = 1.9\%$ **per degree**. The furnace must be even to a fraction of a degree.
}
# Kenapa tekanan rendah? ¦ Why low pressure?
{! Menurunkan tekanan total dari 1 atm ke 100 Pa pada kecepatan alir massa yang sama menaikkan $h$ sampai sekitar 1000 kali, kalau lapisan batasnya tetap setebal semula. ¦ Lowering the total pressure from 1 atm to 100 Pa raises $h$ by about 1000, if the boundary layer keeps its thickness.
. **Asumsi:** gas diam setebal $\delta$ di atas wafer, dan pengangkutannya difusi. ¦ **Assumption:** a stagnant gas layer of thickness $\delta$ above the wafer, crossed by diffusion.
. $h = \frac{D_g}\delta$, dan $D_g \approx \frac13\lambda\bar v$ dengan $\lambda \propto \frac1p$. Jadi $D_g \propto \frac1p$. $\delta \propto \sqrt{\frac{\mu x}{\rho u}}$: rapat $\rho$ turun 1000 kali tapi pada aliran massa sama $u$ naik 1000 kali, jadi $\delta$ tetap. $\blacksquare$ ¦ $h = \frac{D_g}\delta$, and $D_g \approx \frac13\lambda\bar v$ with $\lambda \propto \frac1p$. So $D_g \propto \frac1p$. $\delta \propto \sqrt{\frac{\mu x}{\rho u}}$: the density $\rho$ falls 1000 times, but at equal mass flow $u$ rises 1000 times, so $\delta$ stays. $\blacksquare$
. Sekarang reaksinya yang membatasi, dan reaksi nggak peduli geometri. 150 wafer bisa berdiri rapat di satu tabung: itulah **LPCVD**. ¦ Now the reaction is the limit, and a reaction does not care about geometry. 150 wafers can stand close together in one tube: that is **LPCVD**.
. **Batas berlakunya:** sumbernya harus tekanan parsial yang tetap. Kalau gasnya juga diencerkan 1000 kali, lajunya ikut jatuh. ¦ **Where it stops:** the source gas has to keep its partial pressure. If it is diluted 1000 times as well, the rate falls with it.
}
{= Epitaksi di 1200 °C: $k_s = 3.2$, $h = 1$ cm/s, $C_g = 2\cdot10^{16}$ /cm³. Laju tumbuhnya ($N = 5\cdot10^{22}$)? ¦ Epitaxy at 1200 °C: $k_s = 3.2$, $h = 1$ cm/s, $C_g = 2\cdot10^{16}$ /cm³. The growth rate ($N = 5\cdot10^{22}$)?
. $\frac{3.2}{4.2} = 0.76$ cm/s, kali $4\cdot10^{-7}$: 3.0 nm/s, 0.18 µm per menit. Dibatasi angkutan, jadi suhunya boleh meleset beberapa derajat, tapi alirannya harus rata. ¦ $\frac{3.2}{4.2} = 0.76$ cm/s, times $4\cdot10^{-7}$: 3.0 nm/s, 0.18 µm a minute. Transport-limited, so the temperature may be off by a few degrees, but the flow has to be even.
}
# Satu lapis demi satu lapis ¦ One layer at a time
. **ALD** memecah reaksinya jadi dua gas yang bergantian. Setiap gas berhenti sendiri setelah permukaannya penuh, jadi satu siklus selalu menambah sekitar 0.1 nm, di mana pun. Oksida gerbang HfO₂ dibuat begini. ¦ **ALD** splits the reaction into two gases that take turns. Each stops by itself once the surface is full, so one cycle always adds about 0.1 nm, everywhere. HfO₂ gate oxides are made this way.
# Tantangan ¦ Challenges
{ (Dasar lubang) Di celah selebar $w$ sedalam $H$ gas berdifusi ($D$) sambil bereaksi di kedua dinding ($k_s$). Buktikan konsentrasinya $\propto\cosh\frac{H-x}\ell$ dengan $\ell = \sqrt{\frac{Dw}{2k_s}}$ (dasarnya diabaikan), dan hitung perbandingan tebal di dasar dan di mulut untuk $H = \ell$. ¦ (The bottom of a trench) In a gap of width $w$ and depth $H$, gas diffuses ($D$) while reacting on both walls ($k_s$). Prove that its concentration is $\propto\cosh\frac{H-x}\ell$ with $\ell = \sqrt{\frac{Dw}{2k_s}}$ (neglect the bottom), and find the ratio of thickness at the bottom to the mouth for $H = \ell$.
. Neraca di $dx$: $Dw\frac{d^2C}{dx^2} = 2k_sC$, dan nggak ada aliran lewat dasar. $\blacksquare$ $\frac{1}{\cosh1} = 65\%$. Mau lebih rata? Turunkan suhu supaya $k_s$ kecil, walaupun lebih lambat. ¦ Balance over $dx$: $Dw\frac{d^2C}{dx^2} = 2k_sC$, with no flow through the bottom. $\blacksquare$ $\frac{1}{\cosh1} = 65\%$. To even it out, lower the temperature so that $k_s$ is small, although it is slower.
}
{ (Gas yang habis) Di tabung panjang gas sumbernya habis sepanjang jalan: $C = C_0e^{-z/L}$. Reaksinya punya $E_a = 1.6$ eV di 900 K. Berapa derajat suhu harus naik per $0.1L$ supaya lajunya rata? ¦ (Running out) Along a tube the source gas runs out: $C = C_0e^{-z/L}$. The reaction has $E_a = 1.6$ eV at 900 K. By how many degrees must the temperature rise per $0.1L$ to keep the rate even?
. $\frac{d\ln k_s}{dT} = \frac{E_a}{kT^2} = \frac{1.6}{8.617\cdot10^{-5}\cdot8.1\cdot10^5} = 0.0229$ /K. Perlu $\frac{0.1}{0.0229} = 4.4$ K. Tungku sungguhan memang dipasang miring suhunya seperti ini. ¦ $\frac{d\ln k_s}{dT} = \frac{E_a}{kT^2} = \frac{1.6}{8.617\cdot10^{-5}\cdot8.1\cdot10^5} = 0.0229$ /K. That takes $\frac{0.1}{0.0229} = 4.4$ K. Real furnaces do run with such a temperature ramp.
}
{ (Menutup celah) ALD menambah 0.1 nm per siklus di semua permukaan. Berapa siklus untuk mengisi celah selebar 12 nm, dan berapa lama kalau satu siklus 4 detik? Kenapa celah yang melebar di tengah meninggalkan rongga? ¦ (Closing a gap) ALD adds 0.1 nm per cycle on every surface. How many cycles fill a 12 nm gap, and how long at 4 seconds a cycle? Why does a gap that widens in the middle keep a void?
. Dua dinding tumbuh bertemu: 6 nm, 60 siklus, 4 menit. Kalau mulutnya lebih sempit, ia tertutup lebih dulu, dan gas nggak bisa masuk lagi. Karena itu lubang dietsa sedikit menyempit ke bawah. ¦ Two walls grow towards each other: 6 nm, 60 cycles, 4 minutes. A narrower mouth closes first, and gas can no longer enter. That is why holes are etched with a slight taper.
}
? $k_s \ll h$. Lajunya ditentukan? ¦ $k_s \ll h$. The rate is set by?
+ Suhu ¦ Temperature
- Kecepatan aliran gas ¦ The speed of the gas flow
- Bentuk ruangnya ¦ The shape of the chamber
- Tebal lapisan batas ¦ The thickness of the boundary layer
^ Dibatasi reaksi. ¦ Reaction-limited.
? $k_s = 3h$. Lajunya berapa dari batas angkutannya? ¦ $k_s = 3h$. What share of the transport limit is the rate?
+ 75%
- 25%
- 33%
- 100%
^ $\frac{3}{4}$.
? Kemiringan grafik Arrhenius di suhu rendah memberi? ¦ The slope of the Arrhenius plot at low temperature gives?
+ Energi aktivasi reaksinya ¦ The activation energy of the reaction
- Difusivitas gas ¦ The diffusivity of the gas
- Rapat film ¦ The density of the film
- Tekanan ruangnya ¦ The chamber pressure
^ $\ln R = -\frac{E_a}{kT} + \dots$
? 300 siklus ALD dengan 0.09 nm per siklus? ¦ 300 cycles of ALD at 0.09 nm each?
+ 27 nm
- 2.7 nm
- 270 nm
- 90 nm
^ Tebal dihitung, bukan diukur waktunya. ¦ Thickness is counted, not timed.
? Keuntungan LPCVD untuk 150 wafer yang berdiri rapat? ¦ The gain of LPCVD for 150 wafers standing close together?
+ Angkutan gas bukan lagi pembatasnya ¦ Gas transport is no longer the limit
- Suhunya nggak penting ¦ Temperature does not matter
- Nggak perlu pompa ¦ It needs no pump
- Reaksinya lebih cepat di vakum ¦ Reactions run faster in vacuum
^ $h \gg k_s$ di semua wafer. ¦ $h \gg k_s$ on every wafer.
? $\ell$ di lubang dibuat 3 kali $H$. Ketertutupannya? ¦ $\ell$ in a trench is made 3 times $H$. The coverage?
+ 95%
- 33%
- 65%
- 75%
^ $\frac{1}{\cosh(1/3)}$.
`),

lesson('fb-tabur', 'fb-film', 'Evaporasi dan sputtering ¦ Evaporation and sputtering', 'Logam datang lurus dari sumbernya, jadi bayangan jadi masalah. ¦ Metal travels in straight lines from its source, so shadows become a problem.', String.raw`
. **Evaporasi**: panaskan logam di vakum sampai menguap. **Sputtering**: tembaki logam dengan ion argon sampai atomnya terpental. Di keduanya atom terbang dan menempel di mana pun ia jatuh, tanpa reaksi kimia. ¦ **Evaporation**: heat a metal in vacuum until it boils off. **Sputtering**: bombard it with argon ions until atoms fly out. In both, atoms fly and stick wherever they land, with no chemical reaction.
# Setebal apa di mana? ¦ How thick, and where?
{! Sumber datar kecil di jarak $h$ di bawah wafer memberi tebal $\frac{t(r)}{t(0)} = \left(1+\frac{r^2}{h^2}\right)^{-2}$, dan sumber titik $\left(1+\frac{r^2}{h^2}\right)^{-3/2}$. ¦ A small flat source at a distance $h$ below the wafer gives the thickness $\frac{t(r)}{t(0)} = \left(1+\frac{r^2}{h^2}\right)^{-2}$, a point source $\left(1+\frac{r^2}{h^2}\right)^{-3/2}$.
. **Asumsi:** nggak ada tumbukan di jalan, semua atom menempel di tempat jatuhnya. ¦ **Assumption:** no collisions on the way, every atom sticks where it lands.
. Fluks per sudut ruang dari permukaan datar $\propto\cos\phi$: dari sudut $\phi$ luasnya terlihat lebih kecil. Di wafer ia tersebar di jarak $d$, dan jatuh miring $\theta$: $t \propto \frac{\cos\phi\cos\theta}{d^2}$. Di sini $\phi = \theta$, $\cos\theta = \frac hd$, $d^2 = h^2+r^2$: $t \propto \frac{h^2}{d^4}$. Sumber titik nggak punya $\cos\phi$: $\frac h{d^3}$. $\blacksquare$ ¦ The flux per solid angle from a flat surface is $\propto\cos\phi$: seen from an angle $\phi$ its area looks smaller. At the wafer it is spread over a distance $d$ and lands at a slant $\theta$: $t \propto \frac{\cos\phi\cos\theta}{d^2}$. Here $\phi = \theta$, $\cos\theta = \frac hd$, $d^2 = h^2+r^2$: $t \propto \frac{h^2}{d^4}$. A point source has no $\cos\phi$: $\frac h{d^3}$. $\blacksquare$
. **Batas berlakunya:** target sputtering selebar wafer adalah banyak sumber kecil. Jumlahkan semuanya, dan tepinya jauh lebih rata. ¦ **Where it stops:** a sputtering target as wide as the wafer is many small sources. Add them all up and the edge comes out far more even.
}
{= Wafer 300 mm, sumber datar 60 cm di bawahnya. Berapa lebih tipis di tepi? Berapa jaraknya supaya hanya 1%? ¦ A 300 mm wafer, a flat source 60 cm below. How much thinner is the edge? Which distance makes that only 1%?
. $(1+0.0625)^{-2} = 0.886$: 11% lebih tipis. Untuk 1%: $h = \frac{15}{\sqrt{0.99^{-1/2}-1}} = 211$ cm. Lebih murah memutar wafernya. ¦ $(1+0.0625)^{-2} = 0.886$: 11% thinner. For 1%: $h = \frac{15}{\sqrt{0.99^{-1/2}-1}} = 211$ cm. It is cheaper to spin the wafers.
}
& fb-tabur Tebal lapisan terhadap jarak dari pusat. Geser tinggi sumbernya. ¦ Film thickness against distance from the centre. Move the height of the source.
{! Kalau sumbernya $S$ dan wafernya di permukaan bola yang sama, tebalnya **persis rata**. ¦ If the source and the wafers lie on the same sphere, the thickness is **exactly even**.
. **Asumsi:** sumber datar kecil yang menyinggung bola berjari-jari $r_0$ itu. ¦ **Assumption:** a small flat source tangent to that sphere of radius $r_0$.
. Tali busur dari sumber ke titik mana pun membuat sudut yang sama dengan kedua jari-jari, jadi $\theta = \phi$, dan panjangnya $d = 2r_0\cos\phi$. $\frac{\cos\phi\cos\theta}{d^2} = \frac{\cos^2\phi}{4r_0^2\cos^2\phi} = \frac{1}{4r_0^2}$. $\blacksquare$ ¦ The chord from the source to any point makes equal angles with both radii, so $\theta = \phi$, and its length is $d = 2r_0\cos\phi$. $\frac{\cos\phi\cos\theta}{d^2} = \frac{\cos^2\phi}{4r_0^2\cos^2\phi} = \frac{1}{4r_0^2}$. $\blacksquare$
. **Batas berlakunya:** wafernya sendiri datar, jadi ratanya hanya di pusat tiap wafer. ¦ **Where it stops:** the wafers themselves are flat, so it is exact only at the centre of each.
}
# Bayangan ¦ Shadows
. Di dasar lubang hanya sebagian langit yang terlihat. Atom yang datang miring menempel di dinding atas, dan mulutnya lama-lama tertutup. ¦ From the bottom of a hole only part of the sky is visible. Atoms arriving at a slant stick to the upper walls, and the mouth slowly closes.
{= Fluks dengan sebaran kosinus masuk ke celah panjang selebar $w$ sedalam $H$. Berapa bagian yang sampai ke tengah dasar untuk $\frac Hw = 1$ dan 5? ¦ A flux with a cosine spread enters a long gap of width $w$ and depth $H$. What share reaches the middle of the bottom for $\frac Hw = 1$ and 5?
. Untuk celah panjang fluks dari sudut $\theta$ ke garis tegak menyumbang $\frac12\cos\theta\,d\theta$, jadi $\sin\theta_m = \frac{w/2}{\sqrt{H^2+w^2/4}}$: 45% dan **10%**. Karena itu lubang yang dalam diisi dengan CVD atau disepuh listrik, bukan dengan sputtering. ¦ For a long gap the flux from an angle $\theta$ to the normal contributes $\frac12\cos\theta\,d\theta$, so $\sin\theta_m = \frac{w/2}{\sqrt{H^2+w^2/4}}$: 45% and **10%**. That is why deep holes are filled by CVD or electroplating, not by sputtering.
}
# Tantangan ¦ Challenges
{ (Kenapa sputtering?) Logam campuran Al dengan 1% Cu. Tekanan uap Al jauh lebih besar dari Cu di suhu yang sama. Buktikan bahwa target sputtering, setelah sebentar, melepas atom dengan perbandingan **persis** bahannya walaupun hasil sputtering $S$ keduanya beda. ¦ (Why sputter?) An alloy of Al with 1% Cu. Al has a very different vapour pressure from Cu. Prove that a sputtering target, after a while, releases atoms in **exactly** the proportions of the bulk, although their sputter yields $S$ differ.
. Lapisan permukaannya tipis dan isinya $N_i$. $\frac{dN_i}{dt} = c_iR - S_i\theta_iJ$, dengan $R$ atom bulk yang tersingkap. Tunak: yang keluar, $S_i\theta_iJ$, sama dengan $c_iR$. $\blacksquare$ Yang sulit lepas menumpuk di permukaan sampai seimbang. Cairan mendidih mencampur diri, jadi ia nggak punya perlindungan ini. ¦ The surface layer is thin and holds $N_i$. $\frac{dN_i}{dt} = c_iR - S_i\theta_iJ$, with $R$ the bulk atoms uncovered. In steady state what leaves, $S_i\theta_iJ$, equals $c_iR$. $\blacksquare$ Whatever is hard to remove piles up at the surface until it balances. A boiling liquid keeps mixing, so it lacks this protection.
}
{ (Wafer yang melengkung) Film setebal $t_f$ dengan tegangan $\sigma$ melengkungkan wafer setebal $t_s$ dengan jari-jari $R$. Turunkan rumus Stoney $\sigma = \frac{Et_s^2}{6(1-\nu)Rt_f}$ dari keseimbangan momen. Hitung untuk $t_f = 0.5$ µm, $t_s = 775$ µm, $R = 50$ m ($E = 130$ GPa, $\nu = 0.28$). ¦ (The bent wafer) A film of thickness $t_f$ under stress $\sigma$ bends a wafer of thickness $t_s$ to a radius $R$. Derive Stoney's formula $\sigma = \frac{Et_s^2}{6(1-\nu)Rt_f}$ from the balance of moments. Work it out for $t_f = 0.5$ µm, $t_s = 775$ µm, $R = 50$ m ($E = 130$ GPa, $\nu = 0.28$).
. Film menarik dengan gaya $\sigma t_f$ per lebar di jarak $\frac{t_s}2$ dari bidang tengah: momennya $\frac{\sigma t_ft_s}2$. Pelat yang dilengkungkan ke dua arah melawan dengan $\frac{E}{1-\nu}\cdot\frac{t_s^3}{12R}$. Samakan. $\blacksquare$ 723 MPa. ¦ The film pulls with a force $\sigma t_f$ per width at a distance $\frac{t_s}2$ from the middle plane: a moment $\frac{\sigma t_ft_s}2$. A plate bent in both directions resists with $\frac{E}{1-\nu}\cdot\frac{t_s^3}{12R}$. Set them equal. $\blacksquare$ 723 MPa.
}
{ (Ambang sputtering) Ion Ar (40 u) menabrak atom Al (27 u) yang terikat 3.4 eV di permukaan. Berapa energi ion paling kecil yang bisa memindahkan 3.4 eV sekali tabrak? Kenapa ambang sungguhannya sekitar empat kali lebih besar? ¦ (The sputtering threshold) An Ar ion (40 u) hits an Al atom (27 u) bound by 3.4 eV at the surface. What is the least ion energy that can pass on 3.4 eV in one hit? Why is the true threshold about four times that?
. $\frac{4\cdot40\cdot27}{67^2} = 0.962$: 3.5 eV. Tapi atomnya terdorong ke **dalam**. Untuk keluar momentumnya harus dibalik oleh tumbukan berikutnya, dan setiap tumbukan memakan energi. ¦ $\frac{4\cdot40\cdot27}{67^2} = 0.962$: 3.5 eV. But the atom is pushed **inwards**. To leave, its momentum has to be turned around by further collisions, and each one costs energy.
}
? Sumber dijauhkan 2 kali. Laju di pusat wafer? ¦ The source is moved twice as far away. The rate at the wafer's centre?
+ Seperempat ¦ A quarter
- Setengah ¦ Half
- Seperenambelas ¦ A sixteenth
- Tetap ¦ Unchanged
^ $\frac1{h^2}$.
? Di $r = h$, tebal dari sumber datar kecil dibanding pusat? ¦ At $r = h$, the thickness from a small flat source against the centre?
+ 25%
- 50%
- 35%
- 71%
^ $2^{-2}$.
? Kenapa logam campuran lebih baik di-sputter? ¦ Why are alloys better sputtered?
+ Perbandingannya terjaga ¦ Their composition is preserved
- Lebih murni ¦ They come out purer
- Nggak perlu vakum ¦ No vacuum is needed
- Lebih rata di dasar lubang ¦ Holes are covered better
^ Lihat tantangan 1. ¦ See challenge 1.
? Tekanan argon di sputtering sekitar 0.5 Pa. $\lambda$-nya kira-kira? ¦ Argon in sputtering is at about 0.5 Pa. Its $\lambda$ is roughly?
+ 1 cm
- 1 m
- 1 µm
- 100 m
^ 6.8 mm di 1 Pa untuk N₂. Atomnya sempat bertumbukan beberapa kali. ¦ 6.8 mm at 1 Pa for N₂. The atoms do collide a few times.
? Lubang makin dalam dibanding lebarnya. Tebal di dasar? ¦ A hole gets deeper relative to its width. The thickness at its bottom?
+ Turun ¦ Falls
- Naik ¦ Rises
- Tetap ¦ Stays
- Sama dengan dinding ¦ Equals the walls
^ Langit yang terlihat makin sempit. ¦ It sees less of the sky.
? Wafer melengkung setelah pengendapan. Itu tanda? ¦ A wafer bends after deposition. That is a sign of?
+ Tegangan mekanik di film ¦ Mechanical stress in the film
- Film yang terlalu tipis ¦ Too thin a film
- Dopan yang salah ¦ The wrong dopant
- Tekanan uap ¦ Vapour pressure
^ Rumus Stoney membaca tegangannya. ¦ Stoney's formula reads the stress.
`),
];

export const FAB_PATTERN = [
lesson('fb-lito', 'fb-pola', 'Litografi ¦ Lithography', 'Mencetak garis yang lebih kecil dari panjang gelombangnya, dan batas yang nggak bisa ditawar. ¦ Printing lines smaller than the wavelength, and a limit that cannot be argued with.', String.raw`
. Lapisi wafer dengan **resist** yang peka cahaya, proyeksikan gambar masker yang diperkecil 4 kali, lalu cuci bagian yang kena (atau yang nggak kena) cahaya. Sisanya jadi pelindung untuk etsa. Litografi memakan sekitar sepertiga ongkos sebuah chip. ¦ Coat the wafer with light-sensitive **resist**, project an image of the mask shrunk 4 times, then wash away the part that saw light (or did not). What remains protects against the etch. Lithography takes about a third of the cost of a chip.
# Batas resolusi ¦ The resolution limit
{! Lensa ber-*numerical aperture* $NA = n\sin\theta$ nggak bisa mencetak garis dengan periode di bawah $\frac{\lambda}{2NA}$. Setengah periode terkecil: $0.25\frac\lambda{NA}$. ¦ A lens of numerical aperture $NA = n\sin\theta$ cannot print lines of a period below $\frac{\lambda}{2NA}$. The smallest half pitch: $0.25\frac\lambda{NA}$.
. **Asumsi:** satu paparan, resist linear, cahaya satu warna. ¦ **Assumption:** one exposure, a linear resist, light of one colour.
. Garis berperiode $p$ membelokkan cahaya ke orde $n\sin\theta_m = n\sin\theta_0 + \frac{m\lambda}p$. Gambar hanya punya kontras kalau **paling sedikit dua** orde masuk lensa dan berinterferensi: satu orde saja memberi terang yang rata. Yang terbaik: satu di tepi kiri lensa, satu di tepi kanan, $\frac\lambda p = 2NA$. $\blacksquare$ ¦ Lines of period $p$ send light into orders $n\sin\theta_m = n\sin\theta_0 + \frac{m\lambda}p$. The image has contrast only if **at least two** orders enter the lens and interfere: a single one gives even brightness. The best case has one at the left rim and one at the right, $\frac\lambda p = 2NA$. $\blacksquare$
. Ditulis $R = k_1\frac\lambda{NA}$ dengan $k_1 \ge 0.25$. ¦ This is written $R = k_1\frac\lambda{NA}$ with $k_1 \ge 0.25$.
. **Batas berlakunya:** dua paparan dengan resist yang mengeras di antaranya membagi periodenya. $k_1$ efektif di bawah 0.25 dibayar dengan langkah tambahan. ¦ **Where it stops:** two exposures with a hardened resist in between share the period. An effective $k_1$ below 0.25 is paid for with extra steps.
}
{= Setengah periode terkecil untuk ArF rendam (193 nm, $NA = 1.35$, air), dan EUV (13.5 nm, $NA = 0.33$)? ¦ The smallest half pitch of ArF immersion (193 nm, $NA = 1.35$, water), and of EUV (13.5 nm, $NA = 0.33$)?
. 35.7 dan 10.2 nm. Praktiknya $k_1 \approx 0.3$: sekitar 40 dan 13 nm. Air di antara lensa dan wafer membuat $NA > 1$ mungkin. ¦ 35.7 and 10.2 nm. In practice $k_1 \approx 0.3$: about 40 and 13 nm. Water between lens and wafer is what makes $NA > 1$ possible.
}
# Harga ketajaman ¦ The price of sharpness
{! Kedalaman fokusnya $\pm\frac{\lambda}{4n(1-\cos\theta)} \approx \pm\frac{n\lambda}{2NA^2}$. ¦ The depth of focus is $\pm\frac{\lambda}{4n(1-\cos\theta)} \approx \pm\frac{n\lambda}{2NA^2}$.
. **Asumsi:** kriteria Rayleigh, beda fase sinar tepi dan tengah paling banyak seperempat gelombang. ¦ **Assumption:** Rayleigh's criterion, a quarter wave at most between the rim ray and the central ray.
. Kalau wafer bergeser $z$, sinar tengah menempuh $nz$ lebih jauh dan sinar tepi $nz\cos\theta$. Bedanya $nz(1-\cos\theta) = \frac\lambda4$. Untuk sudut kecil $1-\cos\theta \approx \frac{\sin^2\theta}2$. $\blacksquare$ ¦ When the wafer moves by $z$, the central ray travels $nz$ farther and the rim ray $nz\cos\theta$. The difference is $nz(1-\cos\theta) = \frac\lambda4$. For small angles $1-\cos\theta \approx \frac{\sin^2\theta}2$. $\blacksquare$
. Resolusi membaik dengan $\frac1{NA}$, fokusnya memburuk dengan $\frac1{NA^2}$. ¦ Resolution improves as $\frac1{NA}$, focus worsens as $\frac1{NA^2}$.
. **Batas berlakunya:** penyinaran miring dengan dua orde yang simetris punya panjang jalan yang sama, dan fokusnya jauh lebih dalam untuk periode itu saja. ¦ **Where it stops:** with tilted illumination and two symmetric orders, both paths are equal, and the focus is far deeper for that one period.
}
{= Kedalaman fokus total untuk kedua mesin tadi? ¦ The total depth of focus of those two machines?
. ArF: $\theta = 69.6°$, $\frac{193}{2\cdot1.44\,(1-0.348)} = 103$ nm. EUV: 120 nm. Permukaan wafer 300 mm harus rata sampai 100 nm: seperti lapangan bola yang rata sampai 30 µm. Karena itu setiap lapisan dipoles dulu. ¦ ArF: $\theta = 69.6°$, $\frac{193}{2\cdot1.44\,(1-0.348)} = 103$ nm. EUV: 120 nm. A 300 mm wafer has to be flat to 100 nm: like a football pitch flat to 30 µm. That is why every layer is polished first.
}
& fb-lito Cahaya di wafer untuk garis berperiode 50 nm dengan EUV, tiga orde. Geser fokusnya. ¦ Light at the wafer for lines of 50 nm period in EUV, three orders. Move the focus.
# Tantangan ¦ Challenges
{ (Menghitung foton) EUV 30 mJ/cm² pada 13.5 nm. Berapa foton per nm²? Berapa persen simpangan dosis di petak $14\times14$ nm²? Kenapa ini nggak jadi masalah di 193 nm? ¦ (Counting photons) EUV at 30 mJ/cm² and 13.5 nm. How many photons per nm²? What percentage does the dose of a $14\times14$ nm² patch fluctuate by? Why was this no problem at 193 nm?
. Satu foton 91.8 eV: **20 per nm²**. $196\cdot20.4 = 4000$, $\frac{1}{\sqrt{4000}} = 1.6\%$. Kedengarannya kecil, tapi resistnya hanya menyerap sekitar seperlimanya, dan di antara miliaran lubang selalu ada yang 6 simpangan baku. Foton 193 nm 14 kali lebih lemah, jadi 14 kali lebih banyak. ¦ One photon has 91.8 eV: **20 per nm²**. $196\cdot20.4 = 4000$, $\frac{1}{\sqrt{4000}} = 1.6\%$. That sounds small, but the resist absorbs only about a fifth, and among billions of holes some are always 6 standard deviations off. A 193 nm photon is 14 times weaker, so there are 14 times as many.
}
{ (Fokus yang membalik) Tiga orde sama jauh: tengah beramplitudo $\frac12$, samping $\frac1\pi$. Buktikan intensitasnya $\frac14 + \frac2\pi\cos\varphi\cos\frac{2\pi x}p + \frac{4}{\pi^2}\cos^2\frac{2\pi x}p$ dengan $\varphi \approx \frac{\pi\lambda z}{p^2}$. Apa yang tercetak di $\varphi = \frac\pi2$? ¦ (Focus that inverts) Three orders: a central one of amplitude $\frac12$, side ones of $\frac1\pi$. Prove the intensity is $\frac14 + \frac2\pi\cos\varphi\cos\frac{2\pi x}p + \frac{4}{\pi^2}\cos^2\frac{2\pi x}p$ with $\varphi \approx \frac{\pi\lambda z}{p^2}$. What prints at $\varphi = \frac\pi2$?
. $\left|\frac12 + \frac2\pi e^{i\varphi}\cos\frac{2\pi x}p\right|^2$, dan fase samping $\frac{2\pi z}\lambda(1-\cos\theta) \approx \frac{\pi z}\lambda\left(\frac\lambda p\right)^2$. $\blacksquare$ Suku tengahnya hilang dan tersisa $\cos^2$: garis dengan **setengah** periode. Untuk $p = 50$ nm itu terjadi di 93 nm. ¦ $\left|\frac12 + \frac2\pi e^{i\varphi}\cos\frac{2\pi x}p\right|^2$, and the side phase is $\frac{2\pi z}\lambda(1-\cos\theta) \approx \frac{\pi z}\lambda\left(\frac\lambda p\right)^2$. $\blacksquare$ The middle term vanishes and $\cos^2$ is left: lines of **half** the period. For $p = 50$ nm that happens at 93 nm.
}
{ (Gelombang berdiri) Cahaya yang memantul dari wafer membuat pola terang gelap di dalam resist ($n = 1.7$). Berapa jarak gelapnya untuk 193 nm, dan bagaimana menghilangkannya dengan satu lapisan? ¦ (Standing waves) Light reflected by the wafer makes bright and dark bands inside the resist ($n = 1.7$). How far apart are the dark ones at 193 nm, and how does one extra layer remove them?
. $\frac\lambda{2n} = 57$ nm. Lapisan antipantul di bawah resist: setebal $\frac{\lambda}{4n_r}$ dengan $n_r = \sqrt{n_1n_2}$, kedua pantulannya berlawanan fase dan sama besar. ¦ $\frac\lambda{2n} = 57$ nm. An antireflection layer under the resist: $\frac{\lambda}{4n_r}$ thick with $n_r = \sqrt{n_1n_2}$, so that its two reflections are equal and opposite.
}
? $k_1 = 0.25$ berarti? ¦ $k_1 = 0.25$ means?
+ Batas teoretis satu paparan ¦ The theoretical limit of a single exposure
- Setengah dari batasnya ¦ Half of the limit
- Kedalaman fokus terbesar ¦ The largest depth of focus
- Kontras 25% ¦ 25% contrast
^ Dua orde di kedua tepi lensa. ¦ Two orders at opposite rims of the lens.
? $NA$ EUV naik dari 0.33 ke 0.55. Kedalaman fokusnya kira-kira? ¦ EUV goes from $NA$ 0.33 to 0.55. The depth of focus is about?
+ 0.36 kali ¦ 0.36 times
- 0.6 kali ¦ 0.6 times
- 1.7 kali ¦ 1.7 times
- 2.8 kali ¦ 2.8 times
^ $\left(\frac{0.33}{0.55}\right)^2$.
? Hanya satu orde yang masuk lensa. Yang terlihat di wafer? ¦ Only one order enters the lens. The wafer sees?
+ Terang yang rata ¦ Even brightness
- Garis yang tajam ¦ Sharp lines
- Garis yang terbalik ¦ Inverted lines
- Gelap ¦ Darkness
^ Nggak ada interferensi. ¦ There is no interference.
? Kenapa mesin EUV memakai cermin dan vakum? ¦ Why do EUV machines use mirrors and vacuum?
+ Semua bahan menyerap 13.5 nm, termasuk udara ¦ Everything absorbs 13.5 nm, air included
- Cermin lebih murah ¦ Mirrors are cheaper
- Supaya wafernya dingin ¦ To keep the wafer cool
- Lensa kaca terlalu berat ¦ Glass lenses are too heavy
^ Kaca pun gelap di sana. ¦ Even glass is black there.
? Dosis dinaikkan 4 kali. Derau fotonnya (relatif)? ¦ The dose is raised 4 times. The photon noise (relative)?
+ Setengah ¦ Halves
- Seperempat ¦ A quarter
- Dua kali ¦ Doubles
- Tetap ¦ Unchanged
^ $\frac{1}{\sqrt N}$, dibayar dengan 4 kali lebih lambat. ¦ $\frac{1}{\sqrt N}$, paid for by being 4 times slower.
? Periode terkecil untuk $\lambda = 193$ nm, $NA = 1.35$? ¦ The smallest period for $\lambda = 193$ nm, $NA = 1.35$?
+ 71.5 nm
- 143 nm
- 35.7 nm
- 193 nm
^ $\frac{\lambda}{2NA}$.
`),

lesson('fb-etsa', 'fb-pola', 'Etsa ¦ Etching', 'Menggali lurus ke bawah itu nggak alami. Kristal dan plasma membuatnya mungkin. ¦ Digging straight down is not natural. Crystals and plasmas make it possible.', String.raw`
. Cairan mengikis ke segala arah sama cepat. Di bawah tepi masker ia menggali ke samping sejauh ia menggali ke bawah. Untuk garis 20 nm sedalam 100 nm itu mustahil. ¦ A liquid eats equally fast in all directions. Under the edge of a mask it digs sideways as far as it digs down. For a 20 nm line, 100 nm deep, that is hopeless.
# Kristal yang memilih ¦ A crystal that chooses
{! KOH di wafer silikon (100) membuat dinding miring $\arctan\sqrt2 = 54.74°$. Lubang selebar $w$ berhenti sendiri di kedalaman $\frac w{\sqrt2}$. ¦ KOH on a (100) silicon wafer leaves walls sloping at $\arctan\sqrt2 = 54.74°$. An opening of width $w$ stops by itself at a depth $\frac w{\sqrt2}$.
. **Asumsi:** bidang (111) sama sekali nggak teretsa, dan maskernya sejajar arah [110]. ¦ **Assumption:** (111) planes do not etch at all, and the mask is aligned with [110].
. Sudut antara bidang adalah sudut antara garis normalnya: $\cos\theta = \frac{(1,0,0)\cdot(1,1,1)}{1\cdot\sqrt3} = \frac1{\sqrt3}$, jadi $\tan\theta = \sqrt2$. Dua dinding bertemu di tengah, $\frac w2$ dari tepi: dalamnya $\frac w2\tan\theta = \frac w{\sqrt2}$. $\blacksquare$ ¦ The angle between planes is the angle between their normals: $\cos\theta = \frac{(1,0,0)\cdot(1,1,1)}{1\cdot\sqrt3} = \frac1{\sqrt3}$, so $\tan\theta = \sqrt2$. The two walls meet in the middle, $\frac w2$ from the edge: a depth of $\frac w2\tan\theta = \frac w{\sqrt2}$. $\blacksquare$
. Atom di (111) terikat tiga tangan ke belakang, di (100) hanya dua. Bedanya di laju: sekitar 400 kali. ¦ An atom on (111) holds on with three bonds behind it, on (100) with only two. The difference in rate: about 400 times.
. **Batas berlakunya:** sudut luar (tonjolan) tetap terkikis dari bidang lain dan membulat. ¦ **Where it stops:** convex corners are still attacked along other planes and get rounded.
}
{= Lubang di membran: menembus 400 µm, dengan dasar 50 µm. Lebar maskernya? Waktunya di 1.4 µm per menit? ¦ A hole through 400 µm with a bottom of 50 µm. How wide must the mask be? How long at 1.4 µm a minute?
. $50 + 2\cdot\frac{400}{\tan\theta} = 50 + 400\sqrt2 = 616$ µm. 286 menit. Sensor tekanan dan akselerometer pertama dibuat begini. ¦ $50 + 2\cdot\frac{400}{\tan\theta} = 50 + 400\sqrt2 = 616$ µm. 286 minutes. The first pressure sensors and accelerometers were made this way.
}
# Plasma ¦ Plasma
. **Etsa ion reaktif**: gas seperti SF₆ atau HBr dipecah plasma menjadi atom yang lapar silikon, sementara medan listrik menembakkan ion **tegak lurus** ke wafer. Dasar lubang kena keduanya. Dindingnya tertutup polimer tipis yang nggak pernah kena ion. ¦ **Reactive ion etching**: a plasma breaks gases such as SF₆ or HBr into atoms hungry for silicon, while an electric field fires ions **straight down**. The bottom of a hole gets both. Its walls are covered by a thin polymer that no ion ever hits.
. **Anisotropi** $A_f = 1 - \frac{R_{samping}}{R_{bawah}}$: 0 untuk cairan, dekat 1 untuk plasma yang baik. ¦ **Anisotropy** $A_f = 1 - \frac{R_{side}}{R_{down}}$: 0 for liquids, near 1 for a good plasma.
{! Lapisan setebal $d$ dengan ketidakrataan tebal $\pm\delta$ dan laju $\pm\rho$ butuh waktu etsa sampai $\frac{(1+\delta)}{(1-\rho)}$ kali waktu nominal. Bahan di bawahnya, dengan selektivitas $S$, terkikis paling banyak $\frac dS\left[\frac{(1+\delta)(1+\rho)}{1-\rho} - (1-\delta)\right]$. ¦ A film of thickness $d$ with thickness spread $\pm\delta$ and rate spread $\pm\rho$ needs an etch of up to $\frac{(1+\delta)}{(1-\rho)}$ times the nominal time. The layer below, at selectivity $S$, loses at most $\frac dS\left[\frac{(1+\delta)(1+\rho)}{1-\rho} - (1-\delta)\right]$.
. **Asumsi:** kasus terburuk, dan ketidakrataan laju sama untuk kedua bahan. ¦ **Assumption:** worst case, with the same rate spread for both materials.
. Tempat paling lambat dan tebal: $\frac{d(1+\delta)}{r(1-\rho)}$. Selama itu tempat paling cepat dan tipis selesai di $\frac{d(1-\delta)}{r(1+\rho)}$, dan sisa waktunya menggali bahan bawah dengan laju $\frac{r(1+\rho)}S$. Kalikan. $\blacksquare$ ¦ The slowest, thickest place takes $\frac{d(1+\delta)}{r(1-\rho)}$. Meanwhile the fastest, thinnest place is done after $\frac{d(1-\delta)}{r(1+\rho)}$, and spends the rest digging into the layer below at a rate $\frac{r(1+\rho)}S$. Multiply. $\blacksquare$
. **Batas berlakunya:** mesin modern mendengarkan plasmanya: warna cahayanya berubah saat lapisan habis, dan etsanya pindah ke resep yang lebih selektif. ¦ **Where it stops:** modern tools listen to the plasma: its colour changes when the film is gone, and the etch switches to a more selective recipe.
}
{= Gerbang polisilikon 100 nm, $\delta = \rho = 5\%$, di atas oksida 2 nm. Selektivitas paling kecil supaya oksidanya hilang kurang dari 1 nm? ¦ A 100 nm polysilicon gate with $\delta = \rho = 5\%$ on 2 nm of oxide. The least selectivity for less than 1 nm of oxide loss?
. $\frac{1.05\cdot1.05}{0.95} - 0.95 = 0.2105$: 21 nm polisilikon "berlebih", jadi $S > 21$. Untuk oksida gerbang yang lebih tipis perlu ratusan. ¦ $\frac{1.05\cdot1.05}{0.95} - 0.95 = 0.2105$: 21 nm of "extra" polysilicon, so $S > 21$. Thinner gate oxides need hundreds.
}
& fb-etsa Bentuk lubang di bawah masker selebar 40 nm setelah etsa 100 nm. Geser anisotropinya. ¦ The shape of a hole under a 40 nm opening after etching 100 nm. Move the anisotropy.
# Tantangan ¦ Challenges
{ (Lubang yang makin lambat) Di lubang dalam, atom etsa memantul-mantul seperti gas molekuler. Peluang lolos sebuah celah $\approx\frac{1}{1+\frac{H}{2w}}$. Kalau lajunya sebanding peluang itu, buktikan $H + \frac{H^2}{4w} = r_0t$. Bandingkan waktu untuk lubang 1 µm dengan $w = 50$ dan 100 nm. ¦ (Holes that slow down) In a deep hole the etching atoms bounce like a molecular gas. The chance to get through a gap is $\approx\frac{1}{1+\frac{H}{2w}}$. With a rate proportional to that, prove $H + \frac{H^2}{4w} = r_0t$. Compare the time for a 1 µm hole with $w = 50$ and 100 nm.
. $\left(1+\frac H{2w}\right)dH = r_0dt$, integralkan. $\blacksquare$ $1 + 5 = 6$ lawan $1 + 2.5 = 3.5$: lubang sempit butuh 1.7 kali lebih lama, di wafer yang sama. Persamaannya kembar dengan Deal-Grove. ¦ $\left(1+\frac H{2w}\right)dH = r_0dt$, integrate. $\blacksquare$ $1 + 5 = 6$ against $1 + 2.5 = 3.5$: narrow holes take 1.7 times as long, on the same wafer. The equation is a twin of Deal-Grove.
}
{ (Berebut makanan) Laju etsa turun kalau lebih banyak silikon terbuka, karena atom etsanya habis: $R = \frac{R_0}{1+\beta A}$. Buktikan dari neraca atom. Kalau 10% terbuka memberi 500 nm/menit dan 30% memberi 400, berapa di 50%? ¦ (Sharing the food) The etch rate falls as more silicon is open, because the etching atoms run out: $R = \frac{R_0}{1+\beta A}$. Prove it from a balance of atoms. If 10% open gives 500 nm a minute and 30% gives 400, how much at 50%?
. Yang dibuat = yang dipompa + yang dimakan: $G = \frac n\tau + ckAn$, jadi $n = \frac{G\tau}{1+ck\tau A}$. $\blacksquare$ $\frac1R$ linear di $A$: $2.0\cdot10^{-3}$, $2.5\cdot10^{-3}$, jadi $3.0\cdot10^{-3}$: 333 nm/menit. Karena itu perancang chip diwajibkan menambah **pola kosong** supaya kepadatannya rata. ¦ Made = pumped away + eaten: $G = \frac n\tau + ckAn$, so $n = \frac{G\tau}{1+ck\tau A}$. $\blacksquare$ $\frac1R$ is linear in $A$: $2.0\cdot10^{-3}$, $2.5\cdot10^{-3}$, hence $3.0\cdot10^{-3}$: 333 nm a minute. That is why chip designers must add **dummy patterns** to even out the density.
}
{ (Proses Bosch) Lubang 100 µm digali dengan bergantian: etsa isotropik 0.5 µm, lalu lapisi dinding. Berapa siklus? Setiap siklus meninggalkan busur setengah lingkaran berjari-jari 0.25 µm di dinding (tinggi 0.5 µm). Berapa kali luas dindingnya bertambah? ¦ (The Bosch process) A 100 µm hole is dug by turns: an isotropic etch of 0.5 µm, then a coating of the walls. How many cycles? Every cycle leaves a half circle of radius 0.25 µm in the wall (0.5 µm high). By what factor does the wall area grow?
. 200 siklus. $\frac{\pi\cdot0.25}{0.5} = 1.57$ kali. Lubang seperti ini, diisi tembaga, menyambung chip yang ditumpuk (TSV). ¦ 200 cycles. $\frac{\pi\cdot0.25}{0.5} = 1.57$ times. Holes like these, filled with copper, connect stacked chips (TSVs).
}
? Etsa isotropik sedalam 200 nm. Garis di bawah masker menyusut berapa (kedua sisi)? ¦ An isotropic etch 200 nm deep. How much does a line under its mask shrink (both sides)?
+ 400 nm
- 200 nm
- 100 nm
- 0
^ 200 nm dari tiap sisi. ¦ 200 nm from each side.
? KOH lewat masker selebar 100 µm. Kedalaman maksimumnya? ¦ KOH through a 100 µm wide mask. The greatest depth?
+ 71 µm
- 100 µm
- 141 µm
- 50 µm
^ $\frac{w}{\sqrt2}$.
? Samping 5 nm/menit, bawah 100 nm/menit. $A_f$? ¦ Sideways 5 nm a minute, down 100 nm a minute. $A_f$?
+ 0.95
- 0.05
- 20
- 1.05
^ $1-\frac5{100}$.
? Kenapa dinding lubang plasma nggak ikut teretsa? ¦ Why do the walls of a plasma-etched hole survive?
+ Polimernya nggak pernah dibersihkan ion ¦ No ions clean off their polymer
- Dindingnya lebih dingin ¦ The walls are cooler
- Silikon di dinding lebih keras ¦ The silicon there is harder
- Atom etsa nggak bisa ke samping ¦ Etching atoms cannot move sideways
^ Ion datang tegak lurus. ¦ Ions arrive straight down.
? Selektivitas 50 dan etsa berlebih setara 30 nm. Lapisan bawah hilang? ¦ Selectivity 50 and an overetch worth 30 nm. The layer below loses?
+ 0.6 nm
- 30 nm
- 1.7 nm
- 1500 nm
^ $\frac{30}{50}$.
? Pola kosong (*dummy*) ditambahkan ke tata letak supaya? ¦ Dummy patterns are added to a layout to?
+ Etsa dan pemolesan lebih rata ¦ Even out etching and polishing
- Chipnya lebih cepat ¦ Make the chip faster
- Masker lebih murah ¦ Make masks cheaper
- Transistor cadangan tersedia ¦ Provide spare transistors
^ Laju bergantung kepadatan pola. ¦ Rates depend on pattern density.
`),
];
