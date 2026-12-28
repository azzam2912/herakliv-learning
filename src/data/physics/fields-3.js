// Electromagnetics, part 3: radiation, antennas, diffraction, optical fibre and lasers. Notation: ../notation.js.
import { lesson } from '../notation.js';

export const RADIATION = [
lesson('eg-dipol', 'eg-antena', 'Radiasi ¦ Radiation', 'Bab ini menunjukkan bagaimana muatan yang dipercepat memancarkan gelombang, dan menghitung daya yang dipancarkan sebuah antena pendek. ¦ This chapter shows how accelerated charges radiate waves, and computes the power radiated by a short antenna.', String.raw`
. Medan muatan yang diam mengecil sebagai $\frac{1}{r^2}$. Kerapatan dayanya sebanding dengan $E^2$ dan luas bola sebanding dengan $r^2$, jadi daya yang menembus bola yang besar menuju nol. Supaya ada energi yang benar-benar **pergi**, medannya harus mengecil hanya sebagai $\frac1r$. Dari mana medan seperti itu datang? ¦ The field of a charge at rest shrinks as $\frac{1}{r^2}$. Power density is proportional to $E^2$ and the area of a sphere to $r^2$, so the power through a large sphere goes to zero. For energy to truly **leave**, the field must shrink only as $\frac1r$. Where does such a field come from?
: Radiasi ¦ Radiation :: energi yang dibawa pergi oleh gelombang dan tidak kembali ke sumbernya. ¦ energy carried away by waves that does not return to its source.
# Potensial yang tertunda ¦ Retarded potentials
. Perubahan di sebuah sumber tidak langsung terasa di tempat lain, sebab pengaruhnya berjalan dengan laju $c$. Cara termudah untuk memperhitungkan ini adalah lewat potensial vektor. ¦ A change in a source is not felt elsewhere at once, because its influence travels at the speed $c$. The easiest way to account for this is through the vector potential.
: Potensial vektor $\vec A$ ¦ Vector potential $\vec A$ :: medan pembantu yang curl-nya medan magnet: $\vec B=\nabla\times\vec A$. ¦ an auxiliary field whose curl is the magnetic field: $\vec B=\nabla\times\vec A$.
{! Penyelesaian $\nabla^2\vec A - \frac{1}{c^2}\frac{\partial^2\vec A}{\partial t^2} = -\mu_0\vec J$ adalah $\vec A(\vec r, t) = \frac{\mu_0}{4\pi}\iiint\frac{\vec J(\vec r', t - R/c)}{R}dV'$ dengan $R = |\vec r - \vec r'|$ jarak dari potongan sumber ke titik pengamatan. ¦ The solution of $\nabla^2\vec A - \frac{1}{c^2}\frac{\partial^2\vec A}{\partial t^2} = -\mu_0\vec J$ is $\vec A(\vec r, t) = \frac{\mu_0}{4\pi}\iiint\frac{\vec J(\vec r', t - R/c)}{R}dV'$ with $R = |\vec r - \vec r'|$ the distance from the piece of source to the point of observation.
. **Asumsi:** ruangnya bebas, dan tidak ada gelombang yang datang dari tak hingga. ¦ **Assumption:** space is free, and no waves arrive from infinity.
. **Langkah 1: cukup satu titik.** Persamaannya linear, jadi kita selesaikan untuk satu sumber titik $q(t)$ di pusat, lalu menjumlahkan. Di luar pusat penyelesaiannya $\psi(r,t)$ memenuhi $\frac{\partial^2(r\psi)}{\partial r^2} = \frac{1}{c^2}\frac{\partial^2(r\psi)}{\partial t^2}$. Ini persamaan gelombang satu dimensi untuk $r\psi$, jadi $\psi = \frac{f(t - r/c)}{r}$. ¦ **Step 1: one point is enough.** The equation is linear, so we solve it for one point source $q(t)$ at the origin and then add. Away from the origin the solution $\psi(r,t)$ satisfies $\frac{\partial^2(r\psi)}{\partial r^2} = \frac{1}{c^2}\frac{\partial^2(r\psi)}{\partial t^2}$. This is the one-dimensional wave equation for $r\psi$, so $\psi = \frac{f(t - r/c)}{r}$.
. **Langkah 2: cocokkan di dekat sumber.** Di bola yang sangat kecil penundaannya bisa diabaikan, dan yang tersisa persamaan Poisson. Penyelesaiannya sudah kita kenal dari elektrostatika, jadi $f = \frac{\mu_0q}{4\pi}$. $\blacksquare$ ¦ **Step 2: match near the source.** On a very small sphere the delay is negligible, and what remains is Poisson's equation. We know its solution from electrostatics, so $f = \frac{\mu_0q}{4\pi}$. $\blacksquare$
. **Artinya.** Medan di sini dan sekarang ditentukan oleh arus di sana pada waktu $\frac Rc$ yang lalu. ¦ **What it means.** The field here and now is set by the current over there, a time $\frac Rc$ ago.
. **Batas berlakunya:** $\frac{f(t+r/c)}{r}$ juga penyelesaian matematis, yaitu gelombang yang datang sebelum sumbernya menyala. Kita membuangnya karena akibat tidak mendahului sebab. Persamaannya sendiri tidak melarangnya. ¦ **Where it stops:** $\frac{f(t+r/c)}{r}$ is also a mathematical solution, a wave that arrives before the source turns on. We drop it because an effect does not come before its cause. The equation itself does not forbid it.
}
# Dipol Hertz ¦ The Hertzian dipole
: Dipol Hertz ¦ Hertzian dipole :: kawat lurus sepanjang $\ell$, jauh lebih pendek dari $\lambda$, yang arusnya $I\cos\omega t$ sama di seluruh panjangnya. Muatannya menumpuk di kedua ujung. Ini antena yang paling sederhana. ¦ a straight wire of length $\ell$, much shorter than $\lambda$, whose current $I\cos\omega t$ is the same along its whole length. The charge piles up at the two ends. This is the simplest antenna.
{! Kawat pendek $\ell \ll \lambda$ berarus $I\cos\omega t$ memberi di kejauhan $E_\theta = \eta_0\frac{kI\ell}{4\pi r}\sin\theta$ (amplitudo), dan memancarkan daya $P = \frac{\eta_0k^2I^2\ell^2}{12\pi}$. Sudut $\theta$ dihitung dari arah kawat. ¦ A short wire $\ell \ll \lambda$ with current $I\cos\omega t$ gives, far away, $E_\theta = \eta_0\frac{kI\ell}{4\pi r}\sin\theta$ (amplitude), and radiates the power $P = \frac{\eta_0k^2I^2\ell^2}{12\pi}$. The angle $\theta$ is measured from the direction of the wire.
. **Asumsi:** arusnya sama di sepanjang kawat, dan $r \gg \lambda$. ¦ **Assumption:** the current is the same along the wire, and $r \gg \lambda$.
. **Langkah 1: potensialnya.** Semua bagian kawat hampir sama jauhnya, jadi integralnya langsung: $\vec A = \frac{\mu_0I\ell}{4\pi r}e^{-jkr}\hat z$. Faktor $e^{-jkr}$ berasal dari penundaan. ¦ **Step 1: the potential.** All parts of the wire are almost equally far, so the integral is immediate: $\vec A = \frac{\mu_0I\ell}{4\pi r}e^{-jkr}\hat z$. The factor $e^{-jkr}$ comes from the delay.
. **Langkah 2: medannya.** Jauh dari kawat, turunan $\frac1r$ hanya memberi suku $\frac{1}{r^2}$ yang bisa diabaikan. Yang penting hanya turunan $e^{-jkr}$, jadi $\nabla$ boleh diganti dengan $-jk\hat r$. Maka $\vec H = \frac{1}{\mu_0}\nabla\times\vec A$ besarnya $\frac{kI\ell}{4\pi r}\sin\theta$, dan $\vec E = \eta_0\vec H\times\hat r$. ¦ **Step 2: the fields.** Far from the wire, differentiating $\frac1r$ gives only a term in $\frac{1}{r^2}$ that can be neglected. Only the derivative of $e^{-jkr}$ matters, so $\nabla$ may be replaced by $-jk\hat r$. Then $\vec H = \frac{1}{\mu_0}\nabla\times\vec A$ has size $\frac{kI\ell}{4\pi r}\sin\theta$, and $\vec E = \eta_0\vec H\times\hat r$.
. **Langkah 3: jumlahkan dayanya.** $P = \int\frac{E_\theta^2}{2\eta_0}r^2d\Omega = \frac{\eta_0k^2I^2\ell^2}{32\pi^2}\cdot2\pi\int_0^\pi\sin^3\theta\,d\theta$, dan integral terakhir bernilai $\frac43$. $\blacksquare$ ¦ **Step 3: add up the power.** $P = \int\frac{E_\theta^2}{2\eta_0}r^2d\Omega = \frac{\eta_0k^2I^2\ell^2}{32\pi^2}\cdot2\pi\int_0^\pi\sin^3\theta\,d\theta$, and the last integral equals $\frac43$. $\blacksquare$
. **Artinya.** Medannya sebanding dengan $\frac1r$, jadi dayanya sama di setiap bola. Pancarannya terkuat tegak lurus kawat dan nol di sepanjang sumbunya. ¦ **What it means.** The field is proportional to $\frac1r$, so the power is the same through every sphere. The radiation is strongest perpendicular to the wire and zero along its axis.
. **Batas berlakunya:** untuk $r \lesssim \frac{\lambda}{2\pi}$ suku $\frac{1}{r^2}$ dan $\frac{1}{r^3}$ lebih besar. Daerah itu disebut **medan dekat**. Energinya bolak-balik antara antena dan ruang, dan tidak pergi. Kartu NFC bekerja di daerah ini. ¦ **Where it stops:** for $r \lesssim \frac{\lambda}{2\pi}$ the terms in $\frac{1}{r^2}$ and $\frac{1}{r^3}$ are larger. That region is called the **near field**. Its energy goes back and forth between antenna and space, and does not leave. NFC cards work in this region.
}
: Resistansi radiasi $R_r$ ¦ Radiation resistance $R_r$ :: hambatan yang dirasakan sumber karena energi terpancar, didefinisikan oleh $P=\frac12R_rI^2$. Tidak ada panas yang timbul di sini. ¦ the resistance felt by the source because energy is radiated, defined by $P=\frac12R_rI^2$. No heat is produced by it.
. Untuk dipol Hertz, dengan $k=\frac{2\pi}\lambda$ dan $\eta_0=120\pi$ Ω: ¦ For the Hertzian dipole, with $k=\frac{2\pi}\lambda$ and $\eta_0=120\pi$ Ω:
= R_r = 80\pi^2\left(\frac\ell\lambda\right)^2\ \Omega
{= Sebuah antena dengan $\ell = \frac{\lambda}{50}$ punya hambatan kawat 0.5 Ω. Berapa resistansi radiasi dan efisiensinya? ¦ An antenna with $\ell = \frac{\lambda}{50}$ has a wire resistance of 0.5 Ω. What are its radiation resistance and efficiency?
. **Hasil.** $R_r = 790\cdot0.0004 = 0.316$ Ω. Efisiensinya, yaitu bagian daya yang terpancar, $\frac{0.316}{0.816} = 39\%$. ¦ **Result.** The radiation resistance is $R_r = 790\cdot0.0004 = 0.316$ Ω. The efficiency, the share of power that is radiated, is $\frac{0.316}{0.816} = 39\%$.
. **Artinya.** Antena yang kecil mengarahkan gelombangnya hampir sama baiknya. Kekurangannya adalah rugi di kawatnya sendiri, dan hambatannya yang kecil sulit dicocokkan ke kabel. ¦ **What it means.** A small antenna directs its waves almost as well. Its weaknesses are the loss in its own wire, and a low resistance that is hard to match to a cable.
}
& eg-pola Pola pancaran sebuah dipol yang dipasang vertikal. Geser panjangnya: di atas $\lambda$ pancarannya pecah menjadi beberapa berkas. ¦ The radiation pattern of an upright dipole. Move its length: beyond $\lambda$ the radiation breaks up into several beams.
# Satu muatan yang dipercepat ¦ A single accelerated charge
. Arus di kawat adalah muatan yang bergerak: $I\ell=q\dot x$. Dalam rumus daya muncul $\omega I\ell$, yang menjadi amplitudo $q\ddot x$. Rata-rata waktu dari $\ddot x^2$ adalah setengah kuadrat amplitudonya. Jadi daya dipol Hertz bisa ditulis dengan $\ddot x^2$ sendiri, dan kita mendapat **rumus Larmor** untuk muatan $q$ dengan percepatan $a$: ¦ The current in a wire is charge in motion: $I\ell=q\dot x$. The power formula contains $\omega I\ell$, which becomes the amplitude of $q\ddot x$. The time average of $\ddot x^2$ is half the square of its amplitude. So the power of the Hertzian dipole can be written with $\ddot x^2$ itself, and we obtain **Larmor's formula** for a charge $q$ with acceleration $a$:
= P = \frac{q^2a^2}{6\pi\varepsilon_0c^3}
. Jadi yang memancar adalah **percepatan**, bukan kecepatan. ¦ So it is **acceleration** that radiates, not velocity.
{= Mengapa atom klasik tidak mungkin ada? Hitung umur atom hidrogen yang elektronnya mengorbit di jari-jari Bohr $a_0=52.9$ pm. ¦ Why can a classical atom not exist? Find the lifetime of a hydrogen atom whose electron orbits at the Bohr radius $a_0=52.9$ pm.
. **Energi dan percepatan.** Di orbit berjari-jari $r$ energinya $E = -\frac{e^2}{8\pi\varepsilon_0r}$ dan percepatannya $a = \frac{e^2}{4\pi\varepsilon_0mr^2}$. ¦ **Energy and acceleration.** In an orbit of radius $r$ the energy is $E = -\frac{e^2}{8\pi\varepsilon_0r}$ and the acceleration $a = \frac{e^2}{4\pi\varepsilon_0mr^2}$.
. **Orbitnya mengecil.** $\frac{dE}{dt} = -P$ memberi $\dot r = -\frac{4r_e^2c}{3r^2}$, dengan $r_e =\frac{e^2}{4\pi\varepsilon_0mc^2}= 2.82$ fm. Integralkan dari $a_0$ sampai 0: ¦ **The orbit shrinks.** $\frac{dE}{dt} = -P$ gives $\dot r = -\frac{4r_e^2c}{3r^2}$, with $r_e =\frac{e^2}{4\pi\varepsilon_0mc^2}= 2.82$ fm. Integrate from $a_0$ to 0:
= t = \frac{a_0^3}{4r_e^2c} = 1.6\cdot10^{-11}\ \text{s}
. **Artinya.** Menurut fisika klasik semua atom runtuh dalam waktu sesingkat itu. Karena atom ternyata stabil, mekanika klasik tidak berlaku di sini, dan kita memerlukan [mekanika kuantum](#/quantum/lessons/ku-hidrogen). ¦ **What it means.** According to classical physics all atoms collapse in that short a time. Since atoms are in fact stable, classical mechanics does not hold here, and we need [quantum mechanics](#/quantum/lessons/ku-hidrogen).
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Potensial yang tertunda ¦ Retarded potential | $\vec A=\frac{\mu_0}{4\pi}\iiint\frac{\vec J(t-R/c)}RdV'$ |
| Medan jauh dipol pendek ¦ Far field of a short dipole | $\eta_0\frac{kI\ell}{4\pi r}\sin\theta$ |
| Daya yang terpancar ¦ Radiated power | $\frac{\eta_0k^2I^2\ell^2}{12\pi}$ |
| Resistansi radiasi ¦ Radiation resistance | $80\pi^2\left(\frac\ell\lambda\right)^2$ Ω |
| Dipol setengah gelombang ¦ Half-wave dipole | $R_r=73.1$ Ω |
| Rumus Larmor ¦ Larmor's formula | $\frac{q^2a^2}{6\pi\varepsilon_0c^3}$ |
| Ujung medan dekat ¦ End of the near field | $r\approx\frac\lambda{2\pi}$ |
# Tantangan ¦ Challenges
{ **Langit biru.** Molekul udara jauh lebih kecil dari $\lambda$. Di cahaya matahari setiap molekul menjadi dipol $p = \alpha E$, dengan $\alpha$ tetapan. Buktikan bahwa daya yang disebarkannya sebanding dengan $\frac{1}{\lambda^4}$, dan bandingkan 450 nm dengan 650 nm. ¦ **The blue sky.** Air molecules are far smaller than $\lambda$. In sunlight each becomes a dipole $p = \alpha E$, with $\alpha$ a constant. Prove that the power it scatters is proportional to $\frac{1}{\lambda^4}$, and compare 450 nm with 650 nm.
. **Bukti.** Dipol yang berayun adalah arus: $I\ell = \dot p$, dengan amplitudo $\omega\alpha E$. Jadi $P \propto k^2(\omega\alpha E)^2 \propto \omega^4\propto\frac1{\lambda^4}$. $\blacksquare$ ¦ **Proof.** An oscillating dipole is a current: $I\ell = \dot p$, with amplitude $\omega\alpha E$. So $P \propto k^2(\omega\alpha E)^2 \propto \omega^4\propto\frac1{\lambda^4}$. $\blacksquare$
. **Hasil.** $\left(\frac{650}{450}\right)^4 = 4.35$. Cahaya biru disebarkan lebih dari empat kali lebih kuat daripada cahaya merah. ¦ **Result.** $\left(\frac{650}{450}\right)^4 = 4.35$. Blue light is scattered more than four times as strongly as red.
. **Polarisasinya.** Dipol tidak memancar sepanjang sumbunya, jadi cahaya langit pada $90°$ dari matahari terpolarisasi. Lebah memakainya untuk menentukan arah. ¦ **Its polarisation.** A dipole does not radiate along its axis, so light from the sky at $90°$ from the Sun is polarised. Bees use it to find their way.
}
{ **Loop kecil.** Loop arus dengan luas $S$ adalah dipol magnet $m = IS$. Medannya sama dengan medan dipol Hertz kalau $\vec E$ ditukar dengan $\eta_0\vec H$ dan $I\ell$ diganti $kIS$. Cari resistansi radiasinya, lalu bandingkan loop berkeliling $\frac{\lambda}{10}$ dengan dipol sepanjang $\frac{\lambda}{10}$. ¦ **The small loop.** A current loop of area $S$ is a magnetic dipole $m = IS$. Its field is that of a Hertzian dipole with $\vec E$ swapped for $\eta_0\vec H$ and $I\ell$ replaced by $kIS$. Find its radiation resistance, then compare a loop of circumference $\frac{\lambda}{10}$ with a dipole $\frac{\lambda}{10}$ long.
. **Rumusnya.** $R_r = 80\pi^2\left(\frac{kS}{\lambda}\right)^2 = 320\pi^4\left(\frac{S}{\lambda^2}\right)^2$. $\blacksquare$ ¦ **The formula.** Replacing $\ell$ by $kS$ gives $R_r = 80\pi^2\left(\frac{kS}{\lambda}\right)^2 = 320\pi^4\left(\frac{S}{\lambda^2}\right)^2$. $\blacksquare$
. **Hasil.** $S = \frac{(\lambda/10)^2}{4\pi} = 7.96\cdot10^{-4}\lambda^2$ memberi 0.0197 Ω, sedangkan dipolnya 7.9 Ω. Loop itu memancar 400 kali lebih lemah untuk arus yang sama. ¦ **Result.** $S = \frac{(\lambda/10)^2}{4\pi} = 7.96\cdot10^{-4}\lambda^2$ gives 0.0197 Ω, while the dipole has 7.9 Ω. The loop radiates 400 times less for the same current.
. **Di papan rangkaian.** Kalau jalur balik arusnya dekat, setiap rangkaian menjadi loop yang sempit, dan hampir tidak memancarkan gangguan. ¦ **On a circuit board.** If the return path of the current is close, every circuit becomes a narrow loop, and radiates almost no interference.
}
{ **Dipol setengah gelombang.** Sebuah dipol sepanjang $\frac\lambda2$ berarus $I\cos kz$, dengan $z$ dihitung dari tengahnya. Buktikan bahwa pola medannya $\frac{\cos\left(\frac\pi2\cos\theta\right)}{\sin\theta}$, dan nyatakan $R_r$ sebagai satu integral. ¦ **The half-wave dipole.** A dipole $\frac\lambda2$ long carries the current $I\cos kz$, with $z$ measured from its middle. Prove that its field pattern is $\frac{\cos\left(\frac\pi2\cos\theta\right)}{\sin\theta}$, and write $R_r$ as one integral.
. **Jumlahkan dipol-dipol kecil.** Potongan di $z$ punya beda jalan $z\cos\theta$: $\sin\theta\int_{-\lambda/4}^{\lambda/4}\cos kz\,e^{jkz\cos\theta}dz = \frac{2}{k}\cdot\frac{\cos\left(\frac\pi2\cos\theta\right)}{\sin\theta}$. $\blacksquare$ ¦ **Add up small dipoles.** The piece at $z$ has a path difference $z\cos\theta$: $\sin\theta\int_{-\lambda/4}^{\lambda/4}\cos kz\,e^{jkz\cos\theta}dz = \frac{2}{k}\cdot\frac{\cos\left(\frac\pi2\cos\theta\right)}{\sin\theta}$. $\blacksquare$
. **Resistansi radiasinya.** Integralkan kuadratnya ke segala arah, seperti di langkah 3 di atas: ¦ **The radiation resistance.** Integrate its square over all directions, as in step 3 above:
= R_r = 60\int_0^\pi\frac{\cos^2\left(\frac\pi2\cos\theta\right)}{\sin\theta}d\theta = 60\cdot1.219 = 73.1\ \Omega
. **Artinya.** Nilai ini hampir cocok dengan kabel 75 Ω tanpa rangkaian tambahan. Karena itu dipol setengah gelombang sangat banyak dipakai. ¦ **What it means.** This nearly matches a 75 Ω cable without any extra circuit. That is why the half-wave dipole is used so widely.
}
? Bagaimana medan radiasi mengecil dengan jarak? ¦ How does a radiation field shrink with distance?
+ $\frac1r$
- $\frac{1}{r^2}$
- $\frac{1}{r^3}$
- $e^{-r}$
^ Hanya dengan $\frac1r$ nilai $E^2r^2$ tetap, sehingga dayanya sama di setiap bola. ¦ Only with $\frac1r$ does $E^2r^2$ stay constant, so that the power is the same through every sphere.
? Sebuah muatan bergerak lurus dengan kecepatan tetap di ruang hampa. Apakah muatan itu memancar? ¦ A charge moves in a straight line at constant velocity in empty space. Does it radiate?
+ Tidak ¦ No
- Ya, sebanding dengan $v$ ¦ Yes, in proportion to $v$
- Ya, sebanding dengan $v^2$ ¦ Yes, in proportion to $v^2$
- Ya, tetapi hanya ke belakang ¦ Yes, but only backwards
^ Bagi pengamat yang ikut bergerak muatan itu diam, dan muatan yang diam tidak memancar. ¦ To an observer moving along with it the charge is at rest, and a charge at rest does not radiate.
? Frekuensi dijadikan dua kali, sedangkan panjang dipol Hertz dan arusnya tetap. Menjadi berapa kali dayanya? ¦ The frequency is doubled, while the length of a Hertzian dipole and its current stay the same. By what factor does the power change?
+ 4 kali ¦ 4 times
- 2 kali ¦ 2 times
- 16 kali ¦ 16 times
- Tetap ¦ Unchanged
^ Dayanya sebanding dengan $k^2$. ¦ The power is proportional to $k^2$.
? Ke arah mana sebuah antena yang tegak memancar paling lemah? ¦ In which direction does an upright antenna radiate least?
+ Tepat ke atas ¦ Straight up
- Ke cakrawala ¦ Towards the horizon
- Ke utara ¦ Towards the north
- $45°$ di atas cakrawala ¦ $45°$ above the horizon
^ $\sin\theta$ nol di sepanjang sumbunya. ¦ $\sin\theta$ is zero along its axis.
? Sebuah dipol Hertz punya $\ell = \frac{\lambda}{20}$. Berapa resistansi radiasinya? ¦ A Hertzian dipole has $\ell = \frac{\lambda}{20}$. What is its radiation resistance?
+ 2.0 Ω
- 39 Ω
- 0.2 Ω
- 73 Ω
^ $80\pi^2=790$, jadi hasilnya $\frac{790}{400}$ Ω. ¦ $80\pi^2=790$, so the result is $\frac{790}{400}$ Ω.
? NFC bekerja di 13.56 MHz. Sampai jarak berapa kira-kira medan dekatnya? ¦ NFC works at 13.56 MHz. Up to about what distance does its near field reach?
+ 3.5 m
- 22 m
- 10 cm
- 1 km
^ Batasnya $\frac{\lambda}{2\pi}$, dengan $\lambda=22$ m. ¦ The limit is $\frac{\lambda}{2\pi}$, with $\lambda=22$ m.
`),

lesson('eg-antena', 'eg-antena', 'Antena dan susunan ¦ Antennas and arrays', 'Bab ini menjelaskan penguatan dan luas efektif antena, menghitung daya yang diterima dari jarak jauh, dan menunjukkan cara mengarahkan berkas dengan banyak antena kecil. ¦ This chapter explains the gain and effective area of antennas, computes the power received from afar, and shows how to steer a beam with many small antennas.', String.raw`
. Lampu tanpa cermin menerangi seluruh ruangan dengan lemah. Senter dengan lampu yang sama menerangi satu titik dengan terang. Lampunya tidak menjadi lebih kuat, hanya cahayanya dikumpulkan. Antena bekerja dengan cara yang sama untuk gelombang radio. ¦ A bare bulb lights a whole room weakly. A torch with the same bulb lights one spot brightly. The bulb has not become stronger, its light has only been gathered. An antenna does the same for radio waves.
: Penguatan $G$ ¦ Gain $G$ :: berapa kali lebih kuat antena memancar ke satu arah dibandingkan kalau dayanya dibagi rata ke segala arah. Dalam desibel ditulis dBi, yaitu $10\log_{10}G$. ¦ how many times more strongly an antenna radiates in one direction than if its power were spread evenly over all directions. In decibels it is written dBi, which is $10\log_{10}G$.
: Luas efektif $A_e$ ¦ Effective area $A_e$ :: daya yang ditangkap antena penerima dibagi kerapatan daya $S$ gelombang yang datang. ¦ the power caught by a receiving antenna divided by the power density $S$ of the arriving wave.
. Pemancar berdaya $P_t$ dengan penguatan $G_t$ menghasilkan kerapatan daya $S$ di jarak $r$, dan penerimanya mendapat $P_r$: ¦ A transmitter of power $P_t$ and gain $G_t$ produces the power density $S$ at distance $r$, and the receiver obtains $P_r$:
= S = \frac{P_tG_t}{4\pi r^2}, \qquad P_r = SA_e
# Memancar dan menerima ¦ Sending and receiving
{! Untuk **setiap** antena, luas efektif saat menerima dan penguatan saat memancar dihubungkan oleh $A_e = \frac{\lambda^2}{4\pi}G$. ¦ For **every** antenna the effective area when receiving and the gain when sending are related by $A_e = \frac{\lambda^2}{4\pi}G$.
. **Asumsi:** kedua antena tanpa rugi, cocok dengan salurannya, dan searah polarisasinya. Bahan di antaranya **resiprokal**, artinya gelombang lewat sama mudahnya ke dua arah. ¦ **Assumption:** both antennas are lossless, matched to their lines, and of the same polarisation. The matter between them is **reciprocal**, meaning that waves pass equally easily both ways.
. **Langkah 1: perbandingannya sama untuk semua antena.** Antena 1 dan 2 berjarak $r$. Kalau 1 yang mengirim, bagian daya yang diterima $\frac{G_1A_2}{4\pi r^2}$. Kalau 2 yang mengirim, $\frac{G_2A_1}{4\pi r^2}$. Resiprositas membuat keduanya sama, jadi $\frac{A_1}{G_1} = \frac{A_2}{G_2}$. ¦ **Step 1: the ratio is the same for all antennas.** Antennas 1 and 2 are a distance $r$ apart. Send from 1: the received fraction is $\frac{G_1A_2}{4\pi r^2}$. Send from 2: it is $\frac{G_2A_1}{4\pi r^2}$. Reciprocity makes them equal, so $\frac{A_1}{G_1} = \frac{A_2}{G_2}$.
. **Langkah 2: penguatan dipol Hertz.** Dayanya sebanding dengan $\sin^2\theta$, yang rata-ratanya ke segala arah $\frac23$. Tegak lurus kawat jadi $G = \frac32$. ¦ **Step 2: the gain of a Hertzian dipole.** Its power is proportional to $\sin^2\theta$, whose average over all directions is $\frac23$. Perpendicular to the wire, therefore, $G = \frac32$.
. **Langkah 3: luas efektifnya.** Medan $E$ memberi tegangan $E\ell$, dan beban yang cocok menerima $\frac{(E\ell)^2}{8R_r}$. Dengan $S = \frac{E^2}{2\eta_0}$ dan $R_r = \frac{2\pi\eta_0}{3}\frac{\ell^2}{\lambda^2}$ didapat $A_e = \frac{\eta_0\ell^2}{4R_r} = \frac{3\lambda^2}{8\pi}$. Dibagi $\frac32$ hasilnya $\frac{\lambda^2}{4\pi}$. $\blacksquare$ ¦ **Step 3: its effective area.** A field $E$ gives a voltage $E\ell$, and a matched load receives $\frac{(E\ell)^2}{8R_r}$. With $S = \frac{E^2}{2\eta_0}$ and $R_r = \frac{2\pi\eta_0}{3}\frac{\ell^2}{\lambda^2}$ we get $A_e = \frac{\eta_0\ell^2}{4R_r} = \frac{3\lambda^2}{8\pi}$. Divided by $\frac32$ this is $\frac{\lambda^2}{4\pi}$. $\blacksquare$
. **Artinya.** Luas efektif dipol tidak bergantung pada panjangnya. Kawat 1 mm menangkap sebanyak kawat 1 cm, asalkan tidak ada rugi dan pencocokannya sempurna. ¦ **What it means.** The effective area of a dipole does not depend on its length. A wire of 1 mm catches as much as one of 1 cm, provided there is no loss and the matching is perfect.
. **Batas berlakunya:** isolator dari ferit tidak resiprokal. Selain itu kedua antena harus berada di medan jauh, $r > \frac{2D^2}{\lambda}$, dengan $D$ ukuran antenanya. ¦ **Where it stops:** isolators made of ferrite are not reciprocal. Moreover, the two antennas must be in each other's far field, $r > \frac{2D^2}{\lambda}$, with $D$ the size of the antenna.
}
. Gabungan ketiga rumus itu adalah **persamaan Friis**: $\frac{P_r}{P_t} = G_tG_r\left(\frac{\lambda}{4\pi r}\right)^2$. Dalam desibel faktor terakhirnya disebut **rugi jalur**. ¦ The three formulas together make the **Friis equation**: $\frac{P_r}{P_t} = G_tG_r\left(\frac{\lambda}{4\pi r}\right)^2$. In decibels its last factor is called the **path loss**.
{= Wahana Voyager 1 memancarkan 23 W di 8.4 GHz dengan antena 48 dBi dari jarak $2.4\cdot10^{10}$ km. Bumi memakai piringan 70 m dengan 74 dBi. Berapa daya yang diterima? ¦ The spacecraft Voyager 1 transmits 23 W at 8.4 GHz with a 48 dBi antenna from $2.4\cdot10^{10}$ km away. Earth uses a 70 m dish of 74 dBi. What power is received?
. **Rugi jalurnya.** $20\log_{10}\frac{4\pi\cdot2.4\cdot10^{13}}{0.0357} = 318.5$ dB. ¦ **The path loss.** It is $20\log_{10}\frac{4\pi\cdot2.4\cdot10^{13}}{0.0357} = 318.5$ dB.
. **Dayanya.** 23 W adalah 43.6 dBm, yaitu desibel di atas 1 mW. Jadi $43.6 + 48 + 74 - 318.5 = -152.9$ dBm, atau $5\cdot10^{-19}$ W. ¦ **The power.** 23 W is 43.6 dBm, decibels above 1 mW. So $43.6 + 48 + 74 - 318.5 = -152.9$ dBm, or $5\cdot10^{-19}$ W.
. **Apakah cukup?** Derau penerima bersuhu 20 K dalam lebar pita 1 Hz hanya $2.8\cdot10^{-22}$ W. Jadi masih ada ruang untuk ratusan bit per detik. ¦ **Is it enough?** The noise of a receiver at 20 K in a bandwidth of 1 Hz is only $2.8\cdot10^{-22}$ W. So there is still room for hundreds of bits per second.
}
# Susunan antena ¦ Antenna arrays
. Piringan yang besar harus diputar dengan motor supaya menghadap ke arah lain. Dengan banyak antena kecil hal itu tidak perlu: cukup atur kapan setiap antena memancar. ¦ A large dish must be turned by a motor to face another way. With many small antennas that is unnecessary: it is enough to set when each antenna transmits.
: Susunan antena ¦ Antenna array :: beberapa antena yang sama, dalam satu baris dengan jarak $d$, yang memancarkan sinyal yang sama dengan fase yang diatur. $\alpha$ adalah beda fase antara dua antena yang bertetangga. ¦ several equal antennas, in a row a distance $d$ apart, that transmit the same signal with controlled phases. $\alpha$ is the phase difference between neighbouring antennas.
{! $N$ antena yang sama memancarkan pola satu antena dikali faktor susunan $|AF| = \left|\frac{\sin(N\psi/2)}{\sin(\psi/2)}\right|$, dengan $\psi = kd\sin\theta + \alpha$. Berkas utamanya di $\sin\theta_0 = -\frac{\alpha}{kd}$. ¦ $N$ equal antennas radiate the pattern of one antenna times the array factor $|AF| = \left|\frac{\sin(N\psi/2)}{\sin(\psi/2)}\right|$, with $\psi = kd\sin\theta + \alpha$. The main beam lies at $\sin\theta_0 = -\frac{\alpha}{kd}$.
. **Asumsi:** kita berada di medan jauh, dan antena-antenanya tidak saling memengaruhi. $\theta$ dihitung dari garis yang tegak lurus barisannya. ¦ **Assumption:** we are in the far field, and the antennas do not affect each other. $\theta$ is measured from the line perpendicular to the row.
. **Langkah 1: beda fasenya.** Gelombang dari dua antena bertetangga punya beda jalan $d\sin\theta$, jadi beda fasenya $kd\sin\theta$. Ditambah $\alpha$ hasilnya $\psi$. ¦ **Step 1: the phase difference.** Waves from two neighbouring antennas have a path difference $d\sin\theta$, so a phase difference $kd\sin\theta$. Adding $\alpha$ gives $\psi$.
. **Langkah 2: jumlahkan.** Medannya sebanding dengan $\sum_{n=0}^{N-1}e^{jn\psi}$. Ini deret geometri, dan besarnya rumus di atas. Nilai terbesarnya $N$, di $\psi = 0$. $\blacksquare$ ¦ **Step 2: add up.** The field is proportional to $\sum_{n=0}^{N-1}e^{jn\psi}$. This is a geometric series, and its size is the formula above. Its largest value is $N$, at $\psi = 0$. $\blacksquare$
. **Artinya.** Rumus ini sama dengan respons [filter](#/signals/lessons/transformasi-fourier) yang merata-ratakan $N$ sampel. Ruang menggantikan waktu, dan arah menggantikan frekuensi. Lebar berkasnya kira-kira $\frac{0.886\lambda}{Nd\cos\theta_0}$. ¦ **What it means.** This formula equals the response of a [filter](#/signals/lessons/transformasi-fourier) that averages $N$ samples. Space replaces time, and direction replaces frequency. The beam is about $\frac{0.886\lambda}{Nd\cos\theta_0}$ wide.
. **Batas berlakunya:** kalau $\frac d\lambda > \frac{1}{1+|\sin\theta_0|}$ muncul berkas kedua yang sama kuatnya, yang disebut **grating lobe**. Ini aliasing di ruang. Karena itu biasanya $d = \frac\lambda2$. ¦ **Where it stops:** if $\frac d\lambda > \frac{1}{1+|\sin\theta_0|}$ a second beam of equal strength appears, called a **grating lobe**. This is aliasing in space. That is why usually $d = \frac\lambda2$.
}
& eg-susunan Pola 8 antena dengan jarak $\frac\lambda2$, digambar menurut medannya. Geser arah berkasnya. Tidak ada satu pun antena yang bergerak. ¦ The pattern of 8 antennas $\frac\lambda2$ apart, drawn by field strength. Move the direction of the beam. Not one of the antennas moves.
{= Sebuah susunan 8 antena dengan $d = \frac\lambda2$ diarahkan ke $30°$. Berapa beda fase dan lebar berkasnya? ¦ An array of 8 antennas with $d = \frac\lambda2$ is aimed at $30°$. What are its phase step and beam width?
. **Beda fasenya.** $kd=\pi$, jadi $\alpha = -\pi\sin30° = -90°$. ¦ **The phase step.** $kd=\pi$, so $\alpha = -\pi\sin30° = -90°$.
. **Lebarnya.** $\frac{0.886}{4\cos30°} = 0.256$ rad $= 14.7°$. ¦ **The width.** It is $\frac{0.886}{4\cos30°} = 0.256$ rad $= 14.7°$.
. **Pemakaiannya.** Menara 5G dan antena Starlink menggerakkan berkasnya dengan cara ini, ribuan kali per detik. ¦ **Its use.** 5G towers and Starlink antennas move their beams this way, thousands of times per second.
}
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Kerapatan daya di jarak $r$ ¦ Power density at distance $r$ | $\frac{P_tG_t}{4\pi r^2}$ |
| Luas efektif ¦ Effective area | $\frac{\lambda^2}{4\pi}G$ |
| Persamaan Friis ¦ Friis equation | $\frac{P_r}{P_t}=G_tG_r\left(\frac\lambda{4\pi r}\right)^2$ |
| Penguatan dipol Hertz ¦ Gain of a Hertzian dipole | $\frac32$ |
| Faktor susunan ¦ Array factor | $\frac{\sin(N\psi/2)}{\sin(\psi/2)}$, $\psi=kd\sin\theta+\alpha$ |
| Arah berkas ¦ Direction of the beam | $\sin\theta_0=-\frac\alpha{kd}$ |
# Tantangan ¦ Challenges
{ **Radar.** Penampang radar $\sigma$ sebuah sasaran adalah luas yang menangkap daya dan menyebarkannya lagi rata ke segala arah. Radar memakai satu antena untuk mengirim dan menerima. Buktikan $P_r = \frac{P_tG^2\lambda^2\sigma}{(4\pi)^3r^4}$. Berapa kali dayanya harus dinaikkan untuk menggandakan jangkauan? ¦ **Radar.** The radar cross-section $\sigma$ of a target is the area that catches power and scatters it evenly in all directions. A radar uses one antenna to send and receive. Prove that $P_r = \frac{P_tG^2\lambda^2\sigma}{(4\pi)^3r^4}$. By how much must its power rise to double the range?
. **Bukti.** Kalikan berturut-turut kerapatan daya di sasaran, penampangnya, penyebaran kembali, dan luas efektif antena: $\frac{P_tG}{4\pi r^2}\cdot\sigma\cdot\frac{1}{4\pi r^2}\cdot\frac{\lambda^2G}{4\pi}$. $\blacksquare$ ¦ **Proof.** Multiply in turn the power density at the target, its cross-section, the spreading on the way back, and the effective area of the antenna: $\frac{P_tG}{4\pi r^2}\cdot\sigma\cdot\frac{1}{4\pi r^2}\cdot\frac{\lambda^2G}{4\pi}$. $\blacksquare$
. **Hasil.** Karena $r^4$, dayanya harus naik 16 kali. Sebaliknya, pesawat siluman yang mengurangi $\sigma$ seribu kali hanya memendekkan jangkauan radar $1000^{1/4}=5.6$ kali. ¦ **Result.** Because of $r^4$, the power must rise 16 times. Conversely, a stealth aircraft that reduces $\sigma$ a thousandfold shortens the range of a radar only $1000^{1/4}=5.6$ times.
}
{ **Kardioid.** Dua antena berjarak $\frac\lambda4$. Pilih beda fasenya supaya tidak ada yang dipancarkan ke satu arah di sepanjang barisan. Berapa medan di arah sebaliknya? ¦ **The cardioid.** Two antennas are $\frac\lambda4$ apart. Choose their phase difference so that nothing is radiated in one direction along the row. What is the field in the opposite direction?
. **Kedua arah.** Di sepanjang barisan $\sin\theta=\pm1$, jadi $\psi = \pm\frac\pi2 + \alpha$. Pilih $\alpha = -\frac\pi2$. ¦ **Both directions.** Along the row $\sin\theta=\pm1$, so $\psi = \pm\frac\pi2 + \alpha$. Choose $\alpha = -\frac\pi2$.
. **Hasil.** Di satu arah $\psi = 0$ dan medannya 2 kali medan satu antena. Di arah lain $\psi = -\pi$ dan medannya nol. Penundaan karena jarak dan penundaan fase saling menambah di satu sisi dan saling menghapus di sisi lain. $\blacksquare$ ¦ **Result.** In one direction $\psi = 0$ and the field is twice that of one antenna. In the other $\psi = -\pi$ and the field is zero. The delay from distance and the delay in phase add on one side and cancel on the other. $\blacksquare$
}
{ **Mengapa 28 GHz sulit.** Buktikan bahwa rata-rata $G$ ke semua arah tepat 1 untuk antena tanpa rugi, dan simpulkan bahwa rata-rata $A_e$ setiap antena $\frac{\lambda^2}{4\pi}$. Apa artinya untuk ponsel di 28 GHz dibandingkan dengan 2.8 GHz? ¦ **Why 28 GHz is hard.** Prove that $G$ averaged over all directions is exactly 1 for a lossless antenna, and conclude that the average $A_e$ of every antenna is $\frac{\lambda^2}{4\pi}$. What does this mean for a phone at 28 GHz compared with 2.8 GHz?
. **Bukti.** Menurut definisi $G=\frac{4\pi r^2S}P$, jadi $\frac{1}{4\pi}\int G\,d\Omega = \frac{1}{4\pi}\int\frac{4\pi r^2S}{P}d\Omega = \frac PP = 1$. Kesimpulan tentang $A_e$ mengikuti dari $A_e=\frac{\lambda^2}{4\pi}G$. $\blacksquare$ ¦ **Proof.** By definition $G=\frac{4\pi r^2S}P$, so $\frac{1}{4\pi}\int G\,d\Omega = \frac{1}{4\pi}\int\frac{4\pi r^2S}{P}d\Omega = \frac PP = 1$. The conclusion about $A_e$ follows from $A_e=\frac{\lambda^2}{4\pi}G$. $\blacksquare$
. **Artinya.** Di 28 GHz satu antena yang menerima dari segala arah menangkap 100 kali lebih sedikit, karena luasnya lebih kecil. Udaranya sendiri hampir tidak menyerap lebih banyak. ¦ **What it means.** At 28 GHz one antenna that receives from all directions catches 100 times less, because its area is smaller. The air itself hardly absorbs more.
. **Obatnya.** Luas yang sama diisi dengan 100 antena kecil. Penguatannya kembali, tetapi berkasnya menjadi sempit dan harus diarahkan. ¦ **The cure.** The same area is filled with 100 small antennas. The gain returns, but the beam becomes narrow and must be aimed.
}
? Apa arti penguatan 20 dBi? ¦ What does a gain of 20 dBi mean?
+ Pancarannya 100 kali lebih kuat di arah terbaiknya ¦ Its radiation is 100 times stronger in its best direction
- Daya totalnya menjadi 100 kali ¦ Its total power becomes 100 times
- Pancarannya 20 kali lebih kuat ¦ Its radiation is 20 times stronger
- Tegangannya menjadi 100 kali ¦ Its voltage becomes 100 times
^ Dayanya dikumpulkan ke satu arah, dan jumlahnya tetap. ¦ The power is gathered into one direction, and its total stays the same.
? Jarak antara pemancar dan penerima digandakan di ruang bebas. Turun berapa daya yang diterima? ¦ The distance between transmitter and receiver is doubled in free space. By how much does the received power fall?
+ 6 dB
- 3 dB
- 12 dB
- 2 dB
^ Dayanya sebanding dengan $\frac{1}{r^2}$, jadi menjadi seperempat. ¦ The power is proportional to $\frac{1}{r^2}$, so it falls to a quarter.
? Berapa penguatan piringan berdiameter 10 m di 3 GHz, dengan efisiensi 100%? ¦ What is the gain of a dish 10 m in diameter at 3 GHz, with 100% efficiency?
+ 99 000 (50 dB)
- 9900 (40 dB)
- 314 (25 dB)
- 31 400 (45 dB)
^ $\frac{4\pi A}{\lambda^2}=\left(\frac{\pi D}{\lambda}\right)^2$. ¦ $\frac{4\pi A}{\lambda^2}=\left(\frac{\pi D}{\lambda}\right)^2$.
? 16 antena dibandingkan dengan 1 antena, dengan daya total yang sama. Menjadi berapa kali kerapatan daya di puncak berkas? ¦ 16 antennas are compared with 1, at the same total power. By what factor does the power density at the peak of the beam change?
+ 16 kali ¦ 16 times
- 4 kali ¦ 4 times
- 256 kali ¦ 256 times
- Sama ¦ The same
^ Medan setiap antena $\frac14$, jadi jumlahnya 4 kali, dan dayanya 16 kali. ¦ The field of each antenna is $\frac14$, so their sum is 4 times, and the power 16 times.
? Sebuah susunan punya $d = \lambda$ dan berkasnya mengarah tepat ke depan ($0°$). Di mana ada berkas lain yang sama kuat? ¦ An array has $d = \lambda$ and its beam points straight ahead ($0°$). Where is there another beam of equal strength?
+ $\pm90°$
- $\pm45°$
- $\pm30°$
- Tidak ada ¦ Nowhere
^ Di sana $kd\sin\theta = 2\pi$, jadi semua gelombang sefase lagi. ¦ There $kd\sin\theta = 2\pi$, so all waves are in phase again.
? Antena dengan polarisasi tegak menghadap antena dengan polarisasi mendatar. Berapa daya yang diterima? ¦ An antenna of vertical polarisation faces one of horizontal polarisation. How much power is received?
+ Hampir nol ¦ Almost zero
- Setengahnya ¦ Half of it
- Seluruhnya ¦ All of it
- Seperempatnya ¦ A quarter of it
^ Tegangan di antena sebanding dengan $\vec E\cdot\hat\ell$, yang nol kalau keduanya tegak lurus. ¦ The voltage in the antenna is proportional to $\vec E\cdot\hat\ell$, which is zero when the two are perpendicular.
`),

lesson('eg-difraksi', 'eg-antena', 'Celah dan difraksi ¦ Apertures and diffraction', 'Bab ini menunjukkan bahwa pola gelombang di kejauhan adalah transformasi Fourier dari medan di bukaannya, dan apa akibatnya untuk piringan, lensa dan teleskop. ¦ This chapter shows that the wave pattern far away is the Fourier transform of the field at the opening, and what this means for dishes, lenses and telescopes.', String.raw`
. Cahaya laser yang lewat di celah yang sangat sempit tidak membentuk garis setipis celah itu di dinding. Garisnya justru lebar, dengan pita-pita terang di kiri dan kanannya. Makin sempit celahnya, makin lebar polanya. Pelebaran ini disebut **difraksi**, dan juga membatasi seberapa tajam sebuah teleskop bisa melihat. ¦ Laser light passing through a very narrow slit does not form a line as thin as the slit on the wall. The line is in fact wide, with bright bands on both sides. The narrower the slit, the wider the pattern. This spreading is called **diffraction**, and it also limits how sharply a telescope can see.
: Bukaan (apertur) ¦ Aperture :: bagian sebuah bidang yang memancarkan gelombang, misalnya lubang di layar, permukaan lensa, atau mulut piringan parabola. $D$ adalah lebarnya, dan $E(x)$ medan di setiap titiknya. ¦ the part of a plane that sends out a wave, for example a hole in a screen, the surface of a lens, or the mouth of a parabolic dish. $D$ is its width, and $E(x)$ the field at each of its points.
. Piringan, lensa dan lubang melakukan hal yang sama: ketiganya memberi medan tertentu di sebuah bidang. Apa yang terjadi di kejauhan ditentukan oleh medan di bidang itu saja. ¦ A dish, a lens and a hole do the same thing: all three set up a certain field on a plane. What happens far away is decided by the field on that plane alone.
# Medan jauh dan transformasi Fourier ¦ The far field and the Fourier transform
. Menurut **asas Huygens** setiap titik di bukaan bisa dianggap sebagai sumber gelombang bola kecil. Medan di kejauhan adalah jumlah semua gelombang kecil itu. ¦ By **Huygens' principle** every point of the aperture can be regarded as the source of a small spherical wave. The field far away is the sum of all these small waves.
{! Bukaan dengan medan $E(x)$ memberi di arah $\theta$ yang jauh medan $F(\theta) \propto \int E(x)e^{jkx\sin\theta}dx$. ¦ An aperture with field $E(x)$ gives, in a distant direction $\theta$, the field $F(\theta) \propto \int E(x)e^{jkx\sin\theta}dx$.
. **Asumsi:** jaraknya $r > \frac{2D^2}{\lambda}$, lebar bukaannya beberapa $\lambda$ atau lebih, dan sudutnya kecil. ¦ **Assumption:** the distance is $r > \frac{2D^2}{\lambda}$, the aperture is several $\lambda$ wide or more, and the angles are small.
. **Langkah 1: jaraknya.** Potongan di $x$ mengirim $\frac{e^{-jkR}}{R}$, dengan $R$ jarak ke titik pengamatan. Untuk $r$ yang besar $R \approx r - x\sin\theta + \frac{x^2}{2r}$. ¦ **Step 1: the distance.** The piece at $x$ sends $\frac{e^{-jkR}}{R}$, with $R$ the distance to the point of observation. For large $r$, $R \approx r - x\sin\theta + \frac{x^2}{2r}$.
. **Langkah 2: buang suku ketiga.** Suku itu memberi fase paling besar $\frac{kD^2}{8r}$, di tepi $x=\frac D2$. Nilainya di bawah $\frac{\pi}{8}$ kalau $r > \frac{2D^2}{\lambda}$, jadi boleh diabaikan. Yang tersisa adalah integral di atas. $\blacksquare$ ¦ **Step 2: drop the third term.** It gives a phase of at most $\frac{kD^2}{8r}$, at the edge $x=\frac D2$. That is below $\frac{\pi}{8}$ if $r > \frac{2D^2}{\lambda}$, so it may be neglected. What remains is the integral above. $\blacksquare$
. **Artinya.** Integral itu adalah [transformasi Fourier](#/signals/lessons/transformasi-fourier) dari $E(x)$, dengan $k\sin\theta$ sebagai frekuensinya. Jadi bukaan yang sempit memberi berkas yang lebar, dan bukaan dengan tepi yang tajam memberi lobus samping yang besar. ¦ **What it means.** That integral is the [Fourier transform](#/signals/lessons/transformasi-fourier) of $E(x)$, with $k\sin\theta$ as its frequency. So a narrow aperture gives a wide beam, and an aperture with sharp edges gives large sidelobes.
. **Batas berlakunya:** lebih dekat dari $\frac{2D^2}\lambda$ suku kuadratnya harus ikut dihitung. Itu disebut difraksi Fresnel. Sebuah lensa memindahkan pola medan jauh ke titik apinya, sehingga pola itu bisa dilihat dari dekat. ¦ **Where it stops:** closer than $\frac{2D^2}\lambda$ the quadratic term must be included. That is called Fresnel diffraction. A lens moves the far-field pattern to its focus, so that it can be seen from nearby.
}
: Lobus samping ¦ Sidelobe :: berkas-berkas lemah di samping berkas utama. Kekuatannya dinyatakan dalam dB terhadap puncak berkas utama. ¦ the weak beams beside the main beam. Their strength is given in dB relative to the peak of the main beam.
. Tabel ini memberi lebar berkas utama, diukur di antara titik-titik setengah dayanya, dan lobus samping yang terkuat untuk tiga bukaan. ¦ This table gives the width of the main beam, measured between its half-power points, and the strongest sidelobe for three apertures.
| Bukaan ¦ Aperture | Lebar setengah daya ¦ Half-power width | Lobus samping ¦ Sidelobe |
| Celah dengan medan seragam ¦ Slit with a uniform field | $0.886\frac\lambda D$ | $-13.3$ dB |
| Celah dengan medan kosinus ¦ Slit with a cosine field | $1.189\frac\lambda D$ | $-23.0$ dB |
| Lingkaran dengan medan seragam ¦ Circle with a uniform field | $1.03\frac\lambda D$ | $-17.6$ dB |
{= Teleskop Hubble punya cermin 2.4 m. Seberapa kecil benda yang bisa dibedakannya di bulan dengan cahaya 550 nm? ¦ The Hubble telescope has a 2.4 m mirror. How small a detail can it make out on the Moon in light of 550 nm?
. **Sudutnya.** Dua titik masih bisa dibedakan kalau puncak yang satu jatuh di nol pertama yang lain. Untuk lingkaran seragam nol itu di $\frac{1.22\lambda}{D} = 2.8\cdot10^{-7}$ rad. ¦ **The angle.** Two points can still be told apart if the peak of one falls on the first zero of the other. For a uniform circle that zero is at $\frac{1.22\lambda}{D} = 2.8\cdot10^{-7}$ rad.
. **Hasil.** Di jarak 384 000 km ini sama dengan 107 m. Bendera Apollo jadi tidak mungkin terlihat, sebagus apa pun kameranya. ¦ **Result.** At a distance of 384,000 km this is 107 m. So the Apollo flag cannot be seen, however good the camera is.
}
# Penguatan terbesar ¦ The greatest gain
{! Bukaan seluas $A$ punya [penguatan](#/physics/lessons/eg-antena) paling besar $G = \frac{4\pi A}{\lambda^2}$, dan nilai itu hanya tercapai kalau medannya seragam. ¦ An aperture of area $A$ has a [gain](#/physics/lessons/eg-antena) of at most $G = \frac{4\pi A}{\lambda^2}$, and that value is reached only with a uniform field.
. **Asumsi:** bukaannya besar dibandingkan $\lambda$, dan fase medannya paling banyak berubah linear. ¦ **Assumption:** the aperture is large compared with $\lambda$, and the phase of its field varies at most linearly.
. **Langkah 1: medan dan daya.** Tepat di depan, pada jarak $r$, medannya $\frac{1}{\lambda r}\left|\iint E\,dA\right|$. Daya yang lewat di bukaan $\iint\frac{|E|^2}{2\eta_0}dA$. ¦ **Step 1: field and power.** Straight ahead at distance $r$ the field is $\frac{1}{\lambda r}\left|\iint E\,dA\right|$. The power passing through the aperture is $\iint\frac{|E|^2}{2\eta_0}dA$.
. **Langkah 2: masukkan ke definisi penguatan.** Dengan $S$ kerapatan daya di depan: ¦ **Step 2: insert into the definition of gain.** With $S$ the power density straight ahead:
= G = \frac{4\pi r^2S}{P} = \frac{4\pi}{\lambda^2}\cdot\frac{\left|\iint E\,dA\right|^2}{\iint|E|^2dA} \le \frac{4\pi A}{\lambda^2}
. **Langkah 3: ketaksamaannya.** Ini ketaksamaan Cauchy-Schwarz, $\left|\iint E\cdot1\,dA\right|^2\le\iint|E|^2dA\cdot\iint1\,dA$. Tanda sama dengan hanya berlaku kalau $E$ konstan. $\blacksquare$ ¦ **Step 3: the inequality.** This is the Cauchy–Schwarz inequality, $\left|\iint E\cdot1\,dA\right|^2\le\iint|E|^2dA\cdot\iint1\,dA$. Equality holds only if $E$ is constant. $\blacksquare$
. **Artinya.** Perbandingan $G$ dengan nilai terbesarnya disebut **efisiensi bukaan**. Hasil ini cocok dengan $A_e = \frac{\lambda^2}{4\pi}G$: bukaan yang seragam menangkap daya dengan seluruh luasnya. ¦ **What it means.** The ratio of $G$ to its greatest value is called the **aperture efficiency**. The result agrees with $A_e = \frac{\lambda^2}{4\pi}G$: a uniform aperture catches power with its whole area.
. **Batas berlakunya:** secara teori antena yang kecil bisa melampaui $\frac{4\pi A}{\lambda^2}$, dengan arus yang sangat besar dan berlawanan arah. Di antena yang nyata rugi menghapus keuntungan itu. ¦ **Where it stops:** in theory a small antenna can exceed $\frac{4\pi A}{\lambda^2}$, with very large currents in opposite directions. In real antennas loss wipes out that advantage.
}
{= Sebuah celah diberi medan $\cos\frac{\pi x}{D}$, yang nol di kedua tepinya. Berapa efisiensinya dibandingkan medan seragam, dan mengapa kita mau memakainya? ¦ A slit is given the field $\cos\frac{\pi x}{D}$, which is zero at both edges. What is its efficiency compared with a uniform field, and why would we want it?
. **Efisiensinya.** $\frac{\left(\int\cos\right)^2}{D\int\cos^2} = \frac{(2D/\pi)^2}{D\cdot D/2} = \frac{8}{\pi^2} = 81\%$, yaitu rugi 0.9 dB. ¦ **The efficiency.** It is $\frac{\left(\int\cos\right)^2}{D\int\cos^2} = \frac{(2D/\pi)^2}{D\cdot D/2} = \frac{8}{\pi^2} = 81\%$, a loss of 0.9 dB.
. **Keuntungannya.** Lobus sampingnya turun dari $-13$ ke $-23$ dB. Radar memakainya supaya pantulan yang kuat dari samping tidak disangka sasaran di depan. ¦ **The benefit.** The sidelobes fall from $-13$ to $-23$ dB. Radars use this so that strong echoes from the side are not mistaken for a target ahead.
}
& eg-bukaan Pola sebuah celah dengan medan $c + (1-c)\cos\frac{\pi x}{D}$, dalam dB. Geser $c$ dari 1 (seragam) ke 0 (kosinus). ¦ The pattern of a slit with field $c + (1-c)\cos\frac{\pi x}{D}$, in dB. Move $c$ from 1 (uniform) to 0 (cosine).
# Ringkasan ¦ Summary
| Hasil ¦ Result | Rumus ¦ Formula |
| Pola medan jauh ¦ Far-field pattern | $F(\theta)\propto\int E(x)e^{jkx\sin\theta}dx$ |
| Awal medan jauh ¦ Start of the far field | $r=\frac{2D^2}\lambda$ |
| Nol pertama lingkaran seragam ¦ First zero of a uniform circle | $\frac{1.22\lambda}D$ |
| Penguatan terbesar ¦ Greatest gain | $\frac{4\pi A}{\lambda^2}$ |
| Pelebaran berkas Gauss ¦ Spread of a Gaussian beam | $\theta=\frac\lambda{\pi w_0}$ |
# Tantangan ¦ Challenges
{ **Permukaan yang tidak rata (Ruze).** Permukaan sebuah piringan meleset secara acak dengan nilai rms $\epsilon$. Buktikan bahwa penguatannya berkurang dengan faktor $e^{-(4\pi\epsilon/\lambda)^2}$, dan cari ketelitian yang dibutuhkan supaya ruginya 1 dB. ¦ **An uneven surface (Ruze).** The surface of a dish is off by random errors with rms value $\epsilon$. Prove that its gain is reduced by the factor $e^{-(4\pi\epsilon/\lambda)^2}$, and find the accuracy needed for a loss of 1 dB.
. **Fasenya.** Gelombang menempuh galat itu dua kali, saat datang dan saat memantul, jadi galat fasenya $\phi = \frac{4\pi}{\lambda}$ kali galat permukaan. ¦ **The phase.** The wave covers the error twice, on arrival and on reflection, so the phase error is $\phi = \frac{4\pi}{\lambda}$ times the surface error.
. **Rata-ratanya.** Untuk galat Gauss di banyak petak yang bebas satu sama lain medan di depan dikalikan $\overline{e^{j\phi}} = e^{-\sigma^2/2}$, dengan $\sigma = \frac{4\pi\epsilon}{\lambda}$. Dayanya dikalikan kuadratnya, $e^{-\sigma^2}$. $\blacksquare$ ¦ **The average.** For Gaussian errors in many independent patches the field ahead is multiplied by $\overline{e^{j\phi}} = e^{-\sigma^2/2}$, with $\sigma = \frac{4\pi\epsilon}{\lambda}$. The power is multiplied by its square, $e^{-\sigma^2}$. $\blacksquare$
. **Hasil.** Rugi 1 dB berarti $\sigma^2 = 0.230$, jadi $\epsilon = \frac{\lambda}{26}$. Piringan 70 m di 8.4 GHz harus tepat sampai 1.4 mm. ¦ **Result.** A loss of 1 dB means $\sigma^2 = 0.230$, so $\epsilon = \frac{\lambda}{26}$. A 70 m dish at 8.4 GHz must be accurate to 1.4 mm.
}
{ **Pelat zona.** Gambar lingkaran-lingkaran dengan jari-jari $r_n = \sqrt{n\lambda f}$ dan hitamkan setiap cincin kedua. Buktikan bahwa pelat ini memfokuskan cahaya di jarak $f$. Kalau 10 cincin terbuka, berapa kali lebih terang fokusnya dibandingkan tanpa pelat? ¦ **The zone plate.** Draw circles of radius $r_n = \sqrt{n\lambda f}$ and blacken every other ring. Prove that this plate focuses light at a distance $f$. If 10 rings are open, how many times brighter is the focus than without the plate?
. **Jarak ke fokus.** $\sqrt{f^2+r_n^2} \approx f + \frac{r_n^2}{2f} = f + \frac{n\lambda}{2}$. Jadi cincin yang bertetangga berlawanan fase, dan luas semua cincin sama. Kalau setiap cincin kedua ditutup, sisanya semua sefase di fokus. $\blacksquare$ ¦ **Distance to the focus.** $\sqrt{f^2+r_n^2} \approx f + \frac{r_n^2}{2f} = f + \frac{n\lambda}{2}$. So neighbouring rings have opposite phase, and all rings have equal area. If every other ring is covered, the remaining ones are all in phase at the focus. $\blacksquare$
. **Terangnya.** Setiap cincin menyumbang $\pm2$ kali medan tanpa halangan, sebab deret $2 - 2 + 2 - \dots$ dengan suku yang perlahan mengecil berjumlah 1. Sepuluh cincin memberi medan 20 kali, jadi terangnya **400 kali**. ¦ **Its brightness.** Each ring contributes $\pm2$ times the unobstructed field, because the series $2 - 2 + 2 - \dots$ with slowly shrinking terms sums to 1. Ten rings give 20 times the field, so **400 times** the brightness.
. **Pemakaiannya.** Lensa untuk sinar X dibuat dengan cara ini, karena hampir tidak ada bahan yang membiaskan sinar X. ¦ **Its use.** Lenses for X-rays are made this way, because hardly any material refracts X-rays.
}
{ **Berkas Gauss.** Sebuah berkas berprofil $e^{-x^2/w_0^2}$ melebar di perjalanan. Buktikan bahwa setengah sudutnya $\frac{\lambda}{\pi w_0}$, dan bahwa tidak ada bentuk lain dengan hasil kali $\Delta x\,\Delta k_x$ yang lebih kecil. Sebesar apa titik sebuah laser pointer ($w_0 = 0.5$ mm, 650 nm) di dinding sejauh 100 m? ¦ **The Gaussian beam.** A beam with profile $e^{-x^2/w_0^2}$ spreads on its way. Prove that its half-angle is $\frac{\lambda}{\pi w_0}$, and that no other shape has a smaller product $\Delta x\,\Delta k_x$. How big is the spot of a laser pointer ($w_0 = 0.5$ mm, 650 nm) on a wall 100 m away?
. **Sudutnya.** Transformasi Fourier dari $e^{-x^2/w_0^2}$ adalah $e^{-k_x^2w_0^2/4}$. Nilainya turun menjadi $\frac1e$ di $k_x = \frac{2}{w_0}$, jadi $\theta = \frac{k_x}{k} = \frac{\lambda}{\pi w_0}$. ¦ **The angle.** The Fourier transform of $e^{-x^2/w_0^2}$ is $e^{-k_x^2w_0^2/4}$. It falls to $\frac1e$ at $k_x = \frac{2}{w_0}$, so $\theta = \frac{k_x}{k} = \frac{\lambda}{\pi w_0}$.
. **Batas bawahnya.** Hasil kali kedua lebar itu dibatasi oleh [ketidakpastian](#/quantum/lessons/ku-ketidakpastian), dan bentuk Gauss tepat mencapai batasnya. $\blacksquare$ ¦ **The lower bound.** The product of the two widths is limited by the [uncertainty principle](#/quantum/lessons/ku-ketidakpastian), and the Gaussian shape reaches the limit exactly. $\blacksquare$
. **Hasil.** $\theta = 0.414$ mrad, jadi jari-jarinya 4.1 cm di 100 m. Kalau berkasnya dilebarkan sepuluh kali dulu, titiknya di dinding malah lebih kecil. ¦ **Result.** $\theta = 0.414$ mrad, so its radius is 4.1 cm at 100 m. If the beam is first widened tenfold, the spot on the wall actually gets smaller.
}
? Diameter sebuah piringan digandakan. Naik berapa penguatannya? ¦ The diameter of a dish is doubled. By how much does its gain rise?
+ 6 dB
- 3 dB
- 12 dB
- 2 dB
^ Luasnya menjadi 4 kali, dan $10\log_{10}4=6$. ¦ Its area becomes 4 times as large, and $10\log_{10}4=6$.
? Bilangan $f/\#$ sebuah lensa adalah jarak fokusnya dibagi diameternya. Mengapa lensa ponsel yang kecil kabur di $f/8$ tetapi tajam di $f/2$? ¦ The $f/\#$ of a lens is its focal length divided by its diameter. Why is the small lens of a phone blurred at $f/8$ but sharp at $f/2$?
+ Titik fokusnya selebar kira-kira $\lambda\cdot f/\#$ ¦ Its focal spot is about $\lambda\cdot f/\#$ wide
- Cahaya yang masuk terlalu sedikit ¦ Too little light enters
- Ruang tajamnya terlalu dalam ¦ Its depth of field is too large
- Lensanya terbuat dari plastik ¦ The lens is made of plastic
^ Sudut $\frac\lambda D$ kali jarak fokus. Di $f/8$ hasilnya 4 sampai 5 µm, sedangkan satu piksel hanya 1 µm. ¦ The angle $\frac\lambda D$ times the focal length. At $f/8$ this is 4 to 5 µm, while one pixel is only 1 µm.
? Kira-kira di jarak berapa medan jauh sebuah piringan 3 m di 12 GHz mulai? ¦ At about what distance does the far field of a 3 m dish at 12 GHz begin?
+ 720 m
- 120 m
- 3 m
- 7 km
^ $\frac{2D^2}{\lambda}$ dengan $\lambda=2.5$ cm. ¦ $\frac{2D^2}{\lambda}$ with $\lambda=2.5$ cm.
? Apa harga yang harus dibayar untuk lobus samping yang rendah? ¦ What is the price of low sidelobes?
+ Berkas utama yang lebih lebar ¦ A wider main beam
- Daya yang lebih besar ¦ More power
- Panjang gelombang yang lebih pendek ¦ A shorter wavelength
- Tidak ada harganya ¦ There is no price
^ Ini sama dengan memilih jendela di [analisis spektrum](#/signals). ¦ This is the same as choosing a window in [spectral analysis](#/signals).
? Sebuah bukaan digeser 1 m ke samping. Apa yang terjadi dengan pola dayanya di kejauhan? ¦ An aperture is shifted 1 m sideways. What happens to its power pattern far away?
+ Polanya sama, dan hanya fasenya yang berubah ¦ The pattern is the same, and only its phase changes
- Polanya bergeser 1 m ¦ The pattern shifts by 1 m
- Polanya berputar ¦ The pattern rotates
- Polanya melebar ¦ The pattern widens
^ Geseran di $x$ menjadi faktor fase di transformasi Fourier. ¦ A shift in $x$ becomes a phase factor in the Fourier transform.
? Dua teleskop radio berjarak 1000 km dipakai bersama. Ketajamannya setara dengan piringan berdiameter berapa? ¦ Two radio telescopes 1000 km apart are used together. Their sharpness equals that of a dish of what diameter?
+ 1000 km
- 500 km
- Jumlah diameter keduanya ¦ The sum of both diameters
- Diameter satu teleskop ¦ The diameter of one telescope
^ Ketajamannya ditentukan oleh jarak yang terjauh. Kepekaannya tetap ditentukan oleh luas kedua piringan. ¦ Sharpness is set by the longest separation. Sensitivity is still set by the area of both dishes.
`),

lesson('eg-serat', 'eg-antena', 'Serat optik dan laser ¦ Optical fibres and lasers', 'Bab ini menjelaskan bagaimana sehelai kaca menuntun cahaya sejauh ribuan kilometer, dan kapan sebuah resonator dengan penguat mulai memancarkan cahaya laser. ¦ This chapter explains how a strand of glass guides light for thousands of kilometres, and when a resonator with an amplifier starts to emit laser light.', String.raw`
. Hampir semua data internet antarbenua berjalan sebagai cahaya di dalam kaca setipis rambut. Kaca itu tidak dilapisi cermin. Cahayanya tetap di dalam karena [pantulan total](#/physics/lessons/eg-fresnel). ¦ Almost all internet data between continents travels as light inside glass as thin as a hair. The glass has no mirror coating. The light stays inside because of [total reflection](#/physics/lessons/eg-fresnel).
: Serat optik ¦ Optical fibre :: benang kaca dengan **inti** berindeks bias $n_1$ yang dikelilingi **selubung** berindeks $n_2$, sedikit lebih kecil. Serat adalah [pandu gelombang](#/physics/lessons/eg-pandu) tanpa logam, dan medannya masuk sedikit ke selubung. ¦ a glass thread with a **core** of refractive index $n_1$ surrounded by a **cladding** of index $n_2$, slightly smaller. A fibre is a [waveguide](#/physics/lessons/eg-pandu) without metal, and its field reaches a little way into the cladding.
# Mode di sebuah lembaran ¦ Modes of a slab
. Untuk memahami serat kita mulai dari bentuk yang lebih mudah dihitung, yaitu lembaran datar. ¦ To understand a fibre we begin with a shape that is easier to compute, a flat slab.
: Bilangan $V$ ¦ The number $V$ :: $V = \frac{\pi d}{\lambda_0}\sqrt{n_1^2 - n_2^2}$ untuk lembaran setebal $d$. Bilangan tanpa satuan ini menggabungkan tebal, panjang gelombang dan beda indeks, dan menentukan banyaknya mode. ¦ $V = \frac{\pi d}{\lambda_0}\sqrt{n_1^2 - n_2^2}$ for a slab of thickness $d$. This number without a unit combines thickness, wavelength and index difference, and decides the number of modes.
{! Lembaran setebal $d$ berindeks $n_1$ di antara bahan berindeks $n_2 < n_1$ memandu $1 + \left\lfloor\frac{2V}{\pi}\right\rfloor$ mode TE. Jadi selalu ada paling sedikit satu mode. ¦ A slab of thickness $d$ and index $n_1$ between material of index $n_2 < n_1$ guides $1 + \left\lfloor\frac{2V}{\pi}\right\rfloor$ TE modes. So there is always at least one mode.
. **Asumsi:** bahannya tanpa rugi, lembarannya sangat lebar, dan $\vec E$ sejajar dengannya. Tanda $\lfloor\ \rfloor$ berarti pembulatan ke bawah. ¦ **Assumption:** the materials have no loss, the slab is very wide, and $\vec E$ is parallel to it. The sign $\lfloor\ \rfloor$ means rounding down.
. **Langkah 1: medannya.** Di dalam lembaran $E \propto \cos\kappa x$ atau $\sin\kappa x$, dan di luar $e^{-\gamma|x|}$. Kedua tetapan dihubungkan oleh persamaan gelombang: $\kappa^2 + \gamma^2 = \left(\frac{2\pi}{\lambda_0}\right)^2(n_1^2 - n_2^2)$. Dengan $u = \frac{\kappa d}{2}$ dan $w = \frac{\gamma d}{2}$ ini menjadi $u^2 + w^2 = V^2$. ¦ **Step 1: the field.** Inside the slab $E \propto \cos\kappa x$ or $\sin\kappa x$, and outside $e^{-\gamma|x|}$. The two constants are related by the wave equation: $\kappa^2 + \gamma^2 = \left(\frac{2\pi}{\lambda_0}\right)^2(n_1^2 - n_2^2)$. With $u = \frac{\kappa d}{2}$ and $w = \frac{\gamma d}{2}$ this becomes $u^2 + w^2 = V^2$.
. **Langkah 2: syarat batasnya.** $E$ dan $\frac{dE}{dx}$ harus kontinu di tepi. Ini memberi $w = u\tan u$ untuk mode yang genap dan $w = -u\cot u$ untuk yang ganjil. ¦ **Step 2: the boundary condition.** $E$ and $\frac{dE}{dx}$ must be continuous at the edge. This gives $w = u\tan u$ for even modes and $w = -u\cot u$ for odd ones.
. **Langkah 3: hitung perpotongannya.** Setiap selang $u$ selebar $\frac\pi2$ berisi tepat satu cabang yang naik dari 0 ke $\infty$. Lingkaran berjari-jari $V$ memotong cabang itu tepat sekali kalau cabangnya mulai sebelum $V$. $\blacksquare$ ¦ **Step 3: count the crossings.** Each interval of $u$ of width $\frac\pi2$ holds exactly one branch rising from 0 to $\infty$. The circle of radius $V$ crosses that branch exactly once if the branch starts before $V$. $\blacksquare$
. **Artinya.** Persamaannya sama persis dengan [sumur kuantum berhingga](#/quantum/lessons/ku-sumur). Daerah dengan $n$ yang besar berperan sebagai sumur tempat foton terperangkap. ¦ **What it means.** The equations are exactly those of the [finite quantum well](#/quantum/lessons/ku-sumur). The region of large $n$ acts as a well in which photons are trapped.
. **Batas berlakunya:** untuk serat yang bundar kosinus diganti fungsi Bessel. Di sana $V = \frac{2\pi a}{\lambda_0}\sqrt{n_1^2-n_2^2}$ dengan $a$ jari-jari inti, dan hanya ada satu mode kalau $V< 2.405$. ¦ **Where it stops:** for a round fibre the cosines become Bessel functions. There $V = \frac{2\pi a}{\lambda_0}\sqrt{n_1^2-n_2^2}$ with $a$ the core radius, and there is a single mode if $V< 2.405$.
}
& eg-serat-mode Kedua ruas syarat batas: lingkaran $u^2 + w^2 = V^2$ dan cabang-cabangnya. Setiap perpotongan adalah satu mode. Geser $V$. ¦ Both sides of the boundary condition: the circle $u^2 + w^2 = V^2$ and the branches. Each crossing is one mode. Move $V$.
{= Serat standar punya $n_1 = 1.4504$, $n_2 = 1.4447$ dan jari-jari inti 4.1 µm. Apakah serat ini hanya punya satu mode di 1550 nm, 1310 nm dan 850 nm? ¦ A standard fibre has $n_1 = 1.4504$, $n_2 = 1.4447$ and core radius 4.1 µm. Does it have a single mode at 1550 nm, 1310 nm and 850 nm?
. **Di 1550 nm.** $\sqrt{n_1^2 - n_2^2} = 0.1285$, jadi $V = 2.14<2.405$. Ya, satu mode. ¦ **At 1550 nm.** $\sqrt{n_1^2 - n_2^2} = 0.1285$, so $V = 2.14<2.405$. Yes, a single mode.
. **Di 1310 nm.** Batasnya di $\lambda = \frac{2\pi\cdot4.1\cdot0.1285}{2.405} = 1.376$ µm, dan 1310 nm sedikit di bawahnya. Jadi ada dua mode, tetapi yang kedua hampir tidak terikat dan hilang di tikungan. ¦ **At 1310 nm.** The limit is at $\lambda = \frac{2\pi\cdot4.1\cdot0.1285}{2.405} = 1.376$ µm, and 1310 nm is slightly below it. So there are two modes, but the second is barely bound and is lost in bends.
. **Di 850 nm.** $V$ jauh di atas 2.405, jadi ada beberapa mode. ¦ **At 850 nm.** $V$ is far above 2.405, so there are several modes.
}
# Rugi dan dispersi ¦ Loss and dispersion
. Rugi terendah kaca adalah 0.2 dB/km, di 1550 nm. Setelah 100 km masih tersisa 1% dari dayanya, sedangkan kabel koaksial kehilangan sebanyak itu dalam sekitar 100 m. ¦ The lowest loss of glass is 0.2 dB/km, at 1550 nm. After 100 km 1% of the power is still left, while a coaxial cable loses that much in about 100 m.
: Dispersi $D$ ¦ Dispersion $D$ :: laju cahaya di serat sedikit bergantung pada panjang gelombangnya, sehingga pulsa melebar di perjalanan sebesar $\Delta t = D L\,\Delta\lambda$. $L$ adalah panjang serat dan $\Delta\lambda$ lebar spektrum pulsanya. ¦ the speed of light in a fibre depends slightly on its wavelength, so a pulse spreads on the way by $\Delta t = D L\,\Delta\lambda$. $L$ is the length of the fibre and $\Delta\lambda$ the spectral width of the pulse.
. Pulsa yang melebar akhirnya bertumpuk dengan pulsa tetangganya. Karena itu dispersi, dan bukan rugi, sering membatasi laju bit. ¦ Spreading pulses finally overlap with their neighbours. That is why dispersion, rather than loss, often limits the bit rate.
# Syarat laser ¦ The laser condition
. Letakkan bahan yang menguatkan cahaya di antara dua cermin. Cahaya memantul bolak-balik dan menguat setiap kali lewat, tetapi sebagian bocor lewat cermin. Kapan cahayanya bertahan sendiri? ¦ Place a material that amplifies light between two mirrors. Light bounces back and forth and is amplified on every pass, but part of it leaks through the mirrors. When does the light sustain itself?
: Emisi terstimulasi ¦ Stimulated emission :: foton yang lewat memicu elektron yang tereksitasi untuk turun dan memancarkan foton kedua yang sama persis. Inilah asal penguatan $g$. ¦ a passing photon triggers an excited electron to drop and emit a second, identical photon. This is the origin of the gain $g$.
{! Laser mulai menyala saat penguatannya $g_{th} = \alpha + \frac{1}{2L}\ln\frac{1}{R_1R_2}$, di frekuensi $f_m = \frac{mc}{2nL}$. Di atas ambang penguatannya **tetap** $g_{th}$, dan semua arus tambahan menjadi cahaya. ¦ A laser starts when its gain is $g_{th} = \alpha + \frac{1}{2L}\ln\frac{1}{R_1R_2}$, at the frequencies $f_m = \frac{mc}{2nL}$. Above threshold the gain **stays** at $g_{th}$, and all extra current becomes light.
. **Asumsi:** rongganya sepanjang $L$ dengan indeks $n$, dan cerminnya memantulkan bagian daya $R_1$ dan $R_2$. Rugi di dalam $\alpha$ dan penguatan $g$ dihitung per panjang untuk daya. Semuanya dalam keadaan tunak, dan $m$ bilangan bulat. ¦ **Assumption:** the cavity has length $L$ and index $n$, and its mirrors reflect the power fractions $R_1$ and $R_2$. The internal loss $\alpha$ and gain $g$ are per length, for power. Everything is in a steady state, and $m$ is a whole number.
. **Langkah 1: satu bolak-balik.** Medannya harus kembali persis seperti semula: $\sqrt{R_1R_2}\,e^{(g-\alpha)L}e^{-2jknL} = 1$. Di sini $k=\frac{2\pi}{\lambda_0}$. Besarnya memberi $g_{th}$, dan fasenya $2knL = 2\pi m$ memberi frekuensinya. ¦ **Step 1: one round trip.** The field must return exactly as it was: $\sqrt{R_1R_2}\,e^{(g-\alpha)L}e^{-2jknL} = 1$. Here $k=\frac{2\pi}{\lambda_0}$. The size gives $g_{th}$, and the phase $2knL = 2\pi m$ gives the frequencies.
. **Langkah 2: mengapa $g$ tetap.** Kalau $g > g_{th}$ cahayanya tumbuh, memakai lebih banyak elektron tereksitasi, dan $g$ turun. Kalau $g < g_{th}$ cahayanya padam. Keseimbangannya tepat di $g = g_{th}$. ¦ **Step 2: why $g$ stays fixed.** If $g > g_{th}$ the light grows, uses up more excited electrons, and $g$ falls. If $g < g_{th}$ the light dies out. The balance is exactly at $g = g_{th}$.
. **Langkah 3: ke mana arus tambahannya.** Karena $g$ tetap, banyaknya elektron tereksitasi juga tetap. Setiap elektron tambahan harus keluar sebagai foton. $\blacksquare$ ¦ **Step 3: where the extra current goes.** Since $g$ is fixed, so is the number of excited electrons. Every extra electron must leave as a photon. $\blacksquare$
. **Artinya.** Laser adalah osilator dengan umpan balik. Syaratnya, penguatan satu putaran sama dengan 1, sama dengan yang di [kendali](#/signals/lessons/ko-nyquist), dan kejenuhan membuatnya stabil. ¦ **What it means.** A laser is an oscillator with feedback. Its condition, a loop gain of 1, is the same as in [control](#/signals/lessons/ko-nyquist), and saturation keeps it stable.
. **Batas berlakunya:** tepat di sekitar ambang emisi spontan membuat sudut kurvanya membulat. Kalau lasernya panas, $\alpha$ naik dan kurvanya melengkung ke bawah. ¦ **Where it stops:** right around threshold spontaneous emission rounds the corner of the curve. When the laser gets hot, $\alpha$ rises and the curve bends downwards.
}
{= Sebuah laser dioda punya $L = 300$ µm, $n = 3.6$ dan $\alpha = 10$ /cm. Kedua ujungnya permukaan kristal yang dibelah, dengan $R = 0.32$. Cari penguatan ambang, jarak mode di 850 nm, dan daya per ampere. ¦ A laser diode has $L = 300$ µm, $n = 3.6$ and $\alpha = 10$ /cm. Both ends are cleaved crystal facets with $R = 0.32$. Find the threshold gain, the mode spacing at 850 nm, and the power per ampere.
. **Penguatan ambang.** Rugi cerminnya $\frac{\ln(1/0.32)}{0.03\ \text{cm}} = 38$ /cm, jadi $g_{th} = 48$ /cm. Nilainya besar karena rongganya pendek. ¦ **Threshold gain.** The mirror loss is $\frac{\ln(1/0.32)}{0.03\ \text{cm}} = 38$ /cm, so $g_{th} = 48$ /cm. It is large because the cavity is short.
. **Jarak mode.** $\Delta\lambda = \frac{\lambda^2}{2nL} = 0.33$ nm. ¦ **Mode spacing.** The modes are $\Delta\lambda = \frac{\lambda^2}{2nL} = 0.33$ nm apart.
. **Daya per ampere.** Setiap elektron memberi satu foton 1.459 eV, dan bagian $\frac{38}{48}$ keluar lewat cermin. Jadi $1.459\cdot0.791 = 1.15$ W/A di atas ambang, dari kedua ujung bersama. ¦ **Power per ampere.** Each electron gives one photon of 1.459 eV, and the share $\frac{38}{48}$ leaves through the mirrors. So $1.459\cdot0.791 = 1.15$ W/A above threshold, from both ends together.
}
& eg-laser Daya keluar laser itu terhadap arus, dengan ambang 5 mA untuk setiap 48 /cm penguatan. Geser pantulan cerminnya. ¦ The output power of that laser against current, with a threshold of 5 mA for every 48 /cm of gain. Move the reflectance of its mirrors.
# Ringkasan ¦ Summary
| Besaran atau hasil ¦ Quantity or result | Rumus ¦ Formula |
| Banyaknya mode TE di lembaran ¦ Number of TE modes of a slab | $1+\left\lfloor\frac{2V}\pi\right\rfloor$ |
| Serat bundar dengan satu mode ¦ Round fibre with a single mode | $\frac{2\pi a}{\lambda_0}\sqrt{n_1^2-n_2^2}<2.405$ |
| Pelebaran pulsa ¦ Spreading of a pulse | $\Delta t=DL\,\Delta\lambda$ |
| Penguatan ambang ¦ Threshold gain | $g_{th}=\alpha+\frac1{2L}\ln\frac1{R_1R_2}$ |
| Frekuensi laser ¦ Laser frequencies | $f_m=\frac{mc}{2nL}$ |
# Tantangan ¦ Challenges
{ **Mengapa satu mode?** Di serat yang tebal, sinar yang lurus dan sinar yang memantul di sudut kritis menempuh jarak yang berbeda. Buktikan bahwa selisih waktu tibanya $\frac{Ln_1}{c}\cdot\frac{n_1-n_2}{n_2}$. Berapa laju bit terbesar lewat 1 km kalau $n_1 = 1.48$ dan $n_2 = 1.465$? ¦ **Why a single mode?** In a thick fibre the straight ray and the ray bouncing at the critical angle travel different distances. Prove that they arrive $\frac{Ln_1}{c}\cdot\frac{n_1-n_2}{n_2}$ apart. What is the highest bit rate over 1 km for $n_1 = 1.48$ and $n_2 = 1.465$?
. **Bukti.** Sinar yang miring menempuh $\frac{L}{\sin\theta_c} = L\frac{n_1}{n_2}$, sebab $\sin\theta_c=\frac{n_2}{n_1}$. Selisih waktunya $\frac{n_1}{c}\left(\frac{Ln_1}{n_2} - L\right)$. $\blacksquare$ ¦ **Proof.** The slanted ray covers $\frac{L}{\sin\theta_c} = L\frac{n_1}{n_2}$, because $\sin\theta_c=\frac{n_2}{n_1}$. The time difference is $\frac{n_1}{c}\left(\frac{Ln_1}{n_2} - L\right)$. $\blacksquare$
. **Hasil.** Selisihnya 50.6 ns, jadi laju bitnya sekitar 20 Mbit/s. ¦ **Result.** The difference is 50.6 ns, so the bit rate is about 20 Mbit/s.
. **Pembanding.** Serat satu mode di 1550 nm ($D = 17$ ps/nm/km, sumber selebar 0.1 nm) hanya melebarkan pulsa 1.7 ps per km, tiga puluh ribu kali lebih kecil. ¦ **For comparison.** A single-mode fibre at 1550 nm ($D = 17$ ps/nm/km, a source 0.1 nm wide) spreads pulses by only 1.7 ps per km, thirty thousand times less.
}
{ **Anggaran sebuah link.** Sebuah pemancar mengirim 0 dBm, dan penerimanya membutuhkan $-28$ dBm di 10 Gbit/s. Seratnya punya rugi 0.2 dB/km dan dispersi 17 ps/nm/km, dan spektrum sinyalnya selebar 0.08 nm. Pulsa boleh melebar 50 ps. Mana yang membatasi jaraknya, rugi atau dispersi? ¦ **A link budget.** A transmitter sends 0 dBm, and its receiver needs $-28$ dBm at 10 Gbit/s. The fibre has a loss of 0.2 dB/km and a dispersion of 17 ps/nm/km, and the spectrum of the signal is 0.08 nm wide. Pulses may spread by 50 ps. Which limits the distance, loss or dispersion?
. **Hasil.** Menurut rugi jaraknya $\frac{28}{0.2}=140$ km. Menurut dispersi hanya $\frac{50}{17\cdot0.08} = 37$ km. Jadi dispersi yang membatasi, jauh sebelum cahayanya terlalu lemah. ¦ **Result.** By loss the distance is $\frac{28}{0.2}=140$ km. By dispersion it is only $\frac{50}{17\cdot0.08} = 37$ km. So dispersion is the limit, long before the light gets too weak.
. **Cara mengatasinya.** Dispersi bersifat linear dan diketahui, jadi bisa dibalik dengan serat berdispersi negatif atau dengan [filter digital](#/signals) di penerima. Rugi diatasi dengan penguat dari serat berisi erbium kira-kira setiap 80 km. Kabel bawah laut dibangun seperti ini. ¦ **How it is overcome.** Dispersion is linear and known, so it can be undone with a fibre of negative dispersion or with [digital filters](#/signals) in the receiver. Loss is overcome with amplifiers made of erbium-doped fibre about every 80 km. Submarine cables are built like this.
}
{ **Kopler serat.** Dua inti serat yang berdekatan bertukar daya, karena ekor medannya saling bertumpuk. Daya di inti pertama berubah sebagai $\cos^2\kappa z$. Setelah 5 mm dayanya terbagi 50:50. Berapa $\kappa$, dan sepanjang apa supaya semua dayanya pindah? Mengapa kedua intinya harus sama? ¦ **A fibre coupler.** Two fibre cores close together exchange power, because the tails of their fields overlap. The power in the first core varies as $\cos^2\kappa z$. After 5 mm it is split 50:50. What is $\kappa$, and what length moves all the power across? Why must the two cores be identical?
. **Hasil.** $\kappa\cdot5\ \text{mm} = \frac\pi4$, jadi $\kappa = 157$ /m. Semua dayanya pindah di $\kappa z=\frac\pi2$, yaitu di 10 mm. ¦ **Result.** $\kappa\cdot5\ \text{mm} = \frac\pi4$, so $\kappa = 157$ /m. All of the power has moved at $\kappa z=\frac\pi2$, that is, at 10 mm.
. **Kalau intinya berbeda.** Persamaannya $\dot a_1 = -j\beta_1a_1 - j\kappa a_2$ dan pasangannya, dengan turunan terhadap $z$. Daya yang pindah paling banyak $\frac{\kappa^2}{\kappa^2 + (\Delta\beta/2)^2} < 1$, sebab sumbangan dari tempat yang berbeda tiba dengan fase yang berbeda. ¦ **If the cores differ.** The equations are $\dot a_1 = -j\beta_1a_1 - j\kappa a_2$ and its partner, with derivatives in $z$. At most $\frac{\kappa^2}{\kappa^2 + (\Delta\beta/2)^2} < 1$ of the power moves, because contributions from different places arrive with different phases.
. **Pemakaiannya.** Kalau $\Delta\beta$ diubah dengan tegangan, kopler ini menjadi saklar optik. ¦ **Its use.** If $\Delta\beta$ is changed with a voltage, this coupler becomes an optical switch.
}
? Lapisan silikon setebal 220 nm ($n = 3.48$) berada di dalam kaca ($n=1.44$). Berapa banyak mode TE-nya di 1550 nm? ¦ A silicon layer 220 nm thick ($n = 3.48$) lies inside glass ($n=1.44$). How many TE modes does it have at 1550 nm?
+ 1
- 2
- 0
- 3
^ $V = 1.41 < \frac\pi2$. Karena itu chip fotonik memakai silikon setebal 220 nm. ¦ $V = 1.41 < \frac\pi2$. That is why photonic chips use silicon 220 nm thick.
? Sebuah serat punya rugi 0.2 dB/km. Berapa bagian daya yang tersisa setelah 50 km? ¦ A fibre has a loss of 0.2 dB/km. What share of the power is left after 50 km?
+ 10%
- 50%
- 1%
- 80%
^ Rugi totalnya 10 dB, yaitu sepersepuluh. ¦ The total loss is 10 dB, a factor of ten.
? Sebuah laser bekerja jauh di atas ambang, dan arusnya digandakan. Apa yang terjadi dengan penguatannya? ¦ A laser runs far above threshold, and its current is doubled. What happens to its gain?
+ Tetap ¦ It stays the same
- Menjadi dua kali ¦ It doubles
- Menjadi setengah ¦ It halves
- Turun menjadi nol ¦ It drops to zero
^ Penguatannya tertahan di $g_{th}$. Yang bertambah hanya cahayanya. ¦ The gain is held at $g_{th}$. Only the light increases.
? Rongga sebuah laser dibuat dua kali lebih panjang dengan cermin yang sama. Apa yang terjadi dengan rugi cermin per panjang? ¦ The cavity of a laser is made twice as long with the same mirrors. What happens to the mirror loss per length?
+ Menjadi setengah ¦ It halves
- Menjadi dua kali ¦ It doubles
- Tetap ¦ It stays the same
- Menjadi seperempat ¦ It becomes a quarter
^ Rugi cerminnya $\frac{1}{2L}\ln\frac{1}{R_1R_2}$. ¦ The mirror loss is $\frac{1}{2L}\ln\frac{1}{R_1R_2}$.
? Mengapa selubung serat dibuat dari kaca, dan tidak cukup dengan udara? ¦ Why is the cladding of a fibre made of glass, and why is air not good enough?
+ Beda indeks yang kecil membuat inti yang cukup besar tetap punya satu mode ¦ A small index difference lets a reasonably large core keep a single mode
- Udara menyerap terlalu banyak cahaya ¦ Air absorbs too much light
- Pantulan total tidak terjadi di batas dengan udara ¦ Total reflection does not happen at a boundary with air
- Cahayanya berjalan lebih cepat dengan selubung kaca ¦ Light travels faster with a glass cladding
^ Dengan udara, inti yang hanya punya satu mode akan setipis setengah mikrometer. ¦ With air, a core with a single mode would be only half a micrometre thick.
? Sebuah serat 60 km punya $D = 17$ ps/nm/km, dan lebar spektrum sumbernya 0.2 nm. Berapa pulsanya melebar? ¦ A 60 km fibre has $D = 17$ ps/nm/km, and the spectral width of its source is 0.2 nm. By how much do pulses spread?
+ 204 ps
- 17 ps
- 1.02 ns
- 5.1 ns
^ $17\cdot60\cdot0.2$ ps. ¦ This is $17\cdot60\cdot0.2$ ps.
`),
];
