// Quantum physics 1, lessons 9 and 10: uncertainty, stationary states.
import { lesson } from '../notation.js';

export const FORMAL = [
lesson('ku-ketidakpastian', 'ku-formal', 'Prinsip ketidakpastian ¦ The uncertainty principle', 'Bukan soal alat ukur yang kasar, tapi teorema tentang dua operator yang nggak komut. ¦ Not about clumsy instruments, but a theorem about two operators that do not commute.', String.raw`
. Dua materi terakhir sudah memberi firasat: persempit posisi, momentumnya melebar. Sekarang kita buktikan batas tajamnya, dan kita pakai untuk menaksir ukuran atom tanpa menyelesaikan persamaan apa pun. ¦ The last two lessons gave the hint: squeeze position and momentum widens. Now we prove the sharp bound, and use it to estimate the size of an atom without solving any equation.
# Teoremanya ¦ The theorem
{! Untuk $\hat A,\hat B$ Hermitian: $\Delta A\,\Delta B\ge\frac12\left|\langle[\hat A,\hat B]\rangle\right|$. Khususnya $\Delta x\,\Delta p\ge\frac\hbar2$. ¦ For Hermitian $\hat A,\hat B$: $\Delta A\,\Delta B\ge\frac12\left|\langle[\hat A,\hat B]\rangle\right|$. In particular $\Delta x\,\Delta p\ge\frac\hbar2$.
. **Asumsi:** $\psi$ ternormalkan, dan $\hat A\hat B\psi$ serta $\hat B\hat A\psi$ ada artinya. ¦ **Assumption:** $\psi$ is normalised, and both $\hat A\hat B\psi$ and $\hat B\hat A\psi$ make sense.
. Ambil $f=(\hat A-\langle A\rangle)\psi$ dan $g=(\hat B-\langle B\rangle)\psi$. Maka $\lVert f\rVert=\Delta A$ dan $\lVert g\rVert=\Delta B$. Cauchy-Schwarz: ¦ Take $f=(\hat A-\langle A\rangle)\psi$ and $g=(\hat B-\langle B\rangle)\psi$. Then $\lVert f\rVert=\Delta A$ and $\lVert g\rVert=\Delta B$. Cauchy-Schwarz:
= \Delta A\,\Delta B\ge|\langle f,g\rangle|\ge|\mathrm{Im}\langle f,g\rangle|=\left|\frac{\langle f,g\rangle-\langle g,f\rangle}{2i}\right|=\frac12\left|\langle[\hat A,\hat B]\rangle\right|
. Langkah terakhir: konstanta $\langle A\rangle,\langle B\rangle$ hilang dari komutator. Untuk $[\hat x,\hat p]=i\hbar$ ruas kanan $\frac\hbar2$. $\blacksquare$ ¦ Last step: the constants $\langle A\rangle,\langle B\rangle$ drop out of the commutator. For $[\hat x,\hat p]=i\hbar$ the right side is $\frac\hbar2$. $\blacksquare$
. **Batas berlakunya:** ini tentang **sebaran** dari banyak salinan keadaan yang sama, bukan tentang gangguan alat ukur. Dan untuk sudut di lingkaran, $[\hat\varphi,\hat L_z]=i\hbar$ nggak boleh dipakai mentah-mentah: $\varphi\psi$ nggak periodik. ¦ **Where it stops:** this is about the **spread** over many copies of the same state, not about disturbance by an instrument. And for the angle on a circle $[\hat\varphi,\hat L_z]=i\hbar$ may not be used naively: $\varphi\psi$ is not periodic.
}
{! $\Delta x\,\Delta p=\frac\hbar2$ hanya untuk paket Gauss: $\psi=Ne^{ip_0x/\hbar}e^{-(x-x_0)^2/4\sigma^2}$. ¦ $\Delta x\,\Delta p=\frac\hbar2$ only for Gaussian packets: $\psi=Ne^{ip_0x/\hbar}e^{-(x-x_0)^2/4\sigma^2}$.
. **Asumsi:** kesamaan di **kedua** ketaksamaan bukti tadi. ¦ **Assumption:** equality in **both** inequalities of the proof above.
. Cauchy-Schwarz sama tepat kalau $g=cf$. Bagian real $\langle f,g\rangle=c\lVert f\rVert^2$ harus nol, jadi $c=i\gamma$ dengan $\gamma$ real. Itu persamaan diferensial: ¦ Cauchy-Schwarz is an equality exactly when $g=cf$. The real part of $\langle f,g\rangle=c\lVert f\rVert^2$ must vanish, so $c=i\gamma$ with real $\gamma$. That is a differential equation:
= \left(-i\hbar\frac{d}{dx}-p_0\right)\psi=i\gamma(x-x_0)\psi\ \Rightarrow\ \psi=Ne^{ip_0x/\hbar}e^{-\gamma(x-x_0)^2/2\hbar}
. Bisa dinormalkan hanya kalau $\gamma>0$. Dengan $\gamma=\frac{\hbar}{2\sigma^2}$, bentuknya persis di atas. $\blacksquare$ ¦ It is normalisable only for $\gamma>0$. With $\gamma=\frac{\hbar}{2\sigma^2}$ it has exactly the form above. $\blacksquare$
. **Batas berlakunya:** saat paket bebas melebar, $\gamma$ jadi kompleks, dan hasil kalinya naik di atas $\frac\hbar2$. Minimumnya cuma sesaat. ¦ **Where it stops:** as a free packet spreads, $\gamma$ becomes complex and the product rises above $\frac\hbar2$. The minimum lasts only an instant.
}
# Memakainya untuk menaksir ¦ Using it for estimates
{= Taksir jari-jari dan energi dasar hidrogen. ¦ Estimate the radius and the ground energy of hydrogen.
. Kalau elektron terkurung dalam $r$, momentumnya paling sedikit kira-kira $\frac\hbar r$: ¦ If the electron is confined within $r$, its momentum is at least about $\frac\hbar r$:
= E(r)\approx\frac{\hbar^2}{2mr^2}-\frac{ke^2}r,\qquad E'(r)=0\ \Rightarrow\ r=\frac{\hbar^2}{mke^2}=0.0529\ \text{nm},\quad E=-\frac{ke^2}{2r}=-13.6\ \text{eV}
. Tepatnya angka ini kebetulan yang beruntung (kita memilih konstanta 1), tapi skalanya bukan. Atom nggak runtuh karena mengecil itu **mahal**: energi kinetik naik $\frac1{r^2}$, untungnya cuma $\frac1r$. ¦ The exact match is a lucky choice (we took the constant to be 1), but the scale is not luck. Atoms do not collapse because shrinking is **expensive**: kinetic energy grows as $\frac1{r^2}$ while the gain is only $\frac1r$.
}
{= Elektron terkurung di inti atom ($\Delta x\approx2$ fm)? Uji dengan ketidakpastian. ¦ Could an electron be confined in a nucleus ($\Delta x\approx2$ fm)? Test it with uncertainty.
. $\Delta p\,c\ge\frac{\hbar c}{2\Delta x}=\frac{197.3}{4}=49$ MeV. Jauh di atas $mc^2=0.511$ MeV, jadi $E\approx pc\approx49$ MeV. ¦ $\Delta p\,c\ge\frac{\hbar c}{2\Delta x}=\frac{197.3}{4}=49$ MeV. That is far above $mc^2=0.511$ MeV, so $E\approx pc\approx49$ MeV.
. Elektron dari peluruhan beta cuma membawa beberapa MeV, dan tarikan Coulomb di jarak 2 fm cuma 0.7 MeV per proton. Jadi elektron beta nggak "tinggal" di inti. Ia dibuat saat peluruhan. ¦ Electrons from beta decay carry only a few MeV, and the Coulomb pull at 2 fm is only 0.7 MeV per proton. So beta electrons do not "live" in the nucleus. They are created in the decay.
}
# Energi dan waktu ¦ Energy and time
. $t$ bukan operator, jadi $\Delta E\,\Delta t\ge\frac\hbar2$ perlu makna yang jelas. Ambil besaran $\hat Q$ apa pun, dan definisikan $\Delta t$ sebagai waktu sampai $\langle Q\rangle$ bergeser sebesar $\Delta Q$. ¦ $t$ is no operator, so $\Delta E\,\Delta t\ge\frac\hbar2$ needs a clear meaning. Take any quantity $\hat Q$, and define $\Delta t$ as the time for $\langle Q\rangle$ to move by $\Delta Q$.
= \frac{d\langle Q\rangle}{dt}=\frac{1}{i\hbar}\langle[\hat Q,\hat H]\rangle\ \Rightarrow\ \Delta Q\,\Delta E\ge\frac\hbar2\left|\frac{d\langle Q\rangle}{dt}\right|\ \Rightarrow\ \Delta E\,\Delta t\ge\frac\hbar2
. Jadi: keadaan dengan energi yang hampir pasti berubah **lambat**. Umur atom yang tereksitasi 16 ns berarti garis spektrumnya punya lebar $\frac\hbar\tau\approx4\times10^{-8}$ eV, setipis apa pun spektrometermu. ¦ So: a state with almost definite energy changes **slowly**. An excited atom that lives 16 ns has a spectral line of width $\frac\hbar\tau\approx4\times10^{-8}$ eV, however fine your spectrometer.
# Tantangan ¦ Challenges
{ Buktikan energi dasar osilator $V=\frac12m\omega^2x^2$ paling sedikit $\frac{\hbar\omega}2$, untuk **semua** keadaan. ¦ Prove that the energy of the oscillator $V=\frac12m\omega^2x^2$ is at least $\frac{\hbar\omega}2$, for **every** state.
. $\langle p^2\rangle\ge(\Delta p)^2$ dan $\langle x^2\rangle\ge(\Delta x)^2$. Rata-rata aritmetik-geometrik: ¦ $\langle p^2\rangle\ge(\Delta p)^2$ and $\langle x^2\rangle\ge(\Delta x)^2$. By the arithmetic-geometric mean:
= \langle E\rangle\ge\frac{(\Delta p)^2}{2m}+\frac{m\omega^2(\Delta x)^2}2\ge\omega\,\Delta x\,\Delta p\ge\frac{\hbar\omega}2\quad\blacksquare
. Kesamaan butuh Gauss dengan $\sigma^2=\frac{\hbar}{2m\omega}$. Jadi ini sekaligus menemukan keadaan dasarnya. ¦ Equality needs a Gaussian with $\sigma^2=\frac{\hbar}{2m\omega}$. So this also finds the ground state.
}
{ Untuk $V=\lambda x^4$, taksir energi dasarnya dengan $\langle p^2\rangle\ge\frac{\hbar^2}{4s^2}$, $\langle x^2\rangle=s^2$, dan $\langle x^4\rangle\ge\langle x^2\rangle^2$. Beri batas bawah yang **pasti**. ¦ For $V=\lambda x^4$, estimate the ground energy using $\langle p^2\rangle\ge\frac{\hbar^2}{4s^2}$, $\langle x^2\rangle=s^2$, and $\langle x^4\rangle\ge\langle x^2\rangle^2$. Give a **rigorous** lower bound.
. $E\ge\frac{\hbar^2}{8ms^2}+\lambda s^4$. Turunannya nol di $s^6=\frac{\hbar^2}{16m\lambda}$, jadi $E\ge\frac{3}{16}\cdot16^{1/3}\left(\frac{\hbar^4\lambda}{m^2}\right)^{1/3}=0.472\left(\frac{\hbar^4\lambda}{m^2}\right)^{1/3}$. ¦ $E\ge\frac{\hbar^2}{8ms^2}+\lambda s^4$. The derivative vanishes at $s^6=\frac{\hbar^2}{16m\lambda}$, so $E\ge\frac{3}{16}\cdot16^{1/3}\left(\frac{\hbar^4\lambda}{m^2}\right)^{1/3}=0.472\left(\frac{\hbar^4\lambda}{m^2}\right)^{1/3}$.
. Nilai numeriknya 0.668: batasnya benar dan skalanya tepat. $\langle x^4\rangle\ge\langle x^2\rangle^2$ karena variansi $x^2$ nggak negatif. ¦ The numerical value is 0.668: the bound holds and the scaling is exact. $\langle x^4\rangle\ge\langle x^2\rangle^2$ because the variance of $x^2$ is not negative.
}
{ Pensil sepanjang 10 cm bermassa 5 g diseimbangkan di ujungnya. Paling lama berapa detik ia bisa berdiri menurut ketidakpastian? Anggap massanya di atas. ¦ A 10 cm pencil of mass 5 g is balanced on its tip. For how long at most can it stand, according to uncertainty? Treat its mass as being at the top.
. Sudutnya $\theta\approx Ae^{\Omega t}$ dengan $\Omega=\sqrt{\frac gl}=9.9$ s⁻¹ dan $A=\frac12\left(\theta_0+\frac{\dot\theta_0}\Omega\right)$. Batasnya $ml^2\,\theta_0\dot\theta_0\ge\frac\hbar2$, jadi $A\gtrsim\sqrt{\frac{\hbar}{2ml^2\Omega}}\approx3\times10^{-16}$. ¦ The angle is $\theta\approx Ae^{\Omega t}$ with $\Omega=\sqrt{\frac gl}=9.9$ s⁻¹ and $A=\frac12\left(\theta_0+\frac{\dot\theta_0}\Omega\right)$. The bound is $ml^2\,\theta_0\dot\theta_0\ge\frac\hbar2$, so $A\gtrsim\sqrt{\frac{\hbar}{2ml^2\Omega}}\approx3\times10^{-16}$.
. Jatuh saat $\theta\approx1$: $t\approx\frac{\ln(3\times10^{15})}{9.9}\approx3.6$ s. Mengejutkan pendeknya, karena logaritma menjinakkan angka $10^{-34}$. Di dunia nyata getaran udara menang jauh lebih dulu. ¦ It falls when $\theta\approx1$: $t\approx\frac{\ln(3\times10^{15})}{9.9}\approx3.6$ s. Surprisingly short, because the logarithm tames the $10^{-34}$. In the real world air and vibration win long before that.
}
? $\Delta x=0.1$ nm untuk elektron. $\Delta p$ paling sedikit? ¦ $\Delta x=0.1$ nm for an electron. The least $\Delta p$?
+ $\frac{\hbar}{0.2\text{ nm}}$
- $\frac{\hbar}{0.1\text{ nm}}$
- $\frac{h}{0.1\text{ nm}}$
- 0
^ $\frac{\hbar}{2\Delta x}$.
? Keadaan yang mencapai $\Delta x\Delta p=\frac\hbar2$? ¦ Which states reach $\Delta x\Delta p=\frac\hbar2$?
+ Hanya Gauss ¦ Only Gaussians
- Semua keadaan dasar ¦ All ground states
- Gelombang bidang ¦ Plane waves
- Nggak ada ¦ None
^ Dari syarat kesamaan. ¦ From the equality condition.
? Ukur $x$ di setengah salinan dan $p$ di setengah lainnya, dengan alat yang sempurna. $\Delta x\Delta p$? ¦ Measure $x$ on half the copies and $p$ on the other half, with perfect instruments. $\Delta x\Delta p$?
+ Tetap $\ge\frac\hbar2$ ¦ Still $\ge\frac\hbar2$
- 0
- Bergantung pada alatnya ¦ It depends on the instruments
- Bisa sekecil apa pun ¦ As small as you like
^ Ini sifat keadaannya, bukan alatnya. ¦ It is a property of the state, not of the instruments.
? $\Delta y\,\Delta p_x$ dibatasi oleh? ¦ What bounds $\Delta y\,\Delta p_x$?
+ Nggak ada batas ¦ Nothing
- $\frac\hbar2$
- $\hbar$
- $\frac h2$
^ $[\hat y,\hat p_x]=0$.
? Keadaan dengan $\Delta E=0$ berubah... ¦ A state with $\Delta E=0$ changes...
+ nggak sama sekali ¦ not at all
- sangat cepat ¦ very fast
- dengan periode $\frac hE$ yang bisa dilihat ¦ with a visible period $\frac hE$
- acak ¦ at random
^ $\Delta t=\infty$: keadaan stasioner. ¦ $\Delta t=\infty$: a stationary state.
? Pulsa laser 10 fs. Apa yang pasti benar? ¦ A 10 fs laser pulse. What is certain?
+ Warnanya lebar, puluhan meV ¦ Its colour is broad, tens of meV
- Warnanya sangat murni ¦ Its colour is very pure
- Isinya satu foton ¦ It holds one photon
- Ia bergerak lebih lambat ¦ It travels slower
^ $\Delta E\ge\frac{0.658\text{ eV fs}}{2\cdot10\text{ fs}}=33$ meV.
`),

lesson('ku-stasioner', 'ku-formal', 'Keadaan stasioner ¦ Stationary states', 'Uraikan ke keadaan energi, putar fasenya masing-masing, jumlahkan lagi. Itu seluruh dinamika kuantum. ¦ Expand in energy states, turn each phase, add again. That is all of quantum dynamics.', String.raw`
. $i\hbar\dot\psi=\hat H\psi$ linear dan orde satu. Resepnya sama seperti $\dot{\mathbf x}=A\mathbf x$: cari vektor eigennya, dan semuanya jadi eksponensial. ¦ $i\hbar\dot\psi=\hat H\psi$ is linear and first order. The recipe is that of $\dot{\mathbf x}=A\mathbf x$: find the eigenvectors, and everything becomes exponentials.
# Pemisahan variabel ¦ Separation of variables
{! Kalau $V$ nggak bergantung waktu, solusi berbentuk $\psi(x)f(t)$ pasti $\psi(x)e^{-iEt/\hbar}$ dengan $\hat H\psi=E\psi$, dan semua peluangnya diam. ¦ If $V$ does not depend on time, solutions of the form $\psi(x)f(t)$ must be $\psi(x)e^{-iEt/\hbar}$ with $\hat H\psi=E\psi$, and all their probabilities stand still.
. **Asumsi:** $V=V(x)$, dan $\psi$ bisa dinormalkan (jadi $E$ real). ¦ **Assumption:** $V=V(x)$, and $\psi$ is normalisable (so $E$ is real).
= i\hbar\frac{\dot f}{f}=\frac{\hat H\psi}{\psi}
. Kiri hanya fungsi $t$, kanan hanya fungsi $x$: keduanya konstanta $E$. Jadi $f=e^{-iEt/\hbar}$. Untuk operator $\hat Q$ apa pun tanpa waktu, $\langle\psi e^{-iEt/\hbar},\hat Q\psi e^{-iEt/\hbar}\rangle=\langle\psi,\hat Q\psi\rangle$: tetap. $\blacksquare$ ¦ The left depends only on $t$, the right only on $x$: both equal a constant $E$. So $f=e^{-iEt/\hbar}$. For any time-independent $\hat Q$, $\langle\psi e^{-iEt/\hbar},\hat Q\psi e^{-iEt/\hbar}\rangle=\langle\psi,\hat Q\psi\rangle$: constant. $\blacksquare$
. **Batas berlakunya:** jumlah dua keadaan stasioner **bukan** stasioner. Gerak di dunia kuantum selalu datang dari beda energi. ¦ **Where it stops:** a sum of two stationary states is **not** stationary. Motion in the quantum world always comes from energy differences.
}
. Solusi umumnya: ¦ The general solution:
= \Psi(x,t)=\sum_nc_n\psi_n(x)e^{-iE_nt/\hbar},\qquad c_n=\langle\psi_n,\Psi(x,0)\rangle
{= Kotak: $\Psi(x,0)=\frac{1}{\sqrt2}(\psi_1+\psi_2)$. Bagaimana $\langle x\rangle$ bergerak? Hitung periodenya untuk elektron di kotak 1 nm. ¦ A box: $\Psi(x,0)=\frac{1}{\sqrt2}(\psi_1+\psi_2)$. How does $\langle x\rangle$ move? Find the period for an electron in a 1 nm box.
= \langle x\rangle=\frac a2+\langle\psi_1,x\psi_2\rangle\cos\frac{(E_2-E_1)t}\hbar=\frac a2-\frac{16a}{9\pi^2}\cos\omega t
. $\frac{16}{9\pi^2}=0.180$. $E_1=\frac{h^2}{8ma^2}=0.376$ eV, jadi $E_2-E_1=1.128$ eV dan $T=\frac{h}{1.128\text{ eV}}=3.67$ fs. Muatan yang bolak-balik ini memancarkan cahaya dengan frekuensi **beda** energinya: syarat Bohr. ¦ $\frac{16}{9\pi^2}=0.180$. $E_1=\frac{h^2}{8ma^2}=0.376$ eV, so $E_2-E_1=1.128$ eV and $T=\frac{h}{1.128\text{ eV}}=3.67$ fs. This sloshing charge radiates at the **difference** frequency: Bohr's condition.
}
# Batas dan keunikan ¦ Bounds and uniqueness
{! Setiap keadaan terikat punya $E>\min V$, dan di satu dimensi setiap energi terikat hanya punya **satu** keadaan. ¦ Every bound state has $E>\min V$, and in one dimension each bound energy has just **one** state.
. **Asumsi:** $V$ real dan berhingga, $\psi\to0$ di tak hingga, dengan $\psi'$ terbatas. ¦ **Assumption:** $V$ is real and finite, $\psi\to0$ at infinity, with $\psi'$ bounded.
. $E=\langle T\rangle+\langle V\rangle=\frac{\hbar^2}{2m}\int|\psi'|^2+\int V|\psi|^2$. Suku pertama positif (nol hanya untuk $\psi$ konstan, yang nggak bisa dinormalkan), suku kedua paling sedikit $\min V$. ¦ $E=\langle T\rangle+\langle V\rangle=\frac{\hbar^2}{2m}\int|\psi'|^2+\int V|\psi|^2$. The first term is positive (zero only for constant $\psi$, which is not normalisable), the second is at least $\min V$.
. Untuk $\psi_1,\psi_2$ dengan $E$ sama: $\psi_1''\psi_2-\psi_2''\psi_1=0$, jadi Wronskian $W=\psi_1'\psi_2-\psi_2'\psi_1$ konstan. Di tak hingga $W=0$. Jadi $\frac{\psi_1'}{\psi_1}=\frac{\psi_2'}{\psi_2}$, dan $\psi_1=c\psi_2$. $\blacksquare$ ¦ For $\psi_1,\psi_2$ with the same $E$: $\psi_1''\psi_2-\psi_2''\psi_1=0$, so the Wronskian $W=\psi_1'\psi_2-\psi_2'\psi_1$ is constant. At infinity $W=0$. So $\frac{\psi_1'}{\psi_1}=\frac{\psi_2'}{\psi_2}$, and $\psi_1=c\psi_2$. $\blacksquare$
. Akibatnya $\psi$ bisa dipilih real, dan kalau $V$ simetris setiap keadaan terikat genap atau ganjil. ¦ Consequently $\psi$ can be chosen real, and for symmetric $V$ every bound state is even or odd.
. **Batas berlakunya:** di lingkaran atau di dua dimensi, dua keadaan boleh berbagi energi. Partikel bebas juga: $e^{ikx}$ dan $e^{-ikx}$. ¦ **Where it stops:** on a ring or in two dimensions two states may share an energy. So may a free particle: $e^{ikx}$ and $e^{-ikx}$.
}
{= Mana yang mungkin jadi keadaan dasar: $\psi=Ne^{-x^4}$? Cari $V$-nya. ¦ Could $\psi=Ne^{-x^4}$ be a ground state? Find its $V$.
. Balik persamaannya: $V-E=\frac{\hbar^2}{2m}\frac{\psi''}\psi=\frac{\hbar^2}{2m}(16x^6-12x^2)$. ¦ Turn the equation around: $V-E=\frac{\hbar^2}{2m}\frac{\psi''}\psi=\frac{\hbar^2}{2m}(16x^6-12x^2)$.
. Sumur ganda. $\psi$ nggak punya simpul, jadi ini keadaan dasarnya (materi teorema simpul). Setiap fungsi positif yang mulus dan bisa dinormalkan adalah keadaan dasar **suatu** potensial. ¦ A double well. $\psi$ has no node, so it is the ground state (see the node theorem). Every smooth positive normalisable function is the ground state of **some** potential.
}
# Tantangan ¦ Challenges
{ Buktikan bahwa keadaan apa pun di kotak kembali **persis** ke bentuk semula setelah $T=\frac{4ma^2}{\pi\hbar}$. Apa yang terjadi di $\frac T2$? ¦ Prove that any state in a box returns **exactly** to its original form after $T=\frac{4ma^2}{\pi\hbar}$. What happens at $\frac T2$?
. $E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}$, jadi $\frac{E_nT}\hbar=2\pi n^2$: semua fase kembali ke 1. $\blacksquare$ ¦ $E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}$, so $\frac{E_nT}\hbar=2\pi n^2$: every phase returns to 1. $\blacksquare$
. Di $\frac T2$ fasenya $e^{-i\pi n^2}=(-1)^n$. Karena $\psi_n(a-x)=(-1)^{n+1}\psi_n(x)$, hasilnya $-\Psi(a-x,0)$: bayangan cermin. Paket yang mulai di kiri muncul utuh di kanan. ¦ At $\frac T2$ the phases are $e^{-i\pi n^2}=(-1)^n$. As $\psi_n(a-x)=(-1)^{n+1}\psi_n(x)$, the result is $-\Psi(a-x,0)$: the mirror image. A packet that began on the left appears whole on the right.
}
{ Buktikan peluang $P(t)=|\langle\Psi(0),\Psi(t)\rangle|^2$ turun seperti $1-\left(\frac{\Delta E\,t}\hbar\right)^2$ di awal. Apa akibatnya kalau sistemnya diukur $N$ kali dalam waktu $t$? ¦ Prove that $P(t)=|\langle\Psi(0),\Psi(t)\rangle|^2$ falls at first like $1-\left(\frac{\Delta E\,t}\hbar\right)^2$. What follows if the system is measured $N$ times within the time $t$?
. $\langle\Psi(0),\Psi(t)\rangle=\sum|c_n|^2e^{-iE_nt/\hbar}\approx1-\frac{i\langle E\rangle t}\hbar-\frac{\langle E^2\rangle t^2}{2\hbar^2}$. Kuadratnya $1-\frac{(\langle E^2\rangle-\langle E\rangle^2)t^2}{\hbar^2}$. $\blacksquare$ ¦ $\langle\Psi(0),\Psi(t)\rangle=\sum|c_n|^2e^{-iE_nt/\hbar}\approx1-\frac{i\langle E\rangle t}\hbar-\frac{\langle E^2\rangle t^2}{2\hbar^2}$. Its square is $1-\frac{(\langle E^2\rangle-\langle E\rangle^2)t^2}{\hbar^2}$. $\blacksquare$
. Dengan $N$ pengukuran: $\left(1-\frac{(\Delta E\,t)^2}{\hbar^2N^2}\right)^N\to1$. Sistem yang terus dilihat nggak bergerak: efek Zeno kuantum, sudah diamati pada ion terperangkap. ¦ With $N$ measurements: $\left(1-\frac{(\Delta E\,t)^2}{\hbar^2N^2}\right)^N\to1$. A watched system does not move: the quantum Zeno effect, observed with trapped ions.
}
{ Partikel di lingkaran keliling $L$. Cari energinya dan degenerasinya. Lalu masukkan fluks magnet $\Phi$ lewat lubangnya: $\hat p\to\hat p-\frac{q\Phi}L$. Apa yang terjadi? ¦ A particle on a ring of circumference $L$. Find the energies and degeneracies. Then thread a magnetic flux $\Phi$ through the hole: $\hat p\to\hat p-\frac{q\Phi}L$. What happens?
. $\psi=\frac{1}{\sqrt L}e^{2\pi inx/L}$, $E_n=\frac{h^2n^2}{2mL^2}$: $n=0$ tunggal, sisanya ganda ($\pm n$). Dengan fluks $E_n=\frac{h^2}{2mL^2}\left(n-\frac{\Phi}{h/q}\right)^2$. ¦ $\psi=\frac{1}{\sqrt L}e^{2\pi inx/L}$, $E_n=\frac{h^2n^2}{2mL^2}$: $n=0$ is single, the rest double ($\pm n$). With flux $E_n=\frac{h^2}{2mL^2}\left(n-\frac{\Phi}{h/q}\right)^2$.
. Energinya berubah walau medan magnet **nol di tempat partikelnya**, dan periodik di $\Phi$ dengan periode $\frac hq$: efek Aharonov-Bohm. Di cincin superkonduktor $q=2e$, dan periode itu dasar SQUID. ¦ The energy changes although the magnetic field is **zero where the particle is**, and it is periodic in $\Phi$ with period $\frac hq$: the Aharonov-Bohm effect. In superconducting rings $q=2e$, and that period is what a SQUID uses.
}
? $\Psi=\psi_3e^{-iE_3t/\hbar}$. $|\Psi|^2$ terhadap waktu? ¦ $\Psi=\psi_3e^{-iE_3t/\hbar}$. $|\Psi|^2$ in time?
+ Tetap ¦ Constant
- Berosilasi dengan $\frac{E_3}\hbar$ ¦ Oscillates at $\frac{E_3}\hbar$
- Meluruh ¦ Decays
- Bergerak ¦ Moves
^ Fasenya hilang saat dikuadratkan. ¦ The phase vanishes on squaring.
? Superposisi $E_1$ dan $E_4$ di kotak ($E_n=n^2E_1$). Frekuensi sudut geraknya? ¦ A superposition of $E_1$ and $E_4$ in a box ($E_n=n^2E_1$). The angular frequency of its motion?
+ $\frac{15E_1}\hbar$
- $\frac{17E_1}\hbar$
- $\frac{3E_1}\hbar$
- $\frac{16E_1}\hbar$
^ $E_4-E_1$.
? $V$ digeser naik sebesar konstanta $C$. Yang terukur berubah? ¦ $V$ is raised by a constant $C$. What measurable thing changes?
+ Nggak ada, selain titik nol energi ¦ Nothing but the zero of energy
- Semua frekuensi gerak ¦ All frequencies of motion
- $|\Psi|^2$
- Momentum
^ Fase bersama $e^{-iCt/\hbar}$. ¦ A common phase $e^{-iCt/\hbar}$.
? $V(x)\ge2$ eV di mana-mana. Energi terikat yang **mustahil**? ¦ $V(x)\ge2$ eV everywhere. Which bound energy is **impossible**?
+ 1.9 eV
- 2.1 eV
- 5 eV
- 100 eV
^ $E>\min V$.
? $\Psi=\frac{1}{\sqrt2}(\psi_1+\psi_2)$. $\langle E\rangle$ terhadap waktu? ¦ $\Psi=\frac{1}{\sqrt2}(\psi_1+\psi_2)$. $\langle E\rangle$ in time?
+ Tetap ¦ Constant
- Berosilasi ¦ Oscillates
- Turun ke $E_1$ ¦ Falls to $E_1$
- Naik ¦ Rises
^ $|c_n|^2$ nggak berubah: energi kekal. ¦ $|c_n|^2$ does not change: energy is conserved.
? $V$ simetris di satu dimensi. Keadaan terikatnya? ¦ $V$ is symmetric in one dimension. Its bound states?
+ Genap atau ganjil ¦ Even or odd
- Semua genap ¦ All even
- Selalu berpasangan degenerat ¦ Always in degenerate pairs
- Nggak punya simetri ¦ Without symmetry
^ $\psi(-x)$ punya energi yang sama, jadi $\psi(-x)=\pm\psi(x)$. ¦ $\psi(-x)$ has the same energy, so $\psi(-x)=\pm\psi(x)$.
`),
];
