// Level "deep" in textbook style, continued: second order, initial conditions, complex power, magnetic coupling.
// Notation: ../notation.js; drawings in drawings-deep.js.
import { lesson, insertAfter } from '../notation.js';
import { simTime, simBode } from '../blocks.js';

export const DEEP_2 = [
lesson('orde-dua', 'deep', 'Rangkaian orde dua ¦ Second-order circuits', 'Induktor dan kapasitor bersama-sama: mengapa rangkaian bisa berayun, dan dua angka yang menentukan bentuk ayunannya. ¦ An inductor and a capacitor together: why a circuit can oscillate, and the two numbers that set the shape of the oscillation.', String.raw`
. Rangkaian dengan satu elemen penyimpan energi hanya bisa mendekati nilai akhirnya perlahan-lahan, seperti di [bab transien](#/circuits/lessons/transien). Kalau ada dua elemen, muncul hal baru: energi bisa berpindah **bolak-balik** di antara keduanya. Tegangannya bisa melewati nilai akhir, kembali, dan melewatinya lagi. Ayunan pada pegas dan bandul terjadi karena alasan yang sama. ¦ A circuit with one energy-storing element can only creep towards its final value, as in [the chapter on transients](#/circuits/lessons/transien). With two elements something new appears: energy can move **back and forth** between them. The voltage can pass its final value, return, and pass it again. Springs and pendulums swing for the same reason.
: Rangkaian orde dua ¦ Second-order circuit :: Rangkaian linear dengan dua elemen penyimpan energi yang independen. Persamaannya berisi turunan kedua. ¦ A linear circuit with two independent energy-storing elements. Its equation contains a second derivative.
# Menyusun persamaannya ¦ Setting up the equation
@ skema/rlcStep Kapasitor kosong dan arusnya nol. Saklar ditutup pada $t=0$. ¦ The capacitor is empty and the current is zero. The switch closes at $t=0$.
. Ketiga elemen dilewati arus $i$ yang sama. KVL memberi $V=Ri+L\frac{di}{dt}+v$, dengan $v$ tegangan kapasitor dan $V$ tegangan sumber. Arusnya juga arus kapasitor, jadi $i=C\frac{dv}{dt}$ dan $\frac{di}{dt}=C\frac{d^2v}{dt^2}$. Masukkan dan bagi dengan $LC$: ¦ The same current $i$ passes through all three elements. KVL gives $V=Ri+L\frac{di}{dt}+v$, with $v$ the capacitor voltage and $V$ the source voltage. The current is also that of the capacitor, so $i=C\frac{dv}{dt}$ and $\frac{di}{dt}=C\frac{d^2v}{dt^2}$. Substitute and divide by $LC$:
= \frac{d^2v}{dt^2}+\frac RL\frac{dv}{dt}+\frac1{LC}v=\frac1{LC}V
. Supaya artinya terlihat, kedua koefisiennya ditulis dengan dua besaran baru. ¦ To make its meaning visible, the two coefficients are written with two new quantities.
: Frekuensi alami tak teredam ¦ Undamped natural frequency :: $\omega_0=\frac1{\sqrt{LC}}$ dalam rad/s, yaitu frekuensi ayunannya kalau tidak ada resistor. ¦ $\omega_0=\frac1{\sqrt{LC}}$ in rad/s, the frequency at which the circuit would oscillate without a resistor.
: Rasio redaman ¦ Damping ratio :: $\zeta=\frac R2\sqrt{\frac CL}$ (huruf Yunani zeta), tanpa satuan. Angka ini menunjukkan seberapa kuat resistor menghabiskan energi dibandingkan dengan cepatnya ayunan. ¦ $\zeta=\frac R2\sqrt{\frac CL}$ (the Greek letter zeta), without unit. It tells how strongly the resistor uses up energy compared with how fast the oscillation is.
. Karena $2\zeta\omega_0=\frac RL$, persamaannya menjadi: ¦ Since $2\zeta\omega_0=\frac RL$, the equation becomes:
= \frac{d^2v}{dt^2}+2\zeta\omega_0\frac{dv}{dt}+\omega_0^2v=\omega_0^2V
. $\omega_0$ hanya menentukan **skala waktu**, yaitu cepat atau lambatnya semua kejadian. **Bentuk** kurvanya hanya ditentukan oleh $\zeta$. ¦ $\omega_0$ sets only the **time scale**, how fast everything happens. The **shape** of the curve is set by $\zeta$ alone.
# Tiga bentuk jawaban ¦ Three shapes of the solution
. Jawaban tetapnya jelas: setelah lama, $v=V$. Yang dicari adalah simpangannya, $y=v-V$, yang memenuhi persamaan yang sama dengan ruas kanan nol. ¦ The constant solution is clear: after a long time, $v=V$. What we look for is the deviation $y=v-V$, which satisfies the same equation with zero on the right.
: Persamaan karakteristik ¦ Characteristic equation :: Persamaan aljabar yang diperoleh dengan mencoba $y=e^{st}$. Setiap turunan menghasilkan satu faktor $s$, jadi di sini $s^2+2\zeta\omega_0s+\omega_0^2=0$. ¦ The algebraic equation obtained by trying $y=e^{st}$. Every derivative yields one factor $s$, so here $s^2+2\zeta\omega_0s+\omega_0^2=0$.
. Rumus kuadrat memberi akarnya: ¦ The quadratic formula gives its roots:
= s_{1,2}=-\zeta\omega_0\pm\omega_0\sqrt{\zeta^2-1}
| $\zeta$ | Nama ¦ Name | Bentuk $y$ ¦ Shape of $y$
| $>1$ | teredam lebih ¦ overdamped | $K_1e^{s_1t}+K_2e^{s_2t}$, dua eksponensial, tanpa ayunan ¦ $K_1e^{s_1t}+K_2e^{s_2t}$, two exponentials, no oscillation
| $=1$ | teredam kritis ¦ critically damped | $(K_1+K_2t)\,e^{-\omega_0t}$
| $<1$ | teredam kurang ¦ underdamped | $e^{-\zeta\omega_0t}(K_1\cos\omega_dt+K_2\sin\omega_dt)$, ayunan yang mengecil ¦ $e^{-\zeta\omega_0t}(K_1\cos\omega_dt+K_2\sin\omega_dt)$, a shrinking oscillation
. $K_1$ dan $K_2$ adalah tetapan yang ditentukan oleh keadaan awal, dan $\omega_d=\omega_0\sqrt{1-\zeta^2}$ adalah frekuensi ayunan yang sebenarnya terlihat. Bentuk ketiga muncul karena akarnya kompleks: $e^{(-\zeta\omega_0+j\omega_d)t}=e^{-\zeta\omega_0t}(\cos\omega_dt+j\sin\omega_dt)$. ¦ $K_1$ and $K_2$ are constants set by the initial state, and $\omega_d=\omega_0\sqrt{1-\zeta^2}$ is the frequency of the oscillation one actually sees. The third form arises because the roots are complex: $e^{(-\zeta\omega_0+j\omega_d)t}=e^{-\zeta\omega_0t}(\cos\omega_dt+j\sin\omega_dt)$.
{! Untuk $\zeta=1$ kedua akarnya sama. Dari mana jawaban kedua, $t\,e^{-\omega_0t}$, berasal? ¦ For $\zeta=1$ the two roots are equal. Where does the second solution, $t\,e^{-\omega_0t}$, come from?
. **Langkah 1.** Mulai dari dua akar yang sedikit berbeda, $s$ dan $s+\delta$. Persamaannya linear, jadi setiap kombinasi kedua eksponensial juga jawaban, termasuk $\frac{e^{(s+\delta)t}-e^{st}}\delta$. ¦ **Step 1.** Start with two slightly different roots, $s$ and $s+\delta$. The equation is linear, so any combination of the two exponentials is a solution too, including $\frac{e^{(s+\delta)t}-e^{st}}\delta$.
. **Langkah 2.** Biarkan $\delta\to0$. Pecahan itu menjadi turunan $e^{st}$ terhadap $s$: ¦ **Step 2.** Let $\delta\to0$. The fraction becomes the derivative of $e^{st}$ with respect to $s$:
= \frac{e^{(s+\delta)t}-e^{st}}\delta\to\frac{\partial}{\partial s}e^{st}=t\,e^{st}
. **Langkah 3.** Periksa langsung dengan $y=te^{-\omega_0t}$: $\dot y=(1-\omega_0t)e^{-\omega_0t}$ dan $\ddot y=(\omega_0^2t-2\omega_0)e^{-\omega_0t}$. Jumlah $\ddot y+2\omega_0\dot y+\omega_0^2y$ memang nol. $\blacksquare$ ¦ **Step 3.** Check directly with $y=te^{-\omega_0t}$: $\dot y=(1-\omega_0t)e^{-\omega_0t}$ and $\ddot y=(\omega_0^2t-2\omega_0)e^{-\omega_0t}$. The sum $\ddot y+2\omega_0\dot y+\omega_0^2y$ is indeed zero. $\blacksquare$
. **Batas berlakunya:** pola yang sama berlaku untuk persamaan linear berkoefisien tetap mana pun yang akarnya kembar. ¦ **Where it stops:** the same pattern holds for any linear equation with constant coefficients and a repeated root.
}
# Lonjakan ¦ Overshoot
: Lonjakan ¦ Overshoot :: Bagian yang dilewati di atas nilai akhir pada puncak pertama, dibagi nilai akhirnya: $M_p=\frac{v_{maks}-V}V$. ¦ The amount by which the first peak exceeds the final value, divided by the final value: $M_p=\frac{v_{max}-V}V$.
{! Untuk $\zeta<1$ dengan keadaan awal nol, $M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, dan puncak pertamanya terjadi di $t_p=\dfrac\pi{\omega_d}$. ¦ For $\zeta<1$ and a zero initial state, $M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, and the first peak occurs at $t_p=\dfrac\pi{\omega_d}$.
. **Langkah 1, tetapannya.** $v(0)=0$ memberi $K_1=-V$. Arus awalnya nol, jadi $\dot v(0)=0$, dan itu memberi $-\zeta\omega_0K_1+\omega_dK_2=0$. Hasilnya: ¦ **Step 1, the constants.** $v(0)=0$ gives $K_1=-V$. The initial current is zero, so $\dot v(0)=0$, which gives $-\zeta\omega_0K_1+\omega_dK_2=0$. The result:
= v=V\left[1-e^{-\zeta\omega_0t}\left(\cos\omega_dt+\tfrac\zeta{\sqrt{1-\zeta^2}}\sin\omega_dt\right)\right]
. **Langkah 2, turunannya.** Setelah disederhanakan, suku-suku kosinusnya saling menghapus: ¦ **Step 2, the derivative.** After simplification the cosine terms cancel:
= \dot v=V\frac{\omega_0}{\sqrt{1-\zeta^2}}e^{-\zeta\omega_0t}\sin\omega_dt
. **Langkah 3, puncaknya.** Turunan itu nol pertama kali (setelah $t=0$) di $\omega_dt=\pi$. Di sana $\cos\pi=-1$ dan $\sin\pi=0$, jadi $v=V(1+e^{-\zeta\omega_0\pi/\omega_d})$. $\blacksquare$ ¦ **Step 3, the peak.** The derivative first vanishes (after $t=0$) at $\omega_dt=\pi$. There $\cos\pi=-1$ and $\sin\pi=0$, so $v=V(1+e^{-\zeta\omega_0\pi/\omega_d})$. $\blacksquare$
}
{= Rangkaian di atas punya $R=40$ Ω, $L=10$ mH, $C=1$ µF, dan sumber 10 V. Berapa tegangan puncak kapasitor dan kapan terjadinya? Berapa $R$ supaya tepat tidak ada lonjakan? ¦ The circuit above has $R=40$ Ω, $L=10$ mH, $C=1$ µF and a 10 V source. What is the peak capacitor voltage and when does it occur? Which $R$ just avoids overshoot?
. $\omega_0=\frac1{\sqrt{10^{-2}\cdot10^{-6}}}=10^4$ rad/s dan $\zeta=\frac{40}2\sqrt{\frac{10^{-6}}{10^{-2}}}=0.2$. ¦ $\omega_0=\frac1{\sqrt{10^{-2}\cdot10^{-6}}}=10^4$ rad/s and $\zeta=\frac{40}2\sqrt{\frac{10^{-6}}{10^{-2}}}=0.2$.
. $M_p=e^{-0.2\pi/0.9798}=0.527$. Puncaknya 15,27 V, jauh di atas sumbernya. Waktunya $\frac\pi{9798}=0.32$ ms. ¦ $M_p=e^{-0.2\pi/0.9798}=0.527$. The peak is 15.27 V, far above the source. It occurs at $\frac\pi{9798}=0.32$ ms.
. Tanpa lonjakan berarti $\zeta=1$: $R=2\sqrt{\frac LC}=200$ Ω. ¦ No overshoot means $\zeta=1$: $R=2\sqrt{\frac LC}=200$ Ω.
}
# Tiga kurva berdampingan ¦ Three curves side by side
! "Teredam kritis paling cepat" hanya benar di antara jawaban yang tidak pernah melewati nilai akhirnya. Kalau selisih 5% masih boleh, $\zeta\approx0.69$ menetap di dalam batas itu lebih cepat daripada $\zeta=1$. Karena itu banyak sistem dirancang dengan $\zeta$ sekitar 0,7. ¦ "Critically damped is fastest" is true only among solutions that never pass their final value. If an error of 5% is allowed, $\zeta\approx0.69$ settles within it sooner than $\zeta=1$. That is why many systems are designed with $\zeta$ around 0.7.
# Faktor kualitas ¦ The quality factor
: Faktor kualitas ¦ Quality factor :: $Q=\frac1{2\zeta}$. Untuk $RLC$ seri $Q=\frac1R\sqrt{\frac LC}$. Makin besar $Q$, makin lama rangkaiannya berayun. ¦ $Q=\frac1{2\zeta}$. For a series $RLC$ circuit $Q=\frac1R\sqrt{\frac LC}$. The larger $Q$, the longer the circuit keeps oscillating.
{! Untuk redaman kecil, energi yang tersimpan meluruh sebagai $e^{-\omega_0t/Q}$. Jadi energinya tinggal $\frac1e$ setelah $\frac Q{2\pi}$ ayunan. ¦ For small damping the stored energy decays as $e^{-\omega_0t/Q}$. So it has dropped to $\frac1e$ after $\frac Q{2\pi}$ oscillations.
. Amplitudo ayunannya mengecil sebagai $e^{-\zeta\omega_0t}$. Energi sebanding dengan kuadrat amplitudo, jadi ia mengecil sebagai $e^{-2\zeta\omega_0t}=e^{-\omega_0t/Q}$. ¦ The amplitude of the oscillation shrinks as $e^{-\zeta\omega_0t}$. Energy goes with the square of the amplitude, so it shrinks as $e^{-2\zeta\omega_0t}=e^{-\omega_0t/Q}$.
. Pangkatnya menjadi $-1$ di $t=\frac Q{\omega_0}$. Satu ayunan berlangsung $\frac{2\pi}{\omega_0}$, jadi banyaknya ayunan $\frac Q{2\pi}$. $\blacksquare$ ¦ The exponent reaches $-1$ at $t=\frac Q{\omega_0}$. One oscillation takes $\frac{2\pi}{\omega_0}$, so the number of oscillations is $\frac Q{2\pi}$. $\blacksquare$
. **Batas berlakunya:** $\zeta\ll1$, supaya energinya hampir tetap selama satu ayunan. ¦ **Where it stops:** $\zeta\ll1$, so that the energy is nearly constant during one oscillation.
}
. Kristal kuarsa dalam jam tangan punya $Q$ sekitar $10^5$. Sekali digetarkan, ia berayun lebih dari sepuluh ribu kali sebelum energinya tinggal $\frac1e$. Itulah sebabnya jam kuarsa begitu teliti. ¦ The quartz crystal in a watch has a $Q$ of around $10^5$. Set vibrating once, it swings more than ten thousand times before its energy drops to $\frac1e$. That is why quartz watches are so accurate.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | $RLC$ seri ¦ Series $RLC$ | $RLC$ paralel ¦ Parallel $RLC$
| $\omega_0$ | $\frac1{\sqrt{LC}}$ | $\frac1{\sqrt{LC}}$
| $\zeta$ | $\frac R2\sqrt{\frac CL}$ | $\frac1{2R}\sqrt{\frac LC}$
| $R$ kritis ¦ Critical $R$ | $2\sqrt{\frac LC}$ | $\frac12\sqrt{\frac LC}$
. Kolom terakhir diperoleh dengan menukar peran tegangan dan arus. Pada rangkaian paralel, $R$ yang **besar** berarti redaman yang kecil. ¦ The last column follows by exchanging the roles of voltage and current. In the parallel circuit a **large** $R$ means little damping.
# Tantangan ¦ Challenges
{ Kumparan relai 100 mH dilewati arus 100 mA. Saklarnya dibuka mendadak. Kapasitansi parasit kumparannya 100 pF, dan hambatannya boleh diabaikan. Berapa tegangan puncak yang muncul? ¦ A 100 mH relay coil carries 100 mA. Its switch is suddenly opened. The parasitic capacitance of the coil is 100 pF and its resistance may be neglected. What peak voltage appears?
. Arus induktor tidak bisa berhenti seketika, jadi ia mengisi kapasitansi parasitnya. Tegangan paling tinggi tercapai ketika seluruh energi magnet sudah berpindah: ¦ The inductor current cannot stop at once, so it charges the parasitic capacitance. The voltage is highest when all the magnetic energy has moved:
= \tfrac12LI^2=\tfrac12CV^2\quad\Rightarrow\quad V=I\sqrt{\frac LC}=0.1\sqrt{\frac{0.1}{10^{-10}}}\approx3160\ \text{V}
. Dalam kenyataan, saklarnya memercikkan api atau transistornya rusak jauh sebelum tegangan itu tercapai. Karena itu dioda dipasang paralel dengan kumparan. ¦ In reality the switch sparks or the transistor is destroyed long before that voltage is reached. That is why a diode is placed across the coil.
}
{ Pada osiloskop terlihat lonjakan 25% dengan puncak pertama di 50 µs. Rangkaiannya $RLC$ seri dengan $C=100$ nF. Cari $R$ dan $L$. ¦ An oscilloscope shows an overshoot of 25% with the first peak at 50 µs. The circuit is a series $RLC$ with $C=100$ nF. Find $R$ and $L$.
. Balikkan rumus lonjakan: $\ln M_p=-\frac{\pi\zeta}{\sqrt{1-\zeta^2}}$, sehingga ¦ Invert the overshoot formula: $\ln M_p=-\frac{\pi\zeta}{\sqrt{1-\zeta^2}}$, so
= \zeta=\frac{-\ln M_p}{\sqrt{\pi^2+\ln^2M_p}}=\frac{1.386}{3.434}=0.4037
. Dari $t_p=\frac\pi{\omega_d}$: $\omega_d=62\,832$ rad/s dan $\omega_0=\frac{62\,832}{\sqrt{1-\zeta^2}}=6.868\times10^4$ rad/s. ¦ From $t_p=\frac\pi{\omega_d}$: $\omega_d=62\,832$ rad/s and $\omega_0=\frac{62\,832}{\sqrt{1-\zeta^2}}=6.868\times10^4$ rad/s.
. $L=\frac1{\omega_0^2C}=2.12$ mH, dan $R=2\zeta\omega_0L=118$ Ω. ¦ $L=\frac1{\omega_0^2C}=2.12$ mH, and $R=2\zeta\omega_0L=118$ Ω.
}
{ Rangkaian $LC$ tanpa resistor dihubungkan ke sumber tetap $V$ pada $t=0$. Tunjukkan dengan energi bahwa kapasitor mencapai $2V$. Bagaimana sifat ini dipakai untuk menggandakan tegangan? ¦ An $LC$ circuit without a resistor is connected to a constant source $V$ at $t=0$. Show by energy that the capacitor reaches $2V$. How can this be used to double a voltage?
. Di puncaknya arus nol, jadi semua energi ada di kapasitor. Sumber sudah memindahkan muatan $Cv$, jadi memberi energi $CvV$. Samakan: $\frac12Cv^2=CvV$, sehingga $v=2V$. Cocok dengan rumus lonjakan untuk $\zeta=0$: $M_p=1$. ¦ At the peak the current is zero, so all the energy is in the capacitor. The source has moved a charge $Cv$, so it has delivered $CvV$. Equate: $\frac12Cv^2=CvV$, so $v=2V$. This agrees with the overshoot formula for $\zeta=0$: $M_p=1$.
. Pasang dioda yang menahan arus balik. Setelah setengah ayunan arus ingin berbalik, tetapi dioda mencegahnya, sehingga kapasitor tetap di $2V$. ¦ Add a diode that blocks the reverse current. After half an oscillation the current wants to turn around, but the diode prevents it, so the capacitor stays at $2V$.
}
? $L$ dan $C$ masing-masing dijadikan 4 kali semula, $R$ tetap. Apa yang berubah? ¦ $L$ and $C$ are both made 4 times as large, $R$ stays. What changes?
+ Hanya skala waktunya: 4 kali lebih lambat ¦ Only the time scale: 4 times slower
- Hanya bentuknya: lonjakannya mengecil ¦ Only the shape: less overshoot
- Keduanya ¦ Both
- Tidak ada ¦ Nothing
^ $\zeta$ bergantung pada $\frac CL$, yang tetap, sedangkan $\omega_0$ turun 4 kali. ¦ $\zeta$ depends on $\frac CL$, which is unchanged, while $\omega_0$ drops by a factor of 4.
? $RLC$ seri terlalu lama berayun. Apa yang menolong? ¦ A series $RLC$ circuit oscillates too long. What helps?
+ Memperbesar $R$ ¦ Increasing $R$
- Memperbesar $L$ ¦ Increasing $L$
- Memperkecil $C$ ¦ Decreasing $C$
- Memperbesar $V$ ¦ Increasing $V$
^ $\zeta=\frac R2\sqrt{\frac CL}$.
? Pada $RLC$ **paralel**, memperbesar $R$ membuat redamannya… ¦ In a **parallel** $RLC$ circuit, increasing $R$ makes the damping…
+ mengecil ¦ smaller
- membesar ¦ larger
- tetap ¦ unchanged
- negatif ¦ negative
^ Resistor paralel yang besar menyerap sedikit daya. ¦ A large parallel resistor absorbs little power.
? $Q=100$. Setelah kira-kira berapa ayunan energinya tinggal $\frac1e$? ¦ $Q=100$. After about how many oscillations has the energy dropped to $\frac1e$?
+ 16
- 100
- 628
- 3
^ $\frac{100}{2\pi}$.
? Akar persamaan karakteristiknya $-3\pm4j$. Rangkaiannya… ¦ The roots of the characteristic equation are $-3\pm4j$. The circuit is…
+ teredam kurang, berayun dengan $\omega_d=4$ rad/s ¦ underdamped, oscillating at $\omega_d=4$ rad/s
- teredam kurang, berayun dengan $\omega_d=5$ rad/s ¦ underdamped, oscillating at $\omega_d=5$ rad/s
- teredam lebih ¦ overdamped
- tidak stabil ¦ unstable
^ Bagian imajinernya $\omega_d$, dan $\omega_0=\sqrt{3^2+4^2}=5$. ¦ The imaginary part is $\omega_d$, and $\omega_0=\sqrt{3^2+4^2}=5$.
? Berapa rasio redaman untuk akar $-3\pm4j$? ¦ What is the damping ratio for the roots $-3\pm4j$?
+ 0.6
- 0.8
- 0.75
- 3
^ $\zeta=\frac{3}{\omega_0}=\frac35$.
`),

lesson('kondisi-awal', 'deep', 'Kondisi awal dan energi yang hilang ¦ Initial conditions and missing energy', 'Kapan tegangan kapasitor bisa melompat, ke mana setengah energinya pergi, dan cara mencari nilai awal di rangkaian apa pun. ¦ When a capacitor voltage can jump, where half of its energy goes, and how to find initial values in any circuit.', String.raw`
. Di [bab transien](#/circuits/lessons/transien) kita memakai aturan bahwa tegangan kapasitor tidak bisa melompat. Aturan itu bergantung pada syarat bahwa arusnya berhingga. Dalam model ideal, syarat itu bisa dilanggar. Bab ini menunjukkan apa yang terjadi, dan memberi cara yang selalu bisa dipakai untuk mencari nilai awal. ¦ In [the chapter on transients](#/circuits/lessons/transien) we used the rule that a capacitor voltage cannot jump. The rule rests on the current being finite. In ideal models that condition can be broken. This chapter shows what happens then, and gives a method for initial values that always works.
# Kapan tegangan kapasitor bisa melompat ¦ When a capacitor voltage can jump
. Integralkan $i=C\frac{dv}{dt}$ dari sesaat sebelum ($0^-$) sampai sesaat setelah ($0^+$) saklar bekerja: ¦ Integrate $i=C\frac{dv}{dt}$ from just before ($0^-$) to just after ($0^+$) the switch acts:
= v(0^+)-v(0^-)=\frac1C\int_{0^-}^{0^+}i\,dt
. Selang waktunya nol, jadi integral itu nol untuk arus berhingga apa pun. Untuk mendapat lompatan, arusnya harus tak hingga tinggi selama waktu yang tak hingga singkat. ¦ The interval has zero length, so the integral is zero for any finite current. To get a jump the current must be infinitely high for an infinitely short time.
: Impuls ¦ Impulse :: Denyut yang tingginya tak hingga dan lamanya nol, tetapi luasnya berhingga. Untuk arus, luas itu adalah muatan $q$ yang dipindahkan. ¦ A pulse of infinite height and zero duration but finite area. For a current, that area is the charge $q$ that is moved.
. Impuls hanya muncul dalam model ideal, yaitu kalau dua kapasitor dengan tegangan berbeda (atau kapasitor dan sumber tegangan) dihubungkan langsung dengan kawat tanpa hambatan. ¦ Impulses appear only in ideal models, when two capacitors at different voltages (or a capacitor and a voltage source) are joined directly by a wire without resistance.
# Dua kapasitor yang dihubungkan ¦ Two capacitors joined together
. Sebuah kapasitor $C$ bertegangan $V$ dihubungkan ke kapasitor lain yang sama besar dan kosong. Berapa tegangan akhirnya? ¦ A capacitor $C$ at voltage $V$ is connected to another equal but empty one. What is the final voltage?
. Muatan tidak bisa hilang. Mula-mula muatannya $CV$. Akhirnya kedua kapasitor bertegangan sama, $V'$, jadi muatannya $2CV'$. Karena itu $V'=\frac V2$. Sekarang bandingkan energinya: ¦ Charge cannot vanish. At first it is $CV$. In the end both capacitors have the same voltage $V'$, so the charge is $2CV'$. Hence $V'=\frac V2$. Now compare the energies:
= E_{awal/before}=\tfrac12CV^2\qquad E_{akhir/after}=2\cdot\tfrac12C\left(\tfrac V2\right)^2=\tfrac14CV^2
. Setengah energinya hilang, padahal rangkaiannya tidak punya resistor. Ke mana perginya? ¦ Half of the energy is gone, although there is no resistor in the circuit. Where did it go?
{! Pasang resistor $R$ di antara kedua kapasitor. Energi yang menjadi panas selalu tepat $\frac14CV^2$, berapa pun $R$. ¦ Put a resistor $R$ between the two capacitors. The energy turned into heat is always exactly $\frac14CV^2$, whatever $R$ is.
. **Langkah 1.** Arus yang sama mengosongkan kapasitor pertama dan mengisi yang kedua, jadi keduanya seri dengan kapasitansi setara $C_s=\frac C2$. Selisih tegangannya meluruh dengan $\tau=RC_s$. ¦ **Step 1.** The same current empties the first capacitor and fills the second, so they are in series with equivalent capacitance $C_s=\frac C2$. The voltage difference decays with $\tau=RC_s$.
. **Langkah 2.** Arusnya $i=\frac VRe^{-t/\tau}$. Panas yang dihasilkan: ¦ **Step 2.** The current is $i=\frac VRe^{-t/\tau}$. The heat produced:
= \int_0^\infty i^2R\,dt=\frac{V^2}R\int_0^\infty e^{-2t/\tau}dt=\frac{V^2}R\cdot\frac\tau2=\tfrac12C_sV^2=\tfrac14CV^2
. $R$ sudah hilang dari hasilnya. $\blacksquare$ ¦ $R$ has dropped out of the result. $\blacksquare$
. **Batas berlakunya:** untuk $R$ yang sangat kecil, induktansi kawat tidak bisa diabaikan. Rangkaiannya berayun, dan sebagian energinya pergi sebagai gelombang elektromagnetik. Model "kawat ideal" hanya tidak punya tempat untuk mencatat energi itu. ¦ **Where it stops:** for very small $R$ the inductance of the wire can no longer be neglected. The circuit oscillates, and part of the energy leaves as electromagnetic waves. The "ideal wire" model simply has no place to record it.
}
{= $C_1=3$ µF bertegangan 12 V dihubungkan ke $C_2=1$ µF yang kosong. Cari tegangan akhir dan energi yang hilang. ¦ $C_1=3$ µF at 12 V is connected to an empty $C_2=1$ µF. Find the final voltage and the energy lost.
. Muatannya $3\cdot12=36$ µC, dibagi 4 µF: $V'=9$ V. ¦ The charge is $3\cdot12=36$ µC, shared by 4 µF: $V'=9$ V.
. Energinya mula-mula $\frac12\cdot3\cdot144=216$ µJ, akhirnya $\frac12\cdot4\cdot81=162$ µJ. Yang hilang 54 µJ. Rumus tadi dengan $C_s=\frac{3\cdot1}{3+1}=0.75$ µF memberi $\frac12\cdot0.75\cdot144=54$ µJ. Cocok. ¦ The energy is $\frac12\cdot3\cdot144=216$ µJ at first and $\frac12\cdot4\cdot81=162$ µJ in the end. The loss is 54 µJ. The formula above with $C_s=\frac{3\cdot1}{3+1}=0.75$ µF gives $\frac12\cdot0.75\cdot144=54$ µJ. They agree.
}
# Mengapa prosesor menjadi panas ¦ Why processors get hot
. Hal yang sama terjadi setiap kali kapasitor diisi dari sumber tetap: sumber memberi $CV^2$, kapasitor menyimpan $\frac12CV^2$, dan sisanya menjadi panas. Waktu dikosongkan, yang setengah lagi juga menjadi panas. Setiap gerbang logika di dalam prosesor mengisi dan mengosongkan kapasitansi kecil setiap kali nilainya berganti. ¦ The same happens whenever a capacitor is charged from a constant source: the source delivers $CV^2$, the capacitor stores $\frac12CV^2$, and the rest becomes heat. When it is emptied, the other half becomes heat too. Every logic gate in a processor charges and empties a small capacitance each time its value changes.
. Kalau seluruh kapasitansi chipnya $C$, frekuensi jamnya $f$, dan bagian $\alpha$ dari gerbangnya berganti nilai di setiap detak, dayanya: ¦ If the chip's total capacitance is $C$, its clock frequency $f$, and a fraction $\alpha$ of its gates switches in each cycle, the power is:
= P=\alpha CV^2f=0.1\cdot100\ \text{nF}\cdot(1\ \text V)^2\cdot3\ \text{GHz}=30\ \text W
. Karena $V$ dikuadratkan, menurunkan tegangan adalah cara paling ampuh untuk menghemat daya. Itu sebabnya tegangan prosesor turun dari 5 V menjadi di bawah 1 V. ¦ Because $V$ is squared, lowering the voltage is the most effective way to save power. That is why processor voltages went from 5 V to below 1 V.
# Cara umum mencari nilai awal ¦ A general method for initial values
. Tegangan kapasitor dan arus induktor adalah satu-satunya besaran yang "mengingat" masa lalu. Semua besaran lain boleh melompat. Karena itu urutannya selalu sama: ¦ Capacitor voltages and inductor currents are the only quantities that "remember" the past. All others may jump. So the order is always the same:
* **Sebelum saklar bekerja ($0^-$).** Cari semua $v_C$ dan $i_L$ di keadaan lama, dengan kapasitor sebagai rangkaian terbuka dan induktor sebagai kawat. ¦ **Before the switch acts ($0^-$).** Find all $v_C$ and $i_L$ in the old state, with capacitors open and inductors as wires.
* **Sesaat setelahnya ($0^+$).** Ganti setiap kapasitor dengan sumber tegangan sebesar $v_C(0^-)$ dan setiap induktor dengan sumber arus sebesar $i_L(0^-)$. Lalu hitung besaran lain dengan analisis biasa. ¦ **Just after ($0^+$).** Replace every capacitor by a voltage source of value $v_C(0^-)$ and every inductor by a current source of value $i_L(0^-)$. Then find the other quantities by ordinary analysis.
* **Laju awalnya.** Kalau diperlukan, $\frac{dv_C}{dt}=\frac{i_C}C$ dan $\frac{di_L}{dt}=\frac{v_L}L$, dengan $i_C$ dan $v_L$ dari langkah sebelumnya. ¦ **Initial rates.** If needed, $\frac{dv_C}{dt}=\frac{i_C}C$ and $\frac{di_L}{dt}=\frac{v_L}L$, with $i_C$ and $v_L$ from the previous step.
! Ada satu pengecualian: loop yang hanya berisi kapasitor dan sumber tegangan, atau simpul yang hanya menghubungkan induktor dan sumber arus. Di sana lompatan bisa terjadi, dan besarnya dicari dari kekekalan muatan (atau fluks), seperti pada dua kapasitor tadi. ¦ There is one exception: a loop of only capacitors and voltage sources, or a node joining only inductors and current sources. There a jump can occur, and its size follows from the conservation of charge (or flux), as with the two capacitors above.
# Contoh sehari-hari: probe osiloskop ¦ An everyday example: the oscilloscope probe
. Masukan osiloskop bersikap seperti resistor 1 MΩ yang paralel dengan kapasitor sekitar 20 pF. Probe 10× menambahkan resistor 9 MΩ di depannya, supaya tegangan yang masuk tinggal sepersepuluh dan rangkaian yang diukur tidak terbebani. Mengapa di dalam probe juga ada kapasitor kecil yang bisa diatur? ¦ The input of an oscilloscope behaves like a 1 MΩ resistor in parallel with a capacitor of about 20 pF. A 10× probe adds a 9 MΩ resistor in front, so that only a tenth of the voltage enters and the measured circuit is hardly loaded. Why does the probe also contain a small adjustable capacitor?
@ skema/probe $R_1$ dan $C_1$ ada di dalam probe, $R_2$ dan $C_2$ di masukan osiloskop. ¦ $R_1$ and $C_1$ are in the probe, $R_2$ and $C_2$ at the input of the oscilloscope.
{! Kalau sumbernya melompat dari 0 ke $V$, tegangan keluarannya langsung benar tanpa transien tepat ketika $R_1C_1=R_2C_2$. ¦ When the source jumps from 0 to $V$, the output is right at once, without a transient, exactly when $R_1C_1=R_2C_2$.
. **Langkah 1, nilai awal.** Sumber, $C_1$, dan $C_2$ membentuk loop tanpa resistor, jadi ada lompatan. Impuls muatan yang sama melewati kedua kapasitor: $C_1(V-v_2)=C_2v_2$, jadi $v_2(0^+)=V\frac{C_1}{C_1+C_2}$. ¦ **Step 1, the initial value.** The source, $C_1$ and $C_2$ form a loop without a resistor, so there is a jump. The same impulse of charge passes through both capacitors: $C_1(V-v_2)=C_2v_2$, so $v_2(0^+)=V\frac{C_1}{C_1+C_2}$.
. **Langkah 2, nilai akhir.** Kedua kapasitor terbuka: $v_2(\infty)=V\frac{R_2}{R_1+R_2}$. ¦ **Step 2, the final value.** Both capacitors are open: $v_2(\infty)=V\frac{R_2}{R_1+R_2}$.
. **Langkah 3.** Rangkaiannya orde satu, karena begitu $v_2$ diketahui tegangan $C_1$ juga diketahui. Jadi tidak ada transien kalau nilai awal sama dengan nilai akhir: $C_1(R_1+R_2)=R_2(C_1+C_2)$, yaitu $R_1C_1=R_2C_2$. $\blacksquare$ ¦ **Step 3.** The circuit is of first order, for once $v_2$ is known the voltage of $C_1$ is known too. So there is no transient if the initial value equals the final value: $C_1(R_1+R_2)=R_2(C_1+C_2)$, that is $R_1C_1=R_2C_2$. $\blacksquare$
}
. Untuk angka di gambar syaratnya $C_1=\frac{1\cdot20}9=2.2$ pF. Sekrup kecil di probe mengatur $C_1$ sampai gelombang kotak di layar terlihat benar-benar kotak. ¦ For the numbers in the drawing the condition is $C_1=\frac{1\cdot20}9=2.2$ pF. The small screw on the probe adjusts $C_1$ until a square wave on the screen looks truly square.
# Hasil penyetelan probe ¦ The effect of adjusting the probe
# Bentuk ruang keadaan ¦ The state-space form
. Untuk rangkaian yang lebih besar, semua besaran yang mengingat masa lalu dikumpulkan dalam satu vektor. ¦ For larger circuits, all the quantities that remember the past are gathered in one vector.
: Vektor keadaan ¦ State vector :: Vektor $\mathbf x$ yang berisi semua $v_C$ dan $i_L$ yang independen. Banyaknya isi vektor itu disebut **orde** rangkaian. ¦ The vector $\mathbf x$ of all independent $v_C$ and $i_L$. The number of its entries is called the **order** of the circuit.
. Setiap rangkaian linear bisa ditulis sebagai $\frac{d\mathbf x}{dt}=A\mathbf x+B\mathbf u$, dengan $\mathbf u$ vektor sumber independen. Matriks $A$ di sini berbeda dari matriks insidensi di bab graf. Untuk $RLC$ seri dengan $\mathbf x=(v_C,i_L)$: ¦ Every linear circuit can be written as $\frac{d\mathbf x}{dt}=A\mathbf x+B\mathbf u$, where $\mathbf u$ is the vector of independent sources. This matrix $A$ is not the incidence matrix of the chapter on graphs. For the series $RLC$ with $\mathbf x=(v_C,i_L)$:
= A=\begin{bmatrix}0&\frac1C\\-\frac1L&-\frac RL\end{bmatrix}\qquad\det(sI-A)=s^2+\frac RLs+\frac1{LC}
. Determinan itu persis persamaan karakteristik dari [bab orde dua](#/circuits/lessons/orde-dua). Jadi akar karakteristik adalah nilai eigen matriks $A$. ¦ That determinant is exactly the characteristic equation of [the chapter on second-order circuits](#/circuits/lessons/orde-dua). So the characteristic roots are the eigenvalues of the matrix $A$.
. Orde rangkaian adalah banyaknya kapasitor dan induktor, dikurangi satu untuk setiap loop yang hanya berisi kapasitor dan sumber tegangan, dan satu untuk setiap simpul yang hanya menghubungkan induktor dan sumber arus. Karena itu probe tadi hanya berorde satu, walaupun punya dua kapasitor. ¦ The order of a circuit is the number of capacitors and inductors, minus one for every loop of only capacitors and voltage sources, and minus one for every node joining only inductors and current sources. That is why the probe is of first order although it has two capacitors.
# Tantangan ¦ Challenges
{ Bisakah kapasitor diisi lewat resistor dengan kerugian **kurang** dari setengah? Coba dengan $N$ langkah tegangan yang sama besar, lalu dengan tegangan yang naik perlahan selama $T\gg RC$. ¦ Can a capacitor be charged through a resistor with **less** than half of the energy lost? Try $N$ equal voltage steps, and then a voltage that rises slowly over a time $T\gg RC$.
. Setiap langkah menaikkan tegangan $\frac VN$ dan membuang $\frac12C\left(\frac VN\right)^2$. Untuk $N$ langkah: $\frac1N\cdot\frac12CV^2$. ¦ Each step raises the voltage by $\frac VN$ and loses $\frac12C\left(\frac VN\right)^2$. For $N$ steps: $\frac1N\cdot\frac12CV^2$.
. Kalau tegangannya naik perlahan, arusnya hampir tetap, $\frac{CV}T$. Kerugiannya $\left(\frac{CV}T\right)^2RT=\frac{RC}TCV^2$, yang mendekati nol untuk $T$ yang besar. ¦ If the voltage rises slowly the current is nearly constant, $\frac{CV}T$. The loss is $\left(\frac{CV}T\right)^2RT=\frac{RC}TCV^2$, which approaches zero for large $T$.
. Kerugian berasal dari pengisian yang terburu-buru. Termodinamika mengatakan hal yang sama: proses tanpa kerugian harus berlangsung sangat lambat. ¦ The loss comes from charging in a hurry. Thermodynamics says the same: a process without loss must run very slowly.
}
{ Sumber 12 V sudah lama terhubung ke rangkaian seri: $R_1=4$ Ω, lalu induktor 1 H yang diikuti $R_2=2$ Ω ke ground. Pada $t=0$ sumbernya diganti kawat, dan sebuah resistor $R_3=6$ Ω dipasang dari titik di antara $R_1$ dan $L$ ke ground. Cari tegangan induktor sesaat setelahnya, dan $i_L(t)$. ¦ A 12 V source has long been connected to a series circuit: $R_1=4$ Ω, then a 1 H inductor followed by $R_2=2$ Ω to ground. At $t=0$ the source is replaced by a wire, and a resistor $R_3=6$ Ω is connected from the point between $R_1$ and $L$ to ground. Find the inductor voltage just afterwards, and $i_L(t)$.
. **$0^-$:** induktornya kawat, jadi $i_L=\frac{12}{4+2}=2$ A. ¦ **$0^-$:** the inductor is a wire, so $i_L=\frac{12}{4+2}=2$ A.
. **$0^+$:** ganti induktor dengan sumber arus 2 A. Arus itu datang ke titik di antara $R_1$ dan $L$ lewat $R_1\parallel R_3=2.4$ Ω, jadi tegangan titik itu $-4.8$ V. Ujung lain induktor bertegangan $2\cdot2=4$ V. Jadi $v_L=-4.8-4=-8.8$ V. ¦ **$0^+$:** replace the inductor by a 2 A current source. That current reaches the point between $R_1$ and $L$ through $R_1\parallel R_3=2.4$ Ω, so the point is at $-4.8$ V. The other end of the inductor is at $2\cdot2=4$ V. So $v_L=-4.8-4=-8.8$ V.
. Hambatan yang terlihat dari induktor $2.4+2=4.4$ Ω, jadi $\tau=\frac1{4.4}=0.227$ s dan $i_L=2e^{-4.4t}$ A. Periksa laju awalnya: $\frac{v_L}L=-8.8$ A/s, sama dengan $-4.4\cdot2$. ¦ The resistance seen from the inductor is $2.4+2=4.4$ Ω, so $\tau=\frac1{4.4}=0.227$ s and $i_L=2e^{-4.4t}$ A. Check the initial rate: $\frac{v_L}L=-8.8$ A/s, equal to $-4.4\cdot2$.
}
{ Dua induktor 1 H dan 2 H tersambung seri, dan titik di antara keduanya disambung dengan sebuah kabel ke ujung lain rangkaian. Mula-mula induktor pertama dilewati 3 A dan yang kedua tidak dilewati arus. Lalu kabel itu diputus, sehingga keduanya dipaksa punya arus yang sama. Berapa arusnya, dan berapa energi yang hilang? ¦ Two inductors of 1 H and 2 H are in series, and a wire joins the point between them to the other end of the circuit. At first the first inductor carries 3 A and the second none. Then the wire is cut, so that both are forced to carry the same current. What is that current, and how much energy is lost?
. Ini kebalikan dari dua kapasitor. Simpul di antara keduanya sekarang hanya menghubungkan induktor, jadi arusnya melompat. Yang kekal adalah fluks totalnya: $L_1i_1+L_2i_2=1\cdot3+0=3$ Wb. ¦ This is the dual of the two capacitors. The node between them now joins only inductors, so the currents jump. What is conserved is the total flux: $L_1i_1+L_2i_2=1\cdot3+0=3$ Wb.
. Jadi $i=\frac3{1+2}=1$ A. Energinya turun dari $\frac12\cdot1\cdot9=4.5$ J menjadi $\frac12\cdot3\cdot1=1.5$ J. Yang hilang 3 J muncul sebagai percikan api di kabel yang diputus. ¦ So $i=\frac3{1+2}=1$ A. The energy drops from $\frac12\cdot1\cdot9=4.5$ J to $\frac12\cdot3\cdot1=1.5$ J. The missing 3 J appears as a spark at the wire being cut.
}
? Kapasitor 10 µF diisi dari 0 sampai 20 V lewat 1 kΩ dari sumber tetap. Berapa panas di resistornya? ¦ A 10 µF capacitor is charged from 0 to 20 V through 1 kΩ from a constant source. How much heat appears in the resistor?
+ 2 mJ
- 4 mJ
- 1 mJ
- Bergantung pada nilai $R$ ¦ It depends on $R$
^ $\frac12CV^2=\frac12\cdot10^{-5}\cdot400$, dan $R$ tidak berpengaruh. ¦ $\frac12CV^2=\frac12\cdot10^{-5}\cdot400$, and $R$ does not matter.
? $C_1=2$ µF di 9 V dihubungkan ke $C_2=1$ µF yang kosong. Berapa tegangan akhirnya? ¦ $C_1=2$ µF at 9 V is connected to an empty $C_2=1$ µF. What is the final voltage?
+ 6 V
- 7.35 V
- 4.5 V
- 9 V
^ $\frac{18}3=6$. Jawaban 7,35 V muncul kalau energi yang dianggap kekal, dan itu keliru. ¦ $\frac{18}3=6$. The answer 7.35 V comes from wrongly conserving energy.
? Rangkaian berisi 3 kapasitor dan 1 induktor, dan dua kapasitornya terpasang paralel langsung. Berapa ordenya? ¦ A circuit has 3 capacitors and 1 inductor, and two of the capacitors are directly in parallel. What is its order?
+ 3
- 4
- 2
- 1
^ Dua kapasitor paralel punya satu tegangan yang sama. ¦ Two capacitors in parallel share one voltage.
? Pada $0^+$ kapasitor yang bertegangan 5 V diganti dengan… ¦ At $0^+$ a capacitor charged to 5 V is replaced by…
+ sumber tegangan 5 V ¦ a 5 V voltage source
- kawat ¦ a wire
- rangkaian terbuka ¦ an open circuit
- sumber arus 5 A ¦ a 5 A current source
^ Tegangannya tidak melompat, sedangkan arusnya boleh berapa saja. ¦ Its voltage does not jump, while its current may be anything.
? Tegangan prosesor diturunkan dari 1,0 V menjadi 0,8 V dengan frekuensi yang sama. Daya $CV^2f$ menjadi… ¦ A processor's voltage is lowered from 1.0 V to 0.8 V at the same frequency. The power $CV^2f$ becomes…
+ 64%
- 80%
- 51%
- 90%
^ $0.8^2=0.64$.
? Besaran mana yang boleh melompat di rangkaian biasa? ¦ Which quantity may jump in an ordinary circuit?
+ Arus kapasitor ¦ The current of a capacitor
- Tegangan kapasitor ¦ The voltage of a capacitor
- Arus induktor ¦ The current of an inductor
- Energi yang tersimpan ¦ The stored energy
^ Hanya $v_C$ dan $i_L$ yang terikat pada energi tersimpan. ¦ Only $v_C$ and $i_L$ are tied to stored energy.
`),

lesson('daya-kompleks', 'deep', 'Daya kompleks dan tiga fase ¦ Complex power and three phases', 'Arti daya nyata dan daya reaktif, cara menghemat arus di kabel, dan alasan listrik dikirim dalam tiga fase. ¦ The meaning of real and reactive power, how to save current in cables, and why electricity is delivered in three phases.', String.raw`
. Sebuah pabrik dan sebuah pemanas bisa memakai daya yang sama, tetapi menarik arus yang sangat berbeda dari jaringan. Perusahaan listrik peduli pada hal itu, karena kabelnya memanas menurut arus, bukan menurut daya. Bab ini menjelaskan dari mana selisihnya berasal. Bekalnya adalah fasor dan nilai efektif dari [bab AC](#/circuits/lessons/fasor). Di bab ini semua fasor memakai nilai **efektif**. ¦ A factory and a heater can use the same power yet draw very different currents from the grid. The electricity company cares, for its cables heat up according to current, not power. This chapter explains where the difference comes from. It builds on phasors and effective values from [the chapter on AC](#/circuits/lessons/fasor). All phasors in this chapter use **effective** values.
# Daya sesaat, dibagi dua bagian ¦ Instantaneous power in two parts
. Ambil sebuah beban dengan tegangan $v=\sqrt2V\cos\omega t$ dan arus $i=\sqrt2I\cos(\omega t-\theta)$. Sudut $\theta$ menunjukkan seberapa jauh arusnya tertinggal. Uraikan arusnya menjadi bagian yang sefase dengan tegangan dan bagian yang tertinggal 90°: $i=\sqrt2I(\cos\theta\cos\omega t+\sin\theta\sin\omega t)$. Kalikan dengan $v$: ¦ Take a load with voltage $v=\sqrt2V\cos\omega t$ and current $i=\sqrt2I\cos(\omega t-\theta)$. The angle $\theta$ says how far the current lags. Split the current into a part in phase with the voltage and a part that lags by 90°: $i=\sqrt2I(\cos\theta\cos\omega t+\sin\theta\sin\omega t)$. Multiply by $v$:
= p(t)=\underbrace{VI\cos\theta}_{P}\,(1+\cos2\omega t)+\underbrace{VI\sin\theta}_{Q}\,\sin2\omega t
: Daya nyata ¦ Real power :: $P=VI\cos\theta$ dalam watt. Ini rata-rata $p(t)$, yaitu energi per detik yang benar-benar dipakai beban. ¦ $P=VI\cos\theta$ in watts. This is the average of $p(t)$, the energy per second that the load really uses.
: Daya reaktif ¦ Reactive power :: $Q=VI\sin\theta$, dengan satuan **var** (volt-ampere reactive). Ini amplitudo daya yang bolak-balik antara sumber dan medan di dalam beban, dengan rata-rata nol. ¦ $Q=VI\sin\theta$, with the unit **var** (volt-ampere reactive). This is the amplitude of the power that swings back and forth between the source and the fields in the load, with zero average.
. Suku pertama tidak pernah negatif, jadi energinya selalu mengalir ke beban. Suku kedua berganti tanda dua kali setiap ayunan. Selama seperempat ayunan beban meminjam energi untuk medannya, dan pada seperempat berikutnya energi itu dikembalikan. ¦ The first term is never negative, so its energy always flows to the load. The second changes sign twice per oscillation. For a quarter of an oscillation the load borrows energy for its fields, and in the next quarter it gives that energy back.
. Untuk induktor $Q=\omega LI^2$. Energi rata-ratanya $\frac12LI^2$, jadi $Q$ sama dengan $2\omega$ kali energi rata-rata yang tersimpan. Untuk kapasitor hubungannya sama dengan tanda minus. Jadi daya reaktif mengukur energi yang tersimpan. ¦ For an inductor $Q=\omega LI^2$. Its average energy is $\frac12LI^2$, so $Q$ is $2\omega$ times the average stored energy. For a capacitor the relation is the same with a minus sign. So reactive power measures stored energy.
# Daya kompleks ¦ Complex power
: Daya kompleks ¦ Complex power :: $S=\mathbf V\mathbf I^*=P+jQ$. Tanda bintang berarti konjugat, yaitu bilangan kompleks dengan tanda bagian imajiner dibalik. Panjangnya $|S|=VI$ disebut **daya semu**, dengan satuan VA. ¦ $S=\mathbf V\mathbf I^*=P+jQ$. The star means the conjugate, the complex number with the sign of its imaginary part reversed. Its length $|S|=VI$ is called **apparent power**, with the unit VA.
. Mengapa harus dikonjugatkan? Kalau sudut tegangan $\alpha$ dan sudut arus $\alpha-\theta$, hasil kali biasa $\mathbf V\mathbf I$ punya sudut $2\alpha-\theta$, yang bergantung pada kapan jam kita dimulai. Dengan konjugat sudutnya $\alpha-(\alpha-\theta)=\theta$, dan yang tersisa hanya beda fase yang bermakna. ¦ Why conjugate? If the voltage has angle $\alpha$ and the current $\alpha-\theta$, the plain product $\mathbf V\mathbf I$ has angle $2\alpha-\theta$, which depends on when we start the clock. With the conjugate the angle is $\alpha-(\alpha-\theta)=\theta$, and only the meaningful phase difference remains.
: Faktor daya ¦ Power factor :: $\frac P{|S|}=\cos\theta$. Disebut **tertinggal** kalau arusnya tertinggal (beban induktif, $Q>0$), dan **mendahului** kalau arusnya mendahului (beban kapasitif, $Q<0$). ¦ $\frac P{|S|}=\cos\theta$. It is called **lagging** if the current lags (inductive load, $Q>0$) and **leading** if the current leads (capacitive load, $Q<0$).
{! Dalam setiap rangkaian, jumlah semua $P$ nol dan jumlah semua $Q$ juga nol, masing-masing sendiri. ¦ In every circuit the sum of all $P$ is zero and the sum of all $Q$ is zero too, each by itself.
. Tulis KCL sebagai $A\mathbf I=0$ dengan matriks insidensi $A$ dari [bab graf](#/circuits/lessons/graf-mna). $A$ hanya berisi bilangan real, jadi konjugatnya $A\mathbf I^*=0$ juga berlaku. ¦ Write KCL as $A\mathbf I=0$ with the incidence matrix $A$ of [the chapter on graphs](#/circuits/lessons/graf-mna). $A$ has only real entries, so the conjugate $A\mathbf I^*=0$ holds as well.
. $\mathbf V$ memenuhi KVL dan $\mathbf I^*$ memenuhi KCL, jadi teorema Tellegen memberi $\sum_k\mathbf V_k\mathbf I_k^*=0$. Bagian realnya $\sum P_k=0$ dan bagian imajinernya $\sum Q_k=0$. $\blacksquare$ ¦ $\mathbf V$ satisfies KVL and $\mathbf I^*$ satisfies KCL, so Tellegen's theorem gives $\sum_k\mathbf V_k\mathbf I_k^*=0$. Its real part is $\sum P_k=0$ and its imaginary part $\sum Q_k=0$. $\blacksquare$
. **Batas berlakunya:** satu frekuensi. Daya semu $|S|$ **tidak** bisa dijumlahkan seperti ini. ¦ **Where it stops:** one frequency. Apparent powers $|S|$ **cannot** be added like this.
}
# Memperbaiki faktor daya ¦ Improving the power factor
. Beban dengan faktor daya rendah menarik arus yang lebih besar daripada yang diperlukan untuk dayanya. Kelebihannya hanya mengangkut energi bolak-balik, tetapi tetap memanaskan kabel. Karena $Q$ kapasitor negatif, kapasitor di dekat beban bisa menyediakan energi bolak-balik itu, sehingga kabel tidak perlu membawanya. ¦ A load with a low power factor draws more current than its power requires. The excess only carries energy back and forth, yet it still heats the cable. Since a capacitor has negative $Q$, a capacitor near the load can supply that energy, so that the cable need not carry it.
{= Beban 5 kW pada 230 V, 50 Hz punya faktor daya 0,7 tertinggal. Berapa arusnya? Kapasitor sebesar apa yang menaikkan faktor dayanya menjadi 0,95? ¦ A 5 kW load at 230 V, 50 Hz has a power factor of 0.7 lagging. What is its current? What capacitor raises the power factor to 0.95?
. **Arus sekarang.** $I=\frac{5000}{230\cdot0.7}=31.1$ A. Dengan faktor daya 1 cukup 21,7 A. Panas di kabel sebanding dengan $I^2$, jadi sekarang $\left(\frac1{0.7}\right)^2=2.04$ kali lebih besar daripada yang diperlukan. ¦ **Present current.** $I=\frac{5000}{230\cdot0.7}=31.1$ A. With a power factor of 1, 21.7 A would do. The heat in the cable goes with $I^2$, so it is now $\left(\frac1{0.7}\right)^2=2.04$ times what is necessary.
. **Daya reaktif yang harus disediakan.** $P$ tetap, dan $Q=P\tan\theta$. Kapasitor harus menutup selisihnya: ¦ **Reactive power to be supplied.** $P$ stays the same, and $Q=P\tan\theta$. The capacitor must cover the difference:
= Q_C=5000\,(\tan45.57°-\tan18.19°)=5000\,(1.0202-0.3287)=3458\ \text{var}
. **Kapasitornya.** Pada kapasitor $|Q|=\omega CV^2$, jadi $C=\frac{3458}{314.16\cdot230^2}=208$ µF. ¦ **The capacitor.** For a capacitor $|Q|=\omega CV^2$, so $C=\frac{3458}{314.16\cdot230^2}=208$ µF.
}
! Rumus $\cos\theta$ hanya berlaku untuk arus berbentuk sinus. Penyearah di catu daya elektronik menarik arus berupa denyut, yang berisi banyak frekuensi. Hanya frekuensi dasarnya yang membawa daya. Kapasitor tidak bisa memperbaikinya. Arusnya harus disaring atau dibentuk secara elektronik. ¦ The $\cos\theta$ formula holds only for sine-shaped currents. The rectifiers in electronic power supplies draw current in pulses, which contain many frequencies. Only the fundamental carries power. A capacitor cannot fix this. The current must be filtered or shaped electronically.
# Pencocokan impedansi ¦ Impedance matching
. Untuk arus tetap, daya beban paling besar di $R_L=R_{th}$. Bagaimana kalau impedansinya kompleks? ¦ For constant currents the load power is greatest at $R_L=R_{th}$. What if the impedances are complex?
{! Untuk sumber dengan impedansi $Z_{th}=R_{th}+jX_{th}$, daya beban paling besar kalau $Z_L=Z_{th}^*$. ¦ For a source with impedance $Z_{th}=R_{th}+jX_{th}$, the load power is greatest when $Z_L=Z_{th}^*$.
. **Asumsi:** $Z_{th}$ tetap dengan $R_{th}>0$, dan kedua bagian $Z_L=R_L+jX_L$ boleh dipilih bebas. ¦ **Assumption:** $Z_{th}$ is fixed with $R_{th}>0$, and both parts of $Z_L=R_L+jX_L$ may be chosen freely.
. Dayanya $P=I^2R_L$ dengan $I=\frac{|V_{th}|}{|Z_{th}+Z_L|}$: ¦ The power is $P=I^2R_L$ with $I=\frac{|V_{th}|}{|Z_{th}+Z_L|}$:
= P=\frac{|V_{th}|^2R_L}{(R_{th}+R_L)^2+(X_{th}+X_L)^2}
. **Langkah 1.** $X_L$ hanya muncul di satu kuadrat. Penyebutnya paling kecil kalau $X_L=-X_{th}$. ¦ **Step 1.** $X_L$ appears in only one square. The denominator is smallest for $X_L=-X_{th}$.
. **Langkah 2.** Yang tersisa sama dengan kasus arus tetap, jadi $R_L=R_{th}$. $\blacksquare$ ¦ **Step 2.** What remains is the case of constant currents, so $R_L=R_{th}$. $\blacksquare$
. **Batas berlakunya:** kalau sudut $Z_L$ tetap dan hanya besarnya yang bisa diatur, syaratnya $|Z_L|=|Z_{th}|$. ¦ **Where it stops:** if the angle of $Z_L$ is fixed and only its size can be adjusted, the condition is $|Z_L|=|Z_{th}|$.
}
# Tiga fase ¦ Three phases
. Pada satu fase, $p(t)$ berdenyut dengan frekuensi $2\omega$ dan bahkan menyentuh nol. Motor besar akan bergetar karenanya. Jaringan listrik mengatasinya dengan tiga tegangan sekaligus. ¦ With a single phase, $p(t)$ pulses at $2\omega$ and even touches zero. A large motor would shake. The power grid solves this with three voltages at once.
: Sistem tiga fase ¦ Three-phase system :: Tiga tegangan sinus dengan amplitudo dan frekuensi yang sama dan beda fase 120°. Bebannya disebut **seimbang** kalau ketiga impedansinya sama. ¦ Three sine voltages with the same amplitude and frequency and phase differences of 120°. The load is called **balanced** if its three impedances are equal.
{! Pada beban seimbang, daya totalnya tetap setiap saat, $p(t)=3VI\cos\theta$, dan jumlah ketiga arusnya nol. ¦ In a balanced load the total power is constant at every moment, $p(t)=3VI\cos\theta$, and the three currents add up to zero.
. **Langkah 1.** Daya fase ke-$k$ ($k=0,1,2$) adalah $VI\left[\cos\theta+\cos\left(2\omega t-\theta-k\cdot240°\right)\right]$, dari identitas $\cos a\cos b$. ¦ **Step 1.** The power of phase $k$ ($k=0,1,2$) is $VI\left[\cos\theta+\cos\left(2\omega t-\theta-k\cdot240°\right)\right]$, by the identity for $\cos a\cos b$.
. **Langkah 2.** Suku kedua dari ketiga fase adalah tiga panah sama panjang dengan sudut yang berbeda 240°, yang sama artinya dengan 120° ke arah lain. Ketiganya membentuk segitiga sama sisi yang tertutup, jadi jumlahnya nol. Yang tersisa $3VI\cos\theta$. ¦ **Step 2.** The second terms of the three phases are three arrows of equal length at angles 240° apart, which is the same as 120° the other way. Together they close an equilateral triangle, so their sum is zero. What remains is $3VI\cos\theta$.
. **Langkah 3.** Arusnya juga tiga panah sama panjang yang berselisih 120°, jadi jumlahnya nol. $\blacksquare$ ¦ **Step 3.** The currents too are three equal arrows 120° apart, so they add up to zero. $\blacksquare$
}
. Karena jumlah arusnya nol, kabel kembali (netral) tidak diperlukan. Tiga kabel mengangkut daya yang dengan satu fase memerlukan enam kabel. Dua fase yang berselisih 180° juga berarus total nol, tetapi dayanya tetap berdenyut. Tiga adalah banyaknya fase terkecil yang memenuhi keduanya. ¦ Since the currents add up to zero, no return (neutral) wire is needed. Three wires carry the power that would take six with single phases. Two phases 180° apart also have zero total current, but their power still pulses. Three is the smallest number that achieves both.
{= Tegangan antara satu fase dan netral 230 V. Berapa tegangan antara dua fase? Berapa daya beban seimbang dengan 10 A per fase dan faktor daya 0,9? ¦ The voltage between one phase and neutral is 230 V. What is the voltage between two phases? What is the power of a balanced load with 10 A per phase and a power factor of 0.9?
. $|V\angle0°-V\angle{-120°}|=V\left|1+\frac12+j\frac{\sqrt3}2\right|=V\sqrt{\frac94+\frac34}=\sqrt3V=398$ V, biasa disebut 400 V. ¦ $|V\angle0°-V\angle{-120°}|=V\left|1+\frac12+j\frac{\sqrt3}2\right|=V\sqrt{\frac94+\frac34}=\sqrt3V=398$ V, usually called 400 V.
. $P=3\cdot230\cdot10\cdot0.9=6210$ W. ¦ $P=3\cdot230\cdot10\cdot0.9=6210$ W.
}
# Ringkasan ¦ Summary
| Nama ¦ Name | Rumus ¦ Formula | Satuan ¦ Unit
| daya nyata ¦ real power | $P=VI\cos\theta$ | W
| daya reaktif ¦ reactive power | $Q=VI\sin\theta$ | var
| daya semu ¦ apparent power | $|S|=VI=\sqrt{P^2+Q^2}$ | VA
| daya tiga fase ¦ three-phase power | $3VI\cos\theta$ | W
# Tantangan ¦ Challenges
{ **Jaringan L.** Beban 200 Ω harus menerima daya maksimum dari sumber 1 V (amplitudo) dengan hambatan 50 Ω pada $\omega=10^7$ rad/s. Yang boleh dipakai hanya satu induktor dan satu kapasitor. Cari nilainya. ¦ **The L-network.** A 200 Ω load must receive maximum power from a 1 V (amplitude) source with a resistance of 50 Ω at $\omega=10^7$ rad/s. Only one inductor and one capacitor may be used. Find their values.
. **Langkah 1.** Pasang $C$ paralel dengan beban $R_p=200$ Ω. Impedansinya $\frac{R_p}{1+j\omega CR_p}$. Tulis $q=\omega CR_p$, lalu kalikan dengan konjugat penyebutnya: ¦ **Step 1.** Put $C$ across the load $R_p=200$ Ω. The impedance is $\frac{R_p}{1+j\omega CR_p}$. Write $q=\omega CR_p$ and multiply by the conjugate of the denominator:
= Z=\frac{R_p}{1+q^2}-j\,\frac{qR_p}{1+q^2}
. **Langkah 2.** Bagian realnya harus 50 Ω: $1+q^2=4$, jadi $q=\sqrt3$ dan $C=\frac{\sqrt3}{10^7\cdot200}=866$ pF. ¦ **Step 2.** The real part must be 50 Ω: $1+q^2=4$, so $q=\sqrt3$ and $C=\frac{\sqrt3}{10^7\cdot200}=866$ pF.
. **Langkah 3.** Bagian imajinernya $-j86.6$ Ω dihapus oleh induktor seri: $L=\frac{86.6}{10^7}=8.66$ µH. ¦ **Step 3.** The imaginary part $-j86.6$ Ω is cancelled by a series inductor: $L=\frac{86.6}{10^7}=8.66$ µH.
@ skema/lmatch Beban menerima daya maksimum, $\frac{1^2}{8\cdot50}=2.5$ mW. ¦ The load receives the maximum power, $\frac{1^2}{8\cdot50}=2.5$ mW.
. Tanpa jaringan itu bebannya hanya menerima $1-\left(\frac{150}{250}\right)^2=64\%$. Pencocokan ini hanya tepat di satu frekuensi. ¦ Without the network the load would receive only $1-\left(\frac{150}{250}\right)^2=64\%$. The match is exact at one frequency only.
}
{ Daya beban tiga fase tanpa netral bisa diukur dengan **dua** wattmeter saja. Tunjukkan caranya. ¦ The power of a three-phase load without a neutral can be measured with only **two** wattmeters. Show how.
. Tanpa netral $i_1+i_2+i_3=0$, jadi $i_3=-i_1-i_2$. Dayanya, dengan tegangan terhadap titik mana pun: ¦ Without a neutral $i_1+i_2+i_3=0$, so $i_3=-i_1-i_2$. The power, with voltages relative to any point:
= p=v_1i_1+v_2i_2+v_3i_3=(v_1-v_3)i_1+(v_2-v_3)i_2
. Jadi pasang satu wattmeter dengan arus $i_1$ dan tegangan antara fase 1 dan 3, dan satu lagi dengan $i_2$ dan tegangan antara fase 2 dan 3. Jumlah bacaannya adalah daya totalnya, juga kalau bebannya tidak seimbang. $\blacksquare$ ¦ So connect one wattmeter with the current $i_1$ and the voltage between phases 1 and 3, and another with $i_2$ and the voltage between phases 2 and 3. The sum of the readings is the total power, even for an unbalanced load. $\blacksquare$
}
{ Beban A menyerap 3 kW dengan faktor daya 0,6 tertinggal. Beban B menyerap 4 kW dengan faktor daya 0,8 mendahului. Keduanya paralel pada 230 V. Berapa faktor daya gabungan dan arus totalnya? ¦ Load A absorbs 3 kW at a power factor of 0.6 lagging. Load B absorbs 4 kW at 0.8 leading. They are in parallel at 230 V. What are the combined power factor and the total current?
. $Q_A=3\cdot\frac{0.8}{0.6}=4$ kvar dan $Q_B=-4\cdot\frac{0.6}{0.8}=-3$ kvar. Jumlahnya $S=7+j1$ kVA. ¦ $Q_A=3\cdot\frac{0.8}{0.6}=4$ kvar and $Q_B=-4\cdot\frac{0.6}{0.8}=-3$ kvar. The sum is $S=7+j1$ kVA.
. $|S|=7.07$ kVA, jadi faktor dayanya 0,990 tertinggal dan arusnya 30,7 A. Arus masing-masing 21,7 A, jadi totalnya jauh lebih kecil daripada 43,5 A. ¦ $|S|=7.07$ kVA, so the power factor is 0.990 lagging and the current is 30.7 A. The individual currents are 21.7 A each, so the total is far less than 43.5 A.
}
? Sebuah beban menyerap $S=3+j4$ kVA. Berapa faktor dayanya? ¦ A load absorbs $S=3+j4$ kVA. What is its power factor?
+ 0.6 tertinggal ¦ 0.6 lagging
- 0.8 mendahului ¦ 0.8 leading
- 0.75 tertinggal ¦ 0.75 lagging
- 0.6 mendahului ¦ 0.6 leading
^ $\frac35$, dan $Q>0$ berarti induktif. ¦ $\frac35$, and $Q>0$ means inductive.
? Kapasitor dipasang paralel dengan beban induktif. Apa yang berubah? ¦ A capacitor is placed across an inductive load. What changes?
+ Arus di kabel dari sumber ¦ The current in the supply cable
- Daya nyata beban ¦ The real power of the load
- Arus di dalam beban ¦ The current inside the load
- Tegangan beban dua kali lipat ¦ The load voltage doubles
^ Beban tetap merasakan tegangan yang sama. Hanya arus dari jauh yang berkurang. ¦ The load still has the same voltage. Only the current from afar is reduced.
? $Z_{th}=30+j40$ Ω, dan bebannya harus resistor. Berapa $R_L$ yang terbaik? ¦ $Z_{th}=30+j40$ Ω, and the load must be a resistor. Which $R_L$ is best?
+ 50 Ω
- 30 Ω
- 70 Ω
- 40 Ω
^ Sudutnya tetap, jadi $R_L=|Z_{th}|$. ¦ Its angle is fixed, so $R_L=|Z_{th}|$.
? Berapa arus netral pada beban tiga fase yang seimbang? ¦ What is the neutral current of a balanced three-phase load?
+ 0
- Sama dengan arus fase ¦ Equal to the phase current
- $\sqrt3$ kali arus fase ¦ $\sqrt3$ times the phase current
- 3 kali arus fase ¦ 3 times the phase current
^ Tiga panah yang berselisih 120° berjumlah nol. ¦ Three arrows 120° apart add up to zero.
? Berapa daya nyata yang diserap kapasitor ideal? ¦ How much real power does an ideal capacitor absorb?
+ 0
- $\omega CV^2$
- $\frac12CV^2$
- $VI$
^ Hanya daya reaktifnya yang tidak nol. ¦ Only its reactive power is not zero.
? Dua beban punya $|S|$ masing-masing 5 kVA. Daya semu gabungannya… ¦ Two loads each have $|S|=5$ kVA. Their combined apparent power is…
+ paling besar 10 kVA ¦ at most 10 kVA
- selalu 10 kVA ¦ always 10 kVA
- selalu 5 kVA ¦ always 5 kVA
- paling kecil 10 kVA ¦ at least 10 kVA
^ $S$ dijumlahkan sebagai bilangan kompleks, jadi panjangnya bergantung pada sudutnya. ¦ $S$ adds as a complex number, so the length depends on the angles.
`),

lesson('kopling-magnet', 'deep', 'Kopling magnet dan transformator ¦ Magnetic coupling and transformers', 'Dua kumparan yang berbagi medan magnet: transformator, impedansi pantulan, dan pengisian daya nirkabel. ¦ Two coils that share a magnetic field: transformers, reflected impedance and wireless charging.', String.raw`
. Dekatkan dua kumparan tanpa menyentuhkannya. Kalau arus di kumparan pertama berubah, muncul tegangan di kumparan kedua. Energi bisa berpindah tanpa kawat penghubung. Transformator, pengisi daya nirkabel, dan kartu nirkontak bekerja dengan cara ini. ¦ Bring two coils close together without touching. When the current in the first changes, a voltage appears in the second. Energy can move without a connecting wire. Transformers, wireless chargers and contactless cards work this way.
# Induktansi bersama ¦ Mutual inductance
. Arus di kumparan 1 menghasilkan medan magnet, dan sebagian medan itu menembus kumparan 2. Menurut hukum Faraday, perubahannya menimbulkan tegangan di sana. Tegangan itu ditambahkan pada tegangan yang ditimbulkan kumparan 2 pada dirinya sendiri. ¦ The current in coil 1 creates a magnetic field, and part of that field passes through coil 2. By Faraday's law its change creates a voltage there. This is added to the voltage that coil 2 creates in itself.
: Induktansi bersama ¦ Mutual inductance :: Tetapan $M$ dalam henry yang menghubungkan tegangan di satu kumparan dengan laju perubahan arus di kumparan lain. ¦ The constant $M$, in henries, that relates the voltage in one coil to the rate of change of the current in the other.
= v_1=L_1\frac{di_1}{dt}+M\frac{di_2}{dt}\qquad v_2=M\frac{di_1}{dt}+L_2\frac{di_2}{dt}
. Tanda $M$ bergantung pada arah lilitan, yang tidak terlihat dalam gambar rangkaian. Karena itu satu ujung setiap kumparan diberi titik. ¦ The sign of $M$ depends on the direction of the windings, which cannot be seen in a circuit drawing. So one end of each coil is marked with a dot.
: Aturan titik ¦ Dot rule :: Kalau kedua arus masuk lewat ujung bertitik (atau keduanya keluar dari sana), suku $M$ bertanda positif. Kalau satu masuk dan satu keluar, negatif. ¦ If both currents enter at the dotted ends (or both leave there), the $M$ terms are positive. If one enters and the other leaves, they are negative.
{! Kedua kumparan punya $M$ yang sama, dan $M\le\sqrt{L_1L_2}$. ¦ Both coils have the same $M$, and $M\le\sqrt{L_1L_2}$.
. **Asumsi:** kumparannya linear dan tidak bisa menghasilkan energi sendiri. ¦ **Assumption:** the coils are linear and cannot produce energy themselves.
. **Langkah 1, kesamaannya.** Andaikan kedua tetapannya berbeda, $M_{12}$ di persamaan pertama dan $M_{21}$ di persamaan kedua. Naikkan $i_1$ sampai $I_1$, lalu $i_2$ sampai $I_2$. Energi yang masuk $\frac12L_1I_1^2+\frac12L_2I_2^2+M_{12}I_1I_2$. Suku terakhir muncul karena kumparan 1 sudah dialiri $I_1$ waktu $i_2$ dinaikkan. ¦ **Step 1, equality.** Suppose the constants differed, $M_{12}$ in the first equation and $M_{21}$ in the second. Raise $i_1$ to $I_1$, and then $i_2$ to $I_2$. The energy put in is $\frac12L_1I_1^2+\frac12L_2I_2^2+M_{12}I_1I_2$. The last term arises because coil 1 already carries $I_1$ while $i_2$ is raised.
. Dengan urutan yang dibalik, suku terakhirnya $M_{21}I_1I_2$. Energi tersimpan hanya bergantung pada keadaan akhir, jadi $M_{12}=M_{21}$. ¦ In the opposite order the last term is $M_{21}I_1I_2$. The stored energy depends only on the final state, so $M_{12}=M_{21}$.
. **Langkah 2, batasnya.** Energi $\frac12L_1I_1^2+\frac12L_2I_2^2+MI_1I_2$ tidak boleh negatif untuk arus apa pun. Ambil $I_1=\sqrt{L_2}$ dan $I_2=-\sqrt{L_1}$: energinya $L_1L_2-M\sqrt{L_1L_2}\ge0$. $\blacksquare$ ¦ **Step 2, the bound.** The energy $\frac12L_1I_1^2+\frac12L_2I_2^2+MI_1I_2$ must not be negative for any currents. Take $I_1=\sqrt{L_2}$ and $I_2=-\sqrt{L_1}$: the energy is $L_1L_2-M\sqrt{L_1L_2}\ge0$. $\blacksquare$
}
: Koefisien kopling ¦ Coupling coefficient :: $k=\frac M{\sqrt{L_1L_2}}$, antara 0 dan 1. Angka ini menunjukkan seberapa besar bagian medan yang dimiliki bersama. ¦ $k=\frac M{\sqrt{L_1L_2}}$, between 0 and 1. It tells how much of the field is shared.
. Pengisi daya nirkabel mencapai kira-kira 0,3 sampai 0,7. Transformator dengan inti besi mencapai lebih dari 0,99. ¦ A wireless charger reaches roughly 0.3 to 0.7. A transformer with an iron core exceeds 0.99.
# Impedansi pantulan ¦ Reflected impedance
. Kumparan yang terhubung ke sumber disebut **primer**, dan yang terhubung ke beban disebut **sekunder**. Apa yang dirasakan sumber kalau ada beban di sekunder? ¦ The coil connected to the source is called the **primary**, the one connected to the load the **secondary**. What does the source feel when there is a load on the secondary?
@ skema/coupled $k=0.5$, jadi $M=0.5\sqrt{10\cdot40}=10$ mH. Frekuensinya $\omega=1000$ rad/s. ¦ $k=0.5$, so $M=0.5\sqrt{10\cdot40}=10$ mH. The frequency is $\omega=1000$ rad/s.
{! Impedansi masuknya $Z_{in}=j\omega L_1+\dfrac{(\omega M)^2}{R_L+j\omega L_2}$. ¦ The input impedance is $Z_{in}=j\omega L_1+\dfrac{(\omega M)^2}{R_L+j\omega L_2}$.
. **Langkah 1.** KVL di sekunder: $j\omega M\mathbf I_1+(j\omega L_2+R_L)\mathbf I_2=0$, jadi $\mathbf I_2=-\frac{j\omega M}{R_L+j\omega L_2}\mathbf I_1$. ¦ **Step 1.** KVL on the secondary: $j\omega M\mathbf I_1+(j\omega L_2+R_L)\mathbf I_2=0$, so $\mathbf I_2=-\frac{j\omega M}{R_L+j\omega L_2}\mathbf I_1$.
. **Langkah 2.** Masukkan ke primer, $\mathbf V_1=j\omega L_1\mathbf I_1+j\omega M\mathbf I_2$. Karena $-j\cdot j=1$, suku keduanya menjadi $\frac{(\omega M)^2}{R_L+j\omega L_2}\mathbf I_1$. Bagi dengan $\mathbf I_1$. $\blacksquare$ ¦ **Step 2.** Put it into the primary, $\mathbf V_1=j\omega L_1\mathbf I_1+j\omega M\mathbf I_2$. Since $-j\cdot j=1$, the second term becomes $\frac{(\omega M)^2}{R_L+j\omega L_2}\mathbf I_1$. Divide by $\mathbf I_1$. $\blacksquare$
}
: Impedansi pantulan ¦ Reflected impedance :: Suku $\frac{(\omega M)^2}{Z_2}$, yaitu pengaruh sekunder yang terasa di primer. $Z_2$ adalah impedansi total di sekunder. ¦ The term $\frac{(\omega M)^2}{Z_2}$, the effect of the secondary as felt in the primary. $Z_2$ is the total impedance of the secondary.
. Karena $Z_2$ ada di penyebut, sekunder muncul **terbalik**: sekunder yang kapasitif terasa induktif di primer, dan sebaliknya. Kalau sekundernya terbuka, $Z_2$ tak hingga dan tidak ada pantulan. ¦ As $Z_2$ is in the denominator, the secondary appears **inverted**: a capacitive secondary feels inductive at the primary, and vice versa. If the secondary is open, $Z_2$ is infinite and nothing is reflected.
{= Hitung $Z_{in}$ untuk gambar di atas, dan daya beban kalau arus primernya 1 A efektif. ¦ Compute $Z_{in}$ for the drawing above, and the load power if the primary current is 1 A effective.
. $\omega M=10$ Ω dan $Z_2=30+j40$ Ω. Impedansi pantulannya $\frac{100}{30+j40}=\frac{100(30-j40)}{2500}=1.2-j1.6$ Ω. ¦ $\omega M=10$ Ω and $Z_2=30+j40$ Ω. The reflected impedance is $\frac{100}{30+j40}=\frac{100(30-j40)}{2500}=1.2-j1.6$ Ω.
. $Z_{in}=j10+1.2-j1.6=1.2+j8.4$ Ω. Daya yang masuk $1^2\cdot1.2=1.2$ W, dan semuanya sampai ke beban, karena kumparannya tidak punya hambatan. ¦ $Z_{in}=j10+1.2-j1.6=1.2+j8.4$ Ω. The power entering is $1^2\cdot1.2=1.2$ W, and all of it reaches the load, for the coils have no resistance.
. Periksa: $|\mathbf I_2|=\frac{10}{50}=0.2$ A, jadi $0.2^2\cdot30=1.2$ W. ¦ Check: $|\mathbf I_2|=\frac{10}{50}=0.2$ A, so $0.2^2\cdot30=1.2$ W.
}
# Transformator ideal ¦ The ideal transformer
: Transformator ideal ¦ Ideal transformer :: Dua kumparan dengan $k=1$ dan induktansi yang sangat besar. Dengan perbandingan lilitan $n=\frac{N_2}{N_1}$ berlaku $v_2=nv_1$ dan $|i_2|=\frac{|i_1|}n$. ¦ Two coils with $k=1$ and very large inductances. With the turns ratio $n=\frac{N_2}{N_1}$ one has $v_2=nv_1$ and $|i_2|=\frac{|i_1|}n$.
{! Untuk $k=1$, beban $R_L$ di sekunder terasa di primer sebagai $j\omega L_1\parallel\dfrac{R_L}{n^2}$. ¦ For $k=1$, a load $R_L$ on the secondary is felt at the primary as $j\omega L_1\parallel\dfrac{R_L}{n^2}$.
. Untuk $k=1$, $M^2=L_1L_2$. Satukan penyebut rumus $Z_{in}$, dan suku $\omega^2L_1L_2$ saling menghapus: ¦ For $k=1$, $M^2=L_1L_2$. Put the formula for $Z_{in}$ over one denominator, and the terms $\omega^2L_1L_2$ cancel:
= Z_{in}=\frac{j\omega L_1R_L-\omega^2L_1L_2+\omega^2L_1L_2}{R_L+j\omega L_2}=\frac{j\omega L_1R_L}{R_L+j\omega L_2}
. Induktansi sebanding dengan kuadrat banyaknya lilitan, jadi $\frac{L_2}{L_1}=n^2$. Bagi pembilang dan penyebut dengan $n^2$, dan hasilnya adalah hasil kali dibagi jumlah dari $j\omega L_1$ dan $\frac{R_L}{n^2}$. $\blacksquare$ ¦ Inductance goes with the square of the number of turns, so $\frac{L_2}{L_1}=n^2$. Divide numerator and denominator by $n^2$, and the result is the product over the sum of $j\omega L_1$ and $\frac{R_L}{n^2}$. $\blacksquare$
. **Batas berlakunya:** suku $j\omega L_1$ hanya boleh diabaikan kalau $\omega L_1\gg\frac{R_L}{n^2}$. Pada frekuensi rendah syarat itu gagal, dan untuk arus tetap transformator menjadi hubung singkat. ¦ **Where it stops:** the term $j\omega L_1$ may be ignored only if $\omega L_1\gg\frac{R_L}{n^2}$. At low frequency this fails, and for constant current a transformer is a short circuit.
}
. Syarat itu menjelaskan mengapa pengisi daya ponsel begitu kecil. Rangkaiannya bekerja pada 100 kHz, 2000 kali di atas 50 Hz, jadi induktansi yang diperlukan 2000 kali lebih kecil. ¦ This condition explains why phone chargers are so small. They run at 100 kHz, 2000 times above 50 Hz, so they need 2000 times less inductance.
# Dua resonator yang terkopel ¦ Two coupled resonators
. Tanpa inti besi $k$ sering kecil, dan hanya sedikit energi yang berpindah. Resonansi bisa menolong. Pasang kapasitor pada kedua kumparan supaya keduanya berayun pada frekuensi yang sama. ¦ Without an iron core $k$ is often small, and little energy is transferred. Resonance can help. Add a capacitor to both coils so that they oscillate at the same frequency.
@ skema/tuned Dua rangkaian $LC$ yang sama, hanya terhubung lewat medan magnet, dengan $k=0.2$. ¦ Two equal $LC$ circuits, joined only by the magnetic field, with $k=0.2$.
{! Dua resonator yang sama dengan kopling $k$ punya dua frekuensi alami, $\omega_\pm=\dfrac{\omega_0}{\sqrt{1\pm k}}$. ¦ Two equal resonators with coupling $k$ have two natural frequencies, $\omega_\pm=\dfrac{\omega_0}{\sqrt{1\pm k}}$.
. **Asumsi:** tanpa resistor. Sebut muatan kedua kapasitor $q_1$ dan $q_2$, dengan arus $\dot q_1$ dan $\dot q_2$. ¦ **Assumption:** no resistors. Call the charges on the capacitors $q_1$ and $q_2$, with currents $\dot q_1$ and $\dot q_2$.
. **Langkah 1.** KVL di kedua loop: ¦ **Step 1.** KVL in both loops:
= L\ddot q_1+M\ddot q_2+\frac{q_1}C=0\qquad L\ddot q_2+M\ddot q_1+\frac{q_2}C=0
. **Langkah 2.** Jumlahkan keduanya, lalu kurangkan. Dengan $q_\pm=q_1\pm q_2$ kedua persamaan menjadi terpisah: $(L\pm M)\ddot q_\pm+\frac{q_\pm}C=0$. ¦ **Step 2.** Add them, then subtract them. With $q_\pm=q_1\pm q_2$ the two equations separate: $(L\pm M)\ddot q_\pm+\frac{q_\pm}C=0$.
. **Langkah 3.** Masing-masing adalah persamaan ayunan dengan $\omega_\pm^2=\frac1{(L\pm M)C}$. Karena $M=kL$ dan $\omega_0^2=\frac1{LC}$, hasilnya seperti yang disebutkan. $\blacksquare$ ¦ **Step 3.** Each is the equation of an oscillation with $\omega_\pm^2=\frac1{(L\pm M)C}$. With $M=kL$ and $\omega_0^2=\frac1{LC}$ this is the stated result. $\blacksquare$
. Pada $\omega_+$ kedua rangkaian berayun searah, dan pada $\omega_-$ berlawanan arah. Dua bandul yang dihubungkan pegas berperilaku persis sama. ¦ At $\omega_+$ both circuits swing the same way, at $\omega_-$ opposite ways. Two pendulums joined by a spring behave in exactly the same way.
}
# Puncak yang terbelah ¦ The peak that splits
. Kurva berikut menunjukkan tegangan beban terhadap frekuensi. Sumbu tegaknya dalam **desibel**: $20\log_{10}\frac{|v|}{1\ \text V}$, jadi $-6$ dB berarti setengah. Untuk rangkaian ini $\omega_0=31.6$ krad/s, dan puncaknya berada di 28,9 dan 35,4 krad/s, sesuai rumus. ¦ The next curve shows the load voltage against frequency. The vertical axis is in **decibels**: $20\log_{10}\frac{|v|}{1\ \text V}$, so $-6$ dB means one half. For this circuit $\omega_0=31.6$ krad/s, and the peaks lie at 28.9 and 35.4 krad/s, as the formula says.
# Ringkasan ¦ Summary
| Besaran ¦ Quantity | Rumus ¦ Formula
| induktansi bersama ¦ mutual inductance | $M=k\sqrt{L_1L_2}$
| impedansi pantulan ¦ reflected impedance | $\frac{(\omega M)^2}{Z_2}$
| transformator ideal ¦ ideal transformer | $v_2=nv_1$, $Z_{in}=\frac{Z_L}{n^2}$
| dua resonator ¦ two resonators | $\omega_\pm=\frac{\omega_0}{\sqrt{1\pm k}}$
# Tantangan ¦ Challenges
{ Pada rangkaian dua resonator tadi, berapa $k$ terkecil yang masih memberi beban daya maksimum? Hitung untuk $R=1$ Ω, $L=1$ mH, $C=1$ µF. ¦ In the two-resonator circuit above, what is the smallest $k$ that still gives the load the maximum power? Compute it for $R=1$ Ω, $L=1$ mH, $C=1$ µF.
. Di $\omega_0$ reaktansi kedua loop nol, jadi $Z_2=R$ dan impedansi pantulannya $\frac{(\omega_0M)^2}R$. Daya maksimum tercapai kalau nilai itu sama dengan hambatan sumber $R$: ¦ At $\omega_0$ the reactances of both loops vanish, so $Z_2=R$ and the reflected impedance is $\frac{(\omega_0M)^2}R$. Maximum power is reached when this equals the source resistance $R$:
= \omega_0M=R\quad\Rightarrow\quad k_c=\frac R{\omega_0L}=\frac1Q
. Di sini $Q=\frac1R\sqrt{\frac LC}=31.6$, jadi $k_c=0.032$. Kopling sekecil itu sudah cukup. Kalau $k$ lebih besar, puncaknya terbelah dua. Jadi kopling yang lemah bisa ditebus dengan $Q$ yang tinggi, dan itulah resep pengisian daya nirkabel. ¦ Here $Q=\frac1R\sqrt{\frac LC}=31.6$, so $k_c=0.032$. Even so small a coupling is enough. If $k$ is larger the peak splits in two. So weak coupling can be made up for by high $Q$, and that is the recipe for wireless charging.
}
{ Kamu punya dua kumparan dan sebuah alat pengukur induktansi. Bagaimana cara mengukur $M$ tanpa mengalirkan arus ke keduanya secara terpisah? ¦ You have two coils and an inductance meter. How can you measure $M$ without driving the coils separately?
. Sambungkan keduanya seri. Arusnya sama, jadi kalau arahnya mendukung induktansi totalnya $L_a=L_1+L_2+2M$. Kalau salah satu dibalik, $L_b=L_1+L_2-2M$. ¦ Connect them in series. The current is the same, so if they aid each other the total inductance is $L_a=L_1+L_2+2M$. With one of them reversed it is $L_b=L_1+L_2-2M$.
. Kurangkan: $M=\frac{L_a-L_b}4$. Yang menghasilkan angka lebih besar juga menunjukkan letak titiknya. ¦ Subtract: $M=\frac{L_a-L_b}4$. The arrangement with the larger value also reveals where the dots belong.
}
{ Transformator inti besi dirancang untuk 230 V, 50 Hz. Apa yang terjadi kalau ia dipasang pada 230 V, 16,7 Hz? ¦ An iron-core transformer is designed for 230 V, 50 Hz. What happens if it is connected to 230 V, 16.7 Hz?
. $v=N\frac{d\Phi}{dt}$, jadi amplitudo fluksnya $\frac{\hat v}{N\omega}$. Pada sepertiga frekuensi, fluksnya tiga kali rancangan. ¦ $v=N\frac{d\Phi}{dt}$, so the amplitude of the flux is $\frac{\hat v}{N\omega}$. At a third of the frequency the flux is three times the design value.
. Besi tidak bisa menampung fluks sebesar itu. Ia **jenuh**, induktansinya jatuh, dan arusnya melonjak sampai transformatornya terbakar atau sekringnya putus. Yang aman adalah menurunkan tegangannya menjadi sepertiga juga. ¦ Iron cannot hold that much flux. It **saturates**, its inductance collapses, and the current surges until the transformer burns or the fuse blows. It is safe only if the voltage is reduced to a third as well.
}
? $L_1=4$ mH, $L_2=9$ mH, $M=7$ mH. Mungkinkah? ¦ $L_1=4$ mH, $L_2=9$ mH, $M=7$ mH. Is this possible?
+ Tidak, $M$ paling besar 6 mH ¦ No, $M$ is at most 6 mH
- Ya ¦ Yes
- Tidak, $M$ paling besar 4 mH ¦ No, $M$ is at most 4 mH
- Tidak, $M$ paling besar 6,5 mH ¦ No, $M$ is at most 6.5 mH
^ $\sqrt{4\cdot9}=6$.
? Dua kumparan yang sama ($L$) dipasang seri dan saling mendukung dengan $k=0.5$. Berapa induktansi totalnya? ¦ Two equal coils ($L$) are in series, aiding each other, with $k=0.5$. What is the total inductance?
+ $3L$
- $2L$
- $1.5L$
- $L$
^ $L+L+2\cdot0.5L$.
? Beban di sekunder kapasitif, dan reaktansinya lebih besar daripada $\omega L_2$. Di primer pantulannya terasa… ¦ The secondary load is capacitive, and its reactance exceeds $\omega L_2$. At the primary the reflection feels…
+ induktif ¦ inductive
- kapasitif ¦ capacitive
- seperti resistor murni ¦ like a pure resistor
- nol ¦ zero
^ $\frac{(\omega M)^2}{-jX}=+j\frac{(\omega M)^2}X$.
? Beban 8 Ω dipasang di sekunder transformator ideal dengan $n=\frac1{10}$. Berapa yang terasa di primer? ¦ An 8 Ω load is on the secondary of an ideal transformer with $n=\frac1{10}$. What does the primary feel?
+ 800 Ω
- 80 Ω
- 0.08 Ω
- 8 Ω
^ $\frac{8}{(1/10)^2}$.
? Mengapa transformator tidak bisa meneruskan arus tetap? ¦ Why can a transformer not pass constant current?
+ Fluks yang tetap tidak menimbulkan tegangan ¦ A constant flux creates no voltage
- Hambatannya terlalu besar ¦ Its resistance is too large
- Arusnya terlalu kecil ¦ The current is too small
- Intinya terbuat dari besi ¦ Its core is made of iron
^ $v_2=M\frac{di_1}{dt}=0$.
? Dua resonator yang sama dengan $\omega_0=10$ krad/s dan $k=0.19$. Berapa frekuensi alami yang lebih rendah? ¦ Two equal resonators with $\omega_0=10$ krad/s and $k=0.19$. What is the lower natural frequency?
+ 9.17 krad/s
- 8.10 krad/s
- 11.1 krad/s
- 8.40 krad/s
^ $\frac{10}{\sqrt{1.19}}$.
`),
];

// Live simulations, each checked against the closed form.
const step2 = (z, w0, t, v) => { const wd = w0 * Math.sqrt(1 - z * z); return v * (1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t))); };

insertAfter(DEEP_2, 'orde-dua', 'Tiga kurva berdampingan',
  simTime('V1 s 0 10\nR1 s a 40\nL1 a out1 10m\nC1 out1 0 1u\nR2 s b 200\nL2 b out2 10m\nC2 out2 0 1u\nR3 s c 800\nL3 c out3 10m\nC3 out3 0 1u', { tEnd: 2e-3, nodes: ['out1', 'out2', 'out3'], check: [{ node: 'out1', t: 3.2e-4, v: step2(0.2, 1e4, 3.2e-4, 10), tol: 0.02 }, { node: 'out2', t: 3e-4, v: 10 * (1 - 4 * Math.exp(-3)), tol: 0.02 }] },
    'Sumber, $L$, dan $C$ yang sama dengan tiga resistor: 40 Ω (out1, $\\zeta=0.2$), 200 Ω (out2, $\\zeta=1$), dan 800 Ω (out3, $\\zeta=4$).', 'The same source, $L$ and $C$ with three resistors: 40 Ω (out1, $\\zeta=0.2$), 200 Ω (out2, $\\zeta=1$) and 800 Ω (out3, $\\zeta=4$).'));

insertAfter(DEEP_2, 'kondisi-awal', 'Hasil penyetelan probe',
  simTime('V1 s 0 10\nR1 s ok 9M\nC1 s ok 2.2222p\nR2 ok 0 1M\nC2 ok 0 20p\nR3 s over 9M\nC3 s over 4p\nR4 over 0 1M\nC4 over 0 20p\nR5 s under 9M\nC5 s under 1p\nR6 under 0 1M\nC6 under 0 20p', { tEnd: 100e-6, nodes: ['ok', 'over', 'under'], check: [{ node: 'ok', t: 5e-6, v: 1, tol: 1e-3 }, { node: 'over', t: 2e-5, v: 1 + (10 / 6 - 1) * Math.exp(-2e-5 / (0.9e6 * 24e-12)), tol: 5e-3 }, { node: 'under', t: 2e-5, v: 1 + (10 / 21 - 1) * Math.exp(-2e-5 / (0.9e6 * 21e-12)), tol: 5e-3 }] },
    'Lompatan 10 V lewat probe 10×. $C_1$ tepat (ok, 2,2 pF), terlalu besar (over, 4 pF), dan terlalu kecil (under, 1 pF).', 'A 10 V jump through a 10× probe. $C_1$ is right (ok, 2.2 pF), too large (over, 4 pF) and too small (under, 1 pF).'));

insertAfter(DEEP_2, 'kopling-magnet', 'Puncak yang terbelah',
  simBode('V1 s 0 1\nR1 s a 1\nC1 a b 1u\nL1 b 0 1m\nL2 c 0 1m\nK1 L1 L2 0.2\nC2 c d 1u\nR2 d 0 1', { w1: 2e4, w2: 5e4, nodes: ['d'], check: [{ node: 'd', w: 1e6 / Math.sqrt(1200), db: -6.02, tol: 0.1 }, { node: 'd', w: 1e6 / Math.sqrt(800), db: -6.02, tol: 0.1 }] },
    'Di kedua puncak beban menerima daya maksimum ($-6$ dB, setengah tegangan sumber), padahal $k$ hanya 0,2.', 'At both peaks the load receives the maximum power ($-6$ dB, half the source voltage), although $k$ is only 0.2.'));
