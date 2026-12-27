// Quantum physics 2, lessons 1 to 4: variational principle, Stern-Gerlach, complex vector spaces, operators.
import { lesson } from '../notation.js';

export const SP_STATES = [
lesson('sp-variasi', 'sp-keadaan', 'Prinsip variasi ¦ The variational principle', 'Tebakan yang jelek pun memberi batas yang pasti. Tebakan yang lumayan memberi jawaban yang bagus. ¦ Even a poor guess gives a rigorous bound. A decent guess gives a good answer.', String.raw`
. Hampir nggak ada persamaan Schrödinger yang bisa diselesaikan tepat. Kabar baiknya: energi dasar adalah **minimum**, dan minimum bisa dikejar dari atas dengan tebakan. Hampir semua kimia komputasi berdiri di atas satu ketaksamaan ini. ¦ Hardly any Schrödinger equation can be solved exactly. The good news: the ground energy is a **minimum**, and a minimum can be approached from above by guessing. Nearly all of computational chemistry stands on this one inequality.
# Batas atas dari tebakan apa pun ¦ An upper bound from any guess
{! Untuk $\psi$ apa pun, $E[\psi]=\frac{\langle\psi,\hat H\psi\rangle}{\langle\psi,\psi\rangle}\ge E_0$. Kalau tebakannya meleset sebesar $\epsilon$, energinya cuma meleset sebesar $\epsilon^2$. ¦ For any $\psi$, $E[\psi]=\frac{\langle\psi,\hat H\psi\rangle}{\langle\psi,\psi\rangle}\ge E_0$. If the guess is off by $\epsilon$, the energy is off by only $\epsilon^2$.
. **Asumsi:** $\hat H$ Hermitian, punya energi terendah $E_0$, dan keadaan eigennya $\psi_n$ membentuk basis. ¦ **Assumption:** $\hat H$ is Hermitian, has a lowest energy $E_0$, and its eigenstates $\psi_n$ form a basis.
. Uraikan $\psi=\sum c_n\psi_n$ dengan $\sum|c_n|^2=1$. Maka $E[\psi]-E_0=\sum_n|c_n|^2(E_n-E_0)\ge0$: tiap sukunya nggak negatif. ¦ Expand $\psi=\sum c_n\psi_n$ with $\sum|c_n|^2=1$. Then $E[\psi]-E_0=\sum_n|c_n|^2(E_n-E_0)\ge0$: every term is non-negative.
. Tulis $\psi=\frac{\psi_0+\epsilon\chi}{\sqrt{1+\epsilon^2}}$ dengan $\chi\perp\psi_0$ ternormalkan. Suku silang $\langle\psi_0,\hat H\chi\rangle=E_0\langle\psi_0,\chi\rangle$ nol, jadi ¦ Write $\psi=\frac{\psi_0+\epsilon\chi}{\sqrt{1+\epsilon^2}}$ with $\chi\perp\psi_0$ normalised. The cross term $\langle\psi_0,\hat H\chi\rangle=E_0\langle\psi_0,\chi\rangle$ vanishes, so
= E[\psi]-E_0=\frac{\epsilon^2}{1+\epsilon^2}\left(\langle\chi,\hat H\chi\rangle-E_0\right)\qquad\blacksquare
. **Batas berlakunya:** energinya bagus nggak berarti fungsinya bagus. Tebakan yang meleset 10% bisa memberi energi yang meleset 1%, tapi besaran lain (misalnya $\langle x^4\rangle$, atau peluang jauh di ekor) tetap meleset sekitar 10%. ¦ **Where it stops:** a good energy does not mean a good function. A guess that is 10% off may give an energy 1% off, while other quantities (such as $\langle x^4\rangle$, or the chance far out in the tail) are still about 10% off.
}
{= Osilator kuartik $V=\lambda x^4$. Tebak Gauss selebar $\Delta x=s$, dan bandingkan dengan nilai tepatnya. ¦ The quartic oscillator $V=\lambda x^4$. Guess a Gaussian of width $\Delta x=s$, and compare with the exact value.
. Untuk Gauss, $\langle p^2\rangle=\frac{\hbar^2}{4s^2}$ dan $\langle x^4\rangle=3s^4$: ¦ For a Gaussian $\langle p^2\rangle=\frac{\hbar^2}{4s^2}$ and $\langle x^4\rangle=3s^4$:
= E(s)=\frac{\hbar^2}{8ms^2}+3\lambda s^4,\qquad E'=0:\ s^6=\frac{\hbar^2}{48m\lambda},\qquad E=0.681\left(\frac{\hbar^4\lambda}{m^2}\right)^{1/3}
. Nilai tepatnya 0.668: meleset 2% dari satu parameter. Dengan batas bawah 0.472 dari [prinsip ketidakpastian](#/quantum/lessons/ku-ketidakpastian), energinya terjepit dari dua sisi tanpa menyelesaikan persamaan apa pun. ¦ The exact value is 0.668: 2% off with a single parameter. With the lower bound 0.472 from the [uncertainty principle](#/quantum/lessons/ku-ketidakpastian), the energy is trapped from both sides without solving any equation.
}
& sp-tebak Energi tebakan Gauss untuk $V=\frac12x^2+\lambda x^4$ terhadap lebarnya. Garis putus: energi yang tepat. Kurvanya nggak pernah menembusnya. ¦ The energy of a Gaussian guess for $V=\frac12x^2+\lambda x^4$ against its width. Dashed: the exact energy. The curve never crosses it.
# Atom yang nggak bisa diselesaikan ¦ An atom nobody can solve
{= Helium: dua elektron, inti $Z=2$. Tebak tiap elektron ada di keadaan dasar hidrogen dengan muatan efektif $\zeta$. ¦ Helium: two electrons, nucleus $Z=2$. Guess that each electron sits in a hydrogen ground state with an effective charge $\zeta$.
. Dalam satuan 27.2 eV: energi kinetik tiap elektron $\frac{\zeta^2}2$, tarikan inti $-Z\zeta$, dan tolakan kedua awan bermuatan $\frac58\zeta$ (integral elektrostatik dua awan $e^{-2\zeta r}$). ¦ In units of 27.2 eV: the kinetic energy of each electron is $\frac{\zeta^2}2$, the pull of the nucleus $-Z\zeta$, and the repulsion of the two charge clouds $\frac58\zeta$ (the electrostatic integral of two clouds $e^{-2\zeta r}$).
= E(\zeta)=\zeta^2-4\zeta+\tfrac58\zeta,\qquad\zeta=2-\tfrac5{16}=1.6875,\qquad E=-\zeta^2=-2.848\ \Rightarrow\ -77.5\text{ eV}
. Terukur $-79.0$ eV: meleset 2%. Artinya juga jelas: tiap elektron menutupi inti sebesar $\frac5{16}$ muatan dari pandangan yang lain. ¦ Measured: $-79.0$ eV, 2% away. The meaning is clear too: each electron hides $\frac5{16}$ of a charge of the nucleus from the other.
. Tapi energi ionisasi adalah **selisih**: $77.5-54.4=23.1$ eV, terukur 24.6 eV. Melesetnya sekarang 6%. Kimia hidup dari selisih kecil antara angka besar, dan karena itu ia mahal. ¦ But the ionisation energy is a **difference**: $77.5-54.4=23.1$ eV against 24.6 eV measured. Now the error is 6%. Chemistry lives on small differences between large numbers, which is why it is expensive.
}
# Banyak tebakan sekaligus ¦ Many guesses at once
. Ambil $n$ fungsi ortonormal dan cari campuran terbaiknya. Itu masalah nilai eigen matriks $n\times n$, $H_{ij}=\langle\phi_i,\hat H\phi_j\rangle$. Hebatnya, nilai eigen yang **lebih tinggi** pun jadi batas. ¦ Take $n$ orthonormal functions and find the best mixture. That is the eigenvalue problem of an $n\times n$ matrix, $H_{ij}=\langle\phi_i,\hat H\phi_j\rangle$. Remarkably, the **higher** eigenvalues become bounds too.
{! (Rayleigh-Ritz) Nilai eigen matriks itu, diurutkan $\epsilon_0\le\epsilon_1\le\dots$, memenuhi $\epsilon_k\ge E_k$ untuk setiap $k$, dan menambah fungsi nggak pernah menaikkannya. ¦ (Rayleigh-Ritz) The ordered eigenvalues $\epsilon_0\le\epsilon_1\le\dots$ of that matrix obey $\epsilon_k\ge E_k$ for every $k$, and adding functions never raises them.
. **Asumsi:** $\hat H$ punya tingkat $E_0\le E_1\le\dots$ dengan basis eigen. ¦ **Assumption:** $\hat H$ has levels $E_0\le E_1\le\dots$ with a basis of eigenstates.
. Di ruang $W$ yang direntang $k+1$ vektor eigen pertama matriks, setiap $\psi$ punya $E[\psi]\le\epsilon_k$. Dimensinya $k+1$, sedangkan syarat "tegak lurus $\psi_0,\dots,\psi_{k-1}$" cuma $k$ persamaan linear. Jadi ada $\psi\ne0$ di $W$ yang memenuhinya, dan untuk $\psi$ itu $E[\psi]\ge E_k$. Gabungkan: $E_k\le\epsilon_k$. ¦ In the space $W$ spanned by the first $k+1$ eigenvectors of the matrix every $\psi$ has $E[\psi]\le\epsilon_k$. Its dimension is $k+1$, while "orthogonal to $\psi_0,\dots,\psi_{k-1}$" is only $k$ linear equations. So some $\psi\ne0$ in $W$ satisfies them, and for it $E[\psi]\ge E_k$. Together: $E_k\le\epsilon_k$.
. Argumen yang sama antara matriks $n$ dan $n+1$ (ruang yang lebih besar menggantikan $\hat H$) memberi $\epsilon_k^{(n+1)}\le\epsilon_k^{(n)}$. $\blacksquare$ ¦ The same argument between the matrices of size $n$ and $n+1$ (the larger space in place of $\hat H$) gives $\epsilon_k^{(n+1)}\le\epsilon_k^{(n)}$. $\blacksquare$
. **Batas berlakunya:** semuanya batas **atas**. Selisih dua batas atas bukan batas apa-apa, jadi frekuensi garis spektrum yang dihitung begini bisa meleset ke dua arah. ¦ **Where it stops:** all of these are **upper** bounds. The difference of two upper bounds is no bound at all, so a computed spectral line can miss in either direction.
}
. Program ini memakai basis osilator untuk $V=x^4$. Satu fungsi memberi angka 0.681 tadi, tujuh belas memberi lima angka yang benar. ¦ This program uses the oscillator basis for $V=x^4$. One function gives the 0.681 from above, seventeen give five correct digits.
$ variation.py
> variation
# Tantangan ¦ Challenges
{ Hidrogen dengan tebakan Gauss $e^{-r^2/4s^2}$: cari energi terbaiknya. Kenapa melesetnya jauh lebih besar daripada di osilator kuartik? ¦ Hydrogen with a Gaussian guess $e^{-r^2/4s^2}$: find its best energy. Why is the error so much larger than for the quartic oscillator?
. Dalam satuan atom: $\langle T\rangle=\frac3{8s^2}$ (tiga arah), $\left\langle\frac1r\right\rangle=\sqrt{\frac2\pi}\frac1s$. Tulis $u=\frac1s$: $E=\frac38u^2-\sqrt{\frac2\pi}u$, minimum di $u=\frac43\sqrt{\frac2\pi}$: ¦ In atomic units: $\langle T\rangle=\frac3{8s^2}$ (three directions), $\left\langle\frac1r\right\rangle=\sqrt{\frac2\pi}\frac1s$. With $u=\frac1s$: $E=\frac38u^2-\sqrt{\frac2\pi}u$, least at $u=\frac43\sqrt{\frac2\pi}$:
= E=-\frac4{3\pi}=-0.424\ \Rightarrow\ -11.5\text{ eV}
. Meleset 15%. Fungsi yang benar $e^{-r/a_0}$ punya **puncak runcing** di inti, dan Gauss datar di sana. Kimiawan tetap memakai Gauss karena integralnya mudah, lalu menjumlahkan banyak Gauss untuk meniru puncaknya. ¦ 15% off. The true function $e^{-r/a_0}$ has a **sharp cusp** at the nucleus, where a Gaussian is flat. Chemists still use Gaussians because their integrals are easy, and add many of them to imitate the cusp.
}
{ Tebakan yang ganjil memberi batas untuk keadaan eksitasi pertama kalau $V$ genap. Kenapa? Pakai untuk $V=x^4$ dengan $\psi\propto xe^{-x^2/4s^2}$ ($\hbar=m=1$). ¦ An odd guess gives a bound for the first excited state if $V$ is even. Why? Use it for $V=x^4$ with $\psi\propto xe^{-x^2/4s^2}$ ($\hbar=m=1$).
. Kalau $V$ genap, keadaan eigennya genap atau ganjil bergantian, dan keadaan dasarnya genap. Fungsi ganjil otomatis tegak lurus ke semua yang genap, jadi $E[\psi]\ge E_1$. ¦ If $V$ is even, the eigenstates are alternately even and odd, and the ground state is even. An odd function is automatically orthogonal to all even ones, so $E[\psi]\ge E_1$.
. Itu keadaan $n=1$ osilator: $\langle p^2\rangle=\frac3{4s^2}$, $\langle x^4\rangle=15s^4$. $E=\frac3{8s^2}+15s^4$, $s^6=\frac1{80}$, jadi $E=\frac9{16s^2}=\frac9{16}\cdot80^{1/3}=2.424$. Tepatnya 2.394: meleset 1.3%. ¦ This is the $n=1$ oscillator state: $\langle p^2\rangle=\frac3{4s^2}$, $\langle x^4\rangle=15s^4$. $E=\frac3{8s^2}+15s^4$, $s^6=\frac1{80}$, so $E=\frac9{16s^2}=\frac9{16}\cdot80^{1/3}=2.424$. Exact: 2.394, an error of 1.3%.
}
{ (Virial) Buktikan dari prinsip variasi: untuk $V=\lambda|x|^k$, keadaan dasar punya $2\langle T\rangle=k\langle V\rangle$. ¦ (Virial) Prove from the variational principle: for $V=\lambda|x|^k$ the ground state has $2\langle T\rangle=k\langle V\rangle$.
. Regangkan keadaan dasarnya: $\psi_b(x)=\sqrt b\,\psi_0(bx)$. Maka $\langle T\rangle\to b^2\langle T\rangle$ dan $\langle V\rangle\to b^{-k}\langle V\rangle$. Karena $\psi_0$ minimum, turunan terhadap $b$ di $b=1$ harus nol: ¦ Stretch the ground state: $\psi_b(x)=\sqrt b\,\psi_0(bx)$. Then $\langle T\rangle\to b^2\langle T\rangle$ and $\langle V\rangle\to b^{-k}\langle V\rangle$. As $\psi_0$ is a minimum, the derivative in $b$ at $b=1$ must vanish:
= 2\langle T\rangle-k\langle V\rangle=0\qquad\blacksquare
. Osilator ($k=2$): sama besar. Coulomb ($k=-1$): $\langle T\rangle=-E$. Tebakan apa pun yang lebarnya sudah dioptimalkan juga memenuhinya: cek yang baik untuk hitunganmu. ¦ Oscillator ($k=2$): equal. Coulomb ($k=-1$): $\langle T\rangle=-E$. Any guess whose width has been optimised obeys it too: a good check of your work.
}
? Tebakan $\psi$ memberi $E[\psi]=-3.1$ eV. Apa yang pasti tentang $E_0$? ¦ A guess $\psi$ gives $E[\psi]=-3.1$ eV. What is certain about $E_0$?
+ $E_0\le-3.1$ eV
- $E_0\ge-3.1$ eV
- $E_0=-3.1$ eV
- Nggak ada ¦ Nothing
^ Tebakan selalu di atas atau tepat di $E_0$. ¦ A guess is always above or exactly at $E_0$.
? Tebakannya punya 4% peluang di keadaan lain, rata-rata 10 eV di atas $E_0$. Galat energinya? ¦ A guess has 4% of its probability in other states, on average 10 eV above $E_0$. The error in energy?
+ 0.4 eV
- 2 eV
- 4 eV
- 0.016 eV
^ $\sum|c_n|^2(E_n-E_0)$.
? Dua metode variasi memberi $-75.2$ dan $-76.0$. Mana yang lebih dekat ke $E_0$? ¦ Two variational methods give $-75.2$ and $-76.0$. Which is closer to $E_0$?
+ $-76.0$
- $-75.2$
- Nggak bisa ditentukan ¦ It cannot be decided
- Rata-ratanya ¦ Their average
^ Keduanya batas atas, jadi yang lebih rendah menang. Kamu bisa membandingkan metode tanpa tahu jawabannya. ¦ Both are upper bounds, so the lower one wins. You can compare methods without knowing the answer.
? $V$ genap dan tebakannya ganjil. Ia membatasi ¦ $V$ is even and the guess is odd. It bounds
+ $E_1$ dari atas ¦ $E_1$ from above
- $E_0$ dari bawah ¦ $E_0$ from below
- $E_1$ dari bawah ¦ $E_1$ from below
- $E_2$ dari atas saja ¦ only $E_2$ from above
^ Ia tegak lurus ke keadaan dasar yang genap. ¦ It is orthogonal to the even ground state.
? Basis Rayleigh-Ritz ditambah dari 10 jadi 11 fungsi. $\epsilon_3$ ¦ A Rayleigh-Ritz basis grows from 10 to 11 functions. $\epsilon_3$
+ turun atau tetap ¦ falls or stays
- naik atau tetap ¦ rises or stays
- bisa ke mana saja ¦ may go either way
- pasti tetap ¦ always stays
^ Berlaku untuk setiap tingkat. ¦ True of every level.
? Kenapa $\zeta=\frac{27}{16}$, bukan 2, untuk helium? ¦ Why is $\zeta=\frac{27}{16}$ and not 2 for helium?
+ Elektron saling menutupi inti ¦ The electrons screen the nucleus from each other
- Intinya bergerak ¦ The nucleus moves
- Efek relativistik ¦ Relativistic effects
- Elektronnya berputar ¦ The electrons spin
^ Awannya melebar untuk mengurangi tolakan. ¦ The clouds spread to reduce the repulsion.
`),
lesson('sp-stern', 'sp-keadaan', 'Stern-Gerlach dan spin setengah ¦ Stern-Gerlach and spin one half', 'Satu magnet, dua noda. Dari situ saja, matriks Pauli bisa disusun. ¦ One magnet, two spots. From that alone the Pauli matrices can be built.', String.raw`
. Tahun 1922 Stern dan Gerlach menembakkan atom perak lewat magnet yang medannya nggak seragam. Magnet kecil yang arahnya acak seharusnya memberi noda memanjang. Yang muncul **dua** noda. ¦ In 1922 Stern and Gerlach shot silver atoms through a magnet with a non-uniform field. Little magnets pointing at random should give one long smear. What appeared was **two** spots.
# Percobaannya ¦ The experiment
{= Atom perak ($1.79\times10^{-25}$ kg, 550 m/s) melewati magnet 3.5 cm dengan gradien 1000 T/m. Seberapa jauh kedua noda terpisah? ¦ Silver atoms ($1.79\times10^{-25}$ kg, 550 m/s) cross a 3.5 cm magnet with a gradient of 1000 T/m. How far apart are the two spots?
. Energi $-\mu_zB_z$ memberi gaya $F=\mu_z\frac{dB}{dz}$. Dengan $\mu_z=\pm\mu_B=\pm9.27\times10^{-24}$ J/T: $a=5.18\times10^4$ m/s², $t=63.6$ µs. ¦ The energy $-\mu_zB_z$ gives a force $F=\mu_z\frac{dB}{dz}$. With $\mu_z=\pm\mu_B=\pm9.27\times10^{-24}$ J/T: $a=5.18\times10^4$ m/s², $t=63.6$ µs.
= \tfrac12at^2=0.105\text{ mm}\ \Rightarrow\ \text{0.21 mm}
. Seukuran rambut, dan itu yang mereka lihat. Kenapa atom netral, bukan elektron? Elektron bermuatan akan dibelokkan gaya Lorentz jauh lebih kuat, dan nodanya kabur. ¦ About a hair's width, and that is what they saw. Why neutral atoms and not electrons? The Lorentz force would bend charged electrons far more strongly and blur the spots.
}
. Dua hasil saja, apa pun arah magnetnya. Jadi ruang keadaannya dua dimensi, dan besaran yang diukur, $S_z$, punya dua nilai: $\pm\frac\hbar2$. Sekarang susun beberapa magnet berurutan. ¦ Only two results, whichever way the magnet points. So the space of states is two-dimensional, and the measured quantity $S_z$ has two values: $\pm\frac\hbar2$. Now put several magnets in a row.
@ sp-d-urut Tiga magnet berurutan. Setelah diukur di $x$, berkas yang tadinya pasti $+z$ terbagi dua lagi. ¦ Three magnets in a row. Once measured along $x$, a beam that was surely $+z$ splits in two again.
. Faktanya: $z$ lalu $z$ lagi memberi hasil yang sama 100%. $z$ lalu $x$ memberi 50:50. $z$, $x$, lalu $z$ memberi 50:50 juga, padahal berkasnya sudah disaring $+z$ di awal. Magnet $x$ **menghapus** pengetahuan tentang $z$. ¦ The facts: $z$ then $z$ again agrees 100%. $z$ then $x$ gives 50:50. $z$, $x$, then $z$ also gives 50:50, although the beam was filtered to $+z$ at the start. The $x$ magnet **erases** the knowledge of $z$.
# Matriks dari hasil percobaan ¦ Matrices from the results
{! Dari "tiap pasang sumbu $x,y,z$ memberi 50:50", operator spinnya pasti (dengan memilih fase) $S_i=\frac\hbar2\sigma_i$ dengan matriks Pauli. ¦ From "every pair of the axes $x,y,z$ gives 50:50", the spin operators must be (after a choice of phases) $S_i=\frac\hbar2\sigma_i$ with the Pauli matrices.
. **Asumsi:** ruang keadaan dua dimensi, peluang adalah kuadrat amplitudo, dan amplitudonya boleh kompleks. ¦ **Assumption:** a two-dimensional state space, probabilities are squared amplitudes, and amplitudes may be complex.
. Pakai $|\pm z\rangle$ sebagai basis, jadi $S_z=\frac\hbar2\begin{bmatrix}1&0\\0&-1\end{bmatrix}$. Dari 50:50, $|+x\rangle=\frac{|+z\rangle+e^{ia}|-z\rangle}{\sqrt2}$, dan fase $a$ bisa dibuat nol dengan mendefinisikan ulang $|-z\rangle$. $|-x\rangle$ tegak lurus padanya: $\frac{|+z\rangle-|-z\rangle}{\sqrt2}$. Maka $S_x=\frac\hbar2\left(|{+x}\rangle\langle{+x}|-|{-x}\rangle\langle{-x}|\right)=\frac\hbar2\begin{bmatrix}0&1\\1&0\end{bmatrix}$. ¦ Use $|\pm z\rangle$ as the basis, so $S_z=\frac\hbar2\begin{bmatrix}1&0\\0&-1\end{bmatrix}$. From 50:50, $|+x\rangle=\frac{|+z\rangle+e^{ia}|-z\rangle}{\sqrt2}$, and the phase $a$ can be made zero by redefining $|-z\rangle$. $|-x\rangle$ is orthogonal to it: $\frac{|+z\rangle-|-z\rangle}{\sqrt2}$. So $S_x=\frac\hbar2\left(|{+x}\rangle\langle{+x}|-|{-x}\rangle\langle{-x}|\right)=\frac\hbar2\begin{bmatrix}0&1\\1&0\end{bmatrix}$.
. Sama untuk $y$: $|+y\rangle=\frac{|+z\rangle+e^{ib}|-z\rangle}{\sqrt2}$. Tapi $x$ lawan $y$ juga 50:50: ¦ Likewise for $y$: $|+y\rangle=\frac{|+z\rangle+e^{ib}|-z\rangle}{\sqrt2}$. But $x$ against $y$ is 50:50 too:
= |\langle{+x}|{+y}\rangle|^2=\left|\frac{1+e^{ib}}2\right|^2=\frac{1+\cos b}2=\frac12\ \Rightarrow\ e^{ib}=\pm i
. Ambil $+i$ (tanda lainnya berarti sistem sumbu kidal): $S_y=\frac\hbar2\begin{bmatrix}0&-i\\i&0\end{bmatrix}$. $\blacksquare$ ¦ Take $+i$ (the other sign means a left-handed set of axes): $S_y=\frac\hbar2\begin{bmatrix}0&-i\\i&0\end{bmatrix}$. $\blacksquare$
. **Batas berlakunya:** bilangan kompleks di sini **terpaksa**, bukan hiasan: dengan bilangan real cuma ada dua basis yang saling 50:50 di dua dimensi, padahal ruang punya tiga arah. ¦ **Where it stops:** complex numbers are **forced** here, not decoration: with real numbers there are only two mutually 50:50 bases in two dimensions, while space has three directions.
}
{! Ke arah mana pun $\mathbf n$, $S_{\mathbf n}=\mathbf n\cdot\mathbf S$ cuma punya hasil $\pm\frac\hbar2$, dan kalau spinnya pasti $+$ di arah lain yang bersudut $\theta$, peluang $+$ adalah $\cos^2\frac\theta2$. ¦ Along any direction $\mathbf n$, $S_{\mathbf n}=\mathbf n\cdot\mathbf S$ has only the results $\pm\frac\hbar2$, and if the spin is surely $+$ along another direction at angle $\theta$, the chance of $+$ is $\cos^2\frac\theta2$.
. **Asumsi:** $\mathbf S$ berubah seperti vektor kalau alatnya diputar. ¦ **Assumption:** $\mathbf S$ behaves as a vector when the apparatus is turned.
. $\sigma_i\sigma_j+\sigma_j\sigma_i=2\delta_{ij}$, jadi $(\mathbf n\cdot\boldsymbol\sigma)^2=\sum n_in_j\frac{\sigma_i\sigma_j+\sigma_j\sigma_i}2=|\mathbf n|^2=1$: nilai eigennya $\pm1$, dan karena tracenya nol, masing-masing sekali. Proyektornya $P_{\mathbf n}=\frac{1+\mathbf n\cdot\boldsymbol\sigma}2$, dan dengan $\operatorname{tr}\sigma_i\sigma_j=2\delta_{ij}$: ¦ $\sigma_i\sigma_j+\sigma_j\sigma_i=2\delta_{ij}$, so $(\mathbf n\cdot\boldsymbol\sigma)^2=\sum n_in_j\frac{\sigma_i\sigma_j+\sigma_j\sigma_i}2=|\mathbf n|^2=1$: the eigenvalues are $\pm1$, and since the trace is zero, one of each. The projector is $P_{\mathbf n}=\frac{1+\mathbf n\cdot\boldsymbol\sigma}2$, and with $\operatorname{tr}\sigma_i\sigma_j=2\delta_{ij}$:
= P=\operatorname{tr}(P_{\mathbf n}P_{\mathbf m})=\frac{1+\mathbf n\cdot\mathbf m}2=\cos^2\frac\theta2\qquad\blacksquare
. **Batas berlakunya:** hanya spin $\frac12$. Spin 1 memberi tiga noda dan rumus lain (lihat tantangan). ¦ **Where it stops:** spin $\frac12$ only. Spin 1 gives three spots and other formulas (see the challenge).
}
{= Berkas $+z$ masuk magnet yang miring 60°, bagian $+$-nya masuk magnet $z$ lagi. Berapa bagian yang keluar $-z$? ¦ A $+z$ beam enters a magnet tilted by 60°, and its $+$ part enters another $z$ magnet. What fraction leaves as $-z$?
. $\cos^230^\circ\cdot\sin^230^\circ=\frac34\cdot\frac14=0.1875$. Tanpa magnet tengah: nol. **Menambah** saringan membuat sesuatu lolos yang tadinya mustahil. ¦ $\cos^230^\circ\cdot\sin^230^\circ=\frac34\cdot\frac14=0.1875$. Without the middle magnet: zero. **Adding** a filter lets through what was impossible before.
}
& sp-saring Bagian yang lolos tiga saringan: $+z$, lalu $+$ di sudut mendatar, lalu $+$ di sudut akhir (penggeser). Garis putus: tanpa saringan tengah. ¦ The fraction that passes three filters: $+z$, then $+$ at the horizontal angle, then $+$ at the final angle (slider). Dashed: without the middle filter.
# Bukan putaran kecil ¦ Not a little spinning ball
. Menggoda untuk membayangkan elektron sebagai bola yang berputar. Dengan jari-jari $10^{-18}$ m (batas percobaan), permukaannya harus bergerak ratusan ribu kali kecepatan cahaya supaya $\frac\hbar2$ tercapai. Spin adalah sifat dasar seperti massa, dan satu-satunya "gambar" yang benar adalah matriksnya. ¦ It is tempting to picture the electron as a spinning ball. With a radius of $10^{-18}$ m (the experimental limit) its surface would have to move at hundreds of thousands of times the speed of light to reach $\frac\hbar2$. Spin is a basic property like mass, and the only correct "picture" is the matrix.
# Tantangan ¦ Challenges
{ Berkasnya disaring $+z$, lalu $+$ di $\alpha$, lalu $+$ di 180°. Sudut $\alpha$ mana yang paling banyak meloloskan? Dengan $N$ saringan di antaranya, berapa yang lolos? ¦ A beam is filtered along $+z$, then $+$ at $\alpha$, then $+$ at 180°. Which $\alpha$ lets most through? With $N$ filters in between, how much passes?
. $\cos^2\frac\alpha2\sin^2\frac\alpha2=\frac{\sin^2\alpha}4$: terbaik 90°, dan $\frac14$ lolos. ¦ $\cos^2\frac\alpha2\sin^2\frac\alpha2=\frac{\sin^2\alpha}4$: best at 90°, where $\frac14$ passes.
. $N$ saringan berjarak sama: tiap langkah $\frac{180^\circ}{N+1}$, jadi $\left(\cos^2\frac{\pi}{2(N+1)}\right)^{N+1}\approx1-\frac{\pi^2}{4(N+1)}\to1$. Rata-rata geometrik memastikan jarak sama itu yang terbaik, karena $\ln\cos^2$ cekung. Mengukur terus-menerus bisa **memutar** spin tanpa medan apa pun. ¦ $N$ equally spaced filters: each step is $\frac{180^\circ}{N+1}$, so $\left(\cos^2\frac{\pi}{2(N+1)}\right)^{N+1}\approx1-\frac{\pi^2}{4(N+1)}\to1$. Equal spacing is best because $\ln\cos^2$ is concave. Constant measurement can **turn** a spin with no field at all.
}
{ Ramalan klasik: magnet kecil $\mu$ berarah acak merata di bola. Tunjukkan sebaran $\mu_z$ **rata** antara $-\mu$ dan $\mu$, dan hitung simpangan bakunya. Bandingkan dengan yang terukur. ¦ The classical prediction: a small magnet $\mu$ pointing at random over the sphere. Show that $\mu_z$ is spread **evenly** between $-\mu$ and $\mu$, and find its standard deviation. Compare with what is measured.
. Luas sabuk bola antara $\theta$ dan $\theta+d\theta$ adalah $2\pi\sin\theta\,d\theta=2\pi\,|d(\cos\theta)|$: merata dalam $\cos\theta=\frac{\mu_z}\mu$ (teorema topi Archimedes). Simpangan bakunya $\frac\mu{\sqrt3}$. ¦ The area of a belt between $\theta$ and $\theta+d\theta$ is $2\pi\sin\theta\,d\theta=2\pi\,|d(\cos\theta)|$: uniform in $\cos\theta=\frac{\mu_z}\mu$ (Archimedes' hat-box theorem). The standard deviation is $\frac\mu{\sqrt3}$.
. Yang terukur selalu di ujung, $\pm\mu_B$, dengan simpangan $\mu_B$. Menariknya, kalau panjang spin yang "sebenarnya" $\sqrt{\langle S^2\rangle}=\frac{\sqrt3}2\hbar$, maka $\frac1{\sqrt3}$-nya tepat $\frac\hbar2$: variansinya cocok, bentuknya nggak. ¦ What is measured is always at the ends, $\pm\mu_B$, with deviation $\mu_B$. Curiously, if the "true" length of the spin is $\sqrt{\langle S^2\rangle}=\frac{\sqrt3}2\hbar$, then $\frac1{\sqrt3}$ of it is exactly $\frac\hbar2$: the variance matches, the shape does not.
}
{ Spin 1 punya $S_x=\frac\hbar{\sqrt2}\begin{bmatrix}0&1&0\\1&0&1\\0&1&0\end{bmatrix}$ di basis $m=1,0,-1$. Sebuah berkas disaring $m=0$ di $z$, lalu masuk magnet $x$. Apa yang keluar? Berapa $\langle S_x^2\rangle$? ¦ Spin 1 has $S_x=\frac\hbar{\sqrt2}\begin{bmatrix}0&1&0\\1&0&1\\0&1&0\end{bmatrix}$ in the basis $m=1,0,-1$. A beam filtered to $m=0$ along $z$ enters an $x$ magnet. What comes out? What is $\langle S_x^2\rangle$?
. Vektor eigen $S_x$: $\frac12(1,\pm\sqrt2,1)$ untuk $\pm\hbar$ dan $\frac1{\sqrt2}(1,0,-1)$ untuk 0. Dari $(0,1,0)$: peluangnya $\frac12,\frac12$, dan **nol** untuk noda tengah. ¦ The eigenvectors of $S_x$: $\frac12(1,\pm\sqrt2,1)$ for $\pm\hbar$ and $\frac1{\sqrt2}(1,0,-1)$ for 0. From $(0,1,0)$: probabilities $\frac12,\frac12$, and **zero** for the middle spot.
. $\langle S_x^2\rangle=\hbar^2$. Cocok: $\langle S_x^2+S_y^2\rangle=2\hbar^2-0$. Rata-rata $\langle\mathbf S\rangle=0$ ke semua arah, tapi keadaannya jelas punya arah istimewa. Itu mustahil untuk spin $\frac12$. ¦ $\langle S_x^2\rangle=\hbar^2$. Consistent: $\langle S_x^2+S_y^2\rangle=2\hbar^2-0$. The mean $\langle\mathbf S\rangle=0$ in every direction, yet the state clearly has a special axis. That is impossible for spin $\frac12$.
}
? Berkas $+x$ masuk magnet $z$. Hasilnya? ¦ A $+x$ beam enters a $z$ magnet. The result?
+ 50% $+$, 50% $-$
- 100% $+$
- Satu noda di tengah ¦ One spot in the middle
- Noda memanjang ¦ A long smear
^ $\cos^245^\circ=\frac12$.
? Magnet kedua miring 120° dari yang pertama. Peluang tetap $+$? ¦ The second magnet is tilted 120° from the first. The chance of staying $+$?
+ $\frac14$
- $\frac34$
- $\frac12$
- $-\frac12$
^ $\cos^260^\circ$.
? Bagaimana kalau kedua berkas dari magnet $x$ disatukan lagi **tanpa** dilihat, lalu masuk magnet $z$? Awalnya $+z$. ¦ What if the two beams from the $x$ magnet are recombined **without** looking, then enter a $z$ magnet? The start was $+z$.
+ 100% $+z$
- 50:50
- 100% $-z$
- 75% $+z$
^ Amplitudonya dijumlah lagi, jadi keadaan awalnya kembali. ¦ The amplitudes add up again, so the initial state returns.
? $[S_x,S_y]$?
+ $i\hbar S_z$
- 0
- $\hbar S_z$
- $\frac\hbar2S_z$
^ Dari matriks Pauli: $\sigma_x\sigma_y=i\sigma_z$. ¦ From the Pauli matrices: $\sigma_x\sigma_y=i\sigma_z$.
? $S_x^2+S_y^2+S_z^2$ untuk spin $\frac12$? ¦ $S_x^2+S_y^2+S_z^2$ for spin $\frac12$?
+ $\frac34\hbar^2$
- $\frac14\hbar^2$
- $\hbar^2$
- Tergantung keadaannya ¦ It depends on the state
^ Tiap $\sigma_i^2=1$. ¦ Each $\sigma_i^2=1$.
? Kecepatan atomnya dua kali lipat. Jarak kedua noda di ujung magnet jadi ¦ The atoms move twice as fast. The distance between the spots at the end of the magnet becomes
+ $\frac14$
- $\frac12$
- sama ¦ the same
- 2 kali ¦ twice as large
^ $\propto t^2$.
`),
lesson('sp-vektor', 'sp-keadaan', 'Ruang vektor kompleks ¦ Complex vector spaces', 'Panah spin dan fungsi gelombang adalah benda yang sama: vektor dengan hasil kali dalam. ¦ A spin and a wave function are the same kind of thing: a vector with an inner product.', String.raw`
. Dari sini kita berhenti membedakan "vektor kolom" dan "fungsi". Yang dibutuhkan cuma dua: boleh dijumlah dan dikali bilangan kompleks, dan ada hasil kali dalam. Semua teorema berlaku untuk keduanya. ¦ From here on we stop separating "column vectors" and "functions". Only two things are needed: they can be added and multiplied by complex numbers, and there is an inner product. Every theorem then holds for both.
# Hasil kali dalam ¦ The inner product
| Ruang ¦ Space | $\langle u,v\rangle$ | Contoh ¦ Example |
| $\mathbb C^n$ | $\sum\bar u_iv_i$ | Spin, qubit ¦ Spins, qubits |
| Fungsi di garis ¦ Functions on a line | $\int\bar u(x)v(x)\,dx$ | Fungsi gelombang ¦ Wave functions |
| Matriks $n\times n$ ¦ $n\times n$ matrices | $\operatorname{tr}(U^\dagger V)$ | Operator ¦ Operators |
. Aturannya: $\langle u,v\rangle=\overline{\langle v,u\rangle}$, linear di tempat **kedua**, dan $\langle v,v\rangle>0$ kecuali $v=0$. Panjangnya $\lVert v\rVert=\sqrt{\langle v,v\rangle}$. ¦ The rules: $\langle u,v\rangle=\overline{\langle v,u\rangle}$, linear in the **second** place, and $\langle v,v\rangle>0$ unless $v=0$. The length is $\lVert v\rVert=\sqrt{\langle v,v\rangle}$.
{! (Cauchy-Schwarz) $|\langle u,v\rangle|\le\lVert u\rVert\lVert v\rVert$, sama tepat kalau keduanya sejajar. ¦ (Cauchy-Schwarz) $|\langle u,v\rangle|\le\lVert u\rVert\lVert v\rVert$, with equality exactly when they are parallel.
. **Asumsi:** hanya tiga aturan di atas. Nggak perlu dimensi hingga. ¦ **Assumption:** only the three rules above. No finite dimension needed.
. Untuk $u\ne0$, pecah $v$ jadi bagian yang sejajar dan sisanya: $v=\frac{\langle u,v\rangle}{\lVert u\rVert^2}u+w$ dengan $\langle u,w\rangle=0$. Pythagoras: ¦ For $u\ne0$ split $v$ into its parallel part and the rest: $v=\frac{\langle u,v\rangle}{\lVert u\rVert^2}u+w$ with $\langle u,w\rangle=0$. By Pythagoras:
= \lVert v\rVert^2=\frac{|\langle u,v\rangle|^2}{\lVert u\rVert^2}+\lVert w\rVert^2\ge\frac{|\langle u,v\rangle|^2}{\lVert u\rVert^2}
. Sama tepat kalau $w=0$. $\blacksquare$ Dalam fisika kuantum artinya: peluang nggak pernah lebih dari 1. ¦ Equality exactly when $w=0$. $\blacksquare$ In quantum physics it says: a probability never exceeds 1.
. **Batas berlakunya:** kalau hasil kali dalamnya nggak positif (seperti ruang-waktu relativitas), ketaksamaannya bisa terbalik. Itu asal paradoks kembar. ¦ **Where it stops:** if the inner product is not positive (as in relativity's space-time), the inequality can reverse. That is where the twin paradox comes from.
}
# Yang istimewa dari bilangan kompleks ¦ What is special about complex numbers
{! Di ruang **kompleks**, kalau $\langle v,Tv\rangle=0$ untuk semua $v$, maka $T=0$. Akibatnya $T$ Hermitian tepat kalau semua rata-ratanya real. ¦ In a **complex** space, if $\langle v,Tv\rangle=0$ for all $v$, then $T=0$. Hence $T$ is Hermitian exactly when all its averages are real.
. **Asumsi:** skalarnya kompleks. ¦ **Assumption:** the scalars are complex.
. Pakai $v=x+y$: $\langle x,Ty\rangle+\langle y,Tx\rangle=0$. Pakai $v=x+iy$: $i\langle x,Ty\rangle-i\langle y,Tx\rangle=0$. Bagi yang kedua dengan $i$ dan jumlahkan: $2\langle x,Ty\rangle=0$ untuk semua $x,y$. Ambil $x=Ty$: $Ty=0$. ¦ Use $v=x+y$: $\langle x,Ty\rangle+\langle y,Tx\rangle=0$. Use $v=x+iy$: $i\langle x,Ty\rangle-i\langle y,Tx\rangle=0$. Divide the second by $i$ and add: $2\langle x,Ty\rangle=0$ for all $x,y$. Take $x=Ty$: $Ty=0$.
. Kalau semua $\langle v,Tv\rangle$ real, maka $\langle v,Tv\rangle=\overline{\langle v,Tv\rangle}=\langle v,T^\dagger v\rangle$, jadi $T-T^\dagger$ memenuhi syarat tadi dan $T=T^\dagger$. $\blacksquare$ ¦ If every $\langle v,Tv\rangle$ is real, then $\langle v,Tv\rangle=\overline{\langle v,Tv\rangle}=\langle v,T^\dagger v\rangle$, so $T-T^\dagger$ meets the condition and $T=T^\dagger$. $\blacksquare$
. **Batas berlakunya:** salah di ruang real: putaran 90° memenuhi $\langle v,Rv\rangle=0$ untuk semua $v$ tapi $R\ne0$. Di fisika kuantum, tahu semua rata-rata berarti tahu operatornya. ¦ **Where it stops:** false in real spaces: a 90° rotation has $\langle v,Rv\rangle=0$ for all $v$ yet $R\ne0$. In quantum physics, knowing all averages means knowing the operator.
}
# Basis ortonormal dan proyektor ¦ Orthonormal bases and projectors
. Dari kumpulan vektor bebas apa pun, Gram-Schmidt membuat basis ortonormal $e_i$, lalu $v=\sum\langle e_i,v\rangle e_i$. Proyektor ke ruang bagian $U$ adalah $Pv=\sum_{e_i\in U}\langle e_i,v\rangle e_i$, dan $Pv$ adalah vektor di $U$ yang **paling dekat** dengan $v$. ¦ From any independent vectors Gram-Schmidt makes an orthonormal basis $e_i$, and then $v=\sum\langle e_i,v\rangle e_i$. The projector onto a subspace $U$ is $Pv=\sum_{e_i\in U}\langle e_i,v\rangle e_i$, and $Pv$ is the vector in $U$ **closest** to $v$.
{= Ortonormalkan $v_1=(1,i,0)$ dan $v_2=(1,1,1)$ di $\mathbb C^3$. ¦ Orthonormalise $v_1=(1,i,0)$ and $v_2=(1,1,1)$ in $\mathbb C^3$.
. $e_1=\frac{(1,i,0)}{\sqrt2}$. $\langle e_1,v_2\rangle=\frac{1-i}{\sqrt2}$ (ingat konjugat di kiri). Sisanya ¦ $e_1=\frac{(1,i,0)}{\sqrt2}$. $\langle e_1,v_2\rangle=\frac{1-i}{\sqrt2}$ (remember the conjugate on the left). The rest is
= w=v_2-\tfrac{1-i}2(1,i,0)=\left(\tfrac{1+i}2,\ \tfrac{1-i}2,\ 1\right),\qquad\lVert w\rVert^2=\tfrac12+\tfrac12+1=2,\qquad e_2=\tfrac w{\sqrt2}
. Cek: $\langle e_1,w\rangle\propto\frac{1+i}2-i\frac{1-i}2=\frac{1+i-i-1}2=0$. ✓ ¦ Check: $\langle e_1,w\rangle\propto\frac{1+i}2-i\frac{1-i}2=\frac{1+i-i-1}2=0$. ✓
}
{= Parabola terbaik untuk $e^x$ di $[-1,1]$: Taylor atau proyeksi? ¦ The best parabola for $e^x$ on $[-1,1]$: Taylor or projection?
. Gram-Schmidt pada $1,x,x^2$ memberi polinomial Legendre $1,\ x,\ \frac{3x^2-1}2$ (belum dinormalkan, $\lVert P_k\rVert^2=\frac2{2k+1}$). Proyeksinya ¦ Gram-Schmidt on $1,x,x^2$ gives the Legendre polynomials $1,\ x,\ \frac{3x^2-1}2$ (not normalised, $\lVert P_k\rVert^2=\frac2{2k+1}$). The projection is
= c_k=\frac{2k+1}2\int_{-1}^1P_ke^xdx:\quad1.1752,\ 1.1036,\ 0.3578\ \Rightarrow\ 0.9963+1.1036x+0.5367x^2
. Galat kuadratnya $\int(\ldots)^2dx=0.0014$. Taylor $1+x+\frac{x^2}2$: 0.0090, enam kali lebih besar. Taylor sempurna di satu titik, proyeksi bagus di seluruh selang. ¦ Its squared error $\int(\ldots)^2dx$ is 0.0014. Taylor's $1+x+\frac{x^2}2$: 0.0090, six times larger. Taylor is perfect at one point; the projection is good over the whole interval.
}
& sp-proyeksi Undakan $\operatorname{sgn}x$ dan proyeksinya ke polinomial berderajat paling besar $n$. Tiap derajat menambah satu sumbu yang tegak lurus ke semua yang sebelumnya, jadi koefisien lama nggak berubah. ¦ The step $\operatorname{sgn}x$ and its projection onto polynomials of degree at most $n$. Each degree adds one axis orthogonal to all the earlier ones, so the old coefficients never change.
# Tantangan ¦ Challenges
{ Buktikan $P$ adalah proyektor ortogonal tepat kalau $P^2=P=P^\dagger$. Kapan $P+Q$ proyektor juga? ¦ Prove that $P$ is an orthogonal projector exactly when $P^2=P=P^\dagger$. When is $P+Q$ a projector too?
. Kalau $P^2=P=P^\dagger$, ambil $U$ = daerah hasil $P$. Untuk $u=Px\in U$: $Pu=u$. Dan $\langle u,v-Pv\rangle=\langle Px,(1-P)v\rangle=\langle x,(P-P^2)v\rangle=0$, jadi sisanya tegak lurus $U$. Arah sebaliknya langsung dari rumusnya. $\blacksquare$ ¦ If $P^2=P=P^\dagger$, let $U$ be the range of $P$. For $u=Px\in U$: $Pu=u$. And $\langle u,v-Pv\rangle=\langle Px,(1-P)v\rangle=\langle x,(P-P^2)v\rangle=0$, so the rest is orthogonal to $U$. The converse is immediate from the formula. $\blacksquare$
. $(P+Q)^2=P+Q$ butuh $PQ+QP=0$. Kalikan $P$ dari kiri dan dari kanan: $PQ=-PQP=QP$, jadi $PQ=0$: ruangnya harus tegak lurus. ¦ $(P+Q)^2=P+Q$ needs $PQ+QP=0$. Multiply by $P$ on the left and on the right: $PQ=-PQP=QP$, so $PQ=0$: the spaces must be orthogonal.
}
{ Kamu cuma punya alat yang mengukur panjang $\lVert\cdot\rVert$. Tunjukkan hasil kali dalam kompleks bisa didapat dari empat pengukuran. ¦ You only own a device that measures lengths $\lVert\cdot\rVert$. Show that a complex inner product follows from four measurements.
. $\lVert u+cv\rVert^2=\lVert u\rVert^2+|c|^2\lVert v\rVert^2+2\,\mathrm{Re}(c\langle u,v\rangle)$. Dengan $c=\pm1$ dan $c=\pm i$: ¦ $\lVert u+cv\rVert^2=\lVert u\rVert^2+|c|^2\lVert v\rVert^2+2\,\mathrm{Re}(c\langle u,v\rangle)$. With $c=\pm1$ and $c=\pm i$:
= \langle u,v\rangle=\tfrac14\left(\lVert u+v\rVert^2-\lVert u-v\rVert^2-i\lVert u+iv\rVert^2+i\lVert u-iv\rVert^2\right)
. Itu yang dilakukan [interferometer](#/quantum/lessons/ku-interferometer): detektornya cuma tahu intensitas, tapi dengan menggeser fase 90° kita dapat fase relatifnya juga. ¦ This is what an [interferometer](#/quantum/lessons/ku-interferometer) does: detectors only see intensity, but shifting the phase by 90° reveals the relative phase too.
}
{ Carilah $N$ vektor satuan di $\mathbb C^2$ sebanyak mungkin dengan $|\langle u_i,u_j\rangle|^2$ semuanya sama. Berapa nilainya? ¦ Find as many unit vectors in $\mathbb C^2$ as possible with all $|\langle u_i,u_j\rangle|^2$ equal. What is the value?
. Sebagai panah Bloch, $|\langle u_i,u_j\rangle|^2=\frac{1+\mathbf r_i\cdot\mathbf r_j}2$: kita perlu panah di ruang tiga dimensi dengan sudut yang semuanya sama. Paling banyak **empat**, tetrahedron: $\mathbf r_i\cdot\mathbf r_j=-\frac13$, jadi nilainya $\frac13$. ¦ As Bloch arrows, $|\langle u_i,u_j\rangle|^2=\frac{1+\mathbf r_i\cdot\mathbf r_j}2$: we need arrows in three dimensions at equal mutual angles. At most **four**, a tetrahedron: $\mathbf r_i\cdot\mathbf r_j=-\frac13$, so the value is $\frac13$.
. Umumnya batasnya $d^2$, karena proyektor $u_iu_i^\dagger$ harus bebas linear di ruang matriks yang berdimensi $d^2$. Apakah $d^2$ selalu tercapai untuk setiap $d$ masih masalah terbuka. ¦ In general the bound is $d^2$, because the projectors $u_iu_i^\dagger$ must be independent in the space of matrices, of dimension $d^2$. Whether $d^2$ is reached for every $d$ is still an open problem.
}
? $u=(1,i)$, $v=(i,1)$. $\langle u,v\rangle$?
+ 0
- $2i$
- $-2i$
- 2
^ $1\cdot i+(-i)\cdot1=0$.
? $\langle cu,v\rangle$ sama dengan ¦ $\langle cu,v\rangle$ equals
+ $\bar c\langle u,v\rangle$
- $c\langle u,v\rangle$
- $|c|\langle u,v\rangle$
- $\langle u,\bar cv\rangle\cdot c$
^ Konjugat keluar dari tempat pertama. ¦ The first place gives a conjugate.
? $\lVert u\rVert=\lVert v\rVert=1$ dan $\langle u,v\rangle=0.6i$. $\lVert u+v\rVert^2$? ¦ $\lVert u\rVert=\lVert v\rVert=1$ and $\langle u,v\rangle=0.6i$. $\lVert u+v\rVert^2$?
+ 2
- 3.2
- 2.6
- 1.4
^ Cuma bagian realnya yang masuk. ¦ Only the real part enters.
? Proyektor ke ruang bagian dimensi 3 di $\mathbb C^7$. Tracenya? ¦ A projector onto a 3-dimensional subspace of $\mathbb C^7$. Its trace?
+ 3
- 7
- 1
- 4
^ Nilai eigen 1 tiga kali, 0 empat kali. ¦ Eigenvalue 1 three times, 0 four times.
? Di ruang mana $\langle v,Tv\rangle=0$ untuk semua $v$ **nggak** memaksa $T=0$? ¦ In which space does $\langle v,Tv\rangle=0$ for all $v$ **not** force $T=0$?
+ $\mathbb R^2$
- $\mathbb C^2$
- $\mathbb C^3$
- Fungsi kompleks di garis ¦ Complex functions on a line
^ Putaran 90°. ¦ The 90° rotation.
? Koefisien $c_2$ di deret Legendre setelah kamu menambah suku $P_3$ ¦ The coefficient $c_2$ of a Legendre series, after adding a $P_3$ term,
+ tetap ¦ stays
- mengecil ¦ shrinks
- membesar ¦ grows
- berganti tanda ¦ changes sign
^ Sumbunya tegak lurus. Koefisien $x^2$ dalam pangkat biasa memang bisa berubah. ¦ The axes are orthogonal. The coefficient of $x^2$ in ordinary powers may well change.
`),
lesson('sp-spektral', 'sp-keadaan', 'Operator Hermitian dan uniter ¦ Hermitian and unitary operators', 'Setiap besaran jadi daftar nilai dan arah. Dua besaran yang komut berbagi daftar yang sama. ¦ Every quantity becomes a list of values and directions. Two that commute share one list.', String.raw`
. [Teorema spektral](#/math/lessons/la-hermitian) sudah kita buktikan: matriks normal ($TT^\dagger=T^\dagger T$) punya basis eigen ortonormal. Di sini kita pakai: menghitung fungsi dari operator, dan mendiagonalkan dua operator sekaligus. ¦ We have proved the [spectral theorem](#/math/lessons/la-hermitian): a normal matrix ($TT^\dagger=T^\dagger T$) has an orthonormal eigenbasis. Here we put it to work: functions of operators, and diagonalising two operators at once.
# Fungsi dari operator ¦ Functions of operators
. Tulis $T=\sum_k\lambda_kP_k$ dengan $P_k$ proyektor ke ruang eigen, $P_jP_k=0$ untuk $j\ne k$, dan $\sum P_k=1$. Maka untuk fungsi apa pun: ¦ Write $T=\sum_k\lambda_kP_k$ with $P_k$ the projectors onto the eigenspaces, $P_jP_k=0$ for $j\ne k$, and $\sum P_k=1$. Then for any function:
= f(T)=\sum_kf(\lambda_k)P_k,\qquad P_k=\prod_{j\ne k}\frac{T-\lambda_j}{\lambda_k-\lambda_j}
{! Setiap uniter $U$ di dimensi hingga berbentuk $U=e^{iK}$ dengan $K$ Hermitian, dan sebaliknya. ¦ Every unitary $U$ in finite dimension has the form $U=e^{iK}$ with $K$ Hermitian, and conversely.
. **Asumsi:** dimensinya hingga. ¦ **Assumption:** finite dimension.
. $U^\dagger U=UU^\dagger=1$, jadi $U$ normal dan $U=\sum u_kP_k$. Panjang tetap: $|u_k|=1$, tulis $u_k=e^{i\kappa_k}$ dengan $\kappa_k$ real. $K=\sum\kappa_kP_k$ Hermitian dan $e^{iK}=U$. Sebaliknya, $(e^{iK})^\dagger=e^{-iK}$ adalah inversnya. $\blacksquare$ ¦ $U^\dagger U=UU^\dagger=1$, so $U$ is normal and $U=\sum u_kP_k$. Lengths are kept: $|u_k|=1$, so write $u_k=e^{i\kappa_k}$ with real $\kappa_k$. $K=\sum\kappa_kP_k$ is Hermitian and $e^{iK}=U$. Conversely $(e^{iK})^\dagger=e^{-iK}$ is its inverse. $\blacksquare$
. **Batas berlakunya:** $K$ nggak tunggal: tiap $\kappa_k$ boleh digeser $2\pi$. Dan di dimensi tak hingga "Hermitian" di atas kertas belum cukup. $-i\hbar\frac d{dx}$ di setengah garis simetris, tapi nggak menghasilkan geseran uniter: fungsinya menabrak ujung. ¦ **Where it stops:** $K$ is not unique: each $\kappa_k$ may be shifted by $2\pi$. And in infinite dimensions "Hermitian" on paper is not enough. $-i\hbar\frac d{dx}$ on a half-line is symmetric, yet generates no unitary shift: the function runs into the end.
}
{= Hitung $\sqrt H$ dan $e^{-iHt}$ untuk $H=\begin{bmatrix}5&4\\4&5\end{bmatrix}$. ¦ Find $\sqrt H$ and $e^{-iHt}$ for $H=\begin{bmatrix}5&4\\4&5\end{bmatrix}$.
. $\lambda=9,1$ dengan $P_9=\frac12\begin{bmatrix}1&1\\1&1\end{bmatrix}$ dan $P_1=1-P_9$. ¦ $\lambda=9,1$ with $P_9=\frac12\begin{bmatrix}1&1\\1&1\end{bmatrix}$ and $P_1=1-P_9$.
= \sqrt H=3P_9+P_1=\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad e^{-iHt}=e^{-9it}P_9+e^{-it}P_1=e^{-5it}\begin{bmatrix}\cos4t&-i\sin4t\\-i\sin4t&\cos4t\end{bmatrix}
. Kuadratkan $\begin{bmatrix}2&1\\1&2\end{bmatrix}$: tepat $H$. Dan mulai dari $(1,0)$, sistemnya pindah penuh ke $(0,1)$ setelah $t=\frac\pi8$. ¦ Square $\begin{bmatrix}2&1\\1&2\end{bmatrix}$: exactly $H$. And starting in $(1,0)$ the system moves completely to $(0,1)$ at $t=\frac\pi8$.
}
# Dua operator sekaligus ¦ Two operators at once
{! Dua operator Hermitian $A$ dan $B$ punya basis eigen ortonormal **bersama** tepat kalau $[A,B]=0$. ¦ Two Hermitian operators $A$ and $B$ have a **common** orthonormal eigenbasis exactly when $[A,B]=0$.
. **Asumsi:** dimensinya hingga. ¦ **Assumption:** finite dimension.
. Kalau basisnya ada, keduanya diagonal di sana, dan matriks diagonal komut. ¦ If the basis exists, both are diagonal there, and diagonal matrices commute.
. Sebaliknya: ambil ruang eigen $U_\lambda$ dari $A$. Untuk $v\in U_\lambda$, $A(Bv)=B(Av)=\lambda Bv$, jadi $B$ membawa $U_\lambda$ ke dirinya sendiri. Di dalam $U_\lambda$, $B$ tetap Hermitian, jadi punya basis eigen ortonormal di sana. Semua vektor di $U_\lambda$ masih vektor eigen $A$. Gabungkan untuk semua $\lambda$. $\blacksquare$ ¦ Conversely, take an eigenspace $U_\lambda$ of $A$. For $v\in U_\lambda$, $A(Bv)=B(Av)=\lambda Bv$, so $B$ maps $U_\lambda$ into itself. Inside $U_\lambda$, $B$ is still Hermitian, so it has an orthonormal eigenbasis there. All vectors in $U_\lambda$ remain eigenvectors of $A$. Collect over all $\lambda$. $\blacksquare$
. **Batas berlakunya:** basis eigen $A$ yang **sembarang** belum tentu basis eigen $B$. Kalau $A$ punya nilai eigen kembar, kamu harus memilih arah yang tepat di dalam ruang eigennya, dan $B$ yang menunjukkannya. ¦ **Where it stops:** an **arbitrary** eigenbasis of $A$ need not be one of $B$. If $A$ has repeated eigenvalues you must choose the right directions inside its eigenspace, and it is $B$ that shows them.
}
{= $A=\begin{bmatrix}1&0&1\\0&2&0\\1&0&1\end{bmatrix}$, $B=\begin{bmatrix}3&0&-1\\0&1&0\\-1&0&3\end{bmatrix}$. Cari basis bersama. ¦ $A=\begin{bmatrix}1&0&1\\0&2&0\\1&0&1\end{bmatrix}$, $B=\begin{bmatrix}3&0&-1\\0&1&0\\-1&0&3\end{bmatrix}$. Find a common basis.
. $AB=\begin{bmatrix}2&0&2\\0&2&0\\2&0&2\end{bmatrix}=BA$. ✓ $A$ punya nilai eigen 0, 2, 2: yang 2 kembar, direntang $e_2$ dan $\frac{e_1+e_3}{\sqrt2}$. Di sana $B$ bernilai 1 dan 2. ¦ $AB=\begin{bmatrix}2&0&2\\0&2&0\\2&0&2\end{bmatrix}=BA$. ✓ $A$ has eigenvalues 0, 2, 2: the 2 is double, spanned by $e_2$ and $\frac{e_1+e_3}{\sqrt2}$. There $B$ takes the values 1 and 2.
| Vektor ¦ Vector | $(a,b)$ |
| $\frac{(1,0,-1)}{\sqrt2}$ | $(0,4)$ |
| $(0,1,0)$ | $(2,1)$ |
| $\frac{(1,0,1)}{\sqrt2}$ | $(2,2)$ |
. Setiap vektor sekarang punya alamat unik $(a,b)$, walau $a$ sendirian nggak cukup. ¦ Every vector now has a unique address $(a,b)$, although $a$ alone was not enough.
}
# Yang boleh dan nggak di dimensi tak hingga ¦ What changes in infinite dimensions
| Dimensi hingga ¦ Finite dimension | Tak hingga ¦ Infinite |
| Semua nilai eigen punya vektor ¦ Every eigenvalue has a vector | $\hat x,\hat p$ nggak punya vektor eigen yang bisa dinormalkan ¦ $\hat x,\hat p$ have no normalisable eigenvectors |
| $\operatorname{tr}[A,B]=0$ | $[\hat x,\hat p]=i\hbar$: tracenya nggak ada ¦ $[\hat x,\hat p]=i\hbar$: the trace does not exist |
| Invers kiri = invers kanan ¦ Left inverse = right inverse | $\frac{1}{\sqrt{\hat N+1}}\hat a$ punya invers kanan saja ¦ $\frac{1}{\sqrt{\hat N+1}}\hat a$ has only a right inverse |
. Baris kedua ada akibatnya: posisi dan momentum **mustahil** diwakili matriks berukuran hingga. Setiap simulasi komputer harus berbohong di suatu tempat, biasanya di ujung matriksnya. ¦ The second row has a consequence: position and momentum **cannot** be represented by finite matrices. Every computer simulation must lie somewhere, usually at the edge of the matrix.
# Tantangan ¦ Challenges
{ Buktikan setiap matriks invertibel punya bentuk polar $M=UR$: uniter kali positif. Hitung untuk $M=\begin{bmatrix}3&0\\4&5\end{bmatrix}$. ¦ Prove that every invertible matrix has a polar form $M=UR$: unitary times positive. Compute it for $M=\begin{bmatrix}3&0\\4&5\end{bmatrix}$.
. $M^\dagger M$ Hermitian dengan nilai eigen positif, jadi $R=\sqrt{M^\dagger M}$ ada dan bisa dibalik. $U=MR^{-1}$ memenuhi $U^\dagger U=R^{-1}M^\dagger MR^{-1}=1$. $\blacksquare$ Seperti $z=e^{i\varphi}|z|$. ¦ $M^\dagger M$ is Hermitian with positive eigenvalues, so $R=\sqrt{M^\dagger M}$ exists and is invertible. $U=MR^{-1}$ obeys $U^\dagger U=R^{-1}M^\dagger MR^{-1}=1$. $\blacksquare$ Just like $z=e^{i\varphi}|z|$.
. $M^\dagger M=\begin{bmatrix}25&20\\20&25\end{bmatrix}$: nilai eigen 45 dan 5. $R=\frac{\sqrt5}2\begin{bmatrix}4&2\\2&4\end{bmatrix}=\sqrt5\begin{bmatrix}2&1\\1&2\end{bmatrix}$, dan $U=MR^{-1}=\frac1{\sqrt5}\begin{bmatrix}2&-1\\1&2\end{bmatrix}$: putaran 26.6°. ¦ $M^\dagger M=\begin{bmatrix}25&20\\20&25\end{bmatrix}$: eigenvalues 45 and 5. $R=\frac{\sqrt5}2\begin{bmatrix}4&2\\2&4\end{bmatrix}=\sqrt5\begin{bmatrix}2&1\\1&2\end{bmatrix}$, and $U=MR^{-1}=\frac1{\sqrt5}\begin{bmatrix}2&-1\\1&2\end{bmatrix}$: a rotation by 26.6°.
}
{ Kalau $A$, $B$, $C$ Hermitian dengan $[A,B]=0$ dan $[B,C]=0$, apakah $[A,C]=0$? Lalu buktikan: kalau **semua** Hermitian yang komut dengan $B$ saling komut, maka $B$ nggak punya nilai eigen kembar. ¦ If $A$, $B$, $C$ are Hermitian with $[A,B]=0$ and $[B,C]=0$, is $[A,C]=0$? Then prove: if **all** Hermitian matrices that commute with $B$ commute with each other, $B$ has no repeated eigenvalue.
. Nggak: $B=1$, $A=\sigma_x$, $C=\sigma_z$. ¦ No: $B=1$, $A=\sigma_x$, $C=\sigma_z$.
. Kalau $B$ punya ruang eigen berdimensi dua atau lebih, taruh $\sigma_x$ dan $\sigma_z$ di dalamnya dan nol di luar. Keduanya komut dengan $B$ tapi nggak satu sama lain. $\blacksquare$ Kembar berarti ada besaran tersembunyi yang belum kamu ukur. ¦ If $B$ has an eigenspace of dimension two or more, put $\sigma_x$ and $\sigma_z$ inside it and zero outside. Both commute with $B$ but not with each other. $\blacksquare$ Degeneracy means there is a hidden quantity you have not measured yet.
}
{ Hasil kali uniter berurutan $U_N\cdots U_1$, tapi tiap $U_k$ sebenarnya $V_k$ dengan $\lVert U_k-V_k\rVert\le\epsilon$ (norma operator). Buktikan galat totalnya paling besar $N\epsilon$. ¦ A product of unitaries $U_N\cdots U_1$, but each $U_k$ is really $V_k$ with $\lVert U_k-V_k\rVert\le\epsilon$ (operator norm). Prove that the total error is at most $N\epsilon$.
. Tukar satu per satu (jumlah teleskop): ¦ Swap them one at a time (a telescoping sum):
= U_N\cdots U_1-V_N\cdots V_1=\sum_kV_N\cdots V_{k+1}(U_k-V_k)U_{k-1}\cdots U_1
. Mengalikan dengan uniter nggak mengubah norma, jadi tiap suku paling besar $\epsilon$. $\blacksquare$ Galat di komputer kuantum menumpuk **linear**, nggak eksponensial. Matriks biasa nggak seberuntung itu: $1.01^N$. ¦ Multiplying by a unitary does not change a norm, so each term is at most $\epsilon$. $\blacksquare$ Errors in a quantum computer pile up **linearly**, not exponentially. Ordinary matrices are not so lucky: $1.01^N$.
. Teka-teki matriks olimpiade yang sejenis ada di jalur Matematika: [Putnam 2019 B3](#/math/lessons/la-qr) dan [IMC 2021 soal 1](#/math/lessons/la-ganti-basis). ¦ Olympiad matrix puzzles of this kind are in the Mathematics track: [Putnam 2019 B3](#/math/lessons/la-qr) and [IMC 2021 problem 1](#/math/lessons/la-ganti-basis).
}
? $T=2P_1+5P_2$. $T^{-1}$?
+ $\frac12P_1+\frac15P_2$
- $\frac17(P_1+P_2)$
- $2P_2+5P_1$
- $-2P_1-5P_2$
^ $f(\lambda)=\frac1\lambda$ di tiap ruang eigen. ¦ $f(\lambda)=\frac1\lambda$ on each eigenspace.
? Nilai eigen uniter bisa ¦ An eigenvalue of a unitary can be
+ $e^{2i}$
- 2
- 0
- $1+i$
^ $|u|=1$.
? $[A,B]=0$ dan $A$ punya nilai eigen kembar. Setiap vektor eigen $A$ juga vektor eigen $B$? ¦ $[A,B]=0$ and $A$ has a repeated eigenvalue. Is every eigenvector of $A$ one of $B$?
+ Belum tentu ¦ Not necessarily
- Ya, selalu ¦ Yes, always
- Nggak pernah ¦ Never
- Hanya kalau $B=1$ ¦ Only if $B=1$
^ Harus dipilih arah yang tepat di dalam ruang eigennya. ¦ The right directions inside the eigenspace must be chosen.
? $\sigma_x^{100}$?
+ 1
- $\sigma_x$
- $100\sigma_x$
- 0
^ $(\pm1)^{100}=1$.
? Kenapa $[X,P]=i\hbar$ mustahil untuk matriks $10\times10$? ¦ Why is $[X,P]=i\hbar$ impossible for $10\times10$ matrices?
+ Trace kiri 0, kanan $10i\hbar$ ¦ The left has trace 0, the right $10i\hbar$
- $i\hbar$ bukan matriks ¦ $i\hbar$ is not a matrix
- $X$ dan $P$ harus diagonal ¦ $X$ and $P$ must be diagonal
- Matriksnya terlalu kecil, 100 cukup ¦ The matrix is too small; 100 would do
^ $\operatorname{tr}XP=\operatorname{tr}PX$ untuk ukuran hingga berapa pun. ¦ $\operatorname{tr}XP=\operatorname{tr}PX$ for any finite size.
? $e^{A}e^{B}=e^{A+B}$ dijamin kalau ¦ $e^{A}e^{B}=e^{A+B}$ is guaranteed when
+ $[A,B]=0$
- $A,B$ Hermitian
- $A,B$ uniter ¦ $A,B$ are unitary
- selalu ¦ always
^ Kalau komut, keduanya diagonal di basis yang sama. ¦ If they commute, both are diagonal in one basis.
`),
];
