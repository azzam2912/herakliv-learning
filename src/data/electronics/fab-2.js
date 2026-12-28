// Chip fabrication, part 2: vacuum, CVD, evaporation and sputtering, lithography, etching. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const FAB_FILMS = [
lesson('fb-vakum', 'fb-film', 'Vakum ¦ Vacuum', 'Bab ini menjelaskan mengapa hampir semua mesin pabrik chip bekerja di ruang hampa, dan menghitung seberapa rendah tekanannya harus dibuat. ¦ This chapter explains why almost every machine in a chip factory works in vacuum, and computes how low the pressure has to be.', String.raw`
. Misalkan kita ingin mengendapkan aluminium yang murni di sebuah wafer. Udara di sekitar kita menabrak setiap cm² permukaan sekitar $3\cdot10^{23}$ kali per detik. Kalau setiap molekulnya menempel, satu lapis atom sudah terbentuk dalam beberapa nanodetik, dan aluminiumnya bercampur oksigen. Udaranya harus dikeluarkan lebih dahulu. ¦ Suppose we want to deposit pure aluminium on a wafer. The air around us hits every cm² of surface about $3\cdot10^{23}$ times a second. If every molecule stuck, one atomic layer would form within a few nanoseconds, and the aluminium would be mixed with oxygen. The air has to be removed first.
: Tekanan $p$ ¦ Pressure $p$ :: gaya per luas yang diberikan gas ke dinding, dalam pascal (Pa). Tekanan udara biasa, 1 atm, adalah 101 325 Pa. ¦ the force per area that a gas exerts on a wall, in pascals (Pa). Ordinary air pressure, 1 atm, is 101,325 Pa.
: Vakum ¦ Vacuum :: gas yang tekanannya jauh di bawah 1 atm. Mesin pengendapan logam biasanya bekerja di sekitar $10^{-4}$ Pa atau lebih rendah. ¦ gas at a pressure far below 1 atm. Machines that deposit metal usually start from about $10^{-4}$ Pa or lower.
: Fluks $J$ ¦ Flux $J$ :: banyaknya molekul yang menabrak satu satuan luas per detik. ¦ the number of molecules that hit a unit area per second.
. Kita akan menghitung dua hal dari teori kinetik gas: seberapa sering permukaan tertabrak, dan seberapa jauh sebuah molekul terbang sebelum menabrak molekul lain. ¦ We will compute two things from the kinetic theory of gases: how often a surface is hit, and how far a molecule flies before it hits another.
# Seberapa sering permukaan tertabrak? ¦ How often is a surface hit?
{! Gas bertekanan $p$ dan bersuhu $T$ menabrak dinding dengan fluks $J = \frac{p}{\sqrt{2\pi mkT}}$, dengan $m$ massa satu molekul. ¦ A gas at pressure $p$ and temperature $T$ hits a wall with a flux $J = \frac{p}{\sqrt{2\pi mkT}}$, with $m$ the mass of one molecule.
. **Asumsi:** gasnya ideal dan setimbang, sehingga kecepatannya mengikuti distribusi Maxwell. ¦ **Assumption:** the gas is ideal and in equilibrium, so its velocities follow Maxwell's distribution.
. **Langkah 1: siapa yang sampai.** Dalam waktu $dt$, molekul dengan kecepatan $v_x > 0$ ke arah dinding sampai kalau jaraknya kurang dari $v_xdt$. Jadi $J = n\int_0^\infty v_xg(v_x)dv_x$, dengan $n$ banyaknya molekul per volume dan $g = \sqrt{\frac{m}{2\pi kT}}e^{-mv_x^2/2kT}$. ¦ **Step 1: who arrives.** Within a time $dt$, a molecule with velocity $v_x > 0$ towards the wall arrives if it is closer than $v_xdt$. So $J = n\int_0^\infty v_xg(v_x)dv_x$, with $n$ the number of molecules per volume and $g = \sqrt{\frac{m}{2\pi kT}}e^{-mv_x^2/2kT}$.
. **Langkah 2: hitung.** Integralnya $\sqrt{\frac{kT}{2\pi m}}$, dan hukum gas ideal memberi $n = \frac p{kT}$. Kalikan keduanya. $\blacksquare$ ¦ **Step 2: compute.** The integral is $\sqrt{\frac{kT}{2\pi m}}$, and the ideal gas law gives $n = \frac p{kT}$. Multiply the two. $\blacksquare$
. **Artinya.** Fluksnya sebanding dengan tekanan. Molekul yang ringan bergerak lebih cepat, sehingga lebih sering menabrak pada tekanan yang sama. ¦ **What it means.** The flux is proportional to the pressure. Light molecules move faster, so at the same pressure they hit more often.
. **Batas berlakunya:** berkas molekul dan plasma tidak mengikuti distribusi Maxwell, sehingga rumus ini tidak berlaku untuk keduanya. ¦ **Where it stops:** molecular beams and plasmas do not follow Maxwell's distribution, so the formula does not apply to them.
}
# Seberapa jauh sebuah molekul terbang? ¦ How far does a molecule fly?
: Lintasan bebas $\lambda$ ¦ Mean free path $\lambda$ :: jarak rata-rata yang ditempuh sebuah molekul di antara dua tumbukan. ¦ the mean distance a molecule covers between two collisions.
{! Lintasan bebas molekul gas adalah $\lambda = \frac{kT}{\sqrt2\,\pi d^2p}$, dengan $d$ garis tengah molekulnya. ¦ The mean free path of a gas molecule is $\lambda = \frac{kT}{\sqrt2\,\pi d^2p}$, with $d$ the diameter of a molecule.
. **Asumsi:** molekulnya seperti bola keras, dan gasnya hanya satu jenis. ¦ **Assumption:** the molecules are like hard spheres, and there is only one kind of gas.
. **Langkah 1: tabung yang disapu.** Dua molekul bertumbukan kalau jarak pusatnya kurang dari $d$. Jadi sebuah molekul menabrak semua molekul yang pusatnya berada di dalam tabung berpenampang $\pi d^2$ di sepanjang jalannya. Itu terjadi $n\pi d^2v_{rel}$ kali per detik. ¦ **Step 1: the tube that is swept.** Two molecules collide if their centres come closer than $d$. So a molecule hits every molecule whose centre lies in a tube of cross-section $\pi d^2$ along its path. That happens $n\pi d^2v_{rel}$ times a second.
. **Langkah 2: kecepatan relatifnya.** Molekul yang lain juga bergerak. Variansi kecepatan dua molekul yang bebas dijumlahkan, sehingga kecepatan relatifnya rata-rata $\sqrt2\,\bar v$, dengan $\bar v$ kecepatan rata-rata satu molekul. ¦ **Step 2: the relative velocity.** The other molecules move too. The variances of the velocities of two independent molecules add, so their relative speed is on average $\sqrt2\,\bar v$, with $\bar v$ the mean speed of one molecule.
. **Langkah 3.** $\lambda = \frac{\bar v}{n\pi d^2\sqrt2\,\bar v}$, dan $n = \frac p{kT}$. $\blacksquare$ ¦ **Step 3.** $\lambda = \frac{\bar v}{n\pi d^2\sqrt2\,\bar v}$, and $n = \frac p{kT}$. $\blacksquare$
. **Artinya.** Kalau tekanannya seribu kali lebih rendah, sebuah molekul terbang seribu kali lebih jauh tanpa tumbukan. ¦ **What it means.** At a thousand times lower pressure, a molecule flies a thousand times further without a collision.
. **Batas berlakunya:** kalau $\lambda$ lebih besar daripada ruangnya, molekul hanya bertumbukan dengan dinding. Gas itu lalu tidak lagi mengalir seperti air di dalam pipa. Keadaan ini disebut **aliran molekuler**. ¦ **Where it stops:** if $\lambda$ exceeds the size of the chamber, molecules collide only with the walls. The gas then no longer flows like water in a pipe. This is called **molecular flow**.
}
{= Sebuah ruang berisi nitrogen ($d = 0.37$ nm) pada 300 K dan $10^{-4}$ Pa. Berapa $\lambda$, dan berapa lama sampai satu lapis atom terbentuk, kalau permukaannya punya $10^{19}$ tempat per m² dan semua molekul menempel? ¦ A chamber contains nitrogen ($d = 0.37$ nm) at 300 K and $10^{-4}$ Pa. What is $\lambda$, and how long until one layer forms, if the surface has $10^{19}$ sites per m² and every molecule sticks?
. **Lintasan bebasnya.** $\lambda = 68$ m. Sebagai perbandingan, pada 1 atm hanya 66 nm. ¦ **The mean free path.** $\lambda = 68$ m. For comparison, at 1 atm it is only 66 nm.
. **Waktunya.** $J = 2.9\cdot10^{18}$ /m²s, sehingga $\frac{10^{19}}{2.9\cdot10^{18}}=3.5$ detik. ¦ **The time.** $J = 2.9\cdot10^{18}$ /m²s, so $\frac{10^{19}}{2.9\cdot10^{18}}=3.5$ seconds.
. **Artinya.** Untuk permukaan yang tetap bersih selama satu jam diperlukan tekanan sekitar $10^{-7}$ Pa. ¦ **What it means.** A surface that stays clean for an hour needs a pressure of about $10^{-7}$ Pa.
}
& fb-vakum Lintasan bebas dan waktu untuk satu lapis terhadap tekanan, dalam log₁₀. Geser suhu gasnya. ¦ The mean free path and the time for one layer against the pressure, as log₁₀. Slide the temperature of the gas.
# Memompa sebuah ruang ¦ Pumping a chamber
: Laju pompa $S$ ¦ Pumping speed $S$ :: volume gas yang dikeluarkan pompa per detik, dalam L/s, pada tekanan berapa pun. ¦ the volume of gas a pump removes per second, in L/s, at whatever pressure it finds.
. Karena pompa mengeluarkan volume dan bukan massa, makin rendah tekanannya, makin sedikit molekul yang keluar. Di ruang bervolume $V$ berlaku $V\frac{dp}{dt} = -Sp + Q$. Besaran $Q$, dalam Pa·L/s, adalah gas yang masuk lewat kebocoran dan yang terlepas dari dinding. ¦ Because a pump removes volume and not mass, the lower the pressure, the fewer molecules leave. In a chamber of volume $V$, $V\frac{dp}{dt} = -Sp + Q$. The quantity $Q$, in Pa·L/s, is the gas that enters through leaks and comes off the walls.
{= Sebuah ruang 100 liter dipompa dengan 50 L/s. Berapa lama dari 1 atm ke 1 Pa kalau tidak ada kebocoran? Berapa tekanan akhirnya kalau $Q = 0.05$ Pa·L/s? ¦ A 100 litre chamber is pumped at 50 L/s. How long does it take from 1 atm to 1 Pa without leaks? What is the final pressure if $Q = 0.05$ Pa·L/s?
. **Waktunya.** Tanpa $Q$ tekanannya turun secara eksponensial, sehingga $\frac VS\ln\frac{101\,325}1 = 2\cdot11.5 = 23$ s. ¦ **The time.** Without $Q$ the pressure falls exponentially, so $\frac VS\ln\frac{101\,325}1 = 2\cdot11.5 = 23$ s.
. **Tekanan akhirnya.** Tekanannya berhenti turun kalau $Sp=Q$, yaitu di $\frac QS = 10^{-3}$ Pa. ¦ **The final pressure.** The pressure stops falling when $Sp=Q$, that is at $\frac QS = 10^{-3}$ Pa.
. **Artinya.** Udara di dalam ruang itu habis dalam waktu kurang dari satu menit. Sesudahnya yang membatasi adalah kebocoran dan air yang menempel di dinding, yang terlepas pelan-pelan. ¦ **What it means.** The air in the chamber is gone in less than a minute. After that the limit is leaks and the water stuck to the walls, which comes off slowly.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Fluks ke permukaan ¦ Flux onto a surface | $\frac{p}{\sqrt{2\pi mkT}}$ |
| Lintasan bebas ¦ Mean free path | $\frac{kT}{\sqrt2\,\pi d^2p}$ |
| Waktu satu lapis ¦ Time for one layer | banyaknya tempat per luas dibagi $J$ ¦ the number of sites per area divided by $J$ |
| Tetapan waktu pemompaan ¦ Pumping time constant | $\frac VS$ |
| Tekanan akhir ¦ Final pressure | $\frac QS$ |
# Tantangan ¦ Challenges
{ **Leher botol.** Sebuah pompa berlaju $S_p$ tersambung ke ruang lewat pipa berkonduktansi $C$, yang mengalirkan gas sebesar $C\Delta p$. Buktikan bahwa laju efektif di ruang itu memenuhi $\frac1S = \frac1{S_p}+\frac1C$. Hitung untuk pompa 500 L/s dan pipa 200 L/s. ¦ **The bottleneck.** A pump of speed $S_p$ is connected to a chamber through a pipe of conductance $C$, which carries a gas flow $C\Delta p$. Prove that the effective speed at the chamber obeys $\frac1S = \frac1{S_p}+\frac1C$. Evaluate it for a 500 L/s pump and a 200 L/s pipe.
. **Langkah 1.** Alirannya sama di semua tempat: $Q = Sp = C(p-p_p) = S_pp_p$, dengan $p_p$ tekanan di pompanya. Jadi $p = \frac QC + p_p=\frac QC+\frac Q{S_p}$. Bagi dengan $Q$. $\blacksquare$ ¦ **Step 1.** The flow is the same everywhere: $Q = Sp = C(p-p_p) = S_pp_p$, with $p_p$ the pressure at the pump. So $p = \frac QC + p_p=\frac QC+\frac Q{S_p}$. Divide by $Q$. $\blacksquare$
. **Langkah 2: angkanya.** 143 L/s. Dengan pompa dua kali lebih besar hasilnya hanya 167 L/s, karena pipanya yang membatasi. ¦ **Step 2: the numbers.** 143 L/s. A pump twice as large gives only 167 L/s, because the pipe is the limit.
}
{ **Terbang lurus.** Buktikan bahwa bagian molekul yang menempuh jarak $L$ tanpa tumbukan adalah $e^{-L/\lambda}$. Pada tekanan berapa 99% atom logam terbang lurus sejauh 0.5 m? Pakai $\lambda$ nitrogen, yaitu 6.8 mm pada 1 Pa. ¦ **Flying straight.** Prove that the share of molecules that cover a distance $L$ without a collision is $e^{-L/\lambda}$. At which pressure do 99% of metal atoms fly straight for 0.5 m? Use the $\lambda$ of nitrogen, 6.8 mm at 1 Pa.
. **Langkah 1.** Peluang bertumbukan di jarak pendek $dx$ adalah $\frac{dx}\lambda$. Bagian yang masih terbang berubah sebagai $dP = -P\frac{dx}\lambda$, yang penyelesaiannya $e^{-x/\lambda}$. $\blacksquare$ ¦ **Step 1.** The chance to collide within a short distance $dx$ is $\frac{dx}\lambda$. The share still flying changes as $dP = -P\frac{dx}\lambda$, whose solution is $e^{-x/\lambda}$. $\blacksquare$
. **Langkah 2: angkanya.** $e^{-0.5/\lambda}=0.99$ memberi $\lambda = \frac{0.5}{0.01005} = 50$ m, yaitu pada $1.4\cdot10^{-4}$ Pa. ¦ **Step 2: the number.** $e^{-0.5/\lambda}=0.99$ gives $\lambda = \frac{0.5}{0.01005} = 50$ m, which is at $1.4\cdot10^{-4}$ Pa.
}
{ **Seberapa murni lapisannya?** Aluminium (rapat massa $2.7$ g/cm³, massa atom 27) diendapkan dengan laju 1 nm/s, sementara masih ada oksigen pada $10^{-4}$ Pa. Setiap molekul O₂ yang menabrak menempel. Berapa atom O untuk setiap atom Al? Apa dua cara untuk memperbaikinya? ¦ **How pure is the film?** Aluminium (density $2.7$ g/cm³, atomic mass 27) is deposited at 1 nm/s while oxygen at $10^{-4}$ Pa is still present. Every O₂ molecule that hits sticks. How many O atoms are there per Al atom? What are two ways to improve this?
. **Langkah 1: kedua fluksnya.** Aluminium: $6.0\cdot10^{19}$ atom /m²s. Oksigen: $2.7\cdot10^{18}$ molekul /m²s, masing-masing dua atom. ¦ **Step 1: the two fluxes.** Aluminium: $6.0\cdot10^{19}$ atoms /m²s. Oxygen: $2.7\cdot10^{18}$ molecules /m²s, two atoms each.
. **Langkah 2: perbandingannya.** $\frac{2\cdot2.7\cdot10^{18}}{6.0\cdot10^{19}}=$ **9%**. ¦ **Step 2: the ratio.** $\frac{2\cdot2.7\cdot10^{18}}{6.0\cdot10^{19}}=$ **9%**.
. **Artinya.** Yang menentukan hanya perbandingan kedua fluks itu. Jadi kita bisa menurunkan tekanannya, atau mengendapkan lebih cepat. ¦ **What it means.** Only the ratio of the two fluxes matters. So we can lower the pressure, or deposit faster.
}
? Tekanan sebuah gas turun 100 kali. Apa yang terjadi pada $\lambda$? ¦ The pressure of a gas falls 100 times. What happens to $\lambda$?
+ Naik 100 kali ¦ It rises 100 times
- Naik 10 kali ¦ It rises 10 times
- Turun 100 kali ¦ It falls 100 times
- Tetap ¦ It is unchanged
^ $\lambda$ sebanding dengan $\frac1p$. ¦ $\lambda$ is proportional to $\frac1p$.
? Satu lapis terbentuk dalam 2 detik pada $2\cdot10^{-4}$ Pa. Berapa lama pada $10^{-6}$ Pa? ¦ One layer forms in 2 seconds at $2\cdot10^{-4}$ Pa. How long does it take at $10^{-6}$ Pa?
+ 400 s
- 200 s
- 0.01 s
- 20 s
^ Fluksnya 200 kali lebih kecil. ¦ The flux is 200 times smaller.
? Hidrogen (massa 2) dan nitrogen (massa 28) punya tekanan dan suhu yang sama. Bagaimana fluks hidrogen dibandingkan dengan nitrogen? ¦ Hydrogen (mass 2) and nitrogen (mass 28) have the same pressure and temperature. How does the flux of hydrogen compare with that of nitrogen?
+ 3.7 kali lebih besar ¦ 3.7 times larger
- 14 kali lebih besar ¦ 14 times larger
- Sama ¦ The same
- 3.7 kali lebih kecil ¦ 3.7 times smaller
^ Fluksnya sebanding dengan $\frac1{\sqrt m}$, dan $\sqrt{\frac{28}2}=3.7$. ¦ The flux goes as $\frac1{\sqrt m}$, and $\sqrt{\frac{28}2}=3.7$.
? Pompa sebuah ruang 60 L ditutup, dan tekanannya naik 1 Pa per menit. Berapa $Q$? ¦ The pump of a 60 L chamber is closed off, and the pressure rises by 1 Pa a minute. What is $Q$?
+ 1 Pa·L/s
- 60 Pa·L/s
- $\frac1{60}$ Pa·L/s
- 3600 Pa·L/s
^ $Q=V\frac{dp}{dt}=60\cdot\frac1{60}$.
? Dari mana faktor $\sqrt2$ di rumus $\lambda$ berasal? ¦ Where does the factor $\sqrt2$ in the formula for $\lambda$ come from?
+ Dari gerak molekul-molekul lain ¦ From the motion of the other molecules
- Dari bentuk molekulnya ¦ From the shape of the molecules
- Dari dinding ruangnya ¦ From the walls of the chamber
- Dari suhu yang tidak merata ¦ From an uneven temperature
^ Kalau molekul lain diam, hasilnya $\frac{1}{n\pi d^2}$. ¦ If the other molecules were at rest, the result would be $\frac{1}{n\pi d^2}$.
? Apa yang menentukan tekanan akhir sebuah ruang yang dipompa? ¦ What sets the final pressure of a chamber that is being pumped?
+ Gas yang masuk dibagi laju pompanya ¦ The gas load divided by the pumping speed
- Volume ruangnya ¦ The volume of the chamber
- Tekanan awalnya ¦ The initial pressure
- Bentuk ruangnya ¦ The shape of the chamber
^ Tekanan akhirnya $\frac QS$. Volume hanya menentukan berapa lama prosesnya. ¦ The final pressure is $\frac QS$. The volume only sets how long it takes.
`),

lesson('fb-cvd', 'fb-film', 'CVD ¦ Chemical vapour deposition', 'Bab ini menjelaskan bagaimana gas yang bereaksi di permukaan panas membentuk lapisan padat, dan apa yang menentukan kecepatannya. ¦ This chapter explains how gases that react on a hot surface form a solid film, and what sets the speed.', String.raw`
. [Oksidasi](#/electronics/lessons/fb-oksida) hanya bisa membuat SiO₂, dan hanya di atas silikon. Chip memerlukan banyak lapisan lain, misalnya silikon polikristal untuk gerbang, nitrida untuk pelindung, dan tungsten untuk sambungan. Lapisan itu harus dibawa dari luar. ¦ [Oxidation](#/electronics/lessons/fb-oksida) can make only SiO₂, and only on silicon. A chip needs many other layers, for example polycrystalline silicon for gates, nitride for protection and tungsten for contacts. Those layers must be brought in from outside.
: CVD (chemical vapour deposition) :: pengendapan lapisan padat dari gas yang bereaksi atau terurai di permukaan wafer yang panas. ¦ the deposition of a solid film from gases that react or decompose on the hot surface of a wafer.
: Silikon polikristal ¦ Polycrystalline silicon :: silikon yang terdiri dari banyak kristal kecil dengan arah yang berbeda-beda, bukan satu kristal utuh. ¦ silicon made of many small crystals with different orientations rather than one single crystal.
. Contohnya, silana SiH₄ yang dialirkan di atas wafer 620 °C terurai menjadi silikon polikristal dan hidrogen. Karena reaksinya terjadi **di permukaan**, lapisannya mengikuti bentuk permukaan itu, termasuk dinding lubang. ¦ For example, silane, SiH₄, flowing over a wafer at 620 °C decomposes into polycrystalline silicon and hydrogen. Because the reaction happens **at the surface**, the film follows the shape of that surface, including the walls of holes.
# Dua hambatan yang seri ¦ Two resistances in series
. Untuk membentuk lapisan, molekul gas harus melewati dua tahap. Ia harus sampai ke permukaan, dan ia harus bereaksi di sana. Tahap yang lebih lambat menentukan kecepatannya. ¦ To form a film, a gas molecule has to pass two stages. It has to reach the surface, and it has to react there. The slower stage sets the speed.
: Lapisan batas ¦ Boundary layer :: lapisan gas yang hampir diam di atas permukaan wafer. Molekul melewatinya dengan difusi. ¦ the layer of almost stagnant gas above the surface of a wafer. Molecules cross it by diffusion.
{! Laju tumbuh lapisan adalah $R = \frac{C_g}{N}\cdot\frac{k_sh}{k_s+h}$. Di sini $C_g$ konsentrasi gas sumber, $N$ banyaknya atom per volume lapisan, $k_s$ tetapan laju reaksi di permukaan, dan $h$ koefisien pengangkutan gas. ¦ The growth rate of the film is $R = \frac{C_g}{N}\cdot\frac{k_sh}{k_s+h}$. Here $C_g$ is the concentration of the source gas, $N$ the number of atoms per volume of film, $k_s$ the rate constant of the surface reaction, and $h$ the gas transport coefficient.
. **Asumsi:** laju reaksinya sebanding dengan konsentrasi di permukaan, dan gas sumbernya tidak habis di sepanjang wafer. ¦ **Assumption:** the reaction rate is proportional to the concentration at the surface, and the source gas does not run out along the wafer.
. **Langkah 1: dua aliran yang sama.** Dalam keadaan tunak yang sampai sama banyak dengan yang bereaksi: $h(C_g-C_s) = k_sC_s$, dengan $C_s$ konsentrasi di permukaan. Jadi $C_s = \frac{hC_g}{h+k_s}$. ¦ **Step 1: two equal flows.** In the steady state as much arrives as reacts: $h(C_g-C_s) = k_sC_s$, with $C_s$ the concentration at the surface. So $C_s = \frac{hC_g}{h+k_s}$.
. **Langkah 2: menjadi kecepatan.** Alirannya $k_sC_s$ atom per luas per detik. Bagi dengan $N$. $\blacksquare$ ¦ **Step 2: turn it into a speed.** The flow is $k_sC_s$ atoms per area per second. Divide by $N$. $\blacksquare$
. **Artinya.** Ini model Deal-Grove tanpa difusi lewat oksida. $k_s = k_0e^{-E_a/kT}$ naik sangat cepat dengan suhu, sedangkan $h$ hampir tetap. Pada suhu rendah lajunya karena itu **dibatasi reaksi**, $R\approx\frac{C_g}Nk_s$. Pada suhu tinggi lajunya **dibatasi pengangkutan**, $R\approx\frac{C_g}Nh$. ¦ **What it means.** This is the Deal-Grove model without the diffusion through the oxide. $k_s = k_0e^{-E_a/kT}$ rises very fast with temperature, while $h$ is almost constant. At low temperature the rate is therefore **reaction-limited**, $R\approx\frac{C_g}Nk_s$. At high temperature it is **transport-limited**, $R\approx\frac{C_g}Nh$.
. **Batas berlakunya:** pada tekanan yang tinggi reaksinya juga bisa terjadi di dalam gasnya. Yang jatuh ke wafer lalu adalah butiran, bukan lapisan yang rata. ¦ **Where it stops:** at high pressure the reaction can also happen in the gas itself. What lands on the wafer is then grains, not an even film.
}
& fb-cvd Laju tumbuh terhadap suhu, sebagai log₁₀ dan relatif. Geser koefisien pengangkutan $h$. ¦ The growth rate against temperature, as a relative log₁₀. Slide the transport coefficient $h$.
{= Sebuah reaksi punya $k_s = 10^7e^{-1.9\text{ eV}/kT}$ cm/s dan $h = 1$ cm/s. Pada suhu berapa keduanya sama? Seberapa peka lajunya terhadap suhu pada 800 °C? ¦ A reaction has $k_s = 10^7e^{-1.9\text{ eV}/kT}$ cm/s and $h = 1$ cm/s. At which temperature are the two equal? How sensitive is the rate to temperature at 800 °C?
. **Suhu peralihannya.** $T = \frac{1.9}{k\ln10^7} = 1368$ K, yaitu 1095 °C. ¦ **The transition.** $T = \frac{1.9}{k\ln10^7} = 1368$ K, which is 1095 °C.
. **Pada 800 °C.** $k_s = 0.012$ cm/s, jauh di bawah $h$, sehingga lajunya dibatasi reaksi. Perubahan relatifnya $\frac{E_a}{kT^2} = 1.9\%$ **per derajat**. ¦ **At 800 °C.** $k_s = 0.012$ cm/s, far below $h$, so the rate is reaction-limited. Its relative change is $\frac{E_a}{kT^2} = 1.9\%$ **per degree**.
. **Artinya.** Supaya tebal lapisannya merata, suhu tungkunya harus sama sampai pecahan derajat. ¦ **What it means.** For an even film the temperature of the furnace must be uniform to a fraction of a degree.
}
# Mengapa tekanannya dibuat rendah? ¦ Why use low pressure?
{! Kalau tekanan total diturunkan dari 1 atm ke 100 Pa dengan aliran massa yang sama, $h$ naik sekitar 1000 kali, sedangkan tebal lapisan batasnya tetap. ¦ If the total pressure is lowered from 1 atm to 100 Pa at the same mass flow, $h$ rises by about 1000, while the thickness of the boundary layer stays the same.
. **Asumsi:** di atas wafer ada lapisan gas diam setebal $\delta$, dan molekul melewatinya dengan difusi. ¦ **Assumption:** above the wafer lies a stagnant gas layer of thickness $\delta$, and molecules cross it by diffusion.
. **Langkah 1: difusinya.** $h = \frac{D_g}\delta$, dan menurut teori kinetik $D_g \approx \frac13\lambda\bar v$. [Lintasan bebas](#/electronics/lessons/fb-vakum) $\lambda$ sebanding dengan $\frac1p$, sehingga $D_g$ juga. ¦ **Step 1: diffusion.** $h = \frac{D_g}\delta$, and by kinetic theory $D_g \approx \frac13\lambda\bar v$. The [mean free path](#/electronics/lessons/fb-vakum) $\lambda$ goes as $\frac1p$, so $D_g$ does too.
. **Langkah 2: lapisan batasnya.** Mekanika fluida memberi $\delta \propto \sqrt{\frac{\mu x}{\rho u}}$, dengan $\mu$ viskositas, $x$ jarak dari tepi, $\rho$ rapat gas, dan $u$ kecepatannya. $\rho$ turun 1000 kali, tetapi untuk aliran massa yang sama $u$ naik 1000 kali. Jadi $\delta$ tetap. $\blacksquare$ ¦ **Step 2: the boundary layer.** Fluid mechanics gives $\delta \propto \sqrt{\frac{\mu x}{\rho u}}$, with $\mu$ the viscosity, $x$ the distance from the edge, $\rho$ the density of the gas and $u$ its velocity. $\rho$ falls 1000 times, but for the same mass flow $u$ rises 1000 times. So $\delta$ is unchanged. $\blacksquare$
. **Artinya.** Pengangkutannya menjadi begitu cepat sehingga hanya reaksinya yang membatasi. Laju reaksi tidak bergantung pada bentuk ruangnya. Karena itu 150 wafer bisa berdiri rapat di satu tabung dan semuanya memperoleh lapisan yang sama. Cara ini disebut **LPCVD** (low-pressure CVD). ¦ **What it means.** Transport becomes so fast that only the reaction is the limit. A reaction rate does not depend on the geometry of the chamber. So 150 wafers can stand close together in one tube and all get the same film. This is called **LPCVD** (low-pressure CVD).
. **Batas berlakunya:** tekanan parsial gas sumbernya harus tetap sama. Kalau gas itu juga diencerkan 1000 kali, lajunya ikut turun. ¦ **Where it stops:** the partial pressure of the source gas must stay the same. If that gas is also diluted 1000 times, the rate falls with it.
}
: Epitaksi ¦ Epitaxy :: pertumbuhan lapisan yang melanjutkan susunan kristal wafer di bawahnya, sehingga hasilnya tetap satu kristal. ¦ the growth of a film that continues the crystal arrangement of the wafer beneath, so that the result is still one crystal.
{= Silikon ditumbuhkan secara epitaksi pada 1200 °C dengan $k_s = 3.2$ cm/s, $h = 1$ cm/s, dan $C_g = 2\cdot10^{16}$ /cm³. Berapa laju tumbuhnya, dengan $N = 5\cdot10^{22}$ /cm³? ¦ Silicon is grown by epitaxy at 1200 °C with $k_s = 3.2$ cm/s, $h = 1$ cm/s and $C_g = 2\cdot10^{16}$ /cm³. What is the growth rate, with $N = 5\cdot10^{22}$ /cm³?
. **Lajunya.** $\frac{3.2}{4.2} = 0.76$ cm/s, dikalikan $\frac{C_g}N=4\cdot10^{-7}$: 3.0 nm/s, atau 0.18 µm per menit. ¦ **The rate.** $\frac{3.2}{4.2} = 0.76$ cm/s, times $\frac{C_g}N=4\cdot10^{-7}$: 3.0 nm/s, or 0.18 µm a minute.
. **Artinya.** $h$ lebih kecil daripada $k_s$, sehingga terutama pengangkutannya yang membatasi. Suhunya boleh berbeda beberapa derajat, tetapi aliran gasnya harus merata. ¦ **What it means.** $h$ is smaller than $k_s$, so transport is the main limit. The temperature may vary by a few degrees, but the gas flow must be even.
}
# Satu lapis atom setiap kali ¦ One atomic layer at a time
: ALD (atomic layer deposition) :: cara yang membagi reaksinya menjadi dua gas yang dialirkan bergantian. Setiap gas hanya bereaksi sampai permukaannya penuh, lalu berhenti sendiri. ¦ a method that splits the reaction into two gases supplied in turn. Each gas reacts only until the surface is full, and then stops by itself.
. Satu siklus ALD karena itu selalu menambah tebal yang sama, sekitar 0.1 nm, di semua tempat yang bisa dicapai gasnya. Tebalnya diatur dengan menghitung siklus, bukan dengan mengukur waktu. Oksida gerbang HfO₂ dibuat dengan cara ini. ¦ One ALD cycle therefore always adds the same thickness, about 0.1 nm, everywhere the gas can reach. The thickness is set by counting cycles, not by timing. HfO₂ gate oxides are made this way.
# Ringkasan ¦ Summary
| Cara ¦ Method | Yang membatasi ¦ The limit | Yang harus merata ¦ What must be even |
| CVD suhu tinggi ¦ High-temperature CVD | pengangkutan $h$ ¦ transport $h$ | aliran gas ¦ gas flow |
| LPCVD | reaksi $k_s$ ¦ reaction $k_s$ | suhu ¦ temperature |
| ALD | banyaknya siklus ¦ number of cycles | hampir tidak ada ¦ almost nothing |
. Laju tumbuhnya selalu $R = \frac{C_g}{N}\cdot\frac{k_sh}{k_s+h}$. ¦ The growth rate is always $R = \frac{C_g}{N}\cdot\frac{k_sh}{k_s+h}$.
# Tantangan ¦ Challenges
{ **Dasar sebuah celah.** Di celah selebar $w$ dan sedalam $H$, gas berdifusi (koefisien $D$) sambil bereaksi di kedua dindingnya (tetapan $k_s$). Abaikan reaksi di dasarnya. Buktikan bahwa konsentrasi di kedalaman $x$ sebanding dengan $\cosh\frac{H-x}\ell$, dengan $\ell = \sqrt{\frac{Dw}{2k_s}}$. Berapa perbandingan tebal lapisan di dasar dan di mulutnya untuk $H = \ell$? ¦ **The bottom of a trench.** In a trench of width $w$ and depth $H$, gas diffuses (coefficient $D$) while reacting on both walls (constant $k_s$). Neglect the reaction at the bottom. Prove that the concentration at depth $x$ is proportional to $\cosh\frac{H-x}\ell$, with $\ell = \sqrt{\frac{Dw}{2k_s}}$. What is the ratio of film thickness at the bottom to that at the mouth for $H = \ell$?
. **Langkah 1: neraca di sebuah irisan.** Yang masuk dikurangi yang keluar lewat difusi harus sama dengan yang bereaksi di kedua dinding: $Dw\frac{d^2C}{dx^2} = 2k_sC$. ¦ **Step 1: the balance of a slice.** What enters minus what leaves by diffusion must equal what reacts on both walls: $Dw\frac{d^2C}{dx^2} = 2k_sC$.
. **Langkah 2: syarat di dasar.** Tidak ada aliran lewat dasarnya, sehingga $\frac{dC}{dx}=0$ di $x=H$. Penyelesaian yang memenuhinya adalah $\cosh\frac{H-x}\ell$. $\blacksquare$ ¦ **Step 2: the condition at the bottom.** Nothing flows through the bottom, so $\frac{dC}{dx}=0$ at $x=H$. The solution that satisfies this is $\cosh\frac{H-x}\ell$. $\blacksquare$
. **Langkah 3: perbandingannya.** $\frac{1}{\cosh1} = 65\%$. ¦ **Step 3: the ratio.** $\frac{1}{\cosh1} = 65\%$.
. **Artinya.** Supaya lebih merata, suhunya diturunkan sehingga $k_s$ mengecil dan $\ell$ membesar. Harganya adalah laju yang lebih lambat. ¦ **What it means.** To make it more even, lower the temperature, so that $k_s$ shrinks and $\ell$ grows. The price is a slower rate.
}
{ **Gas yang habis di jalan.** Di tabung yang panjang gas sumbernya makin berkurang: $C = C_0e^{-z/L}$. Reaksinya punya $E_a = 1.6$ eV pada 900 K. Berapa derajat suhunya harus naik setiap jarak $0.1L$ supaya laju tumbuhnya tetap sama? ¦ **A gas that runs out.** Along a long tube the source gas is used up: $C = C_0e^{-z/L}$. The reaction has $E_a = 1.6$ eV at 900 K. By how many degrees must the temperature rise over every distance $0.1L$ to keep the growth rate the same?
. **Langkah 1: kepekaan reaksinya.** $\frac{d\ln k_s}{dT} = \frac{E_a}{kT^2} = \frac{1.6}{8.617\cdot10^{-5}\cdot8.1\cdot10^5} = 0.0229$ /K. ¦ **Step 1: the sensitivity of the reaction.** $\frac{d\ln k_s}{dT} = \frac{E_a}{kT^2} = \frac{1.6}{8.617\cdot10^{-5}\cdot8.1\cdot10^5} = 0.0229$ /K.
. **Langkah 2: samakan.** Dalam jarak $0.1L$ konsentrasinya turun dengan faktor $e^{-0.1}$, sehingga $k_s$ harus naik $e^{0.1}$. Diperlukan $\frac{0.1}{0.0229} = 4.4$ K. ¦ **Step 2: balance the two.** Over $0.1L$ the concentration falls by a factor $e^{-0.1}$, so $k_s$ must rise by $e^{0.1}$. That takes $\frac{0.1}{0.0229} = 4.4$ K.
. **Artinya.** Tungku LPCVD memang diatur sehingga suhunya naik sedikit di sepanjang tabung. ¦ **What it means.** LPCVD furnaces are indeed set so that the temperature rises slightly along the tube.
}
{ **Menutup sebuah celah.** ALD menambah 0.1 nm per siklus di semua permukaan. Berapa siklus yang diperlukan untuk mengisi celah selebar 12 nm, dan berapa lama kalau satu siklus 4 detik? Mengapa celah yang lebih lebar di tengah daripada di mulutnya meninggalkan rongga? ¦ **Closing a gap.** ALD adds 0.1 nm per cycle on every surface. How many cycles does it take to fill a gap 12 nm wide, and how long at 4 seconds a cycle? Why does a gap that is wider in the middle than at its mouth keep a void?
. **Langkah 1.** Kedua dindingnya tumbuh dan bertemu di tengah, masing-masing 6 nm: 60 siklus, yaitu 4 menit. ¦ **Step 1.** Both walls grow and meet in the middle, 6 nm each: 60 cycles, which is 4 minutes.
. **Langkah 2.** Kalau mulutnya lebih sempit, mulutnya tertutup lebih dahulu, dan gasnya tidak bisa masuk lagi. Karena itu lubang dibuat sedikit menyempit ke bawah. ¦ **Step 2.** If the mouth is narrower, it closes first, and no more gas can enter. This is why holes are made slightly narrower towards the bottom.
}
? Sebuah proses CVD punya $k_s \ll h$. Apa yang terutama menentukan lajunya? ¦ A CVD process has $k_s \ll h$. What mainly sets its rate?
+ Suhunya ¦ The temperature
- Kecepatan aliran gasnya ¦ The speed of the gas flow
- Bentuk ruangnya ¦ The shape of the chamber
- Tebal lapisan batasnya ¦ The thickness of the boundary layer
^ Lajunya dibatasi reaksi, dan $k_s$ sangat bergantung pada suhu. ¦ The rate is reaction-limited, and $k_s$ depends strongly on temperature.
? $k_s = 3h$. Berapa bagian dari laju terbesar yang diizinkan pengangkutan? ¦ $k_s = 3h$. What share is this of the largest rate that transport allows?
+ 75%
- 25%
- 33%
- 100%
^ $\frac{k_s}{k_s+h}=\frac34$.
? Pada suhu rendah kita menggambar logaritma laju tumbuh terhadap $\frac1T$. Apa yang diberikan kemiringannya? ¦ At low temperature we plot the logarithm of the growth rate against $\frac1T$. What does the slope give?
+ Energi aktivasi reaksinya ¦ The activation energy of the reaction
- Koefisien difusi gasnya ¦ The diffusion coefficient of the gas
- Rapat massa lapisannya ¦ The density of the film
- Tekanan ruangnya ¦ The pressure in the chamber
^ $\ln R = -\frac{E_a}{kT}$ ditambah sebuah tetapan. ¦ $\ln R = -\frac{E_a}{kT}$ plus a constant.
? Berapa tebal lapisan setelah 300 siklus ALD dengan 0.09 nm per siklus? ¦ How thick is a film after 300 cycles of ALD at 0.09 nm per cycle?
+ 27 nm
- 2.7 nm
- 270 nm
- 90 nm
^ $300\cdot0.09$.
? Mengapa LPCVD bisa mengerjakan 150 wafer yang berdiri rapat? ¦ Why can LPCVD process 150 wafers standing close together?
+ Karena pengangkutan gasnya tidak lagi membatasi lajunya ¦ Because gas transport no longer limits the rate
- Karena suhunya tidak penting ¦ Because the temperature does not matter
- Karena tidak memerlukan pompa ¦ Because it needs no pump
- Karena reaksinya lebih cepat di ruang hampa ¦ Because the reaction is faster in vacuum
^ $h \gg k_s$ di semua wafer, sehingga jarak di antara wafer tidak berpengaruh. ¦ $h \gg k_s$ on every wafer, so the distance between wafers has no effect.
? Di sebuah celah $\ell$ dibuat 3 kali $H$. Berapa perbandingan tebal di dasar dan di mulutnya? ¦ In a trench $\ell$ is made 3 times $H$. What is the ratio of thickness at the bottom to that at the mouth?
+ 95%
- 33%
- 65%
- 75%
^ $\frac{1}{\cosh(1/3)}$.
`),

lesson('fb-tabur', 'fb-film', 'Evaporasi dan sputtering ¦ Evaporation and sputtering', 'Bab ini menjelaskan dua cara mengendapkan logam di ruang hampa, dan menghitung seberapa merata tebalnya di seluruh wafer dan di dalam lubang. ¦ This chapter explains two ways to deposit metal in vacuum, and computes how even its thickness is across a wafer and inside a hole.', String.raw`
. Kawat di sebuah chip terbuat dari logam. Banyak logam tidak punya gas yang cocok untuk [CVD](#/electronics/lessons/fb-cvd). Untuk logam seperti itu atomnya dipindahkan langsung dari sepotong logam ke wafer, lewat ruang hampa. ¦ The wires on a chip are made of metal. Many metals have no gas suitable for [CVD](#/electronics/lessons/fb-cvd). For those, the atoms are moved directly from a piece of metal to the wafer, through vacuum.
: Evaporasi ¦ Evaporation :: logam dipanaskan di ruang hampa sampai menguap, lalu uapnya mengembun di wafer. ¦ a metal is heated in vacuum until it evaporates, and the vapour condenses on the wafer.
: Sputtering :: sepotong logam (**target**) ditembaki ion argon sampai atomnya terlepas dan terbang ke wafer. **Hasil sputtering** $S$ adalah rata-rata banyaknya atom yang terlepas untuk setiap ion. ¦ a piece of metal (the **target**) is bombarded with argon ions until its atoms are knocked off and fly to the wafer. The **sputter yield** $S$ is the mean number of atoms knocked off per ion.
. Di kedua cara itu atomnya terbang hampir lurus dan menempel di tempat jatuhnya, tanpa reaksi kimia. Tebal lapisannya karena itu bergantung pada geometri: jarak dan sudut dari sumbernya. ¦ In both methods the atoms fly almost straight and stick where they land, without a chemical reaction. The thickness of the film therefore depends on geometry: the distance and the angle from the source.
# Tebal di seluruh wafer ¦ Thickness across the wafer
{! Sebuah sumber datar yang kecil, pada jarak $h$ di bawah pusat wafer, memberi tebal $\frac{t(r)}{t(0)} = \left(1+\frac{r^2}{h^2}\right)^{-2}$ pada jarak $r$ dari pusat. Sebuah sumber titik memberi $\left(1+\frac{r^2}{h^2}\right)^{-3/2}$. ¦ A small flat source, at a distance $h$ below the centre of the wafer, gives the thickness $\frac{t(r)}{t(0)} = \left(1+\frac{r^2}{h^2}\right)^{-2}$ at a distance $r$ from the centre. A point source gives $\left(1+\frac{r^2}{h^2}\right)^{-3/2}$.
. **Asumsi:** atomnya tidak bertumbukan di jalan, dan semuanya menempel di tempat jatuhnya. ¦ **Assumption:** the atoms do not collide on the way, and all of them stick where they land.
. **Langkah 1: tiga pengaruh geometri.** Lihat sebuah titik berjarak $d$ dari sumbernya, dengan $d^2 = h^2+r^2$. Sumber datar terlihat lebih kecil dari samping, sehingga fluksnya sebanding dengan $\cos\phi$, dengan $\phi$ sudut dari garis tegak sumber. Fluksnya tersebar sebagai $\frac1{d^2}$. Di wafer fluks itu jatuh miring, yang memberi faktor $\cos\theta$. Jadi $t \propto \frac{\cos\phi\cos\theta}{d^2}$. ¦ **Step 1: three effects of geometry.** Look at a point at a distance $d$ from the source, with $d^2 = h^2+r^2$. A flat source looks smaller from the side, so its flux goes as $\cos\phi$, with $\phi$ the angle from the normal of the source. The flux spreads as $\frac1{d^2}$. At the wafer it lands at a slant, which gives a factor $\cos\theta$. So $t \propto \frac{\cos\phi\cos\theta}{d^2}$.
. **Langkah 2: masukkan sudutnya.** Wafernya sejajar dengan sumbernya, sehingga $\phi = \theta$ dan $\cos\theta = \frac hd$. Hasilnya $t \propto \frac{h^2}{d^4}$. Sumber titik tidak punya faktor $\cos\phi$, sehingga $t\propto\frac h{d^3}$. Bagi dengan nilainya di $r=0$. $\blacksquare$ ¦ **Step 2: insert the angles.** The wafer is parallel to the source, so $\phi = \theta$ and $\cos\theta = \frac hd$. The result is $t \propto \frac{h^2}{d^4}$. A point source has no factor $\cos\phi$, so $t\propto\frac h{d^3}$. Divide by the value at $r=0$. $\blacksquare$
. **Artinya.** Tepi wafer selalu lebih tipis daripada pusatnya. Bedanya mengecil kalau sumbernya dijauhkan, tetapi lajunya juga turun. ¦ **What it means.** The edge of the wafer is always thinner than its centre. The difference shrinks when the source is moved away, but the rate falls too.
. **Batas berlakunya:** target sputtering biasanya selebar wafer. Target seperti itu setara dengan banyak sumber kecil. Kalau semuanya dijumlahkan, tepi wafernya jauh lebih merata. ¦ **Where it stops:** a sputtering target is usually as wide as the wafer. Such a target is equivalent to many small sources. When all are added, the edge of the wafer is far more even.
}
{= Sebuah sumber datar berada 60 cm di bawah wafer 300 mm. Berapa persen tepinya lebih tipis? Berapa jarak yang diperlukan supaya bedanya hanya 1%? ¦ A flat source lies 60 cm below a 300 mm wafer. By what percentage is the edge thinner? Which distance makes the difference only 1%?
. **Di 60 cm.** $r=15$ cm, sehingga $(1+0.0625)^{-2} = 0.886$. Tepinya 11% lebih tipis. ¦ **At 60 cm.** $r=15$ cm, so $(1+0.0625)^{-2} = 0.886$. The edge is 11% thinner.
. **Untuk 1%.** $h = \frac{15}{\sqrt{0.99^{-1/2}-1}} = 211$ cm. ¦ **For 1%.** $h = \frac{15}{\sqrt{0.99^{-1/2}-1}} = 211$ cm.
. **Artinya.** Ruang hampa setinggi itu mahal dan lambat. Lebih mudah memutar wafernya, atau memakai susunan di bukti berikut. ¦ **What it means.** A vacuum chamber that tall is expensive and slow. It is easier to rotate the wafers, or to use the arrangement of the next proof.
}
& fb-tabur Tebal lapisan terhadap jarak dari pusat wafer. Geser tinggi sumbernya. ¦ Film thickness against the distance from the centre of the wafer. Slide the height of the source.
{! Kalau sumber datar yang kecil dan wafer-wafernya berada di permukaan **bola** yang sama, tebalnya **sama** di semua wafer. ¦ If a small flat source and the wafers lie on the surface of the same **sphere**, the thickness is **the same** on all wafers.
. **Asumsi:** sumbernya menyinggung bola itu, yang berjari-jari $r_0$. ¦ **Assumption:** the source is tangent to that sphere, whose radius is $r_0$.
. **Langkah 1: kedua sudutnya sama.** Garis dari sumber ke sebuah titik di bola dan kedua jari-jari ke ujungnya membentuk segitiga sama kaki. Jadi $\theta = \phi$, dan panjang garis itu $d = 2r_0\cos\phi$. ¦ **Step 1: the two angles are equal.** The line from the source to a point on the sphere and the two radii to its ends form an isosceles triangle. So $\theta = \phi$, and the length of the line is $d = 2r_0\cos\phi$.
. **Langkah 2.** $\frac{\cos\phi\cos\theta}{d^2} = \frac{\cos^2\phi}{4r_0^2\cos^2\phi} = \frac{1}{4r_0^2}$, sama untuk semua titik. $\blacksquare$ ¦ **Step 2.** $\frac{\cos\phi\cos\theta}{d^2} = \frac{\cos^2\phi}{4r_0^2\cos^2\phi} = \frac{1}{4r_0^2}$, the same for every point. $\blacksquare$
. **Artinya.** Karena itu mesin evaporasi menempatkan wafernya di sebuah kubah yang berputar. ¦ **What it means.** This is why evaporation machines hold the wafers in a rotating dome.
. **Batas berlakunya:** wafernya sendiri datar, sehingga hasil ini tepat hanya di pusat setiap wafer. ¦ **Where it stops:** the wafers themselves are flat, so the result is exact only at the centre of each wafer.
}
# Bayangan di dalam lubang ¦ Shadows inside a hole
. Dari dasar sebuah lubang yang dalam, hanya sebagian kecil arah yang terbuka ke atas. Atom yang datang dari arah miring menempel di dinding bagian atas. Dasarnya memperoleh sedikit logam, dan mulut lubangnya lama-lama tertutup. ¦ From the bottom of a deep hole only a small range of directions is open to the top. Atoms arriving at a slant stick to the upper walls. The bottom gets little metal, and the mouth of the hole slowly closes.
{= Fluks dengan sebaran kosinus, seperti yang datang dari target yang lebar, masuk ke celah panjang selebar $w$ dan sedalam $H$. Berapa bagian yang sampai ke tengah dasarnya untuk $\frac Hw = 1$ dan 5? ¦ A flux with a cosine spread, like that from a wide target, enters a long gap of width $w$ and depth $H$. What share reaches the middle of the bottom for $\frac Hw = 1$ and 5?
. **Bagian dari setiap arah.** Untuk celah yang panjang, fluks dari sudut $\theta$ terhadap garis tegak menyumbang $\frac12\cos\theta\,d\theta$. ¦ **The share from each direction.** For a long gap the flux from an angle $\theta$ to the vertical contributes $\frac12\cos\theta\,d\theta$.
. **Jumlahkan sampai sudut terbuka.** Hasilnya $\sin\theta_m = \frac{w/2}{\sqrt{H^2+w^2/4}}$, yaitu 45% dan **10%**. ¦ **Add up to the open angle.** The result is $\sin\theta_m = \frac{w/2}{\sqrt{H^2+w^2/4}}$, which is 45% and **10%**.
. **Artinya.** Lubang yang dalam karena itu diisi dengan CVD atau dengan penyepuhan listrik, bukan dengan sputtering biasa. ¦ **What it means.** Deep holes are therefore filled by CVD or electroplating, not by ordinary sputtering.
}
# Ringkasan ¦ Summary
| Susunan ¦ Arrangement | Tebal ¦ Thickness |
| Sumber datar kecil ¦ Small flat source | $\left(1+\frac{r^2}{h^2}\right)^{-2}$ |
| Sumber titik ¦ Point source | $\left(1+\frac{r^2}{h^2}\right)^{-3/2}$ |
| Sumber dan wafer di satu bola ¦ Source and wafers on one sphere | sama di mana-mana ¦ the same everywhere |
| Dasar celah panjang ¦ Bottom of a long gap | $\frac{w/2}{\sqrt{H^2+w^2/4}}$ |
# Tantangan ¦ Challenges
{ **Mengapa logam campuran di-sputter?** Tekanan uap aluminium jauh berbeda dari tekanan uap tembaga pada suhu yang sama. Buktikan bahwa target sputtering dari aluminium dengan 1% tembaga, setelah beberapa waktu, melepaskan atom dengan perbandingan yang **sama** dengan bahannya, walaupun hasil sputtering $S$ keduanya berbeda. ¦ **Why are alloys sputtered?** The vapour pressure of aluminium is very different from that of copper at the same temperature. Prove that a sputtering target of aluminium with 1% copper, after some time, releases atoms in the **same** proportions as the material, although their sputter yields $S$ differ.
. **Langkah 1: neraca lapisan permukaan.** Sebut $N_i$ banyaknya atom jenis $i$ di lapisan permukaan yang tipis, $\theta_i$ bagiannya di sana, $c_i$ bagiannya di dalam bahan, $J$ fluks ion, dan $R$ laju atom yang tersingkap dari dalam. Maka $\frac{dN_i}{dt} = c_iR - S_i\theta_iJ$. ¦ **Step 1: the balance of the surface layer.** Let $N_i$ be the number of atoms of kind $i$ in the thin surface layer, $\theta_i$ their share there, $c_i$ their share in the bulk, $J$ the ion flux, and $R$ the rate at which atoms are uncovered from below. Then $\frac{dN_i}{dt} = c_iR - S_i\theta_iJ$.
. **Langkah 2: keadaan tunak.** $N_i$ berhenti berubah kalau yang keluar, $S_i\theta_iJ$, sama dengan $c_iR$. Jadi yang keluar sebanding dengan $c_i$. $\blacksquare$ ¦ **Step 2: the steady state.** $N_i$ stops changing when what leaves, $S_i\theta_iJ$, equals $c_iR$. So what leaves is proportional to $c_i$. $\blacksquare$
. **Artinya.** Atom yang sulit terlepas menumpuk di permukaan sampai jumlahnya mengimbangi. Logam cair yang menguap terus tercampur, sehingga tidak punya mekanisme ini. ¦ **What it means.** Atoms that are hard to remove pile up at the surface until their number makes up for it. A boiling liquid metal keeps mixing, so it does not have this mechanism.
}
{ **Wafer yang melengkung.** Sebuah lapisan setebal $t_f$ dengan tegangan mekanik $\sigma$ melengkungkan wafer setebal $t_s$ menjadi busur berjari-jari $R$. Turunkan rumus Stoney $\sigma = \frac{Et_s^2}{6(1-\nu)Rt_f}$ dari keseimbangan momen, dengan $E$ modulus elastis dan $\nu$ rasio Poisson wafer. Hitung untuk $t_f = 0.5$ µm, $t_s = 775$ µm, $R = 50$ m, $E = 130$ GPa, dan $\nu = 0.28$. ¦ **The bent wafer.** A film of thickness $t_f$ with a mechanical stress $\sigma$ bends a wafer of thickness $t_s$ into an arc of radius $R$. Derive Stoney's formula $\sigma = \frac{Et_s^2}{6(1-\nu)Rt_f}$ from the balance of moments, with $E$ the elastic modulus and $\nu$ the Poisson ratio of the wafer. Evaluate it for $t_f = 0.5$ µm, $t_s = 775$ µm, $R = 50$ m, $E = 130$ GPa and $\nu = 0.28$.
. **Langkah 1: momen dari lapisannya.** Lapisan itu menarik dengan gaya $\sigma t_f$ per satuan lebar, pada jarak $\frac{t_s}2$ dari bidang tengah wafer. Momennya $\frac{\sigma t_ft_s}2$. ¦ **Step 1: the moment of the film.** The film pulls with a force $\sigma t_f$ per unit width, at a distance $\frac{t_s}2$ from the middle plane of the wafer. Its moment is $\frac{\sigma t_ft_s}2$.
. **Langkah 2: momen dari wafernya.** Pelat yang dilengkungkan ke dua arah melawan dengan momen $\frac{E}{1-\nu}\cdot\frac{t_s^3}{12R}$ per satuan lebar. Samakan keduanya. $\blacksquare$ ¦ **Step 2: the moment of the wafer.** A plate bent in both directions resists with a moment $\frac{E}{1-\nu}\cdot\frac{t_s^3}{12R}$ per unit width. Set the two equal. $\blacksquare$
. **Langkah 3: angkanya.** 723 MPa. ¦ **Step 3: the number.** 723 MPa.
}
{ **Ambang sputtering.** Sebuah ion argon (massa 40) menabrak atom aluminium (massa 27) yang terikat 3.4 eV di permukaan. Berapa energi ion terkecil yang bisa memindahkan 3.4 eV dalam satu tumbukan? Mengapa ambang yang sebenarnya sekitar empat kali lebih besar? ¦ **The sputtering threshold.** An argon ion (mass 40) hits an aluminium atom (mass 27) bound by 3.4 eV at the surface. What is the smallest ion energy that can transfer 3.4 eV in one collision? Why is the true threshold about four times larger?
. **Langkah 1.** Bagian energi terbesar yang bisa dipindahkan, seperti di bab [implantasi](#/electronics/lessons/fb-implan), adalah $\frac{4\cdot40\cdot27}{67^2} = 0.962$. Jadi diperlukan 3.5 eV. ¦ **Step 1.** The largest share of energy that can be transferred, as in the chapter on [implantation](#/electronics/lessons/fb-implan), is $\frac{4\cdot40\cdot27}{67^2} = 0.962$. So 3.5 eV are needed.
. **Langkah 2.** Tetapi ion datang dari atas, sehingga atomnya terdorong ke **dalam**. Supaya keluar, momentumnya harus dibalik oleh tumbukan berikutnya, dan setiap tumbukan mengurangi energinya. ¦ **Step 2.** But the ion comes from above, so the atom is pushed **inwards**. To leave, its momentum must be reversed by further collisions, and each of them costs energy.
}
? Sebuah sumber dijauhkan dua kali dari wafer. Apa yang terjadi pada laju di pusat wafer? ¦ A source is moved twice as far from the wafer. What happens to the rate at the centre of the wafer?
+ Menjadi seperempat ¦ It falls to a quarter
- Menjadi setengah ¦ It halves
- Menjadi seperenam belas ¦ It falls to a sixteenth
- Tetap ¦ It is unchanged
^ Di pusat $t\propto\frac1{h^2}$. ¦ At the centre $t\propto\frac1{h^2}$.
? Berapa tebal lapisan di $r = h$ dibandingkan dengan pusatnya, untuk sumber datar yang kecil? ¦ How thick is the film at $r = h$ compared with the centre, for a small flat source?
+ 25%
- 50%
- 35%
- 71%
^ $(1+1)^{-2}$.
? Mengapa logam campuran lebih baik diendapkan dengan sputtering daripada evaporasi? ¦ Why is an alloy better deposited by sputtering than by evaporation?
+ Karena perbandingan unsurnya terjaga ¦ Because the proportions of its elements are preserved
- Karena hasilnya lebih murni ¦ Because the result is purer
- Karena tidak memerlukan ruang hampa ¦ Because it needs no vacuum
- Karena dasar lubangnya lebih tertutup ¦ Because it covers the bottom of holes better
^ Permukaan targetnya menyesuaikan diri sampai yang keluar sama dengan bahannya. ¦ The surface of the target adjusts until what leaves matches the bulk.
? Tekanan argon saat sputtering sekitar 0.5 Pa. Kira-kira berapa lintasan bebasnya? ¦ The argon pressure during sputtering is about 0.5 Pa. What is the mean free path, roughly?
+ 1 cm
- 1 m
- 1 µm
- 100 m
^ Untuk nitrogen 6.8 mm pada 1 Pa. Atom logamnya karena itu sempat bertumbukan beberapa kali di jalan. ¦ For nitrogen it is 6.8 mm at 1 Pa. So the metal atoms do collide a few times on the way.
? Sebuah lubang dibuat makin dalam dibandingkan dengan lebarnya. Apa yang terjadi pada tebal logam di dasarnya? ¦ A hole is made deeper relative to its width. What happens to the thickness of metal at its bottom?
+ Tebalnya turun ¦ It falls
- Tebalnya naik ¦ It rises
- Tebalnya tetap ¦ It stays the same
- Tebalnya sama dengan di dinding ¦ It equals that on the walls
^ Makin sedikit arah yang terbuka dari dasar lubang itu. ¦ Fewer directions are open from the bottom of the hole.
? Sebuah wafer melengkung setelah lapisannya diendapkan. Tanda apa itu? ¦ A wafer bends after a film is deposited. What is that a sign of?
+ Tegangan mekanik di dalam lapisannya ¦ Mechanical stress in the film
- Lapisan yang terlalu tipis ¦ A film that is too thin
- Dopan yang salah ¦ The wrong dopant
- Tekanan uap yang terlalu tinggi ¦ Too high a vapour pressure
^ Rumus Stoney menghitung tegangan itu dari kelengkungannya. ¦ Stoney's formula computes that stress from the curvature.
`),
];

export const FAB_PATTERN = [
lesson('fb-lito', 'fb-pola', 'Litografi ¦ Lithography', 'Bab ini menjelaskan bagaimana pola dipindahkan ke wafer dengan cahaya, dan membuktikan seberapa kecil garis yang bisa dicetak. ¦ This chapter explains how a pattern is transferred to a wafer with light, and proves how small a line can be printed.', String.raw`
. Semua bab sebelumnya bekerja di seluruh permukaan wafer sekaligus. Supaya terbentuk transistor, setiap lapisan harus punya **pola**: di sini ada, di sana tidak. Pola itu dicetak dengan cahaya, mirip dengan mencetak foto dari sebuah film. ¦ All earlier chapters worked on the whole surface of the wafer at once. To form transistors, each layer needs a **pattern**: here something, there nothing. That pattern is printed with light, much like printing a photograph from a film.
: Resist :: lapisan peka cahaya yang dioleskan di atas wafer. Setelah terkena cahaya, bagian itu menjadi mudah larut (resist positif) atau justru sulit larut (resist negatif). ¦ a light-sensitive layer spread over the wafer. Where light hits it, it becomes easy to dissolve (positive resist) or hard to dissolve (negative resist).
: Masker ¦ Mask :: pelat dengan gambar pola yang akan dicetak, biasanya empat kali lebih besar daripada di wafernya. ¦ a plate that carries the pattern to be printed, usually four times larger than on the wafer.
. Urutannya sebagai berikut. Wafernya dilapisi resist. Sebuah lensa memproyeksikan gambar masker ke resist itu dan mengecilkannya empat kali. Bagian yang mudah larut dicuci. Resist yang tersisa lalu melindungi permukaan di bawahnya selama [etsa](#/electronics/lessons/fb-etsa) atau implantasi. ¦ The sequence is as follows. The wafer is coated with resist. A lens projects the image of the mask onto the resist and shrinks it four times. The parts that dissolve easily are washed away. The remaining resist then protects the surface beneath during [etching](#/electronics/lessons/fb-etsa) or implantation.
. Langkah ini diulang untuk setiap lapisan dan memakan sekitar sepertiga biaya sebuah chip. ¦ This is repeated for every layer and takes about a third of the cost of a chip.
# Batas ukuran garis ¦ The limit on line size
. Cahaya adalah gelombang, dan di celah yang sempit ia menyebar (difraksi). Pola garis yang rapat membelokkan cahaya ke beberapa arah tertentu, yang disebut **orde**. Lensa hanya menangkap orde yang sudutnya cukup kecil. ¦ Light is a wave, and it spreads at narrow openings (diffraction). A dense pattern of lines sends the light into a few definite directions, called **orders**. A lens catches only the orders whose angle is small enough.
: Numerical aperture $NA$ :: ukuran seberapa miring sinar yang masih ditangkap lensa: $NA = n\sin\theta$, dengan $\theta$ sudut terbesarnya dan $n$ indeks bias bahan di antara lensa dan wafer. ¦ a measure of how slanted a ray the lens still catches: $NA = n\sin\theta$, with $\theta$ the largest angle and $n$ the refractive index of the material between lens and wafer.
: Periode dan setengah periode ¦ Period and half pitch :: jarak dari satu garis ke garis berikutnya, dan setengahnya, yaitu lebar satu garis kalau garis dan celahnya sama lebar. ¦ the distance from one line to the next, and half of it, which is the width of a line when lines and gaps are equally wide.
{! Lensa dengan $NA = n\sin\theta$ dan cahaya berpanjang gelombang $\lambda$ tidak bisa mencetak garis berperiode di bawah $\frac{\lambda}{2NA}$. Setengah periode terkecilnya $0.25\frac\lambda{NA}$. ¦ A lens with $NA = n\sin\theta$ and light of wavelength $\lambda$ cannot print lines of a period below $\frac{\lambda}{2NA}$. The smallest half pitch is $0.25\frac\lambda{NA}$.
. **Asumsi:** hanya satu kali penyinaran, resistnya merespons cahaya secara linear, dan cahayanya satu warna. ¦ **Assumption:** a single exposure, a resist that responds linearly to light, and light of one colour.
. **Langkah 1: arah orde-ordenya.** Garis berperiode $p$ membelokkan cahaya yang datang dengan sudut $\theta_0$ ke arah $n\sin\theta_m = n\sin\theta_0 + \frac{m\lambda}p$, dengan $m$ bilangan bulat. ¦ **Step 1: the directions of the orders.** Lines of period $p$ send light arriving at an angle $\theta_0$ into the directions $n\sin\theta_m = n\sin\theta_0 + \frac{m\lambda}p$, with $m$ an integer.
. **Langkah 2: paling sedikit dua orde.** Gambar garis terbentuk karena orde-orde itu berinterferensi di wafer. Kalau hanya satu orde yang ditangkap lensa, terangnya sama di mana-mana dan tidak ada garis. ¦ **Step 2: at least two orders.** The image of the lines forms because the orders interfere at the wafer. If the lens catches only one, the brightness is the same everywhere and there are no lines.
. **Langkah 3: keadaan yang terbaik.** Dua orde yang bersebelahan berjarak $\frac\lambda p$ dalam $n\sin\theta$. Keduanya masih tertangkap kalau satu berada di tepi kiri lensa dan yang lain di tepi kanan, yaitu kalau $\frac\lambda p = 2NA$. $\blacksquare$ ¦ **Step 3: the best case.** Two neighbouring orders are $\frac\lambda p$ apart in $n\sin\theta$. Both are still caught if one lies at the left edge of the lens and the other at the right, that is if $\frac\lambda p = 2NA$. $\blacksquare$
. **Artinya.** Untuk garis yang lebih kecil diperlukan cahaya yang lebih pendek panjang gelombangnya atau lensa dengan $NA$ yang lebih besar. Industri menulis setengah periodenya sebagai $R = k_1\frac\lambda{NA}$, dengan $k_1 \ge 0.25$ sebagai ukuran seberapa dekat prosesnya dengan batas. ¦ **What it means.** Smaller lines need light of shorter wavelength or a lens with a larger $NA$. Industry writes the half pitch as $R = k_1\frac\lambda{NA}$, with $k_1 \ge 0.25$ as a measure of how close a process is to the limit.
. **Batas berlakunya:** polanya bisa dibagi menjadi dua penyinaran yang masing-masing lebih renggang, dengan langkah pengerasan atau etsa di antaranya. Hasilnya di bawah batas satu penyinaran, tetapi langkahnya lebih banyak. Cara ini disebut multi-patterning. ¦ **Where it stops:** the pattern can be split into two exposures that are each less dense, with a hardening or etching step in between. The result is below the limit of a single exposure, but it takes more steps. This is called multi-patterning.
}
{= Berapa setengah periode terkecil untuk mesin ArF rendam ($\lambda=193$ nm, $NA = 1.35$, dengan air di bawah lensanya)? Berapa untuk mesin EUV ($\lambda=13.5$ nm, $NA = 0.33$)? ¦ What is the smallest half pitch of an ArF immersion machine ($\lambda=193$ nm, $NA = 1.35$, with water under the lens)? And of an EUV machine ($\lambda=13.5$ nm, $NA = 0.33$)?
. **Hitungannya.** $0.25\frac\lambda{NA}$ memberi 35.7 nm dan 10.2 nm. ¦ **The calculation.** $0.25\frac\lambda{NA}$ gives 35.7 nm and 10.2 nm.
. **Dalam praktik.** Dengan $k_1 \approx 0.3$ hasilnya sekitar 40 nm dan 13 nm. ¦ **In practice.** With $k_1 \approx 0.3$ it is about 40 nm and 13 nm.
. **Artinya.** Di udara $NA$ tidak bisa melebihi 1. Air di antara lensa dan wafer menaikkan $n$ menjadi 1.44, dan itulah yang membuat 1.35 mungkin. EUV berarti extreme ultraviolet, cahaya dengan panjang gelombang yang mendekati sinar X. ¦ **What it means.** In air $NA$ cannot exceed 1. Water between lens and wafer raises $n$ to 1.44, which makes 1.35 possible. EUV stands for extreme ultraviolet, light whose wavelength is close to that of X-rays.
}
# Kedalaman fokus ¦ Depth of focus
. Kalau lebih banyak sinar miring ditangkap, garisnya lebih kecil. Tetapi sinar yang miring juga cepat menjadi kabur kalau jarak wafernya sedikit salah. ¦ Catching more slanted rays gives smaller lines. But slanted rays also blur quickly if the wafer is at a slightly wrong distance.
: Kedalaman fokus ¦ Depth of focus :: rentang jarak wafer tempat gambarnya masih cukup tajam. ¦ the range of wafer distances in which the image is still sharp enough.
{! Kedalaman fokusnya $\pm\frac{\lambda}{4n(1-\cos\theta)} \approx \pm\frac{n\lambda}{2NA^2}$. ¦ The depth of focus is $\pm\frac{\lambda}{4n(1-\cos\theta)} \approx \pm\frac{n\lambda}{2NA^2}$.
. **Asumsi:** gambarnya dianggap tajam selama sinar tepi dan sinar tengah berbeda paling banyak seperempat gelombang (kriteria Rayleigh). ¦ **Assumption:** the image counts as sharp as long as the rim ray and the central ray differ by at most a quarter wave (Rayleigh's criterion).
. **Langkah 1: beda jalannya.** Kalau wafernya bergeser sejauh $z$, sinar tengah menempuh lintasan optik $nz$ lebih jauh, dan sinar tepi $nz\cos\theta$. Bedanya $nz(1-\cos\theta)$. ¦ **Step 1: the difference in path.** When the wafer moves by $z$, the central ray travels an extra optical path $nz$, and the rim ray $nz\cos\theta$. The difference is $nz(1-\cos\theta)$.
. **Langkah 2: samakan dengan $\frac\lambda4$.** Untuk sudut yang kecil $1-\cos\theta \approx \frac{\sin^2\theta}2=\frac{NA^2}{2n^2}$, yang memberi bentuk kedua. $\blacksquare$ ¦ **Step 2: set it equal to $\frac\lambda4$.** For small angles $1-\cos\theta \approx \frac{\sin^2\theta}2=\frac{NA^2}{2n^2}$, which gives the second form. $\blacksquare$
. **Artinya.** Ukuran garis membaik sebagai $\frac1{NA}$, tetapi kedalaman fokusnya memburuk sebagai $\frac1{NA^2}$. ¦ **What it means.** The line size improves as $\frac1{NA}$, but the depth of focus worsens as $\frac1{NA^2}$.
. **Batas berlakunya:** kalau penyinarannya miring sehingga hanya dua orde yang simetris masuk, kedua jalannya sama panjang. Kedalaman fokusnya lalu jauh lebih besar, tetapi hanya untuk satu periode itu. ¦ **Where it stops:** with tilted illumination and only two symmetric orders entering, both paths are equally long. The depth of focus is then far larger, but only for that one period.
}
{= Berapa rentang fokus total kedua mesin di contoh sebelumnya? ¦ What is the total range of focus of the two machines of the previous example?
. **ArF rendam.** $\sin\theta=\frac{1.35}{1.44}$, sehingga $\theta = 69.6°$, dan $\frac{193}{2\cdot1.44\,(1-0.348)} = 103$ nm. ¦ **ArF immersion.** $\sin\theta=\frac{1.35}{1.44}$, so $\theta = 69.6°$, and $\frac{193}{2\cdot1.44\,(1-0.348)} = 103$ nm.
. **EUV.** 120 nm. ¦ **EUV.** 120 nm.
. **Artinya.** Di seluruh daerah yang disinari, permukaan wafernya harus rata sampai sekitar 100 nm. Karena itu setiap lapisan dipoles dahulu sebelum lapisan berikutnya dicetak. ¦ **What it means.** Over the whole exposed area the wafer has to be flat to about 100 nm. This is why every layer is polished before the next is printed.
}
& fb-lito Cahaya di wafer untuk garis berperiode 50 nm dengan EUV, yang dibentuk oleh tiga orde. Geser jarak fokusnya. ¦ Light at the wafer for lines of 50 nm period in EUV, formed by three orders. Slide the focus.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula |
| Numerical aperture | $NA=n\sin\theta$ |
| Periode terkecil ¦ Smallest period | $\frac\lambda{2NA}$ |
| Setengah periode ¦ Half pitch | $k_1\frac\lambda{NA}$, $k_1\ge0.25$ |
| Kedalaman fokus ¦ Depth of focus | $\pm\frac{n\lambda}{2NA^2}$ |
# Tantangan ¦ Challenges
{ **Menghitung foton.** Sebuah mesin EUV memakai dosis 30 mJ/cm² pada 13.5 nm. Berapa foton yang jatuh di setiap nm²? Berapa persen variasi dosis di petak $14\times14$ nm²? Mengapa hal ini tidak menjadi masalah pada 193 nm? ¦ **Counting photons.** An EUV machine uses a dose of 30 mJ/cm² at 13.5 nm. How many photons land on each nm²? By what percentage does the dose of a $14\times14$ nm² patch vary? Why was this no problem at 193 nm?
. **Langkah 1: fotonnya.** Satu foton berenergi $\frac{hc}\lambda=91.8$ eV, sehingga ada **20 foton per nm²**. ¦ **Step 1: the photons.** One photon has an energy $\frac{hc}\lambda=91.8$ eV, so there are **20 photons per nm²**.
. **Langkah 2: variasinya.** Petak itu menerima $196\cdot20.4 = 4000$ foton. Jumlahnya mengikuti distribusi Poisson, sehingga variasinya $\frac{1}{\sqrt{4000}} = 1.6\%$. ¦ **Step 2: the variation.** The patch receives $196\cdot20.4 = 4000$ photons. Their number follows a Poisson distribution, so it varies by $\frac{1}{\sqrt{4000}} = 1.6\%$.
. **Langkah 3: mengapa itu penting.** Resistnya hanya menyerap sekitar seperlima foton itu. Di antara miliaran lubang juga selalu ada yang meleset enam simpangan baku. Foton 193 nm berenergi 14 kali lebih kecil, sehingga pada dosis yang sama jumlahnya 14 kali lebih banyak. ¦ **Step 3: why it matters.** The resist absorbs only about a fifth of those photons. And among billions of holes there are always some that are off by six standard deviations. A 193 nm photon has 14 times less energy, so at the same dose there are 14 times as many.
}
{ **Fokus yang menggandakan garis.** Sebuah gambar terbentuk dari tiga orde: orde tengah beramplitudo $\frac12$, dan dua orde samping masing-masing $\frac1\pi$. Buktikan bahwa intensitasnya $\frac14 + \frac2\pi\cos\varphi\cos\frac{2\pi x}p + \frac{4}{\pi^2}\cos^2\frac{2\pi x}p$, dengan $\varphi \approx \frac{\pi\lambda z}{p^2}$ beda fase kalau fokusnya meleset $z$. Pola apa yang tercetak kalau $\varphi = \frac\pi2$? ¦ **Focus that doubles the lines.** An image is formed by three orders: a central one of amplitude $\frac12$, and two side orders of $\frac1\pi$ each. Prove that the intensity is $\frac14 + \frac2\pi\cos\varphi\cos\frac{2\pi x}p + \frac{4}{\pi^2}\cos^2\frac{2\pi x}p$, with $\varphi \approx \frac{\pi\lambda z}{p^2}$ the phase difference when the focus is off by $z$. Which pattern is printed at $\varphi = \frac\pi2$?
. **Langkah 1: jumlahkan amplitudonya.** Kedua orde samping bersama-sama memberi $\frac2\pi\cos\frac{2\pi x}p$, dengan fase tambahan $\varphi$. Intensitasnya $\left|\frac12 + \frac2\pi e^{i\varphi}\cos\frac{2\pi x}p\right|^2$, dan penguraiannya memberi rumus itu. ¦ **Step 1: add the amplitudes.** The two side orders together give $\frac2\pi\cos\frac{2\pi x}p$, with an extra phase $\varphi$. The intensity is $\left|\frac12 + \frac2\pi e^{i\varphi}\cos\frac{2\pi x}p\right|^2$, and expanding it gives the formula.
. **Langkah 2: fasenya.** $\varphi=\frac{2\pi z}\lambda(1-\cos\theta) \approx \frac{\pi z}\lambda\left(\frac\lambda p\right)^2$, karena $\sin\theta=\frac\lambda p$. $\blacksquare$ ¦ **Step 2: the phase.** $\varphi=\frac{2\pi z}\lambda(1-\cos\theta) \approx \frac{\pi z}\lambda\left(\frac\lambda p\right)^2$, since $\sin\theta=\frac\lambda p$. $\blacksquare$
. **Langkah 3: di $\varphi=\frac\pi2$.** Suku tengahnya hilang dan tersisa $\cos^2$, yaitu garis dengan **setengah** periode. Untuk $p = 50$ nm itu terjadi di $z=93$ nm. ¦ **Step 3: at $\varphi=\frac\pi2$.** The middle term vanishes and $\cos^2$ is left, which is lines of **half** the period. For $p = 50$ nm that happens at $z=93$ nm.
}
{ **Gelombang berdiri.** Cahaya yang dipantulkan wafer berinterferensi dengan cahaya yang datang, sehingga di dalam resist ($n = 1.7$) terbentuk lapisan terang dan gelap. Berapa jarak di antara dua lapisan gelap untuk 193 nm? Bagaimana satu lapisan tambahan bisa menghilangkannya? ¦ **Standing waves.** Light reflected by the wafer interferes with the incoming light, so bright and dark layers form inside the resist ($n = 1.7$). How far apart are two dark layers at 193 nm? How can one extra layer remove them?
. **Langkah 1.** Gelombang berdiri berulang setiap setengah panjang gelombang di dalam bahannya: $\frac\lambda{2n} = 57$ nm. ¦ **Step 1.** A standing wave repeats every half wavelength inside the material: $\frac\lambda{2n} = 57$ nm.
. **Langkah 2.** Letakkan lapisan antipantul di bawah resist, setebal $\frac{\lambda}{4n_r}$ dengan $n_r = \sqrt{n_1n_2}$, dengan $n_1$ dan $n_2$ indeks bias di atas dan di bawahnya. Pantulan dari permukaan atas dan bawahnya lalu sama besar dan berlawanan fase, sehingga saling menghapus. ¦ **Step 2.** Put an antireflection layer under the resist, of thickness $\frac{\lambda}{4n_r}$ with $n_r = \sqrt{n_1n_2}$, where $n_1$ and $n_2$ are the refractive indices above and below it. The reflections from its top and bottom are then equal in size and opposite in phase, so they cancel.
}
? Apa arti $k_1 = 0.25$? ¦ What does $k_1 = 0.25$ mean?
+ Batas teoretis untuk satu penyinaran ¦ The theoretical limit of a single exposure
- Setengah dari batas teoretisnya ¦ Half of the theoretical limit
- Kedalaman fokus yang terbesar ¦ The largest depth of focus
- Kontras sebesar 25% ¦ A contrast of 25%
^ Itu terjadi saat dua orde berada tepat di kedua tepi lensa. ¦ It occurs when two orders lie exactly at the two edges of the lens.
? $NA$ mesin EUV dinaikkan dari 0.33 menjadi 0.55. Kira-kira menjadi berapa kedalaman fokusnya? ¦ The $NA$ of an EUV machine is raised from 0.33 to 0.55. What becomes of its depth of focus, roughly?
+ 0.36 kali ¦ 0.36 times
- 0.6 kali ¦ 0.6 times
- 1.7 kali ¦ 1.7 times
- 2.8 kali ¦ 2.8 times
^ $\left(\frac{0.33}{0.55}\right)^2=0.36$.
? Hanya satu orde yang ditangkap lensa. Apa yang terlihat di wafer? ¦ The lens catches only one order. What appears on the wafer?
+ Terang yang sama di mana-mana ¦ The same brightness everywhere
- Garis yang tajam ¦ Sharp lines
- Garis yang terbalik ¦ Inverted lines
- Gelap ¦ Darkness
^ Tanpa orde kedua tidak ada interferensi. ¦ Without a second order there is no interference.
? Mengapa mesin EUV memakai cermin dan ruang hampa? ¦ Why do EUV machines use mirrors and vacuum?
+ Karena semua bahan, termasuk udara, menyerap cahaya 13.5 nm ¦ Because every material, air included, absorbs light of 13.5 nm
- Karena cermin lebih murah daripada lensa ¦ Because mirrors are cheaper than lenses
- Supaya wafernya tetap dingin ¦ To keep the wafer cool
- Karena lensa kaca terlalu berat ¦ Because glass lenses are too heavy
^ Kaca pun tidak tembus cahaya pada panjang gelombang itu. ¦ Even glass is opaque at that wavelength.
? Dosis cahayanya dinaikkan 4 kali. Apa yang terjadi pada variasi relatif jumlah fotonnya? ¦ The dose of light is raised 4 times. What happens to the relative variation of the number of photons?
+ Menjadi setengah ¦ It halves
- Menjadi seperempat ¦ It falls to a quarter
- Menjadi dua kali ¦ It doubles
- Tetap ¦ It is unchanged
^ Variasinya $\frac{1}{\sqrt N}$. Harganya adalah penyinaran yang empat kali lebih lama. ¦ The variation is $\frac{1}{\sqrt N}$. The price is an exposure four times as long.
? Berapa periode terkecil untuk $\lambda = 193$ nm dan $NA = 1.35$? ¦ What is the smallest period for $\lambda = 193$ nm and $NA = 1.35$?
+ 71.5 nm
- 143 nm
- 35.7 nm
- 193 nm
^ $\frac{\lambda}{2NA}=\frac{193}{2.7}$.
`),

lesson('fb-etsa', 'fb-pola', 'Etsa ¦ Etching', 'Bab ini menjelaskan bagaimana bahan yang tidak terlindung resist dihilangkan, dan bagaimana lubang bisa digali lurus ke bawah. ¦ This chapter explains how material not protected by resist is removed, and how a hole can be dug straight down.', String.raw`
. Setelah [litografi](#/electronics/lessons/fb-lito) sebagian permukaan tertutup resist. Etsa menghilangkan bahan di bagian yang terbuka, sehingga pola di resist berpindah ke lapisan di bawahnya. ¦ After [lithography](#/electronics/lessons/fb-lito) part of the surface is covered by resist. Etching removes the material in the open parts, so that the pattern in the resist moves into the layer beneath.
: Etsa basah ¦ Wet etching :: menghilangkan bahan dengan cairan kimia. ¦ removing material with a liquid chemical.
: Etsa kering ¦ Dry etching :: menghilangkan bahan dengan gas atau plasma. ¦ removing material with a gas or a plasma.
: Isotropik dan anisotropik ¦ Isotropic and anisotropic :: etsa isotropik bekerja sama cepat ke semua arah. Etsa anisotropik lebih cepat ke satu arah. Ukurannya $A_f = 1 - \frac{R_l}{R_v}$, dengan $R_l$ laju ke samping dan $R_v$ laju ke bawah. ¦ isotropic etching works equally fast in all directions. Anisotropic etching is faster in one direction. The measure is $A_f = 1 - \frac{R_l}{R_v}$, with $R_l$ the lateral and $R_v$ the vertical rate.
. Kebanyakan cairan mengetsa secara isotropik. Di bawah tepi maskernya cairan itu menggali ke samping sejauh ia menggali ke bawah. Untuk garis selebar 20 nm yang harus dietsa sedalam 100 nm, cara ini tidak bisa dipakai, karena garisnya habis lebih dahulu. ¦ Most liquids etch isotropically. Under the edge of the mask they dig sideways as far as they dig down. For a line 20 nm wide that must be etched 100 nm deep this cannot work, because the line would be gone first.
# Etsa yang mengikuti kristal ¦ An etch that follows the crystal
. Ada cairan yang memilih arah. Larutan kalium hidroksida (KOH) mengetsa bidang kristal yang berbeda dengan laju yang sangat berbeda. Bidang kristal ditulis dengan tiga angka: bidang (100) tegak lurus terhadap vektor $(1,0,0)$, dan bidang (111) tegak lurus terhadap $(1,1,1)$. ¦ Some liquids choose a direction. A solution of potassium hydroxide (KOH) etches different crystal planes at very different rates. A crystal plane is written with three numbers: the (100) plane is perpendicular to the vector $(1,0,0)$, and the (111) plane to $(1,1,1)$.
. Setiap atom silikon di permukaan (111) terikat ke dalam kristal dengan tiga ikatan, sedangkan di (100) hanya dua. Laju etsanya karena itu berbeda sekitar 400 kali. ¦ Every silicon atom on a (111) surface is held to the crystal by three bonds, on (100) by only two. The etch rates therefore differ by about 400 times.
{! Di wafer silikon (100), KOH membentuk dinding dengan kemiringan $\arctan\sqrt2 = 54.74°$. Lubang selebar $w$ berhenti sendiri pada kedalaman $\frac w{\sqrt2}$. ¦ On a (100) silicon wafer, KOH forms walls with a slope of $\arctan\sqrt2 = 54.74°$. A hole of width $w$ stops by itself at a depth of $\frac w{\sqrt2}$.
. **Asumsi:** bidang (111) sama sekali tidak teretsa, dan tepi maskernya sejajar dengan arah kristal [110]. ¦ **Assumption:** the (111) planes do not etch at all, and the edge of the mask is aligned with the crystal direction [110].
. **Langkah 1: sudutnya.** Sudut di antara dua bidang sama dengan sudut di antara garis tegaknya: $\cos\theta = \frac{(1,0,0)\cdot(1,1,1)}{1\cdot\sqrt3} = \frac1{\sqrt3}$. Jadi $\tan\theta = \sqrt2$. ¦ **Step 1: the angle.** The angle between two planes equals the angle between their normals: $\cos\theta = \frac{(1,0,0)\cdot(1,1,1)}{1\cdot\sqrt3} = \frac1{\sqrt3}$. So $\tan\theta = \sqrt2$.
. **Langkah 2: kedalamannya.** Etsanya berhenti saat kedua dinding miring itu bertemu di tengah, $\frac w2$ dari tepinya. Kedalamannya $\frac w2\tan\theta = \frac w{\sqrt2}$. $\blacksquare$ ¦ **Step 2: the depth.** The etch stops when the two sloping walls meet in the middle, $\frac w2$ from the edge. The depth is $\frac w2\tan\theta = \frac w{\sqrt2}$. $\blacksquare$
. **Artinya.** Kedalaman lubang ditentukan oleh lebar maskernya, bukan oleh waktu. Hasilnya mudah diulang dengan teliti. ¦ **What it means.** The depth of the hole is set by the width of the mask, not by time. The result is easy to repeat precisely.
. **Batas berlakunya:** sudut yang menonjol ke luar tetap teretsa lewat bidang-bidang lain, sehingga menjadi bulat. ¦ **Where it stops:** convex corners are still etched along other planes, so they become rounded.
}
{= Sebuah lubang harus menembus wafer setebal 400 µm, dengan lebar 50 µm di dasarnya. Berapa lebar lubang di maskernya? Berapa lama dengan laju 1.4 µm per menit? ¦ A hole must pass through a wafer 400 µm thick, with a width of 50 µm at the bottom. How wide must the opening in the mask be? How long does it take at 1.4 µm a minute?
. **Lebarnya.** $50 + 2\cdot\frac{400}{\tan\theta} = 50 + 400\sqrt2 = 616$ µm. ¦ **The width.** $50 + 2\cdot\frac{400}{\tan\theta} = 50 + 400\sqrt2 = 616$ µm.
. **Waktunya.** $\frac{400}{1.4}=286$ menit. ¦ **The time.** $\frac{400}{1.4}=286$ minutes.
. **Artinya.** Dengan cara ini dibuat membran tipis untuk sensor tekanan dan bagian mekanis untuk akselerometer yang pertama. ¦ **What it means.** This is how thin membranes for pressure sensors and the moving parts of the first accelerometers were made.
}
# Etsa dengan plasma ¦ Etching with a plasma
. Untuk garis yang sempit industri memakai plasma. ¦ For narrow lines industry uses a plasma.
: Plasma ¦ Plasma :: gas yang sebagian atomnya terurai menjadi ion dan elektron. ¦ a gas in which some of the atoms have been split into ions and electrons.
: Etsa ion reaktif (RIE) ¦ Reactive ion etching (RIE) :: etsa yang menggabungkan reaksi kimia dari atom yang reaktif dengan tumbukan ion yang datang tegak lurus. ¦ etching that combines the chemical reaction of reactive atoms with the impact of ions that arrive vertically.
. Gas seperti SF₆ atau HBr dipecah di dalam plasma menjadi atom yang mudah bereaksi dengan silikon. Pada saat yang sama medan listrik mempercepat ion **tegak lurus** ke wafer. Dasar lubangnya terkena keduanya dan teretsa dengan cepat. ¦ Gases such as SF₆ or HBr are broken up in the plasma into atoms that react easily with silicon. At the same time an electric field accelerates ions **straight down** onto the wafer. The bottom of the hole gets both and is etched quickly.
. Dindingnya berbeda. Di sana terbentuk lapisan polimer tipis dari gasnya. Ion tidak pernah mengenai dinding, sehingga lapisan itu tetap ada dan melindunginya. Anisotropi $A_f$ etsa plasma yang baik mendekati 1, sedangkan untuk cairan isotropik 0. ¦ The walls are different. There a thin polymer layer forms from the gas. Ions never hit the walls, so that layer remains and protects them. The anisotropy $A_f$ of a good plasma etch is close to 1, while for an isotropic liquid it is 0.
# Kapan harus berhenti? ¦ When to stop?
. Tebal lapisan dan laju etsanya tidak persis sama di seluruh wafer. Etsanya harus berlangsung sampai tempat yang paling lambat selesai. Selama itu tempat yang sudah selesai mulai mengetsa bahan di bawahnya. ¦ The thickness of the layer and the etch rate are not exactly the same across the wafer. The etch must go on until the slowest place is finished. Meanwhile, places already finished start to etch the material below.
: Selektivitas $S$ ¦ Selectivity $S$ :: perbandingan laju etsa lapisan yang ingin dihilangkan dengan laju etsa bahan di bawahnya. ¦ the ratio of the etch rate of the layer to be removed to that of the material below it.
{! Lapisan setebal $d$ punya variasi tebal $\pm\delta$ dan variasi laju $\pm\rho$. Etsa sampai selesai memerlukan paling lama $\frac{1+\delta}{1-\rho}$ kali waktu nominalnya. Bahan di bawahnya lalu hilang paling banyak $\frac dS\left[\frac{(1+\delta)(1+\rho)}{1-\rho} - (1-\delta)\right]$. ¦ A layer of thickness $d$ has a thickness variation $\pm\delta$ and a rate variation $\pm\rho$. Etching it completely takes at most $\frac{1+\delta}{1-\rho}$ times the nominal time. The material below then loses at most $\frac dS\left[\frac{(1+\delta)(1+\rho)}{1-\rho} - (1-\delta)\right]$.
. **Asumsi:** kita mengambil kasus terburuk, dan variasi lajunya sama untuk kedua bahan. $r$ adalah laju nominal. ¦ **Assumption:** we take the worst case, and the rate variation is the same for both materials. $r$ is the nominal rate.
. **Langkah 1: waktu yang diperlukan.** Tempat yang paling tebal dan paling lambat selesai setelah $\frac{d(1+\delta)}{r(1-\rho)}$. ¦ **Step 1: the time needed.** The thickest and slowest place is finished after $\frac{d(1+\delta)}{r(1-\rho)}$.
. **Langkah 2: waktu yang berlebih.** Tempat yang paling tipis dan paling cepat sudah selesai setelah $\frac{d(1-\delta)}{r(1+\rho)}$. Sisa waktunya dipakai mengetsa bahan di bawahnya dengan laju $\frac{r(1+\rho)}S$. Kalikan selisih waktunya dengan laju itu. $\blacksquare$ ¦ **Step 2: the excess time.** The thinnest and fastest place is finished after $\frac{d(1-\delta)}{r(1+\rho)}$. The remaining time is spent etching the material below at a rate $\frac{r(1+\rho)}S$. Multiply the difference in time by that rate. $\blacksquare$
. **Artinya.** Makin tidak merata prosesnya, makin tinggi selektivitas yang diperlukan. ¦ **What it means.** The less even the process, the higher the selectivity it needs.
. **Batas berlakunya:** mesin modern mengamati cahaya dari plasmanya. Warnanya berubah saat lapisannya habis, dan mesin itu lalu beralih ke resep yang lebih selektif. ¦ **Where it stops:** modern machines watch the light of the plasma. Its colour changes when the layer is used up, and the machine then switches to a more selective recipe.
}
{= Gerbang polisilikon setebal 100 nm dietsa di atas oksida 2 nm, dengan $\delta = \rho = 5\%$. Berapa selektivitas terkecil supaya oksida yang hilang kurang dari 1 nm? ¦ A polysilicon gate 100 nm thick is etched on top of 2 nm of oxide, with $\delta = \rho = 5\%$. What is the least selectivity for which less than 1 nm of oxide is lost?
. **Hitungannya.** $\frac{1.05\cdot1.05}{0.95} - 0.95 = 0.2105$, setara dengan 21 nm polisilikon yang berlebih. Jadi $S > 21$. ¦ **The calculation.** $\frac{1.05\cdot1.05}{0.95} - 0.95 = 0.2105$, equivalent to 21 nm of excess polysilicon. So $S > 21$.
. **Artinya.** Oksida gerbang yang lebih tipis memerlukan selektivitas sampai ratusan. ¦ **What it means.** Thinner gate oxides need a selectivity in the hundreds.
}
& fb-etsa Bentuk lubang di bawah bukaan masker 40 nm setelah etsa sedalam 100 nm. Geser anisotropinya. ¦ The shape of a hole under a 40 nm mask opening after etching 100 nm deep. Slide the anisotropy.
# Ringkasan ¦ Summary
| Cara ¦ Method | Bentuk dindingnya ¦ Shape of the walls |
| Cairan isotropik ¦ Isotropic liquid | melengkung, melebar ke samping ¦ curved, spreading sideways |
| KOH di silikon (100) ¦ KOH on (100) silicon | miring 54.74°, dalamnya $\frac w{\sqrt2}$ ¦ sloping at 54.74°, depth $\frac w{\sqrt2}$ |
| Plasma (RIE) ¦ Plasma (RIE) | hampir tegak, $A_f\approx1$ ¦ almost vertical, $A_f\approx1$ |
# Tantangan ¦ Challenges
{ **Lubang yang makin lambat.** Di lubang yang dalam atom etsanya terpantul-pantul di dinding sebelum sampai ke dasar. Peluangnya sampai lewat celah selebar $w$ dan sedalam $H$ kira-kira $\frac{1}{1+\frac{H}{2w}}$. Anggap lajunya sebanding dengan peluang itu, dengan $r_0$ laju di permukaan. Buktikan bahwa $H + \frac{H^2}{4w} = r_0t$. Bandingkan waktu untuk lubang sedalam 1 µm dengan $w = 50$ nm dan $w=100$ nm. ¦ **Holes that slow down.** In a deep hole the etching atoms bounce off the walls before they reach the bottom. Their chance to get through a gap of width $w$ and depth $H$ is about $\frac{1}{1+\frac{H}{2w}}$. Assume that the rate is proportional to this chance, with $r_0$ the rate at the surface. Prove that $H + \frac{H^2}{4w} = r_0t$. Compare the time for a 1 µm deep hole with $w = 50$ nm and $w=100$ nm.
. **Langkah 1.** $\frac{dH}{dt}=\frac{r_0}{1+\frac H{2w}}$, sehingga $\left(1+\frac H{2w}\right)dH = r_0dt$. Integralkan dari nol. $\blacksquare$ ¦ **Step 1.** $\frac{dH}{dt}=\frac{r_0}{1+\frac H{2w}}$, so $\left(1+\frac H{2w}\right)dH = r_0dt$. Integrate from zero. $\blacksquare$
. **Langkah 2: angkanya.** Untuk $w=50$ nm $r_0t=1 + 5 = 6$ µm, dan untuk 100 nm $1 + 2.5 = 3.5$ µm. Lubang yang sempit memerlukan waktu 1.7 kali lebih lama di wafer yang sama. ¦ **Step 2: the numbers.** For $w=50$ nm, $r_0t=1 + 5 = 6$ µm, and for 100 nm $1 + 2.5 = 3.5$ µm. On the same wafer, the narrow hole takes 1.7 times as long.
. **Artinya.** Persamaannya sama bentuknya dengan [model Deal-Grove](#/electronics/lessons/fb-oksida), karena di keduanya ada pengangkutan dan reaksi yang seri. ¦ **What it means.** The equation has the same form as the [Deal-Grove model](#/electronics/lessons/fb-oksida), because both have transport and reaction in series.
}
{ **Atom etsa yang harus dibagi.** Laju etsa turun kalau lebih banyak silikon terbuka, karena atom etsanya terpakai: $R = \frac{R_0}{1+\beta A}$, dengan $A$ bagian permukaan yang terbuka dan $\beta$ tetapan. Buktikan dari neraca atom. Kalau 10% terbuka memberi 500 nm per menit dan 30% memberi 400, berapa untuk 50%? ¦ **Etching atoms that must be shared.** The etch rate falls as more silicon is open, because the etching atoms are used up: $R = \frac{R_0}{1+\beta A}$, with $A$ the open share of the surface and $\beta$ a constant. Prove this from a balance of atoms. If 10% open gives 500 nm a minute and 30% gives 400, what does 50% give?
. **Langkah 1: neracanya.** Atom dibuat dengan laju $G$. Sebagian dipompa keluar dengan tetapan waktu $\tau$, dan sebagian terpakai sebanding dengan $A$: $G = \frac n\tau + ckAn$, dengan $c$ dan $k$ tetapan. Jadi $n = \frac{G\tau}{1+ck\tau A}$, dan lajunya sebanding dengan $n$. $\blacksquare$ ¦ **Step 1: the balance.** Atoms are made at a rate $G$. Some are pumped away with a time constant $\tau$, and some are used up in proportion to $A$: $G = \frac n\tau + ckAn$, with constants $c$ and $k$. So $n = \frac{G\tau}{1+ck\tau A}$, and the rate is proportional to $n$. $\blacksquare$
. **Langkah 2: angkanya.** $\frac1R$ linear terhadap $A$: $2.0\cdot10^{-3}$, lalu $2.5\cdot10^{-3}$, sehingga di 50% $3.0\cdot10^{-3}$, yaitu 333 nm per menit. ¦ **Step 2: the numbers.** $\frac1R$ is linear in $A$: $2.0\cdot10^{-3}$, then $2.5\cdot10^{-3}$, so at 50% $3.0\cdot10^{-3}$, which is 333 nm a minute.
. **Artinya.** Karena itu perancang chip menambahkan **pola kosong** (dummy), yang tidak punya fungsi listrik, supaya kepadatan polanya sama di mana-mana. ¦ **What it means.** This is why chip designers add **dummy patterns** without any electrical function, so that the density of the pattern is the same everywhere.
}
{ **Proses Bosch.** Lubang sedalam 100 µm digali dengan mengulang dua langkah: etsa isotropik sedalam 0.5 µm, lalu pelapisan dindingnya. Berapa siklus yang diperlukan? Setiap siklus meninggalkan lekukan setengah lingkaran berjari-jari 0.25 µm di dinding. Berapa kali luas dindingnya bertambah? ¦ **The Bosch process.** A hole 100 µm deep is dug by repeating two steps: an isotropic etch 0.5 µm deep, then a coating of the walls. How many cycles does it take? Each cycle leaves a half-circular scallop of radius 0.25 µm in the wall. By what factor does the wall area grow?
. **Langkah 1.** $\frac{100}{0.5}=200$ siklus. ¦ **Step 1.** $\frac{100}{0.5}=200$ cycles.
. **Langkah 2.** Dinding setinggi 0.5 µm menjadi busur sepanjang $\pi\cdot0.25$ µm, yaitu $\frac{\pi\cdot0.25}{0.5} = 1.57$ kali. ¦ **Step 2.** A wall height of 0.5 µm becomes an arc of length $\pi\cdot0.25$ µm, a factor $\frac{\pi\cdot0.25}{0.5} = 1.57$.
. **Artinya.** Lubang seperti ini, yang diisi tembaga, menghubungkan chip yang ditumpuk. Namanya TSV (through-silicon via). ¦ **What it means.** Holes like these, filled with copper, connect chips that are stacked. They are called TSVs (through-silicon vias).
}
? Etsa isotropik berjalan sedalam 200 nm. Berapa garis di bawah maskernya menyempit, dari kedua sisi bersama-sama? ¦ An isotropic etch goes 200 nm deep. By how much does a line under the mask shrink, both sides together?
+ 400 nm
- 200 nm
- 100 nm
- 0
^ 200 nm hilang dari setiap sisi. ¦ 200 nm are lost from each side.
? KOH mengetsa silikon (100) lewat bukaan masker selebar 100 µm. Berapa kedalaman terbesarnya? ¦ KOH etches (100) silicon through a mask opening 100 µm wide. What is the greatest depth?
+ 71 µm
- 100 µm
- 141 µm
- 50 µm
^ $\frac{100}{\sqrt2}$.
? Laju etsa ke samping 5 nm per menit dan ke bawah 100 nm per menit. Berapa $A_f$? ¦ The etch rate is 5 nm a minute sideways and 100 nm a minute downwards. What is $A_f$?
+ 0.95
- 0.05
- 20
- 1.05
^ $1-\frac5{100}$.
? Mengapa dinding lubang tidak ikut teretsa di dalam plasma? ¦ Why are the walls of a hole not etched in a plasma?
+ Karena tidak ada ion yang membersihkan lapisan polimernya ¦ Because no ions remove the polymer layer on them
- Karena dindingnya lebih dingin ¦ Because the walls are cooler
- Karena silikon di dinding lebih keras ¦ Because the silicon there is harder
- Karena atom etsanya tidak bisa bergerak ke samping ¦ Because the etching atoms cannot move sideways
^ Ionnya datang tegak lurus, sehingga hanya mengenai dasarnya. ¦ The ions arrive vertically, so they hit only the bottom.
? Selektivitasnya 50, dan etsa yang berlebih setara dengan 30 nm. Berapa bahan di bawahnya yang hilang? ¦ The selectivity is 50, and the overetch is worth 30 nm. How much of the material below is lost?
+ 0.6 nm
- 30 nm
- 1.7 nm
- 1500 nm
^ $\frac{30}{50}$.
? Untuk apa pola kosong (dummy) ditambahkan ke tata letak chip? ¦ Why are dummy patterns added to the layout of a chip?
+ Supaya etsa dan pemolesannya lebih merata ¦ To make etching and polishing more even
- Supaya chipnya lebih cepat ¦ To make the chip faster
- Supaya maskernya lebih murah ¦ To make the masks cheaper
- Supaya ada transistor cadangan ¦ To provide spare transistors
^ Kedua proses itu bergantung pada kepadatan pola. ¦ Both processes depend on the density of the pattern.
`),
];
