// Nanoelectronics, part 3: CMOS scaling, the limits of thermodynamics, band structure. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const NANO_LIMITS = [
lesson('na-skala', 'na-batas', 'Penskalaan CMOS ¦ Scaling CMOS', 'Bab ini menjelaskan mengapa mengecilkan transistor dulu memperbaiki segalanya, mengapa hal itu berhenti sekitar 2005, dan bagaimana bentuk transistor berubah karenanya. ¦ This chapter explains why shrinking transistors used to improve everything, why that ended around 2005, and how the shape of the transistor changed as a result.', String.raw`
. Dari tahun 1970-an sampai sekitar 2005, setiap generasi chip punya transistor yang lebih kecil, lebih cepat, dan lebih hemat daya sekaligus. Setelah itu transistornya tetap mengecil, tetapi frekuensi prosesor hampir berhenti naik. Bab ini mencari penyebabnya. ¦ From the 1970s until about 2005, every generation of chips had transistors that were smaller, faster and used less power, all at once. After that transistors kept shrinking, but processor frequencies almost stopped rising. This chapter looks for the cause.
: Penskalaan ¦ Scaling :: mengecilkan semua ukuran transistor dengan faktor yang sama, $\kappa>1$. Di bab ini $\kappa$ bukan laju peluruhan di bab [penerowongan](#/electronics/lessons/na-terobos). ¦ shrinking all dimensions of a transistor by the same factor $\kappa>1$. In this chapter $\kappa$ is not the decay rate of the chapter on [tunnelling](#/electronics/lessons/na-terobos).
: Generasi (node) ¦ Generation (node) :: satu langkah penskalaan di industri, biasanya $\kappa \approx 1.4$, sehingga luas satu transistor menjadi setengahnya. ¦ one step of scaling in industry, usually $\kappa \approx 1.4$, so that the area of a transistor halves.
: Arus bocor subambang ¦ Subthreshold leakage :: arus yang masih mengalir saat tegangan gerbangnya di bawah tegangan ambang $V_T$. Dibahas di bab [tegangan ambang](#/electronics/lessons/dv-ambang). ¦ the current that still flows when the gate voltage is below the threshold voltage $V_T$. See the chapter on the [threshold voltage](#/electronics/lessons/dv-ambang).
# Aturan Dennard ¦ Dennard's rule
. Pada tahun 1974 Robert Dennard dan rekan-rekannya mengusulkan aturan yang sederhana. Kecilkan semua ukuran transistor $\kappa$ kali **dan** turunkan semua tegangannya $\kappa$ kali. Medan listriknya, yaitu tegangan dibagi jarak, tidak berubah. Karena itu perilaku fisik transistornya juga tidak berubah. ¦ In 1974 Robert Dennard and colleagues proposed a simple rule. Shrink every dimension of the transistor by $\kappa$ **and** lower all its voltages by $\kappa$. The electric field, voltage divided by distance, does not change. So the physical behaviour of the transistor does not change either.
{! Kalau ukuran, tegangan, dan tegangan ambang dibagi $\kappa$ serta doping dikalikan $\kappa$, arusnya menjadi $\frac1\kappa$ kali, tundanya $\frac1\kappa$ kali, daya per transistor $\frac1{\kappa^2}$ kali, energi per operasi $\frac1{\kappa^3}$ kali, dan **daya per luas tetap**. ¦ If dimensions, voltages and threshold voltage are divided by $\kappa$ and the doping is multiplied by $\kappa$, the current changes by $\frac1\kappa$, the delay by $\frac1\kappa$, the power per transistor by $\frac1{\kappa^2}$, the energy per operation by $\frac1{\kappa^3}$, and the **power per area stays constant**.
. **Asumsi:** rumus kuadrat MOSFET berlaku, arus bocornya diabaikan, dan bebannya adalah transistor lain yang ikut mengecil. ¦ **Assumption:** the square law of the MOSFET holds, leakage is neglected, and the load consists of other transistors that shrink too.
. **Langkah 1: arus.** $I = \mu C_{ox}\frac WL\frac{(V-V_T)^2}2$, dengan $C_{ox}$ kapasitansi oksida per luas. $C_{ox}$ menjadi $\kappa$ kali karena oksidanya lebih tipis, $\frac WL$ tetap, dan kuadrat tegangannya $\kappa^{-2}$ kali. Jadi arusnya $\kappa^{-1}$ kali. ¦ **Step 1: the current.** $I = \mu C_{ox}\frac WL\frac{(V-V_T)^2}2$, with $C_{ox}$ the oxide capacitance per area. $C_{ox}$ rises by $\kappa$ because the oxide is thinner, $\frac WL$ is unchanged, and the squared voltage falls by $\kappa^{-2}$. So the current changes by $\kappa^{-1}$.
. **Langkah 2: tunda.** Kapasitansi gerbang $C = C_{ox}WL$ menjadi $\kappa\cdot\kappa^{-2}=\kappa^{-1}$ kali. Tundanya sebanding dengan $\frac{CV}I$, sehingga $\frac{\kappa^{-1}\kappa^{-1}}{\kappa^{-1}}=\kappa^{-1}$ kali. ¦ **Step 2: the delay.** The gate capacitance $C = C_{ox}WL$ changes by $\kappa\cdot\kappa^{-2}=\kappa^{-1}$. The delay goes as $\frac{CV}I$, so by $\frac{\kappa^{-1}\kappa^{-1}}{\kappa^{-1}}=\kappa^{-1}$.
. **Langkah 3: daya dan energi.** Dayanya $IV$, yaitu $\kappa^{-2}$ kali. Luasnya juga $\kappa^{-2}$ kali, sehingga daya per luasnya tetap. Energi satu operasi $CV^2$ menjadi $\kappa^{-3}$ kali. $\blacksquare$ ¦ **Step 3: power and energy.** The power is $IV$, which changes by $\kappa^{-2}$. The area also changes by $\kappa^{-2}$, so the power per area is constant. The energy of one operation, $CV^2$, changes by $\kappa^{-3}$. $\blacksquare$
. **Artinya.** Setiap generasi memberi transistor yang lebih banyak dan lebih cepat, tanpa membuat chipnya lebih panas. ¦ **What it means.** Every generation gave more and faster transistors without making the chip hotter.
. **Batas berlakunya:** tegangan termal $V_t = \frac{kT}q$ **tidak ikut mengecil**. Setiap 60 mV yang dikurangi dari tegangan ambang menaikkan arus bocor sepuluh kali. Karena itu $V_T$ berhenti turun di sekitar 0.3 V, dan tegangan catu di sekitar 0.7 V. ¦ **Where it stops:** the thermal voltage $V_t = \frac{kT}q$ does **not shrink**. Every 60 mV taken off the threshold voltage raises the leakage tenfold. So $V_T$ stopped falling near 0.3 V, and the supply voltage near 0.7 V.
}
{= Satu generasi berarti $\kappa = 1.4$. Apa yang berubah di setiap generasi menurut aturan Dennard, dan apa yang terjadi kalau tegangannya tidak lagi turun? ¦ One generation means $\kappa = 1.4$. What changes per generation under Dennard's rule, and what happens if the voltage no longer falls?
. **Dengan aturan Dennard.** Transistornya 2 kali lebih banyak, frekuensinya 1.4 kali lebih tinggi, dan daya per luasnya tetap. ¦ **With Dennard's rule.** There are twice as many transistors, the frequency is 1.4 times higher, and the power per area is the same.
. **Dengan tegangan tetap.** Daya satu transistor $CV^2f$ berubah $\kappa^{-1}\cdot\kappa=1$ kali, jadi tetap. Per luas dayanya naik $\kappa^2 = 2$ kali. Setelah tiga generasi 8 kali. ¦ **With a constant voltage.** The power of one transistor $CV^2f$ changes by $\kappa^{-1}\cdot\kappa=1$, so it stays the same. Per area it rises by $\kappa^2 = 2$. After three generations, 8 times.
. **Artinya.** Chip tidak bisa didinginkan sebanyak itu. Karena itu frekuensi prosesor berhenti di sekitar 4 GHz pada tahun 2005. ¦ **What it means.** A chip cannot be cooled that much. This is why processor frequencies stopped at about 4 GHz around 2005.
}
& na-dennard Daya per luas dan frekuensi di setiap generasi, kalau tegangannya berhenti turun. Geser generasi tempat penurunannya berhenti. ¦ Power per area and frequency by generation, once the voltage stops falling. Slide the generation at which it stops.
# Gerbang yang kehilangan kendali ¦ A gate that loses control
. Ada masalah kedua. Gerbang bukan satu-satunya yang memengaruhi kanal. Tegangan drain juga menurunkan penghalang di kanal kalau drainnya cukup dekat. Transistornya lalu tidak bisa dimatikan dengan sempurna. Gejala ini disebut **efek kanal pendek**. ¦ There is a second problem. The gate is not the only thing that acts on the channel. The drain voltage also lowers the barrier in the channel if the drain is close enough. The transistor can then not be turned off completely. This is called the **short-channel effect**.
: Panjang alami $\Lambda$ ¦ Natural length $\Lambda$ :: jarak dari drain tempat pengaruhnya pada potensial kanal turun menjadi $\frac1e$, sekitar 37%. ¦ the distance from the drain over which its influence on the channel potential falls to $\frac1e$, about 37%.
{! Di lapisan silikon tipis setebal $t_s$ dengan gerbang di kedua sisinya, pengaruh drain meluruh sebagai $e^{-x/\Lambda}$ dengan $\Lambda = \sqrt{\frac{\epsilon_s}{2\epsilon_{ox}}t_st_{ox}}$. ¦ In a thin silicon layer of thickness $t_s$ with a gate on both sides, the influence of the drain decays as $e^{-x/\Lambda}$ with $\Lambda = \sqrt{\frac{\epsilon_s}{2\epsilon_{ox}}t_st_{ox}}$.
. **Asumsi:** transistornya di bawah ambang, sehingga muatan bebasnya bisa diabaikan, dan potensialnya hampir sama di seluruh tebal lapisannya. $\epsilon_s$ dan $\epsilon_{ox}$ permitivitas silikon dan oksida, dan $t_{ox}$ tebal oksida. ¦ **Assumption:** the transistor is below threshold, so free charge can be neglected, and the potential is nearly the same across the thickness of the layer. $\epsilon_s$ and $\epsilon_{ox}$ are the permittivities of silicon and oxide, and $t_{ox}$ is the oxide thickness.
. **Langkah 1: hukum Gauss.** Ambil irisan selebar $dx$. Selisih fluks medan yang lewat ke samping $\epsilon_st_s\frac{d^2\varphi}{dx^2}dx$ harus sama dengan fluks ke kedua gerbang, $2\frac{\epsilon_{ox}}{t_{ox}}(\varphi - \varphi_g)dx$, dengan $\varphi_g$ potensial gerbang. ¦ **Step 1: Gauss's law.** Take a slice of width $dx$. The difference in the field flux passing sideways, $\epsilon_st_s\frac{d^2\varphi}{dx^2}dx$, must equal the flux into both gates, $2\frac{\epsilon_{ox}}{t_{ox}}(\varphi - \varphi_g)dx$, with $\varphi_g$ the potential of the gate.
. **Langkah 2: persamaannya.** ¦ **Step 2: the equation.**
= \frac{d^2\varphi}{dx^2} = \frac{\varphi - \varphi_g}{\Lambda^2} \qquad\blacksquare
. Penyelesaiannya adalah fungsi $e^{-x/\Lambda}$, dengan $x$ diukur dari drain. ¦ Its solutions are functions $e^{-x/\Lambda}$, with $x$ measured from the drain.
. **Artinya.** Di tengah kanal sepanjang $L$ masih tersisa sekitar $e^{-L/2\Lambda}$ dari pengaruh drain. Supaya di bawah 5% diperlukan $L > 6\Lambda$. Gerbang yang pendek hanya mungkin kalau silikon dan oksidanya tipis. ¦ **What it means.** In the middle of a channel of length $L$ about $e^{-L/2\Lambda}$ of the drain's influence remains. To keep it below 5% we need $L > 6\Lambda$. A short gate is possible only if the silicon and the oxide are thin.
. **Batas berlakunya:** di lapisan yang tebal potensialnya tidak seragam. Arus bocornya lalu mengalir di jalur yang paling jauh dari kedua gerbang. ¦ **Where it stops:** in a thick layer the potential is not uniform. Leakage then flows along the path farthest from both gates.
}
{= Sebuah sirip silikon tebalnya 5 nm dan oksidanya setara dengan 1 nm SiO₂. Berapa $\Lambda$ dan panjang gerbang terpendeknya? Bandingkan dengan transistor yang hanya punya satu gerbang. ¦ A silicon fin is 5 nm thick and its oxide is equivalent to 1 nm of SiO₂. What are $\Lambda$ and the shortest gate length? Compare with a transistor that has only one gate.
. **Gerbang ganda.** $\sqrt{\frac{11.7}{2\cdot3.9}\cdot5} = 2.74$ nm, sehingga $L \ge 16$ nm. ¦ **Two gates.** $\sqrt{\frac{11.7}{2\cdot3.9}\cdot5} = 2.74$ nm, so $L \ge 16$ nm.
. **Satu gerbang.** Faktor 2 di penyebut hilang: 3.87 nm, dan $L\ge23$ nm. ¦ **One gate.** The factor 2 in the denominator is gone: 3.87 nm, and $L\ge23$ nm.
. **Artinya.** Itu alasan industri beralih ke [FinFET](#/electronics/lessons/fb-finfet), yang gerbangnya melipat di sekeliling sirip silikon, lalu ke gerbang yang mengelilingi kanal seluruhnya. ¦ **What it means.** This is why industry moved to the [FinFET](#/electronics/lessons/fb-finfet), whose gate folds around a silicon fin, and then to gates that surround the channel completely.
}
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Aturan Dennard ¦ Dennard's rule | Tegangan tetap ¦ Constant voltage |
| Transistor per luas ¦ Transistors per area | $\kappa^2$ | $\kappa^2$ |
| Frekuensi ¦ Frequency | $\kappa$ | $\kappa$ |
| Energi per operasi ¦ Energy per operation | $\kappa^{-3}$ | $\kappa^{-1}$ |
| Daya per luas ¦ Power per area | 1 | $\kappa^2$ |
. Panjang gerbang terpendek kira-kira $6\Lambda$, dengan $\Lambda = \sqrt{\frac{\epsilon_s}{2\epsilon_{ox}}t_st_{ox}}$ untuk gerbang ganda. ¦ The shortest gate is about $6\Lambda$ long, with $\Lambda = \sqrt{\frac{\epsilon_s}{2\epsilon_{ox}}t_st_{ox}}$ for two gates.
# Tantangan ¦ Challenges
{ **Tegangan catu yang paling hemat.** Energi per operasi termasuk kebocoran adalah $E = CV^2\left(1 + Ae^{-V/nV_t}\right)$. Suku kedua ada karena tegangan yang lebih rendah membuat operasinya lebih lama, sehingga kebocorannya juga berlangsung lebih lama. $A$ dan $n$ tetapan. Buktikan bahwa minimumnya memenuhi $2e^x = A(x-2)$ dengan $x = \frac{V}{nV_t}$. Hitung untuk $A = 5000$ dan $n = 1.3$. ¦ **The most economical supply voltage.** The energy per operation including leakage is $E = CV^2\left(1 + Ae^{-V/nV_t}\right)$. The second term exists because a lower voltage makes the operation slower, so the leakage also lasts longer. $A$ and $n$ are constants. Prove that the minimum satisfies $2e^x = A(x-2)$ with $x = \frac{V}{nV_t}$. Evaluate it for $A = 5000$ and $n = 1.3$.
. **Langkah 1: turunannya nol.** $\frac{d}{dx}\left[x^2(1+Ae^{-x})\right] = 2x + Ae^{-x}(2x - x^2) = 0$. Bagi dengan $xe^{-x}$. $\blacksquare$ ¦ **Step 1: the derivative is zero.** $\frac{d}{dx}\left[x^2(1+Ae^{-x})\right] = 2x + Ae^{-x}(2x - x^2) = 0$. Divide by $xe^{-x}$. $\blacksquare$
. **Langkah 2: selesaikan secara numerik.** Ada dua akar. Yang besar adalah minimumnya: $x = 9.89$, sehingga $V = 0.33$ V. ¦ **Step 2: solve it numerically.** There are two roots. The larger one is the minimum: $x = 9.89$, so $V = 0.33$ V.
. **Artinya.** Chip yang sangat hemat daya, misalnya untuk sensor, bekerja di dekat tegangan ini. Energinya jauh lebih kecil, tetapi kecepatannya juga jauh lebih rendah. ¦ **What it means.** Chips that must use very little energy, for example in sensors, run near this voltage. Their energy is far lower, but so is their speed.
}
{ **Silikon gelap.** Setelah aturan Dennard berhenti berlaku, misalkan setiap generasi memberi 2 kali lebih banyak transistor, tetapi energi per operasinya hanya turun 1.4 kali. Buktikan bahwa bagian chip yang boleh bekerja bersamaan turun $\frac{1}{1.4}$ kali di setiap generasi, kalau frekuensi dan daya totalnya tetap. Berapa yang tersisa setelah 6 generasi? ¦ **Dark silicon.** Suppose that since Dennard's rule ended, each generation gives twice as many transistors, but the energy per operation falls only 1.4 times. Prove that the share of a chip that may work at the same time falls by $\frac{1}{1.4}$ in every generation, if the frequency and total power stay the same. What is left after 6 generations?
. **Langkah 1.** Dayanya sebanding dengan banyaknya transistor yang aktif dikalikan energinya. Jadi yang aktif boleh naik 1.4 kali, sedangkan jumlah totalnya naik 2 kali. Bagiannya berubah $\frac{1.4}2=\frac1{1.4}$ kali, karena $1.4^2\approx2$. $\blacksquare$ ¦ **Step 1.** The power is proportional to the number of active transistors times their energy. So the active number may rise 1.4 times, while the total doubles. The share changes by $\frac{1.4}2=\frac1{1.4}$, since $1.4^2\approx2$. $\blacksquare$
. **Langkah 2.** Setelah 6 generasi $1.4^{-6} = 13\%$. ¦ **Step 2.** After 6 generations $1.4^{-6} = 13\%$.
. **Artinya.** Sisa luasnya diisi rangkaian khusus, misalnya untuk video atau jaringan saraf, yang menyala bergantian. ¦ **What it means.** The rest of the area is filled with special circuits, for example for video or neural networks, that take turns being on.
}
{ **Menghitung atom dopan.** Sebuah kanal berukuran $20\times20\times10$ nm³ didoping $3\cdot10^{18}$ /cm³. Berapa atom dopan di dalamnya? Seberapa besar variasi tegangan ambangnya kalau 0.3 V dari $V_T$ berasal dari muatan dopan itu? ¦ **Counting dopant atoms.** A channel of $20\times20\times10$ nm³ is doped with $3\cdot10^{18}$ /cm³. How many dopant atoms does it contain? How much does the threshold voltage vary if 0.3 V of $V_T$ comes from their charge?
. **Langkah 1: banyaknya.** Volumenya $4\cdot10^{-18}$ cm³, sehingga ada rata-rata **12 atom**. ¦ **Step 1: their number.** The volume is $4\cdot10^{-18}$ cm³, so there are on average **12 atoms**.
. **Langkah 2: variasinya.** Atom yang tersebar acak mengikuti distribusi Poisson, yang simpangan bakunya akar dari rata-ratanya. Jadi variasi relatifnya $\frac{1}{\sqrt{12}} = 29\%$, atau 87 mV. ¦ **Step 2: the variation.** Atoms placed at random follow a Poisson distribution, whose standard deviation is the square root of the mean. So the relative variation is $\frac{1}{\sqrt{12}} = 29\%$, or 87 mV.
. **Artinya.** Itu mengubah arus bocor lebih dari sepuluh kali dari satu transistor ke yang lain. Karena itu kanal FinFET dibuat tanpa doping. ¦ **What it means.** That changes the leakage more than tenfold from one transistor to the next. This is why FinFET channels are left undoped.
}
? Sebuah transistor dikecilkan menurut aturan Dennard dengan $\kappa = 2$. Menjadi berapa energi per operasinya? ¦ A transistor is scaled by Dennard's rule with $\kappa = 2$. What becomes of its energy per operation?
+ $\frac18$ kali ¦ $\frac18$ of it
- $\frac14$ kali ¦ $\frac14$ of it
- $\frac12$ kali ¦ $\frac12$ of it
- Tetap ¦ It is unchanged
^ Energinya berubah $\kappa^{-3}$ kali. ¦ The energy changes by $\kappa^{-3}$.
? Apa yang menghentikan penurunan tegangan ambang? ¦ What stopped the threshold voltage from falling?
+ Arus bocor subambang yang naik secara eksponensial ¦ Subthreshold leakage, which rises exponentially
- Harga wafer silikon ¦ The price of silicon wafers
- Panjang gelombang cahaya litografi ¦ The wavelength of light in lithography
- Hambatan kawat di chip ¦ The resistance of the wires on the chip
^ Arus bocor ditentukan oleh $\frac{V_T}{V_t}$, dan $V_t=\frac{kT}q$ tidak mengecil. ¦ Leakage is set by $\frac{V_T}{V_t}$, and $V_t=\frac{kT}q$ does not shrink.
? Oksida gerbang dibuat 4 kali lebih tipis. Apa yang terjadi pada $\Lambda$? ¦ The gate oxide is made 4 times thinner. What happens to $\Lambda$?
+ Menjadi setengah ¦ It halves
- Menjadi seperempat ¦ It falls to a quarter
- Tetap ¦ It is unchanged
- Menjadi dua kali ¦ It doubles
^ $\Lambda$ sebanding dengan $\sqrt{t_{ox}}$. ¦ $\Lambda$ is proportional to $\sqrt{t_{ox}}$.
? Tegangannya tetap, ukurannya dikecilkan dengan $\kappa = 2$, dan frekuensinya naik $\kappa$ kali. Bagaimana daya per luasnya? ¦ The voltage is constant, dimensions shrink by $\kappa = 2$, and the frequency rises by $\kappa$. What happens to the power per area?
+ Menjadi 4 kali ¦ It becomes 4 times larger
- Menjadi 2 kali ¦ It becomes 2 times larger
- Tetap ¦ It is unchanged
- Menjadi 8 kali ¦ It becomes 8 times larger
^ Daya per transistornya tetap, dan transistor per luasnya $\kappa^2$ kali. ¦ The power per transistor is constant, and there are $\kappa^2$ times more transistors per area.
? Mengapa dua gerbang lebih baik daripada satu? ¦ Why are two gates better than one?
+ Karena pengaruh drain berkurang dalam jarak yang lebih pendek ¦ Because the influence of the drain fades over a shorter distance
- Karena elektronnya menjadi lebih ringan ¦ Because the electrons become lighter
- Karena oksidanya menjadi lebih tebal ¦ Because the oxide becomes thicker
- Karena dopingnya lebih banyak ¦ Because there is more doping
^ $\Lambda$ menjadi $\sqrt2$ kali lebih kecil. ¦ $\Lambda$ becomes smaller by $\sqrt2$.
? Sebuah kanal berisi rata-rata 100 atom dopan yang tersebar acak. Berapa variasi relatifnya? ¦ A channel contains on average 100 dopant atoms at random places. What is the relative variation?
+ 10%
- 1%
- 100%
- 0.1%
^ $\frac{\sqrt{100}}{100}$.
`),

lesson('na-termo', 'na-batas', 'Batas termodinamika ¦ The limits of thermodynamics', 'Bab ini menghitung panas terkecil yang harus dilepaskan saat sebuah bit dihapus, dan menunjukkan bahwa perhitungan yang bisa dibalik tidak terikat pada batas itu. ¦ This chapter computes the smallest amount of heat that must be released when a bit is erased, and shows that reversible computation is not bound by that limit.', String.raw`
. Batas-batas di bab [sebelumnya](#/electronics/lessons/na-skala) bergantung pada bahan dan bentuk transistor. Teknologi yang baru bisa melewatinya. Bab ini membahas batas yang tidak bergantung pada teknologi apa pun, karena berasal dari hukum kedua termodinamika. ¦ The limits in the [previous chapter](#/electronics/lessons/na-skala) depend on the material and shape of a transistor. New technology can pass them. This chapter is about a limit that depends on no technology at all, because it comes from the second law of thermodynamics.
: Entropi $S$ ¦ Entropy $S$ :: ukuran ketidakpastian keadaan sebuah benda. Kalau ada $\Omega$ keadaan yang sama mungkin, $S=k\ln\Omega$, dengan $k$ konstanta Boltzmann. Hukum kedua menyatakan bahwa entropi benda dan lingkungannya bersama-sama tidak pernah berkurang. ¦ a measure of the uncertainty about the state of an object. With $\Omega$ equally likely states, $S=k\ln\Omega$, with $k$ Boltzmann's constant. The second law says that the entropy of an object and its surroundings together never decreases.
: Menghapus sebuah bit ¦ Erasing a bit :: proses yang membuat bit itu pasti bernilai 0, apa pun nilainya sebelumnya. ¦ a process that leaves the bit surely at 0, whatever its value was before.
# Harga sebuah penghapusan ¦ The price of an erasure
{! Menghapus satu bit yang acak pada suhu $T$ melepaskan panas paling sedikit $kT\ln2$ (batas Landauer). ¦ Erasing one random bit at temperature $T$ releases at least $kT\ln2$ of heat (Landauer's limit).
. **Asumsi:** bit itu sebelumnya bernilai 0 atau 1 dengan peluang yang sama, energi kedua keadaannya sama, dan akhirnya pasti 0. ¦ **Assumption:** the bit was 0 or 1 with equal probability, both states have the same energy, and it surely ends as 0.
. **Langkah 1: entropi bitnya.** Sebelumnya ada dua keadaan yang sama mungkin, sehingga entropinya $k\ln2$. Sesudahnya hanya satu, sehingga entropinya 0. ¦ **Step 1: the entropy of the bit.** Before, there are two equally likely states, so its entropy is $k\ln2$. After, there is only one, so its entropy is 0.
. **Langkah 2: entropi lingkungannya.** Menurut hukum kedua, entropi lingkungan harus naik paling sedikit $k\ln2$. Lingkungan bersuhu $T$ menerima entropi dalam bentuk panas, $\Delta S = \frac QT$. Jadi $Q\ge kT\ln2$. $\blacksquare$ ¦ **Step 2: the entropy of the surroundings.** By the second law, the entropy of the surroundings must rise by at least $k\ln2$. Surroundings at temperature $T$ take in entropy as heat, $\Delta S = \frac QT$. So $Q\ge kT\ln2$. $\blacksquare$
. **Langkah 3: batas itu bisa dicapai.** Ambil satu partikel di sebuah kotak sebagai bit: kiri berarti 0, kanan berarti 1. Buka sekat tengahnya, lalu dorong dinding kanannya pelan-pelan sampai volumenya setengah. Kerjanya $\int\frac{kT}VdV = kT\ln2$, dan semuanya menjadi panas. ¦ **Step 3: the limit can be reached.** Take one particle in a box as the bit: left means 0, right means 1. Remove the partition in the middle, then push the right wall slowly until the volume is halved. The work is $\int\frac{kT}VdV = kT\ln2$, and all of it becomes heat.
. **Artinya.** Informasi bukan sesuatu yang abstrak. Membuangnya punya harga fisik yang bisa diukur. Percobaan pada tahun 2012 mengukurnya dengan sebuah butiran mikroskopis yang dijebak cahaya laser. ¦ **What it means.** Information is not something abstract. Throwing it away has a physical price that can be measured. An experiment in 2012 measured it with a microscopic bead trapped by laser light.
. **Batas berlakunya:** kalau nilai bitnya tidak acak sepenuhnya, dengan peluang $p \ne \frac12$, cukup $kT\ln2\cdot h(p)$, dengan $h$ [entropi biner](#/signals/lessons/kd-awalan). Bit yang nilainya sudah diketahui bisa diubah menjadi 0 tanpa panas sama sekali. ¦ **Where it stops:** if the bit is not fully random, with probability $p \ne \frac12$, then $kT\ln2\cdot h(p)$ is enough, with $h$ the [binary entropy](#/signals/lessons/kd-awalan). A bit whose value is already known can be turned into 0 without any heat.
}
{= Berapa $kT\ln2$ pada 300 K? Bandingkan dengan energi sebuah gerbang logika modern yang kapasitansinya $C = 0.1$ fF pada 0.7 V. ¦ What is $kT\ln2$ at 300 K? Compare it with the energy of a modern logic gate with capacitance $C = 0.1$ fF at 0.7 V.
. **Batasnya.** $2.87\cdot10^{-21}$ J, atau 18 meV. ¦ **The limit.** $2.87\cdot10^{-21}$ J, or 18 meV.
. **Gerbangnya.** $CV^2 = 4.9\cdot10^{-17}$ J, yaitu **17 000 kali** lebih besar. ¦ **The gate.** $CV^2 = 4.9\cdot10^{-17}$ J, which is **17,000 times** more.
. **Artinya.** Ruang untuk perbaikan masih besar, tetapi terbatas. Kalau energinya turun 1.4 kali setiap dua tahun, batas itu tercapai dalam sekitar 57 tahun. ¦ **What it means.** There is still much room for improvement, but it is finite. If the energy falls 1.4 times every two years, the limit is reached in about 57 years.
}
# Mengapa CMOS melepaskan panas sebanyak itu? ¦ Why does CMOS release so much heat?
. Gerbang CMOS bekerja dengan mengisi dan mengosongkan kapasitor lewat transistor. Bab [daya CMOS](#/electronics/lessons/el-daya) menunjukkan bahwa setiap pengisian membuang $\frac12CV^2$. Ternyata itu bukan harga untuk mengisi kapasitor, melainkan harga untuk mengisinya secara **mendadak**. ¦ A CMOS gate works by charging and discharging a capacitor through transistors. The chapter on [CMOS power](#/electronics/lessons/el-daya) showed that every charging wastes $\frac12CV^2$. It turns out that this is not the price of charging a capacitor, but the price of charging it **suddenly**.
: Pengisian adiabatik ¦ Adiabatic charging :: mengisi kapasitor dengan tegangan catu yang naik pelan-pelan, sehingga beda tegangan pada hambatannya selalu kecil. ¦ charging a capacitor from a supply voltage that rises slowly, so that the voltage difference across the resistance is always small.
{! Mengisi $C$ lewat hambatan $R$ dengan tegangan yang naik lurus selama $T \gg RC$ hanya membuang $\frac{RC}T\,CV^2$. Lewat saklar yang mendadak, yang terbuang $\frac12CV^2$, **berapa pun** nilai $R$. ¦ Charging $C$ through a resistance $R$ with a voltage that rises linearly during $T \gg RC$ wastes only $\frac{RC}T\,CV^2$. Through a sudden switch the waste is $\frac12CV^2$, **whatever** the value of $R$.
. **Asumsi:** $R$ dan $C$ tetap, dan arus bocornya diabaikan. Di bagian ini $T$ adalah waktu, bukan suhu. ¦ **Assumption:** $R$ and $C$ are constant, and leakage is neglected. In this section $T$ is a time, not a temperature.
. **Langkah 1: pengisian pelan.** Setelah awal yang singkat, tegangan kapasitor mengikuti catunya dan arusnya tetap, $I = C\frac VT$. Panasnya $\int I^2R\,dt = \frac{C^2V^2}{T^2}RT$. ¦ **Step 1: slow charging.** After a brief start the capacitor voltage follows the supply and the current is constant, $I = C\frac VT$. The heat is $\int I^2R\,dt = \frac{C^2V^2}{T^2}RT$.
. **Langkah 2: pengisian mendadak.** Catu memberi $QV = CV^2$, sedangkan kapasitor hanya menyimpan $\frac12CV^2$. Sisanya menjadi panas. $\blacksquare$ ¦ **Step 2: sudden charging.** The supply delivers $QV = CV^2$, while the capacitor stores only $\frac12CV^2$. The rest becomes heat. $\blacksquare$
. **Artinya.** Yang boros adalah muatan yang jatuh melewati beda tegangan yang besar. Kalau prosesnya pelan, energi yang tersimpan juga bisa dikembalikan ke catunya. ¦ **What it means.** What wastes energy is charge falling through a large voltage difference. If the process is slow, the stored energy can also be returned to the supply.
. **Batas berlakunya:** makin lama prosesnya, makin banyak energi yang hilang lewat arus bocor transistornya. Karena itu ada nilai $T$ yang terbaik. ¦ **Where it stops:** the longer the process, the more energy is lost through the leakage of the transistors. So there is a best value of $T$.
}
{= Sebuah kapasitor $C = 1$ fF diisi lewat $R = 10$ kΩ dengan tegangan yang naik selama 1 ns. Berapa kali lebih hemat daripada saklar yang mendadak? ¦ A capacitor $C = 1$ fF is charged through $R = 10$ kΩ by a voltage that rises over 1 ns. How many times less energy is wasted than with a sudden switch?
. **Hitungannya.** $RC = 10$ ps, sehingga $\frac{RC}T = 0.01$, dibandingkan dengan $\frac12$. Jadi **50 kali** lebih hemat. ¦ **The calculation.** $RC = 10$ ps, so $\frac{RC}T = 0.01$, against $\frac12$. So **50 times** less.
. **Artinya.** Harganya adalah kecepatan: prosesnya berlangsung seratus kali $RC$. Selain itu diperlukan catu yang tegangannya naik dan turun. ¦ **What it means.** The price is speed: the process takes a hundred times $RC$. It also needs a supply whose voltage rises and falls.
}
& na-adiabatik Energi yang terbuang terhadap lama pengisiannya, termasuk kebocoran. Geser hambatan bocornya. ¦ The energy wasted against the charging time, leakage included. Slide the leakage resistance.
# Menghitung tanpa menghapus ¦ Computing without erasing
. Batas Landauer berlaku untuk penghapusan. Apakah setiap perhitungan menghapus sesuatu? Gerbang NAND punya empat kemungkinan masukan tetapi hanya dua kemungkinan keluaran. Dari keluaran 1 kita tidak bisa mengetahui masukannya, jadi informasi hilang di sana. ¦ Landauer's limit applies to erasure. Does every computation erase something? A NAND gate has four possible inputs but only two possible outputs. From the output 1 we cannot tell what the input was, so information is lost there.
: Gerbang yang dapat dibalik ¦ Reversible gate :: gerbang yang masukannya selalu bisa ditentukan dari keluarannya. ¦ a gate whose input can always be determined from its output.
: Gerbang Toffoli ¦ Toffoli gate :: gerbang tiga bit $(a,b,c) \to (a,b,c\oplus ab)$. Lambang $\oplus$ berarti XOR: bit ketiga dibalik hanya kalau $a$ dan $b$ keduanya 1. ¦ the three-bit gate $(a,b,c) \to (a,b,c\oplus ab)$. The symbol $\oplus$ means XOR: the third bit is flipped only if $a$ and $b$ are both 1.
. Menjalankan gerbang Toffoli dua kali mengembalikan masukannya, jadi gerbang itu tidak menghapus apa pun. Kalau $c = 1$, keluaran ketiganya adalah NAND dari $a$ dan $b$. Karena semua rangkaian logika bisa dibuat dari NAND, **semua perhitungan bisa dibuat dapat dibalik**. Komputer kuantum bahkan harus bekerja seperti ini. ¦ Running the Toffoli gate twice gives the input back, so it erases nothing. With $c = 1$ its third output is the NAND of $a$ and $b$. Since every logic circuit can be built from NAND, **every computation can be made reversible**. Quantum computers even have to work this way.
# Ringkasan ¦ Summary
| Proses ¦ Process | Panas ¦ Heat |
| Menghapus bit acak ¦ Erasing a random bit | paling sedikit $kT\ln2$ ¦ at least $kT\ln2$ |
| Menghapus bit berpeluang $p$ ¦ Erasing a bit with probability $p$ | paling sedikit $kT\ln2\cdot h(p)$ ¦ at least $kT\ln2\cdot h(p)$ |
| Mengisi $C$ secara mendadak ¦ Charging $C$ suddenly | $\frac12CV^2$ |
| Mengisi $C$ selama $T\gg RC$ ¦ Charging $C$ over $T\gg RC$ | $\frac{RC}TCV^2$ |
| Perhitungan yang dapat dibalik ¦ Reversible computation | bisa menuju nol ¦ can approach zero |
# Tantangan ¦ Challenges
{ **Membersihkan sisa perhitungan.** Sebuah perhitungan yang dapat dibalik menghasilkan jawaban $f(x)$, tetapi juga bit sisa $g(x)$ yang tidak kita perlukan. Tunjukkan cara memperoleh $f(x)$ tanpa meninggalkan sisa dan tanpa menghapus apa pun. Cara ini ditemukan Charles Bennett. ¦ **Cleaning up after a computation.** A reversible computation yields the answer $f(x)$, but also leftover bits $g(x)$ that we do not need. Show how to obtain $f(x)$ without leaving anything over and without erasing anything. Charles Bennett found this method.
. **Langkah 1: hitung.** Mulai dari masukan dan tiga register kosong: $(x,0,0,0) \to (x, f, g, 0)$. ¦ **Step 1: compute.** Start from the input and three empty registers: $(x,0,0,0) \to (x, f, g, 0)$.
. **Langkah 2: salin jawabannya.** XOR-kan $f$ ke register terakhir yang kosong: $(x,f,g,f)$. Langkah ini dapat dibalik. ¦ **Step 2: copy the answer.** XOR $f$ into the last, empty register: $(x,f,g,f)$. This step is reversible.
. **Langkah 3: hitung mundur.** Jalankan perhitungan langkah 1 dalam urutan terbalik: $(x,0,0,f)$. $\blacksquare$ ¦ **Step 3: compute backwards.** Run the computation of step 1 in reverse order: $(x,0,0,f)$. $\blacksquare$
. **Artinya.** Waktunya menjadi dua kali, tetapi panasnya bisa menuju nol. ¦ **What it means.** It takes twice the time, but the heat can approach zero.
}
{ **Penghalang yang cukup tinggi.** Sebuah bit disimpan di balik penghalang energi $E_b$. Karena gerak panas, bit itu mencoba melewatinya $10^{13}$ kali per detik, dan setiap percobaan berhasil dengan peluang $e^{-E_b/kT}$. Berapa $E_b$ supaya rata-rata terjadi satu kesalahan dalam 10 tahun? Berapa untuk $10^{12}$ bit yang bersama-sama hanya boleh punya satu kesalahan? ¦ **A barrier that is high enough.** A bit is stored behind an energy barrier $E_b$. Through thermal motion it tries to cross $10^{13}$ times a second, and each attempt succeeds with probability $e^{-E_b/kT}$. Which $E_b$ gives one failure on average in 10 years? And for $10^{12}$ bits that may have only one failure together?
. **Langkah 1: satu bit.** Sepuluh tahun adalah $3.15\cdot10^8$ detik. Dari $10^{13}\cdot3.15\cdot10^8e^{-E_b/kT} = 1$, $E_b = kT\ln(3.15\cdot10^{21}) = 49.5kT = 1.28$ eV. ¦ **Step 1: one bit.** Ten years are $3.15\cdot10^8$ seconds. From $10^{13}\cdot3.15\cdot10^8e^{-E_b/kT} = 1$, $E_b = kT\ln(3.15\cdot10^{21}) = 49.5kT = 1.28$ eV.
. **Langkah 2: semua bit.** Tambahkan $\ln10^{12} = 27.6$: $77kT = 2.0$ eV. ¦ **Step 2: all bits.** Add $\ln10^{12} = 27.6$: $77kT = 2.0$ eV.
. **Artinya.** Penghalang untuk menyimpan data selama bertahun-tahun harus jauh lebih tinggi daripada $kT\ln2$. ¦ **What it means.** A barrier that keeps data for years must be far higher than $kT\ln2$.
}
{ **Setan Szilard.** Sebuah alat ("setan") mengukur bahwa satu partikel berada di setengah kiri sebuah kotak. Ia memasang sekat di tengah dan membiarkan partikel itu mendorongnya sampai ke ujung. Berapa kerja yang diperoleh? Mengapa ini tidak melanggar hukum kedua? Berapa kerja terbesarnya kalau pengukurannya salah dengan peluang $p$? ¦ **Szilard's demon.** A device (a "demon") measures that a single particle is in the left half of a box. It inserts a partition in the middle and lets the particle push it to the end. How much work does it gain? Why does this not break the second law? What is the largest work if the measurement is wrong with probability $p$?
. **Langkah 1: kerjanya.** Pemuaian isotermal dari setengah volume ke volume penuh memberi $kT\ln2$. ¦ **Step 1: the work.** The isothermal expansion from half the volume to the full volume gives $kT\ln2$.
. **Langkah 2: hukum kedua.** Untuk siklus berikutnya setan itu harus menghapus catatan pengukurannya. Itu paling sedikit melepaskan $kT\ln2$, sehingga keuntungan bersihnya tidak lebih dari nol. ¦ **Step 2: the second law.** For the next cycle the demon must erase its record of the measurement. That releases at least $kT\ln2$, so the net gain is at most zero.
. **Langkah 3: dengan kesalahan.** Biarkan sekatnya bergerak hanya sampai bagian volumenya $1-p$ dan $p$. Kerja rata-ratanya $kT\left[(1-p)\ln2(1-p) + p\ln2p\right] = kT\ln2\,[1 - h(p)]$. $\blacksquare$ ¦ **Step 3: with errors.** Let the partition move only until the shares of the volume are $1-p$ and $p$. The mean work is $kT\left[(1-p)\ln2(1-p) + p\ln2p\right] = kT\ln2\,[1 - h(p)]$. $\blacksquare$
. **Artinya.** Faktor $1-h(p)$ sama dengan [kapasitas](#/signals/lessons/kd-kapasitas) sebuah kanal komunikasi yang membalik bit dengan peluang $p$. Setiap bit informasi yang benar-benar diperoleh bernilai $kT\ln2$. ¦ **What it means.** The factor $1-h(p)$ equals the [capacity](#/signals/lessons/kd-kapasitas) of a communication channel that flips bits with probability $p$. Every bit of information really gained is worth $kT\ln2$.
}
? Bagaimana batas Landauer pada 4 K dibandingkan dengan pada 300 K? ¦ How does Landauer's limit at 4 K compare with that at 300 K?
+ 75 kali lebih kecil ¦ 75 times smaller
- Sama ¦ The same
- 75 kali lebih besar ¦ 75 times larger
- Nol ¦ Zero
^ Batasnya sebanding dengan $T$. Tetapi energi untuk pendinginannya paling sedikit sebesar yang dihemat. ¦ The limit is proportional to $T$. But the cooling costs at least as much energy as is saved.
? Operasi mana yang **tidak** menghapus informasi? ¦ Which operation does **not** erase information?
+ NOT
- AND
- OR
- NAND
^ Masukan NOT selalu bisa dihitung kembali dari keluarannya. ¦ The input of NOT can always be recovered from its output.
? Hambatan $R$ sebuah saklar yang menutup mendadak dibuat 10 kali lebih kecil. Bagaimana panas saat mengisi kapasitornya? ¦ The resistance $R$ of a switch that closes suddenly is made 10 times smaller. What happens to the heat of charging the capacitor?
+ Tetap $\frac12CV^2$ ¦ It stays $\frac12CV^2$
- Menjadi 10 kali lebih kecil ¦ It becomes 10 times smaller
- Menjadi 10 kali lebih besar ¦ It becomes 10 times larger
- Menjadi nol ¦ It becomes zero
^ Pengisiannya hanya menjadi lebih cepat. ¦ The charging only becomes faster.
? Tegangan catu yang naik lurus dibuat dua kali lebih lama. Apa yang terjadi pada panasnya, kalau $T\gg RC$? ¦ A linear voltage ramp is made twice as long. What happens to the heat, if $T\gg RC$?
+ Menjadi setengah ¦ It halves
- Menjadi seperempat ¦ It falls to a quarter
- Menjadi dua kali ¦ It doubles
- Tetap ¦ It is unchanged
^ Panasnya sebanding dengan $\frac{RC}T$. ¦ The heat is proportional to $\frac{RC}T$.
? Sebuah bit bernilai nol dengan peluang 99%. Berapa panas terkecil untuk menghapusnya? ¦ A bit is zero with probability 99%. What is the least heat needed to erase it?
+ $0.08\,kT\ln2$
- $kT\ln2$
- $0.99\,kT\ln2$
- 0
^ $h(0.01) = 0.081$.
? Berapa keluaran gerbang Toffoli untuk masukan $(1,1,0)$? ¦ What does the Toffoli gate give for the input $(1,1,0)$?
+ $(1,1,1)$
- $(1,1,0)$
- $(0,0,1)$
- $(0,1,1)$
^ Bit ketiganya $0\oplus1\cdot1=1$. ¦ The third bit is $0\oplus1\cdot1=1$.
`),

lesson('na-pita', 'na-batas', 'Struktur pita ¦ Band structure', 'Bab ini menurunkan pita energi langsung dari atom-atomnya, dan memakainya untuk grafena dan tabung nano karbon. ¦ This chapter derives energy bands directly from the atoms, and applies them to graphene and carbon nanotubes.', String.raw`
. Semua bab sebelumnya memakai [pita energi](#/electronics/lessons/na-paket), celah pita, dan massa efektif sebagai sesuatu yang diberikan. Di mana asalnya? Di bab ini kita mulai dari atom yang berjajar teratur, dan memperoleh semuanya dengan hitungan. ¦ All earlier chapters took [energy bands](#/electronics/lessons/na-paket), band gaps and effective masses as given. Where do they come from? In this chapter we start from atoms in a regular row, and obtain all of them by calculation.
: Kisi ¦ Lattice :: susunan titik yang berulang teratur di ruang. Jarak pengulangannya disebut **tetapan kisi** $a$. ¦ an arrangement of points that repeats regularly in space. The distance of repetition is the **lattice constant** $a$.
: Sel satuan ¦ Unit cell :: bagian terkecil yang, kalau diulang, menghasilkan seluruh kristal. Isinya bisa satu atom atau lebih. ¦ the smallest piece that produces the whole crystal when repeated. It can contain one atom or more.
# Gelombang di dalam kristal ¦ Waves in a crystal
{! Di potensial yang berulang setiap jarak $a$, setiap keadaan stasioner bisa dipilih sehingga $\psi(x+a) = e^{ika}\psi(x)$ (teorema Bloch). ¦ In a potential that repeats every distance $a$, all stationary states can be chosen such that $\psi(x+a) = e^{ika}\psi(x)$ (Bloch's theorem).
. **Asumsi:** kristalnya sempurna, dan setelah $N$ sel gelombangnya kembali ke nilai semula (syarat batas periodik). ¦ **Assumption:** the crystal is perfect, and after $N$ cells the wave returns to its original value (periodic boundary conditions).
. **Langkah 1: geseran.** Sebut $S$ operasi yang menggeser gelombang sejauh $a$: $S\psi(x) = \psi(x+a)$. Karena potensialnya berulang, menggeser lalu menghitung energi memberi hasil yang sama dengan urutan sebaliknya. $S$ dan operator energi $H$ karena itu punya fungsi eigen bersama, $S\psi = s\psi$. ¦ **Step 1: a shift.** Call $S$ the operation that shifts a wave by $a$: $S\psi(x) = \psi(x+a)$. Because the potential repeats, shifting and then computing the energy gives the same as the reverse order. $S$ and the energy operator $H$ therefore share eigenfunctions, $S\psi = s\psi$.
. **Langkah 2: nilai $s$.** Setelah $N$ geseran kita kembali ke awal, sehingga $s^N = 1$. Jadi $s = e^{ika}$ dengan $k = \frac{2\pi j}{Na}$ dan $j$ bilangan bulat. $\blacksquare$ ¦ **Step 2: the value of $s$.** After $N$ shifts we are back at the start, so $s^N = 1$. Hence $s = e^{ika}$ with $k = \frac{2\pi j}{Na}$ and $j$ an integer. $\blacksquare$
. **Artinya.** Elektron di kristal sempurna adalah gelombang yang sama kuatnya di setiap sel. Ia tidak dihamburkan oleh atom-atom kisi. Hambatan listrik berasal dari yang **tidak** berulang, yaitu getaran dan pengotor. ¦ **What it means.** An electron in a perfect crystal is a wave that is equally strong in every cell. It is not scattered by the atoms of the lattice. Electrical resistance comes from what does **not** repeat, namely vibrations and impurities.
. **Akibatnya untuk logam.** Ada tepat $N$ nilai $k$ yang berbeda, yaitu di $-\frac\pi a < k \le \frac\pi a$. Setiap pita karena itu punya tempat untuk **dua elektron per sel**, satu untuk setiap spin. Kalau jumlah elektron per sel ganjil, paling sedikit satu pita terisi sebagian, dan bahannya logam. ¦ **What it implies for metals.** There are exactly $N$ different values of $k$, those with $-\frac\pi a < k \le \frac\pi a$. Every band therefore has room for **two electrons per cell**, one for each spin. If the number of electrons per cell is odd, at least one band is partly filled, and the material is a metal.
. **Batas berlakunya:** aturan ini gagal kalau tolakan di antara elektron lebih besar daripada lebar pitanya. Bahan seperti itu disebut isolator Mott. ¦ **Where it stops:** the rule fails if the repulsion between electrons is larger than the width of the band. Such materials are called Mott insulators.
}
. Teorema ini memberi bentuk gelombangnya, tetapi belum energinya. Untuk itu kita perlu model atomnya. ¦ The theorem gives the form of the waves, but not yet their energy. For that we need a model of the atoms.
: Model ikatan kuat (tight binding) ¦ Tight-binding model :: model yang menganggap elektron biasanya berada di sebuah atom, di orbital berenergi $\epsilon_0$, dan sesekali melompat ke atom tetangga. **Energi lompatan** $t$ menyatakan seberapa mudah lompatan itu. ¦ a model in which an electron usually sits on one atom, in an orbital of energy $\epsilon_0$, and sometimes hops to a neighbouring atom. The **hopping energy** $t$ says how easily it hops.
{! Rantai atom dengan energi orbital $\epsilon_0$ dan lompatan $-t$ ke tetangga terdekat punya pita $E(k) = \epsilon_0 - 2t\cos ka$, dengan massa efektif $m^* = \frac{\hbar^2}{2ta^2}$ di dasar pitanya. ¦ A chain of atoms with orbital energy $\epsilon_0$ and hopping $-t$ to nearest neighbours has the band $E(k) = \epsilon_0 - 2t\cos ka$, with an effective mass $m^* = \frac{\hbar^2}{2ta^2}$ at the bottom of the band.
. **Asumsi:** setiap atom punya satu orbital, dan elektron hanya melompat ke tetangga terdekat. ¦ **Assumption:** every atom has one orbital, and electrons hop only to nearest neighbours.
. **Langkah 1: persamaannya.** Sebut $\psi_n$ amplitudo di atom ke-$n$. Persamaan Schrödinger menjadi $E\psi_n = \epsilon_0\psi_n - t(\psi_{n-1}+\psi_{n+1})$. ¦ **Step 1: the equation.** Call $\psi_n$ the amplitude on atom $n$. Schrödinger's equation becomes $E\psi_n = \epsilon_0\psi_n - t(\psi_{n-1}+\psi_{n+1})$.
. **Langkah 2: masukkan gelombang Bloch.** Dengan $\psi_n = e^{ikna}$, $E=\epsilon_0-t(e^{-ika}+e^{ika})=\epsilon_0-2t\cos ka$. ¦ **Step 2: insert a Bloch wave.** With $\psi_n = e^{ikna}$, $E=\epsilon_0-t(e^{-ika}+e^{ika})=\epsilon_0-2t\cos ka$.
. **Langkah 3: di dekat dasar pita.** Untuk $k$ yang kecil $\cos ka \approx 1 - \frac{k^2a^2}2$, sehingga $E \approx \epsilon_0 - 2t + ta^2k^2$. Samakan suku terakhirnya dengan $\frac{\hbar^2k^2}{2m^*}$. $\blacksquare$ ¦ **Step 3: near the bottom of the band.** For small $k$, $\cos ka \approx 1 - \frac{k^2a^2}2$, so $E \approx \epsilon_0 - 2t + ta^2k^2$. Set the last term equal to $\frac{\hbar^2k^2}{2m^*}$. $\blacksquare$
. **Artinya.** Satu tingkat atom melebar menjadi pita selebar $4t$. Atom yang berjauhan punya $t$ yang kecil, sehingga pitanya sempit dan elektronnya berat. ¦ **What it means.** A single atomic level widens into a band of width $4t$. Atoms far apart have a small $t$, so the band is narrow and the electrons are heavy.
. **Batas berlakunya:** silikon memerlukan paling sedikit empat orbital per atom dan ruang $k$ tiga dimensi. Prinsipnya sama, tetapi hitungannya memerlukan komputer. ¦ **Where it stops:** silicon needs at least four orbitals per atom and a three-dimensional $k$ space. The principle is the same, but the calculation needs a computer.
}
{= Sebuah rantai punya $a = 0.5$ nm dan $t = 1$ eV. Berapa lebar pita dan massa efektifnya? ¦ A chain has $a = 0.5$ nm and $t = 1$ eV. What are its band width and effective mass?
. **Lebar pitanya.** $4t=4$ eV. ¦ **The band width.** $4t=4$ eV.
. **Massa efektifnya.** Dengan $\frac{\hbar^2}{m_0}=0.0762$ eV·nm², $m^* = \frac{0.0762}{2\cdot1\cdot0.25}m_0 = 0.15m_0$. ¦ **The effective mass.** With $\frac{\hbar^2}{m_0}=0.0762$ eV·nm², $m^* = \frac{0.0762}{2\cdot1\cdot0.25}m_0 = 0.15m_0$.
. **Artinya.** Nilai ini mirip dengan massa di silikon, padahal kita hanya memakai dua angka. ¦ **What it means.** This is similar to the mass in silicon, although we used only two numbers.
}
. Kalau lompatannya bergantian besar dan kecil, $t_1$ dan $t_2$, satu sel berisi dua atom, dan pitanya terbelah menjadi dua dengan celah di antaranya. Tantangan pertama membuktikannya. ¦ If the hoppings alternate between large and small, $t_1$ and $t_2$, a cell contains two atoms, and the band splits into two with a gap between them. The first challenge proves this.
& na-rantai Pita sebuah rantai dengan dua lompatan yang bergantian. Geser $t_2$: celahnya $2|t_1-t_2|$. ¦ The bands of a chain with two alternating hoppings. Slide $t_2$: the gap is $2|t_1-t_2|$.
# Grafena dan tabung nano ¦ Graphene and nanotubes
: Grafena ¦ Graphene :: selembar karbon setebal satu atom dengan susunan sarang lebah. Setiap selnya berisi dua atom, dan setiap atom punya satu elektron yang bisa melompat. ¦ a sheet of carbon one atom thick with a honeycomb arrangement. Each cell contains two atoms, and each atom has one electron that can hop.
. Hitungan yang sama di dua dimensi memberi $E = \pm t\left|1 + e^{i\mathbf k\cdot\mathbf a_1} + e^{i\mathbf k\cdot\mathbf a_2}\right|$, dengan $\mathbf a_1$ dan $\mathbf a_2$ dua vektor yang mengulang selnya. Ketiga suku itu berasal dari tiga tetangga setiap atom. ¦ The same calculation in two dimensions gives $E = \pm t\left|1 + e^{i\mathbf k\cdot\mathbf a_1} + e^{i\mathbf k\cdot\mathbf a_2}\right|$, with $\mathbf a_1$ and $\mathbf a_2$ the two vectors that repeat the cell. The three terms come from the three neighbours of each atom.
. Tiga bilangan kompleks yang panjangnya 1 berjumlah nol kalau arahnya saling berjarak 120°. Itu terjadi di dua titik di ruang $k$, yang disebut $K$ dan $K'$. Di sana kedua pita **bersentuhan**, sehingga grafena tidak punya celah. ¦ Three complex numbers of length 1 add up to zero if their directions are 120° apart. That happens at two points in $k$ space, called $K$ and $K'$. There the two bands **touch**, so graphene has no gap.
. Di dekat titik itu energinya $E = \pm\hbar v|\mathbf q|$, dengan $\mathbf q$ jarak dari titik $K$ di ruang $k$ dan $\hbar v = \frac32td_{CC} = 0.575$ eV·nm. $d_{CC}$ adalah jarak di antara dua atom karbon. Bentuknya kerucut, bukan parabola. Hubungan yang sama berlaku untuk cahaya, tetapi kecepatan $v$ di sini sekitar 340 kali lebih kecil. ¦ Near these points the energy is $E = \pm\hbar v|\mathbf q|$, with $\mathbf q$ the distance from the point $K$ in $k$ space and $\hbar v = \frac32td_{CC} = 0.575$ eV·nm. $d_{CC}$ is the distance between two carbon atoms. The shape is a cone, not a parabola. Light obeys the same relation, but the velocity $v$ here is about 340 times smaller.
: Tabung nano $(n,m)$ ¦ Nanotube $(n,m)$ :: grafena yang digulung sehingga vektor kelilingnya $\mathbf C=n\mathbf a_1+m\mathbf a_2$, dengan $n$ dan $m$ bilangan bulat. ¦ graphene rolled up so that the vector around it is $\mathbf C=n\mathbf a_1+m\mathbf a_2$, with integers $n$ and $m$.
{= Gelombang di sekeliling tabung nano harus kembali ke dirinya sendiri, sehingga hanya nilai $k$ tertentu yang diizinkan. Akibatnya (tantangan kedua) tabung $(n,m)$ bersifat logam kalau $n - m$ habis dibagi 3. Kalau tidak, tabung itu semikonduktor dengan celah $E_g = \frac{4\hbar v}{3d}$, dengan garis tengah $d = \frac{0.246}\pi\sqrt{n^2+nm+m^2}$ nm. Hitung untuk (13, 0). ¦ A wave around a nanotube must return to itself, so only certain values of $k$ are allowed. As a result (second challenge), the tube $(n,m)$ is metallic if $n - m$ is divisible by 3. If not, it is a semiconductor with a gap $E_g = \frac{4\hbar v}{3d}$, with diameter $d = \frac{0.246}\pi\sqrt{n^2+nm+m^2}$ nm. Work it out for (13, 0).
. **Jenisnya.** 13 tidak habis dibagi 3, sehingga tabung ini semikonduktor. ¦ **Its kind.** 13 is not divisible by 3, so this tube is a semiconductor.
. **Celahnya.** $d = 1.02$ nm dan $E_g = 0.75$ eV. ¦ **Its gap.** $d = 1.02$ nm and $E_g = 0.75$ eV.
. **Artinya.** Tabung (12, 0), yang hanya sedikit lebih kecil, adalah logam. Sekitar sepertiga dari semua tabung yang tumbuh bersifat logam dan harus dipisahkan sebelum tabung nano bisa dipakai di transistor. ¦ **What it means.** The tube (12, 0), only slightly smaller, is a metal. About a third of all tubes that grow are metallic, and they must be sorted out before nanotubes can be used in transistors.
}
# Ringkasan ¦ Summary
| Sistem ¦ System | Energi ¦ Energy |
| Kristal apa pun ¦ Any crystal | $\psi(x+a) = e^{ika}\psi(x)$ |
| Rantai dengan satu atom per sel ¦ Chain with one atom per cell | $\epsilon_0-2t\cos ka$ |
| Rantai dengan lompatan bergantian ¦ Chain with alternating hoppings | $\pm\sqrt{t_1^2+t_2^2+2t_1t_2\cos ka}$ |
| Grafena di dekat $K$ ¦ Graphene near $K$ | $\pm\hbar v\lvert\mathbf q\rvert$ |
| Tabung nano semikonduktor ¦ Semiconducting nanotube | $E_g=\frac{4\hbar v}{3d}$ |
# Tantangan ¦ Challenges
{ **Dari mana celah berasal?** Sebuah rantai punya lompatan yang bergantian, $t_1$ dan $t_2$. Buktikan bahwa $E = \pm\sqrt{t_1^2+t_2^2+2t_1t_2\cos ka}$, dengan $a$ panjang sel yang berisi dua atom, dan bahwa celahnya $2|t_1-t_2|$. Mengapa rantai karbon di poliasetilena memilih jarak yang bergantian, bukan jarak yang sama? ¦ **Where do gaps come from?** A chain has alternating hoppings $t_1$ and $t_2$. Prove that $E = \pm\sqrt{t_1^2+t_2^2+2t_1t_2\cos ka}$, with $a$ the length of the cell of two atoms, and that the gap is $2|t_1-t_2|$. Why does the carbon chain in polyacetylene choose alternating distances rather than equal ones?
. **Langkah 1: dua atom per sel.** Kedua amplitudonya memenuhi persamaan matriks dengan $H = -\begin{pmatrix}0 & t_1+t_2e^{-ika}\\t_1+t_2e^{ika} & 0\end{pmatrix}$. Nilai eigennya memenuhi $E^2 = |t_1+t_2e^{ika}|^2$. ¦ **Step 1: two atoms per cell.** Their two amplitudes obey a matrix equation with $H = -\begin{pmatrix}0 & t_1+t_2e^{-ika}\\t_1+t_2e^{ika} & 0\end{pmatrix}$. Its eigenvalues satisfy $E^2 = |t_1+t_2e^{ika}|^2$.
. **Langkah 2: celahnya.** $|E|$ paling kecil di $ka = \pi$, yaitu $|t_1-t_2|$. Jarak kedua pitanya dua kali itu. $\blacksquare$ ¦ **Step 2: the gap.** $|E|$ is smallest at $ka = \pi$, where it is $|t_1-t_2|$. The distance between the bands is twice that. $\blacksquare$
. **Langkah 3: poliasetilena.** Dengan satu elektron per atom, hanya pita bawah yang terisi. Kalau celahnya terbuka, semua keadaan terisi di dekatnya turun energinya. Untuk pergeseran atom $\delta$ yang kecil, keuntungannya sebanding dengan $\delta^2\ln\frac1\delta$, yang lebih besar daripada energi elastis $\propto\delta^2$. Gejala ini disebut transisi Peierls. ¦ **Step 3: polyacetylene.** With one electron per atom, only the lower band is filled. When a gap opens, all filled states near it go down in energy. For a small shift $\delta$ of the atoms, the gain goes as $\delta^2\ln\frac1\delta$, which exceeds the elastic energy $\propto\delta^2$. This is called the Peierls transition.
}
{ **Aturan 3.** Vektor keliling sebuah tabung $\mathbf C = n\mathbf a_1 + m\mathbf a_2$, dan di titik $K$ berlaku $\mathbf K\cdot\mathbf a_1 = \frac{2\pi}3$ dan $\mathbf K\cdot\mathbf a_2 = -\frac{2\pi}3$. Buktikan bahwa tabung itu logam kalau $n - m$ habis dibagi 3, dan buktikan rumus celahnya. ¦ **The rule of 3.** The vector around a tube is $\mathbf C = n\mathbf a_1 + m\mathbf a_2$, and at the point $K$ we have $\mathbf K\cdot\mathbf a_1 = \frac{2\pi}3$ and $\mathbf K\cdot\mathbf a_2 = -\frac{2\pi}3$. Prove that the tube is metallic if $n - m$ is divisible by 3, and prove the formula for the gap.
. **Langkah 1: nilai $\mathbf k$ yang diizinkan.** Gelombangnya harus kembali setelah satu keliling: $\mathbf k\cdot\mathbf C = 2\pi j$. Di ruang $k$ itu deretan garis yang sejajar. ¦ **Step 1: the allowed $\mathbf k$.** The wave must return after going round once: $\mathbf k\cdot\mathbf C = 2\pi j$. In $k$ space this is a row of parallel lines.
. **Langkah 2: logam.** Salah satu garis melewati $K$ kalau $\mathbf K\cdot\mathbf C = \frac{2\pi}3(n-m)$ kelipatan $2\pi$, yaitu kalau $n-m$ habis dibagi 3. Kedua pitanya lalu bersentuhan. $\blacksquare$ ¦ **Step 2: metallic.** One of the lines passes through $K$ if $\mathbf K\cdot\mathbf C = \frac{2\pi}3(n-m)$ is a multiple of $2\pi$, that is if $n-m$ is divisible by 3. The two bands then touch. $\blacksquare$
. **Langkah 3: celahnya.** Kalau tidak, garis terdekat berjarak $q$ dari $K$ dengan $q\,|\mathbf C| = \frac{2\pi}3$. Karena $|\mathbf C|=\pi d$, $q = \frac{2}{3d}$, dan $E_g = 2\hbar vq=\frac{4\hbar v}{3d}$. $\blacksquare$ ¦ **Step 3: the gap.** If not, the nearest line lies a distance $q$ from $K$ with $q\,|\mathbf C| = \frac{2\pi}3$. Since $|\mathbf C|=\pi d$, $q = \frac{2}{3d}$, and $E_g = 2\hbar vq=\frac{4\hbar v}{3d}$. $\blacksquare$
}
{ **Osilasi Bloch.** Di medan listrik $F$ yang tetap, $k$ naik terus, dan setelah bertambah $\frac{2\pi}a$ elektronnya kembali ke keadaan yang sama. Buktikan bahwa elektron itu **berosilasi** dengan periode $\frac{h}{qFa}$. Mengapa gejala ini tidak terlihat di silikon ($a = 0.54$ nm, $F = 10^7$ V/m, satu tumbukan setiap 0.1 ps), tetapi terlihat di **kisi super**, yaitu lapisan-lapisan yang berulang setiap 10 nm? ¦ **Bloch oscillations.** In a constant electric field $F$, $k$ keeps growing, and after it has risen by $\frac{2\pi}a$ the electron is back in the same state. Prove that the electron **oscillates** with period $\frac{h}{qFa}$. Why is this not seen in silicon ($a = 0.54$ nm, $F = 10^7$ V/m, one collision every 0.1 ps), but seen in a **superlattice**, a stack of layers that repeats every 10 nm?
. **Langkah 1: periodenya.** Besarnya $\hbar\frac{dk}{dt} = qF$, sehingga satu putaran memerlukan $\frac{2\pi\hbar}{aqF}=\frac h{qFa}$. Kecepatannya $v(k)$ periodik dengan rata-rata nol, jadi elektronnya hanya bergerak bolak-balik. $\blacksquare$ ¦ **Step 1: the period.** In magnitude $\hbar\frac{dk}{dt} = qF$, so one round takes $\frac{2\pi\hbar}{aqF}=\frac h{qFa}$. The velocity $v(k)$ is periodic with zero mean, so the electron only moves back and forth. $\blacksquare$
. **Langkah 2: silikon.** $\frac{4.14}{0.0054}$ fs, yaitu 0.77 ps. Elektronnya sudah bertumbukan sekitar tujuh kali sebelum satu osilasi selesai. ¦ **Step 2: silicon.** $\frac{4.14}{0.0054}$ fs, which is 0.77 ps. The electron has collided about seven times before one oscillation is complete.
. **Langkah 3: kisi super.** Periodenya 41 fs, lebih pendek daripada waktu di antara dua tumbukan. ¦ **Step 3: the superlattice.** Its period is 41 fs, shorter than the time between two collisions.
}
? Sebuah rantai punya satu orbital dan satu elektron per atom, dengan jarak yang sama. Jenis bahan apa itu? ¦ A chain has one orbital and one electron per atom, with equal distances. What kind of material is it?
+ Logam ¦ A metal
- Isolator ¦ An insulator
- Semikonduktor ¦ A semiconductor
- Superkonduktor ¦ A superconductor
^ Pitanya memuat dua elektron per atom, jadi hanya setengah penuh. ¦ The band holds two electrons per atom, so it is only half full.
? Energi lompatan $t$ dibuat setengahnya. Apa yang terjadi pada massa efektifnya? ¦ The hopping energy $t$ is halved. What happens to the effective mass?
+ Menjadi dua kali ¦ It doubles
- Menjadi setengah ¦ It halves
- Menjadi empat kali ¦ It becomes four times larger
- Tetap ¦ It is unchanged
^ $m^*$ sebanding dengan $\frac1t$. ¦ $m^*$ is proportional to $\frac1t$.
? Bagaimana massa efektif di **puncak** pita $-2t\cos ka$? ¦ What is the effective mass at the **top** of the band $-2t\cos ka$?
+ Negatif ¦ Negative
- Nol ¦ Zero
- Sama dengan di dasar pita ¦ The same as at the bottom
- Tak hingga ¦ Infinite
^ Kelengkungannya terbalik di sana. Pita yang hampir penuh karena itu berperilaku seperti berisi muatan positif, yaitu hole. ¦ The curvature is reversed there. A nearly full band therefore behaves as if it contained positive charges, the holes.
? Apa jenis tabung nano (9, 3)? ¦ What kind of nanotube is (9, 3)?
+ Logam ¦ Metallic
- Semikonduktor ¦ Semiconducting
- Isolator ¦ Insulating
- Tabung ini tidak mungkin ada ¦ This tube cannot exist
^ $9 - 3 = 6$ habis dibagi 3. ¦ $9 - 3 = 6$ is divisible by 3.
? Garis tengah sebuah tabung semikonduktor dibuat dua kali lebih besar. Apa yang terjadi pada celahnya? ¦ The diameter of a semiconducting tube is made twice as large. What happens to its gap?
+ Menjadi setengah ¦ It halves
- Menjadi dua kali ¦ It doubles
- Menjadi seperempat ¦ It falls to a quarter
- Tetap ¦ It is unchanged
^ $E_g$ sebanding dengan $\frac1d$. ¦ $E_g$ is proportional to $\frac1d$.
? Mengapa elektron di kristal sempurna tidak mengalami hambatan? ¦ Why do electrons in a perfect crystal meet no resistance?
+ Karena gelombang Bloch tidak dihamburkan oleh kisi yang berulang ¦ Because Bloch waves are not scattered by a repeating lattice
- Karena elektronnya tidak bermassa ¦ Because the electrons have no mass
- Karena tidak ada atom di dalamnya ¦ Because there are no atoms inside
- Karena medan listriknya nol ¦ Because the electric field is zero
^ Hanya penyimpangan dari pola yang berulang yang menghamburkan elektron. ¦ Only deviations from the repeating pattern scatter electrons.
`),
];
