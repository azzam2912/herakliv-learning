// Quantum platforms, part 2: matter and machines. NV centres, transmons, trapped ions, cold cables, error mitigation.
import { lesson } from '../notation.js';

export const PK_MATTER = [
lesson('pk-nv', 'pk-benda', 'Pusat NV di berlian ¦ NV centres in diamond', 'Satu atom yang salah tempat di berlian jadi kompas kuantum yang bekerja di suhu ruangan. ¦ One misplaced atom in a diamond becomes a quantum compass that works at room temperature.', String.raw`
. Di berlian, satu atom nitrogen di sebelah satu tempat kosong (**nitrogen-vacancy**, NV) menjebak dua elektron tak berpasangan: spin 1, dengan $m=-1,0,+1$. Ia bisa disiapkan dan dibaca dengan cahaya hijau: keadaan $m=0$ bersinar merah lebih terang daripada $m=\pm1$. ¦ In diamond, a nitrogen atom next to an empty site (**nitrogen-vacancy**, NV) traps two unpaired electrons: a spin 1, with $m=-1,0,+1$. It can be prepared and read with green light: the state $m=0$ glows red more brightly than $m=\pm1$.
= \frac Hh=D\,S_z^2+\gamma\,\mathbf B\cdot\mathbf S,\qquad D=2.87\text{ GHz},\quad\gamma=28.03\text{ GHz/T}
. $z$ adalah sumbu dari nitrogen ke tempat kosong. $D$ berasal dari tarik-menarik kedua elektronnya dan ada walaupun nggak ada medan. Menyapu frekuensi gelombang mikro sambil melihat terangnya memberi dua lembah, $f_1$ dan $f_2$: **ODMR**. ¦ $z$ is the axis from the nitrogen to the vacancy. $D$ comes from the interaction of the two electrons and is there without any field. Sweeping a microwave frequency while watching the brightness gives two dips, $f_1$ and $f_2$: **ODMR**.
& pk-odmr Dua frekuensi ODMR terhadap medan, untuk medan yang miring. Penggeser: sudut antara medan dan sumbu NV. ¦ The two ODMR frequencies against the field, for a tilted field. Slider: the angle between the field and the NV axis.
# Dari dua garis ke kuat medan ¦ From two lines to the field
{! Berapa pun arah medannya: $f_1^2+f_2^2-f_1f_2=D^2+3(\gamma B)^2$. Jadi kuat medan bisa dibaca **tanpa** tahu arahnya. ¦ Whatever the direction of the field: $f_1^2+f_2^2-f_1f_2=D^2+3(\gamma B)^2$. So the strength of the field can be read **without** knowing its direction.
. **Asumsi:** cuma dua suku di Hamiltonian di atas; tegangan kristal dan inti nitrogen diabaikan. ¦ **Assumption:** only the two terms of the Hamiltonian above; strain in the crystal and the nitrogen nucleus are ignored.
. Geser nol energinya: $H'=D\left(S_z^2-\frac23\right)+\gamma\mathbf B\cdot\mathbf S$ punya jejak nol, dan $f_1,f_2$ (selisih dari tingkat terendah) nggak berubah. Tingkatnya $\lambda_1$, $\lambda_1+f_1$, $\lambda_1+f_2$ berjumlah nol, jadi ¦ Shift the zero of energy: $H'=D\left(S_z^2-\frac23\right)+\gamma\mathbf B\cdot\mathbf S$ is traceless, and $f_1,f_2$ (measured from the lowest level) do not change. The levels $\lambda_1$, $\lambda_1+f_1$, $\lambda_1+f_2$ add up to zero, so
= \sum\lambda_i^2=\tfrac23\left(f_1^2+f_2^2-f_1f_2\right)
. Jumlah kuadrat nilai eigen adalah $\operatorname{tr}H'^2$. Untuk spin 1: $\operatorname{tr}\left(S_z^2-\frac23\right)^2=\frac19+\frac19+\frac49=\frac23$, $\operatorname{tr}(\mathbf n\cdot\mathbf S)^2=2$, dan suku silangnya $\operatorname{tr}\left(S_z^2\,\mathbf n\cdot\mathbf S\right)=0$. Jadi $\operatorname{tr}H'^2=\frac23D^2+2(\gamma B)^2$. ¦ The sum of squared eigenvalues is $\operatorname{tr}H'^2$. For spin 1: $\operatorname{tr}\left(S_z^2-\frac23\right)^2=\frac19+\frac19+\frac49=\frac23$, $\operatorname{tr}(\mathbf n\cdot\mathbf S)^2=2$, and the cross term $\operatorname{tr}\left(S_z^2\,\mathbf n\cdot\mathbf S\right)=0$. So $\operatorname{tr}H'^2=\frac23D^2+2(\gamma B)^2$.
. Samakan dan kalikan $\frac32$ ✓. $\blacksquare$ ¦ Set them equal and multiply by $\frac32$ ✓. $\blacksquare$
. **Batas berlakunya:** kalau medannya besar dan miring, $m$ bercampur dan cahayanya kehilangan kontras, jadi garisnya ada tapi nggak terlihat. ¦ **Where it stops:** a strong tilted field mixes the values of $m$ and the light loses its contrast: the lines exist but cannot be seen.
}
{= Terukur $f_1=2798.10$ dan $f_2=2943.75$ MHz. Berapa $B$ dan sudutnya terhadap sumbu NV? ¦ Measured: $f_1=2798.10$ and $f_2=2943.75$ MHz. What are $B$ and its angle to the NV axis?
. $f_1^2+f_2^2-f_1f_2-D^2=21\,214$ MHz², jadi $\gamma B=\sqrt{\frac{21\,214}3}=84.1$ MHz dan $B=3.00$ mT. ¦ $f_1^2+f_2^2-f_1f_2-D^2=21\,214$ MHz², so $\gamma B=\sqrt{\frac{21\,214}3}=84.1$ MHz and $B=3.00$ mT.
. Untuk $\gamma B\ll D$ bagian yang tegak lurus menggeser kedua garis sama-sama, dan yang sejajar memisahkannya: $f_2-f_1\approx2\gamma B\cos\theta$. Jadi $\cos\theta=\frac{145.65}{168.2}=0.866$: 30°. ¦ For $\gamma B\ll D$ the perpendicular part shifts both lines together and the parallel part splits them: $f_2-f_1\approx2\gamma B\cos\theta$. So $\cos\theta=\frac{145.65}{168.2}=0.866$: 30°.
. Kristal berlian punya empat arah NV. Delapan garisnya memberi ketiga komponen medan sekaligus. ¦ A diamond has NVs along four directions. Their eight lines give all three components of the field at once.
}
# Seteliti apa ¦ How precise
{! Dengan [pengukuran Ramsey](#/quantum/lessons/qs-rabi) selama $\tau$ yang diulang terus, medan terkecil yang terdeteksi dalam waktu $T$ adalah $\frac{\eta_B}{\sqrt T}$, dengan $\eta_B=\frac1{2\pi\gamma C\sqrt{\bar n\,\tau}}$. ¦ With a [Ramsey measurement](#/quantum/lessons/qs-rabi) of length $\tau$, repeated all the time, the smallest field detected in a time $T$ is $\frac{\eta_B}{\sqrt T}$, with $\eta_B=\frac1{2\pi\gamma C\sqrt{\bar n\,\tau}}$.
. **Asumsi:** tiap ulangan memberi rata-rata $\bar n(1+C\sin\varphi)$ foton dengan $\varphi=2\pi\gamma B\tau$, deraunya cuma [derau tembak](#/quantum/lessons/pk-sensor), menyiapkan dan membaca makan waktu jauh lebih pendek dari $\tau$, dan $\tau<T_2^*$. ¦ **Assumptions:** each repeat gives on average $\bar n(1+C\sin\varphi)$ photons with $\varphi=2\pi\gamma B\tau$, the only noise is [shot noise](#/quantum/lessons/pk-sensor), preparing and reading take much less time than $\tau$, and $\tau<T_2^*$.
. Di sekitar $\varphi=0$, medan $B$ mengubah hitungan sebesar $\bar nC\cdot2\pi\gamma\tau B$, sedangkan deraunya $\sqrt{\bar n}$. Satu ulangan: $\delta B=\frac1{2\pi\gamma\tau C\sqrt{\bar n}}$. ¦ Near $\varphi=0$ a field $B$ changes the count by $\bar nC\cdot2\pi\gamma\tau B$, while the noise is $\sqrt{\bar n}$. One repeat: $\delta B=\frac1{2\pi\gamma\tau C\sqrt{\bar n}}$.
. Dalam waktu $T$ ada $\frac T\tau$ ulangan, dan galatnya turun dengan akarnya: $\frac1{2\pi\gamma C\sqrt{\bar n\tau}}\cdot\frac1{\sqrt T}$. $\blacksquare$ ¦ A time $T$ holds $\frac T\tau$ repeats, and the error falls with their square root: $\frac1{2\pi\gamma C\sqrt{\bar n\tau}}\cdot\frac1{\sqrt T}$. $\blacksquare$
. **Batas berlakunya:** rumus ini menyuruh memperpanjang $\tau$, tapi setelah $T_2^*$ kontrasnya hilang. Dan $\bar n$ biasanya jauh di bawah 1, jadi satu ulangan hampir nggak memberi tahu apa-apa. ¦ **Where it stops:** the formula says to lengthen $\tau$, but beyond $T_2^*$ the contrast is gone. And $\bar n$ is usually far below 1, so a single repeat tells almost nothing.
}
{= $\bar n=0.03$, $C=0.15$, $\tau=1$ µs. Berapa $\eta_B$ untuk satu NV, dan untuk $10^9$ NV sekaligus? ¦ $\bar n=0.03$, $C=0.15$, $\tau=1$ µs. What is $\eta_B$ for one NV, and for $10^9$ NVs at once?
. Satu: $2.2\times10^{-7}$ T/√Hz. Dalam satu detik medan Bumi (50 µT) terbaca sampai 0.4%, oleh kompas sebesar satu atom. ¦ One: $2.2\times10^{-7}$ T/√Hz. In one second the Earth's field (50 µT) is read to 0.4%, by a compass the size of an atom.
. $10^9$ NV memberi $10^9$ kali lebih banyak foton, jadi $\sqrt{10^9}$ kali lebih teliti: 6.9 pT/√Hz. Yang satu unggul di ukuran, yang banyak di ketelitian. ¦ $10^9$ NVs give $10^9$ times the photons, so $\sqrt{10^9}$ times the precision: 6.9 pT/√Hz. One wins in size, many in precision.
}
# Tantangan ¦ Challenges
{ Tegangan kristal menambah $E\left(S_x^2-S_y^2\right)$. Dengan medan sejajar sumbu, buktikan $f_{1,2}=D\mp\sqrt{E^2+(\gamma B)^2}$. Berapa jaraknya untuk $E=5$ MHz, $B=0.1$ mT? Apa untungnya bekerja di $B=0$? ¦ Strain in the crystal adds $E\left(S_x^2-S_y^2\right)$. With the field along the axis, prove $f_{1,2}=D\mp\sqrt{E^2+(\gamma B)^2}$. How far apart are the lines for $E=5$ MHz, $B=0.1$ mT? What is the advantage of working at $B=0$?
. $S_x^2-S_y^2=\frac{S_+^2+S_-^2}2$ cuma menghubungkan $m=+1$ dan $m=-1$, dengan elemen 1. $m=0$ nggak tersentuh, energinya 0. ¦ $S_x^2-S_y^2=\frac{S_+^2+S_-^2}2$ only connects $m=+1$ and $m=-1$, with element 1. $m=0$ is untouched, with energy 0.
. Tinggal matriks $\begin{bmatrix}D+\gamma B&E\\E&D-\gamma B\end{bmatrix}$ ✓. Dengan $\gamma B=2.80$ MHz: $\sqrt{25+7.86}=5.73$, jadi jaraknya 11.5 MHz. ¦ What is left is the matrix $\begin{bmatrix}D+\gamma B&E\\E&D-\gamma B\end{bmatrix}$ ✓. With $\gamma B=2.80$ MHz: $\sqrt{25+7.86}=5.73$, so the lines are 11.5 MHz apart.
. Di $B=0$ turunannya terhadap $B$ nol: derau magnet cuma terasa di orde dua, jadi koherensinya lebih panjang. Buruk untuk kompas, bagus untuk memori. Ini kisi yang sama dengan [jam amonia](#/quantum/lessons/sp-amonia). $\blacksquare$ ¦ At $B=0$ the derivative with respect to $B$ vanishes: magnetic noise enters only at second order, so coherence lasts longer. Bad for a compass, good for a memory. It is the same matrix as in the [ammonia clock](#/quantum/lessons/sp-amonia). $\blacksquare$
}
{ Medan yang berayun, $B\cos(2\pi ft)$, diukur dengan **gema**: pulsa $\pi$ di setiap titik nolnya. Buktikan fasenya $\frac2\pi\cdot2\pi\gamma BT$. Kalau $T_2^*=1$ µs dan $T_2=100$ µs, berapa kali lebih teliti dibanding Ramsey untuk medan tetap? ¦ An oscillating field $B\cos(2\pi ft)$ is measured with **echoes**: a $\pi$ pulse at each of its zeros. Prove that the phase is $\frac2\pi\cdot2\pi\gamma BT$. If $T_2^*=1$ µs and $T_2=100$ µs, how many times more precise is it than Ramsey with a constant field?
. Tiap pulsa $\pi$ membalik tanda fase yang terkumpul. Kalau baliknya tepat di titik nol, yang dijumlah adalah $|\cos|$, dengan rata-rata $\frac2\pi$ ✓. Derau lambat (yang membatasi $T_2^*$) malah saling hapus. ¦ Each $\pi$ pulse reverses the sign of the phase being collected. If that happens exactly at the zeros, what adds up is $|\cos|$, with mean $\frac2\pi$ ✓. Slow noise (which sets $T_2^*$) cancels instead.
. $\eta_B\propto\frac1{\sqrt\tau}$, jadi $\sqrt{100}\cdot\frac2\pi=6.4$ kali lebih teliti. Harganya: cuma medan di frekuensi yang cocok yang terlihat. $\blacksquare$ ¦ $\eta_B\propto\frac1{\sqrt\tau}$, so $\sqrt{100}\cdot\frac2\pi=6.4$ times more precise. The price: only fields at the matching frequency are seen. $\blacksquare$
}
{ $D$ turun 74 kHz per kelvin. Medannya sejajar sumbu. Tunjukkan bagaimana $f_1$ dan $f_2$ memisahkan suhu dari medan, dan seteliti apa suhunya kalau tiap garis diketahui sampai 1 kHz? ¦ $D$ falls by 74 kHz per kelvin. The field is along the axis. Show how $f_1$ and $f_2$ separate temperature from field, and how precise the temperature is if each line is known to 1 kHz?
. $f_{1,2}=D\mp\gamma B$: jumlahnya $2D$, selisihnya $2\gamma B$. ¦ $f_{1,2}=D\mp\gamma B$: their sum is $2D$, their difference $2\gamma B$.
. $\delta D=\frac{1}{\sqrt2}$ kHz, jadi $\delta T=\frac{0.707}{74}=9.6$ mK. Berlian selebar 50 nm bisa dimasukkan ke sel hidup sebagai termometer. $\blacksquare$ ¦ $\delta D=\frac{1}{\sqrt2}$ kHz, so $\delta T=\frac{0.707}{74}=9.6$ mK. A diamond 50 nm wide can be put into a living cell as a thermometer. $\blacksquare$
}
? Medan 1 mT sejajar sumbu NV. Jarak kedua garis? ¦ A field of 1 mT along the NV axis. The distance between the two lines?
+ 56 MHz
- 28 MHz
- 2.87 GHz
- 14 MHz
^ $2\gamma B$.
? Kenapa ada dua garis walaupun ketiga tingkatnya memberi tiga selisih? ¦ Why two lines, although three levels give three differences?
+ Spinnya disiapkan di $m=0$, dan yang diamati dari sana ¦ The spin is prepared in $m=0$, and transitions start there
- Yang ketiga terlalu tinggi ¦ The third is too high
- Karena ada dua elektron ¦ Because there are two electrons
- Karena ada nitrogen ¦ Because of the nitrogen
^ Cahaya hijau mengisi $m=0$. ¦ Green light fills $m=0$.
? $f_1=f_2=D$. Artinya? ¦ $f_1=f_2=D$. What does it mean?
+ Nggak ada medan ¦ There is no field
- Medannya sejajar sumbu ¦ The field is along the axis
- Medannya tegak lurus ¦ The field is perpendicular
- Berliannya rusak ¦ The diamond is broken
^ Rumus kuadratnya memberi $B=0$. ¦ The quadratic formula gives $B=0$.
? Jumlah foton per ulangan naik 4 kali. $\eta_B$? ¦ The photons per repeat rise 4 times. $\eta_B$?
+ Turun jadi separuh ¦ Halves
- Turun jadi seperempat ¦ Falls to a quarter
- Naik dua kali ¦ Doubles
- Tetap ¦ Unchanged
^ $\frac1{\sqrt{\bar n}}$.
? Medan tegak lurus sumbu yang kecil. Garisnya? ¦ A small field perpendicular to the axis. The lines?
+ Keduanya naik sedikit, orde dua ¦ Both rise slightly, at second order
- Terpisah $2\gamma B$ ¦ They split by $2\gamma B$
- Menghilang ¦ They vanish
- Keduanya turun ke nol ¦ Both fall to zero
^ Bagian sejajar yang memisahkan. ¦ The parallel part does the splitting.
? Apa yang diperpanjang oleh gema? ¦ What does an echo extend?
+ Waktu koherensi, dengan menghapus derau lambat ¦ The coherence time, by cancelling slow noise
- Umur $T_1$ ¦ The lifetime $T_1$
- Terangnya cahaya ¦ The brightness
- Frekuensi $D$ ¦ The frequency $D$
^ Dari $T_2^*$ ke $T_2$. ¦ From $T_2^*$ to $T_2$.
`),
lesson('pk-transmon', 'pk-benda', 'Merancang transmon ¦ Designing a transmon', 'Dari hambatan yang diukur di suhu ruangan sampai pergeseran resonator yang membaca qubit. ¦ From a resistance measured at room temperature to the resonator shift that reads the qubit.', String.raw`
. [Transmon](#/quantum/lessons/qs-lc) adalah osilator LC yang induktornya diganti sambungan Josephson. Di sini kita bekerja seperti perancangnya: dari bahan ke frekuensi, lalu ke pembacaan dan gerbang dua qubit. ¦ A [transmon](#/quantum/lessons/qs-lc) is an LC oscillator whose inductor is replaced by a Josephson junction. Here we work like its designer: from the material to the frequency, then to readout and two-qubit gates.
# Sambungan yang bisa disetel ¦ A junction that can be tuned
{! Dari dua hukum Josephson, $I=I_c\sin\phi$ dan $V=\frac{\Phi_0}{2\pi}\dot\phi$, energi sambungan adalah $-E_J\cos\phi$ dengan $E_J=\frac{\Phi_0I_c}{2\pi}$. Dua sambungan yang sama di satu lingkaran (SQUID) berperilaku seperti satu sambungan dengan $E_J(\Phi)=2E_{J1}\left|\cos\frac{\pi\Phi}{\Phi_0}\right|$. ¦ From the two Josephson laws, $I=I_c\sin\phi$ and $V=\frac{\Phi_0}{2\pi}\dot\phi$, the energy of a junction is $-E_J\cos\phi$ with $E_J=\frac{\Phi_0I_c}{2\pi}$. Two equal junctions in one loop (a SQUID) act like a single junction with $E_J(\Phi)=2E_{J1}\left|\cos\frac{\pi\Phi}{\Phi_0}\right|$.
. **Asumsi:** tegangannya jauh di bawah celah superkonduktor, dan induktansi lingkarannya sendiri bisa diabaikan. $\Phi_0=\frac h{2e}$. ¦ **Assumptions:** voltages far below the superconducting gap, and a negligible inductance of the loop itself. $\Phi_0=\frac h{2e}$.
. Usaha: $\int VI\,dt=\frac{\Phi_0I_c}{2\pi}\int\sin\phi\,d\phi=-\frac{\Phi_0I_c}{2\pi}\cos\phi+$ tetapan ✓. ¦ The work done: $\int VI\,dt=\frac{\Phi_0I_c}{2\pi}\int\sin\phi\,d\phi=-\frac{\Phi_0I_c}{2\pi}\cos\phi+$ a constant ✓.
. SQUID: fase fungsi gelombang harus kembali ke nilai semula setelah satu putaran, jadi $\phi_1-\phi_2=\frac{2\pi\Phi}{\Phi_0}$. Dengan $\phi=\frac{\phi_1+\phi_2}2$: ¦ SQUID: the phase of the wave function must return to its value after one trip round the loop, so $\phi_1-\phi_2=\frac{2\pi\Phi}{\Phi_0}$. With $\phi=\frac{\phi_1+\phi_2}2$:
= -E_{J1}(\cos\phi_1+\cos\phi_2)=-2E_{J1}\cos\frac{\pi\Phi}{\Phi_0}\cos\phi
. Tanda minusnya cuma menggeser $\phi$ sebesar $\pi$. $\blacksquare$ ¦ A minus sign only shifts $\phi$ by $\pi$. $\blacksquare$
. **Batas berlakunya:** sambungan yang nggak persis sama membuat $E_J$ nggak pernah nol: ada batas bawah frekuensi. Kadang itu disengaja supaya qubitnya kurang peka terhadap derau fluks. ¦ **Where it stops:** junctions that are not quite equal keep $E_J$ from reaching zero: there is a lowest frequency. Sometimes that is done on purpose, to make the qubit less sensitive to flux noise.
}
& pk-fluks Frekuensi transmon terhadap fluks di lingkarannya. Penggeser: beda kedua sambungan (%). ¦ The frequency of a transmon against the flux in its loop. Slider: the difference between the two junctions (%).
{= Sambungan aluminium (celah 180 µeV) berhambatan 7.5 kΩ di suhu ruangan. Rancangannya $\frac{E_C}h=220$ MHz. Berapa frekuensi qubitnya nanti? Kalau hambatannya meleset 1%, frekuensinya meleset berapa? ¦ An aluminium junction (gap 180 µeV) has a resistance of 7.5 kΩ at room temperature. The design has $\frac{E_C}h=220$ MHz. What will the qubit frequency be? If the resistance is off by 1%, by how much is the frequency off?
. Rumus Ambegaokar-Baratoff (dipakai tanpa bukti): $I_cR_n=\frac{\pi\Delta}{2e}$. Jadi $I_c=37.7$ nA dan $\frac{E_J}h=18.7$ GHz. ¦ The Ambegaokar-Baratoff formula (used without proof): $I_cR_n=\frac{\pi\Delta}{2e}$. So $I_c=37.7$ nA and $\frac{E_J}h=18.7$ GHz.
. $f_{01}\approx\sqrt{8E_JE_C}-E_C=5.74-0.22=5.52$ GHz. ¦ $f_{01}\approx\sqrt{8E_JE_C}-E_C=5.74-0.22=5.52$ GHz.
. $f\propto\frac1{\sqrt{R_n}}$: 1% hambatan jadi 0.5%, yaitu 29 MHz. Tebal penghalangnya cuma sekitar 1 nm dan arusnya turun eksponensial terhadap tebal itu, jadi meleset beberapa persen itu biasa. Itu sebabnya frekuensi qubit di satu chip bisa saling tabrak. ¦ $f\propto\frac1{\sqrt{R_n}}$: 1% in resistance becomes 0.5%, or 29 MHz. The barrier is only about 1 nm thick and the current falls exponentially with it, so a few percent of spread is normal. That is why the qubits of one chip can collide in frequency.
}
# Membaca lewat resonator ¦ Reading through a resonator
{! Transmon yang berjarak $\Delta=\omega_q-\omega_r$ dari resonator, dengan kopling $g$ dan anharmonisitas $\alpha<0$, menggeser frekuensi resonator sebesar $\pm\chi$ menurut keadaannya, dengan $\chi=\frac{g^2}\Delta\cdot\frac\alpha{\Delta+\alpha}$. ¦ A transmon a distance $\Delta=\omega_q-\omega_r$ from a resonator, with coupling $g$ and anharmonicity $\alpha<0$, shifts the resonator by $\pm\chi$ depending on its state, with $\chi=\frac{g^2}\Delta\cdot\frac\alpha{\Delta+\alpha}$.
. **Asumsi:** $g\ll|\Delta|,|\Delta+\alpha|$, sedikit foton, dan koplingnya menukar satu kuantum. Elemen antara tingkat 1 dan 2 adalah $\sqrt2\,g$, seperti osilator. ¦ **Assumptions:** $g\ll|\Delta|,|\Delta+\alpha|$, few photons, and a coupling that exchanges one quantum. The element between levels 1 and 2 is $\sqrt2\,g$, as in an oscillator.
. Pakai teori gangguan orde dua, $\delta E=\sum\frac{|\text{elemen}|^2}{\text{selisih energi}}$. Qubit di 0 dengan $n$ foton terhubung ke $(1,n-1)$, yang lebih tinggi $\Delta$: $\delta E_{0,n}=-\frac{g^2n}\Delta$. ¦ Use second-order perturbation theory, $\delta E=\sum\frac{|\text{element}|^2}{\text{energy difference}}$. The qubit in 0 with $n$ photons connects to $(1,n-1)$, higher by $\Delta$: $\delta E_{0,n}=-\frac{g^2n}\Delta$.
. Qubit di 1 terhubung ke $(0,n+1)$, yang lebih rendah $\Delta$, dan ke $(2,n-1)$, yang lebih tinggi $\Delta+\alpha$: ¦ The qubit in 1 connects to $(0,n+1)$, lower by $\Delta$, and to $(2,n-1)$, higher by $\Delta+\alpha$:
= \delta E_{1,n}=\frac{g^2(n+1)}\Delta-\frac{2g^2n}{\Delta+\alpha}
. Pergeseran resonator adalah perubahan per foton: $-\frac{g^2}\Delta$ untuk 0, dan $\frac{g^2}\Delta-\frac{2g^2}{\Delta+\alpha}$ untuk 1. Separuh selisihnya $\frac{g^2}\Delta-\frac{g^2}{\Delta+\alpha}=\frac{g^2\alpha}{\Delta(\Delta+\alpha)}$ ✓. $\blacksquare$ ¦ The resonator's shift is the change per photon: $-\frac{g^2}\Delta$ for 0 and $\frac{g^2}\Delta-\frac{2g^2}{\Delta+\alpha}$ for 1. Half the difference is $\frac{g^2}\Delta-\frac{g^2}{\Delta+\alpha}=\frac{g^2\alpha}{\Delta(\Delta+\alpha)}$ ✓. $\blacksquare$
. **Batas berlakunya:** saat jumlah foton mendekati $\frac{\Delta^2}{4g^2}$, hampiran ini runtuh dan pembacaannya sendiri melempar qubit ke tingkat lain. ¦ **Where it stops:** as the photon number approaches $\frac{\Delta^2}{4g^2}$ the approximation fails, and the readout itself throws the qubit to other levels.
}
{= $\frac g{2\pi}=100$ MHz, $\frac\Delta{2\pi}=-1.5$ GHz, $\frac\alpha{2\pi}=-250$ MHz. Bandingkan $\chi$ dengan rumus dua tingkat. ¦ $\frac g{2\pi}=100$ MHz, $\frac\Delta{2\pi}=-1.5$ GHz, $\frac\alpha{2\pi}=-250$ MHz. Compare $\chi$ with the two-level formula.
. Dua tingkat: $\frac{g^2}\Delta=-6.7$ MHz. Dengan tingkat ketiga: dikali $\frac{-0.25}{-1.75}=\frac17$, jadi $-0.95$ MHz. Tingkat ketiga menghapus sebagian besar pergeserannya. ¦ Two levels: $\frac{g^2}\Delta=-6.7$ MHz. With the third level: times $\frac{-0.25}{-1.75}=\frac17$, so $-0.95$ MHz. The third level cancels most of the shift.
. Osilator murni ($\alpha=0$) memberi nol: dua osilator yang terhubung nggak saling memberi tahu keadaannya. Yang membaca qubit adalah **ketaklinearannya**. ¦ A pure oscillator ($\alpha=0$) gives zero: two coupled oscillators tell nothing about each other's state. What reads the qubit is its **nonlinearity**.
}
# Tantangan ¦ Challenges
{ (Derau fluks) Transmon dengan $\sqrt{8E_JE_C}=5.74$ GHz di fluks nol dipasang di $\frac\Phi{\Phi_0}=0.2$. Derau lambat berukuran $5\times10^{-6}\,\Phi_0$. Berapa $T_2^*$? Di mana sebaiknya qubit ditaruh? ¦ (Flux noise) A transmon with $\sqrt{8E_JE_C}=5.74$ GHz at zero flux sits at $\frac\Phi{\Phi_0}=0.2$. Slow noise has the size $5\times10^{-6}\,\Phi_0$. What is $T_2^*$? Where should the qubit be placed?
. $f+E_C=5.74\sqrt{\cos\pi x}$, jadi $\frac{df}{dx}=-\frac\pi2\cdot5.74\cdot\frac{\sin\pi x}{\sqrt{\cos\pi x}}=-5.9$ GHz per $\Phi_0$ di $x=0.2$. ¦ $f+E_C=5.74\sqrt{\cos\pi x}$, so $\frac{df}{dx}=-\frac\pi2\cdot5.74\cdot\frac{\sin\pi x}{\sqrt{\cos\pi x}}=-5.9$ GHz per $\Phi_0$ at $x=0.2$.
. $\sigma_f=29.5$ kHz. Sinyal Ramsey turun sebagai $e^{-(2\pi\sigma_fT)^2/2}$ ([bukti](#/quantum/lessons/qs-redam)), jadi $T_2^*=\frac{\sqrt2}{2\pi\sigma_f}=7.6$ µs. ¦ $\sigma_f=29.5$ kHz. The Ramsey signal falls as $e^{-(2\pi\sigma_fT)^2/2}$ ([proof](#/quantum/lessons/qs-redam)), so $T_2^*=\frac{\sqrt2}{2\pi\sigma_f}=7.6$ µs.
. Di $x=0$ turunannya nol (**titik manis**), dan yang tersisa cuma orde dua. Qubit cuma dibawa keluar dari sana sebentar, saat gerbang. $\blacksquare$ ¦ At $x=0$ the derivative vanishes (the **sweet spot**), and only second order remains. The qubit leaves it only briefly, during gates. $\blacksquare$
}
{ (Purcell) Resonator pembaca kehilangan foton dengan laju $\kappa$. Tunjukkan qubitnya ikut meluruh dengan laju $\kappa\left(\frac g\Delta\right)^2$. Hitung $T_1$ untuk contoh tadi dengan $\frac\kappa{2\pi}=2$ MHz. Bagaimana mengatasinya? ¦ (Purcell) The readout resonator loses photons at a rate $\kappa$. Show that the qubit decays along with it at $\kappa\left(\frac g\Delta\right)^2$. Find $T_1$ for the example above with $\frac\kappa{2\pi}=2$ MHz. How is this solved?
. Keadaan "qubit di 1" yang sebenarnya adalah $|1,0\rangle+\frac g\Delta|0,1\rangle$: dengan peluang $\left(\frac g\Delta\right)^2$ ia sebenarnya foton di resonator, dan bagian itu bocor dengan laju $\kappa$ ✓. ¦ The true state "qubit in 1" is $|1,0\rangle+\frac g\Delta|0,1\rangle$: with probability $\left(\frac g\Delta\right)^2$ it is really a photon in the resonator, and that part leaks at rate $\kappa$ ✓.
. $T_1=\frac{225}{2\pi\cdot2\text{ MHz}}=17.9$ µs. Terlalu pendek. ¦ $T_1=\frac{225}{2\pi\cdot2\text{ MHz}}=17.9$ µs. Too short.
. Obatnya **saringan Purcell**: resonator kedua yang meloskan frekuensi pembaca tapi menahan frekuensi qubit. Kebocorannya bergantung pada kerapatan mode di $\omega_q$, bukan di $\omega_r$. $\blacksquare$ ¦ The cure is a **Purcell filter**: a second resonator that passes the readout frequency but blocks the qubit's. The leak depends on the density of modes at $\omega_q$, not at $\omega_r$. $\blacksquare$
}
{ (Gerbang CZ) Dua transmon berkopling $g$ disetel sampai energi $|11\rangle$ sama dengan $|02\rangle$. Tunjukkan bahwa setelah $t=\frac\pi{\sqrt2\,g}$, $|11\rangle$ kembali dengan tanda minus. Berapa $t$ untuk $\frac g{2\pi}=10$ MHz? ¦ (The CZ gate) Two transmons with coupling $g$ are tuned until the energy of $|11\rangle$ equals that of $|02\rangle$. Show that after $t=\frac\pi{\sqrt2\,g}$, $|11\rangle$ returns with a minus sign. What is $t$ for $\frac g{2\pi}=10$ MHz?
. Di ruang $\{|11\rangle,|02\rangle\}$ koplingnya $\sqrt2\,g$: amplitudonya $\cos\left(\sqrt2\,gt\right)$. Di $\sqrt2\,gt=\pi$ nilainya $-1$ ✓. ¦ In the space $\{|11\rangle,|02\rangle\}$ the coupling is $\sqrt2\,g$: the amplitude is $\cos\left(\sqrt2\,gt\right)$. At $\sqrt2\,gt=\pi$ it is $-1$ ✓.
. $|00\rangle$ nggak punya pasangan, dan $|01\rangle$, $|10\rangle$ berjarak $|\alpha|$ jadi hampir nggak bertukar (cuma dapat fase satu qubit). Hasilnya $\operatorname{diag}(1,1,1,-1)$. ¦ $|00\rangle$ has no partner, and $|01\rangle$, $|10\rangle$ are $|\alpha|$ apart, so they barely exchange (they only pick up one-qubit phases). The result is $\operatorname{diag}(1,1,1,-1)$.
. $t=\frac1{2\sqrt2\cdot10\text{ MHz}}=35$ ns. Tingkat 2, yang biasanya dianggap kebocoran, di sini jadi alatnya. $\blacksquare$ ¦ $t=\frac1{2\sqrt2\cdot10\text{ MHz}}=35$ ns. Level 2, usually seen as leakage, is the tool here. $\blacksquare$
}
? Hambatan sambungan di suhu ruangan naik 2 kali. $E_J$? ¦ The junction's room-temperature resistance doubles. $E_J$?
+ Jadi separuh ¦ Halves
- Jadi dua kali ¦ Doubles
- Jadi seperempat ¦ Falls to a quarter
- Tetap ¦ Unchanged
^ $E_J\propto I_c\propto\frac1{R_n}$.
? SQUID simetris di $\Phi=\frac{\Phi_0}3$. $E_J$ jadi berapa kali yang terbesar? ¦ A symmetric SQUID at $\Phi=\frac{\Phi_0}3$. $E_J$ is what fraction of its maximum?
+ 0.5
- 0.33
- 0.87
- 0
^ $\cos60^\circ$.
? Kenapa $\chi=0$ kalau $\alpha=0$? ¦ Why is $\chi=0$ when $\alpha=0$?
+ Dua osilator linear saling menggeser dengan jumlah yang sama di setiap tingkat ¦ Two linear oscillators shift each other equally at every level
- Koplingnya hilang ¦ The coupling vanishes
- Qubitnya meluruh ¦ The qubit decays
- Resonatornya kosong ¦ The resonator is empty
^ Pergeseran dari tingkat 0 dan 2 saling hapus. ¦ The shifts from levels 0 and 2 cancel.
? Resonator digeser dua kali lebih jauh dari qubit. $T_1$ Purcell? ¦ The resonator moves twice as far from the qubit. The Purcell $T_1$?
+ Naik 4 kali ¦ Rises 4 times
- Naik 2 kali ¦ Doubles
- Turun 4 kali ¦ Falls 4 times
- Tetap ¦ Unchanged
^ $\left(\frac\Delta g\right)^2$.
? Di mana transmon paling tahan derau fluks? ¦ Where is a transmon most robust against flux noise?
+ Di fluks nol, tempat frekuensinya paling tinggi ¦ At zero flux, where its frequency is highest
- Di $\Phi=0.25\,\Phi_0$ ¦ At $\Phi=0.25\,\Phi_0$
- Di $\Phi=0.5\,\Phi_0$ (simetris) ¦ At $\Phi=0.5\,\Phi_0$ (symmetric)
- Sama saja di mana-mana ¦ The same everywhere
^ Turunannya nol. ¦ The derivative is zero.
? Gerbang CZ tadi butuh 35 ns. Kalau $g$ jadi dua kali? ¦ The CZ gate above takes 35 ns. If $g$ doubles?
+ 18 ns
- 70 ns
- 35 ns
- 9 ns
^ $t\propto\frac1g$.
`),
lesson('pk-ion', 'pk-benda', 'Ion terjebak ¦ Trapped ions', 'Medan listrik tetap nggak bisa menjebak ion. Yang berayun bisa. Lalu ion-ionnya saling bicara lewat getaran bersama. ¦ A static electric field cannot trap an ion. An oscillating one can. Then the ions talk to each other through their shared vibration.', String.raw`
. Ion tunggal di ruang hampa adalah qubit yang nyaris sempurna: semua ion sejenis persis sama, dan koherensinya bisa bermenit-menit. Masalahnya cuma memegangnya. ¦ A single ion in a vacuum is a nearly perfect qubit: all ions of a kind are exactly equal, and their coherence can last minutes. The only problem is to hold it.
. Medan tetap nggak bisa: di ruang tanpa muatan $\nabla^2\Phi=0$, jadi kalau potensialnya mengurung di satu arah, ia mendorong di arah lain ([Earnshaw](#/physics/lessons/eg-laplace)). Paul memutar pelananya: tegangan $V\cos\Omega t$ membuat arah yang mengurung dan yang mendorong bergantian. ¦ A static field cannot: in empty space $\nabla^2\Phi=0$, so if the potential confines in one direction it pushes in another ([Earnshaw](#/physics/lessons/eg-laplace)). Paul turned the saddle around: a voltage $V\cos\Omega t$ makes confining and pushing alternate.
= \Phi=\frac{V\cos\Omega t}{2r_0^2}\left(x^2-y^2\right)\quad\Rightarrow\quad\ddot x=-\frac{q\,\Omega^2}2\cos(\Omega t)\,x,\qquad q=\frac{2eV}{mr_0^2\Omega^2}
# Kenapa yang bergantian mengurung ¦ Why alternation confines
{! Untuk $q\ll1$ ion bergerak lambat seperti di osilator dengan $\omega=\frac{q\,\Omega}{2\sqrt2}$, ditambah getaran kecil di frekuensi $\Omega$. ¦ For $q\ll1$ the ion moves slowly as in an oscillator with $\omega=\frac{q\,\Omega}{2\sqrt2}$, plus a small tremble at the frequency $\Omega$.
. **Asumsi:** geraknya terpisah jadi bagian lambat $X$ dan getaran kecil $\xi$ yang cepat, dengan $|\xi|\ll|X|$. ¦ **Assumption:** the motion splits into a slow part $X$ and a small fast tremble $\xi$, with $|\xi|\ll|X|$.
. Bagian cepat: $\ddot\xi\approx-\frac{q\Omega^2}2\cos(\Omega t)\,X$, jadi $\xi=\frac q2\cos(\Omega t)\,X$. Kecil kalau $q$ kecil ✓. ¦ The fast part: $\ddot\xi\approx-\frac{q\Omega^2}2\cos(\Omega t)\,X$, so $\xi=\frac q2\cos(\Omega t)\,X$. Small when $q$ is small ✓.
. Bagian lambat, dirata-rata satu ayunan (suku $\cos(\Omega t)X$ jadi nol): ¦ The slow part, averaged over one swing (the term $\cos(\Omega t)X$ gives zero):
= \ddot X=-\frac{q\Omega^2}2\left\langle\cos(\Omega t)\,\xi\right\rangle=-\frac{q^2\Omega^2}4\left\langle\cos^2\Omega t\right\rangle X=-\frac{q^2\Omega^2}8X
. Selalu ke arah pusat, berapa pun tandanya $q$: saat ion terayun ke luar, medannya sedang mengurung dan lebih kuat di sana. $\blacksquare$ ¦ Always towards the centre, whatever the sign of $q$: when the tremble carries the ion outwards the field is confining, and stronger there. $\blacksquare$
. **Batas berlakunya:** untuk $q=0.3$ rumusnya sudah meleset 2%, dan di atas $q=0.908$ ion terlempar. Dan $\xi\propto X$: ion yang tergeser dari pusat bergetar terus, dan getaran itu nggak bisa didinginkan. ¦ **Where it stops:** at $q=0.3$ the formula is already off by 2%, and above $q=0.908$ the ion is thrown out. And $\xi\propto X$: an ion pushed off centre keeps trembling, and that motion cannot be cooled.
}
& pk-paul Gerak ion menurut persamaan aslinya, dan gerak lambatnya (garis putus). Penggeser: $q$. Coba lewati 0.908. ¦ The ion's motion from the full equation, and its slow motion (dashed). Slider: $q$. Try passing 0.908.
{! Kalau tegangannya **kotak** ($+V$ separuh waktu, $-V$ separuhnya), batas kestabilannya bisa dihitung persis: ion terjebak tepat saat $|\cos\theta\cosh\theta|<1$, dengan $\theta=\frac{\pi}{\Omega}\sqrt{\frac{eV}{mr_0^2}}=\pi\sqrt{\frac q2}$. Jadi $\theta<1.875$, atau $q<0.712$. ¦ If the voltage is a **square** wave ($+V$ half of the time, $-V$ the other half), the limit of stability can be found exactly: the ion is trapped exactly when $|\cos\theta\cosh\theta|<1$, with $\theta=\frac{\pi}{\Omega}\sqrt{\frac{eV}{mr_0^2}}=\pi\sqrt{\frac q2}$. So $\theta<1.875$, or $q<0.712$.
. **Asumsi:** nggak ada medan tetap tambahan dan nggak ada gesekan. ¦ **Assumption:** no extra static field and no friction.
. Selama separuh ayunan persamaannya $\ddot x=-k^2x$ dengan $k^2=\frac{eV}{mr_0^2}$, lalu $\ddot x=+k^2x$. Dalam peubah $\left(x,\frac{\dot x}k\right)$ keduanya matriks: ¦ During half a swing the equation is $\ddot x=-k^2x$ with $k^2=\frac{eV}{mr_0^2}$, then $\ddot x=+k^2x$. In the variables $\left(x,\frac{\dot x}k\right)$ both are matrices:
= F=\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix},\qquad G=\begin{bmatrix}\cosh\theta&\sinh\theta\\\sinh\theta&\cosh\theta\end{bmatrix}
. Satu ayunan penuh adalah $M=GF$ dengan $\det M=1$ dan $\operatorname{tr}M=2\cos\theta\cosh\theta$. Nilai eigennya $\mu$ dan $\frac1\mu$. ¦ A full swing is $M=GF$ with $\det M=1$ and $\operatorname{tr}M=2\cos\theta\cosh\theta$. Its eigenvalues are $\mu$ and $\frac1\mu$.
. Kalau $|\operatorname{tr}M|<2$, $\mu=e^{\pm i\beta}$: gerakannya berputar terus dan terbatas. Kalau lebih dari 2, $\mu$ nyata dan salah satunya di atas 1: gerakannya membesar tanpa batas ✓. $\blacksquare$ ¦ If $|\operatorname{tr}M|<2$, $\mu=e^{\pm i\beta}$: the motion keeps turning and stays bounded. Above 2, $\mu$ is real and one of them exceeds 1: the motion grows without limit ✓. $\blacksquare$
. **Batas berlakunya:** untuk tegangan sinus, $M$ harus dihitung numerik; hasilnya $q<0.908$. Bentuk argumennya sama, dan sama juga dengan [pita energi](#/quantum/lessons/ku-delta) di kristal dan lensa magnet di pemercepat partikel. ¦ **Where it stops:** for a sine voltage $M$ must be found numerically, giving $q<0.908$. The argument has the same form, and so do [energy bands](#/quantum/lessons/ku-delta) in crystals and the magnetic lenses of particle accelerators.
}
{= Ion $^{40}$Ca$^+$: $V=300$ V, $r_0=0.5$ mm, $\frac\Omega{2\pi}=30$ MHz. Berapa $q$ dan frekuensi geraknya? Setelah didinginkan laser dengan garis selebar $\frac\Gamma{2\pi}=22$ MHz, berapa kuantum getaran yang tersisa di mode 1.5 MHz? ¦ A $^{40}$Ca$^+$ ion: $V=300$ V, $r_0=0.5$ mm, $\frac\Omega{2\pi}=30$ MHz. What are $q$ and the frequency of its motion? After laser cooling on a line of width $\frac\Gamma{2\pi}=22$ MHz, how many quanta of vibration are left in a 1.5 MHz mode?
. $q=0.163$, $\frac\omega{2\pi}=1.73$ MHz. Aman di bawah batas. ¦ $q=0.163$, $\frac\omega{2\pi}=1.73$ MHz. Safely below the limit.
. Batas Doppler $k_BT=\frac{\hbar\Gamma}2$ (tantangan pertama): 0.53 mK. $\bar n\approx\frac{k_BT}{\hbar\omega}-\frac12=6.8$ kuantum. Untuk sampai ke keadaan dasar perlu **pendinginan pita samping**. ¦ The Doppler limit $k_BT=\frac{\hbar\Gamma}2$ (first challenge): 0.53 mK. $\bar n\approx\frac{k_BT}{\hbar\omega}-\frac12=6.8$ quanta. Reaching the ground state takes **sideband cooling**.
}
# Berbicara lewat getaran ¦ Talking through vibration
. Ion berjarak beberapa mikrometer, terlalu jauh untuk spinnya saling merasakan. Tapi tolakan listriknya menghubungkan **gerak** mereka. Laser yang menendang satu ion menurut spinnya mengubah getaran bersama, dan ion lain merasakannya. ¦ The ions are micrometres apart, too far for their spins to feel each other. But their electric repulsion couples their **motion**. A laser that kicks one ion according to its spin changes the shared vibration, and the other ion feels it.
{= Kuat hubungan cahaya-gerak adalah $\eta=k\sqrt{\frac\hbar{2m\omega}}$ (Lamb-Dicke): ukuran gelombang ion dibanding panjang gelombang cahaya. Hitung untuk $^{40}$Ca$^+$, 729 nm, 1.5 MHz. ¦ The coupling of light to motion is $\eta=k\sqrt{\frac\hbar{2m\omega}}$ (Lamb-Dicke): the size of the ion's wave against the wavelength of the light. Evaluate it for $^{40}$Ca$^+$, 729 nm, 1.5 MHz.
. $\eta=0.079$. Kecil, jadi satu foton jarang mengubah getaran (peluang $\eta^2=0.6\%$ dari keadaan dasar): tendangan foton diserap oleh perangkapnya, seperti efek Mössbauer. ¦ $\eta=0.079$. Small, so one photon rarely changes the vibration (chance $\eta^2=0.6\%$ from the ground state): the recoil is taken up by the trap, as in the Mössbauer effect.
. Tapi laser yang disetel tepat $\omega$ di bawah garisnya memaksanya: tiap foton mengambil satu kuantum getaran. Lajunya $\eta\sqrt n$ kali laju biasa. ¦ But a laser tuned exactly $\omega$ below the line forces it: each photon removes one quantum of vibration. Its rate is $\eta\sqrt n$ times the usual one.
}
# Tantangan ¦ Challenges
{ (Batas Doppler) Dua laser lemah dari kiri dan kanan disetel $\delta$ di bawah garis selebar $\Gamma$. Laju hamburan tiap berkas $R(\delta)\propto\frac1{1+4\delta^2/\Gamma^2}$. Buktikan suhu terendahnya $k_BT=\frac{\hbar\Gamma}2$ di $\delta=-\frac\Gamma2$. ¦ (The Doppler limit) Two weak lasers from left and right are tuned $\delta$ below a line of width $\Gamma$. Each beam scatters at the rate $R(\delta)\propto\frac1{1+4\delta^2/\Gamma^2}$. Prove that the lowest temperature is $k_BT=\frac{\hbar\Gamma}2$, at $\delta=-\frac\Gamma2$.
. Ion berkecepatan $v$ melihat $\delta\mp kv$, jadi gayanya $\hbar k\left[R(\delta-kv)-R(\delta+kv)\right]\approx-2\hbar k^2R'(\delta)\,v$: gesekan dengan $\beta=2\hbar k^2R'$, positif kalau $\delta<0$. ¦ An ion with velocity $v$ sees $\delta\mp kv$, so the force is $\hbar k\left[R(\delta-kv)-R(\delta+kv)\right]\approx-2\hbar k^2R'(\delta)\,v$: friction with $\beta=2\hbar k^2R'$, positive for $\delta<0$.
. Tendangan acak: laju total $2R$, tiap hamburan memberi dua langkah $\hbar k$ (serap dan pancar, dianggap di sumbu yang sama). $\frac{d\langle p^2\rangle}{dt}=4\hbar^2k^2R$. ¦ Random kicks: a total rate $2R$, each scattering giving two steps of $\hbar k$ (absorb and emit, taken along the same axis). $\frac{d\langle p^2\rangle}{dt}=4\hbar^2k^2R$.
. Setimbang: $\frac{2\beta\langle p^2\rangle}m=4\hbar^2k^2R$, dan $\langle p^2\rangle=mk_BT$: $k_BT=\frac{\hbar R}{R'}$. Dengan $\frac{R'}R=\frac{-8\delta/\Gamma^2}{1+4\delta^2/\Gamma^2}$: ¦ In balance: $\frac{2\beta\langle p^2\rangle}m=4\hbar^2k^2R$, and $\langle p^2\rangle=mk_BT$: $k_BT=\frac{\hbar R}{R'}$. With $\frac{R'}R=\frac{-8\delta/\Gamma^2}{1+4\delta^2/\Gamma^2}$:
= k_BT=\frac{\hbar\Gamma}4\left(\frac\Gamma{2|\delta|}+\frac{2|\delta|}\Gamma\right)\ge\frac{\hbar\Gamma}2
. Sama dengan saat $2|\delta|=\Gamma$ ✓. $k$ dan $m$ hilang sama sekali. $\blacksquare$ ¦ Equality at $2|\delta|=\Gamma$ ✓. $k$ and $m$ drop out entirely. $\blacksquare$
}
{ Dua ion di sumbu perangkap berfrekuensi $\omega$. Tentukan jaraknya, dan buktikan modenya berfrekuensi $\omega$ (bersama) dan $\sqrt3\,\omega$ (berlawanan). Berapa jaraknya untuk $^{40}$Ca$^+$ di 1 MHz? ¦ Two ions sit on the axis of a trap of frequency $\omega$. Find their distance, and prove that the modes have the frequencies $\omega$ (together) and $\sqrt3\,\omega$ (opposed). What is the distance for $^{40}$Ca$^+$ at 1 MHz?
. Seimbang di $\pm\frac d2$: $m\omega^2\frac d2=\frac{e^2}{4\pi\varepsilon_0d^2}$, jadi $d^3=\frac{e^2}{2\pi\varepsilon_0m\omega^2}$: 5.6 µm. ¦ Balance at $\pm\frac d2$: $m\omega^2\frac d2=\frac{e^2}{4\pi\varepsilon_0d^2}$, so $d^3=\frac{e^2}{2\pi\varepsilon_0m\omega^2}$: 5.6 µm.
. Bergerak bersama: jaraknya tetap, tolakannya nggak berubah, jadi $\omega$ ✓. ¦ Moving together: the distance stays, the repulsion does not change, so $\omega$ ✓.
. Berlawanan, masing-masing $u$: jaraknya berubah $2u$, dan tolakannya berubah $-\frac{2e^2}{4\pi\varepsilon_0d^3}\cdot2u=-2m\omega^2u$. Ditambah gaya perangkap $-m\omega^2u$: total $-3m\omega^2u$ ✓. $\blacksquare$ Kedua mode terpisah jauh, jadi laser bisa memilih satu. ¦ Opposed, each by $u$: the distance changes by $2u$ and the repulsion by $-\frac{2e^2}{4\pi\varepsilon_0d^3}\cdot2u=-2m\omega^2u$. Add the trap's $-m\omega^2u$: in all $-3m\omega^2u$ ✓. $\blacksquare$ The two modes are far apart, so a laser can pick one.
}
{ (Gerbang Mølmer-Sørensen) Laser mendorong mode bersama dengan gaya yang bergantung pada $S=\frac{\sigma_1+\sigma_2}2$: $H=\hbar gS\left(ae^{i\delta t}+a^\dagger e^{-i\delta t}\right)$. Tunjukkan setelah $t=\frac{2\pi}\delta$ getarannya kembali seperti semula dan yang tersisa cuma fase $2\pi\frac{g^2}{\delta^2}S^2$. Pilih $\delta$ supaya gerbangnya membuat keterbelitan penuh. ¦ (The Mølmer-Sørensen gate) A laser pushes the common mode with a force that depends on $S=\frac{\sigma_1+\sigma_2}2$: $H=\hbar gS\left(ae^{i\delta t}+a^\dagger e^{-i\delta t}\right)$. Show that after $t=\frac{2\pi}\delta$ the vibration is back where it was, and all that is left is a phase $2\pi\frac{g^2}{\delta^2}S^2$. Choose $\delta$ so that the gate entangles fully.
. $S$ kekal, jadi kerjakan untuk tiap nilainya $s$. Osilator yang didorong bergerak di ruang fase: $\dot\alpha=-igs\,e^{-i\delta t}$, jadi $\alpha(t)=\frac{gs}\delta\left(e^{-i\delta t}-1\right)$, sebuah **lingkaran** yang menutup di $\frac{2\pi}\delta$ ✓. ¦ $S$ is conserved, so treat each of its values $s$ separately. The pushed oscillator moves in phase space: $\dot\alpha=-igs\,e^{-i\delta t}$, so $\alpha(t)=\frac{gs}\delta\left(e^{-i\delta t}-1\right)$, a **circle** that closes at $\frac{2\pi}\delta$ ✓.
. Fase yang terkumpul adalah dua kali luasnya: $2\pi\left(\frac{gs}\delta\right)^2$ ✓. Ia nggak bergantung pada $\alpha$ awal, jadi gerbangnya nggak peduli sedingin apa ionnya. ¦ The phase collected is twice the enclosed area: $2\pi\left(\frac{gs}\delta\right)^2$ ✓. It does not depend on the initial $\alpha$, so the gate does not care how cold the ion is.
. $S^2=\frac{1+\sigma_1\sigma_2}2$: 1 untuk spin sama, 0 untuk beda. Keterbelitan penuh kalau beda fasenya $\frac\pi2$: $\delta=2g$, dan $t=\frac\pi g$. Untuk $\frac g{2\pi}=5$ kHz: 100 µs. Ribuan kali lebih lambat dari transmon, tapi koherensinya jutaan kali lebih lama. $\blacksquare$ ¦ $S^2=\frac{1+\sigma_1\sigma_2}2$: 1 for equal spins, 0 for different ones. Full entanglement needs a phase difference of $\frac\pi2$: $\delta=2g$, and $t=\frac\pi g$. For $\frac g{2\pi}=5$ kHz: 100 µs. Thousands of times slower than a transmon, but with a coherence millions of times longer. $\blacksquare$
}
? Kenapa perangkap Paul butuh tegangan yang berayun? ¦ Why does a Paul trap need an oscillating voltage?
+ Medan tetap di ruang kosong nggak bisa mengurung ke semua arah ¦ A static field in empty space cannot confine in every direction
- Supaya ionnya panas ¦ To heat the ion
- Supaya hemat listrik ¦ To save power
- Karena ionnya berputar ¦ Because the ion spins
^ $\nabla^2\Phi=0$.
? $V$ dilipatduakan ($q$ tetap kecil). Frekuensi gerak lambatnya? ¦ $V$ is doubled ($q$ stays small). The slow frequency?
+ Dua kali ¦ Doubles
- $\sqrt2$ kali ¦ Rises by $\sqrt2$
- Empat kali ¦ Rises 4 times
- Tetap ¦ Unchanged
^ $\omega\propto q\propto V$.
? $\Omega$ dilipatduakan. $q$ dan $\omega$? ¦ $\Omega$ is doubled. $q$ and $\omega$?
+ $q$ jadi seperempat, $\omega$ jadi separuh ¦ $q$ falls to a quarter, $\omega$ to a half
- Keduanya jadi separuh ¦ Both halve
- $q$ separuh, $\omega$ tetap ¦ $q$ halves, $\omega$ stays
- Keduanya jadi dua kali ¦ Both double
^ $\omega\propto q\,\Omega$.
? Batas Doppler bergantung pada apa? ¦ What does the Doppler limit depend on?
+ Lebar garis $\Gamma$ saja ¦ Only the linewidth $\Gamma$
- Massa ion ¦ The mass of the ion
- Kekuatan laser ¦ The laser power
- Panjang gelombang ¦ The wavelength
^ $\frac{\hbar\Gamma}2$.
? Mode berlawanan dua ion di perangkap 1 MHz? ¦ The opposed mode of two ions in a 1 MHz trap?
+ 1.73 MHz
- 1 MHz
- 2 MHz
- 3 MHz
^ $\sqrt3$.
? Kenapa gerbang Mølmer-Sørensen tahan terhadap ion yang agak panas? ¦ Why does the Mølmer-Sørensen gate tolerate slightly warm ions?
+ Lintasannya menutup dari titik awal mana pun ¦ The path closes from any starting point
- Ionnya didinginkan selama gerbang ¦ The ions are cooled during the gate
- Getarannya nggak dipakai ¦ The vibration is not used
- Lasernya sangat kuat ¦ The laser is very strong
^ Fasenya cuma bergantung pada luas lingkaran. ¦ The phase depends only on the area of the circle.
`),
];

export const PK_MACHINE = [
lesson('pk-kabel', 'pk-mesin', 'Kabel menuju 10 milikelvin ¦ Cables down to 10 millikelvin', 'Sinyal kendali harus dilemahkan sejuta kali, dan sinyal balasan yang nyaris nggak ada harus dikuatkan tanpa menambah derau. Alam membatasi keduanya. ¦ Control signals must be weakened a million times, and the faint reply must be amplified without adding noise. Nature limits both.', String.raw`
. Qubit superkonduktor duduk di 10 mK, dan pembangkit sinyalnya di 300 K. Kabel di antaranya juga membawa derau panas: [1250 foton per mode](#/quantum/lessons/pk-mode) di 5 GHz. Kita butuh kurang dari 0.01. ¦ Superconducting qubits sit at 10 mK and their signal generators at 300 K. The cable in between also carries thermal noise: [1250 photons per mode](#/quantum/lessons/pk-mode) at 5 GHz. We need fewer than 0.01.
# Jalan turun ¦ The way down
{! Peredam yang melemahkan daya $A$ kali dan bersuhu $T$ mengubah derau $n$ jadi $\frac nA+\left(1-\frac1A\right)n_T$, dengan $n_T=\frac1{e^{hf/k_BT}-1}$. ¦ An attenuator that weakens power by a factor $A$ at temperature $T$ turns the noise $n$ into $\frac nA+\left(1-\frac1A\right)n_T$, with $n_T=\frac1{e^{hf/k_BT}-1}$.
. **Asumsi:** kedua ujungnya cocok (tanpa pantulan), dan peredamnya sungguh setimbang di suhu $T$. ¦ **Assumptions:** both ends are matched (no reflections), and the attenuator really is in equilibrium at $T$.
. Bagian $\frac nA$ jelas. Untuk sisanya, bayangkan masukannya juga setimbang di suhu $T$: $n=n_T$. Hukum kedua melarang daya bersih mengalir di antara benda yang bersuhu sama, jadi keluarannya harus $n_T$ juga. ¦ The part $\frac nA$ is clear. For the rest, imagine the input also in equilibrium at $T$: $n=n_T$. The second law forbids a net flow of power between bodies of equal temperature, so the output must be $n_T$ as well.
. Tambahannya $x$ (yang nggak bergantung pada masukan) memenuhi $\frac{n_T}A+x=n_T$ ✓. $\blacksquare$ ¦ The addition $x$ (which does not depend on the input) obeys $\frac{n_T}A+x=n_T$ ✓. $\blacksquare$
. **Batas berlakunya:** daya sinyal yang diserap memanaskan peredamnya sendiri. Di 10 mK hantaran panasnya buruk, jadi elektron di dalam peredam bisa jauh lebih panas dari kulkasnya. ¦ **Where it stops:** the absorbed signal power heats the attenuator itself. At 10 mK heat conducts badly, so the electrons in the attenuator can be much hotter than the fridge.
}
{= Kabel 5 GHz dengan peredam 20 dB di 4 K, 20 dB di 100 mK, dan 20 dB di 10 mK. Berapa foton derau di qubitnya? Bandingkan dengan 60 dB yang semuanya dipasang di 4 K. ¦ A 5 GHz cable with attenuators of 20 dB at 4 K, 20 dB at 100 mK and 20 dB at 10 mK. How many noise photons reach the qubit? Compare with all 60 dB at 4 K.
. $1250\to12.5+0.99\cdot16.2=28.5\to0.285+0.99\cdot0.0998=0.384\to0.0038$. ¦ $1250\to12.5+0.99\cdot16.2=28.5\to0.285+0.99\cdot0.0998=0.384\to0.0038$.
. Semuanya di 4 K: keluarannya paling sedikit 16.2 foton. Peredam nggak pernah lebih dingin dari suhunya sendiri, jadi yang **terakhir** harus paling dingin. ¦ All at 4 K: at least 16.2 photons come out. An attenuator is never colder than its own temperature, so the **last** one must be the coldest.
}
@ pk-d-kulkas Jalur satu qubit: sinyal turun lewat tiga peredam, dan balasannya naik lewat dua penguat. ¦ The path of one qubit: the signal goes down through three attenuators and the reply comes up through two amplifiers.
& pk-tangga Foton derau di tiap tahap kulkas. Penggeser: peredaman di tahap terakhir (dB). ¦ Noise photons at each stage of the fridge. Slider: the attenuation at the last stage (dB).
# Jalan naik ¦ The way up
{! (Caves) Penguat yang menguatkan kedua kuadratur medan sama besar, dengan penguatan daya $G$, menambah derau paling sedikit $\frac12\left(1-\frac1G\right)$ foton (dihitung di masukan). Untuk $G$ besar: setengah foton. ¦ (Caves) An amplifier that magnifies both quadratures of the field equally, with power gain $G$, adds at least $\frac12\left(1-\frac1G\right)$ photons of noise (referred to the input). For large $G$: half a photon.
. **Asumsi:** penguatnya linear, dan bekerja sama untuk semua fase. ¦ **Assumption:** the amplifier is linear and works equally for all phases.
. Coba $b=\sqrt G\,a$. Maka $[b,b^\dagger]=G$, padahal medan keluaran juga harus memenuhi $[b,b^\dagger]=1$. Jadi harus ada tambahan: $b=\sqrt G\,a+F$ dengan $[F,F^\dagger]=1-G$. ¦ Try $b=\sqrt G\,a$. Then $[b,b^\dagger]=G$, yet the output field must obey $[b,b^\dagger]=1$ too. So something must be added: $b=\sqrt G\,a+F$ with $[F,F^\dagger]=1-G$.
. [Ketidakpastian](#/quantum/lessons/sp-cocok) memberi $\frac12\langle FF^\dagger+F^\dagger F\rangle\ge\frac12|\langle[F,F^\dagger]\rangle|=\frac{G-1}2$. Bagi dengan $G$ untuk menghitungnya di masukan ✓. $\blacksquare$ ¦ [Uncertainty](#/quantum/lessons/sp-cocok) gives $\frac12\langle FF^\dagger+F^\dagger F\rangle\ge\frac12|\langle[F,F^\dagger]\rangle|=\frac{G-1}2$. Divide by $G$ to refer it to the input ✓. $\blacksquare$
. Bersama setengah foton hampa dari sinyalnya sendiri, totalnya paling sedikit **satu** foton. Kalau nggak ada batas ini, orang bisa menyalin keadaan: kuatkan, lalu bagi dua. ¦ Together with the half photon of vacuum in the signal itself, the total is at least **one** photon. Without this limit states could be copied: amplify, then split.
. **Batas berlakunya:** penguat yang menguatkan **satu** kuadratur dan mengecilkan yang lain boleh tanpa derau sama sekali. ¦ **Where it stops:** an amplifier that magnifies **one** quadrature and shrinks the other may add no noise at all.
}
{= Sinyal 6 GHz dikuatkan HEMT di 4 K dengan derau 2 K. Berapa foton deraunya? Lalu dipasang penguat parametrik di 10 mK (penguatan 20 dB, derau 0.7 foton) sebelumnya. Berapa kali lebih baik? ¦ A 6 GHz signal is amplified by a HEMT at 4 K with 2 K of noise. How many noise photons is that? Then a parametric amplifier at 10 mK (20 dB gain, 0.7 photons of noise) is placed before it. How much better is it?
. $\frac{k_BT_N}{hf}=6.9$ foton. Efisiensi pembacaannya $\frac{0.5}{0.5+6.9}=6.7\%$. ¦ $\frac{k_BT_N}{hf}=6.9$ photons. The efficiency of the readout is $\frac{0.5}{0.5+6.9}=6.7\%$.
. [Rumus Friis](#/electronics/lessons/an-komponen): derau tahap kedua dibagi penguatan tahap pertama. $0.5+0.7+\frac{6.9}{100}=1.27$ foton: 39%. Enam kali lebih baik, jadi pembacaannya enam kali lebih cepat. ¦ Friis' formula: the noise of the second stage is divided by the gain of the first. $0.5+0.7+\frac{6.9}{100}=1.27$ photons: 39%. Six times better, so the readout is six times as fast.
}
# Tantangan ¦ Challenges
{ Satu bacaan membedakan medan $+\beta$ dan $-\beta$, dengan energi $|\beta|^2$ foton per bacaan dan efisiensi $\eta$. Buktikan peluang salahnya $\frac12\operatorname{erfc}\sqrt{2\eta|\beta|^2}$. Berapa foton perlu untuk salah 0.1%, dengan dan tanpa penguat parametrik tadi? ¦ One reading distinguishes the fields $+\beta$ and $-\beta$, using an energy of $|\beta|^2$ photons and with efficiency $\eta$. Prove that the chance of error is $\frac12\operatorname{erfc}\sqrt{2\eta|\beta|^2}$. How many photons are needed for an error of 0.1%, with and without the parametric amplifier above?
. Dalam satuan akar foton, hasil bacanya Gauss di $\pm\beta$ dengan varians $\frac1{4\eta}$ (hampa: $\frac14$; derau tambahan membesarkannya jadi $\frac1\eta$ kali). ¦ In units of the square root of photons, the result is a Gaussian at $\pm\beta$ with variance $\frac1{4\eta}$ (vacuum: $\frac14$; extra noise enlarges it by $\frac1\eta$).
. Peluang salah: $P(x<0)$ untuk rata-rata $\beta$: $\frac12\operatorname{erfc}\frac\beta{\sqrt2\,\sigma}=\frac12\operatorname{erfc}\left(\beta\sqrt{2\eta}\right)$ ✓. ¦ The error: $P(x<0)$ for mean $\beta$: $\frac12\operatorname{erfc}\frac\beta{\sqrt2\,\sigma}=\frac12\operatorname{erfc}\left(\beta\sqrt{2\eta}\right)$ ✓.
. $\operatorname{erfc}(x)=0.002$ di $x=2.185$, jadi $\eta|\beta|^2=2.39$: 6.1 foton dengan penguat itu, 35.6 tanpanya. $\blacksquare$ ¦ $\operatorname{erfc}(x)=0.002$ at $x=2.185$, so $\eta|\beta|^2=2.39$: 6.1 photons with that amplifier, 35.6 without. $\blacksquare$
}
{ Foton derau di resonator pembaca menggeser frekuensi qubit sebentar-sebentar. Diketahui laju hilangnya fase $\Gamma_\varphi=\frac{4\chi^2\kappa}{\kappa^2+4\chi^2}\bar n$. Dengan $\frac\chi{2\pi}=0.95$ MHz, $\frac\kappa{2\pi}=2$ MHz, dan $\bar n=0.0038$, berapa $T_\varphi$? Untuk $T_\varphi=500$ µs, $\bar n$ paling besar berapa? ¦ Noise photons in the readout resonator shift the qubit's frequency now and then. The dephasing rate is known to be $\Gamma_\varphi=\frac{4\chi^2\kappa}{\kappa^2+4\chi^2}\bar n$. With $\frac\chi{2\pi}=0.95$ MHz, $\frac\kappa{2\pi}=2$ MHz and $\bar n=0.0038$, what is $T_\varphi$? For $T_\varphi=500$ µs, what is the largest allowed $\bar n$?
. Laju per foton: $\frac{4\chi^2\kappa}{\kappa^2+4\chi^2}=5.96\times10^6$ per detik. Artinya hampir setiap foton yang lewat "mengukur" qubitnya: laju foton lewat $\kappa=1.26\times10^7$. ¦ The rate per photon: $\frac{4\chi^2\kappa}{\kappa^2+4\chi^2}=5.96\times10^6$ per second. So nearly every passing photon "measures" the qubit: photons pass at the rate $\kappa=1.26\times10^7$.
. $T_\varphi=44$ µs. Untuk 500 µs: $\bar n\le3.4\times10^{-4}$, setara suhu 30 mK di 5 GHz. Itu sebabnya jalur pembaca diredam lebih banyak lagi. $\blacksquare$ ¦ $T_\varphi=44$ µs. For 500 µs: $\bar n\le3.4\times10^{-4}$, matching a temperature of 30 mK at 5 GHz. That is why readout lines are attenuated even more. $\blacksquare$
}
{ Pulsa kendali di qubit berdaya $-70$ dBm. Peredam terakhir 20 dB ada di tahap 10 mK. Berapa panasnya untuk 1000 qubit yang tiap jalurnya menyala 10% dari waktu? Kulkasnya sanggup 20 µW di 100 mK; daya pendinginannya $\propto T^2$. Cukupkah? ¦ Control pulses have a power of $-70$ dBm at the qubit. The last attenuator, 20 dB, sits at the 10 mK stage. How much heat is that for 1000 qubits whose lines are on 10% of the time? The fridge can remove 20 µW at 100 mK, with a cooling power $\propto T^2$. Is that enough?
. Masuk peredam $-50$ dBm $=10$ nW, 99%-nya jadi panas di sana. $1000\cdot0.1\cdot9.9\text{ nW}=0.99$ µW. ¦ The attenuator receives $-50$ dBm $=10$ nW, and 99% of it becomes heat there. $1000\cdot0.1\cdot9.9\text{ nW}=0.99$ µW.
. Daya pendinginan di 10 mK: $20\cdot\left(\frac{10}{100}\right)^2=0.2$ µW. Nggak cukup: suhunya naik sampai $100\sqrt{\frac{0.99}{20}}=22$ mK. ¦ The cooling power at 10 mK: $20\cdot\left(\frac{10}{100}\right)^2=0.2$ µW. Not enough: the temperature rises to $100\sqrt{\frac{0.99}{20}}=22$ mK.
. Jadi menambah qubit adalah soal panas. Pilihannya: pasang elektronika di 4 K (dayanya sejuta kali lebih banyak), pakai satu kabel untuk banyak qubit, atau pakai pembagi arah yang mengembalikan daya ke tahap yang lebih hangat. $\blacksquare$ ¦ So adding qubits is a matter of heat. The options: put electronics at 4 K (with far more cooling power), use one cable for many qubits, or use directional couplers that return the power to a warmer stage. $\blacksquare$
}
? Peredam 10 dB di suhu $T$ menerima derau yang juga bersuhu $T$. Keluarannya? ¦ A 10 dB attenuator at temperature $T$ receives noise also at $T$. Its output?
+ Tetap $n_T$ ¦ Still $n_T$
- $\frac{n_T}{10}$
- 0
- $2n_T$
^ Hukum kedua termodinamika. ¦ The second law of thermodynamics.
? 100 foton masuk peredam 20 dB yang sangat dingin. Keluar? ¦ 100 photons enter a very cold 20 dB attenuator. Out come?
+ 1
- 5
- 80
- 10
^ $\frac{100}{100}$.
? Derau tambahan terkecil penguat yang memperlakukan semua fase sama? ¦ The least added noise of an amplifier that treats all phases alike?
+ $\frac12$ foton ¦ $\frac12$ photon
- 0
- 1 foton ¦ 1 photon
- 2 foton ¦ 2 photons
^ Batas Caves. ¦ The Caves limit.
? Kenapa penguat pertama paling menentukan? ¦ Why does the first amplifier matter most?
+ Derau tahap berikutnya dibagi penguatannya ¦ The noise of later stages is divided by its gain
- Ia yang paling mahal ¦ It is the most expensive
- Ia paling dekat ke komputer ¦ It is closest to the computer
- Ia paling panas ¦ It is the hottest
^ Rumus Friis. ¦ Friis' formula.
? Derau 1 foton di 6 GHz setara suhu derau berapa ($\frac{hf}{k_B}$)? ¦ Noise of 1 photon at 6 GHz matches which noise temperature ($\frac{hf}{k_B}$)?
+ 0.29 K
- 2.9 K
- 29 mK
- 6 K
^ $\frac h{k_B}$ = 48 mK/GHz.
? Kenapa 60 dB peredam nggak dipasang semua di 10 mK? ¦ Why not place all 60 dB of attenuation at 10 mK?
+ Daya sinyalnya akan memanaskan tahap yang paling lemah pendinginannya ¦ The signal power would heat the stage with the least cooling
- Deraunya jadi lebih besar ¦ The noise would be larger
- Peredam nggak bekerja di sana ¦ Attenuators do not work there
- Sinyalnya hilang ¦ The signal would vanish
^ Dayanya sejuta kali daya di qubit. ¦ Its power is a million times that at the qubit.
`),
lesson('pk-awan', 'pk-mesin', 'Menjalankan rangkaian di mesin sungguhan ¦ Running circuits on a real machine', 'Belum ada koreksi galat, tapi hasilnya bisa diperbaiki dengan statistik. Harganya: jumlah ulangan yang meledak. ¦ There is no error correction yet, but results can be improved by statistics. The price: an explosion of repeats.', String.raw`
. Mesin kuantum bisa dipakai lewat awan. Yang kamu kirim rangkaian, yang kembali daftar hitungan. Di antaranya: ¦ Quantum machines can be used through the cloud. You send a circuit and get back a list of counts. In between:
| Tahap ¦ Stage | Yang terjadi ¦ What happens | Harganya ¦ The price
| Terjemahkan ¦ Translate | Gerbang diubah ke gerbang asli mesin ¦ Gates become the machine's native gates | [Beberapa pulsa per gerbang](#/quantum/lessons/qs-gerbang) ¦ [A few pulses per gate](#/quantum/lessons/qs-gerbang)
| Letakkan ¦ Place | Qubit dipilih, SWAP disisipkan ¦ Qubits are chosen, SWAPs inserted | 3 CNOT per SWAP ¦ 3 CNOTs per SWAP
| Jalankan ¦ Run | Ribuan ulangan ¦ Thousands of repeats | Galat $\frac1{\sqrt n}$ ¦ An error of $\frac1{\sqrt n}$
| Perbaiki ¦ Mitigate | Pembacaan dan derau dikoreksi di atas kertas ¦ Readout and noise are corrected on paper | Lebih banyak ulangan ¦ More repeats
{= Pembacaan salah: $|0\rangle$ terbaca 1 dengan peluang 2%, $|1\rangle$ terbaca 0 dengan 5%. Terukur 47.0% angka 1. Berapa yang sebenarnya, dan berapa galatnya untuk 4000 ulangan? ¦ Faulty readout: $|0\rangle$ is read as 1 with chance 2%, $|1\rangle$ as 0 with 5%. 47.0% ones are measured. What is the true value, and its error for 4000 repeats?
. $m=0.02(1-p)+0.95p$, jadi $p=\frac{0.470-0.02}{0.93}=0.484$. ¦ $m=0.02(1-p)+0.95p$, so $p=\frac{0.470-0.02}{0.93}=0.484$.
. Galat $m$: $\sqrt{\frac{0.47\cdot0.53}{4000}}=0.0079$, dibagi 0.93: 0.0085. Untuk satu qubit murah. Untuk $n$ qubit pembaginya $0.93^n$. ¦ The error of $m$: $\sqrt{\frac{0.47\cdot0.53}{4000}}=0.0079$, divided by 0.93: 0.0085. Cheap for one qubit. For $n$ qubits the divisor is $0.93^n$.
}
# Sengaja memperburuk derau ¦ Making the noise worse on purpose
{! (Ekstrapolasi ke derau nol) Misalkan rata-rata terukur pada derau yang diperbesar $\lambda$ kali adalah $E(\lambda)=E_0+a_1\lambda+a_2\lambda^2+\cdots$. Dari $m$ nilai $\lambda_j$ yang berbeda, kombinasi $\sum_jc_jE(\lambda_j)$ dengan $c_j=\prod_{i\ne j}\frac{\lambda_i}{\lambda_i-\lambda_j}$ menghapus semua suku sampai $\lambda^{m-1}$. ¦ (Zero-noise extrapolation) Let the average measured with the noise magnified $\lambda$ times be $E(\lambda)=E_0+a_1\lambda+a_2\lambda^2+\cdots$. From $m$ different values $\lambda_j$, the combination $\sum_jc_jE(\lambda_j)$ with $c_j=\prod_{i\ne j}\frac{\lambda_i}{\lambda_i-\lambda_j}$ removes every term up to $\lambda^{m-1}$.
. **Asumsi:** deraunya sungguh bisa diperbesar tepat $\lambda$ kali (misalnya gerbang $G$ diganti $GG^\dagger G$ untuk $\lambda=3$), dan $E$ cukup mulus. ¦ **Assumptions:** the noise really can be magnified exactly $\lambda$ times (for example gate $G$ replaced by $GG^\dagger G$ for $\lambda=3$), and $E$ is smooth enough.
. Ada tepat satu polinom berderajat $m-1$ lewat $m$ titik (Lagrange): $p(\lambda)=\sum_jE(\lambda_j)\prod_{i\ne j}\frac{\lambda-\lambda_i}{\lambda_j-\lambda_i}$. Di $\lambda=0$ koefisiennya $c_j$ ✓. ¦ Exactly one polynomial of degree $m-1$ passes through $m$ points (Lagrange): $p(\lambda)=\sum_jE(\lambda_j)\prod_{i\ne j}\frac{\lambda-\lambda_i}{\lambda_j-\lambda_i}$. At $\lambda=0$ its coefficients are $c_j$ ✓.
. Kalau $E$ sendiri polinom seperti itu, $p=E$ dan $p(0)=E_0$. Jadi suku $\lambda$ sampai $\lambda^{m-1}$ nggak menyumbang; sisanya mulai dari $\lambda^m$. $\blacksquare$ ¦ If $E$ itself is such a polynomial, $p=E$ and $p(0)=E_0$. So the terms $\lambda$ to $\lambda^{m-1}$ contribute nothing; what is left starts at $\lambda^m$. $\blacksquare$
. **Batas berlakunya:** variansnya dikali $\sum c_j^2$ (dan ulangannya dibagi $m$). Kalau deraunya sudah menghapus sinyalnya, nggak ada yang bisa diekstrapolasi. ¦ **Where it stops:** the variance is multiplied by $\sum c_j^2$ (and the repeats are divided by $m$). If the noise has already wiped out the signal, there is nothing to extrapolate.
}
. Program ini mensimulasikan rantai empat spin dengan derau, lalu memperbaikinya: ¦ This program simulates a noisy chain of four spins and then repairs the result:
$ mitigasi.py
> mitigasi
{= Dari cetakan itu: kenapa dengan 1000 ulangan parabolanya malah **lebih buruk**? Mulai berapa ulangan ia menang? ¦ From that output: why is the parabola **worse** with 1000 repeats? From how many repeats on does it win?
. $\lambda=1,2,3$ memberi $c=3,-3,1$. $\sum c^2=19$, dan tiap titik cuma dapat sepertiga ulangan: varians $\frac{57(1-E^2)}n$, sekitar $\frac{50}n$. ¦ $\lambda=1,2,3$ gives $c=3,-3,1$. $\sum c^2=19$, and each point gets only a third of the repeats: a variance of $\frac{57(1-E^2)}n$, about $\frac{50}n$.
. Tanpa perbaikan: $0.045^2+\frac{0.87}n$. Sama saat $\frac{49.6}n=0.00202$: $n\approx24\,500$. Di bawah itu, derau statistiknya lebih merugikan daripada galat yang dihapus. ¦ Without repair: $0.045^2+\frac{0.87}n$. Equal when $\frac{49.6}n=0.00202$: $n\approx24\,500$. Below that, the statistical noise costs more than the removed error.
}
& pk-ekstra Rata-rata terukur terhadap perbesaran derau, dengan garis lurus dan parabola lewat titik-titiknya. Penggeser: kedalaman rangkaian. ¦ The measured average against the magnification of the noise, with a line and a parabola through the points. Slider: the depth of the circuit.
# Derau dengan peluang negatif ¦ Noise with negative probabilities
{! (Pembatalan peluang) Kebalikan derau depolarisasi satu qubit (dengan peluang $p$ qubit diganti derau) bisa ditulis sebagai campuran gerbang Pauli dengan bobot yang boleh negatif. Jumlah besar bobotnya $\gamma=\frac{1+p/2}{1-p}$, dan untuk $G$ gerbang ulangannya harus dikali $\gamma^{2G}$. ¦ (Probabilistic cancellation) The inverse of one-qubit depolarising noise (with chance $p$ the qubit is replaced by noise) can be written as a mixture of Pauli gates with weights that may be negative. The sum of their sizes is $\gamma=\frac{1+p/2}{1-p}$, and for $G$ gates the number of repeats grows by $\gamma^{2G}$.
. **Asumsi:** deraunya diketahui persis dan sama di setiap ulangan. ¦ **Assumption:** the noise is known exactly and is the same in every repeat.
. Derau mengecilkan panah Bloch $(1-p)$ kali. Kebalikannya memperbesar $\frac1{1-p}$ kali. Dengan $\frac12=\frac14\left(\rho+X\rho X+Y\rho Y+Z\rho Z\right)$: ¦ The noise shrinks the Bloch arrow by $(1-p)$. Its inverse stretches it by $\frac1{1-p}$. With $\frac12=\frac14\left(\rho+X\rho X+Y\rho Y+Z\rho Z\right)$:
= \rho\to\frac1{1-p}\rho-\frac p{1-p}\cdot\frac12=\frac{4-p}{4(1-p)}\rho-\frac p{4(1-p)}\left(X\rho X+Y\rho Y+Z\rho Z\right)
. Jumlah besarnya $\frac{4-p+3p}{4(1-p)}=\frac{1+p/2}{1-p}$ ✓. ¦ The sum of sizes: $\frac{4-p+3p}{4(1-p)}=\frac{1+p/2}{1-p}$ ✓.
. Pilih satu gerbang secara acak menurut **besar** bobotnya, lalu kalikan hasil ukur dengan tandanya dan dengan $\gamma$. Rata-ratanya tepat. Tapi tiap hasil sekarang berukuran $\gamma$ per gerbang, $\gamma^G$ seluruhnya, jadi variansnya $\gamma^{2G}$. $\blacksquare$ ¦ Choose one gate at random by the **size** of its weight, then multiply the measured result by its sign and by $\gamma$. The average is exact. But every result now has size $\gamma$ per gate, $\gamma^G$ in all, so the variance is $\gamma^{2G}$. $\blacksquare$
. **Batas berlakunya:** eksponensial. $p=1\%$ dan 100 gerbang: 20 kali ulangan. 1000 gerbang: $10^{13}$ kali. Karena itu mitigasi cuma jembatan, dan [koreksi galat](#/quantum/lessons/qc-toleran) tujuannya. ¦ **Where it stops:** it is exponential. $p=1\%$ and 100 gates: 20 times the repeats. 1000 gates: $10^{13}$ times. So mitigation is only a bridge, and [error correction](#/quantum/lessons/qc-toleran) the goal.
}
# Tantangan ¦ Challenges
{ Dua titik, $\lambda=1$ dan $\lambda=3$. Cari $c_1,c_3$ dan perbesaran varians kalau ulangannya dibagi **terbaik**. Bandingkan dengan membagi rata. ¦ Two points, $\lambda=1$ and $\lambda=3$. Find $c_1,c_3$ and the growth of the variance if the repeats are split in the **best** way. Compare with an even split.
. $c_1=\frac3{3-1}=\frac32$, $c_3=\frac1{1-3}=-\frac12$. ¦ $c_1=\frac3{3-1}=\frac32$, $c_3=\frac1{1-3}=-\frac12$.
. Varians $\frac{c_1^2}{n_1}+\frac{c_3^2}{n_3}$ dengan $n_1+n_3=n$. Cauchy-Schwarz: paling kecil $\frac{(|c_1|+|c_3|)^2}n=\frac4n$, saat $n_1:n_3=3:1$. ¦ The variance $\frac{c_1^2}{n_1}+\frac{c_3^2}{n_3}$ with $n_1+n_3=n$. By Cauchy-Schwarz its minimum is $\frac{(|c_1|+|c_3|)^2}n=\frac4n$, at $n_1:n_3=3:1$.
. Bagi rata: $2\left(\frac94+\frac14\right)=5$. Hemat 20%. $\blacksquare$ ¦ Evenly: $2\left(\frac94+\frac14\right)=5$. A saving of 20%. $\blacksquare$
}
{ (Simetri) Rangkaianmu mempertahankan paritas: jumlah angka 1 selalu genap. Tiap qubit dari 6 kena galat Pauli acak dengan peluang total 3% (sama rata $X,Y,Z$) tepat sebelum diukur. Berapa ulangan yang dibuang kalau yang ganjil ditolak, dan berapa galat yang tersisa? ¦ (Symmetry) Your circuit conserves parity: the number of ones is always even. Each of 6 qubits suffers a random Pauli error with total chance 3% ($X,Y,Z$ equally) just before measurement. What fraction of the runs is thrown away if odd results are rejected, and what error is left?
. $X$ dan $Y$ membalik bit: peluangnya $f=2\%$ per qubit. $Z$ nggak terlihat dan di sini nggak merusak hitungan. ¦ $X$ and $Y$ flip the bit: a chance of $f=2\%$ per qubit. $Z$ is invisible and does not harm the counts here.
. Ganjil: $\frac{1-(1-2f)^6}2=\frac{1-0.96^6}2=10.9\%$ dibuang. ¦ Odd: $\frac{1-(1-2f)^6}2=\frac{1-0.96^6}2=10.9\%$ is thrown away.
. Tanpa penolakan, hasil yang salah $1-0.98^6=11.4\%$. Yang tersisa genap tapi salah: $1-0.98^6-0.109=0.0056$, dari 0.891 yang diterima: 0.6%. Hampir 20 kali lebih bersih dengan ongkos 11%. $\blacksquare$ ¦ Without rejection, $1-0.98^6=11.4\%$ of the results are wrong. Those left are even but wrong: $1-0.98^6-0.109=0.0056$, out of 0.891 accepted: 0.6%. Almost 20 times cleaner at a cost of 11%. $\blacksquare$
}
{ Rangkaian dengan 10 qubit di satu garis butuh CNOT antara qubit 1 dan 10. Berapa CNOT asli kalau pakai SWAP? Temukan cara tanpa SWAP yang meninggalkan qubit di tempatnya dengan paling banyak $4(n-2)$ CNOT, dan bandingkan peluang berhasilnya untuk galat 0.5% per CNOT. ¦ A circuit on 10 qubits in a line needs a CNOT between qubits 1 and 10. How many native CNOTs does it take with SWAPs? Find a way without SWAPs that leaves the qubits in place and uses at most $4(n-2)$ CNOTs, and compare the chances of success at 0.5% error per CNOT.
. SWAP: bawa qubit 1 ke sebelah 10 (8 SWAP), CNOT, bawa pulang (8 SWAP): $16\cdot3+1=49$. ¦ SWAPs: carry qubit 1 next to 10 (8 SWAPs), CNOT, carry it back (8 SWAPs): $16\cdot3+1=49$.
. Tanpa SWAP: CNOT dari 1 ke 3 lewat 2 adalah $C_{12}C_{23}C_{12}C_{23}$ (4 CNOT, cek: $z\to z\oplus y$, lalu $y$ diubah jadi $y\oplus x$, dan seterusnya; $y$ kembali dan $z$ dapat $x$). Diperluas jadi tangga: turun dan naik dua kali, $4(n-2)=32$ CNOT. ¦ Without SWAPs: a CNOT from 1 to 3 through 2 is $C_{12}C_{23}C_{12}C_{23}$ (4 CNOTs; check: $z\to z\oplus y$, then $y$ becomes $y\oplus x$, and so on; $y$ returns and $z$ gains $x$). Extended to a ladder, going down and up twice: $4(n-2)=32$ CNOTs.
. $0.995^{49}=0.78$ lawan $0.995^{32}=0.85$. Tata letak yang baik sering lebih berharga dari mitigasi mana pun. $\blacksquare$ ¦ $0.995^{49}=0.78$ against $0.995^{32}=0.85$. A good layout is often worth more than any mitigation. $\blacksquare$
}
? Ekstrapolasi lurus dari $\lambda=1,2$. $E(1)=0.60$, $E(2)=0.50$. Taksiran $E_0$? ¦ A straight extrapolation from $\lambda=1,2$. $E(1)=0.60$, $E(2)=0.50$. The estimate of $E_0$?
+ 0.70
- 0.65
- 0.55
- 0.80
^ $2E(1)-E(2)$.
? $\sum c_j^2$ untuk ekstrapolasi itu? ¦ $\sum c_j^2$ for that extrapolation?
+ 5
- 1
- 3
- 9
^ $4+1$.
? Pembatalan peluang dengan $\gamma=1.02$ dan 100 gerbang. Ulangannya dikali? ¦ Probabilistic cancellation with $\gamma=1.02$ and 100 gates. The repeats grow by?
+ 52
- 2
- 7.2
- 200
^ $1.02^{200}$.
? Kenapa mitigasi bukan koreksi galat? ¦ Why is mitigation not error correction?
+ Ia memperbaiki rata-rata, bukan tiap ulangan, dan ongkosnya eksponensial ¦ It repairs averages, not single runs, and its cost is exponential
- Ia butuh lebih banyak qubit ¦ It needs more qubits
- Ia cuma untuk ion ¦ It works only for ions
- Ia nggak memakai pengukuran ¦ It uses no measurements
^ Satu ulangan tetap salah. ¦ A single run stays wrong.
? Satu SWAP di mesin yang punya CNOT saja. Ongkosnya? ¦ One SWAP on a machine that has only CNOTs. The cost?
+ 3 CNOT ¦ 3 CNOTs
- 1 CNOT
- 2 CNOT ¦ 2 CNOTs
- 4 CNOT ¦ 4 CNOTs
^ Lihat [materi dua qubit](#/quantum/lessons/qs-dua). ¦ See [the two-qubit lesson](#/quantum/lessons/qs-dua).
? 1 dan 0 terbaca salah masing-masing 3%. Terukur 50% angka 1. Yang sebenarnya? ¦ 1 and 0 are each misread 3% of the time. 50% ones are measured. The true value?
+ 50%
- 47%
- 53%
- 53.2%
^ Simetris. ¦ It is symmetric.
`),
];
